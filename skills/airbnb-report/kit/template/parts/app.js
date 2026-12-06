/* ---------- Airbnb report: maths = Abdulla Alzarooni Airbnb Property Evaluation Form v3.2 (Ready / Off-plan / Post-Handover tabs) ---------- */
const $=s=>document.querySelector(s);
const fmt=(n,d=0)=>(n<0?"−":"")+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
const aed=n=>"AED "+fmt(Math.round(n));
const pct=(x,d=1)=>(x*100).toFixed(d)+"%";
const DUBAI=D.emirate==="Dubai";
/* bank limits (Status Sheet of the form): [<5M, >=5M] */
const LTV={"No":{n:[0,0],r:[0,0],x:[0,0]},"1st mortgage":{n:[.85,.75],r:[.80,.70],x:[.50,.50]},"2nd mortgage":{n:[.65,.65],r:[.60,.60],x:[.50,.50]}};
const RES=[["n","UAE National"],["r","UAE Resident"],["x","Non-resident"]];
const MODES=[["ready","Ready"],["offplan","Off-plan"],["phpp","Post-handover plan"]];
const ltv=(mort,res,v)=>LTV[mort][res][v<5e6?0:1];
const rate52=D.rates52.filter(w=>w.r);const RATE0=Math.round(rate52.reduce((s,w)=>s+w.r,0)/rate52.length);
const UPA=!!(D.upside&&D.upside.applies&&D.upside.pct),UPDEF=UPA?Math.round(D.upside.pct*100):0,NMODEF=UPA?D.upside.occ*365/12:D.nmo;
let S;const DEF=()=>({mode:D.defMode||"offplan",mort:"No",res:"n",rate:RATE0,nmo:NMODEF,mg:D.mgmt*100,mt:D.maint*100,vm:D.vacancyMonths||0,up:UPDEF});
S=DEF();
const pmt=(r,n,pv)=>r?pv*r/(1-Math.pow(1+r,-n)):pv/n;
function plan(mode){return mode==="phpp"?D.phppPlan:mode==="offplan"?D.plan:null}
function buy(st){ /* purchase costs + cash, per mode (Ready / Off-plan / PHPP tabs) */
  const P=D.price,m=st.mode,mort=m==="phpp"?"No":st.mort,L=ltv(mort,st.res,P);
  const reg=P*(DUBAI?.04:.02);
  const adm=m==="ready"?(DUBAI?(P>=5e5?4200:2100)+580:875):(DUBAI?4040:420);   /* AD: DARI e-services AED 875 (ready) / AED 400 + VAT pre-registration (off-plan), same as the Ready/Off-plan templates */
  const agency=m==="ready"?P*(D.agencyPct!=null?D.agencyPct:.02)*1.05:0;
  const pl=plan(m),ho=pl?pl.filter(x=>x.ho).reduce((s,x)=>s+x.p,0):0;
  const loan=mort==="No"?0:m==="ready"?P*L:Math.min(ho*P,L*P);
  const mfee=loan?(DUBAI?.0025*loan+290:.001*loan+450*1.05)+.01*loan*1.05+3150:0;
  const furn=D.furniture;
  const cash=(P-loan)+reg+adm+agency+furn+mfee;
  const r=D.rate/12,emi=loan?pmt(r,D.term*12,loan):0,life=.000171*loan,home=mort==="No"?0:.0001*P,mpy=(emi+life+home)*12;
  const before=pl?pl.filter(x=>x.when==="before").reduce((s,x)=>s+x.p,0):0, after=pl?pl.filter(x=>x.when==="after").reduce((s,x)=>s+x.p,0):0;
  return {P,mort,L,reg,adm,agency,loan,mfee,furn,cash,emi,life,home,mpy,before,ho,after,phpa:after*P/(D.phppYears||2),untilHO:before*P+reg+adm+agency};
}
function inc(st,occ,rmul,B){ /* one year of Airbnb, same rows as the form */
  const n=Math.round(364*occ),r=st.rate*rmul,gross=r*n,fee=gross*D.airbnbFee;
  const tour=DUBAI?D.beds*(D.detClass==="Deluxe"?15:10)*n:gross*D.tourismPct;
  const rev=gross-fee-tour;
  const sc=(D.intSize?D.scPsf*(D.intSize+.25*(D.balSize||0)):D.size*D.scPsf)*1.05+(D.scExtra||0);
  const util=D.utilities,ins=D.insurance,mg=rev*st.mg/100,clean=(D.cleanPerStay||0)*n/(D.stay||4),permit=D.permit||0,mt=rev*st.mt/100;
  const opex=sc+util+ins+mg+clean+permit+mt,noi=rev-opex,mp=st.mode==="phpp"?0:B.mpy,net=noi-mp;
  let ny;if(st.mode==="phpp"){const months=(D.phppYears||2)*12,inDuring=noi*Math.max(0,months-st.vm)/12;ny=noi/(B.cash-inDuring)}else ny=net/B.cash;
  return {occ,n,r,gross,fee,tour,rev,sc,util,ins,mg,clean,permit,mt,opex,noi,mp,net,ny,nrp:noi/B.P,gy:gross/B.P};
}
function cases(st,B){const o=D.nmo*12/365,wm=Math.max(o,Math.min(o+.10,.8)),U=D.upside||{pct:0,occ:.85};
  return [
   {k:"Market",t:"Case 1 · Market",o,m:1,sub:`measured occupancy · today's rates`},
   {k:"Well-managed",t:"Case 2 · Well-managed",o:wm,m:1,sub:"Market + 10 points (max 80%) · today's rates"},
   {k:"High occupancy",t:"Case 3 · High occupancy",o:U.occ,m:1,sub:`${pct(U.occ,0)} booked · today's rates`},
   {k:"Upside",t:"Case 4 · Upside",o:U.occ,m:1+(U.pct||0),sub:U.pct?`${pct(U.occ,0)} booked · rates +${pct(U.pct,0)} after ${U.what} opens (from the facts)`:(U.sub||"No new attraction found nearby: same as Case 3")}
  ].map(c=>({...c,R:inc(st,c.o,c.m,B)}))}
