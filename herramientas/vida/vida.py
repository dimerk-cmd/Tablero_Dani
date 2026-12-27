"""vida.py: herramientas para darle vida a un dibujo hecho en papel.

Orden de trabajo (ejemplo completo en navidad/):
  1. hoja      abre(foto) -> endereza(...) si hace falta -> aplana(...)          papel blanco parejo, sin sombras ni luz cálida
  2. recorte   encierra(P) dice qué queda dentro de los contornos; Hoja(P, dentro) da la transparencia y las capas
  3. piezas    Malla (textura que se dobla), Espina (colas), eje / zona (qué tanto se mueve cada punto), refleja y repasa (juntas),
               parpados (ojos a medio cerrar, cerrados y felices con el mismo trazo)
  4. noche     Luz: mapas a 1/4 de tamaño; combina() junta dibujo, papel, luces y halos; nieve()
  5. tiempo    seno / ven / parpadeo: todo da vueltas enteras en T segundos, así el video se repite sin corte
  6. video     tira() para revisar cuadros sueltos; graba() codifica una sola vez y cuida el peso; ciclo() revisa el corte

Todo se mide en pixeles de la hoja plana. Los colores van en RGB. Necesita numpy, opencv, pillow, cairocffi, gcc y ffmpeg."""
import ctypes, hashlib, io, os, subprocess, tempfile
import cairocffi as cairo, cv2, numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); TAU = 2 * np.pi; TINTA = np.float32([27, 25, 24])

# ------------------------------------------------------------------ motor en C (se compila solo la primera vez)
def _motor():
    c = os.path.join(AQUI, 'motor.c'); so = os.path.join(tempfile.gettempdir(), 'vida-' + hashlib.sha256(open(c, 'rb').read()).hexdigest()[:12] + '.so')
    if not os.path.exists(so): subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-shared', '-fPIC', '-o', so, c, '-lm'], check=True)
    return ctypes.CDLL(so)
motor = _motor(); _fp = ctypes.POINTER(ctypes.c_float)
def pf(a): return np.ascontiguousarray(a, np.float32).ctypes.data_as(_fp)

# ------------------------------------------------------------------ 1. la hoja
def abre(foto):
    """foto -> RGB uint8 en sRGB, ya girada. El archivo original no se toca"""
    from PIL import Image, ImageCms, ImageOps
    im = Image.open(foto); icc = im.info.get('icc_profile'); im = ImageOps.exif_transpose(im).convert('RGB')
    if icc: im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile('sRGB'), renderingIntent=1, outputMode='RGB')
    return np.asarray(im)
