"""Teste do cadastro de empresa (v167). Uso: python3 testes/cadastro.py [pasta-para-prints]   (computador, 1440 px)
1) Administrador cria a empresa com plano (2 acessos) no painel.
2) A responsável cria senha, confirma o e-mail e só entra depois de confirmar.
3) Primeiro acesso: cadastro obrigatório da empresa + e-mail de quem vai usar; o site só abre depois.
4) Conta mostra o plano e os acessos; com os 2 em uso não dá para incluir; tirando alguém, a vaga volta.
5) E-mail que ninguém incluiu não entra. Senha errada avisa.
(A trava de verdade, no banco, é testada em testes/regras-empresa.mjs.)"""
import asyncio,sys,os,json
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'empresa.py'),encoding='utf-8').read()
exec(src.split('async def m():')[0])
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
    await pg.goto(URL.replace('index.html','testes/nuvem-teste/empresa.json'))
    await pg.evaluate("localStorage.clear()")
    await pg.goto(URL+'#peca');await pg.wait_for_timeout(6000)
    vis=lambda sel:pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');return !!e&&!!(e.offsetWidth||e.offsetHeight)}})()")
    # 1) administrador cria a empresa com plano
    await pg.click('#b-conta');await pg.wait_for_timeout(900)
    F(await vis('#ct-painel'),'Conta do administrador sem o botão do painel')
    await pg.click('#ct-painel');await pg.wait_for_timeout(900)
    F(await vis('#nv-empresas .pr-emp'),'painel sem a lista de empresas')
    await pg.click('#es-abrir');await pg.fill('#es-nome','Loja Aurora');await pg.fill('#es-email','carla@aurora.com');await pg.select_option('#es-plano','empresa')
    await shot(pg,'1-painel-criar')
    await pg.click('#es-add');await pg.wait_for_timeout(900)
    n=await pg.evaluate(NUVEM);A=n['empresas'].get('loja-aurora',{})
    F(A.get('plano',{}).get('acessos')==2 and A.get('vaga',{}).get('carla@aurora,com')=='a1' and A.get('slot',{}).get('a1')=='carla@aurora,com','empresa sem plano/vaga: '+json.dumps({k:A.get(k) for k in('plano','vaga','slot')}))
    F(A.get('info',{}).get('cadastroPendente') is True and n['usuarios'].get('carla@aurora,com')=='loja-aurora','empresa nova sem cadastro pendente')
    F('Esperando a responsável' in await pg.inner_text('#nv-empresas'),'painel não mostra que falta o cadastro')
    await shot(pg,'2-painel')
    # 2) a responsável cria senha e confirma o e-mail
    await pg.evaluate("localStorage.setItem('__conta_teste','ninguem')");await pg.reload();await pg.wait_for_timeout(1500)
    F(await vis('#nv-entrar') and await vis('#nv-email') and await vis('#nv-pass'),'tela de entrada sem Google + e-mail e senha')
    await shot(pg,'3-entrar')
    await pg.fill('#nv-email','carla@aurora.com');await pg.fill('#nv-pass','errada123');await pg.click('#nv-entrar-s');await pg.wait_for_timeout(400)
    F('errados' in await pg.inner_text('#nv-msg'),'senha errada não avisou')
    await pg.click('#nv-criar');F(await vis('#nv-pass2'),'criar senha sem o Repita a senha')
    await pg.fill('#nv-pass','abc');await pg.fill('#nv-pass2','abc');await pg.click('#nv-entrar-s');await pg.wait_for_timeout(200)
    F('8 caracteres' in await pg.inner_text('#nv-msg'),'senha curta não avisou')
    await pg.fill('#nv-pass','Aurora2026');await pg.fill('#nv-pass2','Aurora2026');await pg.click('#nv-entrar-s');await pg.wait_for_timeout(600)
    F(await vis('#nv-confirmei') and 'link de confirmação' in await pg.inner_text('#nv-msg'),'não pediu para confirmar o e-mail')
    F(await pg.evaluate("localStorage.getItem('__link_teste')")=='carla@aurora.com','não mandou o link de confirmação')
    await shot(pg,'4-confirmar-email')
    await pg.click('#nv-confirmei');await pg.wait_for_timeout(400)
    F('ainda não aparece confirmado' in await pg.inner_text('#nv-msg'),'entrou sem confirmar o e-mail')
    await pg.evaluate("(()=>{const o=JSON.parse(localStorage.getItem('__senhas_teste'));o['carla@aurora.com'].ok=true;localStorage.setItem('__senhas_teste',JSON.stringify(o))})()")
    await pg.click('#nv-confirmei');await pg.wait_for_timeout(2500)
    # 3) cadastro obrigatório
    F(await vis('#nv-primeiro'),'não abriu o cadastro obrigatório')
    await shot(pg,'5-primeiro-cadastro')
    await pg.keyboard.press('Escape');await pg.wait_for_timeout(200);F(await vis('#nv-primeiro'),'cadastro obrigatório fechou com Esc')
    await pg.click('#pc-ok');await pg.wait_for_timeout(200);F('Preencha' in await pg.inner_text('#nv-primeiro .nv-msg'),'deixou concluir sem os dados')
    for k,v in [('razao','Aurora Moda Ltda'),('cnpj','12.345.678/0001-90'),('tel','(11) 99999-0000'),('email','contato@aurora.com'),('cidade','São Paulo'),('uf','sp')]:await pg.fill('#pc-'+k,v)
    F(await pg.evaluate("document.querySelectorAll('[data-pc-mail]').length")==1,'plano de 2 acessos devia deixar indicar 1 pessoa')
    await pg.fill('[data-pc-mail]','bia@aurora.com')
    await pg.click('#pc-ok');await pg.wait_for_timeout(3500)
    n=await pg.evaluate(NUVEM);A=n['empresas']['loja-aurora'];I=A['info']
    F(not I.get('cadastroPendente') and I.get('razao')=='Aurora Moda Ltda' and I.get('end',{}).get('uf')=='SP','cadastro não salvou: '+json.dumps({k:I.get(k) for k in('cadastroPendente','razao','cnpj','end')}))
    F(A['membros'].get('bia@aurora,com')=='membro' and A['vaga'].get('bia@aurora,com')=='a2' and A['slot'].get('a2')=='bia@aurora,com' and n['usuarios'].get('bia@aurora,com')=='loja-aurora','pessoa indicada não entrou com vaga')
    F(not await vis('#nv-primeiro') and await pg.evaluate("getComputedStyle(document.getElementById('nuvem-tela')).display")=='none','site não abriu depois do cadastro')
    # 4) Conta com plano e acessos cheios
    await pg.click('#b-conta');await pg.wait_for_timeout(1200)
    F('2 de 2 acessos usados' in await pg.inner_text('#nv-conta'),'Conta não mostra 2 de 2 acessos')
    F(await vis('#ps-cheio') and not await vis('#ps-novo'),'com 2 de 2 ainda deixa incluir')
    F(not await vis('#ct-painel'),'responsável vê o painel do administrador')
    await shot(pg,'6-conta-plano')
    await pg.evaluate("document.getElementById('ct-pessoas').scrollIntoView({block:'end'})");await pg.wait_for_timeout(300);await shot(pg,'7-conta-acessos')
    await pg.click('[data-tira="bia@aurora,com"]');await pg.wait_for_timeout(900)
    n=await pg.evaluate(NUVEM);A=n['empresas']['loja-aurora']
    F('bia@aurora,com' not in A.get('membros',{}) and 'a2' not in A.get('slot',{}) and 'bia@aurora,com' not in n['usuarios'],'tirar não soltou a vaga')
    F(await vis('#ps-novo') and not await vis('#ps-cheio') and '1 de 2 acessos usados' in await pg.inner_text('#nv-conta'),'depois de tirar, não voltou a deixar incluir')
    await pg.fill('#ps-novo','cris@aurora.com');await pg.click('#ps-add');await pg.wait_for_timeout(900)
    n=await pg.evaluate(NUVEM);A=n['empresas']['loja-aurora']
    F(A['slot'].get('a2')=='cris@aurora,com' and A['vaga'].get('cris@aurora,com')=='a2','incluir não usou a vaga livre')
    await pg.evaluate("document.getElementById('nv-conta').close()")
    # 5) e-mail que ninguém incluiu
    await pg.evaluate("localStorage.setItem('__conta_teste','ninguem')");await pg.reload();await pg.wait_for_timeout(1500)
    await pg.click('#nv-criar');await pg.fill('#nv-email','zeca@outra.com');await pg.fill('#nv-pass','Zeca12345');await pg.fill('#nv-pass2','Zeca12345');await pg.click('#nv-entrar-s');await pg.wait_for_timeout(400)
    await pg.evaluate("(()=>{const o=JSON.parse(localStorage.getItem('__senhas_teste'));o['zeca@outra.com'].ok=true;localStorage.setItem('__senhas_teste',JSON.stringify(o))})()")
    await pg.click('#nv-confirmei');await pg.wait_for_timeout(1500)
    F('não faz parte de nenhuma empresa' in await pg.inner_text('#nv-msg'),'e-mail não incluído entrou')
    await pg.click('#nv-sair');await pg.wait_for_timeout(1200)
    await pg.click('#nv-esqueci');F('Escreva o seu e-mail' in await pg.inner_text('#nv-msg'),'Esqueci a senha sem e-mail não avisou')
    await pg.fill('#nv-email','carla@aurora.com');await pg.click('#nv-esqueci');await pg.wait_for_timeout(300)
    F(await pg.evaluate("localStorage.getItem('__reset_teste')")=='carla@aurora.com','Esqueci a senha não mandou o link')
    # a responsável entra de novo com senha: abre direto, sem o cadastro
    await pg.fill('#nv-pass','Aurora2026');await pg.click('#nv-entrar-s');await pg.wait_for_timeout(3000)
    F(not await vis('#nv-primeiro') and await pg.evaluate("getComputedStyle(document.getElementById('nuvem-tela')).display")=='none','responsável não entrou de novo com a senha')
    await b.close()
  print('FALHAS:',falhas);print('ERROS:',erros)
  if falhas or erros:sys.exit(1)
  print('CADASTRO OK')
asyncio.run(m())
