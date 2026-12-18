"""Check-up do Jotta's Aline — rodar SEMPRE antes de publicar.
Uso (na pasta do site):  python3 testes/checkup.py
Abre o site com um login de mentira (testes/login-falso.js), em celular, tablet e computador:
- passa por todos os artigos x frontal/mini/mini-d x nuca/costas e abre a Ficha técnica em cada caso;
- abre todas as abas;
- abre as 6 partes da Biblioteca e o "Ajustar onde ficam as estampas" de cada mockup (abrir e cancelar não pode mudar nada);
- confere "Nova peça" (Cancelar não perde a peça; OK salva e começa outra) e o botão Ampliar da ficha;
- ANTES x DEPOIS: compara onde cada estampa cai no desenho de cada mockup com testes/referencia-desenho.json
  (tirada da versão aprovada). Qualquer diferença = falha, para nenhuma versão nova mudar sozinha a escala ou o lugar.
  Quando ele aprovar uma mudança de lugar/escala de propósito: python3 testes/checkup.py --novo-padrao
- mockup criado no site (foto no aparelho) não pode mudar de escala sozinho ao reabrir o site (erro da v78);
- falha com qualquer erro na página, arquivo que não carrega (404) ou rolagem para o lado.
Se passar uma pasta como argumento, guarda uma imagem de cada aba nela."""
import asyncio,sys,os,threading,http.server,functools
from playwright.async_api import async_playwright
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.dirname(AQUI)
NOVO='--novo-padrao' in sys.argv;ARGS=[a for a in sys.argv[1:] if not a.startswith('--')]
FOTOS=ARGS[0] if ARGS else None
REF=os.path.join(os.path.dirname(os.path.abspath(__file__)),'referencia-desenho.json')
import json
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
H=functools.partial(Q,directory=RAIZ)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_port}/index.html'
FALSO=open(os.path.join(AQUI,'login-falso.js'),encoding='utf-8').read()
CHROME=os.environ.get('CHROME','/opt/pw-browsers/chromium')
async def abrir(b,w,h,erros,n404):
  ctx=await b.new_context(viewport={'width':w,'height':h},service_workers='block');pg=await ctx.new_page()
  async def rota(r):
    u=r.request.url
    if 'gstatic.com/firebasejs' in u:return await r.fulfill(body=FALSO if 'app-compat' in u else '',content_type='text/javascript')
    if u.startswith(URL.split('/index')[0]):return await r.continue_()
    return await r.abort()   # internet de fora (fontes, Cloudinary): fica de fora do teste
  await pg.route('**/*',rota)
  pg.on('pageerror',lambda e:erros.append(f'{w}px: {e}'))
  pg.on('response',lambda r:n404.append(r.url.split('?')[0]) if r.status>=400 else None)
  pg.on('dialog',lambda d:asyncio.ensure_future(d.dismiss()))
  await pg.goto(URL+'#peca');await pg.wait_for_timeout(3000)
  return ctx,pg

DESENHO="""()=>{const {ART,IMG}=__t(),r={};for(const k of Object.keys(ART).sort()){if(!IMG[k+'-frente-peca']&&!IMG[k+'-costas-peca'])continue;
  for(const pos of['frontal','mini']){const q={...novaPeca(),artigo:k};q.fr={...q.fr,pos,dist:ART[k].frontal};q.co={...q.co,dist:ART[k].nuca};
    for(const l of['frente','costas']){try{r[k+'|'+pos+'|'+l]=posicoes(q,l).map(e=>[e.papel,Math.round(e.x),Math.round(e.y),Math.round(e.w),Math.round(e.h)])}catch(e){r[k+'|'+pos+'|'+l]='ERRO '+e.message}}}}return r}"""
