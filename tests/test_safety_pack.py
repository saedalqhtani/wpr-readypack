import copy
import datetime as dt
import math
import shutil
import subprocess
import sys
from pathlib import Path

import openpyxl
import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "toolkit"))

import ptw_precheck_validator as v  # noqa: E402


AS_OF = dt.datetime(2026, 12, 18, 9, 0, tzinfo=dt.timezone(dt.timedelta(hours=3)))


def _valid_hot_work():
    return copy.deepcopy(v.SAMPLE_PASS_PERMIT)


# --- Validator Bug 1: Mandatory gas test bypass on hot_work & confined_space ---
@pytest.mark.parametrize("ptype", ["hot_work", "confined_space"])
def test_bug1_cannot_bypass_gas_test(ptype):
    p = _valid_hot_work()
    p["permit_type"] = ptype
    p["gas_test"]["required"] = False
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    codes = {x["code"] for x in violations}
    assert not passed
    assert "GAS-BYPASS" in codes


# --- Validator Bug 2: Strict numeric parsing (NaN, Inf, bool, string, negative) ---
@pytest.mark.parametrize("field,bad_val", [
    ("o2_pct", None),
    ("o2_pct", float("nan")),
    ("o2_pct", float("inf")),
    ("o2_pct", "abc"),
    ("o2_pct", True),
    ("lel_pct", -1.0),
    ("lel_pct", float("nan")),
    ("lel_pct", False),
    ("h2s_ppm", -2.0),
    ("h2s_ppm", float("nan")),
    ("h2s_ppm", "bad"),
    ("co_ppm", -0.5),
    ("co_ppm", float("nan")),
    ("co_ppm", False),
])
def test_bug2_malformed_or_negative_gas_fails_closed(field, bad_val):
    p = _valid_hot_work()
    p["gas_test"][field] = bad_val
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert not passed
    assert any(x["code"].startswith("GAS-") for x in violations)


# --- Validator Bug 3: Confined Space strict 0% LEL, Hot Work Fire Watch, LOTO ---
def test_bug3_confined_space_rejects_nonzero_lel():
    p = _valid_hot_work()
    p["permit_type"] = "confined_space"
    p["gas_test"]["lel_pct"] = 1.0
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    codes = {x["code"] for x in violations}
    assert not passed
    assert "GAS-LEL-ZERO" in codes


def test_bug3_hot_work_requires_fire_watch():
    p = _valid_hot_work()
    p["fire_watch_assigned"] = False
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert not passed
    assert "HW-FIREWATCH-001" in {x["code"] for x in violations}


def test_bug3_loto_required_when_isolation_needed():
    p = _valid_hot_work()
    p["isolation_required"] = True
    p["loto_verified"] = False
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert not passed
    assert "LOTO-001" in {x["code"] for x in violations}


# --- Validator Bug 4: Strict bool ("false" string), not-yet-active, stale gas test ---
def test_bug4_string_false_is_falsy_for_signatures_and_bump():
    p = _valid_hot_work()
    p["signatures"]["wpr_receiver"] = "false"
    p["gas_test"]["bump_test_passed"] = "no"
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    codes = {x["code"] for x in violations}
    assert not passed
    assert "SIG-002" in codes
    assert "CAL-004" in codes


def test_bug4_permit_not_yet_active_fails():
    p = _valid_hot_work()
    early = dt.datetime(2026, 12, 18, 6, 0, tzinfo=dt.timezone(dt.timedelta(hours=3)))
    passed, violations = v.validate_permit(p, as_of=early)
    assert not passed
    assert "TIME-004" in {x["code"] for x in violations}


def test_bug4_stale_gas_test_fails():
    p = _valid_hot_work()
    p["gas_test"]["tested_at"] = "2026-12-18T06:00:00+03:00"  # 3h old at 09:00
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert not passed
    assert "GAS-TIME-STALE" in {x["code"] for x in violations}


def test_valid_permit_passes():
    p = _valid_hot_work()
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert passed, f"Expected pass, got: {violations}"
    assert violations == []


def test_sample_fail_permit_fails_with_multiple_codes():
    passed, violations = v.validate_permit(v.SAMPLE_FAIL_PERMIT, as_of=AS_OF)
    codes = {x["code"] for x in violations}
    assert not passed
    assert {"GAS-BYPASS", "SIG-002", "CAL-002", "GAS-O2", "GAS-LEL-ZERO", "GAS-H2S", "SIMOPS-001", "CSE-RESCUE-001"}.issubset(codes)


