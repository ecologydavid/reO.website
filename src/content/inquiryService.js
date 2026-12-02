// 洽詢訂製 form logic: validation, the e-mail text, sending through Web3Forms (or VITE_INQUIRY_ENDPOINT),
// and the GA4 generate_lead parameters (never anything personal).
export const INQUIRY_EMAIL = 'service@re-o.co';
export const INQUIRY_PHONE = '+886-2-8966-5369';
export const INQUIRY_PHONE_HREF = 'tel:+886289665369';

export const INQUIRY_TYPES = [
  {
    value: '公版獎盃',
    en: 'Classic',
    photo: '/assets/classic-D-square.webp',
    line: 'A 至 E 款，放上名稱與 LOGO',
    hint: 'A 至 E 款 1 件起訂，1–9 件銘版確認後約 3 個工作天寄出，30 件以上享 95 折。'
  },
  {
    value: '全客製獎盃',
    en: 'Custom',
    photo: '/assets/home-mode-ase.webp',
    line: '造型與材質專為品牌設計',
    hint: '1 件即可製作，依品牌與獎項需求規劃造型、尺寸與材質；含設計與開模費用。'
  },
  {
    value: '企業禮贈品',
    en: 'Gifts',
    photo: '/assets/home-mode-singleton.webp',
    line: '器物、紀念品與聯名商品',
    hint: '以再生大理石、咖啡渣、水庫淤泥等材質訂製企業禮贈品、器物或 IP 聯名商品。'
  },
  {
    value: '專料評估',
    en: 'Material',
    photo: '/assets/materials/ash-scoop.webp',
    line: '用自家的廢料做成材質',
    hint: '企業可提供乾燥後的顆粒或粉末化可再利用廢棄物料，由我們評估並測試專屬材質。'
  }
];

export const QUANTITY_RANGES = ['1–9 件', '10–29 件', '30–99 件', '100 件以上', '尚未確定'];

export const BUYING_POWER_OPTIONS = [
  { value: '需要', note: '配合提供社創登錄資訊與報價文件' },
  { value: '不需要', note: '一般企業或活動採購' },
  { value: '想先了解', note: '回覆時一併說明申請與計入方式' }
];

// True when the build has somewhere to post to; otherwise the page writes an e-mail for the visitor to send.
// Web3Forms (owner's choice, 2026-12-02): the access key is made to sit in page code; it only lets the form send to the
// inbox it was created for (key given by the owner 2026-12-02, live from v1.20.0). Empty = the page falls back to
// writing an e-mail in the visitor's mail program.
export const WEB3FORMS_KEY = '664e6e1d-7358-4767-8e35-7dcaa3e7f5f0';
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const defaultEndpoint = import.meta.env?.VITE_INQUIRY_ENDPOINT || (WEB3FORMS_KEY ? WEB3FORMS_URL : '');
export const SENDS_BY_ITSELF = Boolean(defaultEndpoint);

const clean = value => String(value ?? '').trim();
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initialInquiry(search = '') {
  const params = new URLSearchParams(search);
  const rawType = clean(params.get('type'));
  const validType = INQUIRY_TYPES.some(t => t.value === rawType) ? rawType : '';
  // Where the visitor came from (the button's own name, never anything personal), a model and a case to start the note.
  const model = /^[A-E]$/.test(clean(params.get('model'))) ? clean(params.get('model')) : '';
  const ref = clean(params.get('ref')).slice(0, 80);
  const entry = /^[a-z][a-z0-9-]{0,30}$/i.test(clean(params.get('from'))) ? clean(params.get('from')) : 'direct';
  return {
    organization: '',
    contactName: '',
    email: '',
    phone: '',
    inquiryType: validType,
    quantityRange: '',
    exactQuantity: '',
    dueDate: '',
    dueUndecided: false,
    buyingPower: '不需要',
    notes: model ? `公版 ${model} 款` : ref ? `參考案例：${ref}` : '',
    entry,
    website: '' // honeypot
  };
}

export function validateInquiry(data) {
  const errors = {};
  if (!INQUIRY_TYPES.some(t => t.value === data.inquiryType)) errors.inquiryType = '請先選一項。';
  if (!clean(data.organization)) errors.organization = '請填寫單位或公司名稱。';
  if (!clean(data.contactName)) errors.contactName = '請填寫聯絡人姓名。';
  const mail = clean(data.email);
  if (!mail) errors.email = '請填寫聯絡信箱。';
  else if (!emailRe.test(mail)) errors.email = '請確認電子信箱格式是否正確。';
  return errors;
}

