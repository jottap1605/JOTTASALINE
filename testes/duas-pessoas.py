"""Trabalho por empresa (v171) com o Firebase de mentira (simulador oficial, com as regras de verdade), pessoas em navegadores separados.
Uso (dentro de firebase emulators:exec --only database,auth): python3 testes/duas-pessoas.py [pasta-para-prints]
SDK=pasta do pacote npm firebase; V169=pasta com o site da versão 169 (para testar a passagem do trabalho e a volta; sem ela, essas partes são puladas)."""
import asyncio,sys,os,json,threading,http.server,urllib.request,urllib.parse,base64
from playwright.async_api import async_playwright
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.dirname(AQUI);SDK=os.environ['SDK'];V169=os.environ.get('V169')
FOTOS=sys.argv[1] if len(sys.argv)>1 else None;PROJ='demo-testes';NS='jottas-aline-default-rtdb'
CHROME=os.environ.get('CHROME','/opt/pw-browsers/chromium')
pasta={'r':RAIZ}
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory=pasta['r'],**k)
  def log_message(s,*a):pass
  def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{srv.server_port}';URL=BASE+'/index.html'
def req(u,d=None,m=None):
  r=urllib.request.Request(u,data=None if d is None else json.dumps(d).encode(),method=m,headers={'Authorization':'Bearer owner','Content-Type':'application/json'});return json.loads(urllib.request.urlopen(r).read() or b'null')
db=lambda c,d=None,m=None:req(f'http://127.0.0.1:9000/{urllib.parse.quote(c)}.json?ns={NS}',d,m or ('PUT' if d is not None else 'GET'))
SENHA='segredo1'
def pessoa(e):req(f'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/projects/{PROJ}/accounts',{'email':e,'password':SENHA,'emailVerified':True})
J,ANA,DONA2='jottap1605@gmail.com','ana@gmail.com','dona@marca.com'
s=json.load(open(AQUI+'/nuvem-teste/empresa.json'));alf=json.load(open(AQUI+'/nuvem-teste/alfabeto.json'))
png='data:image/png;base64,'+base64.b64encode(open(AQUI+'/nuvem-teste/sereia.png','rb').read()).decode()
db('.settings/rules',json.load(open(RAIZ+'/database.rules.json')))
db('',{'alfabetos':{'santacosta':{'nome':'A','json':json.dumps(alf),'png':'testes/nuvem-teste/alfabeto.png','empresa':'santacosta'}},
 'empresas':{'santacosta':{'info':{'nome':'SANTACOSTA','logo':s['logo'],'lojas':s['lojas'],'prontos':s['prontos'],'ting':s['ting'],'cartela':s['cartela'],'pad':s['pad'],'tipo':{'alf':'santacosta'},'semear':{'est':s['est']}},'membros':{'jottap1605@gmail,com':'dona','ana@gmail,com':'membro'},'perfis':{'ana@gmail,com':{'nome':'Ana'},'jottap1605@gmail,com':{'nome':'Jotta'}}},
  'marca':{'info':{'nome':'MARCA','lojas':['A'],'ting':[['PRETO','#000000']]},'membros':{'dona@marca,com':'dona'}}},
 'usuarios':{'jottap1605@gmail,com':'santacosta','ana@gmail,com':'santacosta','dona@marca,com':'marca'}})
