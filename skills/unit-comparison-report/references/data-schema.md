# Data file (`data/<name>.js`)

One file per report: `const D={...}`. The template does the maths.

```js
const D={
  title:"Business Bay launches: Downtown Residences vs Aquarise vs Skyrise vs Canal Heights",
  area:"Business Bay",                 // the area the averages come from
  date:"3 Dec 2026", asOf:"2026-12-03", // shown date + the date "years until completion" counts from
  pdf:"example-business-bay.pdf",       // file the Download PDF button fetches
  projects:[ {                          // 2–4 projects (columns)
    name:"Downtown Residences", dev:"Deyaar Development PJSC", devShort:"Deyaar",
    loc:"Business Bay", mapUrl:"https://maps.app.goo.gl/…",
    reputation:"Good", quality:9, amenities:31, lifestyle:"…",
    handover:"Q4 2029",                // Q1–Q4 + year (or years:2.5 to override)
    escrow:"EOI",                      // DLD escrow / project number
    sc:22,                             // expected service charge for HOMES, AED/sqft
    scCom:30,                          // expected service charge for SHOPS & OFFICES, AED/sqft (only if the report has shops/offices; falls back to sc)
    dp:10,                             // down payment % (DLD 4% is added automatically)
    oqood:5000,                        // Oqood / initial contract fee, AED
    advantages:["…"], design:["…"]     // bullet lists for the project card
  } ],
  types:[ {                             // one block per unit type (rows)
    t:"1 Bedroom", ar:"غرفة وصالة",
    kind:"res",                         // res (default: studio, 1–6 bedroom, any home) | shop | office
    area:{tx:575, price:2178000, psf:2370, rent:95000, growth:8},  // area, same type, last 3 months; growth in % a year
    units:[ {status:"Semi-furnished", size:764, price:1860000},   // one entry per project, same order as projects
            "Sold out", "N/A", … ]                               // or a text when not available
  },
  { t:"Shops", ar:"المحلات التجارية", kind:"shop",
    area:{tx:12, price:2400000, psf:3100, rent:160000, growth:5},   // the area's SHOP deals (offices: office deals)
    supply:{now:12.3, after:15.0, dubaiNow:15.3, dubaiAfter:24.6,    // optional: homes per shop (R/S) or per office (R/O)
            source:"DXB Interact supply, 12 Dec 2026"},             //   from the commercial-area-comparison skill
    units:[ {status:"Shell & core", size:620, price:1950000}, … ] }
  ],
  extraPoints:["…"],   // optional analysis bullets (your own view)
  bottomLine:"",       // optional: replaces the automatic bottom line
  notes:["…"]          // "Things to know"
};
```

## Maths (same as the Unit Comparison Form)
- Down payment with fees = price × dp% + price × 4% + Oqood
- Price psf = price ÷ size · vs area = (area psf − unit psf) ÷ unit psf (positive = cheaper than the area)
- Net yield = (area rent × (1 + growth)^years until completion − size × service charge × 1.05) ÷ (price × 1.04 + Oqood)
  — service charge = `sc` for homes, `scCom` for shops and offices (both are per sqft, × the unit's size).
- Best in each row (gold dot): MAX size, vs area, net yield, quality, amenities · MIN price, down payment, psf, years, service charge, dp%, Oqood. Ties all marked; nothing marked when all are equal.
