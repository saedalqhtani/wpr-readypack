(function () {
  "use strict";

  let currentLang = "ar";
  const langToggle = document.getElementById("langToggle");
  const modal = document.getElementById("orderModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const tierSelect = document.getElementById("tierSelect");
  const orderForm = document.getElementById("orderForm");
  const briefOutput = document.getElementById("briefOutput");
  const briefText = document.getElementById("briefText");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const downloadBriefBtn = document.getElementById("downloadBriefBtn");

  const TRANSLATIONS = {
    ar: {
      brand_sub: "بواسطة WPR NEXORA — سعيد القحطاني",
      nav_field: "الأدوات الميدانية",
      nav_features: "المحتويات",
      nav_pricing: "الباقات",
      nav_cred: "الاعتمادات",
      nav_dossier: "الملف المؤسسي",
      nav_adopt: "استقطاب الشركات",
      nav_b2b: "المبيعات التجارية B2B",
      tracks_kicker: "مساران مستقلان · اختر البوابة المناسبة",
      tracks_title: "بوابتان منفصلتان: استقطاب الشركات الكبرى، والمبيعات التجارية B2B",
      tr1_h: "استقطاب وتمويل المشروع للشركات الكبرى",
      tr1_p: "بوابة مؤسسية مخصصة للجان الابتكار والسلامة والاستثمار لدى الشركات الكبرى: التبنّي، الرعاية، الاحتضان، التطوير المشترك أو الاستحواذ — بدون أي بيع تجاري.",
      tr1_btn: "فتح بوابة استقطاب الشركات",
      tr2_h: "التجارة والتسويق والمبيعات B2B",
      tr2_p: "بوابة بيع مباشرة للمقاولين وشركات الصيانة: حاسبة عائد الوقوف، الباقات $195 / $495 / $1,195، والدفع الفوري عبر PayPal أو فاتورة Wise / SNB.",
      tr2_btn: "فتح بوابة المبيعات B2B",
      nav_cta: "طلب فاتورة B2B",
      hero_eyebrow: "WPR NEXORA · إصدار v1.1 الميداني (Fail-Closed Safety Engine)",
      hero_title: "أنهِ رفض تصاريح العمل وتوقف المواقع بحزمة جاهزية ميدانية ثنائية اللغة (عربي / إنجليزي)",
      hero_lead: "منظومة جاهزية مؤسسية (B2B) ممولة 100% من المنشأة لمقاولي النفط والغاز والطاقة والـ EPC حول العالم: سجلات PTW و 5 نماذج خليجية، مدقق غازات Fail-Closed، تطبيق ميداني يعمل بدون إنترنت، وبطاقات راحة العمال بـ 5 لغات.",
      cta_paypal: "الدفع الفوري عبر PayPal (USD)",
      cta_invoice: "طلب فاتورة Wise (USD) / SNB (SAR)",
      cta_field: "فتح التطبيق الميداني بدون إنترنت",
      hero_gov: "حوكمة السلامة: أداة جاهزية مساعدة قبل التصريح فقط — لا تمنح اعتماد WPR/AGT الرسمي ولا تغني أبداً عن أجهزة فحص الغاز المعايرة أو الفحص الفعلي أو إجراءات تصاريح العمل المعتمدة في موقع العميل.",
      hero_card_t: "ما الذي أُضيف في إصدار v1.1؟",
      hc_1: "إغلاق خطأ P0 في معادلة فحص الغازات بالإكسل (Fail-Closed) + 4 إصلاحات حرجة في المدقّق (Python & JS).",
      hc_2: "تطبيق جوال ميداني بدون تثبيت وبدون إنترنت (field-app.html) يعمل محلياً 100% دون أي مراقبة للعمال.",
      hc_3: "5 نماذج جاهزية خليجية: الأماكن المغلقة، العمل الساخن ومراقب الحريق، الحفر، عزل الطاقة LOTO، وتسليم SIMOPS.",
      hc_4: "بطاقات راحة العمال وإيجازات 3 دقائق بـ 5 لغات: العربية، الإنجليزية، الأردو، الهندية، والتاغالوغ.",
      hc_5: "3 قنوات دفع مؤسسية: PayPal (USD) + فاتورة B2B لتحويل Wise (USD) أو البنك الأهلي SNB (SAR).",
      p1_t: "الميدالية البرونزية — معرض الأمن والابتكار (الرياض)",
      p1_d: "24–26 نوفمبر 2026 · معتمد من IFIA بتنظيم وزارة الداخلية وأكاديمية طويق (3,000+ مشارك / 1,200+ ابتكار) عن WPR NEXORA.",
      p2_t: "تصنيف ذهبي من محكّمي Kanz AI (يوليو 2026)",
      p3_t: "مشارك موثّق في رقم غينيس لدرس الذكاء الاصطناعي",
      p3_d: "15 يوليو 2026 · أحد 14,075 مشاركاً في الحدث القياسي لتعليم الذكاء الاصطناعي.",
      ft_title: "أدوات المرحلة الأولى الميدانية (جاهزة للتشغيل الفوري)",
      ft_sub: "كل أداة مصممة للعمل الميداني الفعلي بدون تثبيت وبدون أي تكلفة على العامل (ممولة 100% من المنشأة).",
      ft1_t: "التطبيق الميداني بدون إنترنت",
      ft1_d: "معالج جاهزية تصاريح العمل (Fail-Closed)، مدقّق حدود الغازات (O2/LEL/H2S/CO)، حاسبة الإجهاد الحراري، وسجل وردية محلي على الجهاز فقط.",
      ft1_btn: "افتح field-app.html",
      ft2_t: "النماذج الميدانية الخليجية الـ 5",
      ft2_d: "قوائم تحقق أصلية قابلة للطباعة للأماكن المغلقة، العمل الساخن ومراقب الحريق، الحفر والمرافق، عزل الطاقة LOTO، وتسليم SIMOPS.",
      ft2_btn: "استعرض gcc-forms.html",
      ft3_t: "بطاقات راحة العمال وإيجاز 3 دقائق",
      ft3_d: "الترطيب والظل، صلاحية إيقاف العمل بدون مساءلة، ووعي H2S و LOTO بخمس لغات لفرق المواقع المتعددة الجنسيات.",
      ft3_btn: "افتح بطاقات العمال",
      feat_title: "محتويات حزمة WPR ReadyPack v1.1 التقنية",
      feat_sub: "تم التحقق من جميع المعادلات والمدقّقات عبر اختبارات تلقائية (pytest + LibreOffice Calc + Node.js).",
      price_title: "الباقات المؤسسية (B2B فقط — ممولة 100% من المنشأة)",
      price_sub: "أسعار واضحة بالدولار الأمريكي (USD) مع تسليم رقمي فوري عالمياً وفوترة B2B رسمية للخليج والعالم.",
      pay_title: "قنوات الدفع المؤسسية الثلاث (3 B2B Payment Channels)",
      pay_sub: "لأعلى معايير الخصوصية والأمان المؤسسي، لا نعرض أي أرقام IBAN أو حسابات بنكية في الكود العام — تصدر تفاصيل التحويل البنكي حصرياً على الفاتورة الرسمية المعتمدة.",
      modal_title: "مولّد طلب فاتورة B2B (Wise USD / SNB SAR / PayPal)",
      btn_gen_brief: "توليد ملخص طلب الفاتورة",
      btn_copy: "نسخ الملخص",
      btn_dl: "تحميل ملف (.txt)"
    },
    en: {
      brand_sub: "by WPR NEXORA — Saeed Al-Qahtani",
      nav_field: "Field Tools",
      nav_features: "Inside Kit",
      nav_pricing: "Pricing",
      nav_cred: "Credentials",
      nav_dossier: "Enterprise Dossier",
      nav_adopt: "Corporate Adoption",
      nav_b2b: "B2B Commercial Sales",
      tracks_kicker: "Two Independent Tracks · Choose the Right Portal",
      tracks_title: "Two Separate Portals: Corporate Adoption, and B2B Commercial Sales",
      tr1_h: "Corporate Adoption, Sponsorship & Funding",
      tr1_p: "An institutional portal dedicated to innovation, HSE and investment committees at major corporations: adoption, sponsorship, incubation, co-development or acquisition — with no commercial sales.",
      tr1_btn: "Open Corporate Adoption Portal",
      tr2_h: "B2B Commerce, Marketing & Sales",
      tr2_p: "A direct sales portal for contractors and maintenance companies: standby-cost ROI calculator, $195 / $495 / $1,195 packages, and instant PayPal checkout or Wise / SNB invoice.",
      tr2_btn: "Open B2B Sales Portal",
      nav_cta: "B2B Invoice",
      hero_eyebrow: "WPR NEXORA · v1.1 Field Release (Fail-Closed Safety Engine)",
      hero_title: "Eliminate PTW Rejections & Site Delays with a Bilingual (AR/EN) Field Readiness Kit",
      hero_lead: "100% employer-funded B2B safety readiness suite for Oil & Gas, Energy, and EPC contractors worldwide: bilingual PTW registers, 5 GCC field forms, fail-closed gas validator, zero-install offline mobile app, and 5-language worker relief cards.",
      cta_paypal: "Instant PayPal Checkout (USD)",
      cta_invoice: "Request Wise (USD) / SNB (SAR) Invoice",
      cta_field: "Open Offline Field App",
      hero_gov: "Safety Governance: Pre-permit readiness aid ONLY — does NOT grant official WPR/AGT certification and NEVER replaces calibrated gas detectors, physical field inspection, or official client site PTW procedures.",
      hero_card_t: "What's New in v1.1?",
      hc_1: "Closed P0 Excel gas-test life-safety formula bug (Fail-Closed) + 4 critical validator fixes (Python & JS).",
      hc_2: "Zero-install offline mobile field app (field-app.html) — 100% on-device local storage, zero worker surveillance.",
      hc_3: "5 GCC field readiness forms: Confined Space, Hot Work & Fire Watch, Excavation, LOTO Isolation, and SIMOPS Handover.",
      hc_4: "Worker Relief & 3-Minute Toolbox Talk cards in 5 languages: Arabic, English, Urdu, Hindi, and Tagalog.",
      hc_5: "3 B2B payment channels: PayPal (USD) + formal B2B Invoice request for Wise (USD) or SNB (SAR).",
      p1_t: "Bronze Medal — Security & Innovation Fair (SAIF 2026, Riyadh)",
      p1_d: "24–26 Nov 2026 · IFIA-accredited, Ministry of Interior & Tuwaiq Academy (3,000+ participants / 1,200+ innovations) for WPR NEXORA.",
      p2_t: "GOLD AI Judge Rating — Kanz AI (Jul 2026)",
      p3_t: "Verified Guinness World Records AI Lesson Participant",
      p3_d: "15 Jul 2026 · 1 of 14,075 participants in the record-setting AI lesson.",
      ft_title: "Phase 1 Field Modules (Ready to Run Now)",
      ft_sub: "Zero-install industrial field tools — 100% employer-funded with zero cost to workers.",
      ft1_t: "Offline Mobile Field App",
      ft1_d: "Fail-closed Pre-Permit Wizard, O2/LEL/H2S/CO threshold sanity checker, Heat-Stress rest calculator, and local-only shift log.",
      ft1_btn: "Open field-app.html",
      ft2_t: "5 GCC Bilingual Field Forms",
      ft2_d: "Original printable AR/EN checklists for Confined Space, Hot Work & Fire Watch, Excavation, LOTO, and SIMOPS Handover.",
      ft2_btn: "View gcc-forms.html",
      ft3_t: "5-Language Worker Relief Cards",
      ft3_d: "Hydration & shade cycles, unconditional Stop-Work Authority, and 3-minute H2S/LOTO talks in AR, EN, UR, HI, and TL.",
      ft3_btn: "Open Worker Cards",
      feat_title: "Inside WPR ReadyPack v1.1",
      feat_sub: "Every Excel formula and safety validator rule is verified via automated pytest, LibreOffice Calc, and Node.js suites.",
      price_title: "Corporate B2B Tiers (100% Employer-Funded)",
      price_sub: "Transparent USD pricing with instant global digital delivery and formal B2B invoicing for GCC & worldwide EPC teams.",
      pay_title: "3 B2B Payment Channels",
      pay_sub: "For corporate security and privacy, no IBANs, bank account numbers, or personal details are exposed in public code — bank wire coordinates are issued privately on your official invoice.",
      modal_title: "B2B Invoice / PO Request Generator (Wise USD / SNB SAR / PayPal)",
      btn_gen_brief: "Generate Invoice Request Brief",
      btn_copy: "Copy Brief",
      btn_dl: "Download (.txt)"
    }
  };

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    langToggle.textContent = lang === "ar" ? "English" : "العربية";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
        el.textContent = TRANSLATIONS[lang][key];
      }
    });
  }

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
  });

  function openOrderModal(tier) {
    if (tier) tierSelect.value = tier;
    briefOutput.hidden = true;
    modal.hidden = false;
  }

  function closeOrderModal() {
    modal.hidden = true;
  }

  document.querySelectorAll(".open-order-btn").forEach((btn) => {
    btn.addEventListener("click", () => openOrderModal(btn.getAttribute("data-tier")));
  });

  closeModalBtn.addEventListener("click", closeOrderModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeOrderModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeOrderModal();
  });

  function buildInvoiceBrief() {
    const refId = "WPR-INV-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + Math.floor(1000 + Math.random() * 9000);
    const tier = tierSelect.value;
    const company = document.getElementById("companyInput").value.trim() || "N/A";
    const contact = document.getElementById("contactInput").value.trim() || "N/A";
    const team = document.getElementById("teamSizeInput").value.trim() || "N/A";
    const country = document.getElementById("countryInput").value.trim() || "N/A";
    const billing = document.getElementById("billingSelect").value;
    const notes = document.getElementById("notesInput").value.trim() || "None";

    return [
      "============================================================",
      "WPR NEXORA — B2B INVOICE / PO REQUEST BRIEF (v1.1)",
      "============================================================",
      "Request Ref:        " + refId,
      "Generated (UTC):    " + new Date().toISOString(),
      "Selected Tier:      " + tier,
      "Payment Channel:    " + billing,
      "Company / EPC:      " + company,
      "Contact & Role:     " + contact,
      "Seats / Sites:      " + team,
      "Country / Region:   " + country,
      "PO / Notes:         " + notes,
      "------------------------------------------------------------",
      "Instant USD Checkout: https://www.paypal.com/ncp/payment/PLB-B23PG3LKZR69",
      "Bank Wire Policy:   Official Wise (USD) or SNB (SAR) wire details are",
      "                    issued privately on the formal WPR NEXORA invoice.",
      "Governance:         100% employer-funded B2B readiness toolkit.",
      "============================================================"
    ].join("\n");
  }

  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    briefText.textContent = buildInvoiceBrief();
    briefOutput.hidden = false;
  });

  copyBriefBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(briefText.textContent);
      copyBriefBtn.textContent = currentLang === "ar" ? "تم النسخ ✓" : "Copied ✓";
    } catch (_) {
      copyBriefBtn.textContent = currentLang === "ar" ? "حدد النص للنسخ" : "Select text to copy";
    }
  });

  downloadBriefBtn.addEventListener("click", () => {
    const blob = new Blob([briefText.textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wpr-nexora-b2b-invoice-request.txt";
    a.click();
    URL.revokeObjectURL(url);
  });
})();
