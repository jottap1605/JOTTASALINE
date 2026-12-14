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
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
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
    antes=await ficha();ok('(ARTE' not in antes[1],f'adulto de fábrica: {antes}')
    await abrirMed();await campo('select[data-pub="vestido-manga"]','INFANTIL')
    for i,(g,cm,arte) in enumerate([('2 / 4 / 6','4','16'),('8 / 10 / 12 / 14','5,5','21')]):
      if i:await pg.click('[data-mdmais="vestido-manga"]');await pg.wait_for_timeout(300)
      await campo(f'[data-md="vestido-manga|frG|{i}|0"]',g);await campo(f'[data-md="vestido-manga|frG|{i}|1"]',cm);await campo(f'[data-md="vestido-manga|arteG|{i}|1"]',arte)
    r=await ficha();ok('2 / 4 / 6 (ARTE 16CM): 4CM' in r[1] and '(ARTE 21CM): 5,5CM' in r[1],f'infantil digitado na tela: {r}')
    await abrirMed();await campo('select[data-pub="vestido-manga"]','ADULTO')
    r=await ficha();ok('(ARTE' not in r[1] and r[0]!='' and r[1].startswith('6cm'),f'volta a adulto: {r}')
    await abrirMed();await campo('select[data-pub="vestido-manga"]','INFANTIL')
    r=await ficha();ok('(ARTE 16CM): 4CM' in r[1],f'infantil volta com o que foi digitado: {r}')
    await pg.reload();await pg.wait_for_timeout(4500)
    r=await ficha();ok('(ARTE 16CM): 4CM' in r[1],f'continua depois de reabrir: {r}')
    await abrirMed();await campo('[data-md="vestido-manga|frG|1|0"]','');await campo('[data-md="vestido-manga|frG|0|0"]','')
    r=await ficha();ok(r[1].startswith('??'),f'infantil sem medida mostra ?? e não um número de adulto: {r}')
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