# --- Excel Master Register & P0 Life-Safety Gas Test Formula Verification ---
def test_excel_master_register_has_all_gcc_forms():
    path = REPO_ROOT / "toolkit" / "01_PTW_Master_Register_AR_EN_v1.1.xlsx"
    assert path.exists()
    wb = openpyxl.load_workbook(path, data_only=False)
    expected = {
        "Hot Work & Fire Watch",
        "Cold Work Permit",
        "Confined Space Readiness",
        "Excavation & Utilities",
        "LOTO Energy Isolation",
        "SIMOPS Shift Handover",
        "Master PTW Register",
    }
    assert expected == set(wb.sheetnames)


def test_p0_excel_gas_test_formula_live_recalc(tmp_path: Path):
    src = REPO_ROOT / "toolkit" / "02_Gas_Test_H2S_ConfinedSpace_Checklist_AR_EN_v1.1.xlsx"
    assert src.exists()
    test_xlsx = tmp_path / "gas_test_cases.xlsx"
    wb = openpyxl.load_workbook(src, data_only=False)
    ws = wb["Gas Test Log (Fail-Closed)"]

    # Ensure valid future calibration date in C5
    ws["C5"] = dt.date(2028, 12, 31)

    cases = [
        # (row, [D..I], expected_status, label)
        (8,  ["Hot Work",       20.9, 0.0,  0.0,  0.0,  "PASS"], "SAFE TO PROCEED",      "valid_hot_work"),
        (9,  ["Confined Space", 20.9, 0.0,  0.0,  0.0,  "PASS"], "SAFE TO PROCEED",      "valid_cse"),
        (10, ["Cold Work",      20.9, 5.0,  0.0,  0.0,  "PASS"], "SAFE TO PROCEED",      "valid_cold_work_lel5"),
        (11, ["Hot Work",       20.9, 0.5,  0.0,  0.0,  "PASS"], "STOP WORK - EVACUATE", "p0_hot_work_nonzero_lel"),
        (12, ["Confined Space", 20.9, 1.0,  0.0,  0.0,  "PASS"], "STOP WORK - EVACUATE", "p0_cse_nonzero_lel"),
        (13, ["Hot Work",       None, 0.0,  50.0, 0.0,  "PASS"], "STOP WORK - EVACUATE", "p0_blank_o2_lethal_h2s"),
        (14, ["Hot Work",       18.5, 0.0,  0.0,  0.0,  "PASS"], "STOP WORK - EVACUATE", "low_o2"),
        (15, ["Hot Work",       24.0, 0.0,  0.0,  0.0,  "PASS"], "STOP WORK - EVACUATE", "high_o2"),
        (16, ["Cold Work",      20.9, -2.0, 0.0,  0.0,  "PASS"], "STOP WORK - EVACUATE", "negative_lel"),
        (17, ["Cold Work",      20.9, 0.0,  10.0, 0.0,  "PASS"], "STOP WORK - EVACUATE", "h2s_at_limit"),
        (18, ["Cold Work",      20.9, 0.0,  0.0,  25.0, "PASS"], "STOP WORK - EVACUATE", "co_at_limit"),
        (19, ["Hot Work",       20.9, 0.0,  0.0,  0.0,  "FAIL"], "STOP WORK - EVACUATE", "failed_bump_test"),
        (20, ["",               20.9, 0.5,  0.0,  0.0,  "PASS"], "STOP WORK - EVACUATE", "blank_type_nonzero_lel"),
        (21, ["عمل ساخن",       20.9, 2.0,  0.0,  0.0,  "PASS"], "STOP WORK - EVACUATE", "redteam_arabic_hot_work_nonzero_lel"),
        (22, ["حيز محصور",      20.9, 0.5,  0.0,  0.0,  "PASS"], "STOP WORK - EVACUATE", "redteam_arabic_cse_nonzero_lel"),
        (23, ["مكان مغلق",      20.9, 1.0,  0.0,  0.0,  "PASS"], "STOP WORK - EVACUATE", "redteam_arabic_enclosed_nonzero_lel"),
        (24, [None,             None, None, None, None, None],   None,                   "empty_unused_row"),
    ]
    for row, vals, _, _ in cases:
        for idx, val in enumerate(vals, start=4):  # D=4 .. I=9
            ws.cell(row, idx, val)
    wb.save(test_xlsx)

    # Recalculate with LibreOffice Calc headless
    soffice = shutil.which("soffice") or shutil.which("libreoffice")
    assert soffice, "LibreOffice soffice required for live Excel formula verification"
    out_dir = tmp_path / "recalc"
    out_dir.mkdir()
    subprocess.run(
        [soffice, "--headless", "--convert-to", "xlsx", "--outdir", str(out_dir), str(test_xlsx)],
        check=True,
        capture_output=True,
        text=True,
    )
    recalc_wb = openpyxl.load_workbook(out_dir / test_xlsx.name, data_only=True)
    rws = recalc_wb["Gas Test Log (Fail-Closed)"]

    assert rws["E5"].value == "CALIBRATION VALID"
    for row, _, expected, label in cases:
        actual = rws.cell(row, 10).value
        if expected is None:
            assert actual in (None, ""), f"Row {row} ({label}): expected blank, got {actual!r}"
        else:
            assert actual == expected, f"Row {row} ({label}): expected {expected!r}, got {actual!r}"

    # Also test expired calibration forces STOP WORK even on valid gas readings
    exp_xlsx = tmp_path / "expired_cal.xlsx"
    wb2 = openpyxl.load_workbook(src, data_only=False)
    ws2 = wb2["Gas Test Log (Fail-Closed)"]
    ws2["C5"] = dt.date(2020, 1, 1)
    wb2.save(exp_xlsx)
    subprocess.run(
        [soffice, "--headless", "--convert-to", "xlsx", "--outdir", str(out_dir), str(exp_xlsx)],
        check=True,
        capture_output=True,
        text=True,
    )
    recalc_exp = openpyxl.load_workbook(out_dir / exp_xlsx.name, data_only=True)
    ews = recalc_exp["Gas Test Log (Fail-Closed)"]
    assert ews["E5"].value == "STOP - CALIBRATION EXPIRED"
    assert ews.cell(8, 10).value == "STOP WORK - EVACUATE"


