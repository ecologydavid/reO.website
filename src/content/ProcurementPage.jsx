import React,{useEffect} from 'react';
import Statement from '../components/site/Statement.jsx';
import {Button,ArrowLink} from '../components/site/ui.jsx';
import {setPageMeta} from '../seo.js';
import CountUp from '../components/site/CountUp.jsx';
import './pages.css';
import './procurement.css';
// 企業與機關採購指南 — DRAFT (owner, 2026-11-29: build it as its own page, do not put it on the live site yet).
// It answers, honestly, what a company, an agency or a marketing firm asks before a sustainable purchase:
//   綠色採購: not yet. Agencies' green procurement counts products with an eco-label (環保標章、第二類環保標章 …);
//            re.O has none and is working towards an eco-label (owner). Never claim it.
//   ESG: a use (企業 ESG 活動與永續主題的頒獎與贈禮), never a rating; re.O has no ESG rating (owner).
//   Buying Power: suppliers are the organisations registered in the 社會創新平台 database; re.O has an organisation page
//            there; whether it is registered now is for the owner to confirm.
//   碳足跡 and 碳權 are not mentioned (owner).
// <Todo> marks a fact the owner still has to give; it shows only in this draft. Sources were opened on 2026-11-29.
// Registered in ContentSite only for the dev server (import.meta.env.DEV) until the owner approves it.
const img=id=>`/content/images/${id}.webp`;
const Todo=({children})=><mark className="pc-todo">待確認：{children}</mark>;
const Case=({href,children,note})=><li><a href={href}>{children}</a>{note&&<span>{note}</span>}</li>;
const sources={
 green:{title:'111 年機關綠色採購績效評核方法（環境部，原行政院環境保護署）',url:'https://ga.ntou.edu.tw/var/file/15/1015/img/578032528.pdf',year:'2022'},
 bp:{title:'112 年度 Buying Power 社會創新產品及服務採購獎勵簡章（經濟部中小企業處）',url:'https://coia.kcg.gov.tw/admin/ct/news/20230605908580.pdf',year:'2023'},
 si:{title:'社會創新平台：或心國際設計有限公司',url:'https://si.taiwan.gov.tw/Home/Org?Fid=646'}
};
const Ref=({s})=><a className="pc-ref" href={sources[s].url} target="_blank" rel="noopener noreferrer">{sources[s].title}{sources[s].year&&`（${sources[s].year}）`}</a>;
const groups=[
 {id:'green',en:'Green procurement',title:'綠色採購與認證',photo:['/assets/case-national-sdgs.webp','行政院國家永續發展委員會的國家永續發展獎獎盃，白色再生大理石','國家永續發展獎獎盃，2024–2025','50% 40%'],items:[
  {id:'green-procurement',q:'re.O 的產品可以列入綠色採購嗎？',a:<>
   <p>目前還不行。機關的綠色採購，認列的是取得環保標章、第二類環保標章、節能標章等標章的產品；re.O 目前沒有任何標章，所以還不能列入綠色採購金額。</p>
   <p>re.O 正朝申請環保標章的目標準備，取得後會在這裡更新。</p>
   <p className="pc-source">依據：<Ref s="green"/></p></>},
  {id:'labels',q:'有環保標章、ESG 評級或其他認證嗎？',a:<p>目前沒有。re.O 沒有 ESG 評級，也還沒有環保標章。網站上寫的是每種材料的來源與 re.O 的製程，不是第三方認證。</p>},
  {id:'buying-power',q:'可以列入社會創新採購（Buying Power）嗎？',a:<>
   <p>經濟部的「Buying Power 社會創新產品及服務採購獎勵」，鼓勵中央及地方政府機關、國營事業、民營企業與民間組織向社會創新組織採購；採購對象是登錄在社會創新平台「社會創新組織登錄資料庫」的組織。</p>
   <p>或心國際設計有限公司（re.O）在社會創新平台有組織頁面。<Todo>re.O 目前是否仍為登錄的社會創新組織。確認後，這一題才能回答「可以」。</Todo></p>
   <p className="pc-source">依據：<Ref s="bp"/>、<Ref s="si"/></p></>}
 ]},
 {id:'uses',en:'Uses',title:'用途與案例',photo:[img('c8f63208cfee75a796'),'KPMG Buying Power 獎盃，以台電煤灰再生材質製成','Buying Power 獎盃，煤灰再生材質','50% 50%'],items:[
  {id:'occasions',q:'適合用在哪些場合？',a:<p>企業 ESG 活動與永續主題的頒獎、員工與供應商表揚、賽事，以及品牌活動與客戶贈禮。公版獎盃適合數量少、時間緊的頒獎；需要專屬造型或材質時，選品牌獎盃訂製。</p>},
  {id:'cases',q:'做過哪些永續相關的案例？',a:<ul className="pc-cases">
   <Case href="#/read/pages/national-sustainability-award" note="2024–2025・白色再生大理石">國家永續發展獎獎盃｜行政院國家永續發展委員會</Case>
   <Case href="#/read/pages/national-sustainable-development-award-–-gift-keychain" note="2025・再生大理石">SDGs 國家永續發展獎鑰匙圈｜行政院國家永續發展委員會</Case>
   <Case href="#/read/pages/environmental-education-action-plan-achievement-trophy" note="2025・焚化再生粒料、稻穀灰">環境教育行動方案執行成果獎盃｜環境部</Case>
   <Case href="#/read/pages/kpmg-buying-power-trophy" note="2022–2025・煤灰">Buying Power 社會創新採購獎勵獎盃｜KPMG</Case>
   <Case href="#/read/pages/taipower-bathroom-set" note="2020・煤灰">煤灰衛浴組｜台灣電力公司</Case>
  </ul>},
  {id:'items',q:'可以做哪些品項？',a:<ul className="pc-cases">
   <Case href="#/explore/standard" note="五款，NT$2,000 至 3,000，3 個工作天起">公版獎盃</Case>
   <Case href="#/read/pages/custom" note="專屬造型，或用企業自己的廢料做成專屬材質">客製化獎盃與獎牌</Case>
   <Case href="#/explore/products" note="品牌器物、IP 授權聯名、場域紀念品">企業禮贈品</Case>
  </ul>}
 ]},
 {id:'material',en:'Material',title:'材料與製作',photo:[img('0ec85ee98fb1103204'),'D 款公版獎盃，白、黑、綠三色再生大理石並列','每一件的石紋，都不一樣','41% 58%'],items:[
  {id:'materials',q:'用了哪些材料？',a:<>
   <p>九種廢料再生的環保材質：再生大理石、回收玻璃、退役木橫擔、咖啡渣、水庫淤泥、煤灰、木屑、木頭拼板與焚化粒料。每種材料的來源與處理方式，寫在各自的材料頁。</p>
   <p>再生大理石是大理石邊料研磨成粉末，再與樹脂結合灌製；公版獎盃的銘版為 ABS 雙色板或金屬鋁片。</p>
   <p><Todo>各款產品的再生料大約占多少比例（例如以重量計）。</Todo></p></>},
  {id:'own-waste',q:'可以用我們公司自己的廢料嗎？',a:<p>可以評估。企業有顆粒、粉末化可再利用的廢棄物料時，先提供樣品，我們評估可行性後進行材質測試與設計（專料訂製）。環境部的執行成果獎盃，就是用焚化再生粒料與稻穀灰製作。</p>},
  {id:'where',q:'在哪裡製作？',a:<p>re.O 的工作室在新北市板橋區；概念設計、3D 建模、開模、灌製到包裝出貨，都由 re.O 完成。<Todo>是否全程在台灣製作。確認後可以寫「台灣製作」。</Todo></p>}
 ]},
 {id:'order',en:'Ordering',title:'報價、交期與廠商資料',photo:[img('78a844104cdc098c56'),'設計師手繪與量測模型草圖','從公版款式，到品牌專屬設計','50% 50%'],items:[
  {id:'quote',q:'怎麼報價與下單？',a:<p>來信 service@re-o.co 或來電 +886-2-8966-5369，告訴我們款式或需求、數量與希望的交期，確認後報價。公版和客製都接少量訂單；客製會有設計與開模費用。</p>},
  {id:'lead-time',q:'製作需要多久？',a:<p>公版約 3 個工作天，10 座以上工期另計。客製依造型、數量與是否開模而定，確認需求時一併說明交期。</p>},
  {id:'vendor',q:'採購需要的廠商資料？',a:<>
   <p>公司名稱：或心國際設計有限公司　統一編號：83502057<br/>地址：新北市板橋區實踐路93巷43弄1號1樓</p>
   <p><Todo>可開立的發票種類，以及可以提供哪些採購文件（例如報價單、材料來源說明）。</Todo></p></>}
 ]}
];
const facts=[['2,000','NT$ 起','公版獎盃'],['3','個工作天起','公版製作'],['9','種','循環材料']];
export default function ProcurementPage(){
 useEffect(()=>{setPageMeta({title:'企業與機關採購指南｜綠色採購、ESG 與社會創新採購說明',description:'給企業、機關與行銷公司的採購說明：re.O 以廢料再生的環保材質製作客製化獎盃、獎牌與企業禮贈品。能不能列入綠色採購、社會創新採購，用在 ESG 活動的案例，以及報價與廠商資料。',trail:[['首頁','#/'],['企業與機關採購指南','#/read/pages/procurement-guide']]})},[]);
 return <main className="pg pg-faq pc">
  <p className="pc-draft folio-gutter">草稿：尚未上線，只在本機預覽。標示「待確認」的地方需要 re.O 提供資料。</p>
  <div className="folio-gutter"><nav className="content-breadcrumb" aria-label="麵包屑"><a href="#/">首頁</a><span>/</span><span>服務指南</span><span>/</span><span>企業與機關採購指南</span></nav></div>
  <header className="pg-top folio-gutter">
   <div className="pg-title"><p className="content-display" aria-hidden="true">Procurement</p><h1>企業與機關採購指南</h1><Statement text="給企業、機關與行銷公司的採購說明。re.O 是台灣設計工作室，以廢料再生的環保材質製作客製化獎盃、獎牌與企業禮贈品。哪些能列入採購、哪些還不能，都寫在這裡。"/></div>
   <dl className="pg-faq-facts">{facts.map(([n,unit,label])=><div key={label}><dt>{label}</dt><dd><strong><CountUp value={n}/></strong><span>{unit}</span></dd></div>)}</dl>
  </header>
  <nav className="pg-faq-jump folio-gutter" aria-label="問題分類"><ul>{groups.map((g,i)=><li key={g.id}><a href={`#pc-${g.id}`}><span>{String(i+1).padStart(2,'0')}</span>{g.title}<em>{g.items.length} 題</em></a></li>)}</ul></nav>
  <div className="pg-faq-body folio-gutter">{groups.map((g,i)=><section className="pg-faq-group" key={g.id} id={`pc-${g.id}`} aria-labelledby={`pc-${g.id}-title`}>
   <header><p className="pg-kicker"><span>{String(i+1).padStart(2,'0')}</span>{g.en}</p><h2 id={`pc-${g.id}-title`}>{g.title}</h2>
    <figure className="pg-faq-photo"><img src={g.photo[0]} alt={g.photo[1]} loading="lazy" style={{objectPosition:g.photo[3]}}/><figcaption>{g.photo[2]}</figcaption></figure></header>
   <dl>{g.items.map((item,k)=><div key={item.id} id={`pc-q-${item.id}`}><dt><a className="pg-faq-no" href={`#pc-q-${item.id}`}>Q{String(groups.slice(0,i).reduce((n,x)=>n+x.items.length,0)+k+1).padStart(2,'0')}</a>{item.q}</dt><dd className="pc-answer">{item.a}</dd></div>)}</dl>
  </section>)}</div>
  <section className="pg-faq-contact folio-gutter" aria-labelledby="pc-contact">
   <div><h2 id="pc-contact">需要報價或採購文件？</h2><p>來信或來電，告訴我們用途、數量與交期。</p></div>
   <div className="pg-actions"><Button href="mailto:service@re-o.co">service@re-o.co</Button><Button variant="ghost" href="tel:+886289665369">+886-2-8966-5369</Button></div>
   <nav className="pg-faq-more" aria-label="更多服務說明"><ArrowLink href="#/read/pages/faq">常見問題</ArrowLink></nav>
  </section>
 </main>;
}
