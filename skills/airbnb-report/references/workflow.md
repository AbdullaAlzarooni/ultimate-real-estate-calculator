# Workflow — Airbnb Report

Tell the user what you are reading as you go. Record every number with its source and the date.

## 1. The unit
Price, size (living + balcony if known), bedrooms, how many guests it sleeps, emirate, area, ready / off-plan /
post-handover, payment plan and handover date, service charge (AED/sqft), furnished or not.
Sources: the sales offer or price list, the developer's page, Bayut / Property Finder listing.
- Dubai service charge: DLD Service Charge Index (ready); developer rate (off-plan).
- Abu Dhabi service charge: ADREC service-charge map (ready); developer rate (off-plan).

## 2. Nightly rates: 52 weeks of Airbnb
- airbnb.ae search for the area, **entire place, 7 nights, the unit's guest count** (`adults=`), one search per
  week for the next 52 weeks. Keep **apartments only** (or the same bedroom count in areas where that is cleaner,
  e.g. `l2_property_type_ids[]=3` + 2-beds in Business Bay).
- Read **every result page** of each week (the page JSON in `data-deferred-state-0` has the prices and a page
  cursor). Airbnb shows at most about 270 homes per search; say so when the area has more.
- Each week's rate = the **75th percentile** (top 75%) of that week's 7-night prices ÷ 7 (prices include guest fees).
  Save `{w, r, n, ev}` per week in `rates52`; `ev` names the event weeks (40%+ above the year-round rate).
- Year-round rate = the average of the 52 weekly rates. Far-ahead weeks are hosts' asking prices today.
- Go slowly (one week at a time, no bulk bursts). Chrome slows timers in hidden tabs: run batches from the
  visible tab or via repeated tool calls.

## 3. Real listings: peak week + a normal week
- **Peak week** = the most expensive week in this area's own 52-week read (never assume New Year or F1); find the
  event behind it. Show 4–8 real listings that week (same building first, then top-rated nearby): name, beds,
  rating, nightly price, link, photo. `peak:{event, week, p75, n, set, why, items}` — p75 and n must match that week.
- **Normal week** (`comps`): the same for a standard week, with that week's p75 and count.
- Ask before downloading listing photos; leave `img` out to show the cards without photos.

## 4. Occupancy
airbnb.ae/host/homes → set the area and bedrooms → "Homes available all month averaged X nights booked" (past 12
months). Market occupancy = X × 12 ÷ 365. Optional cross-check: AirDNA area average (`occCheck`).

## 5. Costs (already in the template; change only with evidence)
Airbnb fee 15.5% (Airbnb's single service fee: guest price → host keeps 84.5%), management 15% (operators charge
15–25%), maintenance 3%, tourism fee (Abu Dhabi: 6% of the guest invoice, DCT circular 3/2025; Dubai: Tourism Dirham
AED 10 per bedroom per night, AED 15 for Deluxe, first 30 nights of a stay), service charge + 5% VAT (living area +
25% of the balcony), utilities, insurance, furniture (AED 55,000 for a furnished 2-bed unless known), permit 0
(the operator holds it) unless the owner self-manages.
Purchase fees by emirate are automatic: Dubai DLD 4% + trustee / Oqood, Abu Dhabi 2% + DARI.

## 6. The 4 cases
1. **Market**: year-round rate × measured occupancy.
2. **Well-managed**: occupancy +10 points (max 80%).
3. **High occupancy**: 85% at today's rates.
4. **Upside**: 85% and rates + the attraction's evidenced %. Opens on Upside only when an attraction is confirmed;
   otherwise the page opens on Market.

## 7. Long-term rent (for "Airbnb vs long term")
Real contracts first (Dubai: DXB Interact / Bayut TruView new leases; Abu Dhabi: adinteract / ADREC), same size
±10%, buildings finished in the last ~3 years for new units; asking prices only as a check. Write the source in `ltSrc`.

## 8. Supply & demand, location (optional, same as the other calculators)
`D.sd` (area sales by type, building mix, supply by year) and `D.comfort` cards; `const INFRA_MAP` for the area map.

## 9. Build and check
```bash
python3 build.py data/<name>.js
node tools/domtest.js <name>.html      # 4 cases per mode, mortgage runs, "empty sections: none"
```
Open the page: no console errors, every image loads (also listing photos), phone width OK, dark and light.

## 10. PDF and publish
Headless Chrome prints the page (`--print-to-pdf`, fresh `--user-data-dir`, `--virtual-time-budget=20000`); the
Download PDF button on the page builds a PDF from the reader's picks. Look at every page. Publish the page with
every path in `<name>.files.txt` and the PDF.

## Template changes
Edit `template/parts/body.html` / `parts/app.js`, then `python3 template/make_template.py` (it reads the Off-plan
Report template for the shared design; point it at `skills/offplan-report/kit/template/report-template.html` if your
folders differ). The built `template/report-template.html` is what `build.py` uses.
