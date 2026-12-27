"""Feliz Navidad con vida: 16 s que se repiten sin corte."""
import sys
from luces import *
from felinos import F, COLAS
T, FPS = 16., 30
BAILE = 11.2                                                                  # de aqui al final prenden todas juntas y los felinos bailan
baile = lambda t: ven(t, BAILE - .1, T, .45)
compas = lambda t, f=0.: np.sin(TAU * ((t - BAILE) / 2.4 + f))

# ================================================================== serie de luces
N = N
def objetivo(t):
    t %= T; on = np.zeros(N)
    if t < 5.6: on[(np.arange(N) + int(t / .7 + 1e-6)) % 2 == 0] = 1            # se alternan
    elif t < BAILE:                                                           # corre por la guirnalda, de arriba a abajo
        p = (t - 5.6) / 2.8 * N; k = (p - np.arange(N)) % 12; on[k < 5] = 1
    else: on[:] = ((t - BAILE) % 1.2) < .74                                    # prenden y apagan todas
    return on
_n = int(T * 120); _v = np.zeros((2 * _n, N), np.float32); _e = np.zeros(N)
for j in range(2 * _n):
    o = objetivo(j / 120); _e += (o - _e) * np.where(o > _e, 1 - np.exp(-1 / (120 * .045)), 1 - np.exp(-1 / (120 * .09))); _v[j] = _e
INT = _v[_n:]
_g = np.random.default_rng(12); _nc = len(CH_LUZ); CHN = _g.integers(4, 9, _nc); CHF = _g.random(_nc)
def chispas(t): return np.float32([max(0., seno(t, n, f)) ** 3 for n, f in zip(CHN, CHF)])

# ================================================================== un felino
class Felino:
    def __init__(s, n, pies, alto, cx, cab, piv, orejas=(), boca=None, hombro=None, **k):
        s.n, s.m = n, F[n]; s.pies, s.alto, s.cx, s.cab, s.piv, s.orejas, s.boca, s.hombro, s.k = pies, alto, cx, cab, np.float32(piv), orejas, boca, hombro, k
        s.E = Espina(s.m['cola'].V, *COLAS[n]); s.uno = {q: np.ones(len(m.V), np.float32) for q, m in s.m.items()}; s.pe = {q: s.pesos(s.m[q].V) for q in ('parche', 'cuerpo') if q in s.m}
        if 'muneca' in k: a, b, an = k['muneca']; s.wm = eje(s.m['brazo'].V, a, b, an, .0, 1.)
    def pesos(s, V):
        w = dict(cab=suave((s.cab[1] - V[:, 1]) / (s.cab[1] - s.cab[0])), orejas=[(eje(V, a, b, an, .05, .85), np.float32(a)) for a, b, an in s.orejas], boca=None, extra={q: f(V) for q, f in s.k.get('pesos', {}).items()})
        if 'nocab' in s.k: w['cab'] = w['cab'] * (1 - s.k['nocab'](V))
        if s.boca: x, y, a, h = s.boca; w['boca'] = np.exp(-(((V[:, 0] - x) / a) ** 2 + ((V[:, 1] - y) / (h * 1.5)) ** 2)) * suave((V[:, 1] - (y - h * .75)) / (h * 1.5))
        return w
    def cuerpo(s, p, L, q, b):
        """balanceo (L px arriba), rebote (q) y respiracion (b); las patas no se mueven"""
        h = np.clip((s.pies - p[:, 1]) / (s.pies - s.alto), 0, 1.25); hh = h ** 1.35; pecho = np.exp(-((h - .38) / .22) ** 2)
        return np.stack([p[:, 0] + L * hh + (p[:, 0] - s.cx) * .016 * b * pecho, p[:, 1] - (s.pies - s.alto) * h * q - 1.7 * b * hh], 1)
    def pinta(s, d, t, mov):
        g = mov(t); L, q, b = g.get('L', 0.), g.get('q', 0.), g.get('b', 0.); cab = lambda p, w: gira(p, w, s.piv, g['cab']) + np.stack([0 * w, w * g.get('asiente', 0.)], 1)
        m = s.m['cola']; pinta(d, m, s.cuerpo(s.E(m.V, g['cola'](s.E.u)), L, q, b), 0, S)
        if s.hombro:
            m = s.m['brazo']; p = m.V
            if 'muneca' in g: p = gira(p, s.wm, s.k['muneca'][0], g['muneca'])
            pinta(d, m, s.cuerpo(gira(p, s.uno['brazo'], s.hombro, g['brazo']), L, q, b), 0, S)
        for k, w in s.pe.items():
            m = s.m[k]; p = m.V
            for (wo, a), ang in zip(w['orejas'], g.get('orejas', ())):
                if abs(ang) > .01: p = gira(p, wo, a, ang)
            if w['boca'] is not None and g.get('boca', 0) > .01: p = p + np.stack([0 * w['boca'], w['boca'] * g['boca']], 1)
            for q_, ang in g.get('extra', {}).items(): we, c = w['extra'][q_]; p = gira(p, we, c, ang)
            pinta(d, m, s.cuerpo(cab(p, w['cab']), L, q, b), g.get('ojos', 0) if k == 'cuerpo' else 0, S)
        if 'pompon' in s.m:
            m = s.m['pompon']; V = m.V; n = np.float32([-46, 30]) / np.hypot(46, 30); w = suave(((V - np.float32([461, 1397])) @ n) / 46.); p = gira(V, w, (461, 1397), g.get('pompon', 0.))
            pinta(d, m, s.cuerpo(cab(p, np.ones(len(V), np.float32)), L, q, b), 0, S)

