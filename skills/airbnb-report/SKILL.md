---
name: airbnb-report
description: Build a client-ready Airbnb / holiday-home evaluation report (HTML page + PDF) for a Dubai or Abu Dhabi apartment, ready, off-plan or on a post-handover plan, cash or mortgage — 52 weeks of real Airbnb nightly rates, occupancy from Airbnb's host page, every real cost (Airbnb fee, management, maintenance, tourism fee, service charge, furniture), 4 cases (Market, Well-managed, High occupancy, Upside), Airbnb vs long-term rent, mortgage and equity release. Use when someone asks "what would this unit make on Airbnb", "short-term rental yield", or wants to check an influencer's Airbnb return claim.
---

# Airbnb Report

Version **1.0.0** (see `VERSION` and `CHANGELOG.md`).

One unit, one finished page: a verdict, the 4 cases, a 52-week nightly-rate chart and table, real listings for the
peak week and a normal week, occupancy, purchase money, income and costs, mortgage, Airbnb vs long term, equity
release, supply & demand, location notes, the maths step by step and a PDF. **Dubai and Abu Dhabi** are both built
in: `emirate:"Dubai"` or `"Abu Dhabi"` switches the registration fee, admin fees, tourism fee and mortgage fees.

Read first: `references/workflow.md` (steps, sources, rules) and `references/data-schema.md` (every field).

## Golden rules
1. **Answers, not a calculator.** You research the rates, occupancy, costs and rents; the user gets the report.
2. **Real Airbnb prices only.** Read airbnb.ae for all 52 weeks (every result page, same kind of home: apartments
   that sleep the same number of guests, or the same bedroom count). Use the **top 75%** of each week's prices.
   Read slowly: Airbnb limits fast requests. Never invent a rate; a week you could not read is left out and said.
3. **Occupancy is measured, not hoped for.** Base case = Airbnb's host page (nights booked a month in that area and
   bedroom count). Higher occupancy appears only as a named case (Well-managed, High occupancy, Upside).
4. **Every real cost is in:** Airbnb host fee 15.5%, management 15%, maintenance 3% (Airbnb only), tourism fee
   (Abu Dhabi 6% of the booking; Dubai AED 10/15 per bedroom per night), service charge + 5% VAT, utilities,
   insurance, furniture.
5. **Upside only with facts.** Look for a big new attraction within 15 minutes' drive. No attraction, or no facts on
   what that kind of opening did to nearby rates → 0% and say so (Disney park: +25%, from Shanghai 2016).
6. **Facts, not advice.** The page shows the cases; it never says "buy". Keep the disclaimer.
7. **Never use Property Monitor.** Ask before downloading anything; never enter passwords.
8. **Credit line stays** ("The Ultimate Real Estate Calculator · Airbnb Report … © 2026 Abdulla Alzarooni").

## Quick start
```bash
cp -R ~/.claude/skills/airbnb-report/kit "<working folder>/airbnb-reports"   # once
# first time: fill config/agent.js; optional brand/logo-dark.png, brand/logo-light.png, brand/agent.webp
cp data/example-yas-2br-maid.js data/<name>.js     # replace every value for your unit
python3 build.py data/<name>.js                    # -> <name>.html (+ <name>.files.txt)
node tools/domtest.js <name>.html                  # prints the 4 cases per mode; "empty sections: none"
```
Then make the PDF and publish (workflow steps 9–10).

## First run for a new person
Check `python3`, `node`, Google Chrome and the **Claude in Chrome** extension (needed to read Airbnb, the host page
and the rent sites). Copy the kit, fill `config/agent.js`, then ask for the first unit: a listing link, a sales offer or
a price list, plus cash or mortgage.
