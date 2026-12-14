import { expect, test } from '@playwright/test';
import tools from '../../assets/js/tool-registry.js';
import { cues } from '../../src/ui/sound-bank.mjs';
import { renderCue } from '../../src/ui/cue-wav.mjs';

// Listen at the Web Audio boundary. The buffer length distinguishes short
// button attacks from tool results even when both occur in one event loop.
async function observeCues(page) {
    await page.addInitScript(() => {
        window.played = [];
        const start = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function (...args) {
            const samples = this.buffer.getChannelData(0);
            const energy = samples.reduce((sum, s) => sum + s * s, 0);
            window.played.push([samples.length, Math.round(energy * 1000)]);
            return start.apply(this, args);
        };
    });
    return () => page.evaluate(() => window.played.slice());
}

function signature(id) {
    const samples = renderCue(cues[id], false);
    return [samples.length, Math.round(samples.reduce((sum, s) => sum + s * s, 0) * 1000)];
}

test('one continuous music loop with separate music and master mute preferences', async ({ page }) => {
    const heard = await observeCues(page);
    await page.goto('/');
    const track = page.locator('#background-music');
    const music = page.locator('.music-switch');
    const master = page.locator('.sound-switch');
    const time = () => track.evaluate(audio => audio.currentTime);
    await expect(track).toHaveJSProperty('paused', true);
    await expect(music).toHaveAttribute('aria-pressed', 'false');
    await page.locator('.filters [data-filter=code]').click();
    await expect.poll(time).toBeGreaterThan(.25);
    await expect(track).toHaveJSProperty('loop', true);
    await expect.poll(() => track.evaluate(audio => audio.volume)).toBeCloseTo(.65);
    const before = await time();
    await page.locator('.tool-card[data-route=json]').click();
    expect(await time()).toBeGreaterThanOrEqual(before);
    await music.click();
    await expect(track).toHaveJSProperty('paused', true);
    await page.reload();
    await page.locator('#json-clear').click();
    expect(await heard()).toEqual([signature('clear')]);
    await expect(track).toHaveJSProperty('paused', true);
    await music.click();
    await expect.poll(time).toBeGreaterThan(.1);
    await master.click();
    await expect(track).toHaveJSProperty('paused', true);
    await expect(music).toBeDisabled();
    await page.reload();
    await page.locator('#json-clear').click();
    expect(await heard()).toEqual([]);
    await expect(track).toHaveJSProperty('paused', true);
    await master.click();
    await expect.poll(time).toBeGreaterThan(.1);
});

test.describe('offline music', () => {
    test.use({ serviceWorkers: 'allow', isMobile: true, hasTouch: true });

    test('music loops from the cache and the phone header fits narrow screens', async ({ page, context }) => {
        await page.goto('/xml/');
        await page.evaluate(() => navigator.serviceWorker.ready);
        await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
        await context.setOffline(true);
        await page.reload();
        for (const width of [320, 360, 375, 390, 430]) {
            await page.setViewportSize({ width, height: 844 });
            const bounds = await page.locator('.masthead').evaluate(header => {
                const buttons = [...header.querySelectorAll('button')].filter(el => el.offsetWidth);
                return buttons.map(button => button.getBoundingClientRect().right);
            });
            expect(Math.max(...bounds)).toBeLessThanOrEqual(width);
        }
        await page.locator('.music-switch').tap();
        const track = page.locator('#background-music');
        await expect.poll(() => track.evaluate(audio => audio.currentTime)).toBeGreaterThan(.1);
        expect(await track.evaluate(audio => audio.duration)).toBeCloseTo(96, 0);
        await track.evaluate(audio => { audio.currentTime = audio.duration - .25; });
        await expect.poll(() => track.evaluate(audio => audio.currentTime)).toBeLessThan(3);
        await expect(track).toHaveJSProperty('paused', false);
    });
});

test('filter sounds follow the four entrances and mute stops both gestures and landings', async ({ page }) => {
    const heard = await observeCues(page);
    await page.goto('/');
    await page.locator('.tool-card[data-route=jwt]').hover();
    expect(await heard()).toEqual([]);
    const ids = ['generate', 'files', 'code', 'all'];
    for (const id of ids) await page.locator('.filters [data-filter=' + id + ']').click();
    const expected = ids.map(id => signature('filter-' + id));
    await expect.poll(heard).toEqual(expected);
    await page.locator('.tool-card[data-route=pdf]').click();
    expected.push(signature('pdf'), signature('land'));
    await expect.poll(heard).toEqual(expected);
    await page.locator('.wordmark').click();
    await page.locator('.sound-switch').click();
    await page.locator('.filters [data-filter=code]').click();
    await expect(page.locator('.motion-flight')).toHaveCount(0);
    expect(await heard()).toEqual([...expected, signature('overview')]);
});

