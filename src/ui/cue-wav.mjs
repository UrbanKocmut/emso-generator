// The same little instruments supply both Web Audio buffers and the WAV fallback.
// All frequencies are in Hz. Timing is in milliseconds like the UI keyframes.
export const sampleRate = 24000;
const tau = 2 * Math.PI;
const frames = ms => Math.round(ms * sampleRate / 1000);

function mixPart(out, { kind, at, hz, to, level, ms, rise }) {
    const start = frames(at), size = frames(ms), attack = frames(rise);
    let pitch = hz, phase = 0, low = 0, band = 0;
    let seed = 169 + start + Math.round(hz);
    const step = (to / hz) ** (1 / size);
    const decay = Math.exp(-5 / (size - attack));
    let envelope = 1;

    for (let i = 0; i < size; i++) {
        const t = i / sampleRate;
        let sample;
        switch (kind) {
            case 'air': {
                // A moving band of noise, thin at the page edge and round at impact.
                seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
                const f = 2 * Math.sin(Math.PI * pitch / sampleRate);
                low += f * band;
                band += f * (seed / 2147483648 - 1 - low - .82 * band);
                sample = .37 * band + .18 * low;
                break;
            }
            case 'wood':
                sample = Math.sin(phase) + .38 * envelope * Math.sin(phase * 2.71);
                break;
            case 'pluck':
                // The higher string harmonics die away sooner than the fundamental.
                sample = Math.sin(phase) + envelope * (.39 * Math.sin(phase * 2.003) +
                    .25 * Math.sin(phase * 3.01) + .13 * Math.sin(phase * 4.02));
                break;
            case 'bell':
                sample = Math.sin(phase) + .33 * Math.sin(phase * 2.009) +
                    .21 * envelope * Math.sin(phase * 3.134);
                break;
            case 'spring':
                sample = Math.sin(phase + .34 * Math.sin(phase * 2)) + .14 * Math.sin(2 * phase);
                break;
            case 'swirl':
                sample = (.74 + .26 * Math.sin(tau * 19 * t)) *
                    (Math.sin(phase) + .4 * Math.sin(phase * 1.503));
                break;
            default:
                sample = Math.sin(phase);
        }
        const gain = i < attack ? i / attack : envelope;
        out[start + i] += sample * level * gain * Math.min(1, (size - i) / 48);
        if (i >= attack) envelope *= decay;
        const vibrato = kind === 'swirl' ? 1 + .064 * Math.sin(tau * 13 * t) : 1;
        phase += tau * pitch * vibrato / sampleRate;
        pitch *= step;
    }
}

export function renderCue(parts, includeNotes = true) {
    const length = Math.max(...parts.map(p => frames(p.at + p.ms)));
    const out = new Float32Array(length + frames(58));
    for (const part of parts) {
        if (includeNotes || part.kind !== 'note') mixPart(out, part);
    }
    // Two faint early reflections keep small, dry impacts from sounding brittle.
    for (let i = length - 1; i >= 0; i--) {
        out[i + frames(31)] += out[i] * .105;
        out[i + frames(58)] += out[i] * .062;
    }
    return out;
}

export function cueWav(samples) {
    const bytes = new Uint8Array(44 + samples.length * 2);
    const view = new DataView(bytes.buffer);
    const label = (at, text) => bytes.set(new TextEncoder().encode(text), at);
    label(0, 'RIFF');
    view.setUint32(4, bytes.length - 8, true);
    label(8, 'WAVEfmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    label(36, 'data');
    view.setUint32(40, samples.length * 2, true);
    for (let i = 0; i < samples.length; i++) {
        view.setInt16(44 + 2 * i, Math.round(32767 * Math.max(-1, Math.min(1, samples[i]))), true);
    }
    let raw = '';
    for (let i = 0; i < bytes.length; i += 8192) raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return 'data:audio/wav;base64,' + btoa(raw);
}
