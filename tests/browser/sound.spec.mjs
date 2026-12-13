import { expect, test } from '@playwright/test';
import tools from '../../assets/js/tool-registry.js';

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

test.describe('mobile audio', () => {
    test.use({
        viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
        reducedMotion: 'no-preference', serviceWorkers: 'block'
    });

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
});