PATA_J = [(312, 1262), (325, 1269.5), (335, 1269.5), (345, 1264), (352, 1258.5), (360, 1253), (372, 1247), (430, 1236), (430, 1345), (312, 1345)]
radial = lambda c, r0, r1: (lambda V: (suave((r1 - np.hypot(*(V - np.float32(c)).T)) / (r1 - r0)), np.float32(c)))
FE = {
 'lince': Felino('lince', 598, 292, 430, (478, 545), (440, 505), [((372, 392), (350, 302), 26), ((490, 388), (499, 290), 24)], (451, 478, 20, 9), (493, 528), muneca=((524, 512), (548, 480), 60),
                 pesos=dict(bufanda=lambda V: (suave((V[:, 1] - 508) / 62) * suave((34 - np.abs(V[:, 0] - 420)) / 14) * (V[:, 1] < 590), np.float32((424, 500))))),
 'leopardo': Felino('leopardo', 588, 300, 1065, (470, 548), (1040, 505), [((972, 385), (962, 345), 22), ((1108, 392), (1118, 358), 24)], (1017, 469, 22, 9),
                 pesos=dict(gorro=lambda V: (suave((332 - V[:, 1]) / 30) * suave((40 - np.abs(V[:, 0] - 1074)) / 16), np.float32((1074, 332))))),
 'puma': Felino('puma', 984, 735, 260, (850, 925), (310, 882), [((236, 795), (222, 742), 24), ((364, 782), (366, 736), 24)], (322, 858, 20, 6), (340, 918)),
 'montes': Felino('montes', 994, 720, 1200, (862, 936), (1180, 895), [((1122, 795), (1112, 722), 24), ((1246, 795), (1262, 726), 24)], (1168, 864, 16, 8), (1146, 943)),
 'jaguar': Felino('jaguar', 1384, 1130, 235, (1240, 1318), (300, 1275), [((234, 1168), (222, 1140), 22), ((362, 1158), (364, 1126), 20)], (314, 1250, 17, 7),
                 pesos=dict(pata=lambda V: (suave((V[:, 0] - 321) / 32) * zona(V, PATA_J, 2.5), np.float32((326, 1286)))), nocab=lambda V: suave((V[:, 0] - 321) / 24) * zona(V, PATA_J, 2.5)),
 'savannah': Felino('savannah', 1398, 1110, 1220, (1258, 1332), (1165, 1292), [((1122, 1195), (1106, 1112), 28), ((1222, 1195), (1246, 1116), 30)], (1158, 1265, 13, 6),
                 pesos=dict(lazo=lambda V: (suave((V[:, 1] - 1364) / 44) * suave((1170 - V[:, 0]) / 13), np.float32((1096, 1358))),
                            pata=lambda V: (suave(((1150 - V[:, 0]) + (np.minimum(V[:, 1], 1372) - 1334) * .7) / 30) * suave((V[:, 1] - 1306) / 12), np.float32((1156, 1334))))),
 'leon': Felino('leon', 1702, 1365, 530, (1560, 1660), (545, 1612), [((478, 1468), (462, 1446), 18), ((612, 1444), (626, 1420), 18)], (571, 1552, 25, 10), (606, 1612), muneca=((640, 1592), (690, 1562), 60)),
 'tigre': Felino('tigre', 1708, 1410, 960, (1545, 1625), (912, 1582), [((858, 1452), (846, 1414), 22), ((992, 1464), (1004, 1430), 24)], (899, 1548, 23, 11), (866, 1602), muneca=((832, 1590), (780, 1556), 60),
                 pesos=dict(mono=radial((897, 1585), 30, 52))),
}
tic = lambda t, *q: sum(np.sin(np.pi * (t - a) / .3) * np.cos(np.pi * (t - a) / .3 * 1.) for a in q if a <= t < a + .3)                          # sacudida rapida de oreja
def base(t, nr, fr):
    d = baile(t); return dict(L=d * 17 * compas(t) + 4.2 * seno(t, 3, fr) * (1 - .6 * d), q=d * .036 * (.5 - .5 * np.cos(TAU * (t - BAILE) / 1.2)) - d * .014, b=seno(t, nr, fr)), d
