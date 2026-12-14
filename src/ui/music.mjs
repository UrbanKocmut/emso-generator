import { showToast } from './shared.mjs';

// One local track survives in-page navigation and never needs an audio context.
// The music is mastered quietly for devices with hardware-only volume control.
export function initMusic() {
    const button = document.querySelector('.music-switch');
    const track = document.getElementById('background-music');
    if (!button || !track) return;
    track.src = new URL('assets/audio/valley-breeze.mp3', window.DelavnicaRoot).href;
    const key = 'delavnica.musicOff';
    const level = .65;
    let enabled = true, muted = false, resume = false, frame;
    try { enabled = localStorage.getItem(key) !== '1'; } catch { /* Optional preference */ }

    function sync() {
        button.hidden = false;
        button.disabled = muted;
        button.classList.toggle('is-off', muted || !enabled);
        button.setAttribute('aria-pressed', String(!track.paused));
        button.title = muted ? 'Zvok je izklopljen' : track.paused ? 'Predvajaj glasbo' : 'Ustavi glasbo';
    }

    // Leave space for an effect's attack, then ease back to the resting level.
    function fade(starting) {
        cancelAnimationFrame(frame);
        const from = track.volume;
        const low = starting ? 0 : Math.min(from, level * .66);
        const start = performance.now();
        function step(now) {
            const t = Math.max(0, now - start);
            const release = Math.min(1, Math.max(0, (t - 180) / (starting ? 950 : 530)));
            track.volume = t < 63 ? from + (low - from) * t / 63
                : low + (level - low) * release * (2 - release);
            if (release < 1) frame = requestAnimationFrame(step);
        }
        frame = requestAnimationFrame(step);
    }

    function play(explicit = false) {
        if (muted || !enabled || document.hidden) return;
        if (!track.paused) return fade(false);
        track.volume = 0;
        track.play().then(() => {
            if (!track.paused) fade(true);
        }).catch(error => {
            if (explicit && error.name !== 'AbortError') showToast('Brskalnik ne more predvajati glasbe.');
            sync();
        });
        sync();
    }
    function pause() {
        cancelAnimationFrame(frame);
        track.pause();
        sync();
    }
    track.addEventListener('pause', () => { cancelAnimationFrame(frame); sync(); });
    button.addEventListener('click', event => {
        if (!event.isTrusted) return;
        enabled = track.paused;
        try {
            if (enabled) localStorage.removeItem(key);
            else localStorage.setItem(key, '1');
        } catch { /* Keep it in memory when storage is disabled. */ }
        if (enabled) play(true);
        else pause();
    });

    function hide() {
        if (!track.paused) { resume = true; pause(); }
    }
    function show() {
        if (resume && !document.hidden) { resume = false; play(); }
    }
    document.addEventListener('visibilitychange', () => document.hidden ? hide() : show());
    window.addEventListener('pagehide', hide);
    window.addEventListener('pageshow', show);

    return {
        button, play,
        setMuted(value) {
            muted = value;
            if (muted) { resume = false; pause(); }
            else sync();
        }
    };
}
