// llms.txt (v1.3.0, by request): a plain-text introduction to the site for AI assistants, at /llms.txt.
// The format follows llmstxt.org: a title, a short summary, then sections of links with one line each.
// It is written by the build from the same data the pages use (content index, models), so it cannot go stale.
// Honest scope: this is a young convention; no large assistant has promised to read it. It costs nothing to keep.
//
import {isAlias} from './aliases.mjs';
import {questions} from '../src/content/faq.js';
import {aboutLabel, aboutAlternateLabel, brandAliases, brandIntro, brandName, companyName, retailBrandNote} from '../src/brand.js';

const names = {A: 'APEX', B: 'BOND', C: 'CRYSTAL', D: 'DELTA', E: 'EXCEED'};
const toPath = name => { let p = name.slice(2).split('?')[0]; if (p.startsWith('read/')) p = p.slice(5); p = p.replace(/\/+$/, ''); return p ? p + '/' : ''; };
const one = text => String(text || '').replace(/\s+/g, ' ').trim();
const clip = (text, n = 90) => { text = one(text); return text.length > n ? text.slice(0, n - 1) + '…' : text; };

export function llmsText({site, index, models}) {
  const url = route => `${site}/${toPath(route)}`;
  const pages = index.pages.filter(p => !p.hidden && !isAlias(toPath(p.path)) && !/^#\/read\/products\/f款/i.test(decodeURIComponent(p.path)));
  const link = (p, note) => `- [${one(p.title).replace(/｜/g, ' ')}](${url(p.path)})${note ? '：' + note : ''}`;
  const caseNote = p => { const m = p.metadata || {}; return [m.client && '客戶 ' + m.client, m.year, m.material, m.service].filter(Boolean).map(one).join('・') || clip(p.summary); };
  const cases = pages.filter(p => p.category === 'cases');
  const materials = pages.filter(p => p.category === 'materials');
  const journal = pages.filter(p => p.category === 'journal');
  const classic = models.filter(m => names[m.id]);
  const size = m => Array.isArray(m.dimensions_mm) ? `高 ${Math.max(...m.dimensions_mm) / 10} cm` : '';
  return `# ${brandName}

> ${brandIntro}

## ${aboutLabel}

- 品牌名稱為 ${brandName}。既有名稱包括 ${brandAliases.join('、')}。公司全名為${companyName}，統一編號 83502057。
- 負責人・設計師：李東陽（Dong）。
- ${retailBrandNote} [Pinkoi 匠子設計館](https://www.pinkoi.com/store/chanzstudio)
- 地址：220 新北市板橋區實踐路93巷43弄1號1樓（來訪請事先預約）。服務時間：週一至週五 10:30–18:00。
- Instagram：https://www.instagram.com/re.o_upcycle/　Facebook：https://www.facebook.com/re.O.upcycle/

## 如何洽詢與下單

- 企業訂製、公版獎盃與少量訂單，都以來信或來電洽詢，確認款式、數量與交期後報價。
- 電子郵件：service@re-o.co　電話：+886-2-8966-5369
- 主要承接企業、機關與賽事的訂單，公版與客製都接少量訂單。客製會有設計與開模費用，數量少、預算有限時建議選公版獎盃。
- 生活器物的零售在 Pinkoi 匠子 CHANZ STUDIO 設計館。

## 服務

- [公版獎盃](${url('#/explore/standard')})：五款現成造型，加上專屬銘版。製作 3 個工作天起，10 座以上工期另計。可先在銘版排版工作室自行排版並下載確認稿。
- [品牌獎盃訂製](${url('#/read/pages/custom')})：客製化獎盃與獎牌，依品牌需求設計專屬造型（專案訂製），企業有顆粒、粉末化可再利用的廢棄物料時，也可評估製作專屬材質（專料訂製）。也適合企業 ESG 活動與永續主題的頒獎。
- [禮贈品訂製](${url('#/explore/products')})：企業禮贈品、品牌器物、IP 聯名與場域紀念品，以廢料再生的環保材質製作；也適合企業 ESG 活動與永續主題的贈禮。
- [循環材料](${url('#/explore/materials')})：再生大理石、回收玻璃、退役木橫擔、咖啡渣、水庫淤泥等九種材料。

## 公版獎盃價格（新台幣）

${classic.map(m => `- [${m.id} 款 ${names[m.id]}](${site}/products/${m.slug}/)：NT$ ${one(m.price)}。${[size(m), one(m.material)].filter(Boolean).join('，')}。`).join('\n')}

## 主要頁面

- [首頁](${site}/)
- [企業與IP案例](${url('#/explore/cases')})：全部合作案例。
- [${aboutLabel}](${url('#/read/pages/about')}) 與「${aboutAlternateLabel}」指同一個品牌介紹頁。頁面介紹${companyName}旗下的 ${brandName}、創辦人、聯絡方式、設計獲獎、展覽、講座與媒體報導。
- [匠子 CHANZ STUDIO](${url('#/read/pages/chanz-studio')})：自有生活品牌與歷年展覽、課程。
- [3D 建模與設計](${url('#/read/pages/3d-modeling')})
- [常見問題](${url('#/read/pages/faq')})：訂製方式、交期、校稿、配送與材質。
- [企業與機關採購指南](${url('#/read/pages/procurement-guide')})：公版與全客製的起訂量、銘版檔案、交期、付款及 100 件全客製時程範例。也說明再生材質、企業廢料評估、採購所需文件及認證進度。
- [運送政策](${url('#/read/about/delivery-policy')})

## 常見問題

${questions.map(q => `- ${q.q} ${q.a}`).join('\n')}

## 合作案例（${brandName}）

${cases.map(p => link(p, caseNote(p))).join('\n')}

## 循環材料

${materials.map(p => link(p, clip(p.summary))).join('\n')}

## 工藝與研究文章

${journal.map(p => link(p, (p.published ? p.published + '　' : '') + clip(p.summary))).join('\n')}
`;
}
