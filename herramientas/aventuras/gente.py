# gente.py: animales y personajes de las aventuras
from arte import *
from arte import _p

# ------------------------------------------------------------------ Melenas, el león del dibujo de Dani: cara larga, melena de pétalos
AM, AM2, CAFE, CAFE2, DUR = '#FBD33C', '#EDB92B', '#6E3F22', '#8E5531', '#F7BF8E'
def cab_melenas(x, y, s=1, cara='feliz', giro=0, caida=0, mira=0):
    p = []
    def petalos(k, r, rx, ry, c, fase=0):
        out = ''
        for i in range(k):
            a = 360 * i / k + fase; ra = math.radians(a); b = caida * 8 * (1 - math.cos(ra)) * .5 if caida else 0
            X, Y = r * math.sin(ra), -r * 1.12 * math.cos(ra) + b + caida * 3; ang = a if not caida else a + caida * 26 * math.sin(ra) * -1 * (-1)
            out += elip(X, Y, rx, ry, c, ang)
        return out
    p.append(pieza(f'melena{int(caida*10)}', petalos(11, 25, 8, 11.5, DUR), petalos(11, 18.5, 7.6, 10.5, CAFE2, 16), elip(0, 0, 17, 20, CAFE), petalos(10, 12, 5.4, 7, CAFE, 8), elip(0, 1, 11.5, 17.5, AM)))
    m = mira * 2.4; ojo = lambda: circ(-4.4 + m, -4.5, 1.9, TINTA) + circ(4.4 + m, -4.5, 1.9, TINTA) + circ(-3.8 + m, -5.2, .6, '#fff') + circ(5 + m, -5.2, .6, '#fff')
    nariz = forma(f'M{n(-4+m)} .6 Q{n(m)} -1.6 {n(4+m)} .6 Q{n(3+m)} 4.2 {n(m)} 4.6 Q{n(-3+m)} 4.2 {n(-4+m)} .6Z', TINTA)
    B = {'feliz': lambda: ojo() + nariz + linea(f'M{n(m)} 4.6 v2.6 q-3 3 -5.4 .6 M{n(m)} 7.2 q3 3 5.4 .6', TINTA, 1.5),
         'risa': lambda: linea(f'M{n(-6.8+m)} -3.6 q2.4 -3 4.8 0 M{n(2+m)} -3.6 q2.4 -3 4.8 0', TINTA, 1.6) + nariz + forma(f'M{n(-5+m)} 6.6 q5 8 10 0z', '#8E2A3C') + elip(m, 9.8, 2.2, 1.1, '#F28C9A'),
         'triste': lambda: ojo() + linea(f'M{n(-7.5+m)} -8.6 l5 -2 M{n(7.5+m)} -8.6 l-5 -2', TINTA, 1.3) + nariz + linea(f'M{n(-4+m)} 10 q4 -4 8 0', TINTA, 1.5),
         'sed': lambda: linea(f'M{n(-7+m)} -4.5 h4.6 M{n(2.4+m)} -4.5 h4.6', TINTA, 1.8) + linea(f'M{n(-7.5+m)} -8.6 l5 -2 M{n(7.5+m)} -8.6 l-5 -2', TINTA, 1.3) + nariz + linea(f'M{n(-4+m)} 7.6 h8', TINTA, 1.5) + rect(-2.4 + m, 7.6, 5, 6.5, '#F28C9A', 2.5),
         'miedo': lambda: ojo() + linea(f'M{n(-7.5+m)} -9 l5 -2.4 M{n(7.5+m)} -9 l-5 -2.4', TINTA, 1.3) + nariz + linea(f'M{n(-4.5+m)} 9 q1.5 -2.4 3 0 q1.5 2.4 3 0 q1.5 -2.4 3 0', TINTA, 1.4),
         'ruge': lambda: linea(f'M{n(-7+m)} -5.6 l4.6 1.8 M{n(7+m)} -5.6 l-4.6 1.8', TINTA, 1.8) + nariz + elip(m, 11, 5.4, 6.2, '#8E2A3C') + elip(m, 14, 3, 2, '#F28C9A') + forma(f'M{n(-3.6+m)} 6.8 l1.8 3 l1.4 -3.4z M{n(3.6+m)} 6.8 l-1.8 3 l-1.4 -3.4z', '#fff'),
         'sorpresa': lambda: circ(-4.4 + m, -4.5, 2.4, TINTA) + circ(4.4 + m, -4.5, 2.4, TINTA) + circ(-3.6 + m, -5.4, .8, '#fff') + circ(5.2 + m, -5.4, .8, '#fff') + nariz + elip(m, 9, 2.4, 3, '#8E2A3C'),
         'duerme': lambda: linea(f'M{n(-6.8+m)} -4.5 q2.4 2.4 4.8 0 M{n(2+m)} -4.5 q2.4 2.4 4.8 0', TINTA, 1.6) + nariz + linea(f'M{n(m)} 4.6 v2.6 q-3 3 -5.4 .6 M{n(m)} 7.2 q3 3 5.4 .6', TINTA, 1.5)}
    p.append(B[cara]()); return en(x, y, s, giro, False, *p)
