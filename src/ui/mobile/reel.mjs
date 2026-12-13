// A short, interruptible snap keeps the next tap available immediately after a flick.
export function initFeatureReel(reel, reduced, playSwipe) {
    const slides = [...reel.children];
    const dots = [...document.querySelectorAll('.feature-dots button')];
    let index = 0;
    let pointer;
    let frame;
    let suppress = false;

    function select(next, smooth = true) {
        cancelAnimationFrame(frame);
        index = Math.max(0, Math.min(slides.length - 1, next));
        slides.forEach((slide, i) => {
            slide.classList.toggle('is-lit', i === index);
            dots[i].setAttribute('aria-pressed', String(i === index));
        });
        const from = reel.scrollLeft;
        const to = index * reel.clientWidth;
        if (!smooth || reduced.matches || document.documentElement.dataset.motion === 'paused' || from === to) {
            reel.scrollLeft = to;
            return;
        }
        const start = performance.now();
        function step(time) {
            const t = Math.max(0, Math.min(1, (time - start) / 210));
            reel.scrollLeft = to + (from - to) * (1 - t) ** 3;
            if (t < 1) frame = requestAnimationFrame(step);
        }
        frame = requestAnimationFrame(step);
    }

    reel.classList.add('is-interactive');
    reel.addEventListener('dragstart', event => event.preventDefault());
    reel.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button || window.visualViewport?.scale > 1) return;
        suppress = false;
        pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
    });
    reel.addEventListener('pointermove', event => {
        if (event.pointerId !== pointer?.id) return;
        const dx = pointer.x - event.clientX;
        if (!pointer.moving) {
            const dy = pointer.y - event.clientY;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
            if (Math.abs(dy) >= Math.abs(dx)) { pointer = null; return; }
            pointer.moving = true;
            suppress = true;
            cancelAnimationFrame(frame);
            pointer.left = reel.scrollLeft;
            reel.setPointerCapture(event.pointerId);
        }
        reel.scrollLeft = pointer.left + dx;
    });
    // Cancel only the horizontal gesture we own. Otherwise the browser can
    // start a fling and consume the user's next tap to stop it.
    reel.addEventListener('touchmove', event => {
        if (pointer?.moving && event.touches.length === 1 && event.cancelable) event.preventDefault();
    }, { passive: false });
    function settle(event) {
        if (event.pointerId !== pointer?.id) return;
        const start = pointer;
        pointer = null;
        if (!start.moving) return;
        const dx = start.x - event.clientX;
        const threshold = event.timeStamp - start.time < 230 ? 26 : reel.clientWidth * .19;
        const advance = event.type === 'pointerup' && Math.abs(dx) > threshold;
        const previous = index;
        select(index + (advance ? Math.sign(dx) : 0));
        if (previous !== index) playSwipe(event, slides[index].dataset.route);
    }
    reel.addEventListener('pointerup', settle);
    reel.addEventListener('pointercancel', settle);
    // Taking capture from the pressed link also emits a bubbling loss on that link.
    reel.addEventListener('lostpointercapture', event => {
        if (event.target === reel) settle(event);
    });
    reel.addEventListener('click', event => {
        if (suppress && event.detail) event.preventDefault();
        suppress = false;
    }, true);
    slides.forEach((slide, i) => slide.addEventListener('focus', () => select(i, false)));
    dots.forEach((dot, i) => dot.addEventListener('click', () => select(i)));
    function align() {
        pointer = null;
        select(index, false);
    }
    new ResizeObserver(align).observe(reel);
    window.addEventListener('delavnica:motionchange', align);
    select(index, false);
}
