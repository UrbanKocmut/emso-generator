import { expect, test } from '@playwright/test';
import tools from '../../assets/js/tool-registry.js';

test('phone filters, bottom dock and return flight retain the selected category', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    await page.goto('/');
    for (const group of ['generate', 'code', 'files']) {
        await page.locator(`[data-filter="${group}"]`).tap();
        const active = page.locator('.tool-card:visible');
        expect(await active.evaluateAll(links => links.map(link => link.dataset.route)))
            .toEqual(tools.filter(tool => tool.group === group).map(tool => tool.id));
    }
    await page.locator('.tool-card[data-route="image-resizer"]').tap();
    const dock = page.locator('.sidebar');
    await expect(dock).toHaveCSS('position', 'fixed');
    await expect(dock.locator('[aria-current]')).toBeInViewport({ ratio: 1 });
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    expect((await dock.boundingBox()).y).toBeGreaterThan(700);
    await page.goBack();
    await expect(page.locator('.tool-card:visible')).toHaveCount(3);
    await page.locator('[data-filter=all]').tap();
    await expect(page.locator('.tool-card:visible')).toHaveCount(9);
    await context.close();
});

test('each promotion cycles through the other tools and scores only committed visits and clicks', async ({ page }) => {
    await page.goto('/json/');
    await page.locator('#json-input').fill('{"untouched":42}');
    const promo = page.locator('[data-panel="json"] .promo');
    const link = promo.locator('a');
    const seen = new Set();
    for (let i = 0; i < tools.length - 1; i++) {
        const id = await link.getAttribute('data-route');
        expect(id).not.toBe('json');
        expect(await link.getAttribute('href')).toBe(new URL('/' + tools.find(t => t.id === id).path, page.url()).href);
        seen.add(id);
        await promo.locator('button').click();
    }
    expect(seen.size).toBe(8);
    await expect(link).toHaveAttribute('data-route', 'xml');
    await link.click();
    await expect(page).toHaveURL(/\/xml\/$/);
    await page.setViewportSize({ width: 1140, height: 805 });
    await page.locator('.masthead .league-button').click();
    const table = page.locator('#league tbody');
    await expect(table.locator('tr').first().locator('td')).toHaveText(['XML', '1', '1', '2']);
    await expect(table.locator('tr').nth(1).locator('td')).toHaveText(['JSON', '1', '0', '1']);
    expect(await page.evaluate(() => ({ ...localStorage }))).toEqual({});
    await page.keyboard.press('Escape');
    await page.goBack();
    await expect(page.locator('#json-input')).toHaveValue('{"untouched":42}');
    await expect(link).not.toHaveAttribute('data-route', 'xml');
    await page.locator('.wordmark').click();
    await expect(page.locator('.crown:visible')).toHaveCount(2);
});

test('rank persistence is optional and saves only numeric counts by tool', async ({ page }) => {
    await page.goto('/json/');
    await page.locator('#json-input').fill('{"private":true}');
    const open = page.locator('.masthead .league-button');
    await open.click();
    await page.locator('#league-persist').check();
    const rank = await page.evaluate(() => JSON.parse(localStorage.getItem('delavnica.league.v1')));
    expect(rank).toEqual(Object.fromEntries(tools.map(({id}) => [id, { views: Number(id === 'json'), clicks: 0 }])));
    await page.reload();
    await open.click();
    await expect(page.locator('#league .winner td')).toHaveText(['JSON','2','0','2']);
    await page.locator('#league-persist').uncheck();
    expect(await page.evaluate(() => ({ ...localStorage }))).toEqual({});
});

