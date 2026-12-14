import { currentRoute } from './router.mjs';
import { initMusic } from './music.mjs';
import { createSoundPlayer } from './sound-player.mjs';
import { showToast } from './shared.mjs';

const actions = [
    ['.league-button', 'cup'],
    ['.open-switch', 'switcher'],
    ['.feature-dots button', 'reel'],
    ['.install-help-button, .pwa-action', 'install'],
    ['.guide-close, .mobile-info-close, details[open] summary', 'close'],
    ['.mobile-info-hint, summary', 'open'],
    ['.motion-switch[aria-pressed=true]', 'resume'],
    ['.motion-switch', 'pause'],
    ['.promo-next', 'swap'],
    ['[data-copy-target], #qif-copy', 'copy'],
    ['[id$="-clear"]', 'clear'],
    ['.artifact-link, [id$="-download"]', 'download'],
    ['[id$="-share"]', 'share'],
    ['.file-drop', 'choose'],
    ['[data-action="previous"]', 'left'],
    ['[data-action="next"]', 'right'],
    ['[data-action^="rotate-"]', 'rotate'],
    ['[data-action="delete"], .image-list button', 'remove'],
    ['#jwt-generator-random', 'shuffle'],
    ['#jwt-generator-hour', 'hour']
];

function clickCue(target) {
    if (target.dataset.route) return target.dataset.route;
    if (target.dataset.filter) return 'filter-' + target.dataset.filter;
    if (target.matches('input[type=checkbox]')) return target.checked ? 'check' : 'uncheck';
    return actions.find(([selector]) => target.matches(selector))?.[1] || 'press';
}

export function initSound() {
    const button = document.querySelector('.sound-switch');
    const player = createSoundPlayer(() => showToast('Brskalnik ne more predvajati zvoka.'));
    const music = initMusic();
    const key = 'delavnica.muted';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let muted = false;
    let pending, hovering, dwell;
    try { muted = localStorage.getItem(key) === '1'; } catch { /* Optional preference */ }

    function sync() {
        music?.setMuted(muted);
        button.hidden = false;
        button.setAttribute('aria-pressed', String(!muted));
        button.title = muted ? 'Vklopi zvok' : 'Izklopi zvok';
    }
    function play(id, options) {
        if (muted) return;
        void player.play(id, options);
        if (!options?.quiet && !options?.follow) music?.play();
    }
    function leave() {
        clearTimeout(dwell);
        hovering = null;
    }
    function reset() {
        pending = null;
        leave();
    }
    function stop() {
        reset();
        player.stop();
    }
    sync();
    button.addEventListener('click', event => {
        muted = !muted;
        try {
            if (muted) localStorage.setItem(key, '1');
            else localStorage.removeItem(key);
        } catch { /* Keep it in memory when storage is disabled. */ }
        if (muted) stop();
        sync();
        if (!muted && event.isTrusted) play('sound', { preview: true });
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    window.addEventListener('pagehide', stop);
    window.addEventListener('delavnica:willnavigate', reset);
    window.addEventListener('delavnica:motionchange', leave);

    // Dwell avoids a scale of sounds when the pointer merely crosses the tray.
    // These quieter takes never wake a suspended audio context or interrupt a cue.
    const tray = document.querySelector('.overview-grid');
    tray.addEventListener('pointermove', event => {
        if (!event.isTrusted || event.pointerType !== 'mouse' || muted || reduced.matches ||
            document.documentElement.dataset.motion === 'paused') return;
        const card = event.target.closest('.tool-card');
        if (hovering === card) return;
        leave();
        hovering = card;
        if (card) dwell = setTimeout(() => {
            if (!card.hidden && card.matches(':hover')) play(card.dataset.route, { quiet: true });
        }, 155);
    }, { passive: true });
    tray.addEventListener('pointerleave', leave);

    // Keep an explicit gesture paired with its result. Typing, background
    // parsing and agent calls can also produce results and must stay quiet.
    document.addEventListener('click', event => {
        if (!event.isTrusted || event.defaultPrevented || event.target.matches('input[type=file]')) return;
        reset();
        const target = event.target.closest('button, a[data-route], .artifact-link, .file-drop, summary, input[type=checkbox]');
        if (!target || muted || target === button || target === music?.button || target.matches(':disabled')) return;
        if (target.matches('.primary, #json-minify, #jwt-verify, #pdf-share')) pending = currentRoute();
        play(clickCue(target));
    }, true);

    document.addEventListener('keydown', event => {
        if (!event.isTrusted || event.repeat || muted) return;
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && currentRoute() !== 'overview') {
            pending = currentRoute();
            play('press');
        } else if (event.key === 'Escape' && document.querySelector(':is(dialog[open], :popover-open)')) {
            play('close');
        } else if (event.altKey && event.target.closest('.pdf-page-card')) {
            if (event.key === 'ArrowLeft') play('left');
            if (event.key === 'ArrowRight') play('right');
        }
    }, true);

    document.addEventListener('input', () => { pending = null; }, true);
    function change(event) {
        if (!event.isTrusted || muted) return;
        const zone = event.target.closest('.file-drop');
        if (zone) {
            pending = zone.id === 'qif-drop-zone' ? 'qif' : null;
            play('drop');
        } else if (event.target.matches('select')) {
            play('select');
        } else if (event.target.closest('.pdf-page-card')) {
            play('swap');
        }
    }
    document.addEventListener('change', change, true);
    document.addEventListener('drop', change, true);
    window.addEventListener('delavnica:toolresult', ({ detail: { tool, success, manual } }) => {
        if (pending !== tool) return;
        pending = null;
        if (manual && tool === currentRoute()) play(success ? 'reward-' + tool : 'error', { follow: true });
    });

    return {
        playSwipe(event, route) {
            if (event.isTrusted) play(route);
        },
        playLanding() { play('land', { follow: true }); }
    };
}
