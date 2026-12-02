import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const dist = path.resolve('dist');
const routes = [
  '/', '/juegos/', '/juegos/multiplo/', '/juegos/boxio/', '/juegos/picas-fijas/', '/novedades/',
  '/novedades/que-es-pilopia/', '/novedades/por-que-creamos-multiplo/',
  '/novedades/boxio-un-clasico-que-sigue-dando-juego/', '/novedades/juegos-hechos-con-carino/',
  '/nosotros/', '/apoyanos/',
];
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.pdf': 'application/pdf' };
const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  let file = path.join(dist, pathname);
  if (pathname.endsWith('/')) file = path.join(file, 'index.html');
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    response.writeHead(404);
    response.end('No encontrado');
    return;
  }
  response.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {}) });
try {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  for (const route of routes) {
    const response = await page.goto(`${origin}${route}`, { waitUntil: 'load' });
    assert.equal(response.status(), 200, `${route} responds 200`);
    assert.equal(await page.locator('h1').count(), 1, `${route} has one H1 without JS`);
    assert.equal(await page.locator('main').count(), 1, `${route} has one main without JS`);
    assert.ok(await page.locator('h1').isVisible(), `${route} H1 visible without JS`);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), `https://pilopia.com${route}`);
    assert.ok((await page.title()).length > 12, `${route} has descriptive title`);
  }
  await context.close();

  const mobile = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' });
  const home = await mobile.newPage();
  await home.goto(`${origin}/`, { waitUntil: 'domcontentloaded' });
  const dimensions = await home.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
  assert.ok(dimensions.width <= dimensions.viewport, `mobile homepage overflows horizontally: ${JSON.stringify(dimensions)}`);
  const revealOpacity = await home.locator('[data-reveal]').first().evaluate((element) => getComputedStyle(element).opacity);
  assert.equal(revealOpacity, '1', 'reveal animation keeps text contrast available');
  for (const dot of await home.locator('.carousel-dot').all()) {
    const box = await dot.boundingBox();
    assert.ok(box && box.width >= 24 && box.height >= 24, 'carousel controls meet the 24px minimum target');
  }
  await home.locator('.menu-toggle').click();
  assert.equal(await home.locator('.menu-toggle').getAttribute('aria-expanded'), 'true');
  assert.equal(await home.locator('#site-navigation').isVisible(), true);
  await home.goto(`${origin}/juegos/`, { waitUntil: 'domcontentloaded' });
  for (const slug of ['multiplo', 'boxio', 'picas-fijas']) assert.ok(await home.locator(`a[href="/juegos/${slug}/"]`).count() > 0, `catalog links to ${slug}`);
  await mobile.close();
  console.log(`Playwright SEO smoke passed: ${routes.length} static pages without JavaScript; mobile navigation and catalog links verified.`);
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
