# Changelog — Off-plan Report

## 1.7.0 — 12 Dec 2026
- **Shops and offices:** new `references/commercial-supply.md`. For a shop or office the report adds the area's full commercial row from the Commercial Area Comparison Report skill (shop or office price and rent per sqft, gross yield, yearly change, size band, supply timeline, cautions) and the supply cards **R/S** (homes per shop), **R/O** (homes per office) and **R/C**, today and after the new supply, against Dubai. Only that area is researched; the data refreshes every 6 months after asking first.

## 1.6.0 — 4 Nov 2026
- **Distressed verdict, new rule** (`references/modules.md` → Distressed verdict): both objectives met = distressed (7% rental ROI + 10% below, as before); if only one passes: **15%+ below on price alone = distressed**, 12–15% = almost, and **9%+ rental ROI without the 10% discount = "High-yield deal, not distressed"**. New "Distressed deal?" card after the two objectives; the listings table tags "Yes · price" and "High yield".
- Listings: "vs sold" shown with one decimal (14.7%) so it matches the tag; wider column.
- **Download PDF follows the reader's settings**: the page builds the PDF in the browser from what is on screen (cash or mortgage, buyer, rent, years…), always in light colours, and appends the Location pages from `<Name>-client-location.pdf` (pdf-lib). About 10 seconds; falls back to the recommended-view PDF. Make the second PDF with `?part=loc` (`references/workflow.md` step 10).
- **Client PDF**: a page with all cases / all market scenarios and their maths; the **Location & comfort** section (view map, area map, drive times, news) now prints, with the area map on its own page and its buttons hidden; the month-by-month mortgage schedule is left out.
- View map: the border now fits the photo (no empty bands left and right). Area map fills its box in the PDF.
- Light / dark switch moved from the end of the menu bar to the top right of the report.

## 1.5.0 — 19 Oct 2026
- **Interactive area map** (Location section B): roads with names, metro, tram, Etihad Rail and planned lines, 215 community areas with a card each (description, Dubai 2040 plan, area news), landmarks, malls, parks, beaches, future projects, schools, universities and hospitals, search with highlight, the nearest places with drive times, English / Arabic. Street map drawn from OpenStreetMap; no satellite imagery. Switched on by one line in the data file: `const INFRA_MAP={infra:"<folder>-img/infra-map"};` (folder holds `infra-layers.json` + `img/`). The examples ship with their maps; leave the line out for a property without a map.
- **Location sub-sections lettered A / B / C**: A the view from your unit, B the area map, C area news (pages of 6).
- **Light / dark mode switch** at the top of the report.
- `build.py` adds the map files to `<report>.files.txt` so they are uploaded with the report.

