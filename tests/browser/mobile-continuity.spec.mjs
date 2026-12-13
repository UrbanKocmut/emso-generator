import { test, expect } from '@playwright/test';
import tools from '../../assets/js/tool-registry.js';

test.use({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    reducedMotion: 'no-preference', serviceWorkers: 'block'
});

// Sample every rendering opportunity, including the frame which promotes a swipe preview.
async function observeFrames(page) {
    await page.evaluate(async () => {
        await document.fonts.ready;
        const main = document.querySelector('#main-content');
        const bar = document.querySelector('.masthead');
        const dock = document.querySelector('.sidebar');
        const state = window.frameAudit = { frames: 0, drags: 0, failures: [] };
        function frame() {
            state.frames++;
            const panels = [...main.querySelectorAll('[data-panel]:not([hidden])')];
            const active = panels.find(p => !p.inert);
            const preview = panels.find(p => p.inert);
            const box = bar.getBoundingClientRect();
            const check = (ok, message) => {
                if (!ok && state.failures.length < 8) state.failures.push([state.frames, location.pathname, message]);
            };
            check(Math.abs(box.top) < 1, 'floating header');
            check(document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
                'drag enlarged the document');
            check(panels.length === (preview ? 2 : 1) && active, 'missing or duplicated screen');
            check(active?.dataset.panel === dock.querySelector('[aria-current]')?.dataset.route, 'route differs from tab');
            if (active) {
                const b = active.getBoundingClientRect();
                check(b.width > 0 && b.bottom > box.bottom && +getComputedStyle(active).opacity === 1, 'empty frame');
                if (preview) {
                    state.drags++;
                    if (active.dataset.panel !== 'overview') {
                        const bar = dock.getBoundingClientRect();
                        const view = visualViewport;
                        check(bar.left >= -1 && bar.right <= view.width + 1 &&
                            bar.bottom <= view.height + 1, 'dock moved outside the visual viewport');
                    }
                    const p = preview.getBoundingClientRect();
                    const gap = Math.min(Math.abs(b.right - p.left), Math.abs(p.right - b.left));
                    check(gap < 1.1, 'swipe seam ' + gap);
                    check(Math.abs(p.top - box.bottom) < 1, 'preview moved vertically');
                } else if (active.dataset.panel !== 'overview' && !document.querySelector('dialog[open]')) {
                    const tab = dock.querySelector('[aria-current]').getBoundingClientRect();
                    check(tab.width > 0 && tab.bottom <= innerHeight + 1, 'lost dock');
                }
            }
            if (!state.done) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    });
}

async function stopFrames(page) {
    const audit = await page.evaluate(() => {
        window.frameAudit.done = true;
        return window.frameAudit;
    });
    expect(audit.failures).toEqual([]);
    expect(audit.frames).toBeGreaterThan(5);
    return audit;
}

async function finger(page) {
    const session = await page.context().newCDPSession(page);
    const send = (type, x, y) => session.send('Input.dispatchTouchEvent', {
        type, touchPoints: x == null ? [] : [{ x, y, id: 1 }]
    });
    return async (xs, y, cancel = false) => {
        await send('touchStart', xs[0], y);
        for (const x of xs.slice(1)) await send('touchMove', x, y);
        await send(cancel ? 'touchCancel' : 'touchEnd');
    };
}

test('completed swipes play the destination sound, even on first touch and after an interruption', async ({ page }) => {
    // An empty standalone registry once stopped the entire UI before audio could start.
    await page.route('**/tool-registry.js', route => route.fulfill({ contentType: 'text/javascript', body: '' }));
    await page.addInitScript(() => {
        window.tones = [];
        const set = AudioParam.prototype.setValueAtTime;
        AudioParam.prototype.setValueAtTime = function (hz, time) {
            if (hz > 20) window.tones.push(hz);
            return set.call(this, hz, time);
        };
        // Check the rendered samples too. Scheduling notes alone can pass
        // while a suspended audio context produces silence.
        const connect = AudioNode.prototype.connect;
        AudioNode.prototype.connect = function (to, ...args) {
            if (to === this.context.destination && !window.meter) {
                const meter = window.meter = this.context.createAnalyser();
                meter.fftSize = 8192;
                connect.call(this, meter);
                const samples = new Float32Array(meter.fftSize);
                function listen() {
                    if (meter.context.state === 'closed') return;
                    meter.getFloatTimeDomainData(samples);
                    if (samples.some(x => Math.abs(x) > .005)) window.audible = true;
                    else requestAnimationFrame(listen);
                }
                listen();
            }
            return connect.call(this, to, ...args);
        };
    });
    await page.goto('/emso/');
    const drag = await finger(page);
    const swipe = cancel => drag([310, 255, 201, 140, 80], 137, cancel);
    const tones = () => page.evaluate(() => window.tones.splice(0));
    const sound = page.locator('.sound-switch');
    await expect(sound).toBeVisible();
    expect(await tones()).toEqual([]);
    await swipe(false);
    await expect(page).toHaveURL(/\/davcna-stevilka\/$/);
    await page.waitForFunction(() => window.audible);
    expect(await tones()).toEqual([880, 1175, 1760]);
    await swipe(true);
    expect(await tones()).toEqual([]);
    await page.evaluate(() => window.meter.context.suspend());
    await page.locator('.tool-strip [data-route=jwt]').tap();
    await expect.poll(() => page.evaluate(() => window.meter.context.state)).toBe('running');
    expect(await tones()).toEqual([430, 210, 860]);
    await page.evaluate(() => window.meter.context.close());
    await page.locator('.mobile-home-link').tap();
    await page.waitForFunction(() => window.tones.length);
    expect(await tones()).toEqual([659, 988]);
    await drag([310, 250, 190, 130, 70], 144);
    expect(await tones()).toEqual([340, 440, 554]);
    await sound.tap();
    await page.locator('.tool-card[data-route=emso]').tap();
    await swipe(false);
    await expect(page).toHaveURL(/\/davcna-stevilka\/$/);
    expect(await tones()).toEqual([]);
});

test('showcase, app library, dock and quick switcher keep their own touch targets', async ({ page }) => {
    await page.goto('/');
    const drag = await finger(page);
    const reel = page.locator('.feature-reel');
    const card = page.locator('.tool-card[data-route="json"]');
    await expect.poll(() => reel.evaluate(el => el.clientWidth)).toBe(390);
    await drag([315, 282, 230, 160, 92, 48, 30], 144);
    // Tap on the very next frame after a flick. Waiting a few hundred
    // milliseconds here would mask the browser swallowing that first tap.
    await page.waitForFunction(() => document.querySelector('.feature-reel').scrollLeft === 390);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('.feature.is-lit')).toHaveAttribute('data-route', 'pdf');
    await page.locator('.feature-dots button').last().tap();
    await expect.poll(() => reel.evaluate(el => Math.round(el.scrollLeft))).toBe(1170);
    await page.locator('.feature.is-lit').tap();
    await expect(page).toHaveURL(/\/jwt-generator\/$/);
    await page.locator('.mobile-home-link').tap();
    await expect(page.locator('.feature.is-lit')).toHaveAttribute('data-route', 'jwt-generator');
    await card.tap();
    await page.locator('#json-input').fill('{"retained":true}');
    const open = page.locator('.open-switch');
    const sheet = page.locator('#quick-switch');
    await open.tap();
    await expect(sheet.locator('a')).toHaveCount(tools.length);
    await expect(sheet.locator('[aria-current]')).toHaveAttribute('data-route', 'json');
    await sheet.locator('[data-route="image-resizer"]').tap();
    await expect(sheet).toBeHidden();
    await expect(page).toHaveURL(/\/image-resizer\/$/);
    await open.tap();
    const grip = sheet.locator('.switch-grip');
    await grip.evaluate(el => el.closest('dialog').getAnimations().forEach(a => a.finish()));
    const b = await grip.boundingBox();
    await page.mouse.move(b.x + 82, b.y + 22);
    await page.mouse.down();
    await page.mouse.move(b.x + 82, b.y + 114, { steps: 6 });
    await page.mouse.up();
    await expect(sheet).toBeHidden();
    await page.goBack();
    await expect(page.locator('#json-input')).toHaveValue('{"retained":true}');
    await expect(page.locator('.sidebar [aria-current]')).toBeInViewport({ ratio: 1 });
});

