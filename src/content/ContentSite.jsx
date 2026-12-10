import React from 'react';
import SiteHeader from '../components/site/SiteHeader.jsx';
import SiteFooter from '../components/site/SiteFooter.jsx';
import ContentLibrary from './ContentLibrary.jsx';
import ContentReader from './ContentReader.jsx';
import AboutPage from './AboutPage.jsx';
import FaqPage from './FaqPage.jsx';
import ProcurementPage from './ProcurementPage.jsx';
import InquiryPage from './InquiryPage.jsx';
import {findPage,isIndexPage} from './catalogue.js';
import '../components/home.css';
import './content.css';
// Designed pages replace the generic reader for these migrated paths; the JSON copy stays the source.
const designed={'#/read/pages/about':()=><AboutPage key="about"/>,'#/read/pages/contact':()=><AboutPage key="contact"/>,'#/read/pages/awards':()=><AboutPage key="awards" focus="about-awards"/>,'#/read/pages/custom':({section})=><ContentLibrary category="custom" section={section}/>,'#/read/pages/faq':()=><FaqPage/>};
// 企業與機關採購指南 (v1.16.0): under 服務指南, beside the FAQ.
designed['#/read/pages/procurement-guide']=()=><ProcurementPage/>;
// 洽詢訂製 (v1.20.0): the form beside e-mail and telephone; sending records GA4 generate_lead.
designed['#/read/pages/inquiry']=()=><InquiryPage/>;
export function needsArticleData(path){return !Object.hasOwn(designed,path)}
export default function ContentSite({route}){const page=route.kind==='read'?findPage(route.path):null;const category=page?.category==='materials'?'materials':page?.category==='cases'?'cases':page?.category==='journal'?'journal':'products';return <div className="folio-home tx content-site"><a className="folio-skip" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus()}}>跳至主要內容</a><SiteHeader/><div id="main-content" tabIndex={-1}>{route.kind==='read'&&designed[route.path]?designed[route.path](route):route.kind==='read'?(page&&isIndexPage(page)?<ContentLibrary category={category}/>:<ContentReader path={route.path}/>):<ContentLibrary category={route.category} filter={route.filter} query={route.query} section={route.section}/>}</div><SiteFooter/></div>}
