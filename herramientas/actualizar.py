#!/usr/bin/env python3
"""Actualiza los Juegos de Daniela en un solo paso. Se corre desde cualquier carpeta; trabaja sobre este repo.

  actualizar.py dibujo --foto F.jpg --video V.mp4 --titulo "…" --voz "…" [--fecha AAAA-MM-DD] [--segundo 13.7] [--portada x,y,lado]
        Agrega (o reemplaza) un dibujo en Mis dibujos: copia la foto tal cual y el video, saca cartel, miniatura y portada,
        lo pone al inicio de datos-galeria.js y pone al día la lista del modo sin conexión. --foto se puede repetir.
  actualizar.py lista
        Recalcula las huellas de sw.js. Hay que correrlo después de cambiar cualquier archivo a mano.
  actualizar.py traer CARPETA
        Copia sobre el repo los archivos del artefacto (index.html recupera su bloque sin conexión) y recalcula la lista.
  actualizar.py artefacto CARPETA [--vivo lista.json]
        Escribe en CARPETA los archivos como van en el artefacto. Con --vivo (la respuesta de list_files del artefacto)
        deja solo los que cambiaron y dice cuáles ya no están.
  actualizar.py revisar
        Busca archivos que falten, sobren o no coincidan, errores de sintaxis y datos de ubicación en las fotos.

Necesita python3 con Pillow y ffmpeg (solo para dibujo)."""
import argparse, datetime, hashlib, json, os, re, shutil, subprocess, sys, tempfile, unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
SOLO_REPO = {'sw.js', 'README.md', 'manifest.webmanifest', 'icono.svg', 'icono-180.png', 'icono-192.png', 'icono-512.png'}   # no van en el artefacto
SIN_GUARDAR = {'sw.js', 'README.md', 'LEEME.md', 'icono.svg'}                                                            # no hacen falta sin conexión
BLOQUE = re.compile(r'<!-- modo sin conexión: inicio -->.*?<!-- modo sin conexión: fin -->\n', re.S)
MAX_VIDEO = 6e6

def ruta(*p): return os.path.join(RAIZ, *p)
def lee(p): return open(p, encoding='utf-8').read()
def escribe(p, t):
    if os.path.exists(p) and lee(p) == t: return False
    open(p, 'w', encoding='utf-8').write(t); return True
def huella(p, n=64): return hashlib.sha256(open(p, 'rb').read()).hexdigest()[:n]
def sale(m): sys.exit('ERROR: ' + m)
def archivos(base=RAIZ, taller=False):
    """los archivos de la app; con taller=True también los de herramientas/"""
    r = []
    for d, ds, fs in os.walk(base):
        ds[:] = sorted(x for x in ds if x[0] not in '._' and (taller or x != 'herramientas')); r += [os.path.relpath(os.path.join(d, f), base).replace(os.sep, '/') for f in fs if f[0] != '.']
    return sorted(r)

# ------------------------------------------------------------------ lista del modo sin conexión
def lista():
    rutas = [f for f in archivos() if f not in SIN_GUARDAR]; h = {f: huella(ruta(f), 16) for f in rutas}
    fuentes = sorted({u.replace('&amp;', '&') for f in rutas if f.endswith('.html') for u in re.findall(r'href="(https://fonts\.googleapis\.com/css2[^"]+)"', lee(ruta(f)))})
    s = lee(ruta('sw.js')); a, b = s.index('/* lista: inicio */'), s.index('/* lista: fin */'); cuerpo = 'var ARCHIVOS = {\n' + ',\n'.join(f"  '{f}': '{h[f]}'" for f in rutas) + '\n};\nvar FUENTES = [\n' + ',\n'.join(f"  '{u}'" for u in fuentes) + '\n];\n'
    ya = s[a:b]
    if ya.split('\n', 2)[-1] == cuerpo: print('lista: sin cambios'); return
    antes = dict(re.findall(r"  '([^']+)': '([0-9a-f]{16})'", ya)); v = datetime.date.today().isoformat() + '-' + hashlib.sha256(cuerpo.encode()).hexdigest()[:8]
    escribe(ruta('sw.js'), s[:a] + f"/* lista: inicio */\nvar VERSION = '{v}';\n" + cuerpo + s[b:])
    baja = [f for f in rutas if antes.get(f) != h[f]]; peso = lambda q: sum(os.path.getsize(ruta(f)) for f in q) / 1e6
    print(f'lista: versión {v}, {len(rutas)} archivos ({peso(rutas):.1f} MB)' + (f'; cada dispositivo baja {len(baja)} ({peso(baja):.1f} MB)' if antes else ''))

# ------------------------------------------------------------------ entre el artefacto y el repo
def sin_bloque(t): return BLOQUE.sub('', t)
def con_bloque(t):
    t = sin_bloque(t); assert t.count('</head>') == 1; return t.replace('</head>', lee(os.path.join(AQUI, 'sin-conexion.html')).strip() + '\n</head>')