test('sound starts on interaction, has nine distinct cues and respects mute across reloads', async ({ page }) => {
    await page.addInitScript(() => {
        window.tones = [];
        const original = AudioParam.prototype.setValueAtTime;
        AudioParam.prototype.setValueAtTime = function (value, time) {
            if (value > 20) window.tones.push(value);
            return original.call(this, value, time);
        };
    });
    await page.goto('/');
    const tones = () => page.evaluate(() => window.tones.splice(0));
    expect(await tones()).toEqual([]);
    const voices = new Set();
    for (const tool of tools) {
        await page.locator(`.tool-card[data-route="${tool.id}"]`).click();
        const notes = await tones();
        expect(notes.length).toBeGreaterThan(1);
        voices.add(notes.join());
        await page.locator('.wordmark').click();
        await tones();
    }
    expect(voices.size).toEqual(9);
    await page.locator('.sound-switch').click();
    await page.reload();
    await expect(page.locator('.sound-switch')).toHaveAttribute('aria-pressed', 'false');
    await page.locator('.tool-card[data-route=json]').click();
    expect(await tones()).toEqual([]);
    await page.locator('.sound-switch').click();
    expect((await tones()).length).toBeGreaterThan(0);
});

test('without Web Audio, distinct local sound clips play and mute stops playback', async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(window, 'AudioContext', { value: undefined });
        Object.defineProperty(window, 'webkitAudioContext', { value: undefined });
        window.clips = [];
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            window.player = this;
            window.clips.push(this.currentSrc);
        };
    });
    await page.goto('/');
    await page.locator('.tool-card[data-route=json]').click();
    await page.waitForFunction(() => window.clips.length === 1);
    await page.locator('.wordmark').click();
    await page.waitForFunction(() => window.clips.length === 2);
    const clips = await page.evaluate(() => window.clips);
    expect(clips.every(url => url.startsWith('data:audio/wav;base64,'))).toBe(true);
    expect(clips[0]).not.toBe(clips[1]);
    await page.locator('.sound-switch').click();
    expect(await page.evaluate(() => window.player.paused)).toBe(true);
    await page.locator('.tool-card[data-route=pdf]').click();
    expect(await page.evaluate(() => window.clips.length)).toBe(2);
});

test('all Blender actions decode offline, with stills restored on pause and reduced motion', async ({ browser }) => {
    const context = await browser.newContext({serviceWorkers: 'allow'});
    const page = await context.newPage();
    await page.goto('/');
    await page.evaluate(() => navigator.serviceWorker.ready);
    await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
    await context.setOffline(true);
    const ids = ['mark', 'cup', ...tools.map(t => t.id)];
    const frameCounts = await page.evaluate(async ids => {
        const result = [];
        for (const name of ids) {
            const response = await fetch('/assets/igralnica/' + name + '-action.webp');
            const decoder = new ImageDecoder({ data: await response.arrayBuffer(), type: 'image/webp' });
            await decoder.tracks.ready;
            const frames = decoder.tracks.selectedTrack.frameCount;
            const { image } = await decoder.decode({ frameIndex: frames - 1 });
            image.close();
            result.push(frames);
            decoder.close();
        }
        return result;
    }, ids);
    expect(frameCounts).toEqual(ids.map(() => 42));
    await page.locator('.tool-card[data-route=jwt]').click();
    const art = page.locator('[data-panel=jwt] .tool-art');
    await expect(art).toHaveAttribute('src', /jwt-action\.webp$/);
    await page.locator('.motion-switch').click();
    await expect(art).toHaveAttribute('src', /\/jwt\.webp$/);
    await expect(page.locator('[data-poster], .comet')).toHaveCount(0);
    await page.locator('.motion-switch').click();
    await page.emulateMedia({reducedMotion:'reduce'});
    await expect(page.locator('[data-poster], .comet')).toHaveCount(0);
    await context.close();
});

test('installed launch is skippable on first tap and omitted for reduced motion', async ({ page }) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.addInitScript(() => Object.defineProperty(navigator, 'standalone', {value: true}));
    await page.goto('/');
    const intro = page.locator('.launch-scene');
    await expect(intro).toBeVisible();
    await expect(intro).toHaveCSS('pointer-events', 'none');
    await page.locator('.tool-card[data-route="emso"]').click();
    await expect(page).toHaveURL(/\/emso\/$/);
    await expect(intro).toHaveCount(0);
    await page.emulateMedia({reducedMotion: 'reduce'});
    await page.reload();
    await expect(intro).toHaveCount(0);
    await expect(page.locator('.tool-art[data-poster]')).toHaveCount(0);
});
