/* ============================================================
 * 现货货盘数据
 * ------------------------------------------------------------
 * cat   : tshirts | hoodies | outerwear | pants | bags
 * qty   : 现货件数
 * sizes : 尺码区间；null 表示「尺码咨询」
 * count : 该款实拍图数量（对应 assets/img/products/<id>/01.webp ~ NN.webp）
 * dir   : 图片目录（相对站点根目录）
 * zh/en : 标题 / 描述 / 封面图 alt
 *
 * 新增产品：把图处理好放进 assets/img/products/新id/，再在数组里加一条即可。
 * ============================================================ */
window.PRODUCTS = [
  {
    id: "boxed-luxury-tees",
    cat: "tshirts",
    brand: "Fendi · Gucci · Prada…",
    qty: 10000,
    sizes: null,
    count: 9,
    dir: "assets/img/products/boxed-luxury-tees/",
    zh: {
      title: "盒装品牌短袖 280–300g 重磅",
      desc: "280–300g 高克重纯棉，Fendi、Gucci、Prada、Burberry、Balenciaga、Chrome Hearts 等品牌印花款，配吊牌与品牌礼盒。适合礼盒渠道与零售，200 件起批，多款多色可选，整批价格更优。",
      alt: "Fendi Gucci Prada Burberry 盒装短袖实拍"
    },
    en: {
      title: "Boxed Luxury Tees · 280–300gsm",
      desc: "280–300gsm heavyweight cotton tees with Fendi, Gucci, Prada, Burberry, Balenciaga and Chrome Hearts prints, complete with hangtags and branded gift boxes. Ideal for retail and gifting. MOQ 200 pcs; mixed designs and colours available, better pricing on volume.",
      alt: "Boxed Fendi Gucci Prada Burberry tees"
    }
  },
  {
    id: "bape-hoodies",
    cat: "hoodies",
    brand: "BAPE",
    qty: 500,
    sizes: "S–4XL",
    count: 6,
    dir: "assets/img/products/bape-hoodies/",
    zh: {
      title: "BAPE 迷彩鲨鱼头全拉链卫衣",
      desc: "经典鲨鱼头全拉链连帽卫衣，彩色眼睛与牙齿贴布、迷彩满印，十余种配色可选，S–4XL 全码段，带吊牌。",
      alt: "BAPE 迷彩鲨鱼头全拉链卫衣多配色实拍"
    },
    en: {
      title: "BAPE Camo Shark Full-Zip Hoodie",
      desc: "The iconic Shark full-zip hoodie with appliqué eyes and teeth across a range of camo colourways. Sizes S–4XL, hangtags included.",
      alt: "BAPE camo shark full-zip hoodies in multiple colourways"
    }
  },
  {
    id: "carhartt-jackets",
    cat: "outerwear",
    brand: "Carhartt",
    qty: 500,
    sizes: "M–3XL",
    count: 6,
    dir: "assets/img/products/carhartt-jackets/",
    zh: {
      title: "Carhartt Detroit 夹克 · 4 色",
      desc: "Detroit 经典工装版型，帆布面料配格纹内衬，紫色 / 卡其 / 灰色 / 香芋紫 4 色，M–3XL，带吊牌、水洗标与织标。",
      alt: "Carhartt Detroit 夹克四色实拍"
    },
    en: {
      title: "Carhartt Detroit Jacket · 4 Colours",
      desc: "Classic Detroit work jacket in canvas with check lining. Four colours — purple, khaki, grey and lavender. Sizes M–3XL, with hangtag, care label and woven label.",
      alt: "Carhartt Detroit jackets in four colours"
    }
  },
  {
    id: "chrome-hearts-jeans",
    cat: "pants",
    brand: "Chrome Hearts",
    qty: 460,
    sizes: "S–XL",
    count: 5,
    dir: "assets/img/products/chrome-hearts-jeans/",
    zh: {
      title: "克罗心十字贴片牛仔裤",
      desc: "水洗直筒牛仔裤，立体十字贴片与做旧猫须，黑 / 炭灰两种水洗效果；贴片位置每件略有不同，以实物为准。",
      alt: "克罗心十字贴片水洗牛仔裤实拍"
    },
    en: {
      title: "Chrome Hearts Cross-Patch Jeans",
      desc: "Washed straight-leg denim with raised cross patches and whiskering, in black and charcoal washes. Patch placement varies slightly piece to piece.",
      alt: "Chrome Hearts cross-patch washed jeans"
    }
  },
  {
    id: "amiri-tees",
    cat: "tshirts",
    brand: "AMIRI",
    qty: 10000,
    sizes: null,
    count: 1,
    dir: "assets/img/products/amiri-tees/",
    zh: {
      title: "AMIRI 印花短袖 · 16 款配色",
      desc: "纯棉短袖，字母、虎头、腰果花等 16 种印花与配色，带吊牌与防伪扣，近万件现货，量大价优。",
      alt: "AMIRI 多款印花短袖实拍"
    },
    en: {
      title: "AMIRI Graphic Tee · 16 Colourways",
      desc: "Cotton tees in 16 prints — lettering, tiger graphic, bandana and more. Hangtag and security tag attached. 10,000 pieces in stock, better pricing on volume.",
      alt: "AMIRI graphic tees in 16 colourways"
    }
  },
  {
    id: "amiri-hoodies",
    cat: "hoodies",
    brand: "AMIRI",
    qty: 500,
    sizes: null,
    count: 8,
    dir: "assets/img/products/amiri-hoodies/",
    zh: {
      title: "AMIRI 字母刺绣连帽卫衣",
      desc: "加厚抓绒连帽卫衣，AMIRI 哥特字母刺绣与骨头、五星印花，绿 / 米白 / 白等多色，宽松版型。",
      alt: "AMIRI 字母刺绣连帽卫衣实拍"
    },
    en: {
      title: "AMIRI Embroidered Hoodie",
      desc: "Heavyweight fleece hoodies with AMIRI gothic embroidery and bone / star prints. Green, cream, white and more, relaxed fit.",
      alt: "AMIRI embroidered hoodies"
    }
  },
  {
    id: "chrome-hearts-tees",
    cat: "tshirts",
    brand: "Chrome Hearts",
    qty: 1000,
    sizes: "S–XL",
    count: 6,
    dir: "assets/img/products/chrome-hearts-tees/",
    zh: {
      title: "克罗心马蹄十字印花短袖",
      desc: "重磅纯棉，胸前小马蹄十字、后背大印花，黑 / 白 / 灰多色，宽松落肩，单件独立包装。",
      alt: "克罗心马蹄十字印花短袖多色实拍"
    },
    en: {
      title: "Chrome Hearts Horseshoe Cross Tee",
      desc: "Heavyweight cotton tee with a small chest horseshoe and a large back print, in black, white and grey. Drop-shoulder fit, individually bagged.",
      alt: "Chrome Hearts horseshoe cross tees"
    }
  },
  {
    id: "balenciaga-set",
    cat: "outerwear",
    brand: "Balenciaga",
    qty: 900,
    sizes: "S–XL",
    count: 4,
    dir: "assets/img/products/balenciaga-set/",
    zh: {
      title: "巴黎世家 Logo 夹克 + 伞兵裤套装",
      desc: "黑色尼龙飞行夹克，胸前 Balenciaga 字母标与同色拉链；搭配同款抽绳伞兵裤，松紧腰头，可整套采购，也可夹克 / 裤子分开配货。",
      alt: "巴黎世家 Logo 夹克与伞兵裤套装实拍"
    },
    en: {
      title: "Balenciaga Logo Bomber + Parachute Pants Set",
      desc: "Black nylon bomber with the Balenciaga chest logo and tonal zip, matched with drawstring parachute pants. Available as a full set, or as separate jackets / pants.",
      alt: "Balenciaga logo bomber and parachute pants set"
    }
  },
  {
    id: "chrome-hearts-shorts",
    cat: "pants",
    brand: "Chrome Hearts",
    qty: 100,
    sizes: "S–XL",
    count: 5,
    dir: "assets/img/products/chrome-hearts-shorts/",
    zh: {
      title: "克罗心格纹羊皮贴片中裤",
      desc: "黑白格纹梭织中裤，松紧抽绳腰，裤脚羊皮材质十字贴片，仅 100 件现货，清完即止。",
      alt: "克罗心格纹羊皮十字贴片中裤实拍"
    },
    en: {
      title: "Chrome Hearts Plaid Shorts · Sheepskin Patch",
      desc: "Black-and-white plaid shorts with elastic drawstring waist and a genuine sheepskin cross patch at the hem. Only 100 pieces left.",
      alt: "Chrome Hearts plaid shorts with sheepskin cross patch"
    }
  },
  {
    id: "polo-pants",
    cat: "pants",
    brand: "Polo Ralph Lauren",
    qty: 500,
    sizes: "L–3XL",
    count: 4,
    dir: "assets/img/products/polo-pants/",
    zh: {
      title: "拉夫劳伦小马刺绣休闲裤",
      desc: "纯棉毛圈休闲裤，左腿白色小马刺绣，松紧腰配抽绳，直筒版型，L–3XL 大码段。",
      alt: "拉夫劳伦小马刺绣休闲裤实拍"
    },
    en: {
      title: "Polo Ralph Lauren Pony Sweatpants",
      desc: "Cotton fleece sweatpants with an embroidered pony on the left leg, elastic drawstring waist and straight leg. Sizes L–3XL.",
      alt: "Polo Ralph Lauren pony embroidered sweatpants"
    }
  }
];
