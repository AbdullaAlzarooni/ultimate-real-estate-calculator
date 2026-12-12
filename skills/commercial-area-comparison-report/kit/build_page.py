"""Build the Commercial Area Comparison page from one data file.

Usage:
  python3 build_page.py <areas.json> <out.html> --agent "Real Estate with Your Name" --prices "Jun 2027" --supply "1 Jun 2027"

<areas.json> = a list of area rows (see references/data-format.md). The first row must be the Dubai
benchmark (type "Overall"). Ratios are worked out here from the counts, with the 20-unit minimum.
"""
import json, sys, argparse, os

HERE = os.path.dirname(os.path.abspath(__file__))
MIN_UNITS = 20


def num(v):
    return v if isinstance(v, (int, float)) and not isinstance(v, bool) else None


def fill(r):
    S, T, U, V = (num(r.get(k)) for k in ('resNow', 'comNow', 'resUp', 'comUp'))
    W = (S or 0) + (U or 0) if (S is not None or U is not None) else None
    X = (T or 0) + (V or 0) if (T is not None or V is not None) else None
    r['resTot'], r['comTot'] = W, X
    r['rcNow'] = S / T if S is not None and T else None
    r['rcTot'] = W / X if W is not None and X else None
    r['rate'] = r['rcTot'] / r['rcNow'] - 1 if r['rcNow'] and r['rcTot'] else None
    for p, rent, y in (('spsf', 'srent', 'syield'), ('opsf', 'orent', 'oyield')):
        r[y] = r[rent] * 12 / r[p] if num(r.get(rent)) and num(r.get(p)) else None
    if num(r.get('offB')) is not None:
        ob, oc, sb, sc = (num(r.get(k)) or 0 for k in ('offB', 'offC', 'shpB', 'shpC'))
        ratio = lambda h, d: h / d if (h is not None and d >= MIN_UNITS) else None
        r['rsNow'], r['rsAft'] = ratio(S, sb), ratio(W, sb + sc)
        r['roNow'], r['roAft'] = ratio(S, ob), ratio(W, ob + oc)
    r.setdefault('notes', {})
    return r


def main():
    a = argparse.ArgumentParser()
    a.add_argument('data'); a.add_argument('out')
    a.add_argument('--agent', default='Commercial Area Comparison')
    a.add_argument('--prices', required=True, help='month the Bayut prices/rents were read, e.g. "Jun 2027"')
    a.add_argument('--supply', required=True, help='date DXB supply was read, e.g. "1 Jun 2027"')
    o = a.parse_args()
    rows = [fill(r) for r in json.load(open(o.data))]
    assert rows and rows[0].get('type') == 'Overall', 'first row must be the Dubai benchmark (type "Overall")'
    t = open(os.path.join(HERE, 'template.html')).read()
    data = json.dumps(rows, ensure_ascii=False).replace('</', '<\\/')
    html = (t.replace('__ROWS__', data).replace('__AGENT__', o.agent)
             .replace('__PRICE_DATE__', o.prices).replace('__SUPPLY_DATE__', o.supply))
    open(o.out, 'w').write(html)
    print('saved', o.out, len(rows), 'rows')


if __name__ == '__main__':
    main()
