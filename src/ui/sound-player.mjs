import { cues } from './sound-bank.mjs';
import { cueWav, renderCue, sampleRate } from './cue-wav.mjs';

// Cache only the instruments the user has heard. Schedule the sustained notes
// on the audio clock so animation frame drops do not change their rhythm.
export function createSoundPlayer(onUnavailable) {
    const Context = window.AudioContext || window.webkitAudioContext;
    const buffers = new Map();
    const playing = new Set();
    let context, media, accent;
    let gesture = 0;

    function stop() {
        gesture++;
        media?.pause();
        accent?.pause();
        media = accent = null;
        if (context && context.state !== 'closed') void context.close().catch(() => {});
        context = null;
        playing.clear();
        buffers.clear();
    }

    function instrument(id) {
        if (!buffers.has(id)) {
            const samples = renderCue(cues[id], false);
            const buffer = context.createBuffer(1, samples.length, sampleRate);
            buffer.getChannelData(0).set(samples);
            buffers.set(id, buffer);
        }
        return buffers.get(id);
    }

    function schedule(id, { follow, quiet }) {
        const source = context.createBufferSource();
        source.buffer = instrument(id);
        const start = context.currentTime;
        // A new gesture takes priority. A quick fade avoids clicks and prevents
        // old tool sounds from piling up while the user moves around the tray.
        if (!follow) {
            for (const old of playing) {
                old.gain.cancelScheduledValues(start);
                old.gain.setTargetAtTime(0, start, .006);
            }
            playing.clear();
        }
        const mix = context.createGain();
        mix.gain.value = quiet ? .32 : 1;
        mix.connect(context.destination);
        playing.add(mix);
        source.onended = () => {
            playing.delete(mix);
            mix.disconnect();
        };
        source.connect(mix);
        source.start(start);
        for (const part of cues[id]) {
            if (part.kind !== 'note') continue;
            const osc = context.createOscillator();
            const volume = context.createGain();
            const at = start + part.at / 1000;
            const end = at + part.ms / 1000;
            osc.frequency.setValueAtTime(part.hz, at);
            osc.frequency.exponentialRampToValueAtTime(part.to, end);
            volume.gain.setValueAtTime(0, at);
            volume.gain.linearRampToValueAtTime(part.level, at + part.rise / 1000);
            volume.gain.exponentialRampToValueAtTime(part.level * Math.exp(-5), end);
            volume.gain.linearRampToValueAtTime(0, end + .002);
            osc.connect(volume).connect(mix);
            osc.start(at);
            osc.stop(end + .003);
        }
    }

    async function play(id, options = {}) {
        if (document.hidden || !Object.hasOwn(cues, id)) return;
        const { quiet, follow, preview } = options;
        // Only a direct user action may start or resume audio.
        if (quiet && (Context ? context?.state !== 'running' || playing.size
            : !media?.ended || (accent && !accent.paused))) return;
        const ticket = follow ? gesture : ++gesture;
        const current = () => gesture === ticket && !document.hidden;
        async function fallback() {
            if (!current()) return;
            try {
                // A landing or quick result can overlap the button's attack.
                // Replacing the same element's src would cut off the first sound.
                if (!follow) accent?.pause();
                const channel = follow ? (accent ||= new Audio()) : (media ||= new Audio());
                channel.volume = quiet ? .32 : 1;
                channel.src = cueWav(renderCue(cues[id]));
                await channel.play();
            } catch {
                if (preview && current()) onUnavailable();
            }
        }
        if (!Context) return fallback();
        try {
            if (!context || context.state === 'closed') {
                if (follow) return;
                context = new Context({ latencyHint: 'interactive' });
            }
            if (context.state !== 'running') {
                await Promise.race([context.resume(), new Promise(resolve => setTimeout(resolve, 300))]);
                if (!current()) return;
                if (context.state !== 'running') return fallback();
            }
            if (current()) {
                media?.pause();
                accent?.pause();
                schedule(id, options);
            }
        } catch { return fallback(); }
    }

    return { play, stop };
}
