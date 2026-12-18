#!/usr/bin/env python3
"""
WPR NEXORA — WPR ReadyPack v1.1 Excel Pack Generator
Generates:
  1. 01_PTW_Master_Register_AR_EN_v1.1.xlsx (7 sheets including all 5 GCC field forms)
  2. 02_Gas_Test_H2S_ConfinedSpace_Checklist_AR_EN_v1.1.xlsx (P0 life-safety fail-closed formula)

GOVERNANCE: Employer-funded B2B readiness templates. Client site-specific HSE
procedures, calibrated gas testing, physical inspection, and official PTW
authorization ALWAYS govern. No proprietary Aramco/SABIC verbatim text.
"""

from __future__ import annotations

import datetime as dt
from pathlib import Path
import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

OUT_DIR = Path(__file__).resolve().parent

NAVY = "0F1E33"
SLATE = "1E3A5F"
ACCENT = "0EA5E9"
AMBER_BG = "FEF3C7"
RED_BG = "FEE2E2"
GREEN_BG = "DCFCE7"
LIGHT_BG = "F1F5F9"
BORDER_COLOR = "CBD5E1"

THIN = Side(border_style="thin", color=BORDER_COLOR)
CELL_BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)

FONT_TITLE = Font(name="Calibri", size=14, bold=True, color="FFFFFF")
FONT_SUB = Font(name="Calibri", size=10, italic=True, color="E2E8F0")
FONT_GOV = Font(name="Calibri", size=9, bold=True, color="78350F")
FONT_SEC = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
FONT_HDR = Font(name="Calibri", size=10, bold=True, color="0F172A")
FONT_BODY = Font(name="Calibri", size=10, color="0F172A")

FILL_NAVY = PatternFill("solid", fgColor=NAVY)
FILL_SLATE = PatternFill("solid", fgColor=SLATE)
FILL_GOV = PatternFill("solid", fgColor=AMBER_BG)
FILL_HDR = PatternFill("solid", fgColor=LIGHT_BG)

GOV_TEXT = (
    "GOVERNANCE / حوكمة السلامة: Pre-permit readiness aid only by WPR NEXORA. "
    "Does NOT grant WPR/AGT certification and NEVER replaces calibrated gas detectors, "
    "physical inspection, or official site PTW procedures. 100% employer-funded — zero cost to workers."
)


def _style_banner(ws, ncols: int, title: str, subtitle: str) -> None:
    last_col = get_column_letter(ncols)
    ws.merge_cells(f"A1:{last_col}1")
    ws["A1"] = title
    ws["A1"].font = FONT_TITLE
    ws["A1"].fill = FILL_NAVY
    ws["A1"].alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
    ws.row_dimensions[1].height = 28

    ws.merge_cells(f"A2:{last_col}2")
    ws["A2"] = subtitle
    ws["A2"].font = FONT_SUB
    ws["A2"].fill = FILL_SLATE
    ws["A2"].alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
    ws.row_dimensions[2].height = 20

    ws.merge_cells(f"A3:{last_col}3")
    ws["A3"] = GOV_TEXT
    ws["A3"].font = FONT_GOV
    ws["A3"].fill = FILL_GOV
    ws["A3"].alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
    ws.row_dimensions[3].height = 30


