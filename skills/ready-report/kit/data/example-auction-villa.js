/* ===== DATA: edit this block for each new study ===== */
const UNITS={};
UNITS.studio={distressed:true, market:"secondary", title:"Al Twar 3  · Court Auction", label:" (court auction)",
  heroImgs:[],
  heroCredit:"",
  pdf:"example-auction-villa-client.pdf",
  project:"Al Twar 3", unit:"Villa", area:"Al Twar 3 (example)", emirate:"Dubai", status:"Ready · unfurnished · occupied · GCC only",
  source:"Emirates Auction court sale (example), read 17 Nov 2026 · bidding ends 25 Nov 2026, 5 pm", listing:"",
  sizes:"Plot 19,375 sqft · built-up area not published", date:"17 Nov 2026", dataPeriod:"17 May 2025 – 17 Nov 2026",
  height:"G+1 today (photos) · G+2 allowed (auction listing)", completed:"Before Feb 2014 (already standing in the earliest satellite photo, Esri World Imagery Wayback 20 Feb 2014); exact year not published", completedDate:"2014-02", plannedDate:null, parking:"Carport for 4+ cars on the plot (photos)",
  price:6000000, size:19375, sizeNote:"Plot 19,375 sqft = 1,800 m², 38.10 × 47.24 m (Dubai Municipality site plan, 9 Nov 2026). Built-up area (estimate, not official): about 5,800–6,700 sqft (main villa G+1 on a ~288 m² footprint + ~44 m² annex, measured from the Dubai Municipality building outlines on Makani). Every price per sqft in this report is per sqft of PLOT, because DLD registers Al Twar villas as plots and does not record their built-up area.", sc:0, furnText:"Unfurnished (auction listing)", furnished:false,
  nocNote:false,
  auction:{pct:3, fixed:15000, label:"Auction fees (3% + AED 15,000)", how:"Emirates Auction: 3% of the sale price + AED 15,000, including the ownership transfer fees and its commission"},
  sources:[
    {k:"dld",name:"DLD records",rent:240000,psf:300,sample:"12 new leases · 7 sales",period:"17 May 2025 – 17 Nov 2026 (custom)",asOf:"17 Nov 2026",main:true,
     how:"Sales: DXB Interact, every Al Twar 3 sale (DLD registers the villas as plots) with a plot of 8,000 sqft or more; the custom window is the shortest that reaches 5 sales (12 months had only 2). Median AED per sqft of plot. Rent: Bayut TruView (Ejari), Al Twar 3 villas, new 12–13-month leases, 4+ bedrooms, plots of 10,000 sqft or more, last 12 months (DXB Interact has no Al Twar rent records).",
     ev:{rent:"median of 12 new 12-month Ejari leases for 4+ bedroom villas on 10,000+ sqft plots in Al Twar 3 (150,000–340,000 a year)",
       sales:[["26 Jun 26","Al Twar 3",10500,2710000,""],["19 Feb 26","Al Twar 3",30132,9500000,""],["14 Nov 25","Al Twar 3",14990,3150006,""],["10 Sep 25","Al Twar 3",20000,4559000,""],["5 Aug 25","Al Twar 3",12000,4000000,""],["29 Jul 25","Al Twar 3",10000,6000000,"resale, +161% on its last price"],["30 May 25","Al Twar 3",10000,3000000,""]],
       note:"Every Al Twar 3 sale with a plot of 8,000 sqft or more since 17 May 2025 (DXB Interact, DLD). Without the one at AED 600/sqft the median is 279. Over 24 months: 13 sales, median 258. Smaller part-plot deals (under 2,300 sqft) are left out."}}
  ],
  growth:{rent:{raw:31,used:10,src:"Bayut TruView · Al Twar 3 villas, average new yearly rent, last 12 months vs the 12 before (AED 215,674, 74 contracts; renewals −7.4%)",rule:"> 20% → 10% (the rise mixes villa sizes, so treat it with care)"},
          price:{raw:10,used:7.5,src:"DXB Interact · Al Twar 3 sales (plots 8,000+ sqft), median AED/sqft of plot: 2024 = 240 (15 sales) → 2025 = 264 (8 sales)",rule:"5–10%: × 0.75 = 7.5%"},
          age:{rate:1.5,rate2:3,after:6,src:"The villa is at least 12 years old (standing in the 20 Feb 2014 satellite photo). Rates are the cautious setting used in all Ready reports (measured on JVC sales), not measured for Al Twar villas",rule:"−1.5% a year until age 6, then −3% (the cap)",bands:"Applied to the whole value (land + villa), so it is on the cautious side: the land itself does not age."}},
  factors:[
    {n:"Metro",v:[0,0],why:"e& metro station (Red Line) about 0.7 km away, but every comparable is in Al Twar 3 with the same access, so it is already in the price"},
    {n:"Airport",v:[0,0],why:"DXB about 2.6 km; aircraft noise 58 dB (noise-map.com). Same for every Al Twar 3 comparable, so already in the price (it would only lower value, never add)"},
    {n:"View",v:[0,0],why:"Low-rise villas around, an open plot across the road; no special view"},
    {n:"Premium developer",v:[0,0],why:"Private villa, no developer"},
    {n:"Waterfront / beach",v:[0,0],why:"None; Al Mamzar Beach about 8.6 km"},
    {n:"Low supply",v:[0,0],why:"Al Twar 3 is a finished villa area, but the comparables already reflect that"},
    {n:"Branded residence",v:[0,0],why:"No"},
    {n:"Holiday-home demand",v:[0,0],why:"Family area for yearly tenants; GCC-only ownership"},
    {n:"Other infrastructure",v:[0,0],why:"Nothing new confirmed next to the plot"}
  ],
  extraCapital:0, years:5,
  yearsList:[1,2,3,5],
  marketNote:"Our analysis uses Al Twar 3's DLD sales after the band rule (+10% from 2024 to 2025 → 7.5% a year). There are few sales a year here (8 in 2025, 2 so far in 2026), so the trend is thin. A building-age discount of −3% a year is applied on top, because the villa is at least 12 years old; it is applied to the whole value, so it is cautious.",
  targets:{yield:6, ret:10},
  buyers:[{n:"Cash"},{n:"UAE National",ltv1:[85,75],ltv2:[65,65]},{n:"UAE Resident",ltv1:[80,70],ltv2:[60,60]},{n:"Non-resident",ltv1:[50,50],ltv2:[50,50]}],
  mortgage:{rate:4, term:25, fixedYears:2, releaseFee:1290, lifePct:0.018, propPct:0.03},
  eibor:{date:"20 Nov 2026", src:"https://centralbank.ae/en/forex-eibor/eibor-rates/", tenor:"3M", rates:{"1M":4.20326,"3M":4.31976,"6M":4.57199,"1Y":4.70947}},
  varDefaults:{margin:1.5, floor:1.75, ceiling:10},
  furn:{none:true, prem:0, cost:0, years:3, Fmed:null, Fn:0, Umed:null, Un:0, Frange:"–", Urange:"–", Fsm:null, Usm:null,
    sale:{Fpsf:null, Fn:0, Upsf:null, Un:0, Frange:"–", Urange:"–"},
    note:"Sold unfurnished. The rent used comes from Ejari contracts, which do not say whether a villa was furnished."},
  market:{psf3:null, n3:0, range3:"–", psf12:null, n12:2, rentN:12, rentRange:"150,000–340,000"},
  evCards:(SRC,r,M)=>[
    ["Sales · DLD (DXB Interact)","300 AED/sqft of plot","Median of 7 Al Twar 3 sales (plots 8,000+ sqft), 17 May 2025 – 17 Nov 2026. Without the one AED 600 resale: 279. Over 24 months: 258 (13 sales). By year: 2022 = 187 · 2023 = 242 · 2024 = 240 · 2025 = 264."],
    ["Rent · Ejari (Bayut TruView)","AED 240,000","Median of 12 new 12-month leases, 4+ bedroom villas on 10,000+ sqft plots, last 12 months (150,000–340,000). Bayut asking rents for 4–5 bed villas in Al Twar 3 today: median about AED 260,000 (12 listings)."],
    ["Built-up & value · estimate","≈ 6,200 sqft · AED 5.0–5.8M","Built-up about 5,800–6,700 sqft, measured from the Makani building outlines (main villa ≈ 15 × 19 m, G+1, plus a ground-floor annex); not an official figure. Value from Al Twar 3 sales per sqft of plot: AED 5.81M at 300 (18 months), <b>AED 5.41M at 279</b> (same, without the AED 600 resale) and AED 5.00M at 258 (24 months). For an old, occupied, uninspected villa on a large plot, about AED 5.4M is the most likely level (≈ AED 870 per sqft built-up, land included). Rent check: AED 240,000 at a 4–5% gross yield gives AED 4.8–6.0M."],
    ["Running costs","No service charge","Private villa: no service charge, but the owner pays maintenance and repairs (pool, AC, roof, garden), which are not in the numbers. Budget for it, and for any work after the occupants leave."]
  ],
  notes:[
    "<b>Court auction:</b> Dubai Courts sale through Emirates Auction (lot), opening bid AED 6,000,000, bidding ends 25 Nov 2026 at 5 pm. To bid you hand in a manager's cheque or transfer of AED 1,200,000 (20% of the opening price); if you win, the balance is due within 10 days, and the court can still accept or reject the offer.",
    "<b>Fees:</b> Emirates Auction's terms charge the winner 3% of the sale price + AED 15,000, which covers the ownership transfer and its commission. There is no agent commission. The numbers here use the opening bid; every AED 100,000 more adds AED 103,000 to your cost. <b>Confirm with Emirates Auction (600 545454) before bidding:</b> that this fee applies to this lot, how much of the fee is their commission (their terms, clause 16, say 5% VAT is added “where relevant” to the price and all fees; a resale of a home is normally VAT-exempt in the UAE, so expect VAT on the commission part only, at most about AED 9,750 if it applied to the whole AED 195,000), that it really covers the DLD transfer (3% is less than the usual 4% DLD fee), and whether DEWA arrears or other charges pass to the buyer.",
    "<b>It is occupied and you can't view it:</b> the photos show several cars in the carport. The listing says Ejari has no tenancy contract and that the new owner must go to the Rental Disputes Center to evict the occupants and claim rent; Emirates Auction and the court take no responsibility. Until the villa is empty you earn no rent, and you cannot see its condition before bidding.",
    "<b>Priced at or above recent sales at the opening bid:</b> AED 6,000,000 is AED 310 per sqft of plot. Al Twar 3 sales over the last 18 months had a median of 300 (279 without one resale), and 258 over 24 months. Bidding usually pushes the price up from here.",
    "<b>Low yield for the price:</b> Al Twar 3 villas of this kind rent for about AED 240,000 a year (Ejari), which is about 3.9% of the total cost at the opening bid, before maintenance.",
    "<b>Built-up area and value (estimates):</b> about 5,800–6,700 sqft built-up (main villa G+1 + annex, measured from Makani's building outlines; only ~18% of the plot is built on, and G+2 is allowed). That points to a 5–6 bedroom villa, not the 3 bedrooms on Bayut's copy of the listing. Estimated value AED 5.0–5.8M, most likely about AED 5.4M; the opening bid plus fees (AED 6.195M) is above that whole range. Ask the auction team for the official built-up area and condition.",
    "<b>Bigger plot than most comparables:</b> most Al Twar 3 sales are 10,000–15,000 sqft plots; larger plots usually sell for a little less per sqft (the 20,000 and 21,950 sqft plots sold at 228 and 216).",
    "<b>GCC nationals only:</b> Al Twar is not a freehold area, so only GCC citizens can buy, and only they can be your buyers when you sell.",
    "<b>Aircraft noise:</b> the villa is about 2.6 km from DXB, beside the flight path; noise-map.com measures 58 dB on average, day and night (above the 55 dB level). It applies to all of Al Twar 3, so it is already in the prices.",
    "<b>Thin market:</b> only 8 Al Twar 3 sales in 2025 and 2 so far in 2026 (DXB Interact), so selling can take time and the growth rate is a rough guide.",
    "<b>Resale numbers follow your form:</b> they leave out the rent you collect while holding. The sell boxes also show the return with the rent included."
  ],
  comfort:[
    {k:"Plot",v:"1,800 m² (19,375 sqft) · roads on all four sides",d:"Dubai Municipality site plan (9 Nov 2026): 38.10 × 47.24 m, a 30.48 m road and an 18.29 m road on two sides and 6.10 m lanes (sikkas) on the other two. Private villa, G+2 allowed, 1.5 m setback all round, at least one parking space; no affected or setback-lost area. The plan notes the land was originally a grant (منحة). Makani shows a main villa and a separate annex.",src:[["Emirates Auction","https://www.emiratesauction.com/"],["Makani","https://www.makani.ae/"]],tone:"good"},
    {k:"Front",v:"Street front with a long carport",d:"The photos show a long shaded carport along the front wall, palms behind the wall and a two-lane street in front. Across the road to the east is an open sandy plot, with Al Twar Park 3 beyond.",src:[["Google Maps","https://www.google.com/maps/@25.252778,55.394162,18z/data=!3m1!1e3"]],tone:"neutral"},
    {k:"Aircraft noise",v:"Loud · 58 dB",d:"noise-map.com at the villa: 58 dB average, 58 dB by day and 58 dB at night (measured 1 Feb 2026), above the 55 dB level. DXB's runway is about 2.6 km away and Al Twar sits beside the flight path.",src:[["noise-map.com","https://noise-map.com/"]],tone:"warn"},
    {k:"Road noise",v:"Quiet street · highway 1.1 km",d:"Inner Al Twar 3 streets carry local traffic only. Sheikh Mohammed bin Zayed Road (E311) is about 1.1 km away.",src:[["Google Maps","https://www.google.com/maps/@25.252778,55.394162,16z"]],tone:"good"},
    {k:"Sun",v:"Garden and walls take the sun",d:"A two-storey villa on a big plot with tall palms: the house is not overshadowed by neighbours (all G+1). Summer sun is high overhead at midday and from the west after 1 pm.",src:[["suncalc.org","https://www.suncalc.org/#/25.2528,55.3943,17/2027.06.21/15:00/1/3"]],tone:"good"},
    {k:"Neighbours",v:"Low-rise villas all round",d:"Every side within 150 m is G+1 villas or open land (Google Maps satellite). Nothing tall nearby; the plot across the road to the east is empty today and could be built on.",src:[["Google Maps","https://www.google.com/maps/@25.252778,55.394162,18z/data=!3m1!1e3"]],tone:"good"},
    {k:"Wind & sea",v:"Not exposed",d:"Inland, about 8.6 km from Al Mamzar Beach. No sea spray or wave exposure (Windy).",src:[["windy.com","https://www.windy.com/?25.253,55.394,12"]],tone:"good"},
    {k:"Flooding",v:"No Al Twar report found · ask",d:"The April 2024 storm (about 250 mm in 24 hours) flooded roads and homes across Dubai and drainage was slow in older areas. I found no report specific to Al Twar 3. You cannot inspect the villa, so ask about past water damage.",src:[["Al Jazeera (Apr 2024)","https://www.aljazeera.com/video/newsfeed/2024/4/17/flooding-in-dubai-after-a-years-worth-of-rain-falls-in-hours"],["Dawn: drainage","https://www.dawn.com/news/1828549"]],tone:"neutral"},
    {k:"Getting around",v:"Metro 0.7 km · DXB 2.6 km",d:"e& metro station (Red Line) about 0.7 km, City Centre Mirdif 4.3 km, Downtown about 13.6 km (straight lines). Drive times are in the area map below.",src:[["Google Maps","https://www.google.com/maps/@25.252778,55.394162,15z"]],tone:"good"},
    {k:"Daily needs",v:"School 0.4 km · park next door",d:"Asmaa Bint Al Noman Model School about 0.4 km, Al Jazeera University 1 km, Dubai Medical University Hospital 2.4 km; Al Twar Park 3 and Al Twaar Hall are across the road.",src:[["Google Maps","https://www.google.com/maps/@25.252778,55.394162,16z"]],tone:"good"}
  ]
};
/* ===== END DATA ===== */