def melenas(x, y, s=1, cara='feliz', pose='parado', espejo=False, caida=0, giro=0, cab=0, mira=0):
    """x, y: el suelo debajo del cuerpo. Mira a la izquierda (como en el dibujo de Dani); espejo=True, a la derecha."""
    if pose == 'sentado':
        cola = linea('M24 -12 Q46 -8 44 -30', AM2, 5) + elip(44, -34, 5, 7, CAFE)
        c = cola + elip(0, -20, 23, 24, AM2) + elip(-1, -20, 20, 24, AM) + rect(-15, -20, 12, 20, AM, 6) + rect(3, -20, 12, 20, AM, 6) + linea('M-11 -2 v-3 M-7 -2 v-3 M7 -2 v-3 M11 -2 v-3', CAFE, 1.3) + cab_melenas(0, -54, 1.02, cara, cab, caida, mira)
    else:
        P = {'parado': [(-30, 0), (-18, 2), (24, -2), (36, 0)], 'camina': [(-30, 13), (-18, -12), (24, 12), (36, -14)], 'corre': [(-30, 38), (-20, 24), (24, -26), (36, -40)]}[pose]
        pata = lambda X, a, c: g(rect(-6.5, -4, 13, 34, c, 5) + linea('M-2.5 28 v-3.4 M2 28 v-3.4', CAFE, 1.2), t=f'translate({X} -30) rotate({a})')
        cola = linea('M41 -44 Q56 -34 54 -20 Q53 -12 60 -14', AM2, 4) + en(63, -16, 1, 40, False, elip(0, 0, 4.6, 6.6, CAFE))
        c = cola + pata(P[1][0], P[1][1], AM2) + pata(P[3][0] - 10, P[3][1], AM2) + forma('M-36 -34 Q-38 -56 -18 -56 H26 Q44 -56 43 -34 Q42 -22 30 -22 H-24 Q-36 -22 -36 -34Z', AM) + pata(P[0][0], P[0][1], AM) + pata(P[2][0] + 12, P[2][1], AM) + cab_melenas(-36, -62, 1, cara, cab, caida, mira)
    return en(x, y, s, giro, espejo, c)

# ------------------------------------------------------------------ León de peluche: cabeza redonda, melena esponjada, hocico blanco
PEL, PEL2, MEL, MEL2 = '#EDCB94', '#DDB273', '#A5743C', '#C2935A'
def _puas(k, r1, r2, fase=0, ex=1, ey=1):
    pts = []
    for i in range(2 * k):
        a = math.pi * i / k + fase; r = r2 if i % 2 else r1 * (1 + .07 * math.sin(i * 2.7)); pts.append((r * math.sin(a) * ex, -r * math.cos(a) * ey))
    return poli(pts) + 'Z'
def cab_peluche(x, y, s=1, cara='feliz', giro=0, mira=0):
    m = mira * 3; p = [pieza('peluche', forma(_puas(20, 32, 23), MEL), forma(_puas(18, 27, 20, .12), MEL2), circ(-17, -16, 6.4, PEL2), circ(17, -16, 6.4, PEL2), circ(-17, -16, 3.4, PEL), circ(17, -16, 3.4, PEL), circ(0, 0, 20, PEL)), elip(m, 8, 12, 8.6, '#fff')]
    ojos = lambda r=2.6: circ(-8 + m, -2, r, '#1d1b2c') + circ(8 + m, -2, r, '#1d1b2c') + circ(-7.1 + m, -3, .9, '#fff') + circ(8.9 + m, -3, .9, '#fff')
    nz = forma(f'M{n(-4+m)} 3.4 Q{n(m)} 1.4 {n(4+m)} 3.4 Q{n(2.6+m)} 7.4 {n(m)} 7.8 Q{n(-2.6+m)} 7.4 {n(-4+m)} 3.4Z', '#1d1b2c'); bo = linea(f'M{n(m)} 7.8 v2 q-2.6 2.8 -5.4 .8 M{n(m)} 9.8 q3 3 6.6 -.6', '#1d1b2c', 1.4)
    ce = lambda a, b: linea(f'M{n(-11.5+m)} {a} L{n(-5.5+m)} {b} M{n(11.5+m)} {a} L{n(5.5+m)} {b}', '#7A5226', 1.6)
    p.append({'feliz': lambda: ojos() + nz + bo, 'quieto': lambda: ojos() + nz + bo, 'risa': lambda: linea(f'M{n(-11+m)} -1 q3 -3.6 6 0 M{n(5+m)} -1 q3 -3.6 6 0', '#1d1b2c', 1.9) + nz + forma(f'M{n(-4.6+m)} 9 q4.6 7 9.2 0z', '#8E2A3C'),
              'miedo': lambda: ojos(2.9) + ce(-9, -11.6) + nz + linea(f'M{n(-5+m)} 11.6 q1.7 -2.4 3.4 0 q1.7 2.4 3.4 0 q1.7 -2.4 3.4 0', '#1d1b2c', 1.4), 'triste': lambda: ojos() + ce(-8, -10.4) + nz + linea(f'M{n(-4+m)} 13 q4 -3.6 8 0', '#1d1b2c', 1.5),
              'bravo': lambda: ojos() + ce(-10.4, -7.6) + nz + elip(m, 12, 3.6, 3.4, '#8E2A3C'), 'habla': lambda: ojos() + nz + elip(m, 11.6, 3.2, 2.8, '#8E2A3C'), 'guino': lambda: circ(-8 + m, -2, 2.6, '#1d1b2c') + circ(-7.1 + m, -3, .9, '#fff') + linea(f'M{n(5+m)} -1.4 q3 -3.4 6 0', '#1d1b2c', 1.9) + nz + bo,
              'pena': lambda: ojos() + ce(-8.6, -10.2) + nz + bo + elip(-12 + m, 5, 4, 2.6, '#EE8E7C', opacity=.75) + elip(12 + m, 5, 4, 2.6, '#EE8E7C', opacity=.75)}[cara]())
    return en(x, y, s, giro, False, *p)
