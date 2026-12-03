# Data file (`data/<name>.js`)

One file per report. It defines `const D={...}`; the template does all the maths.

```js
const D={
  title:"4-Bed Villas: Bayn vs Palm Springs vs Hudayriyat vs Avelia",  // h1 + page title
  type:"4-bed villas · off-plan from the developer",                     // optional chip
  date:"3 Dec 2026", asOf:"2026-12-03",   // shown date + the date "years until completion" counts from
  pdf:"Villa-Comparison-4BR-Dec-2026.pdf", // file the Download PDF button fetches (publish it next to the page)
  villas:[ {                                // 2 to 4 villas (more works but gets cramped)
    name:"Palm Springs", dev:"Nakheel",
    area:"Hessyan First, Dubai", mapUrl:"https://www.google.com/maps/search/...",
    avail:"Developer",          // "Developer" or "Resale"
    beds:"4", unitType:"Villa", // keep unitType short ("Villa", "Townhouse")
    handover:"Q4 2030",         // Q1–Q4 + year
    paid:60,                    // % of the price paid before handover (60/40 plan = 60)
    reg:4,                      // registration fee %: Dubai DLD 4, Abu Dhabi 2
    com:0,                      // agency commission %: 0 from the developer, usually 2 on a resale
    parking:2,                  // null when not stated (a note is added automatically)
    bua:4041, garage:540,       // garage/balcony only when the developer counts it inside the BUA
    plot:5157, price:7100000,
    source:"Nakheel price list", sourceUrl:"https://..."   // optional, shown on the villa card
  } ],
  notes:["<b>Palm Springs</b>: ..."],  // "Things to know" (HTML allowed)
  bottomLine:"",      // optional: replaces the automatic bottom line
  extraPoints:[],     // optional: extra analysis bullets
  verdictNote:""      // optional: extra sentence in the verdict card
};
```

## Maths (same as the Villa Comparison Form)
- Net BUA = BUA − garage/balcony
- Net price = price × (1 + reg% + com%)
- Price psf BUA = net price ÷ net BUA · Price psf plot = net price ÷ plot · Average = mean of the two
- Cash until handover = price × paid% + price × (reg% + com%)
- Years until completion = handover quarter − report-date quarter (in years)
- Best in each row (gold dot): MAX car parks, BUA, net BUA, plot · MIN years, paid %, reg %, com %, price, net price, all psf, cash.
  Ties are all marked; nothing is marked when every villa is equal.
