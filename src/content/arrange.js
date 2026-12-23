// Turns a migrated page into an image-led article: lead text, photo chapters, captioned details,
// a works index (material and service pages) and the photos left over for the gallery.
import {cardImage} from './catalogue.js';
const ratio=im=>im.width/im.height;
// Social-share cards (1200×630), thumbnails and thin banners never anchor a chapter.
const isCard=im=>im.width<700||(im.width===1200&&im.height===630);
const fitsChapter=im=>!isCard(im)&&ratio(im)<=2.2;
const isFiller=s=>!s.items.length&&s.paragraphs.join('')==='商品描述';
// Old case pages follow the concept text with three short captions, one per detail photo.
const isCaption=s=>!s.heading&&!s.items.length&&s.paragraphs.length===1&&s.paragraphs[0].length<=16;
// e.g. ["木橫擔｜大理石","WOODEN CROSSRAM | MARBLE"]; the metadata already names the material.
const isMaterialLabel=s=>!s.heading&&s.paragraphs.length===2&&/^[A-Z0-9 |&.\-]+$/.test(s.paragraphs[1]);
const yearLine=t=>/^\/\s*\d{4}/.test(t);

// A work shown on one material page may lead with the photo of that material (owner's choice, v1.23.3):
// the ADS finials come in four materials, so the coffee page shows the finial standing in coffee grounds.
const workCovers={
 '#/read/pages/coffee-waste':{'#/read/pages/ads-curtain-rod-finial':{src:'/content/images/d44f6b36be4ca5d25e.webp',width:1440,height:1440,alt:'咖啡渣灑落在咖啡渣再生材質的方形窗簾桿頭上'}}
};
function worksFor(page,rest,find){
 if(!['materials','services'].includes(page.category)||!rest.length||rest.length!==page.links.length)return null;
 const works=rest.map((s,i)=>{
  const link=page.links[i],target=find(link.path),texts=s.paragraphs.filter(Boolean);
  const title=s.heading||texts.shift()||link.label,year=texts.find(yearLine),href=target?.path||link.path;
  return {title,year:year?.replace(/^\/\s*/,'').replace(/-/g,'–'),line:texts.find(t=>t!==year)||'',href,hero:target&&(workCovers[page.path]?.[href]||cardImage(target))};
 });
 return works.every(w=>w.hero)?works:null;
}

export function arrangeArticle(page,find){
 const hasMeta=Boolean(page.metadata?.client||page.metadata?.year);
 const sections=page.sections.filter(s=>(s.paragraphs.length||s.items.length)&&!isFiller(s)&&!(hasMeta&&s.heading==='詳細資訊'));
 const first=sections[0],rest=sections.slice(1),others=page.images.filter(im=>im.src!==page.hero?.src);
 const works=worksFor(page,rest,find);
 if(works)return {first,chapters:[],details:[],works,photos:others.filter(im=>!isCard(im)&&!/點擊/.test(im.alt||'')),plain:false};
 if(!page.images.length)return {first,chapters:rest.map(section=>({section})),details:[],works:null,photos:[],plain:true};
 const used=new Set();
 let details=rest.filter(isCaption).map(s=>({text:s.paragraphs[0]}));
 const slots=others.slice(1,1+details.length);
 if(details.length&&slots.length===details.length&&slots.every(im=>!isCard(im)&&ratio(im)>.6&&ratio(im)<1.7)){details=details.map((d,i)=>({...d,image:slots[i]}));slots.forEach(im=>used.add(im))}
 const body=rest.filter(s=>!isCaption(s)&&!(isMaterialLabel(s)&&page.metadata?.material));
 const free=others.filter(im=>!used.has(im)&&fitsChapter(im));
 const chapters=body.map(section=>{const image=free.shift();if(image)used.add(image);return {section,image}});
 return {first,chapters,details,works:null,photos:others.filter(im=>!used.has(im)&&!isCard(im)),plain:false};
}

// The old site set long passages as one unpunctuated phrase per paragraph (a line each in its wide
// layout). In a reading column every phrase wraps on its own and the left edge turns ragged, so runs
// of two or more such phrases flow into one paragraph: joined with "，" and closed with "。". The words
// are untouched. Labels (：｜), spec lines, numbered steps and short keywords are left as they are.
const isPhrase=p=>{p=p.trim();return p.length>8&&p.length<=90&&/[㐀-鿿]/.test(p)&&!/[。！？!?.；;」』）)…～~]$/.test(p)&&!/[|｜：:。]|STEP|每頁顯示/.test(p)&&!/^[❶-❿①-⑩]/.test(p)&&!/^\d{1,2}[.．、)]\s*(?!\d)\S/.test(p)&&!/\s[A-Z][A-Za-z]*$/.test(p)};
export function flowParagraphs(paragraphs){
 const out=[];let run=[];
 const flush=()=>{if(run.length>1)out.push(run.map((p,i)=>i<run.length-1&&!/[，、]$/.test(p)?p+'，':p).join('').replace(/[，、]?$/,'。'));else out.push(...run);run=[]};
 for(const p of paragraphs){if(isPhrase(p))run.push(p.trim());else{flush();out.push(p)}}
 flush();return out.map(keepRanges);
}
// Number ranges keep together with their unit ("3～4 天", "2～3 次校稿"): word joiners around the
// tilde and a no-break space before the unit, so a line never ends inside a range.
export const keepRanges=t=>typeof t==='string'?t.replace(/(\d+)\s*([～~–-])\s*(\d+)(\s*)(個工作天|工作天|天|次|週|個月|cm|mm|g)?/g,(m,a,dash,b,sp,unit)=>`${a}⁠${dash}⁠${b}${unit?(sp?' ':'')+unit:sp}`):t;