async def mais(pg,falhas):
  # 1) antes x depois: lugar e tamanho de cada estampa no desenho de cada mockup
  # a escrita com o alfabeto (estampa padrão da frente) só tem tamanho depois que a imagem das letras chega: espera por ela (no GitHub às vezes demora)
  await pg.wait_for_function("()=>{const k=novaPeca().fr.est;if(!k||!String(k).startsWith('txt:'))return true;garantirTexto(k);return !!__t().IMG['e-'+k]}",timeout=30000)
  d=await pg.evaluate(DESENHO)
  if NOVO or not os.path.exists(REF):
    open(REF,'w',encoding='utf-8').write('{\n'+',\n'.join(json.dumps(k,ensure_ascii=False)+': '+json.dumps(d[k]) for k in sorted(d))+'\n}\n');print('referência do desenho guardada:',len(d),'casos')
  else:
    r=json.load(open(REF,encoding='utf-8'))
    for k in sorted(set(r)|set(d)):
      if r.get(k)!=d.get(k):falhas.append(f'desenho mudou: {k}')
  # 2) Biblioteca: as 6 partes abrem
  for t in ['salvas','fichas','mapas','mockups','estampas','cores']:
    await pg.evaluate(f"ir('{t}')");await pg.wait_for_timeout(400)
    if not await pg.evaluate(f"!!document.querySelector('#t-{t}.on')"):falhas.append(f'Biblioteca não abriu: {t}')
  await pg.evaluate("ir('peca')");await pg.wait_for_timeout(300)
  # 3) "Ajustar onde ficam as estampas": abrir e cancelar em cada mockup não muda nada
  arts=await pg.evaluate("(({ART,IMG})=>Object.keys(ART).filter(k=>IMG[k+'-frente-peca']||IMG[k+'-costas-peca']))(__t())")
  for k in arts:
    antes=await pg.evaluate("JSON.stringify(__t().ARTX)+JSON.stringify(__t().ART)")
    await pg.evaluate(f"abrirLoc('{k}')");await pg.wait_for_timeout(250)
    if not await pg.evaluate("document.getElementById('dlg-loc').open"):falhas.append(f'Ajustar não abriu: {k}');continue
    await pg.evaluate("document.getElementById('dlg-loc').close('cancel')");await pg.wait_for_timeout(100)
    if antes!=await pg.evaluate("JSON.stringify(__t().ARTX)+JSON.stringify(__t().ART)"):falhas.append(f'Ajustar mudou o mockup só de abrir e cancelar: {k}')
  # 4) v111: o Arquivo da Peça tem só Salvar e Pôr no mapa
  r=await pg.evaluate("[...document.querySelector('.barra-peca .arq-m').querySelectorAll('button')].map(b=>b.id)")
  if r!=['b-salvar','b-mapa']:falhas.append(f'Arquivo da Peça com opções erradas: {r}')

async def escala_ao_abrir(pg,falhas):
  # mockup criado no site, com as linhas conferidas (sem as marcas antigas): reabrir o site não pode mudar a escala
  await pg.evaluate("""async()=>{const {ART,ARTX,IMG,IDB}=__t();const im=IMG['camiseta-unissex-frente-peca'],c=document.createElement('canvas');
    c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;c.getContext('2d').drawImage(im,0,0);
    await IDB.salvarImg({id:'artteste-frente-peca',src:c.toDataURL('image/png')});
    ARTX.artteste={nome:'TESTE ESCALA',idb:{frente:1},img:{},esc:7.77,geoFr:JSON.parse(JSON.stringify(ART['camiseta-unissex'].fr)),geoV2:1,geoV3:1,peito:50,mod:Date.now()};
    salvarArtx()}""")
  await pg.wait_for_timeout(2500);await pg.reload();await pg.wait_for_timeout(4500)
  e=await pg.evaluate("(__t().ARTX.artteste||{}).esc")
  if e!=7.77:falhas.append(f'mockup criado no site mudou de escala ao reabrir: 7.77 -> {e}')
  await pg.evaluate("delete __t().ARTX.artteste;salvarArtx()");await pg.wait_for_timeout(1500)
