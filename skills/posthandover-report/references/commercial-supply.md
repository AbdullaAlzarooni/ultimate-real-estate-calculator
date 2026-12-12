# Shops vs offices supply (R/S, R/O, R/C) — for shop and office reports

Use this whenever the unit is a **shop or an office**. It gives the area's supply cards:
- **R/S** = homes per shop (for a shop)
- **R/O** = homes per office (for an office)
- **R/C** = homes per commercial unit (shops + offices together)

"Today" uses built supply; "after" adds everything under construction. A higher number means more homes for each shop or office.

## 1. Use the newest snapshot (and keep it fresh yourself)

Snapshots are files named `commercial-supply-YYYY-MM.csv`. Look in two places and use the **newest** one:
1. the person's working folder, in `commercial-supply/`, where refreshes are saved;
2. next to this file: `commercial-supply-2026-12.csv` is the starting snapshot, read 12 Dec 2026 for 60 Dubai areas.

Columns: `area_dld, also_known_as, homes_built, homes_coming, offices_built, offices_coming, shops_built, shops_coming, rs_today, rs_after, ro_today, ro_after, rc_today, rc_after, caution, as_of`.

- Find the area by its official DLD community name (`area_dld`), or by its common name (`also_known_as`, e.g. Arjan = Al Barsha South Third).
- The `Dubai` row is the benchmark. Show each ratio against it: at or above Dubai is good for an investor, below Dubai is weaker.
- A blank ratio means "–": the area has **fewer than 20** shops (or offices), too few for a meaningful ratio. Say "almost no registered shops (offices)" instead of a number.
- If `caution` has text, add it to "Things to know".
- In the report, credit the source as "DXB Interact – supply (area), as of <date>".

**Self-refresh every 6 months (whole snapshot, never one area at a time):**
- **When it's due:** if the newest snapshot is **older than 6 months**, the skill refreshes it itself, with the person's own access.
- **Tell the person first:**
  - all areas are re-read with their own DXB Interact and Bayut access, which takes a few hours;
  - Bayut may show its "I am human" check, which they must tick themselves;
  - the report can wait for the refresh, or be built now with the old snapshot and its date shown.
- **How:** run section 2 for **every** area in the previous snapshot, plus any new area being studied.
- **Where it's saved:** `<working folder>/commercial-supply/commercial-supply-YYYY-MM.csv` as a **new** file; never overwrite older snapshots.
- **After that:** later reports use the new snapshot, and the next refresh is due 6 months after it.

If an area is not in the newest snapshot, run section 2 for that area, add it to the current snapshot file with today's date in `as_of`, and say in the report that it was worked out on that date.

## 2. The method (exactly how the snapshot was made)

Never use Property Monitor. Read every page of every list. Keep the DXB and Bayut tabs in front (hidden tabs freeze). Keep Bayut slow: about 2–3 seconds between pages. If Bayut shows its "I am human" security check, stop and ask the user to tick it; never tick it yourself.

### Step 1: DXB Interact supply, project by project
1. Open DXB Interact > Units Supply Analysis (`dxbinteract.com/dubai-units-supply-analysis`) and pick the area by its DXB name (DLD community names, e.g. "Al Barsha South Fourth" = JVC, "Al Thanyah Fifth" = JLT, "Marsa Dubai" = Dubai Marina + JBR).
2. Read **Finished** and **Active** (under construction) projects, every page. For each project, note the name, homes (studios + every bedroom count + villas, added up), **Commercial** units, and due year.
3. Area totals:
   - homes built / commercial built = all Finished projects;
   - homes coming / commercial coming = Active projects **minus those due 2016 or earlier** (treated as cancelled).

### Step 2: Bayut sales, by building
1. Bayut sales for the last 3 years, offices and shops separately:
   `bayut.com/property-market-analysis/transactions/sale/offices/dubai/<slug>/?time_since_creation=36m` (same with `shops`). Add `&page=N` for each page.
2. Read every page. Bayut stops at **50 pages (500 rows)**; if it does, read the newest 500 and say so.
3. Count sales per building name, offices and shops separately.

Bayut slugs that worked (Dec 2026): `arjan`, `jumeirah-village-circle-jvc`, `jumeirah-village-triangle-jvt`, `al-jaddaf`, `dubai-science-park`, `al-furjan`, `business-bay`, `jumeirah-lake-towers-jlt`, `international-city`, `downtown-dubai`, `dubai-marina`, `dubai-harbour`, `tecom` (Barsha Heights), `al-wasl` (includes City Walk), `palm-jumeirah`, `sobha-hartland`, `mohammed-bin-rashid-city`, `meydan-city`, `damac-lagoons`, `dubai-silicon-oasis-dso`, `dubai-sports-city`, `majan`, `al-barari`, `al-sufouh`, `za-abeel`, `motor-city`, `dubai-production-city-impz`, `dubai-land-residence-complex`, `dubai-south`, `dubai-investment-park-dip`, `downtown-jebel-ali`, `dubai-maritime-city`, `sheikh-zayed-road`. Not found: `barsha-heights-tecom`, `city-walk`, `zabeel`, `dubai-golf-city`. Check a slug by opening `bayut.com/to-rent/property/dubai/<slug>/`.

### Step 3: Label each DXB project's commercial units (rules in this order)
Match each DXB project that has commercial units to a Bayut building (same words; numbers and letters such as "Tower 2" or "Block B" must match).
1. **Hotels left out**: names with hotel, palace, resort, St Regis, Kempinski, Marriott, Hilton, Fairmont, Sofitel, Raffles, Address, Atlantis, W Dubai, NH Collection, Mansions (match whole words; e.g. "Resortz Residence" is not a resort).
2. **Data quirk left out**: projects where homes and commercial units are the same number (10 or more).
3. **No homes, name says podium, retail, mall or square** → shops.
4. **Building with homes**:
   - 3 or more sales → split its commercial units by its office:shop sales share;
   - otherwise → all shops (units at the bottom of a residential tower).
5. **No homes, 50+ units** (an office tower) → offices, except the shops that actually sold there, which stay shops. Bayut sometimes labels office-tower units as shops.
6. **No homes, under 50 units** → split by its sales if 3 or more, otherwise offices.
7. Check by name and fix obvious mistakes, e.g. a clubhouse counted as offices, or an all-commercial building that is really a retail block. Note any building with no sales whose type was assumed, and put that in `caution`.

### Step 4: Ratios
- R/S today = homes built ÷ shops built; R/S after = (homes built + coming) ÷ (shops built + coming)
- R/O the same with offices; R/C the same with all commercial units
- **Fewer than 20 shops (or offices) → "–"**
- Dubai row = all areas added together.

### Step 5: Save
Save a new `commercial-supply-YYYY-MM.csv` in `<working folder>/commercial-supply/`, with every area and today's date in `as_of`. Keep older snapshots.

## 3. What to show in the report
- Supply & demand cards (`sd.points`):
  - for a shop: R/S today, R/S after and the change;
  - for an office: R/O today, R/O after and the change;
  - R/C as the combined figure.
- Each card says what the number means ("about 35 homes for each shop today, 41 once the new towers finish") and how it compares with the Dubai row.
- The building's own homes vs commercial split goes in the `sd.bldg` donut.
- One line in "Things to know", with the snapshot date and any caution.