def _build_checklist_sheet(
    wb: openpyxl.Workbook,
    sheet_name: str,
    title: str,
    form_code: str,
    items: list[tuple[str, str, str]],
) -> None:
    ws = wb.create_sheet(title=sheet_name)
    _style_banner(
        ws,
        6,
        f"WPR NEXORA — WPR ReadyPack v1.1 | {title}",
        f"Form Code: {form_code} | Standard: ISO 45001 / OSHA 1910 / GCC Industrial HSE | Employer-Funded B2B Template",
    )

    ws.merge_cells("A5:F5")
    ws["A5"] = "SECTION 1: PERMIT IDENTIFICATION & WORK SCOPE | القسم 1: بيانات التصريح ونطاق العمل"
    ws["A5"].font = FONT_SEC
    ws["A5"].fill = FILL_SLATE
    ws.row_dimensions[5].height = 22

    meta_rows = [
        ("Permit No. / رقم التصريح", f"{form_code}-2026-0001", "Work Order / أمر العمل", "WO-XXXX", "Max Validity / الصلاحية", "Max 12h Shift"),
        ("Site / Plant / الموقع", "[Facility / Unit]", "Exact Area / المنطقة", "[Area / Tag]", "Date / التاريخ", "YYYY-MM-DD"),
        ("Contractor / المقاول", "[Contractor Name]", "Crew Size / العدد", "[e.g., 4]", "SIMOPS Conflict? / تعارض؟", "NO / YES (Plan Req.)"),
    ]
    for idx, row in enumerate(meta_rows, start=6):
        for c, val in enumerate(row, start=1):
            cell = ws.cell(idx, c, val)
            cell.font = FONT_HDR if c in (1, 3, 5) else FONT_BODY
            cell.fill = FILL_HDR if c in (1, 3, 5) else PatternFill(fill_type=None)
            cell.border = CELL_BORDER
            cell.alignment = Alignment(vertical="center", wrap_text=True)
        ws.row_dimensions[idx].height = 20

    ws.merge_cells("A10:F10")
    ws["A10"] = "SECTION 2: MANDATORY PRE-PERMIT CONTROLS | القسم 2: ضوابط الجاهزية الإلزامية"
    ws["A10"].font = FONT_SEC
    ws["A10"].fill = FILL_SLATE
    ws.row_dimensions[10].height = 22

    headers = ["#", "Control Category / فئة الضابط", "Verification Requirement / متطلب التحقق", "Criticality / الأهمية", "Verified / تم التحقق", "Remarks / ملاحظات"]
    for c, h in enumerate(headers, start=1):
        cell = ws.cell(11, c, h)
        cell.font = FONT_HDR
        cell.fill = FILL_HDR
        cell.border = CELL_BORDER
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    ws.row_dimensions[11].height = 24

    for i, (cat, req, crit) in enumerate(items, start=1):
        r = 11 + i
        vals = [i, cat, req, crit, "[ ] YES  [ ] NO", ""]
        for c, val in enumerate(vals, start=1):
            cell = ws.cell(r, c, val)
            cell.font = FONT_BODY
            cell.border = CELL_BORDER
            cell.alignment = Alignment(horizontal="center" if c in (1, 4, 5) else "left", vertical="center", wrap_text=True)
        ws.row_dimensions[r].height = 28

    sig_start = 13 + len(items)
    ws.merge_cells(f"A{sig_start}:F{sig_start}")
    ws[f"A{sig_start}"] = "SECTION 3: MANDATORY AUTHORIZATION SIGNATURES | القسم 3: التواقيع الإلزامية"
    ws[f"A{sig_start}"].font = FONT_SEC
    ws[f"A{sig_start}"].fill = FILL_SLATE
    ws.row_dimensions[sig_start].height = 22

    for offset, role in enumerate([
        "Permit Issuer (Area Authority) / مُصدر التصريح",
        "Work Permit Receiver (WPR) / مستلم التصريح",
        "Authorized Gas Tester (AGT) / فاحص الغاز المعتمد",
        "HSE / Standby Verification / التحقق الميداني للسلامة",
    ], start=1):
        r = sig_start + offset
        ws.cell(r, 1, offset).border = CELL_BORDER
        ws.merge_cells(f"B{r}:C{r}")
        ws.cell(r, 2, role).font = FONT_HDR
        ws.cell(r, 2).border = CELL_BORDER
        ws.cell(r, 3).border = CELL_BORDER
        ws.cell(r, 4, "Name / الاسم: _______________").border = CELL_BORDER
        ws.cell(r, 5, "Sign / التوقيع: _____________").border = CELL_BORDER
        ws.cell(r, 6, "Time / الوقت: ______").border = CELL_BORDER
        ws.row_dimensions[r].height = 22

    widths = [6, 26, 52, 14, 18, 24]
    for c, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(c)].width = w


