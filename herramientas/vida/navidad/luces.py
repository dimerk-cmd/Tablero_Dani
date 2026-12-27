"""Noche, serie de luces del arbol, estrella y titulo.  Mapas de luz a 1/4 de resolucion."""
from capas import *
S = 1248 / 1450; OW, OH = 1248, 1616; L = Luz(OW, OH, S); QW, QH, qx, qy, g2 = L.w, L.h, L.x, L.y, L.g
rgb = lambda *c: np.float32(c)
# ------------------------------------------------------------------ guirnaldas y focos
GUIR = [[(671, 532), (683, 552), (700, 570), (722, 589), (745, 603), (772, 615), (800, 621), (822, 622)],
        [(613, 664), (624, 690), (645, 715), (668, 738), (692, 755), (716, 772), (740, 786), (757, 793)], [(835, 795), (855, 791), (880, 785), (898, 777)],
        [(897, 797), (885, 815), (868, 834), (850, 850), (830, 864), (805, 878), (780, 891), (750, 901), (715, 912), (680, 919), (640, 920), (600, 916), (570, 907), (548, 897), (533, 887)],
        [(477, 1079), (495, 1093), (520, 1106), (550, 1116), (590, 1123), (640, 1125), (680, 1121), (715, 1114), (748, 1106)], [(838, 1085), (860, 1072), (885, 1055), (910, 1035), (930, 1010), (945, 985), (952, 972)]]
CUANTOS = [5, 6, 2, 11, 7, 4]; MARG = [(16, 12), (16, 14), (16, 12), (24, 18), (20, 10), (14, 16)]
COL = rgb((255, 58, 48), (255, 196, 36), (70, 150, 255), (120, 240, 84), (255, 84, 190))
focos = []
for G, n, (m0, m1) in zip(GUIR, CUANTOS, MARG):
    p = np.float32(G); t = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; u = np.linspace(m0, t[-1] - m1, n); q = np.stack([np.interp(u, t, p[:, k]) for k in (0, 1)], 1); e = np.stack([np.interp(u + 4, t, p[:, k]) - np.interp(u - 4, t, p[:, k]) for k in (0, 1)], 1)
    for (x, y), (dx, dy) in zip(q, e):
        nx, ny = -dy, dx; r = np.hypot(nx, ny); nx, ny = nx / r, ny / r
        if ny < 0: nx, ny = -nx, -ny
        nx *= .55; r = np.hypot(nx, ny); focos.append((x, y, nx / r, ny / r))          # cuelgan casi derecho hacia abajo
N = len(focos); color = COL[[i % 5 for i in range(N)]]; LARGO, ANCHO = 26., 18.
CEN = np.float32([(x + nx * (8 + 6 + LARGO * .48), y + ny * (8 + 6 + LARGO * .48)) for x, y, nx, ny in focos])      # centro del vidrio
def dibuja_foco(c, i, prendido):
    x, y, nx, ny = focos[i]; col = color[i] / 255; c.save(); c.scale(S, S); c.translate(x, y); c.rotate(np.arctan2(ny, nx) - np.pi / 2); c.translate(0, 8)
    # casquillo
    c.rectangle(-4.6, -1, 9.2, 8); c.set_source_rgb(*(np.float32([.30, .42, .36]) if not prendido else np.float32([.44, .56, .46]))); c.fill_preserve(); c.set_source_rgb(.10, .10, .09); c.set_line_width(2.6); c.set_line_join(cairo.LINE_JOIN_ROUND); c.stroke()
    w, l, y0 = ANCHO / 2, LARGO, 6.
    c.move_to(-3.6, y0); c.curve_to(-w * 1.12, y0 + l * .14, -w * 1.15, y0 + l * .60, 0, y0 + l); c.curve_to(w * 1.15, y0 + l * .60, w * 1.12, y0 + l * .14, 3.6, y0); c.close_path()
    if prendido:
        g = cairo.RadialGradient(0, y0 + l * .44, 0, 0, y0 + l * .44, l * .60); b = col + (1 - col) * .86; g.add_color_stop_rgb(0, *b); m = col + (1 - col) * .34; g.add_color_stop_rgb(.45, *m); g.add_color_stop_rgb(1, *col); c.set_source(g)
    else: c.set_source_rgb(*(col * .50 + .10))
    c.fill_preserve(); c.set_source_rgb(*((.10, .10, .09) if not prendido else tuple(col * .45))); c.set_line_width(2.6); c.stroke()
    c.arc(-w * .34, y0 + l * .34, 1.9, 0, TAU); c.set_source_rgba(1, 1, 1, .55 if not prendido else .9); c.fill(); c.restore()