const mine=st=>Math.abs(st.nmo-NMODEF)>.05||st.up!==UPDEF||st.rate!==RATE0;
const HL=st=>mine(st)?"Your picks":UPA?"Upside case":"Market case";
const tag=y=>y>=.07?["good","Meets the 7% objective"]:y>=.06?["ok","Almost (6–7%)"]:["bad","Below the 7% objective"];
function bar(vals,labels,opt){ /* simple SVG bar chart (52 weeks) */
  const W=1000,H=230,pad=34,max=Math.max(...vals)*1.08,bw=(W-pad*2)/vals.length;
  const avg=vals.reduce((a,b)=>a+b,0)/vals.length,y=v=>H-24-(v/max)*(H-48);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Nightly rate per week" style="width:100%;height:auto;display:block">`;
  [0,.25,.5,.75,1].forEach(f=>{const v=max*f,yy=y(v);s+=`<line x1="${pad}" x2="${W-pad}" y1="${yy}" y2="${yy}" stroke="var(--line)" stroke-width="1"/><text x="${pad-4}" y="${yy+4}" text-anchor="end" font-size="11" fill="var(--muted)">${fmt(Math.round(v/100)*100)}</text>`});
  vals.forEach((v,i)=>{const x=pad+i*bw+1,h=H-24-y(v);s+=`<rect x="${x}" y="${y(v)}" width="${Math.max(1,bw-2)}" height="${h}" rx="2" fill="${v>=avg*1.4?"var(--warn)":"var(--accent)"}"><title>${labels[i]}: AED ${fmt(v)}</title></rect>`;if(i%4===0)s+=`<text x="${x+bw/2}" y="${H-8}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${labels[i].slice(0,6)}</text>`});
  s+=`<line x1="${pad}" x2="${W-pad}" y1="${y(avg)}" y2="${y(avg)}" stroke="var(--ink)" stroke-dasharray="5 4" stroke-width="1.2"/><text x="${W-pad}" y="${y(avg)-6}" text-anchor="end" font-size="12" font-weight="600" fill="var(--ink)">Year-round AED ${fmt(Math.round(avg))}</text></svg>`;return s}