def generate_ptw_master_register() -> Path:
    wb = openpyxl.Workbook()
    # Remove default sheet after creating ours
    default_ws = wb.active

    _build_checklist_sheet(
        wb,
        "Hot Work & Fire Watch",
        "HOT WORK & FIRE WATCH READINESS | جاهزية العمل الساخن ومراقب الحريق",
        "PTW-HW",
        [
            ("Atmospheric Gas Test / فحص الغاز", "Continuous gas test verified: LEL = 0.0% strictly before and during hot work / فحص غاز مستمر: نسبة LEL تساوي 0% تماماً", "CRITICAL"),
            ("Combustibles Clearance / إزالة المواد القابلة للاشتعال", "Combustible materials cleared within 11m (35 ft) or shielded with certified fire blankets / إزالة أو عزل المواد القابلة للاشتعال ضمن 11 متراً", "CRITICAL"),
            ("Dedicated Fire Watch / مراقب حريق متفرغ", "Trained Fire Watch assigned with zero other duties, continuing 30-60 min post-work / تعيين مراقب حريق متفرغ يستمر 30-60 دقيقة بعد انتهاء العمل", "CRITICAL"),
            ("Fire Extinguishers / طفايات الحريق", "Inspected, charged ABC/CO2 extinguishers staged within immediate reach / توفر طفايات حريق مفحوصة وجاهزة بالقرب المباشر", "CRITICAL"),
            ("Drains & Sewers / المصارف والفتحات", "Nearby process drains, sumps, and vents sealed against sparks / إغلاق المصارف والفتحات المجاورة لمنع تسرب الشرر", "HIGH"),
            ("Equipment Isolation / عزل المعدات", "Process lines purged, blinded, and LOTO verified before cutting/welding / تطهير الخطوط وعزل الطاقة قبل القص أو اللحام", "CRITICAL"),
        ],
    )

    _build_checklist_sheet(
        wb,
        "Cold Work Permit",
        "COLD WORK READINESS | جاهزية العمل البارد",
        "PTW-CW",
        [
            ("JSA & Toolbox Talk / تحليل المخاطر وإيجاز السلامة", "Task-specific JSA briefed to full crew in understandable language / شرح تحليل مخاطر المهمة لجميع أفراد الفريق بلغة مفهومة", "HIGH"),
            ("PPE & Barrier Control / معدات الوقاية والحواجز", "Mandatory PPE verified and work zone barricaded with warning signage / التحقق من معدات الوقاية وتأمين حواجز المنطقة", "HIGH"),
            ("Tools & Drop Prevention / الأدوات ومنع السقوط", "Hand/power tools inspected; lanyards used for work at height / فحص الأدوات اليدوية والكهربائية وتأمينها ضد السقوط", "HIGH"),
            ("Heat Stress & Hydration / الإجهاد الحراري والترطيب", "Employer-funded cool water, shade shelter, and rest cycle confirmed / تأكيد توفر المياه الباردة والظل ودورات الراحة على نفقة المنشأة", "HIGH"),
            ("Stop-Work Authority / صلاحية إيقاف العمل", "Crew reminded of unconditional Stop-Work Authority without retaliation / تذكير الفريق بصلاحية إيقاف العمل غير الآمن دون أي مساءلة", "CRITICAL"),
        ],
    )

    _build_checklist_sheet(
        wb,
        "Confined Space Readiness",
        "CONFINED SPACE ENTRY READINESS | جاهزية دخول الأماكن المغلقة",
        "PTW-CSE",
        [
            ("Atmospheric Testing / فحص الغازات", "AGT verified O2 (19.5-23.5%), LEL = 0.0%, H2S < 10 ppm, CO < 25 ppm at top/mid/bottom / فحص الغازات في أعلى ووسط وأسفل الحيز المغلق", "CRITICAL"),
            ("Positive Isolation / العزل الإيجابي", "All energy, process, and utility lines physically blinded/disconnected with LOTO / عزل إيجابي كامل لجميع الخطوط ومصادر الطاقة", "CRITICAL"),
            ("Forced Ventilation / التهوية الميكانيكية", "Continuous mechanical ventilation active and air intake verified clean / تشغيل التهوية القسرية المستمرة من مصدر هواء نقي", "CRITICAL"),
            ("Dedicated Hole Watch / المراقب الخارجي المتفرغ", "Trained Attendant posted at entry portal with active entry/exit tally log / وجود مراقب خارجي متفرغ بسجل دخول وخروج مفعّل", "CRITICAL"),
            ("Rescue Standby / جاهزية فريق الإنقاذ", "Non-entry tripod/retrieval harness staged and rescue team notified & ready / تجهيز معدات الإنقاذ وإبلاغ فريق الطوارئ بالجاهزية", "CRITICAL"),
            ("Two-Way Comms / الاتصال اللاسلكي", "Intrinsically safe radio/comms tested between entrants, hole watch, and control room / اختبار أجهزة الاتصال الآمنة بين الفريق وغرفة التحكم", "CRITICAL"),
        ],
    )

    _build_checklist_sheet(
        wb,
        "Excavation & Utilities",
        "EXCAVATION & UNDERGROUND UTILITIES READINESS | جاهزية الحفر والمرافق الأرضية",
        "PTW-EXC",
        [
            ("Underground Utility Scan / مسح المرافق الأرضية", "As-built drawings reviewed and electromagnetic cable/pipe scan completed / مراجعة المخططات وإجراء مسح كشف الكابلات والأنابيب", "CRITICAL"),
            ("Trial Pit Hand Digging / الحفر اليدوي الاستكشافي", "Hand-dug trial pits completed before mechanical excavation near utilities / تنفيذ حفر استكشافي يدوي قبل استخدام المعدات الثقيلة", "CRITICAL"),
            ("Shoring / Sloping / التدعيم أو التدرج", "Excavations >= 1.2m deep sloped, benched, or shored by competent person / تدعيم أو تدرج الحفريات بعمق 1.2م فأكثر", "CRITICAL"),
            ("Safe Access & Egress / المداخل والمخارج الآمنة", "Ladders/ramps placed within 7.5m (25 ft) travel distance / توفير سلالم خروج آمنة على مسافة لا تتجاوز 7.5 متراً", "HIGH"),
            ("Spoil Pile Setback / إبعاد ناتج الحفر", "Excavated soil and heavy equipment kept >= 1.0m back from trench edge / إبعاد ناتج الحفر والمعدات الثقيلة لمسافة لا تقل عن متر واحد", "HIGH"),
            ("Gas & Water Check / فحص الغاز والمياه", "Gas test completed for trenches >= 1.2m; dewatering pump ready if needed / فحص الغازات للحفر العميقة وتجهيز مضخات النزح عند الحاجة", "CRITICAL"),
        ],
    )

    _build_checklist_sheet(
        wb,
        "LOTO Energy Isolation",
        "LOTO / ENERGY ISOLATION READINESS | جاهزية عزل الطاقة (LOTO)",
        "PTW-LOTO",
        [
            ("All Energy Sources Mapped / حصر مصادر الطاقة", "Electrical, mechanical, hydraulic, pneumatic, thermal, and gravity sources listed / حصر جميع مصادر الطاقة الكهربائية والميكانيكية والهيدروليكية", "CRITICAL"),
            ("Isolation Devices Locked / قفل نقاط العزل", "Personal locks and danger tags applied by every affected worker / تركيب الأقفال الشخصية وبطاقات التحذير من كل عامل مشارك", "CRITICAL"),
            ("Stored Energy Released / تفريغ الطاقة المخزنة", "Lines depressurized, capacitors discharged, springs/elevated loads blocked / تفريغ الضغط والشحنات وتثبيت الأجزاء المتحركة", "CRITICAL"),
            ("Try-Before-Touch Test / اختبار التحقق الصفري", "Zero-energy state physically verified (voltage meter / start-button try test) / التحقق الفعلي من انعدام الطاقة قبل بدء العمل", "CRITICAL"),
            ("Lockbox & Key Control / صندوق الأقفال والمفاتيح", "Group lockbox register signed by Area Authority and WPR Receiver / توثيق سجل صندوق الأقفال الجماعي وتوقيعه", "CRITICAL"),
        ],
    )

    _build_checklist_sheet(
        wb,
        "SIMOPS Shift Handover",
        "SIMOPS & SHIFT HANDOVER READINESS | جاهزية تداخل الأعمال وتسليم الوردية",
        "PTW-SIMOPS",
        [
            ("Adjacent Permits Mapped / حصر التصاريح المجاورة", "All active hot work, lifting, radiography, and CSE permits within 30m plotted / حصر كافة التصاريح النشطة المجاورة ضمن نطاق 30 متراً", "CRITICAL"),
            ("Conflict Matrix Resolved / حل مصفوفة التعارض", "Incompatible tasks separated in time or space with written SIMOPS approval / فصل الأعمال المتعارضة زمنياً أو مكانياً بموافقة مكتوبة", "CRITICAL"),
            ("Emergency Egress Clear / سلامة مسارات الإخلاء", "Muster routes, fire hydrants, and ambulance access unobstructed / التأكد من خلو مسارات الإخلاء ومحطات الإطفاء من أي عوائق", "CRITICAL"),
            ("Shift Handover Log / محضر تسليم الوردية", "Outgoing and incoming WPRs walk down open isolations and pending hazards / جولة ميدانية مشتركة بين المستلم المغادر والقادم لتسليم العزولات", "HIGH"),
            ("Gas Re-Test at Handover / إعادة فحص الغاز عند التسليم", "Fresh gas reading logged before incoming shift resumes hazardous work / تسجيل قراءة غاز جديدة قبل استئناف الوردية القادمة للعمل", "CRITICAL"),
        ],
    )

    # Sheet 7: Master PTW Register
    ws = wb.create_sheet(title="Master PTW Register")
    _style_banner(
        ws,
        10,
        "WPR NEXORA — MASTER PTW REGISTER (AR/EN) | السجل الرئيسي لتصاريح العمل",
        "Track active, suspended, and closed permits per 12h shift | Employer-Funded B2B Operations Log",
    )
    reg_headers = [
        "Permit ID", "Type", "Area / Unit", "Contractor", "Issue Time",
        "Expiry Time", "Gas Test", "LOTO", "SIMOPS", "Status",
    ]
    for c, h in enumerate(reg_headers, start=1):
        cell = ws.cell(5, c, h)
        cell.font = FONT_HDR
        cell.fill = FILL_HDR
        cell.border = CELL_BORDER
        cell.alignment = Alignment(horizontal="center", vertical="center")
    ws.row_dimensions[5].height = 24

    sample_rows = [
        ("PTW-HW-2026-0001", "Hot Work", "Pipe Rack 4", "Sample EPC", "07:00", "19:00", "PASS", "VERIFIED", "CLEAR", "ACTIVE"),
        ("PTW-CSE-2026-0002", "Confined Space", "Tank TK-104", "Sample EPC", "07:30", "19:30", "PASS", "VERIFIED", "APPROVED", "ACTIVE"),
    ]
    for r_idx, r_data in enumerate(sample_rows, start=6):
        for c, val in enumerate(r_data, start=1):
            cell = ws.cell(r_idx, c, val)
            cell.font = FONT_BODY
            cell.border = CELL_BORDER
            cell.alignment = Alignment(horizontal="center", vertical="center")
    for r_idx in range(8, 28):
        for c in range(1, 11):
            ws.cell(r_idx, c, "").border = CELL_BORDER

    for c, w in enumerate([18, 16, 18, 18, 12, 12, 12, 12, 12, 14], start=1):
        ws.column_dimensions[get_column_letter(c)].width = w

    wb.remove(default_ws)
    out_path = OUT_DIR / "01_PTW_Master_Register_AR_EN_v1.1.xlsx"
    wb.save(out_path)
    return out_path


