# Changelog — Ready Property Report

## 1.5.0 — 12 Dec 2026
- **Shops and offices:** new `references/commercial-supply.md`. For a shop or office the report adds the area's full commercial row from the Commercial Area Comparison Report skill (shop or office price and rent per sqft, gross yield, yearly change, size band, supply timeline, cautions) and the supply cards **R/S** (homes per shop), **R/O** (homes per office) and **R/C**, today and after the new supply, against Dubai. Only that area is researched; the data refreshes every 6 months after asking first.

## 1.4.0 — 3 Dec 2026
- Worked auction example `kit/data/example-auction-villa.js` (court-auction villa, identifying details removed), linked from `references/villas-and-auctions.md`.
- The Abu Dhabi guide (`references/abu-dhabi.md`) is now part of the skill.
- **Emirates Auction / villas:** `auction:{pct, fixed, label, how}` replaces the purchase fees (Emirates Auction: 3% + AED 15,000); `evCards` for your own evidence cards; new guide `references/villas-and-auctions.md`: how to get the site / affection plan (Kharetati, master developers, GIS DDA, Trakhees; owner-only, what to do without it), built-up area from Makani outlines, building age from Google Earth Pro / Esri Wayback, prices from DXB Interact plot sales, rents from Ejari leases, auction terms, aircraft noise.
- **Abu Dhabi:** `emirate:"Abu Dhabi"` → DARI fees and labels, adinteract as the market source (`mktName`, `srcLine`).
- **Equity release** section (`equityRelease`): cash you could take out of the property again, year by year.
- **Dark PDF option** (`pdfDark:true`) for the client PDF and the live Download PDF.
- Fixes: the live PDF no longer skips a strip between pages (one A4 page per capture); a report works when this unit is the only listing; service-charge note (`scNote`); price-trend wording (`priceTrend`); villa size line without inside / balcony; hidden rows when there is no data (asking bar, building age at 0%, furnished table); area-map buttons no longer change the buyer pick.

## 1.3.0 — 4 Nov 2026
- **Distressed verdict, new rule** (`references/modules.md` → Distressed verdict): both objectives met = distressed (7% rental ROI + 10% below, as before); if only one passes: **15%+ below on price alone = distressed**, 12–15% = almost, and **9%+ rental ROI without the 10% discount = "High-yield deal, not distressed"**. New "Distressed deal?" card after the two objectives; the listings table tags "Yes · price" and "High yield".
- Listings: "vs sold" shown with one decimal (14.7%) so it matches the tag; wider column.
- **Download PDF follows the reader's settings**: the page builds the PDF in the browser from what is on screen (cash or mortgage, buyer, rent, years…), always in light colours, and appends the Location pages from `<Name>-client-location.pdf` (pdf-lib). About 10 seconds; falls back to the recommended-view PDF. Make the second PDF with `?part=loc` (`references/workflow.md` step 10).
- **Client PDF**: a page with all cases / all market scenarios and their maths; the **Location & comfort** section (view map, area map, drive times, news) now prints, with the area map on its own page and its buttons hidden; the month-by-month mortgage schedule is left out.
- View map: the border now fits the photo (no empty bands left and right). Area map fills its box in the PDF.
- Light / dark switch moved from the end of the menu bar to the top right of the report.
- **Current tenancy** (`tenancy:{rent, until, src}`): "With the current tenant" card = Rental ROI for the next 12 months with the sitting tenant, plus a line in the top summary; the main test stays on market rent.
- PDF: the mortgage chart shows all years (per-year view, `?pdf=1`) instead of the first 34 months.
- Labels follow the unit type (no more fixed "studio" wording or "330–360 sqft"); buildings with no furnished data work (`furn.Upsf:null`); this unit can be listed in the listings table (`listings.self`); net-rent line names the mortgage costs; fix: the menu no longer freezes the page.

