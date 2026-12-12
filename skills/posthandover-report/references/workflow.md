# Workflow — exact steps, in order

Use a real browser (the user's Chrome if available, logged in to their data sites). Read pages;
don't download files unless the user agrees. Record every number with its source + date pulled.

## 0. Set up (once per machine / person)
- Copy `kit/` to a working folder. Fill `config/agent.js`; add `brand/` images if given.
- Note which accounts the user has: DXB Interact, Reelly, GenieMap. **Never use Property Monitor** (it prohibits AI use; see `sources.md`).

## 1. Read the unit (sales offer / brochure / project page)
Priority: developer **sales offer PDF** > brochure > Reelly/GenieMap/Property Finder listing.
Capture: project, developer, unit no., type (studio/1BR…), floor, view, total size, **internal and
balcony split**, price **on the chosen payment plan**, payment-plan schedule (% + dates),
handover date, DLD amount if shown, admin/Oqood fee, service charge AED/sqft, furnished?, parking.
- If only a listing price is known: GenieMap prices are often the *maximum* (post-handover plan).
  Say "estimated" and, if the developer's plan discount is known, apply it.
- Years to handover = (handover date − today) in years, 2 decimals.
- **Brochures go out of date.** Check today's developer price and availability on Reelly ("Units &
  availability") or GenieMap; if it differs from the brochure, use today's price and say so in the notes.
  With a brochure (no unit chosen), use the **starting unit**: smallest size at the starting price, and check
  that price ÷ size falls inside the brochure's price-per-sqft range.
- **Image-only PDFs** (most brochures): text extraction returns nothing, so render the pages to images
  (PyMuPDF `fitz`, or `pdftoppm` from poppler) and read them; make a contact sheet to find the key pages.

## 1c. Resale or new? Project sales and similar listings
Ask whether the unit is a resale (owner) or new from the developer; then collect this project's own DLD sales
(`proj`) and every similar listing, marking units still sold by the developer. How: `listings-and-evidence.md`.

## 2. Area comparables (2 sources, last 3 months, same bedroom type)
For each source get **(a) average/median annual rent** and **(b) off-plan price per sqft**:
- **DXB Interact** (main, size-matched ±10% of the unit size with `P74_MIN_SIZE` / `P74_MAX_SIZE`): rent = New
  rentals, average; off-plan sales median psf of all (optimistic) and of resales only, "Sold by" Individual
  (conservative). Shortest window that reaches 5 sales, same window for rent.
- **Bayut**: market analysis, last 3 months (`?time_since_creation=3m`), off-plan transactions
  average psf; rent "average yearly rental".
Details, URLs and gotchas: `sources.md`. Min 5 deals per figure (widen to 6m/1y → similar projects nearby →
**size multiplier** on rent from the nearest size with enough deals, see `rules.md`; else "no data").

## 3. Growth rates (shared by all sources)
Bayut market analysis, **last 12 months**: off-plan price change and rent change for that
bedroom type in that community. Apply the **growth bands** (`rules.md`) → "used" rates.
If a big jump comes from a tiny prior-year sample (Bayut shows the volume change), keep the band
result but add a note, and cross-check DXB Interact's 12- and 6-month change for the area.

## 4. Premium factors
Check each with the evidence named in `rules.md` (metro distance, airport distance + noise,
view & obstruction (GIS DDA: this plot's and every neighbouring plot's maximum height + land use), premium developer, waterfront, low supply, branded, holiday-home demand,
other confirmed infrastructure). Default 0, never negative, caps apply. One-line "why" each.

## 5. Valuation cases (selling price at handover)
- Optimistic = all off-plan sales psf (DXB Interact, size-matched)
- Conservative = off-plan **resales** psf (DXB Interact, "Sold by" Individual, size-matched)
- Normal = midpoint. Bayut reuses DXB Interact's resale/all ratio. No resale data at all →
  conservative = optimistic × 0.90, labelled "estimated (no resale data)".

## 6. Location & comfort cards (notes only — never change numbers)
Facing · Sun · Shade · Street level (low floors) · Road noise · Aircraft noise · Wind & sea ·
Flooding. Each card ends with clickable source links. How: `sources.md` (Google Maps,
suncalc.org, shademap.app, noise-map.com, windy.com, news/Wikipedia). Only write what you checked.

## 6b. View map (always)
Every report gets a view map card (Location & comfort). Same colour rule everywhere: **green** = open space /
low-rise (G+2 or lower, mosque) · **amber** = 6+ floors lower than this building · **red** = same height or taller.
- **GIS DDA area:** run `tools/dda-plots.js` (neighbours), export the plot outlines to a plots file, then BOTH
  `tools/viewmap.py` (plot map → `UNITS.studio.viewMap=…`) and `tools/satview.py` with a `"dda"` block (satellite
  wedges coloured from the same plots) → add `Object.assign(UNITS.studio.viewMap,{sat:"<name>-img/view-sat.jpg"});`.
- **Not in GIS DDA:** Google Maps only. Satellite screenshot at 18z centred on the building → for each of the 8
  sides find what is there: zoom right in for project pins on empty plots ("Upcoming New Project", project names),
  check Street View for a board (note the photo date), then Reelly / GenieMap / DXB Interact for
  launched projects; Google the names for floor counts (give a range when listings disagree; "est." if unknown).
  Empty plot with nothing found → amber "future height unknown", half the view premium, and "ask the developer"
  in the open questions. **Pizza-slice rule here too:** trace the outline of EVERY building / plot within ~160 m on
  the screenshot (gaps you leave are drawn as open view), convert to metres from the building (0.54 m/px at 18z) and
  write them as a plots file: `<building name>;G+<floors>;<open|villas|apt>;<x,y …>` with this building's own outline
  first; then run `tools/satview.py` with a `"dda"` block pointing at it (names show on the labels). Use `"extras"`
  only for tall towers beyond the circle. Then `UNITS.studio.viewMap={sat:"<name>-img/view-sat.jpg"};`.
- Building height for the rule: total floors above ground (podium included), e.g. 2B+G+4P+58 → ~62.
  Show the full layout everywhere: `height:"2B+G+4P+14+R · 19 floors"` in the data (top chip) and
  `"building": ["<name>", "2B+G+4P+14+R", "19 floors up"]` in the satview spec (centre circle).
- Keep Google's imagery credit in the image. OpenStreetMap, Google Earth and Dubai Here are not used for this
  (unreliable / not loadable / login only). ShadeMap stays for the shade card only.

## 7. Supply & demand section
- Community supply: DXB Interact Supply → Total units, Active and Finished, every page (`sources.md`).
  Show handover years up to the last year DXB lists (don't invent later years; say "nothing listed after YYYY yet").
- **Include retail and offices:** DXB's supply table has a Commercial column; the building's shops and offices go
  in its unit mix (e.g. `["Commercial",17,"649–3,026"]`).
- What's selling: current-year sales **in the same categories as the building** (e.g. Studio · 1 Bed ·
  2 Bed · Retail) so the two donuts compare side by side. Source: follow **"Which source wins
  (counts)"** in rules.md — normally **DXB Interact** (homes by Beds; Type = Commercial, count rows labelled
  Shop = retail and Office), else Property Finder transactions (`?bdr[]=0|1|2`, Commercial → Shop). One source per chart; leave out
  types the building doesn't have and mention them in the note.
