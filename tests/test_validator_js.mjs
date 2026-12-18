import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const V = require("../toolkit/ptw_validator.js");

const AS_OF = new Date("2026-12-18T09:00:00+03:00");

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

// 1. Valid permit passes
{
  const r = V.validatePermit(validPermit(), AS_OF);
  assert.equal(r.passed, true, "Valid permit should pass");
  assert.equal(r.violations.length, 0);
}

// 2. Bug 1: Cannot bypass mandatory gas testing on hot_work / confined_space
for (const pt of ["hot_work", "confined_space"]) {
  const p = validPermit();
  p.permit_type = pt;
  p.gas_test.required = false;
  const r = V.validatePermit(p, AS_OF);
  assert.equal(r.passed, false);
  assert.ok(r.violations.some((x) => x.code === "GAS-BYPASS"), "Missing GAS-BYPASS for " + pt);
}

// 3. Bug 2: NaN, negative, blank, bool gas readings fail closed
for (const [k, val] of [["o2_pct", NaN], ["o2_pct", ""], ["lel_pct", -1], ["h2s_ppm", -0.1], ["co_ppm", false]]) {
  const p = validPermit();
  p.gas_test[k] = val;
  const r = V.validatePermit(p, AS_OF);
  assert.equal(r.passed, false, "Expected fail for " + k + "=" + val);
}

// 4. Bug 3: Confined Space rejects LEL > 0, Hot Work requires Fire Watch, LOTO required
{
  const p = validPermit();
  p.permit_type = "confined_space";
  p.gas_test.lel_pct = 1.0;
  const r = V.validatePermit(p, AS_OF);
  assert.equal(r.passed, false);
  assert.ok(r.violations.some((x) => x.code === "GAS-LEL-ZERO"));
}
{
  const p = validPermit();
  p.fire_watch_assigned = false;
  const r = V.validatePermit(p, AS_OF);
  assert.ok(r.violations.some((x) => x.code === "HW-FIREWATCH-001"));
}
{
  const p = validPermit();
  p.loto_verified = false;
  const r = V.validatePermit(p, AS_OF);
  assert.ok(r.violations.some((x) => x.code === "LOTO-001"));
}

// 5. Bug 4: "false" string is falsy, not-yet-active fails, stale gas test fails
{
  const p = validPermit();
  p.signatures.wpr_receiver = "false";
  p.gas_test.tested_at = "2026-12-18T05:00:00+03:00";
  const r = V.validatePermit(p, AS_OF);
  assert.ok(r.violations.some((x) => x.code === "SIG-002"));
  assert.ok(r.violations.some((x) => x.code === "GAS-TIME-STALE"));
}

// 6. Heat stress helper
{
  const h = V.assessHeatStress(45, 50);
  assert.equal(h.level, "EXTREME");
  const bad = V.assessHeatStress("abc", 50);
  assert.equal(bad.level, "INVALID");
}

console.log("ALL JS VALIDATOR TESTS PASSED (100%)");
