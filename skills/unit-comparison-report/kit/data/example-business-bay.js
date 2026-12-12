const D={
  title:"Business Bay launches: Downtown Residences vs Aquarise vs Skyrise vs Canal Heights",
  area:"Business Bay", date:"3 Dec 2026", asOf:"2026-12-03",
  pdf:"example-business-bay.pdf",
  projects:[
    {name:"Downtown Residences",dev:"Deyaar Development PJSC",devShort:"Deyaar",loc:"Business Bay",mapUrl:"https://maps.app.goo.gl/uzQHXq7iQjT2EhSG9",reputation:"Good",quality:9,amenities:31,lifestyle:"Vertical wellness & purpose-driven living",handover:"Q4 2029",escrow:"EOI",sc:22,dp:10,oqood:5000,
     advantages:["Walking distance to Business Bay metro station","Burj Khalifa view","Near Sheikh Zayed Road","Central business & retail","Open skyline views","Closest to Downtown"],
     design:["Ultra-high-rise luxury tower, futuristic design inspired by Maslow's hierarchy","Vertical lifestyle zones, sky gardens, panoramic Downtown views","4B + G + 14P + 97 + R"]},
    {name:"Binghatti Aquarise",dev:"Binghatti Developers FZE",devShort:"Binghatti",loc:"Business Bay",mapUrl:"https://maps.app.goo.gl/9DvHqJvcvqrEnYsD9",reputation:"Good",quality:8,amenities:8,lifestyle:"Resort-inspired waterfront living",handover:"Q2 2027",escrow:3585,sc:22,dp:20,oqood:5000,
     advantages:["Near Al Khail / Mohammed Bin Zayed Road","Central business & retail","Open views"],design:["Wave-inspired curved glass façade","3B + G + 25 + R"]},
    {name:"Binghatti Skyrise",dev:"Binghatti Developers FZE",devShort:"Binghatti",loc:"Business Bay",mapUrl:"https://maps.app.goo.gl/uZkMdDZuGSPQVAbR6",reputation:"Good",quality:8,amenities:15,lifestyle:"Urban elegance with waterfront tranquillity",handover:"Q4 2026",escrow:3349,sc:22,dp:20,oqood:5000,
     advantages:["Central business & retail","Water canal views"],design:["Diamond-crown towers, travertine-metal interiors","G + 4P + 47 + R"]},
    {name:"Canal Heights",dev:"Damac Properties LLC",devShort:"Damac",loc:"Business Bay",mapUrl:"https://maps.app.goo.gl/Fh3ySu6oDDVzVBre6",reputation:"Good",quality:9,amenities:8,lifestyle:"Luxury iconic lifestyle by the canal",handover:"Q3 2027",escrow:2602,sc:22,dp:20,oqood:5000,
     advantages:["Central business & retail","Water canal views","2nd closest to Downtown"],design:["Faceted-glass twin towers, marble finishes","G + 43"]}
  ],
  types:[
    {t:"Studio",ar:"الستوديوهات",area:{tx:654,price:1116000,psf:2530,rent:70000,growth:7},
     units:["N/A",{status:"Equipped kitchen",size:474,price:1172999},{status:"Equipped kitchen",size:422,price:1312499},"Sold out"]},
    {t:"1 Bedroom",ar:"غرفة وصالة",area:{tx:575,price:2178000,psf:2370,rent:95000,growth:8},
     units:[{status:"Semi-furnished",size:764,price:1860000},{status:"Equipped kitchen",size:714,price:1918999},{status:"Equipped kitchen",size:762,price:2237499},{status:"Equipped kitchen",size:919,price:2718000}]},
    {t:"2 Bedroom",ar:"غرفتين وصالة",area:{tx:241,price:3636000,psf:2520,rent:145000,growth:10},
     units:[{status:"Semi-furnished",size:1100,price:2730000},{status:"Equipped kitchen",size:979,price:2749999},"Sold out",{status:"Equipped kitchen",size:1263,price:3434000}]},
    {t:"3 Bedroom",ar:"ثلاث غرف وصالة",area:{tx:44,price:6385000,psf:3060,rent:205000,growth:11},
     units:[{status:"Semi-furnished",size:1641,price:4450000},"Sold out","Sold out","Sold out"]}
  ],
  extraPoints:[
    "Deyaar is a semi-government developer backed by Dubai Islamic Bank, with a long record of finished projects across Dubai.",
    "Downtown Residences is one of the tallest residential towers in the region, with 31 amenities across vertical lifestyle zones; Canal Heights carries de GRISOGONO branding but fewer amenities."
  ],
  notes:[
    "<b>Area averages</b> are the last 3 months of Business Bay transactions for each unit type (number of deals, average price, price per sqft, rent and rent growth).",
    "<b>Down payment:</b> Downtown Residences asks 10% at booking, the Binghatti and Damac projects 20%, each plus 4% DLD and the Oqood fee.",
    "<b>Binghatti Skyrise</b> hands over in Q4 2026, so its yield uses today's rent with no growth; <b>Downtown Residences</b> is three years away (Q4 2029), so its rent is grown for three years.",
    "<b>Duplexes</b> (2-bed and 3-bed duplexes at Downtown Residences and Canal Heights) are left out of this example; add them as their own unit types."
  ]
};
