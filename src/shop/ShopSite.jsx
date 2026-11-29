import React,{useEffect,useState} from 'react';
import SiteHeader from '../components/site/SiteHeader.jsx';
import SiteFooter from '../components/site/SiteFooter.jsx';
import Statement from '../components/site/Statement.jsx';
import {Button,ArrowLink} from '../components/site/ui.jsx';
import {small,third,half} from '../components/site/responsive.js';
import {goods,findGood,variantKey,specValue,priceText} from './goods.js';
import {merchant,payment,providerLine,updated} from './shopInfo.js';
import * as policies from './policies.js';
import {useCart,addToCart,priced} from './cart.js';
import {Body,label,useShopMeta,Crumbs,Qty} from './parts.jsx';
import Checkout from './Checkout.jsx';
import '../content/pages.css';
import './eshop.css';
// 匠子生活選物 (/shop/, 2026-11-30): a basic store for ECPay's credit-card review, kept apart from the main site (see
// shopInfo.js). Its own header row, list, product pages, cart and four policy pages; the site's header and footer
// around them, so the company and contact details are on every page.

const choicesOf=g=>g.axes.map(([,values])=>values.join('・')).join('；');

// Noindex while the store is a verification page: added on arrival, removed when the visitor leaves the store.
function useNoindex(){
 useEffect(()=>{
  const m=document.createElement('meta');m.name='robots';m.content='noindex,nofollow';m.dataset.shop='';
  document.head.append(m);return()=>m.remove();
 },[]);
}
function ShopBar(){
 const {count}=priced(useCart());
 return <nav className="es-bar folio-gutter" aria-label="匠子生活選物">
  <a className="es-bar-name" href="#/read/shop">匠子生活選物</a>
  <ul>
   <li><a href="#/read/shop/guide">購物須知</a></li>
   <li><a href="#/read/shop/returns">退換貨</a></li>
   <li><a className="es-bar-cart" href="#/read/shop/cart">購物車<span className="es-bar-count">{count}</span><span className="sr-only"> 件商品</span></a></li>
  </ul>
 </nav>;
}
// The close of every store page: who takes the payment, the policies, and how to reach the seller.
function ShopClose(){
 return <aside className="es-close folio-gutter" aria-label="付款與商店資訊">
  <p className="es-close-pay">{providerLine}信用卡付款不另收手續費。</p>
  <ul className="es-close-links">
   <li><a href="#/read/shop/guide">購物須知</a></li>
   <li><a href="#/read/shop/returns">退換貨與退款政策</a></li>
   <li><a href="#/read/shop/terms">服務條款</a></li>
   <li><a href="#/read/shop/privacy">隱私權政策</a></li>
  </ul>
  <p className="es-close-who">{merchant.company}（{merchant.brand}）・統一編號 {merchant.taxId}・<a href={`mailto:${merchant.email}`}>{merchant.email}</a>・<a href={merchant.tel}>{merchant.phone}</a></p>
 </aside>;
}
function ShopHome(){
 useShopMeta('shop/');
 return <main className="pg es-home">
  <Crumbs items={[['匠子生活選物']]}/>
  <header className="pg-top folio-gutter es-top">
   <div className="pg-title"><p className="content-display" aria-hidden="true">Online Store</p><h1>匠子生活選物</h1>
    <Statement text="匠子 CHANZ STUDIO 是 re.O 的自有生活品牌。用再生大理石與花蓮的大理石碎板，做成日常的生活器物；每一件的石紋都不一樣。"/></div>
   <ul className="es-facts" aria-label="購物重點">
    <li><strong>新台幣</strong><span>價格已含營業稅</span></li>
    <li><strong>免運費</strong><span>台灣本島與外島</span></li>
    <li><strong>2～3 個工作天</strong><span>現貨付款後寄出</span></li>
    <li><strong>信用卡</strong><span>綠界科技付款頁</span></li>
   </ul>
  </header>
  <section className="es-list folio-gutter" aria-labelledby="es-list-title">
   <h2 id="es-list-title" className="sr-only">全部商品</h2>
   <ul className="es-grid">{goods.map(g=>{const first=Object.values(g.photos)[0][0];return <li key={g.slug}><a className="es-card" href={`#/read/shop/${g.slug}`}>
    <span className="es-card-photo"><img src={first.src} {...small(first,third)} alt={`${label(g)}，${g.material}`} width={first.width} height={first.height} loading="lazy"/></span>
    <span className="es-card-text"><strong>{label(g)}</strong><span>{g.material}{g.axes.length?`・${choicesOf(g)}`:''}</span><em>{priceText(g.price)}</em></span>
   </a></li>})}</ul>
  </section>
  <section className="es-how folio-gutter" aria-labelledby="es-how-title">
   <h2 id="es-how-title">購物說明</h2>
   <dl>
    <div><dt>付款</dt><dd>{payment.method}。{providerLine}</dd></div>
    <div><dt>配送</dt><dd>宅配到府，或 7-11、全家超商取貨；現貨付款後約 2～3 個工作天寄出。</dd></div>
    <div><dt>退換貨</dt><dd>收到商品次日起七天猶豫期，可以不說明理由退貨。<a href="#/read/shop/returns">退換貨與退款政策</a></dd></div>
    <div><dt>企業採購</dt><dd>大量採購、刻字或客製，請來信 <a href={`mailto:${merchant.email}`}>{merchant.email}</a> 報價。</dd></div>
   </dl>
  </section>
 </main>;
}