def peluche(x, y, s=1, cara='feliz', bi=(40, 40), bd=(40, 40), pi=0, pd=0, giro=0, mira=0, cab=0, espejo=False, sentado=False):
    """el león de peluche de Dani, parado como muñeco. Mide unos 78 de alto con s=1"""
    br = lambda a, l: g(rect(-4.6, -3, 9.2, 19, PEL2 if l < 0 else PEL, 4.6), t=f'translate({l*11} -28) rotate({-l*a})')
    pi_ = lambda a, l: g(rect(-5.4, -2, 10.8, 16, PEL, 5), t=f'translate({l*6.4} -13) rotate({-l*a})')
    cola = linea('M13 -14 q12 0 11 -12', PEL2, 3.6) + forma(_puas(7, 5.6, 3.6), MEL, transform='translate(24 -28)')
    piernas = pi_(pi, -1) + pi_(pd, 1) if not sentado else elip(-11, -5, 8, 5.6, PEL) + elip(11, -5, 8, 5.6, PEL)
    c = cola + piernas + (br(bi[0], -1) if bi[0] < 100 else '') + (br(bd[0], 1) if bd[0] < 100 else '') + rect(-13, -34, 26, 27, '#F2D8AA', 11) + linea('M0 -30 v18', PEL2, 1.2, stroke_dasharray='2 3') + cab_peluche(0, -51, 1, cara, cab, mira) + (br(bi[0], -1) if bi[0] >= 100 else '') + (br(bd[0], 1) if bd[0] >= 100 else '')
    return en(x, y, s, giro, espejo, c)

# ------------------------------------------------------------------ Doña Polilla
def ala(c1, c2, c3, lado=1):
    return en(0, 0, 1, 0, lado < 0, forma('M4 -30 Q30 -66 58 -54 Q66 -30 40 -18 Q22 -12 4 -20Z', c1), forma('M4 -20 Q34 -16 40 -2 Q36 14 20 10 Q8 4 4 -10Z', c2), circ(44, -40, 7, c3), circ(44, -40, 3.4, c1), linea('M10 -28 Q28 -42 40 -52 M10 -24 Q26 -30 38 -28', c2, 1.5))
