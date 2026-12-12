# Workflow

**You do the research.** The user usually gives only the project names (sometimes not even that, just an area and
a budget). Find everything yourself and tell the user what you are reading as you go. Ask only for what can't be found.

1. **Projects and units** (2–4 projects, the unit types they sell):
   - Price list / sizes / payment plan / handover: the developer's site and price list, Property Finder new projects,
     Reelly, Bayut / Property Finder developer listings. Use the developer's starting price per unit type, same size range.
   - **Escrow / DLD project number:** DLD Real Estate Project Status (search the project name; it gives the project
     number, escrow account, % built and DLD completion date) or the project page on DXB Interact. "EOI" when the
     project isn't registered yet (no number).
   - Down payment % and Oqood fee: the payment plan / sales offer (Oqood is usually AED 5,000 ± admin; DLD 4% is added).
   - Expected service charge: the developer or Reelly; else the DLD Service Charge Index for a similar finished
     building by the same developer in the area (say it's an estimate).
   - Amenities (count), location advantages, design (floors, architecture), lifestyle: the brochure / project page.
   - Developer reputation and quality score out of 10: your judgement from the developer's track record (handed-over
     projects, delays on DLD) and the specification; say it is a judgement.
2. **Shops and offices** (if the client wants them): get each project's shop / office prices and sizes like the homes,
   the shops & offices service charge (`scCom`; the developer, else the DLD Service Charge Index for a similar
   commercial building, say it's an estimate), and the area's homes per shop / office from the
   `commercial-area-comparison-report` skill (only that area).
3. **Area averages per unit type** (last 3 months, same area, same type): number of deals, average price, price per
   sqft, average rent and 12-month rent growth. Dubai: DXB Interact (DLD) + Bayut transactions; Abu Dhabi:
   adinteract + adxinteract. Shops / offices: the area's shop / office deals (Bayut `transactions/sale/shops|offices/…`), same size band; off-plan units vs off-plan commercial sales only. Read every page. Never use Property Monitor. Never invent a number: if a figure is
   missing, say so in `notes`.
4. Copy `data/example-business-bay.js` to `data/<name>.js` and fill it (`references/data-schema.md`).
5. `python3 build.py data/<name>.js` → `<name>.html`; open it, no console errors, hand-check one unit.
6. **PDF** (dark print, A4):
   ```bash
   C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
   "$C" --headless=new --disable-gpu --no-pdf-header-footer --user-data-dir="$(mktemp -d)" \
     --virtual-time-budget=8000 --print-to-pdf="$PWD/<File>.pdf" "file://$PWD/<name>.html?v=$(date +%s)"
   ```
   **Look at every page**: no heading left alone at a page bottom, tables and cards whole.
7. Publish the page with `brand/` files (if any) and the PDF (the Download PDF button fetches `D.pdf`).

Style: espresso + gold design (same as the Villa Comparison Report), best value = gold dot, facts not advice,
keep the credit line.
