# gente2.py: personajes de las aventuras en inglés
from arte import *
from arte import _p

# ------------------------------------------------------------------ Pip y los dragones grandes
DRA = {'pip': ('#8E6BD8', '#6F4FBB', '#F6DE8D', '#F2A51D'), 'rojo': ('#E0605A', '#BF453F', '#F9D9A0', '#F2A51D'), 'verde': ('#4FAE73', '#358A56', '#F3E7A6', '#E8556B'), 'azul': ('#4C93D6', '#3474B4', '#DDF0FA', '#F9D24A')}
def dragon(x, y, s=1, q='pip', cara='feliz', espejo=False, bi=(30, 40), bd=(30, 40), mira=0, cab=0, vuela=False, giro=0):
    """de frente, algo gordito; mide 84 de alto con s=1"""
    C, C2, B, K = DRA[q]; m = mira * 3
    al = lambda l: en(l * 13, -36, 1, 0, l < 0, forma('M0 4 Q10 -26 34 -28 Q28 -18 33 -12 Q24 -12 26 -3 Q18 -5 16 4 Q8 0 0 10Z', C2) + linea('M3 3 L30 -25 M6 5 L24 -4', C, 1.6), )
    p = [al(1), al(-1), forma('M12 -12 Q34 -6 40 -20 Q44 -28 38 -34 L50 -36 L46 -24 Q42 2 12 0Z', C2)]
    p += [elip(-10, -4, 9, 6, C2), elip(10, -4, 9, 6, C2), linea('M-14 -1.6 v-2 M-10 -1 v-2 M-6 -1.6 v-2 M14 -1.6 v-2 M10 -1 v-2 M6 -1.6 v-2', '#fff', 1.4), elip(0, -24, 19, 22, C), elip(0, -20, 12, 17, B), linea('M-10 -26 q10 4 20 0 M-11.4 -19 q11 4 22.8 0 M-10.4 -12 q10 4 20.8 0', C, 1.4, opacity=.45)]
    h = [_p((-15, -32), 8, bi[0], -1), _p((15, -32), 8, bd[0], 1)]; ma = [_p(h[0], 8, bi[1], -1), _p(h[1], 8, bd[1], 1)]
    br = linea(poli([(-15, -32), h[0], ma[0]]), C, 7) + linea(poli([(15, -32), h[1], ma[1]]), C, 7)
    ca = [forma('M-13 -20 L-19 -34 L-6 -25Z M13 -20 L19 -34 L6 -25Z', K), forma('M0 -24 l5 -8 l-10 0z', K), elip(0, -8, 21, 18.5, C), elip(m, -1, 14.5, 9.6, B), circ(-4.6 + m, -5, 1.4, C2), circ(4.6 + m, -5, 1.4, C2), circ(-15 + m * .5, -2, 3.4, '#F28FA0', opacity=.7), circ(15 + m * .5, -2, 3.4, '#F28FA0', opacity=.7)]
    ojo = lambda r=4.4: circ(-8 + m, -13, r + 1.4, '#fff') + circ(8 + m, -13, r + 1.4, '#fff') + circ(-7.4 + m, -12.6, r * .72, TINTA) + circ(8.6 + m, -12.6, r * .72, TINTA) + circ(-6.4 + m, -13.8, 1.1, '#fff') + circ(9.6 + m, -13.8, 1.1, '#fff')
    ca.append({'feliz': lambda: ojo() + linea(f'M{n(-6+m)} 1.6 q6 5 12 0', TINTA, 1.7), 'triste': lambda: ojo() + linea(f'M{n(-13+m)} -20 l7 -2.4 M{n(13+m)} -20 l-7 -2.4', TINTA, 1.6) + linea(f'M{n(-5+m)} 4.4 q5 -4.4 10 0', TINTA, 1.7),
               'risa': lambda: linea(f'M{n(-12+m)} -12 q4 -5 8 0 M{n(4+m)} -12 q4 -5 8 0', TINTA, 2) + forma(f'M{n(-7+m)} .6 q7 10 14 0z', '#8E2A3C') + elip(m, 4.4, 3, 1.4, '#F28C9A'), 'sopla': lambda: linea(f'M{n(-12+m)} -13 q4 -4 8 0 M{n(4+m)} -13 q4 -4 8 0', TINTA, 2) + circ(-12 + m, -1, 5, '#F2A3B0') + circ(12 + m, -1, 5, '#F2A3B0') + elip(m, 2.6, 3.4, 3.2, '#8E2A3C'),
               'burla': lambda: linea(f'M{n(-12+m)} -12 q4 -5 8 0 M{n(4+m)} -12 q4 -5 8 0', TINTA, 2) + forma(f'M{n(-9+m)} -.4 q9 13 18 0z', '#8E2A3C') + forma(f'M{n(-6+m)} 0 l2 3.4 l2 -3z M{n(2+m)} .4 l2 3 l2 -3.4z', '#fff'), 'sorpresa': lambda: ojo(5) + elip(m, 3.4, 3, 3.8, '#8E2A3C'), 'preocupa': lambda: ojo() + linea(f'M{n(-13+m)} -20 l7 -2.4 M{n(13+m)} -20 l-7 -2.4', TINTA, 1.6) + linea(f'M{n(-6+m)} 3.6 q2 -3 4 0 q2 3 4 0 q2 -3 4 0', TINTA, 1.6)}[cara]())
    alto = max(max(bi), max(bd)) > 100; cabz = en(0, -48, 1, cab, False, *ca)
    return en(x, y, s, giro, espejo, *p, ('' if alto else br) + cabz + (br if alto else ''))
