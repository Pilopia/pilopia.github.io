import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import puppeteer from 'puppeteer-core';

const baseUrl = process.env.PILOPIA_WEB_STAGING_URL;
assert.ok(baseUrl, 'PILOPIA_WEB_STAGING_URL must be set');

function browserExecutable() {
  return ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p));
}

test('pilopia.github.io staging container serves index, SEO assets, and renders in Chromium without errors', async (t) => {
  const home = await fetch(`${baseUrl}/`);
  assert.equal(home.status, 200);
  const html = await home.text();
  assert.match(html, /<html/i);
  assert.match(html, /pilopia/i);

  const robots = await fetch(`${baseUrl}/robots.txt`);
  assert.equal(robots.status, 200);

  const executablePath = browserExecutable();
  assert.ok(executablePath, 'Chromium/Chrome executable must be installed on runner');
  const browser = await puppeteer.launch({
    executablePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });
  t.after(() => browser.close());

  const page = await browser.newPage();
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle2', timeout: 30000 });
  const title = await page.title();
  assert.match(title, /pilopia/i);
  assert.deepEqual(pageErrors, []);
});
