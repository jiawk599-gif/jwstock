/* ============================================================
   JW STOCK · 子页面交互（产品详情 / 全部现货 / 箱包）
   负责：语言切换（内容区靠 html[data-dlang] + .l-en/.l-zh 切换，
   公共文案靠 data-i18n 字典）、微信弹窗、复制微信号、WhatsApp 链接、
   详情页多图切换。
   ============================================================ */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var wechatId = CFG.wechatId || "jeke1112AA";
  var waDigits = String(CFG.whatsappNumber || "").replace(/\D/g, "");
  var hasWA = waDigits.length > 0;
  var siteUrl = String(CFG.siteUrl || "").replace(/\/+$/, "");

  var DICT = {
    zh: {
      brand_sub: "广州奢潮尾单 · 全球批发",
      nav_all: "全部现货", nav_catalog: "现货货源", nav_bags: "奢品箱包", nav_process: "批发流程", nav_shipping: "全球物流", nav_faq: "常见问题",
      cta_wechat: "微信咨询", bar_wechat: "加微信看货",
      cta_title: "库存每天在变，朋友圈先上新",
      cta_text: "本站只展示部分现货。加上微信，第一时间拿到每日库存实拍、箱包新款与批发报价。",
      cta_btn: "立即加微信", cta_note: "微信号：{id} · 备注「批发」秒通过",
      footer_desc: "广州源头库存尾单与高版本复刻批发，潮牌服饰 + 大牌箱包配饰，200 件起批，整批 / 混批走货，全球可发。",
      footer_contact: "联系方式", footer_nav: "快速导航", footer_cats: "主营品类",
      footer_wechat: "微信号", footer_copy: "复制", footer_wa: "WhatsApp",
      footer_disclaimer: "免责声明：本站为独立第三方库存批发信息展示，所提及的品牌名称仅用于描述商品款式，与各品牌方无任何关联；本站商品为库存尾单及高版本复刻，非品牌官方正品。",
      footer_rights: "© {year} JW STOCK. 保留所有权利。",
      filter_tshirts: "短袖 T 恤", filter_hoodies: "卫衣", filter_outerwear: "外套 / 套装", filter_pants: "裤装", filter_bags: "奢品箱包",
      wc_label: "WECHAT · 微信", wc_title: "加微信 · 看每日上新",
      wc_desc: "库存、箱包新款与实拍图每天更新在朋友圈。扫码或搜索微信号添加，备注「批发」通过更快。",
      wc_id_label: "微信号", wc_copy: "复制微信号",
      wc_qr_missing: "微信二维码待上传", wc_qr_missing_sub: "请搜索微信号添加",
      wc_interest: "我要咨询：{v}", wc_wa_btn: "用 WhatsApp 咨询",
      wc_tip: "添加后请备注「批发」；打开朋友圈查看每日库存实拍。",
      toast_copied: "微信号已复制：{v}",
      toast_copy_fail: "复制失败，请手动长按复制微信号",
      toast_wa_empty: "WhatsApp 暂未开通，请先加微信咨询"
    },
    en: {
      brand_sub: "Guangzhou Stock · Worldwide Wholesale",
      nav_all: "All Products", nav_catalog: "Catalog", nav_bags: "Luxury Bags", nav_process: "How to Order", nav_shipping: "Shipping", nav_faq: "FAQ",
      cta_wechat: "WeChat", bar_wechat: "Add WeChat",
      cta_title: "Stock changes daily — Moments gets it first",
      cta_text: "Only part of our stock is listed here. Add us on WeChat for daily photos, new bags and wholesale quotes.",
      cta_btn: "Add WeChat Now", cta_note: "WeChat ID: {id} · mention “wholesale” for a fast reply",
      footer_desc: "Guangzhou factory overstock & high-tier replica wholesale — streetwear apparel plus luxury bags and accessories. MOQ 200 pcs, bulk or mixed orders, shipped worldwide.",
      footer_contact: "Contact", footer_nav: "Explore", footer_cats: "Categories",
      footer_wechat: "WeChat ID", footer_copy: "Copy", footer_wa: "WhatsApp",
      footer_disclaimer: "Disclaimer: This is an independent third-party wholesale stock page. All brand names are used only to describe product styles and we are not affiliated with any brand. Products are factory overstock / high-tier replicas, not official brand goods.",
      footer_rights: "© {year} JW STOCK. All rights reserved.",
      filter_tshirts: "T-Shirts", filter_hoodies: "Hoodies", filter_outerwear: "Outerwear / Sets", filter_pants: "Bottoms", filter_bags: "Luxury Bags",
      wc_label: "WECHAT", wc_title: "Add us on WeChat",
      wc_desc: "Daily stock photos, new bags and restocks are posted on WeChat Moments. Scan the QR code or search our ID, and mention “wholesale”.",
      wc_id_label: "WeChat ID", wc_copy: "Copy WeChat ID",
      wc_qr_missing: "WeChat QR code coming soon", wc_qr_missing_sub: "Add us by ID above",
      wc_interest: "Enquiring about: {v}", wc_wa_btn: "Ask on WhatsApp",
      wc_tip: "Mention “wholesale” when adding us, then check Moments for daily stock.",
      toast_copied: "WeChat ID copied: {v}",
      toast_copy_fail: "Copy failed — please copy the ID manually",
      toast_wa_empty: "WhatsApp isn't set up yet — please message us on WeChat"
    }
  };

  function $(s, ctx) { return (ctx || document).querySelector(s); }
  function $$(s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); }
  function fmt(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] != null ? vars[k] : m;
    });
  }
  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (err) { /* ignore */ }
    return null;
  }

  var state = { lang: "en", interest: null };
  var el = {
    html: document.documentElement,
    langBtn: $("#langBtn"),
    modal: $("#wechatModal"),
    wcId: $("#wcId"),
    wcCopy: $("#wcCopy"),
    wcInterest: $("#wcInterest"),
    wcWaWrap: $("#wcWaWrap"),
    wcWa: $("#wcWa"),
    wcQr: $("#wcQr"),
    wcQrFallback: $("#wcQrFallback"),
    footWechat: $("#footWechat"),
    footCopy: $("#footCopy"),
    ctaNote: $("#ctaNote"),
    footRights: $("#footRights"),
    toast: $("#toast"),
    pdMain: $("#pdMain"),
    pdThumbs: $("#pdThumbs"),
    pdCount: $("#pdCount")
  };

  function L() { return DICT[state.lang]; }

  var toastTimer = null;
  function toast(msg) {
    if (!el.toast || !msg) return;
    el.toast.textContent = msg;
    el.toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove("is-show"); }, 2600);
  }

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
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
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
      a.href = waHref(waMessage(a.getAttribute("data-interest") || ""));
    });
  }
  function syncWaInModal() {
    var interest = state.interest;
    if (el.wcWaWrap) {
      el.wcWaWrap.hidden = !hasWA || !interest;
      if (hasWA && interest) el.wcWa.href = waHref(waMessage(interest));
    }
  }

  /* ---------------- 语言 ---------------- */
  function applyLang(lang) {
    state.lang = lang === "zh" ? "zh" : "en";
    var d = L();
    el.html.lang = state.lang === "zh" ? "zh-CN" : "en";
    el.html.setAttribute("data-dlang", state.lang);
    store("gz_lang", state.lang);

    $$("[data-i18n]").forEach(function (node) {
      var k = node.getAttribute("data-i18n");
      if (d[k] != null && typeof d[k] === "string") node.textContent = d[k];
    });
    if (el.langBtn) el.langBtn.textContent = state.lang === "zh" ? "EN" : "中文";
    if (el.footWechat) el.footWechat.textContent = wechatId;
    if (el.wcId) el.wcId.textContent = wechatId;
    if (el.ctaNote) el.ctaNote.textContent = fmt(d.cta_note, { id: wechatId });
    if (el.footRights) el.footRights.textContent = fmt(d.footer_rights, { year: new Date().getFullYear() });
    updateInterestUI();
    syncWA();
  }

  /* ---------------- 微信弹窗 ---------------- */
  function lockScroll() {
    document.body.classList.toggle("no-scroll", !!(el.modal && el.modal.classList.contains("is-open")));
  }
  function openWechat(interest) {
    state.interest = interest || null;
    updateInterestUI();
    if (!el.modal) return;
    el.modal.classList.add("is-open");
    el.modal.setAttribute("aria-hidden", "false");
    lockScroll();
  }
  function closeModal() {
    if (!el.modal) return;
    el.modal.classList.remove("is-open");
    el.modal.setAttribute("aria-hidden", "true");
    lockScroll();
  }
  function updateInterestUI() {
    if (el.wcInterest) {
      if (state.interest) {
        el.wcInterest.textContent = fmt(L().wc_interest, { v: state.interest });
        el.wcInterest.hidden = false;
      } else {
        el.wcInterest.hidden = true;
      }
    }
    syncWaInModal();
  }

  /* ---------------- 详情页画廊 ---------------- */
  function bindGallery() {
    if (!el.pdThumbs || !el.pdMain) return;
    var btns = $$("button", el.pdThumbs);
    var total = btns.length;
    el.pdThumbs.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var img = b.querySelector("img");
      if (!img) return;
      el.pdMain.src = img.getAttribute("src");
      var alttxt = img.getAttribute("alt") || "";
      el.pdMain.alt = alttxt.replace(/\s+—\s+photo\s+\d+\s+of\s+\d+$/, "");
      btns.forEach(function (x) { x.classList.toggle("is-active", x === b); });
      var idx = btns.indexOf(b) + 1;
      if (el.pdCount) el.pdCount.textContent = idx + " / " + total;
    });
  }

  function bindEvents() {
    if (el.langBtn) {
      el.langBtn.addEventListener("click", function () {
        applyLang(state.lang === "zh" ? "en" : "zh");
      });
    }
    document.addEventListener("click", function (e) {
      var w = e.target.closest("[data-wechat]");
      if (w) {
        openWechat(w.getAttribute("data-interest") || null);
        return;
      }
      var closer = e.target.closest("[data-close]");
      if (closer) closeModal();
    });
    if (el.modal) {
      el.modal.addEventListener("click", function (e) {
        if (e.target === el.modal) closeModal();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && el.modal && el.modal.classList.contains("is-open")) closeModal();
    });
    if (el.wcCopy) el.wcCopy.addEventListener("click", copyWechat);
    if (el.footCopy) el.footCopy.addEventListener("click", copyWechat);
    if (el.wcQr) {
      el.wcQr.addEventListener("error", function () {
        el.wcQr.hidden = true;
        if (el.wcQrFallback) el.wcQrFallback.hidden = false;
      });
      el.wcQr.addEventListener("load", function () {
        el.wcQr.hidden = false;
        if (el.wcQrFallback) el.wcQrFallback.hidden = true;
      });
      var root = document.body.getAttribute("data-root") || "";
      el.wcQr.src = root + (CFG.wechatQr || "assets/img/wechat-qr.png");
    }
    bindGallery();
  }

  function init() {
    var saved = store("gz_lang");
    var initial = saved || CFG.defaultLang || "en";
    bindEvents();
    applyLang(initial);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
