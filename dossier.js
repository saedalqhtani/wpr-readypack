(function () {
    "use strict";
    let lang = "ar";
    const T = {
      ar: {
        brand_sub: "الملف المؤسسي للتمويل والاستقطاب · 2026",
        nav_home: "المنصة الرئيسية",
        nav_problem: "الفجوة الاقتصادية",
        nav_arch: "المعمارية والحوكمة",
        nav_pilot: "تجربة 90 يوماً",
        nav_econ: "النموذج المالي",
        nav_cta: "طلب تجربة / فاتورة",
        hero_eyebrow: "WPR NEXORA · ملف الفحص النافي للجهالة (Institutional Due Diligence · 2026)",
        hero_title: "بنية جاهزية ميدانية صلبة (Fail-Closed) لتصاريح العمل وكرامة العمال في قطاع الطاقة والـ EPC",
        hero_lead: "منظومة سعودية مستقلة ممولة 100% من المنشأة (0 عبء مالي على العمال، 0 مراقبة عقابية) تقضي على أخطاء جاهزية ما قبل التصريح، وتعمل بدون إنترنت على أجهزة الميدان، ومبنية على خبرة عملية حقيقية في مواقع النفط والغاز بالمنطقة الشرقية.",
        cta_pilot: "طلب ميثاق تجربة ميدانية (90 يوماً)",
        cta_app: "معاينة التطبيق الميداني الأوفلاين",
        cta_print: "طباعة / حفظ كملف تنفيذي",
        hero_gov: "تنويه حوكمة واستقلالية: WPR NEXORA منصة مستقلة لجاهزية ما قبل التصريح ودعم السلامة الميدانية لمقاولي القطاع الصناعي الخليجي؛ لا تدّعي اعتماداً رسمياً من أرامكو السعودية أو سابك، ولا تمنح شهادة WPR/AGT، ولا تغني أبداً عن أجهزة فحص الغاز المعايرة أو الفحص الفعلي أو إجراءات تصاريح العمل المعتمدة في موقع العميل.",
        snap_kicker: "ملخص الصلابة الهندسية والتحقق الحي",
        snap_title: "حقائق مُختبرة ومُحققة (v1.1 Live)",
        snap_1: "26/26 اختبار أمان تلقائي ناجح (pytest) + مطابقة كاملة بين محرك Python و JavaScript لقاعدة الإغلاق الآمن (Fail-Closed).",
        snap_2: "5 صفحات حية بمعيار HTML5 (0 أخطاء تحقق) + 0 تسريب بيانات شخصية + عمل كامل بدون إنترنت.",
        snap_3: "بطاقات راحة وإيجاز 3 دقائق للعمال بـ 5 لغات ميدانية (العربية، الإنجليزية، الأردو، الهندية، التاغالوغ).",
        snap_4: "الميدالية البرونزية في معرض الأمن والابتكار SAIF 2026 (الرياض، رقم SAIF140220، ترتيب 995، معتمد من IFIA).",
        snap_5: "تصنيف ذهبي (GOLD) في Kanz AI (النتيجة #1 على Google) + مشاركة موثقة في موسوعة غينيس (1 من 14,075).",
        p1_t: "معرض الأمن والابتكار (الرياض)",
        p1_d: "24–26 نوفمبر 2026 · ID: SAIF140220 · Rank 995 · IFIA · وزارة الداخلية وأكاديمية طويق (3,000+ مشارك / 1,200+ ابتكار).",
        p2_t: "بورتفوليو Kanz AI الذهبي",
        p2_d: "الشهادتان KANZ-ATT-B9130590EC و KANZ-ADV-3166 (يوليو 2026) · مشروع مساعد تصاريح العمل الذكي · ka.nz/ai/saeedalqahtani.",
        p3_t: "خبرة ميدانية في نفط وغاز الشرقية",
        p3_d: "مستلم تصاريح عمل وفاحص غاز معتمد · هاليبرتون (2019–2020)، ناصر هزاع (2021–2023)، كينتز العربية السعودية (2025–2026).",
        prob_kicker: "01 · المشكلة الميدانية والأثر الاقتصادي",
        prob_title: "تكلفة رفض تصاريح العمل وتوقف الطواقم — فصل صارم بين الحقائق والافتراضات",
        prob_sub: "تلتزم WPR NEXORA بمنهجية فحص مؤسسي صريحة تميّز بوضوح بين الحقائق الهندسية الميدانية الموثقة وبين افتراضات النمذجة المالية الاسترشادية.",
        badge_fact: "حقيقة هندسية ميدانية موثقة",
        fact_h: "أسباب فشل الجاهزية قبل إصدار التصريح",
        fact_1: "نقص أو عدم اكتمال فحوصات الغازات الإلزامية (O2 / LEL / H2S / CO) أو تجاوز نافذة صلاحية القراءة (30 دقيقة) قبل بدء العمل الساخن أو دخول الأماكن المغلقة.",
        fact_2: "فجوة اللغة الميدانية بين مستلمي التصاريح والطواقم متعددة الجنسيات (العربية، الإنجليزية، الأردو، الهندية، التاغالوغ) أثناء إيجازات السلامة.",
        fact_3: "ضعف أو انقطاع الاتصال بالإنترنت داخل المنشآت الصناعية والمناطق المقيدة، مما يعطّل الأدوات السحابية التقليدية.",
        fact_4: "الاعتماد على جداول إكسل هشة تقبل قيماً فارغة أو سالبة أو غير رقمية (Fail-Open) وتمنح إشارة خضراء مضللة.",
        badge_assump: "افتراض نمذجة استرشادي (مصرّح به)",
        assump_h: "معادلة استرداد التكلفة لمقاولي الـ EPC",
        assump_1: "افتراض استرشادي لطاقم ميداني من 10 عمال ومشرفين بتكلفة وقوف محمّلة بين $45 و $85 للساعة/فرد = تعرض وقوف بين $450 و $850 للساعة الواحدة.",
        assump_2: "تأخير صباحي واحد لمدة 60–90 دقيقة بسبب نقص ورقة جاهزية أو فحص غاز متأخر يكلّف المقاول أكثر من كامل سعر باقة Pro Contractor Pack ($495 USD).",
        assump_3: "تخفيض حالات إعادة التقديم (Permit Re-submission) عبر الفحص المسبق المحلي يرفع إنتاجية الوردية ويقلص إجهاد الانتظار تحت الحرارة للعمال.",
        assump_4: "تُقاس الأرقام الفعلية لكل موقع خلال مرحلة التجربة الميدانية (90 يوماً) بدلاً من افتراضها مسبقاً.",
        kpi_1: "اختبارات سلامة Fail-Closed تلقائية ناجحة (pytest)",
        kpi_2: "عبء مالي على العامل الميداني (تمويل 100% من المنشأة)",
        kpi_3: "لغات لبطاقات راحة العمال وإيجاز الـ 3 دقائق",
        kpi_4: "تشغيل محلي بدون إنترنت وبدون مراقبة أو تتبع للأفراد",
        arch_kicker: "02 · المعمارية التقنية وحوكمة السلامة (Fail-Closed)",
        arch_title: "صلابة الأساس أولاً: منطق فيزيائي حتمي غير قابل للالتفاف",
        arch_sub: "تم بناء نواة WPR NEXORA بمبدأ الإغلاق الآمن الحتمي (Deterministic Fail-Closed) وليس بالاعتماد على إجابات ذكاء اصطناعي عشوائية في قرارات الغاز والعزل.",
        th_layer: "طبقة الحوكمة",
        th_rule: "القاعدة الهندسية المطبّقة في v1.1",
        th_proof: "آلية التحقق والإثبات",
        r1_c1: "عتبات فحص الغازات الحتمية",
        r1_c2: "الأكسجين O2 ضمن 19.5%–23.5%، القابل للاشتعال LEL يساوي 0% للعمل الساخن و<10% للأماكن المغلقة، كبريتيد الهيدروجين H2S < 10 ppm، وأول أكسيد الكربون CO < 25 ppm.",
        r2_c1: "منع الالتفاف والقيم الشاذة",
        r2_c2: "رفض تلقائي لأي محاولة تعطيل فحص الغاز في العمل الساخن أو الأماكن المغلقة (GAS-BYPASS)، ورفض القيم الفارغة أو السالبة أو NaN/Infinity أو تجاوز 30 دقيقة.",
        r3_c1: "العمل بدون إنترنت والخصوصية",
        r3_c2: "التطبيق الميداني (field-app.html) يعمل 100% داخل المتصفح محلياً بدون خوادم تتبع أو تسجيل مواقع العمال، وأزرار بحجم >=48px ملائمة للقفازات.",
        r4_c1: "الشمولية اللغوية وراحة العمال",
        r4_c2: "5 نماذج جاهزية خليجية (Confined Space, Hot Work, Excavation, LOTO, SIMOPS) + بطاقات راحة وإجهاد حراري وإيقاف عمل آمن بـ 5 لغات.",
        r5_c1: "الأمان المؤسسي والامتثال",
        r5_c2: "عدم نسخ نصوص أرامكو (GI 2.100) أو سابك (SHEM) الحصرية، وعدم كشف أي IBAN أو أرقام شخصية في الكود العام، ومواءمة عامة مع ISO 45001 و OSHA.",
        pilot_kicker: "03 · إطار التجربة الميدانية المؤسسية (90-Day Enterprise Pilot)",
        pilot_title: "خطة تشغيل منخفضة المخاطر لمقاولي أرامكو والشركات الكبرى (1–3 طواقم)",
        pilot_sub: "تُنفّذ التجربة كطبقة جاهزية موازية قبل التقديم الرسمي للتصريح، بدون أي تعديل على أنظمة التصاريح المعتمدة لدى المشغّل، وبمؤشرات أداء قابلة للقياس الميداني.",
        pt_phase: "المرحلة",
        pt_scope: "نطاق التنفيذ الميداني",
        pt_kpi: "مؤشرات الأداء القابلة للقياس (KPIs)",
        p30_s: "قياس خط الأساس (Baseline) لنسب رفض التصاريح وأوقات الانتظار، وتهيئة التطبيق الأوفلاين وبطاقات اللغات الـ 5 لـ 1–3 طواقم مقاولين.",
        p30_k: "توثيق معدل إعادة التقديم الأساسي + تدريب 100% من مستلمي التصاريح في العينة خلال أقل من 45 دقيقة.",
        p60_s: "تشغيل ميداني فعلي للفحص المسبق (Fail-Closed Pre-Check) وإيجازات الـ 3 دقائق متعددة اللغات قبل التوجه لمصدر التصريح (Issuer).",
        p60_k: "قياس انخفاض أخطاء الاكتمال قبل التقديم، وتقليص زمن وقوف الطاقم الصباحي، ومعدل رضا العمال عن وضوح الإيجاز.",
        p90_s: "تدقيق نتائج السلامة والوقت مع إدارة الـ HSE لدى المقاول، وتسليم تقرير الأثر التنفيذي، وقرار الترخيص التجاري السنوي.",
        p90_k: "تقرير مقارنة قبل/بعد (Before/After Audit) + حسم قرار التوسع لمواقع إضافية أو دمج خطة تطوير v2.0.",
        econ_kicker: "04 · النموذج التجاري واقتصاديات الوحدة (Unit Economics)",
        econ_title: "تسعير مؤسسي واضح بهامش إجمالي مرتفع و0 ريال تكلفة على العامل",
        econ_sub: "الأسعار الحالية لحزمة WPR ReadyPack v1.1 منشورة وحية بعملة الدولار الأمريكي (مع معادل الريال السعودي عند سعر الصرف الثابت 3.75 ريال/دولار)، وتدعم التوسع نحو التراخيص السنوية للمواقع.",
        et_tier: "الفئة التجارية",
        et_usd: "السعر (USD)",
        et_sar: "المعادل (SAR · 3.75)",
        et_target: "الشريحة المستهدفة",
        et_t1: "مشرفو السلامة ومقاولو الباطن (طاقم واحد / موقع واحد).",
        et_t2: "شركات المقاولات النشطة في قطاع النفط والغاز والـ EPC (متعدد الطواقم).",
        et_t3: "مجموعات المقاولات الكبرى وإدارات الـ HSE متعددة المواقع مع تهيئة مؤسسية.",
        et_lic: "Enterprise Site License (مسار v2.0 السنوي)",
        et_t4: "ترخيص سنوي مستهدف للمواقع الكبرى بعد نجاح تجربة الـ 90 يوماً (تقدير مستقبلي مصرّح به).",
        pay_title: "قنوات الفوترة والتعاقد المؤسسي (3 B2B Channels)",
        pay_sub: "لا تُعرض أي حسابات بنكية أو أرقام IBAN في الكود العام — تصدر التفاصيل البنكية الرسمية حصرياً عبر فاتورة B2B أو أمر شراء معتمد.",
        pay_c1: "دفع إلكتروني فوري للباقات القياسية عبر الرابط الرسمي المباشر (PLB-B23PG3LKZR69).",
        pay_c2: "تحويل بنكي دولي بالدولار عبر فاتورة B2B رسمية لشركات الـ EPC الإقليمية والعالمية.",
        pay_c3: "تحويل محلي بالريال السعودي عبر فاتورة أمر شراء رسمية للمنشآت والمقاولين داخل المملكة.",
        disc_h: "إقرار الحوكمة القانونية والحدود التشغيلية (Mandatory Governance Boundary)",
        disc_p: "تم تطوير WPR NEXORA كمنصة سعودية مستقلة لجاهزية ما قبل التصريح ودعم كرامة وسلامة العمال في بيئات العمل الصناعية. لا تمثل المنصة ولا تدّعي أي اعتماد رسمي أو رعاية من أرامكو السعودية أو سابك أو أي جهة تنظيمية، ولا تمنح شهادة WPR/AGT، ولا تحل محل أجهزة فحص الغاز المعايرة أو الفحص الميداني الفعلي أو توقيع مصدر التصريح المعتمد. جميع التوقعات المالية المستقبلية وافتراضات وقت التوقف مصنّفة صراحةً كافتراضات نمذجة استرشادية تخضع للتحقق الميداني خلال تجربة الـ 90 يوماً.",
        modal_title: "مولّد طلب تجربة مؤسسية / فاتورة B2B",
        lbl_tier: "المسار / الباقة المطلوبة",
        lbl_company: "اسم الجهة / الشركة",
        lbl_contact: "اسم المسؤول والمنصب",
        lbl_channel: "قناة الدفع / الإجراء",
        lbl_sites: "عدد المواقع / الطواقم",
        btn_gen: "توليد ملخص الطلب المؤسسي",
        lbl_brief: "ملخص جاهز للنسخ أو التنزيل",
        btn_copy: "نسخ الملخص",
        btn_dl: "تنزيل .txt"
      },
      en: {
        brand_sub: "Institutional Funding & Adoption Dossier · 2026",
        nav_home: "Main Storefront",
        nav_problem: "Economic Gap",
        nav_arch: "Architecture & Safety",
        nav_pilot: "90-Day Pilot",
        nav_econ: "Unit Economics",
        nav_cta: "Request Pilot / Invoice",
        hero_eyebrow: "WPR NEXORA · Institutional Due Diligence Dossier (2026)",
        hero_title: "Fail-Closed Pre-Permit Readiness & Worker Dignity Infrastructure for Energy & EPC Contractors",
        hero_lead: "An independent Saudi-built, 100% employer-funded platform (zero worker financial burden, zero punitive surveillance) that eliminates pre-permit readiness failures, runs 100% offline in restricted field zones, and is engineered from real Eastern Province oil & gas operations.",
        cta_pilot: "Request 90-Day Enterprise Pilot Charter",
        cta_app: "Launch Offline Field App",
        cta_print: "Print / Save Executive Brief",
        hero_gov: "Governance & Independence Notice: WPR NEXORA is an independent pre-permit readiness and fail-closed safety-support platform for GCC industrial contractor workflows. It claims no official endorsement or certification by Saudi Aramco or SABIC, grants no WPR/AGT certification, and never replaces calibrated gas monitors, physical inspection, or authorized site PTW sign-off.",
        snap_kicker: "Engineering Solidity & Live Verification",
        snap_title: "Audited Facts (v1.1 Live Production)",
        snap_1: "26/26 automated fail-closed safety tests passing (pytest) with full Python/JavaScript engine parity.",
        snap_2: "5 live HTML5 pages (0 validation errors), 0 personal data leaks, and 100% offline browser execution.",
        snap_3: "5-language worker relief & 3-minute briefing cards (Arabic, English, Urdu, Hindi, Tagalog).",
        snap_4: "Bronze Medal at SAIF 2026 (Riyadh, ID SAIF140220, Rank 995, IFIA-accredited, Ministry of Interior & Tuwaiq Academy).",
        snap_5: "Kanz AI GOLD Rating (#1 on Google: ka.nz/ai/saeedalqahtani) + Guinness World Records AI lesson participant (1 of 14,075).",
        p1_t: "Security & Innovation Fair (Riyadh)",
        p1_d: "24–26 Nov 2026 · ID: SAIF140220 · Rank 995 · IFIA · Ministry of Interior & Tuwaiq Academy (3,000+ participants / 1,200+ innovations).",
        p2_t: "Kanz AI Gold Portfolio",
        p2_d: "Certificates KANZ-ATT-B9130590EC & KANZ-ADV-3166 (Jul 2026) · AI Work Permit Assistant · ka.nz/ai/saeedalqahtani.",
        p3_t: "Eastern Province Oil & Gas Field Pedigree",
        p3_d: "Certified WPR & Gas Tester · Halliburton (2019–2020), Nassir Hazza (2021–2023), Saudi Arabian Kentz (2025–2026).",
        prob_kicker: "01 · Field Problem & Economic Exposure",
        prob_title: "Cost of PTW Rejections & Crew Standby — Strict Fact vs. Assumption Separation",
        prob_sub: "WPR NEXORA applies institutional due-diligence discipline: verified field engineering facts are strictly separated from explicitly labeled benchmark modeling assumptions.",
        badge_fact: "Verified Field Engineering Fact",
        fact_h: "Root Causes of Pre-Permit Readiness Failure",
        fact_1: "Incomplete mandatory gas readings (O2 / LEL / H2S / CO) or stale readings exceeding the 30-minute recency window before hot work or confined-space entry.",
        fact_2: "Multilingual communication friction between permit receivers and diverse crews (Arabic, English, Urdu, Hindi, Tagalog) during pre-shift safety briefings.",
        fact_3: "Restricted or zero cellular/cloud connectivity inside industrial plants and remote oilfields, rendering cloud-only SaaS unusable at the workface.",
        fact_4: "Fragile spreadsheet templates that fail open on blank, negative, or non-numeric entries—producing false green clearance signals.",
        badge_assump: "Explicitly Labeled Modeling Assumption",
        assump_h: "Contractor Payback Math (Illustrative Benchmark)",
        assump_1: "Illustrative 10-worker field crew at $45–$85/hr fully burdened standby cost represents $450–$850/hr in idle exposure during permit holds.",
        assump_2: "Preventing a single 60–90 minute morning standby delay recovers more than the entire $495 USD Pro Contractor Pack price.",
        assump_3: "Structured local pre-checks reduce permit re-submissions while sparing field crews exhausting heat-exposure delays at permit offices.",
        assump_4: "Actual site-specific baseline and reduction percentages are measured empirically during the 90-Day Pilot rather than assumed.",
        kpi_1: "Automated Fail-Closed Safety Tests Passing (pytest)",
        kpi_2: "Financial Burden on Field Workers (100% Employer-Funded)",
        kpi_3: "Languages for Worker Relief & 3-Min Briefing Cards",
        kpi_4: "Local Offline Execution with Zero Worker Surveillance",
        arch_kicker: "02 · Technical Architecture & Fail-Closed Safety Governance",
        arch_title: "Foundation First: Deterministic Physical Logic That Cannot Be Bypassed",
        arch_sub: "WPR NEXORA's core safety engine enforces deterministic fail-closed rules rather than probabilistic AI guesses on gas thresholds or energy isolation.",
        th_layer: "Governance Layer",
        th_rule: "Deterministic Rule Enforced in v1.1",
        th_proof: "Verification Proof",
        r1_c1: "Deterministic Gas Thresholds",
        r1_c2: "O2 within 19.5%–23.5%, LEL = 0% for Hot Work & <10% for Confined Space, H2S < 10 ppm, and CO < 25 ppm.",
        r2_c1: "Anti-Bypass & Strict Parsing",
        r2_c2: "Automatic rejection of gas-test bypass on Hot Work or Confined Space (GAS-BYPASS), plus strict rejection of null, negative, NaN/Inf, or >30-minute readings.",
        r3_c1: "Offline-First & Zero Surveillance",
        r3_c2: "field-app.html executes 100% locally in-browser with zero telemetry servers, zero GPS worker tracking, and glove-friendly >=48px touch controls.",
        r4_c1: "Multilingual Worker Dignity",
        r4_c2: "5 GCC readiness forms (Confined Space, Hot Work, Excavation, LOTO, SIMOPS) plus 5-language heat-stress, hydration, and Stop-Work Authority cards.",
        r5_c1: "IP & Privacy Compliance",
        r5_c2: "Zero verbatim Aramco (GI 2.100) or SABIC (SHEM) proprietary text, zero public IBAN/PII exposure, aligned conceptually with ISO 45001 & OSHA.",
        pilot_kicker: "03 · 90-Day Enterprise Pilot Framework",
        pilot_title: "Low-Risk Validation Protocol for Aramco Ecosystem & Tier-1 EPC Contractors (1–3 Crews)",
        pilot_sub: "Deployed as a parallel pre-permit readiness layer with zero disruption to official operator PTW systems and auditable before/after KPIs.",
        pt_phase: "Phase",
        pt_scope: "Field Execution Scope",
        pt_kpi: "Auditable KPIs",
        p30_s: "Baseline permit rejection rates and morning standby minutes; deploy offline field app & 5-language relief cards across 1–3 contractor crews.",
        p30_k: "Documented baseline re-submission rate + 100% WPR onboarding completed in under 45 minutes.",
        p60_s: "Active daily Fail-Closed pre-checks and 3-minute multilingual crew briefings prior to presenting permits to the authorized Issuer.",
        p60_k: "Measured drop in pre-submission completeness errors, reduced morning standby minutes, and worker briefing clarity feedback.",
        p90_s: "Joint HSE & Operations audit of safety/time impact, executive report delivery, and commercial site-licensing decision.",
        p90_k: "Audited Before/After KPI report + go/no-go decision for multi-site rollout or v2.0 enterprise customization.",
        econ_kicker: "04 · Commercial Model & Unit Economics",
        econ_title: "Transparent B2B Pricing, High Gross Margin, Zero Worker Cost",
        econ_sub: "Current WPR ReadyPack v1.1 tiers are live in USD (with SAR equivalents at the fixed 3.75 SAR/USD peg), scaling into annual enterprise site licenses post-pilot.",
        et_tier: "Commercial Tier",
        et_usd: "Price (USD)",
        et_sar: "Equivalent (SAR · 3.75)",
        et_target: "Target Segment",
        et_t1: "HSE supervisors and specialized subcontractors (single crew / single site).",
        et_t2: "Active Oil & Gas and EPC contractors managing multiple field crews.",
        et_t3: "Major contractor groups and multi-site HSE departments with team rollout.",
        et_lic: "Enterprise Site License (v2.0 Annual Track)",
        et_t4: "Target annual multi-crew site license following a verified 90-day pilot (explicitly labeled future target).",
        pay_title: "3 B2B Billing & Procurement Channels",
        pay_sub: "For institutional security, no IBANs or bank account numbers appear in public code—wire instructions are issued exclusively on official B2B invoices or POs.",
        pay_c1: "Instant online checkout for standard packs via official PayPal Business link (PLB-B23PG3LKZR69).",
        pay_c2: "International USD wire transfer via formal B2B invoice for regional and global EPC firms.",
        pay_c3: "Local SAR bank transfer via formal purchase-order invoice for Saudi & GCC entities.",
        disc_h: "Mandatory Legal & Operational Governance Boundary",
        disc_p: "WPR NEXORA is an independent Saudi pre-permit readiness and worker-dignity safety-support platform. It claims no official endorsement, accreditation, or sponsorship by Saudi Aramco, SABIC, or any regulatory authority, does not confer WPR/AGT certification, and never substitutes for calibrated gas detectors, physical site inspection, or authorized Permit Issuer sign-off. All financial projections and standby-cost benchmarks are explicitly labeled modeling assumptions subject to empirical validation during a 90-day pilot.",
        modal_title: "Enterprise Pilot / B2B Invoice Brief Generator",
        lbl_tier: "Requested Track / Package",
        lbl_company: "Organization / Contractor Name",
        lbl_contact: "Contact Name & Title",
        lbl_channel: "Payment / Review Channel",
        lbl_sites: "Sites / Crews Scope",
        btn_gen: "Generate Institutional Brief",
        lbl_brief: "Ready-to-Copy Institutional Brief",
        btn_copy: "Copy Brief",
        btn_dl: "Download .txt"
      }
    };

    const langToggle = document.getElementById("langToggle");
    function applyLang(next) {
      lang = next;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      langToggle.textContent = lang === "ar" ? "English" : "العربية";
      const dict = T[lang];
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        const k = el.getAttribute("data-i18n");
        if (dict[k]) el.textContent = dict[k];
      });
    }
    langToggle.addEventListener("click", function () {
      applyLang(lang === "ar" ? "en" : "ar");
    });

    const printBtn = document.getElementById("printDossierBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () { window.print(); });
    }

    const modal = document.getElementById("orderModal");
    const closeBtn = document.getElementById("closeModalBtn");
    const tierSelect = document.getElementById("tierSelect");
    const form = document.getElementById("orderForm");
    const briefOutput = document.getElementById("briefOutput");
    const briefText = document.getElementById("briefText");
    const copyBtn = document.getElementById("copyBriefBtn");
    const dlBtn = document.getElementById("downloadBriefBtn");

    document.querySelectorAll(".open-order-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const t = btn.getAttribute("data-tier");
        if (t && tierSelect) {
          for (let i = 0; i < tierSelect.options.length; i++) {
            if (tierSelect.options[i].value === t) { tierSelect.selectedIndex = i; break; }
          }
        }
        briefOutput.hidden = true;
        modal.hidden = false;
      });
    });

    closeBtn.addEventListener("click", function () { modal.hidden = true; });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.hidden = true; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) modal.hidden = true; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const company = document.getElementById("companyInput").value.trim();
      const contact = document.getElementById("contactInput").value.trim();
      const channel = document.getElementById("channelSelect").value;
      const sites = document.getElementById("sitesInput").value.trim();
      const tier = tierSelect.value;
      briefText.value = [
        "WPR NEXORA — Institutional Pilot / B2B Order Brief",
        "Date: " + new Date().toISOString().slice(0, 10),
        "Track / Tier: " + tier,
        "Organization: " + company,
        "Contact: " + contact,
        "Scope: " + sites,
        "Channel: " + channel,
        "Live Portal: https://saedalqhtani.github.io/wpr-readypack/enterprise-dossier.html",
        "Note: Official bank/wire coordinates (SNB SAR or Wise USD) are issued exclusively on formal B2B invoice."
      ].join("\n");
      briefOutput.hidden = false;
    });

    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && briefText.value) navigator.clipboard.writeText(briefText.value);
    });
    dlBtn.addEventListener("click", function () {
      const blob = new Blob([briefText.value], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "WPR_NEXORA_Institutional_Brief.txt";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  })();
