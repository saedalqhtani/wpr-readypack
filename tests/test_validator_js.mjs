import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const V = require("../toolkit/ptw_validator.js");

const AS_OF = new Date("2026-12-18T09:00:00+03:00");
let passedCount = 0;
function check(name, fn) {
  fn();
  passedCount += 1;
}

function validPermit() {
  return {
    permit_id: "PTW-HW-2026-0001",
    permit_type: "hot_work",
    issue_time: "2026-12-18T07:00:00+03:00",
    expiry_time: "2026-12-18T19:00:00+03:00",
    fire_watch_assigned: true,
    isolation_required: true,
    loto_verified: true,
    simops_conflict: false,
    simops_plan_approved: false,
    confined_space_rescue_ready: true,
    signatures: { issuer: true, wpr_receiver: true, gas_tester: true },
    gas_test: {
      required: true,
      tested_at: "2026-12-18T08:30:00+03:00",
      detector_calibration_due: "2027-04-01",
      bump_test_passed: true,
      o2_pct: 20.9,
      lel_pct: 0.0,
      h2s_ppm: 0.0,
      co_ppm: 0.0
    }
  };
}

check("valid_permit_passes", () => {
  const r = V.validatePermit(validPermit(), AS_OF);
  assert.equal(r.passed, true);
  assert.equal(r.violations.length, 0);
});

check("mandatory_gas_bypass_blocked", () => {
  for (const pt of ["hot_work", "confined_space"]) {
    const p = validPermit();
    p.permit_type = pt;
    p.gas_test.required = false;
    const r = V.validatePermit(p, AS_OF);
    assert.equal(r.passed, false);
    assert.ok(r.violations.some((x) => x.code === "GAS-BYPASS"));
  }
});

check("nan_negative_blank_bool_rejected", () => {
  for (const [k, val] of [["o2_pct", NaN], ["o2_pct", ""], ["o2_pct", "   "], ["lel_pct", -1], ["h2s_ppm", -0.1], ["co_ppm", false], ["o2_pct", Infinity], ["o2_pct", -Infinity]]) {
    const p = validPermit();
    p.gas_test[k] = val;
    const r = V.validatePermit(p, AS_OF);
    assert.equal(r.passed, false, "Expected fail for " + k + "=" + val);
  }
});

check("redteam_array_object_hex_coercion_rejected", () => {
  for (const bad of [[], [0], [20.9], {}, "0x14", "0b10100", "0o24", "2_0.9"]) {
    const p = validPermit();
    p.gas_test.lel_pct = bad;
    const r = V.validatePermit(p, AS_OF);
    assert.equal(r.passed, false, "Expected fail for lel_pct=" + JSON.stringify(bad));
    assert.ok(r.violations.some((x) => x.code === "GAS-LEL"));
  }
});

check("redteam_impossible_calendar_dates_and_trailing_garbage_rejected", () => {
  for (const badDate of ["2027-02-31", "2027-99-99", "2027-04-01GARBAGE", "0", "12/18/2027"]) {
    const p = validPermit();
    p.gas_test.detector_calibration_due = badDate;
    const r = V.validatePermit(p, AS_OF);
    assert.equal(r.passed, false, "Expected fail for cal=" + badDate);
    assert.ok(r.violations.some((x) => x.code === "CAL-003"));
  }
});

check("redteam_exact_gas_boundaries", () => {
  const cases = [
    ["o2_pct", 19.5, true],
    ["o2_pct", 19.49, false],
    ["o2_pct", 23.5, true],
    ["o2_pct", 23.51, false],
    ["lel_pct", 0.0, true],
    ["lel_pct", 0.01, false],
    ["h2s_ppm", 9.99, true],
    ["h2s_ppm", 10.0, false],
    ["co_ppm", 24.99, true],
    ["co_ppm", 25.0, false]
  ];
  for (const [k, val, ok] of cases) {
    const p = validPermit();
    p.gas_test[k] = val;
    const r = V.validatePermit(p, AS_OF);
    assert.equal(r.passed, ok, "Boundary " + k + "=" + val);
  }
});

