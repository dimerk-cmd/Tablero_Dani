# arte.py: ayudantes para dibujar las aventuras (SVG). Todo se escribe en el lienzo de 400 x 250 de cada página.
import math, itertools

def n(v):
    v = round(float(v), 1); return str(int(v)) if v == int(v) else str(v)
def at(**k): return ''.join(f' {a.replace("_", "-")}="{n(v) if isinstance(v, (int, float)) else v}"' for a, v in k.items() if v is not None)
def rect(x, y, w, h, f, r=0, **k): return f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" fill="{f}"' + (f' rx="{n(r)}"' if r else '') + at(**k) + '/>'
def circ(x, y, r, f, **k): return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{f}"' + at(**k) + '/>'
def elip(x, y, rx, ry, f, g=0, **k): return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(rx)}" ry="{n(ry)}" fill="{f}"' + (f' transform="rotate({n(g)} {n(x)} {n(y)})"' if g else '') + at(**k) + '/>'
def forma(d, f, **k): return f'<path d="{d}" fill="{f}"' + at(**k) + '/>'
def linea(d, c, w=2, **k): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{n(w)}" stroke-linecap="round" stroke-linejoin="round"' + at(**k) + '/>'
def poli(pts): return 'M' + ' L'.join(f'{n(x)} {n(y)}' for x, y in pts)
def g(*p, t='', **k): return '<g' + (f' transform="{t}"' if t else '') + at(**k) + '>' + ''.join(p) + '</g>'
def en(x, y, s=1, giro=0, espejo=False, *p, **k):
    t = f'translate({n(x)} {n(y)})' + (f' rotate({n(giro)})' if giro else '')
    e = f'{-s:.3g} {s:.3g}' if espejo else f'{s:.3g}'
    return g(*p, t=t + (f' scale({e})' if espejo or s != 1 else ''), **k)
def use(i, x, y, w, h, color=None, **k): return f'<use href="#{i}" x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}"' + (f' style="color:{color}"' if color else '') + at(**k) + '/>'
def txt(x, y, t, s=16, f='#1F2A55', a='start', giro=0, **k):
    return f'<text x="{n(x)}" y="{n(y)}" class="rotulo" font-size="{n(s)}" fill="{f}" text-anchor="{a}"' + (f' transform="rotate({n(giro)} {n(x)} {n(y)})"' if giro else '') + at(**k) + f'>{t}</text>'

_id = itertools.count(1); PREF = ['a']
PIEZAS = {}
def pieza(clave, *p):
    """dibujo que se repite: se guarda una sola vez y cada escena lo llama con <use>"""
    PIEZAS.setdefault('av-' + clave, ''.join(p)); return f'<use href="#av-{clave}"/>'
def defs_piezas(): return ''.join(f'<g id="{k}">{v}</g>' for k, v in PIEZAS.items())
def grad(paradas, x1=0, y1=0, x2=0, y2=1, radial=False):
    """devuelve (definición, url) de un degradado propio de la escena"""
    i = f'{PREF[0]}{next(_id)}'
    st = ''.join(f'<stop offset="{n(o)}" stop-color="{c}"' + (f' stop-opacity="{op}"' if op is not None else '') + '/>' for o, c, op in [(p + (None,))[:3] for p in paradas])
    if radial: return f'<radialGradient id="{i}">{st}</radialGradient>', f'url(#{i})'
    return f'<linearGradient id="{i}" x1="{n(x1)}" y1="{n(y1)}" x2="{n(x2)}" y2="{n(y2)}">{st}</linearGradient>', f'url(#{i})'
def cielo(*c, w=400, h=250):
    if len(c) == 1: return rect(0, 0, w, h, c[0])
    d, u = grad([(i / (len(c) - 1), k) for i, k in enumerate(c)]); return f'<defs>{d}</defs>' + rect(0, 0, w, h, u)
def halo(x, y, r, c='#FFE9A8', op=.9):
    d, u = grad([(0, c, op), (1, c, 0)], radial=True); return f'<defs>{d}</defs>' + circ(x, y, r, u)
