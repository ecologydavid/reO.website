import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {
  buildLeadParams,
  formatInquiryEmail,
  initialInquiry,
  submitInquiry,
  validateInquiry
} from '../src/content/inquiryService.js';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('inquiry validation checks required enterprise fields and email format', () => {
  const empty = initialInquiry();
  const errs = validateInquiry(empty);
  assert(errs.organization && errs.contactName && errs.email);
  assert(errs.inquiryType, 'nothing is chosen for the visitor');
  assert(!validateInquiry(initialInquiry('?type=公版獎盃')).inquiryType);
  const from = initialInquiry('?type=公版獎盃&model=D&from=classic-D');
  assert.equal(from.entry, 'classic-D');
  assert.equal(from.notes, '公版 D 款');
  assert.equal(initialInquiry('?from=<script>').entry, 'direct');

  const badMail = validateInquiry({ ...empty, organization: '台達電子', contactName: '王小明', email: 'not-an-email' });
  assert(badMail.email);

  const valid = validateInquiry({ ...empty, inquiryType: '公版獎盃', organization: '台達電子', contactName: '王小明', email: 'ming@delta.com' });
  assert.deepEqual(valid, {});
});

test('inquiry email and GA4 preserve current fields and ignore the retired procurement option', async () => {
  const data = {
    ...initialInquiry('?type=專料評估'),
    organization: '某某科技股份有限公司',
    contactName: '陳專員',
    email: 'chen@tech.com.tw',
    phone: '02-2222-3333 #101',
    quantityRange: '30–99 件',
    exactQuantity: '50',
    dueDate: '2027-03-15',
    buyingPower: '需要',
    notes: '希望評估廠區回收粉料製作年度獎盃。'
  };
  assert.equal(data.inquiryType, '專料評估');

  const { subject, body, mailtoHref } = formatInquiryEmail(data);
  assert(subject.includes('某某科技股份有限公司') && subject.includes('專料評估'));
  assert(body.includes('50 件（30–99 件）') && body.includes('2027-03-15'));
  assert.doesNotMatch(body, /Buying Power/);
  assert(mailtoHref.startsWith('mailto:service@re-o.co?subject='));

  const lead = buildLeadParams(data, 'inquiry_form');
  assert.deepEqual(lead, {
    currency: 'TWD',
    inquiry_type: '專料評估',
    quantity_range: '30–99 件',
    entry: 'direct',
    method: 'inquiry_form'
  });

  // Preview mode works cleanly without an endpoint.
  const previewRes = await submitInquiry(data, { endpoint: '' });
  assert.equal(previewRes.ok, true);
  assert.equal(previewRes.mode, 'preview');
  assert.match(previewRes.referenceId, /^REO-\d{8}-\d{4}$/);

  // Live mode POSTs JSON to the configured endpoint.
  let posted = null;
  const liveRes = await submitInquiry(data, {
    endpoint: 'https://example.test/inquiry',
    fetchImpl: async (url, opts) => {
      posted = { url, opts };
      return { ok: true };
    }
  });
  assert.equal(liveRes.mode, 'live');
  assert.equal(posted.url, 'https://example.test/inquiry');
  assert.equal(posted.opts.method, 'POST');
  const payload = JSON.parse(posted.opts.body);
  assert.equal(payload.organization, '某某科技股份有限公司');
  assert(!Object.hasOwn(payload, 'buyingPower'));
  assert.doesNotMatch(payload.message, /Buying Power/);

  // Honeypot silently filters spam without hitting the endpoint.
  let called = false;
  const spamRes = await submitInquiry({ ...data, website: 'http://spam.example' }, {
    endpoint: 'https://example.test/inquiry',
    fetchImpl: async () => { called = true; return { ok: true }; }
  });
  assert.equal(spamRes.mode, 'filtered');
  assert.equal(called, false);
});

test('inquiry page route is wired and indexed for prerender without cluttering public lists', () => {
  assert(read('src/content/ContentSite.jsx').includes("designed['#/read/pages/inquiry']=()=><InquiryPage/>;"));
  assert(read('src/analytics.js').includes("'generate_lead'"));
  assert.doesNotMatch(read('src/content/InquiryPage.jsx'), /buying[ _-]*power/i);
  const index = JSON.parse(read('src/data/content-index.json'));
  const entry = index.pages.find(p => p.path === '#/read/pages/inquiry');
  assert(entry && entry.hidden === true && existsSync(new URL(`public/content/pages/${entry.id}.json`, root)));
});
