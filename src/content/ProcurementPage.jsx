import React, {useEffect} from 'react';
import Statement from '../components/site/Statement.jsx';
import CountUp from '../components/site/CountUp.jsx';
import {ArrowLink, Button, studioTab} from '../components/site/ui.jsx';
import {small} from '../components/site/responsive.js';
import {brandName, companyName} from '../brand.js';
import {setPageMeta} from '../seo.js';
import {written} from './pageMeta.js';
import './pages.css';
import './procurement.css';

const route = '#/read/pages/procurement-guide';
const title = '企業與機關採購指南';
const photos = {
  selection: {
    src: '/assets/classic-D-wide.webp', width: 1200, height: 900,
    alt: '再生大理石公版獎盃成品', caption: '公版 D 款 DELTA 實照'
  },
  design: {
    src: '/content/images/78a844104cdc098c56.webp', width: 1200, height: 630,
    alt: '工作桌上的設計手稿與模型量測工具', caption: '工作室設計手稿實照'
  },
  materials: {
    src: '/content/images/8a959cd06cce7ed889.webp', width: 1440, height: 1080,
    alt: '工作室內分類收存的再生材料原料', caption: '工作室收存的循環原料實照'
  },
  procurement: {
    src: '/content/images/c8f63208cfee75a796.webp', width: 1440, height: 720,
    alt: '以再生煤灰製作的 Buying Power 獎盃', caption: 'Buying Power 頒獎獎盃委製實照'
  }
};

const timeline = [
  ['設計', 18, '方向討論 1 天、草圖與風格提案 2 天、初稿設計 7 天、設計修改 5 天、定稿與 3D 建模 3 天'],
  ['打樣', 15, '3D 列印原型 5 天、模具製作 5 天、打樣 5 天'],
  ['製作與出貨', 25, '製作 20 天、組裝與包裝 3 天、出貨作業 2 天']
];
const totalDays = timeline.reduce((total, [, days]) => total + days, 0);

function Timeline() {
  return <>
    <p>以 100 件為例，從訂單成立到出貨，預估共 <strong>{totalDays} 個工作天</strong>。實際時程依設計需求、確認進度與製作安排而定。</p>
    <table className="pc-timeline">
      <caption>100 件全客製的製作時程</caption>
      <thead><tr><th scope="col">階段</th><th scope="col">工作天</th><th scope="col">流程</th></tr></thead>
      <tbody>{timeline.map(([stage, days, detail]) => <tr key={stage}>
        <th scope="row">{stage}</th><td>{days}</td><td>{detail}</td>
      </tr>)}</tbody>
    </table>
  </>;
}

const caseLinks = [
  ['national-sustainability-award', '國家永續發展獎獎盃｜行政院國家永續發展委員會', '2024–2025・白色再生大理石'],
  ['national-sustainable-development-award-–-gift-keychain', 'SDGs 國家永續發展獎鑰匙圈｜行政院國家永續發展委員會', '2025・再生大理石'],
  ['environmental-education-action-plan-achievement-trophy', '環境教育行動方案執行成果獎盃｜環境部', '2025・焚化再生粒料、稻穀灰'],
  ['kpmg-buying-power-trophy', 'Buying Power 社會創新採購獎勵獎盃｜KPMG', '2022–2025・煤灰'],
  ['taipower-bathroom-set', '煤灰衛浴組｜台灣電力公司', '2020・煤灰']
];