test('adjacent workspaces stay joined on real drags, reversals, cancellation and release', async ({ page }) => {
    await page.goto('/json/');
    await observeFrames(page);
    const drag = await finger(page);
    await drag([302, 270, 225, 175, 140, 101, 82], 143, true);
    await expect(page.locator('.is-swipe-target')).toHaveCount(0);
    await expect(page).toHaveURL(/\/json\/$/);
    await drag([300, 240, 171, 224, 279, 314], 158);
    await expect(page.locator('.is-swipe-target')).toHaveCount(0);
    await expect(page).toHaveURL(/\/json\/$/);
    await page.evaluate(() => scrollTo({ top: 460, behavior: 'instant' }));
    // Start in the gutter, outside the editor.
    await drag([381, 352, 310, 265, 205, 178, 107, 83], 217);
    await expect(page).toHaveURL(/\/sparkasse-csv-qif\/$/);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await drag([61, 93, 120, 173, 206, 262, 325], 137);
    await expect(page).toHaveURL(/\/json\/$/);
    const audit = await stopFrames(page);
    expect(audit.drags).toBeGreaterThan(4);
});

test('a long right swipe keeps the dock fixed when the browser toolbar changes height', async ({ page }) => {
    await page.goto('/image-resizer/');
    const dock = page.locator('.sidebar');
    const strip = page.locator('.tool-strip');
    await expect(dock.locator('[aria-current]')).toBeInViewport({ ratio: 1 });
    const box = await dock.boundingBox();
    const left = await strip.evaluate(el => el.scrollLeft);
    const session = await page.context().newCDPSession(page);
    const move = (type, x) => session.send('Input.dispatchTouchEvent', {
        type, touchPoints: x == null ? [] : [{ x, y: 145, id: 1 }]
    });
    await move('touchStart', 40);
    for (const x of [70, 140, 200, 300]) await move('touchMove', x);
    await expect(page.locator('.is-swipe-target')).toHaveAttribute('data-panel', 'jwt-generator');
    expect(await dock.boundingBox()).toEqual(box);
    expect(await strip.evaluate(el => el.scrollLeft)).toBe(left);
    await page.setViewportSize({ width: 390, height: 782 });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await move('touchMove', 365);
    await expect(page.locator('.is-swipe-active')).toBeVisible();
    expect((await page.locator('.is-swipe-target').boundingBox()).x).toBeCloseTo(-65, 0);
    expect((await dock.boundingBox()).y).toBeCloseTo(box.y - 62, 0);
    await move('touchEnd');
    await expect(page).toHaveURL(/\/jwt-generator\/$/);
    await expect(dock.locator('[aria-current]')).toBeInViewport({ ratio: 1 });
});

