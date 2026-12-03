"""Apartment Comparison Report · The Ultimate Real Estate Calculator · (c) 2026 Abdulla Alzarooni
usage: python3 build.py data/<name>.js   ->  <name>.html  (publish it with brand/ files and the PDF)"""
import sys, pathlib, re
p = pathlib.Path(__file__).parent; data = pathlib.Path(sys.argv[1])
t = (p / 'template' / 'report-template.html').read_text()
d = data.read_text(); title = re.search(r'title:"([^"]+)"', d).group(1)
t = (t.replace('/*__AGENT__*/', (p / 'config/agent.js').read_text()).replace('/*__DATA__*/', d)
      .replace('/*__ICO__*/', (p / 'icons.js').read_text()).replace('@@TITLE@@', title.replace('&', '&amp;')))
out = p / (data.stem + '.html'); out.write_text(t); print('built', out.name, len(t))
