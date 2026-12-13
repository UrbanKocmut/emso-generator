import { byId } from '../shared.mjs';
import { currentRoute, navigate, ROUTE_SEQUENCE } from '../router.mjs';

const compact = matchMedia('(max-width: 860px), (orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const transform = x => 'translate3d(' + x + 'px,0,0)';

export function initSwipeNavigation(playSwipe) {
    const surface = byId('main-content');
    const track = surface.querySelector('.swipe-track');
    const header = document.querySelector('.masthead');
    const shell = surface.closest('.app-shell');
    const panels = ROUTE_SEQUENCE.map(route => surface.querySelector('[data-panel="' + route + '"]'));
    const laneWidth = () => parseFloat(getComputedStyle(shell).getPropertyValue('--landscape-lane')) || 0;
    let motion;
    let finger;

    function clear(panel, selected) {
        panel.hidden = panel.dataset.panel !== selected;
        panel.classList.remove('is-swipe-active', 'is-swipe-target');
        for (const prop of ['transform', 'top', 'left', 'width', '--export-y']) panel.style.removeProperty(prop);
        panel.removeAttribute('aria-hidden');
        panel.inert = false;
    }

    function reset(selected = currentRoute()) {
        finger = null;
        if (!motion) return;
        motion.glide?.cancel();
        track.style.removeProperty('transform');
        surface.classList.remove('is-swiping', 'is-swipe-settling');
        for (const panel of motion.visible) clear(panel, selected);
        motion = null;
    }

    function finish(m) {
        if (m !== motion) return;
        const next = ROUTE_SEQUENCE[m.goal];
        const commit = m.goal !== m.origin && currentRoute() === ROUTE_SEQUENCE[m.origin];
        // An animation can finish between the next touchstart and its first move.
        const pending = finger;
        reset(commit ? next : currentRoute());
        if (commit) navigate(next, { swipe: true });
        finger = pending;
    }

    function begin() {
        const rect = shell.getBoundingClientRect();
        const lane = laneWidth();
        const origin = ROUTE_SEQUENCE.indexOf(currentRoute());
        const active = panels[origin];
        const top = header.getBoundingClientRect().bottom;
        const content = surface.getBoundingClientRect();
        active.classList.add('is-swipe-active');
        if (active.dataset.panel === 'pdf') active.style.setProperty('--export-y', content.top + 'px');
        return {
            origin, goal: origin, visible: new Set([active]), x: 0,
            width: rect.width, lane, travel: rect.width - lane,
            left: content.left - rect.left, top, y: top - content.top
        };
    }

    function show(m, index) {
        const panel = panels[index];
        if (!panel || m.visible.has(panel)) return;
        // Put both workspaces on the same track. Only the track moves, so an
        // engine cannot composite the old and new panels a frame apart.
        const lane = index === 0 ? 0 : m.lane;
        panel.inert = true;
        panel.setAttribute('aria-hidden', 'true');
        panel.classList.add('is-swipe-target');
        panel.style.left = lane - m.left + 'px';
        panel.style.width = m.width - lane + 'px';
        panel.style.top = m.y + 'px';
        panel.style.transform = transform((index - m.origin) * m.travel);
        if (panel.dataset.panel === 'pdf') panel.style.setProperty('--export-y', m.top + 'px');
        panel.hidden = false;
        m.visible.add(panel);
    }

    function grab(f) {
        const m = motion ??= begin();
        if (m.glide) {
            // Read the displayed position once, before cancelling the old glide.
            // A second swipe can continue or reverse without snapping to a tab.
            m.x = track.getBoundingClientRect().left - surface.getBoundingClientRect().left;
            m.glide.cancel();
            m.glide = null;
        }
        f.start = m.x;
        f.dragging = true;
        surface.classList.remove('is-swipe-settling');
        surface.classList.add('is-swiping');
        window.dispatchEvent(new Event('delavnica:dragstart'));
    }

    function settle() {
        finger = null;
        const m = motion;
        if (!m || m.glide) return;
        const destination = (m.origin - m.goal) * m.travel;
        const distance = Math.abs(destination - m.x);
        if (distance < .5 || reduced.matches || document.documentElement.dataset.motion === 'paused' ||
            !track.animate) return finish(m);
        surface.classList.replace('is-swiping', 'is-swipe-settling');
        const duration = Math.min(296, 132 + distance / m.travel * 185);
        const glide = m.glide = track.animate([
            { transform: transform(m.x) }, { transform: transform(destination) }
        ], { id: 'tool-glide', duration, easing: 'cubic-bezier(.24,.56,.27,1)', fill: 'both' });
        glide.onfinish = () => { if (m.glide === glide) finish(m); };
    }

    surface.addEventListener('touchstart', event => {
        if (event.touches.length !== 1) return settle();
        // Native controls, the feature reel and a zoomed page own their gestures.
        if (!compact.matches || window.visualViewport?.scale > 1 ||
            event.target.closest('input,textarea,select,[contenteditable],pre,.code-block,.feature-reel')) return;
        const touch = event.touches[0];
        finger = {
            id: touch.identifier, x: touch.clientX, y: touch.clientY,
            lastX: touch.clientX, time: event.timeStamp
        };
    }, { passive: true });

    surface.addEventListener('touchmove', event => {
        const f = finger;
        if (!f) return;
        const point = event.touches[0];
        if (event.touches.length !== 1 || point.identifier !== f.id) return settle();
        const dx = point.clientX - f.x;
        if (!f.dragging) {
            const dy = point.clientY - f.y;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
            if (Math.abs(dx) <= Math.abs(dy) * 1.15 || !event.cancelable) {
                finger = null;
                return;
            }
            grab(f);
        }
        if (event.cancelable) event.preventDefault();
        const m = motion;
        const direction = dx < 0 ? 1 : -1;
        if (direction !== f.direction) {
            if (f.direction && !f.start && m.origin === m.goal) {
                const prior = panels[m.goal + f.direction];
                if (m.visible.delete(prior)) clear(prior, currentRoute());
            }
            f.direction = direction;
            f.next = m.goal + direction;
            show(m, f.next);
        }
        f.velocity = (point.clientX - f.lastX) / Math.max(1, event.timeStamp - f.time);
        f.lastX = point.clientX;
        f.time = event.timeStamp;
        // A reversal can reach its destination before the finger reaches the
        // edge. Don't drag past it into an unmounted workspace.
        const next = panels[f.next] ? f.next : m.goal;
        const limit = (m.origin - next) * m.travel;
        const beyond = (limit - f.start - dx) * direction;
        const resistance = panels[f.next] ? 0 : .16;
        m.x = beyond > 0 ? limit - direction * beyond * resistance : f.start + dx;
        track.style.transform = transform(m.x);
    }, { passive: false });

    surface.addEventListener('touchend', event => {
        const f = finger;
        if (!f?.dragging) { finger = null; return; }
        const touch = Array.from(event.changedTouches).find(point => point.identifier === f.id);
        if (!touch) return;
        if (event.cancelable) event.preventDefault();
        const distance = (f.x - touch.clientX) * f.direction;
        const speed = event.timeStamp - f.time < 100 ? -f.direction * f.velocity : 0;
        const flick = distance > 28 && speed > .42;
        const pulledBack = speed < -.5 && distance < motion.travel * .5;
        if (panels[f.next] && !pulledBack && (flick || distance >= Math.min(110, Math.max(58, motion.travel * .2)))) {
            motion.goal = f.next;
            // Unlock audio on the touch itself, before the glide completes.
            playSwipe(event, ROUTE_SEQUENCE[f.next]);
        }
        settle();
    }, { passive: false });
    surface.addEventListener('touchcancel', settle, { passive: true });

    window.addEventListener('delavnica:willnavigate', event => reset(event.detail.route));
    function interrupt() {
        if (motion?.glide) finish(motion);
        else reset();
        finger = null;
    }
    window.addEventListener('resize', () => {
        // Browser chrome and the software keyboard often change height mid-drag.
        if (motion && compact.matches && Math.abs(shell.getBoundingClientRect().width - motion.width) < 1 &&
            laneWidth() === motion.lane) return;
        interrupt();
    });
    window.addEventListener('pagehide', interrupt);
    window.addEventListener('delavnica:motionchange', interrupt);
    document.addEventListener('visibilitychange', interrupt);
}
