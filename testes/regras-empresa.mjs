import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {ref,get,set,update,remove} from 'firebase/database';
import fs from 'fs';
const env=await initializeTestEnvironment({projectId:'jottas-aline-v149',database:{host:'127.0.0.1',port:9000,rules:fs.readFileSync(new URL('../database.rules.json',import.meta.url),'utf8')}});
await env.withSecurityRulesDisabled(async c=>{await set(ref(c.database(),'/'),{
 acesso:{'maria,s@gmail,com':true,'edi@gmail,com':true,'velho@gmail,com':true},editores:{'edi@gmail,com':true},
 p:{artx:{camiseta:'"velho"'}},u:{maria:{fi:{f1:'x'}},dono:{ls:{a:'1'}},velho:{ls:{a:'1'}}}})});
const U=(uid,email,ver=true)=>env.authenticatedContext(uid,{email,email_verified:ver}).database();
const dono=U('dono','jottap1605@gmail.com'),maria=U('maria','Maria.S@gmail.com'),edi=U('edi','edi@gmail.com'),est=U('est','estranho@gmail.com'),
  dona2=U('dona2','dona@marca.com'),bia=U('bia','bia@marca.com'),nv=U('nv','edi@gmail.com',false),anon=env.unauthenticatedContext().database(),velho=U('velho','velho@gmail.com');
let ok=0,falha=0;
async function t(nome,esp,p){try{await (esp?assertSucceeds(p):assertFails(p));ok++;console.log('ok  ',nome)}catch(e){falha++;console.log('FALHA',nome,e.message)}}
// migração feita pelo administrador (igual ao site)
await t('admin lê /p (por parte), /acesso, /editores antigos',1,Promise.all([get(ref(dono,'p/artx')),get(ref(dono,'acesso')),get(ref(dono,'editores'))]));
await t('admin cria a Santacosta (tudo de uma vez)',1,update(ref(dono),{'alfabetos/santacosta':{nome:'A',json:'{}',png:'data:',empresa:'santacosta'},
  'empresas/santacosta/info':{nome:'SANTACOSTA'},'empresas/santacosta/membros/jottap1605@gmail,com':'dona','empresas/santacosta/membros/maria,s@gmail,com':'membro','empresas/santacosta/membros/edi@gmail,com':'editor',
  'usuarios/jottap1605@gmail,com':'santacosta','usuarios/maria,s@gmail,com':'santacosta','usuarios/edi@gmail,com':'santacosta','empresas/santacosta/p/artx/camiseta':'"velho"','empresasLista/santacosta':{nome:'SANTACOSTA'}}));
