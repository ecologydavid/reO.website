import React,{useCallback,useEffect,useRef,useState} from 'react';
import {navigation,shopLink,supportLinks,isExternal,quickLinks,moreLinks} from './navigation.js';
import {ActionIcon,ArrowIcon,BrandLogo,Button,Chip,MenuIcon,studioTab} from './ui.jsx';
import {useRoute,toPath} from '../../router.js';
import {brandName} from '../../brand.js';
import ServiceLinks from './ServiceLinks.jsx';
import './site.css';
import './header-v6.css';
// Content pages and the brand wall import the shared arrow from here.
export function SiteArrow(){return <Chip/>}
// The header carries the animated circle mark alone (by request the "for real" signature is gone).
function HomeMark({onClick}){return <a className="site-brand" href="#/" onClick={onClick} aria-label={`${brandName} 首頁`}><span className="folio-brand"><BrandLogo alt=""/></span></a>}
// Product pages share #/read/products/: the classic trophies (trophy…, F款…) belong to 公版獎盃, the rest to 禮贈品訂製.
const decode=hash=>{try{return decodeURIComponent(hash)}catch{return hash}};
const activeGroup=hash=>{const h=decode(hash);if(h.startsWith('#/read/products/')&&!['trophy','the-way-to-peak','f款'].some(k=>h.slice(16).toLowerCase().startsWith(k)))return 'gifts';return navigation.find(n=>n.match.some(prefix=>hash.startsWith(prefix)))?.id};
// Home (and #/brands, which opens home at the wall) marks the 首頁 link as current.
const isHome=hash=>['','#','#/'].includes(hash)||hash.startsWith('#/brands');
// A single tap anywhere on a row goes to its destination. Only 其他頁面 expands.
function SiteMenu({onClose, onDismiss, route}) {
 const panel = useRef(null);
 const [expanded, setExpanded] = useState(false);
 const page = route.split('?')[0];
 useEffect(() => {
   if (expanded) panel.current.querySelector('.sheet-more').scrollIntoView({block:'start'});
 }, [expanded]);
 useEffect(() => {
   const dialog = panel.current;
   const oldOverflow = document.body.style.overflow;
   document.body.style.overflow = 'hidden';
   dialog.showModal();
   dialog.querySelector('.site-sheet-close').focus({preventScroll:true});
   const desktop = matchMedia('(min-width:1101px)');
   desktop.addEventListener('change', onClose);
   return () => {
     desktop.removeEventListener('change', onClose);
     dialog.close();
     document.body.style.overflow = oldOverflow;
   };
 }, [onClose]);

 const link = ([name, href, note, model]) => {
   const separate = isExternal(href) || href.startsWith('#/preview/');
   return <a key={href} href={href} onClick={onClose} {...(separate ? studioTab : {})}
     aria-current={href === page ? 'page' : undefined}>
     <span>{href.startsWith('#/preview/') ? <>銘版排版<span className="sr-only">工作室</span></> : name}{model && <small>{note}</small>}{separate && <span className="sr-only">（另開分頁）</span>}</span>
     <span className={separate ? 'sheet-out' : undefined}><ArrowIcon/></span>
   </a>;
 };
 return <dialog className="site-sheet" id="site-menu" aria-label="網站選單" ref={panel} onCancel={onDismiss}>
   <div className="site-sheet-bar">
     <HomeMark onClick={onClose}/>
     <a href="#/" onClick={onClose} aria-current={route === '#/' ? 'page' : undefined}>回首頁</a>
     <Button variant="ghost" className="site-sheet-close" onClick={onDismiss} icon={<MenuIcon open/>}>關閉</Button>
   </div>
   <nav className="site-sheet-list" aria-label="主要導覽">
     <h2>訂製服務</h2>
     <ServiceLinks onPick={onClose} current={page}/>
     <h3>快速前往</h3>
     <div className="sheet-grid">{quickLinks.map(link)}</div>
     <button type="button" className="sheet-more" aria-expanded={expanded} aria-controls="more-pages"
       onClick={() => setExpanded(value => !value)}>
       其他頁面 <span aria-hidden="true">{expanded ? '−' : '＋'}</span>
     </button>
     <div className="sheet-grid" id="more-pages" hidden={!expanded}>{moreLinks.map(link)}</div>
     <div className="site-sheet-foot">
       <a href="mailto:service@re-o.co"><ActionIcon name="mail"/>service@re-o.co</a>
       <a href="tel:+886289665369"><ActionIcon name="phone"/>02-8966-5369</a>
     </div>
   </nav>
   <div className="site-sheet-actions">
     <a className="site-sheet-shop" href={shopLink[1]} target="_blank" rel="noopener noreferrer" onClick={onClose}>
       匠子生活選物<span className="sr-only">（Pinkoi，另開分頁）</span><span className="sheet-out"><ArrowIcon/></span>
     </a>
     <Button href="#/read/pages/inquiry?from=menu" variant="dark" onClick={onClose}>洽詢訂製</Button>
   </div>
 </dialog>;
}
// The panel under a header link (v64): the group's pages, each with a one-line note; 關於 re.O also carries 服務指南.
// The current page is marked. align keeps the last panels inside the header's right edge.
function SubPanel({group,x,right,here,onPick}){
 const row=([name,href,note,model])=>{const ext=isExternal(href),on=!ext&&decodeURIComponent(toPath(href))===here;
  return <li key={href}><a href={href} {...(ext?{target:'_blank',rel:'noopener noreferrer'}:href.startsWith('#/preview/')?studioTab:{})} aria-current={on?'page':undefined} onClick={onPick}>
   {model?<span className={`site-sub-model${model.featured?' is-featured':''}`}><b aria-hidden="true">{model.letter}</b><strong><span className="sr-only">{model.letter} 款 </span>{name}</strong><small>{note}</small></span>
   :<span><strong>{name}{ext&&<span className="sr-only">（另開新視窗）</span>}</strong>{note&&<small>{note}</small>}</span>}
   <svg className="rv-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d={ext?'M5 11l6-6M6 5h5v5':'M3 8h10M9 4l4 4-4 4'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  </a></li>};
 return <div className={`site-sub${right?' is-right':''}`} style={right?{right:0}:{left:x}} role="group" aria-label={`${group.label}子頁面`}><div>
  <ul>{group.menu.filter(m=>!m[3]).map(row)}</ul>
  {group.menu.some(m=>m[3])&&<><p>A 至 E 款</p><ul className="is-models">{group.menu.filter(m=>m[3]).map(row)}</ul></>}
  {group.id==='about'&&<><p>服務指南</p><ul className="is-plain">{supportLinks.map(([name,href])=>row([name,href]))}</ul></>}
 </div></div>;
}
export default function SiteHeader(){
 const [open,setOpen]=useState(false),hash=useRoute();
 const trigger=useRef(null),close=useCallback(()=>setOpen(false),[]);
 // Escape and the close button hand focus back to the menu button; following a link does not.
 const dismiss=useCallback(()=>{setOpen(false);requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}))},[]);
 useEffect(()=>{setOpen(false)},[hash]);
 const current=activeGroup(hash);
 // The header stays on screen: it condenses once the page scrolls, slips away while reading
 // downwards and returns on the first scroll up.
 const [condensed,setCondensed]=useState(false),[hidden,setHidden]=useState(false);
 useEffect(()=>{
  let last=window.scrollY,frame=0;
  // v53: condensing has a gap (in above 40px, out below 8px) so a slow scroll near the top cannot flip it back and forth.
  const update=()=>{const y=window.scrollY;setCondensed(c=>y>40?true:y<8?false:c);setHidden(h=>y<320?false:y>last+6?true:y<last-6?false:h);last=y};
  const onScroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)};
  window.addEventListener('scroll',onScroll,{passive:true});return()=>{window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame)};
 },[]);
 // One pill slides under the links: it rests on the current section and follows hover and focus.
 const nav=useRef(null),[pill,setPill]=useState(null);
 // `instant` skips the slide when the pill first appears, so it never sweeps in from the left edge.
 const place=useCallback(el=>setPill(old=>el?{x:el.offsetLeft,w:el.offsetWidth,instant:!old||old.off}:old&&{...old,off:true}),[]);
 const rest=useCallback(()=>place(nav.current?.querySelector('[aria-current=page]')),[place]);
 // Which link's panel is open (desktop). Opens on hover or keyboard focus, closes on leaving the links, Escape or a pick.
 const [sub,setSub]=useState(null),[on,setOn]=useState(null),leaving=useRef(0);
 // The pill's link (`on`) is the only one drawn in white; every other label stays ink, so no label can end up white on
 // the light capsule (it did when the pointer moved from a link down into its panel).
 const enter=(n,el)=>{clearTimeout(leaving.current);place(el);setOn(n.id);setSub(n.menu?{id:n.id,x:el.offsetLeft,right:el.offsetLeft+el.offsetWidth/2>nav.current.offsetWidth*.62}:null)};
 // Leaving waits a moment, so a diagonal move from a link to its panel does not close it.
 const leave=()=>{clearTimeout(leaving.current);leaving.current=setTimeout(()=>{rest();setOn(null);setSub(null)},140)};
 const shut=()=>{clearTimeout(leaving.current);rest();setOn(null);setSub(null)};
 // v1.22.0 (owner, 2026-12-10): a link's name opens its page; the arrow beside it is its own button that opens or closes
 // the panel (by click, tap or keyboard). Pointing with a mouse still opens the panel as before. Keyboard focus on a
 // name only moves the pill; the panel waits for the arrow button.
 const point=(n,el)=>{clearTimeout(leaving.current);place(el);setOn(n.id);setSub(s=>s?.id===n.id?s:null)};
 const flip=(n,el)=>sub?.id===n.id?shut():enter(n,el);
 useEffect(()=>()=>clearTimeout(leaving.current),[]);
 useEffect(()=>{setSub(null)},[hash]);
 useEffect(()=>{rest();const observer=new ResizeObserver(rest);observer.observe(nav.current);return()=>observer.disconnect()},[rest,current,hash]);
 return <header className={`folio-header site-header-v5 folio-gutter${condensed?' is-condensed':''}${hidden&&!open?' is-hidden':''}`}>
  <HomeMark/>
  <nav className="site-links" aria-label="主要導覽" ref={nav} onMouseLeave={leave} onMouseEnter={()=>clearTimeout(leaving.current)} onBlur={e=>{if(!nav.current.contains(e.relatedTarget))shut()}} onKeyDown={e=>{if(e.key==='Escape')shut()}}>
   <span className={`site-links-pill${pill?.instant?' is-instant':''}`} aria-hidden="true" style={pill?{width:pill.w,transform:`translateX(${pill.x}px)`,opacity:pill.off?0:1}:{opacity:0}}/>
   {/* v50 (owner, 2026-11-08): 首頁 leads the capsule. */}
   {[{id:'home',short:'首頁',href:'#/'},...navigation].map(n=><React.Fragment key={n.id}><a href={n.href} className={[n.menu&&'has-sub',(on?on===n.id:(n.id==='home'?isHome(hash):current===n.id))&&'is-pill',sub?.id===n.id&&'is-open'].filter(Boolean).join(' ')||undefined} aria-current={(n.id==='home'?isHome(hash):current===n.id)?'page':undefined} onPointerEnter={e=>{if(e.pointerType==='mouse')enter(n,e.currentTarget)}} onFocus={e=>point(n,e.currentTarget)}><span>{n.short}</span></a>{n.menu&&<button type="button" className="site-sub-toggle" aria-expanded={sub?.id===n.id} aria-label={`${n.short}的頁面`} onPointerEnter={e=>{if(e.pointerType==='mouse')enter(n,e.currentTarget.previousElementSibling)}} onFocus={e=>point(n,e.currentTarget.previousElementSibling)} onClick={e=>flip(n,e.currentTarget.previousElementSibling)}/>}{sub?.id===n.id&&<SubPanel group={n} x={sub.x} right={sub.right} here={decodeURIComponent(toPath(hash))} onPick={shut}/>}</React.Fragment>)}
  </nav>
  <div className="site-actions">
   {/* Two doors, told apart (v1.4.0, owner 2026-11-26). Retail: 匠子 CHANZ STUDIO, re.O's own lifestyle brand, on Pinkoi
       (new tab, arrow tilted to say so). Company orders are agreed by e-mail or telephone: 洽詢訂製 is the header's
       main action, in ink, so it reads before the shop. */}
   <Button href={shopLink[1]} target="_blank" rel="noopener noreferrer" variant="ghost" className="site-shop" icon={<ArrowIcon/>} aria-label="匠子生活選物：Pinkoi 設計館（另開新視窗）" title="匠子生活選物｜Pinkoi 設計館"><img className="site-shop-logo" src="/assets/pinkoi-logo.png" alt="Pinkoi" width="213" height="64"/><span className="site-shop-label">匠子生活選物</span></Button>
   <Button href="#/read/pages/inquiry?from=header" variant="dark" className="site-ask" icon={<ActionIcon name="mail"/>} aria-label="洽詢訂製：前往表單與聯絡方式"><span className="site-ask-label">洽詢訂製</span></Button>
   <Button variant="ghost" className="site-menu-button" ref={trigger} aria-expanded={open} aria-controls="site-menu" onClick={()=>setOpen(true)} icon={<MenuIcon/>}>選單</Button>
  </div>
  {open&&<SiteMenu onClose={close} onDismiss={dismiss} route={hash}/>}
 </header>;
}
