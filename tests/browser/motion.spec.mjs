import { expect, test } from '@playwright/test';
import tools from '../../assets/js/tool-registry.js';

const temporary = '.flourish, .motion-flight, .in-flight, .workspace-sparks, [data-poster]';

async function expectStill(page) {
    await expect(page.locator(temporary)).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length)).toBe(0);
}

test('each tool has a distinct take and interrupted flourishes stay bounded', async ({ page }) => {
    await page.goto('/');
    const moves = new Set();
    for (const { id } of tools) {
        const card = page.locator(`.tool-card[data-route="${id}"]`);
        await card.focus();
        const art = card.locator('.card-art');
        const name = await art.evaluate(el => getComputedStyle(el).getPropertyValue('--move').trim());
        expect(name).toBeTruthy();
        await expect(art).toHaveCSS('animation-name', new RegExp(name));
        moves.add(name);
    }
    expect(moves.size).toBe(tools.length);
    await page.evaluate(() => {
        for (let i = 0; i < 10; i++) document.querySelector('.filters button').click();
    });
    const layers = page.locator('.flourish');
    expect(await layers.count()).toBeLessThanOrEqual(3);
    await expect(layers.first()).toHaveCSS('pointer-events', 'none');
    await expect(layers.first()).toHaveAttribute('aria-hidden', 'true');
    await expect(layers).toHaveCount(0);
});

test('one visible prop in flight, with immediate cleanup on pause or navigation', async ({ page }) => {
    await page.goto('/');
    await page.locator('.tool-card[data-route=json]').click();
    const art = page.locator('[data-panel=json] .tool-art');
    await expect(page.locator('img.motion-flight')).toHaveCount(1);
    await expect(art).toHaveCSS('visibility', 'hidden');
    const toggle = page.locator('.motion-switch');
    await toggle.click();
    await expectStill(page);
    await expect(art).toBeVisible();
    await toggle.click();
    await page.locator('.tool-nav-link[data-route=xml]').click();
    await expect(page.locator('img.motion-flight')).toHaveCount(1);
    await page.locator('.tool-nav-link[data-route=pdf]').click();
    await expect(art).not.toHaveClass(/in-flight/);
    await expect(page.locator('[data-panel=xml] .tool-art')).not.toHaveClass(/in-flight/);
    await expect(page.locator('[data-panel=pdf] .tool-art')).toBeVisible();
    await expect(page.locator('.motion-flight, .in-flight, .flourish')).toHaveCount(0);
});

test('live formatting stays quiet and a deliberate result can be interrupted', async ({ page }) => {
    await page.goto('/json/');
    await page.locator('#json-input').fill('{"x":5}');
    await expect(page.locator('#json-output')).toHaveValue(/"x": 5/);
    await expect(page.locator('.flourish')).toHaveCount(0);
    await page.locator('#json-format').click();
    await expect(page.locator('.flourish .aura')).toHaveCount(1);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expectStill(page);
    await page.locator('#json-minify').click();
    await expect(page.locator('#json-output')).toHaveValue('{"x":5}');
    await expectStill(page);
});

test('compact reel and quick switch keep working when motion is turned off', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.locator('.feature-dots button').nth(1).click();
    await expect(page.locator('.feature.is-lit .halo')).toHaveCSS('animation-name', /inflate/);
    await page.locator('.motion-switch').click();
    await page.locator('.filters [data-filter=files]').click();
    await expect(page.locator('.tool-card:visible')).toHaveCount(3);
    await expectStill(page);
    await page.locator('.tool-card[data-route=pdf]').click();
    await page.locator('.open-switch').click();
    await expect(page.locator('#quick-switch')).toBeVisible();
    await expectStill(page);
    await page.locator('.switch-grid [data-route=xml]').click();
    await expect(page).toHaveURL(/\/xml\/$/);
    await expectStill(page);
});
