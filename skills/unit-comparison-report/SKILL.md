---
name: unit-comparison-report
description: Build a client-ready Dubai / Abu Dhabi UNIT comparison report (HTML page + PDF) for 2–4 off-plan or new projects side by side — any home size (studio to 6 bedroom), shops and offices — project details (developer, handover, escrow no., down payment, Oqood, residential and shops & offices service charge, quality, amenities) and, unit type by unit type, down payment with fees, price per sqft vs the area average (home deals for homes, shop / office deals for commercial units), net yield at handover, homes per shop / office vs Dubai, best value per row, analysis and bottom line. Use when someone wants to compare projects or units, e.g. "compare Downtown Residences vs Binghatti Aquarise vs Canal Heights" or "compare these 3 shops / offices".
---

# Unit Comparison Report

Version **1.1.0** (see `VERSION` and `CHANGELOG.md`).

Same maths as the author's Unit Comparison Form (Google Sheet), as a finished report: verdict (the project with
the highest net yield in the most unit types) + winner cards, a project-details table, one table per unit type (homes of any size, shops, offices) with
the area's average beside it, an analysis, a bottom line, project cards, notes, the maths, the agent footer and a
dark A4 PDF.

Read first: `references/workflow.md` and `references/data-schema.md`.

## Golden rules
1. **You do the research.** The user names the projects (or just an area); you find prices, sizes, payment plans, escrow / DLD project numbers, service charges and the area averages yourself, then return the report. Ask only for what can't be found.
2. **Never invent data**, and never use Property Monitor. Area averages come from official transactions (DXB Interact / DLD, Bayut; adinteract + adxinteract in Abu Dhabi).
3. **Facts, not advice.** The bottom line says who wins on what.
4. **Look at every PDF page before sending.**
5. **Credit line stays** ("The Ultimate Real Estate Calculator · Unit Comparison Report … © 2026 Abdulla Alzarooni").

## Homes, shops and offices
- Every unit type has a `kind`: `res` (default: studio, 1–6 bedroom, duplex… any home), `shop` or `office`.
- Each project has two service-charge rates: `sc` (homes) and `scCom` (shops & offices). Net yield uses the right one.
- Shops / offices are compared with the area's **shop / office** deals (same size band), never with home deals.
  Off-plan commercial units are compared with off-plan commercial sales only.
- For shops / offices add `supply` (homes per shop R/S or per office R/O, today → after, with Dubai) from the
  `commercial-area-comparison-report` skill — research only that area (its scope rule).

## Quick start
```bash
cp -R ~/.claude/skills/unit-comparison-report/kit "<working folder>/unit-comparison-reports"   # once
# first time: fill config/agent.js; optional brand/logo-dark.png, brand/logo-light.png, brand/agent.webp
cp data/example-business-bay.js data/<name>.js    # fill in the projects and unit types
python3 build.py data/<name>.js                   # -> <name>.html
```
