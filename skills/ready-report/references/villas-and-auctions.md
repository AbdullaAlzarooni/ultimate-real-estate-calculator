# Villas & auctions (Emirates Auction Form)

**Worked example:** `kit/data/example-auction-villa.js`: a real Dubai Courts villa auction (Al Twar 3, Nov 2026)
with the lot number, address, parcel and Makani numbers and photos removed. Copy it for your next auction:
`python3 build.py data/example-auction-villa.js`.

Use this guide for **private villas in older areas** (Al Twar, Mirdif, Jumeirah, Al Barsha villas…) and for
**court / bank auctions** on Emirates Auction. The Ready report handles both: turn on the auction fee option and
add your own evidence cards (`data-schema.md` → Auction & villa fields).

## 1. Plot size and building rules: the site plan (affection plan)
Read from the plan: total land area (m² × 10.764 = sqft), dimensions, height allowed (G+1, G+2…), setbacks,
roads around the plot (corner / main road), land origin (منحة = grant) and the parcel number.

**How to get it** (usually only the OWNER can request it, so ask the seller or their agent first):
| Area | Who issues it |
|---|---|
| Dubai Municipality areas (old Dubai villas) | **Kharetati** / Dubai Municipality app, owner logs in with UAE Pass, issued in minutes |
| Master-developer communities (Emaar, Nakheel, Dubai Properties, Meydan…) | the developer's planning / customer-service team, to the owner, usually for a fee |
| Dubai Development Authority areas | **GIS DDA** public map: anyone can see the plot, height and land use |
| Trakhees areas (Jebel Ali, port and free-zone land) | Trakhees, to the owner |

Auctions often attach it: look for a "Municipality Plan" PDF on the lot page.
Not confirmed: whether a buyer's agent can request it with the owner's power of attorney; check with the issuer.

**No plan?** Most of it can still be found: Makani (below) for the plot and building outlines, GIS DDA where it
covers the area, Google Earth Pro for the plot shape, DXB Interact past sales of the same plot for the area.
Write "site plan not seen" in the notes so the client checks it before buying.

## 2. Built-up area: Makani building outlines
Take the Makani number from the plate at the gate (auction photos) and search it on **makani.ae**. The map shows
the outline of each building on the plot. Measure the outlines against the map's scale bar (e.g. scale bar
78 px = 5 m), multiply each footprint by the floors you can see in the photos (main villa, annex). Result: an
estimated built-up range, clearly labelled "not an official figure".

## 3. Building age: satellite history
- **Google Earth Pro** (free desktop app, clock icon "Historical imagery"): in Dubai it often goes back to the
  early 2000s, so it is the better choice for older villas. The Google Earth website also has a timeline.
- **Esri World Imagery Wayback** (browser, no install): back to 20 Feb 2014 (release 10). Tiles are only stored
  where the image changed, so try zoom 17.
The building visible on a date = **at least that old** (a minimum age, not the build year). Use it for
`completedDate` and a cautious building-age discount.

## 4. Prices: DXB Interact "Plot" sales
Older villa areas register villa sales as **plot** sales, so compare **AED per sqft of plot**. The price is the
whole property (land + villa together); it cannot be split into land and building. Use size-matched plots,
widen the window until there are at least 5 sales, and show the median with and without any outlier.

## 5. Rents: Ejari leases on Bayut (TruView transactions)
Bayut's to-rent transactions page shows villa leases with bedrooms and plot size. Use NEW leases only and read
every page (`?page=N`). Careful: "RENEWAL" contains the word "NEW", so match the whole word.

## 6. Auction terms (Emirates Auction, real estate)
- Winner pays **3% of the sale price + AED 15,000** (ownership transfer + commission) → data
  `auction:{pct:3, fixed:15000, label, how}`; the balance is due within **10 days**.
- Occupied property: eviction goes through the **Rental Disputes Center**; often no viewing; check who may bid
  (e.g. GCC nationals only).

## 7. Aircraft noise
noise-map.com at the villa (centre the map on the plot and read the dB value). Below 55 dB is quiet.

## In the report
- `auction:{…}` replaces the DLD fees everywhere (costs table, cash in, maths).
- `evCards:(SRC,r,M)=>[[title, value, text], …]` replaces the evidence cards: plot-sales price, Ejari rent,
  built-up & value estimate, running costs (private villas: no service charge, the owner pays maintenance).
- Notes: lot number, dates, opening bid, occupied / viewing, site plan seen or not, how the built-up area was estimated.
