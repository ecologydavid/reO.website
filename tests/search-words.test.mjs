// v1.15.0 (owner, 2026-11-29): after the SEO / GEO / weak-network review.
//   A. photos reach phones as small, long-cached copies; saved pages carry no temporary blob: address; the studio pages
//      have their own titles.
//   B. the owner's search words sit in the titles and descriptions where they are true. 碳足跡 and 碳權 are never used,
//      and nothing claims an eco-label, green-procurement status or an ESG rating (re.O has none yet).
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {written} from '../src/content/pageMeta.js';
import {stepPhotos} from '../src/content/materialPhotos.js';
import {studioMeta} from '../src/studioMeta.js';
import {llmsText} from '../tools/llms.mjs';
import {brandAliases, brandName, companyName} from '../src/brand.js';
import {fillSiteHtml} from '../vite.config.js';

const root = new URL('../', import.meta.url), read = file => readFileSync(new URL(file, root), 'utf8');
const walk = dir => readdirSync(new URL(dir, root), {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(dir + e.name + '/') : [dir + e.name]);

test('photo paths are written out in full, so the build names them by content and makes the phone copies', () => {
  // tools/images.mjs rewrites only whole literal /assets/ paths; one built from a name stays uncached and full size.
  for (const file of walk('src/').filter(f => /\.(jsx?|mjs)$/.test(f))) {
    const text = read(file);
    for (const folder of ['materials', 'press', 'about-events']) assert(!text.includes('`/assets/' + folder + '/'), `${file} builds a /assets/${folder}/ path from a name`);
  }
  for (const [slug, list] of Object.entries(stepPhotos)) {
    assert.equal(list.length, 3, slug);
    list.forEach((src, i) => { assert.equal(src, `/assets/materials/${slug}-${i + 1}.webp`); assert(existsSync(new URL('public' + src, root)), src); });
  }
  assert(read('src/content/MaterialBody.jsx').includes('src={stepPhotos[slug][i]}'));
});

test('every photo folder has a cache rule', () => {
  const headers = read('public/_headers');
  for (const e of readdirSync(new URL('public/assets/', root), {withFileTypes: true}).filter(e => e.isDirectory())) assert(headers.includes(`/assets/${e.name}/*\n  Cache-Control: public, max-age=`), e.name);
});

test('saved pages show the still logo, and each studio address has its own title', () => {
  const prerender = read('tools/prerender.mjs');
  assert(prerender.includes('.replace(/src="blob:[^"]*"/g, `src="${stillLogo}"`)'));
  assert(prerender.includes('studioShell(id)') && prerender.includes("import {studioMeta} from '../src/studioMeta.js';"));
  assert(read('src/App.jsx').includes('setPageMeta(studioMeta(route.modelId))'));
  const titles = new Set();
  for (const id of 'ABCDE') {
    const {title, description} = studioMeta(id);
    assert(title.startsWith(`${id} 款 `) && title.includes('銘版排版工作室') && title.endsWith(`｜${brandName}`), title);
    assert(!/線上排版/.test(title + description) && description.includes('PDF 與 EPS'), description);
    titles.add(title);
  }
  assert.equal(titles.size, 5);
  assert(!Object.values(written).some(w => titles.has(w.title)));
});

test('the owner\'s search words are in the titles and descriptions where they are true', () => {
  const t = route => written[route].title, d = route => written[route].description;
  assert.equal(t('#/'), '廢料再生循環設計・客製獎盃・企業禮贈品｜re.O 禮優');
  assert(d('#/').startsWith('廢料與加工邊料經循環再製'));
  assert(d('#/').includes('評估開發專屬材質') && d('#/').includes('從選材、造型、打樣到製作'));
  assert(d('#/').endsWith(`${brandName}是${companyName}旗下的台灣設計品牌。`));
  assert(t('#/read/pages/custom').includes('客製化獎盃') && t('#/read/pages/custom').includes('永續獎盃') && t('#/read/pages/custom').includes('客製獎牌'));
  assert(d('#/read/pages/custom').includes('客製化獎盃與獎牌') && d('#/read/pages/custom').includes('企業 ESG 活動與永續主題'));
  assert(t('#/explore/products').includes('企業禮贈品設計') && t('#/explore/products').includes('ESG'));
  assert(d('#/explore/products').includes('企業禮贈品') && d('#/explore/products').includes('廢料再生的環保材質'));
  assert(t('#/explore/materials').includes('廢料再生的九種環保材質'));
  assert(t('#/explore/standard').includes('環保獎盃') && t('#/read/pages/about').includes('台灣設計'));
  const index = fillSiteHtml(read('index.html'));
  assert(index.includes(`<title>${t('#/')}</title>`) && index.includes(`<meta name="description" content="${d('#/')}" />`));
  assert(index.includes('"客製化獎盃","客製獎盃","獎牌","企業禮贈品","廢料再生","環保材質","台灣設計"'));
  for (const key of ['property="og:title"', 'name="twitter:title"']) assert(index.includes(`<meta ${key} content="${t('#/')}" />`), key);
  for (const key of ['property="og:description"', 'name="twitter:description"']) assert(index.includes(`<meta ${key} content="${d('#/')}" />`), key);
  const graph = JSON.parse(index.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])['@graph'];
  const [org, site, brand] = graph;
  assert.deepEqual([org.name, site.name, brand.name], [brandName, brandName, brandName]);
  assert.equal(org.legalName, companyName);
  assert.equal(org.description, d('#/'));
  assert.deepEqual(org.alternateName, brandAliases);
  assert.equal(site.publisher['@id'], org['@id']);
  assert.equal(org.brand[0]['@id'], brand['@id']);
  assert.equal(org.brand[1].name, '匠子 CHANZ STUDIO');
});

test('no carbon words and no claim of an eco-label, green procurement or an ESG rating', () => {
  const models = JSON.parse(read('src/data/models.json')), contentIndex = JSON.parse(read('src/data/content-index.json'));
  // v1.16.0: the procurement guide may name 綠色採購 once, in its title, as a topic (「綠色採購說明」); its page says it is
  // not yet possible. Everywhere else the word stays out.
  const guide = written['#/read/pages/procurement-guide'];
  const others = Object.fromEntries(Object.entries(written).filter(([route]) => !route.includes('procurement-guide')));
  assert.equal(guide.title.split('綠色採購').length - 1, 1);
  assert(guide.title.includes('綠色採購說明') && !guide.description.includes('綠色採購'));
  assert(read('src/content/ProcurementPage.jsx').includes('尚未取得標章'));
  const all = [JSON.stringify(others), JSON.stringify({...guide, title: guide.title.replace('綠色採購說明', '')}), read('index.html'), llmsText({site: 'https://www.re-o.co', index: contentIndex, models})].join('\n');
  for (const word of ['碳足跡', '碳權', '綠色採購', '環保標章', 'ESG 評級', 'ESG評級', '符合 ESG']) assert(!all.includes(word), word);
  // ESG appears only as a use.
  for (const m of all.matchAll(/ESG/g)) { const near = all.slice(m.index - 4, m.index + 14); assert(/企業 ESG 活動|ESG 永續禮品|ESG 活動與永續/.test(near), near); }
});
