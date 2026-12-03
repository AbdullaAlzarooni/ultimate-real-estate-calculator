# Abu Dhabi reports (off-plan, post-handover, ready)

Same template, same maths. Abu Dhabi only changes the data sources, the fees and the labels.
First AD reports: Pixel 1BR (Ready, 23 Nov 2026) and The Canopies at Yas Point 2BR+maid
(Off-plan + PHPP, 24 Nov 2026; generator `Off-plan Reports/data/raw/canopies/gen.py`: copy it for the next one).

## 1. Switch the report to Abu Dhabi
In the data file: `emirate:"Abu Dhabi"`, `dldPct:2`, `oqood:420` (DARI 2% + AED 400 + VAT), `dldAdmin:0`,
`mktName:"adinteract"`, `srcLine:"ADREC data via adinteract.co and adxinteract.com"`.
The template then relabels everything on the page: DLD → DARI, Oqood → DARI pre-registration,
DXB Interact → adinteract, GIS DDA → ADREC, GenieMap → adxinteract, "Dubai net yields" → "Abu Dhabi net yields".
**Never write "DLD" or "Oqood" in your own note text** (it gets relabelled into nonsense); write "Abu Dhabi fees, not Dubai's 4%".
Mortgage registration (automatic): DARI 0.1% + AED 450 (+VAT); release fee about AED 955 (`mortgage.releaseFee`).

## 2. Sales comparables — ALWAYS both sites (user rule)
- **adinteract.co**: `https://adinteract.co/?district=<Area>&range=3m`, then click **Off-plan** (or Ready).
  Optional filters: `&propType=apartment&layout=2+beds` work for the summary boxes. Table = 50 rows/page,
  page with the **Next** button; wait until the rows change AND 50 rows are back before reading (a half-loaded
  page gave 10 rows once). Rows read must equal the TRANSACTION VOLUME box.
  Columns: date, project + area, price (AED/sqft), type, beds, sqft, Off-plan/Ready, Primary/Secondary.
  Project page: `?project=<ADREC name>&range=1y` (names differ from marketing: "The Canopies At Yas Point").
- **adxinteract.com**: `https://adxinteract.com/sales?unit=sqft&area=<Area>&type=apartment&from=YYYY-MM-DD&to=YYYY-MM-DD&period=custom&page=N`
  (page 0-based, 25 rows). `beds=` and `status=` params do NOT work — read all pages with in-page fetch and filter
  in JS. Row text: `<project><area><Off-plan|Ready><type><Primary|Resale>AED <price>AED <psf> /sqft<beds><sqft> sqft<date>`.
- Size-match ±10%, last 3 months. Optimistic = all off-plan sales (median). Conservative = owner resales
  (Secondary / Resale) of off-plan units, same size band. Normal = midpoint.
- **Check the project's own sales** for a price sanity check (Canopies: same-size units at 4.69M vs offer 3.9M → flag).
- 12-month price growth: adinteract summary box "MEDIAN RATE … vs. last 12M" with Off-plan + Apartment + layout set.

## 3. Rents
- Rent growth: `https://adinteract.co/rental` → click the popular **Yas Island**-style district link, then set the
  two selects (type "Apartment / Duplex", beds "2 beds") in JS with a change event; read MEDIAN ANNUAL RENT and
  "vs. 2024". URL params alone do NOT apply the filters.
- Rent level: new-build rule (buildings finished in the last ~3 years), Bayut asking rents or ADREC 2025 new
  contracts (adinteract rental project table), size-scaled ^0.35. adxinteract Rental = district averages only.

## 4. Service charge
Off-plan: developer's indicative rate; check finished neighbours on the ADREC map
(gis.adres.ae/interactivemap → Service Charge; needs Chrome graphics acceleration ON). Ready: ADREC map.

## 5. EIBOR
Read https://centralbank.ae/en/forex-eibor/eibor-rates/ in Chrome (last row of the second table) every run.

## 6. Supply & demand (ADREC registered projects via adxinteract)
- List: `https://adxinteract.com/abu-dhabi-new-projects?page=N` (**0-based**, 24 per page; 334 projects on 24 Nov 2026 —
  rows read must equal TOTAL PROJECTS). Each card: type, status (Under Construction / Built / Completed / Approved),
  name + developer, Sold %, Construction %, location, "N avail". Read with in-page fetch + DOMParser, ~1 s apart.
- Project page `/abu-dhabi-new-projects/<slug>`: Total / Available / Sold, unit breakdown per type and beds
  (numbers are run together, e.g. `2602243686%` = 260 total, 224 sold, 36 available, 86%: split so total = sold + available
  and the % matches), registered date, construction %. **No completion / handover date.**
