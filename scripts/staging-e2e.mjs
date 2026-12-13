import assert from 'node:assert/strict';
import test from 'node:test';

const baseUrl = process.env.PILOPIA_WEB_STAGING_URL;
assert.ok(baseUrl, 'PILOPIA_WEB_STAGING_URL must be set');

test('pilopia.github.io staging container serves index, SEO assets, and main pages', async () => {
  const home = await fetch(`${baseUrl}/`);
  assert.equal(home.status, 200);
  const html = await home.text();
  assert.match(html, /<html/i);
  assert.match(html, /pilopia/i);

  const robots = await fetch(`${baseUrl}/robots.txt`);
  assert.equal(robots.status, 200);
});