def saluda(t, hz, amp, *vs):
    """agita la mano por ratos"""
    return sum(ven(t, a, b, .35) * np.sin(TAU * hz * (t - a)) for a, b in vs) * amp, sum(ven(t, a, b, .35) for a, b in vs)
def m_lince(t):
    g, d = base(t, 5, .1); a, v = saluda(t, 1.55, 15, (.9, 3.5), (6.3, 8.6), (11.3, 15.9)); a2, _ = saluda(t, 1.55, 1, (.99, 3.59), (6.39, 8.69), (11.39, 15.99))
    g.update(brazo=a - 5 * v + 3 * seno(t, 3), muneca=11 * a2, cab=5.2 * seno(t, 4, .05) * (1 - .6 * d) - d * 5.5 * compas(t) + 1.5 * v, asiente=1.6 * seno(t, 6, .2), cola=lambda u: u * (13 * seno(t, 12) + 9 * seno(t, 5, .3)) - 4,
             orejas=(15 * tic(t, 4.6, 5.0, 10.1) + 3 * seno(t, 6), 15 * tic(t, 5.3, 9.6) - 3 * seno(t, 5, .4)), boca=2.6 * v * abs(np.sin(TAU * 1.2 * t)), extra=dict(bufanda=-3.2 * seno(t, 6, .15) - d * 5 * compas(t, -.1)),
             ojos=parpadeo(t, (.35, 5.1, 9.2), ((2.0, 3.0), (12.3, 14.7)))); return g
def m_leopardo(t):
    g, d = base(t, 4, .6); g.update(cab=5.4 * seno(t, 3, .3) * (1 - .6 * d) - d * 6 * compas(t), asiente=1.8 * seno(t, 5, .1), cola=lambda u: 23 * u ** 1.05 * np.sin(TAU * 4 * t / T - 1.5 * u) + 5 * u ** 3 * seno(t, 9, .2) + 2,
             orejas=(12 * tic(t, 3.3, 8.8), 12 * tic(t, 3.4, 7.1, 9.9)), boca=2.4 * ven(t, 4.2, 6.2) * abs(np.sin(TAU * 1.4 * t)) + 2 * d, extra=dict(gorro=11 * seno(t, 10, .1) + d * 12 * compas(t, -.12)),
             ojos=parpadeo(t, (1.6, 6.9, 10.4), ((4.4, 5.6), (13.0, 15.3)))); return g
