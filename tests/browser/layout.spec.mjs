import tools from '../../assets/js/tool-registry.js';
import { test, expect } from '@playwright/test';

const routes = [tools.overview, ...tools];
const sizes = [[320, 568], [390, 844], [500, 844], [844, 390], [768, 1024], [1280, 720], [1440, 900]];

for (const [width, height] of sizes) {
    test(`all workspaces fit at ${width}x${height}`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        for (const route of routes) {
            await page.goto('/' + route.path);
            await page.evaluate(() => document.fonts.ready);
            const panel = page.locator('[data-panel]:visible');
            await expect(panel).toHaveAttribute('data-panel', route.id);
            const overflow = await panel.evaluate(element => {
                const items = element.querySelectorAll('h1, .button, .tool-card, input:not([type="checkbox"]), select, textarea');
                return [...items].filter(item => {
                    const box = item.getBoundingClientRect();
                    return box.width > 1 && box.height > 1 && (box.left < -1 || box.right > innerWidth + 1);
                }).map(item => item.id || item.textContent.trim().slice(0, 40));
            });
            expect(overflow, `${route.id} at ${width}px`).toEqual([]);
            expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
            if (route.id === 'overview') {
                const tiles = panel.locator('.tool-card');
                await expect(tiles).toHaveCount(tools.length);
                // Use layout positions while entrance transforms move the painted tiles.
                const columns = await tiles.evaluateAll(elements => new Set(elements.map(tile => tile.offsetLeft)).size);
                if (width <= 500) expect(columns).toBe(3);
                if (width >= 1280) expect(columns).toBe(3);
            }
        }
    });
}

for (const width of [639, 640, 641, 859, 860, 861, 1179, 1180, 1181]) {
    test(`layout boundary ${width}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        for (const route of routes) {
            await page.goto('/' + route.path);
            expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
            await expect(page.locator('[data-panel]:visible')).toHaveAttribute('data-panel', route.id);
            await expect(page.locator('.tool-nav [data-route]')).toHaveCount(routes.length);
        }
    });
}

test('landscape navigation clears cutouts and keeps the selected tool visible through rotation', async ({ browser }) => {
    const context = await browser.newContext({
        viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
        reducedMotion: 'reduce', serviceWorkers: 'block'
    });
    const page = await context.newPage();
    await page.goto('/');
    await page.locator('#mobile-info-hint').tap();
    await page.setViewportSize({ width: 620, height: 540 });
    await expect(page.locator('#mobile-info-hint')).toBeHidden();
    await expect(page.locator('#mobile-info-rail')).toHaveAttribute('inert', '');
    await page.locator('.tool-card[data-route="image-resizer"]').tap();
    await page.addStyleTag({ content: '@media (orientation: landscape) { :root { --safe-left: 46px; --safe-right: 46px; --safe-bottom: 21px; } }' });
    await page.evaluate(() => document.fonts.ready);
    const selected = page.locator('.sidebar [aria-current]');
    for (const [width, height] of [[568, 320], [844, 390], [896, 414], [932, 430], [1024, 480], [960, 600]]) {
        await page.setViewportSize({ width, height });
        await expect.poll(() => selected.evaluate(link => {
            const tab = link.getBoundingClientRect();
            const rail = link.closest('.sidebar').getBoundingClientRect();
            const inside = [...link.querySelectorAll('img, strong')].every(item => {
                const r = item.getBoundingClientRect();
                return r.left >= tab.left - 1 && r.right <= tab.right + 1 &&
                    r.top >= tab.top - 1 && r.bottom <= tab.bottom + 1;
            });
            return inside && rail.left >= 46 && tab.top >= rail.top - 1 &&
                tab.bottom <= Math.min(rail.bottom, innerHeight - 21) + 1 &&
                link.contains(document.elementFromPoint(tab.x + tab.width / 2, tab.y + tab.height / 2));
        }), { message: 'Selected tool is readable and tappable at ' + width }).toBe(true);
        if (height <= 500) await expect(page.locator('.sidebar .mobile-home-link')).toBeVisible();
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(selected).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.sidebar')).toHaveCSS('position', 'fixed');
    await context.close();
});

test('cutouts leave room for the animated toolbar, filters and both dialogs', async ({ browser }) => {
    const context = await browser.newContext({
        viewport: { width: 667, height: 375 }, hasTouch: true, isMobile: true,
        reducedMotion: 'no-preference', serviceWorkers: 'block'
    });
    const page = await context.newPage();
    await page.goto('/');
    await page.addStyleTag({ content: `
        @media (orientation: landscape) { :root { --safe-left: 50px; --safe-right: 50px; --safe-bottom: 21px; } }
        @media (orientation: portrait) { :root { --safe-top: 54px; --safe-bottom: 34px; } }
    ` });
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [[667, 375], [386, 296], [320, 385]]) {
        await page.setViewportSize({ width, height });
        const side = width > height ? 50 : 0;
        const positions = await page.locator('.masthead a, .masthead button:visible, .filters button').evaluateAll(
            elements => elements.map(element => element.getBoundingClientRect().toJSON())
        );
        for (const rect of positions) {
            expect(rect.left).toBeGreaterThanOrEqual(side - 1);
            expect(rect.right).toBeLessThanOrEqual(width - side + 1);
        }
    }
    for (const [opener, panel] of [['.launcher-head .league-button', '#league'], ['#install-help-button', '#install-guide']]) {
        await page.locator(opener).tap();
        const dialog = page.locator(panel);
        await expect(dialog).toBeVisible();
        await dialog.evaluate(element => element.getAnimations().forEach(animation => animation.finish()));
        const box = await dialog.boundingBox();
        expect(box.y).toBeGreaterThanOrEqual(54);
        expect(box.y + box.height).toBeLessThanOrEqual(385 - 34);
        await dialog.locator('.guide-close').tap();
        await expect(dialog).toBeHidden();
    }
    await context.close();
});

test('real-engine and mobile gesture regressions', async ({ browser }) => {
    const context = await browser.newContext({ hasTouch: true, serviceWorkers: 'block' });
    const page = await context.newPage();
    await page.goto('/tests/mobile-navigation.html');
    await page.locator('#run').click();
    await expect(page.locator('#summary')).toContainText('checks passed', { timeout: 80000 });
    expect(await page.locator('[data-result="fail"]').allTextContents()).toEqual([]);
    await context.close();
});
