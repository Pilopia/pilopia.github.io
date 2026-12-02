import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const dist = path.resolve('dist');
const rootUrl = 'https://pilopia.com';
function htmlFiles(dir = dist) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(file) : file.endsWith('.html') ? [file] : [];
  });
}
function resolvePublicPath(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/, 1)[0]).replace(/^\/+/, '');
  const candidates = [path.join(dist, clean), path.join(dist, clean, 'index.html'), path.join(dist, clean, 'index.html'.replace(/^/, ''))];
  if (!clean || clean.endsWith('/')) candidates.unshift(path.join(dist, clean, 'index.html'));
  return candidates.find((file) => { try { return fs.statSync(file).isFile(); } catch { return false; } });
}

test('published build has unique indexable metadata and valid JSON-LD on every public HTML page', () => {
  const files = htmlFiles().filter((file) => !file.endsWith(`${path.sep}404.html`));
  assert.ok(files.length >= 12, `expected public portal pages, found ${files.length}`);
  const canonicals = new Set();
  const titles = new Set();
  const descriptionsByPage = new Set();
  for (const file of files) {
    const html = fs.readFileSync(file, 'utf8');
    const pageTitles = [...html.matchAll(/<title>(.*?)<\/title>/gis)];
    const descriptions = [...html.matchAll(/<meta\s+name=["']description["']\s+content=["']([^"']+)["'][^>]*>/gis)];
    const canon = [...html.matchAll(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["'][^>]*>/gis)];
    assert.equal(pageTitles.length, 1, `${file}: title`);
    assert.ok(pageTitles[0][1].trim().length > 12, `${file}: descriptive title`);
    assert.ok(!titles.has(pageTitles[0][1].trim()), `${file}: duplicate page title`);
    titles.add(pageTitles[0][1].trim());
    assert.equal(descriptions.length, 1, `${file}: description`);
    assert.ok(descriptions[0][1].trim().length > 30, `${file}: descriptive meta description`);
    assert.ok(!descriptionsByPage.has(descriptions[0][1].trim()), `${file}: duplicate page description`);
    descriptionsByPage.add(descriptions[0][1].trim());
    assert.equal(canon.length, 1, `${file}: canonical`);
    assert.match(canon[0][1], /^https:\/\/pilopia\.com\/(?:.*\/)?$/);
    assert.ok(!canonicals.has(canon[0][1]), `${file}: duplicate canonical ${canon[0][1]}`);
    canonicals.add(canon[0][1]);
    assert.match(html, /<meta\s+name=["']robots["']\s+content=["']index,follow["']/i);
    for (const marker of ['og:locale', 'og:site_name', 'og:type', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
      const count = [...html.matchAll(new RegExp(`<meta\\s+(?:property|name)=["']${marker}["']`, 'gi'))].length;
      assert.equal(count, 1, `${file}: expected exactly one ${marker}`);
    }
    const schemas = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>(.*?)<\/script>/gis)];
    assert.ok(schemas.length > 0, `${file}: JSON-LD`);
    for (const schema of schemas) {
      let parsed;
      assert.doesNotThrow(() => { parsed = JSON.parse(schema[1]); }, `${file}: invalid JSON-LD`);
      assert.ok(parsed['@graph']?.some((item) => item['@type'] === 'WebPage'), `${file}: missing WebPage schema`);
      if (file.endsWith(`${path.sep}index.html`) && path.dirname(file) === dist) {
        assert.ok(parsed['@graph'].some((item) => item['@type'] === 'Organization'));
        assert.ok(parsed['@graph'].some((item) => item['@type'] === 'WebSite'));
      }
      if (file.includes(`${path.sep}novedades${path.sep}`) && file !== path.join(dist, 'novedades', 'index.html')) assert.ok(parsed['@graph'].some((item) => item['@type'] === 'BlogPosting'), `${file}: missing BlogPosting`);
      if (file.includes(`${path.sep}juegos${path.sep}`) && file !== path.join(dist, 'juegos', 'index.html')) {
        assert.ok(parsed['@graph'].some((item) => item['@type'] === 'VideoGame'), `${file}: missing VideoGame`);
        assert.ok(parsed['@graph'].some((item) => item['@type'] === 'BreadcrumbList'), `${file}: missing BreadcrumbList`);
      }
    }
  }
});

test('sitemap is valid XML-shaped data, canonical, complete, and unique', () => {
  const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
  execFileSync('python3', ['-c', 'import sys,xml.etree.ElementTree as ET; ET.parse(sys.argv[1])', path.join(dist, 'sitemap.xml')]);
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(sitemap, /<\/urlset>\s*$/);
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  assert.ok(urls.length >= 15);
  assert.equal(new Set(urls).size, urls.length, 'duplicate sitemap URL');
  for (const url of urls) {
    assert.match(url, /^https:\/\/pilopia\.com\/(?:.*\/)?$/);
    const pathname = new URL(url).pathname;
    if (!['/multiplo/', '/boxio/', '/picas-fijas/'].includes(pathname)) assert.ok(resolvePublicPath(pathname), `missing built page for ${url}`);
  }
  for (const route of ['/multiplo/', '/boxio/', '/picas-fijas/']) assert.ok(urls.includes(`${rootUrl}${route}`));
  for (const route of ['/', '/juegos/', '/juegos/multiplo/', '/juegos/boxio/', '/juegos/picas-fijas/', '/novedades/', '/novedades/que-es-pilopia/', '/novedades/por-que-creamos-multiplo/', '/novedades/boxio-un-clasico-que-sigue-dando-juego/', '/novedades/juegos-hechos-con-carino/', '/nosotros/', '/apoyanos/']) assert.ok(urls.includes(`${rootUrl}${route}`), `missing sitemap page ${route}`);
  assert.match(fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/pilopia\.com\/sitemap\.xml/);
});

test('built public HTML has no broken local links or resources', () => {
  const ignoredPaths = new Set(['/multiplo/', '/boxio/', '/picas-fijas/']);
  const failures = [];
  for (const file of htmlFiles()) {
    const html = fs.readFileSync(file, 'utf8');
    for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
      const value = match[1].trim();
      if (!value || /^(?:#|mailto:|tel:|javascript:|data:|https?:\/\/|\/\/)/i.test(value)) continue;
      const url = new URL(value, `${rootUrl}/${path.relative(dist, file).replace(/index\.html$/, '')}`);
      if (url.origin !== rootUrl || ignoredPaths.has(url.pathname)) continue;
      if (!resolvePublicPath(url.pathname)) failures.push(`${path.relative(dist, file)} -> ${value}`);
    }
  }
  assert.deepEqual(failures, []);
});

test('production HTML keeps fonts local and responsive image candidates available', () => {
  for (const file of htmlFiles()) {
    const html = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(html, /fonts\.(?:googleapis|gstatic)\.com/i, `${file}: external font provider`);
    for (const srcset of html.matchAll(/\bsrcset=["']([^"']+)["']/gi)) {
      for (const candidate of srcset[1].split(',')) {
        const value = candidate.trim().split(/\s+/)[0];
        if (/^(?:https?:)?\/\//i.test(value)) continue;
        const url = new URL(value, `${rootUrl}/${path.relative(dist, file).replace(/index\.html$/, '')}`);
        assert.ok(resolvePublicPath(url.pathname), `${path.relative(dist, file)} -> missing srcset ${value}`);
      }
    }
  }
  for (const font of ['assets/fonts/outfit-latin-variable.woff2', 'assets/fonts/plus-jakarta-sans-latin-variable.woff2']) {
    assert.ok(fs.statSync(path.join(dist, font)).size > 10_000, `missing local font ${font}`);
  }
});

test('editorial eyebrow foreground retains 4.5:1 contrast on the page surfaces', () => {
  const layout = fs.readFileSync('src/layouts/BaseLayout.astro', 'utf8');
  assert.match(layout, /\.eyebrow \{[^}]*color:#b33522;/);
});

test('404 document is branded, noindex, and absent from sitemap', () => {
  const html = fs.readFileSync(path.join(dist, '404.html'), 'utf8');
  assert.match(html, /<title>.*Pilopia/);
  assert.match(html, /name="robots" content="noindex,follow"/);
  assert.match(html, /href="\/juegos\/"/);
  assert.doesNotMatch(fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8'), /404/);
});
