#!/usr/bin/env python3
"""Pruebas de los Juegos de Daniela en un navegador de verdad (playwright + Chrome).

  pruebas.py                 todo: páginas, toques rápidos, cuentos, galería y sin conexión (unos 5 minutos)
  pruebas.py paginas [juego…]   abre cada juego en iPad y teléfono, recorre sus niveles y toca al azar 6 segundos
  pruebas.py rapido          cambia de palabra, idioma o tablero justo al terminar, y suspende el audio como al bloquear el iPad
  pruebas.py cuentos         abre cada cuento en iPad y teléfono, cambia de modo, contesta todas las preguntas y regresa al estante
  pruebas.py galeria         abre cada dibujo: video corriendo y foto original
  pruebas.py sinred          instala la app, publica una versión nueva con la red cortada a medias y la usa sin internet
  pruebas.py medir           tiempo de carga con el procesador 4 veces más lento y memoria al abrir y cerrar todos los juegos"""
import glob, http.server, os, random, re, shutil, subprocess, sys, tempfile, threading, time
from playwright.sync_api import sync_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); MAL = []
JUEGOS = re.findall(r"\{ id:'(\w+)'", open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read())
IPAD, TEL = {'width': 1080, 'height': 810}, {'width': 390, 'height': 760}
def dice(ok, que, *mas): print(('bien ' if ok else 'MAL  ') + que, *mas, flush=True); ok or MAL.append(que)

class Servidor(http.server.ThreadingHTTPServer):
    """sirve una carpeta que se puede cambiar, anota lo que se baja y puede cortar la red"""
    def __init__(s, raiz): s.raiz, s.log, s.corta = raiz, [], None; super().__init__(('127.0.0.1', 0), Pide); threading.Thread(target=s.serve_forever, daemon=True).start(); s.url = f'http://127.0.0.1:{s.server_port}/'
class Pide(http.server.SimpleHTTPRequestHandler):
    def translate_path(s, p): return os.path.join(s.server.raiz, p.split('?')[0].split('#')[0].lstrip('/') or 'index.html')
    def log_message(s, *a): pass
    def send_head(s):
        if 'If-Modified-Since' in s.headers: del s.headers['If-Modified-Since']
        return super().send_head()
    def do_GET(s):
        f = s.translate_path(s.path); n = os.path.getsize(f) if os.path.isfile(f) else 0
        if s.server.corta is not None and sum(x[1] for x in s.server.log) + n > s.server.corta: s.connection.close(); return
        s.server.log.append((s.path.split('?')[0], n))
        try: super().do_GET()
        except (BrokenPipeError, ConnectionResetError): pass

