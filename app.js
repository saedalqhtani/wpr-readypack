/* WPR NEXORA — Bilingual Landing Showcase (AR/EN, Zero innerHTML, Zero Commercial Sales) */
(function () {
  "use strict";

  let currentLang = "ar";
  const langToggle = document.getElementById("langToggle");

  const TRANSLATIONS = {
    ar: {
      brand_sub: "راحة وأمان وكرامة العامل الميداني · سلامة صناعية سعودية سيادية",
      nav_demo: "تطبيق الميدان 50°C",
      nav_ad: "بوابة أرامكو ديجتال",
      nav_forms: "النماذج الخليجية",
      nav_cards: "بطاقات راحة العمال",
      nav_cta: "جرّب التطبيق الميداني",
      chip: "رسالة إنسانية ميدانية · فوز 2/2 (ذهبية Kanz AI + برونزية SAIF 2026) · رؤية السعودية 2030",
      hero_h1: "WPR NEXORA — راحة وأمان وكرامة العامل الميداني قبل كل تصريح عمل",
      hero_lead: "بُنيت WPR NEXORA من قلب الميدان لهدف واحد سامٍ: حماية الإنسان وتخفيف ضغط الورق واللغة وحرارة 50°C ومخاطر الغاز الصامتة — بـ 0 ريال عبء على العامل و0 مراقبة عقابية. جاهزة للتكامل السيادي كـ Pre-PTW AI Safety Copilot فوق منصة أرامكو ديجتال (IAP) وللمؤسسات الصناعية الكبرى (أرامكو ديجتال، NextEra، سابك، السعودية للطاقة، معادن).",
      cta_demo: "افتح تطبيق الميدان 50°C (5 لغات + عرض 90 ثانية)",
      cta_ad: "بوابة أرامكو ديجتال والـ Pilot لـ 90 يوماً",
      hero_note: "مشروع سعودي وطني مستقل — ممول مؤسسياً بالكامل (0 عبء على العامل، بدون بيع تجاري أو روابط دفع) · لا يدّعي اعتماداً رسمياً من أي جهة قبل التقييم والاتفاق الرسمي.",
      panel_title: "البرهان الإنساني والهندسي الموثّق (سجل فوز 2/2)",
      m3_l: "ذهبية Kanz AI (المركز #1 في Google) + البرونزية العالمية SAIF 2026 (SAIF140220) + غينيس",
      m4_l: "وضع شمس 50°C فائق التباين + 5 لغات فورية (عربي، إنجليزي، أردو، هندي، تاغالوغ) + PWA أوفلاين",
      m2_l: "0 ريال عبء مالي على العمال · 0 مراقبة عقابية · 0 تسريب بيانات خارجية (توطين PDPL)",
      m1_l: "اختبارات حتمية لمحرك الغاز المغلق (pytest + JS parity) + 0 innerHTML + عقد API قرائي لـ IAP",
      show_kicker: "أربع بوابات حية جاهزة للفحص الميداني والتنفيذي",
      show_h2: "تجربة ميدانية فورية مصممة لكسر المنافسين هندسياً وإنسانياً",
      show_lead: "كل مكون يعمل محلياً في المتصفح بدون سيرفر خارجي أو تسجيل دخول — جاهز للجان أرامكو ديجتال وNextEra وسابك والسعودية للطاقة ومعادن وبرامج الاحتضان والتمويل.",
      c2_h: "تطبيق الميدان 50°C (5 لغات + عرض 90 ثانية)",
      c2_p: "وضع شمس الميدان 50°C، تبديل فوري بين 5 لغات، بروتوكول راحة وترطيب العامل، فحص غازات مغلق (O2/LEL/H2S/CO)، ومعاينة JSON قرائية لمنصة IAP وe-PTW.",
      c2_btn: "افتح تطبيق الميدان 50°C",
      c1_h: "بوابة أرامكو ديجتال (IAP) ومؤشرات الـ Pilot لـ 90 يوماً",
      c1_p: "معمارية التكامل مع IAP وe-PTW وSAP، الامتثال السيادي (PDPL + CCC/SACS-002)، بطاقة مؤشرات الـ Pilot لـ 90 يوماً، ومسارات التبنّي والاحتضان والتمويل.",
      c1_btn: "فتح بوابة أرامكو ديجتال",
      c3_h: "5 نماذج جاهزية خليجية قبل التصريح",
      c3_p: "الأعمال الساخنة، الأماكن المغلقة، الأعمال الباردة، الحفر والرفع، وعزل الطاقة (LOTO) — جاهزة للطباعة والعمل الميداني بـ 0 خطأ لغوي.",
      c3_btn: "استعراض النماذج الخمسة",
      c4_h: "بطاقات راحة وكرامة العمال (5 لغات)",
      c4_p: "توجيهات سريعة للوقاية من الإجهاد الحراري والغازات بـ 5 لغات ميدانية — ممولة 100% من المنشأة لحماية صحة العامل وكرامته.",
      c4_btn: "فتح بطاقات اللغات الخمس",
      fnd_kicker: "ابتكار وطني وُلد من قلب الميدان في المنطقة الشرقية",
      fnd_h2: "بناء ميداني أصيل يجمع بين كرامة العامل وصلابة الهندسة المؤسسية",
      fnd_sub: "سعيد بن سعود بن ناصر القحطاني — مؤسس WPR NEXORA",
      fnd_p: "خبرة ميدانية فعلية تتجاوز 6 سنوات في عمليات النفط والغاز والمقاولات الصناعية بالمنطقة الشرقية (هاليبرتون، ناصر الهزاع، كنتز العربية السعودية) كمستلم تصاريح عمل معتمد (WPR) وفاحص غازات، وحاصل على دبلوم تقنية تشغيل الرافعات من المعهد التقني السعودي لخدمات البترول (SPSP الدمام) بمعدل 4.46/5. سجل فوز 2/2: ذهبية Kanz AI (المركز الأول في Google) والبرونزية العالمية في SAIF 2026 (SAIF140220، اعتماد IFIA) ومشارك موثّق في رقم غينيس للذكاء الاصطناعي.",
      fnd_btn1: "جرّب تطبيق الميدان 50°C",
      fnd_btn2: "ملف Kanz AI الموثّق (#1 Google)",
      disc_t: "إقرار الحوكمة والاستقلالية:",
      disc_b: "منصة WPR NEXORA أداة دعم مستقلة للجاهزية قبل تصريح العمل؛ لا تحل محل أنظمة e-PTW الرسمية للمشغّل، ولا تمنح شهادات WPR أو AGT رسمية، ولا تدّعي أي اعتماد أو شراكة قائمة مع أرامكو السعودية أو أرامكو ديجتال أو NextEra أو سابك أو السعودية للطاقة أو معادن قبل الاتفاق الرسمي.",
      foot_sub: "منصة سلامة صناعية سعودية سيادية لراحة وأمان وكرامة العامل الميداني — جاهزة للشراكات المؤسسية والتطوير المشترك (2026)."
    },
    en: {
      brand_sub: "Worker Comfort, Safety & Dignity · Sovereign Saudi Industrial Safety",
      nav_demo: "50°C Field App",
      nav_ad: "Aramco Digital Portal",
      nav_forms: "GCC Forms",
      nav_cards: "Worker Relief Cards",
      nav_cta: "Launch 50°C Field App",
      chip: "Human-First Field Mission · 2/2 Win Record (Kanz AI Gold + SAIF 2026 Bronze) · Vision 2030",
      hero_h1: "WPR NEXORA — Worker Comfort, Safety & Dignity Before Every Work Permit",
      hero_lead: "Built from the field for one sacred mission: protecting workers by removing paperwork friction, language barriers, 50°C heat stress, and silent gas hazards — with 0 SAR worker burden and 0 punitive surveillance. Engineered as a sovereign Pre-PTW AI Safety Copilot for Aramco Digital (IAP), NextEra, and major Saudi industrial enterprises (SABIC, Saudi Energy, Ma'aden).",
      cta_demo: "Launch 50°C Field App (5 Languages + 90s Demo)",
      cta_ad: "Aramco Digital Portal & 90-Day Pilot",
      hero_note: "Independent Saudi national innovation — 100% institutionally funded (0 worker burden, zero retail/payment links) · Claims no official endorsement prior to formal agreement.",
      panel_title: "Verified Human & Engineering Proof (2/2 Win Record)",
      m3_l: "Kanz AI Gold (#1 on Google) + SAIF 2026 Global Bronze Medal (SAIF140220) + Guinness AI Record",
      m4_l: "50°C AAA Sunlight Mode + Instant 5-Language UI (AR/EN/UR/HI/TL) + Offline-First Desert PWA",
      m2_l: "0 SAR worker financial burden · 0 punitive surveillance · 0 foreign data egress (PDPL sovereign)",
      m1_l: "Deterministic fail-closed gas gate (52/52 pytest + 12/12 JS parity) + 0 innerHTML + IAP Read-Only API",
      show_kicker: "Four Live Portals Ready for Field & Executive Inspection",
      show_h2: "Field-First Ergonomics Engineered to Outperform Every Industrial Safety Competitor",
      show_lead: "Every module runs locally in-browser with zero login or external server — ready for Aramco Digital, NextEra, SABIC, Saudi Energy, Ma'aden, and national accelerators.",
      c2_h: "50°C Offline Field App (5 Languages + 90s Demo)",
      c2_p: "50°C high-contrast Sunlight Mode, instant 5-language switcher, employer-funded Heat-Stress Dignity Banner, fail-closed gas gate (O2/LEL/H2S/CO), and live IAP/e-PTW JSON preview.",
      c2_btn: "Launch 50°C Field App",
      c1_h: "Aramco Digital (IAP) Portal & 90-Day Pilot KPIs",
      c1_p: "IAP/e-PTW/SAP read-only integration architecture, sovereign compliance (PDPL + CCC/SACS-002), 90-day pilot KPI scorecard, and co-development/funding pathways.",
      c1_btn: "Open Aramco Digital Portal",
      c3_h: "5 GCC Pre-Permit Readiness Forms",
      c3_p: "Hot Work, Confined Space, Cold Work, Excavation & Lifting, and LOTO Isolation — print-ready for zero-ambiguity field execution.",
      c3_btn: "Browse 5 GCC Forms",
      c4_h: "Worker Comfort & Relief Cards (5 Languages)",
      c4_p: "Instant heat-stress and gas-safety dignity guidance across 5 field languages — 100% employer-funded care.",
      c4_btn: "Open 5-Language Cards",
      fnd_kicker: "Authentic Saudi Innovation Born Inside Eastern Province Operations",
      fnd_h2: "Built by a Certified Field WPR Uniting Worker Dignity with Enterprise Rigor",
      fnd_sub: "Saeed Saud Nasser Al-Qahtani — Founder, WPR NEXORA",
      fnd_p: "Over 6 years of Eastern Province oil, gas, and industrial operations (Halliburton, Nassir Hazza, Saudi Arabian Kentz) as a certified Work Permit Receiver (WPR) and gas tester, holding a Diploma in Crane Operation Technology from SPSP Dammam (GPA 4.46/5). 2/2 competition win record: Kanz AI Gold (#1 on Google) + SAIF 2026 Global Bronze Medal (ID SAIF140220, IFIA-accredited) + verified Guinness World Records AI participant.",
      fnd_btn1: "Launch 50°C Field App",
      fnd_btn2: "Verified Kanz AI Portfolio (#1 Google)",
      disc_t: "Safety Governance & Independence Disclaimer:",
      disc_b: "WPR NEXORA is an independent pre-permit safety readiness support tool. It does not replace official operator e-PTW systems, does not issue WPR or AGT certifications, and claims no existing endorsement or partnership with Saudi Aramco, Aramco Digital, NextEra, SABIC, Saudi Energy, or Ma'aden prior to formal agreement.",
      foot_sub: "Sovereign Saudi industrial safety platform built for worker comfort, safety & dignity — ready for enterprise partnerships & co-development (2026)."
    }
  };

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    const dict = TRANSLATIONS[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    if (langToggle) langToggle.textContent = lang === "ar" ? "English" : "العربية";
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => applyLang(currentLang === "ar" ? "en" : "ar"));
  }

  applyLang("ar");
})();