def endereza(rgb, esquinas, ancho, alto):
    """esquinas de la hoja en la foto: arriba-izq, arriba-der, abajo-der, abajo-izq"""
    M = cv2.getPerspectiveTransform(np.float32(esquinas), np.float32([(0, 0), (ancho, 0), (ancho, alto), (0, alto)])); return cv2.warpPerspective(rgb, M, (ancho, alto), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def aplana(rgb):
    """quita sombras y luz cálida: estima la luz sobre el papel a varias escalas. Devuelve RGB float32 con el papel en 255"""
    H, W = rgb.shape[:2]; f = rgb.astype(np.float32) / 255
    L = np.where(f <= .04045, f / 12.92, ((f + .055) / 1.055) ** 2.4).astype(np.float32); srgb = lambda v: np.where(v <= .0031308, v * 12.92, 1.055 * np.maximum(v, 1e-9) ** (1 / 2.4) - .055)
    q = cv2.resize(L, (W // 2, H // 2), interpolation=cv2.INTER_AREA); Y = q.mean(2); loc = cv2.GaussianBlur(cv2.dilate(cv2.GaussianBlur(Y, (0, 0), 1.2), np.ones((41, 41))), (0, 0), 16)
    crom = q / np.maximum(q.sum(2, keepdims=True), 1e-4); ref = np.median(crom[Y > .80 * loc], 0)
    for v in range(3):
        m = (Y > (.80, .86, .88)[v] * loc) & (np.abs(crom - ref).max(2) < (.022, .017, .014)[v]); mf = cv2.erode(m.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32); est = None
        for s in (150, 60, 26, 11, 5):                               # fina donde se ve el papel, gruesa debajo de los dibujos
            d = cv2.GaussianBlur(mf, (0, 0), s)[..., None]; e = cv2.GaussianBlur(q * mf[..., None], (0, 0), s) / np.maximum(d, 1e-5); a = np.clip((d - .10) / .35, 0, 1); est = e if est is None else est * (1 - a) + e * a
        r2 = cv2.GaussianBlur(est, (0, 0), 3); loc = r2.mean(2); crom = q / np.maximum(q.sum(2, keepdims=True), 1e-4) - r2 / r2.sum(2, keepdims=True) + ref
    luz = cv2.resize(cv2.GaussianBlur(est, (0, 0), 1.5), (W, H), interpolation=cv2.INTER_CUBIC); return (srgb(np.clip(L / np.maximum(luz, 1e-3), 0, 1.25)) * 255).astype(np.float32)

# ------------------------------------------------------------------ 2. recortar
def encierra(P, tinta=138, cierre=5, minimo=14):
    """1 donde hay dibujo (dentro de un contorno cerrado) y 0 en el papel de afuera"""
    p = np.clip(P, 0, 255).astype(np.uint8); H, W = p.shape[:2]; t = (cv2.cvtColor(p, cv2.COLOR_RGB2GRAY) < tinta).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(t, 8); ch = np.zeros(n, bool); ch[1:] = st[1:, 4] >= minimo
    bar = cv2.morphologyEx(ch[lab].astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (cierre, cierre))); lib = cv2.copyMakeBorder(1 - bar, 1, 1, 1, 1, cv2.BORDER_CONSTANT, value=1)
    cv2.floodFill(lib, np.zeros((H + 4, W + 4), np.uint8), (0, 0), 2, flags=4); return (lib[1:-1, 1:-1] != 2).astype(np.uint8)
def huecos(P, dentro, puntos, tinta=165):
    """papel encerrado que no es dibujo (entre patas, colas o asas): las zonas blancas donde caen esos puntos"""
    Y = cv2.cvtColor(np.clip(P, 0, 255).astype(np.uint8), cv2.COLOR_RGB2GRAY); lab = cv2.connectedComponents(((dentro > 0) & (Y >= tinta)).astype(np.uint8), connectivity=4)[1]; return np.isin(lab, list({lab[int(y), int(x)] for x, y in puntos} - {0}))
class Hoja:
    """la hoja con transparencia: adentro del contorno es opaca; lo que se salió de la raya conserva su color sin el papel"""
    def __init__(s, P, dentro, margen=44):
        s.P = np.clip(P, 0, 255).astype(np.float32); s.H, s.W = P.shape[:2]; s.dentro = dentro; s.Y = s.P @ np.float32([.299, .587, .114]); s.y, s.x = np.mgrid[0:s.H, 0:s.W].astype(np.float32)
        nuc = cv2.GaussianBlur(cv2.erode(dentro, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))).astype(np.float32), (0, 0), .8); au = 1 - s.P.min(2) / 255; F = np.clip((s.P - 255 * (1 - au[..., None])) / np.maximum(au[..., None], .02), 0, 255)
        s.dist = cv2.distanceTransform((1 - dentro).astype(np.uint8), cv2.DIST_L2, 5); at = np.clip((au - .075) / .925, 0, 1) * np.clip((margen - s.dist) / 14, 0, 1)
        s.ALFA = np.maximum(nuc, at); s.PRE = np.clip(np.where((nuc >= at)[..., None], s.P - 255 * (1 - s.ALFA[..., None]), F * s.ALFA[..., None]), 0, 255 * s.ALFA[..., None])
    def poli(s, pts):
        """máscara 0..1 de un polígono"""
        m = np.zeros((s.H, s.W), np.uint8); cv2.fillPoly(m, [np.round(np.float32(pts) * 16).astype(np.int32)], 255, lineType=cv2.LINE_AA, shift=4); return m.astype(np.float32) / 255
    def capa(s, m, src=None, orla=0):
        """recorta con la máscara m (0..1, de toda la hoja) -> (RGBA premultiplicado, (x0, y0)). src: otra versión de la hoja (párpados)"""
        pre = s.PRE if src is None else np.where((s.ALFA > .985)[..., None], np.clip(src - 255 * (1 - s.ALFA[..., None]), 0, 255 * s.ALFA[..., None]), s.PRE); a = s.ALFA * m; ys, xs = np.where(a > .004); g = 3 + orla
        x0, y0, x1, y1 = max(xs.min() - g, 0), max(ys.min() - g, 0), min(xs.max() + g + 1, s.W), min(ys.max() + g + 1, s.H); return np.dstack([pre * m[..., None], a])[y0:y1, x0:x1].astype(np.float32), (x0, y0)
    def solo_tinta(s, m):
        """huecos donde se ve el fondo: deja la línea y quita el papel"""
        k = np.clip((175 - s.Y) / 90, 0, 1); s.ALFA = np.where(m, k, s.ALFA); s.PRE = np.where(m[..., None], TINTA * k[..., None], s.PRE)

