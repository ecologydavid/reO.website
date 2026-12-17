// Titles, descriptions and structured data for search engines and AI assistants (v1.4.0, by request after the GEO audit).
import {aboutLabel, aboutAlternateLabel, brandIntro, brandName, companyName, homeTitle} from '../brand.js';
//
// The audit (2026-11-25) found every title starting "re.O｜" with nothing about material, use or place, and
// descriptions with a median of 37 characters (83 of 154 pages under 40, some just the product's name).
// Rules now:
//   - page-specific keywords come first on inner pages, with the public brand name at the end;
//   - a description says what it is, of what, for whom, and, on service pages, how to order;
//   - only facts that are on the page or were given by the owner. No new claims.
export const org = '#org';   // the organisation's node in index.html's structured data; src/seo.js completes the address
export const brand = '#brand';

// Both labels describe the same canonical page. Reference the existing company and brand in index.html.
export const aboutData = {
  '@type': 'AboutPage',
  name: aboutLabel,
  alternateName: aboutAlternateLabel,
  mainEntity: {'@id': org},
  about: {'@id': brand}
};

// ── Written by hand and approved by the owner (2026-11-26), keyed by route name ──
// v1.15.0 (owner, 2026-11-29): his search words added where they are true — 客製化獎盃、客製獎牌、獎牌、企業禮贈品、
// 廢料再生、環保材質、台灣設計、永續、ESG (as a use: 「企業 ESG 活動與永續主題的頒獎／贈禮」, never a rating; re.O has
// no eco-label or ESG rating yet). 碳足跡 and 碳權 are not used. Descriptions on landing pages are also their visible
// introductions (Statement): first sentences kept under 80 characters, the rest under 110, so the setting holds.
export const written = {
  '#/': {
    title: homeTitle,
    description: brandIntro
  },
  '#/explore/standard': {
    title: '公版獎盃｜再生大理石環保獎盃 NT$2,000 起・3 個工作天',
    description: '五款再生材質公版獎盃（A 至 E 款），NT$2,000 至 3,000，3 個工作天起製作，10 座以上工期另計。可先在銘版排版工作室排好文字與 LOGO、下載確認稿，再來信或來電下單，少量也接。'
  },
  '#/read/pages/custom': {
    title: '客製化獎盃設計｜永續獎盃・客製獎牌',
    description: `為企業、機關與賽事訂製客製化獎盃與獎牌：依品牌語彙設計造型，也可用企業自己的可再利用廢料製成專屬材質。概念設計、3D 建模、開模、灌製到包裝出貨由 ${brandName} 完成。也適合企業 ESG 活動與永續主題的頒獎。來信或來電洽詢報價。`
  },
  '#/explore/products': {
    title: '企業禮贈品設計與訂製｜ESG 永續禮品・再生材質',
    description: '以再生大理石、咖啡渣、水庫淤泥等循環材料，訂製企業禮贈品、器物、IP 授權聯名與場域紀念品。這些廢料再生的環保材質，也適合企業 ESG 活動與永續主題的贈禮。從需求確認、造型設計到包裝交付，來信或來電洽詢。'
  },
  '#/explore/cases': {
    title: '合作案例｜台達、日月光、富邦等客製化獎盃與 IP 聯名',
    description: `${brandName}設計製作的客製化獎盃、獎牌與企業禮贈品，以及 IP 聯名作品。合作對象包括台達、日月光、富邦、資誠、行政院等，每件案例說明客戶、年份、材質與設計理念。`
  },
  '#/explore/materials': {
    title: '循環材料｜廢料再生的九種環保材質：再生大理石、咖啡渣等',
    description: `${brandName}把廢料回收再生，做成九種環保材質：再生大理石、回收玻璃、退役木橫擔、咖啡渣、水庫淤泥、煤灰、木屑、木頭拼板、焚化粒料。每種材料的來源、質感與做成的作品。`
  },
  '#/explore/journal': {
    title: '設計與工藝｜廢料再生材質實驗與製程紀錄',
    description: `${brandName}工作室的材料試驗與製程文章：再生大理石的回收與灌製、真空脫泡、雷射切割銘板、可回收包裝與循環運送。`
  },
  '#/explore/support': {
    title: '服務指南｜常見問題、採購指南與運送說明',
    description: `與 ${brandName}合作前的實用資訊：訂製方式、交期、校稿次數、配送方式與運送政策，以及給企業與機關的採購指南。`
  },
  '#/read/pages/about': {
    title: `${aboutLabel}｜台灣設計品牌・或心國際設計・李東陽`,
    description: `${brandName}是${companyName}旗下的台灣設計品牌。創辦人李東陽在新北市板橋區以再生材質設計客製獎盃與企業禮贈品。查閱工作室聯絡方式及設計獲獎、展覽與媒體紀錄。`
  },
  '#/read/pages/faq': {
    title: '獎盃與禮贈品訂製常見問題｜交期、校稿、配送與材質',
    description: '公版、專案與專料訂製有什麼不同？公版約 3 個工作天、含 3 次校稿。也說明配送方式、包裝客製，以及如何用企業自己的廢料製作專屬材質。'
  },
  // v1.16.0 (owner's answers, 2026-11-29). 「綠色採購說明」 in the title is a topic, not a claim: the page says it is not
  // yet possible. tests/search-words.test.mjs allows 綠色採購 only here and only in that form.
  '#/read/pages/procurement-guide': {
    title: '企業與機關採購指南｜獎盃報價、交期與綠色採購說明',
    description: `${brandName}的企業採購指南。比較公版和全客製獎盃，查詢起訂量、銘版、交期、付款與再生材質，並了解採購所需文件與環保認證申請進度。`
  },
  '#/read/pages/inquiry': {
    title: '洽詢訂製｜客製化獎盃與企業禮贈品報價',
    description: '線上填寫想做的品項（公版獎盃、全客製獎盃、企業禮贈品或專料評估）、數量與需要的日期，我們以 Email 回覆報價與時程；也可以直接來信或來電。'
  },
  '#/read/about/delivery-policy': {
    title: '運送政策｜宅配、超商取貨與出貨時間',
    description: `${brandName}的配送方式：台灣本島順豐宅配、外島郵局寄送、7-11 與全家超商取貨（約 3 至 4 天）。現貨下單後約 2 至 3 個工作天寄出，週一至週五出貨。`
  },
  '#/read/pages/3d-modeling': {
    title: '3D 建模與設計｜量產拆件、模流與細節優化',
    description: `${brandName}的 3D 建模服務：協助完成可量產的數位模型，包含矽膠模具的拆件與結構規劃、模流方向與脫模建議、細節優化與製作可行性分析。`
  },
  '#/read/pages/chanz-studio': {
    title: '匠子 CHANZ STUDIO｜再生大理石生活器物',
    description: `匠子 CHANZ STUDIO 和 ${brandName}同為${companyName}旗下品牌。匠子以再生大理石製作翻轉鏡、摺紙花器、置物盤與杯墊等生活器物，在 Pinkoi 販售。歷年展覽、課程與分享。`
  }
};

