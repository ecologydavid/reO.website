// The verification store's policy pages (2026-11-30). Plain data: ShopSite.jsx draws it, tests/shop.test.mjs reads it.
// A paragraph is a string; a list is an array of strings. [文字](#/read/shop/x) is a link.
//
// What each rule rests on:
//   owner, 2026-11-30   prices include tax, free shipping; custom work may be cancelled with a full refund before the
//                       design drawing starts, and not after (it is made to the buyer's order).
//   the site            delivery (運送說明), the seven-day exchange for damage in transit and the handmade notes
//                       (product pages), contact details (footer).
//   the law             消費者保護法 第 19 條 (seven days to withdraw from a distance sale, no reason or cost); 通訊交易解除權合理例外情事
//                       適用準則 第 2 條第 2 款 (made-to-order goods may be excluded if the buyer is told first); 個人資料
//                       保護法 第 3 條 (the buyer's rights over personal data). Ready-made goods cannot be excluded from the
//                       seven days, so the store sells only ready-made pieces (goods.js).
//   ECPay               交易支付服務由綠界科技股份有限公司提供; no card fee is added (會員服務規範 1140224).
// Owner, 2026-11-30: the representative is 李東陽; the list prices stand; invoices are electronic (電子發票). He asked to
// list as few return promises as possible: the shipping-before cancellation, out-of-stock refund, e-mail confirmation and
// a refund deadline are left out. The seven-day withdrawal stays, in the law's own words: the pieces sold here are
// ready-made, and for ready-made goods it cannot be excluded (only made-to-order work can, see `custom`).
import {merchant, payment, providerLine, updated} from './shopInfo.js';

const contact = `Email ${merchant.email}、電話 ${merchant.phone}（${merchant.hours}）`;

export const guide = [
  {id: 'price', title: '價格', body: [
    '商品價格以新台幣標示，已含營業稅。',
    '全館免運費。信用卡付款不另收手續費。'
  ]},
  {id: 'payment', title: '付款方式', body: [
    `${payment.method}。${providerLine}`,
    '信用卡卡號在綠界科技的付款頁面輸入，re.O 不經手、也不保存您的卡號。'
  ]},
  {id: 'order', title: '訂購流程', body: [[
    '選擇商品的顏色或款式與數量，加入購物車。',
    '在購物車填寫訂購人、收件人與配送方式。',
    '確認商品、數量、金額與資料無誤後，前往綠界科技付款頁完成付款。'
  ]]},
  {id: 'invoice', title: '發票', body: [
    '開立電子發票。公司訂單需要統一編號時，請在結帳的備註欄填寫統一編號與公司抬頭。'
  ]},
  {id: 'shipping', title: '出貨與配送', body: [
    '現貨商品於付款完成後（不含當天），約 2～3 個工作天寄出，不含例假日。出貨時間為週一至週五；節慶訂單較多或遇天災等不可抗力因素時，可能延後出貨。',
    ['宅配到府：台灣本島以順豐速運配送，約 1～3 天；外島以中華郵政寄送。', '超商取貨：7-11（台灣本島門市）、全家（台灣本島、外島門市），約 3～4 天到店。到店後會收到簡訊通知，請於 7 天內取貨。'],
    '目前只寄送台灣（本島與外島）。完整說明見[運送說明](#/read/about/delivery-policy)。'
  ]},
  {id: 'returns', title: '退換貨', body: [
    '依《消費者保護法》，現貨商品享有收到商品次日起七天的猶豫期。收到時如有嚴重瑕疵或運送損壞，請保留完整包裝，於七日內與我們聯絡，更換同款商品。',
    '詳細規則見[退換貨與退款政策](#/read/shop/returns)。'
  ]},
  {id: 'company', title: '企業採購與客製', body: [
    `企業大量採購、刻字或客製需求，請來信 ${merchant.email}，我們確認內容後另行報價。`
  ]},
  {id: 'contact', title: '客服', body: [
    `${merchant.company}（${merchant.brand}）`,
    contact,
    `地址：${merchant.address}`
  ]}
];