# ------------------------------------------------------------------ 3. piezas que se doblan
suave = lambda x: (lambda u: u * u * (3 - 2 * u))(np.clip(x, 0, 1))
class Malla:
    def __init__(s, rgba, o, paso):
        h, w = rgba.shape[:2]; rgba = cv2.copyMakeBorder(rgba, 4, 4, 4, 4, cv2.BORDER_CONSTANT); s.o = np.float32(o) - 4; s.tex = [np.ascontiguousarray(rgba, np.float32)]; h += 8; w += 8
        nx, ny = int(np.ceil(w / paso)), int(np.ceil(h / paso)); gx = np.minimum(np.arange(nx + 1) * paso, w).astype(np.float32); gy = np.minimum(np.arange(ny + 1) * paso, h).astype(np.float32)
        X, Y = np.meshgrid(gx, gy); uv = np.stack([X.ravel(), Y.ravel()], 1); hay = cv2.dilate((rgba[..., 3] > .003).astype(np.uint8), np.ones((3, 3), np.uint8)); tri = []
        for j in range(ny):
            for i in range(nx):
                if hay[int(gy[j]):int(np.ceil(gy[j + 1])) , int(gx[i]):int(np.ceil(gx[i + 1]))].any():
                    a = j * (nx + 1) + i; b = a + 1; c = a + nx + 1; e = c + 1; tri += [(a, b, c), (b, e, c)] if (i + j) % 2 else [(a, b, e), (a, e, c)]
        tri = np.int32(tri); us = np.unique(tri); re = np.full(len(uv), -1, np.int32); re[us] = np.arange(len(us)); s.uv = uv[us]; s.tri = re[tri]; s.V = s.uv + s.o
    def textura(s, rgba): s.tex.append(np.ascontiguousarray(cv2.copyMakeBorder(rgba, 4, 4, 4, 4, cv2.BORDER_CONSTANT), np.float32))

def gira(p, w, c, g):
    a = np.radians(g) * w; ca, sa = np.cos(a), np.sin(a); X, Y = p[:, 0] - c[0], p[:, 1] - c[1]; return np.stack([c[0] + ca * X - sa * Y, c[1] + sa * X + ca * Y], 1)
def eje(V, a, b, ancho, ini=.0, fin=1.):
    """peso 0..1 a lo largo de a->b, solo cerca del eje"""
    a, b = np.float32(a), np.float32(b); d = b - a; L2 = d @ d; t = ((V - a) @ d) / L2; q = np.abs((V - a) @ np.float32([-d[1], d[0]])) / np.sqrt(L2)
    return suave((t - ini) / (fin - ini)) * suave((ancho * 1.35 - q) / (ancho * .45))