const groups = [
  {id: 'uses', title: '選款與公版訂購', photo: photos.selection, items: [
    {id: 'occasions', question: '公版和全客製有什麼差別？怎麼選？', answer: <>
      <p><a href="#/explore/standard">公版獎盃</a>可直接挑選現有款式，確認銘版排版後即可安排製作，適合交期較短的頒獎活動。</p>
      <p><a href="#/read/pages/custom">全客製獎盃</a>依企業品牌與獎項需求設計，可調整造型、尺寸及材質。若需要專屬造型，且預算與交期允許，可選全客製。</p>
    </>},
    {id: 'items', question: '有哪些獎盃或禮贈品可以直接選購？', answer: <>
      <p>{brandName}目前有 <a href="#/explore/standard">A 至 E 五款公版獎盃</a>可供挑選。</p>
      <p>企業禮贈品可從 <a href="#/read/pages/chanz-studio">匠子 CHANZ STUDIO</a> 的現有商品中選款，再依品項加印企業 Logo。也可洽詢<a href="#/explore/products">企業禮贈品訂製</a>。</p>
    </>},
    {id: 'minimum', question: '公版幾件起訂？幾件有折扣？', answer:
      <p>公版獎盃 <strong>1 件即可訂製</strong>，單次訂購 <strong>30 件以上享 95 折</strong>。</p>
    },
    {id: 'lead-time', question: '公版多久能交貨？', answer:
      <p>訂購 <strong>1 至 9 件</strong>，銘版排版確認後 <strong>3 個工作天可寄出</strong>。訂購 10 件以上，製作時間另行確認。若有指定到貨日，請在詢價時一併告知，以便預留配送時間。</p>
    },
    {id: 'preview', question: '下單前可以先看銘版排版嗎？', answer:
      <p>可以先到<a href="#/preview/D" {...studioTab}>銘版排版工作室</a>自行預覽。訂單確認後，我們會協助製作正式銘版排版，並提供 3 次修改。</p>
    },
    {id: 'plaque-files', question: '銘版需要提供哪些文字和圖檔？', answer: <>
      <p>可依獎項與銘版空間，提供年度、獎項標題、獎項名稱、得獎者姓名、作品名稱、贈獎單位、贈獎人及頒獎日期。</p>
      <p>若要放活動或單位 Logo，請提供 Illustrator（.ai）檔。</p>
    </>}
  ]},
  {id: 'order', title: '全客製與付款流程', photo: photos.design, items: [
    {id: 'custom-cost', question: '全客製幾件起做？費用怎麼算？', answer: <>
      <p>全客製 <strong>1 件即可製作</strong>。費用依專案需求報價，可能包含設計費、模具費、打樣費及製作費。</p>
      <p>設計、模具及打樣為一次性費用。後續若沿用原設計與模具加購，只需支付製作費。</p>
    </>},
    {id: 'quote', question: '詢問全客製要提供哪些資料？', answer: <>
      <p><strong>採購與收件資料</strong>包括公司抬頭、統一編號、預計數量與到貨日，以及收件人姓名、電話與地址。</p>
      <p><strong>設計需求</strong>包括企業或活動 Logo、希望傳達的理念、得獎對象或名單，以及偏好的材質、尺寸與風格參考圖。</p>
    </>},
    {id: 'custom-draft', question: '下單前可以先看設計草稿嗎？', answer:
      <p>全客製設計於訂單確認並收到訂金後啟動。我們先與您討論設計方向，方向確認後提供初稿，並針對初稿提供 3 次修改。</p>
    },
    {id: 'payment', question: '要先付訂金嗎？開發票後多久付尾款？', answer:
      <p>全客製訂金為總金額的 <strong>40%</strong>，收到訂金後訂單成立。商品完成驗收且收到電子發票後，請於 <strong>7 個日曆天內</strong>匯付尾款。</p>
    },
    {id: 'schedule', question: '全客製有哪些流程？各階段要多久？', answer: <Timeline/>}
  ]},
  {id: 'material', title: '再生材質與製作地點', photo: photos.materials, items: [
    {id: 'materials', question: '有哪些再生材質？質感和價格有何差別？', answer: <>
      <p>目前有<a href="#/explore/materials">九種再生材質</a>可供評估，可先透過官網案例比較外觀，也可預約到工作室看實體材質樣品。</p>
      <p>造型玻璃需要開製金屬模具，最低製作數量與模具費較高。以再生粉料與樹脂混合灌製的材質，可藉由更換粉料調整色澤與質感，對單價的影響通常較小。實際費用依材質與製作方式報價。</p>
      <p>公版獎盃的再生料約占 60–80%，銘版為 ABS 雙色板或金屬鋁片。其他品項的比例可來信詢問。</p>
    </>},
    {id: 'own-waste', question: '可以用自家公司的廢料或邊料嗎？', answer: <>
      <p>可以先提供材料資訊，由我們評估。粉末及顆粒狀的廢料可評估作為骨材，與樹脂混合灌製。其他形態的廢料或邊料，我們會依材料特性討論可行的加工與利用方式。</p>
      <h4 className="pc-related-title" id="pc-q-cases">再生材質應用案例</h4>
      <ul className="pc-cases">{caseLinks.map(([slug, name, note]) => <li key={slug}>
        <a href={`#/read/pages/${slug}`}>{name}</a><span>{note}</span>
      </li>)}</ul>
    </>},
    {id: 'where', question: '都在台灣設計與製作嗎？', answer:
      <p>是，{brandName}的獎盃與禮贈品皆在台灣設計與製作。工作室位於新北市板橋區。</p>
    }
  ]},
  {id: 'green', title: '社會創新採購與認證', photo: photos.procurement, items: [
    {id: 'buying-power', question: '可以列入社會創新採購（Buying Power）嗎？', answer: <>
      <p>可以。{brandName}所屬的{companyName}已登錄於經濟部中小及新創企業署的社會創新平台。符合當年度簡章規定的採購，可計入 Buying Power 採購獎的採購金額。採購計算期間、申請方式及應備文件，以當年度公告為準。</p>
      <ul className="pc-cases">
        <li><a href="https://startup.sme.gov.tw/sitaiwan/Home/Org?Fid=646" target="_blank" rel="noopener noreferrer">查看{companyName}的登錄資料</a></li>
        <li><a href="https://startup.sme.gov.tw/sitaiwan/Home/BuyingPower/introduction/1" target="_blank" rel="noopener noreferrer">查看 Buying Power 採購獎勵機制</a></li>
      </ul>
    </>},
    {id: 'labels', alternate: 'green-procurement', question: '有環保標章、第三方認證、檢測報告或 ESG 評級嗎？', answer:
      <p>目前正辦理獎盃的環保標章申請，尚未取得標章。若貴公司有綠色採購要求，或指定第三方認證、檢測報告或 ESG 評級，請在詢價時提供所需項目，以便事先確認。</p>
    }
  ]}
];

