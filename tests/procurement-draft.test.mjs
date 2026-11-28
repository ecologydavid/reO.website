// 企業與機關採購指南 (draft, owner 2026-11-29): its own page, not on the live site until the owner approves it.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root = new URL('../', import.meta.url), read = file => readFileSync(new URL(file, root), 'utf8');
test('the procurement guide is a dev-only draft, honest about what is not yet true', () => {
  assert(read('src/content/ContentSite.jsx').includes("if(import.meta.env.DEV)designed['#/read/pages/procurement-guide']"));
  for (const file of ['src/data/content-index.json', 'src/components/site/navigation.js', 'tools/prerender.mjs', 'tools/llms.mjs']) assert(!read(file).includes('procurement-guide'), file);
  const page = read('src/content/ProcurementPage.jsx');
  assert(page.includes('目前還不行') && page.includes('目前沒有。re.O 沒有 ESG 評級，也還沒有環保標章'));
  // Owner: 碳足跡 and 碳權 are never mentioned on the site (the comment at the top names them as excluded).
  const shown = page.replace(/^\/\/.*$/gm, '');
  for (const word of ['碳足跡', '碳權', '減碳', '碳排']) assert(!shown.includes(word), word);
});
