(function () {
  "use strict";

  let currentLang = "ar";
  const langToggle = document.getElementById("langToggle");

  const TRANSLATIONS = {
    ar: {
      brand_sub: "تقنية سلامة صناعية سعودية — مخصّصة لأرامكو ديجتال",
      nav_ad: "بوابة أرامكو ديجتال",
      nav_demo: "العرض التنفيذي (90 ثانية)",
      nav_forms: "النماذج الخليجية",
      nav_cards: "بطاقات راحة العمال",
      nav_cta: "ملف الشراكة والتمويل",
      chip: "تركيز حصري 100% · أرامكو ديجتال (Aramco Digital) · رؤية السعودية 2030",
      hero_h1: "WPR NEXORA — تطبيق ميداني سيادي للتحقق الاستباقي قبل تصاريح العمل (Pre-PTW AI Safety Copilot) مبني فوق منصة IAP",
      hero_lead: "منتج تقني سعودي سيادي بُني من واقع 6+ سنوات عمليات ميدانية في المنطقة الشرقية لحل أخطر فجوة قبل أنظمة التصاريح المركزية: فحص الغازات المغلق للأمان (O2 / LEL / H2S / CO) دون اتصال بالإنترنت، نماذج الجاهزية الخليجية، وحماية العمال بـ 5 لغات — مهيّأ بالكامل للتبنّي عبر تجربة 90 يوماً والاحتضان والتطوير المشترك والتمويل البذري داخل منظومة أرامكو ديجتال.",
      cta_ad: "فتح بوابة الشراكة والتمويل لأرامكو ديجتال",
      cta_demo: "شغّل العرض التنفيذي الموحّد في 90 ثانية",
      hero_note: "مشروع سعودي مستقل بالكامل — بدون أي بيع تجاري أو روابط دفع · لا يدّعي اعتماداً رسمياً من أرامكو أو أرامكو ديجتال قبل التقييم والاتفاق الرسمي.",
      panel_title: "البرهان الهندسي والميداني الموثّق",
      m1_l: "اختباراً أوتوماتيكياً لمحرك الغاز المغلق (pytest) + 11/11 JS و 0 innerHTML",
      m2_l: "تشغيل محلي كامل في المواقع النائية بـ 0 تسريب بيانات و 0 مراقبة عقابية",
      m3_l: "ميدالية برونزية SAIF140220 (المركز 995) + تصنيف Kanz AI الذهبي (#1 Google) + غينيس",
      m4_l: "العربية، الإنجليزية، الأردية، الهندية، والتاغالوغ — 0 ريال عبء مالي على العمال",
      show_kicker: "مكونات المنصة الحية الجاهزة للفحص الفوري",
      show_h2: "أربع بوابات تفاعلية حية للجان التقييم التقني والاستثماري في أرامكو ديجتال",
      show_lead: "كل مكون أدناه يعمل مباشرة في المتصفح دون تسجيل أو سيرفر خارجي، ليتيح للجان الهندسة والسلامة والاستثمار التحقق من الصلابة التقنية خلال دقائق.",
      c1_h: "بوابة أرامكو ديجتال للشراكة والتمويل",
      c1_p: "المقترح الاستراتيجي الكامل: التوافق مع وحدات أرامكو ديجتال، المعمارية المغلقة، ومسارات التبنّي الثلاثة (تجربة 90 يوماً ← احتضان وتطوير مشترك v2 ← تمويل بذري/شراكة).",
      c1_btn: "فتح بوابة أرامكو ديجتال",
      c2_h: "التطبيق الميداني الأوفلاين (عرض 90 ثانية + IAP JSON)",
      c2_p: "اختبر محرك الغاز المغلق بضغطة زر: سيناريو خطر H2S يطلق إغلاقاً فورياً (STOP WORK - EVACUATE) مقابل سيناريو آمن، مع دعم الأرقام العربية الهندية (٠-٩).",
      c2_btn: "تشغيل العرض الحي الآن",
      c3_h: "5 نماذج جاهزية خليجية ثنائية اللغة",
      c3_p: "نماذج مستقلة جاهزة للطباعة والمراجعة الميدانية: العمل البارد، العمل الساخن، الحيز المحصور، العزل LOTO، والحفريات والرفع — بصياغة مستقلة تماماً.",
      c3_btn: "استعراض النماذج الخليجية",
      c4_h: "بطاقات راحة وكرامة العمال (5 لغات)",
      c4_p: "إرشادات ميدانية واضحة لإجهاد الحرارة والغاز والطوارئ بالعربية والإنجليزية والأردية والهندية والتاغالوغ — بتمويل مؤسسي كامل و0 ريال عبء على العامل.",
      c4_btn: "فتح بطاقات الـ 5 لغات",
      fnd_kicker: "القيمة الوطنية والمؤسس الميداني",
      fnd_h2: "ابتكار سعودي حقيقي وُلد داخل عمليات النفط والغاز في المنطقة الشرقية",
      fnd_sub: "سعيد بن سعود القحطاني — مؤسس WPR NEXORA",
      fnd_p: "خبرة ميدانية تتجاوز 6 سنوات في عمليات المنطقة الشرقية (Halliburton، ناصر الهزاع، Saudi Arabian Kentz) كمستلم تصاريح عمل وفاحص غازات معتمد سابقاً، ودبلوم تقنية تشغيل الرافعات من المعهد التقني السعودي لخدمات البترول بالدمام (SPSP، معدل 4.46/5). حاصل على الميدالية البرونزية في SAIF 2026 (الرقم SAIF140220، المركز 995، معتمد من IFIA)، وتصنيف Kanz AI الذهبي (المرتبة #1 على Google)، ومشاركة موثّقة في غينيس للأرقام القياسية للذكاء الاصطناعي.",
      fnd_btn1: "استعراض مسارات التبنّي والتمويل",
      fnd_btn2: "ملف Kanz AI الموثّق (#1 Google)",
      disc_t: "إخلاء مسؤولية وحوكمة السلامة:",
      disc_b: "WPR NEXORA أداة مساندة مستقلة للجاهزية قبل تقديم التصاريح، لا تحل محل أنظمة التصاريح الرسمية المعتمدة ولا تصدر شهادات WPR أو AGT، ولا تدّعي وجود اعتماد أو شراكة حالية مع أرامكو السعودية أو أرامكو ديجتال قبل التقييم والاتفاق الرسمي.",
      foot_sub: "منصة سلامة صناعية سعودية سيادية — مخصّصة حصرياً للتقديم والشراكة والتمويل مع أرامكو ديجتال (2026)."
    },
    en: {
      brand_sub: "Sovereign Saudi Industrial Safety Tech — Dedicated to Aramco Digital",
      nav_ad: "Aramco Digital Portal",
      nav_demo: "90s Executive Demo",
      nav_forms: "GCC Forms",
      nav_cards: "Worker Relief Cards",
      nav_cta: "Partnership & Funding",
      chip: "100% Exclusive Focus · Aramco Digital · Saudi Vision 2030",
      hero_h1: "WPR NEXORA — Sovereign Pre-PTW AI Safety Copilot Engineered for Aramco Digital's Industrial AI Platform (IAP)",
      hero_lead: "A sovereign Saudi safety-tech product built from 6+ years of Eastern Province oil & gas field operations to close the highest-risk gap upstream of enterprise ePTW systems: offline fail-closed O2/LEL/H2S/CO gas validation, bilingual GCC readiness forms, and 5-language worker relief cards — engineered for a low-risk co-development partnership and 90-day Controlled Pilot with incubation and seed funding atop Aramco Digital's Industrial AI Platform (IAP).",
      cta_ad: "Open Aramco Digital Partnership & Funding Portal",
      cta_demo: "Run 90-Second Unified Executive Demo",
      hero_note: "100% independent Saudi project — zero commercial checkout or payment links · no existing Aramco or Aramco Digital endorsement claimed prior to formal evaluation and agreement.",
      panel_title: "Verified Engineering & Field Proof",
      m1_l: "Automated fail-closed physics tests (pytest) + 11/11 JS parity & 0 innerHTML",
      m2_l: "100% local offline execution in remote sites with zero telemetry & zero punitive surveillance",
      m3_l: "SAIF 2026 Bronze Medal SAIF140220 (Rank 995) + Kanz AI Gold (#1 Google) + Guinness",
      m4_l: "Arabic, English, Urdu, Hindi & Tagalog — 0 SAR financial burden on workers",
      show_kicker: "Live Interactive Platform Ready for Immediate Inspection",
      show_h2: "Four Live Interactive Portals for Aramco Digital Technical & Investment Committees",
      show_lead: "Every module below runs live in the browser with zero login or external server required, enabling HSE, engineering, and venture committees to verify technical rigor in minutes.",
      c1_h: "Aramco Digital Partnership & Funding Portal",
      c1_p: "Full strategic proposal: alignment with Aramco Digital business units, Red-Team hardened architecture, and 3 adoption pathways (90-day pilot -> v2 co-development/incubation -> seed funding/partnership).",
      c1_btn: "Open Aramco Digital Portal",
      c2_h: "Offline Field App (90-Second Executive Demo + IAP JSON)",
      c2_p: "Verify the fail-closed gas gate in one click: H2S hazard scenario triggering immediate STOP WORK - EVACUATE vs Safe Permit scenario, with native Arabic-Indic numeral support (٠-٩).",
      c2_btn: "Launch Live Demo Now",
      c3_h: "5 Bilingual GCC Readiness Forms",
      c3_p: "Independently authored print-ready field forms covering Cold Work, Hot Work, Confined Space, LOTO Isolation, and Excavation/Lifting — zero copied operator text.",
      c3_btn: "Inspect GCC Forms",
      c4_h: "5-Language Worker Relief & Dignity Cards",
      c4_p: "Clear heat-stress, H2S, and emergency guidance in Arabic, English, Urdu, Hindi, and Tagalog — 100% institutionally funded with 0 SAR worker burden.",
      c4_btn: "Open 5-Language Cards",
      fnd_kicker: "National Value & Field-Proven Founder",
      fnd_h2: "Authentic Saudi Innovation Born Inside Eastern Province Oil & Gas Operations",
      fnd_sub: "Saeed Saud Al-Qahtani — Founder, WPR NEXORA",
      fnd_p: "Over 6 years of Eastern Province field operations (Halliburton, Nassir Hazza, Saudi Arabian Kentz) as a certified Work Permit Receiver and gas tester, holding a Diploma in Crane Operation Technology from SPSP Dammam (GPA 4.46/5). Winner of SAIF 2026 Bronze Medal (ID SAIF140220, Rank 995, IFIA-accredited), Kanz AI Gold Rating (#1 on Google), and verified Guinness World Records AI lesson participant.",
      fnd_btn1: "Explore Adoption & Funding Pathways",
      fnd_btn2: "Verified Kanz AI Portfolio (#1 Google)",
      disc_t: "Safety Governance & Independence Disclaimer:",
      disc_b: "WPR NEXORA is an independent pre-permit safety readiness support tool. It does not replace official operator ePTW systems, does not issue WPR or AGT certifications, and claims no existing endorsement or partnership with Saudi Aramco or Aramco Digital prior to formal agreement.",
      foot_sub: "Sovereign Saudi industrial safety platform — exclusively dedicated to Aramco Digital partnership, co-development & funding (2026)."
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