def navegador(p):
    c = next((x for x in ('/usr/bin/google-chrome', '/usr/bin/chromium') if os.path.exists(x)), None)
    return p.chromium.launch(**({'executable_path': c} if c else {}), args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
def pagina(b, vp, **k):
    ctx = b.new_context(viewport=vp, has_touch=True, **k); ctx.route(re.compile(r'fonts\.(googleapis|gstatic)\.com'), lambda r: r.abort()); pg = ctx.new_page(); pg.err = []
    pg.on('pageerror', lambda e: pg.err.append(str(e))); pg.on('response', lambda r: pg.err.append(f'{r.status} {r.url}') if r.status >= 400 and 'favicon' not in r.url and r.status != 416 else None); return pg

TOCABLES = """()=>[...document.querySelectorAll('button,canvas,svg [data-n],[data-k],.tile,.ficha,.op')].map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>{if(r.width<6||r.height<6||r.right<0||r.bottom<0||r.left>innerWidth||r.top>innerHeight)return false;
 const c=document.elementFromPoint(Math.min(innerWidth-2,Math.max(1,r.left+r.width/2)),Math.min(innerHeight-2,Math.max(1,r.top+r.height/2)));return c&&(e.contains(c)||c.contains(e))}).map(([e,r])=>[r.left+r.width/2,r.top+r.height/2,r.width,r.height])"""
def paginas(p, cuales=()):
    s = Servidor(RAIZ); b = navegador(p)
    for n in cuales or ['index'] + JUEGOS:
        for vp in (IPAD, TEL):
            random.seed(n); pg = pagina(b, vp, service_workers='block'); pg.goto(s.url + n + '.html'); pg.wait_for_timeout(700); q = pg.locator('#niveles button, #levels .lvl, .niveles button'); niv = q.count()
            for k in range(niv): q.nth(k).dispatch_event('click'); pg.wait_for_timeout(250)
            t = time.time(); toques = 0
            while time.time() - t < 6:
                try: z = pg.evaluate(TOCABLES)
                except Exception: z = []
                if not z: pg.wait_for_timeout(100); continue
                x, y, w, h = random.choice(z); x += (random.random() - .5) * w * .6; y += (random.random() - .5) * h * .6; toques += 1
                if random.random() < .8: pg.mouse.click(x, y)
                else: a = random.choice(z); pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(a[0], a[1], steps=4); pg.mouse.up()
                if random.random() < .3: pg.wait_for_timeout(random.choice([20, 100, 400]))
                if n + '.html' not in pg.url: pg.goto(s.url + n + '.html'); pg.wait_for_timeout(300)
            dice(not pg.err, f'{n} {vp["width"]}', f'({niv} niveles, {toques} toques)', sorted(set(pg.err))[:3] or ''); pg.context.close()
    b.close()

def rapido(p):
    s = Servidor(RAIZ); b = navegador(p); pg = pagina(b, IPAD, service_workers='block')
    pg.add_init_script("window.__dicho=[];try{speechSynthesis.speak=u=>__dicho.push(u.text)}catch(e){};(()=>{const C=AudioContext;window.__ac=[];window.AudioContext=function(){const a=new C();__ac.push(a);return a}})()")
    pg.goto(s.url + 'letras.html'); pg.wait_for_timeout(300)
    r = pg.evaluate("""async()=>{const W=document.querySelector('#word'),pal=()=>[...W.querySelectorAll('.slot')].map(s=>s.textContent||s.dataset.l).join('').toLowerCase(),m=(t,x,y,k)=>t.dispatchEvent(new PointerEvent(k,{clientX:x,clientY:y,pointerId:1,bubbles:true}));
      for(const s of [...W.querySelectorAll('.empty')]){const t=[...document.querySelectorAll('#pool .tile:not(.used)')].find(q=>q.dataset.l===s.dataset.l),a=t.getBoundingClientRect(),c=s.getBoundingClientRect(),X=c.left+c.width/2,Y=c.top+c.height/2;m(t,a.left+a.width/2,a.top+a.height/2,'pointerdown');m(t,X,Y,'pointermove');m(t,X,Y,'pointerup')}
      const lista=!document.querySelector('#next').disabled;__dicho.length=0;document.querySelector('#next').click();const sig=pal();await new Promise(r=>setTimeout(r,900));return [lista,__dicho.map(x=>x.toLowerCase()).includes(sig)]}""")
    dice(r == [True, False], 'Letras Perdidas: no dice la respuesta de la palabra siguiente', r); pg.goto(s.url + 'lectura.html'); pg.wait_for_timeout(300)
    r = pg.evaluate("""async()=>{const f=()=>document.querySelectorAll('.ranura.llena').length===document.querySelectorAll('.ranura').length;for(let v=0;v<8;v++)for(const x of [...document.querySelectorAll('.ficha:not(.usada)')])if(!f())x.click();
      const lista=f();document.querySelector('[data-l=en]').click();await new Promise(r=>setTimeout(r,900));return [lista,!document.getElementById('sig').hidden]}""")
    dice(r == [True, False], '¡A leer!: la ronda nueva no sale como terminada', r); pg.goto(s.url + 'memorama.html'); pg.wait_for_timeout(300)
    r = pg.evaluate("""async()=>{document.querySelectorAll('#niveles .nv')[4].click();const q={};document.querySelectorAll('[data-k]').forEach(b=>{(q[b.dataset.k]=q[b.dataset.k]||[]).push(b)});for(const k in q)q[k].forEach(b=>b.click());const lista=!document.querySelector('[data-k]:not(.lista)');
      document.getElementById('revolver').click();await new Promise(r=>setTimeout(r,1000));const f=document.getElementById('kitFin');return [lista,!!(f&&f.classList.contains('on'))]}""")
    dice(r == [True, False], 'Memorama: la pantalla final no sale sobre un tablero nuevo', r)
    r = pg.evaluate("async()=>{Kit.tono(500,.05);await __ac[0].suspend();const a=__ac[0].state;Kit.tono(500,.05);await new Promise(r=>setTimeout(r,200));return [a,__ac[0].state]}"); dice(r == ['suspended', 'running'], 'el sonido vuelve después de bloquear el iPad', r); dice(not pg.err, 'sin errores', pg.err[:3] or ''); b.close()

CUENTO = """async()=>{const S=q=>[...document.querySelectorAll(q)],sobra=()=>document.documentElement.scrollWidth-innerWidth,mal=[];let y=scrollY;S('.libro')[KK].click();
  const n=S('.pagina').length;if(!n||S('.pagina>svg').some(s=>s.getBoundingClientRect().width<200))mal.push('dibujos');if(sobra()>0)mal.push('se sale de lado');
  const f=S('.pagina use').filter(u=>!document.querySelector(u.getAttribute('href')));if(f.length)mal.push('falta '+f[0].getAttribute('href'));
  await Promise.all(S('.pagina image').map(i=>new Promise(r=>{const m=new Image();m.onload=r;m.onerror=()=>{mal.push('imagen '+i.getAttribute('href'));r()};m.src=i.getAttribute('href')})));
  S('[data-m=lee]')[0].click();if(sobra()>0||S('.facil').some(x=>!x.children.length))mal.push('Lee tú');S('[data-m=juntos]')[0].click();
  S('.preg').forEach(p=>[...p.querySelectorAll('.ops button')].forEach(b=>{if(!p.classList.contains('lista'))b.click()}));const q=S('.preg').length;if(!q||S('.preg.lista').length!==q)mal.push('preguntas');
  const t=S('.cuento h1')[0].textContent;S('.otro')[0].click();if(Math.abs(scrollY-y)>3)mal.push('no regresa a su lugar');return [t,n+' páginas, '+q+' preguntas',mal]}"""
def cuentos(p):
    s = Servidor(RAIZ); b = navegador(p)
    for vp in (IPAD, TEL):
        pg = pagina(b, vp, service_workers='block'); pg.goto(s.url + 'cuento.html'); pg.wait_for_timeout(600); n = pg.locator('.libro').count(); r = [pg.evaluate(CUENTO.replace('KK', str(k))) for k in range(n)]
        for t, q, mal in r: mal and dice(False, f'cuento «{t}» {vp["width"]}', q, mal)
        dice(n and not any(x[2] for x in r) and not pg.err, f'{n} cuentos {vp["width"]}', pg.err[:3] or ''); pg.context.close()
    b.close()

VER = "()=>{const v=document.getElementById('vid');return [document.getElementById('vtitulo').textContent,v.videoWidth>0&&v.currentTime>.3&&!v.paused,document.getElementById('aviso').hidden]}"
def dibujos(pg, cuantos=None):
    for k in range(min(pg.locator('.obra').count(), cuantos or 99)):
        pg.locator('.obra').nth(k).click(); pg.wait_for_timeout(1600); v = pg.evaluate(VER); pg.click('.modo[data-m=original]'); pg.wait_for_timeout(500); f = pg.evaluate("()=>document.getElementById('foto').naturalWidth"); pg.click('#atras'); pg.wait_for_timeout(150); dice(v[1] and v[2] and f > 0, 'dibujo «' + v[0] + '»', '' if v[1] and f else (v, f))
def galeria(p):
    s = Servidor(RAIZ); b = navegador(p); pg = pagina(b, IPAD, service_workers='block'); pg.goto(s.url + 'galeria.html'); pg.wait_for_timeout(600); dibujos(pg); dice(not pg.err, 'galería sin errores', pg.err[:3] or ''); b.close()

CAJAS = "async()=>(await caches.keys()).filter(k=>/^juegos-(?!fuentes)/.test(k))"
LISTO = "async()=>{const r=await navigator.serviceWorker.getRegistration();return !!(r&&r.active&&r.active.state==='activated'&&!r.installing&&!r.waiting)}"
def sinred(p):
    version = lambda d: re.search(r"VERSION = '([^']+)'", open(d + '/sw.js', encoding='utf-8').read())[1]; t = tempfile.mkdtemp(); A, B = t + '/a', t + '/b'
    shutil.copytree(RAIZ, A, ignore=shutil.ignore_patterns('.git', 'vida')); subprocess.run([sys.executable, A + '/herramientas/actualizar.py', 'lista'], check=True, stdout=subprocess.DEVNULL); shutil.copytree(A, B)
    i = open(B + '/index.html', encoding='utf-8').read(); open(B + '/index.html', 'w', encoding='utf-8').write(i.replace('Toca el que quieras jugar', 'Versión de prueba')); open(B + '/leon/prueba.webp', 'wb').write(random.randbytes(3_000_000)); subprocess.run([sys.executable, B + '/herramientas/actualizar.py', 'lista'], check=True, stdout=subprocess.DEVNULL)
    s = Servidor(A); b = navegador(p); pg = pagina(b, IPAD); baja = lambda: [x for x in s.log if x[0] not in ('/sw.js', '/favicon.ico', '/')]
    def espera(v, seg=60):
        z = time.time()
        while time.time() - z < seg:
            try:
                if pg.evaluate(CAJAS) == ['juegos-' + v] and pg.evaluate(LISTO): return True
            except Exception: pass
            time.sleep(.2)
        return False
    pg.goto(s.url); dice(espera(version(A)), 'se instala', f'{sum(x[1] for x in baja()) / 1e6:.1f} MB'); pg.reload(); pg.wait_for_timeout(500)
    s.log.clear(); s.raiz, s.corta = B, 1e6; pg.evaluate("document.querySelector('.card[data-act=memorama]').click()"); pg.wait_for_timeout(500); pg.evaluate("window.__misma=1;navigator.serviceWorker.getRegistration().then(r=>r.update()).catch(()=>{})"); pg.wait_for_timeout(3500)
    dice('juegos-' + version(A) in pg.evaluate(CAJAS), 'con la red cortada sigue la versión anterior'); s.corta = None; s.log.clear(); pg.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())")
    dice(espera(version(B)) and len(baja()) <= 2, 'al volver la red termina y baja solo lo que falta', [x[0] for x in baja()][:5]); pg.wait_for_timeout(500); dice(pg.evaluate("window.__misma===1&&document.body.classList.contains('playing')"), 'no interrumpe el juego abierto')
    pg.evaluate("document.getElementById('home').click()"); pg.wait_for_timeout(1500); dice(pg.inner_text('#menu p') == 'Versión de prueba', 'al volver al menú ya está la versión nueva')
    s.shutdown(); s.server_close(); pg.context.set_offline(True); mal = []
    for n in ['', 'index'] + JUEGOS:
        r = pg.goto(s.url + (n + '.html' if n else '')); pg.wait_for_timeout(350); (r and r.status == 200 and pg.evaluate('document.body.innerText.trim().length') > 5) or mal.append(n)
    dice(not mal, 'sin internet abre todo', mal or ''); pg.goto(s.url + 'galeria.html'); pg.wait_for_timeout(500); dibujos(pg, 2); dice(not pg.err, 'sin errores', pg.err[:3] or ''); b.close(); shutil.rmtree(t)

