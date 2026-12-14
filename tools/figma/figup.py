"""POST captured screenshots to Figma upload URLs.

usage: python3 figup.py MAP.json CAPDIR URLS.json
  MAP.json  the `map` object returned by figbuild2.js ({"14|01|light": "12:34", ...})
  CAPDIR    out/figcap2 (holds manifest-light.json, manifest-dark.json and the PNGs)
  URLS.json [[targetNodeId, submitUrl], ...] copied from the upload_assets result
"""
import json, os, ssl, sys, urllib.request, concurrent.futures as cf
mp, capdir, urls = sys.argv[1:4]
files = {}
for th in ('light', 'dark'):
    for e in json.load(open(os.path.join(capdir, f'manifest-{th}.json'))):
        files[(e['flow'][:2], e['id'], th)] = os.path.join(capdir, e['file'])
node2file = {v: files[tuple(k.split('|'))] for k, v in json.load(open(mp)).items()}
ca = '/root/.ccr/ca-bundle.crt'
ctx = ssl.create_default_context(cafile=ca) if os.path.exists(ca) else ssl.create_default_context()
def up(pair):
    node, url = pair
    req = urllib.request.Request(url, data=open(node2file[node], 'rb').read(), method='POST', headers={'Content-Type': 'image/png'})
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=120) as r:
            return node, r.status, r.read(200).decode()
    except Exception as e:
        return node, 'ERR', str(e)[:200]
with cf.ThreadPoolExecutor(8) as ex:
    res = list(ex.map(up, json.load(open(urls))))
bad = [r for r in res if r[1] != 200]
print('ok', len(res) - len(bad), 'bad', len(bad))
for b in bad[:5]: print(b)