function Gallery({item,photos,name}){
 const [i,setI]=useState(0);
 useEffect(()=>setI(0),[photos]);
 const main=photos[Math.min(i,photos.length-1)];
 return <div className="es-gallery">
  <div className="es-gallery-main"><img src={main.src} {...small(main,half)} alt={`${name}，第 ${i+1} 張，共 ${photos.length} 張`} width={main.width} height={main.height} fetchPriority="high"/></div>
  {photos.length>1&&<ul className="es-thumbs" aria-label="商品照片">{photos.map((p,k)=><li key={p.src+k}><button type="button" aria-pressed={k===i} aria-label={`看第 ${k+1} 張照片`} onClick={()=>setI(k)}><img src={p.src} {...small(p,'120px')} alt="" width={p.width} height={p.height} loading="lazy"/></button></li>)}</ul>}
 </div>;
}

function ProductPage({item}){
 useShopMeta(`shop/${item.slug}/`,[[item.name,`#/read/shop/${item.slug}`]]);
 const [values,setValues]=useState(()=>item.axes.map(([,v])=>v[0]));
 const [qty,setQtyState]=useState(1),[added,setAdded]=useState(null);
 const key=variantKey(values),photos=item.photos[key],name=label(item)+(key?`・${values.join('・')}`:'');
 useEffect(()=>setAdded(null),[key]);
 const add=()=>{addToCart(item.slug,key,qty);setAdded({key,qty})};
 const others=goods.filter(g=>g!==item).slice(0,4);
 return <main className="pg es-product">
  <Crumbs items={[['匠子生活選物','#/read/shop'],[item.name]]}/>
  <div className="es-product-top folio-gutter">
   <Gallery item={item} photos={photos} name={name}/>
   <section className="es-buy" aria-labelledby="es-buy-title">
    <p className="pg-kicker"><span>{item.en}</span>{item.material}</p>
    <h1 id="es-buy-title">{label(item)}</h1>
    <p className="es-price"><strong>{priceText(item.price)}</strong><span>含稅・免運費</span></p>
    {item.axes.map(([axis,options],a)=><fieldset className="es-choice" key={axis}><legend>{axis}<span>{values[a]}</span></legend>
     <div>{options.map(v=><button type="button" key={v} aria-pressed={values[a]===v} onClick={()=>setValues(vs=>vs.map((x,k)=>k===a?v:x))}>{v}</button>)}</div>
    </fieldset>)}
    <div className="es-qty-row"><span id="es-qty-label">數量</span><Qty value={qty} onChange={setQtyState} labelledBy="es-qty-label"/></div>
    <div className="es-buy-actions">
     <Button onClick={add}>加入購物車</Button>
     {added&&<p className="es-added" role="status">已加入購物車：{name} × {added.qty}　<a href="#/read/shop/cart">前往結帳</a></p>}
    </div>
    <ul className="es-buy-notes">
     <li>現貨付款後約 2～3 個工作天寄出（不含例假日）。</li>
     <li>{payment.method}；{providerLine}</li>
     <li>收到商品次日起七天猶豫期，詳見<a href="#/read/shop/returns">退換貨與退款政策</a>。</li>
    </ul>
   </section>
  </div>
  <div className="es-detail folio-gutter">
   <section aria-labelledby="es-story"><h2 id="es-story">商品介紹</h2>{item.story.map((s,i)=><p key={i}>{s}</p>)}</section>
   <section aria-labelledby="es-spec"><h2 id="es-spec">規格</h2><dl className="es-spec">{item.specs.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{specValue(v,key)}</dd></div>)}{item.set&&<div><dt>內容</dt><dd>{item.set}</dd></div>}</dl></section>
   <section aria-labelledby="es-notes"><h2 id="es-notes">注意事項</h2><ol className="es-notes">{item.notes.map((n,i)=><li key={i}>{n}</li>)}</ol></section>
  </div>
  <section className="es-more folio-gutter" aria-labelledby="es-more-title">
   <h2 id="es-more-title">其他商品</h2>
   <ul className="es-grid is-small">{others.map(g=>{const first=Object.values(g.photos)[0][0];return <li key={g.slug}><a className="es-card" href={`#/read/shop/${g.slug}`}>
    <span className="es-card-photo"><img src={first.src} {...small(first,third)} alt={`${label(g)}，${g.material}`} width={first.width} height={first.height} loading="lazy"/></span>
    <span className="es-card-text"><strong>{label(g)}</strong><em>{priceText(g.price)}</em></span></a></li>})}</ul>
   <ArrowLink href="#/read/shop">全部商品</ArrowLink>
  </section>
 </main>;
}

