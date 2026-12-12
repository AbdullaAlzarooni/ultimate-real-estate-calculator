# 1. Prices, rents, yields and year-on-year change (per area, shops and offices)

Source: **Bayut DLD transactions only** (`bayut.com/property-market-analysis/transactions/`). Never use Property Monitor.
Read **every page** of every list; the rows you read must equal Bayut's total, or say how many you read (Bayut stops at 50 pages = 500 rows).

## Areas
Use the 79 Dubai communities in `kit/areas.csv`: the official DLD name, the sub-communities / Bayut areas and the area type. A community with several Bayut areas combines all their deals. The area types are:
- **Prime:** top tier, mature, highest prices.
- **Established:** mature, mostly built.
- **Establishing:** growing, with finished and new projects side by side.
- **Emerging:** early stage, most homes still to come.
- **Industrial:** industrial and logistics zones.
- **GCC/Non-Freehold:** not open to foreign freehold ownership.

## Price per sqft (shops, then offices separately)
1. **Sales, last 12 months:** `.../transactions/sale/shops/dubai/<slug>/?time_since_creation=12m` (and `offices`). Include all statuses (ready + off-plan), and use the same rule for every area.
2. **Size band:** start with units **under 1,000 sqft**. If the sales **or** the new leases have fewer than **5 deals**, step up to under 2,000, then under 3,000, then all sizes. Stop at the first band where both have 5 or more. Price and rent must use the **same** band.
3. **Clean-up:**
   - remove duplicate rows (same date, building, size and price);
   - drop deals below **25% of the median** (not real market deals);
   - for offices, ignore units **under 200 sqft** (flexi desks, licence units).
4. **Bulk sales count once:** 3 or more **ready** units in the same building bought within 2 days = one deal, at their average price per sqft. Do not merge off-plan launch-day sales.
5. **Price** = the **median** price per sqft of the remaining deals.
6. **No data** (under 5 deals even with all sizes) → "–", never 0.

## Rent per sqft per month
1. Leases, last 12 months: `.../transactions/rent/shops/dubai/<slug>/?time_since_creation=12m`, with **"Show only new contracts"** on (Bayut's filter).
2. Count **new** contracts only. A label containing "NEW" is not enough, because "RENEWAL" also contains it.
3. Rent per sqft per month = yearly rent ÷ area ÷ 12. Multi-year contracts: total ÷ number of years first. Bayut's detail page can show the whole-contract total.
4. Same size band and clean-up as the price. Take the **median**.
5. **Like-for-like:** leave out the rents of buildings whose units are never sold (e.g. The Dubai Mall), so the rent matches what a buyer can actually buy.

## Gross yield
Gross yield = rent per sqft per month × 12 ÷ price per sqft, before service charges, vacancy and costs.
If a yield is **10% or more**, check it like-for-like: the same building's sales against its rents, plus any bulk sales. Keep it only if it holds, and add a note.

## Year-on-year change
Run the same method on the **previous 12 months**: the 36-month list filtered by date, because `24m` is not accepted.
- Price change = this year's median ÷ last year's median − 1. Do the same for rent.
- If either year has fewer than 5 deals, show "–".
- Apply the bulk-sale rule to last year too.

## Notes to add (cautions shown on the row)
- **Small sample:** fewer than 10 deals.
- **Large change:** price or rent changed by more than 40%. Say how many deals were in each year; new launches or a different mix of units can move the median.
- **Bulk sale:** any bulk sale counted once, with the before and after median.
- **Unusual numbers:** any figure checked by hand that still looks unusual.

## Bayut tips
- Keep the Bayut tab in front, and wait 2–3 seconds between pages.
- If Bayut shows "I am human", ask the person to tick it.
- `time_since_creation` accepts `12m` and `36m` only.
- When a list is over 500 rows, read the newest 500 and say so.
