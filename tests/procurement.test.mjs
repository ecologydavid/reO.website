// 企業與機關採購指南 (v1.16.0). Drafted 2026-11-29 on its own branch; the owner answered the open questions the same day
// (classic trophies about 60–80% recycled material; made in Taiwan, without
// saying every raw material is Taiwanese; a quotation can be given, a material-source statement is not ready) and it
// went live under 服務指南.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {written} from '../src/content/pageMeta.js';
import {supportLinks} from '../src/components/site/navigation.js';
const root = new URL('../', import.meta.url), read = file => readFileSync(new URL(file, root), 'utf8');
const route = '#/read/pages/procurement-guide';

test('the procurement guide is a live page under 服務指南', () => {
  assert(read('src/content/ContentSite.jsx').includes(`designed['${route}']=()=><ProcurementPage/>;`));
  assert(!read('src/content/ContentSite.jsx').includes('import.meta.env.DEV'));
  const index = JSON.parse(read('src/data/content-index.json'));
  const entry = index.pages.find(p => p.path === route);
  assert(entry && entry.category === 'support' && existsSync(new URL(`public/content/pages/${entry.id}.json`, root)));
  assert.deepEqual(supportLinks.map(([, href]) => href), ['#/read/pages/faq', route, '#/read/about/delivery-policy']);
  assert(read('tools/llms.mjs').includes(`url('${route}')`));
  assert(written[route] && read('src/content/ProcurementPage.jsx').includes('const meta = written[route]'));
});

test('the guide has the 15 ordered questions and the terms supplied by the owner', () => {
  const page = read('src/content/ProcurementPage.jsx'), shown = page.replace(/^\/\/.*$/gm, '');
  assert(!/Todo|待確認|上架備註|pc-draft|pc-todo/.test(shown + read('src/content/procurement.css')), 'draft marks left');
  const groups = [...shown.matchAll(/title: '([^']+)', photo: photos\.\w+, items:/g)].map(m => m[1]);
  assert.deepEqual(groups, ['選款與公版訂購', '全客製與付款流程', '再生材質與製作地點', '採購認證與文件']);
  assert.equal([...shown.matchAll(/question: '/g)].length, 15);
  assert.match(shown, /<h3><a className="pg-faq-no"/);
  for (const term of ['1 件即可訂製', '30 件以上享 95 折', '3 個工作天可寄出', '40%', '電子發票', '7 個日曆天內', '以 100 件為例']) assert(shown.includes(term), term);
  const stages = [...shown.matchAll(/\['(設計|打樣|製作與出貨)', (\d+),/g)].map(m => Number(m[2]));
  assert.deepEqual(stages, [18, 15, 25]);
  assert.equal(stages.reduce((a, b) => a + b, 0), 58);
  assert.match(shown, /href="#\/preview\/D" \{\.\.\.studioTab\}/);
  assert(shown.includes('尚未取得標章') && shown.includes('請在詢價時提供所需項目'));
  assert.doesNotMatch(shown + written[route].description + read('public/content/pages/derived-procurement-guide.json'), /buying[ _-]*power|社會創新採購/i);
  // Recycled share: the classic trophies only.
  assert(shown.includes('公版獎盃的再生料約占 60–80%') && (shown.match(/\d+–\d+%/g) || []).length === 1);
  // Made in Taiwan, never "all Taiwanese materials".
  assert(shown.includes('在台灣設計與製作。'));
  for (const claim of ['台灣原料', '原料皆', '原料都', '材料都來自台灣', '全部來自台灣', '100% 台灣', 'MIT']) assert(!shown.includes(claim), claim);
  assert(shown.includes('可以提供報價單') && !shown.includes('材料來源說明'));
  // Owner: 碳足跡 and 碳權 are never mentioned on the site.
  for (const word of ['碳足跡', '碳權', '減碳', '碳排']) assert(!shown.includes(word), word);
});

test('the KPMG coal-ash trophy stays in the portfolio and material catalogue', () => {
  const caseRoute = '#/read/pages/kpmg-buying-power-trophy';
  const index = JSON.parse(read('src/data/content-index.json'));
  const entry = index.pages.find(p => p.path === caseRoute);
  assert.equal(entry?.category, 'cases');
  const page = JSON.parse(read(`public/content/pages/${entry.id}.json`));
  assert.equal(page.title, entry.title);
  assert(page.images.length > 0 && page.hero?.src);
  assert.doesNotMatch(JSON.stringify([page.title, page.summary, page.sections, page.images]), /Buying Power|社會創新採購/i);
  const coalAsh = JSON.parse(read('public/content/pages/cbe41146954f27.json'));
  assert(coalAsh.links.some(link => link.path === caseRoute));
});