test('a second gesture grabs the visible position instead of jumping to either endpoint', async ({ page }) => {
    await page.goto('/emso/');
    for (const dx of [42, -42]) {
        const { jump, travel } = await page.evaluate(dx => {
            const main = document.querySelector('#main-content');
            const next = document.querySelector('[data-panel="vat"]');
            function touch(type, x, identifier) {
                const point = new Touch({ target: main, identifier, clientX: x, clientY: 120 });
                main.dispatchEvent(new TouchEvent(type, {
                    bubbles: true, cancelable: true, touches: type === 'touchend' ? [] : [point], changedTouches: [point]
                }));
            }
            touch('touchstart', 300, 1);
            touch('touchmove', 184, 1);
            touch('touchend', 184, 1);
            // Freeze partway through the glide for a deterministic handoff.
            const glide = document.getAnimations().find(a => a.id === 'tool-glide');
            glide.pause();
            glide.currentTime = 31;
            const before = next.getBoundingClientRect().x;
            touch('touchstart', 180, 2);
            const grabbed = next.getBoundingClientRect().x;
            touch('touchmove', 180 + dx, 2);
            const moved = next.getBoundingClientRect().x;
            touch('touchmove', 180 + dx * 3, 2);
            touch('touchend', 180 + dx * 3, 2);
            return { jump: grabbed - before, travel: moved - before };
        }, dx);
        expect(jump).toBeCloseTo(0, 0);
        expect(travel).toBeCloseTo(dx, 0);
        await expect(page.locator('.is-swipe-target')).toHaveCount(0);
        await expect(page.locator('[data-panel]:visible')).toHaveAttribute('data-panel', dx > 0 ? 'emso' : 'jwt');
    }
});

