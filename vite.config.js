import {defineConfig} from 'vite';
import adminDev from './admin-service/dev-plugin.mjs';
import {brandAliases, brandIntro, brandName, companyName, homeTitle, retailBrandNote} from './src/brand.js';

// GitHub Pages serves the site under /<repo>/. Source code keeps root paths such as '/assets/x.webp'
// and '/content/images/x.webp'; for a sub-path build (BASE_PATH=/repo/) this plugin prefixes those
// string literals in every module, JSON data included. Page JSON fetched at runtime is rebased in
// catalogue.js. Dev and root deployments (base '/') are untouched.
const base=process.env.BASE_PATH||'/';
const rebase={
 name:'reo-rebase-public-paths',
 enforce:'post',
 transform(code,id){
  if(base==='/'||id.includes('node_modules')||!/\.(jsx?|mjs|json)(\?|$)/.test(id))return null;
  const next=code.replace(/(['"`])\/(assets|content)\//g,(_,quote,dir)=>`${quote}${base}${dir}/`);
  return next===code?null:{code:next,map:null};
 }
};
// SITE_URL is the public address without a trailing slash (set by the deploy workflow). It fills
// %SITE_URL% in index.html (canonical, link previews, structured data) and the build writes
// robots.txt and sitemap.xml. Routes are hash URLs, which sitemaps cannot list, so only the home page is.
const site=(process.env.SITE_URL||'').replace(/\/$/,'');
// Without SITE_URL (a local build) the placeholder is http://localhost: an empty value left href="/" in the canonical,
// which the HTML build step tried to read as a file.
const htmlValues = {
  SITE_URL: site || 'http://localhost',
  BRAND_NAME: brandName,
  COMPANY_NAME: companyName,
  BRAND_ALIASES: JSON.stringify(brandAliases),
  HOME_TITLE: homeTitle,
  BRAND_INTRO: brandIntro,
  RETAIL_BRAND_NOTE: retailBrandNote
};
export const fillSiteHtml = html => html.replace(/%([A-Z_]+)%/g, (token, key) => htmlValues[key] ?? token);
const seo={
 name:'reo-seo-files',
 transformIndexHtml:{order:'pre',handler:fillSiteHtml},
 generateBundle(){
  const today=new Date().toISOString().slice(0,10);
  this.emitFile({type:'asset',fileName:'robots.txt',source:`User-agent: *\nAllow: /\nDisallow: /admin/\n${site?`\nSitemap: ${site}/sitemap.xml\n`:''}`});
  if(site)this.emitFile({type:'asset',fileName:'sitemap.xml',source:`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n <url><loc>${site}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`});
 }
};
// JSX goes through src/h.js (reoH), which renders route names as real addresses; see src/router.js.
// The build date (Taipei) shown with the version in the footer (src/version.js).
const buildInfo={date:new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date()).replace(/-/g,'.')};
// adminDev: the case admin's local back end, dev server only (admin-service/dev-plugin.mjs).
// build.assetsDir: Vite's hashed files go to /app/ (not /assets/, which also holds photos that keep their names),
// so public/_headers can cache each kind for the right length of time.
export default defineConfig({base,build:{assetsDir:'app'},define:{__BUILD__:JSON.stringify(buildInfo)},plugins:[rebase,seo,adminDev],esbuild:{jsxFactory:'reoH',jsxInject:"import {reoH} from '/src/h.js'"}});
