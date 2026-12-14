// Decorative effects never read the contents of a field, file or result.
const colors = ['#ffcc2e', '#53eaff', '#ff73b4', '#b69bff', '#88ee72'];
const active = new Set();
const turn = Math.PI * 2;

export function clearFlourishes() {
    for (const layer of active) retire(layer);
}

function retire(layer) {
    for (const animation of layer.getAnimations({ subtree: true })) animation.cancel();
    active.delete(layer);
    layer.remove();
}

function frame(x, y, size = 1, angle = 0, flip = 0, opacity = 1) {
    return { transform: `translate(${x}px,${y}px) rotate(${angle}deg) rotateY(${flip}deg) scale(${size})`, opacity };
}

// One group per gesture. Even a fast sweep across the tray has a fixed cost.
export function flourish(origin, effect) {
    if (!origin?.animate || document.hidden || document.documentElement.dataset.motion === 'paused' ||
        matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)').matches) return;
    const rect = origin.getBoundingClientRect();
    if (!rect.width || rect.bottom < 0 || rect.top >= innerHeight || rect.right < 0 || rect.left >= innerWidth) return;
    if (active.size >= 3) retire(active.values().next().value);
    const layer = document.createElement('span');
    layer.className = 'flourish';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.setProperty('--x', rect.left + rect.width / 2 + 'px');
    layer.style.setProperty('--y', rect.top + rect.height / 2 + 'px');
    const radius = Math.max(26, Math.min(rect.width, rect.height, 160) * .48);
    const accent = getComputedStyle(origin).getPropertyValue('--accent');
    (origin.closest('dialog') || document.body).append(layer);
    active.add(layer);

    let pending = 0;
    function emit(shape, frames, duration, delay = 0, color = accent) {
        const piece = document.createElement('i');
        piece.className = shape;
        piece.style.color = color;
        layer.append(piece);
        const motion = piece.animate(frames, { id: 'flourish-' + effect, duration, delay, fill: 'both' });
        pending++;
        motion.onfinish = motion.oncancel = () => {
            if (--pending) return;
            layer.remove();
            active.delete(layer);
        };
    }

    // Sample a parabola so the peak slows down and the falling pieces accelerate.
    function toss(shape, x, height, endY, delay, index) {
        const frames = Array.from({ length: 11 }, (_, i) => {
            const t = i / 10;
            const size = Math.min(1, t * 5, (1 - t) * 4);
            const spin = x < 0 ? -1 : 1;
            return frame(t * x, endY * t - 4 * height * t * (1 - t), size,
                spin * t * (shape === 'coin' ? 45 : 240), t * (shape === 'coin' ? 540 : 250));
        });
        emit(shape, frames, 730 + index % 4 * 78, delay, colors[index % colors.length]);
    }

    function rays(shape, count, distance, inward = false) {
        for (let i = 0; i < count; i++) {
            const a = i * turn / count;
            const dx = Math.cos(a) * distance, dy = Math.sin(a) * distance;
            const frames = [
                frame(dx * .27, dy * .27, 0), frame(dx * .78, dy * .78, 1, 45),
                frame(dx, dy, .77, 95), frame(dx * 1.1, dy * 1.1, 0, 144)
            ];
            emit(shape, inward ? frames.reverse() : frames, 525, (i % 3) * 48, colors[i % colors.length]);
        }
    }

    function ripples(shape, color) {
        for (let i = 0; i < 2; i++) emit(shape, [
            frame(0, 0, .35, -14, 0, 0), frame(0, 0, radius / 37, 0),
            frame(0, 0, radius / 22, 8, 0, 0)
        ], 565, i * 120, i ? '#fff' : color);
    }

    switch (effect) {
        case 'collect':
            emit('aura', [
                frame(0, 0, 1.8, 41, 0, 0), frame(0, 0, 1.25, 16, 0, .6),
                frame(0, 0, .96, -8, 0, .93), frame(0, 0, .1, -28, 0, 0)
            ], 555);
            break;
        case 'league':
        case 'vat':
        case 'qif': {
            const trophy = effect === 'league';
            const count = trophy ? 20 : 6;
            for (let i = 0; i < count; i++) {
                const side = i % 2 ? 1 : -1;
                const shape = trophy && i % 3 ? 'ribbon' : 'coin';
                toss(shape, side * (trophy ? 80 + (i * 43) % 145 : 30 + i * 16),
                    trophy ? 74 + i % 5 * 7 : radius + 21 + i % 3 * 12, trophy ? 210 : 18, i * 18, i);
            }
            break;
        }
        case 'jwt':
        case 'mute':
            ripples('shockwave', effect === 'jwt' ? '#78ffdd' : '#c1eaff');
            break;
        case 'json':
        case 'clear':
            rays('cube', 8, radius + 34, true);
            break;
        case 'pdf':
        case 'copy':
            for (let i = 0; i < 5; i++) toss('sheet', (i - 2) * 43, radius + 38 + i % 2 * 24, 27, i * 54, i);
            break;
        case 'xml':
            for (let i = 0; i < 8; i++) {
                const frames = Array.from({ length: 13 }, (_, j) => {
                    const a = i * turn / 8 + j * .31, r = radius * (.55 + j / 12);
                    return frame(Math.cos(a) * r, Math.sin(a) * r, Math.sin(j * Math.PI / 12), j * 18);
                });
                emit('glitter', frames, 750);
            }
            break;
        case 'image-resizer':
            ripples('frame', accent);
            rays('glitter', 4, radius + 20);
            break;
        case 'sound':
        case 'bubbles':
            for (let i = 0; i < 7; i++) {
                const x = (i - 3) * 18;
                const y = effect === 'sound' ? 55 : -85;
                emit(effect === 'sound' ? 'note' : 'bubble', [
                    frame(0, 0, 0), frame(x * .75, y * .5, .82, -24),
                    frame(x, y * .82, 1, 12), frame(x * 1.13, y, 1.23, -10, 0, 0)
                ], 560 + (i % 3) * 150, i * 55, colors[i % colors.length]);
            }
            break;
        case 'bloom':
            emit('aura', [
                frame(0, 0, .08, 0, 0, 0), frame(0, 0, .72, 15, 0, .9),
                frame(0, 0, 1, 25, 0, .84), frame(0, 0, 1.19, 34, 0, .65),
                frame(0, 0, 2.45, 54, 0, .32), frame(0, 0, 4.6, 70, 0, 0)
            ], 820);
            rays('petal', 10, 74);
            break;
        case 'jwt-generator':
            rays('spark', 12, radius + 23);
            break;
        case 'land':
            for (let i = 0; i < 6; i++) {
                const dx = (i % 2 ? 1 : -1) * (radius * .54 + i * 5);
                emit('puff', [
                    frame(dx * .6, radius * .77, 0), frame(dx, radius * .81, 1),
                    frame(dx * 1.41, radius * .66, 1.25, 0, 0, .66),
                    frame(dx * 1.62, radius * .4, .64, 0, 0, 0)
                ], 396 + i * 21, i * 12);
            }
            break;
        default:
            rays('glitter', 7, radius + 18);
    }
}