# --- RED-TEAM HARDENING REGRESSION SUITE ---

@pytest.mark.parametrize(
    "field,val,should_pass",
    [
        ("o2_pct", 19.5, True),
        ("o2_pct", 19.49, False),
        ("o2_pct", 23.5, True),
        ("o2_pct", 23.51, False),
        ("lel_pct", 0.0, True),
        ("lel_pct", 0.01, False),
        ("h2s_ppm", 9.99, True),
        ("h2s_ppm", 10.0, False),
        ("co_ppm", 24.99, True),
        ("co_ppm", 25.0, False),
    ],
)
def test_redteam_exact_gas_boundaries(field, val, should_pass):
    p = _valid_hot_work()
    p["gas_test"][field] = val
    passed, _ = v.validate_permit(p, as_of=AS_OF)
    assert passed is should_pass


@pytest.mark.parametrize(
    "bad_val",
    [[], [20.9], {}, "0x14", "0b10100", "2_0.9", "   ", float("inf"), float("-inf")],
)
def test_redteam_adversarial_type_coercion_rejected(bad_val):
    p = _valid_hot_work()
    p["gas_test"]["o2_pct"] = bad_val
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert not passed
    assert any(v["code"] == "GAS-O2" for v in violations)


def test_redteam_arabic_indic_numerals_normalized_safely():
    # Safe readings in Arabic-Indic digits & Arabic decimal separator
    p = _valid_hot_work()
    p["gas_test"]["o2_pct"] = "٢٠٫٩"
    p["gas_test"]["lel_pct"] = "٠"
    p["gas_test"]["h2s_ppm"] = "٠٫٠"
    p["gas_test"]["co_ppm"] = "۰"
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert passed, f"Arabic-Indic valid gas readings failed: {violations}"

    # Hazardous H2S in Arabic-Indic digits MUST fail closed
    p2 = _valid_hot_work()
    p2["gas_test"]["h2s_ppm"] = "١٥"
    passed2, v2 = v.validate_permit(p2, as_of=AS_OF)
    assert not passed2
    assert any(v["code"] == "GAS-H2S" for v in v2)


@pytest.mark.parametrize(
    "bad_date",
    ["2027-02-31", "2027-99-99", "2027-04-01GARBAGE", "not-a-date"],
)
def test_redteam_impossible_or_trailing_garbage_calibration_dates_rejected(bad_date):
    p = _valid_hot_work()
    p["gas_test"]["detector_calibration_due"] = bad_date
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert not passed
    assert any(v["code"] == "CAL-003" for v in violations)


def test_redteam_wpr_and_agt_certificate_expiry_enforced():
    p = _valid_hot_work()
    p["wpr_cert_expiry"] = "2026-10-01"
    p["agt_cert_expiry"] = "2026-11-15"
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert not passed
    codes = {v["code"] for v in violations}
    assert "CERT-WPR-EXP" in codes
    assert "CERT-AGT-EXP" in codes

    p_ok = _valid_hot_work()
    p_ok["wpr_cert_expiry"] = "2027-12-31"
    p_ok["agt_cert_expiry"] = "2027-12-31"
    passed_ok, v_ok = v.validate_permit(p_ok, as_of=AS_OF)
    assert passed_ok, f"Valid cert expiry failed: {v_ok}"


def test_redteam_gas_required_null_parity():
    p = _valid_hot_work()
    p["gas_test"]["required"] = None
    passed, violations = v.validate_permit(p, as_of=AS_OF)
    assert passed, f"gas_test.required=None should stay valid when gas test passes: {violations}"