def polilla(x, y, s=1, cara='seria', bi=(30, 30), bd=(30, 30), libro=False, espejo=False):
    c = pieza('polilla', ala('#CDB9E6', '#B39AD6', '#F2E3B8'), ala('#CDB9E6', '#B39AD6', '#F2E3B8', -1),
        linea('M-4 -44 Q-10 -62 -20 -62 M4 -44 Q10 -62 20 -62', '#6B5A86', 2), linea('M-9 -57 l-1 -6 M-13 -60 l-2 -5 M-17 -61 l-3 -4 M9 -57 l1 -6 M13 -60 l2 -5 M17 -61 l3 -4', '#6B5A86', 1.4))
    c += elip(0, -14, 11, 16, '#8C7BB0') + linea('M-9 -14 q9 4 18 0 M-8 -7 q8 4 16 0', '#6B5A86', 1.6) + forma('M-12 -24 Q0 -16 12 -24 L8 -8 Q0 -14 -8 -8Z', '#E8A54B')
    h = [_p((-8, -22), 8, bi[0], -1), _p((8, -22), 8, bd[0], 1)]; m = [_p(h[0], 8, bi[1], -1), _p(h[1], 8, bd[1], 1)]
    c += linea(poli([(-8, -22), h[0], m[0]]) + poli([(8, -22), h[1], m[1]]), '#6B5A86', 3) + circ(*m[0], 2.2, '#6B5A86') + circ(*m[1], 2.2, '#6B5A86')
    c += circ(0, -36, 13, '#E9DFF5') + circ(-6, -36, 5.6, '#fff', stroke='#6B4A2B', stroke_width=1.7) + circ(6, -36, 5.6, '#fff', stroke='#6B4A2B', stroke_width=1.7) + linea('M-.6 -36.6 h1.2', '#6B4A2B', 1.7)
    c += {'seria': lambda: circ(-5.4, -35.6, 2.3, TINTA) + circ(6.4, -35.6, 2.3, TINTA) + linea('M-3 -27.4 h6', TINTA, 1.4), 'feliz': lambda: circ(-5.4, -36, 2.3, TINTA) + circ(6.4, -36, 2.3, TINTA) + circ(-4.7, -36.8, .8, '#fff') + circ(7.1, -36.8, .8, '#fff') + linea('M-4 -28.4 q4 4 8 0', TINTA, 1.4),
          'tierna': lambda: linea('M-8.4 -35.4 q2.6 -3 5.2 0 M3.6 -35.4 q2.6 -3 5.2 0', TINTA, 1.5) + linea('M-4 -28.4 q4 4 8 0', TINTA, 1.4) + circ(-10.6, -30, 2, CORAL, opacity=.4) + circ(10.6, -30, 2, CORAL, opacity=.4)}[cara]()
    return en(x, y, s, 0, espejo, c)
def polilla_sombra(x, y, s, c='#2A1F45', op=.55):
    return en(x, y, s, 0, False, forma('M4 -30 Q30 -66 58 -54 Q66 -30 40 -18 Q42 -8 40 -2 Q36 14 20 10 Q8 4 4 -10Z', c), en(0, 0, 1, 0, True, forma('M4 -30 Q30 -66 58 -54 Q66 -30 40 -18 Q42 -8 40 -2 Q36 14 20 10 Q8 4 4 -10Z', c)), elip(0, -14, 12, 17, c), circ(0, -36, 13, c), linea('M-4 -44 Q-10 -62 -22 -64 M4 -44 Q10 -62 22 -64', c, 3.4), opacity=op)

# ------------------------------------------------------------------ Teo, el teporingo (conejo de los volcanes: chico, café, orejas cortas y redondas)
TEP, TEP2, TEP3 = '#9A7350', '#7C5A3C', '#D9BE9C'
def teo(x, y, s=1, cara='feliz', bi=30, bd=30, giro=0, mira=0, espejo=False, bufanda=None):
    m = mira * 2.4; c = elip(0, -14, 15, 15, TEP) + elip(0, -11, 9.5, 11, TEP3) + elip(-8, -2, 7, 3.6, TEP2) + elip(8, -2, 7, 3.6, TEP2)
    br = lambda a, l: g(rect(-2.8, -2, 5.6, 12, TEP2, 2.8), t=f'translate({l*11} -21) rotate({-l*a})')
    c += br(bi, -1) + br(bd, 1) + elip(-8.6, -53, 5.6, 11, TEP, -12) + elip(8.6, -53, 5.6, 11, TEP, 12) + elip(-8.6, -52.4, 2.9, 7.6, '#E6A9A0', -12) + elip(8.6, -52.4, 2.9, 7.6, '#E6A9A0', 12) + elip(0, -36, 16, 13.5, TEP) + elip(m, -31, 8, 6, TEP3)
    if bufanda: c += rect(-11, -26, 22, 5, bufanda, 2.5) + rect(5, -24, 5, 11, bufanda, 2)
    ojo = lambda r=2.3: circ(-6.4 + m, -37, r, TINTA) + circ(6.4 + m, -37, r, TINTA) + circ(-5.6 + m, -37.9, .8, '#fff') + circ(7.2 + m, -37.9, .8, '#fff')
    nz = forma(f'M{n(-2+m)} -33.6 h4 l-2 2.4z', '#C2575F'); big = linea(f'M{n(-8+m)} -31 l-7 -1 M{n(-8+m)} -29.6 l-6.4 1.4 M{n(8+m)} -31 l7 -1 M{n(8+m)} -29.6 l6.4 1.4', '#5B4130', .8)
    c += big + {'feliz': lambda: ojo() + nz + linea(f'M{n(m)} -31.2 q-2.4 3 -4.6 1 M{n(m)} -31.2 q2.4 3 4.6 1', TINTA, 1.2), 'risa': lambda: linea(f'M{n(-8.8+m)} -36 q2.4 -3 4.8 0 M{n(4+m)} -36 q2.4 -3 4.8 0', TINTA, 1.5) + nz + forma(f'M{n(-3.4+m)} -30.4 q3.4 5.6 6.8 0z', '#8E2A3C'),
               'sorpresa': lambda: ojo(2.9) + nz + elip(m, -28.4, 1.9, 2.4, '#8E2A3C'), 'grita': lambda: linea(f'M{n(-8.8+m)} -38 l4.4 1.6 M{n(8.8+m)} -38 l-4.4 1.6', TINTA, 1.6) + nz + elip(m, -27.8, 4, 3.8, '#8E2A3C'), 'callado': lambda: ojo() + nz + linea(f'M{n(-2.4+m)} -29.4 h4.8', TINTA, 1.3), 'duerme': lambda: linea(f'M{n(-8.8+m)} -37 q2.4 2.4 4.8 0 M{n(4+m)} -37 q2.4 2.4 4.8 0', TINTA, 1.5) + nz}[cara]()
    return en(x, y, s, giro, espejo, c)

