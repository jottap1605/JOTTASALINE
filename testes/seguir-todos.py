"""Teste v131: 'Seguir as medidas de outro mockup' em TODOS os tipos (normal, infantil, diferenciado) como origem e destino,
mais o campo Tecido (Mockups > ficha > cópia). Uso: python3 testes/seguir-todos.py [pasta-para-prints]"""
import asyncio,sys,os
AQUI=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(AQUI,'checkup.py'),encoding='utf-8').read().split('DESENHO=')[0])
T="const {ART,ARTX,P,medDe,mdCorpo,aplicarMed,gerarPDF,MEDX,gravar}=__t();const salvarArtx=window.salvarArtx||(()=>localStorage.setItem('al_artx',JSON.stringify(ARTX)));"
async def main():
  falhas=[];erros=[];n404=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None,args=['--no-sandbox'])
    ctx,pg=await abrir(b,1440,900,erros,n404)
    E=lambda js:pg.evaluate("(()=>{"+T+js+"})()")
    await pg.evaluate("ir('mockups')");await pg.wait_for_timeout(3500)
    await E("""ART['inf-teste']={...ART['camiseta-unissex'],nome:'CAMISETA INFANTIL'};ARTX['inf-teste']={nome:'CAMISETA INFANTIL',tecido:'MALHA PENTEADA 30.1'};
      ART['dif-a']={...ART['camiseta-unissex'],nome:'KIT A'};ARTX['dif-a']={nome:'KIT A',dif:1,tecido:'MOLETOM FELPADO'};
      ART['dif-b']={...ART['camiseta-unissex'],nome:'KIT B'};ARTX['dif-b']={nome:'KIT B',dif:1};
      aplicarMed();MEDX['dif-a']={...medDe('dif-a'),locs:{fr:'8CM ABAIXO DO CÓS, NO MEIO',nuca:'5CM ABAIXO DO CÓS',car:'2CM ABAIXO DO CÓS, POR DENTRO'},editado:1};gravar('medidas',MEDX);MEDX['inf-teste']={id:'inf-teste',nome:'CAMISETA INFANTIL',g:'INFANTIL',fr:null,frG:[['1 / 2 / 4',5.5],['6 / 8',7]],arteG:[['1 / 2 / 4',19],['6 / 8',22]],mini:[],ass:[],nuca:2,car:2,nota:'',ref:'ABAIXO DA COSTURA DA GOLA',editado:1};aplicarMed();salvarArtx();""")
    await pg.evaluate('window.confirm=()=>true')
    nor=await E("return Object.keys(ART).find(k=>medDe(k).g!=='INFANTIL'&&!(ARTX[k]&&ARTX[k].dif)&&k!=='inf-teste'&&(medDe(k).mini||[]).length)")
    async def seguir(dest,src):
      await E(f"document.querySelectorAll('[data-mkmedc=\"{dest}\"]').forEach(x=>x.remove());const c=document.createElement('div');c.dataset.mkmedc='{dest}';c.innerHTML=mdCorpo('{dest}');document.querySelector('#mk-lista').appendChild(c)")
      await pg.evaluate("(()=>{const s=document.querySelector('select[data-seguir=\""+dest+"\"]');s.value='"+src+"';s.dispatchEvent(new Event('change',{bubbles:true}))})()")
      await pg.wait_for_timeout(200)
    # 1 infantil -> normal, 2 dif -> dif, 3 normal -> dif, 4 dif -> normal, 5 normal->infantil
    await seguir(nor,'inf-teste')
    if not await E(f"const a=medDe('{nor}'),o=medDe('inf-teste');return a.g==='INFANTIL'&&a.editado==1&&JSON.stringify(a.frG)===JSON.stringify(o.frG)"):falhas.append('infantil->normal')
    if await E(f"return (ARTX['{nor}']||{{}}).tecido")!='MALHA PENTEADA 30.1':falhas.append('tecido não viajou infantil->normal')
    await seguir('dif-b','dif-a')
    if not await E("const l=medDe('dif-b').locs||{};return l.fr==='8CM ABAIXO DO CÓS, NO MEIO'&&l.nuca==='5CM ABAIXO DO CÓS'&&medDe('dif-b').editado==1"):falhas.append('dif->dif')
    if await E("return ARTX['dif-b'].tecido")!='MOLETOM FELPADO':falhas.append('tecido dif->dif')
    await seguir('dif-b',nor)
    if not await E("const l=medDe('dif-b').locs||{};return /CM/.test(l.fr||'')&&/CM/.test(l.nuca||'')"):falhas.append('normal->dif')
    await seguir(nor,'dif-a')
    if not await E(f"const a=medDe('{nor}');return a.nuca===5&&a.car===2"):falhas.append('dif->normal (nuca 5, carimbo 2)')
    # sobrevive à reabertura (migração) 
    await E("aplicarMed()")
    if not await E("return (medDe('dif-b').locs||{}).fr&&medDe('dif-b').editado==1"):falhas.append('dif perdeu depois de aplicarMed')
    # ficha: tecido aparece e vale o salvo; dif mostra o local copiado
    await pg.evaluate("ir('peca')");await pg.wait_for_timeout(300)
    for k,tec in [('inf-teste','MALHA PENTEADA 30.1'),('dif-a','MOLETOM FELPADO')]:
      await E(f"P.artigo='{k}';")
      await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(1500)
      txt=(await pg.evaluate("document.body.innerText")).upper()
      if 'TECIDO' not in txt or tec not in txt:falhas.append('ficha sem tecido de '+k)
      if k=='dif-a' and '8CM ABAIXO DO CÓS, NO MEIO' not in txt:falhas.append('ficha dif sem o salvo')
      await pg.evaluate("window.print=()=>{};imprimir('ficha')");await pg.wait_for_timeout(400)
      await pg.evaluate("document.getElementById('t-ficha').classList.add('imprimir')")
      await pg.emulate_media(media='print');await pg.wait_for_timeout(300)
      pdf=await pg.pdf(prefer_css_page_size=True)
      if len(pdf)<20000:falhas.append(f'impressão {k}: PDF pequeno ({len(pdf)})')
      await pg.evaluate("document.getElementById('t-ficha').classList.remove('imprimir')");await pg.emulate_media(media='screen')
      if FOTOS:
        os.makedirs(FOTOS,exist_ok=True);await pg.screenshot(path=os.path.join(FOTOS,f'ficha-{k}.png'))
      await pg.evaluate("ir('peca')");await pg.wait_for_timeout(200)
    # editar tecido na ficha vale só para a peça
    await E("P.artigo='inf-teste';")
    await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(1200)
    await pg.evaluate("(()=>{const e=document.querySelector('#ficha [data-c=\"tecido\"]');e.focus();e.innerText='VISCOSE';e.blur()})()")
    await pg.wait_for_timeout(500)
    if await E("return ARTX['inf-teste'].tecido")!='MALHA PENTEADA 30.1':falhas.append('editar na ficha mudou o mockup')
    await ctx.close();await b.close()
  falhas+=erros
  if n404:falhas.append('404: '+str(set(n404)))
  print('SEGUIR-TODOS OK' if not falhas else 'FALHOU: '+'\n'.join(falhas));sys.exit(1 if falhas else 0)
asyncio.run(main())