class Espina:
    """cola: muchos huesitos a lo largo de su linea central"""
    def __init__(s, V, pts, sigma, n=26):
        p = np.float32(pts); t = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; u = np.linspace(0, t[-1], 400); q = np.stack([np.interp(u, t, p[:, k]) for k in (0, 1)], 1)
        k = cv2.getGaussianKernel(61, 11).ravel(); q2 = np.stack([np.convolve(np.pad(q[:, j], 30, mode='reflect', reflect_type='odd'), k, 'valid') for j in (0, 1)], 1); s.C = q2[np.linspace(0, 399, n).astype(int)].astype(np.float32); s.u = np.linspace(0, 1, n)
        d2 = ((V[:, None] - s.C[None]) ** 2).sum(2); w = np.exp(-(d2 - d2.min(1, keepdims=True)) / (2 * sigma ** 2)); s.w = w / w.sum(1, keepdims=True)
    def __call__(s, p, ang):
        a = np.radians(ang); ca, sa = np.cos(a), np.sin(a); d = np.diff(s.C, axis=0); m = (a[:-1] + a[1:]) / 2; cm, sm = np.cos(m), np.sin(m)
        Cn = np.vstack([s.C[:1], s.C[0] + np.cumsum(np.stack([cm * d[:, 0] - sm * d[:, 1], sm * d[:, 0] + cm * d[:, 1]], 1), 0)]); X = p[:, None, 0] - s.C[None, :, 0]; Y = p[:, None, 1] - s.C[None, :, 1]
        return np.stack([(s.w * (Cn[:, 0] + ca * X - sa * Y)).sum(1), (s.w * (Cn[:, 1] + sa * X + ca * Y)).sum(1)], 1).astype(np.float32)
def refleja(rgba, o, juntas, hondo, orilla=2.4):
    """alarga una pieza por debajo del cuerpo.  A menos de 'orilla' px de la junta (ahi hay tinta del cuerpo) y al otro lado, copia en espejo lo que hay mas adentro"""
    x0, y0 = o; h, w = rgba.shape[:2]; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); X = xx + x0; Y = yy + y0; mx, my = xx.copy(), yy.copy(); md = np.full((h, w), 1e9, np.float32); peso = np.zeros((h, w), np.float32)
    for L in juntas:
        L = np.float32(L); q = [L[0]]
        for a, b in zip(L[:-1], L[1:]): n = max(int(np.hypot(*(b - a)) / .7), 1); q += [a + (b - a) * (k + 1) / n for k in range(n)]
        q = np.float32(q); sua = np.stack([np.convolve(np.pad(q[:, j], 4, mode='edge'), np.ones(9) / 9, 'valid') for j in (0, 1)], 1); T = np.gradient(sua, axis=0); T /= np.maximum(np.hypot(T[:, 0], T[:, 1])[:, None], 1e-6); N = np.stack([-T[:, 1], T[:, 0]], 1).astype(np.float32)
        def hay(k): p = q + N * k; return cv2.remap(rgba[..., 3], np.float32(p[:, 0] - x0)[None], np.float32(p[:, 1] - y0)[None], cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT).mean()
        if hay(-6.) > hay(6.): N = -N                                    # N apunta hacia la pieza
        d2 = (X[..., None] - q[:, 0]) ** 2 + (Y[..., None] - q[:, 1]) ** 2; i = d2.argmin(2); J, Ni = q[i], N[i]; dx, dy = X - J[..., 0], Y - J[..., 1]; dl = dx * Ni[..., 0] + dy * Ni[..., 1]; al = np.abs(dx * T[i][..., 0] + dy * T[i][..., 1])
        ok = (dl < orilla) & (dl > -hondo) & (al < 1.3) & (np.abs(dl) < md); k = 2 * orilla - dl
        mx[ok] = (J[..., 0] + Ni[..., 0] * k - x0)[ok]; my[ok] = (J[..., 1] + Ni[..., 1] * k - y0)[ok]; md[ok] = np.abs(dl)[ok]; peso[ok] = np.clip((dl + hondo) / 3, 0, 1)[ok]
    e = cv2.remap(rgba, np.float32(mx), np.float32(my), cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT); f = cv2.GaussianBlur((peso > 0).astype(np.float32), (3, 3), .6)[..., None] * (cv2.GaussianBlur(peso, (3, 3), .8)[..., None])
    return rgba * (1 - np.clip(f * 1.0, 0, 1)) + e * np.clip(f, 0, 1)