# ------------------------------------------------------------------ Don Goyo, el volcán
def goyo(x, y, s=1, cara='normal', humo='', rojo=0):
    """x, y: centro de la base. Mide 200 de alto y 380 de ancho con s=1"""
    d, u = grad([(0, '#8A6F66'), (.55, '#75594F'), (1, '#5C463F')])
    p = []; base = [f'<defs>{d}</defs>', forma('M-190 0 Q-110 -40 -72 -130 Q-56 -168 -34 -178 Q0 -170 34 -178 Q56 -168 72 -130 Q110 -40 190 0Z', u)]
    base.append(forma('M34 -178 Q56 -168 72 -130 Q110 -40 190 0 H70 Q60 -80 34 -178Z', '#4E3A35', opacity=.35))
    base.append(forma('M-66 -146 Q-54 -170 -34 -178 Q0 -168 34 -178 Q54 -170 66 -146 Q72 -128 60 -132 Q52 -120 44 -134 Q36 -124 28 -138 Q14 -128 0 -138 Q-14 -128 -28 -138 Q-36 -124 -44 -134 Q-52 -120 -60 -132 Q-72 -128 -66 -146Z', '#F6FAFD'))
    base.append(elip(0, -174, 33, 7, '#4A2E2A') + elip(0, -172.6, 26, 4.6, '#D9583B'))
    p.append(pieza('goyo', *base))
    ce = lambda a, b: linea(f'M-44 {a} Q-32 {a-6} -17 {b} M44 {a} Q32 {a-6} 17 {b}', '#3B2B27', 8)
    ojos = lambda r=7.5, py=0: circ(-29, -98, r + 5, '#fff') + circ(29, -98, r + 5, '#fff') + circ(-28, -97 + py, r, '#2B1A0C') + circ(30, -97 + py, r, '#2B1A0C') + circ(-25.4, -100 + py, r * .34, '#fff') + circ(32.6, -100 + py, r * .34, '#fff')
    nariz = elip(0, -80, 15, 11, '#A07E72') + elip(-4, -83, 5, 3, '#B89589')
    big = lambda dy=0: forma(f'M0 {-70+dy} Q-20 {-80+dy} -42 {-64+dy} Q-58 {-54+dy} -66 {-62+dy} Q-58 {-38+dy} -34 {-44+dy} Q-14 {-48+dy} 0 {-58+dy} Q14 {-48+dy} 34 {-44+dy} Q58 {-38+dy} 66 {-62+dy} Q58 {-54+dy} 42 {-64+dy} Q20 {-80+dy} 0 {-70+dy}Z', '#F6FAFD')
    cach = lambda o=.5, r=12: circ(-54, -76, r, '#E37B6B', opacity=o) + circ(54, -76, r, '#E37B6B', opacity=o)
    C = {'normal': lambda: ojos() + ce(-120, -116) + cach() + linea('M-13 -42 q13 9 26 0', '#3B2B27', 4) + nariz + big(),
         'apenado': lambda: ojos(7, 1) + ce(-114, -123) + cach(.7) + linea('M-12 -34 q12 -9 24 0', '#3B2B27', 4) + nariz + big(),
         'hipo': lambda: linea('M-39 -104 l18 7 l-18 7 M39 -104 l-18 7 l18 7', '#2B1A0C', 5) + ce(-122, -118) + cach(.7) + elip(0, -36, 11, 10, '#6B2430') + nariz + big(-3),
         'infla': lambda: ojos(6.5) + ce(-118, -121) + circ(-52, -62, 27, '#E37B6B') + circ(52, -62, 27, '#E37B6B') + circ(-58, -70, 6, '#F2A79B') + circ(46, -70, 6, '#F2A79B') + elip(0, -40, 6, 4, '#6B2430') + nariz + big(),
         'toma': lambda: linea('M-40 -97 q11 -10 22 0 M18 -97 q11 -10 22 0', '#2B1A0C', 5) + ce(-118, -118) + cach(.6) + elip(0, -38, 9, 8, '#6B2430') + nariz + big(-2),
         'susto': lambda: ojos(6.5) + circ(-29, -98, 16, 'none', stroke='#fff', stroke_width=5) + circ(29, -98, 16, 'none', stroke='#fff', stroke_width=5) + ce(-134, -130) + elip(0, -30, 17, 17, '#6B2430') + nariz + big(-6),
         'risa': lambda: linea('M-41 -95 q12 -13 24 0 M17 -95 q12 -13 24 0', '#2B1A0C', 5.5) + ce(-120, -118) + cach(.7) + forma('M-26 -46 Q0 6 26 -46Z', '#6B2430') + elip(0, -30, 11, 6, '#E37B6B') + nariz + big(-2),
         'duerme': lambda: linea('M-41 -98 q12 10 24 0 M17 -98 q12 10 24 0', '#2B1A0C', 5) + ce(-116, -116) + cach(.5) + elip(0, -38, 6, 5, '#6B2430') + nariz + big()}
    p.append(C[cara]()); return en(x, y, s, 0, False, humo, *p)

