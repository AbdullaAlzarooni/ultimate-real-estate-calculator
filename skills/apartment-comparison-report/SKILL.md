---
name: apartment-comparison-report
description: Build a client-ready Dubai / Abu Dhabi APARTMENT comparison report (HTML page + PDF) for 2–4 off-plan or new projects side by side — project details (developer, handover, escrow no., down payment, Oqood, service charge, quality, amenities) and, unit type by unit type, down payment with fees, price per sqft vs the area average, and net yield at handover, with the best value per row, analysis and bottom line. Use when someone wants to compare apartment projects/launches, e.g. "compare Downtown Residences vs Binghatti Aquarise vs Canal Heights".
---

# Apartment Comparison Report

Version **1.0.0** (see `VERSION` and `CHANGELOG.md`).

Same maths as the author's Apartment Comparison Form (Google Sheet), as a finished report: verdict (the project with
the highest net yield in the most unit types) + winner cards, a project-details table, one table per unit type with
the area's average beside it, an analysis, a bottom line, project cards, notes, the maths, the agent footer and a
dark A4 PDF.

Read first: `references/workflow.md` and `references/data-schema.md`.

## Golden rules
1. **You do the research.** The user names the projects (or just an area); you find prices, sizes, payment plans, escrow / DLD project numbers, service charges and the area averages yourself, then return the report. Ask only for what can't be found.
2. **Never invent data**, and never use Property Monitor. Area averages come from official transactions (DXB Interact / DLD, Bayut; adinteract + adxinteract in Abu Dhabi).
3. **Facts, not advice.** The bottom line says who wins on what.
4. **Look at every PDF page before sending.**
5. **Credit line stays** ("The Ultimate Real Estate Calculator · Apartment Comparison Report … © 2026 Abdulla Alzarooni").

## Quick start
```bash
cp -R ~/.claude/skills/apartment-comparison-report/kit "<working folder>/apartment-comparison-reports"   # once
# first time: fill config/agent.js; optional brand/logo-dark.png, brand/logo-light.png, brand/agent.webp
cp data/example-business-bay.js data/<name>.js    # fill in the projects and unit types
python3 build.py data/<name>.js                   # -> <name>.html
```
