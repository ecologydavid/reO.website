import {casePreview} from './casePreviews.js';
import Statement from '../components/site/Statement.jsx';
import ClassicTab from '../components/site/ClassicTab.jsx';
import {small,third} from '../components/site/responsive.js';
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {categoryInfo} from '../components/site/navigation.js';
import {classicPages,groupFor,editorFor,cardImage,isBanner,splitCase,detailsFor} from './catalogue.js';
import {SiteArrow} from '../components/site/SiteHeader.jsx';
import {Button,ArrowLink,studioTab,iconFor} from '../components/site/ui.jsx';
import {landings} from './landings.jsx';
import {classicNames} from '../components/site/classics.js';
import {classicPhotos} from '../components/site/classicPhotos.js';
import {materials} from '../components/site/materials.js';
import {setPageMeta} from '../seo.js';
import {serviceData,written} from './pageMeta.js';
import DoorNote from '../components/site/DoorNote.jsx';
import {edgeFill} from './edgeFill.js';
import CountUp from '../components/site/CountUp.jsx';
import {currentRoute,rewriteQuery} from '../router.js';
import './pages.css';
import './library-v71.css';
import './standard-opening.css';
const pad=n=>String(n).padStart(2,'0');
const cta=page=>page.category==='materials'?'閱讀材料應用':page.category==='cases'?'閱讀完整案例':page.category==='products'?'查看商品詳情':'閱讀完整內容';
// Small card kept for related-content rows on article pages. Pages without a photo (policies, guides)
// get a text card under an ink rule rather than an empty grey box.
export function ContentCard({page}){const model=editorFor(page),image=model?{src:classicPhotos[model].wide,width:1200,height:900,alt:page.hero?.alt}:cardImage(page);return <article className={`content-entry${image?'':' is-text'}`}>{image&&<a className="content-entry-image" href={page.path} style={isBanner(image)?{aspectRatio:'2/1'}:undefined}><img src={image.src} {...small(image,third)} alt={image.alt||page.title} loading="lazy" width={image.width} height={image.height}/></a>}<p className="content-entry-category">{page.subcategory||page.category_label}</p><h2><a href={page.path}>{page.title}</a></h2><p className="content-entry-description">{page.summary}</p><a className="folio-link" href={page.path}>{cta(page)}<SiteArrow/></a></article>}
// Case photo. On hover the photo narrows (to its own shape where it can, so the whole piece shows)
// and two detail shots slide in beside it, the last one counting the photos still to see; the client
// rises in a tab at the lower left. Details load on the first hover only.
// The frame is square. A portrait photo would lose its top and base there, so it is shown whole and
// the frame's sides continue the photo's own left and right edge colours, top to bottom, so no band shows.
export function CasePhoto({page,image,client,early=false}){
 const [peek,setPeek]=useState(false),[fill,setFill]=useState(null),photo=useRef(null),{details,more}=detailsFor(page);
 const tall=image.width<image.height,main=details.length?Math.min(.72,Math.max(.56,image.width/image.height)):1;
 const sample=()=>{if(tall)setFill(edgeFill(photo.current))};
 useEffect(()=>{if(photo.current?.complete)sample()},[image.src]);
 return <span className={`content-works-photo${details.length?' has-details':''}`} style={{'--main':main,'--n':details.length||1,background:fill||undefined}} onPointerEnter={()=>setPeek(true)}>
  <img ref={photo} className={`content-works-main${tall?' is-whole':''}`} src={image.src} alt={image.alt||page.title} width={image.width} height={image.height} loading={early?'eager':'lazy'} onLoad={sample}/>
  {peek&&details.map((d,i)=><span className="content-works-detail" style={{'--i':i}} key={d.src}><img src={d.src} alt="" width={d.width} height={d.height}/>{i===details.length-1&&more>0&&<em>+{more}</em>}</span>)}
  {client&&<span className="content-works-client"><em>Client</em><span>{client}</span></span>}
 </span>;
}
// Index entry in the same language as the works index: photo, number and group, title, one line.
// Case cards lead with the work; the client's name stays off the photo until hover or focus.
// v51 (owner, 2026-11-09): the six classic models go by their English names, as on home.
// The first screen uses the tall photographs for A–C and the wide ones for D/E in the second row.
function Entry({page,index,group,showLine,named}){
 const isCase=page.category==='cases',image=cardImage(page),[first,...rest]=page.title.split('｜');
 const {work,client}=isCase?splitCase(page.title):{work:first,client:''},title=named?classicNames[named]:work,line=isCase||named?'':rest.join('｜')||(showLine?page.summary:'');
 // v1.12.0 (owner): a classic model shows its name in a tab inside the photograph, as on home; the number, the
 // 「A 款」 and the name with its arrow under the photograph are gone.
 return <li data-reveal={named ? undefined : true}><a href={page.path} className={named?'ct-card':undefined} aria-label={named?`${named} 款 ${classicNames[named]} 公版獎盃介紹`:undefined}>
  {isCase&&image?<CasePhoto page={page} image={image} client={client} early={index<5}/>:<span className="content-works-photo" style={isBanner(image)?{aspectRatio:'2/1'}:undefined}>{named?<picture style={{display:'contents'}}>
    <source media="(min-width:561px) and (max-width:1100px) and (max-height:500px)" srcSet={classicPhotos[named].wide}/>
    {index>=3
     ?<source media="(max-width:560px), (max-width:760px) and (orientation:portrait), (min-width:1101px)" srcSet={classicPhotos[named].wide}/>
     :<source media="(min-width:1101px) and (min-aspect-ratio:19/10)" srcSet={classicPhotos[named].square}/>}
    <img src={classicPhotos[named].tall} alt={named+' 款 '+classicNames[named]} width="960" height="1200" loading="eager"/>
   </picture>:image?<img src={image.src} {...small(image,third)} alt={image.alt||page.title} width={image.width} height={image.height} loading="lazy"/>:<span className="content-type-letter">{page.category_label}</span>}</span>}
  {named?<ClassicTab id={named}/>:<><span className="content-works-meta"><em>{pad(index+1)}</em><span>{group}</span></span>
  <span className="content-works-title"><strong>{title}</strong><SiteArrow/></span></>}
  {line&&<span className="content-works-line">{line}</span>}
 </a></li>;
}
// v71 (owner, 2026-11-17): a material card names itself on the photo as the home materials tiles do (large numeral,
// hairline, Chinese over English); below it, the group and the opening line, two lines at most, in reading size.
// The numeral is the material's place in the library (site/materials.js), so it stays the same when filtered.
const slugOf=page=>decodeURIComponent(String(page.path||'').replace(/\/+$/,'').split('/').pop());
function MaterialEntry({page,index,group}){
 const image=cardImage(page),at=materials.findIndex(m=>m[2]===slugOf(page)),m=materials[at];
 const name=m?m[0]:page.title.split('｜')[0],en=m?m[1]:'',no=pad((at<0?index:at)+1),line=(page.summary||'').replace(/\s+/g,' ').trim();
 return <li data-reveal><a href={page.path} className="mt-card">
  <span className="mt-photo">{image&&<img src={image.src} {...small(image,third)} alt={image.alt||name} width={image.width} height={image.height} loading="lazy"/>}<span className="mt-name"><em>{no}</em><span className="mt-words"><strong>{name}</strong>{en&&<small lang="en">{en}</small>}</span></span><span className="mt-go" aria-hidden="true"><SiteArrow/></span></span>
  <span className="mt-foot">{group&&<span className="mt-group">{group}</span>}{line&&<span className="mt-line">{line}</span>}</span>
 </a></li>;
}
const filterKey=filter=>filter==='IP聯名設計'?'IP生活設計':filter;
const filterLabel=filter=>filter==='IP生活設計'?'IP聯名設計':filter;