# ------------------------------------------------------------------ Eco, el loro
def loro(x, y, s=1, cara='feliz', pose='posado', espejo=False, c=('#4DB05C', '#2F8B45', '#F9D24A', '#E8556B'), giro=0):
    """mira a la derecha; x, y: donde pone las patas"""
    p = [linea('M-3 0 v-4 M4 0 v-4', '#8A5A2B', 2.4)]
    p.append(forma('M-10 -10 Q-26 6 -30 26 Q-18 20 -14 24 Q-8 10 0 -6Z', c[1]) + forma('M-12 -6 Q-20 8 -20 22 Q-12 14 -6 -4Z', c[3]))
    if pose == 'vuela': p.append(forma('M-2 -30 Q-30 -62 -46 -58 Q-42 -50 -48 -46 Q-40 -42 -42 -36 Q-30 -32 -6 -14Z', c[1]))
    p.append(elip(0, -20, 14, 18, c[0], 12) + elip(5, -18, 8, 12, c[2], 12))
    p.append(forma('M2 -30 Q30 -58 48 -52 Q42 -44 48 -40 Q38 -36 40 -30 Q26 -26 4 -12Z', c[1]) + forma('M8 -26 Q26 -44 38 -44 Q28 -30 10 -18Z', c[3]) if pose == 'vuela' else forma('M-10 -32 Q-22 -16 -14 2 Q0 -6 4 -28Z', c[1]) + forma('M-10 -24 Q-16 -12 -12 -2 Q-4 -10 -2 -22Z', c[3]))
    p.append(circ(5, -42, 13, c[0]) + elip(9, -42, 8.4, 8.8, '#fff'))
    p.append(forma('M0 -53 Q-4 -64 -10 -64 Q-6 -58 -8 -54Z M5 -54 Q4 -66 -1 -69 Q0 -60 -2 -54Z', c[3]))
    ojo = circ(9, -43.5, 2.8, TINTA) + circ(10, -44.6, 1, '#fff')
    pico = {'abre': forma('M15 -49 Q27 -48 26 -38 Q20 -42 15 -41Z', '#F2A51D') + forma('M15 -37 Q22 -36 22 -31 Q15 -30 13 -36Z', '#D98A12')}.get('abre' if cara in ('habla', 'grita', 'sorpresa') else '', forma('M15 -48 Q27 -46 24 -33 Q20 -36 14 -37Z', '#F2A51D') + linea('M15 -41 Q20 -41 24 -39', '#B87412', 1))
    p.append({'feliz': ojo, 'habla': ojo, 'grita': linea('M6 -46 l6 2.6', TINTA, 2) + circ(9.4, -42.6, 1.8, TINTA), 'sorpresa': circ(9, -43.5, 4, TINTA) + circ(10.6, -45, 1.5, '#fff'), 'tierna': linea('M5.6 -42 q3.4 -4 6.8 0', TINTA, 1.9)}[cara] + pico)
    return en(x, y, s, giro, espejo, *p)