- Data file: `sd.bldg` = the project's real unit mix; `sd.ready` = apartments in Completed/Built registered projects,
  `sd.readyLabel:"Completed (ADREC-registered projects)"`, `sd.uc` and `sd.years:[["Under construction · dates not published", uc]]`,
  `sd.stockText` explaining that older stock is not counted. Never invent years.
- Yas Island (24 Nov 2026): 44 projects; apartments under construction 12,349 (2-beds 3,480), completed 2,053 (2-beds 772).
  The Canopies 1: 596 homes (156 / 130 / 260 / 46), 86% sold. Notes: `Off-plan Reports/data/raw/canopies/notes.md`.

## 7. Bank offers
`references/bank-offers.md`: Aldar × ADCB (instalments + handover after 50% paid) has no published rate → no
second bank option; mention it in `mortNote` and notes. Field `offer` is the BANK OFFER object — never put a
text description in `offer` when a mortgage is on (it renders "undefined offer").

## 8. Location map
Abu Dhabi map kit `_map-builder/ad/`: copy `espec-pixel.json` → `espec-<id>.json` (lat/lon/label/photo/drive),
capture a 3 km close-up with `./run-gl.sh earthcap_ad.mjs <lat> <lon> 3000 315 <png>` (calibration from camera
geometry: S = 2466.92 × 10000 / 3000, P = [[1800,1100],[S,S],[S,-S],0,0,0]); mask the Google Earth pop-up
`[[0,0,740,380]]`. Reuse cached tiles: `rsync ad/mapout-pixel/img ad/mapout-<id>/`. Run `svgmap_ad.py`,
then drive times (gmdrive, 19 places × 5 times ≈ 25 min), then `svgmap_ad.py` again; copy
`img` + `infra-layers.json` to `data/<name>-img/infra-map/`. Al Ain / Al Dhafra town maps: `_map-builder/alain`, `dhafra`
(tile detail F = 4 for 25 km overviews; never run several builds in parallel).

## 9. PHPP (post-handover) in Abu Dhabi
Same as Dubai. If the developer has no post-handover plan, the user may ask for an assumed one: say so in
the first note, keep the same price unless told otherwise, and label the plan "(assumed)".

## Supply, plot uses and building heights (added 25 Nov 2026)
- **Supply by district = ADREC Abu Dhabi Real Estate Market Report** (latest half-year, https://adrec.gov.ae/en/market_reports, PDF ~115 MB; download with `curl -C -` resume). Gives, per district: units today (apartments / villas) and projected new units to 2030 (from ADREC-registered projects, inspection reports and building permits). H1 2026 examples: Al Reem 27,086 apartments today (+12,018 by 2030), Yas 6,031 (+10,623), Saadiyat 6,151 (+13,536). No per-district split by year → data: `ready` = apartments today, `uc` = new by 2030, `years:[["New by 2030 (ADREC projection, H2 2026 – 2030)",uc]]`, `supplyTitle` = 'Apartments on <span id="sd-area">AREA</span> <small>today vs new by 2030</small>' (keep the span), `stockText` explains the source. Region-wide yearly deliveries (H2 2026 6.3k, 2027 11.6k, 2028 21.8k, 2029 14.3k, 2030 13.5k) can go in the text. Keep `sd.area` a plain district name (it fills the heading).
- **Plot uses (view map) = TAMM plot layer**, public ArcGIS: https://arcgis.sdi.abudhabi.ae/agspublish/rest/services/TAMM/CS_Boundary/MapServer/1/query (point + distance query, outFields=*). Gives plot number, use (Commercial / Investment / Residential / Utility / Planned development), area m², community, DEVCODE, FAR and max GFA. In master-planned areas (Yas, Reem, Saadiyat) FAR/GFA are "N/A": the master developer sets heights. Use it to name empty plots next to the unit that can still be built on.
- **Building heights = ADSDI Building layer**: https://arcgis.sdi.abudhabi.ae/agspublish/rest/services/OpenData/ADSDI_OpenData/MapServer/353 (392,495 buildings; BUILDINGNUMBEROFFLOORS, PHYSICALSTATUS existing/underConstruction). Good for older neighbourhoods; OUTDATED for new districts (no completion dates after 2023; Makers District missing) → for new areas take floors from developer/listing pages and check satellite.
- Keep queries simple and slow: `LIKE` where-clauses are blocked by the server firewall ("Request Rejected").
- MyLand (old myland.dpm.gov.abudhabi) now shows a certificate error; don't bypass it. The TAMM plot layer above has the same plot data.
