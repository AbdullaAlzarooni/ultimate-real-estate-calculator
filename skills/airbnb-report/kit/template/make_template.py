# Builds template/report-template.html for the Airbnb Report from the Off-plan Report's design
# (head, CSS, theme switch, photo gallery, live PDF, footer) + the Airbnb parts in template/parts/.
# Re-run after editing parts/*. © 2026 Abdulla Alzarooni.
import pathlib, re
here = pathlib.Path(__file__).parent
cands = [here.parent.parent / "Off-plan Reports" / "template" / "report-template.html",   # your working folders
         here.parent.parent.parent / "offplan-report" / "kit" / "template" / "report-template.html"]   # this repo
op = next(p for p in cands if p.exists()).read_text().split("\n")
L = lambda a, b: "\n".join(op[a - 1:b])            # 1-based inclusive line range of the Off-plan template
find = lambda s: next(i + 1 for i, l in enumerate(op) if s in l)

head = L(1, find("</style>") - 1)
head = head.replace("Off-plan Report v1.4.0", "Airbnb Report v1.0.0")
css_extra = """
.ab-cases{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.checks.ab3{grid-template-columns:repeat(3,minmax(0,1fr))}.checks.ab2{grid-template-columns:repeat(2,minmax(0,1fr))}
.ab-up p{max-width:none}.ab-chart{overflow-x:auto}
.ab-sl{gap:14px}.ab-sl .sl{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--muted)}
.occsl input[type=range]{width:200px;accent-color:var(--accent)}.occsl b{color:var(--ink);font-weight:600;min-width:170px}
.cmp{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}.cmpc{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--surface);color:var(--ink);text-decoration:none}.cmpc img{width:100%;aspect-ratio:3/2;object-fit:cover;display:block}.cmpc .cb{display:flex;flex-direction:column;gap:3px;padding:10px 12px;font-size:13px;color:var(--muted)}.cmpc .cb b{color:var(--ink);font:600 13.5px var(--f-display)}.cmpc .cp{color:var(--ink);font-weight:600}.cmpc .cp small{font-weight:400;color:var(--muted)}
.vac{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--muted)}.vac input[type=range]{width:180px}
.seg-lab{font:600 12px var(--f-display);color:var(--muted);align-self:center;min-width:64px}
.numin{width:84px;font:500 13px var(--f-body);padding:5px 8px;border:1px solid var(--line);border-radius:8px;background:var(--surface-2);color:var(--ink)}
#t52.short tbody tr:nth-child(n+9){display:none}.t52box{position:relative}.t52fade{position:absolute;left:1px;right:1px;bottom:1px;height:64px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;border-radius:0 0 12px 12px;background:linear-gradient(transparent,var(--surface) 75%);pointer-events:none}.t52pill{white-space:nowrap;pointer-events:auto;cursor:pointer;border:0;border-radius:999px;padding:7px 16px;background:var(--accent);color:#0b1a0f;font:700 13px var(--f-display);box-shadow:0 4px 14px rgba(0,0,0,.35)}.t52pill:hover{filter:brightness(1.08)}.t52less{display:flex;justify-content:center;margin-top:10px}
@media print{#t52.short tbody tr{display:table-row!important}.t52fade,.t52less{display:none!important}}
tr.tot td{font-weight:600;background:var(--surface-2)}
details.fold{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:10px 14px}details.fold summary{cursor:pointer;font:600 14px var(--f-display)}details.fold .fold-body{margin-top:10px}
.rlist{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:13.5px;color:var(--muted)}.rlist a{color:var(--accent)}
@media (max-width:860px){.ab-cases{grid-template-columns:repeat(2,minmax(0,1fr))}.checks.ab3,.checks.ab2{grid-template-columns:1fr}}
@media (max-width:480px){.ab-cases{grid-template-columns:1fr}}
"""
style_end = L(find("</style>"), find("</style>") + 2)   # </style> + blank + image-error script
theme = re.search(r'<span class="theme-sw".*?</script>', L(find('class="theme-sw"'), find('class="theme-sw"')), re.S).group(0)
body = (here / "parts" / "body.html").read_text().replace("@@THEME_SW@@", theme)
gallery = L(find('{const f=$("#hero-img")'), find('if(sl.length<2)f.classList'))
pdf = L(find("/* PDF: built in the browser"), find("/* brand icons") - 1).replace('if(/[?&]part=loc\\b/.test(location.search))', "")
pdf = pdf.replace("cuts[i+1]-cuts[g[0]]<=5200", "cuts[i+1]-cuts[g[0]]<=1300")   # one page per capture: big batches dropped content (found 22 Nov 2026)
assert "<=1300" in pdf
icons = L(find("/* brand icons"), find("const wa=AGENT.whatsapp"))
foot = L(find('$("#foot").innerHTML='), find('$("#foot").innerHTML=') + 2)
foot = re.sub(r"<p><b>Disclaimer:</b>.*?</p>", '<p><b>Disclaimer:</b> estimates based on Airbnb data read on ${D.ratesDate} (airbnb.ae listings and the Airbnb host page), the developer\'s price list, DCT / DET fee rules and Bayut rents. Airbnb rates, occupancy, fees and service charges change; future events (such as new attractions) may not happen when expected. Not financial advice. Confirm the holiday-home permit, building rules for short lets, fees and the payment plan before buying.</p>', foot, flags=re.S)
foot = re.sub(r"<p>Prepared \$\{D\.date\}.*?</p>", "<p>Prepared ${D.date} · ${AGENT.formulas||\"\"}</p>", foot, flags=re.S)
foot = foot.replace("Off-plan Report v1.6", "Airbnb Report v1.0")
app = (here / "parts" / "app.js").read_text()
# optional modules from the Off-plan template (24 Nov 2026): Supply & demand, Location (view map + area map + comfort notes)
full = "\n".join(op)
def cut(start, end, src=full):
    i = src.index(start); j = src.index(end, i) + len(end); return src[i:j]
