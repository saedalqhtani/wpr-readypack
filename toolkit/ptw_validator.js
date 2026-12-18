/**
 * WPR NEXORA — WPR ReadyPack v1.1 Fail-Closed PTW & Gas-Test Validator (JS)
 * Shared by field-app.html (browser) and Node.js automated test suite.
 * Red-Team Hardened: strict type checks (no array/hex coercion), strict real
 * calendar date checks, Arabic-Indic numeral normalization, and WPR/AGT cert expiry.
 *
 * GOVERNANCE: Pre-permit readiness aid only. NEVER replaces calibrated gas
 * detectors, official site PTW authorization, physical inspection, or client
 * HSE procedures.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.WPRNexoraValidator = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const VALID_PERMIT_TYPES = new Set([
    "hot_work",
    "cold_work",
    "confined_space",
    "lifting_excavation",
    "loto_isolation"
  ]);
  const MANDATORY_GAS_TYPES = new Set(["hot_work", "confined_space"]);
  const STRICT_ZERO_LEL_TYPES = new Set(["hot_work", "confined_space"]);
  const MAX_GAS_AGE_MS = 120 * 60 * 1000;

  function normalizeNumericString(raw) {
    return String(raw)
      .trim()
      .replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x0660))
      .replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 0x06F0))
      .replace(/\u066B/g, ".");
  }

  function parseStrictBool(val) {
    if (typeof val === "boolean") return val;
    if (typeof val === "number") return val === 1;
    if (typeof val === "string") {
      const n = val.trim().toLowerCase();
      if (["true", "yes", "1", "pass", "passed", "signed", "verified"].includes(n)) return true;
      return false;
    }
    return false;
  }

  function parseStrictNumber(val) {
    if (typeof val === "number") {
      return Number.isFinite(val) ? val : null;
    }
    if (typeof val === "string") {
      const s = normalizeNumericString(val);
      if (!s) return null;
      // Reject hex/octal/binary/underscores or non-standard numeric forms
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(s)) return null;
      const n = Number(s);
      return Number.isFinite(n) ? n : null;
    }
    return null;
  }

  function isValidYmd(y, m, d) {
    if (m < 1 || m > 12 || d < 1 || d > 31) return false;
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }

  function parseDateIso(val) {
    if (typeof val !== "string") return null;
    const s = normalizeNumericString(val);
    if (!s) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})[Tt ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:([Zz])|([+-])(\d{2}):?(\d{2}))?$/.exec(s);
    if (!m) return null;
    const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    const hh = Number(m[4]), mm = Number(m[5]), ss = Number(m[6] || "0");
    if (!isValidYmd(y, mo, d) || hh > 23 || mm > 59 || ss > 59) return null;
    const isoNorm = s.replace(" ", "T") + (m[7] || m[8] ? "" : "Z");
    const parsed = new Date(isoNorm);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  function parseStrictDateYmd(val) {
    if (typeof val !== "string") return null;
    const s = normalizeNumericString(val);
    if (!s) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (m) {
      const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
      return isValidYmd(y, mo, d) ? s : null;
    }
    const dt = parseDateIso(s);
    return dt ? dt.toISOString().slice(0, 10) : null;
  }

  function validateGasReading(gas, permitType, asOfDate) {
    const violations = [];
    const now = asOfDate instanceof Date && !Number.isNaN(asOfDate.getTime()) ? asOfDate : new Date();
    const todayIso = now.toISOString().slice(0, 10);
    const pType = String(permitType || "").trim().toLowerCase();
    const g = gas && typeof gas === "object" ? gas : {};

    const rawCal = g.detector_calibration_due;
    if (typeof rawCal !== "string" || !rawCal.trim()) {
      violations.push({ code: "CAL-001", severity: "CRITICAL", message: "Missing gas detector calibration due date (YYYY-MM-DD)." });
    } else {
      const calYmd = parseStrictDateYmd(rawCal);
      if (!calYmd) {
        violations.push({ code: "CAL-003", severity: "CRITICAL", message: "Malformed or invalid calendar date for detector_calibration_due." });
      } else if (calYmd < todayIso) {
        violations.push({ code: "CAL-002", severity: "CRITICAL", message: "Gas detector calibration EXPIRED on " + calYmd + "." });
      }
    }

    if (!parseStrictBool(g.bump_test_passed)) {
      violations.push({ code: "CAL-004", severity: "CRITICAL", message: "Daily gas detector bump test not passed or not verified." });
    }

    if (g.tested_at !== undefined && g.tested_at !== null && String(g.tested_at).trim() !== "") {
      const tested = parseDateIso(g.tested_at);
      if (!tested) {
        violations.push({ code: "GAS-TIME-BAD", severity: "CRITICAL", message: "Malformed gas test timestamp." });
      } else {
        const diff = now.getTime() - tested.getTime();
        if (diff < 0) {
          violations.push({ code: "GAS-TIME-FUTURE", severity: "CRITICAL", message: "Gas test timestamp is in the future." });
        } else if (diff > MAX_GAS_AGE_MS) {
          violations.push({ code: "GAS-TIME-STALE", severity: "CRITICAL", message: "Gas test reading is stale (> 120 minutes old). Retest required." });
        }
      }
    }

    const o2 = parseStrictNumber(g.o2_pct);
    if (o2 === null || o2 < 19.5 || o2 > 23.5) {
      violations.push({ code: "GAS-O2", severity: "CRITICAL", message: "Unsafe or missing Oxygen (O2) reading (acceptable: 19.5% - 23.5%)." });
    }

    const lel = parseStrictNumber(g.lel_pct);
    if (lel === null || lel < 0) {
      violations.push({ code: "GAS-LEL", severity: "CRITICAL", message: "Missing, invalid, or negative LEL reading." });
    } else if (STRICT_ZERO_LEL_TYPES.has(pType) && lel > 0) {
      violations.push({ code: "GAS-LEL-ZERO", severity: "CRITICAL", message: "Unsafe LEL for " + pType + ": " + lel + "% (STRICT limit: 0.0% LEL)." });
    } else if (!STRICT_ZERO_LEL_TYPES.has(pType) && lel >= 10) {
      violations.push({ code: "GAS-LEL-ENTRY", severity: "CRITICAL", message: "Unsafe LEL reading: " + lel + "% (must be < 10.0% LEL)." });
    }

    const h2s = parseStrictNumber(g.h2s_ppm);
    if (h2s === null || h2s < 0 || h2s >= 10) {
      violations.push({ code: "GAS-H2S", severity: "CRITICAL", message: "Unsafe or invalid H2S reading (must be 0 to < 10.0 ppm)." });
    }

    const co = parseStrictNumber(g.co_ppm);
    if (co === null || co < 0 || co >= 25) {
      violations.push({ code: "GAS-CO", severity: "CRITICAL", message: "Unsafe or invalid CO reading (must be 0 to < 25.0 ppm)." });
    }

    return {
      passed: violations.length === 0,
      status: violations.length === 0 ? "PRE-CHECK PASS" : "STOP WORK / HOLD",
      violations
    };
  }

  function validatePermit(permit, asOfDate) {
    const violations = [];
    if (!permit || typeof permit !== "object" || Array.isArray(permit)) {
      return {
        passed: false,
        status: "STOP WORK / HOLD",
        violations: [{ code: "PTW-000", severity: "CRITICAL", message: "Permit payload must be an object." }]
      };
    }

    const now = asOfDate instanceof Date && !Number.isNaN(asOfDate.getTime()) ? asOfDate : new Date();
    const todayIso = now.toISOString().slice(0, 10);
    const permitId = String(permit.permit_id || "").trim();
    if (!permitId) {
      violations.push({ code: "PTW-001", severity: "HIGH", message: "Missing permit_id." });
    }

    const permitType = String(permit.permit_type || "").trim().toLowerCase();
    if (!VALID_PERMIT_TYPES.has(permitType)) {
      violations.push({ code: "PTW-002", severity: "CRITICAL", message: "Invalid permit_type." });
    }

    const issueDt = parseDateIso(permit.issue_time);
    const expiryDt = parseDateIso(permit.expiry_time);
    if (!issueDt || !expiryDt) {
      violations.push({ code: "TIME-000", severity: "CRITICAL", message: "Missing or invalid issue_time / expiry_time." });
    } else {
      const hours = (expiryDt.getTime() - issueDt.getTime()) / 3600000;
      if (hours <= 0) {
        violations.push({ code: "TIME-001", severity: "CRITICAL", message: "expiry_time must be after issue_time." });
      } else if (hours > 12) {
        violations.push({ code: "TIME-002", severity: "HIGH", message: "Permit validity window exceeds 12h shift maximum." });
      }
      if (now < issueDt) {
        violations.push({ code: "TIME-004", severity: "CRITICAL", message: "Permit is not yet active (before issue_time)." });
      }
      if (now > expiryDt) {
        violations.push({ code: "TIME-003", severity: "CRITICAL", message: "Permit has EXPIRED." });
      }
    }

    const sigs = permit.signatures && typeof permit.signatures === "object" ? permit.signatures : {};
    if (!parseStrictBool(sigs.issuer)) {
      violations.push({ code: "SIG-001", severity: "CRITICAL", message: "Missing Permit Issuer signature." });
    }
    if (!parseStrictBool(sigs.wpr_receiver)) {
      violations.push({ code: "SIG-002", severity: "CRITICAL", message: "Missing Work Permit Receiver (WPR) signature." });
    }

    const gas = permit.gas_test && typeof permit.gas_test === "object" ? permit.gas_test : {};
    const mandatoryGas = MANDATORY_GAS_TYPES.has(permitType);
    if (mandatoryGas && gas.required !== undefined && gas.required !== null && !parseStrictBool(gas.required)) {
      violations.push({ code: "GAS-BYPASS", severity: "CRITICAL", message: "Gas testing is mandatory for " + permitType + " and cannot be bypassed." });
    }
    const gasRequired = mandatoryGas || parseStrictBool(gas.required);

    if (gasRequired && !parseStrictBool(sigs.gas_tester)) {
      violations.push({ code: "SIG-003", severity: "CRITICAL", message: "Missing Authorized Gas Tester (AGT) signature." });
    }

    if (gasRequired) {
      const gRes = validateGasReading(gas, permitType, now);
      for (const v of gRes.violations) violations.push(v);
    }

    if (permitType === "hot_work" && !parseStrictBool(permit.fire_watch_assigned)) {
      violations.push({ code: "HW-FIREWATCH-001", severity: "CRITICAL", message: "Hot Work requires a dedicated Fire Watch." });
    }

    const isoNeeded = permitType === "loto_isolation" || parseStrictBool(permit.isolation_required);
    if (isoNeeded && !parseStrictBool(permit.loto_verified)) {
      violations.push({ code: "LOTO-001", severity: "CRITICAL", message: "Energy isolation / LOTO required without zero-energy verification." });
    }

    if (parseStrictBool(permit.simops_conflict) && !parseStrictBool(permit.simops_plan_approved)) {
      violations.push({ code: "SIMOPS-001", severity: "CRITICAL", message: "SIMOPS conflict flagged without approved coordination plan." });
    }

    if (permitType === "confined_space" && !parseStrictBool(permit.confined_space_rescue_ready)) {
      violations.push({ code: "CSE-RESCUE-001", severity: "CRITICAL", message: "Confined Space Entry requires verified Rescue Team & Hole Watch standby." });
    }

    // Optional WPR & AGT certificate expiry checks (fail-closed whenever provided)
    if (permit.wpr_cert_expiry !== undefined && permit.wpr_cert_expiry !== null && String(permit.wpr_cert_expiry).trim() !== "") {
      const wprYmd = parseStrictDateYmd(permit.wpr_cert_expiry);
      if (!wprYmd) {
        violations.push({ code: "CERT-WPR-BAD", severity: "CRITICAL", message: "Malformed wpr_cert_expiry date." });
      } else if (wprYmd < todayIso) {
        violations.push({ code: "CERT-WPR-EXP", severity: "CRITICAL", message: "WPR certificate EXPIRED on " + wprYmd + "." });
      }
    }

    if (permit.agt_cert_expiry !== undefined && permit.agt_cert_expiry !== null && String(permit.agt_cert_expiry).trim() !== "") {
      const agtYmd = parseStrictDateYmd(permit.agt_cert_expiry);
      if (!agtYmd) {
        violations.push({ code: "CERT-AGT-BAD", severity: "CRITICAL", message: "Malformed agt_cert_expiry date." });
      } else if (agtYmd < todayIso) {
        violations.push({ code: "CERT-AGT-EXP", severity: "CRITICAL", message: "AGT certificate EXPIRED on " + agtYmd + "." });
      }
    }

    return {
      passed: violations.length === 0,
      status: violations.length === 0 ? "PRE-CHECK PASS" : "STOP WORK / HOLD",
      violations
    };
  }

  function assessHeatStress(tempC, humidityPct) {
    const t = parseStrictNumber(tempC);
    const rh = parseStrictNumber(humidityPct);
    if (t === null || rh === null || rh < 0 || rh > 100 || t < -10 || t > 70) {
      return {
        level: "INVALID",
        heatIndexC: null,
        workRest: "Verify temperature (-10..70 C) & humidity (0..100%)",
        hydration: "Ensure employer-provided cool water at all times."
      };
    }
    let hiC = t;
    if (t >= 27 && rh >= 20) {
      const tf = (t * 9) / 5 + 32;
      const hif =
        -42.379 +
        2.04901523 * tf +
        10.14333127 * rh -
        0.22475541 * tf * rh -
        0.00683783 * tf * tf -
        0.05481717 * rh * rh +
        0.00122874 * tf * tf * rh +
        0.00085282 * tf * rh * rh -
        0.00000199 * tf * tf * rh * rh;
      hiC = ((hif - 32) * 5) / 9;
    }
    hiC = Math.round(hiC * 10) / 10;

    if (hiC >= 46 || t >= 50) {
      return {
        level: "EXTREME",
        heatIndexC: hiC,
        workRest: "STOP non-essential outdoor work (GCC midday sun ban / emergency-only with continuous medical watch)",
        hydration: "Employer-provided cool water + electrolytes; mandatory air-conditioned/shaded rest shelter."
      };
    }
    if (hiC >= 41) {
      return {
        level: "HIGH",
        heatIndexC: hiC,
        workRest: "30 min work / 30 min shaded rest cycle (mandatory buddy monitoring)",
        hydration: "250 ml cool water every 15-20 min + electrolytes (100% employer-funded)."
      };
    }
    if (hiC >= 35) {
      return {
        level: "MODERATE",
        heatIndexC: hiC,
        workRest: "45 min work / 15 min shaded rest cycle",
        hydration: "250 ml cool water every 20 min; shade shelter within 50m."
      };
    }
    return {
      level: "LOW",
      heatIndexC: hiC,
      workRest: "Normal work cycle with routine shaded breaks",
      hydration: "Continuous free access to cool drinking water at site."
    };
  }


  function evaluateAmbientHeatBanner(tempRaw) {
    if (tempRaw === null || tempRaw === undefined || String(tempRaw).trim() === "") {
      return { active: false, level: "NONE", tempC: null, workRest: null, employerFunded: true, zeroTracking: true };
    }
    const t = parseStrictNumber(tempRaw);
    if (t === null || t < -10 || t > 70) {
      return { active: false, level: "INVALID", tempC: null, workRest: null, employerFunded: true, zeroTracking: true };
    }
    if (t >= 50) {
      return {
        active: true,
        level: "EXTREME_50C",
        tempC: t,
        workRest: "20 min work / 40 min shaded rest (or pause non-essential sun exposure)",
        employerFunded: true,
        zeroTracking: true
      };
    }
    if (t >= 45) {
      return {
        active: true,
        level: "HIGH_45C",
        tempC: t,
        workRest: "30 min work / 30 min shaded rest + mandatory buddy rotation",
        employerFunded: true,
        zeroTracking: true
      };
    }
    return { active: false, level: "NORMAL", tempC: t, workRest: "Routine shaded breaks", employerFunded: true, zeroTracking: true };
  }

  return {
    validateGasReading,
    validatePermit,
    assessHeatStress,
    evaluateAmbientHeatBanner,
    parseStrictBool,
    parseStrictNumber,
    parseDateIso,
    parseStrictDateYmd
  };
});
