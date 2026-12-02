// 洽詢訂製 (/pages/inquiry/). Second design (owner, 2026-12-02: "幫我重新設計這一頁的UIUX"): three questions instead of a
// long form. What to make is chosen from four photographs; how many and when are one tap each; then who to answer.
// The words on the left stay in view with the direct e-mail and telephone. Nothing here promises a reply time.
// It sends through Web3Forms to service@re-o.co (inquiryService.js). Without a key it cannot send by itself, so it
// writes the e-mail and opens the visitor's mail program; the page says so instead of pretending it was sent.
import React, { useEffect, useRef, useState } from 'react';
import { ActionIcon, Button } from '../components/site/ui.jsx';
import { companyName } from '../brand.js';
import { setPageMeta } from '../seo.js';
import { recordLead } from '../analytics.js';
import { written } from './pageMeta.js';
import {
  INQUIRY_EMAIL, INQUIRY_PHONE, INQUIRY_PHONE_HREF, INQUIRY_TYPES, QUANTITY_RANGES, SENDS_BY_ITSELF,
  buildLeadParams, describeDueDate, describeQuantity, initialInquiry, submitInquiry, validateInquiry
} from './inquiryService.js';
import './pages.css';
import './inquiry.css';

const route = '#/read/pages/inquiry';
const Tick = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export default function InquiryPage() {
  const meta = written[route];
  const [form, setForm] = useState(() => initialInquiry(typeof location !== 'undefined' ? location.search : ''));
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState('');
  const doneRef = useRef(null);

  useEffect(() => { setPageMeta({ ...meta, trail: [['首頁', '#/'], ['洽詢訂製', route]], canonical: route }) }, [meta]);

  const type = INQUIRY_TYPES.find(t => t.value === form.inquiryType);
  const set = (key, value) => {
    setForm(f => ({ ...f, [key]: value }));
    if (errors[key]) setErrors(({ [key]: _, ...rest }) => rest);
  };
  const copy = async (text, what) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); setTimeout(() => setCopied(''), 2000) } catch { /* no clipboard here */ }
  };
  const send = async event => {
    event.preventDefault();
    setFailed('');
    const found = validateInquiry(form);
    if (Object.keys(found).length) {
      setErrors(found);
      document.getElementById(`iq-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      const sent = await submitInquiry(form);
      recordLead(buildLeadParams(form, sent.mode === 'live' ? 'inquiry_form' : 'inquiry_form_mail'));
      setResult({ ...sent, form: { ...form } });
      if (sent.mode === 'preview') location.href = sent.mailtoHref;
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch (err) {
      setFailed(err?.message || '送出時發生錯誤，請改以電子郵件或電話聯繫我們。');
    } finally { setBusy(false) }
  };
  const field = (key, label, props, note) => <div className={`iq-field${props.wide ? ' is-wide' : ''}`}>
    <label htmlFor={`iq-${key}`}><span>{label}{props.required && <b aria-hidden="true">＊</b>}</span>{note && <em>{note}</em>}</label>
    <input id={`iq-${key}`} name={key} value={form[key]} onChange={e => set(key, e.target.value)}
      aria-invalid={errors[key] ? true : undefined} aria-describedby={errors[key] ? `iq-${key}-err` : undefined} {...{ ...props, wide: undefined }} />
    {errors[key] && <p className="iq-error" id={`iq-${key}-err`}>{errors[key]}</p>}
  </div>;

  return <main className="pg iq">
    <div className="folio-gutter"><nav className="content-breadcrumb" aria-label="麵包屑"><a href="#/">首頁</a><span aria-hidden="true">/</span><span aria-current="page">洽詢訂製</span></nav></div>
    <div className="iq-layout folio-gutter">
      <aside className="iq-side">
        <p className="iq-en" lang="en" aria-hidden="true">Inquiry</p>
        <h1>洽詢訂製</h1>
        <p className="iq-lead"><span>告訴我們想做什麼、</span><span>大約多少、何時需要，</span><span>我們以 Email 回覆報價與時程。</span></p>
        <dl className="iq-direct" aria-label="直接聯繫">
          <div><dt>信箱</dt><dd><a href={`mailto:${INQUIRY_EMAIL}`}>{INQUIRY_EMAIL}</a><button type="button" onClick={() => copy(INQUIRY_EMAIL, 'mail')}>{copied === 'mail' ? '已複製' : '複製'}</button></dd></div>
          <div><dt>電話</dt><dd><a href={INQUIRY_PHONE_HREF}>{INQUIRY_PHONE}</a><small>週一至週五 10:30–18:00</small></dd></div>
          <div><dt>公司</dt><dd>{companyName}<small>統一編號 83502057</small></dd></div>
        </dl>
        <p className="iq-side-note">機關與企業採購的文件、付款與社會創新採購（Buying Power），寫在<a href="#/read/pages/procurement-guide">企業與機關採購指南</a>。</p>
      </aside>

      {result ? <section className="iq-done" data-clarity-mask="true" ref={doneRef} tabIndex={-1} aria-live="polite" aria-labelledby="iq-done-title">
        <p className="iq-done-mark"><Tick /></p>
        <h2 id="iq-done-title">{result.mode === 'preview' ? '信件已經寫好，請在郵件程式按下傳送' : '已收到您的需求'}</h2>
        <p className="iq-done-lead">{result.mode === 'preview'
          ? <>您的郵件程式應該已經開啟，內容如下。若沒有開啟，請複製內容寄到 {INQUIRY_EMAIL}。</>
          : <>謝謝 {result.form.contactName}，我們會以 Email 回覆到 {result.form.email}。</>}</p>
        <dl className="iq-summary">
          <div><dt>想做的</dt><dd>{result.form.inquiryType}</dd></div>
          <div><dt>數量</dt><dd>{describeQuantity(result.form)}</dd></div>
          <div><dt>需要的日期</dt><dd>{describeDueDate(result.form)}</dd></div>
          <div><dt>單位</dt><dd>{result.form.organization}</dd></div>
          <div><dt>聯絡人</dt><dd>{result.form.contactName}　{result.form.email}{result.form.phone ? `　${result.form.phone}` : ''}</dd></div>
          {result.form.buyingPower === '需要' && <div><dt>採購文件</dt><dd>需要 Buying Power 相關文件</dd></div>}
          {result.form.notes && <div><dt>補充</dt><dd>{result.form.notes}</dd></div>}
        </dl>
        <div className="iq-done-actions">
          {result.mode === 'preview' && <Button href={result.mailtoHref} icon={<ActionIcon name="mail" />}>再開一次郵件程式</Button>}
          {result.body && <Button type="button" variant="ghost" onClick={() => copy(result.body, 'body')}>{copied === 'body' ? '已複製' : '複製內容'}</Button>}
          <Button type="button" variant="ghost" onClick={() => { setResult(null); setForm(initialInquiry('')) }}>再填一筆</Button>
        </div>
      </section> : <form className="iq-form" data-clarity-mask="true" onSubmit={send} noValidate aria-label="洽詢訂製表單">
        <div className="iq-hp" aria-hidden="true"><label htmlFor="iq-website">Website</label><input id="iq-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={e => set('website', e.target.value)} /></div>

        <fieldset className="iq-q">
          <legend><span>1</span>想做什麼？</legend>
          <div className="iq-types" id="iq-inquiryType" tabIndex={-1}>{INQUIRY_TYPES.map(t => <button key={t.value} type="button" className="iq-type" aria-pressed={form.inquiryType === t.value} onClick={() => set('inquiryType', t.value)}>
            <span className="iq-type-photo"><img src={t.photo} alt="" width="720" height="720" loading="lazy" decoding="async" /><i><Tick /></i></span>
            <strong>{t.value}</strong><small>{t.line}</small>
          </button>)}</div>
          {errors.inquiryType && <p className="iq-error">{errors.inquiryType}</p>}
          {type && <p className="iq-hint">{type.hint}</p>}
        </fieldset>

        <fieldset className="iq-q">
          <legend><span>2</span>大約多少，何時需要？</legend>
          <div className="iq-row">
            <p className="iq-row-label" id="iq-qty">數量</p>
            <div className="iq-chips" role="group" aria-labelledby="iq-qty">{QUANTITY_RANGES.map(q => <button key={q} type="button" aria-pressed={form.quantityRange === q} onClick={() => set('quantityRange', form.quantityRange === q ? '' : q)}>{q}</button>)}</div>
          </div>
          <div className="iq-row">
            <label className="iq-row-label" htmlFor="iq-dueDate">日期</label>
            <div className="iq-date"><input id="iq-dueDate" name="dueDate" type="date" value={form.dueDate} onChange={e => set('dueDate', e.target.value)} /><small>頒獎或需要到貨的日子；還沒確定可以留空。</small></div>
          </div>
        </fieldset>

        <fieldset className="iq-q">
          <legend><span>3</span>怎麼聯絡您？</legend>
          <p className="iq-req-note"><b aria-hidden="true">＊</b> 必填</p>
          <div className="iq-fields">
            {field('organization', '單位或公司', { type: 'text', autoComplete: 'organization', required: true, wide: true })}
            {field('contactName', '姓名', { type: 'text', autoComplete: 'name', required: true })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email', required: true, inputMode: 'email' })}
            {field('phone', '電話', { type: 'tel', autoComplete: 'tel', wide: true }, '選填')}
            <div className="iq-field is-wide">
              <label htmlFor="iq-notes">想補充的事<em>選填</em></label>
              <textarea id="iq-notes" name="notes" rows={3} placeholder="例：公版 D 款 40 座；或想用廠內的回收粉料做年度獎盃。" value={form.notes} onChange={e => set('notes', e.target.value)} />
            </div>
          </div>
          <label className="iq-check"><input type="checkbox" checked={form.buyingPower === '需要'} onChange={e => set('buyingPower', e.target.checked ? '需要' : '不需要')} /><span>需要社會創新採購（Buying Power）相關文件</span></label>
        </fieldset>

        {failed && <p className="iq-alert" role="alert">{failed}</p>}
        <div className="iq-submit">
          <Button type="submit" disabled={busy} icon={<ActionIcon name="mail" />}>{busy ? '處理中…' : SENDS_BY_ITSELF ? '送出需求' : '寫成 Email 寄出'}</Button>
          <p>{SENDS_BY_ITSELF ? `需求會寄到 ${INQUIRY_EMAIL}。` : '會開啟您的郵件程式，內容已經寫好，按傳送即可。'}設計圖或 LOGO 檔可以在回信時附上。</p>
        </div>
      </form>}
    </div>
  </main>;
}