def m_puma(t):
    g, d = base(t, 5, .35); a = 4.5 * seno(t, 5, .1) * (1 - d) + d * 9 * np.sin(TAU * (t - BAILE) / 1.2) + 7 * ven(t, 3.6, 5.6) * np.sin(TAU * 1.25 * (t - 3.6)) + 7 * ven(t, 8.4, 10.4) * np.sin(TAU * 1.25 * (t - 8.4))
    g.update(brazo=a, cab=5.4 * seno(t, 4, .55) * (1 - .6 * d) - d * 5.5 * compas(t), asiente=1.6 * seno(t, 6, .5), cola=lambda u: -21 * u ** 1.05 * np.sin(TAU * 5 * t / T - 1.6 * u) - 7 * u ** 3 * seno(t, 11, .2),
             orejas=(13 * tic(t, 2.4, 7.4), 13 * tic(t, 2.5, 10.6)), boca=2. * ven(t, 3.7, 5.5) * abs(np.sin(TAU * 1.3 * t)) + 1.6 * d, ojos=parpadeo(t, (2.9, 7.0, 10.9), ((4.0, 5.2), (11.8, 13.8)))); return g
def m_montes(t):
    g, d = base(t, 6, .8); a, v = saluda(t, 1.7, 10.5, (.5, 3.0), (6.9, 9.4), (11.3, 15.9)); g['rayas'] = v * (.30 + .70 * abs(a) / 10.5)
    g.update(brazo=a - 3 * v, cab=5.4 * seno(t, 4, .8) * (1 - .6 * d) - d * 5.5 * compas(t), asiente=1.6 * seno(t, 5, .7), cola=lambda u: u * (15 * seno(t, 8, .1) + 6 * seno(t, 3)) - 2,
             orejas=(14 * tic(t, 3.9, 4.3, 10.2), 14 * tic(t, 5.8, 10.6)), boca=2.4 * v * abs(np.sin(TAU * 1.3 * t)), ojos=parpadeo(t, (.2, 4.7, 6.2, 10.0), ((1.4, 2.5), (12.7, 15.0)))); return g
def m_jaguar(t):
    g, d = base(t, 4, .25); v = ven(t, 1.7, 3.7, .2) + ven(t, 7.2, 9.2, .2) + ven(t, 11.3, 15.9, .2); w = np.sin(TAU * 1.67 * (t - BAILE)); g['toque'] = v * max(0., -w)
    g.update(extra=dict(pata=-10.5 * v * max(0., w) - .8 * (1 - v) * (1 + seno(t, 5))), cab=5.0 * seno(t, 3, .3) * (1 - .6 * d) - d * 5 * compas(t) + 1.2, asiente=1.5 * seno(t, 6, .4), cola=lambda u: -20 * u ** 1.05 * np.sin(TAU * 4 * t / T + 1. - 1.6 * u) - 9 * u ** 4 * seno(t, 13, .1),
             orejas=(13 * tic(t, .8, 5.6), 13 * tic(t, 5.7, 10.3)), boca=2.2 * v * abs(np.sin(TAU * 1.1 * t)), ojos=parpadeo(t, (1.2, 4.9, 10.7), ((7.8, 8.9), (13.3, 15.5)))); return g
def m_savannah(t):
    g, d = base(t, 5, .5); z = lambda f: ven(t, 4.5, 6.9) * np.sin(TAU * 1.5 * (t - 4.5) + f) + ven(t, .6, 1.9) * np.sin(TAU * 1.5 * (t - .6) + f) + .8 * d * np.sin(TAU * (t - BAILE) / 1.2 + f)
    g.update(extra=dict(lazo=9 * z(-1.1) + 4 * seno(t, 6), pata=2.2 * seno(t, 4, .2) + 6. * z(0.)), cab=5.8 * seno(t, 4, .15) * (1 - .6 * d) - d * 6 * compas(t), asiente=1.7 * seno(t, 6, .9), cola=lambda u: 21 * u ** 1.05 * np.sin(TAU * 5 * t / T + 2. - 1.6 * u) + 8 * u ** 4 * seno(t, 12, .3),
             orejas=(12 * tic(t, 2.6, 3.0, 8.1) + 3 * seno(t, 5), 12 * tic(t, 3.2, 8.5, 10.4) - 3 * seno(t, 4, .3)), boca=1.8 * abs(z(0.)), ojos=parpadeo(t, (2.2, 3.7, 8.7), ((5.2, 6.4), (12.0, 14.2)))); return g