def generate_gas_test_checklist() -> Path:
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Gas Test Log (Fail-Closed)"

    _style_banner(
        ws,
        10,
        "WPR NEXORA — GAS TEST & H2S / CONFINED SPACE LOG v1.1 (FAIL-CLOSED) | سجل فحص الغازات",
        "P0 Life-Safety Formula Upgraded: Missing/invalid/negative readings, CSE LEL>0%, Hot Work LEL>0%, or expired calibration ALWAYS trigger STOP WORK - EVACUATE.",
    )

    # Row 5: Detector metadata & calibration expiry check
    ws["A5"] = "Detector Model / Serial:"
    ws["A5"].font = FONT_HDR
    ws["B5"] = "4-Gas Multi-Detector (SN-XXXX)"
    ws["B5"].font = FONT_BODY
    ws["C5"] = dt.date(2027, 6, 30)
    ws["C5"].number_format = "YYYY-MM-DD"
    ws["C5"].font = FONT_BODY
    ws["D5"] = "Calibration Due (C5)"
    ws["D5"].font = FONT_HDR
    ws["E5"] = '=IF(NOT(ISNUMBER(C5)),"STOP - ENTER CAL DATE",IF(C5<TODAY(),"STOP - CALIBRATION EXPIRED","CALIBRATION VALID"))'
    ws["E5"].font = FONT_HDR
    ws["E5"].fill = PatternFill("solid", fgColor=GREEN_BG)
    ws.merge_cells("E5:J5")
    for c in range(1, 11):
        ws.cell(5, c).border = CELL_BORDER
    ws.row_dimensions[5].height = 22

    headers = [
        "Time / الوقت",
        "Location / الموقع",
        "AGT Name / الفاحص",
        "Permit Type / نوع التصريح",
        "O2 (%) [19.5-23.5]",
        "LEL (%) [0% HW/CSE]",
        "H2S (ppm) [<10]",
        "CO (ppm) [<25]",
        "Bump & Cal [PASS/FAIL]",
        "Safety Decision / القرار",
    ]
    for c, h in enumerate(headers, start=1):
        cell = ws.cell(7, c, h)
        cell.font = FONT_HDR
        cell.fill = FILL_HDR
        cell.border = CELL_BORDER
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    ws.row_dimensions[7].height = 28

    def fail_closed_formula(r: int) -> str:
        return (
            f'=IF(COUNTA(D{r}:I{r})=0,"",'
            f'IF(OR('
            f'NOT(ISNUMBER($C$5)),$C$5<TODAY(),'
            f'NOT(ISNUMBER(E{r})),NOT(ISNUMBER(F{r})),NOT(ISNUMBER(G{r})),NOT(ISNUMBER(H{r})),'
            f'E{r}<19.5,E{r}>23.5,'
            f'F{r}<0,G{r}<0,H{r}<0,'
            f'AND(OR(D{r}="",ISNUMBER(SEARCH("Hot",D{r})),ISNUMBER(SEARCH("Confined",D{r})),ISNUMBER(SEARCH("CSE",D{r})),ISNUMBER(SEARCH("ساخن",D{r})),ISNUMBER(SEARCH("محصور",D{r})),ISNUMBER(SEARCH("مغلق",D{r}))),F{r}>0),'
            f'F{r}>=10,G{r}>=10,H{r}>=25,'
            f'UPPER(TRIM(I{r}))<>"PASS"'
            f'),"STOP WORK - EVACUATE","SAFE TO PROCEED"))'
        )

    # Row 8: Sample safe row
    sample_safe = ["07:00", "Pipe Rack 4", "AGT-01", "Hot Work", 20.9, 0.0, 0.0, 0.0, "PASS"]
    for c, val in enumerate(sample_safe, start=1):
        cell = ws.cell(8, c, val)
        cell.font = FONT_BODY
        cell.border = CELL_BORDER
        cell.alignment = Alignment(horizontal="center", vertical="center")
    ws.cell(8, 10, fail_closed_formula(8)).border = CELL_BORDER
    ws.cell(8, 10).font = FONT_HDR
    ws.cell(8, 10).alignment = Alignment(horizontal="center", vertical="center")

    # Rows 9..45: Clean ready log rows with fail-closed formulas
    for r in range(9, 46):
        for c in range(1, 10):
            ws.cell(r, c, None).border = CELL_BORDER
            ws.cell(r, c).alignment = Alignment(horizontal="center", vertical="center")
        fcell = ws.cell(r, 10, fail_closed_formula(r))
        fcell.border = CELL_BORDER
        fcell.font = FONT_HDR
        fcell.alignment = Alignment(horizontal="center", vertical="center")

    widths = [12, 18, 16, 18, 16, 16, 15, 14, 18, 24]
    for c, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(c)].width = w

    # Sheet 2: Rescue Standby Checklist
    rs = wb.create_sheet(title="Rescue Standby Checklist")
    _style_banner(
        rs,
        5,
        "WPR NEXORA — CONFINED SPACE RESCUE & HOLE WATCH CHECKLIST | قائمة جاهزية الإنقاذ والمراقب الخارجي",
        "Must be 100% VERIFIED before any entrant crosses the confined space plane | WPR ReadyPack v1.1",
    )
    r_headers = ["#", "Verification Requirement (EN / AR)", "Criticality", "Verified (YES/NO)", "Inspector Remarks"]
    for c, h in enumerate(r_headers, start=1):
        cell = rs.cell(5, c, h)
        cell.font = FONT_HDR
        cell.fill = FILL_HDR
        cell.border = CELL_BORDER
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)

    rescue_items = [
        "Dedicated trained Hole Watch (Attendant) assigned with ZERO other duties / مراقب خارجي متفرغ تماماً",
        "Entrant Entry/Exit Tally Log active at entry portal / سجل دخول وخروج العمال مفعّل عند الفتحة",
        "Two-way intrinsically safe radio tested (Hole Watch <-> Entrants <-> Control Room) / اختبار اللاسلكي الآمن",
        "Non-entry retrieval tripod, winch, and full-body harness staged & inspected / تجهيز حامل الإنقاذ والحزام",
        "Emergency Rescue Team notified with exact location & permit number / إبلاغ فريق الإنقاذ بالموقع الدقيق",
        "SCBA / escape air sets inspected with full pressure gauge verified / فحص أجهزة التنفس الهوائية الاحتياطية",
        "Unconditional Stop-Work Authority briefed to all entrants & attendant / التأكيد على صلاحية إيقاف العمل غير الآمن",
    ]
    for i, text in enumerate(rescue_items, start=1):
        r = 5 + i
        for c, val in enumerate([i, text, "CRITICAL", "[ ] YES  [ ] NO", ""], start=1):
            cell = rs.cell(r, c, val)
            cell.font = FONT_BODY
            cell.border = CELL_BORDER
            cell.alignment = Alignment(horizontal="center" if c in (1, 3, 4) else "left", vertical="center", wrap_text=True)
        rs.row_dimensions[r].height = 26

    for c, w in enumerate([6, 58, 14, 18, 24], start=1):
        rs.column_dimensions[get_column_letter(c)].width = w

    out_path = OUT_DIR / "02_Gas_Test_H2S_ConfinedSpace_Checklist_AR_EN_v1.1.xlsx"
    wb.save(out_path)
    return out_path


if __name__ == "__main__":
    p1 = generate_ptw_master_register()
    p2 = generate_gas_test_checklist()
    print(f"Generated: {p1.name} & {p2.name}")
