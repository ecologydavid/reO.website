// 匠子生活選物: the goods on the verification store (/shop/, 2026-11-30, by request: a basic store page that meets
// ECPay's credit-card review, kept apart from the rest of the site). Plain data, no JSX: the store pages, the
// prerender shells (tools/prerender.mjs) and tests/shop.test.mjs all read it.
//
// Sources (nothing here is invented):
//   names, colours, styles and prices  匠子 CHANZ STUDIO on Pinkoi, read 2026-11-30 (list prices; Pinkoi's own sale
//                                      prices are not copied). Owner, 2026-11-30: prices include tax, free shipping;
//                                      the list prices stand (花器 1,280, 杯墊 480, 壁掛 1,680).
//   texts, sizes, weights, notes       the migrated product pages (public/content/pages, from re-o.co/products/…);
//                                      翻轉鏡's material, size and weight from its Pinkoi page (the old page had none).
//   photos                             re.O's own product photos on those pages (/content/images).
// Only the classic version of each piece is sold here (no laser lettering): every item is a ready-made piece, so the
// seven-day withdrawal period applies (policies.js).
//
// One way of writing (as on the classic pages): a half-width space between Chinese and Latin letters or figures,
// sizes as 長 × 寬 × 高 with the unit once at the end, full-width punctuation in Chinese text.
const im = (id, width = 1440, height = 1080) => ({src: `/content/images/${id}.webp`, width, height});

// Notes shared by the recycled-marble pieces (the old pages' three notes, typing slips corrected).
const cast = [
  '不含拍攝道具。每件石紋都是灌製時自然流動而成，獨一無二，隨機出貨，無法挑選紋路。',
  '皆為手工開模製作，會有手工研磨的細微高低落差；如無法接受，請勿訂購。',
  '運送途中如遇嚴重瑕疵或損壞，請保留完整包裝，於七日內與我們聯絡，更換同款商品。'
];

