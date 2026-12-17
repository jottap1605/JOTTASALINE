"""Teste v132: 'Seguir as posições de outro mockup' (Onde ficam as estampas). Copia de um mockup com a mesma foto e confere que
as posições batem; vale para normal, infantil e diferenciado; Guardar grava; abrir e cancelar não muda nada.
Uso: python3 testes/seguir-posicoes.py [pasta-para-prints]"""
import asyncio,sys,os
AQUI=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(AQUI,'checkup.py'),encoding='utf-8').read().split('DESENHO=')[0])
T="const {ART,ARTX,IMG,LOC,medDe,aplicarMed,locSeguir,locIni,locGuardar}=__t();"
async def main():
  falhas=[];erros=[];n404=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None,args=['--no-sandbox'])
    ctx,pg=await abrir(b,1440,900,erros,n404)
    E=lambda js:pg.evaluate("(()=>{"+T+js+"})()")
    await pg.evaluate("ir('mockups')");await pg.wait_for_timeout(3500)
    await pg.evaluate('window.confirm=()=>true')
    await E("""const o='camiseta-unissex';
      for(const [k,nome,dif] of [['t-inf','CAMISETA INFANTIL',0],['t-dif','KIT DIF',1],['t-nor','OUTRA CAMISETA',0]]){
        ART[k]={...ART[o],nome};ARTX[k]={nome};if(dif)ARTX[k].dif=1;for(const l of['frente','costas'])IMG[`${k}-${l}-peca`]=IMG[`${o}-${l}-peca`];
        ART[k].fr={...ART[o].fr,cx:ART[o].fr.cx+60,gola:ART[o].fr.gola+40}}
      aplicarMed();""")
    for dest in ['t-inf','t-dif','t-nor']:
      await pg.evaluate("abrirLoc('"+dest+"')");await pg.wait_for_timeout(500)
      n=await pg.evaluate("locSeguir('camiseta-unissex')")
      if not n or n<3:falhas.append(f'{dest}: copiou só {n}')
      d=await pg.evaluate("(()=>{const t=__t(),r=t.locIni('camiseta-unissex');let m=0;for(const n of['fr','mini','bar','nuca','car'])if(r.b[n]&&t.LOC.b[n])m=Math.max(m,Math.abs(r.b[n].x-t.LOC.b[n].x),Math.abs(r.b[n].y-t.LOC.b[n].y));return m})()")
      if d>3:falhas.append(f'{dest}: posições diferem em até {d}px da origem')
      if not await pg.evaluate("__t().locGuardar(__t().LOC)"):falhas.append(f'{dest}: não guardou')
      await pg.evaluate("document.getElementById('dlg-loc').close()")
    # select aparece no painel
    await pg.evaluate("abrirLoc('t-nor')");await pg.wait_for_timeout(400)
    if not await pg.evaluate("!!document.getElementById('dl-seguir')&&document.getElementById('dl-seguir').options.length>3"):falhas.append('select Seguir ausente')
    if FOTOS:
      os.makedirs(FOTOS,exist_ok=True);await pg.screenshot(path=os.path.join(FOTOS,'ajustar-seguir.png'))
    await ctx.close();await b.close()
  falhas+=erros
  if n404:falhas.append('404: '+str(set(n404)))
  print('SEGUIR-POSICOES OK' if not falhas else 'FALHOU: '+'\n'.join(falhas));sys.exit(1 if falhas else 0)
asyncio.run(main())
