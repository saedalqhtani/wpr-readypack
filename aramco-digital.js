(function () {
  "use strict";

  let currentLang = "ar";
  const langToggle = document.getElementById("langToggle");
  const modal = document.getElementById("briefModal");
  const closeBtn = document.getElementById("closeBriefBtn");
  const form = document.getElementById("briefForm");
  const pathwaySelect = document.getElementById("pathwaySelect");
  const briefOutput = document.getElementById("briefOutput");
  const briefText = document.getElementById("briefText");
  const copyBtn = document.getElementById("copyBriefBtn");
  const downloadBtn = document.getElementById("downloadBriefBtn");

  const TRANSLATIONS = {
    ar: {
      brand_sub: "مقترح الشراكة والتطوير المشترك والتمويل — أرامكو ديجتال",
      nav_home: "الواجهة الرئيسية",
      nav_align: "التوافق مع أرامكو ديجتال",
      nav_arch: "المعمارية والاختبارات",
      nav_pathways: "مسارات التبنّي والتمويل",
      nav_demo: "العرض التنفيذي (90 ثانية)",
      nav_cta: "طلب جلسة تقييم فنية",
      chip: "مقترح وطني حصري لأرامكو ديجتال · الشراكة · الاحتضان · التطوير المشترك · التمويل البذري",
      hero_h1: "تطبيق ميداني سيادي للتحقق الاستباقي قبل تصاريح العمل (Pre-PTW AI Safety Copilot) مبني فوق منصة IAP لأرامكو ديجتال",
      hero_lead: "WPR NEXORA منتج سعودي مستقل يعمل بالكامل دون اتصال (Offline-First) وبمنطق أمان مغلق (Fail-Closed) لمعالجة أخطر فجوة تشغيلية قبل دخول تصاريح العمل إلى الأنظمة المؤسسية: أخطاء قراءات الغاز (O2/LEL/H2S/CO) ونقص الجاهزية الميدانية وحواجز اللغة لدى فرق المقاولين. جاهز اليوم لتجربة ميدانية لمدة 90 يوماً تقود مباشرة إلى الاحتضان والتطوير المشترك أو التمويل البذري والشراكة الاستراتيجية.",
      cta_primary: "تجهيز خطاب طلب التقييم والشراكة",
      cta_demo: "شغّل العرض التنفيذي الموحّد في 90 ثانية",
      hero_note: "مبادرة وطنية مستقلة بالكامل — لا يُدّعى أي اعتماد أو شراكة قائمة مع أرامكو أو أرامكو ديجتال قبل التقييم والاتفاق الرسمي · 0 ريال عبء مالي على العمال · 0 مراقبة عقابية.",
      panel_title: "جاهزية فورية للجان أرامكو ديجتال والمنظومة",
      m1_v: "52 / 52",
      m1_l: "اختباراً أوتوماتيكياً للسلامة الفيزيائية (pytest) + 11/11 JS و 0 ثغرات DOM XSS",
      m2_v: "6+ سنوات",
      m2_l: "خبرة ميدانية سعودية مباشرة في الشرقية (WPR واختبار غازات: Halliburton / Kentz / Nassir Hazza)",
      m3_v: "SAIF 2026 + Kanz Gold",
      m3_l: "ميدالية برونزية SAIF140220 (المركز 995) · تصنيف ذهبي Kanz AI (#1 على Google) · غينيس",
      m4_v: "90 يوماً",
      m4_l: "مسار Pilot-to-Funding واضح ينتقل إلى LAB7 / Wa'ed Ventures / منصة أرامكو ديجتال",
      align_kicker: "القيمة الوطنية الاستراتيجية · رؤية السعودية 2030",
      align_h2: "لماذا يُعد WPR NEXORA إضافة طبيعية لمنظومة الذكاء الاصطناعي الصناعي في أرامكو ديجتال؟",
      align_lead: "تركّز أرامكو ديجتال على بناء العمود الفقري للذكاء الاصطناعي الصناعي في المملكة عبر وحدات الحلول الصناعية الرقمية والمنصات وخدمات الذكاء الاصطناعي. WPR NEXORA يغلق «الميل الأخير» المفقود عند فرق المقاولين قبل وصول التصريح إلى الأنظمة المركزية.",
      al1_h: "تكامل مباشر مع الحلول الصناعية الرقمية",
      al1_p: "يكمّل حلول أرامكو ديجتال القائمة مثل كشف تسرب الغاز (Gas Leak Detection) والمراقبة البيئية بإضافة بوابة فحص ما قبل التصريح (Pre-Permit Fail-Closed Gate) مباشرة في يد مستلم التصريح (WPR).",
      al2_h: "منتج وطني سيادي 100% من قلب الشرقية",
      al2_p: "ملكية فكرية سعودية خالصة (0 اعتماد على بائعين أجانب)، صمّمها ممارس ميداني سعودي عاش يومياً أسباب رفض التصاريح وتوقف الطواقم ومخاطر H2S والحيز المحصور في مواقع المنطقة الشرقية.",
      al3_h: "بنية آمنة 100% دون سحابة (Zero-Leak)",
      al3_p: "يعمل محلياً بالكامل في المواقع النائية دون الحاجة لربط سحابي في المرحلة الأولى، مما يزيل مخاوف تسرب البيانات التشغيلية ويتيح دمجه لاحقاً داخل السحابة الصناعية السيادية لأرامكو ديجتال (v2).",
      al4_h: "كرامة العمال ورفع الامتثال الميداني",
      al4_p: "بطاقات راحة وإيجاز سلامة بـ 5 لغات (العربية، الإنجليزية، الأردية، الهندية، التاغالوغ) بتمويل مؤسسي كامل و0 ريال عبء على العامل، مع منع تام لأي مراقبة عقابية.",
      arch_kicker: "الهندسة الصلبة · التحقق الهجومي Red-Team",
      arch_h2: "معمارية سلامة مغلقة (Fail-Closed) مفحوصة بأعلى معايير التدقيق",
      arch_lead: "خضع النظام لمراجعة هجومية شاملة (Red-Team Audit) أُغلقت فيها كل الثغرات الحرجة، وحقّق تطابقاً كاملاً بين محرك Python ومحرك JavaScript وجداول التحقق ثنائية اللغة.",
      th_layer: "طبقة التحقق الهندسي",
      th_spec: "المواصفة المنفّذة فعلياً",
      th_status: "نتيجة الفحص الموثّقة",
      ar1_l: "محرك حدود الغاز المغلق (Fail-Closed)",
      ar1_s: "حظر تلقائي فوري لـ O2 (<19.5% أو >23.5%)، LEL (>0% للعمل الساخن والمحصور)، H2S (>=10 ppm)، CO (>=25 ppm)، مع إيقاف أي قراءة فارغة أو فاسدة.",
      ar2_l: "دعم العربية الميدانية والأرقام الهندية",
      ar2_s: "قبول مباشر للأرقام العربية الهندية (٠-٩ و٫) ومطابقة معادلات الإكسل لكلمات «عمل ساخن / حيز محصور» بنفس صرامة الإنجليزية.",
      ar3_l: "أمن الواجهة (DOM XSS Hardened)",
      ar3_s: "إزالة تامة لـ innerHTML وبناء DOM آمن بـ createElement و textContent فقط، مع فحص انتهاء صلاحية شهادات WPR/AGT.",
      ar4_l: "المرحلة الثانية المشتركة (v2 Co-Dev)",
      ar4_s: "جاهز معمارياً للتوسع مع أرامكو ديجتال نحو: اعتمادات رقمية متعددة الأدوار، ربط SIMOPS و SAP/ServiceNow، وطبقة ذكاء اصطناعي للتنبؤ بأسباب الرفض.",
      er1_h: "عقد ربط API قرائي لمنصة IAP / e-PTW / SAP",
      er1_p: "بوابة فحص مسبقة للقراءة فقط (POST /api/v1/pre-ptw/validate) تُخرج قرار PASS/STOP_WORK موثّقاً بقواعد فيزيائية، مع إلزام الاعتماد البشري (Human-in-the-Loop) و0 كتابة آلية على أنظمة e-PTW الإنتاجية.",
      er2_h: "السيادة الوطنية (PDPL) وأمن CCC / SACS-002",
      er2_p: "نشر داخل المملكة 100% (On-Premise أو السحابة السيادية داخل بيئة IAP)، 0 خروج لبيانات إلى نماذج خارجية، 0 جمع لبيانات شخصية للعمال، وجاهزية لمتطلبات Aramco CCC (SACS-002).",
      er3_h: "حماية الملكية الفكرية قبل الإفصاح (SAIP)",
      er3_p: "مسار تسجيل اختياري واضح لحقوق برمجيات الحاسب لدى الهيئة السعودية للملكية الفكرية (saip.gov.sa) قبل أي إفصاح تقني عميق أو مراجعة كود تحت NDA.",
      er4_h: "عرض تنفيذي موحّد 90 ثانية + توافق Capgemini / IAP",
      er4_p: "متناغم مع توسّع أرامكو ديجتال في الذكاء الاصطناعي الصناعي والسلامة التشغيلية (بما فيها اتفاقية Capgemini في 4 ديسمبر 2026)، مع إثبات عملي فوري في 3 خطوات.",
      demo_h: "اختبر المحرك بنفسك خلال 60 ثانية — بدون تثبيت وبدون تسجيل",
      demo_p: "افتح التطبيق الميداني الحي واضغط زر «عرض خطر H2S» لرؤية الإغلاق الأحمر الفوري (STOP WORK - EVACUATE)، ثم اضغط «عرض تصريح آمن» لمقارنة السلوك المغلق للأمان على حاسوبك أو جوالك.",
      demo_btn1: "تشغيل العرض التنفيذي الموحّد (90 ثانية)",
      demo_btn2: "استعراض 5 نماذج جاهزية خليجية",
      demo_btn3: "بطاقات راحة العمال (5 لغات)",
      path_kicker: "مسارات التبنّي والاستثمار والتطوير المشترك",
      path_h2: "ثلاثة مسارات عملية لتبنّي WPR NEXORA وتمويله داخل منظومة أرامكو ديجتال",
      path_lead: "صُمّمت هذه المسارات لتمنح لجان أرامكو ديجتال (والأذرع المساندة مثل LAB7 و Wa'ed Ventures و Aramco Ventures) مرونة كاملة تبدأ من تجربة منخفضة المخاطر وتتصاعد نحو التطوير المشترك والتمويل والاستقطاب الكامل.",
      pa_h: "تجربة ميدانية 90 يوماً (Pilot-to-Funding)",
      pa_sub: "مسار الإثبات السريع والتمويل المشروط بالنتائج",
      pa_1: "نشر أوفلاين منخفض المخاطر على 1 إلى 3 مواقع مقاولين دون أي تعديل على أنظمة أرامكو الأساسية.",
      pa_2: "مؤشرات قياس واضحة: خفض رفض التصاريح المبدئي، 0 تجاوز لحدود الغاز، واعتماد بطاقات الـ 5 لغات.",
      pa_3: "تقرير أداء تنفيذي عند اليوم 90 يفعّل تلقائياً الانتقال إلى المسار B (التطوير المشترك) أو المسار C (التمويل البذري).",
      pa_btn: "تجهيز طلب مسار A",
      pb_h: "الاحتضان والتطوير المشترك والدمج في المنصة (v2)",
      pb_sub: "بناء الجيل الثاني داخل منظومة أرامكو ديجتال و LAB7",
      pb_1: "تطوير مشترك لـ WPR NEXORA v2 بالتعاون مع وحدة الحلول الصناعية الرقمية والمنصات في أرامكو ديجتال أو عبر استوديو بناء الشركات LAB7.",
      pb_2: "دمج واجهات API مع Aramco Digital Marketplace وحلول كشف الغاز وأتمتة سير العمل (ServiceNow / SAP / SIMOPS).",
      pb_3: "إدراج المؤسس كشريك تقني وميداني سعودي يقود المواءمة مع فرق السلامة والمقاولين.",
      pb_btn: "تجهيز طلب مسار B",
      pc_h: "التمويل البذري أو الشراكة الاستراتيجية أو الاستحواذ",
      pc_sub: "الاستثمار المؤسسي أو استقطاب الملكية الفكرية الوطنية",
      pc_1: "جولة تمويل بذري (Seed) أو رعاية استراتيجية عبر أرامكو ديجتال بالتكامل مع Wa'ed Ventures أو Aramco Ventures.",
      pc_2: "إمكانية تأسيس شراكة حصرية للقطاع الصناعي في المملكة والخليج أو استحواذ مؤسسي منظم على الملكية الفكرية.",
      pc_3: "أثر مباشر على توطين التقنية الصناعية (IKTVA / رؤية 2030) ورفع معايير السلامة لدى المقاولين.",
      pc_btn: "تجهيز طلب مسار C",
      cred_kicker: "سجل المؤسس والاعتمادات الموثّقة",
      cred_h2: "مؤسس سعودي ميداني يجمع بين عمليات الشرقية والابتكار الموثّق",
      cr1_h: "SAIF 2026 — ميدالية برونزية",
      cr1_p: "معرض الأمن والابتكار (الرياض، 24–26 نوفمبر 2026، رقم SAIF140220، المركز 995، معتمد من IFIA، وزارة الداخلية وأكاديمية طويق، ضمن 1,200+ ابتكار).",
      cr2_h: "Kanz AI — تصنيف ذهبي (#1 Google)",
      cr2_p: "شهادات KANZ-ATT-B9130590EC و KANZ-ADV-3166 (يوليو 2026) لمشروع مساعد تصاريح العمل بالذكاء الاصطناعي.",
      cr3_h: "غينيس للأرقام القياسية — AI",
      cr3_p: "مشارك موثّق في أكبر درس ذكاء اصطناعي مسجّل في موسوعة غينيس (1 من 14,075 مشاركاً، 15 يوليو 2026) + شهادات SDAIA و Mercor Agents.",
      cr4_h: "6+ سنوات عمليات ميدانية بالشرقية",
      cr4_p: "سعيد بن سعود القحطاني — مستلم تصاريح عمل وفاحص غازات معتمد سابقاً (Halliburton، ناصر الهزاع، Kentz) ودبلوم تقنية تشغيل الرافعات (SPSP الدمام، معدل 4.46/5).",
      disc_t: "إخلاء مسؤولية وحوكمة مهنية إلزامية:",
      disc_b: "WPR NEXORA مشروع تقني سعودي مستقل للجاهزية المسبقة لتصاريح العمل، وهو أداة مساندة للسلامة لا تحل محل أنظمة التصاريح الرسمية المعتمدة ولا تصدر شهادات WPR أو AGT، ولا يدّعي أي اعتماد أو رعاية أو شراكة قائمة مع أرامكو السعودية أو أرامكو ديجتال قبل إبرام اتفاق رسمي. جميع النماذج مصاغة بأسلوب مستقل تماماً دون نسخ أي نصوص مملوكة لجهات تشغيلية.",
      foot_sub: "منصة سعودية سيادية لجاهزية تصاريح العمل والسلامة الصناعية — مخصّصة للشراكة والاحتضان والتمويل مع أرامكو ديجتال.",
      mod_title: "تجهيز طلب جلسة تقييم تقني وشراكة (أرامكو ديجتال)",
      mod_note: "يُولّد هذا النموذج ملخصاً تنفيذياً جاهزاً للنسخ أو الحفظ محلياً فقط — لا يُرسل أي بيانات عبر الإنترنت ولا يتضمن أي دفع أو بيع تجاري.",
      f_org: "الجهة / وحدة العمل في أرامكو ديجتال أو المنظومة",
      f_name: "الاسم والمنصب",
      f_path: "مسار التبنّي المقترح",
      f_notes: "نطاق الاهتمام أو الملاحظات",
      f_submit: "توليد الملخص التنفيذي محلياً",
      f_copy: "نسخ الملخص",
      f_dl: "تحميل ملف TXT"
    },
    en: {
      brand_sub: "Strategic Partnership, Co-Development & Funding Proposal — Aramco Digital",
      nav_home: "Main Showcase",
      nav_align: "Aramco Digital Fit",
      nav_arch: "Architecture & Audit",
      nav_pathways: "Adoption & Funding",
      nav_demo: "90s Executive Demo",
      nav_cta: "Request Technical Briefing",
      chip: "Exclusive National Proposal for Aramco Digital · Partnership · Incubation · Co-Development · Seed Funding",
      hero_h1: "Sovereign Pre-PTW AI Safety Copilot — Built for Aramco Digital's Industrial AI Platform (IAP)",
      hero_lead: "WPR NEXORA is an independent, offline-first, fail-closed Saudi industrial safety platform closing the highest-risk operational gap before permits enter enterprise systems: O2/LEL/H2S/CO gas-test errors, pre-permit readiness failures, and multi-language field communication gaps across contractor crews. Ready immediately for a 90-day pilot leading directly into incubation, co-development, strategic partnership, or seed investment.",
      cta_primary: "Generate Executive Briefing Request",
      cta_demo: "Run 90-Second Unified Executive Demo",
      hero_note: "100% independent Saudi initiative — no existing endorsement or partnership with Saudi Aramco or Aramco Digital is claimed prior to formal evaluation and agreement · 0 SAR worker burden · 0 punitive surveillance.",
      panel_title: "Immediate Readiness for Aramco Digital Committees",
      m1_v: "52 / 52",
      m1_l: "Automated fail-closed physics tests (pytest) + 11/11 JS parity & 0 DOM XSS vulnerabilities",
      m2_v: "6+ Years",
      m2_l: "Direct Eastern Province oil & gas field operations (WPR & gas testing: Halliburton / Kentz / Nassir Hazza)",
      m3_v: "SAIF 2026 + Kanz Gold",
      m3_l: "Bronze Medal SAIF140220 (Rank 995) · Kanz AI Gold (#1 on Google) · Guinness AI Participant",
      m4_v: "90 Days",
      m4_l: "Structured Pilot-to-Funding bridge into Aramco Digital, LAB7 & Wa'ed Ventures",
      align_kicker: "Saudi National Industrial-AI Value Proposition · Vision 2030",
      align_h2: "Why WPR NEXORA Fits Naturally Into Aramco Digital's Industrial AI Stack",
      align_lead: "Aramco Digital is building the Kingdom's industrial AI backbone across Digital Industrial Solutions, Digital Platforms, and Industrial AI Services. WPR NEXORA closes the critical 'last mile' of contractor pre-permit readiness upstream of enterprise ePTW platforms.",
      al1_h: "Direct Complement to Digital Industrial Solutions",
      al1_p: "Complements Aramco Digital's live Gas Leak Detection and Environmental Monitoring solutions by placing a deterministic fail-closed pre-permit safety gate directly in the hands of Work Permit Receivers.",
      al2_h: "100% Sovereign Saudi IP from the Eastern Province",
      al2_p: "Pure Saudi-owned intellectual property with zero foreign vendor lock-in, engineered by a Saudi field practitioner who experienced permit rejections, crew standby delays, and H2S/confined-space hazards firsthand.",
      al3_h: "Zero-Leak Offline-First Architecture",
      al3_p: "Executes 100% locally in remote industrial sites with zero cloud telemetry in v1, eliminating data-leakage risk while remaining architecturally ready for v2 deployment inside Aramco Digital's sovereign industrial cloud.",
      al4_h: "Worker Dignity & 5-Language Compliance",
      al4_p: "Employer-funded 5-language field safety & heat-stress relief cards (Arabic, English, Urdu, Hindi, Tagalog) with 0 SAR burden on workers and strict prohibition of punitive surveillance.",
      arch_kicker: "Verified Engineering · Red-Team Hardened",
      arch_h2: "Fail-Closed Safety Architecture Verified Against Hostile Inputs",
      arch_lead: "Hardened through a full Red-Team audit with zero open critical vulnerabilities and 100% behavioral parity across Python, JavaScript, and bilingual Excel safety validators.",
      th_layer: "Engineering Verification Layer",
      th_spec: "Implemented Specification",
      th_status: "Verified Audit Result",
      ar1_l: "Deterministic Fail-Closed Gas Gate",
      ar1_s: "Immediate automatic block for O2 (<19.5% or >23.5%), LEL (>0% for Hot Work / Confined Space), H2S (>=10 ppm), CO (>=25 ppm), and any blank, malformed, or out-of-range inputs.",
      ar2_l: "Field Arabic & Arabic-Indic Numerals",
      ar2_s: "Native parsing of Arabic-Indic digits (٠-٩ and ٫) and full bilingual Excel formula parity for Arabic Hot Work / Confined Space keywords.",
      ar3_l: "Frontend Security (DOM XSS Hardened)",
      ar3_s: "Zero innerHTML across the entire codebase (safe createElement + textContent DOM construction only), plus fail-closed WPR/AGT certificate expiry checks.",
      ar4_l: "v2 Co-Development Readiness",
      ar4_s: "Cleanly modularized to co-develop v2 inside Aramco Digital: multi-role digital approvals, SIMOPS & SAP/ServiceNow workflow integration, and AI-assisted permit-rejection analytics.",
      er1_h: "Read-Only API Contract for IAP / e-PTW / SAP",
      er1_p: "Deterministic pre-permit gate (POST /api/v1/pre-ptw/validate) outputting PASS/STOP_WORK + rule trace with mandatory human-in-the-loop sign-off and zero autonomous writes to production e-PTW.",
      er2_h: "Saudi PDPL Sovereignty & Aramco CCC / SACS-002",
      er2_p: "100% in-Kingdom on-premise or sovereign cloud deployment inside Aramco Digital's IAP enclave, zero foreign LLM egress, zero worker PII telemetry, aligned to Aramco CCC (SACS-002).",
      er3_h: "Pre-Disclosure IP Protection (SAIP)",
      er3_p: "Structured Saudi Authority for Intellectual Property (saip.gov.sa) software copyright registration checklist prior to deep technical disclosure or NDA code review.",
      er4_h: "90s Unified Executive Demo + IAP / Capgemini Fit",
      er4_p: "Directly aligned with Aramco Digital's Industrial AI Platform (IAP) and 4 Dec 2026 Capgemini Industrial AI teaming agreement for operational efficiency, safety, and resilience.",
      demo_h: "Verify the Engine Yourself in 60 Seconds — Zero Install, Zero Login",
      demo_p: "Launch the live offline Field App, click 'Load H2S Hazard Demo' to trigger an immediate red STOP WORK - EVACUATE block, then click 'Load Safe Permit Demo' to inspect deterministic fail-closed validation on desktop or mobile.",
      demo_btn1: "Launch 90-Second Executive Demo",
      demo_btn2: "Inspect 5 GCC Readiness Forms",
      demo_btn3: "Inspect 5-Language Worker Relief Cards",
      path_kicker: "Structured Adoption, Co-Development & Funding Pathways",
      path_h2: "Three Practical Pathways to Adopt, Co-Develop & Fund WPR NEXORA Inside Aramco Digital",
      path_lead: "Designed for Aramco Digital leadership and supporting Aramco innovation arms (LAB7, Wa'ed Ventures, Aramco Ventures) to move smoothly from a low-risk field pilot into incubation, co-development, and seed investment.",
      pa_h: "90-Day Industrial AI & HSE Pilot (Pilot-to-Funding)",
      pa_sub: "Low-risk field proof unlocking structured funding",
      pa_1: "Zero-disruption offline deployment across 1–3 contractor sites with zero modification to core Aramco systems.",
      pa_2: "Clear KPIs: pre-permit rejection reduction, zero gas-limit bypasses, and 5-language worker relief adoption.",
      pa_3: "Day-90 executive validation report directly triggering Pathway B (Co-Development) or Pathway C (Seed Funding).",
      pa_btn: "Prepare Pathway A Brief",
      pb_h: "Incubation, Co-Development & Platform Integration (v2)",
      pb_sub: "Co-building v2 inside Aramco Digital & LAB7",
      pb_1: "Joint v2 product engineering with Aramco Digital's Digital Industrial Solutions / Digital Platforms units or LAB7 Venture Building Studio.",
      pb_2: "API integration into Aramco Digital Marketplace, Gas Leak Detection ecosystems, and enterprise workflows (ServiceNow / SAP / SIMOPS).",
      pb_3: "Founder embedded as Saudi field & technical partner leading HSE and contractor alignment.",
      pb_btn: "Prepare Pathway B Brief",
      pc_h: "Seed Investment, Strategic Partnership or IP Acquisition",
      pc_sub: "Institutional venture backing or sovereign IP adoption",
      pc_1: "Seed investment or strategic sponsorship anchored by Aramco Digital alongside Wa'ed Ventures or Aramco Ventures.",
      pc_2: "Exclusive KSA/GCC industrial partnership or structured institutional acquisition of sovereign Saudi safety IP.",
      pc_3: "Direct contribution to IKTVA / Vision 2030 industrial-tech localization and contractor safety excellence.",
      pc_btn: "Prepare Pathway C Brief",
      cred_kicker: "Verified Founder Pedigree & National Credentials",
      cred_h2: "Saudi Field Practitioner Combining Eastern Province Operations with Verified AI Innovation",
      cr1_h: "SAIF 2026 — Bronze Medal",
      cr1_p: "Security & Innovation Fair (Riyadh, 24–26 Nov 2026, ID SAIF140220, Rank 995, IFIA-accredited, Ministry of Interior & Tuwaiq Academy, 1,200+ innovations).",
      cr2_h: "Kanz AI — Gold Rating (#1 Google)",
      cr2_p: "Certificates KANZ-ATT-B9130590EC & KANZ-ADV-3166 (Jul 2026) for 'Digitizing Industrial Safety: The AI Work Permit Assistant'.",
      cr3_h: "Guinness World Records — AI",
      cr3_p: "Verified participant in the Guinness World Records AI lesson (1 of 14,075, 15 Jul 2026) plus SDAIA AI & Mercor Agents certificates.",
      cr4_h: "6+ Years Eastern Province Field Ops",
      cr4_p: "Saeed Saud Al-Qahtani — certified Work Permit Receiver & gas tester (Halliburton, Nassir Hazza, Kentz); Diploma in Crane Operation Technology (SPSP Dammam, GPA 4.46/5).",
      disc_t: "Mandatory Independence & Safety Governance Disclaimer:",
      disc_b: "WPR NEXORA is an independent Saudi pre-permit safety readiness project. It is a decision-support tool that does not replace official operator ePTW systems, does not issue WPR or AGT certifications, and claims no existing endorsement, sponsorship, or partnership with Saudi Aramco or Aramco Digital prior to formal agreement. All forms are independently authored without copying proprietary operator documents.",
      foot_sub: "Sovereign Saudi Permit-to-Work readiness & industrial safety platform — dedicated to strategic partnership, incubation & funding with Aramco Digital.",
      mod_title: "Prepare Executive Technical Briefing Request (Aramco Digital)",
      mod_note: "Generates a ready-to-copy or downloadable briefing summary locally only — transmits zero data externally and contains no commercial checkout.",
      f_org: "Entity / Aramco Digital Unit or Ecosystem Arm",
      f_name: "Name & Role",
      f_path: "Proposed Engagement Pathway",
      f_notes: "Scope of Interest or Notes",
      f_submit: "Generate Executive Brief Locally",
      f_copy: "Copy Summary",
      f_dl: "Download TXT"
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

  function openModal(pathway) {
    if (!modal) return;
    if (pathwaySelect && pathway) {
      for (const opt of pathwaySelect.options) {
        if (opt.value === pathway) {
          pathwaySelect.value = pathway;
          break;
        }
      }
    }
    if (briefOutput) briefOutput.hidden = true;
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => applyLang(currentLang === "ar" ? "en" : "ar"));
  }

  document.querySelectorAll(".open-brief-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-pathway") || ""));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const org = (document.getElementById("orgInput")?.value || "").trim();
      const name = (document.getElementById("nameInput")?.value || "").trim();
      const path = pathwaySelect ? pathwaySelect.value : "";
      const notes = (document.getElementById("notesInput")?.value || "").trim();
      const lines = [
        "WPR NEXORA — Aramco Digital Executive Briefing & Partnership Request",
        "====================================================================",
        "Date: " + new Date().toISOString().slice(0, 10),
        "Organization / Unit: " + org,
        "Contact Name & Role: " + name,
        "Proposed Pathway: " + path,
        "Notes: " + (notes || "15-minute live H2S fail-closed demo & 90-day pilot-to-funding review"),
        "Live Portal: https://saedalqhtani.github.io/wpr-readypack/aramco-digital.html",
        "60s Live Field Demo: https://saedalqhtani.github.io/wpr-readypack/field-app.html",
        "Founder: Saeed Saud Al-Qahtani (Founder, WPR NEXORA) | Kanz AI: https://ka.nz/ai/saeedalqahtani",
        "Governance: Independent Saudi safety-support tool; no claimed Aramco/Aramco Digital endorsement prior to formal agreement."
      ];
      if (briefText) briefText.value = lines.join("\n");
      if (briefOutput) briefOutput.hidden = false;
    });
  }

  if (copyBtn && briefText) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(briefText.value);
        copyBtn.textContent = currentLang === "ar" ? "تم النسخ ✓" : "Copied ✓";
        setTimeout(() => {
          copyBtn.textContent = TRANSLATIONS[currentLang].f_copy;
        }, 1800);
      } catch (_) {}
    });
  }

  if (downloadBtn && briefText) {
    downloadBtn.addEventListener("click", () => {
      const blob = new Blob([briefText.value], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "WPR_NEXORA_Aramco_Digital_Briefing_Request.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  applyLang("ar");
})();
