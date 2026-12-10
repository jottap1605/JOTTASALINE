"""Mesma conta em dois computadores (A e B), na mesma nuvem de mentira.
Uso (na pasta do site): python3 testes/mesma-conta.py novo   (ou 114, para ver como era: as 3 conferências falham)
1) B com o sistema aberto recebe o que A salvou; 2) ficha que A mudou chega em B; 3) nuvem lenta: B avisa no menu e se atualiza quando ela volta."""
import sys;V=sys.argv[1] if len(sys.argv)>1 and not sys.argv[1].startswith('/') else 'novo'
import asyncio,json,os,sys,threading,http.server,functools
from playwright.async_api import async_playwright
import subprocess
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.dirname(AQUI);OUT=None
FAKE=open(AQUI+'/nuvem-dupla.js').read()
V114=subprocess.run(['git','show','49817f3:index.html'],cwd=RAIZ,capture_output=True,text=True).stdout  # v114: como era antes da Biblioteca da equipe
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=RAIZ));threading.Thread(target=srv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{srv.server_port}/'
DB={'acesso':{'colega@gmail,com':True}}
def parts(p):return [x for x in p.split('/') if x]
def get(p):
  o=DB
  for x in parts(p):
    if not isinstance(o,dict) or x not in o:return None
    o=o[x]
  return json.loads(json.dumps(o))
def put(p,v):
  ps=parts(p);o=DB
  for x in ps[:-1]:
    if not isinstance(o.get(x),dict):o[x]={}
    o=o[x]
  if v is None:o.pop(ps[-1],None)
  else:o[ps[-1]]=v
def nuvem(src,arg):
  a=json.loads(arg);op,p,v=a['op'],a['p'],a.get('v')
  if op=='get':return json.dumps(get(p))
  if op=='set':put(p,v)
  if op=='update':
    for k,x in v.items():put(p+'/'+k,x)
  return 'null'
DONO={'uid':'dono','email':'jottap1605@gmail.com'};COLEGA={'uid':'colega','email':'colega@gmail.com'}
erros=[];falhas=[]
def ok(c,t):
  print(('OK   ' if c else 'FALHA')+' '+t)
  if not c:falhas.append(t)
ATRASO={}
async def abrir(b,conta,versao114=False,dialogo='accept',nome='A',ctx=None,esperar=True):
  ctx=ctx or await b.new_context(viewport={'width':1440,'height':900},service_workers='block');pg=await ctx.new_page()
  async def nv(src,arg):
    if ATRASO.get(nome) and json.loads(arg)['op']=='get':await asyncio.sleep(ATRASO[nome])
    return nuvem(src,arg)
  if not getattr(ctx,'_lig',False):
    await ctx.expose_binding('__nuvem',nv);ctx._lig=True
  await ctx.add_init_script('window.__CONTA='+json.dumps(conta)+';')
  async def rota(r):
    u=r.request.url
    if 'gstatic.com/firebasejs' in u:return await r.fulfill(body=FAKE if 'app-compat' in u else '',content_type='text/javascript')
    if versao114 and u.split('?')[0].endswith('/index.html'):return await r.fulfill(body=V114,content_type='text/html')
    if u.startswith(BASE):return await r.continue_()
    return await r.abort()
  await pg.route('**/*',rota)
  pg.on('pageerror',lambda e:erros.append(conta['uid']+': '+str(e)))
  msgs=[];pg.msgs=msgs
  def dlg(d):msgs.append(d.message);asyncio.ensure_future(d.accept() if dialogo=='accept' else d.dismiss())
  pg.on('dialog',dlg)
  await pg.goto(BASE+'index.html#peca');await pg.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'",timeout=90000);await pg.wait_for_timeout(2500)
  return ctx,pg
NOVA="()=>{const t=__t();t.pecas.unshift(Object.assign(novaPeca(),{id:'p-X',artigo:'camiseta-unissex',ref:'X'}));t.gravar('pecas',t.pecas)}"
OLD=(V=='114')
REFS="()=>__t().pecas.filter(p=>!p.rascunho).map(p=>p.ref).sort()"
def NOVA(r):return "()=>{const t=__t();t.pecas.unshift(Object.assign(novaPeca(),{id:'p-%s',artigo:'camiseta-unissex',ref:'%s'}));t.gravar('pecas',t.pecas)}"%(r,r)
FICHA=lambda h:"async()=>{await __t().IDB.put('fichas',{id:'fX',pid:'p-P1',ref:'P1',nome:'FICHA',artigo:'C',data:Date.now(),html:'<div>%s</div>',thumb:''})}"%h
async def enviar(pg):
  await pg.wait_for_timeout(1500);await pg.evaluate("NUVEM.esvaziar()");await pg.wait_for_timeout(500)
async def recarregarB(pg):
  await pg.reload();await pg.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'",timeout=90000);await pg.wait_for_timeout(2500)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--no-sandbox'])
    ca,A=await abrir(b,DONO,OLD,nome='A')
    await A.evaluate(NOVA('P1'));await A.evaluate(FICHA('VERSAO-1'));await enviar(A)
    cb,B=await abrir(b,DONO,OLD,nome='B')
    ok('P1' in await B.evaluate(REFS),'B (mesma conta) abre e vê P1')
    # 1) B fica aberto; A salva P2
    await A.evaluate(NOVA('P2'));await enviar(A)
    await B.wait_for_timeout(3000)
    if not OLD:
      await B.evaluate("ir('salvas')");await B.wait_for_timeout(500)
      await B.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'&&!NUVEM.novidade",timeout=90000);await B.wait_for_timeout(2500)
    else:
      await B.evaluate("ir('salvas')");await B.wait_for_timeout(1500)
    ok('P2' in await B.evaluate(REFS),'1) B com o sistema aberto: ao abrir a Biblioteca vê P2 que A acabou de salvar')
    # 2) A muda a ficha que já existia; B fecha e abre de novo
    await A.evaluate(FICHA('VERSAO-2'));await enviar(A)
    await recarregarB(B)
    h=[f['html'] for f in await B.evaluate("__t().IDB.todos('fichas')") if f['id']=='fX']
    ok(h and 'VERSAO-2' in h[0],'2) ficha alterada por A chega em B (B tem: %s)'%(h[0] if h else None))
    # 3) nuvem lenta (14 s) para B
    await A.evaluate(NOVA('P3'));await enviar(A)
    ATRASO['B']=35
    await recarregarB(B)
    tem=('P3' in await B.evaluate(REFS))
    txt=await B.evaluate("(document.getElementById('nv-sync')||{}).textContent||''")
    print('   B mostra:',repr(txt))
    ok(tem or 'Sem conexão' in txt,'3) nuvem lenta: B recebe P3 ou mostra que está desatualizado')
    await B.screenshot(path=(OUT or '/tmp')+'/mesma-%s-lenta.png'%V)
    ATRASO['B']=0
    if not OLD:
      await B.wait_for_timeout(65000);await B.evaluate("ir('salvas')");await B.wait_for_timeout(500)
      await B.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'",timeout=90000);await B.wait_for_timeout(2500)
      ok('P3' in await B.evaluate(REFS),'3b) quando a nuvem volta, B se atualiza sozinho')
      txt=await B.evaluate("(document.getElementById('nv-sync')||{}).textContent||''");print('   B mostra:',repr(txt))
      await B.screenshot(path=(OUT or '/tmp')+'/mesma-novo-ok.png')
    await b.close()
  print('ERROS:',erros);print('FALHAS:',falhas)
asyncio.run(main())