- This building's unit mix: DXB Interact project page (units per type) + the building's sales page → Beds
  (size ranges). Fallback for new launches: Reelly project page (Units & availability).
- Zone oversupply (optional): a supply & demand sheet (existing + new units vs projected
  population ÷ people per home). Show it as a **range** (2–3 people per home), not a verdict.
- Write: one takeaway sentence, a "matches what's selling" line, 4 short key points.

- **Shop or office unit:** also follow `references/commercial-supply.md` (R/S homes per shop, R/O homes per office, R/C; newest dated snapshot; the skill re-does the whole snapshot itself every 6 months and saves it as a new version in the working folder).
  **Plus the area's full row (all columns)** from the `commercial-area-comparison-report` skill (`~/.claude/skills/commercial-area-comparison-report/`), for **that community only**: area type; shop (or office) size band, median price per sqft and its yearly change, median rent per sqft and its yearly change, gross yield; homes vs commercial built and coming; supply timeline; every caution. Show each against the Dubai row, with sources and dates (Bayut DLD transactions, DXB Interact). Use the newest `areas-YYYY-MM.json` if it is under 6 months old and has the area; otherwise research only this area with that skill's method (`references/prices-rents.md`, `timeline-benchmark.md`). Never build the full page for a report, and add no link to it.

## 8. Photos
**Always check both** Reelly (≈2000px) and GenieMap (up to 1440px) when the user has them.
Compare every photo across both (contact sheet): same render → keep the larger file; different render
(even of the same view, e.g. different lighting) → keep both.
**Remove duplicates** (same render in both → keep the larger), order: exteriors → rooftop/amenities →
lobby → interiors → location map. Save as `data/<name>-img/NN.webp` (max 1920px), caption each.
Ask before bulk-downloading if the user hasn't asked for photos.

## 9. Fill the data file, build, verify
- Copy `data/example-weston-109.js`, replace every value (see `data-schema.md`). Keep sources'
  `period`, `asOf`, `sample`, `how` honest.
- `python3 build.py data/<name>.js`
- `node tools/domtest.js <name>.html </dev/null` → prints title/verdict/counts, no error.
- `node tools/dump.js <name>.html` → `bad 0 []` (renders all 144 source×case×market×rent states).
- If the user has the evaluation Google Sheet: enter the same inputs (yellow/red cells only) and
  compare net rent, yield, selling price, profit %; or run `node tools/sheetcheck.js <name>.html 0`
  (re-implements the sheet formulas; max diff must be 0).
- Look at it: serve the folder (`python3 -m http.server`), check phone width (390px) and desktop,
  dark and light mode: no sideways scroll, nothing overlapping, all photos load.