sd_html = cut('<section id="sd">', '</section>').replace('<h2>3 · Supply &amp; demand', '<h2><span class="secn"></span>Supply &amp; demand')
loc_html = cut('<section id="comfort-sec">', '</section>').replace('<h2>7 · Location &amp; comfort', '<h2><span class="secn"></span>Location &amp; comfort')
assert '<span class="secn">' in sd_html and '<span class="secn">' in loc_html
body = body.replace("@@SD@@", sd_html).replace("@@LOC@@", loc_html)
sd_js = full[full.index('{const sd=D.sd,sec=$("#sd")'):full.index('{if(AD&&D.dev')]
vm_js = full[full.index('if(!window.__vmDirs)'):full.index('\n', full.index('if(!window.__vmDirs)'))] + "\n" + cut('{const vm=$("#viewmap");', 'else vm.hidden=true;}')
cf_line = full[full.index('$("#comfort").innerHTML=D.comfort'):full.index('\n', full.index('$("#comfort").innerHTML=D.comfort'))]
mods = ("/* ---- optional modules (copied from the Off-plan template by make_template.py) ---- */\n"
        + "if(D.comfort){" + cf_line + "}else{const c=$(\"#comfort\");if(c)c.hidden=true}\n" + vm_js + "\n" + sd_js
        + "\n{const L=$(\"#comfort-sec\");if(L&&!D.viewMap&&!D.comfort&&typeof INFRA_MAP==='undefined')L.hidden=true}\nif(window.__rd)window.__rd();\n")

out = "\n".join([head, css_extra, style_end, body, "<script>", "/*@@DATA@@*/", app, mods, gallery, pdf, icons, foot, "</script>", ""])
assert out.count("/*@@DATA@@*/") == 1
(here / "report-template.html").write_text(out)
print("template ok", len(out))
