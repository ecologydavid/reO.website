// v1.22.0 (owner, 2026-12-10: "麵包屑在各頁往下滑動時都會消失，要臨時回上一頁還要滑到最上方"; the phone site felt
// hard to find one's way in). Two pieces shared by the detail pages:
//
// useBack(category): where 「← 返回…」 leads. If the visitor came from a list (or home) in this tab, it names that list
//   and goes back in history, so the filter, search words and scroll position are as they left them. Otherwise it leads
//   to the last list of this kind they looked at (reo:list:…, written by ContentLibrary), else to the list itself.
//   The first render (and the prerendered HTML) always shows the plain list, so it never differs from the server.
//
// PageBar: once the breadcrumb has scrolled away, the way back stays in reach. On a phone it is a bar along the
//   bottom (返回 | 洽詢訂製 | ↑); on a computer a small pill at the lower left (返回 | ↑), the header's 洽詢訂製 being
//   one scroll up away. It never covers the page's end: the content area makes room for it.
import React,{useEffect,useState} from 'react';
import {cameFrom} from '../../router.js';
import {ActionIcon} from './ui.jsx';
import './page-bar.css';
import {aboutLabel} from '../../brand.js';
import {services} from './services.js';

export const shortLabels={standard:services.standard.label,custom:services.custom.label,products:services.products.label,cases:'合作案例',materials:'循環材料',journal:'設計與工藝',about:aboutLabel,support:'服務指南'};
const listOf=name=>{
 if(!name)return null;
 if(name==='#/'||name.startsWith('#/brands'))return {href:name,label:'首頁'};
 const m=name.match(/^#\/explore\/([a-z]+)/);if(m&&shortLabels[m[1]])return {href:name,label:shortLabels[m[1]]};
 if(name.startsWith('#/read/pages/custom'))return {href:name,label:shortLabels.custom};
 return null;
};
export function useBack(category,fallback){
 const plain={href:fallback||`#/explore/${category}`,label:shortLabels[category]||'上一頁',history:false};
 const [back,setBack]=useState(plain);
 useEffect(()=>{
  const from=listOf(cameFrom());
  if(from){setBack({...from,history:true});return}
  let kept='';try{kept=sessionStorage.getItem(`reo:list:${category}`)||''}catch{/* private mode */}
  setBack(kept?{...plain,href:kept}:plain);
  // eslint-disable-next-line react-hooks/exhaustive-deps
 },[category,fallback]);
 const onClick=e=>{if(!back.history||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();window.history.back()};
 return {...back,onClick};
}

const Up=()=><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
export default function PageBar({back,ask='#/read/pages/inquiry?from=bar'}){
 const [shown,setShown]=useState(false);
 useEffect(()=>{
  const crumb=document.querySelector('main .content-breadcrumb');
  if(!crumb){setShown(true);return}
  const observer=new IntersectionObserver(([e])=>setShown(!e.isIntersecting&&e.boundingClientRect.top<0));
  observer.observe(crumb);return()=>observer.disconnect();
 },[]);
 const top=()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});document.querySelector('main .content-breadcrumb a')?.focus({preventScroll:true})};
 return <nav className={`page-bar${shown?' is-shown':''}`} aria-label="返回與洽詢" aria-hidden={!shown||undefined} inert={!shown||undefined}>
  <a className="page-bar-back" href={back.href} onClick={back.onClick}><span aria-hidden="true">←</span>返回{back.label}</a>
  <a className="page-bar-ask" href={ask}><ActionIcon name="mail"/>洽詢訂製</a>
  <button type="button" className="page-bar-top" onClick={top} aria-label="回到頁面頂端"><Up/></button>
 </nav>;
}
