# Workflow: build or refresh the Commercial Area Comparison

First check what was asked (SKILL.md, "Do only what was asked"): one project = only its area; a few areas = only those; the whole market = every area. Then follow the steps in order. Work in the person's own folder: `<working folder>/commercial-area-comparison-report/`.

## 0. Is a refresh due? (every 6 months)
Look for the newest dated data file there: `areas-YYYY-MM.json`. If none exists, start from `kit/example-areas-2026-12.json`, which was read in Dec 2026.
- **Under 6 months old:** use it. Go to step 5 only if the page needs rebuilding.
- **6 months or older:** tell the person before starting, then wait for **yes or no**:
  > "Your commercial comparison data is from <month>. Refreshing it re-reads every area on DXB Interact and Bayut with your own accounts. It takes a few hours, and Bayut may ask you to tick 'I am human'. Refresh now? (yes / no)"
  - **Yes:** run steps 1–5 for **every** area, the whole thing, not just the areas that changed.
  - **No:** keep using the old file, and show its date clearly on the page and in any report.
- Never overwrite an older file. Each refresh saves new dated files, so the history stays.

## 1. Supply (DXB Interact)
Follow `commercial-supply.md` section 2:
- homes and commercial units, built (Completed) and coming (Active, minus projects due 2016 or earlier);
- the split of commercial units into shops and offices.
Save `commercial-supply/commercial-supply-YYYY-MM.csv`.

## 2. Prices, rents, yields, year-on-year (Bayut)
Follow `prices-rents.md` for each of the 79 areas in `kit/areas.csv`, shops and offices separately. This is the slowest step: keep Bayut slow and read every page.

## 3. Supply timeline
Follow `timeline-benchmark.md` part 2, using the same DXB Active projects as step 1.

## 4. Dubai benchmark row
Follow `timeline-benchmark.md` part 3, after every area is done.

## 5. Build and publish the page
1. Write all rows into `areas-YYYY-MM.json` (format: `data-format.md`), with the Dubai row first.
2. Build: `python3 <skill>/kit/build_page.py areas-YYYY-MM.json commercial-comparison-YYYY-MM.html --agent "Real Estate with <Name>" --prices "<Mon YYYY>" --supply "<D Mon YYYY>"`.
3. **Check before handing over:**
   - the script prints the row count, which must equal the areas + Dubai (+ Notes);
   - open the page and check there are no console errors;
   - check each tab, the search (try "Arjan"), the dropdown and the hide-empty tick box;
   - check the light and dark themes and phone width;
   - spot-check 3 areas against your notes.
4. Publish it as an Artifact (or share the HTML file), following `page.md`.
5. Tell the person what changed since the last version: which areas moved most and any new cautions. Keep it to facts.

## Using it inside shop / office reports
Reports (ready, off-plan, post-handover) take the area's row: source, price change, rent, yield and R/S, R/O, R/C against Dubai. Never name the private form; credit "Bayut" and "DXB Interact" with dates.
