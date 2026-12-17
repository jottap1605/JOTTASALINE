"""Teste 'Adulto / Infantil' (v138): a ficha segue a escolha do cadastro, nunca o nome do mockup.
Uso: python3 testes/tipo-mockup.py"""
import asyncio,sys,os
AQUI=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(AQUI,'checkup.py'),encoding='utf-8').read().split('DESENHO=')[0])
async def troca(pg,id,v):
  await pg.evaluate("([i,v])=>{const s=document.getElementById(i);s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}",[id,v])
FICHA="[...document.querySelectorAll('#ficha [data-c=\"b:fr.tam\"],#ficha [data-c=\"b:fr.loc\"]')].map(e=>e.textContent)"
async def main():
  falhas=[];erros=[];n404=[]
  def ok(c,t):
    print(('ok    ' if c else 'FALHA ')+t)
    if not c:falhas.append(t)
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None,args=['--no-sandbox'])
    ctx,pg=await abrir(b,1440,900,erros,n404)
    await ctx.add_init_script('window.confirm=()=>true')  # aceita o aviso "você está mudando um padrão do site"
    await pg.evaluate('window.confirm=()=>true')
    async def ficha():
      await pg.evaluate("ir('peca')");await pg.wait_for_timeout(300)
      await troca(pg,'f-artigo','vestido-manga');await pg.wait_for_timeout(300);await troca(pg,'f-fr-est','sereia');await pg.wait_for_timeout(300)
      await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(900);return await pg.evaluate(FICHA)
    async def abrirMed():
      await pg.evaluate("ir('mockups')");await pg.wait_for_timeout(900)
      await pg.evaluate("document.querySelector('#mk-lista details[data-k=\"vestido-manga\"]').open=true");await pg.wait_for_timeout(900)
    async def campo(sel,v):
      await pg.evaluate("([s,v])=>{const e=document.querySelector(s);if(!e)throw new Error('não achei '+s);e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))}",[sel,v]);await pg.wait_for_timeout(400)
    async def clica(q,acao,i=None,t=None):
      k=f'vestido-manga|{q}|{acao}'+(f'|{i}' if i is not None else '')+(f'|{t}' if t else '')
      await pg.click(f'#mk-lista [data-qd="{k}"]');await pg.wait_for_timeout(350)
    async def val(q,c,i,v):await campo(f'#mk-lista [data-qv="vestido-manga|{q}|{c}|{i}"]',v)
    async def pos(v):
      await pg.evaluate("ir('peca')");await pg.wait_for_timeout(300);await troca(pg,'f-artigo','vestido-manga');await troca(pg,'f-fr-pos',v);await pg.wait_for_timeout(300)
    async def texto(cid):
      return await pg.evaluate("c=>document.querySelector(`#ficha [data-c=\"b:${c}\"]`)?.textContent",cid)
    antes=await ficha();ok(antes[1].startswith('6cm') and antes[0]!='',f'adulto de fábrica: {antes}')
    await abrirMed();await clica('fr','muda')
    r=await ficha();ok(r[1].startswith('??'),f'muda por tamanho sem grupo mostra ??: {r}')
    await abrirMed()
    for t in ['PP','P','M']:await clica('fr','tam',0,t)
    await val('fr','cm',0,'9');await clica('fr','mais')
    for t in ['G','2G','3G','4G']:await clica('fr','tam',1,t)
    await val('fr','cm',1,'11')
    r=await ficha();ok('PP / P / M: 9CM' in r[1] and 'G / 2G / 3G / 4G: 11CM' in r[1] and r[0]!='',f'por tamanho, largura vinda da estampa: {r}')
    await abrirMed();await val('fr','larg',0,'20')
    r=await ficha();ok('PP / P / M (ARTE 20CM): 9CM' in r[1] and r[0]=='',f'com largura no grupo: {r}')
    await abrirMed();await clica('fr','igual')
    r=await ficha();ok(r[1].startswith('6cm') and r[0]!='',f'volta a medida única: {r}')
    await abrirMed();await clica('fr','muda')
    r=await ficha();ok('(ARTE 20CM): 9CM' in r[1],f'grupos voltam: {r}')
    await abrirMed();await clica('nuca','muda')
    for t in ['PP','P']:await clica('nuca','tam',0,t)
    await val('nuca','cm',0,'3');await clica('bar','muda');await clica('bar','tam',0,'G');await val('bar','cm',0,'4')
    await abrirMed()
    aviso=await pg.evaluate("document.querySelector('#mk-lista [data-quadro=nuca] p.aviso')?.textContent");ok('M, G' in (aviso or ''),f'aviso de tamanho sem medida: {aviso}')
    await pos('frontal');await troca(pg,'f-co-est','sereia');await troca(pg,'f-barra','sereia');await pg.wait_for_timeout(300);await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(900)
    nu,ba=await texto('co.loc'),await texto('barra.loc');ok('PP / P: 3CM' in (nu or '') and 'G: 4CM' in (ba or ''),f'costas e barra por tamanho: {nu!r} {ba!r}')
    await pos('mini');await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(900)
    r=await texto('fr.loc');ok('PP / P / M: 20CM' in (r or ''),f'mini por tamanho: {r!r}')
    await pg.reload();await pg.wait_for_timeout(4500);await pos('frontal')
    r=await ficha();ok('(ARTE 20CM): 9CM' in r[1],f'continua depois de reabrir: {r}')
    await abrirMed();await pg.click('#mk-lista [data-quso="vestido-manga|bar"]');await pg.wait_for_timeout(500)
    await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(900);ok(await texto('barra.loc') is None,'quadro desligado não vai para a ficha')
    await abrirMed();await campo('select[data-pub="vestido-manga"]','INFANTIL')
    ok(await pg.evaluate("!!document.querySelector('#mk-lista [data-qd=\"vestido-manga|fr|tam|0|14\"]')"),'infantil mostra os tamanhos 1 a 14')
    for t in ['2','4','6']:await clica('fr','tam',0,t)
    await val('fr','cm',0,'4');await val('fr','larg',0,'16')
    r=await ficha();ok('2 / 4 / 6 (ARTE 16CM): 4CM' in r[1],f'infantil: {r}')
    await abrirMed();await campo('select[data-pub="vestido-manga"]','ADULTO')
    r=await ficha();ok('PP / P / M (ARTE 20CM): 9CM' in r[1],f'adulto volta com o que foi digitado: {r}')
    # mockup novo com nome de vestido não copia medidas do infantil
    n=await pg.evaluate("(()=>{const {ART,ARTX,medDe,aplicarMed}=__t();ART['art1']={...ART['vestido-manga'],nome:'VESTIDO COM MANGA'};ARTX.art1={nome:'VESTIDO COM MANGA'};aplicarMed();const m=medDe('art1');return [m.g,(m.frG||[]).length]})()")
    ok(n[0]!='INFANTIL' and n[1]==0,f'mockup novo não copia pelo nome: {n}')
    # janela de mockup novo obriga a escolher
    await pg.evaluate("ir('mockups')");await pg.wait_for_timeout(600);await pg.click('#mk-novo');await pg.wait_for_timeout(400)
    ok(await pg.evaluate("document.getElementById('da-pub').required&&document.getElementById('da-pub').offsetParent!==null"),'mockup novo pede Adulto ou Infantil')
    await pg.screenshot(path='/tmp/novo.png')
    await pg.evaluate("document.getElementById('dlg-art').close('cancel')")
    await abrirMed();await pg.locator('#mk-lista details[data-k="vestido-manga"] [data-mkmedc]').screenshot(path='/tmp/medidas.png')
    ok(not erros,f'erros na página: {erros}')
    await b.close()
  print('OK' if not falhas else 'FALHOU');sys.exit(1 if falhas else 0)
asyncio.run(main())