def burbuja(x, y, r, op=.55): return circ(x, y, r, '#CFF1FF', opacity=op, stroke='#8FD3F0', stroke_width=max(1.2, r * .05)) + linea(f'M{n(x-r*.62)} {n(y-r*.1)} Q{n(x-r*.56)} {n(y-r*.6)} {n(x-r*.1)} {n(y-r*.66)}', '#fff', max(1.4, r * .11)) + circ(x + r * .5, y + r * .46, max(1, r * .09), '#fff') + linea(f'M{n(x+r*.18)} {n(y+r*.82)} Q{n(x+r*.7)} {n(y+r*.66)} {n(x+r*.82)} {n(y+r*.16)}', '#F7B6D6', max(1.2, r * .07), opacity=.8)
def fuego(x, y, s=1, espejo=False, giro=0): return en(x, y, s, giro, espejo, forma('M0 0 Q16 -16 34 -12 Q28 -6 46 -4 Q32 2 40 10 Q24 8 26 14 Q10 14 0 0Z', '#F2A51D'), forma('M2 0 Q14 -8 24 -6 Q20 -2 30 0 Q20 4 22 8 Q10 8 2 0Z', '#FFE27A'))
def gatito(x, y, s=1, cara='feliz', espejo=False, giro=0, c='#F2A24A', c2='#D9822B'):
    p = [linea('M12 -8 Q26 -8 23 -24', c2, 4.4), elip(0, -11, 13, 12, c), elip(0, -8, 7.6, 8.6, '#FFF0D8'), elip(-6, -1.6, 5, 3, '#FFF0D8'), elip(6, -1.6, 5, 3, '#FFF0D8'), forma('M-13 -32 L-13 -47 L-2 -39Z M13 -32 L13 -47 L2 -39Z', c), forma('M-10.6 -36 L-11 -42.6 L-5.6 -39Z M10.6 -36 L11 -42.6 L5.6 -39Z', '#F7B6C0'), elip(0, -30, 15.4, 13, c), linea('M0 -42.6 v5 M-5 -41.6 v4 M5 -41.6 v4', c2, 2), elip(0, -25.6, 7.6, 5.4, '#FFF0D8')]
    o = lambda r=2.5: circ(-6.4, -31, r, TINTA) + circ(6.4, -31, r, TINTA) + circ(-5.5, -32, .9, '#fff') + circ(7.3, -32, .9, '#fff'); nz = forma('M-2 -28 h4 l-2 2.4z', '#D9667A'); b = linea('M-9 -26 l-7 -1.4 M-9 -24.4 l-6.4 1.4 M9 -26 l7 -1.4 M9 -24.4 l6.4 1.4', '#A8621E', .8)
    p.append(b + {'feliz': lambda: o() + nz + linea('M0 -25.6 q-2.4 3 -4.6 1 M0 -25.6 q2.4 3 4.6 1', TINTA, 1.2), 'miedo': lambda: o(2.8) + linea('M-10.4 -36.6 l5.4 -2 M10.4 -36.6 l-5.4 -2', TINTA, 1.2) + nz + elip(0, -22.8, 2.4, 2.4, '#8E2A3C'), 'risa': lambda: linea('M-9 -30 q2.6 -3.2 5.2 0 M3.8 -30 q2.6 -3.2 5.2 0', TINTA, 1.6) + nz + forma('M-3.6 -24.8 q3.6 5.6 7.2 0z', '#8E2A3C')}[cara]())
    return en(x, y, s, giro, espejo, *p)