const facts = [['1', '件起訂', '公版獎盃'], ['3', '個工作天可寄出', '公版 1 至 9 件・銘版確認後'], ['9', '種', '循環材料']];
const numberOf = new Map(groups.flatMap(group => group.items).map((item, index) => [item.id, String(index + 1).padStart(2, '0')]));

function GuideSection({group}) {
  const {id, title: heading, photo, items} = group;
  return <section className="pg-faq-group" id={`pc-${id}`} aria-labelledby={`pc-${id}-title`}>
    <header>
      <h2 id={`pc-${id}-title`}>{heading}</h2>
      <figure className="pg-faq-photo">
        <img src={photo.src} {...small(photo, '(max-width: 900px) 90vw, 24vw')} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async"/>
        <figcaption>{photo.caption}</figcaption>
      </figure>
    </header>
    <div className="pc-questions">{items.map(({id: itemId, alternate, question, answer}) => {
      const anchor = `pc-q-${itemId}`, number = numberOf.get(itemId);
      return <article className="pc-question" key={itemId} id={anchor}>
        {alternate && <span id={`pc-q-${alternate}`} className="pc-anchor" aria-hidden="true"/>}
        <h3><a className="pg-faq-no" href={`#${anchor}`} aria-label={`第 ${Number(number)} 題的連結`}>Q{number}</a>{question}</h3>
        <div className="pc-answer">{answer}</div>
      </article>;
    })}</div>
  </section>;
}

export default function ProcurementPage() {
  const meta = written[route];
  useEffect(() => {
    setPageMeta({...meta, trail: [['首頁', '#/'], ['服務指南', '#/explore/support'], [title, route]], canonical: route, image: photos.selection});
  }, [meta]);

  return <main className="pg pg-faq pc">
    <div className="folio-gutter">
      <nav className="content-breadcrumb" aria-label="麵包屑">
        <a href="#/">首頁</a><span aria-hidden="true">/</span><a href="#/explore/support">服務指南</a><span aria-hidden="true">/</span><span aria-current="page">{title}</span>
      </nav>
    </div>
    <header className="pg-top folio-gutter">
      <div className="pg-title">
        <p className="content-display" aria-hidden="true">Procurement</p>
        <h1>{title}</h1>
        <Statement text="在採購前比較公版與全客製，確認費用、交期，以及需要準備的資料。這裡也有再生材質選擇、企業自有廢料的評估方式，以及 Buying Power 採購與認證說明。"/>
      </div>
      <dl className="pg-faq-facts">{facts.map(([n, unit, label]) => <div key={label}>
        <dt>{label}</dt><dd><strong><CountUp value={n}/></strong><span>{unit}</span></dd>
      </div>)}</dl>
    </header>
    <nav className="pg-faq-jump folio-gutter" aria-label="採購指南目錄">
      <ul>{groups.map(group => <li key={group.id}><a href={`#pc-${group.id}`}>{group.title}<em>{group.items.length} 題</em></a></li>)}</ul>
    </nav>
    <div className="pg-faq-body folio-gutter">{groups.map(group => <GuideSection key={group.id} group={group}/>)}</div>
    <section className="pg-faq-contact folio-gutter" id="pc-q-vendor" aria-labelledby="pc-contact">
      <div>
        <h2 id="pc-contact">需要報價或採購文件？</h2>
        <p>請提供用途、數量與希望到貨日。我們可以提供報價單，其他採購文件請先告知用途。</p>
        <p>{companyName}・統一編號 83502057<br/>新北市板橋區實踐路93巷43弄1號1樓</p>
      </div>
      <div className="pg-actions"><Button href="#/read/pages/inquiry?from=procurement">洽詢訂製</Button><Button variant="ghost" href="mailto:service@re-o.co">service@re-o.co</Button><Button variant="ghost" href="tel:+886289665369">+886-2-8966-5369</Button></div>
      <nav className="pg-faq-more" aria-label="更多服務說明"><ArrowLink href="#/read/pages/faq">常見問題</ArrowLink></nav>
    </section>
  </main>;
}
