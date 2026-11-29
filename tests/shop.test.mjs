// 匠子生活選物 (/shop/, 2026-11-30): a basic store for ECPay's credit-card review, kept apart from the main site.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {goods, variantsOf} from '../src/shop/goods.js';
import {merchant, payment, providerLine, shopPages, terms} from '../src/shop/shopInfo.js';
import * as policies from '../src/shop/policies.js';

const root = new URL('../', import.meta.url), read = file => readFileSync(new URL(file, root), 'utf8');
const text = sections => JSON.stringify(sections);
const allPolicy = [policies.guide, policies.returns, policies.terms, policies.privacy].map(text).join('\n');
const pages = ['src/shop/ShopSite.jsx', 'src/shop/Checkout.jsx'].map(read).join('\n');

test('every piece has a price, a photo for each choice and its facts; only ready-made pieces are sold', () => {
  assert.equal(goods.length, 8);
  // Owner, 2026-11-30: the list prices stand.
  assert.deepEqual(Object.fromEntries(goods.map(g => [g.slug, g.price])), {'re-angle': 1280, 'origami-vase': 1280, coaster: 480, tray: 580, 'card-stand': 380, 'pen-holder': 300, 'ring-stand': 220, 'wall-hook': 1680});
  assert.equal(new Set(goods.map(g => g.slug)).size, goods.length);
  for (const g of goods) {
    assert(Number.isInteger(g.price) && g.price > 0, g.slug);
    assert(/^[a-z-]+$/.test(g.slug), g.slug);
    for (const key of variantsOf(g)) {
      const photos = g.photos[key];
      assert(photos?.length >= 3, `${g.slug} ${key}`);
      for (const p of photos) assert(existsSync(new URL('public' + p.src, root)) && p.width && p.height, p.src);
    }
    assert(g.story.length && g.specs.some(([k]) => k === '材質') && g.specs.some(([k]) => k === '尺寸') && g.notes.length, g.slug);
    assert(!/雷雕|刻字|客製/.test(JSON.stringify([g.name, g.axes, g.set])), `${g.slug} offers made-to-order work`);
  }
  assert.equal(terms.shippingFee, 0);
  assert(terms.taxIncluded);
});

test('the store shows the same seller details as the footer', () => {
  const footer = read('src/components/site/SiteFooter.jsx');
  for (const value of [merchant.company, merchant.taxId, merchant.address, merchant.email, merchant.phone, merchant.hours]) assert(footer.includes(value), value);
  assert(footer.includes(`tel:${merchant.phone.replace(/-/g, '')}`) && merchant.tel === `tel:${merchant.phone.replace(/-/g, '')}`);
});

test('what ECPay asks to be shown before payment is on the store pages', () => {
  assert.equal(providerLine, '交易支付服務由綠界科技股份有限公司提供。');
  assert(pages.includes('{providerLine}') && read('src/shop/ShopSite.jsx').includes('function ShopClose'));
  for (const words of ['新台幣', '已含營業稅', '不另收手續費', '全館免運費', '七天的猶豫期', '收到商品次日起', '綠界科技的付款頁面輸入']) assert(allPolicy.includes(words), words);
  // The checkout lists goods, amount, delivery and payment, and asks the buyer to agree to the three policies.
  for (const words of ['確認訂單', '應付總額', '配送方式', '付款方式', '我已閱讀並同意', '服務條款', '退換貨與退款政策', '隱私權政策', '已含營業稅']) assert(pages.includes(words), words);
  assert(typeof payment.open === 'boolean');
});

test('returns follow the law and the owner\'s rule for custom work', () => {
  const returns = text(policies.returns);
  for (const words of ['《消費者保護法》第 19 條', '無須說明理由', '於收到商品七日內與我們聯絡，我們會更換同款商品', '開始繪製設計圖之前，可以取消訂單並全額退款', '客製化給付', '第 2 條第 2 款']) assert(returns.includes(words), words);
  // Owner, 2026-11-30: as few promises as possible; these four are left out (the seven days stay: ready-made goods).
  for (const words of ['出貨前取消', '缺貨', '以 Email 與您確認訂單', '15 日內']) assert(!(allPolicy + pages).includes(words), words);
  for (const words of ['一律不退', '不接受退貨', '恕不退', '拆封後不']) assert(!allPolicy.includes(words), words);
  const privacy = text(policies.privacy);
  for (const words of ['《個人資料保護法》第 3 條', '綠界科技股份有限公司', 'Google Analytics', '不會出售']) assert(privacy.includes(words), words);
  // Owner, 2026-11-30: the representative is named in the terms; invoices are electronic.
  assert.equal(merchant.representative, '李東陽');
  assert(text(policies.terms).includes('負責人：李東陽'));
  assert(text(policies.guide).includes('開立電子發票') && text(policies.terms).includes('電子發票') && pages.includes('電子發票'));
});

test('the store stays apart from the main site and out of search results', () => {
  for (const file of ['src/components/site/navigation.js', 'src/components/site/SiteFooter.jsx', 'src/components/site/SiteHeader.jsx', 'tools/llms.mjs']) assert(!read(file).includes('read/shop'), file);
  assert(!JSON.parse(read('src/data/content-index.json')).pages.some(p => p.path.startsWith('#/read/shop')));
  const app = read('src/App.jsx');
  assert(app.includes("shop:()=>import('./shop/ShopSite.jsx')") && app.indexOf("return {kind:'shop',path}") < app.indexOf("return {kind:'read'"));
  const prerender = read('tools/prerender.mjs');
  assert(prerender.includes('for (const p of shopPages)') && prerender.includes('<meta name="robots" content="noindex,nofollow" />'));
  assert(read('src/shop/ShopSite.jsx').includes("m.name='robots';m.content='noindex,nofollow'"));
  assert.equal(new Set(shopPages.map(p => p.path)).size, shopPages.length);
  for (const g of goods) assert(shopPages.some(p => p.path === `shop/${g.slug}/`), g.slug);
  for (const p of shopPages) assert(p.title && p.description.length >= 20, p.path);
});

test('no merchant keys in the page, no carbon words or claims in the store', () => {
  const shop = readdirSync(new URL('src/shop/', root)).map(f => read('src/shop/' + f)).join('\n');
  assert(!/HashKey|HashIV|MerchantID|CheckMacValue/i.test(shop));
  for (const word of ['碳足跡', '碳權', '綠色採購', '環保標章', 'ESG']) assert(!shop.includes(word), word);
});