def arco(img, x0, y0, xm, ym, x1, y1, g):
    """trazo curvo de tinta que pasa por (xm,ym)"""
    e = 4; a, b = int(min(x0, x1) - 12), int(min(y0, ym, y1) - 12); w, h = int(abs(x1 - x0) + 24), int(max(y0, ym, y1) - min(y0, ym, y1) + 24)
    s = cairo.ImageSurface(cairo.FORMAT_A8, w * e, h * e); c = cairo.Context(s); c.scale(e, e); c.translate(-a, -b); c.set_line_width(g); c.set_line_cap(cairo.LINE_CAP_ROUND)
    qx, qy = 2 * xm - (x0 + x1) / 2, 2 * ym - (y0 + y1) / 2
    c.move_to(x0, y0); c.curve_to(x0 + 2 / 3 * (qx - x0), y0 + 2 / 3 * (qy - y0), x1 + 2 / 3 * (qx - x1), y1 + 2 / 3 * (qy - y1), x1, y1); c.stroke(); s.flush()
    m = np.frombuffer(s.get_data(), np.uint8).reshape(h * e, s.get_stride())[:, :w * e].astype(np.float32) / 255; m = cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA)[..., None]
    z = np.s_[b:b + h, a:a + w]; img[z] = img[z] * (1 - m) + TINTA * m
