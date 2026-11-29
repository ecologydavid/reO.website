import React,{useEffect} from 'react';
import {setPageMeta} from '../seo.js';
import {pageFor,terms} from './shopInfo.js';
import {clampQty} from './cart.js';
// Small pieces shared by the store pages (ShopSite.jsx, Checkout.jsx).

// "[文字](#/read/x)" in policy text becomes a link.
export function Rich({text}){
 return String(text).split(/(\[[^\]]+\]\([^)]+\))/g).map((p,i)=>{const m=p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);return m?<a key={i} href={m[2]}>{m[1]}</a>:<React.Fragment key={i}>{p}</React.Fragment>});
}
// A policy section's body: a string is a paragraph, an array a list.
export const Body=({body})=>body.map((b,i)=>Array.isArray(b)?<ul key={i}>{b.map((x,k)=><li key={k}><Rich text={x}/></li>)}</ul>:<p key={i}><Rich text={b}/></p>);
export const label=g=>g.name+(g.set?`（${g.set}）`:'');

export function useShopMeta(path,extra=[]){
 const key=extra.map(e=>e.join('|')).join('/');
 useEffect(()=>{
  const p=pageFor(path)||pageFor('shop/');
  setPageMeta({title:p.title,description:p.description,trail:[['首頁','#/'],['匠子生活選物','#/read/shop'],...extra]});
 },[path,key]);// eslint-disable-line react-hooks/exhaustive-deps
}

export const Crumbs=({items})=><div className="folio-gutter"><nav className="content-breadcrumb" aria-label="麵包屑"><a href="#/">首頁</a>{items.map(([name,href],i)=><React.Fragment key={i}><span>/</span>{href?<a href={href}>{name}</a>:<span aria-current="page">{name}</span>}</React.Fragment>)}</nav></div>;

export function Qty({value,onChange,labelledBy,label:aria}){
 return <div className="es-qty" role="group" aria-labelledby={labelledBy} aria-label={labelledBy?undefined:aria}>
  <button type="button" aria-label="減少一件" disabled={value<=1} onClick={()=>onChange(clampQty(value-1))}>−</button>
  <input type="number" inputMode="numeric" min="1" max={terms.maxQuantity} value={value} aria-label="數量" onChange={e=>onChange(clampQty(e.target.value))}/>
  <button type="button" aria-label="增加一件" disabled={value>=terms.maxQuantity} onClick={()=>onChange(clampQty(value+1))}>＋</button>
 </div>;
}