await t('admin cria Marca com dona',1,update(ref(dono),{'empresas/marca/info':{nome:'MARCA'},'empresas/marca/membros/dona@marca,com':'dona','usuarios/dona@marca,com':'marca','empresasLista/marca':{nome:'MARCA',dona:'dona@marca,com'}}));
await t('admin lê a lista de empresas',1,get(ref(dono,'empresasLista')));
await t('admin lê outra empresa',1,get(ref(dono,'empresas/marca')));
// membro
await t('maria lê a própria empresa',1,get(ref(maria,'usuarios/maria,s@gmail,com')));
await t('maria lê a Santacosta',1,get(ref(maria,'empresas/santacosta/info')));
await t('maria lê os padrões da Santacosta',1,get(ref(maria,'empresas/santacosta/p')));
await t('maria NÃO lê a Marca',0,get(ref(maria,'empresas/marca/info')));
await t('maria NÃO lê a lista de empresas',0,get(ref(maria,'empresasLista')));
await t('maria NÃO lê usuarios de outra pessoa',0,get(ref(maria,'usuarios/edi@gmail,com')));
await t('maria cria padrão novo',1,set(ref(maria,'empresas/santacosta/p/artx/novo'),'"n"'));
await t('maria NÃO muda padrão existente',0,set(ref(maria,'empresas/santacosta/p/artx/camiseta'),'"m"'));
await t('maria NÃO apaga os padrões',0,remove(ref(maria,'empresas/santacosta/p')));
await t('maria NÃO muda o cadastro',0,set(ref(maria,'empresas/santacosta/info/nome'),'X'));
await t('maria NÃO se promove',0,set(ref(maria,'empresas/santacosta/membros/maria,s@gmail,com'),'dona'));
await t('maria NÃO inclui pessoa',0,update(ref(maria),{'usuarios/x@gmail,com':'santacosta','empresas/santacosta/membros/x@gmail,com':'membro'}));
await t('maria salva o próprio perfil',1,set(ref(maria,'empresas/santacosta/perfis/maria,s@gmail,com'),{nome:'Maria',foto:''}));
await t('maria NÃO muda o perfil de outra',0,set(ref(maria,'empresas/santacosta/perfis/edi@gmail,com'),{nome:'X'}));
await t('maria lê os próprios dados',1,get(ref(maria,'u/maria')));
await t('maria NÃO lê dados de outra pessoa',0,get(ref(maria,'u/dono')));
await t('maria lê o alfabeto',1,get(ref(maria,'alfabetos/santacosta')));
await t('maria NÃO muda o alfabeto',0,set(ref(maria,'alfabetos/santacosta/nome'),'x'));
await t('maria NÃO lê super',0,get(ref(maria,'super')));
await t('maria lê a própria linha de super',1,get(ref(maria,'super/maria,s@gmail,com')));
// editor
await t('editor muda padrão existente',1,update(ref(edi),{'empresas/santacosta/p/artx/camiseta':'"e"','u/edi/meus/artx/camiseta':null}));
await t('editor NÃO muda o cadastro',0,set(ref(edi,'empresas/santacosta/info/nome'),'X'));
// dona de outra empresa
await t('dona2 NÃO lê o alfabeto da Santacosta',0,get(ref(dona2,'alfabetos/santacosta')));
await t('dona2 lê a Marca',1,get(ref(dona2,'empresas/marca/info')));
await t('dona2 muda o cadastro da Marca',1,update(ref(dona2,'empresas/marca/info'),{nome:'MARCA X',lojas:['A']}));
await t('dona2 muda o nome na lista',1,set(ref(dona2,'empresasLista/marca/nome'),'MARCA X'));
await t('dona2 NÃO muda a dona na lista',0,set(ref(dona2,'empresasLista/marca/dona'),'x'));
await t('dona2 NÃO lê a Santacosta',0,get(ref(dona2,'empresas/santacosta')));
await t('dona2 inclui a Bia',1,update(ref(dona2),{'usuarios/bia@marca,com':'marca','empresas/marca/membros/bia@marca,com':'membro'}));
await t('dona2 NÃO pega e-mail da Santacosta',0,update(ref(dona2),{'usuarios/maria,s@gmail,com':'marca','empresas/marca/membros/maria,s@gmail,com':'membro'}));
await t('dona2 NÃO põe pessoa na Santacosta',0,update(ref(dona2),{'usuarios/z@marca,com':'santacosta'}));
await t('dona2 NÃO tira pessoa da Santacosta',0,remove(ref(dona2,'usuarios/maria,s@gmail,com')));
await t('dona2 NÃO se tira de dona',0,set(ref(dona2,'empresas/marca/membros/dona@marca,com'),'membro'));
await t('papel só dona/editor/membro',0,set(ref(dona2,'empresas/marca/membros/bia@marca,com'),'chefe'));
await t('dona2 NÃO cria empresa',0,set(ref(dona2,'empresas/nova/info'),{nome:'N'}));
await t('dona2 NÃO vira super',0,set(ref(dona2,'super/dona@marca,com'),true));
await t('bia lê a Marca',1,get(ref(bia,'empresas/marca/p')));
await t('bia grava os próprios dados',1,set(ref(bia,'u/bia/ls/a'),'1'));
await t('dona2 tira a Bia',1,update(ref(dona2),{'usuarios/bia@marca,com':null,'empresas/marca/membros/bia@marca,com':null}));
await t('bia (tirada) NÃO lê a Marca',0,get(ref(bia,'empresas/marca/p')));
// estranho, não verificado, sem login
await t('estranho NÃO lê empresa',0,get(ref(est,'empresas/santacosta/info')));
await t('estranho lê a própria linha (vazia)',1,get(ref(est,'usuarios/estranho@gmail,com')));
await t('estranho NÃO se põe numa empresa',0,set(ref(est,'usuarios/estranho@gmail,com'),'santacosta'));
await t('estranho NÃO grava dados',0,set(ref(est,'u/est/ls/a'),'1'));
await t('estranho NÃO lê alfabeto',0,get(ref(est,'alfabetos/santacosta')));
await t('não verificado NÃO lê empresa',0,get(ref(nv,'empresas/santacosta/p')));
await t('sem login NÃO lê nada',0,get(ref(anon,'empresas')));
// transição: quem só está no /acesso antigo continua com os próprios dados
await t('pessoa antiga ainda lê os próprios dados',1,get(ref(velho,'u/velho')));
// plano com limite de acessos (v167): cada pessoa ocupa uma vaga; a trava fica no banco
const carla=U('carla','carla@aurora.com'),cris=U('cris','cris@aurora.com');
const PL={tipo:'empresa',acessos:2,vagas:{a1:true,a2:true}};
await t('admin cria Aurora com plano de 2 acessos',1,update(ref(dono),{'empresas/aurora/info':{nome:'AURORA',cadastroPendente:true},'empresas/aurora/plano':PL,
  'empresas/aurora/membros/carla@aurora,com':'dona','empresas/aurora/vaga/carla@aurora,com':'a1','empresas/aurora/slot/a1':'carla@aurora,com','usuarios/carla@aurora,com':'aurora','empresasLista/aurora':{nome:'AURORA',dona:'carla@aurora,com'}}));
