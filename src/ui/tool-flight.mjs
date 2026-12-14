import { flourish } from './flourishes.mjs';

// Move a visual copy after navigation. The real links, artwork and controls stay in place.
function visibleSquare(image) {
    if (!image) return null;
    const box = image.getBoundingClientRect();
    const size = Math.min(box.width, box.height);
    if (size < 1 || box.bottom <= 0 || box.top >= innerHeight || box.right <= 0 || box.left >= innerWidth) return null;
    return { x: box.x + (box.width - size) / 2, y: box.y + (box.height - size) / 2, size };
}

export function initToolFlights(playLanding) {
    if (!Element.prototype.animate) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 860px), (orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
    let candidate;
    let frame;
    let active;

    function enabled() {
        // The mobile stage has its own transition. A second flying copy would double the artwork.
        return !compact.matches && !reduced.matches && document.documentElement.dataset.motion !== 'paused' && !document.hidden;
    }
    function clearFlight() {
        cancelAnimationFrame(frame);
        if (!active) return;
        active.target.classList.remove('in-flight');
        for (const piece of active.pieces) {
            piece.getAnimations().forEach(motion => motion.cancel());
            piece.remove();
        }
        active = null;
    }

    document.addEventListener('click', event => {
        candidate = null;
        if (!enabled() || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest('a[data-route]');
        if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
        const panel = document.querySelector('[data-panel]:not([hidden])');
        const destination = link.dataset.route;
        if (!panel || panel.dataset.panel === destination) return;

        const returning = destination === 'overview';
        const source = returning ? panel.querySelector('.tool-art') : link.querySelector('.card-art, .nav-art, .promo-art');
        const from = visibleSquare(source);
        if (!from) return;
        const captured = { from, src: source.dataset.poster || source.src, destination, previous: panel.dataset.panel, trusted: event.isTrusted };
        candidate = captured;
        // A modified or cancelled navigation must never arm the next route change.
        setTimeout(() => { if (candidate === captured) candidate = null; }, 0);
    }, true);

    function fly({ from, src, destination, previous, trusted }) {
        if (!enabled()) return;
        let target = destination === 'overview'
            ? document.querySelector(`.tool-card[data-route="${previous}"] .card-art`)
            : document.querySelector(`[data-panel="${destination}"] .tool-art`);
        if (!visibleSquare(target)) target = document.querySelector(`.tool-nav-link[data-route="${destination}"] .nav-art`);
        const to = visibleSquare(target);
        if (!to) return;
        const x = to.x - from.x;
        const y = to.y - from.y;
        const distance = Math.hypot(x, y);
        if (distance < 16) return;

        const copy = new Image();
        copy.className = 'motion-flight';
        copy.alt = '';
        copy.setAttribute('aria-hidden', 'true');
        copy.src = src;
        Object.assign(copy.style, { left: from.x + 'px', top: from.y + 'px', width: from.size + 'px', height: from.size + 'px' });
        document.body.append(copy);
        const scale = to.size / from.size;
        const lift = Math.min(90, distance * .28);
        const turn = x < 0 ? -19 : 19;
        const path = Array.from({ length: 17 }, (_, i) => {
            const t = i / 16;
            const arc = 4 * t * (1 - t);
            const zoom = 1 + (scale - 1) * t + .13 * arc;
            return { transform: `translate(${x * t}px, ${y * t - lift * arc}px) rotate(${turn * arc}deg) scale(${zoom})` };
        });
        const timing = { duration: Math.min(590, 330 + distance / 4), easing: 'cubic-bezier(.25,.53,.58,1)', fill: 'both' };
        const animation = copy.animate(path, timing);
        target.classList.add('in-flight');
        active = { target, pieces: [copy] };
        // Smaller stars follow the same arc a few frames apart.
        for (let i = 1; i <= 4 && distance > 110; i++) {
            const star = document.createElement('span');
            star.className = 'motion-flight stardust';
            star.setAttribute('aria-hidden', 'true');
            star.style.cssText = copy.style.cssText;
            star.style.setProperty('--diameter', (23 - i * 3) + '%');
            document.body.append(star);
            active.pieces.push(star);
            star.animate(path, { ...timing, delay: i * 37, fill: 'none' });
        }
        animation.onfinish = () => {
            if (active?.pieces[0] !== copy) return;
            clearFlight();
            flourish(target, 'land');
            if (trusted) playLanding();
        };
        animation.oncancel = () => { if (active?.pieces[0] === copy) clearFlight(); };
    }

    window.addEventListener('delavnica:routechange', event => {
        clearFlight();
        const captured = candidate;
        candidate = null;
        if (captured?.destination === event.detail.route) frame = requestAnimationFrame(() => fly(captured));
    });
    // Scroll coordinates from the router have settled by the first frame.
    document.addEventListener('scroll', () => { if (active) clearFlight(); }, { capture: true, passive: true });
    window.addEventListener('resize', clearFlight);
    window.addEventListener('pagehide', clearFlight);
    window.addEventListener('delavnica:motionchange', clearFlight);
    document.addEventListener('visibilitychange', clearFlight);
}