async def troca(pg,id,v):
  await pg.evaluate(f"(()=>{{const s=document.getElementById('{id}');s.value='{v}';s.dispatchEvent(new Event('change',{{bubbles:true}}))}})()")

async def novos_testes(b,erros,n404,falhas):
  """v142: testes que antes eram só meus (agora rodam sempre)"""
  ctx,pg=await abrir(b,1280,800,erros,n404)
  dialogos=[];pg.on('dialog',lambda d:dialogos.append(d.message))
  # 1) mudar um padrão do site: aviso com Desfazer, sem janela e sem recarregar sozinho
  await pg.evaluate("window.__marca=1")
  await pg.evaluate("""()=>{const a=JSON.parse(localStorage.getItem('al_artx')||'{}');a['camiseta-unissex']=Object.assign({},a['camiseta-unissex'],{teste:Date.now()});localStorage.setItem('al_artx',JSON.stringify(a))}""");await pg.wait_for_timeout(600)
  if not await pg.evaluate("!document.querySelector('#nv-padrao').hidden"):falhas.append('mudar padrão: não apareceu o aviso com Desfazer')
  if dialogos:falhas.append('mudar padrão: abriu janela do navegador')
  if not await pg.evaluate("window.__marca===1"):falhas.append('mudar padrão: a página recarregou sozinha')
  await pg.click('#nv-padrao .nv-desf');await pg.wait_for_timeout(2500)
  if not await pg.evaluate("!((JSON.parse(localStorage.getItem('al_artx')||'{}')['camiseta-unissex']||{}).teste)"):falhas.append('Desfazer não devolveu o valor anterior')
  # 1b) dona vê "Tornar padrão para todos": grava nos padrões da empresa (empresas/<id>/p) e tira a cópia própria
  await pg.evaluate("""()=>{const a=JSON.parse(localStorage.getItem('al_artx')||'{}');a['camiseta-unissex']=Object.assign({},a['camiseta-unissex'],{teste2:7});localStorage.setItem('al_artx',JSON.stringify(a))}""");await pg.wait_for_timeout(1500)
  if not await pg.evaluate("!document.querySelector('#nv-padrao .nv-todos').hidden"):falhas.append('Tornar padrão: botão não apareceu para a dona')
  else:
    await pg.click('#nv-padrao .nv-todos');await pg.wait_for_timeout(1500)
    n=await pg.evaluate("(()=>{const o=JSON.parse(localStorage.getItem('__nuvem_teste')||'{}');return JSON.stringify((((o.empresas||{}).santacosta||{}).p||{}).artx||{}).includes('teste2')})()")
    if not n:falhas.append('Tornar padrão: não gravou na parte de todos')
  await pg.evaluate("(()=>{const a=JSON.parse(localStorage.getItem('al_artx')||'{}');if(a['camiseta-unissex'])delete a['camiseta-unissex'].teste2;localStorage.setItem('al_artx',JSON.stringify(a))})()");await pg.wait_for_timeout(800)
  # 1c) v143: fichas guardam cada foto uma vez só e voltam IDÊNTICAS (letra por letra)
  r=await pg.evaluate("""async()=>{const I=window.__IDB,uri=(n,t)=>'data:image/'+t+';base64,'+('QUJD'+n).repeat(3000);
    const A=uri('a','png'),B=uri('b','jpeg'),C=uri('c','png');const h1='<div><img src="'+A+'"><img src="'+B+'"></div>',h2='<div><img src="'+A+'"><i style="background:url('+C+')"></i></div>';
    await I.op('fichas','readwrite',s=>s.put({id:'old1',nome:'o1',data:1,html:h1}));await I.op('fichas','readwrite',s=>s.put({id:'old2',nome:'o2',data:2,html:h2}));
    const m=await I.migrarFichas();const g1=await I.get('fichas','old1'),g2=await I.get('fichas','old2');
    const cru=await I.op('fichas','readonly',s=>s.get('old1'));const fotos=(await I.op('fimgs','readonly',s=>s.getAllKeys())).length;
    await I.put('fichas',{id:'novo1',nome:'n',data:3,html:h2});const g3=await I.get('fichas','novo1');
    const todos=(await I.todos('fichas')).filter(x=>['old1','old2','novo1'].includes(x.id)).every(x=>x.html===({old1:h1,old2:h2,novo1:h2})[x.id]);
    await I.del('fichas','old1');await I.del('fichas','old2');await I.del('fichas','novo1');await new Promise(r=>setTimeout(r,2500));
    const sobrou=(await I.op('fimgs','readonly',s=>s.getAllKeys())).length;
    return {m,igual1:g1.html===h1,igual2:g2.html===h2,igual3:g3.html===h2,todos,leve:cru.html.length<400,fotos,sobrou}}""")
  mg=await pg.evaluate("new Promise(ok=>{const t=Date.now();const v=()=>window.__fichasMig||Date.now()-t>9000?ok(!!window.__fichasMig):setTimeout(v,300);v()})")
  if not mg:falhas.append('ficha leve: a conversão das fichas antigas não rodou sozinha ao abrir o site')
  if not(r['igual1'] and r['igual2'] and r['igual3'] and r['todos']):falhas.append(f'ficha leve: voltou diferente {r}')
  if not r['leve']:falhas.append('ficha leve: ficha continua pesada')
  if r['fotos']!=3:falhas.append(f"ficha leve: esperava 3 fotos guardadas, tem {r['fotos']}")
  if r['sobrou']!=0:falhas.append(f"ficha leve: sobraram {r['sobrou']} fotos sem ficha")
  # 2) lista de Fichas: 60 fichas de 1 MB, buscar tem que ser rápido e a lista acompanha salvar/apagar
  await pg.evaluate("""async()=>{const html='<div>'+'x'.repeat(1000000)+'</div>';for(let i=0;i<60;i++)await window.__IDB.put('fichas',{id:'f'+i,ref:'REF '+i,nome:'N'+i,artigo:'camiseta-unissex',data:Date.now()-i*1000,thumb:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',html})}""")
  r=await pg.evaluate("""async()=>{const q=document.querySelector('#fg-busca'),L=document.querySelector('#fg-lista');
    const esp=()=>new Promise(ok=>{const mo=new MutationObserver(()=>{mo.disconnect();ok()});mo.observe(L,{childList:true,subtree:true});setTimeout(()=>{mo.disconnect();ok()},15000)});
    const busca=async v=>{const t=performance.now();const w=esp();q.value=v;q.dispatchEvent(new Event('input'));await w;return performance.now()-t};
    await busca('ref 1');const ts=[];for(const v of['ref 12','ref 2','ref 3','ref 4'])ts.push(await busca(v));
    await window.__IDB.put('fichas',{id:'nova1',ref:'ZZNOVA',nome:'N',artigo:'x',data:Date.now(),thumb:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',html:'<p>oi</p>'});await busca('zznova');const salvou=L.querySelectorAll('.cartao').length;
    await window.__IDB.del('fichas','nova1');await busca('zznova2');const apagou=L.querySelectorAll('.cartao').length;
    q.value='ref 1';q.dispatchEvent(new Event('input'));await new Promise(r=>setTimeout(r,300));const bt=L.querySelector('[data-fver]');bt.click();await new Promise(r=>setTimeout(r,800));
    return {max:Math.max(...ts),salvou,apagou,abriu:document.querySelector('#fv').innerHTML.length>1000}}""")
  if r['max']>150:falhas.append(f"lista de fichas lenta: {round(r['max'])} ms por busca")
  if r['salvou']!=1:falhas.append('lista de fichas não mostrou a ficha nova')
  if r['apagou']!=0:falhas.append('lista de fichas não tirou a ficha apagada')
  if not r['abriu']:falhas.append('Ver ficha não abriu')
  # 3) as 7 janelas têm nome para leitor de tela
  sem=await pg.evaluate("[...document.querySelectorAll('dialog')].filter(d=>{const e=document.getElementById(d.getAttribute('aria-labelledby')||'');return !e||!e.textContent.trim()}).map(d=>d.id)")
  if sem:falhas.append('janela sem nome: '+', '.join(sem))
  # 4) + Novo mockup abre dentro da lista com as perguntas, e Cancelar fecha sem criar nada
  await pg.evaluate("ir('mockups')");await pg.wait_for_timeout(500)
  antes=await pg.evaluate("document.querySelectorAll('#mk-lista details.mk-art').length")
  await pg.click('#mk-novo');await pg.wait_for_timeout(500)
  for campo in['#da-pub','#da-dif','#da-tec']:
    if not await pg.evaluate(f"!!document.querySelector('#mk-lista {campo}')"):falhas.append(f'Novo mockup: falta {campo} dentro da lista')
  await pg.click('#mk-lista form.mk-form-dentro button[value=cancel]');await pg.wait_for_timeout(500)
  depois=await pg.evaluate("document.querySelectorAll('#mk-lista details.mk-art').length")
  if depois!=antes or await pg.evaluate("!!document.querySelector('#mk-lista .mk-rasc')"):falhas.append('Novo mockup: Cancelar deixou algo na lista')
  await ctx.close()