## 1.2.0 — 19 Oct 2026
- **Interactive area map** (Location section B): roads with names, metro, tram, Etihad Rail and planned lines, 215 community areas with a card each (description, Dubai 2040 plan, area news), landmarks, malls, parks, beaches, future projects, schools, universities and hospitals, search with highlight, the nearest places with drive times, English / Arabic. Street map drawn from OpenStreetMap; no satellite imagery. Switched on by one line in the data file: `const INFRA_MAP={infra:"<folder>-img/infra-map"};` (folder holds `infra-layers.json` + `img/`). The examples ship with their maps; leave the line out for a property without a map.
- **Location sub-sections lettered A / B / C**: A the view from your unit, B the area map, C area news (pages of 6).
- **Light / dark mode switch** at the top of the report.
- `build.py` adds the map files to `<report>.files.txt` so they are uploaded with the report.

## 1.1.0 — 16 Oct 2026
- **Modules switched on by the data** (`references/modules.md`): the Distressed Deal and Mortgage reports are now part of
  this report. `distressed:true` adds the Distressed deal test (7% rental ROI + 10% below size-matched sales);
  `mortgageReport:true` adds the mortgage deal test (positive cashflow) and opens on a mortgage.
- **Your mortgage, year by year**: EIBOR scenarios (as today / +1% / −1%), yearly and monthly cashflow chart, year table
  and month-by-month schedule; variable rate kept between a floor and a ceiling; property insurance once a year.
- **Similar listings now** (Property Finder + Bayut): every similar unit for sale, sortable, size filter, "distressed deal?" per listing.
- **Same section order in all three calculators** (see `modules.md`): the mortgage section comes after the listings.
- Fix: a 0% fixed rate no longer shows "NaN".
- Distressed deal test only for owner resales (secondary market); `market:"primary"` switches it off.
- New `references/listings-and-evidence.md`: how to collect similar listings and resale info; the first-run questions now ask whether the unit is a resale.

## 1.0.0 — 12 Oct 2026
First release, as part of **The Ultimate Real Estate Calculator** v1.3.
- Report for **ready units on the resale market**: verdict (priced above / below recent sales, net rent and yield
  on your cash, sale after N years), four deal checks and a "where the price sits" bar.
- Net yield labels as in the Off-plan Report: **Good ≥ 6% · OK 5–6% · Low < 5%**, with the price that would reach 6%.
- **Cash or mortgage:** UAE National / UAE Resident / Non-resident, 1st or 2nd mortgage (Central Bank loan limits,
  lower above AED 5M), fixed rate for 1–5 years then EIBOR (1M / 3M / 6M / 1Y, that day's Central Bank fixing) +
  bank margin (default 1.50%, editable), monthly payment before and after the fixed period, life and property
  insurance, bank / registration fees, early settlement fee (1%, max AED 10,000) and release fee.
- **Unfurnished and furnished rent** (measured furnished premium; furniture valued at what it earns in 3 years,
  capped at its cost); the default view follows the unit itself.
- **DXB Interact, size-matched** (±10% of the unit's size, custom window that reaches 5 deals, same window for rent)
  as the main source; Bayut second (medians from its own deal list). Each source lists its actual deals.
- **Sell after 1–10 years:** market growth after the growth bands; from year 6 growth is half the rate, max 3% a
  year (falls stay as they are); **building-age discount** −1.5% a year until the building is 6, then −3% a year.
  Every hold card shows From the sale · From rent · Grand total, with the loan still owed at the sale.
- **Supply & demand** from DXB Interact (supply Active + Finished, handovers by DLD year, what buyers bought, the
  building's unit mix).
- **Developer section (optional):** every project by the developer, with photos, DLD dates, % built, unit mix,
  rented %, absorption, price / rent / off-plan premium per unit type, area dropdown, type chips and search.
- View map, location comfort cards, step-by-step calculations (sheet rows in brackets), photo gallery,
  contact footer, client PDF. **Every image must load** before delivery.
- Formulas checked against the author's Ready Property Evaluation Form.
- Example data: Binghatti Azure furnished studio, JVC (with photos and the Binghatti developer section).
- Never uses Property Monitor (it does not allow AI use).