export const returns = [
  {id: 'withdraw', title: '七天猶豫期', body: [
    '依《消費者保護法》第 19 條，在本站購買的現貨商品，享有收到商品（或於超商取件）次日起七天的猶豫期，可以退回商品或以書面通知解除契約，無須說明理由。',
    '猶豫期不是試用期。退回時，請連同商品的完整包裝與配件一起寄回。'
  ]},
  {id: 'how', title: '申請方式', body: [
    `請於猶豫期內以 Email 或電話告訴我們訂購人姓名與要退回的商品：${contact}。我們會回覆退貨的寄送方式。`
  ]},
  {id: 'refund', title: '退款', body: [
    '收到退回的商品後，以信用卡刷退。刷退款項何時出現在帳單上，依各發卡銀行的作業時間為準。'
  ]},
  {id: 'defect', title: '瑕疵與運送損壞', body: [
    '運送途中如遇嚴重瑕疵或損壞，請保留完整包裝，於收到商品七日內與我們聯絡，我們會更換同款商品。',
    '每件石紋都是自然流動而成，彼此不同；手工研磨也會留下細微的高低落差。這些是材質與手工的特性，訂購前請先看過商品頁的注意事項。'
  ]},
  {id: 'custom', title: '客製化商品', body: [
    '公版獎盃的專屬銘版、刻字等依您的要求製作的商品，不在本頁販售，以報價方式訂購，規則如下：',
    ['付款後、開始繪製設計圖之前，可以取消訂單並全額退款。', '開始繪製設計圖之後，屬於依消費者要求所為的客製化給付，依《通訊交易解除權合理例外情事適用準則》第 2 條第 2 款，不適用七天猶豫期。', '運送途中如遇嚴重瑕疵或損壞，請保留完整包裝，於七日內與我們聯絡，更換同款商品。']
  ]}
];

export const terms = [
  {id: 'scope', title: '適用範圍與賣方資訊', body: [
    '本條款適用於在 re.O 網站「匠子生活選物」頁面購買商品的交易。下單前請詳閱本條款，以及[退換貨與退款政策](#/read/shop/returns)與[隱私權政策](#/read/shop/privacy)；完成訂購，即表示您同意這些內容。',
    [`賣方：${merchant.company}（${merchant.brand}），統一編號 ${merchant.taxId}`, `負責人：${merchant.representative}`, `地址：${merchant.address}`, `電話：${merchant.phone}　Email：${merchant.email}`, `客服時間：${merchant.hours}`]
  ]},
  {id: 'goods', title: '商品資訊', body: [
    '商品的名稱、材質、尺寸、重量、價格與注意事項，以各商品頁所載為準。商品為手工製作，石紋與手工痕跡每件不同，照片僅供參考。'
  ]},
  {id: 'price', title: '價格與費用', body: [
    '價格以新台幣標示，已含營業稅。全館免運費，信用卡付款不另收手續費。除商品頁與結帳頁列出的金額外，不會再向您收取其他費用。'
  ]},
  {id: 'order', title: '訂購與契約成立', body: [
    '送出訂單前，結帳頁會列出商品、數量、金額、收件與配送資料，請確認無誤後再付款。'
  ]},
  {id: 'payment', title: '付款與發票', body: [
    `付款方式為${payment.method}。${providerLine}信用卡資料在綠界科技的付款頁面輸入，re.O 不經手、也不保存您的卡號。`,
    '本站開立電子發票。'
  ]},
  {id: 'delivery', title: '配送', body: [
    '現貨商品於付款完成後約 2～3 個工作天寄出（不含例假日），配送方式與天數見[購物須知](#/read/shop/guide)。目前只寄送台灣（本島與外島）。'
  ]},
  {id: 'returns', title: '猶豫期與退換貨', body: [
    '現貨商品享有收到商品次日起七天的猶豫期；退貨、退款、瑕疵更換與客製化商品的規則，見[退換貨與退款政策](#/read/shop/returns)。'
  ]},
  {id: 'privacy', title: '個人資料', body: [
    '您提供的個人資料，只用於處理訂單、出貨、客服與依法保存交易紀錄，詳見[隱私權政策](#/read/shop/privacy)。'
  ]},
  {id: 'ip', title: '智慧財產權', body: [
    '本網站的文字、照片、商品設計與標誌，屬於或心國際設計有限公司或原權利人所有，未經同意請勿重製或使用。'
  ]},
  {id: 'change', title: '條款修改', body: [
    '本條款修改時，會公告於本頁。已成立的訂單，依訂購當時的條款處理。'
  ]},
  {id: 'law', title: '準據法與管轄', body: [
    '本條款以中華民國法律為準據法。因本條款或交易發生爭議時，雙方應先誠意協商；如需訴訟，依民事訴訟法規定的管轄法院處理。'
  ]},
  {id: 'contact', title: '客服與申訴', body: [
    `對訂單或本條款有任何問題，請聯絡我們：${contact}。`
  ]}
];

