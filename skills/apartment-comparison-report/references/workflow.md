# Workflow

1. **Collect the projects** (2–4) and the unit types to compare. Either the user gives the numbers, or look them up:
   developer price list / brochure / sales offer, Property Finder new projects, Reelly, the developer's site.
   Per project: developer, handover, escrow (DLD project) number, down payment %, Oqood fee, expected service charge,
   amenities count, quality score (your judgement, out of 10), location advantages, design. Per unit: status, size, price.
2. **Area averages per unit type** (last 3 months, same area, same type): number of deals, average price, price per
   sqft, average rent and rent growth over 12 months. Dubai: DXB Interact (DLD) + Bayut; Abu Dhabi: adinteract + adxinteract.
   Never use Property Monitor. Never invent a number; if a figure is missing, say so in `notes`.
3. Copy `data/example-business-bay.js` to `data/<name>.js` and fill it (`references/data-schema.md`).
4. `python3 build.py data/<name>.js` → `<name>.html`; open it, no console errors, hand-check one unit.
5. **PDF** (dark print, A4):
   ```bash
   C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
   "$C" --headless=new --disable-gpu --no-pdf-header-footer --user-data-dir="$(mktemp -d)" \
     --virtual-time-budget=8000 --print-to-pdf="$PWD/<File>.pdf" "file://$PWD/<name>.html?v=$(date +%s)"
   ```
   **Look at every page**: no heading left alone at a page bottom, tables and cards whole.
6. Publish the page with `brand/` files (if any) and the PDF (the Download PDF button fetches `D.pdf`).

Style: espresso + gold design (same as the Villa Comparison Report), best value = gold dot, facts not advice,
keep the credit line.
