"""Teste do software por empresa (v149). Uso: python3 testes/empresa.py [pasta-para-prints]   (computador, 1440 px)
1) Administrador abre com a Santacosta já na nuvem (v151: nada dela fica no código) e com o /p antigo guardado: liga à empresa e não mexe no /p antigo.
2) Santacosta: estampas, lojas, cartela, logo e nome na ficha e no mapa vêm da empresa; janelas Perfil, Empresa, Pessoas e Empresas.
3) Empresa nova (outra conta): abre vazia, sem nada da Santacosta, e tudo funciona (Peça, Ficha, Onde ficam as estampas).
4) Tipografia com fonte em vez do alfabeto desenhado."""
import asyncio,sys,os,json,threading,http.server,functools
from playwright.async_api import async_playwright
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.dirname(AQUI)
FOTOS=sys.argv[1] if len(sys.argv)>1 else None
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=RAIZ));threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_port}/index.html'
FALSO=open(os.path.join(AQUI,'login-falso.js'),encoding='utf-8').read()
CHROME=os.environ.get('CHROME','/opt/pw-browsers/chromium')
NUVEM="JSON.parse(localStorage.getItem('__nuvem_teste')||'{}')"
async def shot(pg,n,el=None):
  if not FOTOS:return
  os.makedirs(FOTOS,exist_ok=True)
  if el:await pg.locator(el).screenshot(path=f'{FOTOS}/{n}.png')
  else:await pg.screenshot(path=f'{FOTOS}/{n}.png')
