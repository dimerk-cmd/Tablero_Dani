# base.py: arma un cuento a partir de sus textos y escenas
from arte import *
from arte import _p
from gente import *
from gente2 import *
def v(t): return f'<span class="voz">“{t}”</span>'
def parr(*ps, fin=None): return '\n'.join(f'<p>{x}</p>' for x in ps) + (f'\n<p class="fin">{fin}</p>' if fin else '')
def pag(titulo, facil, texto, svg_): return dict(titulo=titulo, facil=facil, texto=texto, svg=svg_)
def q(p, ops, ok=0): return dict(p=p, ops=ops, ok=ok)
def pq(p, ops, dice): return dict(p=p, ops=[list(o) for o in ops], ok=0, dice=dice)
SIMB = lambda i, x, y, s, vb=(60, 130): use(i, x - vb[0] * s / 2, y - vb[1] * s, vb[0] * s, vb[1] * s)   # adulto por sus pies
ARC = ['#EF4B7B', '#F28C2E', '#FBD33C', '#5CC4B4', '#7A4B8E']                                          # los colores del arcoíris de Dani
def arcoiris(cx, cy, r, w, a0=180, a1=360, op=None):
    out = ''
    for i, c in enumerate(ARC):
        R = r - i * w; p0 = (cx + R * math.cos(math.radians(a0)), cy + R * math.sin(math.radians(a0))); p1 = (cx + R * math.cos(math.radians(a1)), cy + R * math.sin(math.radians(a1)))
        out += f'<path d="M{n(p0[0])} {n(p0[1])} A{n(R)} {n(R)} 0 {1 if a1 - a0 > 180 else 0} 1 {n(p1[0])} {n(p1[1])}" fill="none" stroke="{c}" stroke-width="{n(w + .6)}"/>'
    return g(out, opacity=op) if op else out
def en_arco(cx, cy, r, a): return cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))
def nubecita(x, y, r, c='#fff', b='#DCE9F2'):
    """nube redonda de ondas, como las del dibujo de Dani"""
    k = 9; return ''.join(circ(x + r * .74 * math.cos(2 * math.pi * i / k), y + r * .74 * math.sin(2 * math.pi * i / k), r * .34, b) for i in range(k)) + ''.join(circ(x + r * .68 * math.cos(2 * math.pi * i / k), y - 1 + r * .68 * math.sin(2 * math.pi * i / k), r * .32, c) for i in range(k)) + circ(x, y - 1, r * .76, c)
def nubota(x, y, s=1, cara='triste', c='#8E9BB0', c2='#A9B5C7'):
    p = [elip(0, 26, 92, 26, c), circ(-58, 8, 34, c), circ(-18, -14, 44, c), circ(34, -8, 40, c), circ(68, 12, 28, c), circ(-20, -18, 36, c2), circ(30, -13, 31, c2), circ(-56, 4, 26, c2), circ(64, 8, 20, c2), elip(4, 14, 66, 24, c2)]; p = [pieza('nubota' + c[1:], *p)]
    o = lambda r=6: circ(-20, 0, r, '#26314A') + circ(24, 0, r, '#26314A') + circ(-18, -2.4, r * .33, '#fff') + circ(26, -2.4, r * .33, '#fff')
    ch = circ(-36, 12, 8, '#F0A3B4', opacity=.65) + circ(40, 12, 8, '#F0A3B4', opacity=.65)
    p.append(ch + {'triste': lambda: o() + linea('M-32 -11 l12 -5 M36 -11 l-12 -5', '#26314A', 3) + linea('M-7 21 q9 -8 18 0', '#26314A', 3.2), 'sorpresa': lambda: o(7.4) + elip(2, 19, 5.4, 6.6, '#5B3350'), 'feliz': lambda: linea('M-28 2 q8 -9 16 0 M16 2 q8 -9 16 0', '#26314A', 3.6) + forma('M-11 13 q13 18 26 0z', '#5B3350')}[cara]())
    return en(x, y, s, 0, False, *p)
def lluvia(k, semilla, x0=0, x1=400, y0=0, y1=250, c='#6FB7E3', w=2, largo=9, op=.85):
    import random; R = random.Random(semilla); return linea(' '.join(f'M{n(x)} {n(y)} l-1.6 {largo}' for x, y in ((R.uniform(x0, x1), R.uniform(y0, y1)) for _ in range(k))), c, w, opacity=op)