def m_leon(t):
    g, d = base(t, 4, .0); vs = ((2.1, 5.3), (8.3, 10.9), (11.4, 15.9)); a, v = saluda(t, 1.4, 14, *vs); a2, _ = saluda(t, 1.4, 1, *[(x + .1, y + .08) for x, y in vs])
    g.update(brazo=a - 5 * v + 3 * seno(t, 3, .4), muneca=11 * a2, cab=4.4 * seno(t, 3, .1) * (1 - .6 * d) - d * 5 * compas(t) + 1.2 * v, asiente=1.8 * seno(t, 5, .3), cola=lambda u: -17 * u * np.sin(TAU * 5 * t / T - 1.8 * u) - 14 * u ** 3 * np.sin(TAU * 5 * t / T - 3.2),
             orejas=(9 * tic(t, 1.1, 6.7), 9 * tic(t, 1.2, 7.6)), boca=3.8 * v * abs(np.sin(TAU * 1.15 * t)), pompon=9 * seno(t, 8, .2) + d * 10 * compas(t, -.12) + 3, ojos=parpadeo(t, (.9, 6.4, 7.7), ((3.2, 4.6), (12.6, 15.2)))); return g
def m_tigre(t):
    g, d = base(t, 5, .7); vs = ((2.3, 5.5), (8.5, 10.9), (11.3, 15.9)); a, v = saluda(t, 1.4, -14, *vs); a2, _ = saluda(t, 1.4, 1, *[(x + .1, y + .08) for x, y in vs])
    g.update(brazo=a + 5 * v - 3 * seno(t, 3, .4), muneca=-11 * a2, cab=5.0 * seno(t, 4, .45) * (1 - .6 * d) - d * 5.5 * compas(t) - 1.2 * v, asiente=1.7 * seno(t, 6, .1), cola=lambda u: 20 * u ** 1.05 * np.sin(TAU * 4 * t / T + .6 - 1.5 * u) + 9 * u ** 4 * seno(t, 11, .6),
             orejas=(12 * tic(t, 1.6, 6.9), 12 * tic(t, 1.7, 7.3)), boca=3.4 * v * abs(np.sin(TAU * 1.2 * t + .8)), extra=dict(mono=4 * seno(t, 7, .3)), ojos=parpadeo(t, (1.2, 6.0, 7.9), ((9.2, 10.4), (11.9, 14.3)))); return g
MOV = dict(lince=m_lince, leopardo=m_leopardo, puma=m_puma, montes=m_montes, jaguar=m_jaguar, savannah=m_savannah, tigre=m_tigre, leon=m_leon)

# ================================================================== lo demas de la hoja
def _malla(n, paso): return Malla(*recorte(n), paso)
TIT = _malla('titulo', 12); EST = _malla('estrella', 200); REG = _malla('regalo_jaguar', 30); COP = [_malla(f'copo{i}', 60) for i in range(5)]; SUE = [_malla(f'estrellita{i}', 60) for i in range(4)]; RAY = _malla('rayitas', 60)
RAY.tex[0][..., :3] = RAY.tex[0][..., 3:] * np.float32([255, 236, 176])
_a = hoja.ALFA * (DUE == ID['fijo']); FIJO = cv2.resize(np.dstack([hoja.PRE * (DUE == ID['fijo'])[..., None], _a]).astype(np.float32), (OW, OH), interpolation=cv2.INTER_AREA)
FIJO = np.ascontiguousarray(FIJO * (1 - APAGADOS[..., 3:]) + APAGADOS, np.float32)
_r = np.random.default_rng(21); NN = 84; NX, NY, NR, NA, NV, NF_ = _r.random(NN) * OW, _r.random(NN) * (OH + 40), _r.uniform(1.6, 4.2, NN), _r.uniform(.34, .80, NN), _r.integers(1, 3, NN), _r.random(NN)
def nieve(t):
    y = (NY + NV * (OH + 40) * t / T) % (OH + 40) - 20; x = NX + 16 * np.sin(TAU * (2 * t / T + NF_)) + 7 * np.sin(TAU * (5 * t / T + NF_ * 3)); return np.stack([x, y, NR, NA], 1)