for e in(J,ANA,DONA2):pessoa(e)
falhas=[];erros=[]
def F(c,t):
  print('ok   ' if c else 'FALHA',t,flush=True)
  if not c:falhas.append(t)
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None,args=['--no-sandbox'])
    async def abre(nome,email):
      ctx=await b.new_context(viewport={'width':1440,'height':900},device_scale_factor=2 if FOTOS else 1,service_workers='block',accept_downloads=True);pg=await ctx.new_page()
      async def rota(r):
        u=r.request.url
        if 'gstatic.com/firebasejs' in u:
          n=u.split('/')[-1].split('?')[0];
          if 'app-check' in n:return await r.fulfill(body='',content_type='text/javascript')
          t=open(f'{SDK}/{n}',encoding='utf-8').read()
          if 'database' in n:t+="\n;(()=>{const o=firebase.database;let e=0;const f=(...a)=>{const d=o(...a);if(!e){e=1;d.useEmulator('127.0.0.1',9000)}return d};Object.assign(f,o);f.ServerValue=o.ServerValue;firebase.database=f})();"
          if 'auth' in n:t+="\n;(()=>{const o=firebase.auth;let e=0;const f=(...a)=>{const d=o(...a);if(!e){e=1;d.useEmulator('http://127.0.0.1:9099',{disableWarnings:true})}return d};Object.assign(f,o);f.GoogleAuthProvider=o.GoogleAuthProvider;firebase.auth=f})();"
          return await r.fulfill(body=t,content_type='text/javascript')
        if '/app.js' in u:
          t=open(pasta['r']+'/app.js',encoding='utf-8').read().rstrip();return await r.fulfill(body=t[:-1]+"window.__ev=c=>eval(c);\n}",content_type='text/javascript; charset=utf-8')
        if 'api.cloudinary.com' in u:return await r.fulfill(json={'secure_url':f'https://res.cloudinary.com/t/{abs(hash(r.request.post_data_buffer))}.png'},headers={'Access-Control-Allow-Origin':'*'})
        if 'res.cloudinary.com' in u:return await r.fulfill(body=open(AQUI+'/nuvem-teste/sereia.png','rb').read(),content_type='image/png',headers={'Access-Control-Allow-Origin':'*'})
        if u.startswith('http://127.0.0.1') or 'fonts.g' in u:return await r.continue_()
        return await r.abort()
      await ctx.route('**/*',rota)
      pg.on('pageerror',lambda e:(erros.append(nome+': '+str(e)),print('ERRO',nome,e)))
      pg.on('console',lambda c:print('  ·',nome,c.text[:300]) if c.type in('error','warning') and 'net::' not in c.text and 'permission_denied' not in c.text and 'GL Driver' not in c.text else None)
      pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()));pg.nome=nome;pg.email=email;return pg
    async def pronto(pg,t=40000):
      await pg.wait_for_function("window.NUVEM&&NUVEM.on&&!NUVEM.iniciando&&document.getElementById('nuvem-tela').style.display==='none'",timeout=t)
      await pg.evaluate("()=>{window.showSaveFilePicker=undefined}")
    async def entra(pg):
      await pg.goto(URL+'#peca');await pg.wait_for_selector('#nv-email',state='visible',timeout=20000)
      await pg.fill('#nv-email',pg.email);await pg.fill('#nv-pass',SENHA);await pg.click('#nv-entrar-s')
    sobe=lambda pg:pg.evaluate("NUVEM.esvaziar()")
    # o app.js roda dentro de um bloco: __ev enxerga as variáveis de dentro
    async def X(pg,js,arg=None):
      fn=js.lstrip().startswith(('(ref)=>','(id)=>','(c)=>','()=>','async('))
      return await pg.evaluate("([c,f,a])=>{const v=__ev('('+c+')');return f?v(a):v}",[js,fn,arg])
    # cria e salva uma peça; devolve o id
    CRIA="""(ref)=>{P=novaPeca();P.id='p'+(Date.now()+Math.floor(Math.random()*1e6));P.ref=ref;P.fr.est='sereia';gravar('atual',P);desenharExtras();preencher();pintarEditor();salvar(true);return P.id}"""
    ABRE="(id)=>{P=JSON.parse(JSON.stringify(pecas.find(p=>p.id===id)));gravar('atual',P);desenharExtras();preencher();pintarEditor();ir('peca')}"
    MUDA="(c)=>{P.previsao=c;preencher();guardarP();salvar(true)}"
    PEC="pecas.filter(p=>!p.rascunho).map(p=>({id:p.id,ref:p.ref,cor:p.previsao||'',copia:p.copia||''}))"
    async def ate(pg,js,t=6000):
      try:await pg.wait_for_function("c=>{try{return __ev(c)}catch(e){return false}}",arg=js,timeout=t);return True
      except Exception:return False
    async def shot(pg,n,el=None):
      if FOTOS:
        os.makedirs(FOTOS,exist_ok=True);await (pg.locator(el) if el else pg).screenshot(path=f'{FOTOS}/{n}.png')
    await_=asyncio.sleep
    j=await abre('jotta',J)
    if V169: # o trabalho como está hoje
      pasta['r']=V169;await entra(j);await pronto(j)
      ids=[]
      for r in('A1','A2','A3'):ids.append(await X(j,CRIA,r))
      await X(j,"(id)=>{pecas.push({...JSON.parse(JSON.stringify(P)),id:'p777',rascunho:1,ref:'PED1'});gravar('pecas',pecas);mapa.nome='MAPA TRIBOS';mapa.itens=[id,'p777'];gravar('mapa',mapa)}",ids[0])
      await X(j,"()=>{padronizarAgora(P);LIN['camiseta-unissex']={__v:2,n0:[500,300]};gravar('linhas',LIN)}")
      await X(j,"ir('ficha')");await await_(1);await X(j,"guardarFicha(document.querySelector('#ficha .fichaA'))")
      await X(j,"ir('mapa')");await await_(.8);await X(j,"guardarMapa()");await sobe(j);await await_(1)
      uid=await X(j,"NUVEM.uid")
      # mudança antiga que só valia para ele (antes da 169)
      db(f'u/{uid}/meus/artx/camiseta-unissex',json.dumps({'tecido':'MALHA SÓ DELE'}))
      antes=db(f'u/{uid}');PADv=await X(j,"JSON.stringify(PAD)");hv=await X(j,"IDB.todos('fichas').then(l=>l[0].html)")
      # algo que ainda não tinha subido
      await X(j,"()=>{NUVEM.on=false}");await X(j,"()=>{pecas.push({...JSON.parse(JSON.stringify(P)),id:'p888',ref:'SEM SUBIR'});gravar('pecas',pecas);localStorage.setItem('al__sujo','[\"pecas\"]')}")
      pasta['r']=RAIZ;await j.goto(URL+'#salvas');await j.reload()
      await j.wait_for_selector('#nv-copia',state='visible',timeout=20000);await shot(j,'1-aviso-copia')
      F(db('trabalho') is None,'nada vai para a empresa antes de baixar a cópia')
      # cai no meio da passagem (depois das peças, antes das fichas): nada se perde e continua depois
      await j.evaluate("()=>{crypto.subtle.digest=()=>Promise.reject(new Error('caiu'))}")
      async with j.expect_download(timeout=30000) as dl:await j.click('#nv-copia')
      await j.wait_for_selector('#nv-deNovo',state='visible',timeout=20000);F(db(f'u/{uid}')['i']==antes['i'] and len(db('trabalho/santacosta/pc'))==4,'queda no meio: o lugar antigo segue intacto');await shot(j,'6-tentar-de-novo')
      await j.click('#nv-deNovo');await j.wait_for_selector('#nv-copia',state='visible',timeout=20000)
      async with j.expect_download(timeout=30000) as dl:await j.click('#nv-copia')
      c=json.load(open(await (await dl.value).path()));F(len(c['u']['i']['pecas'])==5 and len(c['fh'])==1 and list(c['fh'].values())[0]==hv,'cópia baixada tem peças e fichas inteiras')
      await pronto(j)
      l=await X(j,PEC);F(sorted(x['ref'] for x in l)==['A1','A2','A3','SEM SUBIR'],'peças dele depois da passagem: '+str([x['ref'] for x in l]))
      dep=db(f'u/{uid}');dep.pop('e',None);dep.pop('levou',None);F(dep==antes,'o lugar antigo ficou como estava')
      F(await X(j,"JSON.stringify(PAD)")==PADv or json.loads(await X(j,"JSON.stringify(PAD)"))==json.loads(PADv),'padrões dos modelos iguais')
      F(await X(j,"IDB.todos('fichas').then(l=>l.length===1&&l[0].html)")==hv,'ficha idêntica, letra por letra')
      F(await X(j,"IDB.todos('mapas').then(l=>l.length===1&&l[0].pecas.length===1)"),'mapa com a peça do pedido junto')
      F(await X(j,"ARTX['camiseta-unissex'].tecido")=='MALHA SÓ DELE','o que valia só para ele continua valendo')
      F(await X(j,"pecas.some(p=>p.id==='p777'&&p.rascunho)"),'peça do pedido não salva continua com ele')
    else:
      await entra(j);await pronto(j);ids=[await X(j,CRIA,r) for r in('A1','A2','A3')];await sobe(j)
    a=await abre('ana',ANA);await entra(a);await pronto(a)
    l=await X(a,PEC);F({'A1','A2','A3'}<=set(x['ref'] for x in l),'Ana vê as peças do Jotta')
    if V169:
      F(await X(a,"IDB.todos('fichas').then(l=>l.length===1&&l[0].html)")==hv,'Ana vê a ficha, idêntica')
      F(await X(a,"Object.keys(PAD).length")>0 and await X(a,"ARTX['camiseta-unissex'].tecido")=='MALHA SÓ DELE','Ana recebe os padrões e o mockup')
      F(json.loads(await X(a,"JSON.stringify(LIN['camiseta-unissex'])"))=={'__v':2,'n0':[500,300]},'linhas da ficha iguais (não andaram)')
      F(not await X(a,"pecas.some(p=>p.id==='p777')"),'peça não salva do pedido não aparece para Ana')
      await X(a,"ir('mapas')");await await_(.6);await a.click('[data-mabrir]');await await_(.8)
      F(await X(a,"mapa.itens.length")==2 and await X(a,"pecas.some(p=>p.id==='p777'&&p.rascunho)"),'Ana abre o mapa inteiro')
    # na hora
    await X(a,"ir('salvas')");nid=await X(j,CRIA,'NOVA');F(await ate(a,"[...document.querySelectorAll('#lista-salvas [data-abrir]')].some(b=>b.dataset.abrir==='%s')"%nid),'peça nova aparece para Ana sem recarregar')
    await await_(1.5)
    # as duas mudam a mesma peça
    await X(j,ABRE,nid);await X(a,ABRE,nid);await X(j,MUDA,'VERMELHO J');await sobe(j)
    F(await ate(a,"pecas.find(p=>p.id==='%s').previsao==='VERMELHO J'"%nid),'Ana recebe a mudança na lista');F(await X(a,"P.previsao")!='VERMELHO J','a peça aberta na tela da Ana não mexeu')
    await X(a,MUDA,'AZUL A');await sobe(a);await await_(2)
    la=await X(a,PEC);lj=await X(j,PEC);n=[x for x in lj if x['ref']=='NOVA']
    F(sorted((x['cor'],x['copia']) for x in n)==[('AZUL A','Ana'),('VERMELHO J','')],'as duas versões ficam, a da Ana como cópia: '+str(n))
    F(sorted(map(str,la))==sorted(map(str,lj)),'as duas veem a mesma lista')
    await shot(a,'2-aviso-duas-pessoas');cid=[x['id'] for x in n if x['copia']][0]
    F(await X(a,"P.id")==cid,'Ana continua na cópia dela')
    await X(a,MUDA,'VERDE A');await sobe(a);await await_(1);F(len([x for x in await X(j,PEC) if x['ref']=='NOVA'])==2,'salvar a cópia de novo não cria outra')
    await X(j,"ir('salvas')");await await_(1.5);await shot(j,'3-lista-com-copia')
    # abriu, não mudou nada e salvou
    await X(j,ABRE,ids[0]);await X(a,ABRE,ids[0]);await X(j,MUDA,'ROXO J');await sobe(j);await await_(1);await X(a,"salvar(true)");await sobe(a);await await_(1)
    r=[x for x in await X(j,PEC) if x['ref']=='A1'];F(len(r)==1 and r[0]['cor']=='ROXO J','salvar sem mudar não desfaz a do colega: '+str(r))
    # desfazer não cria cópia falsa
    await X(j,ABRE,ids[1]);await await_(1);await X(j,MUDA,'X1');await sobe(j);await await_(1.2);await X(j,MUDA,'X2');await sobe(j);await await_(.5)
    
    for _ in range(3): # salvar também conta como um passo (só a hora): desfaz até a mudança
      if await X(j,"P.previsao")=='X2':await X(j,"document.getElementById('b-desfazer').click()")
    await X(j,"salvar(true)");await sobe(j);await await_(1)
    r=[x for x in await X(j,PEC) if x['ref']=='A2'];F(len(r)==1 and not r[0]['copia'] and r[0]['cor']=='X1','desfazer e salvar não cria cópia: '+str(r))
    # sem internet
    await X(a,ABRE,ids[2]);await a.context.set_offline(True);await X(a,"firebase.database().goOffline()");await X(a,MUDA,'OFF A');await X(j,ABRE,ids[2]);await X(j,MUDA,'ON J');await sobe(j)
    await a.context.set_offline(False);await X(a,"firebase.database().goOnline()");await X(a,"NUVEM.subir()");await sobe(a);await await_(2)
    r=sorted((x['cor'],x['copia']) for x in await X(j,PEC) if x['ref']=='A3');F(r==[('OFF A','Ana'),('ON J','')],'mudança feita sem internet não se perde: '+str(r))
    # apagar
    await X(j,"(id)=>{pecas=pecas.filter(p=>p.id!==id);gravar('pecas',pecas)}",cid);await sobe(j);F(await ate(a,"!pecas.some(p=>p.id==='%s')"%cid),'peça apagada some para Ana')
    # fichas
    await X(a,ABRE,ids[0]);await X(a,"ir('ficha')");await await_(1);fa=await X(a,"guardarFicha(document.querySelector('#ficha .fichaA')).then(()=>F.id)");await sobe(a)
    F(await ate(j,"IDB.op('fichas','readonly',s=>s.getAllKeys()).then(k=>k.includes('f%s'))"%fa),'ficha da Ana chega para o Jotta')
    F(await X(a,"IDB.get('fichas','f%s').then(f=>f.html)"%fa)==await X(j,"IDB.get('fichas','f%s').then(f=>f.html)"%fa),'ficha idêntica nas duas')
    await X(a,"guardarFicha(document.querySelector('#ficha .fichaA'))");await sobe(a);await X(a,"guardarFicha(document.querySelector('#ficha .fichaA'))");await X(a,"guardarFicha(document.querySelector('#ficha .fichaA'))");await sobe(a)
    F(await X(a,"IDB.todos('fichas',1).then(l=>l.filter(f=>f.id.startsWith('f%s')).length)"%fa)==1,'salvar a mesma ficha várias vezes não cria cópias')
    await X(j,"IDB.del('fichas','f%s')"%fa);await sobe(j);F(await ate(a,"IDB.op('fichas','readonly',s=>s.getAllKeys()).then(k=>!k.includes('f%s'))"%fa),'ficha apagada some para Ana')
    # padrões
    v0=db('empresas/santacosta/p/padroes');await X(a,ABRE,ids[0]);await X(a,"()=>{P.fr.dist=33;padronizarAgora(P)}");await sobe(a);await await_(1.2);F(db('empresas/santacosta/p/padroes')==v0,'Ana (usa o sistema) não muda o padrão que existe');await shot(a,'4-ana-padronizar')
    await X(j,ABRE,ids[0]);await X(j,"()=>{P.fr.dist=17;padronizarAgora(P)}");await sobe(j);F(await ate(a,"Object.values(PAD).some(v=>+v.dist===17)"),'padrão do Jotta chega na hora para Ana')
    await X(a,"ir('mockups')");await await_(.6);await X(a,"()=>{document.querySelector('#mk-lista details').open=true}");await await_(1)
    F(await X(a,"[...document.querySelectorAll('#mk-lista details[open] .mk-corpo input')].every(i=>i.disabled)"),'mockup aparece travado para Ana');await shot(a,'5-mockup-travado')
    await X(a,"ir('peca')")
    await X(a,"""async(png)=>{const u={k:'up:123',nome:'DA ANA',w:10,h:10,src:png,car:0};UPS.push(u);await guardarUpImg(u);guardarUPS();EST['up:123']={nome:'DA ANA',w:10,h:10,up:1}}""",png);await sobe(a)
    await X(a,"()=>{const u=UPS.find(u=>u.k==='up:123');u.w=22;guardarUPS();INFO['up:123']={salva:1,nome:'DA ANA',larg:'22'};gravar('estinfo',INFO)}");await sobe(a);await await_(1)
    F('"w":22' in str(db('empresas/santacosta/p/ups/up%3A123') or db('empresas/santacosta/p/ups').get('up%3A123')),'Ana cria estampa e continua mudando a que criou')
    F(await ate(j,"NUVEM.recarregar===1"),'Jotta sabe que há estampa nova');await X(j,"ir('estampas')");await await_(1);await pronto(j)
    F(await X(j,"UPS.some(u=>u.k==='up:123'&&u.src)") and await X(j,"location.hash")=='#estampas','estampa da Ana aparece na próxima tela')
    # outra empresa
    d=await abre('dona2',DONA2);await entra(d);await pronto(d);F(await X(d,"pecas.length+Object.keys(PAD).length+UPS.length")==0 and await X(d,"IDB.todos('fichas',1).then(l=>l.length)")==0,'outra empresa não vê nada')
    n=await X(d,"firebase.database().ref('trabalho/santacosta/pc').once('value').then(()=>'leu',e=>'negado')");F(n=='negado','outra empresa não lê o trabalho nem pedindo direto')
    did=await X(d,CRIA,'DA MARCA');await sobe(d);await await_(1);F(not any(x['ref']=='DA MARCA' for x in await X(j,PEC)),'peça da outra empresa não aparece na Santacosta')
    n=await X(j,"firebase.database().ref('trabalho/marca/pc').once('value').then(()=>'leu',e=>'negado')");F(n=='negado','administrador não abre o trabalho da outra empresa')
    # abrir de novo não muda nada
    b4=sorted(map(str,await X(j,PEC)));vs=db('trabalho/santacosta/pc');await j.reload();await pronto(j);await sobe(j);await await_(1);F(sorted(map(str,await X(j,PEC)))==b4 and db('trabalho/santacosta/pc')==vs,'abrir de novo não muda nada')
    # volta atrás
    if V169:
      antesV=sorted(map(str,await X(j,PEC)));r=await X(j,"NUVEM.voltarParaPessoa()");print('volta',r);pasta['r']=V169;await j.goto(URL+'#salvas');await j.reload();await pronto(j)
      F(await X(j,"VERSAO")=='169' and sorted(map(str,await X(j,PEC)))==antesV,'voltar para a 169 traz também o que foi feito depois');F(await X(j,"IDB.todos('fichas').then(l=>l.some(f=>f.html===%s))"%json.dumps(hv)),'ficha igual depois da volta')
      F(await X(j,"Object.values(PAD).some(v=>+v.dist===17)"),'padrões depois da volta');pasta['r']=RAIZ
    # Ana é removida
    db('',{'usuarios/ana@gmail,com':None,'empresas/santacosta/membros/ana@gmail,com':None},'PATCH')
    F(await a.wait_for_function("/vinculado/.test((document.getElementById('nv-msg')||{}).textContent||'')",timeout=15000),'Ana removida sai na hora');await await_(1)
    F(await a.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('al_')).length")==0 and await a.evaluate("indexedDB.databases().then(l=>!l.some(d=>d.name==='jottas-aline'))"),'cópia da Ana neste computador foi apagada')
    F(any('OFF A' in r.get('d','') for r in db('trabalho/santacosta/pc').values()),'o que a Ana fez continua na empresa')
    await b.close()
  print('FALHAS:',falhas);print('ERROS:',erros[:10]);print('DUAS-PESSOAS OK' if not(falhas or erros) else 'DUAS-PESSOAS FALHOU');sys.exit(1 if falhas or erros else 0)
asyncio.run(m())
