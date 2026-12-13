// A small mono PCM clip for browsers where Web Audio is unavailable. Render
// only the requested cue, using the same pitches and timing, entirely offline.
export function cueWav([type, notes, step, length, bend], short) {
    const rate = 16000;
    const duration = short ? .075 : length;
    const count = short ? 1 : notes.length;
    const noteFrames = Math.round(duration * rate);
    const frames = Math.round(rate * step * (count - 1)) + noteFrames;
    const bytes = new Uint8Array(44 + frames * 2);
    const view = new DataView(bytes.buffer);
    const label = (at, text) => bytes.set(new TextEncoder().encode(text), at);
    label(0, 'RIFF');
    view.setUint32(4, bytes.length - 8, true);
    label(8, 'WAVEfmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    label(36, 'data');
    view.setUint32(40, frames * 2, true);

    for (let i = 0; i < count; i++) {
        const first = Math.round(i * step * rate);
        let phase = 0;
        for (let j = 0; j < noteFrames; j++) {
            const t = j / rate;
            const envelope = Math.min(t / .006, 1) * Math.exp(-6 * t / duration);
            const sine = Math.sin(phase);
            const wave = type === 'triangle' ? 2 * Math.asin(sine) / Math.PI : sine;
            const at = 44 + 2 * (first + j);
            const value = wave * envelope * (short ? 4200 : 6800);
            view.setInt16(at, view.getInt16(at, true) + value, true);
            phase += 2 * Math.PI * notes[i] * bend ** (t / duration) / rate;
        }
    }
    return 'data:audio/wav;base64,' + btoa(String.fromCharCode(...bytes));
}