# ------------------------------------------------------------------ animales del tren
def jirafa(x, y, s=1, cara='feliz', espejo=False, cuello=1.0, come=False):
    """cabeza y cuello (el resto va dentro del vagón o detrás de algo). x, y: base del cuello; mira a la derecha"""
    L = 74 * cuello; C, M, H = '#F6CE62', '#C5823A', '#8A5426'
    p = [forma(f'M-11 0 L-6 {n(-L)} H8 L13 0Z', C), linea(f'M-9 -6 L-6 {n(-L-2)}', H, 4)]
    for i, (dx, dy) in enumerate([(3, .12), (-1, .32), (5, .46), (0, .64), (4, .82)]): p.append(elip(dx, -L * dy, 3.6, 4.6, M, 20 * (-1) ** i))
    h = [linea('M-2 -16 L-4 -27 M6 -16 L7 -27', H, 2.6), circ(-4, -28, 3, H), circ(7, -28, 3, H), elip(-13, -12, 7, 3.6, C, 24), elip(-13, -12, 4, 1.9, '#E9A8A0', 24), elip(3, -8, 13, 11, C), elip(13, -3.6, 10, 7.4, '#FBE3A0'), circ(18, -6, 1, H), circ(15, -7, 1, H), circ(-2, -14, 2.4, M)]
    h.append({'feliz': circ(4, -11, 2.7, TINTA) + circ(5, -12, .9, '#fff') + linea('M10 .4 q4 2.4 8 -1.4', TINTA, 1.5), 'risa': linea('M0 -10 q3.6 -4 7.2 0', TINTA, 1.9) + forma('M8 -.6 q5 6.6 10 -1.4z', '#8E2A3C'), 'come': linea('M0 -10 q3.6 -4 7.2 0', TINTA, 1.9) + circ(12, .4, 3.6, '#E9B55A') + linea('M20 -1 l9 -3 M20 0 l9 3', '#3C9460', 2.6) + elip(30, -5, 5, 2.6, '#4FAE5C', -20) + elip(30, 4, 5, 2.6, '#4FAE5C', 20), 'sorpresa': circ(4, -11, 3.6, TINTA) + circ(5.4, -12.4, 1.3, '#fff') + elip(15, 1.6, 2.6, 2.4, '#8E2A3C')}[cara])
    return en(x, y, s, 0, espejo, *p, en(1, -L, 1, 0, False, *h))
