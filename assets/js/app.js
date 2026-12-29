/* ============================================================
   JW STOCK · 站点交互逻辑（原生 JS，无任何依赖）
   ============================================================ */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var PRODUCTS = window.PRODUCTS || [];

  /* ---------------- 文案字典 ---------------- */
  var DICT = {
    zh: {
      meta_title: "JW STOCK · 广州奢潮尾单批发 | 高版本复刻 · 全球海运可追踪",
      meta_desc: "广州源头工厂库存尾单与高版本复刻货源：Chrome Hearts、AMIRI、BAPE、Carhartt、Balenciaga 等潮牌服饰，以及 Hermès、Chanel、LV、Dior、Prada 等大牌箱包配饰。200 件起批，整批 / 混批走货，全球可发，微信每日更新库存实拍。",
      brand_sub: "广州奢潮尾单 · 全球批发",
      nav_all: "全部现货", nav_catalog: "现货货源", nav_bags: "奢品箱包", nav_process: "批发流程", nav_shipping: "全球物流", nav_faq: "常见问题",
      cta_wechat: "微信咨询",
      ticker: ["广州工厂库存尾单", "高版本复刻现货", "大牌箱包 · 配饰每日上新", "200 件起批 · 整批混批", "全球海运 · 全程追踪", "加微信看实拍库存"],
      hero_eyebrow: "GUANGZHOU · FACTORY STOCK · WORLDWIDE SHIPPING",
      hero_title: "广州源头，<br><em>奢潮尾单</em>批发",
      hero_lead: "Chrome Hearts、AMIRI、BAPE、Carhartt、Balenciaga… 高版本复刻现货，奢品箱包配饰同步供应。200 件起批，整批走货、混批配货都可以，微信朋友圈每天更新库存实拍。",
      hero_cta1: "加微信 · 看每日上新",
      bar_wechat: "加微信看货",
      hero_cta2: "WhatsApp 询价",
      hero_note: "添加微信请备注「批发」，通过更快",
      stat1_l: "现货款式", stat2_l: "件在库现货", stat3_l: "全球可发", stat4_n: "每日", stat4_l: "朋友圈上新",
      hero_img_caption: "BAPE 鲨鱼卫衣 · 500 件现货",
      hero_sub_caption: "Carhartt 4 色 · M–3XL",
      sticker_top: "工厂实拍", sticker_bottom: "NO FILTER",

      cat_label: "现货目录", cat_title: "本期现货货盘",
      cat_note: "全部为手机实拍，点卡片进入详情页看全部实拍与批发说明。库存实时变动，款号、尺码、价格以微信确认为准。",
      filter_all: "全部", filter_tshirts: "短袖 T 恤", filter_hoodies: "卫衣", filter_outerwear: "外套 / 套装", filter_pants: "裤装", filter_bags: "奢品箱包",
      card_qty: "现货 {n} 件", card_photos: "{n} 张实拍", card_sizes: "尺码 {s}", card_sizes_ask: "尺码咨询",
      card_view: "查看详情与实拍", card_aria: "查看「{title}」的详情与实拍", tag_flex: "200 件起批",

      bags_label: "箱包 · 配饰",
      bags_title: "大牌箱包与衍生品库存",
      bags_text: "Hermès、Chanel、Louis Vuitton、Dior、Prada、Gucci、Fendi 等品牌的包袋、腰带、围巾与首饰库存，涉及品牌较多，不进公开链接，全部在微信朋友圈每日更新。添加微信后回复「箱包」，直接发你当日库存表与实拍。",
      bags_cta: "加微信 · 看箱包库存",
      bags_note: "回复「箱包」自动发送当日库存表 · 支持看货验货",
      bags_brand_note: "每日上新",
      bags_card_title: "大牌箱包 · 配饰",
      bags_card_tag1: "包袋 · 腰带 · 首饰", bags_card_tag2: "每日上新",
      bags_card_foot: "查看详情与库存",
      bags_card_chip: "朋友圈每日上新",
      bags_cover_foot: "每日上新",
      bags_card_words: ["HERMÈS", "CHANEL", "LV", "DIOR", "PRADA", "GUCCI", "FENDI"],

      proc_label: "合作方式", proc_title: "四步开始拿货",
      proc_note: "从选款到收货，全程微信沟通，流程简单透明。",
      step1_t: "选款", step1_d: "浏览本站现货，或加微信看朋友圈每日上新——箱包、新款和补货都先在朋友圈发。",
      step2_t: "确认", step2_d: "微信 / WhatsApp 发款号、颜色与数量（200 件起批），我们核对库存、尺码，给出批发价与运费。",
      step3_t: "质检打包", step3_d: "逐件检查、拍照确认，按需中性包装、贴标换标、礼盒整理，确认无误再发货。",
      step4_t: "发货追踪", step4_d: "广州直发，海运 / 空运 / 国际快递可选，发货即给单号，物流节点微信同步。",
      coop1_t: "200 件起批",
      coop1_d: "最低起批数量 200 件（pcs），款式、颜色、尺码可自由搭配，按整单合计数量计算；中性包装、贴标换标按需提供。",
      coop1_tags: ["200 件起批", "混款混色", "整单合计"],
      coop2_t: "整批 / 混批走货",
      coop2_d: "整款清仓、混色混码配货，量大价更优；可先看货验货，长期合作可锁库存、留货。",
      coop2_tags: ["整款清仓", "混色混码", "量大价优", "可看货验货"],

      ship_label: "全球物流", ship_title: "全球可购 · 海运全程可追踪",
      ship_note: "从广州仓直发全球主要国家与地区，按目的地、重量与时效需求匹配最优线路。",
      ship1_t: "海运 拼柜 / 整柜", ship1_d: "货量大首选，单位运费最低。美国、加拿大、欧洲、澳洲、东南亚、中东等线路，适合整批补货。",
      ship2_t: "空运 / 国际快递", ship2_d: "急单、补货走空运或 DHL / FedEx / EMS 等快递，时效快，适合应季抢款。",
      ship3_t: "全程物流追踪", ship3_d: "发货即提供物流单号，关键节点微信同步提醒，到港、清关、派送进度随时可查。",
      ship_foot: "* 时效与运费按目的地、重量、渠道实时核算，具体以微信报价为准。",

      faq_label: "常见问题", faq_title: "拿货前，你可能想问",
      faq: [
        { q: "是正品吗？", a: "本站货盘为广州工厂库存尾单与高版本复刻（非品牌官方渠道），主打版型、面料与做工对版，性价比高。追求专柜正品的买家请谨慎下单。" },
        { q: "起订量多少？可以混款吗？", a: "最低 200 件起批，款式、颜色、尺码可混搭，按整单合计数量计算；整批或混批量大价更优，阶梯价微信咨询。" },
        { q: "怎么下单和付款？", a: "微信或 WhatsApp 确认款式、数量与库存后，客服会发下单方式与收款信息；发货前会拍照或拍视频确认。" },
        { q: "尺码怎么选？", a: "每款卡片上标注可选尺码；标注「尺码咨询」的款式请微信问客服。支持混码配货，可提供尺码参考。" },
        { q: "多久能发货？", a: "现货一般 1–3 天内发出；需要贴标、换标、礼盒整理的订单另议，会在微信同步进度。" },
        { q: "物流多久到？怎么查？", a: "海运约 20–40 天，空运 / 国际快递约 7–15 天，视目的地与渠道而定。发货后提供物流单号，全程可查。" },
        { q: "可以退换吗？", a: "收到货后如发现质量问题、错发漏发，支持换货或补发；非质量问题请在下单前确认清楚款式与尺码。" },
        { q: "怎么看到更多款式？", a: "本站只放了部分现货；箱包、首饰配饰与新款每天更新在微信朋友圈。加微信后回复「库存」即可。" }
      ],

      cta_title: "库存每天在变，朋友圈先上新",
      cta_text: "本站只展示部分现货。加上微信，第一时间拿到每日库存实拍、箱包新款与批发报价。",
      cta_btn: "立即加微信",
      cta_note: "微信号：{id} · 备注「批发」秒通过",

      footer_desc: "广州源头库存尾单与高版本复刻批发，潮牌服饰 + 大牌箱包配饰，200 件起批，整批 / 混批走货，全球可发。",
      footer_contact: "联系方式", footer_nav: "快速导航", footer_cats: "主营品类",
      footer_wechat: "微信号", footer_copy: "复制", footer_wa: "WhatsApp",
      footer_disclaimer: "免责声明：本站为独立第三方库存批发信息展示，所提及的品牌名称仅用于描述商品款式，与各品牌方无任何关联；本站商品为库存尾单及高版本复刻，非品牌官方正品。",
      footer_rights: "© {year} JW STOCK. 保留所有权利。",

      wc_label: "WECHAT · 微信", wc_title: "加微信 · 看每日上新",
      wc_desc: "库存、箱包新款与实拍图每天更新在朋友圈。扫码或搜索微信号添加，备注「批发」通过更快。",
      wc_id_label: "微信号", wc_copy: "复制微信号",
      wc_qr_missing: "微信二维码待上传", wc_qr_missing_sub: "请搜索微信号添加",
      wc_interest: "我要咨询：{v}",
      wc_interest_bags: "大牌箱包 · 配饰库存",
      wc_wa_btn: "用 WhatsApp 咨询",
      wc_tip: "添加后请备注「批发」；打开朋友圈查看每日库存实拍。",

      lb_kicker: "广州现货", lb_qty: "库存", lb_sizes: "尺码", lb_brand: "品牌", lb_photos: "实拍",
      lb_cta: "微信咨询这款", lb_wa: "WhatsApp",
      lb_note: "发送款式名给客服，确认库存与批发价",

      toast_copied: "微信号已复制：{v}",
      toast_copy_fail: "复制失败，请手动长按复制微信号",
      toast_wa_empty: "WhatsApp 暂未开通，请先加微信咨询",
      toast_photo_fail: "图片加载失败，请检查网络后重试"
    },

    en: {
      meta_title: "JW STOCK · Guangzhou Factory-Stock Wholesale | High-Tier Streetwear & Luxury Bags",
      meta_desc: "Guangzhou factory overstock and high-tier replica wholesale: Chrome Hearts, AMIRI, BAPE, Carhartt, Balenciaga apparel plus Hermès, Chanel, LV, Dior and Prada bags & accessories. MOQ 200 pcs, bulk or mixed orders, worldwide shipping with tracking. Daily stock photos on WeChat.",
      brand_sub: "Guangzhou Stock · Worldwide Wholesale",
      nav_all: "All Products", nav_catalog: "Catalog", nav_bags: "Luxury Bags", nav_process: "How to Order", nav_shipping: "Shipping", nav_faq: "FAQ",
      cta_wechat: "WeChat",
      ticker: ["Guangzhou factory overstock", "High-tier replica stock", "Luxury bags & accessories daily", "MOQ 200 pcs · Bulk & mixed orders", "Worldwide sea freight · Tracked", "Daily stock photos on WeChat"],
      hero_eyebrow: "GUANGZHOU · FACTORY STOCK · WORLDWIDE SHIPPING",
      hero_title: "Guangzhou factory stock,<br><em>high-tier</em> wholesale",
      hero_lead: "Chrome Hearts, AMIRI, BAPE, Carhartt, Balenciaga and more — high-tier replica stock straight from Guangzhou factories, plus luxury bags and accessories. Bulk and mixed orders welcome — MOQ 200 pcs. New stock photos every day on WeChat Moments.",
      hero_cta1: "Add WeChat · Daily Drops",
      bar_wechat: "Add WeChat",
      hero_cta2: "Ask on WhatsApp",
      hero_note: "Mention “wholesale” when adding us for a faster reply",
      stat1_l: "Styles in stock", stat2_l: "Pieces on hand", stat3_l: "Worldwide shipping", stat4_n: "Daily", stat4_l: "WeChat Moments drops",
      hero_img_caption: "BAPE Shark Hoodie · 500 pcs",
      hero_sub_caption: "Carhartt · 4 colours",
      sticker_top: "REAL PHOTOS", sticker_bottom: "NO FILTER",

      cat_label: "CATALOG", cat_title: "Current stock",
      cat_note: "Every photo is shot in our warehouse — tap a card to open the full product page with all photos, sizes and wholesale terms. Stock moves fast; confirm styles, sizes and pricing on WeChat.",
      filter_all: "All", filter_tshirts: "T-Shirts", filter_hoodies: "Hoodies", filter_outerwear: "Outerwear / Sets", filter_pants: "Bottoms", filter_bags: "Luxury Bags",
      card_qty: "{n} pcs in stock", card_photos: "{n} photos", card_sizes: "Sizes {s}", card_sizes_ask: "Sizes on request",
      card_view: "View details & photos", card_aria: "View details and photos of “{title}”", tag_flex: "MOQ 200 pcs",

      bags_label: "BAGS · ACCESSORIES",
      bags_title: "Luxury bags & accessories in stock",
      bags_text: "Bags, belts, scarves and jewellery from Hermès, Chanel, Louis Vuitton, Dior, Prada, Gucci, Fendi and more. Too many styles for a public page — everything is posted daily on our WeChat Moments. Add us and reply “bags” to get today's stock list with photos.",
      bags_cta: "Add WeChat · See Bag Stock",
      bags_note: "Reply “bags” to receive today's list · Inspection welcome",
      bags_brand_note: "Daily drops",
      bags_card_title: "Luxury Bags · Accessories",
      bags_card_tag1: "Bags · Belts · Jewellery", bags_card_tag2: "Daily drops",
      bags_card_foot: "View details & stock list",
      bags_card_chip: "Daily on Moments",
      bags_cover_foot: "Daily drops",
      bags_card_words: ["HERMÈS", "CHANEL", "LV", "DIOR", "PRADA", "GUCCI", "FENDI"],

      proc_label: "HOW IT WORKS", proc_title: "Start sourcing in 4 steps",
      proc_note: "Everything is confirmed on WeChat — simple, fast and transparent.",
      step1_t: "Browse", step1_d: "Pick styles from this page, or add us on WeChat for daily drops — new bags, restocks and new arrivals go to Moments first.",
      step2_t: "Confirm", step2_d: "Send style names, colours and quantities on WeChat or WhatsApp (MOQ 200 pcs). We check stock and sizes, and quote the wholesale price with shipping.",
      step3_t: "QC & pack", step3_d: "Every piece is checked and photographed before dispatch. Neutral packing, relabelling or gift-box packing available on request.",
      step4_t: "Ship & track", step4_d: "Dispatched from our Guangzhou warehouse by sea, air or courier. You get a tracking number and updates on WeChat.",
      coop1_t: "MOQ 200 pcs",
      coop1_d: "Minimum order is 200 pieces per order. Mix styles, colours and sizes freely — the whole order total counts. Neutral packing and relabelling available on request.",
      coop1_tags: ["MOQ 200 pcs", "Mix styles & colours", "Order total counts"],
      coop2_t: "Bulk & mixed orders",
      coop2_d: "Clear whole styles or mix colours and sizes for a better price. Inspect before shipping; regular partners can reserve stock.",
      coop2_tags: ["Whole-style clearance", "Mixed colours & sizes", "Volume pricing", "Inspection welcome"],

      ship_label: "GLOBAL SHIPPING", ship_title: "Worldwide shipping, fully tracked",
      ship_note: "We ship from Guangzhou to major destinations worldwide and match the best route to your destination, weight and deadline.",
      ship1_t: "Sea freight · LCL / FCL", ship1_d: "Lowest cost per piece for larger orders. Routes to the US, Canada, Europe, Australia, Southeast Asia and the Middle East.",
      ship2_t: "Air freight / Express", ship2_d: "For urgent or top-up orders — air cargo or DHL / FedEx / EMS. Fast delivery for in-season styles.",
      ship3_t: "End-to-end tracking", ship3_d: "A tracking number as soon as your parcel ships, with key milestones sent to you on WeChat — port, customs, delivery.",
      ship_foot: "* Transit times and rates depend on destination, weight and channel — ask for a quote on WeChat.",

      faq_label: "FAQ", faq_title: "Questions before your first order",
      faq: [
        { q: "Are these authentic?", a: "Our stock is Guangzhou factory overstock and high-tier replica — not brand-authorised. We focus on accurate cut, fabric and finishing at a fraction of retail. If you need official boutique pieces, please do not order." },
        { q: "What is the MOQ? Can I mix styles?", a: "Minimum order is 200 pieces per order. You can mix styles, colours and sizes — the whole order total counts. Larger volumes get better pricing; ask on WeChat for tiered quotes." },
        { q: "How do I order and pay?", a: "Confirm styles, quantities and stock on WeChat or WhatsApp. Our team will send ordering and payment details, and share photos or video before dispatch." },
        { q: "How do I choose sizes?", a: "Each card lists the available sizes. If it says “sizes on request”, ask us on WeChat. Mixed-size packing is available." },
        { q: "How fast do you ship?", a: "In-stock items normally leave within 1–3 days. Relabelling, gift-box packing or other add-ons take extra time; we keep you updated on WeChat." },
        { q: "How long does shipping take and how do I track it?", a: "Sea freight takes around 20–40 days; air freight / express around 7–15 days depending on destination and channel. You will receive a tracking number after dispatch." },
        { q: "Can I return or exchange?", a: "If an item arrives with a quality issue, or is missing or wrong, we will exchange or reship it. For non-quality reasons, please confirm style and size before ordering." },
        { q: "Can I see more styles?", a: "This page only shows part of our stock. Bags, jewellery and new arrivals are posted daily on WeChat Moments. Add us and reply “stock”." }
      ],

      cta_title: "Stock changes daily — Moments gets it first",
      cta_text: "Only part of our stock is listed here. Add us on WeChat for daily photos, new bags and wholesale quotes.",
      cta_btn: "Add WeChat Now",
      cta_note: "WeChat ID: {id} · mention “wholesale” for a fast reply",

      footer_desc: "Guangzhou factory overstock & high-tier replica wholesale — streetwear apparel plus luxury bags and accessories. MOQ 200 pcs, bulk or mixed orders, shipped worldwide.",
      footer_contact: "Contact", footer_nav: "Explore", footer_cats: "Categories",
      footer_wechat: "WeChat ID", footer_copy: "Copy", footer_wa: "WhatsApp",
      footer_disclaimer: "Disclaimer: This is an independent third-party wholesale stock page. All brand names are used only to describe product styles and we are not affiliated with any brand. Products are factory overstock / high-tier replicas, not official brand goods.",
      footer_rights: "© {year} JW STOCK. All rights reserved.",

      wc_label: "WECHAT", wc_title: "Add us on WeChat",
      wc_desc: "Daily stock photos, new bags and restocks are posted on WeChat Moments. Scan the QR code or search our ID, and mention “wholesale”.",
      wc_id_label: "WeChat ID", wc_copy: "Copy WeChat ID",
      wc_qr_missing: "WeChat QR code coming soon", wc_qr_missing_sub: "Add us by ID above",
      wc_interest: "Enquiring about: {v}",
      wc_interest_bags: "Luxury bags & accessories",
      wc_wa_btn: "Ask on WhatsApp",
      wc_tip: "Mention “wholesale” when adding us, then check Moments for daily stock.",

      lb_kicker: "In stock · Guangzhou", lb_qty: "Stock", lb_sizes: "Sizes", lb_brand: "Brand", lb_photos: "Photos",
      lb_cta: "Ask about this on WeChat", lb_wa: "WhatsApp",
      lb_note: "Send the style name to confirm stock & wholesale price",

      toast_copied: "WeChat ID copied: {v}",
      toast_copy_fail: "Copy failed — please copy the ID manually",
      toast_wa_empty: "WhatsApp isn't set up yet — please message us on WeChat",
      toast_photo_fail: "Image failed to load — please check your connection"
    }
  };

  /* ---------------- 工具 ---------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function num(n) { return Number(n).toLocaleString("en-US"); }
  function fmt(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] != null ? vars[k] : m;
    });
  }
  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) { /* 隐私模式下忽略 */ }
    return null;
  }

  /* ---------------- 配置 ---------------- */
  var wechatId = CFG.wechatId || "your-wechat-id";
  var waDigits = String(CFG.whatsappNumber || "").replace(/\D/g, "");
  var hasWA = waDigits.length > 0;
  var siteUrl = String(CFG.siteUrl || "").replace(/\/+$/, "");

  var BAGS_BRANDS = ["Hermès", "Chanel", "Louis Vuitton", "Dior", "Prada", "Gucci", "Fendi", "Burberry", "Balenciaga", "Celine", "Loewe", "Miu Miu"];
  var MARQUEE = ["Chrome Hearts", "AMIRI", "BAPE", "Supreme", "Stussy", "Off-White", "Carhartt", "Balenciaga", "Polo Ralph Lauren", "Fendi", "Gucci", "Prada", "Hermès", "Chanel", "Louis Vuitton", "Dior"];
  var FILTERS = ["all", "tshirts", "hoodies", "outerwear", "pants", "bags"];

  var state = {
    lang: "zh",
    filter: "all",
    interestKey: null,                      // null | 'bags' | 'p:<id>'
    lb: { id: null, idx: 0 }
  };

  /* ---------------- DOM ---------------- */
  var el = {
    html: document.documentElement,
    ticker: $("#tickerTrack"),
    marquee: $("#marqueeTrack"),
    langBtn: $("#langBtn"),
    grid: $("#grid"),
    filters: $("#filters"),
    bagsBrands: $("#bagsBrands"),
    coopTags1: $("#coopTags1"),
    coopTags2: $("#coopTags2"),
    faqList: $("#faqList"),
    footWechat: $("#footWechat"),
    ctaNote: $("#ctaNote"),
    footRights: $("#footRights"),
    wcModal: $("#wechatModal"),
    wcId: $("#wcId"),
    wcCopy: $("#wcCopy"),
    wcInterest: $("#wcInterest"),
    wcWaWrap: $("#wcWaWrap"),
    wcWa: $("#wcWa"),
    wcQr: $("#wcQr"),
    wcQrFallback: $("#wcQrFallback"),
    lightbox: $("#lightbox"),
    lbBrand: $("#lbBrand"),
    lbCount: $("#lbCount"),
    lbImg: $("#lbImg"),
    lbPrev: $("#lbPrev"),
    lbNext: $("#lbNext"),
    lbThumbs: $("#lbThumbs"),
    lbStage: $("#lbStage"),
    lbKicker: $("#lbKicker"),
    lbTitle: $("#lbTitle"),
    lbDesc: $("#lbDesc"),
    lbQty: $("#lbQty"),
    lbSizes: $("#lbSizes"),
    lbBrand2: $("#lbBrand2"),
    lbPhotos: $("#lbPhotos"),
    lbWechat: $("#lbWechat"),
    lbWa: $("#lbWa"),
    toast: $("#toast"),
    mobileBar: $("#mobileBar")
  };

  function L() { return DICT[state.lang]; }
  function prod(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }

  /* ---------------- Toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    if (!el.toast || !msg) return;
    el.toast.textContent = msg;
    el.toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove("is-show"); }, 2600);
  }

  /* ---------------- 复制 ---------------- */
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (ok) done(); else toast(L().toast_copy_fail);
  }
  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }
  function copyWechat() {
    copyText(wechatId, function () { toast(fmt(L().toast_copied, { v: wechatId })); });
  }

  /* ---------------- WhatsApp ---------------- */
  function waHref(text) {
    return "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(text);
  }
  function interestText() {
    var k = state.interestKey;
    if (!k) return "";
    if (k === "bags") return L().wc_interest_bags;
    if (k.indexOf("p:") === 0) {
      var p = prod(k.slice(2));
      return p ? p[state.lang].title : "";
    }
    return "";
  }
  function waMessage(interest) {
    var url = siteUrl ? " " + siteUrl : "";
    if (state.lang === "zh") {
      return interest
        ? "你好，我在 JW STOCK 独立站看到「" + interest + "」，想了解库存、尺码和批发价。" + url
        : "你好，我想咨询 JW STOCK 的现货批发，请发一些近期库存和报价。" + url;
    }
    return interest
      ? "Hi, I'm interested in \"" + interest + "\" from your JW STOCK catalog. Could you share stock, sizes and wholesale pricing?" + url
      : "Hi, I'd like to ask about your wholesale stock at JW STOCK." + url;
  }
  function syncWA() {
    $$("[data-wa]").forEach(function (a) {
      var li = a.closest("li");
      if (!hasWA) {
        a.hidden = true;
        if (li) li.hidden = true;
        return;
      }
      if (li) li.hidden = false;
      a.hidden = false;
      a.href = waHref(waMessage(""));
    });
    if (el.mobileBar) el.mobileBar.setAttribute("data-wa", hasWA ? "on" : "off");
    syncWaInModals();
  }
  function syncWaInModals() {
    var interest = interestText();
    if (el.wcWaWrap) {
      el.wcWaWrap.hidden = !hasWA;
      if (hasWA) el.wcWa.href = waHref(waMessage(interest));
    }
    if (el.lbWa) {
      el.lbWa.hidden = !hasWA;
      var p = prod(state.lb.id);
      if (hasWA && p) el.lbWa.href = waHref(waMessage(p[state.lang].title));
    }
  }

  /* ---------------- 静态渲染 ---------------- */
  function renderTicker() {
    var items = L().ticker;
    var html = "";
    for (var r = 0; r < 2; r++) {
      for (var i = 0; i < items.length; i++) html += '<span class="ticker__item">' + items[i] + "</span>";
    }
    el.ticker.innerHTML = html;
  }

  function renderMarquee() {
    var html = "";
    for (var r = 0; r < 2; r++) {
      for (var i = 0; i < MARQUEE.length; i++) html += '<span class="marquee__item">' + MARQUEE[i] + "</span>";
    }
    el.marquee.innerHTML = html;
  }

  function renderFilters() {
    var html = "";
    FILTERS.forEach(function (c) {
      var count = c === "all" ? PRODUCTS.length + 1 : (c === "bags" ? 1 : PRODUCTS.filter(function (p) { return p.cat === c; }).length);
      var active = state.filter === c;
      html += '<button class="chip' + (active ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + active + '" data-filter="' + c + '">' +
        L()["filter_" + c] + "<span>" + count + "</span></button>";
    });
    el.filters.innerHTML = html;
  }

  function cardHTML(p, i) {
    var t = p[state.lang], d = L();
    var sizes = p.sizes || d.card_sizes_ask;
    var title = t.title;
    return '<a class="card" href="products/' + p.id + '/" aria-label="' + fmt(d.card_aria, { title: title }) + '" style="animation-delay:' + Math.min(i, 8) * 40 + 'ms">' +
      '<div class="card__media">' +
        '<img src="' + p.dir + "01.webp" + '" alt="' + t.alt + '" width="720" height="900" loading="lazy" decoding="async">' +
        '<span class="badge badge--qty"><i></i>' + fmt(d.card_qty, { n: num(p.qty) }) + "</span>" +
        '<span class="badge badge--brand" title="' + p.brand + '">' + p.brand + "</span>" +
        '<span class="badge badge--photos">' + fmt(d.card_photos, { n: p.count }) + "</span>" +
      "</div>" +
      '<div class="card__body">' +
        '<p class="card__kicker">' + d["filter_" + p.cat] + "</p>" +
        '<h3 class="card__title">' + title + "</h3>" +
        '<div class="card__tags"><span class="tag">' + sizes + "</span><span class=\"tag\">" + d.tag_flex + "</span></div>" +
        '<div class="card__foot"><span>' + d.card_view + '</span><span class="card__arrow" aria-hidden="true">→</span></div>' +
      "</div>" +
    "</a>";
  }

  function bagsCardHTML(i) {
    var d = L();
    var words = d.bags_card_words.map(function (w) { return "<span>" + w + "</span>"; }).join("");
    return '<a class="card card--bags" href="products/bags/" aria-label="' + d.bags_card_title + '" style="animation-delay:' + Math.min(i, 8) * 40 + 'ms">' +
      '<div class="bags-cover">' +
        '<span class="badge badge--ondark" style="position:absolute;top:12px;right:12px">' + d.bags_card_chip + "</span>" +
        '<div class="bags-cover__words" aria-hidden="true">' + words + "</div>" +
        '<div class="bags-cover__foot"><span>' + d.bags_cover_foot + '</span><span aria-hidden="true">→</span></div>' +
      "</div>" +
      '<div class="card__body">' +
        '<p class="card__kicker">' + d.bags_label + "</p>" +
        '<h3 class="card__title">' + d.bags_card_title + "</h3>" +
        '<div class="card__tags"><span class="tag">' + d.bags_card_tag1 + '</span><span class="tag">' + d.bags_card_tag2 + "</span></div>" +
        '<div class="card__foot"><span>' + d.bags_card_foot + '</span><span class="card__arrow" aria-hidden="true">→</span></div>' +
      "</div>" +
    "</a>";
  }

  function renderGrid() {
    var list = PRODUCTS.filter(function (p) { return state.filter === "all" || p.cat === state.filter; });
    var html = list.map(function (p, i) { return cardHTML(p, i); }).join("");
    if (state.filter === "all" || state.filter === "bags") html += bagsCardHTML(list.length);
    el.grid.innerHTML = html;
  }

  function renderBagsBrands() {
    var note = L().bags_brand_note;
    el.bagsBrands.innerHTML = BAGS_BRANDS.map(function (b) {
      return "<li><span>" + b + "</span><small>" + note + "</small></li>";
    }).join("");
  }

  function renderCoopTags() {
    el.coopTags1.innerHTML = L().coop1_tags.map(function (t) { return "<li>" + t + "</li>"; }).join("");
    el.coopTags2.innerHTML = L().coop2_tags.map(function (t) { return "<li>" + t + "</li>"; }).join("");
  }

  function renderFaq() {
    el.faqList.innerHTML = L().faq.map(function (f, i) {
      return "<details" + (i === 0 ? " open" : "") + "><summary>" + f.q + "</summary><p>" + f.a + "</p></details>";
    }).join("");
  }

  function renderConfigTexts() {
    var d = L();
    if (el.footWechat) el.footWechat.textContent = wechatId;
    if (el.wcId) el.wcId.textContent = wechatId;
    if (el.ctaNote) el.ctaNote.textContent = fmt(d.cta_note, { id: wechatId });
    if (el.footRights) el.footRights.textContent = fmt(d.footer_rights, { year: new Date().getFullYear() });
  }

  /* ---------------- 语言 ---------------- */
  function applyLang(lang) {
    state.lang = lang === "en" ? "en" : "zh";
    var d = L();
    el.html.lang = state.lang === "zh" ? "zh-CN" : "en";
    store("gz_lang", state.lang);
    document.title = d.meta_title;

    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", d.meta_desc);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", d.meta_title);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", d.meta_desc);

    $$("[data-i18n]").forEach(function (node) {
      var k = node.getAttribute("data-i18n");
      if (d[k] != null && typeof d[k] === "string") node.textContent = d[k];
    });
    $$("[data-i18n-html]").forEach(function (node) {
      var k = node.getAttribute("data-i18n-html");
      if (d[k] != null) node.innerHTML = d[k];
    });
    if (el.langBtn) el.langBtn.textContent = state.lang === "zh" ? "EN" : "中文";

    renderTicker();
    renderFilters();
    renderGrid();
    renderBagsBrands();
    renderCoopTags();
    renderFaq();
    renderConfigTexts();
    updateInterestUI();
    syncWA();
    if (el.lightbox.classList.contains("is-open")) renderLightbox();
  }

  /* ---------------- 微信弹窗 ---------------- */
  function lockScroll() {
    var anyOpen = el.wcModal.classList.contains("is-open") || el.lightbox.classList.contains("is-open");
    document.body.classList.toggle("no-scroll", anyOpen);
  }
  function openWechat(key) {
    state.interestKey = key || null;
    updateInterestUI();
    el.wcModal.classList.add("is-open");
    el.wcModal.setAttribute("aria-hidden", "false");
    lockScroll();
  }
  function closeEl(node) {
    if (!node) return;
    node.classList.remove("is-open");
    node.setAttribute("aria-hidden", "true");
    lockScroll();
  }
  function updateInterestUI() {
    var interest = interestText();
    if (el.wcInterest) {
      if (interest) {
        el.wcInterest.textContent = fmt(L().wc_interest, { v: interest });
        el.wcInterest.hidden = false;
      } else {
        el.wcInterest.hidden = true;
      }
    }
    syncWaInModals();
  }

  /* ---------------- 看图弹窗 ---------------- */
  function renderThumbs(p) {
    var html = "";
    for (var i = 0; i < p.count; i++) {
      var src = p.dir + pad(i + 1) + ".webp";
      html += '<button type="button" data-idx="' + i + '" aria-label="' + (i + 1) + '"><img src="' + src + '" alt="" loading="lazy"></button>';
    }
    el.lbThumbs.innerHTML = html;
  }
  function showImage(idx) {
    var p = prod(state.lb.id);
    if (!p) return;
    var n = p.count;
    state.lb.idx = ((idx % n) + n) % n;
    var cur = state.lb.idx;
    var full = p.dir + pad(cur + 1) + ".webp";

    el.lbImg.style.opacity = "0.35";
    el.lbImg.onload = function () { el.lbImg.style.opacity = "1"; };
    el.lbImg.onerror = function () { el.lbImg.style.opacity = "1"; toast(L().toast_photo_fail); };
    el.lbImg.src = full;
    el.lbImg.alt = p[state.lang].alt + " (" + (cur + 1) + "/" + n + ")";
    el.lbCount.textContent = (cur + 1) + " / " + n;

    var btns = $$("button", el.lbThumbs);
    btns.forEach(function (b, i) {
      var on = i === cur;
      b.classList.toggle("is-active", on);
      if (on) {
        var left = b.offsetLeft - (el.lbThumbs.clientWidth - b.offsetWidth) / 2;
        if (el.lbThumbs.scrollTo) el.lbThumbs.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      }
    });

    // 预加载相邻图片
    if (n > 1) {
      var pre = new Image();
      pre.src = p.dir + pad((((cur + 1) % n) + 1)) + ".webp";
    }
  }
  function renderLightbox() {
    var p = prod(state.lb.id);
    if (!p) return;
    var t = p[state.lang], d = L();
    el.lbBrand.textContent = p.brand;
    el.lbKicker.textContent = d["filter_" + p.cat] + " · " + d.lb_kicker;
    el.lbTitle.textContent = t.title;
    el.lbDesc.textContent = t.desc;
    el.lbQty.textContent = state.lang === "zh" ? num(p.qty) + " 件" : num(p.qty) + " pcs";
    el.lbSizes.textContent = p.sizes || d.card_sizes_ask;
    el.lbBrand2.textContent = p.brand;
    el.lbPhotos.textContent = String(p.count);
    var single = p.count <= 1;
    el.lbPrev.hidden = single;
    el.lbNext.hidden = single;
    el.lbThumbs.hidden = single;
    el.lbThumbs.scrollLeft = 0;

    var title = t.title;
    el.lbWechat.setAttribute("data-label-default", title);
    syncWaInModals();
    renderThumbs(p);
    var img = $("#lbThumbs button");
    if (img) img.classList.add("is-active");
    showImage(Math.min(state.lb.idx, p.count - 1));
  }
  function openLightbox(id) {
    var p = prod(id);
    if (!p) return;
    state.lb.id = id;
    state.lb.idx = 0;
    renderLightbox();
    el.lightbox.classList.add("is-open");
    el.lightbox.setAttribute("aria-hidden", "false");
    lockScroll();
  }

  /* ---------------- 事件绑定 ---------------- */
  function bindEvents() {
    // 语言切换
    el.langBtn.addEventListener("click", function () {
      applyLang(state.lang === "zh" ? "en" : "zh");
    });

    // 全局点击：微信按钮 / 关闭按钮
    document.addEventListener("click", function (e) {
      var w = e.target.closest("[data-wechat]");
      if (w) {
        openWechat(w.getAttribute("data-interest") || null);
        return;
      }
      var closer = e.target.closest("[data-close]");
      if (closer) {
        closeEl(closer.closest(".overlay, .lightbox"));
      }
    });

    // 微信弹窗：点遮罩关闭
    el.wcModal.addEventListener("click", function (e) {
      if (e.target === el.wcModal) closeEl(el.wcModal);
    });

    // 复制微信号
    el.wcCopy.addEventListener("click", copyWechat);
    var footCopy = $("#footCopy");
    if (footCopy) footCopy.addEventListener("click", copyWechat);

    // 二维码回退
    el.wcQr.addEventListener("error", function () {
      el.wcQr.hidden = true;
      el.wcQrFallback.hidden = false;
    });
    el.wcQr.addEventListener("load", function () {
      el.wcQr.hidden = false;
      el.wcQrFallback.hidden = true;
    });
    el.wcQr.src = CFG.wechatQr || "assets/img/wechat-qr.png";

    // 分类筛选
    el.filters.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-filter]");
      if (!chip) return;
      state.filter = chip.getAttribute("data-filter");
      renderFilters();
      renderGrid();
    });

    // 卡片打开
    function openCard(target) {
      var card = target.closest("[data-open]");
      if (!card) return;
      var v = card.getAttribute("data-open");
      if (v === "bags") openWechat("bags");
      else openLightbox(v);
    }
    el.grid.addEventListener("click", function (e) { openCard(e.target); });
    el.grid.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (!e.target.closest("[data-open]")) return;
      e.preventDefault();
      openCard(e.target);
    });

    // 看图弹窗
    el.lbPrev.addEventListener("click", function () { showImage(state.lb.idx - 1); });
    el.lbNext.addEventListener("click", function () { showImage(state.lb.idx + 1); });
    el.lbThumbs.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-idx]");
      if (b) showImage(parseInt(b.getAttribute("data-idx"), 10));
    });
    el.lbWechat.addEventListener("click", function () {
      if (state.lb.id) openWechat("p:" + state.lb.id);
    });

    // 键盘
    document.addEventListener("keydown", function (e) {
      var wcOpen = el.wcModal.classList.contains("is-open");
      var lbOpen = el.lightbox.classList.contains("is-open");
      if (e.key === "Escape") {
        if (wcOpen) closeEl(el.wcModal);
        else if (lbOpen) closeEl(el.lightbox);
        return;
      }
      if (!lbOpen || wcOpen) return;
      if (e.key === "ArrowLeft") showImage(state.lb.idx - 1);
      if (e.key === "ArrowRight") showImage(state.lb.idx + 1);
    });

    // 触摸滑动切换图片
    var touch = { x: 0, y: 0, active: false };
    el.lbStage.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      touch.x = e.touches[0].clientX;
      touch.y = e.touches[0].clientY;
      touch.active = true;
    }, { passive: true });
    el.lbStage.addEventListener("touchend", function (e) {
      if (!touch.active) return;
      touch.active = false;
      var p = prod(state.lb.id);
      if (!p || p.count <= 1) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - touch.x;
      var dy = t.clientY - touch.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        showImage(state.lb.idx + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
  }

  /* ---------------- 启动 ---------------- */
  function init() {
    var saved = store("gz_lang");
    var initial = saved || CFG.defaultLang || "zh";
    if (!saved && CFG.defaultLang == null) {
      initial = (navigator.language || "zh").toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
    }
    var canon = document.querySelector('link[rel="canonical"]');
    if (canon && siteUrl) canon.setAttribute("href", siteUrl + "/");
    renderMarquee();
    bindEvents();
    applyLang(initial);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
