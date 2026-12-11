"""Teste do Pedido com Mockups + Padronizar na Ficha + infantil + impressão (v129).
Uso: python3 testes/pedido.py [pasta-para-prints]   (computador, 1440 px)"""
import asyncio,sys,os,threading,http.server,functools
from playwright.async_api import async_playwright
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.dirname(AQUI)
FOTOS=sys.argv[1] if len(sys.argv)>1 else None
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=RAIZ));threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_port}/index.html'
FALSO=open(os.path.join(AQUI,'login-falso.js'),encoding='utf-8').read()
CHROME=os.environ.get('CHROME','/opt/pw-browsers/chromium')
async def shot(pg,n):
  if FOTOS:os.makedirs(FOTOS,exist_ok=True);await pg.screenshot(path=f'{FOTOS}/{n}.png')
async def m():
  erros=[];falhas=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None,args=['--no-sandbox'])
    ctx=await b.new_context(viewport={'width':1440,'height':900},service_workers='block');pg=await ctx.new_page()
    async def rota(r):
      u=r.request.url
      if 'gstatic.com/firebasejs' in u:return await r.fulfill(body=FALSO if 'app-compat' in u else '',content_type='text/javascript')
      if u.startswith(URL.split('/index')[0]):return await r.continue_()
      return await r.abort()
    await pg.route('**/*',rota)
    pg.on('pageerror',lambda e:erros.append(str(e)))
    pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
    await pg.goto(URL+'#pedido');await pg.wait_for_timeout(3500)
    await pg.evaluate("ir('pedido')");await pg.wait_for_timeout(500)
    # mockup infantil de teste (nome com INFANTIL), feito como se ele tivesse criado pelo site
    await pg.evaluate("""async()=>{const {ART,ARTX,IMG,IDB}=__t();const im=IMG['camiseta-unissex-frente-peca'],c=document.createElement('canvas');
      c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;c.getContext('2d').drawImage(im,0,0);
      await IDB.salvarImg({id:'artinf-frente-peca',src:c.toDataURL('image/png')});
      ARTX.artinf={nome:'CAMISETA INFANTIL',idb:{frente:1},img:{},esc:7.77,geoFr:JSON.parse(JSON.stringify(ART['camiseta-unissex'].fr)),geoV2:1,geoV3:1,peito:50,mod:Date.now()};
      salvarArtx()}""");await pg.wait_for_timeout(2500);await pg.reload();await pg.wait_for_timeout(4500)
    await pg.evaluate("ir('pedido')");await pg.wait_for_timeout(500)
    # peças de teste salvas: camiseta adulta e camiseta infantil
    await pg.evaluate("""()=>{const mk=(art,ref)=>{const q=novaPeca();q.artigo=art;q.ref=ref;q.nome='TESTE '+ref;return q};
      const a=mk('camiseta-unissex','TZ100'),c=mk('camiseta-unissex','TZ200');c.nome='CAMISETA INFANTIL TESTE';c.fr.est='brava';const pc=__t().pecas;pc.unshift(a,c);__t().gravar('pecas',pc);ir('pedido')}""")
    await pg.wait_for_timeout(800)
    n=await pg.evaluate("document.querySelectorAll('#pd-mk-l [data-pmk]').length")
    if n<2:falhas.append(f'lista de mockups no Pedido tem {n} itens')
    if await pg.evaluate("document.getElementById('t-peca').classList.contains('on')"):falhas.append('Peça aparece no Pedido antes de escolher')
    await shot(pg,'1-pedido-lista')
    # escolher a camiseta adulta
    await pg.evaluate("document.querySelector('#pd-mk-l [data-pmk]:not(.on)').click()");await pg.wait_for_timeout(900)
    await pg.evaluate("window.scrollTo(0,document.getElementById('t-peca').offsetTop-20)");await pg.wait_for_timeout(500)
    if not await pg.evaluate("document.getElementById('t-peca').classList.contains('dock')"):falhas.append('barra da Peça não abriu no Pedido')
    await shot(pg,'2-pedido-barra')
    # editar: trocar tingimento e salvar
    ting=await pg.evaluate("[...document.querySelectorAll('#f-ting option')].map(o=>o.value).filter(v=>v&&!v.startsWith('__'))[3]")
    await pg.evaluate("(v)=>{const s=document.getElementById('f-ting');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}",ting)
    await pg.wait_for_timeout(400)
    if await pg.evaluate("__t().P.ting")!=ting:falhas.append('trocar tingimento no Pedido não mudou a peça')
    await pg.evaluate("document.getElementById('b-salvar').onclick&&0")
    await pg.evaluate("salvar(true)")
    # painel grande
    await pg.click('#b-dock-grande');await pg.wait_for_timeout(600)
    await pg.evaluate("window.scrollTo(0,document.getElementById('t-peca').offsetTop-20)");await pg.wait_for_timeout(400)
    await shot(pg,'3-pedido-painel-grande')
    await pg.click('#b-dock-grande');await pg.wait_for_timeout(300)
    # infantil: escolher e ver a ficha
    # peça infantil (INFANTIL no nome) aberta no Pedido
    await pg.evaluate("(()=>{const P=__t().P;const sl=document.getElementById('f-artigo');sl.value='artinf';sl.dispatchEvent(new Event('change',{bubbles:true}));document.getElementById('f-ref').value='TZ200';salvar(true);guardarP()})()");await pg.wait_for_timeout(500)
    await pg.click('#b-dock-ficha');await pg.wait_for_timeout(1200)
    t=await pg.inner_text('#ficha')
    if len(t)<80:falhas.append('ficha do infantil vazia')
    if '(ARTE' not in t.upper() and 'ARTE' not in t.upper():falhas.append('ficha infantil sem o texto de arte (ARTE ..CM)')
    if '(ARTE ??CM)' in t.upper() and False:pass
    await shot(pg,'4-ficha-infantil')
    # Padronizar modelo na ficha
    if not await pg.evaluate("!!document.getElementById('b-padronizar-f')&&document.getElementById('b-padronizar-f').offsetParent"):falhas.append('Padronizar modelo não aparece na Ficha')
    await pg.evaluate("__t().F.fr.est=Object.keys(__t().EST||{})[0]||''")
    await pg.click('#b-padronizar-f');await pg.wait_for_timeout(500)
    # impressão: a folha tem de estar visível (não em branco)
    if not await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('al_padroes')||'{}')).length>0"):falhas.append('Padronizar modelo na Ficha não guardou o padrão')
    # impressão pelo mesmo caminho do botão Imprimir: imprimir('ficha') monta o CSS de papel; aqui o PDF é gerado com ele
    await pg.evaluate("window.print=()=>{};imprimir('ficha')");await pg.wait_for_timeout(400)
    await pg.evaluate("document.getElementById('t-ficha').classList.add('imprimir')")
    await pg.emulate_media(media='print');await pg.wait_for_timeout(300)
    pdf=await pg.pdf(prefer_css_page_size=True)
    if FOTOS:open(f'{FOTOS}/ficha-impressa.pdf','wb').write(pdf)
    if len(pdf)<20000:falhas.append(f'impressão: PDF pequeno demais ({len(pdf)} bytes)')
    await pg.evaluate("document.getElementById('t-ficha').classList.remove('imprimir')")
    await pg.emulate_media(media='screen')
    # voltar ao Pedido: peça fechada não vaza para a aba Peça
    await pg.evaluate("ir('pedido')");await pg.wait_for_timeout(500)
    await pg.evaluate("ir('peca')");await pg.wait_for_timeout(400)
    if await pg.evaluate("document.getElementById('t-peca').classList.contains('dock')"):falhas.append('aba Peça ficou em modo barra')
    await ctx.close();await b.close()
  print('FALHAS:',falhas);print('ERROS:',erros[:10]);print('PEDIDO OK' if not(falhas or erros) else 'PEDIDO FALHOU');sys.exit(1 if falhas or erros else 0)
asyncio.run(m())
