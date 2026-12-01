// The plaque studio's title and description for each model (v1.15.0). Shared by the app (src/App.jsx, once it runs)
// and the build (tools/prerender.mjs, written into /studio/X/index.html), so both say the same.
import {brandName} from './brand.js';
const names = {A: 'APEX', B: 'BOND', C: 'CRYSTAL', D: 'DELTA', E: 'EXCEED', F: 'FRAME'};
export const studioMeta = id => ({
  title: `${id} 款 ${names[id] || ''}｜銘版排版工作室｜${brandName}`.replace(' ｜', '｜'),
  description: `在 ${brandName}銘版排版工作室為 ${id} 款 ${names[id] || ''} 公版獎盃排好銘版文字與 LOGO，預覽平面與 3D 成品，下載 PDF 與 EPS 確認稿後來信或來電下單。`
});