export function describeQuantity(data) {
  const exact = clean(data.exactQuantity);
  if (exact) return `${exact} 件（${data.quantityRange || '自填'}）`;
  return data.quantityRange || '尚未確定';
}

export function describeDueDate(data) {
  if (data.dueUndecided) return '尚未確定交期';
  return clean(data.dueDate) || '尚未確定';
}

export function formatInquiryEmail(data) {
  const org = clean(data.organization);
  const name = clean(data.contactName);
  const mail = clean(data.email);
  const phone = clean(data.phone);
  const qty = describeQuantity(data);
  const due = describeDueDate(data);
  const notes = clean(data.notes);
  const subject = `[官網洽詢] ${org}｜${data.inquiryType}（${qty}）`;
  const lines = [
    '您好，以下為透過 re.O 禮優 官網「洽詢訂製」送出的需求：',
    '',
    `單位／公司名稱：${org}`,
    `聯絡人：${name}`,
    `電子信箱：${mail}`,
    ...(phone ? [`聯絡電話：${phone}`] : []),
    `需求類型：${data.inquiryType}`,
    `預計數量：${qty}`,
    `預計交期：${due}`,
    `Buying Power 採購憑證：${data.buyingPower}`,
    ...(notes ? ['', '補充說明：', notes] : []),
    ...(data.entry ? ['', `進入表單的位置：${data.entry}`] : []),
    '',
    '— 送出自 re.O 禮優 洽詢訂製（www.re-o.co/pages/inquiry/）'
  ];
  const body = lines.join('\n');
  const mailtoHref = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { subject, body, mailtoHref };
}

export function buildLeadParams(data, method = 'inquiry_form') {
  return {
    currency: 'TWD',
    inquiry_type: data.inquiryType,
    quantity_range: data.quantityRange || '尚未確定',
    buying_power: data.buyingPower || '不需要',
    entry: data.entry || 'direct',
    method
  };
}

export function makeReferenceId(now = new Date()) {
  const pad = n => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const tail = String(Math.floor(1000 + Math.random() * 9000));
  return `REO-${stamp}-${tail}`;
}

export async function submitInquiry(data, { endpoint = defaultEndpoint, fetchImpl = globalThis.fetch } = {}) {
  // Silent success on honeypot fill to avoid tipping off bots.
  if (clean(data.website)) {
    return { ok: true, mode: 'filtered', referenceId: makeReferenceId() };
  }
  const { subject, body, mailtoHref } = formatInquiryEmail(data);
  const referenceId = makeReferenceId();
  // Web3Forms mails every field it is given, so it gets the written message once, not each field again.
  const payload = endpoint === WEB3FORMS_URL ? {
    access_key: WEB3FORMS_KEY,
    subject,
    from_name: 're.O 禮優 官網洽詢',
    name: clean(data.contactName),
    email: clean(data.email), // Web3Forms answers to this address
    message: body,
    botcheck: ''
  } : {
    referenceId,
    subject,
    organization: clean(data.organization),
    contactName: clean(data.contactName),
    email: clean(data.email),
    phone: clean(data.phone),
    inquiryType: data.inquiryType,
    quantity: describeQuantity(data),
    quantityRange: data.quantityRange,
    dueDate: describeDueDate(data),
    buyingPower: data.buyingPower,
    notes: clean(data.notes),
    entry: data.entry || 'direct',
    message: body,
    source: typeof location !== 'undefined' ? location.href : 'https://www.re-o.co/pages/inquiry/'
  };

  if (endpoint) {
    const failed = `沒有送出去，請再試一次，或直接寄信到 ${INQUIRY_EMAIL}。`;
    // A network failure throws in English ("Failed to fetch"); the visitor is told in the page's own words.
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => { throw new Error(failed) });
    const answer = typeof response.json === 'function' ? await response.json().catch(() => null) : null;
    if (!response.ok || answer?.success === false) throw new Error(failed);
    return { ok: true, mode: 'live', referenceId, subject, body, mailtoHref };
  }

  return { ok: true, mode: 'preview', referenceId, subject, body, mailtoHref };
}