def cuarto(pared, piso, y=196, zoclo='#FFFFFF'): return rect(0, 0, 400, y, pared) + rect(0, y, 400, 250 - y, piso) + rect(0, y - 6, 400, 6, zoclo, opacity=.7)
def ventana(x, y, w, h, dentro, marco='#FFFFFF', cruz=True): return rect(x - 6, y - 6, w + 12, h + 12, marco, 6) + recorte(rect(x, y, w, h, '#000'), dentro) + (linea(f'M{n(x+w/2)} {n(y)} V{n(y+h)} M{n(x)} {n(y+h/2)} H{n(x+w)}', marco, 4) if cruz else '') + rect(x - 10, y + h + 5, w + 20, 7, marco, 3)
def cama(x, y, w, cob='#7B4FD6', cob2='#9A78E4', mad='#A0673A', bulto=True):
    """cama de lado con la cabecera a la izquierda; y es el piso"""
    return rect(x, y - 78, 12, 78, mad, 4) + rect(x + w - 10, y - 48, 10, 48, mad, 4) + rect(x + 6, y - 32, w - 12, 14, '#8A5A2B', 3) + rect(x + 8, y - 46, w - 16, 18, '#F4F1E8', 6) + elip(x + 36, y - 50, 27, 12, '#FFFFFF') + (forma(f'M{n(x+58)} {n(y-30)} V{n(y-52)} Q{n(x+w*.6)} {n(y-66)} {n(x+w-12)} {n(y-50)} V{n(y-26)} Q{n(x+w*.6)} {n(y-20)} {n(x+58)} {n(y-26)}Z', cob) + forma(f'M{n(x+58)} {n(y-44)} V{n(y-52)} Q{n(x+w*.6)} {n(y-66)} {n(x+w-12)} {n(y-50)} V{n(y-43)} Q{n(x+w*.6)} {n(y-58)} {n(x+58)} {n(y-44)}Z', cob2) if bulto else '')
def calcetin(x, y, s=1, c='#3F7FD0', giro=0, tipo='estrellas', c2='#F9D24A', espejo=False):
    b = 'M-7 -20 H7 V2 Q8 5 16 6 Q22 8 21 13 Q20 17 14 17 H-1 Q-7 17 -7 10Z'; p = [forma(b, c)]
    if tipo == 'estrellas': p += [estrellas([(0, -9, 6.4), (-3, 0, 5.6), (4, -1.4, 5), (2, 9, 6.4), (13, 11.4, 6)], c2)]
    if tipo == 'rayas': p += [linea('M-7 -10 H7 M-7 -3 H7 M-6.6 4 H8 M-5 11 H20', c2, 3)]
    if tipo == 'bolitas': p += [puntos([(-2, -10, 2), (4, -4, 2), (-3, 2, 2), (4, 6, 2), (0, 12, 2), (13, 11, 2)], c2)]
    if tipo == 'cuadros': p += [linea('M-7 -6 H7 M-7 4 H8 M0 -14 V16 M-6 11 H20', c2, 1.8)]
    return en(x, y, s, giro, espejo, pieza(f'cal-{tipo}-{c[1:]}', *p, rect(-8.4, -24, 16.8, 7, '#fff' if tipo != 'estrellas' else '#F9D24A', 3)))
def boton(x, y, r, c, giro=0): return en(x, y, r / 8, giro, False, pieza('bot-' + c[1:], circ(0, 0, 8, c), circ(0, 0, 5.9, 'none', stroke='#1B1530', stroke_opacity=.15, stroke_width=1), *[circ(a * 2.1, b * 2.1, 1.05, '#1B1530', opacity=.45) for a in (-1, 1) for b in (-1, 1)]))
def lapiz(x, y, w, h, c, c2):
    return rect(x - w / 2, y - h, w, h, c) + rect(x + w * .14, y - h, w * .36, h, c2) + forma(f'M{n(x-w/2)} {n(y-h)} L{n(x)} {n(y-h-w*1.25)} L{n(x+w/2)} {n(y-h)}Z', '#F3D3A2') + forma(f'M{n(x-w*.17)} {n(y-h-w*.83)} L{n(x)} {n(y-h-w*1.25)} L{n(x+w*.17)} {n(y-h-w*.83)}Z', c2)
def llave(x, y, s=1, c='#E9B320', giro=0): return en(x, y, s, giro, False, circ(0, 7, 6, 'none', stroke=c, stroke_width=3.4), linea('M0 13 V30 M0 29 h6 M0 23 h5', c, 3.2))
def lampara(luz=True, giro=0, largo=150, ancho=46, c='#FFF1B0', op=.38):
    """linterna en la mano (0,0), apunta a la derecha"""
    return en(0, 0, 1, giro, False, forma(f'M11 -4 L{largo} {n(-ancho/2)} V{n(ancho/2)} L11 4Z', c, opacity=op) if luz else '', rect(-7, -3, 14, 6, '#4A5570', 2), rect(6, -5, 6, 10, '#F9D24A', 1.5))
def zapato(x, y, s=1, carta=True, estrella=False, espejo=False, c='#E8556B'):
    return en(x, y, s, 0, espejo, (rect(-13, -31, 15, 22, '#fff', 1.5, transform='rotate(-10 -6 -20)') + use('corazon', -11, -27, 8, 8, '#E8556B') if carta else '') + (halo(-6, -22, 26, '#FFE27A', .9) + use('estrella', -17, -34, 22, 22, '#F9C933') if estrella else ''), forma('M-16 -16 H3 Q5 -9 14 -7 Q24 -5 23 2 H-16Z', c), rect(-17, 0, 41, 4, '#fff', 2), linea('M-1 -13 l6 -2 M3 -9 l6 -2', '#fff', 1.8))
CUENTOS, PORQUE = [], {}
def cuento(id, preguntas, porque, platica, **k):
    CUENTOS.append(dict(id=id, **k, preguntas=preguntas)); PORQUE[id] = dict(preguntas=porque, platica=platica)