async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None,args=['--no-sandbox'])
    erros=[];n404=[];falhas=[]
    ctx,pg=await abrir(b,1440,900,erros,n404)
    await mais(pg,falhas)
    await escala_ao_abrir(pg,falhas)
    arts=await pg.evaluate("[...document.querySelectorAll('#f-artigo option')].map(o=>o.value)")
    for a in arts:
      for pos in ['frontal','mini','mini-d']:
        await troca(pg,'f-artigo',a);await pg.wait_for_timeout(120);await troca(pg,'f-fr-pos',pos);await pg.wait_for_timeout(120)
        for co in ['nuca','costas']:
          await troca(pg,'f-co-pos',co);await pg.wait_for_timeout(80)
          await pg.click('nav button[data-t=ficha]');await pg.wait_for_timeout(220)
          t=await pg.inner_text('#ficha')
          if 'Não foi possível montar' in t or len(t)<80:falhas.append(f'ficha {a} {pos} {co}')
          await pg.click('nav button[data-t=peca]');await pg.wait_for_timeout(80)
    await ctx.close()
    for w,h in [(390,844),(820,1180),(1440,900)]:
      ctx,pg=await abrir(b,w,h,erros,n404)
      for t in await pg.evaluate("[...document.querySelectorAll('nav button[data-t]')].map(b=>b.dataset.t)"):
        await pg.click(f'nav button[data-t="{t}"]');await pg.wait_for_timeout(700)
        if await pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"):falhas.append(f'rolagem para o lado: {t} {w}px')
        if FOTOS:os.makedirs(FOTOS,exist_ok=True);await pg.screenshot(path=f'{FOTOS}/{t}-{w}.png')
        if t=='ficha' and w<900:  # Ampliar: abre em tela cheia e fecha
          await pg.click('#t-ficha .amplia');await pg.wait_for_timeout(300)
          if not await pg.evaluate("!!document.querySelector('#t-ficha .folha-wrap.cheia')"):falhas.append(f'Ampliar ficha não abriu {w}px')
          if FOTOS:await pg.screenshot(path=f'{FOTOS}/ficha-ampliada-{w}.png')
          await pg.click('#t-ficha .amplia');await pg.wait_for_timeout(200)
      await ctx.close()
    await novos_testes(b,erros,n404,falhas)
    await b.close()
    n404=sorted(set(n404))
    print('artigos testados:',len(arts));print('FALHAS:',falhas[:10]);print('ERROS:',erros[:10]);print('404:',n404[:10])
    print('CHECK-UP OK' if not(falhas or erros or n404) else 'CHECK-UP FALHOU')
    sys.exit(1 if falhas or erros or n404 else 0)
asyncio.run(m())
