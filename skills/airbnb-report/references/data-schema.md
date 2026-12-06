# Data file (`data/<name>.js`)

One file per unit: `const D={...}`. Start from `data/example-yas-2br-maid.js` (an off-plan Abu Dhabi 2-bed + maid
with real Yas Island rates read on 22 Nov 2026). The template does all the maths.

## The unit
| Field | Meaning | Example |
|---|---|---|
| title, project, developer, unit | names in the page title and hero | "2BR + Maid · Airbnb" |
| area, emirate | `"Dubai"` or `"Abu Dhabi"` (switches fees) | "Yas Island, Abu Dhabi" |
| date, ratesDate, pdf | prepared date, Airbnb read date, PDF file name | |
| heroImgs, heroCredit | `[["<name>-img/01.webp","Caption"],…]` under `data/`; `[]` for none | |
| price, size, intSize, balSize | AED; total sqft; living + balcony (service charge uses living + 25% balcony) | 3900000, 1463.89 |
| beds, sleeps | bedrooms (studio = 1); guests the unit sleeps | 2, 8 |
| detClass | Dubai Tourism Dirham class `"Standard"` (AED 10) or `"Deluxe"` (AED 15) | "Standard" |
| scPsf, scExtra | service charge AED/sqft; extra yearly charges (parking) | 23.5, 0 |
| handover, yrsToHO | `"ready"` or a date; years until handover | "Q1 2031", 4.3 |
| defMode, modes | page opens on `ready` / `offplan` / `phpp`; limit the modes shown | "offplan" |
| plan, phppPlan, phppYears | payment plans `[{l,d,p,when:"before"|"after",ho:true}]` | see example |
| vacancyMonths | post-handover plan: empty months after handover (slider default) | 0 |
| agencyPct | buyer's agency fee on a ready resale | .02 |

## Rates and occupancy
| Field | Meaning |
|---|---|
| rates52 | `[{w:"2026-11-30", r:4548, n:39, ev:"Formula One"}, …]` 52 weeks: Monday, top-75% nightly rate, homes counted, event name |
| eventNames | events behind the orange weeks, for the chart note |
| rateSet, rateSetShort, rateCap | what was searched ("Yas Island apartments that sleep 8"); `rateCap:true` adds the ~270-homes note |
| weeks16 | optional: a 16-week check against another method (`{l, wt, sheet, all, apt}`) |
| peak | `{event, week, p75, n, set, why, items:[{id or url, img?, name, beds, rating, night}]}` or `null` |
| comps, compsWeek, compsP75, compsN, compsWhy | normal-week listings, same item fields |
| nmo, occSrc | nights booked a month from airbnb.ae/host/homes and where it was read |
| occCheck, occCheckSrc | optional cross-check (AirDNA area average) |

## Costs
`airbnbFee:.155, tourismPct:.06` (Abu Dhabi share of the booking), `furniture:55000, utilities:10000,
insurance:500, mgmt:.15, maint:.03, stay:4` (average nights per stay), `cleanPerStay:0, permit:0`, `costNotes` (HTML).

## Mortgage, long term, upside
| Field | Meaning |
|---|---|
| rate, term, mortNote | mortgage rate (EIBOR + margin), years, note |
| eqGrowth | yearly value growth used by the equity-release section |
| ltRent, ltSrc | long-term rent per year and its source (real contracts first) |
| upside | `{applies, pct, occ, what, when, why, sub?}`: applies:false → 0% and the page opens on Market |
| sources | list of source lines (HTML allowed) |

## Optional modules
`D.sd` (Supply & demand), `D.comfort` (Location cards), `D.viewMap`, `D.market` and `const INFRA_MAP={infra:"<folder>"}`
work as in the Off-plan Report.

## Maths (in the template)
- Gross = year-round rate × nights booked (occupancy × 365); Abu Dhabi tourism fee = gross × 6%; Dubai = beds × AED
  10/15 × nights (first 30 nights of each stay).
- Revenue = gross − Airbnb fee − tourism fee; net = revenue − management − maintenance − service charge (+5% VAT) −
  utilities − insurance − cleaning − permit (− mortgage payments when financed).
- Net yield on cash = net ÷ cash in (price share paid + purchase fees + furniture). Long term = (rent − service
  charge) ÷ cash in.
