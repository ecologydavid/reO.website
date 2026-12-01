import {toPath} from './router.js';
import {recordPage} from './analytics.js';
import {withSiteName} from './brand.js';
import {written,org,brand} from './content/pageMeta.js';
// One place sets the document title, description and their social-card copies, so every route reads
// as its own page to search engines and link previews. Routes call setPageMeta from their own effect;
// App only handles the editor, so a parent effect never overwrites a page's title.
// The home page's title and description (also written into index.html for the first paint).
const fallback=written['#/'];
const clip=t=>{t=String(t||'').replace(/\s+/g,' ').trim();return t.length>150?t.slice(0,149)+'…':t};
function meta(attr,key,value){
 let el=document.head.querySelector(`meta[${attr}="${key}"]`);
 if(!el){el=document.createElement('meta');el.setAttribute(attr,key);document.head.append(el)}
 el.setAttribute('content',value);
}
// Both the shell and the prerendered pages carry an absolute Open Graph image URL.
// Its suffix differs when the build has generated a page-specific JPEG.
const pageCard=/\/og\/[a-f0-9]{14}\.jpg$/;
const firstImage=typeof document==='undefined'?'':document.head.querySelector('meta[property="og:image"]')?.content||'';
const site=firstImage.replace(pageCard,'').replace(/\/assets\/og-image\.jpg$/,'');
const appBase=import.meta.env?.BASE_URL||'/';
const firstCanonical=typeof document==='undefined'?'':document.head.querySelector('link[rel="canonical"]')?.href||'';
const shared={image:site?new URL('assets/og-image.jpg',site+'/').href:'',alt:'E 款 The way to PEAK 再生大理石公版獎盃'};
// trail: [[label, route name], …] from home to this page; written as BreadcrumbList data for search engines.
// canonical (v1.3.0): the route that holds this content, when the page is reached at another address (/brands/ is the
//   home page at the wall; About also opens as contact and awards). Left out, the page's own address is used.
// image (v1.3.0): {src, alt} of the page's own photo for link previews (LINE, Facebook, Slack). The build turns it
//   into a 1200×630 JPEG card (tools/images.mjs shareCards); without one the site-wide picture is used.
// data (v1.4.0): schema.org object(s) for this page (src/content/pageMeta.js). Addresses starting with '/' and the
//   organisation's id are completed here; the page's own address is added as `url`.
export function setPageMeta({title,description,trail,canonical,image,data}={}){
 const here=site+'/'+(canonical?toPath(canonical):window.location.pathname).slice(appBase.length);
 const link=document.head.querySelector('link[rel=canonical]');if(link)link.setAttribute('href',here);
 meta('property','og:url',here);
 let crumbs=document.getElementById('reo-breadcrumb');
 if(trail?.length){
  if(!crumbs){crumbs=document.createElement('script');crumbs.type='application/ld+json';crumbs.id='reo-breadcrumb';document.head.append(crumbs)}
  crumbs.textContent=JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:trail.map(([name,route],i)=>({'@type':'ListItem',position:i+1,name,item:site+'/'+toPath(route).slice(appBase.length)}))});
 }else crumbs?.remove();
 // tools/prerender.mjs saves a page once this names the address it asked for.
 document.documentElement.dataset.page=window.location.pathname;
 let own=document.getElementById('reo-data');
 const items=[].concat(data||[]).filter(Boolean);
 if(items.length){
  const full=v=>typeof v==='string'&&v.startsWith('/')?site+'/'+(v.startsWith(appBase)?v.slice(appBase.length):v.slice(1)):v;
  const fill=v=>Array.isArray(v)?v.map(fill):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([,x])=>x!==undefined).map(([k,x])=>[k,k==='@id'&&(x===org||x===brand)?site+'/'+x:k==='image'||k==='url'?full(x):fill(x)])):v;
  if(!own){own=document.createElement('script');own.type='application/ld+json';own.id='reo-data';document.head.append(own)}
  own.textContent=JSON.stringify({'@context':'https://schema.org','@graph':items.map(item=>fill({...item,url:here}))});
 }else own?.remove();
 const t=title?withSiteName(title):fallback.title,d=clip(description)||fallback.description;
 document.title=t;
 meta('name','description',d);meta('property','og:title',t);meta('property','og:description',d);
 meta('name','twitter:title',t);meta('name','twitter:description',d);
 if(shared.image){
  const own=image?.src?(here===firstCanonical&&pageCard.test(firstImage)?firstImage:site+'/'+(image.src.startsWith(appBase)?image.src.slice(appBase.length):image.src.replace(/^\//,''))):'';
  meta('property','og:image',own||shared.image);meta('name','twitter:image',own||shared.image);
  meta('property','og:image:alt',own?(image.alt||title||shared.alt):shared.alt);
 }
 recordPage();
}
