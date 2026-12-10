// v1.22.0 wayfinding (owner, 2026-12-10): phone menu by level, back links that return to the list as it was, a back
// bar that stays in reach, lists that keep their filter in the address.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('history entries carry a key and the route they were opened from; lists rewrite their address quietly', () => {
  const router = read('src/router.js');
  assert.match(router, /export const cameFrom=/);
  assert.match(router, /export function rewriteQuery\(/);
  assert.match(router, /scrollRestoration='manual'/);
  assert.match(router, /pushState\(entry\(current\)/);
  assert.match(read('src/App.jsx'), /move==='pop'\)\{restoreScroll\(\)/);
});

test('a list keeps filter and search words in its address and remembers itself for detail pages', () => {
  const lib = read('src/content/ContentLibrary.jsx');
  assert.match(lib, /p\.set\('filter',filterLabel\(filter\)\)/);
  assert.match(lib, /p\.set\('q',query\.trim\(\)\)/);
  assert.match(lib, /reo:list:/);
  assert.match(lib, /className="pg-jump"/);
});

test('detail pages, the FAQ and the procurement guide use the shared back link and bar', () => {
  for (const f of ['src/content/ContentReader.jsx', 'src/content/FaqPage.jsx', 'src/content/ProcurementPage.jsx']) {
    const src = read(f);
    assert.match(src, /useBack\(/, f);
    assert.match(src, /<PageBar back=\{back\}\/>/, f);
  }
  assert.match(read('src/content/ContentReader.jsx'), /className="content-back" href=\{back\.href\} onClick=\{back\.onClick\}/);
});

test('the phone menu lists first-level groups with separate expand buttons; header arrows are buttons', () => {
  const header = read('src/components/site/SiteHeader.jsx');
  assert.match(header, /className="site-sheet-toggle" aria-expanded=\{open\}/);
  assert.match(header, /name:'服務指南',href:'#\/explore\/support'/);
  assert.match(header, /inquiry\?from=menu/);
  assert.match(header, /className="site-sub-toggle" aria-expanded=/);
  assert.doesNotMatch(header, /<a href=\{n\.href\}[^>]*aria-expanded/);
});

test('phones show the three service doors on home and the inquiry form before company details', () => {
  assert.match(read('src/components/Home.jsx'), /className="rv-hero-doors"/);
  assert.match(read('src/content/inquiry.css'), /\.iq-side\{display:contents\}/);
});