def hoja_cairo(f):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, OW, OH); c = cairo.Context(s); f(c); s.flush(); a = np.frombuffer(s.get_data(), np.uint8).reshape(OH, OW, 4)[..., [2, 1, 0, 3]].astype(np.float32); a[..., 3] /= 255; return a
APAGADOS = hoja_cairo(lambda c: [dibuja_foco(c, i, False) for i in range(N)])
PRENDIDO = []
for i in range(N):
    x, y = CEN[i] * S; z = np.s_[int(y) - 24:int(y) + 24, int(x) - 22:int(x) + 22]; s = cairo.ImageSurface(cairo.FORMAT_ARGB32, 44, 48); c = cairo.Context(s); c.translate(-(int(x) - 22), -(int(y) - 24)); dibuja_foco(c, i, True); s.flush()
    a = np.frombuffer(s.get_data(), np.uint8).reshape(48, 44, 4)[..., [2, 1, 0, 3]].astype(np.float32); PRENDIDO.append((z, a[..., :3], a[..., 3:] / 255))
_r = np.stack([np.hypot(qx - x, qy - y) for x, y in CEN])[..., None]; _c = color[:, None, None, :]
AURA = ((np.exp(-(_r / 18) ** 2) * .50 + np.exp(-(_r / 40) ** 2) * .145) * _c).reshape(N, -1).astype(np.float32)
_k = _c / 255 * .82 + .18
LUZ_OBJ = ((np.exp(-(_r / 44) ** 2) * .22 + np.exp(-(_r / 170) ** 2) * .012 + np.exp(-(_r / 430) ** 2) * .0065) * _k).reshape(N, -1).astype(np.float32)
LUZ_PAP = ((np.exp(-(_r / 80) ** 2) * .15 + np.exp(-(_r / 230) ** 2) * .020 + np.exp(-(_r / 460) ** 2) * .0055) * _k).reshape(N, -1).astype(np.float32)
# ------------------------------------------------------------------ ambiente de noche
CENTROS = dict(lince=(435, 450), leopardo=(1080, 450), puma=(270, 870), montes=(1200, 870), jaguar=(260, 1270), savannah=(1210, 1270), leon=(540, 1550), tigre=(935, 1570))
_v = g2(735, 860, 640, 860)[..., None]
PAPEL = (rgb(.150, .205, .400) * (1 - _v) + rgb(.300, .330, .490) * _v + g2(735, 1300, 430, 130)[..., None] * rgb(.20, .145, .07) + sum(g2(x, y, 165) for x, y in CENTROS.values())[..., None] * rgb(.060, .070, .085)
         + np.exp(-((qy - 1890) / 190) ** 2)[..., None] * rgb(.13, .10, .055)).astype(np.float32)