# ------------------------------------------------------------------ Elefante, camello, caballo y los Reyes
def elefante(x, y, s=1, trompa='abajo', c='#9FB0C2', c2='#8699AE', cara='feliz', manta=None, espejo=False, camina=False, jinete=''):
    """mira a la derecha; mide 100 de ancho y 88 de alto"""
    L = [(-28, 8), (-10, -6), (18, 6), (34, -8)] if camina else [(-28, 0), (-10, 0), (18, 0), (34, 0)]
    pata = lambda X, a, k: g(rect(-7, -2, 14, 32, k, 5) + linea('M-4 28.6 h2 M1 28.6 h2', '#E8EDF2', 1.8), t=f'translate({X} -30) rotate({a})')
    T = {'abajo': 'M52 -58 Q66 -52 64 -34 Q62 -22 70 -20', 'arriba': 'M52 -58 Q70 -56 70 -76 Q69 -88 60 -92', 'enfrente': 'M52 -58 Q70 -54 78 -62 Q86 -70 92 -64'}[trompa]
    p = [linea('M-38 -48 Q-50 -40 -46 -26', c2, 3.4), circ(-46, -24, 3, '#5F7186'), pata(*L[1], c2), pata(*L[2], c2), forma('M-40 -36 Q-42 -70 -8 -72 Q30 -74 40 -52 Q44 -22 26 -20 H-28 Q-40 -20 -40 -36Z', c), pata(*L[0], c), pata(*L[3], c)]
    if manta: p.append(forma('M-24 -71 Q-2 -75 18 -72 L22 -38 Q-2 -34 -26 -38Z', manta[0]) + linea('M-25 -42 Q-2 -38 21 -42', manta[1], 3.4) + ''.join(circ(X, -36.5, 2, manta[1]) for X in (-22, -12, -2, 8, 18)))
    p.append(jinete)
    ojo = {'feliz': circ(50, -62, 2.6, TINTA) + circ(50.9, -63, .9, '#fff'), 'risa': linea('M46 -61 q3.4 -4 6.8 0', TINTA, 2), 'sorpresa': circ(50, -62, 3.4, TINTA) + circ(51.3, -63.3, 1.3, '#fff')}[cara]
    p.append(circ(42, -58, 20, c) + linea(T, c, 11) + linea('M54 -46 Q60 -42 64 -46', '#fff', 4) + forma('M34 -76 Q12 -84 10 -58 Q12 -38 32 -42 Q42 -56 34 -76Z', c2) + forma('M31 -70 Q17 -74 16 -58 Q18 -46 30 -48 Q36 -58 31 -70Z', '#C9B3C4') + ojo + circ(47, -53, 3, '#F29BB0', opacity=.6))
    return en(x, y, s, 0, espejo, *p)
def camello(x, y, s=1, manta=None, espejo=False, jinete='', cara='feliz', camina=False):
    C1, C2 = '#D9A55E', '#C08C46'; L = [(-26, 8), (-14, -8), (14, 8), (26, -8)] if camina else [(-26, 0), (-14, 0), (14, 0), (26, 0)]
    pata = lambda X, a, k: g(rect(-3.4, -2, 6.8, 38, k, 3) + rect(-4.4, 32, 9.4, 5, '#8A5E2C', 2), t=f'translate({X} -36) rotate({a})')
    p = [linea('M-32 -52 Q-42 -46 -38 -32', C2, 3), pata(*L[1], C2), pata(*L[2], C2), forma('M-33 -44 Q-34 -60 -20 -60 Q-10 -84 4 -62 Q20 -62 30 -56 Q36 -34 22 -32 H-20 Q-33 -32 -33 -44Z', C1), pata(*L[0], C1), pata(*L[3], C1), linea('M26 -48 Q44 -44 44 -76', C1, 11)]
    if manta: p.append(forma('M-20 -61 Q-8 -78 6 -63 L10 -36 Q-6 -32 -22 -37Z', manta[0]) + linea('M-21 -41 Q-6 -37 9 -40', manta[1], 3) + ''.join(circ(X, -35.5, 1.8, manta[1]) for X in (-18, -10, -2, 6)))
    p.append(jinete)
    ojo = circ(50, -84, 2.3, TINTA) + circ(50.8, -84.9, .8, '#fff') if cara == 'feliz' else linea('M46.6 -83 q3.2 -3.6 6.4 0', TINTA, 1.8)
    p.append(forma('M40 -88 l-1 -9 l7 6z', C2) + elip(50, -82, 12, 8.4, C1, 10) + elip(60, -78.6, 6, 5.4, '#E8BE82', 10) + ojo + circ(62.6, -80, 1, TINTA) + linea('M57 -75 q4 2 7 -.6', TINTA, 1.3) + linea('M41 -76 Q50 -72 57 -84', '#B83A4C', 1.8))
    return en(x, y, s, 0, espejo, *p)
def corcel(x, y, s=1, manta=None, espejo=False, jinete='', camina=False, c='#F1ECE4', c2='#D8D0C4', crin='#8B8178'):
    L = [(-26, 10), (-15, -8), (16, 8), (27, -12)] if camina else [(-26, 0), (-15, 0), (16, 0), (27, 0)]
    pata = lambda X, a, k: g(rect(-3.6, -2, 7.2, 36, k, 3) + rect(-4.4, 31, 8.8, 5.4, '#5B5048', 2), t=f'translate({X} -34) rotate({a})')
    p = [linea('M-32 -50 q-14 8 -9 30', crin, 6), pata(*L[1], c2), pata(*L[2], c2), elip(0, -46, 34, 16, c), pata(*L[0], c), pata(*L[3], c), forma('M18 -50 L30 -84 L46 -78 L36 -40Z', c)]
    if manta: p.append(forma('M-18 -62 Q-2 -64 14 -62 L17 -34 Q-2 -29 -20 -33Z', manta[0]) + linea('M-19 -38 Q-2 -34 16 -38', manta[1], 3) + ''.join(circ(X, -32, 1.8, manta[1]) for X in (-16, -8, 0, 8, 14)))
    p.append(jinete)
    p.append(elip(44, -76, 13.6, 8.2, c, 24) + elip(53, -71, 5, 4.6, '#E3C9BE') + forma('M33 -86 l1 -10 l7 8z', c2) + linea('M30 -88 q-10 14 -10 34', crin, 6) + circ(43, -80, 2.2, TINTA) + circ(43.8, -80.8, .8, '#fff') + linea('M48 -67 q4 2 7 -1', TINTA, 1.3) + linea('M47 -83.4 L49.6 -68.6', '#7B4FD6', 1.8))
    return en(x, y, s, 0, espejo, *p)