check("redteam_arabic_indic_numerals_normalized", () => {
  const p = validPermit();
  p.gas_test.o2_pct = "٢٠٫٩";
  p.gas_test.lel_pct = "٠";
  p.gas_test.h2s_ppm = "٠٫٠";
  p.gas_test.co_ppm = "۰";
  const r = V.validatePermit(p, AS_OF);
  assert.equal(r.passed, true, "Safe Arabic-Indic readings should pass");

  const p2 = validPermit();
  p2.gas_test.h2s_ppm = "١٥";
  const r2 = V.validatePermit(p2, AS_OF);
  assert.equal(r2.passed, false);
  assert.ok(r2.violations.some((x) => x.code === "GAS-H2S"));
});

check("redteam_wpr_agt_cert_expiry", () => {
  const p = validPermit();
  p.wpr_cert_expiry = "2026-10-01";
  p.agt_cert_expiry = "2026-11-15";
  const r = V.validatePermit(p, AS_OF);
  assert.equal(r.passed, false);
  assert.ok(r.violations.some((x) => x.code === "CERT-WPR-EXP"));
  assert.ok(r.violations.some((x) => x.code === "CERT-AGT-EXP"));

  const pOk = validPermit();
  pOk.wpr_cert_expiry = "2027-12-31";
  pOk.agt_cert_expiry = "2027-12-31";
  assert.equal(V.validatePermit(pOk, AS_OF).passed, true);
});

check("redteam_gas_required_null_parity", () => {
  const p = validPermit();
  p.gas_test.required = null;
  assert.equal(V.validatePermit(p, AS_OF).passed, true);
});

check("cse_firewatch_loto_and_stale_checks", () => {
  const p1 = validPermit();
  p1.permit_type = "confined_space";
  p1.gas_test.lel_pct = 1.0;
  assert.ok(V.validatePermit(p1, AS_OF).violations.some((x) => x.code === "GAS-LEL-ZERO"));

  const p2 = validPermit();
  p2.fire_watch_assigned = false;
  assert.ok(V.validatePermit(p2, AS_OF).violations.some((x) => x.code === "HW-FIREWATCH-001"));

  const p3 = validPermit();
  p3.loto_verified = false;
  assert.ok(V.validatePermit(p3, AS_OF).violations.some((x) => x.code === "LOTO-001"));

  const p4 = validPermit();
  p4.signatures.wpr_receiver = "false";
  p4.gas_test.tested_at = "2026-12-18T05:00:00+03:00";
  const r4 = V.validatePermit(p4, AS_OF);
  assert.ok(r4.violations.some((x) => x.code === "SIG-002"));
  assert.ok(r4.violations.some((x) => x.code === "GAS-TIME-STALE"));
});

check("heat_stress_helper", () => {
  assert.equal(V.assessHeatStress(45, 50).level, "EXTREME");
  assert.equal(V.assessHeatStress("abc", 50).level, "INVALID");
  assert.equal(V.assessHeatStress("٤٥", "٥٠").level, "EXTREME");
});


check("ambient_heat_dignity_banner_helper", () => {
  const h50 = V.evaluateAmbientHeatBanner("50");
  assert.equal(h50.active, true);
  assert.equal(h50.level, "EXTREME_50C");
  assert.equal(h50.employerFunded, true);
  assert.equal(h50.zeroTracking, true);

  const hAr50 = V.evaluateAmbientHeatBanner("٥٠");
  assert.equal(hAr50.active, true);
  assert.equal(hAr50.level, "EXTREME_50C");
  assert.equal(hAr50.tempC, 50);

  const hAr46 = V.evaluateAmbientHeatBanner("٤٦٫٥");
  assert.equal(hAr46.active, true);
  assert.equal(hAr46.level, "HIGH_45C");

  const h38 = V.evaluateAmbientHeatBanner("38");
  assert.equal(h38.active, false);
  assert.equal(h38.level, "NORMAL");

  const hEmpty = V.evaluateAmbientHeatBanner("");
  assert.equal(hEmpty.active, false);
  assert.equal(hEmpty.level, "NONE");

  const hBad = V.evaluateAmbientHeatBanner("hot");
  assert.equal(hBad.active, false);
  assert.equal(hBad.level, "INVALID");
});

console.log("ALL JS VALIDATOR TESTS PASSED (" + passedCount + "/" + passedCount + " = 100%)");