OBJ = (rgb(.52, .55, .68) * (1 - _v) + rgb(.60, .60, .66) * _v + sum(g2(x, y, 175) for x, y in CENTROS.values())[..., None] * rgb(.15, .14, .10) + g2(735, 1250, 330, 130)[..., None] * rgb(.07, .05, .01)).astype(np.float32)
# el arbol se queda mas oscuro para que las luces resalten
_t = np.zeros((H, W), np.uint8); cv2.fillPoly(_t, [np.int32([(733, 445), (860, 612), (905, 730), (985, 940), (1050, 1135), (820, 1200), (640, 1200), (415, 1135), (485, 940), (560, 720), (605, 612)])], 255); _t = cv2.GaussianBlur(cv2.resize(_t, (QW, QH), interpolation=cv2.INTER_AREA).astype(np.float32) / 255, (0, 0), 2)[..., None]
OBJ = OBJ * (1 - _t) + OBJ * _t * rgb(.66, .72, .80)
# ------------------------------------------------------------------ estrella
EX, EY = 733., 393.
_m = np.zeros((H, W), np.uint8); cv2.fillPoly(_m, [np.round(np.float32(EST)).astype(np.int32)], 255); EMQ = cv2.resize(_m, (QW, QH), interpolation=cv2.INTER_AREA).astype(np.float32)[..., None] / 255
_dq = cv2.distanceTransform((EMQ[..., 0] < .5).astype(np.uint8), cv2.DIST_L2, 5) * 4 / S; _re = np.hypot(qx - EX, qy - EY); _an = np.arctan2(qy - EY, qx - EX)
ES_AURA = (np.exp(-(_dq / 26) ** 1.15) * .60 + np.exp(-(_re / 215) ** 2) * .24)[..., None] * rgb(255, 190, 72) * (1 - .88 * EMQ)
ES_LUZ = (np.exp(-(_re / 270) ** 2) * .34 + np.exp(-(_re / 620) ** 2) * .10)[..., None] * rgb(1., .84, .52)
def rayos(giro, k):
    c = np.maximum(np.cos((_an - giro) * 4), 0) ** 12 + .6 * np.maximum(np.cos((_an - giro) * 4 + np.pi), 0) ** 20
    return ((c * np.exp(-(np.maximum(_re - 70, 0) / 125) ** 1.15) * .34 * k)[..., None] * rgb(255, 214, 120) * (1 - .9 * EMQ)).astype(np.float32)
# ------------------------------------------------------------------ titulo
TIQ = np.zeros((H, W, 4), np.float32); t, (x0, y0) = recorte('titulo'); TIQ[y0:y0 + t.shape[0], x0:x0 + t.shape[1]] = t
TIQ = cv2.resize(TIQ, (QW, QH), interpolation=cv2.INTER_AREA); _n = TIQ[..., 3:]; _co = TIQ[..., :3] / np.maximum(_n, .05); _sat = _co - _co.min(2, keepdims=True) * .75
TI_AURA = cv2.GaussianBlur(_sat * np.minimum(_n * 1.4, 1), (0, 0), 3.4) * .62 + cv2.GaussianBlur(_sat * np.minimum(_n * 1.4, 1), (0, 0), 9) * .42
TI_ZONA = np.clip((268 - qy) / 26, 0, 1)[..., None]
_f = np.random.default_rng(8).normal(0, 1, (OH, OW)).astype(np.float32); L.papel = np.clip(247 + 5.5 * cv2.GaussianBlur(_f, (0, 0), 1.1) * 2 + 5 * cv2.GaussianBlur(_f, (0, 0), 5) * 5, 215, 255).astype(np.float32)

# ------------------------------------------------------------------ chispitas: estrellas y bolitas blancas del arbol, y las estrellas sueltas
CHIS = [(672, 585), (662, 793), (853, 753), (617, 945), (966, 1028), (727, 1063), (715, 510), (763, 742), (590, 877), (818, 911), (851, 1021), (543, 1080), (868, 1136)]
SUEL = list(ESTR); _p = np.float32(CHIS + SUEL); _rc = np.stack([np.hypot(qx - x, qy - y) for x, y in _p]); _tam = np.float32([11] * len(CHIS) + [24] * len(SUEL))[:, None, None]
CH_LUZ = (np.exp(-(_rc / (_tam * 1.15)) ** 4)[..., None] * np.stack([rgb(1., .95, .80)] * len(CHIS) + [rgb(1., .92, .62)] * len(SUEL))[:, None, None]).reshape(len(_p), -1).astype(np.float32)
CH_AURA = ((np.exp(-(_rc / (_tam * 1.3)) ** 2) * .20 + np.exp(-(_rc / (_tam * 2.6)) ** 2) * .13)[..., None] * rgb(255, 222, 130)).reshape(len(_p), -1).astype(np.float32)
