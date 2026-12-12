---
name: commercial-area-comparison-report
description: Compare Dubai communities for shop and office investment and build the Commercial Area Comparison page — median price and rent per sqft, gross yield, year-on-year change (Bayut DLD transactions), homes vs shops/offices supply today and after the pipeline (R/S, R/O, R/C from DXB Interact), supply timeline and a Dubai benchmark row. Refreshes itself every 6 months (asks yes/no first). Use when someone asks which area is best for a shop or office, wants shops vs offices supply for an area, or wants the commercial comparison page built or updated.
---

# Commercial Area Comparison Report

Version **1.0.0**. One page that compares 79 Dubai communities for **shops and offices**: what they sell and rent for, the gross yield, how prices moved in a year, and how many homes there are for each shop or office, today and after the new supply.

Read these before starting (all in `references/`):
- `workflow.md`: the order of steps, and the 6-month refresh (**start here**)
- `prices-rents.md`: (1) price, rent, yield and year-on-year method
- `commercial-supply.md`: supply and the shops vs offices split (DXB Interact), plus the snapshot used by reports
- `timeline-benchmark.md`: (2) supply timeline and (3) Dubai benchmark row
- `page.md`: (4) what the page has and how it is built
- `data-format.md`: every field of the data file

The kit is in `kit/`:
- `template.html`: the page;
- `build_page.py`: fills the page from one data file;
- `areas.csv`: the 79 communities with common names and area types;
- `example-areas-2026-12.json`: a full worked example from Dec 2026.

## Golden rules
1. **Never invent data.** Every number comes from Bayut DLD transactions or DXB Interact, read by you, with its date. No data → "–", never 0.
2. **Never use Property Monitor** (it prohibits AI / automated use).
3. **Read every page** of every list. The rows read must equal the site's total, or say how many were read.
4. **Keep data sites slow** (2–3 seconds between pages). **Never tick "I am human"** or any CAPTCHA; ask the person to.
5. **Facts, not advice.** Compare with the Dubai row; never say "buy" or "best investment".
6. **Medians, not averages**, with at least 5 deals; fewer than 20 shops or offices → no ratio.
7. **Self-refresh every 6 months:** warn the person first and wait for yes/no (`workflow.md` step 0). Redo **everything** with their own accounts. Save new dated files in **their** folder and never overwrite old ones.
8. **Credit line stays:** "The Ultimate Real Estate Calculator · Commercial Area Comparison Report v1.0 © 2026 Abdulla Alzarooni".
9. **Ask before** downloading anything or publishing outside their account. Never enter passwords.

## Do only what was asked (scope)
- **One project** (e.g. a shop on World Islands): research **only that area**. Use the newest data if the area is in it and fresh; otherwise read it now. Put its numbers in that project's report (Ready / Off-plan / Post-handover), against the Dubai row. Don't build the full page.
- **One or a few areas:** build the page with just those areas, plus the Dubai row from the newest full data (with its date).
- **The whole market:** build the full page with every area (`workflow.md`).
- Reports carry no link or button to the full page.

## First run for a new person
1. Check the setup: `python3 --version`, Google Chrome, and the **Claude in Chrome** extension connected. They also need a DXB Interact account (Bayut is public).
2. Ask for their name / brand for the page header (`--agent`), and the folder to work in. The default is `~/Documents/Commercial Area Comparison Report`.
3. Either build the page now from the example data (Dec 2026, dates shown), or run the full refresh. Follow `workflow.md`.