mapa = lambda I, M: (np.float32(I) @ M).reshape(QH, QW, 3)
gira1 = lambda p, c, a, e=1., dy=0.: (lambda q: np.float32(c) + (q - np.float32(c)) * e + np.float32([0, dy]))(gira(p, np.ones(len(p), np.float32), c, a))
def dibujo(t):
    d = FIJO.copy(); b = baile(t)
    V = TIT.V; pinta(d, TIT, V + np.stack([1.2 * seno(t, 4, V[:, 0] / 500), 4.6 * np.sin(TAU * (V[:, 0] / 430 - 4 * t / T))], 1), 0, S)
    for i, (m, c) in enumerate(zip(COP, COPOS)): pinta(d, m, gira1(m.V, c, 360 * t / T * (1 if i % 2 == 0 else -1), 1., 5 * seno(t, 3, i * .21)), 0, S)
    for i, (m, c) in enumerate(zip(SUE, ESTR)): pinta(d, m, gira1(m.V, c, 9 * seno(t, 4, i * .27), 1 + .07 * seno(t, 6, i * .31)), 0, S)
    pinta(d, EST, gira1(EST.V, (EX, 440), 0, 1.012 + .022 * brillo_est(t)), 0, S)
    g = {}
    for n in ('lince', 'leopardo', 'puma', 'montes', 'jaguar', 'savannah', 'tigre', 'leon'):
        mv = MOV[n](t); g[n] = mv; FE[n].pinta(d, t, lambda _t, mv=mv: mv)
        if n == 'jaguar': h = np.clip((1410 - REG.V[:, 1]) / 120, 0, 1); q = .022 * mv['toque']; pinta(d, REG, np.stack([376 + (REG.V[:, 0] - 376) * (1 + .4 * q), REG.V[:, 1] + (1410 - REG.V[:, 1]) * q], 1), 0, S)
        if n == 'montes' and mv['rayas'] > .02: pinta(d, RAY, np.float32([1120, 915]) + (RAY.V - np.float32([1120, 915])) * (1.02 + .10 * mv['rayas']), 0, S, op=float(mv['rayas']))
    return d
brillo_est = lambda t: .5 + .5 * seno(t, 8)                                      # la estrella late cada 2 s
def cuadro(t):
    t = t % T; d = dibujo(t); I = INT[int(round(t * 120)) % _n]; ch = chispas(t); be = brillo_est(t)
    so = L.sombra(d)
    gt = ((.5 + .5 * np.cos(TAU * (qx / 620 - 3 * t / T))) ** 1.6)[..., None].astype(np.float32); lch = mapa(ch, CH_LUZ)
    es = ES_LUZ * (.86 + .28 * be)
    Lp = (PAPEL + es * .8 + mapa(I, LUZ_PAP)) * (1 - .42 * so); Lo = OBJ + es * .55 + mapa(I, LUZ_OBJ) + EMQ * np.float32([.60, .54, .40]) * (.9 + .25 * be) + TI_ZONA * gt * .52 + lch * .75
    ha = ES_AURA * (.80 + .42 * be) + rayos(np.pi / 2 * t / T * 1., .80 + .50 * be) + mapa(I, AURA) + TI_AURA * (.18 + .82 * gt) + mapa(ch, CH_AURA)
    OUT = L.combina(d, Lp, Lo, ha); L.nieve(d, nieve(t))
    for i in range(N):
        if I[i] > .01: z, c, m = PRENDIDO[i]; k = float(I[i]); r = OUT[z].astype(np.float32); OUT[z] = np.clip(r * (1 - m * k) + c * k, 0, 255).astype(np.uint8)
    return OUT
if __name__ == '__main__':       # animar.py fotos salida.jpg 0 3.4 13.7   |   animar.py video salida.mp4
    if sys.argv[1] == 'fotos': tira(cuadro, sys.argv[3:], sys.argv[2], escala=.5)
    else: graba(cuadro, sys.argv[2], OW, OH, T, FPS)