def hipo(x, y, s=1, cara='duerme', espejo=False, cuerpo=True):
    """hipopótamo echado, de frente. Mide 84 de ancho"""
    C, C2 = '#A58BB5', '#8C729D'; p = []
    if cuerpo: p += [elip(14, -22, 40, 23, C2), elip(44, -4, 10, 5, C2)]
    p += [circ(-20, -42, 6, C2), circ(10, -42, 6, C2), circ(-20, -42, 3, '#E7B3C4'), circ(10, -42, 3, '#E7B3C4'), elip(-5, -30, 21, 17, C), elip(-5, -14, 27, 15, '#B9A1C8'), elip(-14, -20, 2.6, 1.8, C2), elip(4, -20, 2.6, 1.8, C2), circ(-24, -13, 4, '#EFA3B4', opacity=.6), circ(14, -13, 4, '#EFA3B4', opacity=.6)]
    p.append({'duerme': linea('M-16 -33 q3.4 3.2 6.8 0 M-1 -33 q3.4 3.2 6.8 0', TINTA, 1.9) + linea('M-13 -8 q8 4 16 0', TINTA, 1.7), 'uno': linea('M-16 -33 q3.4 3.2 6.8 0', TINTA, 1.9) + circ(2.6, -33.4, 3.2, TINTA) + circ(3.7, -34.6, 1.1, '#fff') + linea('M-13 -8 q8 4 16 0', TINTA, 1.7), 'risa': linea('M-16 -32 q3.4 -4 6.8 0 M-1 -32 q3.4 -4 6.8 0', TINTA, 1.9) + forma('M-16 -11 q11 13 22 0z', '#8E2A3C') + rect(-10, -11, 4, 4, '#fff', 1) + rect(-3, -11, 4, 4, '#fff', 1), 'feliz': circ(-12.6, -33.4, 2.9, TINTA) + circ(2.6, -33.4, 2.9, TINTA) + circ(-11.6, -34.5, 1, '#fff') + circ(3.6, -34.5, 1, '#fff') + linea('M-13 -9 q8 5 16 0', TINTA, 1.7)}[cara])
    return en(x, y, s, 0, espejo, *p)
def luciernaga(x, y, s=1, brillo=26, espejo=False, giro=0):
    h = halo(0, 0, brillo, '#FFF1A0', .95) if brillo else ''
    return en(x, y, s, giro, espejo, h, elip(-3, -8, 6, 3.4, '#E6F6FF', -30, opacity=.9), elip(3, -9, 6, 3.4, '#E6F6FF', 20, opacity=.9), elip(4, 0, 7, 5.4, '#FFE45C', 12), elip(-3, -1, 5.4, 4.6, '#7A4A2A'), circ(-8, -2, 4.2, '#8F5A34'), circ(-9.4, -2.6, 1.2, TINTA), circ(-6.6, -2.8, 1.2, TINTA), linea('M-9.6 -.4 q1.4 1.2 2.8 0', TINTA, .9), linea('M-9 -6 q-2 -4 -5 -4 M-7 -6 q0 -4 2 -5', '#5B3A20', 1))

# ------------------------------------------------------------------ el trenecito
def rueda(x, y, r=8): return circ(x, y, r, '#3A3550') + circ(x, y, r * .62, '#F9D24A') + circ(x, y, r * .24, '#3A3550') + linea(f'M{n(x-r*.6)} {n(y)} h{n(r*1.2)} M{n(x)} {n(y-r*.6)} v{n(r*1.2)}', '#3A3550', 1.2)
def humo_tren(x, y, k=3, s=1): return ''.join(circ(x - i * 13 * s, y - i * 9 * s, (6 + i * 3) * s, '#fff', opacity=n(.95 - i * .16)) for i in range(k))
def loco(x, y, s=1, dentro='', humo=3, cara=False):
    """locomotora que va a la derecha; x: parte de atrás, y: riel. Mide 92 de ancho; adentro va quien maneja (coordenadas: centro de la ventana)"""
    p = [humo_tren(68, -66, humo) if humo else '', rect(0, -60, 38, 46, '#D9485F', 5), rect(-4, -66, 46, 9, '#8E2A3C', 4), rect(7, -53, 24, 23, '#FFE9B8', 4)]
    p += [recorte(rect(7, -53, 24, 23, '#000', 4), en(19, -30, 1, 0, False, dentro)) if dentro else '', rect(34, -42, 46, 28, '#E8556B', 9), rect(44, -42, 5, 28, '#F9D24A'), rect(62, -42, 5, 28, '#F9D24A'), forma('M58 -42 L55 -60 H75 L72 -42Z', '#3A3550'), rect(53, -64, 24, 6, '#F9D24A', 3), elip(42, -43, 6, 5, '#F9D24A'), rect(-2, -17, 88, 7, '#3A3550', 3), forma('M82 -17 L96 -3 H80Z', '#F9D24A')]
    p += [circ(81, -32, 5.4, '#FFF3C4', stroke='#3A3550', stroke_width=2)]
    p += [rueda(12, -8), rueda(36, -8), rueda(60, -7, 7), rueda(76, -7, 7)]
    return en(x, y, s, 0, False, *p)
