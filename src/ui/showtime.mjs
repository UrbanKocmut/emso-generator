import { currentRoute } from './router.mjs';

// Each Blender action is a finite 42-frame WebP. Keep the high-resolution
// poster in the DOM between takes and never queue work for a hidden panel.
const motifs = {
    emso: ['✓', '1', '3'], vat: ['%', '+', '='], jwt: ['✓', '◆', '✓'],
    json: ['{', '}', '◆'], qif: ['€', '●', '€'], pdf: ['▰', '+', '▰'],
    xml: ['<', '/', '>'], 'jwt-generator': ['+', '◆', '+'], 'image-resizer': ['↗', '▣', '↙']
};

export function initShowtime() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const brand = document.querySelector('.brand-mark');
    const cup = document.querySelector('.league-cup');
    const cards = [...document.querySelectorAll('.card-art')];
    const playing = new Map();
    const particles = new Set();
    let intro;
    let turn = 0;
    let timer;
    function enabled() {
        return !document.hidden && !reduced.matches && document.documentElement.dataset.motion !== 'paused';
    }
    function stop(image) {
        clearTimeout(playing.get(image)?.timer);
        playing.delete(image);
        if (image.dataset.poster) {
            image.src = image.dataset.poster;
            delete image.dataset.poster;
        }
    }
    async function play(image) {
        if (!image || !enabled() || playing.has(image)) return;
        const rect = image.getBoundingClientRect();
        if (!rect.width || rect.top >= innerHeight || rect.bottom <= 0) return;
        // Keep the poster painted during a cold download. A later navigation
        // can invalidate this request before even its first frame is decoded.
        const take = new Image();
        const entry = {};
        playing.set(image, entry);
        take.src = image.src.replace(/\.(webp|png)$/, '-action.webp');
        try {
            await take.decode();
        } catch {
            if (playing.get(image) === entry) playing.delete(image);
            return;
        }
        if (playing.get(image) !== entry) return;
        if (!enabled() || image.closest('[hidden],.toy-out-of-view')) return stop(image);
        image.dataset.poster = image.src;
        image.src = take.src;
        entry.timer = setTimeout(() => stop(image), 1900);
    }
    function burst(origin, id) {
        if (!enabled() || !origin?.animate || particles.size >= 24) return;
        const rect = origin.getBoundingClientRect();
        if (!rect.width || rect.bottom < 0 || rect.top > innerHeight) return;
        const accent = getComputedStyle(origin).getPropertyValue('--accent');
        const icons = motifs[id] || ['✦', '✧', '✦'];
        for (let i = 0; i < 14; i++) {
            const star = document.createElement('span');
            star.className = 'comet';
            star.setAttribute('aria-hidden', 'true');
            star.textContent = i % 2 ? '✦' : icons[i % 3];
            star.style.color = [accent, '#ffe282', '#fff'][i % 3];
            star.style.left = rect.left + rect.width / 2 + 'px';
            star.style.top = rect.top + rect.height / 2 + 'px';
            document.body.append(star);
            particles.add(star);
            const angle = Math.PI * 2 * i / 14;
            const x = Math.cos(angle) * (rect.width * .42 + 38 + Math.random() * 45);
            const y = Math.sin(angle) * (rect.height * .45 + 36) - 25;
            const motion = star.animate([
                { transform: 'translate(-50%, -50%) scale(0)', opacity: 0 },
                { transform: `translate(${x*.72}px,${y*.9}px) scale(1.09)`, opacity: 1, offset: .36 },
                { transform: `translate(${x}px,${y+48}px) rotate(${i%2 ? 110 : -42}deg) scale(.5)`, opacity: 0 }
            ], { duration: 590+Math.random()*350, easing: 'cubic-bezier(.15,.55,.42,1)' });
            motion.onfinish = motion.oncancel = () => { particles.delete(star); star.remove(); };
        }
    }

    function tick() {
        if (!enabled()) return;
        const onLauncher = currentRoute() === 'overview';
        if (!cup.closest('dialog').open) {
            const subjects = onLauncher
                ? cards.filter(image => !image.closest('[hidden],.toy-out-of-view'))
                : [document.querySelector('.tool-panel:not([hidden]) .tool-art')];
            const featured = onLauncher && document.querySelector('.feature.is-lit .feature-art');
            if (turn % 7 === 3) play(brand);
            else if (turn % 3 === 0 && featured?.offsetWidth) play(featured);
            else if (subjects.length) play(subjects[turn % subjects.length]);
            turn++;
        }
        timer = setTimeout(tick, onLauncher ? 1570 : 4900);
    }
    // OS launcher artwork is a PNG. Once the installed window opens, the
    // animated mark flies into the real header. A tap skips the whole take.
    function skipIntro() {
        if (!intro) return;
        intro.remove();
        intro = null;
        document.removeEventListener('pointerdown', skipIntro, true);
        document.removeEventListener('keydown', skipIntro, true);
    }
    function launch() {
        if (!enabled() || !brand.animate || !(navigator.standalone || matchMedia('(display-mode: standalone)').matches)) return;
        const box = brand.getBoundingClientRect();
        const width = Math.min(innerWidth * .42, 212);
        const dx = box.x + box.width / 2 - innerWidth / 2;
        const dy = box.y + box.height / 2 - innerHeight / 2;
        const mark = new Image(width, width);
        mark.src = new URL('assets/igralnica/mark-action.webp', window.DelavnicaRoot).href;
        mark.alt = '';
        intro = document.createElement('div');
        intro.className = 'launch-scene';
        intro.setAttribute('aria-hidden', 'true');
        intro.append(mark);
        document.body.append(intro);
        document.addEventListener('pointerdown', skipIntro, true);
        document.addEventListener('keydown', skipIntro, true);
        mark.animate([
            { transform: 'scale(.32) rotate(-23deg)' },
            { transform: 'scale(1.13) rotate(6deg)', offset: .19 },
            { transform: 'scale(1)', offset: .56 },
            { transform: `translate(${dx}px,${dy}px) scale(${box.width / width})` }
        ], { duration: 1540, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'both' });
        const fade = intro.animate([{ opacity: 1 }, { opacity: 1, offset: .64 }, { opacity: 0 }], 1580);
        fade.onfinish = skipIntro;
    }
    function reset() {
        skipIntro();
        clearTimeout(timer);
        playing.forEach((_, image) => stop(image));
        particles.forEach(star => { star.getAnimations().forEach(animation => animation.cancel()); star.remove(); });
        particles.clear();
        if (!enabled()) return;
        if (currentRoute() !== 'overview') play(document.querySelector('.tool-panel:not([hidden]) .tool-art'));
        timer = setTimeout(tick, currentRoute() === 'overview' ? 770 : 4350);
    }
    for (const image of [brand, ...cards, ...document.querySelectorAll('.feature-art,.tool-art')]) {
        const target = image.closest('a') || image;
        target.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') play(image); });
        target.addEventListener('focus', () => play(image));
    }
    document.querySelectorAll('.league-button').forEach(button => button.addEventListener('click', () => play(cup)));
    document.addEventListener('click', event => {
        const button = event.target.closest('.button.primary, .promo-next, .filters button, .sound-switch, .wordmark');
        if (button) burst(button, currentRoute());
    }, true);
    let lastResult = 0;
    window.addEventListener('delavnica:toolresult', event => {
        const { success, tool } = event.detail;
        if (!enabled() || tool !== currentRoute() || !success || performance.now() - lastResult < 800) return;
        lastResult = performance.now();
        const art = document.querySelector(`[data-panel="${tool}"] .tool-art`);
        play(art);
        burst(art, tool);
    });
    document.addEventListener('visibilitychange', reset);
    window.addEventListener('delavnica:routechange', ({ detail }) => {
        reset();
        if (detail.swipe || !matchMedia('(max-width: 860px)').matches) return;
        const art = document.querySelector('.tool-panel:not([hidden]) .tool-art');
        if (art) burst(art, detail.route);
    });
    window.addEventListener('delavnica:motionchange', reset);
    reset();
    launch();
}