def recorte(forma_, *p):
    i = f'{PREF[0]}{next(_id)}'; return f'<clipPath id="{i}">{forma_}</clipPath>' + g(*p, clip_path=f'url(#{i})')

def svg(label, *p): return f'<svg viewBox="0 0 400 250" role="img" aria-label="{label}">' + ''.join(p) + '</svg>'
def portada(*p): return '<svg viewBox="0 0 200 125" aria-hidden="true">' + ''.join(p) + '</svg>'
def suelo(y, c, d=10, w=400, h=250): return forma(f'M0 {n(y)} Q{n(w/2)} {n(y-d)} {n(w)} {n(y)} V{h} H0Z', c)
def loma(x0, x1, y, alto, c, base=250): return forma(f'M{n(x0)} {base} V{n(y)} Q{n((x0+x1)/2)} {n(y-2*alto)} {n(x1)} {n(y)} V{base}Z', c)
def nube(x, y, w=90, c='#fff', op=None):
    s = w / 100
    return en(x, y, s, 0, False, circ(28, 32, 16, c), circ(50, 24, 21, c), circ(74, 32, 15, c), rect(26, 32, 50, 16, c, 8), opacity=op)
def estrellas(pts, c='#FFE27A'): return ''.join(use('estrella', x - s / 2, y - s / 2, s, s, c) for x, y, s in pts)
def puntos(pts, c='#fff', op=None): return g(*[circ(x, y, r, c) for x, y, r in pts], opacity=op)
def corazones(pts, c='#E8556B'): return ''.join(use('corazon', x, y, s, s, c) for x, y, s in pts)
def luna(x, y, r, fondo, c='#FFF2C4'): return circ(x, y, r, c) + circ(x + r * .45, y - r * .25, r * .85, fondo)
def sombra(x, y, rx, ry=4, op=.16, c='#1B1530'): return elip(x, y, rx, ry, c, opacity=op)
def globo(x, y, w, h, t, s=14, cola=None, f='#1F2A55'):
    c = forma(f'M{n(cola[0]-6)} {n(cola[2])} L{n(cola[3])} {n(cola[4])} L{n(cola[0]+6)} {n(cola[2])}Z', '#fff') if cola else ''
    return c + rect(x, y, w, h, '#fff', h / 2) + txt(x + w / 2, y + h / 2 + s * .35, t, s, f, 'middle')
def rayos(x, y, r1, r2, k, c, w=3, desde=0, hasta=360):
    out = []
    for i in range(k):
        a = math.radians(desde + (hasta - desde) * i / (k if hasta - desde == 360 else k - 1)); out.append(f'M{n(x+r1*math.cos(a))} {n(y+r1*math.sin(a))} L{n(x+r2*math.cos(a))} {n(y+r2*math.sin(a))}')
    return linea(' '.join(out), c, w)
def pino(x, y, s=1, c1='#2B6B4C', c2='#357E5A', nieve=False):
    p = [rect(-3, -14, 6, 14, '#6B4A2B'), forma('M0 -78 L20 -44 H-20Z', c2), forma('M0 -62 L25 -26 H-25Z', c1), forma('M0 -44 L30 -10 H-30Z', c2)]
    if nieve: p += [forma('M0 -78 L8 -64 Q0 -60 -8 -64Z', '#fff'), forma('M-25 -26 L-14 -42 Q-10 -34 -12 -28Z', '#fff', opacity=.85)]
    return en(x, y, s, 0, False, *p)
def pasto(xs, y, c, h=16): return ''.join(forma(f'M{n(x-6)} {n(y)} L{n(x-3)} {n(y-h)} L{n(x)} {n(y-4)} L{n(x+3)} {n(y-h-4)} L{n(x+4)} {n(y-3)} L{n(x+8)} {n(y-h+4)} L{n(x+9)} {n(y)}Z', c) for x in xs)
def acacia(x, y, s=1, copa='#6E9A3E', copa2='#82B04C', tronco='#7A5230', hojas=True):
    t = linea('M0 0 L-4 -56 L-30 -78 M-3 -50 L26 -80 M-4 -56 L0 -84', tronco, 7)
    c = elip(0, -86, 78, 17, copa) + elip(10, -98, 48, 11, copa2) if hojas else linea('M-30 -78 L-48 -90 M-30 -78 L-26 -96 M26 -80 L44 -94 M26 -80 L22 -98 M0 -84 L-6 -100 M0 -84 L10 -100', tronco, 4)
    return en(x, y, s, 0, False, t, c)