async def m():
  erros=[];falhas=[]
  def F(c,t):
    if not c:falhas.append(t)
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None,args=['--no-sandbox'])
    ctx=await b.new_context(viewport={'width':1440,'height':900},device_scale_factor=2 if FOTOS else 1,service_workers='block');pg=await ctx.new_page()
    async def rota(r):
      u=r.request.url
      if 'gstatic.com/firebasejs' in u:return await r.fulfill(body=FALSO if 'app-compat' in u else '',content_type='text/javascript')
      if u.startswith(URL.split('/index')[0]) or 'fonts.googleapis.com' in u or 'fonts.gstatic.com' in u:return await r.continue_()
      return await r.abort()
    await pg.route('**/*',rota)
    pg.on('pageerror',lambda e:erros.append(str(e)))
    pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
    # nuvem como está hoje: /p antigo guardado como cópia + Santacosta já criada (o resto da Santacosta vem do login-falso.js)
    await pg.goto(URL.replace('index.html','testes/nuvem-teste/empresa.json'))
    await pg.evaluate("""()=>{localStorage.clear();localStorage.setItem('__nuvem_teste',JSON.stringify({p:{artx:{'mock-velho':JSON.stringify({nome:'MOCKUP ANTIGO',esc:10})},fh:{'ficha-velha':'<div>FICHA ANTIGA</div>'}},
      acesso:{'maria@gmail,com':true,'ana@gmail,com':true},editores:{'ana@gmail,com':true},
      empresas:{santacosta:{p:{artx:{'mock-velho':JSON.stringify({nome:'MOCKUP ANTIGO',esc:10})}},membros:{'maria@gmail,com':'membro','ana@gmail,com':'editor'}}},
      usuarios:{'maria@gmail,com':'santacosta','ana@gmail,com':'santacosta'}}))}""")
    await pg.goto(URL+'#peca');await pg.wait_for_timeout(6000)
    n=await pg.evaluate(NUVEM)
    S=((n.get('empresas') or {}).get('santacosta') or {})
    F(S.get('info',{}).get('nome')=='SANTACOSTA','Santacosta não está na nuvem de teste')
    F(await pg.evaluate("Object.keys(__t().ARTX).includes('mock-velho')"),'mockups da Santacosta (nuvem) não abriram')
    F(n.get('p',{}).get('artx',{}).get('mock-velho') and n.get('p',{}).get('fh',{}).get('ficha-velha'),'/p antigo foi mexido (devia ficar como cópia)')
    F(S.get('membros')=={'jottap1605@gmail,com':'dona','maria@gmail,com':'membro','ana@gmail,com':'editor'},'pessoas erradas: '+json.dumps(S.get('membros')))
    F(n.get('usuarios',{}).get('jottap1605@gmail,com')=='santacosta','administrador não ficou ligado à Santacosta')
    F(n.get('alfabetos',{}).get('santacosta',{}).get('png'),'alfabeto não está na nuvem')
    F(len(S.get('info',{}).get('lojas',[]))==4 and len(S.get('info',{}).get('ting',[]))>100,'lojas/cartela não estão na empresa')
    F(await pg.evaluate("fetch('arquivos/alfabeto.json').then(r=>r.status)")==404 and await pg.evaluate("fetch('arquivos/estampas/sereia.png').then(r=>r.status)")==404,'v151: arquivos da Santacosta ainda estão no código')
    ups=await pg.evaluate("JSON.parse(localStorage.getItem('al_ups')||'[]').map(u=>u.k).sort()")
    F(ups==['brava-carimbo','guarda-carimbo','sereia','sereia-santacosta'],'estampas da Santacosta não entraram: '+str(ups))
    await pg.wait_for_timeout(2500)
    n=await pg.evaluate(NUVEM)
    F(sorted(((n['empresas']['santacosta'].get('p') or {}).get('ups') or {}).keys())==['brava-carimbo','guarda-carimbo','sereia','sereia-santacosta'],'estampas não subiram para a nuvem da empresa')
    # ficha e mapa com o nome e o logo da empresa
    await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(1500)
    t=await pg.inner_text('#ficha');F('SANTACOSTA' in t,'ficha sem o nome da empresa')
    F(await pg.evaluate("!!document.querySelector('#ficha img[src^=\"data:image\"]')"),'ficha sem o logo da empresa')
    grade=await pg.evaluate("[...document.querySelectorAll('#f-grade th')].map(x=>x.textContent).join('|')")
    F('BRAVA' in grade and 'ITAMIRIM' in grade,'grade sem as lojas da empresa')
    await shot(pg,'01-ficha-santacosta','#ficha')
    # v153: nome da cor abre e salva exatamente igual; arquivo da peça sem o NOME da ficha
    r=await pg.evaluate("(()=>{const {cores}=__t();return cores.ting.filter(c=>{const p=partesCor('ting',c);return [p.fam,p.cod].filter(Boolean).join(' ')!==String(c.n).trim().toUpperCase().replace(/\\s+/g,' ')}).map(c=>c.n)})()")
    F(r==[],'cores mudariam de nome ao abrir e salvar: '+str(r[:5]))
    F(await pg.evaluate("(()=>{const P=__t().P;P.nome='YOUR EGOTAINHA';return !nomeMockup(P).includes('EGOTAINHA')})()"),'arquivo da peça ainda usa o NOME da ficha')
    F(await pg.evaluate("logoAntigo('<img src=\"arquivos/estampas/sereia.png?v=140\">').includes('data:image')"),'ficha antiga sem o logo da empresa')
    # janelas
    await pg.evaluate("ir('peca')");await pg.wait_for_timeout(500)
    await shot(pg,'02-menu')
    await pg.click('#b-perfil');await pg.wait_for_timeout(400)
    await pg.fill('#pf-nome','João Pedro')
    await pg.evaluate("""()=>{const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d');x.fillStyle='#c45226';x.fillRect(0,0,300,300);x.fillStyle='#fff';x.font='bold 150px sans-serif';x.fillText('JP',40,200);
      return new Promise(ok=>c.toBlob(b=>{const f=new File([b],'foto.png',{type:'image/png'}),i=document.getElementById('pf-foto'),d=new DataTransfer();d.items.add(f);i.files=d.files;i.dispatchEvent(new Event('change'));setTimeout(ok,500)}))}""")
    await shot(pg,'03-perfil','#nv-perfil')
    await pg.click('#pf-ok');await pg.wait_for_timeout(700)
    n=await pg.evaluate(NUVEM);pf=n['empresas']['santacosta'].get('perfis',{}).get('jottap1605@gmail,com',{})
    F(pf.get('nome')=='João Pedro' and pf.get('foto','').startswith('data:image/jpeg'),'perfil não foi salvo')
    F(await pg.evaluate("document.getElementById('b-perfil-nome').textContent")=='João Pedro','nome não apareceu no menu')
    await pg.click('#b-conta');await pg.wait_for_timeout(900)
    F(await pg.evaluate("document.getElementById('em-nome').value")=='SANTACOSTA','janela Conta sem o nome da empresa')
    F(await pg.evaluate("!!document.querySelector('#nv-conta #ct-pessoas')&&!!document.querySelector('#nv-conta #ct-painel')"),'administrador não vê pessoas e o painel na Conta')
    await shot(pg,'04-conta','#nv-conta')
    await pg.evaluate("document.getElementById('nv-conta').scrollTop=2000");await pg.wait_for_timeout(200);await shot(pg,'05-conta-fim','#nv-conta')
    await pg.evaluate("document.getElementById('nv-conta').close()")
    await pg.evaluate("ir('fichas')");await pg.wait_for_timeout(500);await pg.click('[data-nv="ajfichas"]');await pg.wait_for_timeout(400)
    opts=await pg.evaluate("[...document.querySelectorAll('#e-tipo option')].map(o=>o.textContent)")
    F(await pg.evaluate("document.getElementById('e-tipo').value")=='a:santacosta','Tipografia (Estampas) não mostra o alfabeto escolhido')
    F(opts and opts[0]=='Alfabeto Santacosta' and await pg.evaluate("document.getElementById('af-lojas').value")=='BRAVA\nE-COMM\nGUARDA\nITAMIRIM','Ajustes das fichas sem os dados da Santacosta')
    await shot(pg,'05b-ajustes-fichas','#nv-ajfichas')
    await pg.evaluate("document.getElementById('nv-ajfichas').close();ir('estampas')");await pg.wait_for_timeout(300);await shot(pg,'05c-tipografia-estampas','#t-estampas .bloco')
    await pg.evaluate("ir('peca')")
    await pg.click('#b-conta');await pg.wait_for_timeout(900)
    F(await pg.evaluate("document.querySelectorAll('#ct-pessoas .nv-pessoa').length")==3,'Pessoas não lista as 3 pessoas')
    await pg.fill('#ps-novo','bia@gmail.com');await pg.click('#ps-add');await pg.wait_for_timeout(600)
    n=await pg.evaluate(NUVEM);F(n['empresas']['santacosta']['membros'].get('bia@gmail,com')=='membro' and n['usuarios'].get('bia@gmail,com')=='santacosta','incluir pessoa não funcionou')
    await shot(pg,'06-pessoas','#ct-pessoas')
    F(await pg.evaluate("!!document.getElementById('ct-painel')"),'Conta do administrador sem o botão do painel')
    await pg.click('#ct-painel');await pg.wait_for_timeout(900)
    F(await pg.evaluate("document.getElementById('es-form').hidden"),'campos de criar empresa aparecem antes do botão')
    await pg.click('#es-abrir');await pg.wait_for_timeout(200)
    F(await pg.evaluate("document.getElementById('es-abrir').offsetParent===null && !document.getElementById('es-form').hidden"),'abrir Criar empresa não troca o botão pelos campos')
    await pg.fill('#es-nome','Marca Teste');await pg.fill('#es-email','dona@marcateste.com');await pg.click('#es-add');await pg.wait_for_timeout(700)
    n=await pg.evaluate(NUVEM);F(n['empresas'].get('marca-teste',{}).get('membros',{}).get('dona@marcateste,com')=='dona','criar empresa não funcionou')
    F(await pg.evaluate("document.querySelectorAll('#nv-empresas .pr-emp').length")==2 and await pg.evaluate("document.getElementById('es-form').hidden"),'painel não lista as empresas (ou o formulário não fechou)')
    await shot(pg,'07-empresas','#nv-empresas')
    await pg.evaluate("document.getElementById('nv-empresas').close()")
    # empresa nova: entra a responsável (outra conta, mesmo computador)
    await pg.evaluate("localStorage.setItem('__conta_teste',JSON.stringify({uid:'dona2',email:'dona@marcateste.com'}))")
    await pg.reload();await pg.wait_for_timeout(5000)
    # v167: primeiro acesso da responsável: cadastro obrigatório
    F(await pg.evaluate("!!document.getElementById('nv-primeiro')"),'empresa nova abriu sem o cadastro obrigatório')
    for k,v in [('razao','Marca Teste Ltda'),('cnpj','11222333000144'),('tel','11 3333-4444'),('email','contato@marcateste.com'),('cidade','Recife'),('uf','PE')]:await pg.fill('#pc-'+k,v)
    await pg.click('#pc-ok');await pg.wait_for_timeout(5000)
    F(await pg.evaluate("JSON.parse(localStorage.getItem('al_ups')||'[]').length")==0,'empresa nova recebeu estampas da Santacosta')
    F(await pg.evaluate("!Object.keys(__t().ARTX).includes('mock-velho')"),'empresa nova vê mockup da Santacosta')
    await pg.click('#b-conta');await pg.wait_for_timeout(900)
    F(await pg.evaluate("!!document.querySelector('#nv-conta #ct-pessoas')&&!document.querySelector('#nv-conta #ct-empresas')"),'responsável da empresa nova: Conta errada')
    await pg.evaluate("document.getElementById('nv-conta').close()")
    await pg.evaluate("ir('fichas')");await pg.wait_for_timeout(400);await pg.click('[data-nv="ajfichas"]');await pg.wait_for_timeout(400)
    F('Alfabeto Santacosta' not in await pg.evaluate("document.getElementById('e-tipo').textContent"),'empresa nova vê o alfabeto da Santacosta')
    await pg.evaluate("document.getElementById('nv-ajfichas').close();ir('estampas')");await pg.wait_for_timeout(300)
    await pg.select_option('#e-tipo','f:Anton');await pg.wait_for_timeout(2500)
    F(((await pg.evaluate(NUVEM))['empresas']['marca-teste'].get('info') or {}).get('tipo',{}).get('fonte')=='Anton','Tipografia escolhida em Estampas não foi salva')
    await pg.wait_for_timeout(4000);await pg.evaluate("ir('peca')")
    pe=await pg.evaluate("JSON.stringify({fr:__t().P.fr.est,co:__t().P.co.est,b:__t().P.barra,c:__t().P.carimbo})")
    F(pe=='{"fr":"","co":"","b":"","c":""}','peça nova da empresa nova veio com estampa da Santacosta: '+pe)
    await shot(pg,'08-empresa-nova-peca')
    await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(1500)
    t=await pg.inner_text('#ficha');F('MARCA TESTE' in t and 'SANTACOSTA' not in t,'ficha da empresa nova com nome errado')
    await shot(pg,'09-empresa-nova-ficha','#ficha')
    # onde ficam as estampas abre e mostra os quadros mesmo sem estampa padrão
    r=await pg.evaluate("(()=>{const S=__t().locIni('camiseta-unissex');return S?Object.keys(S.b).sort().join(','):'nada'})()")
    F(all(x in r for x in ['fr','mini','car','bar','nuca']),'Onde ficam as estampas sem quadros na empresa nova: '+r)
    # tipografia com fonte
    await pg.evaluate("""()=>{const o=JSON.parse(localStorage.getItem('__nuvem_teste'));o.empresas['marca-teste'].info.tipo={fonte:'Bebas Neue',caixa:'alta'};o.empresas['marca-teste'].info.prontos=['verão'];localStorage.setItem('__nuvem_teste',JSON.stringify(o));localStorage.removeItem('al__emp')}""")
    await pg.reload();await pg.wait_for_timeout(5000)
    r=await pg.evaluate("(()=>{const {EST}=__t();garantirTexto('txt:verão');const e=EST['txt:verão'];return e?[e.w>1,e.h>0.5,(e.faltou||[]).length]:null})()")
    F(r==[True,True,0],'escrita com fonte não funcionou: '+str(r))
    await pg.evaluate("(()=>{const {P}=__t();P.fr.est='txt:verão';P.ting='PRETO';ir('peca');preencher();pintarEditor()})()");await pg.wait_for_timeout(800);await shot(pg,'10-fonte')
    # volta para o administrador: os dados da Santacosta continuam
    await pg.evaluate("localStorage.removeItem('__conta_teste')");await pg.reload();await pg.wait_for_timeout(6000)
    ups=await pg.evaluate("JSON.parse(localStorage.getItem('al_ups')||'[]').map(u=>u.k).sort()")
    F(len(ups)==4,'Santacosta perdeu estampas ao trocar de conta: '+str(ups))
    await ctx.close();await b.close()
  print('FALHAS:',falhas);print('ERROS:',erros[:10]);print('EMPRESA OK' if not(falhas or erros) else 'EMPRESA FALHOU');sys.exit(1 if falhas or erros else 0)
asyncio.run(m())
