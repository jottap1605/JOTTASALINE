"""Teste v133: artigo NOVO (criado pela tela Novo mockup, com foto) mostra a estampa na Peça e na ficha, com foto clara E com foto escura.
Estampa BRANCA tem de ficar bem mais clara que a peça tingida de azul escuro. Uso: python3 testes/artigo-novo.py [pasta-para-prints]"""
import asyncio,sys,os
from PIL import Image,ImageEnhance
AQUI=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(AQUI,'checkup.py'),encoding='utf-8').read().split('DESENHO=')[0])
FT='/mnt/project-files/santacosta/fotos-teste/'
def escura(n,f,dst):
  im=Image.open(FT+n+'.png').convert('RGBA');r,g,b,a=im.split();rgb=ImageEnhance.Brightness(Image.merge('RGB',(r,g,b))).enhance(f);rgb.putalpha(a);rgb.save(dst)
import tempfile
TMP=tempfile.mkdtemp()
for f,tag in((1,'c'),(.45,'e')):
  for n in 'FV':escura(n,f,f'{TMP}/{n}{tag}.png')
for n in 'FV':  # foto de peça verde-limão (colorida), com fundo branco, como uma foto de verdade
  im=Image.open(FT+n+'.png').convert('RGBA');r,g,b,a=im.split();im=Image.merge('RGBA',(r.point(lambda v:v*150//255),g.point(lambda v:v*240//255),b.point(lambda v:v*100//255),a))
  fundo=Image.new('RGBA',im.size,(255,255,255,255));fundo.alpha_composite(im);fundo.convert('RGB').save(f'{TMP}/{n}v.png')
async def main():
  falhas=[];erros=[];n404=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    ctx,pg=await abrir(b,1440,900,erros,n404)
    await pg.evaluate("ir('mockups')");await pg.wait_for_timeout(3000)
    for tag,nome in(('c','NOVO CLARO'),('e','NOVO ESCURO'),('v','NOVO VERDE')):
      await pg.evaluate("abrirArt(null)")
      await pg.evaluate("document.getElementById('da-ia')&&(document.getElementById('da-ia').checked=false)")
      await pg.set_input_files('#da-foto-fr',f'{TMP}/F{tag}.png');await pg.wait_for_timeout(2500)
      await pg.set_input_files('#da-foto-co',f'{TMP}/V{tag}.png');await pg.wait_for_timeout(2500)
      r=await pg.evaluate("""async(nome)=>{document.getElementById('da-nome').value=nome;document.getElementById('dlg-art').close('ok');await new Promise(r=>setTimeout(r,1500));
        const t=__t(),k=Object.keys(t.ART).find(k=>t.ART[k].nome===nome);if(!k)return null;
        const q={...t.novaPeca(),artigo:k,ting:t.novaPeca().ting};q.fr={...q.fr,est:'txt:brava',cor:'BRANCO'};
        const e=t.posicoes(q,'frente').find(z=>z.papel==='frente');if(!e)return {sem:1};
        const k0=.5,c=desenhar(q,'frente',k0),x=c.getContext('2d');
        const lum=(X,Y,W,H,med)=>{const d=x.getImageData(Math.round(X*k0),Math.round(Y*k0),Math.max(1,Math.round(W*k0)),Math.max(1,Math.round(H*k0))).data;let m=0,n=0,s=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){const l=(d[i]+d[i+1]+d[i+2])/3;if(l>m)m=l;s+=l;n++}return med?s/Math.max(1,n):m};
        const pe=lum(e.x,e.y,e.w,e.h),peca=lum(e.x,e.y+e.h+60,e.w,40,1);return {k,pe,peca}}""",nome)
      if not r:falhas.append(f'{nome}: artigo não foi criado');continue
      if r.get('sem'):falhas.append(f'{nome}: sem estampa nas posições');continue
      print(nome,r)
      if r['pe']<200 or r['pe']<r['peca']+60:falhas.append(f'{nome}: estampa branca quase não aparece (estampa {r["pe"]:.0f} x peça {r["peca"]:.0f})')
      await pg.evaluate("(k)=>{ir('peca');const s=document.getElementById('f-artigo');s.value=k;s.dispatchEvent(new Event('change',{bubbles:true}))}",r['k']);await pg.wait_for_timeout(1500)
      if FOTOS:
        os.makedirs(FOTOS,exist_ok=True);await pg.screenshot(path=os.path.join(FOTOS,f'artigo-{tag}.png'))
      # ficha
      await pg.evaluate("ir('ficha')");await pg.wait_for_timeout(1800)
      if not await pg.evaluate("!!document.querySelector('#t-ficha img, #t-ficha canvas')"):falhas.append(f'{nome}: ficha sem desenho')
    await ctx.close();await b.close()
  falhas+=erros
  if n404:falhas.append('404: '+str(set(n404)))
  print('ARTIGO-NOVO OK' if not falhas else 'FALHOU: '+'\n'.join(falhas))
asyncio.run(main())
