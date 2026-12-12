# Data file for the page (areas.json)

A JSON list. The **first row is the Dubai benchmark** (`type: "Overall"`). Optionally, add a last row named `Notes · ملاحظات` whose `sub` holds the method paragraph shown in the footer. Use `null` or `"-"` for "no data".

| key | meaning |
|---|---|
| name | official DLD community name (e.g. "Al Barsha South Third") |
| sub | sub-communities / Bayut areas (e.g. "Arjan") |
| type | area type: Prime, Established, Establishing, Emerging, Industrial, GCC/Non-Freehold (Dubai row: Overall) |
| timeline | supply timeline label, e.g. "Half by 2028 · last 2030" |
| src | data source and dates, e.g. "Bayut Jun 2027 · DXB supply 1 Jun 2027" |
| sband, oband | size band used for shops / offices, e.g. "< 1,000" |
| spsf, opsf | median price per sqft (shops / offices) |
| spsfy, opsfy | price change vs last year (0.12 = +12%) |
| srent, orent | median rent per sqft **per month** |
| srenty, orenty | rent change vs last year |
| resNow, comNow | homes built, commercial units built (DXB) |
| resUp, comUp | homes coming, commercial units coming (under construction, minus those due 2016 or earlier) |
| offB, offC | offices built, offices coming (shops vs offices split) |
| shpB, shpC | shops built, shops coming |
| notes | `{ "H": "note on shop price", "J": "...", "E": "timeline note", "SPLIT": "shops/offices caution" }`; keys: B area, E timeline, H shop price, I shop price change, J shop rent, K shop rent change, N office price, O office price change, P office rent, Q office rent change, SPLIT split caution |

Worked out by `build_page.py`: yields, totals, R/C today/after, R/C change, R/S and R/O (fewer than 20 units = "–").
