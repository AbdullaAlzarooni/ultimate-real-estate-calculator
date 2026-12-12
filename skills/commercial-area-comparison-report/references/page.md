# 4. The comparison page

Build: `python3 kit/build_page.py <areas.json> <out.html> --agent "Real Estate with <Name>" --prices "<month of Bayut read>" --supply "<date of DXB read>"`.
The data format is in `data-format.md`; `kit/example-areas-2026-12.json` is a full example (Dec 2026). Publish the HTML as an Artifact, or open it in a browser.

## What the page has
- **Header:** espresso band with a gold line, the page name, a one-line description and the Arabic title.
- **Dubai cards:**
  - typical shop price per sqft and gross yield;
  - typical office price per sqft and gross yield;
  - homes per commercial unit today and after the new supply.
- **4 tabs:**
  - **Summary** (opens first): area type, shop yield, office yield, R/S today/after, R/O today/after, R/C today/after, R/C change;
  - **Prices & yields:** for shops and offices, the size band, price per sqft, price change, rent, rent change and yield;
  - **Supply:** homes and commercial units built, coming and total, offices and shops built and coming, and every ratio;
  - **All columns.**
- **One control line:**
  - a search box, which finds DLD names and common names (Arjan, JVC…);
  - an area-type dropdown;
  - a "Hide empty rows" tick box.
- **Table:**
  - Dubai row first; sort by any column;
  - green when at or above the Dubai row, red when below, for R/S, R/O and R/C;
  - yields in bold;
  - changes in green when up, red when down;
  - "–" for no data or fewer than 20 shops or offices.
- **Row notes:** a gold dot marks a caution (on the area name or on the number it is about); the supply timeline note alone gets no dot. Tap a row to see the full sub-area list, its data source, the supply timeline note, and every caution (small samples, bulk sales, shops vs offices cautions).
- **Footer:** the method in plain words, the sources with dates, and the credit line.
- **Works everywhere:** light and dark themes, phone width, no outside data; everything is inside the page.

## Rules
- Facts, not advice. Never write "buy" or "good investment".
- Say each number once, with its date.
- Never show private files or links. The only sources are Bayut (prices, rents) and DXB Interact (supply).
