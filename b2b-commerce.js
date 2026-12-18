(function () {
  "use strict";

  let lang = "ar";
  const T = {
    ar: {
      roi_days: "يوم",
      roi_recalc: "إعادة الحساب",
      roi_na: "غير متاح (لا يوجد توفير)",
      formula: "المعادلة: الطواقم × التصاريح المرفوضة لكل طاقم × ساعات الوقوف × تكلفة الساعة = تكلفة الوقوف الشهرية؛ التوفير = التكلفة × نسبة التفادي المفترضة."
    },
    en: {
      brand_sub: "Track 2 · B2B Commerce, Marketing & Sales",
      nav_home: "Main Platform",
      nav_roi: "ROI Calculator",
      nav_pricing: "Pricing",
      nav_deliver: "What You Get",
      nav_faq: "FAQ",
      nav_cta: "Request B2B Invoice",
      track_chip: "Track 2 of 2 · B2B Commercial Sales · Buy & Deploy Today",
      hero_eyebrow: "WPR NEXORA · WPR ReadyPack v1.1 for EPC Contractors & Industrial Maintenance",
      hero_title: "Stop Losing Crew Hours to Avoidable Work-Permit Rejections",
      hero_lead: "A bilingual (AR/EN) readiness kit that checks permit completeness and gas readings before you reach the permit issuer, works offline on field devices, and includes GCC forms and 5-language worker cards. One-time payment, no monthly subscription, instant digital delivery.",
      cta_paypal: "Buy Now via PayPal (USD)",
      cta_invoice: "Request Wise (USD) / SNB (SAR) Invoice",
      cta_roi: "Estimate Savings for Your Site",
      hero_gov: "Independence & governance notice: WPR NEXORA is an independent pre-permit readiness and safety-support tool. It claims no official endorsement from Saudi Aramco or SABIC, grants no WPR/AGT certification, and never replaces calibrated gas detectors or the approved permit procedures at the client's site.",
      snap_kicker: "Why Contractors Buy",
      snap_title: "Pre-Permit Readiness in 10 Minutes",
      snap_1: "Deterministic fail-closed check rejects missing, non-numeric or out-of-range readings — 52/52 safety tests passed.",
      snap_2: "Works 100% offline with no IT-system integration.",
      snap_3: "Briefings and worker relief cards in Arabic, English, Urdu, Hindi and Tagalog.",
      snap_4: "Zero cost to the worker — purchased by the company only.",
      snap_5: "Three payment channels: instant PayPal (USD), Wise invoice (USD), or SNB invoice (SAR).",
      roi_kicker: "01 · Standby-Cost & ROI Calculator",
      roi_title: "B2B ROI Calculator: What Do Permit Rejections and Crew Standby Cost You Each Month?",
      roi_sub: "Enter your site figures to estimate monthly and annual standby cost, and compare it with the $495 Pro Contractor Pack or the $1,195 Enterprise license.",
      roi_crews: "Number of crews on site",
      roi_rej: "Average rejected permits per crew per month",
      roi_hours: "Average standby hours per rejected permit",
      roi_cost: "Crew standby cost per hour (USD)",
      roi_red: "Assumed share of avoidable rejections prevented (%)",
      roi_monthly_loss: "Estimated monthly standby cost",
      roi_annual_loss: "Estimated annual standby cost",
      roi_monthly_save: "Estimated monthly savings",
      roi_annual_save: "Estimated annual savings",
      roi_payback_pro: "$495 (Pro) paid back in",
      roi_payback_ent: "$1,195 (Enterprise) paid back in",
      roi_note: "Illustrative estimator based only on the values you enter and an assumed prevention rate you adjust yourself; it is not a promise of results or measured data. Actual rejection rates and standby hours are measured at your site.",
      roi_buy: "Buy Pro via PayPal ($495)",
      req_b2b: "Request Wise / SNB Invoice",
      roi_days: "days",
      roi_recalc: "Recalculate",
      roi_na: "N/A (no savings)",
      formula: "Formula: crews × rejected permits per crew × standby hours × hourly cost = monthly standby cost; savings = cost × assumed prevention rate.",
      price_kicker: "02 · Commercial Packages",
      price_title: "Three Clear Packages — One-Time Payment, No Recurring Subscription",
      price_sub: "Prices in US dollars (USD); SAR equivalent at the fixed 3.75 rate.",
      s_sar: "≈ 731 SAR · single site / single crew",
      s_1: "Master PTW register (7 sheets, AR/EN)",
      s_2: "Fail-closed gas-test register (v1.1)",
      s_3: "Offline field app",
      s_4: "5-language worker relief cards",
      buy_paypal_s: "Instant PayPal Checkout ($195)",
      p_sar: "≈ 1,856 SAR · multi-crew",
      p_1: "Everything in Starter Pack + multi-team license",
      p_2: "Deterministic safety validator (Python + JavaScript + tests)",
      p_3: "All five GCC field forms (HTML + Excel)",
      p_4: "14-day field rollout guide for HSE teams",
      buy_paypal_p: "Instant PayPal Checkout ($495)",
      e_sar: "≈ 4,481 SAR · multi-site",
      e_1: "Everything in Pro Pack with unlimited license for affiliated sites",
      e_2: "30-day enterprise rollout SOP",
      e_3: "Customization and WPR/HSE team training pack",
      e_4: "Priority corporate purchase-order invoicing (PO / Wise / SNB)",
      buy_paypal_e: "Instant PayPal Checkout ($1,195)",
      pay_title: "Three B2B Payment Channels",
      pay_sub: "No IBAN or bank account numbers are shown in public code — transfer details are issued exclusively on the approved official invoice.",
      pay_c1: "Instant electronic payment for standard packages via the official checkout link.",
      pay_btn: "Open PayPal",
      pay_c2: "International USD wire via an official B2B invoice for regional and global companies.",
      req_wise: "Request Wise Invoice",
      pay_c3: "Local SAR transfer via an official purchase-order invoice for companies in the Kingdom.",
      req_snb: "Request SNB Invoice",
      del_kicker: "03 · What Your Site Receives",
      del_title: "What Your Site Gets Within 10 Minutes of Delivery",
      d1_h: "7-Sheet Excel Register",
      d1_p: "A bilingual master permit register plus the deterministic gas-test register that rejects missing or illogical values.",
      d2_h: "5 GCC Readiness Forms",
      d2_p: "Confined space, hot work, excavation, lockout/tagout and SIMOPS — ready to print and fill.",
      d2_l: "Preview forms →",
      d3_h: "Offline Field App",
      d3_p: "Runs in the mobile browser with no installation or server, with large glove-friendly buttons.",
      d3_l: "Open the app →",
      d4_h: "5-Language Worker Relief Cards",
      d4_p: "3-minute briefing, heat stress, hydration and Stop-Work Authority — in Arabic, English, Urdu, Hindi and Tagalog.",
      d4_l: "View cards →",
      faq_kicker: "04 · Buyer FAQ & Procurement Assurance",
      faq_title: "Clear Answers Before You Issue a Purchase Order",
      q1: "Is there a recurring monthly or annual subscription?",
      a1: "No. Packages are a one-time payment with no recurring SaaS subscription or lock-in.",
      q2: "Do we need IT integration or a server?",
      a2: "No. Files run locally (Excel and HTML) and the field app works 100% offline on the supervisor's device.",
      q3: "Does the worker bear any cost?",
      a3: "No. The purchase is paid by the company only, with zero cost to the worker and no punitive surveillance.",
      q4: "How do we get an official invoice for a purchase order?",
      a4: "Request a Wise (USD) or SNB (SAR) invoice from the invoice window; a ready-to-copy request brief is generated, and transfer details are issued exclusively on the official invoice.",
      q5: "Does the kit replace approved permit procedures or gas detectors?",
      a5: "No. It is a supporting readiness tool before submission and never replaces calibrated gas detectors, field inspection or the authorized permit issuer's signature.",
      disc_h: "05 · Independence & Safety Boundary Notice",
      disc_p: "WPR NEXORA is an independent Saudi tool for pre-permit readiness and field safety support. It does not represent or claim any official approval, endorsement or sponsorship from Saudi Aramco, SABIC or any regulator, grants no WPR/AGT certification, and does not copy or replace the client's approved permit-to-work procedures. It never replaces calibrated gas detectors, field inspection or the authorized permit issuer's signature, and always operates on the fail-closed principle. ROI calculator results are illustrative estimates based on user inputs.",
      foot_t: "Track 2: B2B Commerce, Marketing & Sales (2026)",
      modal_title: "B2B Invoice Request Generator (Wise USD / SNB SAR / PayPal)",
      lbl_tier: "Requested Package",
      t_s: "Starter Pack — $195 USD (~731 SAR)",
      t_p: "Pro Contractor Pack — $495 USD (~1,856 SAR)",
      t_e: "Enterprise Multi-Site License — $1,195 USD (~4,481 SAR)",
      lbl_company: "Company Name",
      lbl_sites: "Number of Sites / Crews",
      lbl_channel: "Payment Channel",
      c_pp: "PayPal USD (Instant Checkout)",
      c_wise: "Wise USD (International Wire with Invoice)",
      c_snb: "SNB SAR (Official Local Invoice)",
      modal_note: "The request brief is created only inside your browser and nothing is sent automatically. Bank transfer details are issued exclusively on the official invoice.",
      btn_gen: "Generate Invoice Request Brief",
      lbl_brief: "Ready-to-Copy Brief",
      btn_copy: "Copy Brief",
      btn_dl: "Download .txt"
    }
  };

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    T.ar[el.getAttribute("data-i18n")] = el.textContent;
  });

  const langToggle = document.getElementById("langToggle");
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    langToggle.textContent = lang === "ar" ? "English" : "العربية";
    document.title = lang === "ar"
      ? "WPR NEXORA — بوابة التجارة والمبيعات B2B للمقاولين (2026)"
      : "WPR NEXORA — B2B Commerce & Contractor Sales Portal (2026)";
    const dict = T[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    calc();
    if (roiForm) roiForm.addEventListener("keydown", function (e) { if (e.key === "Enter") e.preventDefault(); });
  }
  langToggle.addEventListener("click", function () {
    applyLang(lang === "ar" ? "en" : "ar");
  });

  /* ---- ROI calculator (pure client-side, illustrative) ---- */
  const ids = ["roiCrews", "roiRejected", "roiHours", "roiCost", "roiReduction"];
  const inputs = ids.map(function (i) { return document.getElementById(i); });
  function num(el, min, max) {
    let v = parseFloat(el.value);
    if (!isFinite(v)) v = 0;
    if (v < min) v = min;
    if (v > max) v = max;
    return v;
  }
  function usd(v) {
    return "$" + Math.round(v).toLocaleString("en-US");
  }
  function calc() {
    if (!inputs[0]) return;
    const crews = num(inputs[0], 0, 500);
    const rej = num(inputs[1], 0, 200);
    const hours = num(inputs[2], 0, 24);
    const cost = num(inputs[3], 0, 5000);
    const red = num(inputs[4], 0, 100) / 100;
    const monthlyLoss = crews * rej * hours * cost;
    const monthlySave = monthlyLoss * red;
    const set = function (id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; };
    set("roiMonthlyLoss", usd(monthlyLoss));
    set("roiAnnualLoss", usd(monthlyLoss * 12));
    set("roiMonthlySave", usd(monthlySave));
    set("roiAnnualSave", usd(monthlySave * 12));
    const payback = function (price) {
      if (monthlySave <= 0) return T[lang].roi_na;
      const days = (price / monthlySave) * 30;
      const d = days < 10 ? Math.round(days * 10) / 10 : Math.round(days);
      return d.toLocaleString("en-US") + " " + T[lang].roi_days;
    };
    set("roiPaybackPro", payback(495));
    set("roiPaybackEnt", payback(1195));
    set("roiFormula", T[lang].formula + " (" + crews + " × " + rej + " × " + hours + " × $" + cost + ")");
    window.__roi = { monthlyLoss: monthlyLoss, monthlySave: monthlySave, annualSave: monthlySave * 12 };
  }
  inputs.forEach(function (el) {
    if (!el) return;
    el.addEventListener("input", calc);
    el.addEventListener("change", calc);
  });
  const roiForm = document.getElementById("roiForm");
  if (roiForm) roiForm.addEventListener("submit", function (e) { e.preventDefault(); });
  calc();

  /* ---- Invoice modal ---- */
  const modal = document.getElementById("orderModal");
  const closeBtn = document.getElementById("closeModalBtn");
  const tierSelect = document.getElementById("tierSelect");
  const channelSelect = document.getElementById("channelSelect");
  const form = document.getElementById("orderForm");
  const briefOutput = document.getElementById("briefOutput");
  const briefText = document.getElementById("briefText");
  let lastFocus = null;

  function selectValue(sel, v) {
    if (!v) return;
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === v || sel.options[i].value.indexOf(v) === 0) { sel.selectedIndex = i; return; }
    }
  }
  document.querySelectorAll(".open-order-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectValue(tierSelect, btn.getAttribute("data-tier"));
      selectValue(channelSelect, btn.getAttribute("data-channel"));
      lastFocus = btn;
      briefOutput.hidden = true;
      modal.hidden = false;
      document.getElementById("companyInput").focus();
    });
  });
  function closeModal() {
    modal.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    briefText.value = [
      "WPR NEXORA — B2B Invoice Request (Track 2 · Commercial)",
      "Date: " + new Date().toISOString().slice(0, 10),
      "Package: " + tierSelect.value,
      "Company: " + document.getElementById("companyInput").value.trim(),
      "Sites / Crews: " + document.getElementById("sitesInput").value.trim(),
      "Payment Channel: " + channelSelect.value,
      "Portal: https://saedalqhtani.github.io/wpr-readypack/b2b-commerce.html",
      "Note: Official bank/wire coordinates (SNB SAR or Wise USD) are issued exclusively on the formal B2B invoice."
    ].join("\n");
    briefOutput.hidden = false;
  });
  document.getElementById("copyBriefBtn").addEventListener("click", function () {
    if (navigator.clipboard && briefText.value) navigator.clipboard.writeText(briefText.value);
  });
  document.getElementById("downloadBriefBtn").addEventListener("click", function () {
    const blob = new Blob([briefText.value], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "WPR_NEXORA_B2B_Invoice_Request.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  });
})();
