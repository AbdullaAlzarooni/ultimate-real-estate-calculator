// Node check of an Airbnb report: runs the page script on a mock DOM, prints the 4 cases per mode,
// and (with --sheet) re-runs at the sheet's AED 1,873 to compare with Airbnb Form v3.2.
const fs=require("fs");const h=fs.readFileSync(process.argv[2],"utf8");
const css=h.split("<style>")[1].split("</style>")[0]; if(/const |\$\(/.test(css)) throw "css leak";
const js=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(x=>x.includes("const D="));
const els={},L=[];
const mkE=id=>({id,innerHTML:"",textContent:"",value:"",hidden:false,style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},setAttribute(){},getAttribute(){return null},removeAttribute(){},insertAdjacentHTML(){},closest(){return null},querySelector(s){return mk(id+" "+s)},querySelectorAll(){return []},parentElement:{hidden:false,style:{}},onclick:null});
const mk=id=>els[id]||(els[id]=mkE(id));
global.document={querySelector:s=>mk(s),querySelectorAll:()=>[],getElementById:i=>mk("#"+i),createElement:t=>mkE(t),addEventListener:(t,f)=>L.push([t,f]),body:mkE("body"),documentElement:mkE("html"),title:"",activeElement:null,scripts:[],styleSheets:[]};
global.window=global;global.location={href:"",hash:"",search:""};global.matchMedia=()=>({matches:false,addEventListener(){}});
eval(js+";globalThis.__T={S:()=>S,setS:o=>Object.assign(S,o),buy,cases,render,RATE0};");
const T=__T,txt=s=>s.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
const run=(label,o)=>{T.setS(o);T.render();const B=T.buy(T.S()),C=T.cases(T.S(),B);console.log(label.padEnd(34),C.map(c=>(c.R.ny*100).toFixed(1)+"%").join("  "),"| cash",Math.round(B.cash),"| loan",Math.round(B.loan),"| net",Math.round(C[0].R.net))};
console.log("year-round rate",T.RATE0,"| verdict:",txt(els["#verdict"].innerHTML).slice(0,150));
for(const mode of ["ready","offplan","phpp"])run(mode+" cash",{mode,mort:"No",res:"n",vm:0});
run("ready 1st mortgage resident",{mode:"ready",mort:"1st mortgage",res:"r"});run("offplan 1st mortgage national",{mode:"offplan",mort:"1st mortgage",res:"n"});
run("phpp 4 empty months",{mode:"phpp",mort:"No",vm:4});
if(process.argv.includes("--sheet")){console.log("--- at the sheet's AED 1,873 (v3.2: Ready 5.6/6.6/8.0/10.2 · Off-plan 5.7/6.8/8.1/10.4 · PH 6.4/7.8/9.7/13.2)");
 for(const mode of ["ready","offplan","phpp"])run(mode+" @1873",{mode,mort:"No",res:"n",vm:0,rate:1873});}
const empty=["#case-cards","#t52","#t-buy","#t-inc","#lt-cards","#t-eq","#steps","#sources"].filter(k=>!els[k]||!els[k].innerHTML);console.log("empty sections:",empty.length?empty:"none");