def vagon(x, y, s=1, c='#4A8FE0', c2='#2F6FB8', dentro='', w=62):
    """vagón abierto; dentro se dibuja detrás de la pared (coordenadas: centro del borde de arriba)"""
    return en(x, y, s, 0, False, recorte(rect(-70, -190, w + 140, 164, '#000'), en(w / 2, -30, 1, 0, False, dentro)) if dentro else '', rect(0, -34, w, 22, c, 4), rect(0, -34, w, 6, c2, 3), rect(6, -24, w - 12, 5, '#fff', 2.5, opacity=.55), rect(-6, -15, w + 10, 5, '#3A3550', 2.5), rueda(13, -8), rueda(w - 13, -8))
def via(y, x0=-10, x1=410, c='#8A6A4A'):
    return ''.join(rect(x, y + 1, 10, 6, c, 2) for x in range(int(x0), int(x1), 20)) + rect(x0, y - 1, x1 - x0, 3.4, '#8E97A3')
def pastel(x, y, s=1, velas=True, chistoso=False):
    p = [elip(0, 0, 27, 5, '#fff'), elip(0, 0, 27, 5, 'none', stroke='#CBD3DB', stroke_width=1.2)]
    if not chistoso: p += [rect(-20, -18, 40, 18, '#F7C6D3', 4), forma('M-20 -14 Q-15 -6 -10 -13 Q-5 -5 0 -13 Q5 -6 10 -13 Q15 -5 20 -14 V-18 H-20Z', '#fff'), rect(-13, -31, 26, 14, '#FBE3EA', 4), forma('M-13 -27 Q-9 -20 -5 -26 Q0 -19 5 -26 Q9 -20 13 -27 V-31 H-13Z', '#E8556B')] + ([linea('M-6 -31 v-8 M0 -31 v-9 M6 -31 v-8', '#4A8FE0', 2.4)] + [elip(X, Y, 1.9, 3, '#F9B233') for X, Y in ((-6, -42), (0, -43.4), (6, -42))] if velas else [])
    else: p += [forma('M-22 0 Q-26 -14 -12 -16 Q-14 -28 2 -27 Q18 -28 14 -15 Q27 -12 22 0Z', '#F7C6D3'), forma('M-12 -16 Q-14 -28 2 -27 Q18 -28 14 -15 Q8 -9 3 -15 Q-2 -8 -6 -14 Q-10 -10 -12 -16Z', '#fff'), en(-15, -13, .5, -30, False, forma('M-14 -4 Q0 12 16 -6 Q12 10 -2 9 Q-12 8 -14 -4Z', '#F9D24A')), en(13, -9, .5, 20, False, forma('M-14 -4 Q0 12 16 -6 Q12 10 -2 9 Q-12 8 -14 -4Z', '#F9D24A'))] + [circ(X, Y, 2.6, '#C2314A') for X, Y in ((-5, -20), (4, -21.4), (10, -18), (-2, -7), (4, -5))] + [''.join(circ(X + 2.6 * math.cos(a), Y + 2.6 * math.sin(a), 1.8, c) for a in [i * 1.257 for i in range(5)]) + circ(X, Y, 1.5, '#F9D24A') for X, Y, c in ((-10, -26, '#fff'), (9, -27, '#8FC7F0'), (18, -4, '#fff'), (-19, -5, '#F59AC2'))]
    return en(x, y, s, 0, False, *p)
def torre(x, y, s=1, c='#C9B8A4', c2='#B09D86', h=150):
    p = [rect(-26, -h, 52, h, c), rect(8, -h, 18, h, c2, opacity=.6), rect(-34, -h - 12, 68, 16, c), ''.join(rect(X, -h - 24, 12, 14, c) for X in (-34, -15, 4, 22)), forma(f'M-9 {n(-h+46)} V{n(-h+30)} a9 9 0 0 1 18 0 V{n(-h+46)}Z', '#5B4A3C')]
    p += [rect(X, Y, 11, 5, c2, 1.5) for X, Y in ((-20, -h + 60), (4, -h + 74), (-14, -h + 96), (8, -h + 112), (-21, -h + 124))]; return en(x, y, s, 0, False, *p)