def piedra(x, y, w, h, c='#9AA3A8', c2='#B7BFC3'): return forma(f'M{n(x)} {n(y)} Q{n(x+w*.06)} {n(y-h)} {n(x+w*.42)} {n(y-h)} Q{n(x+w*.95)} {n(y-h*.95)} {n(x+w)} {n(y)}Z', c) + forma(f'M{n(x+w*.2)} {n(y-h*.55)} Q{n(x+w*.25)} {n(y-h*.9)} {n(x+w*.5)} {n(y-h*.88)} Q{n(x+w*.35)} {n(y-h*.75)} {n(x+w*.2)} {n(y-h*.55)}Z', c2)

# ------------------------------------------------------------------ Daniela, con brazos, piernas y gestos
PIEL, PELO, TINTA, CORAL = '#E8B48A', '#3A2418', '#2B1A0C', '#E8556B'
def _p(b, l, a, lado): r = math.radians(a); return (b[0] + lado * l * math.sin(r), b[1] + l * math.cos(r))
CEJA = {'sorpresa': 'M22.5 21.5 q2.5 -2 5 -.6 M32.5 20.9 q2.5 -1.4 5 .6', 'miedo': 'M21.8 24 l5 -2.4 M38.2 24 l-5 -2.4', 'triste': 'M21.8 24.4 l5 -2.2 M38.2 24.4 l-5 -2.2',
        'valiente': 'M22 22 l5.2 1.8 M38 22 l-5.2 1.8', 'piensa': 'M22.5 22.2 q2.5 -1.6 5 0 M32.5 21 q2.5 -2 5 0'}
def _cara(c, dx, dy=0):
    x1, x2, y = 25 + dx, 35 + dx, 28 + dy; s = ''
    ojo = lambda r=1.9: circ(x1, y, r, TINTA) + circ(x2, y, r, TINTA) + circ(x1 + .7, y - .7, .65, '#fff') + circ(x2 + .7, y - .7, .65, '#fff')
    arco = lambda x: f'M{n(x-2.4)} {n(y+.8)} q2.4 -3 4.8 0 '
    if c in ('risa', 'canta', 'tierna'): s += linea(arco(x1) + arco(x2), TINTA, 1.6)
    elif c == 'duerme': s += linea(f'M{n(x1-2.5)} {n(y)} q2.5 2.4 5 0 M{n(x2-2.5)} {n(y)} q2.5 2.4 5 0', TINTA, 1.5)
    elif c == 'guino': s += circ(x1, y, 1.9, TINTA) + circ(x1 + .7, y - .7, .65, '#fff') + linea(arco(x2), TINTA, 1.6)
    elif c == 'esfuerzo': s += linea(f'M{n(x1-2)} {n(y-2)} l3.6 2 l-3.6 2 M{n(x2+2)} {n(y-2)} l-3.6 2 l3.6 2', TINTA, 1.5)
    elif c == 'piensa': s += circ(x1 + .6, y - 1, 1.9, TINTA) + circ(x2 + .6, y - 1, 1.9, TINTA) + circ(x1 + 1.2, y - 1.9, .65, '#fff') + circ(x2 + 1.2, y - 1.9, .65, '#fff')
    else: s += ojo(2.4 if c == 'sorpresa' else 1.9)
    s += circ(21.5 + dx, 32 + dy, 2.6, CORAL, opacity=.45) + circ(38.5 + dx, 32 + dy, 2.6, CORAL, opacity=.45)
    if c in CEJA: s += g(linea(CEJA[c], TINTA, 1.3), t=f'translate({n(dx)} {n(dy)})' if dx or dy else '')
    bx, by = 30 + dx, 33 + dy
    s += {'risa': lambda: forma(f'M{n(bx-5.4)} {n(by-.6)} q5.4 10 10.8 0z', '#8E2A3C') + elip(bx, by + 3.2, 2.6, 1.3, '#F28C9A'),
          'sorpresa': lambda: elip(bx, by + 2, 2.3, 3, '#8E2A3C'), 'canta': lambda: elip(bx, by + 2, 3, 3.6, '#8E2A3C'), 'sopla': lambda: circ(bx, by + 1.6, 1.6, '#8E2A3C'),
          'miedo': lambda: linea(f'M{n(bx-4.4)} {n(by+2)} q1.5 -2.4 3 0 q1.5 2.4 3 0 q1.5 -2.4 3 0', TINTA, 1.5), 'triste': lambda: linea(f'M{n(bx-4)} {n(by+3)} q4 -4 8 0', TINTA, 1.6),
          'piensa': lambda: linea(f'M{n(bx-1)} {n(by+1.4)} q3 -1.4 5 -.6', TINTA, 1.6), 'duerme': lambda: elip(bx, by + 1.6, 1.7, 1.3, '#8E2A3C'),
          'esfuerzo': lambda: rect(bx - 4, by - .4, 8, 3.6, '#fff', 1.6, stroke=TINTA, stroke_width=1.2), 'valiente': lambda: linea(f'M{n(bx-4)} {n(by+.8)} q4 2.6 8 0', TINTA, 1.6)
          }.get(c, lambda: linea(f'M{n(bx-5)} {n(by)} q5 5 10 0', TINTA, 1.6))()
    return s
