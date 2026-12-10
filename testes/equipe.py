"""Teste da Biblioteca da equipe (v123): duas contas (dono e colega) na mesma nuvem de mentira.
Uso (na pasta do site): python3 testes/equipe.py [pasta para prints]
Começa com dados do jeito antigo (v114: cada um na sua conta) e confere que, na v123, tudo vai para a equipe,
que a colega vê o que o dono fez (e o contrário), que a Biblioteca se atualiza e quem pode apagar."""
import asyncio,json,os,sys,threading,http.server,functools
from playwright.async_api import async_playwright
import subprocess
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.dirname(AQUI);OUT=sys.argv[1] if len(sys.argv)>1 else None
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
async def abrir(b,conta,versao114=False,dialogo='accept'):
  ctx=await b.new_context(viewport={'width':1440,'height':900},service_workers='block');pg=await ctx.new_page()
  await ctx.expose_binding('__nuvem',nuvem)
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
  await pg.goto(BASE+'index.html#peca');await pg.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'",timeout=60000);await pg.wait_for_timeout(2500)
  return ctx,pg
NOVA="()=>{const t=__t();t.pecas.unshift(Object.assign(novaPeca(),{id:'p-X',artigo:'camiseta-unissex',ref:'X'}));t.gravar('pecas',t.pecas)}"
REFS="()=>__t().pecas.filter(p=>!p.rascunho).map(p=>p.ref).sort()"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--no-sandbox'])
    # 1) como está hoje (v114): o dono trabalha, a colega também
    c,pg=await abrir(b,DONO,True)
    await pg.evaluate("""async()=>{const t=__t();
      const nova=(ref)=>{t.pecas.unshift(Object.assign(novaPeca(),{id:'p-'+ref,artigo:'camiseta-unissex',ref}));t.gravar('pecas',t.pecas)};
      nova('REF-DONO-1');nova('REF-DONO-2');
      t.pecas.push(Object.assign(novaPeca(),{id:'prasc',ref:'RASCUNHO-DONO',rascunho:1}));t.gravar('pecas',t.pecas);
      await t.IDB.put('fichas',{id:'fREF1',pid:t.pecas[0].id,ref:'REF-DONO-1',nome:'FICHA DO DONO',artigo:'CAMISETA',data:Date.now(),html:'<div class=folha>FICHA DO DONO</div>',thumb:''});
      await t.IDB.put('mapas',{id:'mdono',nome:'MAPA DO DONO',data:Date.now(),mapa:JSON.parse(JSON.stringify(t.mapa)),thumb:''});
      const id=Object.keys(t.MEDX)[0]||'camiseta-unissex';t.MEDX[id]=Object.assign({},t.MEDX[id],{teste:'DONO-EDITOU'});t.gravar('medidas',t.MEDX);window.__med=id;}""")
    await pg.wait_for_timeout(1500);await pg.evaluate("NUVEM.esvaziar()");await pg.wait_for_timeout(1000)
    medid=await pg.evaluate("window.__med");await c.close()
    ok(get('u/dono/meus/medidas') is not None,'v114: a mudança do dono na medida ficou só na conta dele (o problema)')
    c2,pg2=await abrir(b,COLEGA,True)
    ok(await pg2.evaluate(REFS)==[],'v114: a colega NÃO vê as peças do dono (o problema)')
    await pg2.evaluate(NOVA.replace('X','REF-COLEGA-1'));await pg2.wait_for_timeout(1500);await pg2.evaluate("NUVEM.esvaziar()");await c2.close()
    # 2) v115: o dono entra
    c,pg=await abrir(b,DONO)
    ok(await pg.evaluate(REFS)==['REF-DONO-1','REF-DONO-2'],'v123 dono: vê as peças dele')
    ok('prasc' not in (get('p/pecas') or {}),'rascunho do dono não foi para a equipe')
    ok(await pg.evaluate("__t().pecas.some(p=>p.id==='prasc')"),'dono continua com o rascunho dele')
    # 3) a colega entra
    c2,pg2=await abrir(b,COLEGA)
    r=await pg2.evaluate(REFS);print(r,list((get('p/pecas') or {}).keys()),list((get('u/colega/i/pecas') or {}).keys()));ok(r==['REF-COLEGA-1','REF-DONO-1','REF-DONO-2'],'v123 colega: vê as peças do dono')
    ok(not await pg2.evaluate("__t().pecas.some(p=>p.id==='prasc')"),'colega não vê o rascunho do dono')
    ok(await pg2.evaluate(f"(__t().MEDX[{json.dumps(medid)}]||{{}}).teste")=='DONO-EDITOU','colega vê a medida que o dono mudou')
    ok([f['ref'] for f in await pg2.evaluate("__t().IDB.todos('fichas')")]==['REF-DONO-1'],'colega vê a ficha do dono')
    ok('MAPA DO DONO' in [m['nome'] for m in await pg2.evaluate("__t().IDB.todos('mapas')")],'colega vê o mapa do dono')
    await pg2.evaluate("ir('salvas')");await pg2.wait_for_timeout(800);OUT and await pg2.screenshot(path=OUT+'/1-colega-pecas-salvas.png')
    await pg.wait_for_timeout(1500);ok(await pg.evaluate("NUVEM.novidade"),'dono recebe aviso quando as peças da colega entram')
    await pg.evaluate("ir('salvas')");await pg.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'&&!NUVEM.novidade",timeout=60000);await pg.wait_for_timeout(2000)
    ok(await pg.evaluate(REFS)==['REF-COLEGA-1','REF-DONO-1','REF-DONO-2'],'dono vê as peças da colega')
    # 4) o dono salva uma peça nova com a colega com o sistema aberto
    await pg2.evaluate("ir('peca')");await pg2.wait_for_timeout(1000)  # fora da Biblioteca (lá ela atualiza sozinha, sem aviso)
    await pg.evaluate(NOVA.replace('X','REF-DONO-NOVA'));await pg.wait_for_timeout(1200);await pg.evaluate("NUVEM.esvaziar()")
    await pg2.evaluate("ir('peca')");await pg2.wait_for_timeout(2500)
    ok(await pg2.evaluate("NUVEM.novidade"),'colega recebe o aviso de Biblioteca atualizada')
    OUT and await pg2.screenshot(path=OUT+'/2-colega-aviso.png')
    await pg2.evaluate("ir('salvas')");await pg2.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'&&!NUVEM.novidade",timeout=60000);await pg2.wait_for_timeout(2500)
    ok('REF-DONO-NOVA' in await pg2.evaluate(REFS),'ao abrir a Biblioteca, a colega vê a peça nova do dono')
    # 5) a colega tenta apagar uma peça do dono
    n=len(pg2.msgs);pid=await pg2.evaluate("__t().pecas.find(p=>p.ref==='REF-DONO-1').id")
    await pg2.evaluate(f"()=>{{const t=__t();t.pecas.splice(t.pecas.findIndex(p=>p.id==='{pid}'),1);t.gravar('pecas',t.pecas)}}");await pg2.wait_for_timeout(3000)
    await pg2.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'",timeout=60000);await pg2.wait_for_timeout(1500)
    ok(any('Só quem criou' in m for m in pg2.msgs[n:]),'colega não consegue apagar peça do dono (aviso)')
    ok('REF-DONO-1' in await pg2.evaluate(REFS) and not str(get('p/pecas/'+pid)).startswith('{"__x"'),'a peça do dono continua')
    # 6) a colega apaga a peça dela
    pc=await pg2.evaluate("__t().pecas.find(p=>p.ref==='REF-COLEGA-1').id")
    await pg2.evaluate(f"()=>{{const t=__t();t.pecas.splice(t.pecas.findIndex(p=>p.id==='{pc}'),1);t.gravar('pecas',t.pecas)}}");await pg2.wait_for_timeout(1500);await pg2.evaluate("NUVEM.esvaziar()")
    ok(str(get('p/pecas/'+pc)).startswith('{"__x"'),'colega apaga a peça que ela criou (vai para a lixeira)')
    # 7) a colega tenta apagar a ficha do dono
    await pg2.evaluate("__t().IDB.del('fichas','fREF1')");await pg2.wait_for_timeout(500)
    ok(len(await pg2.evaluate("__t().IDB.todos('fichas')"))==1,'colega não consegue apagar a ficha do dono')
    # 8) o dono apaga a peça da colega? (já apagada) -> dono apaga REF-DONO-2 e a colega deixa de ver
    await pg.wait_for_timeout(2000);await pg.wait_for_function("window.__t&&window.NUVEM&&!NUVEM.iniciando&&document.getElementById('nuvem-tela').style.display==='none'",timeout=90000)  # o dono pode ter recarregado sozinho (estava na Biblioteca)
    pd=await pg.evaluate("__t().pecas.find(p=>p.ref==='REF-DONO-2').id")
    await pg.evaluate(f"()=>{{const t=__t();t.pecas.splice(t.pecas.findIndex(p=>p.id==='{pd}'),1);t.gravar('pecas',t.pecas)}}");await pg.wait_for_timeout(1500);await pg.evaluate("NUVEM.esvaziar()")
    await pg2.wait_for_timeout(2000);await pg2.evaluate("ir('salvas')");await pg2.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'&&!NUVEM.novidade",timeout=60000);await pg2.wait_for_timeout(2000)
    r=await pg2.evaluate(REFS);ok('REF-DONO-2' not in r,'o dono apaga e some para a colega')
    OUT and await pg2.screenshot(path=OUT+'/3-colega-depois.png')
    n=len(pg.msgs);await pg.evaluate(f"()=>{{const t=__t();t.MEDX[{json.dumps(medid)}].teste='EDITADO-NA-V115';t.gravar('medidas',t.MEDX)}}");await pg.wait_for_timeout(1500);await pg.evaluate("NUVEM.esvaziar()")
    ok(len(pg.msgs)==n,'mudar um padrão não pergunta mais "vale só na sua conta"')
    await pg2.wait_for_timeout(2000);await pg2.evaluate("ir('mockups')");await pg2.wait_for_function("window.__t&&document.getElementById('nuvem-tela').style.display==='none'&&!NUVEM.novidade",timeout=60000);await pg2.wait_for_timeout(2000)
    ok(await pg2.evaluate(f"__t().MEDX[{json.dumps(medid)}].teste")=='EDITADO-NA-V115','colega vê a mudança de medida feita na v123')
    await b.close()
  print('ERROS:',erros);print('FALHAS:',falhas)
asyncio.run(main())
