"""Build the offline HTML and Mermaid/SVG overview from model.json. Python standard library."""
import json, base64, html, textwrap
from pathlib import Path
root=Path(__file__).parent
model=json.loads((root/'model.json').read_text())
assert len({f['id'] for f in model['functions']})==16
text=(root/'template.html').read_text().replace('__CONCEPT__','data:image/png;base64,'+base64.b64encode((root/'packaging-concept.png').read_bytes()).decode())
assert text.count('__MODEL__')==1
(root/'index.html').write_text(text.replace('__MODEL__',json.dumps(model,ensure_ascii=False).replace('<','\\u003c')))
g=model['overview']
def clean(s):
 return str(s).replace('"',' ').replace('\n',' ').replace('\r',' ').replace('<','').replace('>','')
source='flowchart TD\n'+'\n'.join(f'    {n["id"]}["{clean(n["title"])} — {clean(n["detail"])}"]' for n in g['nodes'])+'\n'+'\n'.join(f'    {e["a"]} '+('-.->' if e.get('kind')=='control' else '<-->' if e.get('kind')=='bidirectional' else '-->')+f' {e["b"]}' for e in g['edges'])+'\n'
(root/'SpaceLab_EPS_Overview.mmd').write_text(source)
(root/'SpaceLab_EPS_Overview.md').write_text('# SpaceLab EPS — working overview\n\n450 Wh nominal team target. Spectrometer, thermal demand and recharge requirements TBD. COTS prototype; no space-grade requirement. Solid arrows: power. Dashed arrows: representative monitoring/control. Battery block does not imply a separate enclosure.\n\n```mermaid\n'+source+'```\n')
e=html.escape
s=['<svg xmlns="http://www.w3.org/2000/svg" width="1220" height="1250" viewBox="0 0 1220 1250"><rect width="1220" height="1250" fill="#fbfdfe"/><style>text{font-family:Arial,sans-serif;fill:#172e43}.title{font-size:17px;font-weight:bold}.sub{font-size:14px;fill:#52697b}.ref{font-size:12px;fill:#087d79}</style><text x="45" y="44" font-size="26" font-weight="bold">SpaceLab EPS · from sunlight to science</text><text x="45" y="73" class="sub">450 Wh nominal team target · COTS prototype · Draft 0.4 · 7 December 2026</text><g transform="translate(0 100)"><defs>']
for i,c in [('ovPower','#11817c'),('ovControl','#8065b2')]:s.append(f'<marker id="{i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="{c}"/></marker>')
s.append('</defs>')
for edge in g['edges']:
 ctrl=edge.get('kind')=='control';color='#8065b2' if ctrl else '#11817c';mark='ovControl' if ctrl else 'ovPower';extra=' stroke-dasharray="7 6"' if ctrl else ''
 if edge.get('kind')=='bidirectional':extra+=' marker-start="url(#ovPower)"'
 s.append(f'<path d="{e(edge["path"])}" fill="none" stroke="{color}" stroke-width="{2 if ctrl else 3}" marker-end="url(#{mark})"{extra}/>')
for n in g['nodes']:
 fill='#fff5df' if n['id']=='BAT' else '#f1edfa' if n['id']=='SPEC' else '#fff'
 s.append(f'<g transform="translate({n["x"]} {n["y"]})"><rect width="300" height="100" rx="10" fill="{fill}" stroke="#b9cbd5"/><text x="16" y="25" class="ref">{e(n["function"])}</text><text x="16" y="50" class="title">{e(n["title"])}</text>')
 for i,line in enumerate(textwrap.wrap(n['detail'],37)[:2]):s.append(f'<text x="16" y="{73+i*17}" class="sub">{e(line)}</text>')
 s.append('</g>')
s.append('</g><text x="45" y="1220" class="sub">Solid: power · Dashed: control / sensing · Functional topology; packaging and exact circuit interfaces remain open.</text></svg>')
(root/'SpaceLab_EPS_Overview.svg').write_text(''.join(s))
print('Built HTML, Mermaid, Markdown and SVG from shared model')
