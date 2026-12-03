---
name: villa-comparison-report
description: Build a client-ready Dubai / Abu Dhabi villa or townhouse COMPARISON report (HTML page + PDF) for 2–4 villas side by side — net built-up area (garage/balcony out), price plus registration fee and commission, price per sqft of BUA and plot, cash until handover, years to completion, best value per row, analysis and bottom line. Use when someone gives several villas (or project names to look up) and wants them compared, e.g. "compare Bayn vs Palm Springs vs Hudayriyat vs Avelia 4-beds".
---

# Villa Comparison Report

Version **1.0.0** (see `VERSION` and `CHANGELOG.md`).

Same maths as the author's Villa Comparison Form (Google Sheet), as a finished report: verdict (best value per
sqft) + 4 winner cards, two comparison tables (Villa details / Quantitative analysis, with English and Arabic
labels), price-per-sqft and cash bars, an analysis written from the numbers, a bottom line, one card per
villa, things to know, how the numbers are worked out, the agent footer and a dark A4 PDF.

Read first: `references/workflow.md` (steps, PDF check, style rules) and `references/data-schema.md` (fields + maths).

## Golden rules
1. **Answers, not a calculator.** The user feeds the villas (or asks you to look them up); you return the report.
2. **Never invent data.** Every number comes from the user, a developer price list / brochure, or a listing you opened.
   Missing parking or plan details → leave them out and add a note.
3. **Compare like with like:** take the garage / balconies out of the BUA when the developer counts them in.
4. **Facts, not advice.** The bottom line says who wins on what; never "buy this one".
5. **Look at every PDF page before sending** (nothing split or left alone at a page bottom).
6. **Credit line stays** ("The Ultimate Real Estate Calculator · Villa Comparison Report … © 2026 Abdulla Alzarooni").

## Quick start
```bash
cp -R ~/.claude/skills/villa-comparison-report/kit "<working folder>/villa-comparison-reports"   # once
# first time: fill config/agent.js; optional brand/logo-dark.png, brand/logo-light.png, brand/agent.webp
cp data/example-4br-villas.js data/<name>.js     # fill in the villas
python3 build.py data/<name>.js                  # -> <name>.html
# PDF: references/workflow.md step 5, then check every page
```
