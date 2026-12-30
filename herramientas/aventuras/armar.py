#!/usr/bin/env python3
"""Arma datos-aventuras.js con los cuentos de esta carpeta (c*.py). Cada cuento tiene sus textos, sus escenas y sus preguntas.

  armar.py                  escribe datos-aventuras.js en la carpeta de la app
  armar.py ver [id …]       toma foto de las escenas de esos cuentos y dice dónde la dejó (necesita playwright y Chrome)

Para agregar una aventura: copia un c*.py, cámbiale PREF (dos o tres letras que ningún otro cuento use), el id, el tema,
los textos y las escenas; corre «armar.py ver id» hasta que se vea bien y luego «armar.py». El color del tema va en cuento.html."""
import glob, importlib, json, os, re, sys, tempfile
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); sys.path.insert(0, AQUI)
ORDEN = ['arcoiris', 'perdidas', 'reyes', 'volcan', 'tesoro', 'en-dragon', 'en-train']   # así salen en el estante; los que no estén aquí van al principio
import base
for f in sorted(glob.glob(os.path.join(AQUI, 'c[0-9]*_*.py'))): importlib.import_module(os.path.basename(f)[:-3])
LISTA = sorted(base.CUENTOS, key=lambda c: ORDEN.index(c['id']) if c['id'] in ORDEN else -1)

def cinta(t):
    assert '`' not in t and '${' not in t and '\\' not in t, t[:80]; return '`' + t + '`'
def escribe():
    o = ['/* datos-aventuras.js: aventuras de 8 páginas para Cuentos. No se edita a mano: lo escribe herramientas/aventuras/armar.py\n'
         '   a partir de los cuentos que están en esa carpeta. «piezas» son dibujos que se repiten; cada escena los llama con <use>. */\n'
         'window.AVENTURAS = {\npiezas: ' + cinta(base.defs_piezas()) + ',\nlista: [']
    for c in LISTA:
        campos = {k: c[k] for k in ('id', 'lang', 'tema', 'aventura', 'seccion', 'eyebrow', 'titulo', 'tituloPlano') if k in c}
        o.append('{ ' + ', '.join(f'{k}: {json.dumps(x, ensure_ascii=False)}' for k, x in campos.items()) + ',\nportada: ' + cinta(c['portada']) + ',\npaginas: [')
        o += ['{ titulo: ' + json.dumps(p['titulo'], ensure_ascii=False) + ', facil: ' + json.dumps(p['facil'], ensure_ascii=False) + ',\n  texto: ' + cinta(p['texto'].replace('\n', '')) + ',\n  svg: ' + cinta(p['svg']) + ' },' for p in c['paginas']]
        o.append('],\npreguntas: ' + json.dumps(c['preguntas'], ensure_ascii=False) + ',\nporque: ' + json.dumps(base.PORQUE[c['id']], ensure_ascii=False) + ' },')
    t = '\n'.join(o) + '\n] };\n'
    ids = re.findall(r' id="([^"]+)"', t); assert len(ids) == len(set(ids)), 'hay ids repetidos: revisa PREF'
    falta = {u for u in re.findall(r'(?:href="#|url\(#)(av-[^")]+|[a-z]{3}\d+)', t)} - set(ids); assert not falta, falta
    open(os.path.join(RAIZ, 'datos-aventuras.js'), 'w', encoding='utf-8').write(t); print(f'datos-aventuras.js: {len(LISTA)} aventuras, {len(t.encode()) / 1024:.0f} KB')
def ver(ids):
    from playwright.sync_api import sync_playwright
    s = open(os.path.join(RAIZ, 'datos-cuentos.js'), encoding='utf-8').read(); i = s.index('window.CUENTOS = ') + 17; spr = json.loads(s[i:s.rindex('};') + 1])['sprites']
    h = '<!DOCTYPE html><meta charset="utf-8"><base href="file://' + RAIZ + '/"><style>body{margin:0;background:#ccc;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px}svg{width:100%;height:auto;display:block}.rotulo{font-family:"Baloo 2","Trebuchet MS",sans-serif;font-weight:800}</style><div style="position:absolute">' + spr + '<svg width="0" height="0"><defs>' + base.defs_piezas() + '</defs></svg></div>'
    h += ''.join(''.join(p['svg'] for p in c['paginas']) + c['portada'] for c in LISTA if not ids or c['id'] in ids); T = tempfile.gettempdir(); f = os.path.join(T, 'vista.html'); open(f, 'w', encoding='utf-8').write(h)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=next((x for x in ('/usr/bin/google-chrome', '/usr/bin/chromium') if os.path.exists(x)), None), args=['--no-sandbox']); pg = b.new_page(viewport={'width': 1650, 'height': 700}); pg.goto('file://' + f); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(T, 'vista.png'), full_page=True); b.close()
    os.remove(f); print(os.path.join(T, 'vista.png'))
if __name__ == '__main__': ver(sys.argv[2:]) if sys.argv[1:2] == ['ver'] else escribe()
