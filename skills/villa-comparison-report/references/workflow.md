# Workflow

1. **Collect the villas** (2–4). Either the user gives the numbers, or search them:
   - Price, BUA, plot, bedrooms, payment plan, handover: the developer's price list / brochure, or the
     project page on Property Finder new projects / Reelly / Bayut (developer listings).
   - Check whether the BUA **includes the garage / balconies** (floor plan). If it does, put that area in
     `garage` so villas are compared on living area (e.g. Nakheel Palm Springs 4 BR: 4,041 incl. ~540).
   - Registration fee: Dubai 4% (DLD), Abu Dhabi 2%. Commission 0% from the developer, usually 2% on a resale.
   - Parking: only if stated; otherwise `null` (the report says "ask the developer").
   - Never invent a number. If something is missing, ask the user or leave it out and say so in `notes`.
2. Copy `data/example-4br-villas.js` to `data/<name>.js` and fill it (`references/data-schema.md`).
3. `python3 build.py data/<name>.js` → `<name>.html`.
4. **Check in a browser** (no console errors; numbers match a quick hand check of one villa).
5. **PDF** (dark print, A4):
   ```bash
   C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
   "$C" --headless=new --disable-gpu --no-pdf-header-footer --user-data-dir="$(mktemp -d)" \
     --virtual-time-budget=8000 --print-to-pdf="$PWD/<File>.pdf" "file://$PWD/<name>.html?v=$(date +%s)"
   ```
   **Look at every page** before sending: no heading or box left alone at the bottom of a page, no card cut in
   two, the white logo on the dark pages. The template keeps tables, the bottom line and villa cards whole,
   but different content moves the page breaks.
6. Publish the page with `brand/logo-dark.png`, `brand/logo-light.png`, `brand/agent.webp` (if you have them)
   and the PDF (the Download PDF button fetches `D.pdf`).

## Style rules
- Report design = espresso + gold (Montserrat + Inter), like the project price studies. Not green.
- Best value = gold text, light tint and a small gold dot (no solid blocks).
- Facts, not advice: the bottom line says which villa wins on what; the choice stays with the client.
- Keep the credit line "The Ultimate Real Estate Calculator · Villa Comparison Report … © 2026 Abdulla Alzarooni".