const policyPages={
 guide:{title:'購物須知',en:'Guide',lead:'在 re.O 網站購買匠子生活選物前，請先看過價格、付款、配送與退換貨的說明。',data:policies.guide},
 returns:{title:'退換貨與退款政策',en:'Returns',lead:'現貨商品享有七天猶豫期。退貨、退款、瑕疵更換與客製化商品的規則，都寫在這裡。',data:policies.returns},
 terms:{title:'服務條款',en:'Terms',lead:'在 re.O 網站購買匠子生活選物的交易條款。完成訂購，即表示您同意本條款。',data:policies.terms},
 privacy:{title:'隱私權政策',en:'Privacy',lead:'我們只蒐集完成訂單需要的資料，只用在處理訂單，也不會出售給任何人。',data:policies.privacy}
};
function PolicyPage({id}){
 const p=policyPages[id];
 useShopMeta(`shop/${id}/`,[[p.title,`#/read/shop/${id}`]]);
 return <main className="pg es-policy">
  <Crumbs items={[['匠子生活選物','#/read/shop'],[p.title]]}/>
  <header className="pg-top folio-gutter"><div className="pg-title"><p className="content-display" aria-hidden="true">{p.en}</p><h1>{p.title}</h1><Statement text={p.lead}/></div></header>
  <div className="es-policy-body folio-gutter">
   <nav className="es-toc" aria-label="本頁內容"><ol>{p.data.map((s,i)=><li key={s.id}><a href={`#${id}-${s.id}`}><span>{String(i+1).padStart(2,'0')}</span>{s.title}</a></li>)}</ol></nav>
   <div className="es-sections">{p.data.map((s,i)=><section key={s.id} id={`${id}-${s.id}`} aria-labelledby={`${id}-${s.id}-t`}>
    <h2 id={`${id}-${s.id}-t`}><span>{String(i+1).padStart(2,'0')}</span>{s.title}</h2><Body body={s.body}/>
   </section>)}<p className="es-updated">最後更新：{updated}</p></div>
  </div>
 </main>;
}

function NotFound(){
 useShopMeta('shop/');
 return <main className="pg es-policy"><header className="pg-top folio-gutter"><div className="pg-title"><h1>找不到這個頁面</h1><p>這件商品可能已經下架。</p></div></header>
  <div className="folio-gutter es-notfound"><ArrowLink href="#/read/shop">回到匠子生活選物</ArrowLink></div></main>;
}

export default function ShopSite({route}){
 useNoindex();
 const sub=route.path.replace(/^#\/read\/shop\/?/,'').replace(/\/+$/,'');
 const item=findGood(sub);
 const page=!sub?<ShopHome/>:item?<ProductPage key={item.slug} item={item}/>:sub==='cart'?<Checkout/>:policyPages[sub]?<PolicyPage key={sub} id={sub}/>:<NotFound/>;
 return <div className="folio-home tx content-site es-site">
  <a className="folio-skip" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus()}}>跳至主要內容</a>
  <SiteHeader/>
  <div id="main-content" tabIndex={-1}><ShopBar/>{page}<ShopClose/></div>
  <SiteFooter/>
 </div>;
}