def cabeza_dani(cara='feliz', mira=0, baja=0, atras=False, gorro=None):
    dx = mira * 3; s = circ(30, 24, 17, PELO) + circ(9 - dx * .4, 31, 7.5, PELO) + circ(51 - dx * .4, 31, 7.5, PELO)
    lig = circ(15 - dx * .2, 27, 3, '#F2A51D') + circ(45 - dx * .2, 27, 3, '#F2A51D')
    if atras: s += lig + circ(30, 26, 15.4, PELO) + linea('M30 8 Q29 22 30 38', '#5A3A28', 1.4)
    else: s += lig + circ(30 + dx * .3, 27 + baja * .3, 13, PIEL) + g(_cara(cara, dx, baja)) + forma(f'M17 24 Q30 6 43 24 Q{n(30+dx)} 16 17 24Z', PELO)
    s += {'papel': lambda: forma('M10 17 L30 -2 L50 17 Q30 10 10 17Z', '#F7F3E3') + forma('M10 17 L30 -2 L30 13 Q19 13 10 17Z', '#E3DCC2') + linea('M34 6 l8 7 M33 10 l5 3.5', '#A9A58E', 1),
          'gorro': lambda: forma('M12.5 21 Q12 3 30 3 Q48 3 47.5 21Z', '#3E8E9E') + rect(11, 17, 38, 7, '#F9D24A', 3.5) + circ(30, 2, 5, '#F9D24A') + linea('M18 12 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5', '#fff', 1.6),
          'fiesta': lambda: forma('M20 12 L30 -14 L40 12 Q30 7 20 12Z', '#4A8FE0') + linea('M24.4 2 L36 0 M22 8 L38.6 6', '#F9D24A', 2.4) + circ(30, -15, 3.4, CORAL),
          'flores': lambda: ''.join(circ(30 + 17 * math.cos(math.radians(a)), 23 + 17 * math.sin(math.radians(a)), 3.4, c) + circ(30 + 17 * math.cos(math.radians(a)), 23 + 17 * math.sin(math.radians(a)), 1.3, '#F9D24A') for a, c in zip(range(-160, -10, 25), ['#fff', '#F59AC2', '#8FC7F0'] * 3)),
          'casco': lambda: circ(30, 25, 24, '#CFEFFF', opacity=.35) + linea('M14 14 Q20 5 30 4', '#fff', 2.5)}.get(gorro, lambda: '')()
    return s
