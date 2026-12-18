#!/usr/bin/env python3
"""
WPR NEXORA — WPR ReadyPack v1.1 Deterministic PTW Pre-Check Validator
Zero external dependencies (Python 3.9+ standard library only).

Fail-closed industrial Permit-to-Work (PTW) pre-issue safety validator.
Closes all 4 v1.0 validator defects:
  1. Mandatory gas testing on hot_work & confined_space cannot be bypassed
     by setting gas_test.required = False.
  2. Strict finite numeric parsing rejects None, bool, NaN, Inf, non-numeric
     strings, and negative gas readings (fails closed, never crashes/passes).
  3. Strict 0.0% LEL limit enforced for BOTH hot_work and confined_space;
     mandatory fire_watch_assigned for hot_work; mandatory loto_verified when
     isolation_required is true.
  4. Strict boolean parsing (string "false"/"0"/"no" treated as False, never
     Python truthy), not-yet-active permit check (now < issue_time), and
     gas-test staleness check (tested_at > 2h old fails closed).

GOVERNANCE DISCLAIMER:
This tool is a pre-permit administrative readiness aid ONLY. It does NOT
grant WPR/AGT certification and NEVER replaces calibrated gas detectors,
official site PTW authorization, physical inspection, or client HSE rules.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import math
import sys
from typing import Any, Dict, List, Optional, Tuple


VALID_PERMIT_TYPES = {
    "hot_work",
    "cold_work",
    "confined_space",
    "lifting_excavation",
    "loto_isolation",
}

MANDATORY_GAS_PERMIT_TYPES = {"hot_work", "confined_space"}
STRICT_ZERO_LEL_PERMIT_TYPES = {"hot_work", "confined_space"}
MAX_GAS_TEST_AGE_MINUTES = 120.0


def _parse_iso_dt(value: Any) -> dt.datetime:
    if not isinstance(value, str) or not value.strip():
        raise ValueError("Timestamp must be a non-empty ISO-8601 string.")
    raw = value.strip()
    if raw.endswith("Z"):
        raw = raw[:-1] + "+00:00"
    parsed = dt.datetime.fromisoformat(raw)
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=dt.timezone.utc)
    return parsed


def _parse_strict_bool(value: Any) -> bool:
    """Fail-closed boolean parser. Only True or explicit truthy string returns True."""
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return value == 1
    if isinstance(value, str):
        norm = value.strip().lower()
        if norm in {"true", "yes", "1", "pass", "passed", "signed", "verified"}:
            return True
        if norm in {"false", "no", "0", "fail", "failed", "", "none", "null", "n/a"}:
            return False
    return False


ARABIC_DIGIT_MAP = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹٫", "01234567890123456789.")


def _normalize_numeric_string(raw: str) -> str:
    return raw.strip().translate(ARABIC_DIGIT_MAP)


def _parse_strict_date(value: Any) -> Optional[dt.date]:
    """Strictly validate YYYY-MM-DD (or exact ISO-8601 datetime) without silent trailing-garbage slicing."""
    if not isinstance(value, str):
        return None
    s = _normalize_numeric_string(value)
    if not s:
        return None
    if len(s) == 10:
        try:
            return dt.date.fromisoformat(s)
        except ValueError:
            return None
    if "T" in s or "t" in s:
        try:
            return _parse_iso_dt(s).date()
        except ValueError:
            return None
    return None


def _parse_strict_number(value: Any) -> Optional[float]:
    """Return finite float or None. Rejects None, bool, NaN, Inf, underscores, hex, arrays, and non-numeric strings.
    Normalizes Arabic-Indic (٠-٩), Eastern Arabic-Indic (۰-۹), and Arabic decimal separator (٫)."""
    if value is None or isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        fval = float(value)
    elif isinstance(value, str):
        s = _normalize_numeric_string(value)
        if not s or "_" in s or s.lower().startswith(("0x", "0o", "0b", "+0x", "-0x")):
            return None
        try:
            fval = float(s)
        except ValueError:
            return None
    else:
        return None
    if not math.isfinite(fval):
        return None
    return fval


def validate_permit(
    permit: Dict[str, Any],
    as_of: Optional[dt.datetime] = None,
) -> Tuple[bool, List[Dict[str, str]]]:
    """Validate a PTW dictionary fail-closed. Returns (passed, list_of_violations)."""
    violations: List[Dict[str, str]] = []

    def add_violation(code: str, severity: str, message: str) -> None:
        violations.append({"code": code, "severity": severity, "message": message})

    if not isinstance(permit, dict):
        add_violation("PTW-000", "CRITICAL", "Permit payload must be a JSON object.")
        return False, violations

    now = as_of or dt.datetime.now(dt.timezone.utc)
    if now.tzinfo is None:
        now = now.replace(tzinfo=dt.timezone.utc)

    permit_id = str(permit.get("permit_id") or "").strip()
    if not permit_id:
        add_violation("PTW-001", "HIGH", "Missing permit_id.")

    permit_type = str(permit.get("permit_type") or "").strip().lower()
    if permit_type not in VALID_PERMIT_TYPES:
        add_violation(
            "PTW-002",
            "CRITICAL",
            f"Invalid permit_type '{permit_type}'. Must be one of {sorted(VALID_PERMIT_TYPES)}.",
        )

    # 1. Validity window checks
    issue_dt: Optional[dt.datetime] = None
    expiry_dt: Optional[dt.datetime] = None
    try:
        issue_dt = _parse_iso_dt(permit.get("issue_time"))
        expiry_dt = _parse_iso_dt(permit.get("expiry_time"))
        duration_hours = (expiry_dt - issue_dt).total_seconds() / 3600.0
        if duration_hours <= 0:
            add_violation("TIME-001", "CRITICAL", "expiry_time must be after issue_time.")
        elif duration_hours > 12.0:
            add_violation(
                "TIME-002",
                "HIGH",
                f"Permit validity window is {duration_hours:.1f}h, exceeding standard 12h shift maximum.",
            )
        if now < issue_dt:
            add_violation(
                "TIME-004",
                "CRITICAL",
                f"Permit is not yet active (issue_time {issue_dt.isoformat()} > as_of {now.isoformat()}).",
            )
        if now > expiry_dt:
            add_violation(
                "TIME-003",
                "CRITICAL",
                f"Permit expired at {expiry_dt.isoformat()} (checked as of {now.isoformat()}).",
            )
    except (KeyError, ValueError, TypeError) as exc:
        add_violation("TIME-000", "CRITICAL", f"Invalid or missing issue_time/expiry_time: {exc}")

    # 2. Signatures (strict boolean parsing — "false" fails closed)
    sigs = permit.get("signatures")
    if not isinstance(sigs, dict):
        sigs = {}
    if not _parse_strict_bool(sigs.get("issuer")):
        add_violation("SIG-001", "CRITICAL", "Missing Permit Issuer (Area Authority) signature.")
    if not _parse_strict_bool(sigs.get("wpr_receiver")):
        add_violation("SIG-002", "CRITICAL", "Missing Work Permit Receiver (WPR) signature.")

    gas = permit.get("gas_test")
    if not isinstance(gas, dict):
        gas = {}

    # Bug 1 Fix: mandatory gas testing on hot_work & confined_space CANNOT be bypassed
    mandatory_gas = permit_type in MANDATORY_GAS_PERMIT_TYPES
    explicit_gas_flag = gas.get("required")
    if mandatory_gas and explicit_gas_flag is not None and not _parse_strict_bool(explicit_gas_flag):
        add_violation(
            "GAS-BYPASS",
            "CRITICAL",
            f"Gas testing is MANDATORY for '{permit_type}' and cannot be disabled (gas_test.required=False rejected).",
        )
    gas_required = mandatory_gas or _parse_strict_bool(explicit_gas_flag)

    if gas_required and not _parse_strict_bool(sigs.get("gas_tester")):
        add_violation("SIG-003", "CRITICAL", "Missing Authorized Gas Tester (AGT) signature for gas-tested permit.")

    # 3. Gas testing & detector calibration
    if gas_required:
        cal_due_str = gas.get("detector_calibration_due")
        if not isinstance(cal_due_str, str) or not cal_due_str.strip():
            add_violation("CAL-001", "CRITICAL", "Missing gas detector calibration due date.")
        else:
            cal_due = _parse_strict_date(cal_due_str)
            if cal_due is None:
                add_violation("CAL-003", "CRITICAL", f"Malformed detector_calibration_due: {cal_due_str}")
            elif cal_due < now.date():
                add_violation(
                    "CAL-002",
                    "CRITICAL",
                    f"Gas detector calibration EXPIRED on {cal_due.isoformat()}.",
                )

        if not _parse_strict_bool(gas.get("bump_test_passed")):
            add_violation("CAL-004", "CRITICAL", "Daily gas detector bump test not passed or not recorded.")

        # Optional gas test timestamp staleness check
        if gas.get("tested_at") is not None:
            try:
                tested_dt = _parse_iso_dt(gas.get("tested_at"))
                age_min = (now - tested_dt).total_seconds() / 60.0
                if age_min < 0:
                    add_violation("GAS-TIME-FUTURE", "CRITICAL", "Gas test timestamp is in the future.")
                elif age_min > MAX_GAS_TEST_AGE_MINUTES:
                    add_violation(
                        "GAS-TIME-STALE",
                        "CRITICAL",
                        f"Gas test is stale ({age_min:.0f} min old; max {int(MAX_GAS_TEST_AGE_MINUTES)} min).",
                    )
            except ValueError as exc:
                add_violation("GAS-TIME-BAD", "CRITICAL", f"Malformed gas_test.tested_at: {exc}")

        # O2: 19.5% - 23.5%
        o2 = _parse_strict_number(gas.get("o2_pct"))
        if o2 is None or not (19.5 <= o2 <= 23.5):
            add_violation(
                "GAS-O2",
                "CRITICAL",
                f"Unsafe or invalid Oxygen (O2) reading: {gas.get('o2_pct')}% (acceptable range: 19.5% - 23.5%).",
            )

        # LEL: 0.0% for hot_work AND confined_space; < 10.0% for other permits; never negative
        lel = _parse_strict_number(gas.get("lel_pct"))
        if lel is None or lel < 0.0:
            add_violation(
                "GAS-LEL",
                "CRITICAL",
                f"Missing, invalid, or negative LEL reading: {gas.get('lel_pct')}.",
            )
        elif permit_type in STRICT_ZERO_LEL_PERMIT_TYPES and lel > 0.0:
            add_violation(
                "GAS-LEL-ZERO",
                "CRITICAL",
                f"Unsafe LEL reading for {permit_type}: {lel}% (STRICT limit: 0.0% LEL).",
            )
        elif permit_type not in STRICT_ZERO_LEL_PERMIT_TYPES and lel >= 10.0:
            add_violation(
                "GAS-LEL-ENTRY",
                "CRITICAL",
                f"Unsafe LEL reading for Work: {lel}% (must be < 10.0% LEL).",
            )

        # H2S: 0 <= h2s < 10.0 ppm
        h2s = _parse_strict_number(gas.get("h2s_ppm"))
        if h2s is None or h2s < 0.0 or h2s >= 10.0:
            add_violation(
                "GAS-H2S",
                "CRITICAL",
                f"Unsafe or invalid Hydrogen Sulfide (H2S) reading: {gas.get('h2s_ppm')} ppm (must be 0 to < 10.0 ppm).",
            )

        # CO: 0 <= co < 25.0 ppm
        co = _parse_strict_number(gas.get("co_ppm"))
        if co is None or co < 0.0 or co >= 25.0:
            add_violation(
                "GAS-CO",
                "CRITICAL",
                f"Unsafe or invalid Carbon Monoxide (CO) reading: {gas.get('co_ppm')} ppm (must be 0 to < 25.0 ppm).",
            )

    # 4. Hot Work Fire Watch check
    if permit_type == "hot_work" and not _parse_strict_bool(permit.get("fire_watch_assigned")):
        add_violation(
            "HW-FIREWATCH-001",
            "CRITICAL",
            "Hot Work permit missing dedicated Fire Watch assignment.",
        )

    # 5. LOTO / Energy Isolation check
    isolation_needed = (
        permit_type == "loto_isolation"
        or _parse_strict_bool(permit.get("isolation_required"))
    )
    if isolation_needed and not _parse_strict_bool(permit.get("loto_verified")):
        add_violation(
            "LOTO-001",
            "CRITICAL",
            "Energy isolation / LOTO required but zero-energy verification (loto_verified) is missing.",
        )

    # 6. SIMOPS conflict check
    if _parse_strict_bool(permit.get("simops_conflict")) and not _parse_strict_bool(permit.get("simops_plan_approved")):
        add_violation(
            "SIMOPS-001",
            "CRITICAL",
            "SIMOPS conflict flagged without an approved SIMOPS coordination plan.",
        )

    # 7. Confined Space rescue standby check
    if permit_type == "confined_space" and not _parse_strict_bool(permit.get("confined_space_rescue_ready")):
        add_violation(
            "CSE-RESCUE-001",
            "CRITICAL",
            "Confined Space Entry permit missing verified Rescue Team & Hole Watch standby readiness.",
        )

    # 8. Optional WPR & AGT certificate expiry checks (fail-closed whenever provided)
    if permit.get("wpr_cert_expiry") is not None and str(permit.get("wpr_cert_expiry")).strip() != "":
        wpr_exp = _parse_strict_date(permit.get("wpr_cert_expiry"))
        if wpr_exp is None:
            add_violation("CERT-WPR-BAD", "CRITICAL", f"Malformed wpr_cert_expiry: {permit.get('wpr_cert_expiry')}")
        elif wpr_exp < now.date():
            add_violation("CERT-WPR-EXP", "CRITICAL", f"WPR certificate EXPIRED on {wpr_exp.isoformat()}.")

    if permit.get("agt_cert_expiry") is not None and str(permit.get("agt_cert_expiry")).strip() != "":
        agt_exp = _parse_strict_date(permit.get("agt_cert_expiry"))
        if agt_exp is None:
            add_violation("CERT-AGT-BAD", "CRITICAL", f"Malformed agt_cert_expiry: {permit.get('agt_cert_expiry')}")
        elif agt_exp < now.date():
            add_violation("CERT-AGT-EXP", "CRITICAL", f"AGT certificate EXPIRED on {agt_exp.isoformat()}.")

    return len(violations) == 0, violations


SAMPLE_PASS_PERMIT: Dict[str, Any] = {
    "permit_id": "PTW-HW-2026-0001",
    "permit_type": "hot_work",
    "site": "Plant A - Pipe Rack 4",
    "issue_time": "2026-12-18T07:00:00+03:00",
    "expiry_time": "2026-12-18T19:00:00+03:00",
    "fire_watch_assigned": True,
    "isolation_required": True,
    "loto_verified": True,
    "simops_conflict": False,
    "simops_plan_approved": False,
    "confined_space_rescue_ready": True,
    "signatures": {
        "issuer": True,
        "wpr_receiver": True,
        "gas_tester": True,
    },
    "gas_test": {
        "required": True,
        "tested_at": "2026-12-18T08:30:00+03:00",
        "detector_calibration_due": "2027-04-01",
        "bump_test_passed": True,
        "o2_pct": 20.9,
        "lel_pct": 0.0,
        "h2s_ppm": 0.0,
        "co_ppm": 0.0,
    },
}

SAMPLE_FAIL_PERMIT: Dict[str, Any] = {
    "permit_id": "PTW-CSE-2026-0099",
    "permit_type": "confined_space",
    "site": "Tank Farm - TK-104",
    "issue_time": "2026-12-18T07:00:00+03:00",
    "expiry_time": "2026-12-18T22:00:00+03:00",
    "simops_conflict": True,
    "simops_plan_approved": False,
    "confined_space_rescue_ready": False,
    "signatures": {
        "issuer": True,
        "wpr_receiver": "false",
        "gas_tester": True,
    },
    "gas_test": {
        "required": False,
        "detector_calibration_due": "2026-11-01",
        "bump_test_passed": True,
        "o2_pct": 18.8,
        "lel_pct": 2.0,
        "h2s_ppm": 18.0,
        "co_ppm": 5.0,
    },
}


def main() -> int:
    parser = argparse.ArgumentParser(
        description="WPR NEXORA — WPR ReadyPack v1.1 Fail-Closed PTW Pre-Check Validator"
    )
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--input", help="Path to PTW JSON file")
    group.add_argument("--sample-pass", action="store_true", help="Run built-in valid Hot Work permit sample")
    group.add_argument("--sample-fail", action="store_true", help="Run built-in unsafe Confined Space permit sample")
    parser.add_argument("--as-of", help="Reference ISO-8601 timestamp (default: current UTC time)")
    args = parser.parse_args()

    if args.sample_pass:
        permit = SAMPLE_PASS_PERMIT
        as_of = _parse_iso_dt(args.as_of) if args.as_of else _parse_iso_dt("2026-12-18T09:00:00+03:00")
    elif args.sample_fail:
        permit = SAMPLE_FAIL_PERMIT
        as_of = _parse_iso_dt(args.as_of) if args.as_of else _parse_iso_dt("2026-12-18T09:00:00+03:00")
    else:
        with open(args.input, "r", encoding="utf-8") as fh:
            permit = json.load(fh)
        as_of = _parse_iso_dt(args.as_of) if args.as_of else None

    passed, violations = validate_permit(permit, as_of=as_of)
    report = {
        "permit_id": permit.get("permit_id") if isinstance(permit, dict) else None,
        "permit_type": permit.get("permit_type") if isinstance(permit, dict) else None,
        "status": "PASS" if passed else "FAIL",
        "violation_count": len(violations),
        "violations": violations,
    }
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 0 if passed else 2


if __name__ == "__main__":
    sys.exit(main())