test('landscape glides account for the side rail on both sides of Home', async ({ page }) => {
    await page.setViewportSize({ width: 932, height: 430 });
    await page.goto('/emso/');
    await observeFrames(page);
    const drag = await finger(page);
    await drag([160, 224, 351, 490, 606, 780], 124);
    await expect(page.locator('.overview-panel:not([inert])')).toBeVisible();
    await drag([845, 753, 661, 555, 442, 308, 202], 338);
    await expect(page).toHaveURL(/\/emso\/$/);
    await drag([845, 750, 639, 509, 410, 302], 127);
    await expect(page).toHaveURL(/\/davcna-stevilka\/$/);
    await drag([154, 224, 370, 545, 720, 816], 119);
    await expect(page).toHaveURL(/\/emso\/$/);
    const audit = await stopFrames(page);
    expect(audit.drags).toBeGreaterThan(4);
});

test('burst navigation and browser history never paint an empty or stale workspace', async ({ page }) => {
    await page.goto('/emso/');
    await observeFrames(page);
    await page.locator('#emso-count').fill('37');
    await page.evaluate(async ids => {
        for (const id of ids) {
            document.querySelector('.tool-nav [data-route="' + id + '"]').click();
            await new Promise(requestAnimationFrame);
            const active = document.querySelector('[data-panel]:not([hidden])');
            if (active?.dataset.panel !== id) throw new Error('Stale screen ' + id);
        }
    }, [...tools.map(t => t.id), 'overview', ...tools.map(t => t.id).reverse()]);
    await expect(page.locator('#emso-count')).toHaveValue('37');
    await page.goBack();
    await expect(page).toHaveURL(/\/davcna-stevilka\/$/);
    await page.goForward();
    await expect(page.locator('#emso-count')).toHaveValue('37');
    await stopFrames(page);
});

test('slow startup preserves the library and dock geometry', async ({ page }) => {
    for (const [url, selector] of [['/', '.overview-grid'], ['/jwt-generator/', '.tool-strip [aria-current]']]) {
        let release;
        const delay = new Promise(resolve => { release = resolve; });
        await page.route('**/toolbox-ui.js', route => delay.then(() => route.continue()), { times: 1 });
        await page.goto(url, { waitUntil: 'commit' });
        const target = page.locator(selector);
        await expect(target).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        if (url !== '/') await expect(target).toBeInViewport({ ratio: 1 });
        const before = await target.boundingBox();
        release();
        await page.waitForLoadState('load');
        await expect(page.locator('.open-switch')).toHaveJSProperty('hidden', false);
        expect(await target.boundingBox()).toEqual(before);
    }
});

test('a late animation download never replaces the next tool or blanks the poster', async ({ page }) => {
    let release;
    const slow = new Promise(resolve => { release = resolve; });
    await page.route('**/emso-action.webp', route => slow.then(() => route.continue()));
    const request = page.waitForRequest('**/emso-action.webp');
    await page.goto('/emso/', { waitUntil: 'domcontentloaded' });
    await request;
    const art = page.locator('[data-panel="emso"] .tool-art');
    await expect(art).toHaveAttribute('src', /\/emso\.webp$/);
    await art.evaluate(img => img.decode());
    await page.locator('.tool-nav-link[data-route=vat]').tap();
    const incoming = page.locator('[data-panel="vat"] .tool-art');
    release();
    await expect(incoming).toHaveAttribute('src', /vat-action\.webp$/);
    await expect(art).toHaveAttribute('src', /\/emso\.webp$/);
    await page.locator('.motion-switch').tap();
    await expect(incoming).toHaveAttribute('src', /\/vat\.webp$/);
    await expect(page.locator('.motion-flight, [data-poster]')).toHaveCount(0);
});
