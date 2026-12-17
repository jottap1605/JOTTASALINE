"""Teste 'Seguir as medidas de outro mockup' (v130): escolhe um infantil como padrão de outro mockup, confere que copiou,
que continua depois de reabrir e que a impressão da ficha não sai em branco.
Uso: python3 testes/seguir-medidas.py [pasta-para-prints]"""
import asyncio,sys,os
AQUI=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(AQUI,'checkup.py'),encoding='utf-8').read().split('DESENHO=')[0])
T="const {ART,ARTX,P,medDe,mdCorpo,aplicarMed,gerarPDF}=__t();"
async def main():
  falhas=[];erros=[];n404=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None,args=['--no-sandbox'])
    ctx,pg=await abrir(b,1440,900,erros,n404)
    E=lambda js:pg.evaluate("(()=>{"+T+js+"})()")
    await pg.evaluate("ir('mockups')");await pg.wait_for_timeout(3500)
    await E("ART['inf-teste']={...ART['camiseta-unissex'],nome:'CAMISETA INFANTIL'};ARTX['inf-teste']={nome:'CAMISETA INFANTIL'};__t().MEDX['inf-teste']={id:'inf-teste',nome:'CAMISETA INFANTIL',g:'INFANTIL',fr:null,frG:[['1 / 2 / 4',5.5],['6 / 8',7]],arteG:[['1 / 2 / 4',19],['6 / 8',22]],mini:[],ass:[],nuca:2,car:2,nota:'',ref:'ABAIXO DA COSTURA DA GOLA',editado:1};aplicarMed()")
    await pg.evaluate('window.confirm=()=>true')
    inf=await E("return medDe('inf-teste').g==='INFANTIL'?'inf-teste':null")
    dest=await E("return Object.keys(ART).find(k=>medDe(k).g!=='INFANTIL'&&!(ARTX[k]&&ARTX[k].dif)&&(medDe(k).mini||[]).length)")
    print('origem',inf,'destino',dest)
    await E(f"const c=document.createElement('div');c.dataset.mkmedc='{dest}';c.innerHTML=mdCorpo('{dest}');document.querySelector('#mk-lista').appendChild(c)")
    await pg.evaluate("(()=>{const s=document.querySelector('select[data-seguir=\""+dest+"\"]');s.value='"+inf+"';s.dispatchEvent(new Event('change',{bubbles:true}));return document.querySelectorAll('select[data-seguir]').length+' '+s.value+' '+s.isConnected})()")
    await pg.wait_for_timeout(300)
    cmp=f"const a=medDe('{dest}'),o=medDe('{inf}');return a.g==='INFANTIL'&&a.editado==1&&a.id==='{dest}'&&['frG','arteG','mini','ass','nuca','car'].every(c=>JSON.stringify(a[c])===JSON.stringify(o[c]))"
    if not await E(cmp):falhas.append('cópia não bateu')
    await E("aplicarMed()")
    if not await E(cmp):falhas.append('migração desfez a cópia')
    # ficha do destino com as medidas copiadas + impressão
    await pg.evaluate("ir('peca')");await pg.wait_for_timeout(300)
    await E(f"P.artigo='{dest}';")
    await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(1500)
    txt=await pg.evaluate("document.body.innerText")
    if 'ARTE' not in txt.upper() and 'CM' not in txt.upper():falhas.append('ficha sem medidas')
    # impressão pelo caminho do botão Imprimir (folha não pode sair em branco)
    await pg.evaluate("window.print=()=>{};imprimir('ficha')");await pg.wait_for_timeout(400)
    await pg.evaluate("document.getElementById('t-ficha').classList.add('imprimir')")
    await pg.emulate_media(media='print');await pg.wait_for_timeout(300)
    pdf=await pg.pdf(prefer_css_page_size=True)
    if len(pdf)<20000:falhas.append(f'impressão: PDF pequeno demais ({len(pdf)} bytes)')
    await pg.evaluate("document.getElementById('t-ficha').classList.remove('imprimir')");await pg.emulate_media(media='screen')
    if FOTOS:
      os.makedirs(FOTOS,exist_ok=True);await pg.screenshot(path=os.path.join(FOTOS,'ficha-depois-de-seguir.png'))
    await ctx.close();await b.close()
  falhas+=erros
  if n404:falhas.append('404: '+str(set(n404)))
  print('SEGUIR-MEDIDAS OK' if not falhas else 'FALHOU: '+'\n'.join(falhas));sys.exit(1 if falhas else 0)
asyncio.run(main())