const one = text => String(text || '').replace(/\s+/g, ' ').trim();
const stop = text => { text = one(text).replace(/[，、；：,;:s]+$/, ''); return !text || /[。！？!?…]$/.test(text) ? text : text + '。'; };
// A work's name from a migrated title. Two shapes exist:
//   「台達 玻璃樹模範獎盃｜Delta x re.O」, 「Uber Eats 商家合作夥伴獎｜快點行銷委製」: the work, then who it was made with → the work;
//   「行政院國家永續發展委員會｜國家永續發展獎獎盃」, 「HOLA × Disney｜米奇再生大理石桌鐘」: the client, then the work → both.
export const nameOf = page => { const parts = String(page.title || '').split('｜').map(one).filter(Boolean); return parts.length > 1 && /re.[OＯoｏ]|委製$/.test(parts.slice(1).join(' ')) ? parts[0] : parts.join(' '); };

// ── Everything else, by rule, from the fields the page already has ──
// classic: {id, name, price} for the five classic product pages (name APEX…, price '2,300' or '2,500～2,800').
// material: [name, English name, about] for the nine material pages; `about` is the page's own opening sentence
// on how re.O makes the material (materialNotes.js, v1.13.0) and, when given, is the description's second sentence.
export function articleMeta(page, {classic, material} = {}) {
  const hand = written[page.path];
  if (hand) return hand;
  const name = nameOf(page), summary = one(page.summary), m = page.metadata || {};
  const said = summary && summary !== name && summary !== one(page.title) ? stop(summary) : '';
  if (classic) return {
    title: `${classic.id} 款 ${classic.name} 公版獎盃｜NT$ ${classic.price}・3 個工作天起`,
    description: `${classic.id} 款 ${classic.name} 公版獎盃，NT$ ${classic.price}，3 個工作天起製作，10 座以上工期另計。可在銘版排版工作室編排文字與 LOGO，再來信或來電下單。${/：.*：/.test(said) ? '' : said}`
  };
  if (material) return {
    title: `${material[0]} ${material[1]}｜${brandName} 循環材料`,
    description: `${material[0]}（${material[1]}）是 ${brandName}的九種循環材料之一。${material[2] || said}`
  };
  if (page.category === 'cases') {
    const stuff = one(m.material).replace(/[、,，]\s*/g, '・');
    const withStuff = `${name}｜${stuff}｜${brandName} 案例`;
    const facts = [m.client && `客戶：${one(m.client)}`, m.material && `材質：${one(m.material)}`, m.service && `服務：${one(m.service)}`].filter(Boolean).join('；');
    return {
      title: stuff && withStuff.length <= 37 ? withStuff : `${name}｜${brandName} 案例`,
      description: `${name}${m.year ? `（${one(m.year)}）` : ''}，${brandName} ${one(page.subcategory) || '合作'}案例。${facts ? facts + '。' : ''}${said}`
    };
  }
  if (page.category === 'journal') return {title: `${name}｜${brandName} 設計與工藝`, description: `${brandName}工作室文章〈${name}〉${said ? `。${said}` : '。'}`};
  if (page.category === 'products') return {title: `${name}｜匠子 CHANZ STUDIO`, description: `${name}，由${companyName}旗下的匠子 CHANZ STUDIO 設計。${said}`};
  return {title: one(page.title).replace(/｜/g, ' '), description: said || `${name}｜${brandName}`};
}

