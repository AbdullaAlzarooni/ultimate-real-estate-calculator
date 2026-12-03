# Optional modules (switched on by the data file)

Since 16 Oct 2026 the separate Distressed and Mortgage reports are **modules** of the three calculators.
A report shows a module only when its data is in the data file; with none of it, the report looks exactly as before.

| Module | Off-plan Report | Post-Handover Report | Ready Property Report |
|---|---|---|---|
| **Distressed deal test** (section 1 A: 7% rental ROI + 10% below what similar units sold for; both must be met, or 15%+ below on price alone; see *Distressed verdict*) | `distressed:true` + `proj` (this project's own DLD sales) | `distressed:true` + `proj` | `distressed:true` (compares with the size-matched sales already in the data) |
| **Market evidence + Similar listings now** | whenever the data has `proj` (`proj.listings` for the listings) | same as off-plan | always (the Ready data already has them) |
| **Mortgage** (cash / mortgage switch, "Your mortgage, year by year") | when the data has `construction`, `eibor`, `mortgage`, `buyers`, `varDefaults`; a developer × bank deal adds `offer` (`bank-offers.md`) | **never** (a mortgage makes no sense on a post-handover plan) | always available; `mortgageReport:true` adds the mortgage deal test (positive cashflow) and opens the year-by-year section |
| **Developer** (optional, slow, ask first) | `dev` | `dev` | `dev` |

## Distressed = secondary market only
A distressed deal is a **resale by an owner** (secondary market), off-plan or ready. Units bought new from the developer
(primary market) never get the distressed test. Data: `market:"secondary"` / `"primary"`. Off-plan and post-handover count as
primary unless the data says `market:"secondary"`; Ready counts as secondary unless it says `market:"primary"`.
In the listings, units still sold new by the developer (Property Finder "off_plan_primary", Bayut "Initial Sale") get
**New** instead of a distressed verdict (11th item field `1`) and are left out of the distressed-deal count.

## Distressed verdict (all three calculators, Nov 2026)
The two objectives stay as on the form: **Rental ROI** (net rent ÷ your cash; Yes at 7%+, Almost at 6–7%) and **capital
appreciation** (comparable AED/sqft vs this unit's; Yes at 10%+ below, Almost at 7–10%). The "Distressed deal?" card and the
listings table's tag then say:

| Situation | Verdict |
|---|---|
| both objectives met | **Yes · both objectives met** |
| only the price passes and it is **15%+** below the comparables | **Yes · on price alone** (listings tag "Yes · price") |
| only the price passes, **12–15%** below | **Almost** (just under the price-alone level) |
| only the rent passes, **9%+** Rental ROI without the 10% discount | **High-yield deal, not distressed** (tag "High yield") |
| otherwise | Almost (neither objective a No) / No |

Why 15%: buying costs are about 7% of the price, so 15% below still leaves about 8% of value on day one; a high rent with the
price at market is a good rent deal, not a below-market (distressed) sale. The main test always uses **market rent**.

## Current tenancy (Ready, distressed reports)
`tenancy:{rent:160000, until:"2027-08-31", src:"agent; tenancy contract not seen"}` adds a card after the objectives:
"With the current tenant: 7% Rental ROI in the next 12 months?" = months left on the lease at the tenant's rent + the rest
of the year at market rent − service charge (− mortgage costs) ÷ your cash, plus one line in the top summary. The main test,
the sale maths and the yield stay on market rent (the tenant leaves). Ask the agent for the Ejari and whether the rent cheques
pass to the buyer.

## Section order (all three calculators)
1 Is it a good deal? · 2 What could happen · 3 Market evidence · 4 Similar listings now · 5 Your mortgage, year by year ·
6 Supply & demand · 7 The developer · 8 Things to know · 9 The unit & your costs (Ready) / The unit & payment plan (off-plan,
post-handover) · 10 Location & comfort · 11 The calculations.
Sections without data are skipped and the numbers close up (the page numbers the visible sections itself).

## Distressed deal test — how to fill `proj` (off-plan / post-handover)
- Compare with **this project's own sales**, not the area: DXB Interact → the project → sales of the same unit type and
  size band (±10%), last 6 months (widen to 12 if fewer than 5). Owner resales listed separately (`resales`).
- Check the real handover date on **DLD → Project Status Enquiry** (listings often quote an earlier date) → `proj.handover`.
- `proj.listings`: every similar unit for sale in the project on Property Finder and Bayut (asking prices; mark unverified ones).
- Rent stays as in the normal calculation. For a resale, fees are the developer NOC + buyer's agency (`nocFee`, `buyAgency`,
  `adminLabel`) instead of the Oqood admin fee.
- Objectives: rental ROI = net rent at handover ÷ total cost (Yes ≥ 7%, almost 6–7%); capital appreciation =
  (project median AED/sqft − your AED/sqft) ÷ your AED/sqft (Yes ≥ 10%, almost 7–10%).

## Interactive area map (`INFRA_MAP`)
One line in the data file switches on Location section B, the interactive map: `const INFRA_MAP={infra:"<folder>-img/infra-map"};`. `build.py` reads `data/<folder>/infra-layers.json`, inlines `tools/infra-map/infra-map.js` + `.css`, and lists `data/<folder>/img/...` in `<report>.files.txt`. Without a `img/base.webp` the map shows the Street map only (the public version). Section C (area news) fills itself from the map data. The examples ship with ready-made maps; a map for a new location is built separately, so for a new property leave the line out and the Location section closes up (A view map only).

## Auction (Emirates Auction lots, 1.4.0)
`auction:{pct, fixed, label, how}` swaps the purchase fees for the auction's terms (Emirates Auction real estate:
3% + AED 15,000, balance in 10 days). Usually cash only. Follow `villas-and-auctions.md` for the evidence.

## Equity release (1.4.0)
`equityRelease:true` (or `{buyer, term, valuation, feePct}`) adds "Equity you could release" after the mortgage:
for years 1–10, the property value (same growth and building-age maths as "What could happen"), the loan left,
the bank's limit for the buyer type and the cash out after valuation, bank and registration fees.