- **Every image must appear (hard rule).** Open the built report over http, scroll to the bottom (photos load lazily),
  then run `[...document.images].filter(i=>i.getAttribute("src")&&(!i.complete||!i.naturalWidth)).map(i=>i.src)` in the
  page: it must return `[]` (the photo viewer's empty slot has no src and is skipped). Developer cards show 12 at a time, so
  also check every `img` path in `UNITS.studio.dev` exists under `data/` (a short Python/Node check of the files). Check the top photo gallery, the view map and (if included) every developer card. Any broken image:
  fix it before delivering (wrong path, file not copied into `data/<name>-img/`, file never downloaded → get it
  again from the source). Also check the published artifact's file list includes every photo. Never deliver a
  report with a missing image; the template's grey "Photo not available" box is only a safety net.
- Re-read all text for contradictions (e.g. "road in front" vs "park in front").

## 10. Client PDF
Before every build or republish of a report with a mortgage, re-read that day's EIBOR on the Central Bank page (CBUAE) and update `eibor`.

Make **two PDFs** with headless Chrome (fresh `--user-data-dir` each time and a cache-busting `&v=` so Chrome never prints an old copy):
```bash
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
# 1) the client PDF: recommended view, every section (incl. Location & comfort), mortgage chart per year
"$C" --headless=new --disable-gpu --no-pdf-header-footer --user-data-dir="$(mktemp -d)" --virtual-time-budget=20000 \
  --print-to-pdf="$PWD/<Name>-client.pdf" "http://localhost:8000/<name>.html?pdf=1&v=$(date +%s)"
# 2) the Location pages only (view map, area map, drive times, news, footer)
"$C" --headless=new --disable-gpu --no-pdf-header-footer --user-data-dir="$(mktemp -d)" --virtual-time-budget=20000 \
  --print-to-pdf="$PWD/<Name>-client-location.pdf" "http://localhost:8000/<name>.html?part=loc&v=$(date +%s)"
# the process may hang after writing: kill it once the file exists
```
Set `pdf:"<Name>-client.pdf"` in the data file. The location file must be called the same name + `-location.pdf`.

What the client PDF contains: every section the page shows, plus a print-only page with **all cases / all market scenarios
and their maths** (off-plan and post-handover: "ALL THREE CASES"; ready: "ALL MARKET SCENARIOS"), the Location & comfort
section (the area map starts on its own page; its buttons and filters are hidden) and the footer. Left out: the menu,
the controls, section "The calculations" and the month-by-month mortgage schedule (the year-by-year table stays).

**Download PDF button.** In the page, the button builds the PDF from the reader's **current settings** (cash or mortgage,
buyer, rent, years…): html2canvas + jsPDF capture the sections that depend on the settings (always in light colours,
also when the page is dark), and pdf-lib appends the pages of `<Name>-client-location.pdf`. About 10 seconds. If the
location file is missing it captures everything itself (slower); if anything fails it downloads `<Name>-client.pdf`.
"★ Recommended view" resets the picks first.

Check with PyMuPDF: page count, the all-cases/all-scenarios page exists and matches the page, "Location & comfort" is
there, "Month-by-month" is not, and every image shows.

## 11. Share
- Claude.ai Artifacts (if available): publish `<name>.html` with `files` = every path in
  `<name>.files.txt`, **published at exactly that path, including `data/`** (e.g.
  `"data/<name>-img/01.webp"`; otherwise the photos don't show), + the PDF, and `capabilities: {downloads: true}` (needed for Download PDF).
  Update the same artifact URL on later changes. Artifacts start private — remind the user to Share.
- Otherwise: zip `<name>.html` + `data/<name>-img/` + PDF, or host the folder (any static host).
- Publish **both PDFs** (`<Name>-client.pdf` and `<Name>-client-location.pdf`) with the report.
- **Artifact limit: 511 files per artifact, 255 files / 64 MB per publish.** A report with the area map has about 500 files:
  publish in batches to the same URL (files left out are kept). If it is over 511, embed the map's `img/places/*.webp`
  in the HTML as data URIs (71 files, about 1.6 MB).

## 12. Hand-over message
Short: link, the verdict line, profit at handover, net rent + yield, what you could not verify,
and any open questions for the developer (exact facade/view, admin fee, phases).


## Post-handover differences (this calculator)
- **Step 1:** read the **whole** schedule from the sales offer: every instalment before handover, the handover payment,
  and every instalment after handover (dates and %). Fill `planRows`, `planBar`, `postPct`, `phppYears`, `phppEnd`,
  `phppByYear`, `paidBeforeHandover`. Note the standard-plan price if the developer shows it (plan cost comparison).
- **Step 5:** valuation is sell-at-handover (`priceGrowthTo:"handover"`).
- **Step 9:** also run `node tools/sheetcheck-ph.js <name>.html` (post-handover sheet) next to `tools/sheetcheck.js`.
- Verdict, checks and the rent-vs-plan card follow `design.md`; keep the empty-months slider at 0 in the PDF.
