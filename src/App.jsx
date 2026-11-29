import React,{lazy,Suspense,useEffect,useState} from 'react';
import Home from './components/Home.jsx';
import {setPageMeta} from './seo.js';
import {studioMeta} from './studioMeta.js';
import {useRoute,navigate} from './router.js';
import {BrandLogo,openStudio} from './components/site/ui.jsx';
const loaders={editor:()=>import('./editor/Editor.jsx'),content:()=>import('./content/ContentSite.jsx'),admin:()=>import('./admin/AdminSite.jsx'),shop:()=>import('./shop/ShopSite.jsx')};
const LazyEditor=lazy(loaders.editor),LazyContent=lazy(loaders.content),LazyAdmin=lazy(loaders.admin),LazyShop=lazy(loaders.shop),ready={};
// A prerendered page already shows its content. Before React takes over, main.jsx loads what that route needs (its
// code and, for an article, its data), so the first render is the page itself and not a loading screen.
export async function preloadRoute(name){
 const r=readRoute(name);if(r.kind==='home'||r.kind==='admin')return;
 const key=r.kind==='editor'?'editor':r.kind==='shop'?'shop':'content';
 const module=await loaders[key]();
 ready[key]=module.default;
 if(r.kind==='read'&&module.needsArticleData(r.path)){
  const {findPage,isIndexPage,loadPage}=await import('./content/catalogue.js');
  const page=findPage(r.path);
  if(page&&!isIndexPage(page))await loadPage(page.id).catch(()=>{});
 }
}
// #/brands is the brand wall on the home page; the hash is kept so existing links still land on it.
function readRoute(hash){const m=hash.match(/^#\/preview\/([A-E])$/);if(m)return {kind:'editor',modelId:m[1]};const [path,query='']=hash.split('?'),params=new URLSearchParams(query),section=params.get('section')==='works'?'works':'';// 2026-11-30: /shop/… is the verification store (src/shop/), its own chunk outside the content site.
if(path==='#/read/shop'||path.startsWith('#/read/shop/'))return {kind:'shop',path};if(path.startsWith('#/read/'))return {kind:'read',path,section:path==='#/read/pages/custom'?section:''};if(path.startsWith('#/explore/')){const category=path.slice(10);return {kind:'explore',category,filter:params.get('filter')||'',section:category==='products'?section:''}}
if(hash==='#/brands')return {kind:'home',section:'brands'};if(hash.split('?')[0]==='#/admin')return {kind:'admin',open:new URLSearchParams(hash.split('?')[1]||'').get('case')||''};return {kind:'home'};}
export default function App(){
  const name=useRoute(),route=React.useMemo(()=>readRoute(name),[name]),first=React.useRef(true);
  // A new page starts at its top (not on first load, where the browser restores the position).
  useEffect(()=>{if(first.current){first.current=false;return}if(route.section!=='works'&&route.path!=='#/read/pages/awards')window.scrollTo(0,0)},[name,route.section,route.path]);
  // Pages set their own title and description (src/seo.js); App covers the editor only.
  useEffect(()=>{if(route.kind==='editor')setPageMeta(studioMeta(route.modelId))},[route.kind,route.modelId]);
  const EditorView=ready.editor||LazyEditor,ContentView=ready.content||LazyContent,ShopView=ready.shop||LazyShop;
  const preview=id=>navigate(`#/preview/${id}`);
  // v75: the case admin (/admin/). Its own chunk; visitors never download it.
  if(route.kind==='admin')return <Suspense fallback={<div className="app-loading" style={{flexDirection:'column',gap:18}}><BrandLogo alt="" size={72} loop/>正在開啟案例後台…</div>}><LazyAdmin open={route.open}/></Suspense>;
  if(route.kind==='shop')return <Suspense fallback={<div className="app-loading" style={{flexDirection:'column',gap:18}}><BrandLogo alt="" size={72} loop/>正在開啟匠子生活選物…</div>}><ShopView route={route}/></Suspense>;
  return route.kind==='home'?<Home onPreview={openStudio} section={route.section}/>:<Suspense fallback={<div className="app-loading" style={{flexDirection:'column',gap:18}}><BrandLogo alt="" size={72} loop/>正在開啟{route.kind==='editor'?'銘版排版工作室':'內容'}…</div>}>{route.kind==='editor'?<EditorView modelId={route.modelId} onModelChange={preview} onHome={()=>navigate('#/')}/>:<ContentView route={route}/>}</Suspense>;
}

