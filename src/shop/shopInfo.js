// The verification store's fixed facts and its addresses (2026-11-30). Plain data: the store pages, the prerender
// shells (tools/prerender.mjs) and tests/shop.test.mjs read it.
//
// The store is kept apart from the main site on purpose (owner: "盡量不要影響到目前的主架構"):
//   - its code is one lazy chunk (src/shop/), loaded only on /shop/… (src/App.jsx);
//   - it is not in the menus, the footer columns, content-index, the sitemap or llms.txt;
//   - every store address says noindex (the shells and the page itself), so search engines leave it out.
// ECPay's review (support.ecpay.com.tw 4862, 12605 and 會員服務規範 1140224, read 2026-11-30) asks for: a Chinese site,
// prices in NT$ including tax, the same contact details as the ECPay account, and before payment the goods, price,
// payment method, delivery, return terms and withdrawal period, with 「交易支付服務由綠界科技股份有限公司提供」 shown
// plainly, and no card fee added for the buyer. Each of these is on the pages below.
import {goods} from './goods.js';

// The same details as the footer (SiteFooter.jsx); tests/shop.test.mjs keeps the two equal. The representative is named
// in the terms, as the rules for online retail contracts require (owner, 2026-11-30: 李東陽).
export const merchant = {
  company: '或心國際設計有限公司',
  representative: '李東陽',
  brand: 're.O',
  taxId: '83502057',
  address: '新北市板橋區實踐路93巷43弄1號1樓',
  phone: '+886-2-8966-5369',
  tel: 'tel:+886289665369',
  email: 'service@re-o.co',
  hours: '週一至週五 10:30–18:00'
};

// Owner, 2026-11-30: prices include tax; shipping is free.
export const terms = {currency: '新台幣', taxIncluded: true, shippingFee: 0, maxQuantity: 20};

// Card payment through ECPay. `open` stays false until ECPay approves the account and the merchant keys are set up on
// a server (never in the page): until then the last step explains this and offers to send the order by e-mail.
export const payment = {provider: '綠界科技股份有限公司', method: '信用卡一次付清', open: false};
export const providerLine = `交易支付服務由${payment.provider}提供。`;

// Delivery, from the site's 運送說明 (/about/delivery-policy/).
export const delivery = [
  {id: 'home', label: '宅配到府', note: '台灣本島：順豐速運，約 1～3 天；外島：中華郵政'},
  {id: 'seven', label: '7-11 超商取貨', note: '台灣本島門市，約 3～4 天'},
  {id: 'family', label: '全家超商取貨', note: '台灣本島、外島門市，約 3～4 天'}
];

// Every store address, its title and description (seo.js adds 「｜re.O」). `path` is the address without the base.
const page = (path, title, description) => ({path, title, description});
export const shopPages = [
  page('shop/', '匠子生活選物｜線上購買', '匠子 CHANZ STUDIO 是 re.O 的自有生活品牌。再生大理石與天然大理石的生活器物，新台幣含稅價格、全館免運，信用卡付款。'),
  ...goods.map(g => page(`shop/${g.slug}/`, `${g.name}｜${g.material}｜匠子生活選物`, `${g.name}${g.set ? `（${g.set}）` : ''}，${g.material}，NT$${g.price.toLocaleString('en-US')}（含稅，免運）。${g.story[0]}`)),
  page('shop/cart/', '購物車與結帳｜匠子生活選物', '確認商品與數量，填寫訂購與收件資料，確認訂單後以信用卡付款。'),
  page('shop/guide/', '購物須知｜匠子生活選物', '價格、付款方式、出貨與配送、退換貨與客服聯絡方式。'),
  page('shop/returns/', '退換貨與退款政策｜匠子生活選物', '七天猶豫期、退貨方式、退款時間、瑕疵與運送損壞的更換，以及客製化商品的取消規則。'),
  page('shop/terms/', '服務條款｜匠子生活選物', '在 re.O 網站購買匠子生活選物的交易條款：賣方資訊、價格、付款、配送、退換貨與個人資料。'),
  page('shop/privacy/', '隱私權政策｜匠子生活選物', 're.O 如何蒐集、使用與保護訂購時提供的個人資料，以及您的權利。')
];
export const pageFor = path => shopPages.find(p => p.path === path);
export const updated = '2026 年 11 月 30 日';
