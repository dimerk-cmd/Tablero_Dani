"""La Navidad de los felinos: la hoja separada en objetos (cada felino, árbol, letrero, copos, regalos...)."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from vida import *
FOTO = os.path.join(AQUI, '../../galeria/2026-12-26-felinos-navidad-original.jpg')
P = np.clip(aplana(abre(FOTO)[298:2175]), 0, 255); H, W = P.shape[:2]; dentro = encierra(P)
def poli(pts):
    m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round(np.float32(pts) * 16).astype(np.int32)], 255, lineType=cv2.LINE_AA, shift=4); return m.astype(np.float32) / 255
def sobre(pts): return poli(pts) > .5
# ---- papel que se ve entre patas, cola y regalos: no es dibujo
vacio = huecos(P, dentro, [(418, 629), (1071, 614), (1163, 605), (1230, 1024), (244, 1389), (392, 1408), (961, 1711), (633, 1214), (774, 1246)]).astype(np.uint8)
dentro[cv2.dilate(vacio, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))) > 0] = 0
dentro[:, :22] = 0; dentro[1860:, 1300:] = 0; dentro[1866:] = 0
# ---- felinos pegados a su letrero: linea de corte
ARRIBA = {
 'lince': [(310, 270), (310, 530), (284, 532), (270, 560), (262, 605), (300, 607), (329, 609.5), (331, 621), (336, 627), (350, 629.2), (370, 631), (395, 632.4), (420, 633.2), (432, 634.4), (450, 634.8), (465, 633.6), (480, 631), (500, 627), (504, 621), (507, 612), (540, 604), (585, 600), (585, 270)],
 'leopardo': [(900, 270), (900, 588), (950, 594), (966, 597), (968.5, 606), (969, 614), (980, 618), (1000, 620.5), (1030, 621.5), (1060, 621.7), (1100, 621), (1122, 619.4), (1140, 613.5), (1153, 606), (1159, 601), (1182, 599.5), (1200, 594), (1216, 584), (1240, 566), (1255, 540), (1259, 460), (1259, 270)],
 'montes': [(1060, 700), (1060, 864), (1040, 868), (1040, 1000), (1092, 1003), (1110, 1017), (1130, 1021), (1150, 1022), (1170, 1022), (1190, 1022.7), (1205, 1024.7), (1225, 1025), (1250, 1023), (1270, 1019), (1280, 1012), (1300, 1007.8), (1316, 1004), (1345, 1000), (1345, 700)],
 'jaguar': [(88, 1100), (88, 1402), (130, 1406), (163, 1412), (170, 1419), (230, 1423), (290, 1423), (336, 1415), (341, 1413), (360, 1412.6), (376, 1412.3), (390, 1409), (400, 1406.5), (420, 1403), (460, 1399), (460, 1302), (426, 1281), (408, 1256), (408, 1100)]}
CAJAS = dict(puma=(100, 715, 462, 1022), savannah=(1014, 1096, 1375, 1432), leon=(345, 1345, 722, 1742), tigre=(752, 1396, 1127, 1744))
dueno = np.zeros((H, W), np.int32); nombres = ['fondo']
n, cc, st, cen = cv2.connectedComponentsWithStats(dentro, 8)
def nuevo(nombre, m): nombres.append(nombre); dueno[m] = len(nombres) - 1
nuevo('fijo', dentro > 0)                                             # arbol, regalos, letreros...
for i in range(1, n):
    x, y, w, h, a = st[i]; cx, cy = cen[i]
    if cy < 250: dueno[cc == i] = -1                                  # titulo
nuevo('titulo', dueno == -1)
FEL = ['lince', 'leopardo', 'puma', 'montes', 'jaguar', 'savannah', 'leon', 'tigre']
for f in FEL:
    if f in ARRIBA: m = sobre(ARRIBA[f]) & (dentro > 0)
    else:
        x0, y0, x1, y1 = CAJAS[f]; m = np.zeros((H, W), bool)
        for i in range(1, n):
            x, y, w, h, a = st[i]
            if x >= x0 and y >= y0 and x + w <= x1 and y + h <= y1: m |= cc == i
    if f == 'montes': m &= ~sobre([(1036, 870), (1086, 870), (1086, 900), (1082, 912), (1088, 930), (1088, 950), (1036, 950)])
    nuevo(f, m)
nuevo('rayitas', (dentro > 0) & sobre([(1036, 870), (1086, 870), (1086, 900), (1082, 912), (1088, 930), (1088, 950), (1036, 950)]))
COPOS = [(217, 450), (1312, 585), (1010, 801), (278, 1664), (1230, 1650)]; ESTR = [(1213, 341), (467, 763), (1333, 852), (172, 1578)]
_g = np.mgrid[0:H, 0:W].astype(np.float32); radio = lambda x, y: np.hypot(_g[1] - x, _g[0] - y)
for k, (x, y) in enumerate(COPOS): nuevo(f'copo{k}', np.isin(cc, [i for i in range(1, n) if st[i, 4] < 9000 and np.hypot(cen[i][0] - x, cen[i][1] - y) < 72]) & (dueno == 1))
for k, (x, y) in enumerate(ESTR): nuevo(f'estrellita{k}', (dentro > 0) & (radio(x, y) < 38))
# estrella de la punta (contorno completo)
EST = [(733, 299), (745, 306), (762, 352), (812, 361), (821, 370), (818, 380), (784, 413), (792, 462), (787, 472), (776, 473), (733, 447.5), (690, 473), (680, 471), (676, 462), (685, 413), (651, 381), (647, 371), (653, 361), (704, 352), (722, 306)]
nuevo('estrella', (dentro > 0) & sobre(EST))
nuevo('regalo_jaguar', (dentro > 0) & sobre([(311.5, 1317), (319, 1315), (326, 1313.4), (335.5, 1310.6), (335, 1308), (335, 1298), (341, 1290), (350, 1286.5), (359, 1289), (366, 1296), (368.5, 1298.4), (378, 1298.8), (388, 1299), (397, 1293), (404, 1286), (419, 1284), (425, 1300), (421, 1310), (447, 1312), (446, 1384), (437, 1397), (376, 1413), (360, 1413), (311.5, 1398)]))
ID = {k: i for i, k in enumerate(nombres)}

# ---- transparencia
P[:, :24] = 255; P[1864:] = 255; hoja = Hoja(P, dentro); ALFA, PRE, dist, Y = hoja.ALFA, hoja.PRE, hoja.dist, hoja.Y
# ---- a quien pertenece cada trazo suelto: al objeto mas cercano
_, lb = cv2.distanceTransformWithLabels((dueno == 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
tab = np.zeros(lb.max() + 1, np.int32); z = dueno > 0; tab[lb[z]] = dueno[z]; DUE = tab[lb]
_q = (dueno == 0) & sobre([(395, 1330), (446, 1330), (446, 1388), (437, 1400), (436, 1424), (395, 1424)]); DUE[_q] = ID['regalo_jaguar']
# el rayon amarillo entre la barba y la pata del jaguar se queda quieto en el papel
_q = (dist > 2.2) & sobre([(323, 1266), (336, 1256), (352, 1240), (358, 1226), (392, 1226), (392, 1258), (366, 1263), (345, 1276), (330, 1276)]); DUE[_q] = ID['fijo']
# pelusas sueltas de lapiz (manchitas que no tocan nada): fuera
_s = ((ALFA > .10) & (dueno == 0)).astype(np.uint8); _n, _l, _st, _ = cv2.connectedComponentsWithStats(_s, 8); _toca = np.zeros(_n, bool); _toca[np.unique(_l[cv2.dilate((dueno > 0).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0])] = True
_f = (~_toca & (_st[:, 4] < 90)); _f[0] = False; _b = cv2.dilate(_f[_l].astype(np.uint8), np.ones((3, 3), np.uint8)) > 0; _b &= dueno == 0; ALFA[_b] = 0; PRE[_b] = 0
# entre los dos lazos del mono (debajo de la pata del jaguar) se ve el fondo: ahi solo se queda la tinta
_m = sobre([(365.5, 1294), (371, 1301), (376, 1309), (381, 1309), (388, 1301), (398, 1291), (404, 1284), (404, 1276), (365.5, 1276)]) & (DUE == ID['regalo_jaguar'])
_m |= sobre([(448, 1436.5), (455, 1431.5), (462, 1427.5), (468, 1423.5), (467.5, 1430), (466.5, 1438), (461, 1441.5), (457, 1447), (455, 1453), (453.5, 1460), (453.5, 1470), (446, 1470), (446, 1461), (448.5, 1455), (449.5, 1449), (449, 1443)]) & (DUE == ID['leon'])      # huequito entre la borla, el gorro y la oreja del leon
_m |= sobre([(366, 1295.5), (370, 1296.3), (378, 1296.8), (388, 1297.3), (392, 1295.5), (397, 1291.3), (391, 1298), (387, 1302.5), (369, 1302.5)])      # bajo la pata del jaguar
hoja.solo_tinta(_m)
def recorte(nombre, m=1., src=None, orla=0): return hoja.capa((DUE == ID[nombre]).astype(np.float32) * m, src, orla)