export const goods = [
  {
    slug: 're-angle', name: '翻轉鏡', en: 'Re-angle', material: '天然大理石', price: 1280,
    axes: [['顏色', ['白色', '奶茶色', '墨綠色']]],
    photos: {
      白色: [im('d05c7510d32818c562'), im('adfc2f574d6837e023'), im('98ae6fac68f80a257f'), im('e58ab0332f5bbe60b9'), im('ea537890f414714dac', 1440, 720)],
      奶茶色: [im('3285e6f00abf21af04'), im('0f0e206985389040b4'), im('979e8bcb933f9565b5'), im('a0eaa648f860e6a5f9'), im('660294c7548b94c9f8', 1440, 720)],
      墨綠色: [im('43a75fafdb0f30f1de'), im('532bcbcf9d99ae1cdc'), im('18fd479883f9c63e55'), im('b05ffb3778ba09c489'), im('e30c15d7f98d9b7247', 1440, 720)]
    },
    story: [
      '《翻轉鏡 Re-angle》是一款以不對稱旋轉角度為核心設計概念的桌鏡。',
      '鏡面可以向左或向右旋轉，兩側預設的傾角不同；鏡面背後設有螺絲旋鈕，可以細部微調，讓傾角更精確穩定。',
      '鏡座採用花蓮的大理石碎板，每一塊都有自己的紋理。'
    ],
    specs: [['材質', '大理石、玻璃、不鏽鋼五金'], ['尺寸', '20 × 20 × 8.5 cm'], ['重量', '500 g']],
    notes: [
      '不含拍攝道具。鏡座為天然大理石碎板，每一塊紋理都不同，隨機出貨，無法挑選紋路。',
      cast[2]
    ]
  },
  {
    slug: 'origami-vase', name: '摺紙花器', en: 'Origami', material: '再生大理石', price: 1280,
    axes: [['顏色', ['黑', '白']], ['款式', ['菱柱', '菱片', '水流']]],
    photos: {
      '黑/菱柱': [im('6032a4bc8ecdf7f4b3'), im('67141306e37d6f6edd'), im('37be89b9cdc8161543'), im('aa9aabdd37da1483b6'), im('6c9cd0498ce2c67a72', 1440, 1151)],
      '黑/菱片': [im('f31db3aab026d52dfb'), im('9697749ded3407ff6d'), im('53742313bdb60313cd'), im('46376cf59d4d997252'), im('50c0ecb89beff93cce', 1440, 1151)],
      '黑/水流': [im('8e6c19a2cd085ba447'), im('3204b6c5463b9fc572'), im('0e47c4db4a6a2d21e9'), im('0293211e0fd69892ef'), im('f8b613203baee8ed01', 1440, 1151)],
      '白/菱柱': [im('2dd8bf0e1606388637'), im('81d190192af76222fa'), im('3e1c34b385a9e3217f'), im('90efe850ef0b13878d'), im('2f6442da19fdc2b558', 1440, 961)],
      '白/菱片': [im('1ac9ce8989b87e3014'), im('23a222c96e1ed1f7f2'), im('6f845d70c1c7cc0a50'), im('f776508dc0a4dc6161'), im('2f6442da19fdc2b558', 1440, 961)],
      '白/水流': [im('3aacbe711f692465bb'), im('3b615dc85c62537f9d'), im('8aed907f6bb440fbfa'), im('cb9f3e957783927021'), im('2f6442da19fdc2b558', 1440, 961)]
    },
    story: [
      '把悠久的摺紙藝術帶進生活。',
      '紙本質柔軟，卻有可圓滑、可稜角，亦剛亦柔的可塑性；大理石本質剛強，經過再生再造，也能有如紙般柔軟、多層次的生命。',
      '花器內附玻璃管。'
    ],
    specs: [['材質', '大理石、樹脂、玻璃'], ['尺寸', 'Ø 6 × 高 20.5 cm'], ['重量', '400 g']],
    notes: cast
  },
  {
    slug: 'coaster', name: '杯墊', en: 'Coaster', material: '再生大理石', price: 480,
    axes: [['顏色', ['白', '黑', '粉']]],
    photos: {
      白: [im('388ab3b9ebf44c4c6e'), im('1ab40fabe2b2ed1056'), im('173e783853844f0827'), im('0469ed7a9e24804cc8'), im('fecd59de0d28cf4324', 1440, 961), im('cccadd296fbf3b0fb5', 1440, 961)],
      黑: [im('502fa49b570a26713a'), im('adec4b4413051ae68b'), im('2c4e05cb80138f6057'), im('a7aaf4eb927ae20dc8'), im('fecd59de0d28cf4324', 1440, 961)],
      粉: [im('f55b0ba3fa6cc1f3b8'), im('58dbb1a68be09d31be'), im('79aefaf8af4d87c696'), im('fccbcb2ad4d9d22d02'), im('cccadd296fbf3b0fb5', 1440, 961)]
    },
    story: [
      '靈感來自羅馬競技場。',
      '層層同心圓像觀眾席，各種圓徑的杯子都能隨意放上；冰飲的冷凝水滴，也能順勢往中心流去。'
    ],
    specs: [['材質', '大理石、樹脂'], ['尺寸', 'Ø 10 × 高 2 cm'], ['重量', '200 g']],
    notes: cast
  },
  {
    slug: 'tray', name: '置物盤', en: 'Tray', material: '再生大理石', price: 580, set: '長盤',
    axes: [['顏色', ['黑', '粉']]],
    photos: {
      黑: [im('090fbdc78792de460c'), im('80f4c04940b8613aeb', 1440, 957), im('806861ec069031e748', 1440, 957), im('0d307073a4b1068827', 1440, 957)],
      粉: [im('c7fded0c4bc4403742'), im('644283fbc135885d41'), im('0ccceb70dd11b2778d'), im('d2ab2aece745301bc9'), im('2b8904428745560dae')]
    },
    story: [
      '一張自由的畫布。',
      '石紋在灌製拉色時隨機流動，每一件都獨一無二。隨意放置吧，讓家裡的每個角落都是盡情揮灑的畫布。'
    ],
    specs: [['材質', '大理石、樹脂'], ['尺寸', '長 23 × 寬 9.5 × 高 1.5 cm'], ['重量', '約 350 g']],
    notes: cast
  },
  {
    slug: 'card-stand', name: '名片架', en: 'Card Stand', material: '再生大理石', price: 380,
    axes: [['顏色', ['白', '黑']]],
    photos: {
      白: [im('0d1fc67ba2aa98db6e'), im('624b63e80f80e4f763'), im('21602b08cf2aec24bf'), im('3b7c77e9ab5ffeb3d3')],
      黑: [im('2816ad671d85e83ed7'), im('35587f845c50364b41'), im('7411ec426d96084033'), im('ff249a46ac2949a780')]
    },
    story: [
      '以最簡單的造型，讓名片成為視線所及最突顯的主角。',
      '90 度高調、45 度從容，依心情決定今天擺放名片的角度。'
    ],
    specs: [['材質', '大理石、樹脂'], ['尺寸', '長 10 × 寬 4.5 × 高 2.7 cm'], ['重量', '180 g']],
    notes: cast
  },
  {
    slug: 'pen-holder', name: '筆插', en: 'Pen Holder', material: '再生大理石', price: 300, set: '兩入一組',
    axes: [],
    photos: {
      '': [im('1886d0a578f1f4a998'), im('01173d4d67adc63c93'), im('0b53f218fcb8a7dad4'), im('b1bc93453e8057aa36'), im('6cfb3d9aa6f926083a'), im('e41a67c2b890516b69', 1440, 960)]
    },
    story: [
      '方與圓，是萬物中最常見的元素，也是傳統文化中具有深刻哲理的意象。',
      '不需要其他造型裝飾，輕易融入日常的每個角落。兩入一組，圓形、方形各一。'
    ],
    specs: [['材質', '大理石、樹脂'], ['尺寸', '圓形 Ø 3.8 × 高 2.5 cm／方形 3.8 × 3.8 × 高 2.5 cm'], ['重量', '30 g']],
    notes: cast
  },
  {
    slug: 'ring-stand', name: '戒台', en: 'Ring Stand', material: '再生大理石', price: 220, set: '兩入一組',
    axes: [['顏色', ['黑', '白', '粉紅']]],
    photos: {
      黑: [im('e20ce22abe22ce2655'), im('ce5d5403886f7c0711'), im('9b598fb8b32a384f79'), im('ab9954f389e9a8b580'), im('38eede12f8ac0ff8d5', 1440, 960)],
      白: [im('dc05c185a774405196'), im('3da12d5d8eb39ed33a'), im('07bc7bb4055386367f'), im('ce57b0a02f29dfa152'), im('5520eebd0432aedb17', 1440, 960)],
      粉紅: [im('c9b1c2fe0285027249'), im('766f8af63fb5cad4c6'), im('178378fb76d2b5e813'), im('616ff3781d8fa67a15')]
    },
    story: [
      '綿延的山巒。',
      '把山景帶回家裡，放上戒指，最美且專屬的山徑立即展現眼前。兩入一組，大、小各一。'
    ],
    specs: [['材質', '大理石、樹脂'], ['尺寸', '小 Ø 2.5 × 高 4 cm／大 Ø 3 × 高 6 cm'], ['重量', '約 50 g']],
    notes: cast
  },
  {
    slug: 'wall-hook', name: '壁掛', en: 'Wall Hook', material: '再生大理石', price: 1680,
    axes: [['動物', ['鹿', '羊', '疣豬', '牛']]],
    photos: {
      鹿: [im('cb6b34bda4fb43d1a0'), im('02db2f4cd3185148ab'), im('dc5ae4c8da98061a30'), im('002800a047318f096b')],
      羊: [im('bbc76b94bc1d2a2b8b'), im('d9ddb5804471e7a767'), im('5417ffa2b517a744aa'), im('e81890f9125dcd6c28')],
      疣豬: [im('341643e5a4f8e7d27f'), im('245239b258c33601f1'), im('6e5f4ef739fa577e9d'), im('cb1e46f3c1413e72e2')],
      牛: [im('22664cbde1966fb932'), im('6cd993941909f59dc9'), im('5f2fd98cdd25e9c9b9'), im('e1c533665e2fdbb1f2')]
    },
    story: [
      '鹿、羊、疣豬、牛，四種動物頭像的壁掛。',
      '以螺絲固定在牆上，荷重 4 kg。'
    ],
    // A value given per variant is shown for the chosen one.
    specs: [
      ['材質', '大理石、樹脂'],
      ['尺寸', {鹿: '長 17.5 × 寬 14.5 × 高 13.5 cm', 羊: '長 14 × 寬 14 × 高 11 cm', 疣豬: '長 10 × 寬 14 × 高 11 cm', 牛: '長 14 × 寬 12 × 高 20.5 cm'}],
      ['重量', {鹿: '950 g', 羊: '900 g', 疣豬: '900 g', 牛: '900 g'}],
      ['荷重', '4 kg'],
      ['安裝', '螺絲式壁掛']
    ],
    notes: [
      '此產品為固定式壁掛架，不是暫時性的黏貼式掛架；安裝需要使用電鑽，訂購前請先確認。',
      ...cast
    ]
  }
];

// A variant is named by its values joined with "/" ('黑/菱柱'); a piece without choices has the single key ''.
export const variantKey = values => values.join('/');
export const variantsOf = item => item.axes.reduce((keys, [, values]) => keys.flatMap(k => values.map(v => k ? `${k}/${v}` : v)), ['']);
export const findGood = slug => goods.find(g => g.slug === slug);
export const specValue = (value, key) => typeof value === 'string' ? value : value[key] ?? Object.values(value).join('／');
export const priceText = n => 'NT$' + Number(n).toLocaleString('en-US');
