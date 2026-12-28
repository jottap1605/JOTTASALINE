"""Teste da v170: palavras únicas (Salvar/Apagar), lista de mockups pelo nome em ordem alfabética, confirmar antes de remover pessoa,
e-mail/senha sem maiúsculas forçadas. Uso: python3 testes/textos.py [pasta-para-prints]"""
import asyncio,sys,os
AQUI=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(AQUI,'checkup.py'),encoding='utf-8').read().split('DESENHO=')[0])
CSS="s=>getComputedStyle(document.querySelector(s)).textTransform"
async def main():
  falhas=[];erros=[];n404=[]
  def F(c,t):
    if not c:falhas.append(t)
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None,args=['--no-sandbox'])
    ctx,pg=await abrir(b,1440,900,erros,n404)
    # 1) nenhuma tela ou janela fala em Guardar ou Excluir
    for t in ['peca','ficha','mapa','pedido','salvas','fichas','mapas','mockups','estampas','cores']:
      await pg.evaluate(f"ir('{t}')");await pg.wait_for_timeout(300)
    r=await pg.evaluate("[...document.querySelectorAll('button,a,p,span,h3,label,b,small,option')].map(e=>e.textContent).filter(t=>/\\b(Guardar|guardar|guardad[oa]s?|Excluir|excluir)\\b/.test(t)).slice(0,5)")
    F(not r,f'ainda aparece Guardar ou Excluir: {r}')
    # 1b) o que vem de fábrica (vale para qualquer empresa) não tem anotação interna nem nome de marca; a observação do mockup sai na ficha
    r=await pg.evaluate("Object.keys(__t().ART).map(k=>(__t().medDe(k)||{}).nota||'').filter(t=>/CONFERIR|SEREIA|SANTACOSTA/i.test(t))")
    F(not r,f'anotação interna no conteúdo de fábrica: {r}')
    F(not __import__('re').search(r'"nota": "[^"]*(CONFERIR|SEREIA|SANTACOSTA)',open(os.path.join(RAIZ,'app.js'),encoding='utf-8').read()),'anotação interna em app.js')
    # 1c) os desenhos das medidas, dentro de cada mockup, também não citam estampa de uma marca
    r=await pg.evaluate("Object.keys(__t().ART).map(k=>figsMed(k,__t().medDe(k)).replace(/<img[^>]*>/g,'')).filter(t=>/SEREIA|SANTACOSTA/i.test(t)).length")
    F(r==0,f'nome de estampa de uma marca nas medidas de {r} mockups')
    # 2) lista de mockups: nomes iguais aos dos mockups, em ordem alfabética
    await pg.evaluate("ir('mockups')");await pg.evaluate("document.querySelector('#mk-lista details').open=true");await pg.wait_for_timeout(800)
    await pg.evaluate("abrirLoc('camiseta-unissex')");await pg.wait_for_timeout(400)
    for s in ['select[data-seguir]','#dl-seguir']:
      ok=await pg.evaluate("s=>{const l=[...document.querySelector(s).options].slice(1).map(o=>o.textContent.replace(' (diferenciado)','')),A=__t().ART,n=Object.keys(A).map(k=>A[k].nome);return l.length>3&&l.every(x=>n.includes(x))&&JSON.stringify(l)===JSON.stringify([...l].sort((a,b)=>a.localeCompare(b,'pt-BR')))}",s)
      F(ok,f'lista fora de ordem ou com nome interno: {s}')
    await pg.evaluate("document.getElementById('dlg-loc').close('cancel')")
    # 3) remover pessoa: Cancelar mantém, OK remove
    await pg.evaluate("(()=>{const K='__nuvem_teste',o=JSON.parse(localStorage.getItem(K));o.empresas.santacosta.membros['bia@teste,com']='membro';o.usuarios['bia@teste,com']='santacosta';localStorage.setItem(K,JSON.stringify(o))})()")
    tem="'bia@teste,com' in JSON.parse(localStorage.getItem('__nuvem_teste')).empresas.santacosta.membros"
    await pg.evaluate("window.__perg=[];window.confirm=t=>{__perg.push(t);return false};0");await pg.evaluate("NUVEM.conta()");await pg.wait_for_timeout(800)
    await pg.click('[data-tira]');await pg.wait_for_timeout(300)
    F(await pg.evaluate("__perg.length===1&&__perg[0].includes('bia@teste.com')"),'Remover não perguntou');F(await pg.evaluate(tem),'Remover tirou a pessoa mesmo com Cancelar')
    # 4) e-mail como foi digitado
    for s in ['#em-email','#em-site','#em-insta','#ps-novo']:F(await pg.evaluate(CSS,s)=='none',f'maiúsculas forçadas em {s}')
    if FOTOS:
      os.makedirs(FOTOS,exist_ok=True);await pg.fill('#em-email','contato@minhamarca.com.br');await pg.locator('#em-email').scroll_into_view_if_needed();await pg.screenshot(path=f'{FOTOS}/conta.png')
    await pg.evaluate("window.confirm=()=>true;0");await pg.click('[data-tira]');await pg.wait_for_timeout(500);F(not await pg.evaluate(tem),'Remover com OK não tirou a pessoa')
    # 5) senha: diferencia maiúscula de minúscula, em criar, entrar e esqueci
    await pg.evaluate("localStorage.setItem('__conta_teste','ninguem');localStorage.setItem('__senhas_teste',JSON.stringify({'bia@teste.com':{senha:'SenhaBoa1',ok:true}}))");await pg.reload();await pg.wait_for_timeout(1200)
    for s in ['#nv-email','#nv-pass','#nv-pass2']:F(await pg.evaluate(CSS,s)=='none',f'maiúsculas forçadas em {s}')
    await pg.fill('#nv-email','Bia@Teste.com');await pg.click('#nv-esqueci');await pg.wait_for_timeout(300)
    F(await pg.evaluate("localStorage.getItem('__reset_teste')")=='bia@teste.com','Esqueci minha senha não pediu o link')
    await pg.fill('#nv-pass','senhaboa1');await pg.click('#nv-entrar-s');await pg.wait_for_timeout(400);F('incorretos' in await pg.inner_text('#nv-msg'),'entrou com a senha em minúsculas')
    await pg.fill('#nv-pass','SenhaBoa1');await pg.click('#nv-entrar-s');await pg.wait_for_timeout(600);F('incorretos' not in await pg.inner_text('#nv-msg'),'senha certa foi recusada')
    await b.close()
  print('FALHAS:',falhas);print('ERROS:',erros,sorted(set(n404)));print('TEXTOS OK' if not(falhas or erros or n404) else 'TEXTOS FALHOU');sys.exit(1 if falhas or erros or n404 else 0)
asyncio.run(main())
