import { initFeatureReel } from './reel.mjs';
import { ROUTE_SEQUENCE } from '../router.mjs';

export function initMobileStage(playSwipe) {
    const compact = matchMedia('(max-width: 860px), (orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const reel = document.querySelector('.feature-reel');
    if (!reel) return;
    initFeatureReel(reel, reduced, playSwipe);
    const switcher = document.getElementById('quick-switch');
    const open = document.querySelector('.open-switch');
    const grip = switcher.querySelector('.switch-grip');
    const strip = document.querySelector('.tool-strip');
    const marker = () => strip.querySelector('[aria-current] .dock-light');
    const ease = 'cubic-bezier(.16,.78,.26,1)';
    let drag;
    let lastLight;
    const running = new Set();

    function animate(node, frames, duration = 235) {
        if (!node?.animate || !compact.matches || reduced.matches || document.hidden ||
            document.documentElement.dataset.motion === 'paused') return;
        const motion = node.animate(frames, { id: 'mobile-stage', duration, easing: ease });
        running.add(motion);
        motion.onfinish = motion.oncancel = () => running.delete(motion);
    }
    function stop() {
        for (const motion of running) motion.cancel();
        running.clear();
    }
    open.hidden = false;
    open.addEventListener('click', () => {
        switcher.showModal();
        animate(switcher, [{ transform: 'translateY(60%)' }, { transform: 'none' }], 260);
    });
    switcher.addEventListener('click', event => {
        if (event.target.closest('a,button') || (event.target === switcher &&
            event.clientY < switcher.getBoundingClientRect().top)) switcher.close();
    });
    grip.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button || event.target.closest('button')) return;
        drag = { top: event.clientY, id: event.pointerId };
        grip.setPointerCapture(event.pointerId);
    });
    grip.addEventListener('pointermove', event => {
        if (drag?.id !== event.pointerId) return;
        switcher.style.translate = '0 ' + Math.max(0, event.clientY - drag.top) + 'px';
    });
    function release(event) {
        if (drag?.id !== event.pointerId) return;
        const delta = event.clientY - drag.top;
        drag = null;
        switcher.style.removeProperty('translate');
        if (delta > 62 && event.type === 'pointerup') switcher.close();
        else if (delta > 0) animate(switcher, [{ translate: '0 ' + delta + 'px' }, { translate: '0 0' }]);
    }
    grip.addEventListener('pointerup', release);
    grip.addEventListener('pointercancel', release);
    switcher.addEventListener('close', () => {
        drag = null;
        switcher.style.removeProperty('translate');
    });
    window.addEventListener('resize', () => {
        if (switcher.open && !open.offsetWidth) switcher.close();
    });

    // Keep every incoming frame opaque. Only small foreground layers move,
    // never the fixed header, the dock, editors or the whole page background.
    window.addEventListener('delavnica:willnavigate', () => {
        // A rapid second tap starts from the actual in-flight highlight.
        lastLight = compact.matches && marker()?.getBoundingClientRect();
        if (switcher.open) switcher.close();
        stop();
    });
    window.addEventListener('delavnica:routechange', ({ detail: { route, previous, swipe } }) => {
        if (!compact.matches) return;
        const light = marker();
        if (light && lastLight?.width) {
            const tab = light.getBoundingClientRect();
            const dx = lastLight.left - tab.left;
            if (Math.abs(dx) > 1 && Math.abs(dx) < strip.clientWidth && tab.width === lastLight.width) {
                animate(light, [{ transform: 'translateX(' + dx + 'px)' }, { transform: 'none' }], 207);
            }
        }
        if (swipe) return;
        const panel = document.querySelector('[data-panel="' + route + '"]');
        const sign = ROUTE_SEQUENCE.indexOf(route) > ROUTE_SEQUENCE.indexOf(previous) ? 1 : -1;
        const backdrop = panel.querySelector('.tool-header,.spotlight');
        const art = panel.querySelector('.tool-art,.is-lit .feature-art');
        animate(backdrop, [{ translate: '0 5px' }, { translate: '0 0' }]);
        animate(art, [
            { translate: sign * 25 + 'px 9px', scale: '.89', rotate: sign * 9 + 'deg' },
            { translate: '0 -2px', scale: '1.035', rotate: '-2deg', offset: .62 },
            { translate: '0 0', scale: '1', rotate: '0deg' }
        ], 415);
        animate(panel.querySelector('.promo,.launcher-head'), [
            { translate: '0 9px' }, { translate: '0 0' }
        ], 255);
        animate(document.querySelector('.tool-strip [aria-current] .nav-art'), [
            { scale: '.9' }, { scale: '1.14', offset: .48 }, { scale: '1' }
        ], 265);
    });
    document.querySelector('.filters').addEventListener('click', event => {
        if (!event.target.closest('button')) return;
        stop();
        for (const card of document.querySelectorAll('.tool-card:not([hidden])')) {
            animate(card, [{ translate: '0 7px', scale: '.94' }, { translate: '0 0', scale: '1' }]);
        }
    });
    document.addEventListener('click', event => {
        const refresh = event.target.closest('.promo-next');
        if (!refresh) return;
        animate(refresh.querySelector('svg'), [{ rotate: '0deg' }, { rotate: '360deg' }], 450);
        animate(refresh.previousElementSibling.querySelector('.promo-art'),
            [{ translate: '10px 0', rotate: '12deg' }, { translate: '0 0', rotate: '0deg' }]);
    });
    window.addEventListener('delavnica:dragstart', stop);
    window.addEventListener('delavnica:motionchange', stop);
    document.addEventListener('visibilitychange', stop);
}