def parpados(hoja, ojos, tipo, esquinas=(), textura=None, claro=190, donde=None):
    """copia de la hoja con los ojos 'medio', 'cerrado' o 'feliz'. ojos: [(cx, cy, rx, ry)]; esquinas: pestañas y bordes que hay que borrar [(x, y, r)];
    textura: (x, y) de un pedazo liso de la cara para copiar su rayado; claro: brillo mínimo de la piel; donde: máscara del personaje"""
    P, H, W = hoja.P, hoja.H, hoja.W; q = P.copy(); tapa = np.zeros((H, W), np.float32); donde = np.ones((H, W), bool) if donde is None else donde
    for cx, cy, rx, ry in ojos: tapa = np.maximum(tapa, np.clip((1.24 - np.hypot((hoja.x - cx) / rx, (hoja.y - cy) / ry)) * 7, 0, 1))
    for x, y, r in esquinas: tapa = np.maximum(tapa, np.clip(r + .5 - np.hypot(hoja.x - x, hoja.y - y), 0, 1))
    bien = ((hoja.Y > claro) & (cv2.dilate(tapa, np.ones((5, 5), np.uint8)) < .02) & (hoja.ALFA > .99) & donde).astype(np.float32); cx, cy = np.float32(ojos)[:, 0], np.float32(ojos)[:, 1]
    z = np.s_[int(cy.min() - 60):int(cy.max() + 60), int(cx.min() - 60):int(cx.max() + 60)]; piel = cv2.GaussianBlur(P[z] * bien[z][..., None], (0, 0), 7) / np.maximum(cv2.GaussianBlur(bien[z], (0, 0), 7)[..., None], 1e-4)
    if textura:
        tx, ty = textura; t = 13; p = P[ty - t:ty + t, tx - t:tx + t]; al = np.clip(p - cv2.GaussianBlur(p, (0, 0), 6), -45, 45) * .8; al = np.concatenate([np.concatenate([al, al[:, ::-1]], 1), np.concatenate([al[::-1], al[::-1, ::-1]], 1)], 0)
        hh, ww = piel.shape[:2]; piel = piel + np.tile(al, (hh // al.shape[0] + 1, ww // al.shape[1] + 1, 1))[:hh, :ww]
    m = cv2.GaussianBlur(tapa, (0, 0), 1.5)[z]
    if tipo == 'medio':
        baja = np.zeros((H, W), np.float32)
        for cx, cy, rx, ry in ojos: baja = np.maximum(baja, ((np.abs(hoja.x - cx) < rx * 1.5) & (hoja.y < cy - .02 * ry + .30 * ry * (1 - np.clip((hoja.x - cx) / rx, -1, 1) ** 2))).astype(np.float32))
        m = m * cv2.GaussianBlur(baja, (0, 0), .7)[z]
    q[z] = q[z] * (1 - m[..., None]) + np.clip(piel, 0, 255) * m[..., None]
    for k, (cx, cy, rx, ry) in enumerate(ojos):
        if tipo == 'medio': arco(q, cx - rx * .98, cy + .02 * ry, cx, cy + .30 * ry, cx + rx * .98, cy + .02 * ry, 4.3)
        elif tipo == 'cerrado':
            arco(q, cx - rx * .96, cy + .12 * ry, cx, cy + .66 * ry, cx + rx * .96, cy + .12 * ry, 4.5); s = -1 if k == 0 else 1; ex = cx + s * rx * .96
            arco(q, ex - s * 1.5, cy + .16 * ry, ex + s * 2.4, cy + .05 * ry, ex + s * 5.5, cy - .10 * ry, 3.2)
        else: arco(q, cx - rx * .92, cy + .42 * ry, cx, cy - .50 * ry, cx + rx * .92, cy + .42 * ry, 4.7)
    return q
def zona(V, pol, r):
    """peso 0..1: qué tan dentro del polígono está cada vértice, con orilla suave de r px"""
    q = np.float32(pol); return suave(.5 + np.float32([cv2.pointPolygonTest(q, (float(x), float(y)), True) for x, y in V]) / (2 * r))
def repasa(r, o, lineas, g=4.6):
    """vuelve a trazar el contorno de una pieza (r, o) donde se mete debajo de otra"""
    e = 4; h, w = r.shape[:2]; m = np.zeros((h * e, w * e), np.uint8)
    for L in lineas: cv2.polylines(m, [np.round((np.float32(L) - np.float32(o)) * e * 16).astype(np.int32)], False, 255, int(round(g * e)), cv2.LINE_AA, 4)
    m = cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32)[..., None] / 255; return r * (1 - m) + np.dstack([np.ones((h, w, 3), np.float32) * TINTA, np.ones((h, w), np.float32)]) * m
def pinta(dst, m, V, tex=0, S=1., off=(0., 0.), op=1.):
    """dibuja la malla m con sus vértices en V (px de la hoja) sobre dst (RGBA float premultiplicado); S: tamaño del video entre el de la hoja"""
    t = m.tex[tex]; motor.pinta(pf(dst), dst.shape[1], dst.shape[0], pf(t), t.shape[1], t.shape[0], pf((V[:, 0] - off[0]) * S), pf((V[:, 1] - off[1]) * S), pf(m.uv[:, 0]), pf(m.uv[:, 1]), m.tri.ctypes.data_as(ctypes.POINTER(ctypes.c_int32)), len(m.tri), ctypes.c_float(op))

# ------------------------------------------------------------------ 4. noche, luces y nieve
class Luz:
    """mapas de luz a 1/4 de tamaño para un video de W x H; x, y son coordenadas de la hoja"""
    def __init__(s, W, H, S, semilla=3):
        s.W, s.H, s.S, s.w, s.h = W, H, S, W // 4, H // 4; y, x = np.mgrid[0:s.h, 0:s.w].astype(np.float32); s.x, s.y = (x * 4 + 2) / S, (y * 4 + 2) / S; s.ruido = np.random.default_rng(semilla).random((128, 128)).astype(np.float32); s.papel = np.full((H, W), 250, np.float32); s.sale = np.zeros((H, W, 3), np.uint8)
    def g(s, x, y, sx, sy=None): return np.exp(-(((s.x - x) / sx) ** 2 + ((s.y - y) / (sy or sx)) ** 2))
    def sombra(s, dibujo, borra=2.2, dx=1.4, dy=2.4):
        so = cv2.GaussianBlur(cv2.resize(dibujo[..., 3], (s.w, s.h), interpolation=cv2.INTER_AREA), (0, 0), borra); return cv2.warpAffine(so, np.float32([[1, 0, dx], [0, 1, dy]]), (s.w, s.h))[..., None]
    def combina(s, dibujo, en_papel, en_dibujo, halo):
        """dibujo * luz + papel * luz + halo -> RGB uint8 (la misma memoria en cada cuadro)"""
        al = lambda m: np.ascontiguousarray(np.dstack([m, np.zeros(m.shape[:2], np.float32)]), np.float32); a, b, c = al(en_papel), al(en_dibujo), al(halo)
        motor.combinar(pf(dibujo), pf(a), pf(b), pf(c), s.W, s.H, s.w, s.h, pf(s.papel), pf(s.ruido), s.sale.ctypes.data_as(ctypes.POINTER(ctypes.c_uint8))); return s.sale
    def nieve(s, dibujo, copos, color=(206, 218, 246)):
        """copos: n x 4 (x, y, radio, opacidad) en px del video; pasan por detrás del dibujo"""
        f = np.ascontiguousarray(copos, np.float32); motor.nieve(s.sale.ctypes.data_as(ctypes.POINTER(ctypes.c_uint8)), pf(dibujo), s.W, s.H, pf(f), len(f), pf(np.float32(color))); return s.sale

# ------------------------------------------------------------------ 5. tiempo (T: segundos que dura la vuelta)
def seno(t, n, f=0., T=16.): return np.sin(TAU * (n * t / T + f))                  # n vueltas enteras por ciclo
def ven(t, a, b, r=.4): return float(suave((t - a) / r) * suave((b - t) / r))       # 0 -> 1 -> 0 entre a y b
def parpadeo(t, veces, felices=()):
    """textura de los ojos: 0 abiertos, 1 a medias, 2 cerrados, 3 felices"""
    for a, b in felices:
        if a <= t < b: return 1 if (t < a + .06 or t > b - .06) else 3
    for p in veces:
        if 0 <= t - p < .23: return 2 if .055 <= t - p < .165 else 1
    return 0

# ------------------------------------------------------------------ 6. video
def tira(cuadro, tiempos, salida, caja=None, escala=1., columnas=4):
    """hoja de contacto para revisar antes de grabar. caja: x0, y0, x1, y1 en px del video"""
    ps = []
    for t in map(float, tiempos):
        f = cuadro(t); f = f if caja is None else f[max(int(caja[1]), 0):int(caja[3]), max(int(caja[0]), 0):int(caja[2])]; f = cv2.resize(f[..., ::-1], None, fx=escala, fy=escala, interpolation=cv2.INTER_AREA if escala < 1 else cv2.INTER_CUBIC)
        for c, g in ((0, 3), (255, 1)): cv2.putText(f, f'{t:g}', (6, 20), 0, .6, (c, c, c), g)
        ps.append(cv2.copyMakeBorder(f, 0, 4, 0, 4, cv2.BORDER_CONSTANT))
    while len(ps) % columnas: ps.append(np.zeros_like(ps[0]))
    cv2.imwrite(salida, np.vstack([np.hstack(ps[i:i + columnas]) for i in range(0, len(ps), columnas)]), [1, 90])
def graba(cuadro, salida, W, H, T, fps=30, crf=23.5, maximo=5.8e6):
    """cuadro(t) -> RGB uint8. H.264 sin sonido, listo para el iPad. Los cuadros se dibujan una vez: si pesa de más, se comprime otra vez desde una copia sin pérdida"""
    n = int(round(T * fps)); color = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv']; nivel = '4.1' if W * H <= 2097152 else '5.1'
    fino = ['-c:v', 'libx264', '-profile:v', 'high', '-level', nivel, '-preset', 'medium', '-x264-params', 'aq-mode=3', '-movflags', '+faststart', '-an']; tmp = salida[:-4] + '.tmp.mp4'; copia = salida[:-4] + '.copia.mkv'
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-filter_complex', '[0:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,split[a][b]',
        '-map', '[a]', *color, '-crf', str(crf), *fino, tmp, '-map', '[b]', *color, '-c:v', 'libx264', '-qp', '0', '-preset', 'ultrafast', copia], stdin=subprocess.PIPE)
    for j in range(n): p.stdin.write(cuadro(j / fps).tobytes())
    p.stdin.close(); assert p.wait() == 0
    while os.path.getsize(tmp) > maximo:
        crf += max(.4, 6.2 * np.log2(os.path.getsize(tmp) / maximo) + .2); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', copia, *color, '-crf', f'{crf:.1f}', *fino, tmp], check=True)
    os.remove(copia); os.replace(tmp, salida); print(f'{salida}: {os.path.getsize(salida) / 1e6:.2f} MB, crf {crf:.1f}'); ciclo(salida)
def ciclo(video):
    """el salto del último cuadro al primero debe parecerse a los de al lado; también dice dónde está el cambio más brusco"""
    c = cv2.VideoCapture(video); fps = c.get(cv2.CAP_PROP_FPS); f = []
    while True:
        ok, x = c.read()
        if not ok: break
        f.append(cv2.cvtColor(cv2.resize(x, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype(np.float32))
    d = [float(np.abs(f[i] - f[i - 1]).mean()) for i in range(len(f))]; print(f'ciclo: {len(f)} cuadros; salto al repetir {d[0]:.2f}, vecinos {d[1]:.2f} y {d[-1]:.2f}; el mayor {max(d):.2f} en {np.argmax(d) / fps:.2f} s'); return d