def traer(carpeta):
    n = 0
    for f in archivos(carpeta, True):
        if f in SOLO_REPO: continue
        o, d = os.path.join(carpeta, f), ruta(f); os.makedirs(os.path.dirname(d), exist_ok=True)
        if f == 'index.html': c = escribe(d, con_bloque(lee(o)))
        else:
            c = not os.path.exists(d) or huella(o) != huella(d)
            if c: shutil.copyfile(o, d)
        if c: n += 1; print('  cambió', f)
    print(f'traer: {n} archivos distintos'); lista()
def artefacto(carpeta, vivo=None):
    os.makedirs(carpeta, exist_ok=True); v = {x['path']: x.get('sha256') for x in json.load(open(vivo))['files']} if vivo else {}; van, mios = [], set()
    for f in archivos(taller=True):
        if f in SOLO_REPO: continue
        t = sin_bloque(lee(ruta(f))).encode() if f == 'index.html' else open(ruta(f), 'rb').read(); h = hashlib.sha256(t).hexdigest(); mios.add(f)
        if v.get(f) == h: continue
        d = os.path.join(carpeta, f); os.makedirs(os.path.dirname(d), exist_ok=True); open(d, 'wb').write(t); van.append({'as': f, 'path': os.path.abspath(d)})
    print(json.dumps(van, indent=1, ensure_ascii=False)); print(f'artefacto: {len(van)} archivos por subir', end='')
    if vivo: print('; en el artefacto y no en el repo:', sorted(set(v) - mios) or 'ninguno', end='')
    print()

# ------------------------------------------------------------------ otro dibujo
def corre(*a): return subprocess.run(a, check=True, capture_output=True, text=True).stdout
def video_info(v):
    j = json.loads(corre('ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', v)); s = [x for x in j['streams'] if x['codec_type'] == 'video'][0]; mal = []
    if s['codec_name'] != 'h264' or s['pix_fmt'] != 'yuv420p': mal.append(f"debe ser H.264 yuv420p (es {s['codec_name']} {s['pix_fmt']})")
    if any(x['codec_type'] == 'audio' for x in j['streams']): mal.append('no debe llevar sonido')
    if int(j['format']['size']) > MAX_VIDEO: mal.append(f"pesa {int(j['format']['size']) / 1e6:.1f} MB; el máximo es {MAX_VIDEO / 1e6:.0f} MB (sube el crf)")
    c = open(v, 'rb').read(200000)
    if b'moov' not in c or (b'mdat' in c and c.index(b'mdat') < c.index(b'moov')): mal.append('le falta -movflags +faststart')
    if mal: sale('el video ' + '; '.join(mal))
    return s['width'], s['height'], float(j['format']['duration'])
def con_ubicacion(foto):
    from PIL import Image
    return bool(Image.open(foto).getexif().get_ifd(0x8825))
