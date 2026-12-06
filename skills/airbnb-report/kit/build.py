# The Ultimate Real Estate Calculator — Airbnb Report · © 2026 Abdulla Alzarooni. All rights reserved.
# Licensed under the The Ultimate Real Estate Calculator License (see LICENSE). Keep this notice.
"""Build a property report:  python3 build.py data/<name>.js   ->  <name>.html (+ <name>.files.txt)

template/report-template.html  layout + maths (do not edit per property)
config/agent.js                YOUR details: name, company, BRN, WhatsApp, socials (fill once)
brand/                         optional: logo-dark.png, logo-light.png (transparent PNG), agent.webp|jpg|png (square photo)
data/<name>.js                 one property's data (start from data/example-yas-2br-maid.js)
"""
import sys, pathlib, base64, re, html as H

here = pathlib.Path(__file__).parent
data = pathlib.Path(sys.argv[1])
tpl = (here / "template" / "report-template.html").read_text()
assert tpl.count("/*@@DATA@@*/") == 1
src = data.read_text().rstrip("\n")

# agent details come from config/agent.js unless the data file defines its own AGENT
if "const AGENT" not in src:
    agent_file = here / "config" / "agent.js"
    src += "\n" + (agent_file.read_text() if agent_file.exists()
                   else 'const AGENT={name:"",company:"",whatsapp:"",brn:"",formulas:"",socials:{}};')

MIME = {"webp": "image/webp", "png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg"}
def brand(*names):
    """Inline the first brand image that exists; empty string hides the <img>."""
    for n in names:
        p = here / "brand" / n
        if p.exists():
            return f"data:{MIME[p.suffix[1:].lower()]};base64," + base64.b64encode(p.read_bytes()).decode()
    return ""

title = (re.search(r'\btitle:"([^"]+)"', src) or re.search(r'project:"([^"]+)"', src)).group(1)
pdf = (re.search(r'pdf:"([^"]+)"', src) or [None, ""])[1]
html = (tpl.replace("/*@@DATA@@*/", src)
        .replace("@@LOGO_DARK@@", brand("logo-dark.png"))
        .replace("@@LOGO_LIGHT@@", brand("logo-light.png"))
        .replace("@@AVATAR@@", brand("agent.webp", "agent.jpg", "agent.jpeg", "agent.png"))
        .replace("@@TITLE@@", title)
        .replace("@@PDF@@", pdf))

# photos are linked as files next to the page (data/...), so the page stays light
m = re.search(r'heroImgs:\[(.*?)\]\],', src, re.S)
pairs = re.findall(r'\[\s*"([^"]+)"\s*,\s*"([^"]*)"\s*\]', m.group(1) + "]") if m else []
slides = "".join(
    f'<img class="gslide" src="data/{f}" alt="{H.escape(c)}" data-cap="{H.escape(c)}"'
    + (' loading="lazy"' if i else ' fetchpriority="high"') + '>'
    for i, (f, c) in enumerate(pairs))
html = html.replace("@@HERO_SLIDES@@", slides)


# interactive area map (optional): the data file names a folder under data/ that holds infra-layers.json + img/
mi = re.search(r'\b"?infra"?:\s*"([^"]+)"', src)
map_files = []
if mi:
    mdir = here / "data" / mi.group(1); pre = "data/" + mi.group(1)
    lj = (mdir / "infra-layers.json").read_text()
    lj = lj.replace('"img/', '"' + pre + '/img/').replace('data-img=\\"img/', 'data-img=\\"' + pre + '/img/')
    base = pre + "/img/base.webp" if (mdir / "img" / "base.webp").exists() else ""   # no satellite photo = Street map only
    tools = here / "tools" / "infra-map"
    inject = ("<style>" + (tools / "infra-map.css").read_text() + "</style><script>" + (tools / "infra-map.js").read_text()
              + '\n(function(){const M=' + lj + ';M.embed=true;const b=document.getElementById("imap-block");if(!b)return;b.hidden=false;'
              + 'const h=document.querySelector(".imap-h span");if(h)h.textContent=M.project||"";initInfraMap(document.getElementById("imap"),M,"' + base + '");})();</script>')
    html = html.replace("</body>", inject + "</body>") if "</body>" in html else html.rstrip("\n") + "\n" + inject + "\n"
    map_files = sorted(set(re.findall(re.escape(pre) + r'/img/[A-Za-z0-9._/-]+\.(?:webp|jpg|png)', lj)) | ({base} if base else set()))
    missing = [p for p in map_files if not (here / p).exists()]
    assert not missing, ("map images missing", missing[:5])

out = here / (data.stem + ".html")
out.write_text(html)
extra = re.findall(r'\b"?sat"?:\s*"([^"]+)"', src)   # view-map satellite image (tools/satview.py)
extra += re.findall(r'"?\bimg"?\s*:\s*"([^"]+)"', src)   # developer section photos
(here / (data.stem + ".files.txt")).write_text("\n".join(["data/" + f for f in [p for p, _ in pairs] + extra] + map_files))
print("built", out.name)