REYES = {'melchor': dict(piel='#F0C9A4', barba='#F2F2F2', tun='#7B4FD6', capa='#5B3BB0', cor='#F9D24A', joya='#E8556B'), 'gaspar': dict(piel='#E8B48A', barba='#A5562B', tun='#2F9E6B', capa='#1F7A50', cor='#F9D24A', joya='#4A8FE0'), 'baltasar': dict(piel='#7A4A2C', barba='#2B1A10', tun='#3178C9', capa='#1F559B', cor='#F2A51D', joya='#fff')}
def rey(q, x, y, s=1, cara='feliz', bi=(35, 60), bd=(35, 60), mira=0, regalo=None, espejo=False, montado=True, en_d=''):
    """de la cintura para arriba (montado). x, y: donde se sienta"""
    R = REYES[q]; m = mira * 2; P = R['piel']
    hi, hd = _p((-9, -21), 9, bi[0], -1), _p((9, -21), 9, bd[0], 1); mi, md = _p(hi, 9, bi[1], -1), _p(hd, 9, bd[1], 1)
    p = [forma('M-11 -27 Q-22 -6 -19 8 H19 Q22 -6 11 -27Z', R['capa']), forma('M-9 -26 H9 L12 6 H-12Z', R['tun']), linea('M0 -24 V5', R['cor'], 2.4), rect(-13, 1, 26, 5, R['cor'], 2)]
    p += [linea(poli([(-9, -21), hi, mi]), R['tun'], 6.4) + circ(*mi, 3.1, P), linea(poli([(9, -21), hd, md]), R['tun'], 6.4) + circ(*md, 3.1, P), g(en_d, t=f'translate({n(md[0])} {n(md[1])})') if en_d else '']
    p += [circ(0, -36, 11.5, P), forma('M-11.6 -37 Q-12 -20 0 -16 Q12 -20 11.6 -37 Q8 -31 0 -32 Q-8 -31 -11.6 -37Z', R['barba'])]
    oj = {'feliz': lambda: circ(-4 + m, -38, 1.7, TINTA) + circ(4 + m, -38, 1.7, TINTA), 'risa': lambda: linea(f'M{n(-6+m)} -37.4 q2 -2.6 4 0 M{n(2+m)} -37.4 q2 -2.6 4 0', TINTA, 1.4), 'apenado': lambda: circ(-4 + m, -38, 1.7, TINTA) + circ(4 + m, -38, 1.7, TINTA) + linea(f'M{n(-6.6+m)} -41 l4 -1.6 M{n(6.6+m)} -41 l-4 -1.6', TINTA, 1.2), 'sorpresa': lambda: circ(-4 + m, -38, 2.2, TINTA) + circ(4 + m, -38, 2.2, TINTA)}[cara]()
    bo = elip(m, -28, 2.6, 2.4, '#8E2A3C') if cara in ('sorpresa', 'risa') else linea(f'M{n(-3+m)} -28.6 q3 {"2.4" if cara=="feliz" else "-2"} 6 0', '#8E2A3C', 1.5)
    p += [oj, elip(m, -34, 1.8, 1.4, P, stroke='#00000022', stroke_width=.6), bo]
    if q == 'baltasar': p.append(elip(0, -47, 13, 7, '#F6F1E4') + linea('M-11 -46 Q0 -54 11 -46 M-9 -50 Q0 -56 9 -50', '#D9CFB4', 1.4) + forma('M-8 -51 L-8 -60 L-4 -55 L0 -62 L4 -55 L8 -60 L8 -51 Q0 -48 -8 -51Z', R['cor']) + circ(0, -47.6, 2.2, R['joya']))
    else: p.append(forma('M-11 -43 Q0 -49 11 -43 L12 -57 L6.4 -50 L0 -59 L-6.4 -50 L-12 -57Z', R['cor']) + circ(0, -48.6, 2, R['joya']) + circ(-6.4, -47, 1.4, '#fff') + circ(6.4, -47, 1.4, '#fff'))
    return en(x, y, s, 0, espejo, *p)