const dlab=w=>{const d=new Date(w+"T00:00:00Z");return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"})+" "+String(d.getUTCFullYear()).slice(2)};
function render(){renderMain();if(typeof renderDist==="function")renderDist();let N=0;document.querySelectorAll("section > h2 .secn").forEach(n=>{n.textContent=n.closest("section").hidden?"":(++N)+" · "});document.querySelectorAll("nav a[data-opt]").forEach(a=>{const t=document.getElementById(a.dataset.opt);a.hidden=!t||t.hidden})}
function renderMain(){
  const st=S,B=buy(st),C=cases(st,B),M=C[0].R,U=C[3].R,H=inc(st,st.nmo*12/365,1+st.up/100,B),T=tag(H.ny),mode=st.mode,hk=mine(st)?"":UPA?"Upside":"Market";
  document.title=D.title;
  $("#h-title").textContent=`${D.project} · ${D.unit}`;
  $("#h-meta").innerHTML=`${D.area} · ${D.developer} · ${fmt(Math.round(D.size))} sqft · sleeps ${D.sleeps} · ${aed(D.price)} (${aed(D.price/D.size)}/sqft) · ${mode==="ready"?(D.handover==="ready"?"ready · owner resale":"as if ready today"):"handover "+D.handover}`;
  $("#eyebrow").textContent=(AGENT.name?AGENT.name+" · ":"")+"Airbnb evaluation · "+MODES.find(x=>x[0]===mode)[1];
  $("#verdict").innerHTML=`<div class="t">${HL(st)} · ${MODES.find(x=>x[0]===mode)[1]}${mode!=="phpp"&&st.mort!=="No"?" · "+st.mort:""}</div>
   <div class="big">${pct(H.ny)}<span>net yield on your cash a year</span></div>
   <p><span class="pill ${T[0]}">${T[1]}</span></p>
   <p>${aed(H.r)} a night · ${H.n} nights booked (${pct(H.occ,0)}) · net ${aed(H.net)} a year (${aed(H.net/12)} a month)${mode==="phpp"?"":" after all costs"+(B.mpy?" and the mortgage":"")}.</p>
   <p style="font-size:14px;opacity:.8">${UPA&&!mine(st)?`Starts when ${D.upside.what} opens ${D.upside.when||""}; today's market is ${pct(M.ny)}.`:""} The 4 cases: market ${pct(M.ny)} · well-managed ${pct(C[1].R.ny)} · high occupancy ${pct(C[2].R.ny)} · upside ${pct(U.ny)}. Long term instead: ${typeof LT==="number"?"":""}<span id="v-lt"></span></p>`;
  $("#sel-mode").parentElement.hidden=(D.modes||[]).length===1;$("#sel-mode").innerHTML=MODES.filter(([k])=>!D.modes||D.modes.includes(k)).map(([k,l])=>`<button aria-pressed="${k===mode}" data-mode="${k}">${l}</button>`).join("");
  $("#mg-row").hidden=mode==="phpp";
  $("#sel-mort").innerHTML=["No","1st mortgage","2nd mortgage"].map(k=>`<button aria-pressed="${k===st.mort}" data-mort="${k}">${k==="No"?"Cash":k}</button>`).join("");
  $("#sel-res").hidden=st.mort==="No";$("#sel-res").innerHTML=RES.map(([k,l])=>`<button aria-pressed="${k===st.res}" data-res="${k}">${l}</button>`).join("");
  [["#rate-n","rate"],["#mg-n","mg"],["#mt-n","mt"],["#vac-n","vm"]].forEach(([id,k])=>{const e=$(id);if(document.activeElement!==e)e.value=st[k]});$("#vac").value=st.vm;
  $("#rate-out").textContent=st.rate===RATE0?"(52-week average)":(st.rate>RATE0?"+":"−")+pct(Math.abs(st.rate/RATE0-1),0)+" vs the 52-week average";
  {const ud=Math.round(((D.upside||{}).pct||0)*100);if(document.activeElement!==$("#up"))$("#up").value=st.up;$("#up-out").textContent=`+${st.up}%${st.up===0?" (today's rates)":st.up===ud?" (like the Disney upside, from the facts)":""}`;}
  {const o=st.nmo*12/365;if(document.activeElement!==$("#occ"))$("#occ").value=Math.round(st.nmo);$("#occ-out").textContent=`${pct(o,0)} · ${Math.round(st.nmo)} nights a month${Math.abs(st.nmo-D.nmo)<.05?" (measured)":UPA&&Math.abs(st.nmo-NMODEF)<.05?" (upside)":""}`;}
  $("#vac-row").hidden=mode!=="phpp";
  $("#ctl-note").textContent=`Defaults: nightly rate = average of the 52 weeks below (AED ${fmt(RATE0)}); occupancy ${pct(NMODEF*12/365,0)}${UPA?" (upside; measured today: "+pct(D.nmo*12/365,0)+")":" (measured)"}: drag the sliders to try others; rate rise ${UPDEF}%${UPA?" ("+D.upside.what+" upside, from the facts)":" (today)"}; the Upside case always uses +${Math.round(((D.upside||{}).pct||0)*100)}% from the facts; management ${D.mgmt*100}%, maintenance ${D.maint*100}%. Change any box and everything updates.`;
  /* 1 · cases */
  $("#cases-lede").innerHTML=UPA?`The page opens on the <b>Upside case</b>: ${D.upside.what} is planned within 15 minutes of this unit (facts below). The <b>Market case</b> is today's measured market, before it opens.`:`The <b>Market case</b> is the headline: today's Airbnb rates and the occupancy real bookings show. The others are "what if" cases.`;
  $("#case-cards").innerHTML=C.map(c=>{const t=tag(c.R.ny);return `<div class="sc${c.k===hk?" base":""}"><span class="n">${c.t}</span><span class="p ${t[0]==="good"?"good":t[0]==="bad"?"bad":""}">${pct(c.R.ny)}</span><span class="s">net yield on your cash</span><span class="s">${pct(c.R.occ,0)} occupancy (${c.R.n} nights) · ${aed(c.R.r)}/night</span><span class="s">${c.sub}</span><span class="s">Net return on price ${pct(c.R.nrp)} · net ${aed(c.R.net/12)}/month</span></div>`}).join("");
  const UP=D.upside||{},upDef=Math.round((UP.pct||0)*100);$("#upside-box").innerHTML=`<b>Why the Upside case uses ${upDef?"+"+upDef+"% on nightly rates":"no rate rise"}</b><p class="small" style="margin:6px 0 0">${UP.why||""}</p>`;
  /* 2 · rates */
  $("#rates-lede").innerHTML=`Every week of the next year was read on Airbnb (7-night stays, ${D.rateSet||"entire apartments on Yas Island that sleep 8"}, all result pages${D.rateCap?"; Airbnb shows up to 270 results per search":""}). Each bar is the <b>top 75%</b> price of those apartments for that week, a realistic price for a well-presented home. <b>Year-round: ${aed(RATE0)} a night</b>.`;
  $("#rates-sub").textContent=`52 weeks · Airbnb · ${D.rateSetShort||"Yas Island apartments that sleep 8"}`;
  {const e=document.querySelector("#t52-sub");if(e)e.textContent=`7-night stays · ${D.rateSetShort||"apartments that sleep 8"} · top 75% used`;}
  $("#rate-chart").innerHTML=bar(rate52.map(w=>w.r),rate52.map(w=>dlab(w.w)));
  $("#rate-note").textContent=`Read ${D.ratesDate} on airbnb.ae. Orange = event weeks (40%+ above the year-round rate${D.eventNames?": "+D.eventNames:""}). Far-ahead weeks are hosts' asking prices today and can change.`;
  {const P=D.peak,ok=!!(P&&P.items&&P.items.length);["#pk-h","#pk","#pk-note"].forEach(q=>$(q).hidden=!ok);
   if(ok){$("#pk-sub").textContent=`${P.event} · ${P.week}`;
    $("#pk").innerHTML=P.items.map(k=>`<a class="cmpc" href="${k.url||("https://www.airbnb.ae/rooms/"+k.id)}" target="_blank" rel="noopener">${k.img?`<img src="data/${k.img}" alt="${k.name}" loading="lazy">`:""}<span class="cb"><b>${k.name}</b><span>${k.beds} · ★ ${k.rating}</span><span class="cp">${aed(k.night)} <small>a night (7-night stay)</small></span></span></a>`).join("");
    $("#pk-note").innerHTML=`The top end during ${P.event}: real listings on airbnb.ae for ${P.week}, read ${D.ratesDate}. Top 75% of all ${P.n} ${P.set||D.rateSetShort||"listings"} that week: <b>${aed(P.p75)}</b> a night. ${P.why||""}`;}}
  {const K=D.comps||[];$("#cmp-h").hidden=!K.length;$("#cmp").hidden=!K.length;$("#cmp-note").hidden=!K.length;
   if(K.length){$("#cmp-sub").textContent=`${D.rateSetShort||"Yas Island apartments that sleep 8"} · ${D.compsWeek}`;
    $("#cmp").innerHTML=K.map(k=>`<a class="cmpc" href="${k.url||("https://www.airbnb.ae/rooms/"+k.id)}" target="_blank" rel="noopener">${k.img?`<img src="data/${k.img}" alt="${k.name}" loading="lazy">`:""}<span class="cb"><b>${k.name}</b><span>${k.beds} · ★ ${k.rating}</span><span class="cp">${aed(k.night)} <small>a night (7-night stay)</small></span></span></a>`).join("");
    $("#cmp-note").innerHTML=`Real listings on airbnb.ae for ${D.compsWeek}, read ${D.ratesDate}. The rate this report uses for that week is the <b>top 75%</b> of all ${D.compsN} ${D.rateSetShort||"Yas apartments that sleep 8"}: <b>${aed(D.compsP75)}</b> a night, ${D.compsWhy||"so a new, well-finished 2BR + maid sits with the better-rated listings above, not the cheapest."}`;}}
  {const bt=$("#t52-more");if(bt&&!bt.dataset.on){bt.dataset.on=1;const set=o=>{$("#t52").classList.toggle("short",o);$("#t52-fade").hidden=!o;$("#t52-lessrow").hidden=o;bt.setAttribute("aria-expanded",String(!o))};bt.onclick=()=>set(false);$("#t52-less").onclick=()=>{set(true);$("#t52").scrollIntoView({block:"nearest"})}}}
  $("#t52").innerHTML=`<thead><tr><th>Week (7 nights)</th><th>Apartments read</th><th>Top 75% (used)</th></tr></thead><tbody>${rate52.map(w=>`<tr><td>${dlab(w.w)} – ${dlab(new Date(Date.parse(w.w)+7*864e5).toISOString().slice(0,10))}${w.ev?` <span class="pill ok">${w.ev}</span>`:""}</td><td>${w.n}</td><td><b>${aed(w.r)}</b></td></tr>`).join("")}</tbody>`;
  if(D.weeks16&&D.weeks16.length){const W16=D.weeks16,ws=k=>W16.reduce((a,w)=>a+w[k]*w.wt,0)/52;$("#t16-note").innerHTML=`A 16-week check (sample weeks, all homes sleeping ${D.sleeps||8}, villas included) averages ${aed(ws("sheet"))}; re-read with apartments only it averages ${aed(ws("apt"))}, close to this 52-week ${aed(RATE0)}.`;}
  /* 4 · money in */
  const rows=[["Price",aed(B.P)],[`Registration fee (${DUBAI?"DLD 4%":"Dari / ADREC 2%"})`,aed(B.reg)],[mode==="ready"?(DUBAI?"Trustee + title deed":"Dari / admin fees"):(DUBAI?"Oqood + admin":"Dari / admin fees"),aed(B.adm)],["Agency fee 2% + VAT"+(mode==="ready"?"":" (none: bought from the developer)"),aed(B.agency)],["Furniture & holiday-home setup",aed(B.furn)]];
  if(B.loan)rows.push(["Bank loan",`− ${aed(B.loan)}`],["Mortgage fees (registration, processing 1% + VAT, valuation)",aed(B.mfee)]);
  $("#t-buy").innerHTML=`<thead><tr><th>Purchase costs</th><th>AED</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}<tr><td><b>Total cash you put in</b></td><td><b>${aed(B.cash)}</b></td></tr>${mode!=="ready"?`<tr><td class="k">Cash needed until handover</td><td>${aed(B.untilHO)}</td></tr>`:""}</tbody>`;
  const pl=plan(mode);$("#t-plan").parentElement.hidden=!pl;
  if(pl)$("#t-plan").innerHTML=`<thead><tr><th>Payment plan${mode==="phpp"?" (illustrative)":""}</th><th>When</th><th>%</th><th>AED</th></tr></thead><tbody>${pl.map(x=>`<tr><td>${x.l}</td><td>${x.d||""}</td><td>${pct(x.p,0)}</td><td>${aed(x.p*B.P)}</td></tr>`).join("")}</tbody>`;
  $("#phpp-cards").hidden=mode!=="phpp";
  if(mode==="phpp"){const cov=H.noi/B.phpa,oop=Math.max(0,B.phpa-H.noi*(1-st.vm/((D.phppYears||2)*12)));
    $("#phpp-cards").innerHTML=[["Instalments after handover",aed(B.phpa)+" a year",`${pct(B.after,0)} of the price over ${D.phppYears||2} years`],["Airbnb covers",pct(cov,0),`${HL(st)} net ${aed(H.noi)} a year vs the instalments`],["From your pocket",aed(oop)+" a year",st.vm?`with the first ${st.vm} month${st.vm>1?"s":""} empty`:"tenant from the first month after handover"]].map(([q,f,a])=>`<div class="check ${q==="Airbnb covers"?(cov>=1?"good":"ok"):""}"><span class="q">${q}</span><span class="fig">${f}</span><span class="a">${a}</span></div>`).join("");
    $("#vac-out").textContent=st.vm?`${st.vm} month${st.vm>1?"s":""} with no income: setup, permit, first bookings`:"No empty months";}
  $("#money-note").textContent=mode==="phpp"?"Post-handover yield = net income ÷ (cash put in − Airbnb income during the post-handover plan). The plan is illustrative: replace it with the developer's.":mode==="offplan"?`Off-plan loan = the smaller of the handover payment (${pct(B.ho,0)}) and the bank limit, as in your Off-plan report.`:"Ready: the bank lends on the full price up to your limit; agency fee 2% + VAT on a resale.";
  /* 5 · income & costs */
  const ir=[["Nightly rate","r",1],["Nights booked","n",0],["Gross income","gross",1],[`Airbnb fee (${pct(D.airbnbFee)})`,"fee",-1],[DUBAI?`Tourism Dirham (${D.beds} × AED ${D.detClass==="Deluxe"?15:10} × nights)`:`Tourism fee to DCT (${pct(D.tourismPct,0)})`,"tour",-1],["Income after Airbnb + tourism fee","rev",1],[`Service charge (${D.scPsf}/sqft + 5% VAT)`,"sc",-1],["Utilities (electricity, chiller, internet)","util",-1],["Contents & holiday-home insurance","ins",-1],[`Management (${st.mg}%)`,"mg",-1],[`Maintenance & consumables (${st.mt}%)`,"mt",-1],["Net income","noi",1],["Mortgage payments","mp",-1],["Net after mortgage","net",1]];
  const O=hk==="Upside"?M:U,OL=hk==="Upside"?"Market (today)":"Upside";$("#t-inc").innerHTML=`<thead><tr><th>Per year</th><th>${HL(st)}</th><th>${OL}</th></tr></thead><tbody>${ir.filter(x=>!(x[1]==="mp"&&!H.mp)&&!(x[1]==="net"&&!H.mp)).map(([l,k,s])=>`<tr${k==="noi"||k==="net"||k==="rev"?' class="tot"':""}><td>${k==="noi"||k==="net"?"<b>"+l+"</b>":l}</td>${[H,O].map(R=>`<td>${k==="n"?fmt(R.n):(s<0&&R[k]?"− ":"")+aed(R[k])}</td>`).join("")}</tr>`).join("")}<tr><td><b>Net yield on your cash</b></td><td><b>${pct(H.ny)}</b></td><td><b>${pct(O.ny)}</b></td></tr><tr><td class="k">Net return on price</td><td>${pct(H.nrp)}</td><td>${pct(O.nrp)}</td></tr></tbody>`;
  $("#costs-note").innerHTML=D.costNotes;
  /* 6 · mortgage */
  $("#mort").hidden=mode==="phpp"||!B.loan;
  if(B.loan){$("#mort-sub").textContent=`${st.mort} · ${RES.find(x=>x[0]===st.res)[1]} · bank limit ${pct(B.L,0)}`;
    $("#t-mort").innerHTML=`<tbody><tr><td>Loan</td><td>${aed(B.loan)}</td></tr><tr><td>Rate · term</td><td>${pct(D.rate,2)} · ${D.term} years</td></tr><tr><td>Monthly instalment</td><td>${aed(B.emi)}</td></tr><tr><td>Life insurance (0.0171% of the loan a month)</td><td>${aed(B.life)}</td></tr><tr><td>Home insurance for the bank (0.01% of the price a month)</td><td>${aed(B.home)}</td></tr><tr><td><b>Mortgage + insurance a year</b></td><td><b>${aed(B.mpy)}</b></td></tr></tbody>`;
    $("#mort-note").textContent=D.mortNote||"";}
  /* 7 · long term */
  const ltNet=D.ltRent*(1-.05)-H.sc-H.ins-(mode==="phpp"?0:B.mpy),ltY=ltNet/(B.cash-B.furn),win=H.ny>ltY;
  $("#lt-cards").innerHTML=`<div class="check ${!win?"good":""}"><span class="q">Long term (yearly tenant)</span><span class="fig">${pct(ltY)}</span><span class="a">${aed(D.ltRent)} rent − 5% management − service charge − insurance${mode!=="phpp"&&B.mpy?" − mortgage":""} = <b>${aed(ltNet)}</b> a year, on cash without furniture</span></div><div class="check ${win?"good":""}"><span class="q">Airbnb (${HL(st)})</span><span class="fig">${pct(H.ny)}</span><span class="a">net <b>${aed(H.net)}</b> a year · ${win?"<b>+"+aed(H.net-ltNet)+"</b> a year more than long term":"<b>"+aed(ltNet-H.net)+"</b> a year less than long term"}</span></div>`;
  $("#lt-note").innerHTML=D.ltSrc;const vlt=$("#v-lt");if(vlt)vlt.textContent=pct(ltY)+".";
  /* 8 · equity release */
  const eqy=mode==="ready"?5:0,EY=(mode==="ready"?0:D.yrsToHO)+(mode==="phpp"?(D.phppYears||2):0)+eqy,val=B.P*Math.pow(1+D.eqGrowth,EY);
  const rr=D.rate/12,nn=eqy*12,owed=B.loan?Math.max(0,B.loan*Math.pow(1+rr,nn)-B.emi*(Math.pow(1+rr,nn)-1)/rr):0;
  const L1=ltv("1st mortgage",st.res,val),L2=ltv("2nd mortgage",st.res,val),gross=Math.max(0,L1*val-owed),fees=gross?3150+.01*gross*1.05+(DUBAI?.0025*gross+290:.001*gross+450*1.05):0,cashOut=Math.max(0,gross-fees),newPay=gross?pmt(rr,300,gross)*12+.000171*gross*12:0,next=cashOut/((1-L2)+.065);
  $("#t-eq").innerHTML=`<tbody><tr><td>When</td><td>${mode==="ready"?"5 years after you buy":mode==="offplan"?"at handover ("+D.handover+")":"when the post-handover plan ends"}</td></tr><tr><td>Value then (${pct(D.eqGrowth,0)} a year growth)</td><td>${aed(val)}</td></tr><tr><td>Loan still owed then</td><td>${aed(owed)}</td></tr><tr><td>Bank limit (${pct(L1,0)}) minus loan owed</td><td>${aed(gross)}</td></tr><tr><td>Fees for the new loan</td><td>− ${aed(fees)}</td></tr><tr><td><b>Cash you could take out</b></td><td><b>${aed(cashOut)}</b></td></tr><tr><td>New loan payment a year (25 years + life insurance)</td><td>${aed(newPay)}</td></tr><tr><td>Airbnb net a year after all loan payments (${HL(st)})</td><td>${aed(H.net-newPay)}</td></tr><tr><td><b>Next property you could buy with it (up to)</b></td><td><b>${aed(next)}</b></td></tr></tbody>`;
  $("#eq-note").textContent="Cash ÷ (2nd-mortgage down payment + ~6.5% purchase fees). Check with the bank first: its own valuation, cash-out limits, and that all loan payments stay under 50% of your income.";
  /* 9 · steps */
  const step=(i,h,lines,ans)=>`<div class="step card"><h3><span class="i">${i}</span>${h}</h3><div class="calc">${lines.map(([f,b,r,t])=>`<div class="f${t?" tot":""}"><b>${b}</b>${f}</div><div class="r${t?" tot":""}">${r}</div>`).join("")}</div>${ans?`<div class="answer"><span>${ans[0]}</span><strong>${ans[1]}</strong></div>`:""}</div>`;
  $("#steps").innerHTML=[
   step("01","Nights and income",[[`${Math.round(st.nmo)} nights a month × 12 ÷ 365`,"Occupancy",pct(H.occ,0)],[`364 × ${pct(H.occ)}`,"Nights booked",fmt(H.n)],[`${fmt(H.r)} × ${H.n}`,"Gross income",aed(H.gross)]],["Gross",aed(H.gross)]),
   step("02","Fees taken from the guest price",[[`${aed(H.gross)} × ${pct(D.airbnbFee)}`,"Airbnb fee","− "+aed(H.fee)],[DUBAI?`${D.beds} × ${D.detClass==="Deluxe"?15:10} × ${H.n}`:`${aed(H.gross)} × ${pct(D.tourismPct,0)}`,DUBAI?"Tourism Dirham (DET)":"Tourism fee (DCT)","− "+aed(H.tour)],["gross − fees","Income left",aed(H.rev),1]],["Income",aed(H.rev)]),
   step("03","Running costs",[[`${fmt(D.size)} sqft × ${D.scPsf} × 1.05 VAT`,"Service charge","− "+aed(H.sc)],["","Utilities + insurance","− "+aed(H.util+H.ins)],[`${aed(H.rev)} × ${st.mg}%`,"Management","− "+aed(H.mg)],[`${aed(H.rev)} × ${st.mt}%`,"Maintenance","− "+aed(H.mt)],["income − costs","Net income",aed(H.noi),1]],["Net income",aed(H.noi)]),
   step("04","Cash you put in",[["price − loan","Your part of the price",aed(B.P-B.loan)],["registration + admin + agency","Fees",aed(B.reg+B.adm+B.agency)],["furniture + mortgage fees","Setup",aed(B.furn+B.mfee)],["","Total cash",aed(B.cash),1]],["Cash",aed(B.cash)]),
   step("05","Net yield on your cash",mode==="phpp"?[[`${aed(H.noi)} × ${((D.phppYears||2)*12-st.vm)}/12`,"Airbnb income during the plan",aed(H.noi*((D.phppYears||2)*12-st.vm)/12)],["cash − that income","Cash really from you",aed(B.cash-H.noi*((D.phppYears||2)*12-st.vm)/12)],["net income ÷ that cash","Net yield",pct(H.ny),1]]:[[`${aed(H.noi)} − ${aed(H.mp)}`,"Net after mortgage",aed(H.net)],[`${aed(H.net)} ÷ ${aed(B.cash)}`,"Net yield on cash",pct(H.ny),1]],[HL(st),pct(H.ny)])
  ].join("");
  $("#sources").innerHTML=D.sources.map(s=>`<li>${s}</li>`).join("");
  /* number the sections that are shown (1, 2, 3 …) and hide menu links to hidden ones */
  let N=0;document.querySelectorAll("section > h2 .secn").forEach(n=>{n.textContent=n.closest("section").hidden?"":(++N)+" · "});
  document.querySelectorAll(".toc a").forEach(a=>{const e=document.querySelector(a.getAttribute("href"));a.hidden=!!(e&&e.hidden)});
}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-mode],[data-mort],[data-res],#rec-btn");if(!b)return;
  if(b.id==="rec-btn")S=DEF();else{if(b.dataset.mode)S.mode=b.dataset.mode;if(b.dataset.mort)S.mort=b.dataset.mort;if(b.dataset.res)S.res=b.dataset.res}render()});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="up"){S.up=+e.target.value;render()}});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="occ"){S.nmo=+e.target.value;render()}});