export const privacy = [
  {id: 'who', title: '蒐集者', body: [
    `${merchant.company}（${merchant.brand}，以下稱「我們」），統一編號 ${merchant.taxId}，地址 ${merchant.address}。`
  ]},
  {id: 'what', title: '蒐集的資料', body: [[
    '訂購人與收件人的姓名、手機號碼、Email。',
    '收件地址，或超商取貨門市。',
    '訂購的商品、數量、金額與您填寫的備註（例如開立發票用的統一編號與抬頭）。'
  ],
  '信用卡卡號在綠界科技股份有限公司的付款頁面輸入，由綠界科技處理；我們不經手、也不保存您的卡號。'
  ]},
  {id: 'why', title: '使用目的', body: [
    '處理訂單與付款確認、開立發票、出貨與配送、客服聯繫、退換貨與退款，以及依法令保存交易紀錄。我們不會把您的資料用於上述以外的目的，也不會出售給任何人。'
  ]},
  {id: 'share', title: '提供給第三人', body: [
    '只在完成訂單所必要的範圍內，提供給以下對象：',
    ['金流：綠界科技股份有限公司（處理信用卡付款）。', '物流：依您選擇的配送方式，提供給順豐速運、中華郵政、統一超商（7-11）或全家便利商店。'],
    '除此之外，只有在法令要求，或司法、主管機關依法要求時，才會提供。'
  ]},
  {id: 'keep', title: '保存期間', body: [
    '訂單資料在完成交易與售後服務所需的期間內保存；依法令（例如會計憑證）須保存的資料，依法令規定的期間保存，期滿後刪除。'
  ]},
  {id: 'rights', title: '您的權利', body: [
    '依《個人資料保護法》第 3 條，您可以就您的個人資料，向我們請求：',
    ['查詢或請求閱覽。', '請求製給複製本。', '請求補充或更正。', '請求停止蒐集、處理或利用。', '請求刪除。'],
    `請以 Email ${merchant.email} 或電話 ${merchant.phone} 與我們聯絡。依法令須保存的資料，在保存期間內無法刪除。若您不提供訂購所需的資料，我們將無法完成訂單。`
  ]},
  {id: 'cookies', title: 'Cookie 與瀏覽統計', body: [
    '本網站使用 Google Analytics 統計瀏覽情形（例如瀏覽的頁面與停留時間），以 Cookie 進行，不包含您的姓名或聯絡資料。您可以在瀏覽器設定中停用 Cookie。',
    '購物車的內容只存在您自己的瀏覽器中，直到您送出訂單。'
  ]},
  {id: 'security', title: '資料安全', body: [
    '本網站全程以 HTTPS 加密傳輸。我們只讓處理訂單所需的人員接觸您的資料。'
  ]},
  {id: 'change', title: '政策修訂', body: [
    `本政策修訂時，會公告於本頁。最後更新：${updated}。`
  ]}
];