await t('carla completa o cadastro',1,update(ref(carla,'empresas/aurora/info'),{nome:'AURORA MODA',razao:'Aurora Ltda',cnpj:'12345678000190',cadastroPendente:null}));
await t('carla inclui a 2ª pessoa (vaga a2)',1,update(ref(carla),{'usuarios/bia@aurora,com':'aurora','empresas/aurora/membros/bia@aurora,com':'membro','empresas/aurora/vaga/bia@aurora,com':'a2','empresas/aurora/slot/a2':'bia@aurora,com'}));
await t('carla NÃO inclui 3ª pessoa sem vaga',0,update(ref(carla),{'usuarios/cris@aurora,com':'aurora','empresas/aurora/membros/cris@aurora,com':'membro'}));
await t('carla NÃO cria vaga a3 fora do plano',0,update(ref(carla),{'usuarios/cris@aurora,com':'aurora','empresas/aurora/membros/cris@aurora,com':'membro','empresas/aurora/vaga/cris@aurora,com':'a3','empresas/aurora/slot/a3':'cris@aurora,com'}));
await t('carla NÃO toma a vaga ocupada da bia',0,update(ref(carla),{'usuarios/cris@aurora,com':'aurora','empresas/aurora/membros/cris@aurora,com':'membro','empresas/aurora/vaga/cris@aurora,com':'a2','empresas/aurora/slot/a2':'cris@aurora,com'}));
await t('carla NÃO solta a vaga da bia sem tirar a bia',0,remove(ref(carla,'empresas/aurora/slot/a2')));
await t('carla NÃO aumenta o plano',0,set(ref(carla,'empresas/aurora/plano'),{tipo:'empresa',acessos:9,vagas:{a1:true,a2:true,a3:true}}));
await t('cris (não incluída) NÃO lê a Aurora',0,get(ref(cris,'empresas/aurora/info')));
await t('carla tira a bia (solta a vaga)',1,update(ref(carla),{'usuarios/bia@aurora,com':null,'empresas/aurora/membros/bia@aurora,com':null,'empresas/aurora/vaga/bia@aurora,com':null,'empresas/aurora/slot/a2':null}));
await t('carla inclui a cris na vaga livre',1,update(ref(carla),{'usuarios/cris@aurora,com':'aurora','empresas/aurora/membros/cris@aurora,com':'membro','empresas/aurora/vaga/cris@aurora,com':'a2','empresas/aurora/slot/a2':'cris@aurora,com'}));
await t('cris lê a Aurora',1,get(ref(cris,'empresas/aurora/info')));
await t('dona2 NÃO mexe nas vagas da Aurora',0,remove(ref(dona2,'empresas/aurora/slot/a2')));
await t('admin aumenta o plano da Aurora',1,set(ref(dono,'empresas/aurora/plano'),{tipo:'empresa3',acessos:3,vagas:{a1:true,a2:true,a3:true}}));
// v171: o trabalho (peças, fichas, mapas) é da empresa
const {serverTimestamp:AGORA}=await import('firebase/database');
const K=e=>e.replace(/\./g,','),T='trabalho/aurora/',rg=(q,v,d='{}')=>({v,q:K(q),t:AGORA(),s:'x',d}),CA='carla@aurora.com',CR='cris@aurora.com';
await t('carla salva peça nova',1,set(ref(carla,T+'pc/p1'),rg(CA,1)));
await t('cris vê a peça da carla',1,get(ref(cris,T+'pc')));
await t('cris muda a peça da carla (versão certa)',1,set(ref(cris,T+'pc/p1'),rg(CR,2)));
await t('carla NÃO salva por cima da versão da cris',0,set(ref(carla,T+'pc/p1'),rg(CA,2)));
await t('NÃO assina com o nome de outra pessoa',0,set(ref(carla,T+'pc/p1'),rg(CR,3)));
await t('NÃO inventa a hora',0,set(ref(carla,T+'pc/p1'),{...rg(CA,3),t:5}));
await t('NÃO apaga sem deixar o registro',0,remove(ref(carla,T+'pc/p1')));
await t('NÃO apaga a lista toda',0,remove(ref(carla,T+'pc')));
await t('carla apaga a peça',1,set(ref(carla,T+'pc/p1'),{v:3,q:K(CA),t:AGORA(),s:'x',x:true}));
await t('ficha e folha juntas',1,update(ref(carla),{[T+'fi/f1']:rg(CA,1),[T+'fh/f1']:{v:1,h:'<div>'}}));
await t('folha NÃO muda sem a ficha',0,set(ref(cris,T+'fh/f1'),{v:2,h:'x'}));
await t('folha NÃO some sem apagar a ficha',0,remove(ref(cris,T+'fh/f1')));
await t('cris apaga a ficha e a folha',1,update(ref(cris),{[T+'fi/f1']:{v:2,q:K(CR),t:AGORA(),s:'x',x:true},[T+'fh/f1']:null}));
await t('foto da ficha entra uma vez',1,set(ref(cris,T+'ft/abc'),'data:'));
await t('foto da ficha NÃO é trocada',0,set(ref(carla,T+'ft/abc'),'data:2'));
await t('mapa novo',1,set(ref(cris,T+'ma/m1'),rg(CR,1)));
await t('outra empresa NÃO vê o trabalho',0,get(ref(dona2,T+'pc')));
await t('outra empresa NÃO grava',0,set(ref(dona2,T+'pc/z'),rg('dona@marca.com',1)));
await t('administrador NÃO vê o trabalho de outra empresa',0,get(ref(dono,T+'pc')));
await t('administrador vê o da própria empresa',1,get(ref(dono,'trabalho/santacosta/pc')));
await t('estranho NÃO vê o trabalho',0,get(ref(est,T+'pc')));
await t('sem login NÃO vê o trabalho',0,get(ref(anon,T+'pc')));
// quem "usa o sistema" cria padrão e continua mudando o que criou, mas não o dos outros
const E='empresas/aurora/p/';
await t('cris cria mockup e assina',1,update(ref(cris),{[E+'artx/dela']:'"1"','trabalho/aurora/au/artx/dela':K(CR)}));
await t('cris muda o mockup que criou',1,set(ref(cris,E+'artx/dela'),'"2"'));
await t('carla cria padrão do modelo',1,set(ref(carla,E+'padroes/x'),'"1"'));
await t('cris NÃO muda o padrão da carla',0,set(ref(cris,E+'padroes/x'),'"2"'));
await t('cris NÃO assina o padrão da carla',0,set(ref(cris,'trabalho/aurora/au/padroes/x'),K(CR)));
await t('carla muda o mockup da cris',1,set(ref(carla,E+'artx/dela'),'"3"'));
await t('carla marca como apagado',1,set(ref(carla,E+'padroes/x'),'{"__x":1}'));
await t('cris recria o que foi apagado',1,set(ref(cris,E+'padroes/x'),'"3"'));
await t('carla tira a cris',1,update(ref(carla),{'usuarios/cris@aurora,com':null,'empresas/aurora/membros/cris@aurora,com':null,'empresas/aurora/vaga/cris@aurora,com':null,'empresas/aurora/slot/a2':null}));
await t('cris (tirada) NÃO vê mais o trabalho',0,get(ref(cris,T+'pc')));
await t('cris (tirada) NÃO grava',0,set(ref(cris,T+'pc/p9'),rg(CR,1)));
await t('o trabalho da cris continua na empresa',1,get(ref(carla,T+'ma/m1')).then(s=>{if(!s.exists())throw new Error('sumiu')}));
console.log(`\n${ok} ok, ${falha} falhas`);await env.cleanup();process.exit(falha?1:0);