def medir(p):
    s = Servidor(RAIZ); b = navegador(p)
    for n in ['index'] + JUEGOS:
        pg = pagina(b, IPAD, service_workers='block'); c = pg.context.new_cdp_session(pg); c.send('Performance.enable'); c.send('Emulation.setCPUThrottlingRate', {'rate': 4}); pg.goto(s.url + n + '.html', wait_until='load'); pg.wait_for_timeout(1000); m = {x['name']: x['value'] for x in c.send('Performance.getMetrics')['metrics']}
        print(f"{n:11s} carga {pg.evaluate('performance.getEntriesByType(`navigation`)[0].loadEventEnd'):5.0f} ms   js {m['ScriptDuration'] * 1000:4.0f} ms   memoria {m['JSHeapUsedSize'] / 1e6:.1f} MB", flush=True); pg.context.close()
    pg = pagina(b, IPAD, service_workers='block'); c = pg.context.new_cdp_session(pg); c.send('Performance.enable'); pg.goto(s.url); h = []
    for v in range(3):
        for n in JUEGOS: pg.evaluate("n=>document.querySelector('.card[data-act=\"'+n+'\"]').click()", n); pg.wait_for_timeout(400); pg.evaluate("document.getElementById('home').click()"); pg.wait_for_timeout(100)
        c.send('HeapProfiler.collectGarbage'); h.append(round({x['name']: x['value'] for x in c.send('Performance.getMetrics')['metrics']}['JSHeapUsedSize'] / 1e6, 1))
    print('memoria del menú tras cada vuelta por todos los juegos:', h, 'MB'); b.close()

if __name__ == '__main__':
    que = sys.argv[1] if len(sys.argv) > 1 else 'todo'; f = dict(paginas=paginas, rapido=rapido, cuentos=cuentos, galeria=galeria, sinred=sinred, medir=medir)
    if que != 'todo' and que not in f: sys.exit(__doc__)
    with sync_playwright() as p:
        if que == 'paginas': paginas(p, sys.argv[2:])
        elif que == 'todo': [f[x](p) for x in ('paginas', 'rapido', 'cuentos', 'galeria', 'sinred')]
        else: f[que](p)
    print('\n' + ('Todo bien' if not MAL else f'{len(MAL)} por revisar: ' + '; '.join(MAL))); sys.exit(bool(MAL))