def dibujo(o):
    from PIL import Image
    if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', o.fecha): sale('la fecha va como AAAA-MM-DD')
    for f in o.foto:
        if not f.lower().endswith(('.jpg', '.jpeg')): sale(f'{f}: la foto debe ser JPG')
        if con_ubicacion(f): sale(f'{f} trae la ubicación donde se tomó y el repo es público; quítasela antes')
    an, al, dura = video_info(o.video); slug = o.nombre or '-'.join([p for p in re.sub(r'[^a-z0-9]+', ' ', unicodedata.normalize('NFD', o.titulo.lower()).encode('ascii', 'ignore').decode()).split() if p not in ('el', 'la', 'los', 'las', 'de', 'del', 'y', 'un', 'una', 'en', 'con')][:3])
    i = f'{o.fecha}-{slug}'; g = lambda x: f'galeria/{i}-{x}'; fotos = [g('original.jpg' if k == 0 else f'original-{k + 1}.jpg') for k in range(len(o.foto))]
    for a, b in list(zip(o.foto, fotos)) + [(o.video, g('vida.mp4'))]:
        if os.path.abspath(a) != ruta(b): shutil.copyfile(a, ruta(b))
    with tempfile.TemporaryDirectory() as t:
        corre('ffmpeg', '-y', '-loglevel', 'error', '-ss', str(o.segundo if o.segundo is not None else dura / 2), '-i', o.video, '-frames:v', '1', t + '/c.png'); c = Image.open(t + '/c.png').convert('RGB')
    c.save(ruta(g('cartel.jpg')), quality=84, optimize=True, progressive=True, subsampling=0); c.resize((420, round(420 * al / an)), Image.LANCZOS).save(ruta(g('mini.jpg')), quality=84, optimize=True, progressive=True)
    lado = min(an, al); x, y, l = map(int, o.portada.split(',')) if o.portada else ((an - lado) // 2, 0, lado); c.crop((x, y, x + l, y + l)).resize((240, 240), Image.LANCZOS).save(ruta('galeria/portada.webp'), quality=86, method=6)
    q = lambda t: "'" + t.replace('\\', '\\\\').replace("'", "\\'") + "'"; s = lee(ruta('datos-galeria.js')); s = re.sub(r"  \{\n    id: '" + re.escape(i) + r"',.*?\n  \}(,\n|\n)", '', s, flags=re.S); m = 'var DIBUJOS = [\n'; assert s.count(m) == 1
    e = f"  {{\n    id: '{i}',\n    fecha: '{o.fecha}',\n    titulo: {q(o.titulo)},\n    voz: {q(o.voz)},\n    vida: '{g('vida.mp4')}',\n    cartel: '{g('cartel.jpg')}',\n    mini: '{g('mini.jpg')}',\n    ancho: {an}, alto: {al},\n    originales: [\n" + ',\n'.join(f"      '{f}'" for f in fotos) + "\n    ]\n  },\n"
    escribe(ruta('datos-galeria.js'), s.replace(m, m + e)); s = lee(ruta('index.html')); s, n = re.subn(r"(id:'galeria'.*?nueva:')[\d-]+'", rf"\g<1>{o.fecha}'", s); assert n == 1, 'no encontré la tarjeta de Mis dibujos en index.html'; escribe(ruta('index.html'), s)
    print(f'dibujo: {i} ({an}x{al}, {dura:.1f} s)'); lista()
    print('Para Google Drive, carpeta «Dibujos de Daniela»:')
    for a, n in [(f, 'original' + (f' {k + 1}' if k else '') + '.jpg') for k, f in enumerate(fotos)] + [(g('vida.mp4'), 'con vida.mp4')]: print(f'  {o.fecha} {o.titulo} - {n}  <-  sha256:{huella(ruta(a))}:{ruta(a)}')

# ------------------------------------------------------------------ revisión rápida
def revisar():
    mal = []; hay = set(archivos()); s = lee(ruta('sw.js')); li = dict(re.findall(r"  '([^']+)': '([0-9a-f]{16})'", s))
    for f in sorted(hay - SIN_GUARDAR | set(li)):
        if f not in hay: mal.append(f'{f}: está en la lista sin conexión y no existe')
        elif f not in li: mal.append(f'{f}: falta en la lista sin conexión')
        elif huella(ruta(f), 16) != li[f]: mal.append(f'{f}: cambió después de hacer la lista')
    for f in sorted(hay):
        if f.endswith('.html'):
            t = lee(ruta(f))
            for r in set(re.findall(r'(?:src|href)="([\w./-]+\.(?:js|css|html|webp|png|jpg|webmanifest))"', t)): 
                if r not in hay: mal.append(f'{f}: usa {r}, que no existe')
            for k, c in enumerate(re.findall(r'<script>(.*?)</script>', t, re.S)): mal += sintaxis(c, f'{f} (código {k + 1})')
        elif f.endswith('.js'): mal += sintaxis(lee(ruta(f)), f)
        elif f.startswith('galeria/') and '-original' in f and con_ubicacion(ruta(f)): mal.append(f'{f}: trae ubicación')
    usados = set(re.findall(r"'(galeria/[^']+)'", lee(ruta('datos-galeria.js')))) | {'galeria/portada.webp'}; g = {f for f in hay if f.startswith('galeria/')}
    mal += [f'{f}: Mis dibujos lo pide y no existe' for f in sorted(usados - g)] + [f'{f}: ningún dibujo lo usa' for f in sorted(g - usados)]
    acts = re.findall(r"\{ id:'(\w+)'", lee(ruta('index.html'))); mal += [f'{a}.html: está en el menú y no existe' for a in acts if a + '.html' not in hay]
    if '<!-- modo sin conexión: inicio -->' not in lee(ruta('index.html')): mal.append('index.html: falta el bloque sin conexión')
    print('\n'.join(mal) if mal else f'revisar: todo en orden ({len(acts)} actividades, {len(re.findall(chr(10) + "    id: ", lee(ruta("datos-galeria.js"))))} dibujos, {len(li)} archivos sin conexión)'); return 1 if mal else 0
def sintaxis(codigo, nombre):
    if not shutil.which('node'): return []
    with tempfile.NamedTemporaryFile('w', suffix='.js', encoding='utf-8') as t:
        t.write(codigo); t.flush(); r = subprocess.run(['node', '--check', t.name], capture_output=True, text=True)
    return [] if r.returncode == 0 else [f'{nombre}: ' + ' '.join(r.stderr.split('\n')[1:5])[:200]]

if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); s = p.add_subparsers(dest='que', required=True)
    d = s.add_parser('dibujo'); d.add_argument('--foto', action='append', required=True); [d.add_argument(x, required=True) for x in ('--video', '--titulo', '--voz')]
    d.add_argument('--fecha', default=datetime.date.today().isoformat()); d.add_argument('--nombre'); d.add_argument('--segundo', type=float); d.add_argument('--portada')
    s.add_parser('lista'); s.add_parser('revisar'); s.add_parser('traer').add_argument('carpeta'); a = s.add_parser('artefacto'); a.add_argument('carpeta'); a.add_argument('--vivo'); o = p.parse_args()
    if o.que == 'dibujo': dibujo(o)
    elif o.que == 'lista': lista()
    elif o.que == 'traer': traer(o.carpeta)
    elif o.que == 'artefacto': artefacto(o.carpeta, o.vivo)
    else: sys.exit(revisar())
