/* ==========================================================================
   Beauty Salon POS — Cloud Sky Edition (pos-salon.com)
   Interactive Engine:
   - Liquid Glass Scroll-Morphing Capsule Header (Auto-Fallback to Frosted Glass)
   - Staggered Blur-Rise Kinetic Headline
   - 4-Wing 3D Fluttering Butterfly + Drifting Particle Sparkles Canvas
   - Auto-Playing Product Showcase Reel with Interactive Timeline Scrubber
   - 5-Slide 3D Coverflow Scenarios Carousel with Progress Dots & Swipe
   - Interactive Modals (App Download / Live Demo / Online Booking)
   - Full CN / EN Real-Time Bilingual Engine
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentLang = "zh";

  /* ------------------------------------------------------------------------
     1. Complete Bilingual Dictionary (CN / EN)
     ------------------------------------------------------------------------ */
  const I18N = {
    zh: {
      page_title: "Beauty Salon POS — 不必繁琐，开单就搞定 | pos-salon.com",
      nav_home: "首页",
      nav_features: "核心功能",
      nav_scenarios: "门店场景",
      nav_eco: "硬件生态",
      nav_try: "立即体验",
      nav_cta: "预约实景演示",

      hero_prefix: "不必繁琐",
      hero_phrases: ["开单就搞定", "收银更从容", "断网也稳妥", "对账真轻松"],
      hero_sub: "Beauty Salon POS，让沙龙的每一单收银、协作与预约都恰到好处。",
      btn_pc_login: "登录 PC 收银台",
      btn_book_demo: "预约 1 对 1 演示",
      plat_store: "iPad / iPhone 商家端",
      plat_staff: "iPhone 技师端",
      plat_gmaps: "Google Maps 在线预约",

      reel_0_tag: "iPad 商家门店端 · 四栏双轨极速收银",
      reel_0_pill: "刷卡标准价 $68.00 · 现金立减 $65.96 · 自动换算",
      reel_1_tag: "PC 电脑吧台收银端 · 浏览器直达免安装",
      reel_1_pill: "三栏触控点单 · PAX 刷卡直连 · 一键日结对账",
      reel_2_tag: "iPhone 员工技师端 · 极速开单与实时提成",
      reel_2_pill: "默认绑定技师 · 批量协作加项 · 实时业绩小费透明",
      reel_3_tag: "多款沙龙主题美学 · 苹果 iCloud 跨端同步",
      reel_3_pill: "8 款主题换肤 · 中英双语即时切换 · 断网离线防丢",
      reel_voice_unlock: "点击开启功能讲解",
      reel_play_tip: "播放 / 暂停（同步语音讲解）",
      reel_voice_on_tip: "语音讲解：已开启（点击静音）",
      reel_voice_off_tip: "语音讲解：已静音（点击开启）",
      reel_loop_on_tip: "循环播放：已开启",
      reel_loop_off_tip: "循环播放：已关闭",

      feat_h2: "懂美业流程，更能扛高峰",
      feat_desc: "不止是一台收银机，Beauty Salon POS 深度打通商家门店端、员工技师端与 PC 吧台大屏，让点单、协作、双轨结账与财务对账自然衔接。",

      f1_badge: "智能收银",
      f1_title: "双轨定价，3 秒开单",
      f1_desc: "左右分栏选品与自定义加收一气呵成，每项服务同屏呈现刷卡价与现金立减价，支持双层折叠购物车及多卡自由拆单。",
      f1_b_head: "双轨定价 · 自动换算",
      f1_b_body: "法式极光胶美甲：刷卡 $68.00 / 现金立减 $65.96，支持储值、积分、礼品卡与 2–3 张信用卡自由拆单。",

      f2_badge: "技师协作",
      f2_title: "人手一端，提成透明",
      f2_desc: "登录自动绑定当前技师防错单，「我的在服」与「全店共享」清晰区分；协助同事一键批量加项，业绩与小费实时可见。",
      f2_pill: "批量协作加项已认领 · 预计提成与实收小费实时入账",

      f3_badge: "在线预约",
      f3_title: "搜店即约，一键同步",
      f3_desc: "深度对接 Google Maps 门店主页与免下载 H5 预约页，顾客 30 秒选项目与技师，提交瞬间自动锁位至店内三端排班网格。",
      f3_c1: "10:30 法式极光甲 · Chloe",
      f3_c2: "14:00 日式美睫 · Mia",
      f3_c3: "PC 15 分钟网格自动锁位",
      f3_c4: "技师日程即时推送",
      f3_open: "营业中 · 4.9★",
      f3_r1_k: "顾客自助选品",
      f3_r1_v: "法式极光猫眼甲 · $68",
      f3_r2_k: "预约空档锁位",
      f3_r2_v: "今天 14:00 · Chloe",
      f3_r3_k: "三端同步状态",
      f3_r3_v: "PC / iPad / 技师端已同步",
      f3_cta: "打开 Google Maps H5 在线预约",

      f4_badge: "云端与离线",
      f4_title: "断网稳开单，云端自动漫游",
      f4_desc: "高峰网络波动自动切入本地安全离线挂单，恢复联网自动防重补传；8 款沙龙主题与布局偏好通过苹果 iCloud 多机自动同步。",
      f4_s1: "已启用 · 苹果 iCloud 跨设备配置同步",
      f4_s2: "断网离线队列守护中 · 0 丢单",

      f5_badge: "会员与报表",
      f5_title: "对账更省心，复购有章法",
      f5_desc: "手机号秒查会员储值、积分、次卡与礼卡，完整覆盖退款与小票补打闭环；自动拆分刷卡与现金小费，一键结现与多店巡检。",
      f5_k1: "1 实收 $3,842",
      f5_k2: "2 小费 $648",
      f5_k3: "3 一键日结",

      sc_h2: "全场景覆盖，每刻都从容",
      sc_sub: "周末满客高峰、多技师协作加项、暗光 SPA 护理、地图新客引流或老板异地巡店，三端默契协同，让每一次服务都流畅自然。",

      eco_h2: "硬件即插即用，生态全面兼容",
      eco_desc: "不绑死天价专用收银机，全面兼容您现有的 iPad、iPhone、PC 电脑与主流商用外设，接电联网即可开启三端智联营业。",
      eco_t1: "iPad 收银",
      eco_t2: "iPhone 掌店",
      eco_t3: "技师端 App",
      eco_t4: "PC 吧台大屏",
      eco_t5: "iCloud 同步",
      eco_t6: "Google Maps",
      eco_t7: "PAX 刷卡直连",
      eco_t8: "离线防丢保护",
      eco_t9: "热敏小票打印",
      eco_t10: "AirPrint 隔空",
      eco_t11: "自动弹开钱箱",
      eco_t12: "礼品卡 / VIP",
      eco_t13: "业绩提成报表",
      eco_t14: "中英双语切换",

      dl_h2: "抢先体验 Beauty Salon POS",
      dl_sub: "立即预约 1 对 1 实景演示，享受三端智联的新一代美业收银体验，让门店运营更从容。",
      ft_login: "收银台登录",
      ft_line2: "Beauty Salon POS (pos-salon.com) · 简体中文 / English · 兼容 iPhone / iPad / Mac / Windows",

      mod_get_demo: "预约顾问发送安装链接",
      mod_comp_1: "Beauty Salon POS · pos-salon.com",
      mod_comp_2: "同一门店账号体系 · 数据毫秒级云端互通",
      app_store_t: "iPad / iPhone 商家门店端",
      app_store_s: "专业四栏收银 · 离线挂单 · 多店巡检",
      app_store_c: "iOS 15+ · iPhone & iPad 原生适配",
      app_staff_t: "iPhone 员工技师端",
      app_staff_s: "极速开单 · 协作加项 · 实时业绩钱包",
      app_staff_c: "iOS 15+ · 技师人手一端移动工作台",

      dm_title: "预约免费 1 对 1 实景演示",
      dm_sub: "提交后 1 个工作日内为您准备专属沙龙演示环境并协助迁移旧菜单",
      dm_name_l: "您的称呼 *",
      dm_name_p: "例如：Sophia / 陈店长",
      dm_phone_l: "联系电话 *",
      dm_phone_p: "(888) 666-8888",
      dm_salon_l: "沙龙名称",
      dm_salon_p: "例如：Lumina Nail & Spa",
      dm_scale_l: "门店规模",
      dm_s1: "1–5 人",
      dm_s2: "6–15 人",
      dm_s3: "15 人以上",
      dm_s4: "多店连锁",
      dm_note_l: "关注功能（选填）",
      dm_note_p: "例如：双轨现金立减、PAX 刷卡直连、Google Maps 在线预约",
      dm_submit: "立即预约演示",
      dm_submit_done: "✓ 演示预约已收到 · 再次提交",
      dm_err: "请填写您的称呼与联系电话，以便顾问尽快与您对接。",
      dm_phone_err: "请填写完整的 10 位北美电话号码，格式为 (888) 666-8888。",
      dm_ok: (n, s) => `预约已收到！感谢 ${n}，专属顾问将在 1 个工作日内联系您为「${s}」安排 1 对 1 实景演示。`,

      bk_title: "Google Maps · H5 在线预约",
      bk_srv_l: "选择服务项目",
      bk_srv0: "法式极光猫眼甲 · $68",
      bk_srv1: "日式山茶花美睫 · $118",
      bk_srv2: "手足焕亮双享 · $138",
      bk_time_l: "选择今日时段",
      bk_tech_l: "指定技师",
      bk_name_l: "顾客称呼 *",
      bk_name_p: "例如：Olivia",
      bk_phone_l: "手机号（接收提醒）*",
      bk_submit: "确认预约 · 实时同步至店内三端",
      bk_submit_done: "✓ 已预约成功 · 再次体验预约",
      bk_err: "请填写顾客称呼与手机号码，体验实时预约同步。",
      bk_phone_err: "请填写完整的 10 位手机号码，格式为 (888) 666-8888。",
      bk_ok: (n, srv, time, tech) => `预约已同步！已为 ${n} 锁定今天 ${time} · ${srv}（技师 ${tech}），PC 网格、iPad 看板与技师日程已实时更新。`
    },

    en: {
      page_title: "Beauty Salon POS — Effortless Salon, 3-Sec Checkout | pos-salon.com",
      nav_home: "Home",
      nav_features: "Features",
      nav_scenarios: "Scenarios",
      nav_eco: "Hardware",
      nav_try: "Get Started",
      nav_cta: "Book Demo",

      hero_prefix: "Effortless Salon",
      hero_phrases: ["3-Sec Checkout", "Zero Downtime", "Instant Sync", "Clear Payouts"],
      hero_sub: "Beauty Salon POS turns every ticket, co-op add-on, and booking into calm, effortless flow.",
      btn_pc_login: "Open PC Counter POS",
      btn_book_demo: "Book 1-on-1 Demo",
      plat_store: "iPad / iPhone Store App",
      plat_staff: "iPhone Staff App",
      plat_gmaps: "Google Maps Booking",

      reel_0_tag: "iPad Store App · 4-Column Dual-Pricing POS",
      reel_0_pill: "Card $68.00 · Cash Discount $65.96 · Auto Calculated",
      reel_1_tag: "PC Front-Desk Counter · Browser Ready",
      reel_1_pill: "3-Column Touch POS · Direct PAX Terminal · One-Tap Close",
      reel_2_tag: "iPhone Staff App · Fast Order & Live Tips",
      reel_2_pill: "Auto-Bound Tech · Co-Op Batch Add-Ons · Live Earnings",
      reel_3_tag: "8 Salon Themes · Native Apple iCloud Sync",
      reel_3_pill: "8 Curated Themes · EN/中文 Toggle · Offline Queue Guard",
      reel_voice_unlock: "Click to Enable Voiceover",
      reel_play_tip: "Play / Pause (Synced Voiceover)",
      reel_voice_on_tip: "Voiceover: On (Click to Mute)",
      reel_voice_off_tip: "Voiceover: Muted (Click to Unmute)",
      reel_loop_on_tip: "Loop Playback: On",
      reel_loop_off_tip: "Loop Playback: Off",

      feat_h2: "Built for Salons. Ready for Peak Rush.",
      feat_desc: "More than a cash register — Beauty Salon POS unites Store App, Staff App, and PC Counter into one calm, connected ecosystem.",

      f1_badge: "Smart POS",
      f1_title: "Dual Pricing, 3-Second Checkout",
      f1_desc: "Split-column browsing, custom add-on pricing, automatic Card vs. Cash Discount display, and multi-card split tenders in one fluid flow.",
      f1_b_head: "Dual Pricing · Auto-Calculated",
      f1_b_body: "Aurora Gel Manicure: Card $68.00 / Cash $65.96 — supports member balance, points, gift cards & 2–3 card splits.",

      f2_badge: "Staff Co-Op",
      f2_title: "Every Tech Empowered, Tips Clear",
      f2_desc: "Auto-binds the signed-in technician, separates personal vs. shared salon tickets, and supports batch co-op add-ons with real-time earnings.",
      f2_pill: "Co-op add-on claimed · Commission & tips updated live",

      f3_badge: "Online Booking",
      f3_title: "Google Maps Direct, Instant Sync",
      f3_desc: "Connect your Google Maps storefront to a zero-download H5 booking flow. Reservations lock 15-minute slots across PC, iPad, and Staff phones instantly.",
      f3_c1: "10:30 Aurora Gel · Chloe",
      f3_c2: "14:00 Camellia Lash · Mia",
      f3_c3: "PC 15-Min Grid Locked",
      f3_c4: "Instant Staff Push Alert",
      f3_open: "Open · 4.9★",
      f3_r1_k: "Selected Service",
      f3_r1_v: "Aurora Cat-Eye Gel · $68",
      f3_r2_k: "Locked Slot",
      f3_r2_v: "Today 14:00 · Chloe",
      f3_r3_k: "Terminal Sync",
      f3_r3_v: "PC / iPad / Staff Live",
      f3_cta: "Try Google Maps H5 Booking",

      f4_badge: "Cloud & Offline",
      f4_title: "Zero Lost Orders, Effortless iCloud",
      f4_desc: "Switches silently to encrypted offline queuing when Wi-Fi drops, auto-syncing with duplicate protection once reconnected. 8 themes roam via Apple iCloud.",
      f4_s1: "Active · Apple iCloud Cross-Device Sync",
      f4_s2: "Offline Queue Shield Active · Zero Loss",

      f5_badge: "CRM & Reports",
      f5_title: "Faster Closing, Smarter Retention",
      f5_desc: "Instant lookup for prepaid balances, points, session packages, refunds & receipt reprints. Split card/cash tips automatically across branches.",
      f5_k1: "1 Sales $3,842",
      f5_k2: "2 Tips $648",
      f5_k3: "3 Cash Out",

      sc_h2: "Every Salon Moment, Covered",
      sc_sub: "Weekend checkout rushes, multi-tech co-op tickets, dimly lit spa suites, map discovery, or multi-branch oversight — always smooth.",

      eco_h2: "Plug-and-Play Hardware, Open Ecosystem",
      eco_desc: "No proprietary lock-in. Run on the iPads, iPhones, PCs, payment terminals, and wireless thermal printers your salon already trusts.",
      eco_t1: "iPad POS",
      eco_t2: "iPhone Store",
      eco_t3: "Staff App",
      eco_t4: "PC Counter",
      eco_t5: "Apple iCloud",
      eco_t6: "Google Maps",
      eco_t7: "PAX Direct",
      eco_t8: "Offline Guard",
      eco_t9: "Thermal Print",
      eco_t10: "AirPrint",
      eco_t11: "Cash Drawer",
      eco_t12: "Gift & VIP",
      eco_t13: "Tip Reports",
      eco_t14: "EN / 中文",

      dl_h2: "Experience Beauty Salon POS Today",
      dl_sub: "Book a 15-minute live 1-on-1 walkthrough and enjoy complimentary menu & member onboarding.",
      ft_login: "POS Login",
      ft_line2: "Beauty Salon POS (pos-salon.com) · English / 简体中文 · iPhone / iPad / Mac / Windows",

      mod_get_demo: "Request Install Link & Demo",
      mod_comp_1: "Beauty Salon POS · pos-salon.com",
      mod_comp_2: "Unified store account · Millisecond cloud sync",
      app_store_t: "iPad / iPhone Store App",
      app_store_s: "4-Column POS · Offline Guard · Multi-Store",
      app_store_c: "iOS 15+ · Native for iPhone & iPad",
      app_staff_t: "iPhone Staff App",
      app_staff_s: "Fast Tickets · Co-Op Add-Ons · Live Earnings",
      app_staff_c: "iOS 15+ · Dedicated Technician Workspace",

      dm_title: "Book a Free 1-on-1 Live Demo",
      dm_sub: "We'll prepare a tailored salon sandbox within 1 business day and help migrate your menu.",
      dm_name_l: "Your Name *",
      dm_name_p: "e.g. Sophia Chen",
      dm_phone_l: "Phone Number *",
      dm_phone_p: "(888) 666-8888",
      dm_salon_l: "Salon Name",
      dm_salon_p: "e.g. Lumina Nail & Spa",
      dm_scale_l: "Team Size",
      dm_s1: "1–5 Techs",
      dm_s2: "6–15 Techs",
      dm_s3: "15+ Techs",
      dm_s4: "Multi-Store",
      dm_note_l: "Focus Areas (Optional)",
      dm_note_p: "e.g. Dual pricing, PAX terminal, Google Maps booking",
      dm_submit: "Schedule Live Demo",
      dm_submit_done: "✓ Demo Requested · Submit Another",
      dm_err: "Please enter your name and phone number so our specialist can reach you.",
      dm_phone_err: "Please enter a complete 10-digit North American phone number, e.g. (888) 666-8888.",
      dm_ok: (n, s) => `Request received! Thank you, ${n} — we'll reach out within 1 business day to demo ${s}.`,

      bk_title: "Google Maps · H5 Online Booking",
      bk_srv_l: "Select Service",
      bk_srv0: "Aurora Cat-Eye Gel · $68",
      bk_srv1: "Camellia Lash Set · $118",
      bk_srv2: "Mani-Pedi Spa Duo · $138",
      bk_time_l: "Today's Slots",
      bk_tech_l: "Technician",
      bk_name_l: "Guest Name *",
      bk_name_p: "e.g. Olivia",
      bk_phone_l: "Mobile (Reminders) *",
      bk_submit: "Confirm & Sync to Store Live",
      bk_submit_done: "✓ Booking Synced · Book Again",
      bk_err: "Please enter a guest name and mobile number to preview live sync.",
      bk_phone_err: "Please enter a complete 10-digit mobile number in (888) 666-8888 format.",
      bk_ok: (n, srv, time, tech) => `Synced! Reserved today at ${time} · ${srv} with ${tech} for ${n} across PC, iPad & Staff App.`
    }
  };

  /* ------------------------------------------------------------------------
     2. Liquid Glass Capsule Header, Auto-Fallback Detection & ScrollSpy
     ------------------------------------------------------------------------ */
  function initLiquidGlassOptics() {
    const ua = navigator.userAgent || "";
    const isChromium = (Boolean(window.chrome) || /Chrome|Chromium|Edg\//.test(ua)) && !/Firefox|FxiOS/.test(ua);
    const isCoarseTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    const supportsBackdrop = window.CSS && CSS.supports && CSS.supports("backdrop-filter", "blur(2px)");
    // Enable SVG Liquid Glass clarity on desktop Chromium; other browsers fall back cleanly to frosted glass
    if (isChromium && !isCoarseTouch && supportsBackdrop) {
      document.documentElement.classList.add("lg-svg-optics");
    }
  }
  initLiquidGlassOptics();

  const cfHeader = document.getElementById("cfHeader");
  const cfHeaderInner = document.getElementById("cfHeaderInner");
  const cfDesktopNav = document.getElementById("cfDesktopNav");
  const cfNavLens = document.getElementById("cfNavLens");
  const navTabs = Array.from(document.querySelectorAll("[data-nav-sec]"));
  const sections = ["overview", "features", "scenarios", "ecosystem"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (cfHeaderInner && !prefersReducedMotion) {
    cfHeaderInner.addEventListener("pointermove", (e) => {
      const r = cfHeaderInner.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const mx = (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%";
      const my = (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%";
      cfHeaderInner.style.setProperty("--lg-mx", mx);
      cfHeaderInner.style.setProperty("--lg-my", my);
    });
  }

  let hoveredNavTab = null;
  function syncNavLens() {
    if (!cfDesktopNav || !cfNavLens) return;
    cfDesktopNav.classList.add("has-lens");
    const target = hoveredNavTab || cfDesktopNav.querySelector("[data-nav-sec].active") || navTabs[0];
    if (!target) return;
    const cRect = cfDesktopNav.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    if (tRect.width < 4 || cRect.width < 4) return;
    cfNavLens.style.width = `${tRect.width.toFixed(1)}px`;
    cfNavLens.style.transform = `translate3d(${(tRect.left - cRect.left).toFixed(1)}px, -50%, 0)`;
    cfNavLens.style.transition = cfNavLens.classList.contains("is-ready")
      ? "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), width 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease"
      : "opacity 0.25s ease";
    cfNavLens.classList.add("is-ready");
  }

  if (cfDesktopNav) {
    navTabs.forEach((tab) => {
      tab.addEventListener("mouseenter", () => { hoveredNavTab = tab; syncNavLens(); });
    });
    cfDesktopNav.addEventListener("mouseleave", () => { hoveredNavTab = null; syncNavLens(); });
  }

  let lastScrolled = false;
  function updateHeaderState() {
    const sy = window.scrollY || window.pageYOffset;
    const scrolled = sy > 24;
    if (cfHeader) cfHeader.classList.toggle("is-scrolled", scrolled);

    let activeId = "overview";
    const probe = window.innerHeight * 0.35;
    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= probe && r.bottom >= 80) activeId = sec.id;
    }
    navTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.navSec === activeId);
    });
    if (scrolled !== lastScrolled) {
      lastScrolled = scrolled;
      setTimeout(syncNavLens, 480);
    }
    syncNavLens();
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  window.addEventListener("resize", syncNavLens, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     3. Staggered Blur-Rise Kinetic Headline
     ------------------------------------------------------------------------ */
  const hlSlot = document.getElementById("cfHlSlot");
  let hlIndex = 0;
  let hlTimer = null;

  function makeWordNode(text) {
    const wrap = document.createElement("span");
    wrap.className = "cf-hl-word";
    wrap.dataset.live = "false";
    Array.from(text).forEach((ch, idx) => {
      const span = document.createElement("span");
      span.className = "cf-hl-char";
      span.textContent = ch;
      span.style.transitionDelay = `${idx * 34}ms`;
      wrap.appendChild(span);
    });
    return wrap;
  }

  function showHeadlinePhrase(idx, instant = false) {
    if (!hlSlot) return;
    const phrases = I18N[currentLang].hero_phrases;
    hlIndex = idx % phrases.length;
    const nextText = phrases[hlIndex];

    const oldWords = Array.from(hlSlot.querySelectorAll(".cf-hl-word"));
    const nextWord = makeWordNode(nextText);
    hlSlot.appendChild(nextWord);

    const measuredW = nextWord.getBoundingClientRect().width;
    if (measuredW > 0) hlSlot.style.width = `${Math.ceil(measuredW)}px`;

    if (instant || prefersReducedMotion) {
      oldWords.forEach((w) => w.remove());
      nextWord.dataset.live = "true";
      return;
    }

    oldWords.forEach((w) => {
      w.dataset.exit = "true";
      setTimeout(() => w.remove(), 750);
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        nextWord.dataset.live = "true";
      });
    });
  }

  function restartHeadlineCycle() {
    clearInterval(hlTimer);
    showHeadlinePhrase(0, true);
    if (!prefersReducedMotion) {
      hlTimer = setInterval(() => showHeadlinePhrase(hlIndex + 1, false), 3200);
    }
  }

  /* ------------------------------------------------------------------------
     4. 3D 4-Lobe Fluttering Butterfly + Drifting Sparkle Particle Canvas
     ------------------------------------------------------------------------ */
  const wingLF = document.getElementById("wingLF");
  const wingRF = document.getElementById("wingRF");
  const wingLH = document.getElementById("wingLH");
  const wingRH = document.getElementById("wingRH");
  const particleCanvas = document.getElementById("cfParticles");

  if (!prefersReducedMotion && wingLF && wingRF && wingLH && wingRH) {
    const t0 = performance.now();
    function animateWings(now) {
      const t = (now - t0) * 0.001;
      // Organic slow breath + double-beat wing flutter
      const foreAngle = 14 + Math.sin(t * 2.1) * 16 + Math.sin(t * 4.2) * 3.5;
      const hindAngle = 10 + Math.sin(t * 2.1 - 0.38) * 12;
      const zTilt = Math.sin(t * 1.4) * 1.6;

      wingLF.style.transform = `rotateY(${foreAngle.toFixed(2)}deg) rotateZ(${zTilt.toFixed(2)}deg)`;
      wingRF.style.transform = `rotateY(${(-foreAngle).toFixed(2)}deg) rotateZ(${(-zTilt).toFixed(2)}deg)`;
      wingLH.style.transform = `rotateY(${hindAngle.toFixed(2)}deg) rotateZ(${(zTilt * 0.7).toFixed(2)}deg)`;
      wingRH.style.transform = `rotateY(${(-hindAngle).toFixed(2)}deg) rotateZ(${(-zTilt * 0.7).toFixed(2)}deg)`;
      requestAnimationFrame(animateWings);
    }
    requestAnimationFrame(animateWings);
  }

  if (!prefersReducedMotion && particleCanvas) {
    const ctx = particleCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 720, H = 680;
    particleCanvas.width = W * dpr;
    particleCanvas.height = H * dpr;
    if (ctx) {
      ctx.scale(dpr, dpr);
      const colors = [
        "rgba(118, 194, 255, ",
        "rgba(76, 130, 232, ",
        "rgba(206, 98, 76, ",
        "rgba(232, 146, 118, ",
        "rgba(162, 224, 255, "
      ];
      const dots = Array.from({ length: 58 }, () => ({
        x: W * (0.22 + Math.random() * 0.56),
        y: H * (0.2 + Math.random() * 0.6),
        r: 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.14 - Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));

      function drawParticles(now) {
        ctx.clearRect(0, 0, W, H);
        const t = now * 0.0014;
        for (const p of dots) {
          p.x += p.vx + Math.sin(t + p.phase) * 0.16;
          p.y += p.vy;
          if (p.y < H * 0.08 || p.x < W * 0.08 || p.x > W * 0.92) {
            p.x = W * (0.28 + Math.random() * 0.44);
            p.y = H * (0.36 + Math.random() * 0.36);
          }
          const alpha = (0.28 + 0.52 * (0.5 + 0.5 * Math.sin(t * 1.8 + p.phase))).toFixed(2);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color + alpha + ")";
          ctx.fill();
        }
        requestAnimationFrame(drawParticles);
      }
      requestAnimationFrame(drawParticles);
    }
  }

  /* ------------------------------------------------------------------------
     5. Interactive Hero Showcase Reel + Bilingual Female Voiceover Engine
     ------------------------------------------------------------------------ */
  const reelSlides = Array.from(document.querySelectorAll("[data-reel]"));
  const reelStepBtns = Array.from(document.querySelectorAll("[data-reel-go]"));
  const reelToggleBtn = document.getElementById("cfReelToggle");
  const pauseSvg = document.getElementById("cfPauseSvg");
  const playSvg = document.getElementById("cfPlaySvg");
  const voiceToggleBtn = document.getElementById("cfVoiceToggle");
  const volOnSvg = document.getElementById("cfVolOnSvg");
  const volOffSvg = document.getElementById("cfVolOffSvg");
  const loopToggleBtn = document.getElementById("cfLoopToggle");
  const voicePromptBtn = document.getElementById("cfVoicePrompt");
  const timeTextEl = document.getElementById("cfTimeText");
  const trackEl = document.getElementById("cfReelTrack");
  const trackTicksEl = document.getElementById("cfTrackTicks");
  const trackFillEl = document.getElementById("cfTrackFill");
  const trackDotEl = document.getElementById("cfTrackDot");

  const REEL_TRACKS = {
    zh: [
      { src: "./assets/audio/reel-zh-0.mp3", dur: 14.18 },
      { src: "./assets/audio/reel-zh-1.mp3", dur: 13.03 },
      { src: "./assets/audio/reel-zh-2.mp3", dur: 13.49 },
      { src: "./assets/audio/reel-zh-3.mp3", dur: 13.70 }
    ],
    en: [
      { src: "./assets/audio/reel-en-0.mp3", dur: 11.81 },
      { src: "./assets/audio/reel-en-1.mp3", dur: 12.60 },
      { src: "./assets/audio/reel-en-2.mp3", dur: 12.79 },
      { src: "./assets/audio/reel-en-3.mp3", dur: 14.42 }
    ]
  };

  const reelAudio = document.getElementById("cfReelAudio") || new Audio();
  reelAudio.preload = "auto";
  reelAudio.playsInline = true;
  reelAudio.autoplay = true;

  let reelPlaying = true;
  let reelLoop = true;
  let voiceMuted = false;
  let voiceUnlocked = false;
  let autoplayBlocked = false;
  let reelIdx = 0;
  let slideElapsed = 0;
  let loadedLang = "zh";
  let loadedIdx = 0;
  let lastReelTs = performance.now();
  let lastAdvanceTs = 0;
  let playReqId = 0;

  function getActiveTracks() {
    return REEL_TRACKS[currentLang] || REEL_TRACKS.zh;
  }

  function getTotalDuration() {
    return getActiveTracks().reduce((sum, t) => sum + t.dur, 0);
  }

  function getSegmentStart(idx) {
    const tracks = getActiveTracks();
    let sum = 0;
    for (let i = 0; i < idx && i < tracks.length; i++) sum += tracks[i].dur;
    return sum;
  }

  function formatSec(s) {
    const clamped = Math.max(0, Math.floor(s));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function renderTrackTicks() {
    if (!trackTicksEl) return;
    const tracks = getActiveTracks();
    const total = getTotalDuration();
    trackTicksEl.innerHTML = "";
    let acc = 0;
    for (let i = 0; i < tracks.length - 1; i++) {
      acc += tracks[i].dur;
      const tick = document.createElement("span");
      tick.className = "cf-track-tick";
      tick.style.left = `${((acc / total) * 100).toFixed(2)}%`;
      trackTicksEl.appendChild(tick);
    }
  }

  function syncControlTooltips() {
    const dict = I18N[currentLang];
    if (reelToggleBtn) reelToggleBtn.title = dict.reel_play_tip;
    if (voiceToggleBtn) {
      voiceToggleBtn.title = voiceMuted ? dict.reel_voice_off_tip : dict.reel_voice_on_tip;
      voiceToggleBtn.setAttribute("aria-pressed", String(!voiceMuted));
      voiceToggleBtn.classList.toggle("is-muted", voiceMuted);
      voiceToggleBtn.classList.toggle("is-speaking", reelPlaying && !voiceMuted && voiceUnlocked && !reelAudio.paused);
    }
    if (volOnSvg) volOnSvg.style.display = voiceMuted ? "none" : "block";
    if (volOffSvg) volOffSvg.style.display = voiceMuted ? "block" : "none";
    if (loopToggleBtn) {
      loopToggleBtn.title = reelLoop ? dict.reel_loop_on_tip : dict.reel_loop_off_tip;
      loopToggleBtn.setAttribute("aria-pressed", String(reelLoop));
      loopToggleBtn.classList.toggle("is-active", reelLoop);
    }
    if (voicePromptBtn) {
      voicePromptBtn.classList.toggle("show", !voiceMuted && autoplayBlocked && !voiceUnlocked);
    }
  }

  function renderReelUI() {
    const tracks = getActiveTracks();
    const total = getTotalDuration();
    const segDur = tracks[reelIdx] ? tracks[reelIdx].dur : 12;
    const clampedSlide = Math.min(segDur, Math.max(0, slideElapsed));
    const totalElapsed = Math.min(total, getSegmentStart(reelIdx) + clampedSlide);
    const pct = total > 0 ? Math.min(100, Math.max(0, (totalElapsed / total) * 100)) : 0;

    reelSlides.forEach((s, i) => s.classList.toggle("active", i === reelIdx));
    reelStepBtns.forEach((b, i) => b.classList.toggle("active", i === reelIdx));
    if (trackFillEl) trackFillEl.style.width = `${pct.toFixed(2)}%`;
    if (trackDotEl) trackDotEl.style.left = `${pct.toFixed(2)}%`;
    if (trackEl) trackEl.setAttribute("aria-valuenow", String(Math.round(pct)));
    if (timeTextEl) timeTextEl.textContent = `${formatSec(totalElapsed)} / ${formatSec(total)}`;
    if (pauseSvg) pauseSvg.style.display = reelPlaying ? "block" : "none";
    if (playSvg) playSvg.style.display = reelPlaying ? "none" : "block";
    syncControlTooltips();
  }

  function loadSlideAudio(idx, seekSec, autoPlay) {
    const tracks = getActiveTracks();
    const track = tracks[idx];
    if (!track) return;

    const reqId = ++playReqId;
    const needSrcSwap = loadedLang !== currentLang || loadedIdx !== idx;
    if (needSrcSwap) {
      reelAudio.pause();
      reelAudio.src = track.src;
      loadedLang = currentLang;
      loadedIdx = idx;
      reelAudio.load();
    }

    const applySeekAndPlay = () => {
      if (reqId !== playReqId) return;
      const target = Math.max(0, Math.min(seekSec, (Number.isFinite(reelAudio.duration) && reelAudio.duration > 0) ? reelAudio.duration - 0.05 : track.dur - 0.05));
      try {
        if (Math.abs((reelAudio.currentTime || 0) - target) > 0.15 || needSrcSwap) {
          reelAudio.currentTime = target;
        }
      } catch (_) {}

      if (autoPlay && reelPlaying && !voiceMuted) {
        const playPromise = reelAudio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.then(() => {
            if (reqId !== playReqId) return;
            voiceUnlocked = true;
            autoplayBlocked = false;
            unbindAutoplayUnlock();
            syncControlTooltips();
          }).catch((err) => {
            if (reqId !== playReqId) return;
            if (!err || err.name === "NotAllowedError") {
              voiceUnlocked = false;
              autoplayBlocked = true;
              bindAutoplayUnlock();
            }
            syncControlTooltips();
          });
        } else {
          voiceUnlocked = true;
          autoplayBlocked = false;
          unbindAutoplayUnlock();
          syncControlTooltips();
        }
      } else {
        reelAudio.pause();
        syncControlTooltips();
      }
    };

    if (needSrcSwap && seekSec > 0.05 && reelAudio.readyState < 1) {
      reelAudio.addEventListener("loadedmetadata", applySeekAndPlay, { once: true });
    } else {
      applySeekAndPlay();
    }
  }

  let unlockBound = false;
  function handleFirstGestureUnlock(e) {
    if (voiceUnlocked || voiceMuted || !reelPlaying) {
      unbindAutoplayUnlock();
      return;
    }
    // Let explicit mute / pause / prompt buttons handle themselves cleanly
    if (e.target && e.target.closest && e.target.closest("#cfVoiceToggle, #cfReelToggle, #cfVoicePrompt, [data-reel-go], #cfReelTrack")) {
      return;
    }
    loadSlideAudio(reelIdx, slideElapsed, true);
  }

  function bindAutoplayUnlock() {
    if (unlockBound) return;
    unlockBound = true;
    ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
      window.addEventListener(evt, handleFirstGestureUnlock, { capture: true, passive: true });
    });
  }

  function unbindAutoplayUnlock() {
    if (!unlockBound) return;
    unlockBound = false;
    ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
      window.removeEventListener(evt, handleFirstGestureUnlock, { capture: true });
    });
  }

  function advanceToNextSlide() {
    const now = performance.now();
    if (now - lastAdvanceTs < 350) return;
    lastAdvanceTs = now;

    if (reelIdx < reelSlides.length - 1) {
      reelIdx += 1;
      slideElapsed = 0;
      loadSlideAudio(reelIdx, 0, true);
    } else if (reelLoop) {
      reelIdx = 0;
      slideElapsed = 0;
      loadSlideAudio(reelIdx, 0, true);
    } else {
      reelPlaying = false;
      slideElapsed = getActiveTracks()[reelIdx].dur;
      reelAudio.pause();
    }
    lastReelTs = performance.now();
    renderReelUI();
  }

  reelAudio.addEventListener("loadedmetadata", () => {
    const tracks = getActiveTracks();
    if (tracks[reelIdx] && Number.isFinite(reelAudio.duration) && reelAudio.duration > 1) {
      tracks[reelIdx].dur = reelAudio.duration;
      renderTrackTicks();
      renderReelUI();
    }
  });

  reelAudio.addEventListener("ended", () => {
    if (reelPlaying && !voiceMuted) {
      advanceToNextSlide();
    }
  });

  reelAudio.addEventListener("play", () => {
    voiceUnlocked = true;
    autoplayBlocked = false;
    unbindAutoplayUnlock();
    syncControlTooltips();
  });
  reelAudio.addEventListener("pause", syncControlTooltips);

  function jumpToSlide(idx, offsetSec = 0, forcePlay = true) {
    const safeIdx = Math.max(0, Math.min(reelSlides.length - 1, idx));
    reelIdx = safeIdx;
    slideElapsed = Math.max(0, offsetSec);
    if (forcePlay) reelPlaying = true;
    lastReelTs = performance.now();
    loadSlideAudio(reelIdx, slideElapsed, reelPlaying && !voiceMuted);
    renderReelUI();
  }

  function syncReelLanguageChange() {
    renderTrackTicks();
    slideElapsed = 0;
    loadedLang = "";
    loadedIdx = -1;
    lastReelTs = performance.now();
    loadSlideAudio(reelIdx, 0, reelPlaying && !voiceMuted);
    renderReelUI();
  }

  function tickReel(now) {
    const dt = Math.min(0.2, Math.max(0, (now - lastReelTs) * 0.001));
    lastReelTs = now;

    if (reelPlaying) {
      const audioActive = !voiceMuted && voiceUnlocked && !reelAudio.paused && !reelAudio.ended && loadedIdx === reelIdx && loadedLang === currentLang;
      if (audioActive) {
        slideElapsed = reelAudio.currentTime || 0;
        if (Number.isFinite(reelAudio.duration) && reelAudio.duration > 1 && slideElapsed >= reelAudio.duration - 0.05) {
          advanceToNextSlide();
          requestAnimationFrame(tickReel);
          return;
        }
      } else {
        slideElapsed += dt;
        const segDur = getActiveTracks()[reelIdx].dur;
        if (slideElapsed >= segDur) {
          advanceToNextSlide();
          requestAnimationFrame(tickReel);
          return;
        }
      }
      renderReelUI();
    }
    requestAnimationFrame(tickReel);
  }

  if (reelToggleBtn) {
    reelToggleBtn.addEventListener("click", () => {
      if (reelPlaying) {
        reelPlaying = false;
        reelAudio.pause();
      } else {
        const segDur = getActiveTracks()[reelIdx].dur;
        if (reelIdx === reelSlides.length - 1 && slideElapsed >= segDur - 0.1) {
          reelIdx = 0;
          slideElapsed = 0;
        }
        reelPlaying = true;
        lastReelTs = performance.now();
        loadSlideAudio(reelIdx, slideElapsed, !voiceMuted);
      }
      renderReelUI();
    });
  }

  if (voiceToggleBtn) {
    voiceToggleBtn.addEventListener("click", () => {
      if (!voiceMuted && !voiceUnlocked) {
        voiceMuted = false;
        if (!reelPlaying) reelPlaying = true;
        loadSlideAudio(reelIdx, slideElapsed, true);
      } else {
        voiceMuted = !voiceMuted;
        if (voiceMuted) {
          reelAudio.pause();
        } else if (reelPlaying) {
          loadSlideAudio(reelIdx, slideElapsed, true);
        }
      }
      renderReelUI();
    });
  }

  if (voicePromptBtn) {
    voicePromptBtn.addEventListener("click", () => {
      voiceMuted = false;
      if (!reelPlaying) reelPlaying = true;
      loadSlideAudio(reelIdx, slideElapsed, true);
      renderReelUI();
    });
  }

  if (loopToggleBtn) {
    loopToggleBtn.addEventListener("click", () => {
      reelLoop = !reelLoop;
      renderReelUI();
    });
  }

  reelStepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.reelGo || 0);
      jumpToSlide(idx, 0, true);
    });
  });

  if (trackEl) {
    trackEl.addEventListener("click", (e) => {
      const r = trackEl.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const tracks = getActiveTracks();
      const targetTotal = ratio * getTotalDuration();
      let acc = 0;
      let targetIdx = tracks.length - 1;
      let targetOffset = 0;
      for (let i = 0; i < tracks.length; i++) {
        if (targetTotal <= acc + tracks[i].dur || i === tracks.length - 1) {
          targetIdx = i;
          targetOffset = Math.max(0, Math.min(tracks[i].dur - 0.1, targetTotal - acc));
          break;
        }
        acc += tracks[i].dur;
      }
      jumpToSlide(targetIdx, targetOffset, reelPlaying);
    });
  }

  renderTrackTicks();
  renderReelUI();
  if (reelPlaying && !voiceMuted) {
    loadSlideAudio(0, 0, true);
    reelAudio.addEventListener("canplay", () => {
      if (reelPlaying && !voiceMuted && !voiceUnlocked && reelAudio.paused) {
        loadSlideAudio(reelIdx, slideElapsed, true);
      }
    }, { once: true });
  }
  requestAnimationFrame(tickReel);

  /* ------------------------------------------------------------------------
     6. Section 3: 5-Slide 3D Coverflow Scenarios Carousel
     ------------------------------------------------------------------------ */
  const SCENARIOS = [
    {
      img: "./assets/images/salon-studio-counter.jpg",
      tagBg: "rgb(210, 189, 206)",
      zh: { title: "前台高峰不排队", desc: "周末满客同时结账，技师手机已预开好工单，前台刷卡一键收款，现金与多卡拆单秒级完成。", tag: "极速结账" },
      en: { title: "Zero Peak-Hour Bottlenecks", desc: "Staff pre-build tickets at the chair so the front desk collects payment and splits cards in seconds.", tag: "Fast Checkout" }
    },
    {
      img: "./assets/images/cf-scene-coop.jpg",
      tagBg: "rgb(187, 194, 162)",
      zh: { title: "多人协作不漏提成", desc: "手部美甲与足部 SPA 两位技师同步服务，打开全店共享工单一键认领加项，业绩小费精准拆分。", tag: "协作加项" },
      en: { title: "Seamless Co-Op Tickets", desc: "When two technicians serve one guest together, claim co-op add-ons in one tap with instant commission split.", tag: "Team Co-Op" }
    },
    {
      img: "./assets/images/cf-scene-spa.jpg",
      tagBg: "rgb(155, 192, 226)",
      zh: { title: "暗光 SPA 柔和护眼", desc: "傍晚营业或柔和灯光的芳疗护理间，系统随时间自动切换深色护眼模式，夜间收银依然清晰舒适。", tag: "深浅自适应" },
      en: { title: "Evening Spa Dark Mode", desc: "Automatically shifts to a soothing high-contrast dark theme in dimly lit spa suites and evening shifts.", tag: "Auto Theme" }
    },
    {
      img: "./assets/images/hardware-ecosystem.jpg",
      tagBg: "rgb(197, 178, 165)",
      zh: { title: "主流外设即插即用", desc: "无需被天价封闭收银机绑定，PAX 刷卡终端、58/80mm 无线小票机与钱箱接电联网即刻协同。", tag: "外设直连" },
      en: { title: "Plug-and-Play Counter Gear", desc: "Connect PAX card terminals, wireless thermal printers, and automatic cash drawers without vendor lock-in.", tag: "Open Hardware" }
    },
    {
      img: "./assets/images/icloud-security-prism.jpg",
      tagBg: "rgb(210, 189, 206)",
      zh: { title: "断网离线 0 丢单", desc: "门店网络突发波动或临时断网时自动切入本地离线安全暂存，恢复联网防重自动补传云端。", tag: "安全稳健" },
      en: { title: "Offline Continuity Guard", desc: "Keep taking orders even if store Wi-Fi drops — encrypted offline queuing syncs safely when back online.", tag: "Zero Loss" }
    }
  ];

  const scViewport = document.getElementById("cfScenariosViewport");
  const scDots = document.getElementById("cfScenariosDots");
  let scActive = 0;
  let scTimer = null;

  function buildScenarios() {
    if (!scViewport || !scDots) return;
    scViewport.innerHTML = "";
    scDots.innerHTML = "";

    SCENARIOS.forEach((item, idx) => {
      const copy = item[currentLang];
      const card = document.createElement("article");
      card.className = "cf-sc-card";
      card.dataset.scIdx = String(idx);
      card.innerHTML = `
        <div class="cf-sc-copy">
          <div>
            <h3 class="cf-sc-title">${copy.title}</h3>
            <p class="cf-sc-desc">${copy.desc}</p>
          </div>
          <span class="cf-sc-tag" style="background:${item.tagBg};">${copy.tag}</span>
        </div>
        <div class="cf-sc-media">
          <img src="${item.img}" alt="${copy.title}" loading="lazy" />
        </div>
      `;
      card.addEventListener("click", () => {
        if (idx !== scActive) selectScenario(idx, true);
      });
      scViewport.appendChild(card);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "cf-sc-dot";
      dot.setAttribute("aria-label", `Slide ${idx + 1}`);
      dot.addEventListener("click", () => selectScenario(idx, true));
      scDots.appendChild(dot);
    });

    selectScenario(scActive, true);
  }

  function selectScenario(idx, restartAuto = true) {
    const total = SCENARIOS.length;
    scActive = (idx + total) % total;

    const cards = scViewport ? Array.from(scViewport.querySelectorAll(".cf-sc-card")) : [];
    cards.forEach((card, i) => {
      let diff = i - scActive;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      card.classList.remove("is-center", "is-prev", "is-next", "is-hidden-left", "is-hidden-right");
      if (diff === 0) card.classList.add("is-center");
      else if (diff === -1) card.classList.add("is-prev");
      else if (diff === 1) card.classList.add("is-next");
      else if (diff < -1) card.classList.add("is-hidden-left");
      else card.classList.add("is-hidden-right");
    });

    const dots = scDots ? Array.from(scDots.querySelectorAll(".cf-sc-dot")) : [];
    dots.forEach((dot, i) => {
      const isAct = i === scActive;
      dot.classList.toggle("active", isAct);
      dot.innerHTML = isAct ? `<span class="cf-sc-dot-progress"></span>` : "";
    });

    if (restartAuto) {
      clearInterval(scTimer);
      if (!prefersReducedMotion) {
        scTimer = setInterval(() => selectScenario(scActive + 1, true), 4200);
      }
    }
  }

  // Touch swipe on scenarios carousel for H5 mobile
  if (scViewport) {
    let sx = 0;
    scViewport.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    scViewport.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 42) selectScenario(dx < 0 ? scActive + 1 : scActive - 1, true);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((ent) => {
        if (ent.isIntersecting) {
          ent.target.classList.add("is-visible");
        }
      });
    }, { threshold: 0.14 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     8. Mobile Drawer & Interactive Modals (App / Demo / Booking)
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileMenuOpen = document.getElementById("mobileMenuOpen");
  const mobileMenuClose = document.getElementById("mobileMenuClose");
  const appModal = document.getElementById("appModal");
  const demoModal = document.getElementById("demoModal");
  const bookingModal = document.getElementById("bookingModal");

  function setDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    if (mobileMenuOpen) mobileMenuOpen.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (mobileMenuOpen) mobileMenuOpen.addEventListener("click", () => setDrawer(true));
  if (mobileMenuClose) mobileMenuClose.addEventListener("click", () => setDrawer(false));
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a, button[data-open-demo]").forEach((el) => {
      el.addEventListener("click", () => setDrawer(false));
    });
  }

  function closeAllModals() {
    [appModal, demoModal, bookingModal].forEach((m) => {
      if (m) {
        m.classList.remove("open");
        m.setAttribute("aria-hidden", "true");
      }
    });
    document.body.style.overflow = "";
  }

  function openModal(modal) {
    closeAllModals();
    setDrawer(false);
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  let activeAppKind = "store";
  function renderAppModalCopy() {
    const dict = I18N[currentLang];
    const t = document.getElementById("appModalTitle");
    const s = document.getElementById("appModalSub");
    const c = document.getElementById("appModalCompat");
    if (activeAppKind === "staff") {
      if (t) t.textContent = dict.app_staff_t;
      if (s) s.textContent = dict.app_staff_s;
      if (c) c.textContent = dict.app_staff_c;
    } else {
      if (t) t.textContent = dict.app_store_t;
      if (s) s.textContent = dict.app_store_s;
      if (c) c.textContent = dict.app_store_c;
    }
  }

  document.querySelectorAll("[data-open-app]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeAppKind = btn.dataset.openApp || "store";
      renderAppModalCopy();
      openModal(appModal);
    });
  });

  document.querySelectorAll("[data-open-demo]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (btn.tagName === "A") e.preventDefault();
      openModal(demoModal);
    });
  });

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(bookingModal));
  });

  const appModalDemoBtn = document.getElementById("appModalDemoBtn");
  if (appModalDemoBtn) {
    appModalDemoBtn.addEventListener("click", () => openModal(demoModal));
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  [appModal, demoModal, bookingModal].forEach((m) => {
    if (m) m.addEventListener("click", (e) => { if (e.target === m) closeAllModals(); });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      setDrawer(false);
    }
  });

  // Strict North American Phone Input Formatter: (888) 666-8888
  function extractUSDigits(raw) {
    let d = String(raw || "").replace(/\D/g, "");
    if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
    return d.slice(0, 10);
  }

  function formatUSPhone(raw) {
    const d = extractUSDigits(raw);
    if (!d) return "";
    if (d.length < 3) return `(${d}`;
    if (d.length === 3) return `(${d})`;
    if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
    return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  }

  function bindUSPhoneMask(inputEl, onEdit) {
    if (!inputEl) return;
    let prevValue = inputEl.value || "";
    inputEl.addEventListener("input", () => {
      const curRaw = inputEl.value;
      let digits = extractUSDigits(curRaw);
      const prevDigits = extractUSDigits(prevValue);
      // Handle backspace deleting a trailing formatting character like ")" or ") " or "-"
      if (curRaw.length < prevValue.length && digits === prevDigits && digits.length > 0) {
        digits = digits.slice(0, -1);
      }
      const formatted = formatUSPhone(digits);
      inputEl.value = formatted;
      prevValue = formatted;
      if (typeof onEdit === "function") onEdit();
    });
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && inputEl.selectionStart === inputEl.value.length && inputEl.selectionEnd === inputEl.value.length) {
        const val = inputEl.value;
        if (val.endsWith(")") || val.endsWith(") ") || val.endsWith("-")) {
          e.preventDefault();
          const digits = extractUSDigits(val).slice(0, -1);
          const formatted = formatUSPhone(digits);
          inputEl.value = formatted;
          prevValue = formatted;
          if (typeof onEdit === "function") onEdit();
        }
      }
    });
  }

  // Demo Form Logic
  const demoState = { submitted: false };
  const scalePills = Array.from(document.querySelectorAll("#cfScalePills .cf-scale-pill"));
  const demoForm = document.getElementById("cfDemoForm");
  const demoFeedback = document.getElementById("demoFeedback");
  const demoNameInput = document.getElementById("dName");
  const demoPhoneInput = document.getElementById("dPhone");
  const demoSubmitBtn = document.getElementById("demoSubmitBtn");
  const demoSubmitWrap = document.getElementById("demoSubmitWrap");

  function setDemoSubmitState(submitted) {
    demoState.submitted = submitted;
    if (demoSubmitBtn) {
      demoSubmitBtn.classList.toggle("is-booked", submitted);
      demoSubmitBtn.textContent = submitted ? I18N[currentLang].dm_submit_done : I18N[currentLang].dm_submit;
    }
    if (demoSubmitWrap) demoSubmitWrap.classList.toggle("is-booked-wrap", submitted);
  }

  function resetDemoInteractiveState(clearFeedback = false) {
    setDemoSubmitState(false);
    if (clearFeedback && demoFeedback) {
      demoFeedback.className = "cf-form-feedback";
      demoFeedback.textContent = "";
    }
  }

  bindUSPhoneMask(demoPhoneInput, () => { if (demoState.submitted) setDemoSubmitState(false); });
  if (demoNameInput) {
    demoNameInput.addEventListener("input", () => { if (demoState.submitted) setDemoSubmitState(false); });
  }

  scalePills.forEach((p) => {
    p.addEventListener("click", () => {
      scalePills.forEach((b) => b.classList.remove("active"));
      p.classList.add("active");
      if (demoState.submitted) setDemoSubmitState(false);
    });
  });

  document.querySelectorAll("[data-open-demo]").forEach((btn) => {
    btn.addEventListener("click", () => resetDemoInteractiveState(true));
  });

  if (demoForm && demoFeedback) {
    demoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (demoState.submitted) {
        demoForm.reset();
        resetDemoInteractiveState(true);
        if (demoNameInput) demoNameInput.focus();
        return;
      }
      const name = (demoNameInput ? demoNameInput.value : "").trim();
      const phoneDigits = extractUSDigits(demoPhoneInput ? demoPhoneInput.value : "");
      const salon = (document.getElementById("dSalon").value || "").trim() || (currentLang === "zh" ? "您的沙龙" : "your salon");
      if (!name || !phoneDigits) {
        demoFeedback.className = "cf-form-feedback show err";
        demoFeedback.textContent = I18N[currentLang].dm_err;
        return;
      }
      if (phoneDigits.length !== 10) {
        demoFeedback.className = "cf-form-feedback show err";
        demoFeedback.textContent = I18N[currentLang].dm_phone_err;
        if (demoPhoneInput) demoPhoneInput.focus();
        return;
      }
      if (demoPhoneInput) demoPhoneInput.value = formatUSPhone(phoneDigits);
      demoFeedback.className = "cf-form-feedback show ok";
      demoFeedback.textContent = I18N[currentLang].dm_ok(name, salon);
      setDemoSubmitState(true);
    });
  }

  // Online Booking Form Logic
  const bkState = { srvIdx: 0, time: "14:00", tech: "Chloe", booked: false };
  const bookingForm = document.getElementById("cfBookingForm");
  const bookingFeedback = document.getElementById("bookingFeedback");
  const bkSubmitBtn = document.getElementById("bkSubmitBtn");
  const bkSubmitWrap = document.getElementById("bkSubmitWrap");
  const bkNameInput = document.getElementById("bName");
  const bkPhoneInput = document.getElementById("bPhone");

  function setBookingSubmitState(booked) {
    bkState.booked = booked;
    if (bkSubmitBtn) {
      bkSubmitBtn.classList.toggle("is-booked", booked);
      bkSubmitBtn.textContent = booked ? I18N[currentLang].bk_submit_done : I18N[currentLang].bk_submit;
    }
    if (bkSubmitWrap) bkSubmitWrap.classList.toggle("is-booked-wrap", booked);
  }

  function resetBookingInteractiveState(clearFeedback = false) {
    setBookingSubmitState(false);
    if (clearFeedback && bookingFeedback) {
      bookingFeedback.className = "cf-form-feedback";
      bookingFeedback.textContent = "";
    }
  }

  bindUSPhoneMask(bkPhoneInput, () => { if (bkState.booked) setBookingSubmitState(false); });
  if (bkNameInput) {
    bkNameInput.addEventListener("input", () => { if (bkState.booked) setBookingSubmitState(false); });
  }

  function bindChipGroup(containerId, cb) {
    const btns = Array.from(document.querySelectorAll(`#${containerId} .cf-bk-chip`));
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        cb(btn);
        if (bkState.booked) setBookingSubmitState(false);
      });
    });
  }
  bindChipGroup("bkSrvRow", (b) => { bkState.srvIdx = Number(b.dataset.srv || 0); });
  bindChipGroup("bkTimeRow", (b) => { bkState.time = b.dataset.time || "14:00"; });
  bindChipGroup("bkTechRow", (b) => { bkState.tech = b.dataset.tech || "Chloe"; });

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", () => {
      resetBookingInteractiveState(true);
    });
  });

  if (bookingForm && bookingFeedback) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (bkState.booked) {
        bookingForm.reset();
        resetBookingInteractiveState(true);
        if (bkNameInput) bkNameInput.focus();
        return;
      }
      const name = (bkNameInput ? bkNameInput.value : "").trim();
      const phoneDigits = extractUSDigits(bkPhoneInput ? bkPhoneInput.value : "");
      if (!name || !phoneDigits) {
        bookingFeedback.className = "cf-form-feedback show err";
        bookingFeedback.textContent = I18N[currentLang].bk_err;
        return;
      }
      if (phoneDigits.length !== 10) {
        bookingFeedback.className = "cf-form-feedback show err";
        bookingFeedback.textContent = I18N[currentLang].bk_phone_err;
        if (bkPhoneInput) bkPhoneInput.focus();
        return;
      }
      if (bkPhoneInput) bkPhoneInput.value = formatUSPhone(phoneDigits);
      const srvText = I18N[currentLang][`bk_srv${bkState.srvIdx}`] || "";
      bookingFeedback.className = "cf-form-feedback show ok";
      bookingFeedback.textContent = I18N[currentLang].bk_ok(name, srvText, bkState.time, bkState.tech);
      setBookingSubmitState(true);
    });
  }

  /* ------------------------------------------------------------------------
     9. Full Bilingual Engine (CN / EN)
     ------------------------------------------------------------------------ */
  const langToggleBtn = document.getElementById("langToggle");
  const langToggleMobileBtn = document.getElementById("langToggleMobile");
  const headlineComma = document.getElementById("cfHeadlineComma");

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = dict.page_title;
    const langLabel = lang === "zh" ? "EN / 中" : "中 / EN";
    if (langToggleBtn) langToggleBtn.textContent = langLabel;
    if (langToggleMobileBtn) langToggleMobileBtn.textContent = langLabel;
    if (headlineComma) headlineComma.textContent = lang === "zh" ? "，" : ",";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (typeof dict[k] === "string") el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (typeof dict[k] === "string") el.setAttribute("placeholder", dict[k]);
    });

    renderAppModalCopy();
    setDemoSubmitState(demoState.submitted);
    setBookingSubmitState(bkState.booked);
    syncReelLanguageChange();
    buildScenarios();
    restartHeadlineCycle();
    setTimeout(syncNavLens, 60);
  }

  [langToggleBtn, langToggleMobileBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => {
        applyLanguage(currentLang === "zh" ? "en" : "zh");
      });
    }
  });

  // Initial Boot
  buildScenarios();
  restartHeadlineCycle();
})();