[["#rate-n","rate"],["#mg-n","mg"],["#mt-n","mt"],["#vac-n","vm"],["#vac","vm"]].forEach(([id,k])=>document.addEventListener("input",e=>{if(e.target&&e.target.matches&&e.target.matches(id)){const v=parseFloat(e.target.value);if(!isNaN(v)){S[k]=v;render()}}}));
/* Distressed deal test (owner resales only, same rule as the Ready / Off-plan reports):
   distressed when BOTH 7%+ ROI and 10%+ below this project's own sales, or 15%+ below on price alone (12–15% = almost);
   9%+ ROI without the price gap = high-yield deal. ROI = the Airbnb net yield on your cash at your current picks. */
function renderDist(){const sec=$("#dist"),X=D.distress;if(!sec)return;
  if(!X||D.market==="primary"){sec.hidden=true;return}sec.hidden=false;
  const st=S,B=buy(st),H=inc(st,st.nmo*12/365,1+st.up/100,B),unit=D.price/D.size,up=X.psf/unit-1,ob=(v,y,a)=>v>=y?"good":v>=a?"ok":"bad",ow=c=>c==="good"?"Yes":c==="ok"?"Almost achieved":"No";
  const o1=ob(H.ny,.07,.06),o2=ob(up,.10,.07);
  const DT=o1==="good"&&o2==="good"?["good","Yes · both objectives met"]:up>=.15?["good","Yes · on price alone, 15%+ below the project's sales"]:up>=.12?["ok","Almost · "+pct(up,1)+" below, just under the 15% price-alone level"]:H.ny>=.09?["hy","High-yield deal, not distressed"]:(o1!=="bad"&&o2!=="bad")?["ok","Almost · not both objectives met"]:["bad","No · "+[o1!=="good"?"under 7% ROI":"",o2!=="good"?"under 10% below market":""].filter(Boolean).join(", ")];
  const card=(c,q,f,a)=>`<div class="check ${c==="hy"?"ok":c}"><div class="chead"><div class="ic">${c==="good"?"✓":c==="bad"?"✕":"~"}</div><div class="q">${q}</div></div><div class="fig">${f}</div><div class="a">${a}</div></div>`;
  $("#dist-checks").innerHTML=[
   card(o1,"Objective of 7% ROI achieved?",`${ow(o1)} · ${pct(H.ny)}`,`Airbnb net income ${aed(H.net)} a year ÷ your cash ${aed(B.cash)} (${HL(st)}, ${MODES.find(x=>x[0]===st.mode)[1]}${st.mode!=="phpp"&&st.mort!=="No"?", "+st.mort:""}).`),
   card(o2,"Objective of 10% below market achieved?",`${ow(o2)} · ${up>=0?"":"−"}${pct(Math.abs(up))} ${up>=0?"below":"above"}`,`${X.name||D.project} sold for a median <b>${fmt(X.psf)}</b> AED/sqft (${X.n} sales, ${X.period}, ${X.src}); you pay <b>${fmt(unit)}</b> AED/sqft.`),
   card(DT[0],"Distressed deal?",DT[1],"Yes when both objectives are met (7%+ ROI and 10%+ below market), or on price alone when it is 15%+ below the project's own sales (12–15% = almost). 9%+ ROI without the price gap = a high-yield deal, not a distressed one.")
  ].join("");
  $("#dist-note").innerHTML=X.note||"";
}
window.__rd=render;
render();
