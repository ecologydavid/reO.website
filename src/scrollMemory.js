// v1.22.0 (owner, 2026-12-10: "要臨時回上一頁還要滑到最上方"; going back should continue where the visitor was).
// Each history entry has a key (router.js). The scroll position of every entry is kept here, in this tab's session,
// and put back when the visitor returns to it with the back or forward button (or reloads the page). A new page
// still opens at its top. The browser's own restoring is off (router.js), because it ran before a list had drawn
// its cards and landed short.
import {historyKey} from './router.js';
const store='reo:scroll';
let saved={};
try{saved=JSON.parse(sessionStorage.getItem(store)||'{}')}catch{saved={}}
let restoring=0,writeTimer=0;
const persist=()=>{clearTimeout(writeTimer);writeTimer=setTimeout(()=>{try{sessionStorage.setItem(store,JSON.stringify(saved))}catch{/* private mode */}},200)};
export function startScrollMemory(){
 if(typeof window==='undefined')return;
 let frame=0;
 window.addEventListener('scroll',()=>{if(restoring)return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const k=historyKey();if(k){saved[k]=Math.round(window.scrollY);persist()}})},{passive:true});
 // The visitor taking over ends a restore at once.
 const stop=()=>{if(restoring){cancelAnimationFrame(restoring);restoring=0}};
 ['wheel','touchstart','keydown','mousedown'].forEach(e=>window.addEventListener(e,stop,{passive:true}));
}
export const savedScroll=()=>saved[historyKey()];
// Returns to a kept position; waits (up to about two seconds) for the page to grow tall enough, since a list or an
// article may still be drawing when the route changes.
export function restoreScroll(){
 const target=savedScroll();
 if(target==null){window.scrollTo(0,0);return}
 const until=performance.now()+2000;
 cancelAnimationFrame(restoring);
 const step=()=>{
  const room=document.documentElement.scrollHeight-window.innerHeight;
  window.scrollTo(0,Math.min(target,Math.max(0,room)));
  if(room>=target||performance.now()>until){restoring=0;return}
  restoring=requestAnimationFrame(step);
 };
 restoring=requestAnimationFrame(step);
}
