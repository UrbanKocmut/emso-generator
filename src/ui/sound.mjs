import { currentRoute } from './router.mjs';
import { cueWav } from './cue-wav.mjs';
import { showToast } from './shared.mjs';

// Frequencies, note spacing and envelopes match the motion of the props.
// Short sweeps give the seal, calculator and latch a percussive attack.
const voices = {
    emso: ['triangle', [270, 640, 960], .066, .13, .59],
    vat: ['sine', [880, 1175, 1760], .052, .09, .99],
    jwt: ['triangle', [430, 210, 860], .086, .12, .74],
    json: ['sine', [523, 659, 784, 1047], .046, .18, 1],
    qif: ['sine', [1320, 1760], .095, .33, .997],
    pdf: ['triangle', [340, 440, 554], .041, .095, .67],
    xml: ['sine', [988, 659, 988], .075, .16, 1.04],
    'jwt-generator': ['triangle', [392, 587, 784], .074, .2, 1.08],
    'image-resizer': ['sine', [698, 1046, 1397], .045, .18, 1.24],
    overview: ['sine', [659, 988], .068, .18, 1],
    cup: ['triangle', [523, 659, 784, 1047, 1319], .071, .26, 1]
};

// Sculpt a short noise burst for the moving mechanical parts. Time, pitch
// and duration differ for the portrait seal, keys, latch, coin and paper.
const impacts = {
    emso: [[.02, 460, .075]],
    vat: [[0, 3200, .027], [.06, 2400, .029], [.12, 3400, .03]],
    jwt: [[.01, 1600, .046], [.105, 740, .05]],
    qif: [[.11, 4500, .045]],
    pdf: [[0, 780, .14], [.066, 2100, .14]],
    'jwt-generator': [[.017, 2900, .045], [.08, 1900, .033]],
    'image-resizer': [[0, 3600, .027], [.084, 1150, .06]]
};

export function initSound() {
    const button = document.querySelector('.sound-switch');
    const Context = window.AudioContext || window.webkitAudioContext;
    let context;
    let noise;
    let media;
    let cue = 0;
    let muted = false;
    const key = 'delavnica.muted';
    try { muted = localStorage.getItem(key) === '1'; } catch { /* Optional preference */ }
    function sync() {
        button.hidden = false;
        button.setAttribute('aria-pressed', String(!muted));
        button.title = muted ? 'Vklopi zvok' : 'Izklopi zvok';
    }
    function clickTrack(id, start) {
        if (!impacts[id]) return;
        if (!noise) {
            noise = context.createBuffer(1, Math.ceil(context.sampleRate * .15), context.sampleRate);
            const samples = noise.getChannelData(0);
            for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
        }
        for (const [offset, hz, length] of impacts[id]) {
            const source = context.createBufferSource();
            const band = context.createBiquadFilter();
            const gain = context.createGain();
            source.buffer = noise;
            band.type = 'bandpass';
            band.frequency.value = hz;
            gain.gain.setValueAtTime(.13, start + offset);
            gain.gain.exponentialRampToValueAtTime(.0001, start + offset + length);
            source.connect(band).connect(gain).connect(context.destination);
            source.start(start + offset, 0, length);
        }
    }
    async function play(id, short = false, preview = false) {
        if (muted || document.hidden) return;
        const voice = voices[id] || voices.overview;
        const ticket = ++cue;
        const current = () => cue === ticket && !muted && !document.hidden;
        const fallback = async () => {
            if (!current()) return;
            try {
                media ||= new Audio();
                media.src = cueWav(voice, short);
                await media.play();
            } catch {
                if (preview && current()) showToast('Brskalnik ne more predvajati zvoka.');
            }
        };
        if (!Context) return fallback();
        try {
            if (!context || context.state === 'closed') {
                context = new Context();
                noise = null;
            }
            if (context.state !== 'running') {
                // Mobile browsers can interrupt audio on backgrounding. Resume
                // in the gesture, and never replay stale cues after a late wake.
                await Promise.race([context.resume(), new Promise(resolve => setTimeout(resolve, 300))]);
                if (!current()) return;
                if (context.state !== 'running') return fallback();
            }
            const [type, notes, step, length, bend] = voice;
            const start = context.currentTime;
            const duration = short ? .075 : length;
            if (!short) clickTrack(id, start);
            for (const [i, hz] of (short ? notes.slice(0,1) : notes).entries()) {
                const osc = context.createOscillator();
                const gain = context.createGain();
                const time = start + step * i;
                osc.type = type;
                osc.frequency.setValueAtTime(hz, time);
                osc.frequency.exponentialRampToValueAtTime(hz * bend, time + duration);
                gain.gain.setValueAtTime(0, time);
                gain.gain.linearRampToValueAtTime(short ? .085 : .16, time + .006);
                gain.gain.exponentialRampToValueAtTime(.0005, time + duration);
                osc.connect(gain).connect(context.destination);
                osc.start(time);
                osc.stop(time + duration + .005);
            }
        } catch { fallback(); }
    }
    sync();
    button.addEventListener('click', event => {
        muted = !muted;
        try {
            if (muted) localStorage.setItem(key, '1');
            else localStorage.removeItem(key);
        } catch { /* Keep it in memory when storage is disabled. */ }
        if (muted) {
            cue++;
            media?.pause();
            if (context && context.state !== 'closed') void context.close().catch(() => {});
            context = null;
            noise = null;
        }
        sync();
        if (!muted && event.isTrusted) play('overview', false, true);
    });

    // Only deliberate interactions unlock audio. Auto-formatting and agent
    // calls may run repeatedly without user input and stay silent.
    document.addEventListener('click', event => {
        if (!event.isTrusted || event.defaultPrevented || button.contains(event.target) || event.target.matches('input[type=file]')) return;
        const target = event.target.closest('button, a[data-route], .file-drop');
        if (!target) return;
        if (target.dataset.route) play(target.dataset.route);
        else if (target.matches('.league-button')) play('cup');
        else if (target.matches('.promo-next')) play(target.previousElementSibling.dataset.route, true);
        else play(currentRoute(), !target.matches('.primary, .file-drop'));
    }, true);
    return function playSwipe(event, route) {
        if (event.isTrusted) play(route);
    };
}
