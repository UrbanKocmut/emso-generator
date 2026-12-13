import { byId } from '../shared.mjs';
import { currentRoute, navigate, ROUTE_SEQUENCE } from '../router.mjs';

const compact = matchMedia('(max-width: 860px), (orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const transform = x => 'translate3d(' + x + 'px,0,0)';

export function initSwipeNavigation() {
    const surface = byId('main-content');
    const header = document.querySelector('.masthead');
    const shell = surface.closest('.app-shell');
    const panels = new Map([...surface.querySelectorAll('[data-panel]')].map(panel => [panel.dataset.panel, panel]));
    let gesture;

    function clear(panel, selected) {
        if (!panel) return;
        panel.hidden = panel.dataset.panel !== selected;
        panel.classList.remove('is-swipe-active', 'is-swipe-target');
        for (const prop of ['transform', 'top', 'left', 'width', '--export-y']) panel.style.removeProperty(prop);
        panel.removeAttribute('aria-hidden');
        panel.inert = false;
    }

    function reset(selected = currentRoute()) {
        const previous = gesture;
        gesture = null;
        if (!previous) return;
        for (const animation of previous.animations) animation.cancel();
        surface.classList.remove('is-swiping', 'is-swipe-settling');
        clear(previous.active, selected);
        clear(previous.target, selected);
    }

    function finish(g) {
        if (gesture !== g) return;
        const commit = g.commit && g.route === currentRoute();
        // Promote the actual preview in a single paint. Never hide, reinsert or
        // reset the scroll position of the incoming panel between frames.
        reset(commit ? g.next : currentRoute());
        if (commit) navigate(g.next, { swipe: true });
    }

    function prepare(g, direction) {
        if (g.direction === direction) return;
        clear(g.target, g.route);
        g.direction = direction;
        g.next = ROUTE_SEQUENCE[ROUTE_SEQUENCE.indexOf(g.route) + direction];
        g.target = panels.get(g.next);
        // The rail takes space on tool screens only. Measure the distance
        // between the two adjoining edges, including when leaving Home.
        const lane = g.next === 'overview' ? 0 : g.lane;
        g.travel = g.width - (direction > 0 ? lane : g.sourceLane);
        if (!g.target) return;
        // The target always previews its final position below the sticky bar,
        // even if the current form has been scrolled several screens down.
        const panel = g.target;
        panel.inert = true;
        panel.setAttribute('aria-hidden', 'true');
        panel.classList.add('is-swipe-target');
        panel.style.left = g.left + lane + 'px';
        panel.style.width = g.width - lane + 'px';
        panel.style.top = g.top + 'px';
        if (g.next === 'pdf') panel.style.setProperty('--export-y', g.top + 'px');
        panel.hidden = false;
    }

    function settle(g, accept) {
        if (!g.dragging) return reset();
        g.commit = Boolean(accept && g.target);
        g.settling = true;
        surface.classList.replace('is-swiping', 'is-swipe-settling');
        if (reduced.matches || document.documentElement.dataset.motion === 'paused' || !g.active.animate) return finish(g);
        const destination = g.commit ? -g.direction * g.travel : 0;
        const duration = Math.min(245, 112 + Math.abs(destination - g.offset) / g.travel * 154);
        function glide(panel, x) {
            if (!panel) return;
            g.animations.push(panel.animate([
                { transform: panel.style.transform }, { transform: transform(x) }
            ], { id: 'tool-glide', duration, easing: 'cubic-bezier(.16,.76,.22,1)', fill: 'both' }));
        }
        glide(g.active, destination);
        glide(g.target, destination + g.direction * g.travel);
        g.animations[0].onfinish = () => finish(g);
    }

    surface.addEventListener('touchstart', event => {
        if (gesture?.settling) finish(gesture);
        else reset();
        // Native controls, the feature reel and a zoomed page own their gestures.
        if (!compact.matches || event.touches.length !== 1 || window.visualViewport?.scale > 1 ||
            event.target.closest('input,textarea,select,[contenteditable],pre,.code-block,.feature-reel')) return;
        const route = currentRoute();
        const touch = event.touches[0];
        gesture = {
            route, active: panels.get(route), animations: [],
            id: touch.identifier, x: touch.clientX, y: touch.clientY,
            lastX: touch.clientX, time: event.timeStamp
        };
    }, { passive: true });

    surface.addEventListener('touchmove', event => {
        const g = gesture;
        if (!g || g.settling) return;
        const point = event.touches[0];
        if (event.touches.length !== 1 || point.identifier !== g.id) return reset();
        const dx = point.clientX - g.x;
        const dy = point.clientY - g.y;
        if (!g.dragging) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 9) return;
            if (Math.abs(dx) <= Math.abs(dy) * 1.15 || !event.cancelable) {
                gesture = null;
                return;
            }
            const rect = shell.getBoundingClientRect();
            g.top = header.getBoundingClientRect().bottom;
            g.left = rect.left;
            g.width = Math.max(1, rect.width);
            g.lane = parseFloat(getComputedStyle(shell).getPropertyValue('--landscape-lane')) || 0;
            g.sourceLane = g.active.getBoundingClientRect().left - rect.left;
            g.dragging = true;
            if (g.route === 'pdf') g.active.style.setProperty('--export-y', g.active.getBoundingClientRect().top + 'px');
            g.active.classList.add('is-swipe-active');
            surface.classList.add('is-swiping');
            window.dispatchEvent(new Event('delavnica:dragstart'));
        }
        if (event.cancelable) event.preventDefault();
        prepare(g, dx < 0 ? 1 : -1);
        g.velocity = (point.clientX - g.lastX) / Math.max(1, event.timeStamp - g.time);
        g.lastX = point.clientX;
        g.time = event.timeStamp;
        g.offset = Math.max(-g.travel, Math.min(g.travel, dx)) * (g.target ? 1 : .16);
        g.active.style.transform = transform(g.offset);
        if (g.target) g.target.style.transform = transform(g.offset + g.direction * g.travel);
    }, { passive: false });

    surface.addEventListener('touchend', event => {
        const g = gesture;
        if (!g || g.settling) return;
        if (!g.dragging) { gesture = null; return; }
        const touch = Array.from(event.changedTouches).find(point => point.identifier === g.id);
        if (!touch) return;
        if (event.cancelable) event.preventDefault();
        const distance = (g.x - touch.clientX) * g.direction;
        const flick = distance > 28 && event.timeStamp - g.time < 100 && -g.direction * g.velocity > .42;
        settle(g, flick || distance >= Math.min(110, Math.max(58, g.width * .2)));
    }, { passive: false });
    surface.addEventListener('touchcancel', () => {
        if (gesture && !gesture.settling) settle(gesture, false);
    }, { passive: true });

    // A dock tap, browser history or a rotation supersedes the pending swipe.
    window.addEventListener('delavnica:willnavigate', event => reset(event.detail.route));
    function interrupt() {
        if (gesture?.settling) finish(gesture);
        else reset();
    }
    window.addEventListener('resize', interrupt);
    window.addEventListener('pagehide', interrupt);
    window.addEventListener('delavnica:motionchange', interrupt);
    document.addEventListener('visibilitychange', interrupt);
}
