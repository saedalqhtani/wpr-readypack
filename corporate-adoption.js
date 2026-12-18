(function () {
  "use strict";

  let lang = "ar";
  const T = {
    ar: {},
    en: {
      brand_sub: "Track 1 · Corporate Adoption, Sponsorship & Strategic Funding",
      nav_home: "Main Platform",
      nav_why: "Why Now",
      nav_proof: "Technical Foundation",
      nav_paths: "Adoption Pathways",
      nav_gov: "Governance",
      nav_cta: "Request Executive Meeting",
      track_chip: "Track 1 of 2 · Institutional Partnership · No Retail Sales",
      hero_eyebrow: "WPR NEXORA · Strategic Invitation for Adoption, Sponsorship, Funding & Acquisition (2026)",
      hero_title: "A Strategic Invitation to Major Corporates to Adopt and Champion the WPR NEXORA Industrial Safety Project",
      hero_lead: "We present to the innovation, HSE and corporate investment committees of the Saudi Aramco ecosystem, SABIC, Ma'aden, ADNOC and major industrial companies an independent Saudi project for fail-closed pre-permit readiness. It works offline and is 100% employer-funded with zero financial burden on workers. We invite these committees to consider adopting, sponsoring, incubating, co-developing or acquiring it.",
      cta_meeting: "Request an Executive Briefing Meeting",
      cta_paths: "Review the Three Adoption Pathways",
      cta_demo: "Preview the Live Field Prototype",
      hero_gov: "Independence & governance notice: WPR NEXORA is an independent Saudi project for pre-permit readiness and field safety support. It claims no official approval, endorsement or sponsorship from Saudi Aramco, SABIC or any other entity, grants no WPR/AGT certification, and never replaces calibrated gas detectors or the host entity's approved permit procedures.",
      snap_kicker: "Strategic Snapshot for the Evaluation Committee",
      snap_title: "What Is Offered to the Institutional Partner",
      snap_1: "Independent Saudi technical asset: a deterministic fail-closed validation engine that passed 26/26 automated safety tests.",
      snap_2: "Offline, zero-surveillance architecture: no worker tracking and no personal data in public code.",
      snap_3: "Strategic alignment with Saudi industrial technology localization (IKTVA / Vision 2030) and worker dignity.",
      snap_4: "Verified credentials: SAIF 2026 Bronze · Kanz AI GOLD rating · Guinness World Records AI lesson participant.",
      snap_5: "Three clear partnership pathways: pilot-to-adoption · funding & incubation · licensing, co-development or acquisition.",
      p1_t: "Security & Innovation Fair (Riyadh)",
      p1_d: "24–26 November 2026 · ID: SAIF140220 · Rank 995 · IFIA-accredited · Ministry of Interior & Tuwaiq Academy.",
      p2_t: "Kanz AI Gold Portfolio",
      p2_d: "Certificates KANZ-ATT-B9130590EC & KANZ-ADV-3166 (July 2026) · Project \"Digitizing Industrial Safety: The AI Work Permit Assistant\".",
      p3_t: "Guinness World Records AI Lesson Participant",
      p3_d: "15 July 2026 · 1 of 14,075 participants · plus 6+ years of Eastern Province oil & gas field experience.",
      inv_kicker: "01 · Strategic Invitation",
      inv_title: "Four Forms of Institutional Partnership — the Committee Chooses What Fits Its Strategy",
      inv_sub: "This portal is dedicated exclusively to institutional partnership and adoption; it contains no commercial sales offer.",
      inv_a_tag: "Corporate Adoption",
      inv_a_h: "Project Adoption",
      inv_a_p: "Adopting WPR NEXORA as a supporting readiness tool within the entity's or its contractors' safety programs, after a governed field pilot that measures impact before any commitment.",
      inv_b_tag: "Sponsorship",
      inv_b_h: "Strategic Sponsorship",
      inv_b_p: "Sponsoring platform development and the expansion of its multilingual content and GCC forms, serving the local contractor and supplier ecosystem.",
      inv_c_tag: "Co-Development",
      inv_c_h: "Co-Development",
      inv_c_p: "Joint development with the partner's innovation and safety teams to integrate real site requirements, while preserving fail-closed principles and worker privacy.",
      inv_d_tag: "Acquisition",
      inv_d_h: "IP Acquisition",
      inv_d_p: "Exploring transfer or licensing of the platform's intellectual property to an institution seeking to own scalable Saudi industrial-safety technology.",
      why_kicker: "02 · Why Adopt Now",
      why_title: "A Real Field Safety Gap, a Localization Opportunity, and a Model That Protects Worker Dignity",
      why_sub: "We clearly separate verified facts from strategic estimates or assumptions that remain to be validated.",
      badge_fact: "Verified Field & Technical Facts",
      badge_assump: "Strategic Estimate (Labeled — Subject to Validation)",
      why_f_h: "The Pre-Permit Readiness Gap",
      why_f_1: "Mandatory gas tests (O2 / LEL / H2S / CO) and reading validity are prerequisites before hot work and confined-space entry; any gap means permit rejection or delay.",
      why_f_2: "Multinational crews (Arabic, English, Urdu, Hindi, Tagalog) face a language gap during safety briefings.",
      why_f_3: "Weak connectivity inside industrial facilities disables cloud-dependent tools.",
      why_f_4: "Legacy spreadsheets may accept blank or illogical values and show misleading readiness; the WPR NEXORA engine rejects them (fail-closed).",
      why_s_h: "Strategic Value for the Institutional Partner",
      why_s_1: "Technology localization: an industrial safety platform developed in the Kingdom, consistent with local-content goals (IKTVA) and Vision 2030 — a strategic estimate, not an approval by any program.",
      why_s_2: "Expected operational impact: fewer pre-submission completeness errors and less crew standby time — measured in the field during the pilot, never claimed in advance.",
      why_s_3: "Worker dignity: the system is 100% employer-funded (0 SAR on the worker) with no punitive surveillance.",
      why_s_4: "GCC scalability through unified readiness forms and five field languages.",
      proof_kicker: "03 · Technical Foundation & Verified Proof",
      proof_title: "A Solid Engineering Base Before Any Scale-Up: Tests, Architecture, and Verifiable Credentials",
      k1: "Automated safety tests passed (pytest) for the fail-closed engine",
      k2: "Errors or warnings in HTML-standard validation of the live pages",
      k3: "Offline operation on field devices",
      k4: "Financial burden on the worker (fully employer-funded)",
      th_layer: "Layer",
      th_design: "Engineering Design",
      th_status: "Verification Status",
      r1_c1: "Deterministic Safety Engine",
      r1_c2: "Fixed rules for O2 / LEL / H2S / CO readings and the validity window; any missing, non-numeric or out-of-range value is rejected (fail-closed). Python and JavaScript implementations are aligned.",
      st_verified: "Verified · 26/26",
      r2_c1: "Offline Field App",
      r2_c2: "Runs locally on the supervisor's device with no server or integration with entity systems, and no worker tracking or surveillance.",
      st_live: "Verified · Live",
      r3_c1: "GCC Readiness Forms",
      r3_c2: "Five readiness forms (confined space, hot work, excavation, lockout/tagout, SIMOPS) in Arabic and English.",
      st_live2: "Verified · Live",
      r4_c1: "Worker Relief Cards",
      r4_c2: "Briefing, heat-stress, hydration and Stop-Work Authority cards in five field languages.",
      st_live3: "Verified · Live",
      r5_c1: "Operational & Financial Impact",
      r5_c2: "Actual rejection rates and standby hours are measured empirically during the field pilot and are not assumed in advance.",
      st_pilot: "Measured in Pilot",
      lnk_app: "Offline Field App",
      lnk_forms: "GCC Readiness Forms",
      lnk_cards: "Worker Cards (5 Languages)",
      lnk_kanz: "Kanz AI Portfolio",
      path_kicker: "04 · Three Structured Adoption Pathways",
      path_title: "Structured, Clear Pathways for Adoption, Innovation and Corporate Investment Committees",
      path_sub: "Every pathway begins with field validation and commits the partner to nothing before results appear.",
      pa_h: "90-Day Zero-Cost Corporate Pilot-to-Adoption",
      pa_1: "Days 0–30: baseline measurement (permit rejection rate and crew standby time) and deployment of the offline app and cards across 1–3 crews.",
      pa_2: "Days 31–60: run the pre-check and multilingual briefings, and measure the reduction in completeness errors.",
      pa_3: "Days 61–90: executive before/after impact report and the adoption or expansion decision.",
      pa_4: "Zero cost to the entity during the pilot, and zero burden on workers.",
      pa_btn: "Request to Discuss Pathway A",
      pb_h: "Institutional Funding & Strategic Incubation",
      pb_1: "Joining corporate innovation, incubation or venture programs to develop the platform and accelerate its readiness.",
      pb_2: "Support in accessing pilot sites with contractors and suppliers within the partner's ecosystem.",
      pb_3: "A joint roadmap for the enterprise release (v2.0) aligned with partner requirements.",
      pb_4: "Terms are subject to a later formal agreement between the parties.",
      pb_btn: "Request to Discuss Pathway B",
      pc_h: "Enterprise Licensing, Co-Development or Acquisition",
      pc_1: "Broad enterprise licensing of the platform across the partner's sites and contractors.",
      pc_2: "Co-development to integrate the partner's specific safety requirements.",
      pc_3: "Exploring IP acquisition based on an independent institutional valuation.",
      pc_4: "Discussed in a closed executive meeting, under a non-disclosure agreement where needed.",
      pc_btn: "Request to Discuss Pathway C",
      meet_h: "05 · Executive Meeting or Dossier Inquiry",
      meet_p: "We invite the innovation, safety or corporate investment committee to a closed briefing to review the live platform and test results and discuss the most suitable pathway. A meeting-request brief can be generated locally in the browser without sending any data.",
      meet_btn: "Prepare Meeting Request Brief",
      meet_print: "Print / Save Portal",
      disc_h: "06 · Independence & Legal Governance Notice",
      disc_p: "WPR NEXORA is an independent Saudi project for pre-permit readiness and field safety support. It does not represent or claim any official approval, endorsement, sponsorship or partnership from Saudi Aramco, SABIC, Ma'aden, ADNOC or any regulator, grants no WPR/AGT certification, and does not copy or replace any entity's approved permit-to-work procedures. It never replaces calibrated gas detectors, field inspection or the authorized permit issuer's signature, and always operates on the fail-closed principle. Strategic estimates are explicitly labeled as assumptions subject to field validation.",
      foot_t: "Track 1: Corporate Adoption, Sponsorship & Strategic Funding (2026)",
      modal_title: "Executive Meeting Request Brief Generator (Local — Nothing Is Sent)",
      lbl_path: "Partnership Pathway of Interest",
      opt_meet: "Executive Briefing Meeting Request",
      opt_a: "Pathway A — 90-Day Zero-Cost Corporate Pilot-to-Adoption",
      opt_b: "Pathway B — Institutional Funding / Strategic Incubation",
      opt_c: "Pathway C — Enterprise Licensing / IP Co-Development or Acquisition",
      opt_d: "Corporate Adoption or Sponsorship Dossier Inquiry",
      lbl_org: "Organization / Committee Name",
      lbl_role: "Representative Role (Optional)",
      lbl_notes: "Notes or Scope of Interest (Optional)",
      modal_note: "The brief is created only inside your browser; no data is sent or stored. Please do not enter sensitive personal data.",
      btn_gen: "Generate Request Brief",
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
      ? "WPR NEXORA — بوابة استقطاب وتمويل المشروع للشركات الكبرى (2026)"
      : "WPR NEXORA — Corporate Adoption, Sponsorship & Strategic Funding Portal (2026)";
    const dict = T[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
  }
  langToggle.addEventListener("click", function () {
    applyLang(lang === "ar" ? "en" : "ar");
  });

  const printBtn = document.getElementById("printBtn");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

  const modal = document.getElementById("briefModal");
  const closeBtn = document.getElementById("closeModalBtn");
  const pathSelect = document.getElementById("pathSelect");
  const form = document.getElementById("briefForm");
  const briefOutput = document.getElementById("briefOutput");
  const briefText = document.getElementById("briefText");
  let lastFocus = null;

  document.querySelectorAll(".open-brief-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const p = btn.getAttribute("data-path");
      if (p) {
        for (let i = 0; i < pathSelect.options.length; i++) {
          if (pathSelect.options[i].value === p) { pathSelect.selectedIndex = i; break; }
        }
      }
      lastFocus = btn;
      briefOutput.hidden = true;
      modal.hidden = false;
      document.getElementById("orgInput").focus();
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
    const org = document.getElementById("orgInput").value.trim();
    const role = document.getElementById("roleInput").value.trim();
    const notes = document.getElementById("notesInput").value.trim();
    const lines = [
      "WPR NEXORA — Corporate Adoption / Strategic Partnership Request (Track 1)",
      "Date: " + new Date().toISOString().slice(0, 10),
      "Pathway: " + pathSelect.value,
      "Organization / Committee: " + org
    ];
    if (role) lines.push("Representative Role: " + role);
    if (notes) lines.push("Notes: " + notes);
    lines.push("Portal: https://saedalqhtani.github.io/wpr-readypack/corporate-adoption.html");
    lines.push("Governance: Independent Saudi project; no official endorsement by any corporate or regulator is claimed.");
    briefText.value = lines.join("\n");
    briefOutput.hidden = false;
  });

  document.getElementById("copyBriefBtn").addEventListener("click", function () {
    if (navigator.clipboard && briefText.value) navigator.clipboard.writeText(briefText.value);
  });
  document.getElementById("downloadBriefBtn").addEventListener("click", function () {
    const blob = new Blob([briefText.value], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "WPR_NEXORA_Corporate_Adoption_Request.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  });
})();
