import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import tools from '../../assets/js/tool-registry.js';

const routes = [tools.overview, ...tools];
for (const mobile of [false, true]) {
    test(`Chromium accepts the install manifest on ${mobile ? 'mobile' : 'desktop'}`, async ({ browser }) => {
        const context = await browser.newContext({
            viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 720 },
            isMobile: mobile, hasTouch: mobile, serviceWorkers: 'allow'
        });
        try {
            const page = await context.newPage();
            await page.goto('/');
            await page.evaluate(() => navigator.serviceWorker.ready);
            const session = await context.newCDPSession(page);
            const manifest = await session.send('Page.getAppManifest');
            expect(manifest.errors).toEqual([]);
            expect(JSON.parse(manifest.data).display).toBe('standalone');
            expect((await session.send('Page.getInstallabilityErrors')).installabilityErrors).toEqual([]);
        } finally {
            await context.close();
        }
    });
}

test('each entry is real HTML with one correct panel and crawlable links before JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    for (const route of routes) {
        const response = await page.goto('http://127.0.0.1:8876/' + route.path);
        expect(response.status()).toBe(200);
        await expect(page.locator('[data-panel]:visible')).toHaveAttribute('data-panel', route.id);
        await expect(page.locator('[data-panel]')).toHaveCount(routes.length);
        await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://delavnica.kocmut.com/' + route.path);
        await expect(page.locator('.tool-nav a[href]')).toHaveCount(routes.length);
    }
    expect((await page.goto('http://127.0.0.1:8876/missing-tool/')).status()).toBe(404);
    await context.close();
});

test('file URLs retain the local asset root', async ({ page }) => {
    const file = pathToFileURL(path.resolve('index.html')).href;
    await page.goto(file + '#json');
    await expect(page.locator('[data-panel]:visible')).toHaveAttribute('data-panel', 'json');
    expect(await page.evaluate(() => window.DelavnicaRoot)).toBe(pathToFileURL(path.resolve('.') + path.sep).href);
});

test('fresh offline deep links use their cached HTML and unknown URLs stay missing', async ({ browser }) => {
    const context = await browser.newContext({ serviceWorkers: 'allow' });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:8876/');
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBeTruthy();
    await context.setOffline(true);
    for (const route of routes) {
        const fresh = await context.newPage();
        await fresh.goto('http://127.0.0.1:8876/' + route.path);
        await expect(fresh.locator('[data-panel]:visible')).toHaveAttribute('data-panel', route.id);
        if (route.id === 'overview') {
            const artwork = fresh.locator('.overview-grid .tool-card img');
            await expect(artwork).toHaveCount(tools.length);
            await artwork.evaluateAll(images => Promise.all(images.map(image => image.decode())));
        }
        if (route.id === 'pdf') await expect(fresh.locator('#pdf-file')).toBeEnabled();
        await fresh.close();
    }
    const missing = await page.goto('http://127.0.0.1:8876/unknown/').catch(() => null);
    if (missing) expect(missing.status()).toBe(404);
    await context.close();
});