// ── Structured data (schema.org), one object per page where the page states the facts itself ──
// Addresses are completed by src/seo.js: `image` and `url` values starting with '/' get the site address, and
// {'@id': org} points at the organisation described once in index.html.
const year = text => /^\d{4}$/.test(one(text)) ? one(text) : undefined;
export function serviceData(route) {
  const names = {
    '#/read/pages/custom': '客製化獎盃',
    '#/explore/products': '企業禮贈品設計與訂製'
  };
  const name = names[route];
  if (!name) return null;
  return {'@type': 'Service', name, description: written[route].description, provider: {'@id': org}, areaServed: 'TW'};
}

export function articleData(page, {classic, image} = {}) {
  const name = nameOf(page), summary = one(page.summary) || undefined, picture = image?.src;
  if (classic) {
    const numbers = String(classic.price).match(/[\d,]+/g).map(n => Number(n.replace(/,/g, '')));
    return {'@type': 'Product', name: `${classic.id} 款 ${classic.name} 公版獎盃`, description: summary, image: picture, material: classic.material, brand: {'@id': brand},
      // Made to order and agreed by e-mail or telephone: the offer names the price and the seller, no checkout.
      offers: numbers.length > 1
        ? {'@type': 'AggregateOffer', priceCurrency: 'TWD', lowPrice: Math.min(...numbers), highPrice: Math.max(...numbers), offerCount: numbers.length, availability: 'https://schema.org/MadeToOrder', seller: {'@id': org}}
        : {'@type': 'Offer', priceCurrency: 'TWD', price: numbers[0], availability: 'https://schema.org/MadeToOrder', seller: {'@id': org}}};
  }
  const m = page.metadata || {};
  if (page.category === 'cases') return {'@type': 'CreativeWork', name, description: summary, image: picture, creator: {'@id': org},
    // sourceOrganization: "the organization on whose behalf the creator was working", i.e. the client.
    sourceOrganization: m.client ? {'@type': 'Organization', name: one(m.client)} : undefined,
    material: one(m.material) || undefined, dateCreated: year(m.year), genre: one(page.subcategory) || undefined};
  // datePublished: the date the post showed on the old site (`published` in the content index); left out when unknown.
  if (page.category === 'journal') return {'@type': 'Article', headline: name, description: summary, image: picture, datePublished: page.published || undefined, author: {'@id': org}, publisher: {'@id': org}};
  return null;
}
// Questions and answers exactly as the FAQ page shows them: [[question, answer text], …].
// A material page (v1.13.0): what re.O makes of the material, and the questions and answers shown under 背景知識.
export const materialData = ([name, en, about], facts = [], image) => [
  {'@type': 'Article', headline: `${name} ${en}｜${brandName} 循環材料`, description: about || undefined, image: image?.src, about: {'@type': 'Thing', name, alternateName: en}, author: {'@id': org}, publisher: {'@id': org}},
  facts.length ? faqData(facts.map(f => [f.q, f.a.join('')])) : null
].filter(Boolean);
export const faqData = pairs => ({'@type': 'FAQPage', mainEntity: pairs.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}}))});
