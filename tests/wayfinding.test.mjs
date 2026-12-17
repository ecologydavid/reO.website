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

test('phone menu has direct service links and one disclosure, desktop keeps its arrow buttons', () => {
  const header = read('src/components/site/SiteHeader.jsx');
  assert.match(header, /<ServiceLinks onPick=\{onClose\}/);
  assert.match(header, /aria-expanded=\{expanded\} aria-controls="more-pages"/);
  assert.match(header, /id="more-pages" hidden=\{!expanded\}/);
  assert.doesNotMatch(header, /site-sheet-toggle/);
  assert.match(header, /inquiry\?from=menu/);
  assert.match(header, /className="site-sub-toggle" aria-expanded=/);
  assert.doesNotMatch(header, /<a href=\{n\.href\}[^>]*aria-expanded/);
});

test('all phone destinations remain reachable once, with service names shared by navigation and inquiries', async () => {
  const {navigation, quickLinks, moreLinks, supportLinks} = await import('../src/components/site/navigation.js');
  const {services} = await import('../src/components/site/services.js');
  const {INQUIRY_TYPES} = await import('../src/content/inquiryService.js');
  const names = ['公版獎盃選購', '客製化獎盃', '禮贈品訂製'];
  assert.deepEqual(Object.values(services).map(s => s.label), names);
  assert.deepEqual(navigation.slice(0,3).map(g => g.short), names);
  assert.deepEqual(INQUIRY_TYPES.slice(0,3).map(t => t.label), names);
  assert.deepEqual(INQUIRY_TYPES.slice(0,3).map(t => t.value), ['公版獎盃','全客製獎盃','企業禮贈品']);
  const urls = rows => rows.map(([,href]) => href);
  const phone = [...Object.values(services).map(s => s.href), ...urls(quickLinks), ...urls(moreLinks)];
  assert.equal(phone.length, new Set(phone).size);
  assert.deepEqual(phone.sort(), [...navigation.flatMap(g => urls(g.menu)), ...urls(supportLinks), '#/explore/support'].sort());
});

test('phones show the three service doors on home and the inquiry form before company details', () => {
  assert.match(read('src/components/Home.jsx'), /className="rv-hero-doors"/);
  assert.match(read('src/content/inquiry.css'), /\.iq-side\{display:contents\}/);
});