// v1.22.0: on a phone the list sits about two screens down; one link under the opening words goes straight to it.
const jumpLabels={cases:'直接看案例',materials:'直接看九種材料',products:'直接看禮贈品作品',journal:'直接看文章'};
export default function ContentLibrary({category,filter:routeFilter='',query:routeQuery='',section=''}){
 const initialFilter=filterKey(routeFilter);
 const info=categoryInfo[category]||categoryInfo.cases,landing=landings[category]||{};
 const [filter,setFilter]=useState(initialFilter),[query,setQuery]=useState(routeQuery);
 const routeKey=`${category}:${section}:${routeFilter}:${routeQuery}`;
 const [previousRoute,setPreviousRoute]=useState(routeKey);
 if(previousRoute!==routeKey){setPreviousRoute(routeKey);setFilter(initialFilter);setQuery(routeQuery)}
 // v1.22.0 (owner, 2026-12-10): the chosen filter and search words live in the list's address (?filter=…&q=…), so
 // back from a case returns to the same filtered list, and a detail page's back link can lead to it (reo:list:…).
 // Writing the address does not count as a new page (router.js rewriteQuery).
 useEffect(()=>{
  if(!currentRoute().startsWith(`#/explore/${category}`))return;
  const write=()=>{const p=new URLSearchParams();if(filter)p.set('filter',filterLabel(filter));if(query.trim())p.set('q',query.trim());const name=`#/explore/${category}`+(String(p)?`?${p}`:'');rewriteQuery(name);try{sessionStorage.setItem(`reo:list:${category}`,name)}catch{/* private mode */}};
  const timer=setTimeout(write,query?400:0);return()=>clearTimeout(timer);
 },[category,filter,query]);
 useEffect(()=>{const reset=()=>{const p=new URLSearchParams(window.location.search);setFilter(filterKey(p.get('filter')||''));setQuery(p.get('q')||'')};window.addEventListener('route-reset',reset);return()=>window.removeEventListener('route-reset',reset)},[]);
 // v64 (owner, 2026-11-17): the whole list shows at once, no 載入更多 button. The longest list is 64 cards; their photos
 // load lazily as they near the screen, so the cost is the card markup only, and every work is in the page for search.
 const limit=Infinity,setLimit=()=>{};
 const root=useRef(null),index=useRef(null);
 useEffect(()=>{
  if(section!=='works')return;
  const frame=requestAnimationFrame(()=>{
   const heading=index.current?.querySelector('#works');
   heading?.focus({preventScroll:true});
   heading?.scrollIntoView();
  });
  return ()=>cancelAnimationFrame(frame);
 },[category,section,routeFilter]);
 // v71: materials follow the library order of site/materials.js (as on home and in the reel), so their numerals run 01–09.
 const pool=useMemo(()=>{const list=classicPages(category);if(category!=='materials')return list;const at=p=>{const i=materials.findIndex(m=>m[2]===slugOf(p));return i<0?99:i};return [...list].sort((a,b)=>at(a)-at(b))},[category]);
 const filters=useMemo(()=>[...new Set(pool.map(p=>groupFor(p,category)).filter(Boolean))],[pool,category]);
 const counts=useMemo(()=>Object.fromEntries(filters.map(f=>[f,pool.filter(p=>groupFor(p,category)===f).length])),[filters,pool,category]);
 // The page's own address and share picture (v1.3.0). Old index addresses (/pages/news/, /categories/…) render this
 // same page, so the canonical names the one address. Literal paths: the build renames whole literal addresses.
 useEffect(()=>{const home=category==='custom'?'#/read/pages/custom':`#/explore/${category}`,share={standard:{src:classicPhotos.D.hero,alt:'D 款 DELTA 再生大理石公版獎盃'},custom:{src:'/assets/home-mode-ase.webp',alt:'日月光 ASE 傑出供應商獎盃與黑色訂製禮盒'},products:{src:'/assets/home-mode-singleton.webp',alt:'蘇格登威士忌再生大理石杯墊'}}[category]||landing.hero;setPageMeta({title:written[home]?.title||info.label,description:written[home]?.description||info.intro,trail:[['首頁','#/'],[info.label,home]],canonical:home,image:share,data:serviceData(home)})},[category,info.label,info.intro]);
 const found=useMemo(()=>pool.filter(p=>(!filter||groupFor(p,category)===filter||(filter==='生活回收'&&/glass/.test(p.path)))&&(!query||(p.title+' '+p.summary+' '+JSON.stringify(p.metadata)).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))),[pool,filter,category,query]);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.06});root.current.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(e=>observer.observe(e));return()=>observer.disconnect()},[category,found,limit]);
 const choose=f=>{setFilter(f);setLimit(12);index.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
 return <main className={`pg pg-library pg-${category}`} ref={root}>
  <div className="folio-gutter"><nav className="content-breadcrumb" aria-label="麵包屑"><a href="#/">首頁</a><span>/</span><span>{info.label}</span></nav></div>
  {/* v1.12.0 (owner): a landing page's photograph lies under its opening words, as on About, instead of taking a
      block of its own below them. */}
  <header className={`pg-top folio-gutter${landing.hero?' pg-top-photo':''}`}>
   {landing.hero&&<img className="pg-ground" {...casePreview(landing.hero.src,'100vw')} alt={landing.hero.alt} width={landing.hero.width} height={landing.hero.height} fetchPriority="high" style={{objectPosition:landing.hero.position}}/>}
   <div className="pg-title">
    {category==='standard'?<>
     <div className="standard-heading">
      <h1>{landing.title}</h1>
      <span>點選款式，查看介紹</span>
     </div>
     <ol className="content-works-grid standard-models" id="works" tabIndex={-1} aria-label="公版獎盃款式">
      {pool.map((page,i)=><Entry key={page.id} page={page} index={i} named={editorFor(page)}/>)}
     </ol>
    </>:<>{landing.en&&<p className="content-display" aria-hidden="true">{landing.en}</p>}<h1>{landing.title||info.label}</h1></>}
    <Statement text={written[category==='custom'?'#/read/pages/custom':`#/explore/${category}`]?.description||info.intro}/>{jumpLabels[category]&&<a className="pg-jump" href="#works" onClick={e=>{e.preventDefault();const head=document.getElementById('works');head?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});head?.focus({preventScroll:true})}}>{jumpLabels[category]}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>}</div>
   {landing.card&&<div className={`pg-contact${landing.stats?' is-stats':landing.card==='groups'?' is-groups':''}`}>
    <dl>{landing.stats?landing.stats.map(([label,value,unit])=><div key={label}><dt>{label}</dt><dd><strong><CountUp value={value}/></strong><span>{unit}</span></dd></div>):landing.card==='groups'?filters.map(f=><div key={f}><dt><button className="pg-filter-link" onClick={()=>choose(f)}>{f}</button></dt><dd><strong>{counts[f]}</strong><span>{landing.unit}</span></dd></div>):landing.card.map(([en,label,value,wide])=><div key={en} className={wide}><dt><span>{en}</span>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div className="pg-actions">{landing.actions.map(([label,href,variant])=><Button key={href} href={href} {...(href.startsWith('#/preview/')?studioTab:{})} variant={variant} icon={iconFor(href)}>{label}</Button>)}</div>
    {landing.order&&<p className="rv-doors rv-order"><strong>怎麼下單</strong>{landing.order}</p>}
    {category==='products'&&<DoorNote/>}
   </div>}
  </header>
  {landing.band&&<landing.band/>}

  {category!=='standard'&&<section className="pg-index folio-gutter" ref={index} aria-labelledby="pg-index-title">
   <header className="content-works-head" id="works" tabIndex={-1}><p className="content-display" aria-hidden="true">{landing.indexEn||'Index'}</p><h2 id="pg-index-title">{landing.indexTitle||`全部${info.label}`}</h2></header>
   {(filters.length>1||pool.length>12)&&<div className="content-tools"><div className="content-filters" aria-label="內容分類篩選">{filters.length>1&&<><button aria-pressed={!filter} onClick={()=>{setFilter('');setLimit(12)}}>全部</button>{filters.map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);setLimit(12)}}>{filterLabel(f)}</button>)}</>}</div><label className="content-search"><span>搜尋{info.label}</span><input value={query} onChange={e=>{setQuery(e.target.value);setLimit(12)}} type="search" placeholder="搜尋材料、作品或品牌" aria-label={`搜尋${info.label}`}/></label></div>}
   <p className="content-result-count" role="status">{found.length} 件{filter?`・${filterLabel(filter)}`:''}</p>
   <ol className={`content-works-grid ${landing.grid||''}`}>{found.slice(0,limit).map((p,i)=>category==='materials'?<MaterialEntry page={p} index={i} group={groupFor(p,category)} key={p.id}/>:<Entry page={p} index={i} group={editorFor(p)?`${editorFor(p)} 款`:landing.meta==='year'?String(p.metadata?.year||'').replace(/-/g,'–'):filterLabel(groupFor(p,category))} showLine={category==='materials'} key={p.id}/>)}</ol>
   {!found.length&&<div className="content-empty"><h2>目前沒有符合的內容。</h2><p>試著使用品牌名稱、材質或作品名稱搜尋。</p><button className="folio-link" onClick={()=>{setFilter('');setQuery('')}}>清除搜尋與篩選<SiteArrow/></button></div>}
   {found.length>limit&&<button className="content-load-more" onClick={()=>setLimit(limit+12)}>載入更多內容（{found.length-limit}）<SiteArrow/></button>}
  </section>}

  {landing.closing&&<section className="pg-closing folio-gutter" data-reveal><p>{landing.closing[0]}</p><div className="pg-actions">{landing.closing.slice(1).map(([label,href],i)=>i?<ArrowLink key={href} href={href}>{label}</ArrowLink>:<Button key={href} href={href} variant="ghost">{label}</Button>)}</div></section>}
 </main>;
}