ROPA = {'vestido': dict(c=CORAL, z='#2F6B4A'), 'pijama': dict(c='#EC6F80', p='#EC6F80', z='#F9D27A', deco='pij'), 'abrigo': dict(c='#D9485F', p='#37507E', z='#7A4A24', deco='abr'), 'jardin': dict(c='#4A7FC1', p='#4A7FC1', z='#D9485F', deco='jar')}
class Dani:
    """x, y: dónde pisa. s: tamaño (0.9 = 90 de alto). bi/bd: brazo izquierdo y derecho de quien mira, (hombro, codo) en grados: 0 abajo, 90 hacia afuera, 180 arriba.
    pi/pd: piernas igual. mira: -1 a 1. giro: inclina todo el cuerpo desde la cadera."""
    def __init__(d, x, y, s=.9, bi=(42, 42), bd=(42, 42), pi=(0, 0), pd=(0, 0), cara='feliz', mira=0, baja=0, ropa='vestido', gorro=None, giro=0, cab=0, atras=False, espejo=False, sin_piernas=False, mochila=False, en_i='', en_d='', falda=0, frente_i=True, sombra_=None, delante=False, sentada=False, medias=None, solo=None):
        R = ROPA[ropa]; hi, hd = (22.5, 45), (37.5, 45)
        ki, kd = [1.28 if max(b) > 110 else 1.06 for b in (bi, bd)]   # el brazo levantado se alarga un poco para librar la cabeza
        ci, cd = _p(hi, 9 * ki, bi[0], -1), _p(hd, 9 * kd, bd[0], 1); mi, md = _p(ci, 9.5 * ki, bi[1], -1), _p(cd, 9.5 * kd, bd[1], 1)
        def brazo(b, c, m):
            larga = ropa != 'vestido' and ropa != 'jardin'; k = 1 if larga else .55
            s_ = linea(poli([b, c, m]), PIEL, 5)
            s_ += linea(poli([b, c, (c[0] + (m[0] - c[0]) * .62, c[1] + (m[1] - c[1]) * .62)] if larga else [b, (b[0] + (c[0] - b[0]) * k, b[1] + (c[1] - b[1]) * k)]), R['c'], 6.6 if larga else 6.4)
            return s_ + circ(m[0], m[1], 2.9, PIEL)
        def pierna(b, sp, lado):
            r = _p(b, 10, sp[0], lado); f_ = _p(r, 10.5, sp[1], lado)
            s_ = linea(poli([b, r, f_]), R.get('p', PIEL), 7.4 if 'p' in R else 5)
            alto = 9 if ropa == 'abrigo' else 7
            return s_ + g(rect(-4.8 + (lado * .8), -2.4 - (alto - 7), 9.6, alto, R['z'], 3), t=f'translate({n(f_[0])} {n(f_[1])}) rotate({n(-lado * sp[1] * .8)})')
        def corta(b, sp, lado):   # sentada: solo se ve de la rodilla para abajo
            f_ = _p(b, 13, sp[1], lado); s_ = linea(poli([b, f_]), R.get('p', PIEL), 7.6 if 'p' in R else 5)
            return s_ + g(rect(-4.8 + lado * .6, -2.4, 9.6, 7, R['z'], 3), t=f'translate({n(f_[0])} {n(f_[1])}) rotate({n(-lado * sp[1] * .7)})')
        piernas = '' if sin_piernas else corta((25, 65), pi, -1) + corta((35, 65), pd, 1) if sentada else pierna((26, 70), pi, -1) + pierna((34, 70), pd, 1)
        if medias:   # calcetines: color de cada pie (izquierdo, derecho)
            for (b, sp, lado), c in zip((((26, 70), pi, -1), ((34, 70), pd, 1)), medias):
                r = _p(b, 10, sp[0], lado); f_ = _p(r, 10.5, sp[1], lado); f_ = _p((25, 65) if lado < 0 else (35, 65), 13, sp[1], lado) if sentada else f_
                piernas += g(rect(-4.6 + lado * .8, -9, 9.2, 8, c or PIEL, 2) if c else '', rect(-5 + lado * .9, -2.6, 10, 7.2, c or PIEL, 3.4), (estrellas([(lado * .8, -5.6, 5), (-1.4 + lado * .9, 1.2, 4.6), (2.8 + lado * .9, 1.4, 4)], '#F9D24A') + rect(-5 + lado * .8, -11, 10, 3.4, '#F9D24A', 1.5)) if c else '', t=f'translate({n(f_[0])} {n(f_[1])}) rotate({n(-lado * sp[1] * .8)})')
        if 'p' in R:
            torso = forma('M21.5 41 Q30 38.5 38.5 41 L41 70 Q30 73.5 19 70Z', R['c'])
            if R['deco'] == 'pij' and not atras: torso += circ(30, 47, 1.3, '#fff') + circ(30, 53, 1.3, '#fff') + circ(30, 59, 1.3, '#fff') + linea('M25 42.4 L30 45.5 L35 42.4', '#fff', 1.8)
            if R['deco'] == 'abr': torso += linea('M30 41 V71', '#A82F45', 1.6) + linea('M23.5 60 h4 M32.5 60 h4', '#A82F45', 1.6) + rect(21, 39.5, 18, 5, '#F9D24A', 2.5)
            if R['deco'] == 'jar': torso = forma('M21.5 41 Q30 38.5 38.5 41 L40.5 58 H19.5Z', '#F9D24A') + forma('M23 50 H37 L41 71 Q30 74 19 71Z', R['c']) + linea('M24 41 V51 M36 41 V51', R['c'], 3)
        elif sentada: torso = forma('M22 40 H38 L48 62 Q50 69 42 69 H18 Q10 69 12 62Z', R['c'])
        else: torso = forma(f'M22 40 h16 l{n(9+falda)} 32 h{n(-34-2*falda)}z', R['c'])
        moch = rect(14.5, 42, 31, 25, '#3E8E9E', 7) if mochila else ''
        tir = linea('M24 41 V57 M36 41 V57', '#2F6F7C', 2.6) if mochila and not atras else ''
        if mochila and atras: tir = rect(17, 42, 26, 27, '#3E8E9E', 7) + rect(20, 54, 20, 12, '#2F6F7C', 4) + rect(28, 52, 4, 5, '#F9D24A', 1.5)
        cab_ = cabeza_dani(cara, mira, baja, atras, gorro); cab_ = g(cab_, t=f'rotate({n(cab)} 30 40)') if cab else cab_
        ai, ad = brazo(hi, ci, mi) + g(en_i, t=f'translate({n(mi[0])} {n(mi[1])})') if en_i else brazo(hi, ci, mi), brazo(hd, cd, md) + g(en_d, t=f'translate({n(md[0])} {n(md[1])})') if en_d else brazo(hd, cd, md)
        cuerpo = moch + piernas + (ai + ad + torso + tir if not frente_i else torso + tir + ai + ad) + cab_
        # los brazos levantados pasan por delante de la cabeza
        if delante or max(bi[0], bi[1]) > 120 or max(bd[0], bd[1]) > 120: cuerpo = moch + piernas + torso + tir + cab_ + ai + ad
        if solo: cuerpo = {'brazos': ai + ad, 'bd': ad, 'bi': ai}[solo]
        t = f'translate({n(x)} {n(y)}) scale({f"{-s:.3g} {s:.3g}" if espejo else f"{s:.3g}"})' + (f' rotate({n(giro)} 0 {0 if sentada else -25})' if giro else '') + f' translate(-30 {-68 if sentada else -95})'
        d.svg = (sombra(x, y, 22 * s, 4 * s) if sombra_ else '') + g(cuerpo, t=t)
        def glob(q):
            X, Y = q[0] - 30, q[1] - (68 if sentada else 95)
            eje = 0 if sentada else 25
            if giro: r = math.radians(giro); X, Y = X * math.cos(r) - (Y + eje) * math.sin(r), X * math.sin(r) + (Y + eje) * math.cos(r) - eje
            return (x + (-X if espejo else X) * s, y + Y * s)
        d.mi, d.md, d.cab = glob(mi), glob(md), glob((30, 27))
    def __str__(d): return d.svg
def dani(*a, **k): return Dani(*a, **k).svg