## 1.4.0 — 16 Oct 2026
- **Modules switched on by the data** (`references/modules.md`): the Distressed Off-plan report is now part of this report.
  `distressed:true` + `proj` adds section 1 A "Distressed deal test" (7% rental ROI + 10% below this project's own DLD sales),
  a distressed headline and the resale fees (developer NOC + buyer's agency).
- **Market evidence** and **Similar listings now** (Property Finder + Bayut, sortable, filters, "distressed deal?" per listing)
  show whenever the data has the project's sales (`proj`), not only for distressed deals.
- **Mortgage section** ("Your mortgage, year by year"): cash / mortgage switch, normal bank at handover and the developer ×
  bank deal (`offer`, `references/bank-offers.md`), construction-phase draws, fixed then EIBOR + margin, insurance,
  yearly / monthly cashflow chart and tables. Shows when the data has `construction`, `eibor`, `mortgage`, `buyers`, `varDefaults`.
- **Same section order in all three calculators**: deal → what could happen → market evidence → listings → mortgage →
  supply & demand → developer → things to know → unit → location → calculations.
- Result boxes show the sale and "on your cash" lines as total and per year.
- "Things to know" flows in two columns without gaps next to long notes (as in the Ready report).
- Distressed deal test only for owner resales (secondary market); listings mark units still sold by the developer as **New**.
- New `references/listings-and-evidence.md`: how to collect the project's sales, similar listings and resale info; the first-run questions now ask whether the unit is a resale.
- Fix: `tools/domtest.js`, `tools/dump.js` and the sheet checks work again (they read the wrong script since 1.3).

## 1.3.1 — 12 Oct 2026
- The Starfall example now includes the **Developer section** (every Binghatti project) with its photos.
- `build.py` lists the developer photos in `<name>.files.txt`, so they are published with the report.
- Fix: with no logo or agent photo in `brand/`, the footer showed "Photo not available" boxes; empty slots are
  hidden again.

## 1.3.0 — 12 Oct 2026
**Property Monitor removed** (it does not allow AI / automated use)
- Claude never opens or reads Property Monitor, even if you have an account.
- **DXB Interact is the main source**, size-matched ±10% with its size filter (`P74_MIN_SIZE` / `P74_MAX_SIZE`);
  optimistic = all off-plan sales, conservative = off-plan resales ("Sold by" Individual).
- **Supply** from DXB Interact Supply → Total units (Active and Finished, every page, by DLD year; late projects shown
  as "Target passed", 2009–2016 stalled projects left out). **What's selling** from the area's Beds chart (counts per
  type) + Type = Commercial. **Building unit breakdown** from the DXB Interact project page + Beds chart (size ranges).
- Area price / rent trend: DXB Interact's 12- and 6-month change boxes.
- Disclaimer and README updated.
- Example reports: Property Monitor figures and links removed, DXB Interact is the main source; their
  Supply & demand sections (built on Property Monitor data) are left out.

**Developer section (optional)**
- **New section: The developer** (optional, same as the Ready Report). Claude asks at the start; if yes, the report
  shows every project by the developer in Ready / Under construction / Planned tabs with photos, completion and DLD
  dates, % built, unit mix, rented % or absorption rate, price / rent premium per unit type (off-plan premium for
  projects not finished), area dropdown, unit-type chips and search (`references/developer-section.md`).
- Section numbers and the top menu now skip sections that are not shown.
- Developer section has no "All types" chip: it opens on the unit's own type, and the summary line and card order
  follow the selected type.
- **Every image must load** before a report is delivered (new check in workflow step 9); a broken image shows a
  "Photo not available" box instead of a broken icon. The example reports now ship with their photos.

## 1.2.0 — 10 Oct 2026
**Views & location**
- **GIS DDA check**: finds the building's plot from its Google Maps location and reads the maximum allowed height and
  land use of every neighbouring plot (`tools/dda-plots.js`). Used to judge the view and shade.
- **View map card** in Location & comfort: GIS DDA plot map and Google Maps satellite view in two tabs; every 5° slice
  coloured by what it faces (green open / G+2 or lower, amber 6+ floors lower, red same height or taller); summary
  line, compass chips, a side list measured from the plot edge, building names, and a tap-a-direction arrow with
  "Your unit" (`tools/viewmap.py`, `tools/satview.py`).
- Outside GIS DDA: Google Maps method (satellite, zoom in for project pins, Street View, project sites, floor counts).
- **Height chip** at the top with the full building layout (e.g. 2B+G+4P+14+R · 19 floors).

**Data & rules**
- **Size multiplier** fallback when there are too few size-matched rents (unit size ÷ comparable size, applied to the
  whole gross rent, as in the evaluation sheet); shown in the verdict, the sources table and the calculations.
- **Developer premium**: Emaar, Sobha, Meraas, Ellington, Omniyat at least +1% rent / +2.5% price; every developer can
  earn more from evidence of its handed-over buildings in the same community (halved, capped, never negative).
- **DXB Interact**: non-market transfers (share transfers, gifts) are removed with a minimum price/sqft, only when they appear.

**Design**
- Yields always shown to 2 decimals; optional custom report title; tidier step-by-step layout.

**Examples & docs**
- Both examples show the new features; README has the view-map screenshots and the new install guide.

## 1.1.0 — 9 Oct 2026
**Data & sources**
- Demand chart uses the **same categories as the building** (e.g. Studio · 1 Bed · 2 Bed · Retail) so
  the two donuts compare side by side.
- New rule **"Which source wins (counts)"**: for sales / supply counts use the fuller, checkable source
  (DXB Interact first, then Property Monitor, then Property Finder); one source per chart, the other
  source's figure in the note when the gap is big. Prices and rents keep their own rules.
- DXB Interact commercial sales split into **Shop = retail** and **Office** (how to page through all rows).
- Property Monitor **Commercial sales** (`COMM`) and Property Finder transactions as backups.
- Admin fee taken from **GenieMap's payment-plan header**; also service charge, furnishing, resale-after %.
- Property Monitor price index: quote the 12 / 6 / 3-month summary, never a single month's bar.
- Optional `furnText` label (e.g. "Semi-furnished (kitchen appliances)").

**Design**
- Donut: the highlighted slice is drawn last, so small slices no longer cut a notch into it.

**Example**
- Second example data file `kit/data/example-starfall-studio.js` (brochure-based, no unit chosen).

## 1.0.1 — 9 Oct 2026
- Check today's price on Reelly / GenieMap (brochures go out of date); brochure without a unit →
  starting unit.
- Read image-only brochure PDFs by rendering pages (PyMuPDF); setup check includes `pymupdf` + `pillow`.
- DXB Interact: how to set area and filters reliably, never drop it silently; its supply page to
  cross-check handover years.
- Photos from **both** Reelly and GenieMap (1440px via the viewer), de-duplicated, larger copy kept;
  publish photos at their exact `data/` path.
- Supply includes **retail and offices**; handover years shown only as far as the sources list.
- Growth caveat when a big jump comes from a tiny prior-year sample.
- Checks work with 1, 2 or 3 data sources (`dump.js`); client PDF keeps the first photo.
- Wind & sea card in every report; PDF footer shows socials as an icon + handle grid.

## 1.0.0 — 8 Oct 2026
First release, as part of **The Ultimate Real Estate Calculator**.
- Report: verdict, 4 deal checks, price ruler, what-if scenarios, supply & demand, things to know,
  payment plan, location & comfort, step-by-step calculations, photo gallery + full-screen viewer,
  contact footer (WhatsApp + socials), client PDF.
- Formulas verified against the original evaluation sheet across 144 combinations (difference 0).
- Guided first run (setup check, details, accounts); Reelly / DXB Interact fallbacks for paid sources.
- Licensed under The Ultimate Real Estate Calculator License; credit line on every report.
