// 企業與機關採購指南 (v1.16.0). Drafted 2026-11-29 on its own branch; the owner answered the open questions the same day
// (registered social innovation organisation; classic trophies about 60–80% recycled material; made in Taiwan, without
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
  assert(written[route] && read('src/content/ProcurementPage.jsx').includes(`...written['${route}']`));
});

test('the answers are the owner\'s, and nothing claims more', () => {
  const page = read('src/content/ProcurementPage.jsx'), shown = page.replace(/^\/\/.*$/gm, '');
  assert(!/Todo|待確認|草稿|pc-draft|pc-todo/.test(shown + read('src/content/procurement.css')), 'draft marks left');
  // Green procurement: not yet (no eco-label); no label, no ESG rating.
  assert(shown.includes('目前還不行') && shown.includes('目前沒有。re.O 沒有 ESG 評級，也還沒有環保標章'));
  // Buying Power: yes, as a registered social innovation organisation; each year's rules decide.
  assert(shown.includes('<p>可以。經濟部的「Buying Power') && shown.includes('是社會創新平台登錄的社會創新組織') && shown.includes('以當年度簡章為準'));
  // Recycled share: the classic trophies only.
  assert(shown.includes('公版獎盃的再生料約占 60–80%') && (shown.match(/\d+–\d+%/g) || []).length === 1);
  // Made in Taiwan, never "all Taiwanese materials".
  assert(shown.includes('在台灣製作。'));
  for (const claim of ['台灣原料', '原料皆', '原料都', '材料都來自台灣', '全部來自台灣', '100% 台灣', 'MIT']) assert(!shown.includes(claim), claim);
  // Documents: a quotation, yes; nothing promises a material-source statement or a kind of invoice.
  assert(shown.includes('可以提供報價單') && !shown.includes('材料來源說明') && !/發票/.test(shown));
  // Owner: 碳足跡 and 碳權 are never mentioned on the site.
  for (const word of ['碳足跡', '碳權', '減碳', '碳排']) assert(!shown.includes(word), word);
});