test('only deliberate work plays a completion or error sound, including on keyboard runs', async ({ page }) => {
    const heard = await observeCues(page);
    await page.goto('/json/');
    const input = page.locator('#json-input');
    await input.fill('{"a":1}');
    await expect(page.locator('#json-output')).toHaveValue(/"a": 1/);
    expect(await heard()).toEqual([]);
    await page.locator('#json-format').click();
    const expected = ['press', 'reward-json'].map(signature);
    await expect.poll(heard).toEqual(expected);
    await input.fill('{');
    await expect(page.locator('#json-status')).toHaveClass(/is-error/);
    expect(await heard()).toEqual(expected);
    await input.press('Control+Enter');
    expected.push(signature('press'), signature('error'));
    await expect.poll(heard).toEqual(expected);
    await page.evaluate(() => window.DelavnicaAgent.execute('format_json', { text: '{}' }));
    await expect(page.locator('#json-output')).toHaveValue('{}');
    expect(await heard()).toEqual(expected);
});

test('a deliberate hover plays softly after activation and stops when motion is paused', async ({ page }) => {
    const heard = await observeCues(page);
    await page.addInitScript(() => {
        window.levels = [];
        const connect = AudioNode.prototype.connect;
        AudioNode.prototype.connect = function (node, ...args) {
            if (node === this.context.destination) window.levels.push(this.gain.value);
            return connect.call(this, node, ...args);
        };
    });
    await page.goto('/');
    await page.locator('.filters [data-filter=files]').click();
    await page.waitForTimeout(950);
    await page.locator('.tool-card[data-route=pdf]').hover();
    await expect.poll(heard).toEqual(['filter-files', 'pdf'].map(signature));
    const levels = await page.evaluate(() => window.levels);
    expect(levels[1]).toBeGreaterThan(0);
    expect(levels[1]).toBeLessThan(levels[0]);
    await page.locator('.motion-switch').click();
    await page.locator('.tool-card[data-route=qif]').hover();
    await page.waitForTimeout(450);
    await page.locator('.motion-switch').click();
    expect(await heard()).toEqual(['filter-files', 'pdf', 'pause', 'resume'].map(signature));
});

test('reel dots, dock and quick switch play once per tap', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const heard = await observeCues(page);
    await page.goto('/');
    await page.locator('.feature-dots button').nth(1).click();
    await page.locator('.tool-card[data-route=emso]').click();
    await page.locator('.open-switch').click();
    await page.locator('.switch-grid [data-route=xml]').click();
    await expect.poll(heard).toEqual(['reel', 'emso', 'switcher', 'xml'].map(signature));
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

test('without Web Audio, local clips overlap at landing and mute stops both players', async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(window, 'AudioContext', { value: undefined });
        Object.defineProperty(window, 'webkitAudioContext', { value: undefined });
        window.clips = [];
        window.players = new Set();
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            if (this.id === 'background-music') return;
            window.players.add(this);
            window.clips.push(this.currentSrc);
        };
    });
    await page.goto('/');
    await page.locator('.tool-card[data-route=json]').click();
    await page.waitForFunction(() => window.clips.length === 2);
    expect(await page.evaluate(() => window.players.size)).toBe(2);
    await page.locator('.wordmark').click();
    await page.waitForFunction(() => window.clips.length === 3);
    const clips = await page.evaluate(() => window.clips);
    expect(clips.every(url => url.startsWith('data:audio/wav;base64,'))).toBe(true);
    expect(new Set(clips).size).toBe(3);
    expect(clips.map(url => Buffer.from(url.split(',')[1], 'base64').length))
        .toEqual(['json', 'land', 'overview'].map(id => 44 + 2 * renderCue(cues[id]).length));
    await page.locator('.sound-switch').click();
    expect(await page.evaluate(() => [...window.players].every(player => player.paused))).toBe(true);
    await page.locator('.tool-card[data-route=pdf]').click();
    expect(await page.evaluate(() => window.clips.length)).toBe(3);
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
            // Observe the actual tones, independent of the random percussion
            // burst that can reach the output before the first oscillator.
            const start = OscillatorNode.prototype.start;
            OscillatorNode.prototype.start = function (...args) {
                window.soundContext = this.context;
                return start.apply(this, args);
            };
        });
        await page.goto('/emso/');
        const drag = await finger(page);
        const swipe = cancel => drag([310, 255, 201, 140, 80], 137, cancel);
        const tones = () => page.evaluate(() => window.tones.splice(0));
        const audioState = () => page.evaluate(() => window.soundContext?.state);
        const sound = page.locator('.sound-switch');
        await expect(sound).toBeVisible();
        expect(await tones()).toEqual([]);
        await swipe(false);
        await expect(page).toHaveURL(/\/davcna-stevilka\/$/);
        await expect.poll(audioState).toBe('running');
        expect(await tones()).toEqual([880, 1175, 1760]);
        await swipe(true);
        expect(await tones()).toEqual([]);
        await page.evaluate(() => window.soundContext.suspend());
        await page.locator('.tool-strip [data-route=jwt]').tap();
        await expect.poll(audioState).toBe('running');
        expect(await tones()).toEqual([430, 210, 860]);
        await page.evaluate(() => window.soundContext.close());
        await page.locator('.mobile-home-link').tap();
        await expect.poll(audioState).toBe('running');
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
