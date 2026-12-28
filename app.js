/* Jotta's Aline — o site (telas, desenho das peças, ficha, mapa, pedido, biblioteca).
   Carregado pelo nuvem.js depois do login (abrirSite). v149: antes ficava dentro do index.html. */
{
// ---------- dados fixos ----------
const ART={
 'camiseta-unissex':{nome:'CAMISETA UNISSEX',esc:9.6,
   fr:{cx:355,gola:262,ombro:152,lado:578,barra:900},co:{cx:352,gola:180},
   ancoras:[[500,170],[300,215],[60,455],[250,900]],
   lugares:{frente:{'Peito (centro)':[355,330],'Manga direita de quem veste':[80,385],'Manga esquerda de quem veste':[635,385],'Barra (centro)':[355,820]},
            costas:{'Costas (meio)':[352,430],'Costas (baixo)':[352,760],'Manga esquerda de quem veste':[70,385],'Manga direita de quem veste':[635,385]}},
   frontal:11,mini:[21,23,25],nuca:2,costas:4,
   costura:'TAPE DE OMBRO A OMBRO\nGOLA RIBANA 1X1 COM 1,2cm PRONTA COM ARREMATE E PESPONTO 1 AGULHA NA COBERTURA\nBAINHA EM ANEL 2CM PESPONTO 2 AGULHAS (MANGA)\nBAINHA EM ANEL 2CM PESPONTO 2 AGULHAS (BARRA)'},
 'vestido-manga':{nome:'VESTIDO COM MANGA',largMax:22,esc:9.6,
   fr:{cx:260,gola:232,ombro:97,lado:458,barra:858},co:{cx:263,gola:125},
   ancoras:[[380,120],[200,235],[40,300],[220,880]],
   lugares:{frente:{'Peito (centro)':[260,330],'Manga direita de quem veste':[45,255],'Manga esquerda de quem veste':[485,255],'Barra (centro)':[260,780]},
            costas:{'Costas (meio)':[263,420],'Costas (baixo)':[263,760],'Manga esquerda de quem veste':[50,255],'Manga direita de quem veste':[485,255]}},
   frontal:6,mini:[20,21,22],nuca:2,costas:4,costura:''},
 'camiseta-over':{nome:'CAMISETA OVERSIZED',esc:10.8,fr:{cx:360,gola:178,ombro:110,lado:690,barra:925},co:{cx:345,gola:118},frontal:11,mini:[21,23,25],nuca:2,costas:4,costura:'',conferir:1},
 'manga-longa':{nome:'CAMISETA MANGA LONGA',esc:7.3,fr:{cx:233,gola:47,ombro:15,lado:392,barra:535},co:{cx:223,gola:27},frontal:11,mini:[21,23,25],nuca:2,costas:4,costura:''},
 'slim-gola-v':{nome:'CAMISETA SLIM GOLA V',largMax:22,esc:11.5,fr:{cx:345,gola:262,ombro:175,lado:588,barra:925},co:null,frontal:9,mini:[20,21,22],nuca:2,costas:4,costura:'',conferir:1},
 'lycra-manga-longa':{nome:'LYCRA MANGA LONGA',esc:12,fr:null,co:{cx:365,gola:32},frontal:11,mini:[21,23,25],nuca:2,costas:4,costura:'',conferir:1},
 'cropped-manga':{nome:'CROPPED COM MANGA',largMax:22,ajY:6,esc:13.5,fr:{cx:540,gola:300,ombro:255,lado:860,barra:915},co:{cx:500,gola:258},frontal:9,mini:[20,21,22],nuca:2,costas:4,costura:''},
 'cropped-afio':{nome:'CROPPED REGATA A FIO',largMax:20,ajY:3,esc:14,fr:{cx:325,gola:430,ombro:255,lado:612,barra:915},co:{cx:325,gola:292},frontal:5,mini:[20,21,22],nuca:2,costas:4,costura:'DECOTE FRENTE E COSTAS COM ACABAMENTO A FIO PESPONTO/GALONEIRA 2 AG\nCAVA ACABAMENTO A FIO PESPONTO GALONEIRA 2 AG\nBARRA ACABAMENTO A FIO PESPONTO/GALONEIRA 2 AG'},
 'regata-friso':{nome:'REGATA MASCULINA COM FRISO',esc:13,fr:{cx:335,gola:187,ombro:10,lado:640,barra:930},co:{cx:320,gola:42},frontal:9,mini:[21,23,25],nuca:2,costas:4,costura:''},
 'regata-machao':{nome:'REGATA MACHÃO A FIO',esc:12,fr:{cx:330,gola:107,ombro:10,lado:628,barra:928},co:{cx:330,gola:27},frontal:9,mini:[21,23,25],nuca:2,costas:4,ancoras:[[330,55],[28,330],[330,915]],costura:'GOLA RIBANA 1X1 COM 1,2cm PRONTA COM ARREMATE E PESPONTO 1 AGULHA NA COBERTURA\nCAVA ACABAMENTO A FIO PESPONTO GALONEIRA 2 AG\nBARRA ACABAMENTO A FIO PESPONTO/GALONEIRA 2 AG'},
 'regata-ribana':{nome:'REGATA RIBANA',largMax:20,esc:12,fr:{cx:270,gola:317,ombro:10,lado:540,barra:925},co:{cx:270,gola:97},frontal:5,mini:[17,17,17],nuca:2,costas:4,costura:'',conferir:1},
 'cropped-ribana':{nome:'CROPPED REGATA RIBANA',largMax:18,esc:17,fr:{cx:308,gola:352,ombro:12,lado:598,barra:735},co:{cx:290,gola:117},frontal:5,mini:[17,17,17],nuca:2,costas:4,costura:'',conferir:1}
};
// lugares das estampas extras para artigos sem lista própria
for(const a of Object.values(ART)){if(a.lugares)continue;const e=a.esc,F=a.fr,C=a.co,w=F?F.lado-F.cx:20*e;a.lugares={frente:{},costas:{}};
  if(F)a.lugares.frente={'Peito (centro)':[F.cx,F.gola+10*e],'Manga direita de quem veste':[F.cx-w-4*e,F.ombro+10*e],'Manga esquerda de quem veste':[F.cx+w+4*e,F.ombro+10*e],'Barra (centro)':[F.cx,F.barra-8*e]};
  if(C)a.lugares.costas={'Costas (meio)':[C.cx,C.gola+22*e],'Costas (baixo)':[C.cx,C.gola+40*e],'Manga esquerda de quem veste':[C.cx-w-4*e,C.gola+12*e],'Manga direita de quem veste':[C.cx+w+4*e,C.gola+12*e]};}
function lugaresDe(a){const e=a.esc,F=a.fr,C=a.co,w=F?F.lado-F.cx:20*e;a.lugares={frente:{},costas:{}};
  if(F)a.lugares.frente={'Peito (centro)':[F.cx,F.gola+10*e],'Manga direita de quem veste':[F.cx-w-4*e,F.ombro+10*e],'Manga esquerda de quem veste':[F.cx+w+4*e,F.ombro+10*e],'Barra (centro)':[F.cx,F.barra-8*e]};
  if(C)a.lugares.costas={'Costas (meio)':[C.cx,C.gola+22*e],'Costas (baixo)':[C.cx,C.gola+40*e],'Manga esquerda de quem veste':[C.cx-w-4*e,C.gola+12*e],'Manga direita de quem veste':[C.cx+w+4*e,C.gola+12*e]};}
let ARTX=(()=>{try{return JSON.parse(localStorage.getItem('al_artx'))||{}}catch(e){return {}}})(); // mockups mudados ou novos
const ART0=JSON.parse(JSON.stringify(ART));
function aplicarArtx(){window.verDesenho=(window.verDesenho||0)+1;for(const k in ARTX){const x=ARTX[k];if(x.apagado){delete ART[k];continue}
  const a=ART[k]||(ART[k]={nome:k.toUpperCase(),esc:10,fr:null,co:null,frontal:9,mini:[20,21,22],nuca:2,costas:4,costura:'',novo:1});
  for(const c of['nome','frontal','nuca','largMax','costura','esc','miniDx','carCos','carX','golaM'])if(x[c]!=null&&x[c]!=='')a[c]=x[c];
  if(x.geoFr){a.fr=x.geoFr;delete a.ancoras}if(x.geoCo)a.co=x.geoCo;if(x.geoFr||x.geoCo||a.novo)lugaresDe(a);
  a.tam=x.tam||null;a.sem=x.sem&&x.sem.length?(x.sem.includes('fr')&&!x.semMini&&!x.sem.includes('mini')?[...x.sem,'mini']:x.sem):null;a.rot=x.rot||null;a.novas=x.novas&&x.novas.length?x.novas:null;
  if(a.novas){a.lugares=a.lugares||{frente:{},costas:{}};for(const v of a.novas)(a.lugares[v.lado]=a.lugares[v.lado]||{})[v.n]=[v.x,v.y]}}
  /* "usar notas de costura padrão": o artigo segue as notas da CAMISETA UNISSEX */
  const pad=ART['camiseta-unissex']&&ART['camiseta-unissex'].costura;for(const k in ARTX){const x=ARTX[k],a=ART[k];if(!a||x.apagado||k==='camiseta-unissex')continue;if(x.costPad&&pad!=null)a.costura=pad;else if(x.costura==null||x.costura==='')a.costura=ART0[k]?ART0[k].costura:(a.costura||'')}}
aplicarArtx();
/* v149: SOFTWARE POR EMPRESA. Estampas, escritas prontas, lojas da grade, cartela de tingimento, logo e tipografia são da empresa e vêm da nuvem
   (window.EMPRESA, montado pelo login). No código ficam só as medidas e os mockups de base. */
const EMP=window.EMPRESA||{id:'',nome:'',lojas:[],prontos:[],ting:[],pad:{}};
const PADE=EMP.pad||{};
const EST={};
/* lugar de referência (só para medir e posicionar quando a empresa ainda não tem estampa padrão): nunca aparece nas listas nem na ficha */
const REF_EST={'_ref-fr':{nome:'ESTAMPA',w:9,h:2.2,ref:1},'_ref-co':{nome:'ESTAMPA',w:8.1,h:2.1,vis:2.5,larg0:4.5,ref:1},'_ref-bar':{nome:'ESTAMPA',w:3,h:3.77,vis:3,larg0:1,ref:1},'_ref-car':{nome:'CARIMBO',w:10.01,h:8.43,car:1,ref:1}};
/* estampa padrão da empresa para cada lugar (frente, costas, barra, carimbo); sem padrão = vazio */
const padEst=l=>String(PADE[l]||'');
/* para medir/posicionar (Onde ficam as estampas): a padrão da empresa ou o lugar de referência */
const refEst=l=>{const k=padEst(l);return k&&(EST[k]||k.startsWith('txt:'))?k:'_ref-'+(l==='barra'?'bar':l==='carimbo'?'car':l)};
const PRONTOS=(EMP.prontos||[]).map(t=>String(t).toLowerCase()); // escritas prontas com o alfabeto (da empresa)
let INFO=(()=>{try{return JSON.parse(localStorage.getItem('al_estinfo'))||{}}catch(e){return {}}})(); // dados de cada estampa: {nome,loc,tipo,larg,cor,ref,cli,obs}
const nomeEst=k=>String((INFO[k]&&INFO[k].nome)||(k.startsWith('txt:')?k.slice(4):(EST[k]?EST[k].nome:k))).replace(/\s*\((?:ALFABETO|[\d,.\s×xX]+CM)\)\s*$/i,'').toUpperCase();
const rotuloEst=k=>{const E=EST[k],I=INFO[k]||{};const t=I.larg?String(I.larg).replace('.',',')+' CM':(E?String(E.up?E.w:(Math.round(E.w*2)/2||E.w)).replace('.',',')+' CM':'');return nomeEst(k)+(k.startsWith('txt:')?' (ALFABETO)':'')+(t?' · '+t:'')};
const GRADE=['PP','P','M','G','2G','3G','4G'], LOJAS=(EMP.lojas||[]).map(l=>String(l).toUpperCase()).filter(Boolean);
const TING0=(EMP.ting||[]).filter(c=>c&&c[0]);if(!TING0.length)TING0.push(['BRANCO','#ffffff'],['PRETO','#1c1c1c']); // cartela de tingimento da empresa (ponto de partida; depois ele muda em Cores)
const CAR_COR='GREY 3C'; /* carimbo interno: sempre GREY 3C, a não ser que ele mude na mão em "Cor só deste carimbo" (carimboCorMao) */
const corCar=p=>p&&p.carimboCorMao&&p.carimboCor?p.carimboCor:CAR_COR;
const PANT0=[['BRANCO','#ffffff'],['PRETO','#111111'],['OFF WHITE','#efe0c6'],['AZUL 631U','#2bb3d9'],['GREY 3C','#c8c9c7']];
const CARTELA=(EMP.cartela||[]).map(String); // nomes da cartela de cores da empresa (sugestões ao criar cor)

// ---------- guardar no aparelho ----------
const ler=(k,d)=>{try{const v=localStorage.getItem('al_'+k);return v?JSON.parse(v):d}catch(e){return d}};
const gravar=(k,v)=>{try{localStorage.setItem('al_'+k,JSON.stringify(v));try{undoHook(k)}catch(e){console.warn(e)}const s=document.getElementById('salvo');if(s){s.classList.add('on');clearTimeout(gravar.t);gravar.t=setTimeout(()=>s.classList.remove('on'),1600)}}catch(e){toast('Não foi possível salvar neste aparelho')}};
let cores=ler('cores2',null);
if(!cores){const velhas=ler('cores',null);cores={ting:TING0.map(([n,h])=>({n,h})),pant:PANT0.map(([n,h])=>({n,h}))};
  if(velhas){for(const c of velhas.pant||[]){const n=c.n.toUpperCase();if(!cores.pant.some(x=>x.n===n))cores.pant.push({n,h:c.h})}}
  try{localStorage.setItem('al_cores2',JSON.stringify(cores))}catch(e){console.error(e);avisoErro('Não foi possível salvar as cores neste aparelho.')}}
let LIN=ler('linhas',{});if(!ler('linMig2',0)){for(const a in LIN){const o=LIN[a];for(const k in o){const v=o[k];if(/^b/.test(k)&&Array.isArray(v)&&v[0]>=790&&v[0]<=1040&&v[1]>=255&&v[1]<=600)o[k]=[v[0]+60,v[1]+13]}}gravar('linhas',LIN);gravar('linMig2',1)}
let CAR=ler('carPadrao',{dist:2,larg:''}); // pontas das linhas da ficha por artigo
/* v95: PADRÃO POR MODELO + ESTAMPA. Cada modelo de peça guarda o lugar e o tamanho de cada estampa (frente, costas, barra,
   carimbo, estampas extras). Ao trocar de modelo (ou de estampa), a peça recebe o padrão daquele modelo, sem mexer em nenhum
   outro modelo, no mockup nem na Biblioteca. Guardado à parte (padroes), só muda quando ele aperta "Padronizar". */
let PAD=ler('padroes',{});
const miniOuFr=p=>String(p.fr&&p.fr.pos).startsWith('mini')?'mini':'frontal';
function padChaves(p){const k={};if(p.fr&&p.fr.est)k.fr=`${p.artigo}|fr|${miniOuFr(p)}|${p.fr.est}`;if(p.co&&p.co.est)k.co=`${p.artigo}|co|${p.co.pos}|${p.co.est}`;if(p.barra)k.barra=`${p.artigo}|barra|${p.barra}`;if(p.carimbo)k.car=`${p.artigo}|car|${p.carimbo}`;return k}
const padX=(p,x)=>x&&x.est&&x.onde&&x.lado?`${p.artigo}|x|${x.lado}|${x.onde}|${x.est}`:null;
/* reset=true (troca de modelo): o LUGAR sem padrão volta ao início do modelo; o TAMANHO sem padrão fica como ele ajustou (v118) */
/* v113: o LUGAR é padrão do artigo (chave com * no fim), vale para qualquer estampa; o TAMANHO continua sendo de cada estampa.
   Padrões antigos (por estampa): o lugar vem do da própria estampa, senão do da BRAVA, senão de qualquer um do mesmo lugar. */
const estrela=k=>k.replace(/\|[^|]*$/,'|*');
function lugarPad(k){if(!k)return null;const s=estrela(k);if(PAD[s])return PAD[s];if(PAD[k])return PAD[k];const pre=s.slice(0,-1),ks=Object.keys(PAD).filter(c=>c.startsWith(pre)&&PAD[c]);return PAD[ks.find(c=>/brava/i.test(c))||ks[0]]||null}
/* v169: o TAMANHO também é do modelo. "Padronizar modelo" guarda a caixa (largura e altura no desenho, em cm) de cada lugar;
   qualquer estampa posta nesse lugar entra proporcional, com a mesma área da caixa e nunca mais larga que ela. Padrões antigos sem caixa: a caixa vem da estampa
   com que o modelo foi padronizado (a que tem o mesmo número que o padrão do modelo). Sem padrão do modelo, vale o da estampa, como antes. */
const PAPEL_PAD={fr:['frente','frente'],co:['costas','costas'],barra:['frente','barra']};
function medirPad(p,onde,est,vz,larg){const A=ART[p.artigo];if(!A||!EST[est]&&!String(est).startsWith('txt:'))return null;let q;
  if(onde==='fr')q={...p,fr:{...p.fr,est,vz,larg}};else if(onde==='co')q={...p,co:{...p.co,est,vz,larg}};else q={...p,barra:est,barraVz:vz,barraLarg:larg};
  const [lado,papel]=PAPEL_PAD[onde];try{const e=posicoes(q,lado).find(z=>z.papel===papel);return e&&e.w>0&&e.h>0?[e.w/A.esc,e.h/A.esc]:null}catch(er){return null}}
function caixaPad(p,onde,k){const sk=estrela(k),S=PAD[sk];if(!S)return null;if(S.bw>0&&S.bh>0)return [S.bw,S.bh];
  const pre=sk.slice(0,-1),src=Object.keys(PAD).find(c=>c!==sk&&c.startsWith(pre)&&PAD[c]&&+PAD[c].vz===+S.vz&&String(PAD[c].dist??PAD[c].dy)===String(S.dist??S.dy)&&(PAD[c].larg||'')===(S.larg||''));
  if(!src)return null;return medirPad(p,onde,src.slice(pre.length),+S.vz||1,S.larg||'')}
function tamModelo(p,onde,k){const cx=caixaPad(p,onde,k);if(!cx)return null;const est=k.split('|').pop(),m=medirPad(p,onde,est,1,'');if(!m)return null;
  return {vz:Math.round(Math.min(Math.sqrt(cx[0]*cx[1]/(m[0]*m[1])),cx[0]/m[0])*1000)/1000,larg:''}} /* mesma área da caixa, nunca mais larga que ela (arte da mesma proporção fica idêntica) */
function aplicarPadroes(p,reset,quais,so){if(!p||!ART[p.artigo])return;const q=quais||['fr','co','barra','car','x'],K=padChaves(p);
  const vale=k=>!so||so.has(k)||so.has(estrela(k)),tam=k=>{if(so&&!so.has(k)&&!so.has(estrela(k)))return null;const o=k.split('|')[1],onde=o==='fr'?'fr':o==='co'?'co':o==='barra'?'barra':null;return (onde&&tamModelo(p,onde,k))||((!so||so.has(k))?PAD[k]:null)},L=k=>k&&vale(k)?lugarPad(k):null;let d,t;
  if(q.includes('fr')&&p.fr&&K.fr){if(d=L(K.fr)){p.fr.dist=d.dist;p.fr.dx=d.dx}if(t=tam(K.fr)){p.fr.vz=t.vz;p.fr.larg=t.larg||''}else if(!so&&!reset){p.fr.vz=1;p.fr.larg=''}}
  if(q.includes('co')&&p.co){if(K.co&&(d=L(K.co))){p.co.dist=d.dist;p.co.dx=d.dx}if(K.co&&(t=tam(K.co))){p.co.vz=t.vz;p.co.larg=t.larg||''}else if(!so&&!reset){p.co.vz=1;p.co.larg=''}}
  if(q.includes('barra')){if(K.barra&&(d=L(K.barra)))p.barraDy=d.dy;else if(reset)p.barraDy=undefined;if(K.barra&&(t=tam(K.barra))){p.barraVz=t.vz;p.barraLarg=t.larg||''}else if(!so&&!reset){p.barraVz=undefined;p.barraLarg=''}}
  if(q.includes('car')&&K.car&&(d=L(K.car))){CAR={dist:d.dist,larg:d.larg};gravar('carPadrao',CAR)}
  if(q.includes('x'))for(const x of p.extras||[]){const k=padX(p,x);if(!k||!vale(k)){if(reset&&!so){x.dx=0;x.dy=0}continue}
    if(d=lugarPad(k)){x.dx=d.dx;x.dy=d.dy}else if(reset){x.dx=0;x.dy=0}if(t=tam(k)){x.vz=t.vz;x.larg=t.larg||''}else if(!so&&!reset){x.vz=1;x.larg=''}}}
function padronizarDe(p){const K=padChaves(p),r=[];r.chaves=new Set();
  if(K.fr){PAD[K.fr]={dist:p.fr.dist,vz:+p.fr.vz||1,dx:+p.fr.dx||0,larg:p.fr.larg||''};r.push('frente')}
  if(K.co){PAD[K.co]={dist:p.co.dist,vz:+p.co.vz||1,dx:+p.co.dx||0,larg:p.co.larg||''};r.push('costas')}
  if(K.barra){PAD[K.barra]={vz:+p.barraVz||1,dy:+p.barraDy||0,larg:p.barraLarg||''};r.push('barra')}
  if(K.car){PAD[K.car]={dist:CAR.dist,larg:CAR.larg};r.push('carimbo')}
  for(const x of p.extras||[]){const k=padX(p,x);if(k){PAD[k]={dx:+x.dx||0,dy:+x.dy||0,vz:+x.vz||1,larg:x.larg||''};r.push('estampa extra')}}
  for(const k of Object.values(K))r.chaves.add(k);for(const x of p.extras||[]){const k=padX(p,x);if(k)r.chaves.add(k)}
  for(const k of[...r.chaves]){const s=estrela(k);PAD[s]={...PAD[k]};r.chaves.add(s)} /* v113: o lugar vale para o artigo inteiro */
  for(const [onde,k] of [['fr',K.fr],['co',K.co],['barra',K.barra]]){if(!k)continue;const pk=PAD[k],m=medirPad(p,onde,k.split('|').pop(),pk.vz,pk.larg);
    if(m){PAD[estrela(k)].bw=Math.round(m[0]*100)/100;PAD[estrela(k)].bh=Math.round(m[1]*100)/100}} /* v169: a caixa do modelo (tamanho no desenho) */
  gravar('padroes',PAD);return r}
/* peças salvas do mesmo modelo com as mesmas estampas acompanham o padrão (pedido dele em 04/12) */
function pecasAfetadas(p,chaves){const K=chaves;return pecas.filter(q=>q.id!==p.id&&q.artigo===p.artigo&&!q.rascunho&&(()=>{const kq=padChaves(q);return Object.entries(kq).some(([r,k])=>r!=='car'&&(K.has(k)||K.has(estrela(k))))||(q.extras||[]).some(x=>{const k=padX(q,x);return k&&(K.has(k)||K.has(estrela(k)))})})())}
/* v171: item da empresa que já existe só muda com quem pode (responsável, quem muda os padrões ou quem criou) */
const podeMudar=(k,id)=>!(window.NUVEM&&NUVEM.on)||NUVEM.pode(k,id);
const AV_TRAVA='Só o responsável ou quem muda os padrões pode alterar este item.';
/* trava um formulário: os campos aparecem, mas não mudam */
function travarForm(form,trava,salvo){form.querySelectorAll('input,select,textarea,button').forEach(e=>{if(e.matches('[value="cancel"],[data-fechar]'))return;if(trava){if(!e.disabled){e.disabled=true;e.dataset.trava=1}}else if(e.dataset.trava){e.disabled=false;delete e.dataset.trava}});
  form.querySelectorAll('.btn:has(input[type=file]),button:not([value="cancel"]):not([data-fechar])').forEach(l=>{if(trava){if(l.style.display!=='none'){l.style.display='none';l.dataset.some=1}}else if(l.dataset.some){l.style.display='';delete l.dataset.some}});
  let a=form.querySelector('.av-trava');if(trava&&!a){a=document.createElement('p');a.className='aviso av-trava';a.textContent=AV_TRAVA;const b=form.querySelector(':scope > .botoes:last-of-type');if(b)b.before(a);else form.prepend(a)}else if(!trava&&a)a.remove()}
let pecas=ler('pecas',[]), mapa=ler('mapa',{nome:'',texto:'',lado:'frente',itens:[]});
/* notas de costura do mockup: peça ainda não salva e sem edição própria acompanha o que está no mockup */
function sincCost(p){if(!p||!p.artigo||!ART[p.artigo])return;if(pecas.some(q=>q.id===p.id&&!q.rascunho))return;
  const c=ART[p.artigo].costura||'';if(p.costuraBase===undefined){if(!(p.costura||'').trim()&&c){p.costura=c;p.costuraBase=c}return}
  if(p.costura===p.costuraBase&&c!==p.costuraBase){p.costura=c;p.costuraBase=c}}
function trocaLoja(p){if(!p||!p.grade)return false;let m=false;for(const k of Object.keys(p.grade))if(k.startsWith('BALNEÁRIO|')){const n='ITAMIRIM|'+k.slice(10);if(p.grade[n]==null)p.grade[n]=p.grade[k];delete p.grade[k];m=true}return m}

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(t){const e=$('#toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.opacity=0,2200)}

// ---------- imagens ----------
const IMG={};
let UPS=ler('ups',[]); /* estampas e carimbos que ele sobe: {k,nome,w,h,src,car}. Só os dados pequenos ficam no espaço pequeno; a imagem (src) fica no espaço grande (imgs) */
function guardarUPS(){try{localStorage.setItem('al_ups',JSON.stringify(UPS.map(u=>{const {src,semIdb,...r}=u;if(semIdb)return {...r,src};r.idb=1;return r})));return true}catch(e){console.error(e);avisoErro('Não foi possível salvar a estampa neste aparelho por falta de espaço. Ela pode desaparecer ao recarregar a página.');return false}}
function guardarUpImg(u){return IDB.put('imgs',{id:'estampa-'+u.k,src:u.src})}
async function carregarUPS(){
  let migrou=false;
  for(const u of UPS){
    try{
      const j=await IDB.get('imgs','estampa-'+u.k);
      if(u.src){
        /* estampa de antes: a imagem passa do espaço pequeno para o grande (só tira do pequeno depois de guardar no grande) */
        if(!j||!j.src)await guardarUpImg(u);
        migrou=true
      }else u.src=(j&&j.src)||''
    }catch(e){if(u.src)u.semIdb=1}
  }
  if(migrou){try{guardarUPS()}catch(e){console.error(e);avisoErro('Não foi possível salvar a estampa neste aparelho.')}}
  await semearEstampas();
}
/* v149: estampas de partida da empresa (v151: a imagem vem do endereço src guardado na nuvem, nada no código): entram como estampas da empresa,
   com a mesma chave e o mesmo tamanho de antes (peças e fichas antigas continuam iguais). Depois disso ficam só na nuvem. */
async function semearEstampas(){const S=EMP.semear;if(!S||!S.est)return;let n=0;
  for(const k in S.est){if(UPS.some(u=>u.k===k))continue;const e=S.est[k];if(!e.src)continue;try{const r=await fetch(e.src);if(!r.ok)continue;const b=await r.blob();
    const src=await new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result);f.readAsDataURL(b)});
    const u={k,nome:e.nome,w:e.w,h:e.h,src,car:e.car?1:0,base:1};if(e.vis)u.vis=e.vis;if(e.larg0)u.larg0=e.larg0;UPS.push(u);await guardarUpImg(u);n++}catch(er){console.error('semear',k,er)}}
  if(n){guardarUPS();mapearUPS();semearEstampas.n=n}}
/* v151: fichas antigas mostravam o logo da Santacosta de um arquivo do site; agora o logo vem da empresa (a ficha guardada não muda) */
function logoAntigo(h){return EMP.logo?String(h).replace(/arquivos\/estampas\/sereia\.png(\?v=\d+)?/g,EMP.logo):h}
/* estampa da empresa (base:1) mantém o arredondamento e o tamanho de desenho de antes (vis, larg0); estampa que ele sobe (up) usa a medida exata */
function mapearUPS(){UPS.forEach(u=>{EST[u.k]={...(EST[u.k]||{}),nome:u.nome,w:u.w,h:u.h,car:u.car,up:u.base?0:1,knock:u.knock,vis:u.vis,larg0:u.larg0}})}
Object.assign(EST,REF_EST);mapearUPS();
function carregar(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
async function preparar(){
  const lista=[];
  /* lado que o artigo não tem (fr/co = null): não busca arquivo que não existe */
  for(const a in ART)for(const s of['frente','costas'])for(const t of['peca','cabide']){if(ART[a].novo||(s==='frente'?ART[a].fr:ART[a].co)===null){IMG[`${a}-${s}-${t}`]=null;continue} /* mockup criado no site (novo): a foto vem do aparelho, não existe arquivo na pasta base (antes: 4 buscas com erro por mockup a cada abertura) */lista.push([`${a}-${s}-${t}`,`arquivos/base/${a}-${s}-${t}.png`])}
  await carregarUPS();
  for(const e in REF_EST)IMG['e-'+e]=quadroRef(EST[e]);
  for(const u of UPS)lista.push(['e-'+u.k,u.src||'data:,']);
  for(const k in ARTX)for(const l of['frente','costas']){const src=(ARTX[k].img||{})[l];if(src){lista.push([`${k}-${l}-peca`,src]);if(ARTX[k].semCabide||ART[k]&&ART[k].novo)IMG[`${k}-${l}-cabide`]=null}}
  await Promise.all(lista.map(async([k,src])=>IMG[k]=await carregar(src.startsWith('data:')?src:src+'?v='+VERSAO)));
  for(const k in ARTX)if((ARTX[k].img||{}).frente||(ARTX[k].img||{}).costas)for(const l of['frente','costas'])if((ARTX[k].img||{})[l])IMG[`${k}-${l}-cabide`]=null;
  /* mockups criados no site: foto e cabide ficam no banco do aparelho.
     v85 (03/12): saíram os consertos que rodavam ao abrir (geoV2, geoV3, v52, rep80 da v81, consertarGeo). Conferido nos dados
     dele (nuvem, 03/12): nenhum mockup precisava mais deles. E o v52 relia a foto com peito 50 a cada mockup novo criado
     com as linhas conferidas, mudando a escala sozinho ao abrir (a mesma família de erro da v78). A leitura da foto agora
     acontece só ao criar/trocar a foto e no "Ajustar onde ficam as estampas". */
  for(const k in ARTX){const z=ARTX[k].idb||{};for(const l of['frente','costas'])if(z[l]){try{const p=await IDB.get('imgs',`${k}-${l}-peca`);
      const c=z[l+'Cab']?await IDB.get('imgs',`${k}-${l}-cabide`):null;IMG[`${k}-${l}-cabide`]=c?await carregar(c.src):null;
      if(p){let im=await carregar(p.src);const cv=consertarFundo(im,IMG[`${k}-${l}-cabide`],k,l);if(cv){cv.c.fk=claridade(cv.c);im=cv.c;if(cv.cb)IMG[`${k}-${l}-cabide`]=cv.cb}IMG[`${k}-${l}-peca`]=im}}catch(e){console.error(e)}}}
  ALF=await carregarAlfabeto();
  for(const k in IMG)if(k.endsWith('-peca')&&IMG[k])IMG[k].fk=claridade(IMG[k]);
}

/* v89: relevo = a luz e sombra da própria foto (dobras, costuras, tecido), em cinza, para pôr por cima da cor com "luz suave" */
function relevo(img){if(img._rel!==undefined)return img._rel;const W=img.naturalWidth||img.width,H=img.naturalHeight||img.height,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(img,0,0);
  const im=x.getImageData(0,0,W,H),d=im.data,L=[];for(let i=0;i<d.length;i+=16)if(d[i+3]>200)L.push((d[i]+d[i+1]+d[i+2])/3);if(L.length<50)return img._rel=null;
  L.sort((a,b)=>a-b);const q=f=>L[Math.floor(L.length*f)],med=q(.5),g=Math.min(4,Math.max(1,REL_SP/Math.max(8,q(.9)-q(.1))));
  for(let i=0;i<d.length;i+=4){const v=128+((d[i]+d[i+1]+d[i+2])/3-med)*g;d[i]=d[i+1]=d[i+2]=v<0?0:v>255?255:v}x.putImageData(im,0,0);return img._rel=c}
var REL_SP=60,REL_A=.85;
function claridade(img){ // quanto clarear a foto branca para a cor de tingimento sair fiel
  const c=document.createElement('canvas'),w=c.width=80,h=c.height=Math.round(80*img.height/img.width);const x=c.getContext('2d');x.drawImage(img,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data,L=[];for(let i=0;i<d.length;i+=4)if(d[i+3]>200)L.push((d[i]+d[i+1]+d[i+2])/3);
  if(!L.length)return 1;L.sort((a,b)=>a-b);const med=L[Math.floor(L.length*.6)];return Math.min(1.35,Math.max(1,250/med))}
// ---------- estado da peça ----------
/* tingimento da peça nova: o padrão da empresa (pelo nome ou pelo código, ex.: 1405P), senão o primeiro da cartela */
function tingPadrao(){const L=typeof cores!=='undefined'?cores.ting:[],t=String(PADE.ting||''),cod=(t.match(/\d{3,}P?/)||[])[0];
  return ((t&&L.find(c=>c.n===t))||(cod&&L.find(c=>c.n.includes(cod)))||{n:t||(L[0]||{}).n||'BRANCO'}).n}
function novaPeca(){
  const q={id:'p'+Date.now(),artigo:'camiseta-unissex',ting:tingPadrao(),
    fr:{est:padEst('fr'),pos:'frontal',cor:'BRANCO',dist:ART['camiseta-unissex'].frontal},co:{est:padEst('co'),pos:'nuca',cor:'BRANCO',dist:ART['camiseta-unissex'].nuca},
    barra:padEst('barra'),barraCor:'BRANCO',barraTipo:'ESTAMPA',carimbo:padEst('carimbo'),carimboCor:'GREY 3C',extras:[],
    ref:'',pedido:'',colecao:PADE.colecao||'',nome:'',obs:'',grade:{},costura:ART['camiseta-unissex'].costura};
  aplicarPadroes(q,false);return q; /* v95: já nasce com o padrão do modelo + estampa */
}
let P=ler('atual',null)||novaPeca();
/* v116: PEDIDO É UMA COISA, PEÇA É OUTRA. Antes, a peça do pedido aberta ontem continuava na aba Peça ao abrir o site: a peça nova feita
   em cima dela mudava a peça do pedido e levava Nº do pedido, nome e grade para a ficha. Agora a peça do pedido só fica aberta enquanto
   ele mexe nela a partir do Pedido; ao abrir o site (ou voltar ao Pedido) a aba Peça volta para a peça dele ("propria"). */
function ehDoPedido(q){if(!q)return false;if(q.rascunho)return true;let pd;try{pd=pedido}catch(e){pd=ler('pedido',null)}return !!(pd&&pd.ids&&pd.ids.includes(q.id))}
function pecaPropria(){const q=ler('propria',null);return q&&!ehDoPedido(q)?q:novaPeca()}
if(ehDoPedido(P)){P=pecaPropria();gravar('atual',P)}
/* v116: a FICHA tem os seus próprios dados (F), separados da peça e do pedido. Ver abrirFicha. */
var F=ler('ficha',null);
/* v98: DESFAZER DE CADA TELA. Cada tela tem a sua própria lista do que foi mexido: Peça e Ficha desfazem a peça aberta,
   Mapa desfaz o mapa, Mockups desfaz as Medidas e as notas de costura. Várias mudanças seguidas (<1 s) viram um passo só. */
var UNDO=null;
const undoNovo=()=>({pilha:[],ult:null,t:0,id:null,rest:0});
const ctxDe=t=>t==='mapa'?'mapa':t==='mockups'?'medidas':t==='ficha'?'ficha':t==='peca'?'peca':'';
/* v163: o Desfazer da Peça guarda TUDO o que se mexe na tela da Peça, na ordem em que foi feito: a peça, o Ajustar estampas
   do artigo, o Padronizar modelo, o carimbo e a mini padrão. Antes só guardava a peça: o que era feito no Ajustar estampas e no
   Padronizar ia para outra lista, e o Desfazer pulava essas coisas e desfazia outras mais antigas. */
const UNDO_FOTO=new Set(['img','idb']);
function artxLeve(k){const x=ARTX[k];if(!x)return null;const o={};for(const c in x)if(!UNDO_FOTO.has(c))o[c]=x[c];return o}
const UNDO_VE={peca:['atual','carPadrao','padroes','miniPadrao','x'],ficha:['ficha','padroes'],mapa:['mapa'],medidas:['medidas','x']};
/* v171: _v e _f (versão na nuvem) não entram no Desfazer: desfazer muda o desenho, não a versão que a pessoa abriu */
const semMarca=q=>{if(!q)return q;const {_v,_f,...r}=q;return r},comMarca=(o,q)=>{if(o&&q&&o.id===q.id){if(q._v)o._v=q._v;if(q._f)o._f=q._f}return o};
const undoSnap={peca:()=>JSON.stringify({P:semMarca(P),car:CAR,pad:PAD,mini:ler('miniPadrao',null),k:P.artigo,x:artxLeve(P.artigo)}),ficha:()=>JSON.stringify({F:semMarca(F),pad:PAD}),mapa:()=>JSON.stringify(mapa),
  medidas:()=>JSON.stringify({m:MEDX,c:Object.fromEntries(Object.keys(ARTX).map(k=>[k,{costura:ARTX[k].costura,costPad:ARTX[k].costPad,semMed:ARTX[k].semMed}]))})};
function undoBase(c,entrando){if(!undoSnap[c])return;if(!UNDO)UNDO={peca:undoNovo(),ficha:undoNovo(),mapa:undoNovo(),medidas:undoNovo()};const U=UNDO[c];let j;try{j=undoSnap[c]()}catch(e){return}
  if(c==='peca'&&U.id!==P.id){U.pilha=[];U.id=P.id;U.ult=j;return}if(c==='ficha'&&U.id!==(F&&F.id)){U.pilha=[];U.id=F&&F.id;U.ult=j;return}if(U.ult==null||entrando)U.ult=j} /* v163: ao entrar na tela, o que foi mudado em OUTRA tela não vira um passo do Desfazer desta */
/* v142: "21" e 21 são a mesma coisa — não vira um passo de Desfazer que parece não fazer nada */
const undoIgual=(a,b)=>{const n=v=>{if(Array.isArray(v))return v.map(n);if(v&&typeof v==='object'){const o={};Object.keys(v).sort().forEach(k=>{let x=n(v[k]);if(x===''||x===null||x===0||x===false||x===undefined||(k==='tipo'&&x==='ESTAMPA')||(x&&typeof x==='object'&&!Array.isArray(x)&&!Object.keys(x).length))return;o[k]=x});return o}
  return typeof v==='string'&&/^-?(0|[1-9]\d*)(\.\d+)?$/.test(v)?+v:v};try{return JSON.stringify(n(JSON.parse(a)))===JSON.stringify(n(JSON.parse(b)))}catch(e){return false}};
function registrarUndo(c){if(!undoSnap[c])return;undoBase(c);const U=UNDO[c];if(U.rest)return;let j;try{j=undoSnap[c]()}catch(e){return}
  if(U.ult==null||j===U.ult){botaoUndo();return}
  if(undoIgual(j,U.ult)){U.ult=j;botaoUndo();return}
  if(j.length<3e6&&(Date.now()-U.t>900||!U.pilha.length)){U.pilha.push(U.ult);if(U.pilha.length>40)U.pilha.shift();U.t=Date.now()}
  U.ult=j;botaoUndo()}
function undoHook(k){const c=ctxDe(telaAtual);if(c&&UNDO_VE[c].includes(k)){registrarUndo(c);return}if(k==='mapa')registrarUndo('mapa');else if(k==='medidas'||k==='x')registrarUndo('medidas')}
function botaoUndo(){try{const b=document.getElementById('b-desfazer'),U=UNDO&&UNDO[ctxDe(telaAtual)];if(b)b.hidden=!(U&&U.pilha.length)}catch(e){console.warn(e)}}
function marcarDesfazer(){registrarUndo('peca')}
function guardarP(){marcarDesfazer();gravar('atual',P);gravar('atualT',Date.now());if(!ehDoPedido(P))gravar('propria',P);const i=pecas.findIndex(p=>p.id===P.id),c=JSON.parse(JSON.stringify(P));const salva=i>=0&&!pecas[i].rascunho;if(i>=0&&!salva){pecas[i]=c;gravar('pecas',pecas)}const t=document.getElementById('pc-nome');if(t)t.textContent=nomeAberto(P)}
const hexDe0=(tipo,n)=>(cores[tipo].find(c=>c.n===n)||cores[tipo].find(c=>c.n.toUpperCase()===String(n).toUpperCase())||{h:'#cccccc'}).h;
const hexDe=(tipo,n)=>n==='SEM COR'?(tipo==='ting'?'#ffffff':'#cccccc'):hexDe0(tipo,n);

// ---------- desenhar a peça ----------
const degCores=p=>{const d=p.deg||{};return d.cores&&d.cores.length?d.cores:d.c2?[p.corTodas||'BRANCO',d.c2]:['PRETO','BRANCO']};
const degPos=p=>{const d=p.deg||{},n=degCores(p).length;const ps=(d.pos||[]).slice(0,n);for(let i=0;i<n;i++)if(ps[i]==null)ps[i]=n>1?Math.round(i*100/(n-1)):0;for(let i=1;i<n;i++)if(ps[i]<ps[i-1])ps[i]=ps[i-1];return ps};
const degEstilo=p=>{const d=p.deg||{};return d.estilo||d.dir||'v'};
/* reduz a arte em etapas (metade por vez): reduzir de uma vez só serrilha e estraga texturas finas */
const cacheRed=new WeakMap();
/* v113: arte que veio de fundo branco (PNG/JPG) guarda na beirada pontos misturados com o branco: na peça escura viram um fio branco.
   Só na beirada (até 3 pontos do vazio): o ponto claro perto de um ponto mais escuro da própria arte vira a cor da arte, meio transparente.
   O miolo da arte e as partes claras de verdade (longe de um tom mais escuro) não mudam. Não mexe no arquivo guardado. */
function semFioBranco(im){if(im._sfb)return im._sfb;const W=im.width,H=im.height;if(!W||!H||W*H>6e6)return im;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0);
  const o=x.getImageData(0,0,W,H),a=o.data,N=W*H,dist=new Uint8Array(N).fill(255),f=new Int32Array(N);let i0=0,i1=0;
  for(let p=0;p<N;p++)if(a[p*4+3]<20){dist[p]=0;f[i1++]=p}
  if(!i1||i1===N)return im._sfb=im;
  while(i0<i1){const p=f[i0++],d=dist[p];if(d>=3)continue;const px=p%W;for(const q of[px>0?p-1:-1,px<W-1?p+1:-1,p-W,p+W])if(q>=0&&q<N&&dist[q]>d+1){dist[q]=d+1;f[i1++]=q}}
  const L=p=>.3*a[p*4]+.59*a[p*4+1]+.11*a[p*4+2],b=new Uint8ClampedArray(a);
  for(let p=0;p<N;p++){if(!(dist[p]>=1&&dist[p]<=3)||a[p*4+3]<20)continue;const lp=L(p);if(lp<120)continue;
    const px=p%W,py=(p/W)|0;let k=-1,lk=lp;for(let dy=-4;dy<=4;dy++){const y=py+dy;if(y<0||y>=H)continue;for(let dx=-4;dx<=4;dx++){const xx=px+dx;if(xx<0||xx>=W)continue;const q=y*W+xx;if(a[q*4+3]>200&&dist[q]>dist[p]){const l=L(q);if(l<lk){lk=l;k=q}}}}
    if(k<0||lk>lp-25)continue;const t=Math.max(0,Math.min(1,(255-lp)/(255-lk)));if(t>=.98)continue;
    b[p*4]=a[k*4];b[p*4+1]=a[k*4+1];b[p*4+2]=a[k*4+2];b[p*4+3]=Math.round(a[p*4+3]*t)}
  o.data.set(b);x.putImageData(o,0,0);return im._sfb=c}
function reduzir(src,w,h){if(!src.width||src.width<=w*1.5)return src;let m=cacheRed.get(src);if(!m)cacheRed.set(src,m=new Map());const k=w+'x'+h;if(m.has(k))return m.get(k);
  let cur=src,cw=src.width,ch=src.height;
  while(cw>w*1.5){const nw=Math.max(w,Math.round(cw/2)),nh=Math.max(h,Math.round(ch/2)),t=document.createElement('canvas');t.width=nw;t.height=nh;const z=t.getContext('2d');z.imageSmoothingEnabled=true;z.imageSmoothingQuality='high';z.drawImage(cur,0,0,nw,nh);cur=t;cw=nw;ch=nh}
  m.set(k,cur);return cur}
/* arte de textura (muitos tons de cinza, como ferrugem): o cinza vira transparência, senão a textura some e vira um bloco chapado */
function ehTextura(im){if(im._tex!=null)return im._tex;const c=document.createElement('canvas'),e=Math.min(1,200/Math.max(im.width,im.height));c.width=Math.max(1,Math.round(im.width*e));c.height=Math.max(1,Math.round(im.height*e));const z=c.getContext('2d');z.drawImage(im,0,0,c.width,c.height);
  const d=z.getImageData(0,0,c.width,c.height).data;let op=0,mid=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){op++;const l=.3*d[i]+.59*d[i+1]+.11*d[i+2];if(l>70&&l<200)mid++}
  let ta=0,tr=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>20){ta++;if(d[i+3]<220)tr++}
  return im._tex=(op>50&&mid/op>.2)||(ta>50&&tr/ta>.3)}
function tingir(img,hex,w,h,hex2,dir){
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';
  x.drawImage(reduzir(img,w,h),0,0,w,h);
  x.globalCompositeOperation='source-in';
  if(hex2){const L=Array.isArray(hex2)?hex2:[hex,hex2],PS=tingir.pos;const g=dir==='h'?x.createLinearGradient(0,0,w,0):dir==='d'?x.createLinearGradient(0,0,w,h):dir==='d2'?x.createLinearGradient(w,0,0,h):dir==='r'?x.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.max(w,h)*.6):x.createLinearGradient(0,0,0,h);
    L.forEach((c,i)=>g.addColorStop(PS&&PS[i]!=null?Math.min(1,Math.max(0,PS[i]/100)):(L.length>1?i/(L.length-1):0),c));x.fillStyle=g}else x.fillStyle=hex;
  x.fillRect(0,0,w,h);return c;
}
// ---------- alfabeto da empresa: escrever estampas ----------
let ALF=null;
/* v149: a tipografia é da empresa. Alfabeto desenhado (imagem com as letras, ex.: Santacosta) vem da nuvem; ou uma fonte (Google Fonts).
   Sem nuvem (primeira vez, sem internet), usa o alfabeto Santacosta guardado no site. */
async function carregarAlfabeto(){const T=EMP.tipo||{};
  if(T.fonte){try{const id='fonte-emp';if(!document.getElementById(id)){const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(T.fonte).replace(/%20/g,'+')+'&display=block';
      const css=new Promise(r=>{l.onload=r;l.onerror=r});document.head.appendChild(l);await Promise.race([css,new Promise(r=>setTimeout(r,4000))])} /* espera a folha da fonte chegar antes de pedir a fonte */
    await Promise.race([document.fonts.load(`300px "${T.fonte}"`,'VERÃOverão'),new Promise(r=>setTimeout(r,4000))])}catch(e){console.warn(e)}
    return {fonte:T.fonte,alta:T.caixa==='alta',cmPorPx:0.0451304347826087,gap:0}}
  try{if(EMP.alf&&EMP.alf.json&&EMP.alf.png){const A=typeof EMP.alf.json==='string'?JSON.parse(EMP.alf.json):EMP.alf.json;A.img=await carregar(EMP.alf.png);if(A.img)return A}}catch(e){console.error(e)}
  return {fonte:'Jost',cmPorPx:0.0451304347826087,gap:0}}
/* quadro cinza do lugar de referência (só aparece no "Onde ficam as estampas" de empresa sem estampa padrão) */
function quadroRef(E){const c=document.createElement('canvas'),k=40;c.width=Math.max(8,Math.round(E.w*k));c.height=Math.max(8,Math.round(E.h*k));const x=c.getContext('2d');x.fillStyle='#000';x.globalAlpha=.35;x.fillRect(0,0,c.width,c.height);return c}
/* texto com uma fonte: mesma escala do alfabeto desenhado (letra alta ~ 230 pontos) */
function escreverFonte(txt){const px=300,t=ALF.alta?String(txt).toUpperCase():String(txt),m=document.createElement('canvas').getContext('2d');m.font=`${px}px "${ALF.fonte}"`;
  const me=m.measureText(t),W=Math.max(1,Math.ceil(me.actualBoundingBoxLeft+me.actualBoundingBoxRight)),a=Math.ceil(me.actualBoundingBoxAscent),d=Math.ceil(me.actualBoundingBoxDescent),H=Math.max(1,a+d);
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.font=m.font;x.fillStyle='#000';x.fillText(t,me.actualBoundingBoxLeft,a);return {c,W,H,faltou:[]}}
const ACENTO={'á':['a','´'],'é':['e','´'],'í':['ı','´'],'ó':['o','´'],'õ':['o','~'],'ñ':['n','~'],'à':['a'],'â':['a'],'ê':['e'],'ô':['o'],'ü':['u']};
function escrever(txt){
  if(ALF.fonte)return escreverFonte(txt);
  const G=ALF.glyphs,faltou=new Set(),partes=[];let x=0,topo=0,fundo=0;
  for(const ch of txt.toLowerCase()){
    if(ch===' '){x+=ALF.espaco;continue}
    let base=ch,marca=null;if(!G[ch]&&ACENTO[ch]){[base,marca]=ACENTO[ch];if(!marca)faltou.add(ch)}
    const g=G[base];if(!g){faltou.add(ch);continue}
    partes.push({g,x,y:g.top});topo=Math.min(topo,g.top);fundo=Math.max(fundo,g.top+g.h);
    if(marca){const m=G[marca],y=g.top-ALF.marca[marca]-m.h;partes.push({g:m,x:x+(g.w-m.w)/2,y});topo=Math.min(topo,y)}
    x+=g.w+ALF.gap}
  const W=Math.max(1,Math.round(x-ALF.gap)),H=Math.max(1,fundo-topo),c=document.createElement('canvas');c.width=W;c.height=H;const k=c.getContext('2d');
  for(const p of partes)k.drawImage(ALF.img,p.g.x,0,p.g.w,p.g.h,Math.round(p.x),p.y-topo,p.g.w,p.g.h);
  return {c,W,H,faltou:[...faltou]};
}
function garantirTexto(chave){
  if(!chave||!chave.startsWith('txt:')||EST[chave]||!ALF||!(ALF.img||ALF.fonte))return;
  const t=chave.slice(4),r=escrever(t);let cm=ALF.cmPorPx;if(r.W*cm>28)cm=28/r.W;
  IMG['e-'+chave]=r.c;EST[chave]={nome:t.toUpperCase()+' (alfabeto)',w:r.W*cm,h:r.H*cm,faltou:r.faltou};
}
const largMaxDe=A=>A.largMax||Math.min(28,.6*2*((A.fr||A.co).lado?(A.fr.lado-A.fr.cx):230)/A.esc);
/* v118: tamanho de cada estampa no desenho, em cm (o número da barrinha) */
function cmDesenho(q){const m={};if(!q||!ART[q.artigo])return m;for(const l of['frente','costas'])for(const e of posicoes(q,l))m[e.papel]=e.w/ART[q.artigo].esc;return m}
/* v118: ao trocar de mockup, cada estampa fica com o número da barrinha que ele deixou (a não ser que tenha padronizado um tamanho
   para essa estampa no mockup novo). A frente só diminui se não couber no corpo do mockup novo. */
function manterTamanhos(p,antes){if(!antes||!ART[p.artigo])return;const K=padChaves(p),agora=cmDesenho(p),A=ART[p.artigo];
  const f=(papel,chave)=>{if(chave&&PAD[chave])return 0;let a=antes[papel],n=agora[papel];if(!(a>0&&n>0))return 0;if(papel==='frente'&&!String(p.fr.pos).startsWith('mini'))a=Math.min(a,largMaxDe(A));return a/n};
  const novo=(v,r)=>Math.round((+v||1)*r*1000)/1000;let r;
  if(p.fr&&(r=f('frente',K.fr)))p.fr.vz=novo(p.fr.vz,r);if(p.co&&(r=f('costas',K.co)))p.co.vz=novo(p.co.vz,r);if(r=f('barra',K.barra))p.barraVz=novo(p.barraVz,r);
  (p.extras||[]).forEach((x,i)=>{if(r=f('extra'+i,padX(p,x)))x.vz=novo(x.vz,r)})}
function posicoes(p,lado){ // onde cada estampa cai, em pixels da foto da peça
  [p.fr&&p.fr.est,p.co&&p.co.est,p.carimbo,p.barra,...(p.extras||[]).map(x=>x.est)].forEach(garantirTexto);
  const A=ART[p.artigo],out=[];if(!(lado==='frente'?A.fr:A.co))return out;const SEM=A.sem||[],TAM=A.tam||{},ROT=A.rot||{};
  const larg=largMaxDe(A);
  const por=(chave,cor,cx,top,ancora,papel,caber,lu,vz)=>{const E=EST[chave];if(!E)return;let wc=E.w,hc=E.h;lu=+String(lu||'').replace(',','.')||+E.larg0||0;
    const lim=caber>1?caber:larg;if(caber&&(chave.startsWith('txt:')||E.up)&&wc>lim){hc*=lim/wc;wc=lim}
    const IL=+String((INFO[chave]||{}).larg||'').replace(',','.');const real=chave.startsWith('txt:')?[wc,hc]:[E.w,E.h];const r0=IL>0?IL:E.up?real[0]:(Math.round(real[0]*2)/2||real[0]);let cm=[r0,real[1]*r0/real[0]]; /* v117: a ficha usa o número que ele digitou (tabela de Estampas ou "Largura real" ao adicionar); só o que nunca teve número digitado (alfabeto, estampas da base) vai arredondado de 0,5 em 0,5 */ /* medida real (vai para a ficha): a de Estampas, senão a do arquivo */
    if(lu>0){hc*=lu/wc;wc=lu}
    const vis=+((INFO[chave]||{}).vis||E.vis||1)*(+vz||1);const w=wc*A.esc*vis,h=hc*A.esc*vis;let X=cx-w/2,Y=top;
    if(ancora==='centro')Y=top-h/2;if(ancora==='barra'){X=cx-w;Y=top-h}out.push({chave,cor,x:X,y:Y,w,h,papel,cm,wd:wc,anc:ancora})};
  if(lado==='frente'){const f=p.fr,aj=(A.ajY||0)*A.esc;
    if(f.est&&!SEM.includes(String(f.pos).startsWith('mini')?'mini':'fr')){if(String(f.pos).startsWith('mini'))por(f.est,f.cor,A.fr.cx+(f.pos==='mini-d'?-1:1)*(A.miniDx!=null?A.miniDx:miniLado(A)*A.esc),A.fr.ombro+(+f.dist||A.mini[0])*A.esc+aj,'centro','frente',0,f.larg,f.vz);
      else por(f.est,f.cor,A.fr.cx,A.fr.gola+(+f.dist||0)*A.esc+aj,'topo','frente',1,f.larg,f.vz)}
    const bar=p.barra===undefined?(p.sereia===false?'':'sereia'):p.barra;
    if(bar&&!SEM.includes('bar'))por(bar,p.barraCor||p.sereiaCor||'BRANCO',(A.fr.ladoB||A.fr.lado)-3.5*A.esc,(A.fr.barraB||A.fr.barra)-3.5*A.esc+(+p.barraDy||0)*A.esc,'barra','barra',0,p.barraLarg,p.barraVz);
    if(p.carimbo&&EST[p.carimbo]&&!SEM.includes('car')){const g=A.fr.gola-A.fr.ombro,costura=A.carCos!=null?A.carCos:A.fr.ombro+g*.35,topo=costura+(CAR.dist===''||CAR.dist==null?2:+CAR.dist)*A.esc;por(p.carimbo,corCar(p),A.carX!=null?A.carX:A.fr.cx,topo,'topo','carimbo',0,CAR.larg);const e=out[out.length-1];if(e&&e.papel==='carimbo'&&usaGola(p.artigo)){e.clip=A.fr.gola-1*A.esc;e.gola=A.golaM?{...A.golaM}:golaPadrao(A,p.artigo);
      /* carimbo escondido inteiro abaixo da abertura da gola (lugar nunca ajustado): volta para o lugar padrão, logo abaixo da costura da gola; se ainda ficar escondido, a abertura desce até o fim dele (igual ao Ajustar estampas) */
      const fundo=G=>G.cy+Math.max(1,G.ry);if(e.y>=fundo(e.gola)){const y0=A.fr.ombro+g*.35+(A.carimboCm!=null?+A.carimboCm:2)*A.esc;e.y=y0;if(e.y>=fundo(e.gola))e.gola.ry=e.y+e.h-e.gola.cy}}}
  }else{const f=p.co;if(f.est&&!SEM.includes('nuca'))por(f.est,f.cor,A.co.cx,A.co.gola+(+f.dist||0)*A.esc,'topo','costas',1,f.larg,f.vz)}
  (p.extras||[]).forEach((x,i)=>{if(x.lado!==lado||!x.est)return;
    const nv=(A.novas||[]).find(v=>v.n===x.onde&&v.lado===lado);if(nv){por(x.est,x.cor,nv.x+(+x.dx||0)*A.esc,nv.y+(+x.dy||0)*A.esc,'centro','extra'+i,0,x.larg||nv.w,x.vz);const e=out[out.length-1];if(e&&e.papel==='extra'+i){const tw=(+String(x.larg||'').replace(',','.')||nv.w)*A.esc*(+x.vz||1),f=tw/e.w;if(f>0&&isFinite(f)){const w=e.w*f,h=e.h*f;e.x+=(e.w-w)/2;e.y+=(e.h-h)/2;e.w=w;e.h=h}if(nv.rot)e.rot=nv.rot}return}
    const pt=(A.lugares[lado]||{})[x.onde]||Object.values(A.lugares[lado])[0];if(!pt)return;
    por(x.est,x.cor,pt[0]+(+x.dx||0)*A.esc,pt[1]+(+x.dy||0)*A.esc,'centro','extra'+i,8,x.larg,x.vz)});
  /* tamanho próprio de cada estampa neste artigo (Onde ficam as estampas) e giro */
  for(const e of out){const n=e.papel==='frente'?(String(p.fr.pos).startsWith('mini')?'mini':'fr'):e.papel==='barra'?'bar':e.papel==='carimbo'?'car':e.papel==='costas'?'nuca':null;if(!n)continue;
    const f=TAM[n]||1;if(f!==1){const w=e.w*f,h=e.h*f;if(e.anc==='barra'){e.x+=e.w-w;e.y+=e.h-h}else if(e.anc==='centro'){e.x+=(e.w-w)/2;e.y+=(e.h-h)/2}else e.x+=(e.w-w)/2;e.w=w;e.h=h}
    if(ROT[n])e.rot=ROT[n]}
  return out;
}
function desenhar(p,lado,k=1){
  const base=IMG[`${p.artigo}-${lado}-peca`], cab=IMG[`${p.artigo}-${lado}-cabide`];
  const c=document.createElement('canvas'); if(!base)return c;
  const W=Math.round(base.width*k),H=Math.round(base.height*k);c.width=W;c.height=H;const x=c.getContext('2d');
  x.imageSmoothingQuality='high';
  x.filter=`brightness(${base.fk||1})`;x.drawImage(base,0,0,W,H);x.filter='none';x.globalCompositeOperation='multiply';x.fillStyle=p.ting==='SEM COR'?'#ffffff':hexDe('ting',p.ting);x.fillRect(0,0,W,H);
  x.globalCompositeOperation='destination-in';x.drawImage(base,0,0,W,H);
  {const rl=REL_A>0&&relevo(base);if(rl){x.globalCompositeOperation='soft-light';x.globalAlpha=REL_A;x.drawImage(rl,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(base,0,0,W,H)}}
  x.globalCompositeOperation='source-over';
  const L=document.createElement('canvas');L.width=W;L.height=H;const y=L.getContext('2d');
  for(const e of posicoes(p,lado)){const im=IMG['e-'+e.chave];if(!im)continue;
    const w=Math.max(1,Math.round(e.w*k)),h=Math.max(1,Math.round(e.h*k));
    const dg=p.deg&&p.deg.on?p.deg:null;if(e.gola){const G=e.gola;y.save();y.beginPath();y.ellipse(G.cx*k,G.cy*k,G.rx*k,Math.max(1,G.ry)*k,0,0,Math.PI);y.lineTo((G.cx-G.rx)*k,0);y.lineTo((G.cx+G.rx)*k,0);y.closePath();y.clip()}else if(e.clip){y.save();y.beginPath();y.rect(0,0,W,e.clip*k);y.clip()}
    const src_=(/ILUSTRAD|ORIGINAL/.test(String(e.cor).toUpperCase())||(String(e.cor)==='SEM COR'&&!dg)?reduzir(semFioBranco(im),w,h):(tingir.pos=dg?degPos(p):null,tingir(daTinta(e.chave,im),hexDe('pant',e.cor),w,h,dg?degCores(p).map(c=>hexDe('pant',c)):null,dg&&degEstilo(p))));if(e.rot){y.save();y.translate((e.x+e.w/2)*k,(e.y+e.h/2)*k);y.rotate(e.rot*Math.PI/180);y.drawImage(src_,-w/2,-h/2,w,h);y.restore()}else y.drawImage(src_,e.x*k,e.y*k,w,h);if(e.clip)y.restore()}
  const T=document.createElement('canvas');T.width=W;T.height=H;const t=T.getContext('2d');
  /* v113: borda branca em qualquer estampa: na beirada a estampa é meio transparente, e o "multiply" misturava ali a foto SEM a cor
     da peça (clara). Agora a cor da estampa entra cheia no multiply e só depois a beirada volta a ser meio transparente. */
  {const o=y.getImageData(0,0,W,H),d=o.data;for(let i=3;i<d.length;i+=4)if(d[i])d[i]=255;const L2=document.createElement('canvas');L2.width=W;L2.height=H;L2.getContext('2d').putImageData(o,0,0);t.drawImage(L2,0,0)}
  t.globalCompositeOperation='multiply';t.filter='brightness(1.1)';t.drawImage(base,0,0,W,H);t.filter='none';
  t.globalCompositeOperation='destination-in';t.drawImage(L,0,0);
  x.save();x.globalCompositeOperation='source-atop';x.drawImage(T,0,0);x.restore();
  if(cab)x.drawImage(cab,0,0,W,H);
  return c;
}
/* travadas: cada desenho leva ~50 ms no computador (bem mais no tablet). Barrinhas e digitação pediam vários por segundo e
   enfileiravam. Agora junta tudo num desenho só por quadro de tela, sempre com a peça como está naquele momento. */
/* v103: desenho do tamanho que cabe no quadro (largura e altura), sem sobrar espaço vazio embaixo */
/* v113: a peça é desenhada já no tamanho em que aparece na tela (e na nitidez da tela). Antes era desenhada grande e o navegador
   reduzia depois, e nessa redução sumiam pontos do traço fino das estampas (nuca, carimbo, letras) */
function kTela(l){const base=IMG[`${P.artigo}-${l}-peca`],v=document.querySelector('#t-peca .vistas');if(!base||!v||innerWidth<1000||!v.clientHeight)return 1;
  const bw=base.naturalWidth||base.width,bh=base.naturalHeight||base.height,cap=v.querySelector('figcaption'),H=v.clientHeight-(cap?cap.offsetHeight+2:20),W=(v.clientWidth-8)/2;
  const w=Math.max(80,Math.min(W,H*bw/bh))*(window.devicePixelRatio||1);return Math.min(2,Math.max(.2,Math.ceil(w/bw*20)/20))}
function caberPalco(){const v=document.querySelector('#t-peca .vistas');if(!v)return;const cs=['frente','costas'].map(l=>$('#cv-'+l));
  const b=document.querySelector('#t-peca>.barra-peca');if(b&&b.offsetHeight)document.documentElement.style.setProperty('--bp',b.offsetHeight+'px');
  if(innerWidth<1000||!v.clientHeight){cs.forEach(c=>{c.style.width='';c.style.height=''});return}
  const cap=v.querySelector('figcaption'),H=v.clientHeight-(cap?cap.offsetHeight+2:20),W=(v.clientWidth-8)/2;
  cs.forEach(c=>{if(!c.width)return;const a=c.height/c.width,w=Math.max(80,Math.min(W,H/a));c.style.width=w+'px';c.style.height=w*a+'px'});
  if(['frente','costas'].some(l=>{const c=$('#cv-'+l);return c.width&&Math.abs(kTela(l)-(c._k||1))>.06}))pintarEditor()}
if('ResizeObserver' in window)new ResizeObserver(()=>caberPalco()).observe(document.querySelector('#t-peca .vistas'));addEventListener('resize',caberPalco);
document.addEventListener('click',e=>{const b=e.target.closest('.arq-b');$$('.arq-m').forEach(m=>{if(b&&m.parentElement===b.parentElement)m.hidden=!m.hidden;else m.hidden=true})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$$('.arq-m').forEach(m=>m.hidden=true);if(!(e.ctrlKey||e.metaKey)||e.altKey)return;const k=e.key.toLowerCase();
  const alvo=k==='s'?{peca:'#b-salvar',ficha:'#b-saida-ficha',mapa:'#b-pdf-mapa'}[telaAtual]:k==='p'?{ficha:'#b-imp-ficha',mapa:'#b-imp-mapa'}[telaAtual]:null;if(!alvo)return;e.preventDefault();if(document.activeElement)document.activeElement.blur();setTimeout(()=>$(alvo).click(),0)});
function pintarEditor(){if(pintarEditor.r)return;pintarEditor.r=requestAnimationFrame(()=>{pintarEditor.r=0;
  for(const l of['frente','costas']){const cv=$('#cv-'+l);cv._k=kTela(l);const src=desenhar(P,l,cv._k),x=cv.getContext('2d');if(cv.width!==src.width||cv.height!==src.height){cv.width=src.width;cv.height=src.height;caberPalco()}else x.clearRect(0,0,cv.width,cv.height);x.drawImage(src,0,0)}})
}

// ---------- formulário ----------
function opcoes(sel,lista,vazio){sel.innerHTML=(vazio?`<option value="">${vazio}</option>`:'')+lista.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}
function listaEst(car){ // [valor, nome] para as caixas de estampa
  const vivo=k=>!(INFO[k]&&INFO[k].apagado);
  const txts=[...new Set([...PRONTOS.map(t=>'txt:'+t),...Object.keys(INFO).filter(k=>k.startsWith('txt:')&&txtSalvo(k))])].filter(vivo);
  const l=car?Object.entries(EST).filter(([k,e])=>vivo(k)&&!e.ref&&(e.car||e.up||(INFO[k]||{}).loc==='CARIMBO INTERNO')).map(([k,e])=>[k,rotuloEst(k)])
    :[...txts.map(k=>[k,rotuloEst(k)]),...Object.entries(EST).filter(([k,e])=>vivo(k)&&!e.car&&!e.ref&&!k.startsWith('txt:')).map(([k,e])=>[k,rotuloEst(k)]),
      ...Object.entries(EST).filter(([k,e])=>vivo(k)&&!e.ref&&e.car).map(([k,e])=>[k,rotuloEst(k)])]; /* v169: carimbos também (filtro Carimbo) */
  return [['__up','+ SUBIR ARQUIVO…'],...l]}
const listaCor=t=>[['__nova','+ NOVA COR…'],['SEM COR','SEM COR'],...cores[t].filter(c=>c.n!=='SEM COR').map(c=>[c.n,c.n])];
function garantirOpcao(sel,v){if(v&&![...sel.options].some(o=>o.value===v)){garantirTexto(v);sel.add(new Option(v.startsWith('txt:')?v.slice(4).toUpperCase()+' (ALFABETO)':v,v),sel.options[1]||null)}}
function montarForm(){
  opcoes($('#f-artigo'),Object.entries(ART).map(([k,a])=>[k,a.nome]).sort((a,b)=>a[1].localeCompare(b[1],'pt')));
  opcoes($('#f-fr-est'),listaEst(),'SEM ESTAMPA');opcoes($('#f-co-est'),listaEst(),'SEM ESTAMPA');opcoes($('#f-barra'),listaEst(),'SEM ESTAMPA');opcoes($('#f-carimbo'),listaEst(1),'SEM CARIMBO');
  $$('#t-peca .selpant').forEach(s=>opcoes(s,listaCor('pant')));opcoes($('#f-ting'),listaCor('ting'));
  $('#f-grade').innerHTML=`<table class="grade"><tr><th></th>${GRADE.map(g=>`<th>${g}</th>`).join('')}<th>TOTAL</th></tr>${[...LOJAS,'PROJETO'].map(l=>`<tr><th>${l}</th>${GRADE.map(g=>`<td><input inputmode="numeric" data-g="${l}|${g}"></td>`).join('')}<td class="tot" data-tl="${l}"></td></tr>`).join('')}<tr><th>GRADE TOTAL</th>${GRADE.map(g=>`<td class="tot" data-tg="${g}"></td>`).join('')}<td class="tot" data-tt></td></tr></table>`;
}
/* v162: se o artigo não tem a Frente grande (Ajustar estampas) mas tem a Mini, a peça passa sozinha para a Mini (e o contrário).
   Antes o quadrinho Frente sumia junto e a Mini não aparecia na peça. */
function acertarPosFr(p){const A=p&&ART[p.artigo];if(!A||!A.fr||!p.fr)return 0;const S=A.sem||[],mi=String(p.fr.pos).startsWith('mini');
  if(!mi&&S.includes('fr')&&!S.includes('mini')){p.fr.pos='mini';p.fr.dx=0;p.fr.vz=1;p.fr.dist=A.mini[0];if(p===P)usarMiniPadrao();if(p.barra)p.barra='';return 1}
  if(mi&&S.includes('mini')&&!S.includes('fr')){p.fr.pos='frontal';p.fr.dx=0;p.fr.vz=1;p.fr.dist=A.frontal;return 1}return 0}
function preencher(){
  trocaLoja(P);sincCost(P);acertarPosFr(P);
  {const S=ART[P.artigo].sem||[];for(const o of $('#f-fr-pos').options)o.hidden=o.disabled=o.value==='frontal'?S.includes('fr'):S.includes('mini')}
  if(P.barra===undefined){P.barra=P.sereia===false?'':'sereia';P.barraCor=P.sereiaCor||'BRANCO';P.barraTipo=P.sereiaTipo||'ESTAMPA'}
  $('#f-artigo').value=P.artigo;garantirOpcao($('#f-ting'),P.ting);$('#f-ting').value=P.ting;
  for(const k of['fr','co']){const se=$(`#f-${k}-est`);garantirOpcao(se,P[k].est);
    $(`#f-${k}-txt`).value=P[k].est&&P[k].est.startsWith('txt:')&&!PRONTOS.includes(P[k].est.slice(4))&&!txtSalvo(P[k].est)?P[k].est.slice(4).toUpperCase():'';
    se.value=P[k].est;$(`#f-${k}-pos`).value=P[k].pos;garantirOpcao($(`#f-${k}-cor`),P[k].cor);$(`#f-${k}-cor`).value=P[k].cor;$(`#f-${k}-dist`).value=P[k].dist;$(`#f-${k}-tipo`).value=P[k].tipo||'ESTAMPA';$(`#f-${k}-larg`).value=P[k].larg||''}
  for(const[k,l]of[['fr','frente'],['co','costas']]){const e=posicoes(P,l).find(e=>e.papel===l);$(`#f-${k}-larg`).placeholder=e?String(Math.round(e.wd*10)/10).replace('.',','):''}
  $('#l-fr-dist').firstChild.textContent=String(P.fr.pos).startsWith('mini')?'Distância do ombro, tam. M (cm)':'Distância da gola (cm)';
  garantirOpcao($('#f-barra'),P.barra);$('#f-barra').value=P.barra;garantirOpcao($('#f-barra-cor'),P.barraCor);$('#f-barra-cor').value=P.barraCor;$('#f-barra-tipo').value=P.barraTipo||'ESTAMPA';$('#f-barra-larg').value=P.barraLarg||'';{const e=posicoes(P,'frente').find(e=>e.papel==='barra');$('#f-barra-larg').placeholder=e?String(Math.round(e.wd*10)/10).replace('.',','):''}
  garantirOpcao($('#f-carimbo'),P.carimbo);$('#f-carimbo').value=P.carimbo||'';garantirOpcao($('#f-carimbo-cor'),corCar(P));$('#f-carimbo-cor').value=corCar(P);$('#f-carimbo-tipo').value=P.carimboTipo||'ESTAMPA';
  for(const k of['ref','pedido','colecao','nome','modelo','tingTexto','obs','costura'])$('#f-'+k).value=P[k]||'';$('#f-costura').value=P.costura||'';
  $('#f-modelo').placeholder=ART[P.artigo].nome;$('#f-tingTexto').placeholder=P.ting.toUpperCase();
  $('#b-volta-pedido').hidden=!(pedido&&pedido.ids&&pedido.ids.includes(P.id));
  $$('.cbx').forEach(c=>c.sync());syncFaixas();

  $('#f-cor-todas').value=P.corTodas||P.fr.cor||'BRANCO';dgBotao();
  if(!ART[P.artigo][painelSel==='co'?'co':'fr']&&(painelSel==='fr'||painelSel==='barra'||painelSel==='co'))painelSel=ART[P.artigo].fr?'fr':'co';
  if(painelSel[0]==='x'&&!(P.extras||[])[+painelSel.slice(1)])painelSel='fr';
  $('#f-car-dist').value=CAR.dist??2;$('#f-car-larg').value=CAR.larg||'';$('#f-car-larg').placeholder=P.carimbo&&EST[P.carimbo]?String(Math.round(EST[P.carimbo].w*10)/10).replace('.',','):'';syncFaixas();
  tilesEst();mostrarPainel();$('#pc-nome').textContent=nomeAberto(P);
  $$('#f-grade input').forEach(i=>i.value=P.grade[i.dataset.g]||'');somar();
}
function somar(){
  const n=k=>+P.grade[k]||0;let tt=0;
  [...LOJAS,'PROJETO'].forEach(l=>{const s=GRADE.reduce((a,g)=>a+n(l+'|'+g),0);$(`[data-tl="${l}"]`).textContent=s||''});
  GRADE.forEach(g=>{const s=[...LOJAS,'PROJETO'].reduce((a,l)=>a+n(l+'|'+g),0);tt+=s;$(`[data-tg="${g}"]`).textContent=s||''});
  $('[data-tt]').textContent=tt||'';
}
let cmTroca=null; /* v118: tamanhos no desenho antes de trocar de mockup */
function ler_form(e){
  const id=e&&e.target.id;
  const cmAntes=id==='f-artigo'?cmDesenho(P):null;
  const artigoAntes=P.artigo,estAntes={fr:P.fr.est,co:P.co.est,barra:P.barra,car:P.carimbo};
  P.artigo=$('#f-artigo').value;P.ting=$('#f-ting').value;
  for(const k of['fr','co']){P[k].est=$(`#f-${k}-est`).value;if(id===`f-${k}-txt`){const t=$(`#f-${k}-txt`).value.trim();P[k].est=t?'txt:'+t.toLowerCase():''}
    P[k].pos=$(`#f-${k}-pos`).value;P[k].cor=$(`#f-${k}-cor`).value;
    if(id===`f-${k}-est`||id===`f-${k}-txt`){const I=INFO[P[k].est];if(I){if(I.cor){garantirOpcao($(`#f-${k}-cor`),I.cor);$(`#f-${k}-cor`).value=P[k].cor=I.cor}if(I.tipo)$(`#f-${k}-tipo`).value=I.tipo}}P[k].dist=$(`#f-${k}-dist`).value;P[k].tipo=$(`#f-${k}-tipo`).value;
    const d=$(`#f-${k}-dist`).value,lg=$(`#f-${k}-larg`).value;P.ov=P.ov||{};if(String(P[k].dist)!==d)delete P.ov[k+'.loc'];P[k].dist=d;P[k].larg=lg}
  const A=ART[P.artigo];if(id==='f-artigo')acertarPosFr(P);
  if(id==='f-fr-pos'||id==='f-artigo'){const vz0=P.fr.vz;P.fr.dx=0;P.fr.vz=1;P.fr.dist=String(P.fr.pos).startsWith('mini')?A.mini[0]:A.frontal;if(String(P.fr.pos).startsWith('mini'))usarMiniPadrao();if(id==='f-artigo')P.fr.vz=vz0}
  /* v118: trocar de mockup não muda o tamanho que ele ajustou na barrinha (só o padrão de tamanho do novo mockup, se ele tiver padronizado, troca) */
  if(id==='f-co-pos'||id==='f-artigo'){P.co.dx=0}
  if(id==='f-co-pos'||id==='f-artigo')P.co.dist=P.co.pos==='nuca'?A.nuca:A.costas;
  P.barra=$('#f-barra').value;P.barraCor=$('#f-barra-cor').value;P.barraTipo=$('#f-barra-tipo').value;{const lg=$('#f-barra-larg').value;P.barraLarg=lg}
  if(id==='f-fr-pos'){const mi=String(P.fr.pos).startsWith('mini');if(mi&&P.barra)P.barra='';else if(!mi&&!P.barra)P.barra=padEst('barra')}
  P.carimbo=$('#f-carimbo').value;if(id==='f-carimbo-cor'){P.carimboCor=$('#f-carimbo-cor').value;P.carimboCorMao=P.carimboCor!==CAR_COR?1:0}P.carimboTipo=$('#f-carimbo-tipo').value;
  if(P.barra!==estAntes.barra&&INFO[P.barra]){const I=INFO[P.barra];if(I.cor)P.barraCor=I.cor;if(I.tipo)P.barraTipo=I.tipo}
  if(P.carimbo!==estAntes.car&&INFO[P.carimbo]){const I=INFO[P.carimbo];if(I.tipo)P.carimboTipo=I.tipo} /* a cor do carimbo é sempre GREY 3C: não vem da estampa */
  P.ov=P.ov||{};for(const k of['fr','co'])if(P[k].est!==estAntes[k])for(const c of['tam','cor','loc','tipo'])delete P.ov[k+'.'+c];
  if(P.barra!==estAntes.barra)for(const c of['tam','cor'])delete P.ov['barra.'+c];if(P.carimbo!==estAntes.car)for(const c of['tam','cor'])delete P.ov['car.'+c];
  if(id==='f-artigo'&&artigoAntes!==P.artigo)for(const k in P.ov)if(k.endsWith('.loc'))delete P.ov[k];
  for(const k of['ref','pedido','colecao','nome','modelo','tingTexto','obs'])P[k]=$('#f-'+k).value.toUpperCase();
  if(id==='f-artigo'&&artigoAntes!==P.artigo){P.costura=A.costura||'';P.costuraBase=P.costura;P.ov=P.ov||{};for(const c of Object.keys(P.ov))if(c.startsWith('cost:'))delete P.ov[c]}
  $$('#f-grade input').forEach(i=>{const v=i.value.replace(/\D/g,'');if(v)P.grade[i.dataset.g]=v;else delete P.grade[i.dataset.g]});
  /* v95: padrão do modelo + estampa */
  if(id==='f-artigo'&&artigoAntes!==P.artigo){aplicarPadroes(P,true,['fr','co','barra','car']);cmTroca=cmAntes}
  else if(id==='f-fr-pos'||id==='f-fr-est'||id==='f-fr-txt')aplicarPadroes(P,false,['fr']);
  else if(id==='f-co-pos'||id==='f-co-est'||id==='f-co-txt')aplicarPadroes(P,false,['co']);
  else if(id==='f-barra')aplicarPadroes(P,false,['barra']);
  else if(id==='f-carimbo')aplicarPadroes(P,false,['car']);
  guardarP();
}
$('#t-peca').addEventListener('change',e=>{if(e.target.closest('.grade')||e.target.dataset.xr!=null)return;
  if(e.target.id==='f-car-dist'||e.target.id==='f-car-larg'){CAR={dist:$('#f-car-dist').value,larg:$('#f-car-larg').value};gravar('carPadrao',CAR);pintarEditor();return}
  if(e.target.id==='f-cor-todas'||e.target.closest('#dg-w')){if(e.target.closest('#dg-w'))return;if(e.target.value&&e.target.value.startsWith('__'))return;const c=$('#f-cor-todas').value;
    if(e.target.id==='f-cor-todas'){P.corTodas=c;const pt=(o,k)=>{o[k]=c};pt(P.fr,'cor');pt(P.co,'cor');pt(P,'barraCor');pt(P,'carimboCor');(P.extras||[]).forEach(x=>pt(x,'cor'));P.ov=P.ov||{};for(const k in P.ov)if(k.endsWith('.cor'))delete P.ov[k]}
    guardarP();desenharExtras();preencher();pintarEditor();return}if(mudouExtra(e)){if(['txt','est'].includes(e.target.dataset.k))novaEstampaTalvez(P.extras[+e.target.dataset.x].est);return}ler_form(e);{const m=(e.target.id||'').match(/^f-(fr|co)-(txt|est)$/);if(m)setTimeout(()=>novaEstampaTalvez(P[m[1]].est),50);if(e.target.id==='f-barra')setTimeout(()=>novaEstampaTalvez(P.barra),50)}preencher();if(e.target.id==='f-artigo'){(P.extras||[]).forEach(x=>{const L=ART[P.artigo].lugares[x.lado]||{};if(!L[x.onde])x.onde=Object.keys(L)[0]});aplicarPadroes(P,true,['x']);manterTamanhos(P,cmTroca);cmTroca=null;guardarP();desenharExtras();preencher()}pintarEditor()});
$('#t-peca').addEventListener('input',e=>{if(e.target.dataset.xr!=null){const i=+e.target.dataset.xr,x=P.extras[i],A=ART[P.artigo];const el=posicoes(P,x.lado).find(q=>q.papel==='extra'+i);if(!el)return;const v=+e.target.value,f=v/(el.w/A.esc);if(f>0&&isFinite(f))x.vz=Math.round((+x.vz||1)*f*1000)/1000;const t=$(`[data-xt="${i}"]`);if(t)t.textContent=String(v).replace('.',',')+' cm';guardarP();pintarEditor();return}if(e.target.dataset.x!=null){mudouExtra(e);return}if(e.target.matches('#f-grade input')){ler_form(e);somar()}else if(e.target.matches('input[type=text],textarea')&&!/-txt$/.test(e.target.id))ler_form(e)});

// ---------- textos da ficha ----------
/* nome do grupo de tamanhos com barras (1 / 2 / 4) e, se houver, a largura da arte (ARTE 19CM), como na ficha de localização */
const semTr=g=>String(g).replace(/\s*-\s*/g,' / ');
function rotG(g,arte){const n=semTr(g),r=(arte||[]).find(a=>semTr(a[0])===n);return r?`${n} (ARTE ${String(r[1]).replace('.',',')}CM)`:n}
function textoFrente(p){
  const A=ART[p.artigo],f=p.fr;
  const ref=A.refMed||'ABAIXO DA COSTURA DA GOLA';
  if(String(f.pos).startsWith('mini')){const M=medDe(p.artigo),bord=/BORDAD/i.test(f.tipo||'')&&!M.semAss&&(M.ass||[]).some(r=>!vazio(r[1])),R=bord?M.ass:(M.mini&&M.mini.length?M.mini:[['TODOS','']]),AR=bord?M.arteAss:M.arteGm;
    return (linhasG(R,AR)||'??CM')+`\n${/FRISO/.test(ref)?'ABAIXO DA COSTURA DO FRISO':'ABAIXO DO PONTO MAIS ALTO DO OMBRO'} MEDINDO PELO CENTRO DO DESENHO, AO LADO ${f.pos==='mini-d'?'DIREITO':'ESQUERDO'} DE QUEM VESTE`}
  /* frontal: se a medida muda por tamanho (infantil), a ficha lista cada grupo de tamanhos */
  /* v110: igual à camiseta infantil, em todos os infantis: "2 / 4 / 6 (ARTE 16CM): 4CM" (sem a medida da arte: "(ARTE ??CM)") */
  if(A.frG&&A.frG.length)return linhasG(A.frG,A.arteG)+`\n${ref} MEDINDO PELA PARTE BAIXA DA ESTAMPA`;
  return `${vazio(medDe(p.artigo).fr)||(medDe(p.artigo).frG||[]).length?'??':String(A.frontal).replace('.',',')}cm ${ref} MEDINDO PELA PARTE BAIXA DA ESTAMPA`;
}
/* TAMANHO da estampa frontal (infantil): a largura da arte por grupo de tamanhos, uma linha por grupo */
const cacheURL={};
function tinta(im){if(im._tinta)return im._tinta;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);
  const d=x.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4){const l=.3*a[i]+.59*a[i+1]+.11*a[i+2];a[i+3]=a[i+3]*(255-l)/255}x.putImageData(d,0,0);return im._tinta=c}
/* textura: os cinzas viram transparência, mas com ganho, para a cor ficar viva em vez de aguada (o claro continua vazando e o grão continua aparecendo) */
function tintaForte(im){if(im._tintaF)return im._tintaF;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);
  const d=x.getImageData(0,0,c.width,c.height),a=d.data;
  /* arte clara e meio transparente (ex.: sereia ferrugem cinza-claro) usa a transparência como textura; arte escura usa o quanto é escura */
  let sl=0,sa=0;for(let i=0;i<a.length;i+=16)if(a[i+3]>20){sl+=(.3*a[i]+.59*a[i+1]+.11*a[i+2])*a[i+3];sa+=a[i+3]}const clara=sa>0&&sl/sa>128;
  const forca=new Float32Array(a.length/4),hist=new Uint32Array(101);let n=0;
  for(let i=0,p=0;i<a.length;i+=4,p++){const l=.3*a[i]+.59*a[i+1]+.11*a[i+2];const v=(a[i+3]/255)*(clara?1:(255-l)/255);forca[p]=v;if(v>.02){hist[Math.min(100,Math.round(v*100))]++;n++}}
  /* a parte mais forte da arte vira cor cheia; o resto acompanha, e o grão continua aparecendo */
  let topo=1;if(n){let c2=0;for(let k=100;k>=0;k--){c2+=hist[k];if(c2>=n*.05){topo=Math.max(.05,k/100);break}}}
  for(let i=0,p=0;i<a.length;i+=4,p++)a[i+3]=255*Math.min(1,forca[p]/topo);
  x.putImageData(d,0,0);return im._tintaF=c}
function vazarBranco(im){if(im._vaz)return im._vaz;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0); // branco/quase branco DENTRO da arte (textura, furinhos) vira vazado ao pintar de uma cor
  const d=x.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4){const w=Math.min(a[i],a[i+1],a[i+2]);if(w>=235)a[i+3]=0;else if(w>200)a[i+3]=a[i+3]*(235-w)/35}x.putImageData(d,0,0);return im._vaz=c}
const daTinta=(chave,im)=>ehTextura(im)?tintaForte(im):(EST[chave]&&EST[chave].knock?tinta(im):vazarBranco(im));
const semCorEst=k=>/^SEM COR$/i.test(String((INFO[k]||{}).cor||''));
function imgEstURL(k){return semCorEst(k)?estMapaURL(k,'SEM COR'):pretoURL(k)}
/* v154: miniatura leve (360 px) só para os cartões da Biblioteca → Estampas; antes cada cartão desenhava a estampa em 1400 px (a tela travava ~10 s) */
const cacheMini={};
const miniPronta=k=>!!cacheMini[k+'|'+(EST[k]&&EST[k].w)+'|'+(semCorEst(k)?1:0)];
function miniEstURL(k){garantirTexto(k);const im=IMG['e-'+k];if(!im)return '';const ck=k+'|'+(EST[k]&&EST[k].w)+'|'+(semCorEst(k)?1:0);if(cacheMini[ck])return cacheMini[ck];
  const sc=Math.min(1,360/im.width),w=Math.max(1,Math.round(im.width*sc)),h=Math.max(1,Math.round(im.height*sc));let c;
  const p=document.createElement('canvas');p.width=w;p.height=h;p.getContext('2d').drawImage(reduzir(im,w,h),0,0,w,h); // reduz ANTES de pintar: pintar a arte grande era o que travava
  if(semCorEst(k))c=p;else{const t=ehTextura(im)?tintaForte(p):(EST[k]&&EST[k].knock?tinta(p):vazarBranco(p));c=tingir(t,'#111111',w,h)}
  return cacheMini[ck]=semMargem(c).toDataURL()}
function pretoURL(chave){garantirTexto(chave);if(cacheURL[chave])return cacheURL[chave];const im=IMG['e-'+chave];if(!im)return '';const s=Math.min(1,1400/im.width);
  const t=tingir(daTinta(chave,im),'#111111',Math.round(im.width*s),Math.round(im.height*s));return cacheURL[chave]=semMargem(t).toDataURL()}
/* corta as margens transparentes da arte (só na ficha): a arte ocupa o quadro inteiro */
function semMargem(c){try{const W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data;let x0=W,x1=-1,y0=H,y1=-1;
  for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(d[(y*W+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return c;const pd=Math.round(Math.max(x1-x0,y1-y0)*.02)+2;x0=Math.max(0,x0-pd);y0=Math.max(0,y0-pd);x1=Math.min(W-1,x1+pd);y1=Math.min(H-1,y1+pd);
  if(x1-x0>W*.97&&y1-y0>H*.97)return c;const k=document.createElement('canvas');k.width=x1-x0+1;k.height=y1-y0+1;k.getContext('2d').drawImage(c,x0,y0,k.width,k.height,0,0,k.width,k.height);return k}catch(e){return c}} // na ficha a arte vai em preto, como nas fichas da Santacosta
/* nota de costura sem ponto marcado: a seta vai sozinha para a costura que o texto cita (gola, ombro, manga, cava, lateral, barra), no lado esquerdo da foto, onde ficam as notas */
function ancoraNota(t,A){const F=A&&A.fr;if(!F)return null;const T=String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase(),w=Math.max(10,F.lado-F.cx),g=Math.max(10,F.gola-F.ombro),hb=Math.max(10,F.barra-F.ombro),sem=ehSemManga(A.nome);
  if(/OMBRO A OMBRO|TAPE/.test(T))return [F.cx-w*.5,F.ombro+g*.25];
  if(/GOLA|DECOTE/.test(T))return [F.cx-w*.22,F.ombro+g*.75];
  if(/CAVA/.test(T)||(sem&&/MANGA/.test(T)))return [F.cx-w*.92,F.ombro+g+hb*.06];
  if(/MANGA|PUNHO/.test(T))return [F.cx-w*1.3,F.ombro+hb*.28];
  if(/LATERA|LADO/.test(T))return [F.cx-w,F.ombro+hb*.55];
  if(/BARRA|BAINHA/.test(T))return [F.cx-w*.55,F.barra-hb*.01];
  if(/OMBRO/.test(T))return [F.cx-w*.5,F.ombro+g*.25];
  return null}
/* contorno da peça (com cabide) na foto do mockup, sem as margens vazias: para a ficha mostrar todos os mockups do mesmo tamanho */
function bbPeca(im,cab){if(im._bb&&im._bbCab===(cab||null))return im._bb;im._bbCab=cab||null; /* v111: o cabide pode chegar depois da foto; sem isso o contorno antigo cortava o cabide */const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height;try{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0,W,H);if(cab)x.drawImage(cab,0,0,W,H);
  const d=x.getImageData(0,0,W,H).data;let x0=W,x1=-1,y0=H,y1=-1;for(let j=0;j<H;j+=2)for(let i=0;i<W;i+=2)if(d[(j*W+i)*4+3]>20){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}
  if(x1<0)return im._bb={x:0,y:0,w:W,h:H};x0=Math.max(0,x0-2);y0=Math.max(0,y0-2);x1=Math.min(W-1,x1+2);y1=Math.min(H-1,y1+2);return im._bb={x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}}catch(e){return {x:0,y:0,w:W,h:H}}}
/* quantas linhas o texto ocupa numa largura, medindo com a fonte da ficha (Arial) */
const medCtx=document.createElement('canvas').getContext('2d');
function nLinhas(t,larg,fonte){medCtx.font=fonte;let n=0;for(const par of String(t||'').split('\n')){const ws=par.split(/\s+/).filter(Boolean);if(!ws.length){n++;continue}let lin='';n++;
  for(const w of ws){const tt=lin?lin+' '+w:w;if(medCtx.measureText(tt).width>larg&&lin){n++;lin=w}else lin=tt}}return Math.max(1,n)}
/* estampa tirada do artigo (Onde ficam as estampas) não vai para a ficha nem para as listas */
function semPos(p){const A=p&&ART[p.artigo];if(!A||!A.sem||!A.sem.length)return p;const S=A.sem,q={...p};
  if(S.includes(String(p.fr.pos).startsWith('mini')?'mini':'fr'))q.fr={...p.fr,est:''};if(S.includes('nuca'))q.co={...p.co,est:''};if(S.includes('bar'))q.barra='';if(S.includes('car'))q.carimbo='';return q}
function fichaHTML(p){try{return fichaHTML0(semPos(p))}catch(err){console.error(err);return `<div class="vazio" style="padding:30px;text-align:center">Não foi possível montar esta ficha (erro: ${esc(String(err&&err.message||err))}).<br>As suas fichas salvas continuam em Biblioteca → Fichas. Mande um print desta mensagem.</div>`}}
function fichaHTML0(p){
  trocaLoja(p);sincCost(p);const A=ART[p.artigo],n=k=>+p.grade[k]||0, num=v=>String(v).replace('.',',');
  const ed=(c,v)=>`<span class="ed" contenteditable="true" data-c="${c}">${esc(v==null?'':String(v))}</span>`;
  const O=(id,c,v)=>{const o=(p.ov||{})[id+'.'+c];return o!=null?o:v};
  const ab=(x,y,w,h,cls,html,st='')=>`<div class="ab ${cls}" style="left:${x}px;top:${y}px;${w!=null?`width:${w}px;`:''}${h!=null?`height:${h}px;`:''}${st}">${html}</div>`;
  const tg=GRADE.map(g=>[...LOJAS,'PROJETO'].reduce((a,l)=>a+n(l+'|'+g),0)),inf=['1','2','4','6','8','10','12','14'];
  const tab=(tit,cols,val)=>{const tgc=cols.map(c=>[...LOJAS,'PROJETO'].reduce((a,l)=>a+n(l+'|'+c),0));return `<table><tr><th style="width:15%">${tit}</th>${cols.map(c=>`<th>${c}</th>`).join('')}<th>TOTAL</th></tr>${LOJAS.map(l=>`<tr><th>${l}</th>${cols.map(c=>`<td class="ed" contenteditable="true" inputmode="numeric" data-c="g:${l}|${c}">${esc(p.grade[l+'|'+c]||'')}</td>`).join('')}<td>${cols.reduce((a,c)=>a+n(l+'|'+c),0)||''}</td></tr>`).join('')}
    <tr class="gt"><th>GRADE TOTAL</th>${cols.map((c,i)=>`<td class="ed" contenteditable="true" inputmode="numeric" data-c="gt:${c}">${tgc[i]||''}</td>`).join('')}<td>${tgc.reduce((a,b)=>a+b,0)||''}</td></tr></table>`};
  const jpg=c=>{const b=document.createElement('canvas');b.width=c.width;b.height=c.height;const x=b.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,b.width,b.height);x.drawImage(c,0,0);return b.toDataURL('image/jpeg',.92)};
  const MF={x:165,y:262,w:250,h:322},MC={x:860,y:275,w:236,h:308}; /* medidas dele (02/12): cada mockup cabe inteiro na sua caixa, sempre do mesmo tamanho (03/12) */
  const bf=IMG[`${p.artigo}-frente-peca`],bc=IMG[`${p.artigo}-costas-peca`];
  const enc_=(im,cab,B)=>{if(!im)return {s:1,ox:B.x,oy:B.y,bb:{x:0,y:0,w:1,h:1}};const bb=bbPeca(im,cab),s=Math.min(B.w/bb.w,B.h/bb.h);return {s,bb,ox:B.x+(B.w-bb.w*s)/2,oy:B.y+(B.h-bb.h*s)/2}};
  const TF=enc_(bf,IMG[`${p.artigo}-frente-cabide`],MF),TC=enc_(bc,IMG[`${p.artigo}-costas-cabide`],MC);
  /* v111: frente e costas na MESMA escala (as duas fotos têm a mesma medida), cada uma inteira e centrada na sua caixa: as costas nunca ficam menores que a frente */
  if(bf&&bc){const s=Math.min(TF.s,TC.s);for(const[T,B]of[[TF,MF],[TC,MC]]){T.s=s;T.ox=B.x+(B.w-T.bb.w*s)/2;T.oy=B.y+(B.h-T.bb.h*s)/2}}
  const pf=(bx,by)=>[TF.ox+(bx-TF.bb.x)*TF.s,TF.oy+(by-TF.bb.y)*TF.s], pc=(bx,by)=>[TC.ox+(bx-TC.bb.x)*TC.s,TC.oy+(by-TC.bb.y)*TC.s];
  const linhas=[];const L=(a,b,cor)=>linhas.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${cor}" stroke-width="1"/>`);
  const call=(x,y,w,h,chave,cor,txt,ty,tx,tw)=>ab(x,y,w,h,'call',`<div class="im"><img src="${pretoURL(chave)}" alt=""></div><div class="c">COR: ${esc(String(cor).toUpperCase())}</div>`)+(txt?ab(tx??x-10,ty,tw??w+20,null,'vm',esc(txt)):'');
  let h='';
  // cabeçalho
  h+=ab(14,12,1092,168,'bx','');
  h+=ab(14,12,73,68,'cinza',`<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;font-size:10px;gap:3px">${EMP.logo?`<img src="${esc(EMP.logo)}" style="height:36px;max-width:64mm;object-fit:contain" alt="">`:''}${esc(String(EMP.nome||'').toUpperCase())}</div>`,'border-right:1px solid #111;border-bottom:1px solid #111');
  h+=ab(14,80,73,32,'cinza lbl',`<span style="margin:auto">${ed('colecao',p.colecao)}</span>`,'border-right:1px solid #111;border-bottom:1px solid #111;font-size:11px');
  h+=ab(87,12,199,68,'',`<div style="font-size:10px;padding:2px 4px">REF.</div><div style="font-size:34px;line-height:1;padding-left:12px">${ed('ref',p.ref)}</div>`,'border-right:1px solid #111;border-bottom:1px solid #111');
  h+=ab(87,80,199,32,'',`<div style="font-size:10px;padding:2px 4px;position:absolute">Nº PEDIDO</div><div style="font-size:26px;line-height:32px;text-align:right;padding-right:22px">${ed('pedido',p.pedido)}</div>`,'border-right:1px solid #111;border-bottom:1px solid #111');
  h+=ab(14,112,272,68,'',`<div style="display:flex;height:100%"><div class="cinza" style="width:73px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;border-right:1px solid #111">LEGENDA</div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:6px;padding-left:7px;font-size:9px;white-space:nowrap;overflow:hidden"><div style="color:#2e3192"><b style="display:inline-block;width:9px;height:9px;background:#2e3192;margin-right:5px;vertical-align:-1px"></b>AZUL: INFORMAÇÃO DE COSTURA</div><div style="color:#e3201b"><b style="display:inline-block;width:9px;height:9px;background:#e3201b;margin-right:5px;vertical-align:-1px"></b>VERMELHO: INFORMAÇÃO DE ESTAMPA</div></div></div>`,'border-right:1px solid #111');
  h+=ab(286,12,348,34,'lbl',`<b>NOME:</b>${ed('nome',p.nome)}`,'border-right:1px solid #111;border-bottom:1px solid #111');
  h+=ab(286,46,348,34,'lbl',`<b>MODELO:</b>${ed('modelo',p.modelo||A.nome)}`,'border-right:1px solid #111;border-bottom:1px solid #111');
  const tecV=p.tecido!=null&&p.tecido!==''?String(p.tecido):String((ARTX[p.artigo]||{}).tecido||'').toUpperCase();
  h+=ab(634,12,244,34,'lbl',`<b>TINGIMENTO:</b>${ed('tingTexto',(p.tingTexto||p.ting).toUpperCase())}`,'border-right:1px solid #111;border-bottom:1px solid #111;font-size:11px');
  h+=ab(878,12,228,34,'lbl',`<b>TECIDO:</b>${ed('tecido',tecV)}`,'border-bottom:1px solid #111;font-size:11px');
  /* v121: as Observações do mockup (Biblioteca > Mockups > medidas) aparecem na ficha quando a peça não tem observação própria */
  const obsV=p.obs||String((medDe(p.artigo)||{}).nota||'').toUpperCase();
  const obsCurta=obsV.length<=55&&!obsV.includes('\n');
  h+=ab(634,46,472,34,'lbl',`<b>OBS:</b>${obsCurta?ed('obs',obsV):'<span style="font-size:12px">VER OBSERVAÇÕES NA FICHA ↓</span>'}`,'border-bottom:1px solid #111');
  if(!obsCurta)h+=ab(20,690,380,null,'',`<div style="font-weight:700;font-size:11px;margin-bottom:2px">OBSERVAÇÕES DO PEDIDO</div><div class="ed" contenteditable="true" data-c="obs" style="white-space:pre-line">${esc(obsV)}</div>`,'border:1.2px solid #111;border-radius:4px;padding:5px 7px;font-size:11px;line-height:1.3;background:#fffbe8;max-height:86px;overflow:hidden');
  h+=ab(286,80,387,100,'',tab('ADULTO',GRADE,true));
  h+=ab(679,80,427,100,'',tab('INFANTIL',inf,true));
  // corpo
  h+=ab(14,182,1092,598,'bx','');
  h+=ab(290,192,null,null,'rot','FRENTE');h+=ab(918,192,null,null,'rot','COSTAS');
  const falta=`<div style="border:1px dashed #999;color:#777;font-size:12px;padding:40px 10px;text-align:center">Sem imagem desta vista ainda</div>`;
  const mk=(l,T)=>{const c=desenhar(p,l,1),b=T.bb,k=document.createElement('canvas');k.width=b.w;k.height=b.h;k.getContext('2d').drawImage(c,b.x,b.y,b.w,b.h,0,0,b.w,b.h);return ab(T.ox,T.oy,b.w*T.s,b.h*T.s,'',`<img src="${jpg(k)}" style="width:100%;height:100%;display:block" alt="">`)};
  h+=bf?mk('frente',TF):ab(MF.x,MF.y,MF.w,null,'',falta);
  h+=bc?mk('costas',TC):ab(MC.x,MC.y,MC.w,null,'',falta);
  const L0_=(LIN||{})[p.artigo]||{},LV=L0_.__v===2?L0_:Object.fromEntries(Object.entries(L0_).filter(([k])=>/^n/.test(k))); /* setas e quadros arrastados antes de 03/12 ficaram de outro tamanho: valem só os novos */
  const PT=Object.assign({},LV,p.pts||{}),alvoDe=(k,v)=>PT[k]||v,pts=[];
  const ponto=(a,b,cor,k)=>{linhas.push(`<line data-l="${k}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${cor}" stroke-width="1"/><circle data-l="${k}" cx="${b[0]}" cy="${b[1]}" r="2.6" fill="${cor}"/>`);
    pts.push(`<div class="pt naoimprime" data-pt="${k}" style="left:${b[0]-13}px;top:${b[1]-13}px"></div>`)};
  // costura (azul): enfileiradas à esquerda, cada uma na altura do ponto, com seta
  let fundo=205;
  (p.costura||'').split('\n').filter(t=>t.trim()).forEach((t,i)=>{
    const an=(A.ancoras||[])[i]||ancoraNota(t,A),hN=nLinhas(t.toUpperCase(),138,'11.5px Arial')*14,alvo=alvoDe('c'+i,an?pf(an[0],an[1]):[MF.x+MF.w*.3,fundo+hN/2]);
    const top0=Math.max(fundo,alvo?alvo[1]-hN/2:fundo);fundo=top0+hN+10;const sv=PT['n'+i],L0=sv?sv[0]:18,top=sv?sv[1]:top0;
    h+=ab(L0,top,140,null,'az2',`<div class="ed" contenteditable="true" data-c="cost:${i}">${esc(t)}</div><div class="mv naoimprime" data-mv="n${i}">✥</div><div class="rm naoimprime" data-rmnota="${i}" title="Apagar esta nota">×</div>`);
    ponto([alvo&&alvo[0]<L0+70?L0-3:L0+143,top+hN/2],alvo,'#2e3192','c'+i);
  });
  // estampas (vermelho): um quadro por estampa, com tipo, tamanho e localização
  const caixa=(x,top,w,it,ih0=110)=>{const lt=String(O(it.id,'loc',it.loc||'')).replace(/\(ARTE COM /gi,'(ARTE '),semTam=/\(ARTE /i.test(lt),cad=+String((INFO[it.chave]||{}).larg||'').replace(',','.')>0,tamO=O(it.id,'tam',null),tamV0=tamO /* v118: o que ele escreve no TAMANHO da ficha fica e vence qualquer cálculo */ /* v116: o TAMANHO da ficha vem só do cadastro da estampa (Biblioteca > Estampas); a barrinha da peça não muda a ficha, e um número antigo guardado na ficha não passa por cima */,tamD=semTam?String(tamV0??''):(tamV0??(it.tam||(it.cm?fmtCm(it.cm):tamTxt(it.chave)))),ih=Math.min(ih0,it.ihP||91),cpl=Math.floor((w-8)/6.4);
    const tt=String(O(it.id,'tam','')),nt=tt.includes('\n')?tt.split('\n').length:1;
    const corT=p.deg&&p.deg.on?'COR: DEGRADÊ '+degCores(p).join(' > '):'COR: '+(/^SEM COR$/i.test(String(it.cor||''))?'ILUSTRADA':String(it.cor||'')),tamV='TAMANHO: '+String(tamD||''),dl=nLinhas(corT.toUpperCase(),w-14,'10.5px Arial')+1+nLinhas(tamV.toUpperCase(),w-14,'10.5px Arial');
    const hh=(it.titulo?18:0)+ih+12+dl*14+10+(lt?nLinhas(lt.toUpperCase(),w-12,'bold 10px Arial')*13+11:12);
    const html=ab(x,top,w,null,'cx',`${it.titulo?`<div class="vm" style="padding:3px 2px 0">${esc(it.titulo)}</div>`:''}<div class="im" style="height:${ih}px"><img src="${/^SEM COR$/i.test(String(O(it.id,'cor',it.cor)||''))?estMapaURL(it.chave,'SEM COR'):pretoURL(it.chave)}" alt=""></div>
      <div class="dd"><div>COR: ${ed(`b:${it.id}.cor`,O(it.id,'cor',p.deg&&p.deg.on?`DEGRADÊ ${degCores(p).map(c=>String(c).toUpperCase()).join(' > ')}`:(/^SEM COR$/i.test(String(it.cor||''))?'ILUSTRADA':String(it.cor).toUpperCase())))}</div><div>TIPO: ${ed(`b:${it.id}.tipo`,it.tipo||'ESTAMPA')}</div><div>TAMANHO: ${ed(`b:${it.id}.tam`,tamD)}</div></div><div class="vm lc ed" contenteditable="true" data-c="b:${it.id}.loc">${esc(lt)}</div>`);
    return {html,hh};
  };
  const coluna=(x,w,itens,lado,limite=780,ini=194)=>{
    /* monta a coluna com um tamanho de arte; os quadros que ele arrastou ficam onde ele pôs, mas nunca um por cima do outro */
    const plano=ih=>{let fim=ini;const cs=itens.map(it=>caixa(x,0,w,it,ih)),tops=[],tot=cs.reduce((a,c)=>a+c.hh+10,0),apertado=tot>limite-292;
      const SLOT={car:194,fr:421,barra:604,co:195}; /* lugar fixo de cada quadro (medidas dele, 02/12): toda ficha sai igual */
      itens.forEach((it,i)=>{const top=Math.max(fim,SLOT[it.id]!=null?SLOT[it.id]:fim);tops.push(top);fim=top+cs[i].hh+(apertado?6:10)});
      let teto=limite;for(let i=itens.length-1;i>=0;i--){tops[i]=Math.max(ini,Math.min(tops[i],teto-cs[i].hh));teto=tops[i]-8}
      const pos=itens.map((it,i)=>{const sv=PT['Q'+it.id];return {i,L:sv?sv[0]:x,T:sv?sv[1]:tops[i]}});
      const ord=[...pos].sort((a,b)=>a.T-b.T);for(let j=1;j<ord.length;j++){const a=ord[j-1],b=ord[j];if(b.T<a.T+cs[a.i].hh+6)b.T=a.T+cs[a.i].hh+6}
      return {cs,pos,fundo:Math.max(ini,...ord.map(o=>o.T+cs[o.i].hh))}};
    let ih=110,pl=plano(ih);while(ih>30&&pl.fundo>limite){ih-=4;pl=plano(ih)}
    if(pl.fundo>limite){const sobe=pl.fundo-limite;pl.pos.forEach(o=>o.T=Math.max(186,o.T-sobe))}
    itens.forEach((it,i)=>{const {L:L0,T:T0}=pl.pos[i];
      h+=pl.cs[i].html.replace(`left:${x}px;top:0px`,`left:${L0}px;top:${T0}px`).replace(/<\/div>$/,`<div class="mv naoimprime" data-mv="Q${it.id}">✥</div></div>`);
      const al=alvoDe('b'+it.id,it.alvo);if(al)ponto([al[0]<L0+w/2?L0:L0+w,T0+(it.titulo?18:0)+30],al,'#e3201b','b'+it.id)})};
  const meio=e=>[e.x+e.w/2,e.y+e.h/2];
  const itF=posicoes(p,'frente').filter(e=>!e.papel.startsWith('extra')&&e.papel!=='carimbo').map(e=>e.papel==='frente'
    ?{id:'fr',chave:e.chave,cor:e.cor,tipo:p.fr.tipo,cm:e.cm,tam:'',loc:medLoc(p.artigo,'fr')??textoFrente(p),alvo:pf(...meio(e))}
    :{id:'barra',ihP:89,chave:e.chave,cor:e.cor,cm:e.cm,tipo:p.barraTipo||p.sereiaTipo,loc:medLoc(p.artigo,'bar')??locBarra(p.artigo),alvo:pf(...meio(e))});
  const extra=(lado,ordem,pp)=>posicoes(p,lado).filter(e=>e.papel.startsWith('extra')).map(e=>{const x=p.extras[+e.papel.slice(5)];
     return (x.ordem||'auto')===ordem?{id:'x'+e.papel.slice(5),chave:e.chave,cor:e.cor,cm:e.cm,tipo:x.tipo,tam:x.tam,loc:(x.loc||(x.onde&&medLoc(p.artigo,'n:'+x.onde))||'').toUpperCase(),alvo:pp(...meio(e))}:null}).filter(Boolean);
  /* quadros "pela altura": entram na coluna na ordem da altura da estampa, para as linhas não se cruzarem */
  const porAltura=(lista,novos)=>{for(const it of novos){let i=lista.findIndex(o=>o.alvo&&it.alvo&&o.alvo[1]>it.alvo[1]);if(i<0)i=lista.length;lista.splice(i,0,it)}};
  itF.splice(0,0,...extra('frente','antes',pf));itF.push(...extra('frente','depois',pf));porAltura(itF,extra('frente','auto',pf));
  /* carimbo interno fica na coluna da frente, logo acima da estampa frontal */
  if(p.carimbo){const ci={id:'car',chave:p.carimbo,cor:corCar(p),tipo:p.carimboTipo,titulo:'CARIMBO INTERNO',ihP:110,loc:medLoc(p.artigo,'car')??locG(p.artigo,'car')??`${String(A.carimboCm||2).replace('.',',')}cm ABAIXO DA COSTURA DA GOLA`,alvo:(()=>{const e=posicoes(p,'frente').find(e=>e.papel==='carimbo');return e?pf(e.x+e.w/2,Math.min(e.y+e.h/2,e.clip?e.y+(e.clip-e.y)/2:e.y+e.h/2)):pc(A.co?A.co.cx:0,A.co?A.co.gola+2*A.esc:0)})()};const k=itF.findIndex(x=>x.id==='fr');itF.splice(k>=0?k:0,0,ci)}
  coluna(430,205,itF,'frente');
  const itC=posicoes(p,'costas').filter(e=>!e.papel.startsWith('extra')).map(e=>({id:'co',ihP:110,chave:e.chave,cor:e.cor,cm:e.cm,tipo:p.co.tipo,loc:medLoc(p.artigo,'nuca')??(p.co.pos==='costas'?null:locG(p.artigo,'nuca'))??`${num(p.co.pos==='costas'?A.costas:A.nuca)}cm ABAIXO DA COSTURA DA GOLA`,alvo:pc(...meio(e))}));
  itC.splice(0,0,...extra('costas','antes',pc));itC.push(...extra('costas','depois',pc));porAltura(itC,extra('costas','auto',pc));
  coluna(648,187,itC,'costas',780,195);
  return `<div class="fichaA" data-pid="${p.id}" style="position:absolute;inset:0">${h}<svg viewBox="0 0 1123 794">${linhas.join('')}</svg>${pts.join('')}</div>`;
}

// ---------- mapa ----------
/* v97: imagem da estampa/carimbo no mapa (na cor escolhida; SEM COR = como foi subida) */
const cacheMapaEst={};
function estMapaURL(chave,cor){garantirTexto(chave);const im=IMG['e-'+chave];if(!im)return '';const k=chave+'|'+cor+'|'+(EST[chave]&&EST[chave].w);if(cacheMapaEst[k])return cacheMapaEst[k];
  const sc=Math.min(1,1400/im.width),w=Math.max(1,Math.round(im.width*sc)),h=Math.max(1,Math.round(im.height*sc));let c;
  if(cor==='SEM COR'||/ILUSTRAD|ORIGINAL/.test(String(cor).toUpperCase())){c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(reduzir(im,w,h),0,0,w,h)}
  else c=tingir(daTinta(chave,im),hexDe('pant',cor),w,h);
  return cacheMapaEst[k]=semMargem(c).toDataURL()}
/* quais lados cada peça mostra, conforme a opção "Mostrar" */
function ladosMapa(itens){const modo=mapa.lado||'frente',vistos=new Set(),r=new Map();
  for(const p of itens){let l;if(modo==='ambos')l=['frente','costas'];else if(modo==='um'){l=vistos.has(p.artigo)?['frente']:['frente','costas'];vistos.add(p.artigo)}
    else if(modo==='escolher')l=(mapa.ambos||{})[p.id]?['frente','costas']:['frente'];else l=[modo];r.set(p.id,l)}
  return r}
/* v101: o mapa travava ao abrir: redesenhava todas as peças em tamanho cheio a cada vez e a lista desenhava a miniatura de TODAS
   as peças salvas de uma vez. Agora o desenho de cada peça fica guardado até a peça mudar, e a miniatura só é feita quando aparece na tela. */
const cacheMapaFig=new Map();
function figMapa(p,l){const k=l+'|'+(window.verDesenho||0)+'|'+JSON.stringify(p);let u=cacheMapaFig.get(k);
  if(!u){const b=IMG[`${p.artigo}-${l}-peca`];u=desenhar(p,l,b&&b.width>1400?1400/b.width:1).toDataURL('image/png');if(cacheMapaFig.size>200)cacheMapaFig.clear();cacheMapaFig.set(k,u)}return u}
/* v116: MAPA EM GRADE AUTOMÁTICA (pedido dele: o mapa antigo, de arrastar e puxar, ficava torto e dava trabalho).
   Peças (e estampas soltas) entram numa grade alinhada, todas do mesmo tamanho, na ordem em que ele clicou na lista de Mockups.
   O número de colunas é o que deixa cada peça maior na folha. Não tem arrastar nem "arrumar": está sempre arrumado. */
function mapaHTML(){
  const itens=mapa.itens.map(id=>pecas.find(p=>p.id===id)).filter(Boolean);
  const LM=ladosMapa(itens),cel=[];for(const p of itens){for(const l of LM.get(p.id))if(IMG[`${p.artigo}-${l}-peca`])cel.push({p,l,k:p.id+'|'+l})}
  (mapa.est||[]).forEach(e=>{const u=estMapaURL(e.chave,e.cor);if(u)cel.push({e,u,k:'e:'+e.id})});
  const n=cel.length,X0=22,Y0=64,W=1123-44,H=794-Y0-18,g=14,cap=0,AR=.78;
  let best={c:1,s:0};for(let c=1;c<=Math.max(1,n);c++){const r=Math.ceil(Math.max(1,n)/c),cw=(W-g*(c-1))/c,ch=(H-g*(r-1))/r-cap,sz=Math.min(cw,ch*AR);if(sz>best.s)best={c,s:sz}}
  const cols=best.c,rows=Math.ceil(Math.max(1,n)/cols),cw=best.s,ch=best.s/AR+cap,gw=cols*cw+(cols-1)*g,gh=rows*ch+(rows-1)*g,x0=X0+(W-gw)/2,y0=Y0+(H-gh)/2;
  const figs=cel.map((v,i)=>{const r=Math.floor(i/cols),nr=Math.min(cols,n-r*cols),xr=x0+(gw-(nr*cw+(nr-1)*g))/2; /* última linha centralizada */
    const st=`left:${xr+(i%cols)*(cw+g)}px;top:${y0+r*(ch+g)}px;width:${cw}px;height:${ch}px`;
    if(v.e)return `<figure class="mfig mest" data-k="${esc(v.k)}" style="${st}"><img src="${v.u}" alt=""><button type="button" class="rm naoimprime" data-rm="${esc(v.e.id)}" aria-label="Tirar">×</button></figure>`;
    return `<figure class="mfig" data-k="${esc(v.k)}" style="${st}"><img src="${figMapa(v.p,v.l)}" alt=""><button type="button" class="rm naoimprime" data-mout="${esc(v.p.id)}" aria-label="Tirar do mapa">×</button></figure>`});
  return `<div class="tit">${esc(String(EMP.nome||'').toUpperCase())}<br><b>MAPA ${esc(String(mapa.nome||'').toUpperCase())}</b></div>${figs.join('')||'<p style="position:absolute;left:22px;top:70px;color:#666">Clique nos mockups da lista ao lado para pôr no mapa.</p>'}`;
}
$('#mapa').addEventListener('click',e=>{const b=e.target.closest('[data-mout]');if(!b)return;mapa.itens=mapa.itens.filter(i=>i!==b.dataset.mout);gravar('mapa',mapa);atualizarMapa()});

// ---------- ficha em PNG (desenha a ficha num canvas, funciona no iPad) ----------
/* v94: a imagem entra no PNG como aparece na tela. Antes ela era esticada até encher a caixa inteira; no mapa a caixa
   é mais larga que o vestido (na tela o "object-fit:contain" encaixa sem esticar) e o vestido saía achatado no PNG. */
function desenharImg(x,el,cs,l,t,w,h){ /* medidas do CSS já estão no tamanho da folha (1123 px) */
  const px=v=>parseFloat(v)||0,pl=px(cs.paddingLeft)+px(cs.borderLeftWidth),pr=px(cs.paddingRight)+px(cs.borderRightWidth),pt=px(cs.paddingTop)+px(cs.borderTopWidth),pb=px(cs.paddingBottom)+px(cs.borderBottomWidth);
  const cx=l+pl,cy=t+pt,cw=w-pl-pr,ch=h-pt-pb,nw=el.naturalWidth,nh=el.naturalHeight,fit=cs.objectFit||'fill';if(cw<=0||ch<=0)return;
  if(fit==='fill'){x.drawImage(el,cx,cy,cw,ch);return}
  const op=String(cs.objectPosition||'50% 50%').split(' '),pos=(v,sobra)=>{v=v||'50%';if(v.endsWith('%'))return sobra*parseFloat(v)/100;if(v==='left'||v==='top')return 0;if(v==='right'||v==='bottom')return sobra;if(v==='center')return sobra/2;return parseFloat(v)||0};
  let k=fit==='cover'?Math.max(cw/nw,ch/nh):fit==='none'?1:Math.min(cw/nw,ch/nh);if(fit==='scale-down')k=Math.min(k,1);
  const dw=nw*k,dh=nh*k,dx=cx+pos(op[0],cw-dw),dy=cy+pos(op[1]||op[0],ch-dh);
  x.save();x.beginPath();x.rect(cx,cy,cw,ch);x.clip();x.drawImage(el,dx,dy,dw,dh);x.restore()}
function fichaPNG(raiz,K=3){if(!raiz||!raiz.isConnected)throw new Error('folha fora da tela');
  const R0=raiz.getBoundingClientRect(),s=R0.width/1123,c=document.createElement('canvas');c.width=1123*K;c.height=794*K;
  const x=c.getContext('2d');x.scale(K,K);x.fillStyle='#fff';x.fillRect(0,0,1123,794);
  const box=r=>[(r.left-R0.left)/s,(r.top-R0.top)/s,r.width/s,r.height/s];
  const cor=v=>v&&v!=='transparent'&&!/rgba\(.*,\s*0\)$/.test(v);
  const els=[raiz,...raiz.querySelectorAll('*')];
  for(const el of els){if(el.closest('.pt,.naoimprime')||el.closest('svg'))continue;const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;
    const[l,t,w,h]=box(el.getBoundingClientRect());if(!w||!h)continue;
    /* v94: célula de tabela com bordas juntas (como na tela): linha única em cima da divisa, sem canto arredondado (no PDF em alta aparecia linha dupla) */
    const colap=/^T[DH]$/.test(el.tagName)&&el.closest('table')&&getComputedStyle(el.closest('table')).borderCollapse==='collapse';const rad=colap?0:(parseFloat(cs.borderTopLeftRadius)||0);
    const caminho=()=>{x.beginPath();if(rad&&x.roundRect)x.roundRect(l,t,w,h,rad);else x.rect(l,t,w,h)};
    if(cor(cs.backgroundColor)&&!el.matches('.ed:focus')){x.fillStyle=cs.backgroundColor;caminho();x.fill()}
    const bw=['Top','Right','Bottom','Left'].map(d=>parseFloat(cs['border'+d+'Width'])||0),bc=['Top','Right','Bottom','Left'].map(d=>cs['border'+d+'Color']);
    if(!colap&&bw.every(v=>v===bw[0])&&bw[0]&&bc.every(v=>v===bc[0])&&cs.borderTopStyle!=='none'){x.strokeStyle=bc[0];x.lineWidth=bw[0];x.beginPath();if(rad&&x.roundRect)x.roundRect(l+bw[0]/2,t+bw[0]/2,w-bw[0],h-bw[0],rad);else x.rect(l+bw[0]/2,t+bw[0]/2,w-bw[0],h-bw[0]);x.stroke()}
    else bw.forEach((b,i)=>{if(!b||cs['border'+['Top','Right','Bottom','Left'][i]+'Style']==='none')return;x.strokeStyle=bc[i];x.lineWidth=b;x.beginPath();
      const o=colap?0:b/2;if(i===0){x.moveTo(l,t+o);x.lineTo(l+w,t+o)}if(i===2){x.moveTo(l,t+h-o);x.lineTo(l+w,t+h-o)}if(i===3){x.moveTo(l+o,t);x.lineTo(l+o,t+h)}if(i===1){x.moveTo(l+w-o,t);x.lineTo(l+w-o,t+h)}x.stroke()});
    if(el.tagName==='IMG'&&el.complete&&el.naturalWidth){try{desenharImg(x,el,cs,l,t,w,h)}catch(e){console.warn(e)}}
    for(const n of el.childNodes){if(n.nodeType!==3||!n.data.trim())continue; // textos deste elemento (na ordem, para um quadro cobrir o de baixo)
      x.font=`${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize)}px ${cs.fontFamily}`;x.fillStyle=cs.color;x.textBaseline='middle';
      const up=cs.textTransform==='uppercase';const rg=document.createRange();let run='',rx=0,ry=null,rh=0;
      const solta=()=>{if(run.trim())x.fillText(up?run.toUpperCase():run,rx,ry+rh/2);run=''};
      for(let i=0;i<n.data.length;i++){rg.setStart(n,i);rg.setEnd(n,i+1);const rs=rg.getClientRects();if(!rs.length)continue;const[l2,t2,w2,h2]=box(rs[0]);
        if(ry===null||Math.abs(t2-ry)>2){solta();rx=l2;ry=t2;rh=h2}run+=n.data[i]}
      solta()}
  }
  // linhas e pontos
  raiz.querySelectorAll('svg line').forEach(L=>{x.strokeStyle=L.getAttribute('stroke');x.lineWidth=+L.getAttribute('stroke-width')||1;x.beginPath();x.moveTo(+L.getAttribute('x1'),+L.getAttribute('y1'));x.lineTo(+L.getAttribute('x2'),+L.getAttribute('y2'));x.stroke()});
  raiz.querySelectorAll('svg circle').forEach(C=>{x.fillStyle=C.getAttribute('fill');x.beginPath();x.arc(+C.getAttribute('cx'),+C.getAttribute('cy'),+C.getAttribute('r'),0,7);x.fill()});
  return c;
}
/* v102: nome da peça aberta (Peça e Ficha): o mesmo nome com que a ficha é salva, sem o código (o código só nasce na ficha) */
function nomeAberto(q){return descricaoPeca(q)||'Peça nova'}
function nomesAbertos(){const f=$('#fc-nome');if(f)f.textContent=F?(F.ref||nomeAberto(F)):'Escolha o mockup';const m=$('#mp-nome');if(m){const n=(mapa.nome||'').trim().toUpperCase();m.textContent=n||'Dê um nome ao mapa';m.classList.toggle('sem-nome',!n)}}
function descricaoPeca(q){const tg=String(q.ting||'').split('/')[0].trim(),f=q.fr&&q.fr.est?q.fr:(q.co&&q.co.est?q.co:null);
  const cor=f?(/ORIGINAL|ILUSTRAD|^SEM COR$/i.test(f.cor||'')?'ILUSTRADA':String(f.cor||'').split('/')[0].trim()):'';
  return [ART[q.artigo]?ART[q.artigo].nome:'',tg,f?nomeEst(f.est):'',cor].filter(Boolean).join(' ').toUpperCase()}
const nomeFicha=raiz=>{if(raiz&&raiz.id==='mapa')return (/^\s*mapa\b/i.test(mapa.nome||'')?mapa.nome:'MAPA - '+(mapa.nome||'SEM NOME')).toUpperCase().replace(/[\\/:*?"<>|]+/g,' ').trim()+'.png';const q=pecaDe(raiz)||P;return (([q.ref,descricaoPeca(q)].filter(Boolean).join(' - '))||'FICHA').replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,' ').trim()+'.png'};
/* v94: PDF de verdade (antes "PDF" só abria a janela de imprimir). A folha é desenhada como no PNG, em ~300 pontos por
   polegada no papel escolhido, sem compressão com perda (texto e medidas nítidos). Várias fichas = um PDF com várias páginas. */
let jsPDFp=null;
function carregarJsPDF(){return jsPDFp||(jsPDFp=new Promise((ok,erro)=>{if(window.jspdf)return ok(window.jspdf.jsPDF);const sc=document.createElement('script');sc.src='arquivos/jspdf/jspdf.umd.min.js';sc.onload=()=>window.jspdf?ok(window.jspdf.jsPDF):erro(new Error('jsPDF'));sc.onerror=()=>{jsPDFp=null;erro(new Error('jsPDF'))};document.head.append(sc)}))}
async function salvarArquivo(blob,nome,destino,tipo){
  if(destino){try{const fh=destino.kind==='directory'?await destino.getFileHandle(nome,{create:true}):destino;const w=await fh.createWritable();await w.write(blob);await w.close();toast('Salvo: '+nome);return true}catch(e){toast('Não foi possível salvar nessa pasta');return false}}
  const file=new File([blob],nome,{type:tipo});
  if(navigator.canShare&&navigator.canShare({files:[file]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[file],title:nome});return true}catch(e){if(e.name==='AbortError')return false}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nome;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},3000);toast('Salvo: '+nome);return true}
async function gerarPDF(raizes){const J=await carregarJsPDF();const cf=ler('impressao',{papel:'A4',margem:'5'}),P0={A4:[297,210],A3:[420,297],Letter:[279.4,215.9]}[cf.papel]||[297,210],m=+cf.margem||0;
  const aw=P0[0]-2*m,ah=P0[1]-2*m,e=Math.min(aw/1123,ah/794),fw=1123*e,fh=794*e;
  /* resolução: ~300 por polegada no papel, sem passar do limite de tamanho de imagem do iPad (16 milhões de pontos) */
  const K=Math.max(2,Math.min(Math.sqrt(16e6/(1123*794)),(fw/25.4*300)/1123));
  const doc=new J({orientation:'landscape',unit:'mm',format:cf.papel==='Letter'?'letter':cf.papel.toLowerCase(),compress:true});
  raizes.forEach((r,i)=>{if(i)doc.addPage();const c=fichaPNG(r,K);doc.addImage(c,'PNG',m+(aw-fw)/2,m+(ah-fh)/2,fw,fh,undefined,'FAST');c.width=c.height=1});
  return doc.output('blob')}
async function salvarPDF(raizes,pre){if(!raizes||!raizes.length)return;document.activeElement&&document.activeElement.blur&&document.activeElement.blur();
  const nome=raizes.length>1?('FICHAS - '+dataBR(Date.now()).replace(/[\/:]/g,'-')+'.pdf'):nomeFicha(raizes[0]).replace(/\.png$/i,'.pdf');
  let destino=pre||null;try{if(!pre&&window.showSaveFilePicker)destino=await showSaveFilePicker({suggestedName:nome,types:[{description:'Arquivo PDF',accept:{'application/pdf':['.pdf']}}]})}catch(e){if(e.name==='AbortError')return}
  toast('Gerando o PDF…');let blob;try{blob=await gerarPDF(raizes)}catch(e){console.error(e);avisoErro('Não foi possível gerar o PDF ('+(e&&e.message||e)+'). Tente salvar em PNG ou Imprimir.');return}
  await salvarArquivo(blob,nome,destino,'application/pdf')}
async function salvarFichaPNG(raiz,destino){if(!raiz)return;if(pecaDe(raiz)===P)salvar(true);document.activeElement&&document.activeElement.blur&&document.activeElement.blur();
  const q=pecaDe(raiz)||P,nome=nomeFicha(raiz);
  const c=fichaPNG(raiz);const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob){toast('Não foi possível gerar a imagem');return}
  await salvarArquivo(blob,nome,destino,'image/png')}


// ---------- biblioteca de fichas e mapas (guardadas no aparelho, com espaço grande) ----------
window.__IDB=null;const IDB={p:null,abrir(){return this.p||(this.p=new Promise((ok,er)=>{const r=indexedDB.open('jottas-aline',3);r.onupgradeneeded=()=>{const d=r.result;for(const n of['fichas','mapas','imgs','fimgs'])if(!d.objectStoreNames.contains(n))d.createObjectStore(n,{keyPath:'id'})};r.onsuccess=()=>{const d=r.result;d.onclose=()=>{this.p=null};d.onversionchange=()=>{d.close();this.p=null};ok(d)};r.onerror=()=>{this.p=null;er(r.error)}}))},
  /* iPad/Safari às vezes fecha o banco quando o app fica em segundo plano: abre de novo e tenta mais uma vez */
  async op(st,modo,fn,deNovo){const d=await this.abrir();try{return await new Promise((ok,er)=>{const t=d.transaction(st,modo),r=fn(t.objectStore(st));t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>er(t.error);t.onabort=()=>er(t.error||new Error('cancelado'))})}catch(e){if(!deNovo&&e&&e.name==='InvalidStateError'){this.p=null;return this.op(st,modo,fn,1)}throw e}},
  /* v143: as fotos de dentro de cada ficha ficam guardadas UMA vez só (store 'fimgs') e a ficha guarda só um atalho. O texto da foto é o mesmo, letra por letra: ao abrir, volta idêntico. */
  v:0,pf:0,async fiHash(t){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,40)},
  async fichaLeve(v){if(!v||typeof v.html!=='string'||!(window.crypto&&crypto.subtle))return v;const us=[...new Set(v.html.match(/data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+/g)||[])].filter(u=>u.length>2000);if(!us.length)return v;let h=v.html;
    for(const u of us){const id=await this.fiHash(u);if(await this.op('fimgs','readonly',s=>s.getKey(id))===undefined)await this.op('fimgs','readwrite',s=>s.put({id,src:u}));h=h.split(u).join('idb-img:'+id)}return{...v,html:h}},
  async fichaCheia(v){if(!v||typeof v.html!=='string'||v.html.indexOf('idb-img:')<0)return v;let h=v.html;const ids=[...new Set([...h.matchAll(/idb-img:([0-9a-f]{40})/g)].map(m=>m[1]))];
    for(const id of ids){const f=await this.op('fimgs','readonly',s=>s.get(id));if(!f)throw new Error('foto da ficha não encontrada '+id);h=h.split('idb-img:'+id).join(f.src)}return{...v,html:h}},
  async put(st,v){this.v++;if(st!=='fichas')return this.op(st,'readwrite',s=>s.put(v));this.pf++;try{const w=await this.fichaLeve(v);return await this.op(st,'readwrite',s=>s.put(w))}finally{this.pf--}},
  async get(st,id){const x=await this.op(st,'readonly',s=>s.get(id));return st==='fichas'?this.fichaCheia(x):x},
  async del(st,id){this.v++;const r=await this.op(st,'readwrite',s=>s.delete(id));if(st==='fichas')setTimeout(()=>this.limparFotos().catch(console.warn),1500);return r},
  async todos(st,leve){const l=await this.op(st,'readonly',s=>s.getAll());if(st!=='fichas'||leve)return l;const o=[];for(const x of l)o.push(await this.fichaCheia(x));return o},
  /* apaga foto de ficha que nenhuma ficha usa mais */
  async limparFotos(){if(this.pf||this.migrando)return;const fs=await this.op('fichas','readonly',s=>s.getAll()),usadas=new Set();for(const f of fs)for(const m of String(f.html||'').matchAll(/idb-img:([0-9a-f]{40})/g))usadas.add(m[1]);
    if(this.pf)return;for(const id of await this.op('fimgs','readonly',s=>s.getAllKeys()))if(!usadas.has(id))await this.op('fimgs','readwrite',s=>s.delete(id))},
  /* ficha antiga: troca as fotos de dentro por atalhos; só vale depois de abrir de volta e conferir que ficou idêntica (senão devolve a original) */
  async migrarFichas(){if(this.migrando||!(window.crypto&&crypto.subtle))return;this.migrando=1;const r={feitas:0,iguais:0,falhas:0};try{for(const id of await this.op('fichas','readonly',s=>s.getAllKeys())){
      const o=await this.op('fichas','readonly',s=>s.get(id));if(!o||typeof o.html!=='string'||!/data:image\/[a-z0-9.+-]+;base64,/.test(o.html))continue;
      try{const w=await this.fichaLeve(o);if(w===o)continue;await this.op('fichas','readwrite',s=>s.put(w));const volta=await this.get('fichas',id);
        if(volta&&volta.html===o.html)r.iguais++;else{await this.op('fichas','readwrite',s=>s.put(o));r.falhas++;console.error('ficha '+id+' ficou diferente: devolvida a original')}r.feitas++}
      catch(e){r.falhas++;console.error('ficha '+id,e);try{await this.op('fichas','readwrite',s=>s.put(o))}catch(e2){console.error(e2)}}}}finally{this.migrando=0}
    window.__fichasMig=r;this.v++;try{await this.limparFotos()}catch(e){console.warn(e)}return r},
  /* foto de mockup: se o aparelho não conseguir guardar, avisa (antes falhava calado e a foto sumia ao abrir de novo) */
  salvarImg(v){return this.put('imgs',v).catch(e=>{console.error('foto',v.id,e);toast('Não foi possível salvar a foto neste aparelho. Tente novamente.')})}};
window.__IDB=IDB;window.NUVEM&&NUVEM.ligarIdb&&NUVEM.ligarIdb(); /* v149: a nuvem acompanha o banco do aparelho desde já (app.js agora carrega à parte) */
setTimeout(()=>IDB.migrarFichas().catch(e=>console.warn(e)),5000); /* o site principal carrega depois do 'load', então não dá para esperar por ele */
const dataBR=t=>new Date(t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'});
/* v153: dica para quem abre o site pela primeira vez (some depois do Entendi, neste aparelho) */
const dataCurta=t=>new Date(t).toLocaleDateString('pt-BR'); /* v153: nos cartões da Biblioteca, só a data */
/* peça do pedido que virou salva: se já existe a mesma peça (mesma REF + descrição), atualiza aquela; senão vira peça nova */
function fixarRascunho(q){delete q.rascunho;const ch=chavePeca(q);const o=pecas.find(p=>p!==q&&!p.rascunho&&chavePeca(p)===ch);
  if(o){const novo=JSON.parse(JSON.stringify(q));novo.id=o.id;novo._v=o._v;novo._f=o._f;pecas[pecas.indexOf(o)]=novo;q.rascunho=1;gravar('pecas',pecas);return novo}
  gravar('pecas',pecas);return q}
function fixarDaFicha(r){const q=pecaDe(r);if(q&&q===F)return F;if(q===P){salvar(true);return P}if(q&&q.rascunho)return fixarRascunho(q);return q}
async function guardarFicha(raiz,q0){const q=q0||pecaDe(raiz)||P;if(!q)return;try{const clone=raiz.cloneNode(true);clone.querySelectorAll('[contenteditable]').forEach(e=>e.removeAttribute('contenteditable'));
  await IDB.put('fichas',{id:'f'+q.id,_b:q._f,pid:q.fonte||q.id,dados:q===F?semMarca(JSON.parse(JSON.stringify(F))):undefined,ref:q.ref||'',nome:descricaoPeca(q),artigo:ART[q.artigo]?ART[q.artigo].nome:'',data:Date.now(),html:clone.outerHTML,thumb:fichaPNG(raiz,.4).toDataURL('image/jpeg',.75)})}catch(e){toast('Não foi possível salvar a ficha na Biblioteca')}}
let saidaAlvo=null;
/* v100: SALVAR UNIFICADO + PEÇA QUE SUMIA DA FICHA.
   Erro antigo: o botão guardava a folha que estava na tela quando ele foi clicado. Se a ficha fosse redesenhada antes de salvar
   (acontece sempre depois de escrever um texto nela, como a REF da peça nova), o arquivo saía da folha velha, que já tinha saído
   da tela: só as linhas vermelhas e azuis, sem a peça (no arquivo baixado e na miniatura da Biblioteca).
   Agora a folha é procurada de novo na hora de salvar, o redesenho pendente é feito antes e as imagens são esperadas. */
function raizesDe(a){if(a.tela==='mapa')return [$('#mapa')];if(a.tela==='fichaver')return [$('#fv .fichaA')];
  if(a.tela==='lote')return [...$$('#lote .fichaA')].filter(r=>!a.pid||r.dataset.pid===a.pid);return [$('#ficha .fichaA')]}
async function folhasProntas(a){const el=document.activeElement;if(el&&el.blur&&el!==document.body)el.blur();
  if(fichaPendente){fichaPendente=false;redesenharFichas();desenharExtras();preencher();pintarEditor()}
  const rs=raizesDe(a).filter(r=>r&&r.isConnected);
  await Promise.all(rs.flatMap(r=>[...r.querySelectorAll('img')]).map(i=>i.complete&&i.naturalWidth?(i.decode?i.decode().catch(()=>{}):0):new Promise(ok=>{i.addEventListener('load',ok,{once:true});i.addEventListener('error',ok,{once:true});setTimeout(ok,5000)})));
  return rs.filter(r=>r.isConnected)}
const emLote=a=>a.tela==='lote'&&!a.pid;
/* Salvar: guarda no sistema (Biblioteca) E baixa o arquivo. No computador abre direto a janela de salvar (PNG ou PDF). */
function saida(tela,modo='salvar',pid){const a={tela,pid,guardar:tela!=='fichaver'};
  if(modo==='salvar'&&window.showSaveFilePicker&&!emLote(a)){executarSaida(a,'salvar');return}
  saidaAlvo=a;const imp=modo==='print',m=tela==='mapa';
  $('#ds-tit').textContent=(imp?'Imprimir ':'Salvar ')+(m?'mapa':emLote(a)?'todas as fichas':'ficha');
  $('#ds-fmt-w').hidden=imp;$('#ds-ok').value=imp?'print':'salvar';$('#ds-ok').textContent=imp?'Imprimir':'Salvar';
  const cf=ler('impressao',{papel:'A4',margem:'5'});$('#ds-papel').value=cf.papel;$('#ds-margem').value=cf.margem;
  $('#ds-aviso').textContent=imp?'Papel e margem também valem para o PDF.':m?'O mapa também fica salvo em Biblioteca → Mapas.':a.guardar?'Também fica salvo em Biblioteca → Fichas.':'';
  $('#dlg-saida').showModal()}
$('#dlg-saida').addEventListener('close',()=>{const a=saidaAlvo,v=$('#dlg-saida').returnValue;saidaAlvo=null;if(!a||!['salvar','print'].includes(v))return;
  gravar('impressao',{papel:$('#ds-papel').value,margem:$('#ds-margem').value});executarSaida(a,v,$('#ds-fmt').value)});
async function executarSaida(a,modo,fmt){
  /* as janelas do Windows (salvar arquivo / escolher pasta) precisam abrir logo depois do clique: vêm antes de tudo */
  let v=fmt||'png',pre=null,pasta=null;
  if(modo==='salvar'&&window.showSaveFilePicker&&!emLote(a)){const r0=raizesDe(a)[0];
    try{pre=await showSaveFilePicker({suggestedName:nomeFicha(r0),types:[{description:'Imagem PNG',accept:{'image/png':['.png']}},{description:'Arquivo PDF',accept:{'application/pdf':['.pdf']}}]})}catch(e){if(e.name==='AbortError')return;pre=null}
    if(pre)v=/\.pdf$/i.test(pre.name)?'pdf':'png'}
  if(modo==='salvar'&&emLote(a)&&v==='png'&&window.showDirectoryPicker){try{pasta=await showDirectoryPicker({mode:'readwrite'})}catch(e){if(e.name==='AbortError')return}}
  const rs=await folhasProntas(a);if(!rs.length){toast('A folha não foi encontrada. Abra a tela novamente e salve.');return}
  if(a.tela==='mapa')await guardarMapa();else if(a.guardar)for(const r of rs)await guardarFicha(r,fixarDaFicha(r));
  if(modo==='print'){imprimir(a.tela);return}
  if(v==='pdf'){await salvarPDF(rs,pre);return}
  for(const r of rs){await salvarFichaPNG(r,pre||pasta);if(rs.length>1&&!pasta)await new Promise(ok=>setTimeout(ok,700))}}
$('#b-saida-ficha').onclick=()=>saida('ficha');$('#b-imp-ficha').onclick=()=>saida('ficha','print');
$('#b-saida-lote').onclick=()=>saida('lote');$('#b-imp-lote').onclick=()=>saida('lote','print');
$('#b-saida-fv').onclick=()=>saida('fichaver');$('#b-imp-fv').onclick=()=>saida('fichaver','print');
let fichaAberta=null;
/* v141: a lista de fichas lia as fichas INTEIRAS (uns 1 MB cada) a cada letra digitada na busca. Agora lê uma vez, guarda só o resumo (nome, miniatura) e só lê de novo se alguma ficha mudar */
let fichasResumo=null;
async function fichasLeves(){if(fichasResumo&&fichasResumo.v===IDB.v)return fichasResumo.l;const v=IDB.v,todas=await IDB.todos('fichas',1);const l=todas.map(({html,...m})=>m);fichasResumo={v,l};return l}
async function listarFichas(){const q=semAcento($('#fg-busca').value||'').trim();let fs=[];try{fs=[...await fichasLeves()]}catch(e){console.error(e);avisoErro('Não foi possível abrir as fichas salvas. Recarregue a página.')}
  fs=fs.filter(f=>!q||semAcento([f.ref,f.nome,f.artigo].join(' ')).includes(q));fs=ordenar(fs,'fg-ord',{az:f=>f.ref||f.nome,novo:f=>+f.data||0,art:f=>f.artigo});
  $('#fg-lista').innerHTML=fs.length?fs.map(f=>`<div class="cartao"><img loading="lazy" decoding="async" src="${f.thumb}" alt="" style="aspect-ratio:auto;background:#fff"><b>${esc([f.ref,f.nome||f.artigo].filter(Boolean).join(' - ')||'SEM REF.')}</b><span>${f.copia?`Cópia de ${esc(f.copia)} · `:''}${dataCurta(f.data)}</span>
    <div class="botoes caixa-bt"><button class="btn azul leve" data-fver="${f.id}">Ver</button><button class="btn perigo leve" data-fdel="${f.id}">Apagar</button></div></div>`).join(''):'<div class="vazio">Nenhuma ficha salva ainda. Ela entra aqui quando você clica em Salvar ou Imprimir na ficha.</div>'}
$('#fg-busca').addEventListener('input',listarFichas);
$('#fc-mk-l').addEventListener('click',e=>{const b=e.target.closest('[data-fmk]');if(b)escolherMockup(b.dataset.fmk)});
{let tb=0;$('#fc-mk-b').addEventListener('input',()=>{clearTimeout(tb);tb=setTimeout(listarMockupsFicha,200)})}
{let tb=0;$('#fc-mk-b').addEventListener('input',()=>{clearTimeout(tb);tb=setTimeout(listarMockupsFicha,200)})}
$('#fg-lista').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.fver){const f=await IDB.get('fichas',b.dataset.fver);if(!f)return;fichaAberta=f;$('#fv').innerHTML=logoAntigo(f.html);ir('fichaver');encaixar()}
  if(b.dataset.fdel){if(!confirm('Apagar esta ficha? A peça permanecerá salva.'))return;await IDB.del('fichas',b.dataset.fdel);listarFichas()}});
$('#b-fv-peca').onclick=()=>{const f=fichaAberta;let q=f&&pecas.find(p=>p.id===f.pid&&!p.rascunho);if(!q&&f&&f.dados){q={...f.dados,id:idNovoPeca()};delete q.fonte;delete q._v;delete q._f;delete q.t}if(!q){toast('A peça desta ficha não consta mais em Peças salvas');return}P=JSON.parse(JSON.stringify(q));gravar('atual',P);desenharExtras();preencher();pintarEditor();ir('peca')};
function estavel(o){return JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((r,c)=>{r[c]=v[c];return r},{}):v)}
async function guardarMapa(avisar){try{const nome=(mapa.nome||'MAPA').toUpperCase();const conteudo=JSON.parse(JSON.stringify(mapa));
  /* mesmo nome + mesmo conteúdo = o mesmo mapa (atualiza); outro nome ou outro conteúdo = mapa novo */
  const ch=estavel([nome,conteudo]);let id=null;
  for(const m of await IDB.todos('mapas')){if(estavel([String(m.nome||'').toUpperCase(),m.mapa])===ch){id=m.id;break}}
  if(!id)id='m'+semAcento(nome).replace(/[^a-z0-9]+/g,'-')+'-'+Date.now().toString(36);
  const soltas=pecas.filter(p=>p.rascunho&&mapa.itens.includes(p.id)).map(semMarca); /* v171: peças do pedido ainda não salvas vão junto, para o colega ver o mapa inteiro */
  await IDB.put('mapas',{id,nome,data:Date.now(),mapa:conteudo,...(soltas.length?{pecas:soltas}:{}),thumb:fichaPNG($('#mapa'),.4).toDataURL('image/jpeg',.75)});if(avisar)toast('Mapa salvo na Biblioteca → Mapas')}catch(e){toast('Não foi possível salvar o mapa')}}
/* ---------- juntar dados (usado ao levar os dados do site antigo para a nuvem; Exportar/Importar saíram na v76) ---------- */
function mesclarDados(a,b){
  if(a===undefined||a===null)return b;
  const ch=x=>x&&typeof x==='object'?(x.id!==undefined?'id:'+x.id:x.k!==undefined?'k:'+x.k:x.n!==undefined?'n:'+x.n:null):null;
  if(Array.isArray(a)&&Array.isArray(b)){
    if(!a.length)return b;if(!b.length||a.some(x=>ch(x)===null))return a;
    const tem=new Set(a.map(ch));return a.concat(b.filter(x=>ch(x)!==null&&!tem.has(ch(x))))}
  if(typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)){
    for(const k of Object.keys(b))a[k]=(k in a)?mesclarDados(a[k],b[k]):b[k];return a}
  return a}
async function importarDados(d,migracao){
  if(d&&d.ls){const l2={};for(const k in d.ls)l2[k.replace(/^sc_/,'al_')]=d.ls[k];d.ls=l2}
  if(!d||d.app!=='estudio-santacosta'||!d.ls||!d.idb){toast('Este arquivo não é uma Biblioteca exportada deste sistema');return}
  const JUNTAR=['pecas','ups','artx','estinfo','medidas','linhas','cores2'],r={pecas:0,fichas:0,mapas:0,imagens:0};
  try{
    const saida={};
    for(const k of Object.keys(d.ls)){
      if(!k.startsWith('al_')||k==='al_corMig1')continue;const nome=k.slice(3);let novo;try{novo=JSON.parse(d.ls[k])}catch(e){continue}
      const atualTxt=localStorage.getItem(k);
      if(!JUNTAR.includes(nome)){if(atualTxt===null)saida[k]=d.ls[k];continue}
      let atual=null;try{atual=JSON.parse(atualTxt)}catch(e){console.warn(e)}
      if(nome==='linhas'&&!d.ls.al_linMig2&&novo)for(const a in novo){const o=novo[a];for(const kk in o){const v=o[kk];if(/^b/.test(kk)&&Array.isArray(v)&&v[0]>=790&&v[0]<=1040&&v[1]>=255&&v[1]<=600)o[kk]=[v[0]+60,v[1]+13]}} /* cópia de antes da v68: setas das costas vão para o lugar novo */
      if(nome==='pecas'&&Array.isArray(novo)){const ids=new Set((Array.isArray(atual)?atual:[]).map(x=>x.id));r.pecas=novo.filter(x=>x&&!x.rascunho&&!ids.has(x.id)).length}
      saida[k]=JSON.stringify(mesclarDados(atual,novo))}
    for(const k of Object.keys(saida))localStorage.setItem(k,saida[k]);
    for(const st of['fichas','mapas','imgs']){
      const atuais=(await IDB.todos(st))||[],porId=new Set(atuais.map(x=>x.id));
      const cont=x=>st==='fichas'?x.html:st==='mapas'?estavel([String(x.nome||'').toUpperCase(),x.mapa]):x.src;
      const jaTem=new Set(atuais.map(cont));
      for(const x of (d.idb[st]||[])){
        if(!x||x.id===undefined)continue;const c=cont(x);if(jaTem.has(c))continue;
        if(porId.has(x.id)){if(st==='imgs')continue;x.id=x.id+'-i'+Date.now().toString(36)+Math.floor(Math.random()*1000)}
        await IDB.put(st,x);porId.add(x.id);jaTem.add(c);if(st==='fichas')r.fichas++;else if(st==='mapas')r.mapas++;else r.imagens++}}
  }catch(e){toast('Não foi possível importar todo o conteúdo. O que já estava salvo foi mantido.');return}
  try{sessionStorage.setItem('al_msg','Importado: '+r.pecas+' peça(s), '+r.fichas+' ficha(s), '+r.mapas+' mapa(s). O que já existia foi mantido.')}catch(e){console.warn(e)}
  if(window.NUVEM&&NUVEM.on)await NUVEM.depoisDeImportar(migracao);
  location.reload()}
window.__importarDados=importarDados;

async function listarMapas(){const q=semAcento($('#mg-busca').value||'').trim();let ms=[];try{ms=await IDB.todos('mapas')}catch(e){console.error(e);avisoErro('Não foi possível abrir os mapas salvos. Recarregue a página.')}
  ms=ms.filter(m=>!q||semAcento(m.nome).includes(q));ms=ordenar(ms,'mg-ord',{az:m=>m.nome,novo:m=>+m.data||0});
  $('#mg-lista').innerHTML=ms.length?ms.map(m=>`<div class="cartao"><img loading="lazy" decoding="async" src="${m.thumb}" alt="" style="aspect-ratio:auto;background:#fff"><b>${esc(m.nome)}</b><span>${m.mapa.itens.length} peça(s) · ${dataCurta(m.data)}</span>
    <div class="botoes caixa-bt"><button class="btn azul leve" data-mabrir="${m.id}">Abrir</button><button class="btn perigo leve" data-mdel="${m.id}">Apagar</button></div></div>`).join(''):'<div class="vazio">Nenhum mapa salvo ainda.</div>'}
$('#mg-busca').addEventListener('input',listarMapas);
$('#mg-lista').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const ms=await IDB.todos('mapas');
  if(b.dataset.mabrir){const m=ms.find(x=>x.id===b.dataset.mabrir);if(!m)return;const faltam=(m.pecas||[]).filter(q=>!pecas.some(p=>p.id===q.id));if(faltam.length){pecas.push(...faltam.map(q=>({...q,rascunho:1})));gravar('pecas',pecas)}
    mapa=JSON.parse(JSON.stringify(m.mapa));mapa.itens=mapa.itens.filter(id=>pecas.some(p=>p.id===id));gravar('mapa',mapa);ir('mapa')}
  if(b.dataset.mdel){if(!confirm('Apagar este mapa?'))return;await IDB.del('mapas',b.dataset.mdel);listarMapas()}});

// ---------- telas ----------
document.addEventListener('click',e=>{const b=e.target.closest('.amplia');if(!b)return;const w=b.parentElement,on=!w.classList.contains('cheia');w.classList.toggle('cheia',on);b.textContent=on?'Fechar':'Ampliar';document.documentElement.style.overflow=on?'hidden':'';encaixar()});
/* erros que antes ficavam escondidos: mostrar um aviso curto (no máximo 1 a cada 20 s) */
function avisoErro(m){const t=Date.now();if(t-(avisoErro.t||0)<20000)return;avisoErro.t=t;try{toast(m)}catch(e){console.warn(e)}}
addEventListener('error',e=>{if(e.message&&!/ResizeObserver|Script error/i.test(e.message))avisoErro('Ocorreu um erro inesperado. Caso a alteração não tenha sido salva, selecione Salvar novamente.')});
addEventListener('unhandledrejection',()=>avisoErro('Ocorreu um erro inesperado. Caso a alteração não tenha sido salva, selecione Salvar novamente.'));
function encaixar(){ // folha A4 cabe na largura da tela
  $$('.folha-espaco').forEach(w=>{const f=w.firstElementChild;const fc=innerWidth>=1000&&w.closest('.fc-corpo.fc')&&!w.parentElement.classList.contains('cheia');if(fc){const c=w.closest('.fc-corpo.fc'),cw=c.clientWidth,top=c.getBoundingClientRect().top,alt=innerHeight-top-24,s=Math.max(.3,Math.min(alt/794,(cw-16-(c.classList.contains('mp')?400:280))/1123));f.style.margin='0';f.style.transform=`scale(${s})`;w.style.height=(794*s)+'px';w.style.width=(1123*s)+'px';w.style.margin='0';c.style.setProperty('--fh',(794*s)+'px');if(c.classList.contains('mp')){const H=Math.max(794*s,alt),pw=w.parentElement;c.style.setProperty('--fh',H+'px');pw.style.background='#fff';pw.style.borderRadius='14px';pw.style.height=H+'px';pw.style.boxSizing='border-box';pw.style.paddingTop='0'}return}const larg=w.parentElement.clientWidth-24;const pc=innerWidth>=1000&&w.closest('#t-ficha'),alt=pc?innerHeight-w.parentElement.getBoundingClientRect().top-scrollY-40:0,s=w.parentElement.classList.contains('cheia')?1:pc&&alt>300?Math.min(larg/1123,alt/794):Math.min(larg/1123,Math.max(1,(innerHeight-100)/794));
    f.style.margin='0';f.style.transform=`scale(${s})`;w.style.height=(794*s)+'px';w.style.width=(1123*s)+'px';w.style.margin='0 auto'});
}
/* v149: rodapé do menu: foto e nome (Meu perfil), Empresa, Pessoas (responsável pela empresa) e Empresas (administrador geral) */
function rodapeMenu(){const vn=document.getElementById('ver-n');if(vn)vn.textContent=VERSAO;const NV=window.NUVEM||{},s=$('#b-sair');
  const pe=$('#b-pessoas'),es=$('#b-empresas');if(pe)pe.hidden=!(NV.super||NV.papel==='dona');if(es)es.hidden=!NV.super;
  const m=NV.meu||{},av=$('#b-perfil-av'),nm=$('#b-perfil-nome');if(av&&NV.avatar)av.innerHTML=NV.avatar(m.foto,m.nome||NV.email,28);if(nm)nm.textContent=m.nome||'Meu perfil';
  if(s)s.title=NV.email?'Sair ('+NV.email+')':'Sair'}
window.rodapeMenu=rodapeMenu;
function abrirBib(b){const m=$('#bib-menu');m.hidden=false;const r=b.getBoundingClientRect(),h=m.offsetHeight,y=Math.max(16,Math.min(r.top-12,innerHeight-16-h));m.style.setProperty('--by',y+'px');m.style.setProperty('--bay',Math.round(r.top+r.height/2-y)+'px')}
let bibFecha=0;
document.addEventListener('click',e=>{const m=$('#bib-menu');if(!m)return;const b=e.target.closest('[data-bibmenu]');if(b){abrirBib(b);return}if(!m.hidden&&!e.target.closest('#bib-menu'))m.hidden=true});
/* v156: o menu da Biblioteca abre ao passar o mouse (pedido dele) e fecha quando o mouse sai do botão e do menu */
document.addEventListener('mouseover',e=>{const m=$('#bib-menu');if(!m)return;const b=e.target.closest('[data-bibmenu]');
  if(b||e.target.closest('#bib-menu')){clearTimeout(bibFecha);if(b&&m.hidden)abrirBib(b)}});
document.addEventListener('mouseout',e=>{const m=$('#bib-menu');if(!m||m.hidden)return;const de=e.target.closest('[data-bibmenu],#bib-menu'),para=e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('[data-bibmenu],#bib-menu');
  if(de&&!para){clearTimeout(bibFecha);bibFecha=setTimeout(()=>{m.hidden=true},350)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#bib-menu'))$('#bib-menu').hidden=true}});

addEventListener('scroll',()=>$$('.cbx-p.lado').forEach(p=>{if(!p.hidden)p.hidden=true}),{passive:true});
const BIB=[['salvas','Peças salvas'],['fichas','Fichas'],['mapas','Mapas'],['mockups','Mockups'],['estampas','Estampas'],['cores','Cores']];
let telaAtual=null;const pilha=[];
function ir(t,voltando){if(window.NUVEM&&NUVEM.antesDeIr&&NUVEM.antesDeIr(t,voltando,ehDoPedido(P)||!!dockId))return; /* v123: Biblioteca mudou em outro computador → recarrega */
  document.querySelectorAll('.folha-wrap.cheia').forEach(w=>{w.classList.remove('cheia');const b=w.querySelector('.amplia');if(b)b.textContent='Ampliar'});document.documentElement.style.overflow='';
  if(t==='medidas')t='mockups'; /* a aba Medidas agora fica dentro de cada mockup */
  if(!voltando&&telaAtual&&telaAtual!==t){pilha.push(telaAtual);try{history.pushState({t},'','#'+t)}catch(e){console.warn(e)}}
  telaAtual=t;$('#b-voltar').hidden=!pilha.length;try{undoBase(ctxDe(t),true);botaoUndo()}catch(e){console.warn(e)}
  const naBib=BIB.some(([k])=>k===t);
  $$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t||(b.hasAttribute('data-bib')&&naBib)));
  if(naBib){const sec=$('#t-'+t);let sn=sec.querySelector('.subnav,.bib-tit'); /* v113: achava só .subnav e criava outro título a cada visita */if(!sn){sn=document.createElement('div');sn.className='subnav naoimprime';sec.prepend(sn);
      }
    sn.className='bib-tit naoimprime';sn.innerHTML='Biblioteca <span>/</span> <b>'+BIB.find(([k])=>k===t)[1]+'</b>'}
  rodapeMenu();$('#bib-menu').hidden=true;$$('#bib-menu [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  $$('.cbx-p').forEach(x=>x.hidden=true);$$('.tela').forEach(s=>s.classList.toggle('on',s.id==='t-'+t));
  if(t==='ficha')abrirFicha();
  if(t==='pedido'&&ehDoPedido(P)&&!(dockId&&P.id===dockId)){P=pecaPropria();gravar('atual',P);desenharExtras();preencher();pintarEditor()}
  if(t==='mapa'){$('#m-nome').value=mapa.nome;$('#m-lado').value=mapa.lado||'frente';preencherMapaEst();$('#mapa').innerHTML=mapaHTML();listarMapa()}
  atualizarDock(t);
  if(t==='salvas')listar();
  if(t==='estampas')listarEst();
  if(t==='mockups')listarMockups();
  if(t==='fichas')listarFichas();if(t==='mapas')listarMapas();
  if(t==='lote')mostrarLote();
  if(t==='pedido'&&pedido&&pedido.ids)mostrarPedido();
  if(t==='cores')listarCores();
  try{nomesAbertos()}catch(e){console.warn(e)}requestAnimationFrame(encaixar);scrollTo(0,0);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-t],[data-ir]');if(b)ir(b.dataset.t||b.dataset.ir)});
function mostrarMapaTela(){$('#m-nome').value=mapa.nome||'';$('#m-lado').value=mapa.lado||'frente';preencherMapaEst();$('#mapa').innerHTML=mapaHTML();listarMapa();encaixar()}
function restaurarMedidas(o){for(const k of Object.keys(MEDX))delete MEDX[k];Object.assign(MEDX,o.m);gravar('medidas',MEDX);
  for(const k in o.c){const x=ARTX[k];if(!x)continue;for(const f of['costura','costPad','semMed']){if(o.c[k][f]===undefined)delete x[f];else x[f]=o.c[k][f]}}
  salvarArtx();aplicarArtx();aplicarMed();atualizarTudo();if(telaAtual==='mockups')listarMockups()}
function voltarPeca(o){const mud=(a,b)=>JSON.stringify(a)!==JSON.stringify(b);
  P=comMarca(o.P,P);gravar('atual',P);const i=pecas.findIndex(p=>p.id===P.id);if(i>=0&&pecas[i].rascunho){pecas[i]=JSON.parse(JSON.stringify(P));gravar('pecas',pecas)}
  if(mud(CAR,o.car)){CAR=o.car;gravar('carPadrao',CAR)}
  if(mud(PAD,o.pad)){PAD=o.pad;gravar('padroes',PAD)}
  if(mud(ler('miniPadrao',null),o.mini)){if(o.mini)gravar('miniPadrao',o.mini);else localStorage.removeItem('al_miniPadrao')}
  const k=o.k;if(mud(artxLeve(k),o.x)){const foto={};if(ARTX[k])for(const c of UNDO_FOTO)if(ARTX[k][c]!==undefined)foto[c]=ARTX[k][c];
    if(o.x||Object.keys(foto).length)ARTX[k]={...(o.x||{}),...foto};else delete ARTX[k];
    if(ART0[k])ART[k]=JSON.parse(JSON.stringify(ART0[k]));salvarArtx();aplicarArtx();aplicarMed();atualizarTudo()}
  else{desenharExtras();preencher();pintarEditor()}}
$('#b-desfazer').onclick=()=>{const c=ctxDe(telaAtual),U=c&&UNDO&&UNDO[c];if(!U)return;
  U.t=0;registrarUndo(c); /* v163: o que acabou de ser mexido e ainda não estava na lista entra agora, como o último passo */
  if(!U.pilha.length)return;const ant=U.pilha.pop();U.rest=1;
  try{if(c==='peca')voltarPeca(JSON.parse(ant))
    else if(c==='ficha'){const o=JSON.parse(ant);F=comMarca(o.F,F);gravar('ficha',F);if(JSON.stringify(PAD)!==JSON.stringify(o.pad)){PAD=o.pad;gravar('padroes',PAD)}$('#ficha').innerHTML=fichaHTML(F);encaixar()}
    else if(c==='mapa'){mapa=JSON.parse(ant);gravar('mapa',mapa);mostrarMapaTela()}
    else restaurarMedidas(JSON.parse(ant))}finally{U.rest=0}
  try{U.ult=undoSnap[c]()}catch(e){U.ult=ant}U.t=Date.now();botaoUndo();toast('Desfeito')};
$('#b-voltar').onclick=()=>{if(pilha.length)history.back()};
addEventListener('popstate',()=>{const t=pilha.pop();if(t)ir(t,true);else $('#b-voltar').hidden=true});
let larguraAntes=innerWidth;addEventListener('resize',()=>{if(innerWidth!==larguraAntes){larguraAntes=innerWidth;encaixar()}});

/* mesma peça = mesma REF + mesma descrição (artigo, tingimento, estampa e cor da estampa) */
function chavePeca(q){const lado=x=>x&&x.est?String(x.est)+'~'+String(x.cor||'').toUpperCase():'';
  const deg=q.deg&&q.deg.on?degCores(q).map(c=>String(c).toUpperCase()).join('>'):'';
  return [String(q.ref||'').toUpperCase().replace(/\s+/g,' ').trim(),q.artigo,String(q.ting||'').toUpperCase(),lado(q.fr),lado(q.co),deg].join('|')}
function idNovoPeca(){let n=Date.now();while(pecas.some(p=>p.id==='p'+n))n++;return 'p'+n}
function trocarIdAtual(novo){const ant=P.id;P.id=novo;document.querySelectorAll('[data-pid]').forEach(e=>{if(e.dataset.pid===ant)e.dataset.pid=novo});gravar('atual',P)}
function salvar(silencio){
  ler_form();delete P.rascunho;P.mod=Date.now();const ch=chavePeca(P);
  let i=pecas.findIndex(p=>p.id===P.id&&!p.rascunho&&chavePeca(p)===ch);
  /* v100: a mesma peça salva antes SEM referência e agora com referência (ex.: salvou na Peça e escreveu a REF na ficha) continua sendo
     a mesma peça: atualiza em vez de criar outra. Trocar uma referência por outra continua criando peça nova. */
  if(i<0){const j=pecas.findIndex(p=>p.id===P.id&&!p.rascunho&&!String(p.ref||'').trim());if(j>=0&&chavePeca({...pecas[j],ref:P.ref})===ch&&!pecas.some((p,n)=>n!==j&&!p.rascunho&&chavePeca(p)===ch))i=j}
  if(i<0)i=pecas.findIndex(p=>!p.rascunho&&chavePeca(p)===ch);
  if(i>=0){if(pecas[i].id!==P.id){trocarIdAtual(pecas[i].id);P._v=pecas[i]._v;P._f=pecas[i]._f}}
  else{const j=pecas.findIndex(p=>p.id===P.id);if(j>=0&&!pecas[j].rascunho)trocarIdAtual(idNovoPeca())}
  const k=pecas.findIndex(p=>p.id===P.id);const copia=JSON.parse(JSON.stringify(P));
  if(k>=0)pecas[k]=copia;else pecas.unshift(copia);gravar('pecas',pecas);if(!silencio)toast('Peça salva');
}
/* v153: nome do arquivo da peça = só a descrição (artigo, cor, estampa, cor da estampa). O NOME do cabeçalho da ficha não entra. */
function nomeMockup(q){return (descricaoPeca(q)||'MOCKUP').replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,' ').trim()+'.png'}
function mockupPNG(q){const a=desenhar(q,'frente'),b=desenhar(q,'costas'),c=document.createElement('canvas');c.width=a.width+b.width+40;c.height=Math.max(a.height,b.height,1);
  const x=c.getContext('2d');x.drawImage(a,0,0);x.drawImage(b,a.width+40,0);return c}
/* v100: Salvar da Peça = guarda na Biblioteca E baixa o mockup (frente e costas, PNG) */
async function salvarPeca(){const nome=nomeMockup(P);let pre=null;
  if(window.showSaveFilePicker){try{pre=await showSaveFilePicker({suggestedName:nome,types:[{description:'Imagem PNG',accept:{'image/png':['.png']}}]})}catch(e){if(e.name==='AbortError'){salvar(true);guardarP();toast('Peça salva (arquivo não baixado)');return}pre=null}}
  salvar(true);guardarP();
  const blob=await new Promise(r=>mockupPNG(P).toBlob(r,'image/png'));if(!blob){toast('Peça salva, mas não foi possível gerar a imagem');return}
  if(await salvarArquivo(blob,nome,pre,'image/png'))toast('Peça salva e baixada')}
$('#b-salvar').onclick=salvarPeca;
$('#b-mapa').onclick=()=>{salvar(true);if(!mapa.itens.includes(P.id))mapa.itens.push(P.id);gravar('mapa',mapa);toast('Peça no mapa ('+mapa.itens.length+')')};
function padronizarAgora(Q){Q=Q&&Q.artigo?Q:P;const A=ART[Q.artigo],K=padChaves(Q);if(!Object.keys(K).length&&!(Q.extras||[]).length){toast('Selecione uma estampa antes');return}
  const chaves=new Set(Object.values(K));for(const x of Q.extras||[]){const k=padX(Q,x);if(k)chaves.add(k)}
  if([...chaves].some(k=>!podeMudar('padroes',k)||!podeMudar('padroes',estrela(k)))){toast(AV_TRAVA);return}
  const afet=pecasAfetadas(Q,chaves),jaTem=[...chaves].some(k=>PAD[k]);
  /* v165: a janela explica o que vai acontecer antes do OK */
  const partes=[K.fr&&(miniOuFr(Q)==='mini'?'frente mini':'frente'),K.co&&'costas',K.barra&&'barra',K.car&&'carimbo',(Q.extras||[]).length&&'estampas a mais'].filter(Boolean);
  const txt='Padronizar '+A.nome+' com esta peça?\n\nO que vai acontecer:\n'
    +'• As próximas peças de '+A.nome+' começam com as estampas no mesmo lugar desta peça ('+partes.join(', ')+').\n'
    +'• Qualquer estampa colocada nesses lugares entra do mesmo tamanho, proporcional.\n'
    +(jaTem?'• Troca o padrão que este modelo já tinha.\n':'')
    +(afet.length?'• '+afet.length+' peça(s) salva(s) deste modelo com as mesmas estampas mudam junto ('+afet.slice(0,4).map(q=>q.ref||q.nome||'SEM REF.').join(', ')+(afet.length>4?'…':'')+').\n':'')
    +'• As fichas já salvas na Biblioteca não mudam.'+(afet.length?'':'\n\nSe mudar de ideia, use Desfazer.');
  if(!confirm(txt))return;
  const r=padronizarDe(Q);let n=0;for(const q of afet){aplicarPadroes(q,false,['fr','co','barra','x'],r.chaves);n++}
  if(n)gravar('pecas',pecas);
  toast('Padrão de '+A.nome+' salvo ('+r.join(', ')+')'+(n?' e '+n+' peça(s) salva(s) atualizada(s)':''));if(Q===P)preencher();if(typeof atualizarMapa==='function')try{atualizarMapa()}catch(e){console.warn(e)}}
$('#b-padronizar').onclick=()=>padronizarAgora(P);
$('#b-padronizar-f').onclick=()=>padronizarAgora(F);

/* v129: PEDIDO com a lista de Mockups e a Peça aberta ali mesmo (barra reduzida). É a MESMA tela da Peça mostrada embaixo do
   formulário (nada é copiado): tudo que se muda aqui é a peça aberta, igual à aba Peça. "Painel grande" abre no tamanho da Peça. */
var dockId=null,dockGrande=false;
function atualizarDock(t){const pc=$('#t-peca'),vivo=t==='pedido'&&dockId&&P&&P.id===dockId;
  if(t==='pedido'&&dockId&&!vivo)dockId=null;
  pc.classList.toggle('dock',!!vivo);pc.classList.toggle('dock-grande',!!vivo&&dockGrande);
  if(vivo)pc.classList.add('on');
  if(t==='pedido'){try{listarMockupsEm('pd-mk-l','pd-mk-b','data-pmk',vivo?P.id:null)}catch(e){console.error(e)}
    $('#b-dock-grande').textContent=dockGrande?'Painel reduzido':'Painel grande';
    if(vivo){try{requestAnimationFrame(()=>{caberPalco();encaixar()})}catch(e){}}}}
function escolherNoPedido(id){const q=fonteF(id);if(!q)return;
  if(dockId&&P.id===dockId&&P.id===id){document.getElementById('t-peca').scrollIntoView({behavior:'smooth',block:'start'});return}
  if(!ehDoPedido(P))gravar('propria',P);
  P=JSON.parse(JSON.stringify(q));gravar('atual',P);gravar('atualT',Date.now());desenharExtras();preencher();pintarEditor();
  dockId=P.id;atualizarDock('pedido');setTimeout(()=>{const b=$('#t-peca');if(b)b.scrollIntoView({behavior:'smooth',block:'start'})},60)}
$('#pd-mk-l').addEventListener('click',e=>{const b=e.target.closest('[data-pmk]');if(b)escolherNoPedido(b.dataset.pmk)});
{let tb=0;$('#pd-mk-b').addEventListener('input',()=>{clearTimeout(tb);tb=setTimeout(()=>atualizarDock('pedido'),200)})}
{let tb=0;const att=()=>{if(!dockId||telaAtual!=='pedido')return;clearTimeout(tb);tb=setTimeout(()=>{try{listarMockupsEm('pd-mk-l','pd-mk-b','data-pmk',dockId)}catch(e){}},700)};
  $('#t-peca').addEventListener('change',att);$('#t-peca').addEventListener('input',att)}
$('#b-dock-fechar').onclick=()=>{dockId=null;atualizarDock('pedido');$('#t-peca').classList.remove('on');$('#pd-mk').scrollIntoView({behavior:'smooth'})};
$('#b-dock-grande').onclick=()=>{dockGrande=!dockGrande;atualizarDock('pedido')};
$('#b-dock-ficha').onclick=()=>ir('ficha');


if($('#b-dup-atual'))$('#b-dup-atual').onclick=()=>{const c=JSON.parse(JSON.stringify(P));c.id='p'+Date.now();c.ref=(P.ref?P.ref+' ':'')+'(CÓPIA)';delete c.copia;delete c.rascunho;P=c;gravar('atual',P);desenharExtras();preencher();pintarEditor();guardarP();toast('Cópia aberta. Ela ainda não foi salva.')};
if($('#b-nova'))$('#b-nova').onclick=()=>{let msg='Nova peça';
  /* peça não salva: OK = salva e começa outra; Cancelar = pergunta de novo antes de perder o que foi feito (antes ela sumia e o aviso dizia "foi salva") */
  if(!pecas.some(q=>q.id===P.id&&!q.rascunho)){if(confirm('Esta peça ainda não foi salva na Biblioteca. Deseja salvá-la antes de iniciar outra?')){salvar(true);msg='Nova peça (a anterior foi salva)'}
    else if(confirm('Iniciar outra peça SEM salvar esta? As alterações feitas nela serão perdidas.'))msg='Nova peça (a anterior não foi salva)';else return}
  P=novaPeca();guardarP();desenharExtras();preencher();pintarEditor();toast(msg)};
function imprimir(tela){const cf=ler('impressao',{papel:'A4',margem:'5'}),P0={A4:[297,210],A3:[420,297],Letter:[279.4,215.9]}[cf.papel]||[297,210],m=+cf.margem||0;
  const aw=P0[0]-2*m,ah=P0[1]-2*m,s=Math.min(aw/297,ah/210),fw=297*s,fh=210*s;let st=$('#css-impressao');if(!st){st=document.createElement('style');st.id='css-impressao';document.head.append(st)}
  st.textContent=`@media print{@page{size:${cf.papel==='Letter'?'letter':cf.papel} landscape;margin:${m}mm}
    html,body{margin:0!important;padding:0!important;background:#fff!important}
    .tela.imprimir>*:not(.folha-wrap):not(#lote):not(.fc-corpo){display:none!important}.tela.imprimir .fc-corpo{display:block!important}.tela.imprimir .fc-lista{display:none!important}
    .tela.imprimir .folha-wrap{display:block!important;padding:0!important;margin:0!important;background:none!important;border-radius:0!important;overflow:visible!important}
    .tela.imprimir .folha-espaco{width:${aw}mm!important;height:${ah-0.5}mm!important;margin:0!important;position:relative!important;overflow:hidden!important;break-inside:avoid;page-break-inside:avoid}
    .tela.imprimir .folha{position:absolute!important;left:${(aw-fw)/2}mm!important;top:${(ah-fh)/2}mm!important;width:1123px!important;height:794px!important;margin:0!important;transform-origin:top left!important;transform:scale(${(fw/(1123*25.4/96)).toFixed(4)})!important}
    .tela.imprimir .lote-f{break-after:page;page-break-after:always}.tela.imprimir .lote-f:last-child{break-after:auto;page-break-after:auto}
    .tela.imprimir .lote-f>*:not(.folha-wrap){display:none!important}}`;
  $('#t-'+tela).classList.add('imprimir');setTimeout(()=>{window.print();$('#t-'+tela).classList.remove('imprimir')},80)}
/* v115: nenhum aviso flutuante ("Salvando na nuvem…", "Salvo", qualquer outro que vier) sai no papel, venha a impressão do botão ou do Ctrl+P */
window.addEventListener('beforeprint',()=>{for(const el of document.body.children){try{if(getComputedStyle(el).position==='fixed'&&!el.querySelector('.folha'))el.classList.add('fixo-oculto')}catch(e){console.warn(e)}}});
window.addEventListener('afterprint',()=>{document.querySelectorAll('.fixo-oculto').forEach(el=>el.classList.remove('fixo-oculto'))});
function mapaComNome(){if((mapa.nome||'').trim())return true;const i=$('#m-nome');toast('Informe um nome para o mapa antes de continuar (ex.: MAPA TRIBOS)');if(i){i.focus();i.classList.add('falta');setTimeout(()=>i.classList.remove('falta'),2500)}return false}
$('#b-pdf-mapa').onclick=()=>{if(mapaComNome())saida('mapa')};$('#b-imp-mapa').onclick=()=>{if(mapaComNome())saida('mapa','print')};
$('#b-mp-est').addEventListener('click',e=>{e.stopPropagation();$('#mp-pop').hidden=!$('#mp-pop').hidden});
document.addEventListener('click',e=>{const p=$('#mp-pop');if(p&&!p.hidden&&!e.target.closest('.mp-estw')&&!e.target.closest('.cbx-p'))p.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const p=$('#mp-pop');if(p)p.hidden=true}});
$('#t-mapa').addEventListener('input',e=>{if(e.target.closest('.cbx')||e.target.id==='m-est'||e.target.id==='m-car'||e.target.id==='m-est-cor'||e.target.dataset.mcor!=null||e.target.dataset.mamb!=null)return;mapa.nome=$('#m-nome').value;try{nomesAbertos()}catch(e){console.warn(e)}mapa.lado=$('#m-lado').value;mapa.legenda=false;gravar('mapa',mapa);listarMapa();clearTimeout(ir.t);ir.t=setTimeout(()=>{$('#mapa').innerHTML=mapaHTML();encaixar()},400)});
/* v97: estampas/carimbos no mapa */
function preencherMapaEst(){const a=$('#m-est'),c=$('#m-car'),k=$('#m-est-cor');if(!a)return;
  opcoes(a,listaEst(false).filter(([v])=>!v.startsWith('__')),'Escolher estampa…');opcoes(c,listaEst(true).filter(([v])=>!v.startsWith('__')),'Escolher carimbo…');
  opcoes(k,listaCor('pant').filter(([v])=>!v.startsWith('__')));if(![...k.options].some(o=>o.value===mapa.estCor))mapa.estCor='PRETO';k.value=[...k.options].some(o=>o.value==='PRETO')?mapa.estCor:k.options[0].value;
  ligarBuscas($('#m-estbox'));listarMapaEst()}
function listarMapaEst(){const L=$('#m-est-lista');if(!L)return;const qt=$('#mp-qt'),nq=(mapa.est||[]).length;if(qt){qt.hidden=!nq;qt.textContent=nq}const cs=['SEM COR',...cores.pant.map(c=>c.n).filter(n=>n!=='SEM COR')];
  L.innerHTML=(mapa.est||[]).map(e=>`<div class="it on"><img src="${estMapaURL(e.chave,e.cor)}" alt="" style="background:#faf8f5"><span style="flex:1;min-width:0">${esc(nomeEst(e.chave))}</span><select data-mcor="${esc(e.id)}" aria-label="Cor" style="flex:none;width:170px;max-width:45%">${cs.map(n=>`<option${n===e.cor?' selected':''}>${esc(n)}</option>`).join('')}</select><button class="btn perigo leve" data-rm="${esc(e.id)}" aria-label="Tirar">×</button></div>`).join('')}
function porEstNoMapa(sel){const v=sel.value;if(!v||v.startsWith('__'))return;mapa.est=mapa.est||[];mapa.est.push({id:'m'+Date.now()+'_'+mapa.est.length,chave:v,cor:$('#m-est-cor').value||'PRETO'});mapa.estCor=$('#m-est-cor').value;
  sel.value='';const w=sel.nextElementSibling;if(w&&w.sync)w.sync();gravar('mapa',mapa);atualizarMapa()}
$('#m-est').addEventListener('change',e=>porEstNoMapa(e.target));$('#m-car').addEventListener('change',e=>porEstNoMapa(e.target));
$('#t-mapa').addEventListener('change',e=>{const t=e.target;
  if(t.dataset.mcor!=null){const x=(mapa.est||[]).find(q=>q.id===t.dataset.mcor);if(x){x.cor=t.value;gravar('mapa',mapa);atualizarMapa()}}
  if(t.dataset.mamb!=null){mapa.ambos=mapa.ambos||{};if(t.checked)mapa.ambos[t.dataset.mamb]=1;else delete mapa.ambos[t.dataset.mamb];gravar('mapa',mapa);atualizarMapa()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b||!b.closest('#t-mapa'))return;const id=b.dataset.rm;mapa.est=(mapa.est||[]).filter(x=>x.id!==id);if(mapa.pos)delete mapa.pos['e:'+id];gravar('mapa',mapa);atualizarMapa()});
$('#b-limpa-mapa').onclick=()=>{if(!mapa.itens.length)return;mapa.itens=[];gravar('mapa',mapa);atualizarMapa();toast('Mapa vazio')};
const miniaturas={};
/* v116: lista "Mockups" do mapa: clicar põe a peça no mapa (fica marcada com o número da ordem); clicar de novo tira.
   Grupos: peças do pedido (com "Pôr todas") e peças salvas. O mapa nunca puxa peças sozinho. */
function listarMapa(){const L=$('#m-lista');if(!L)return;const q=semAcento(($('#m-busca')||{}).value||'').trim();
  const ok=p=>!q||semAcento([p.ref,p.nome,p.produto,descricaoPeca(p),(ART[p.artigo]||{}).nome].join(' ')).includes(q);
  const item=p=>{const n=mapa.itens.indexOf(p.id);const b=`<button type="button" class="mk-i${n>=0?' on':''}" ${n>=0?'data-mout':'data-min'}="${esc(p.id)}"><img data-vis="${esc(p.id)}" alt=""><span><b>${esc(descricaoPeca(p)||(ART[p.artigo]||{}).nome||'Peça')}</b>${p.ref?`<small>${esc(p.ref)}</small>`:''}</span>${n>=0?`<i class="mk-n">${n+1}</i>`:''}</button>`;const amb=n>=0&&mapa.lado==='escolher'?`<label class="mp-c mp-amb"><input type="checkbox" data-mamb="${esc(p.id)}" ${(mapa.ambos||{})[p.id]?'checked':''}> Frente e costas</label>`:'';return `<div class="mk-w">${b}${amb}</div>`};
  let h='';const vistos=new Set();
  let pd=[];try{pd=pedido&&pedido.ids?pedido.ids.map(pecaPorId).filter(Boolean):[]}catch(e){console.warn(e)}
  if(pd.length){pd.forEach(p=>vistos.add(p.id));const f=pd.filter(ok);if(f.length)h+=`<h4>Pedido${pedido.info&&pedido.info.pedido?' '+esc(pedido.info.pedido):''} <button type="button" class="mk-todos" data-mtodos="1">Pôr todas</button></h4>`+f.map(item).join('')}
  const sv=pecas.filter(p=>!p.rascunho&&!vistos.has(p.id)&&ok(p)).sort((a,b)=>dataPeca(b)-dataPeca(a));
  h+=`<h4>Peças salvas</h4>`+(sv.length?sv.map(item).join(''):'<p class="aviso">Nenhuma peça salva foi encontrada. Salve a peça na aba Peça.</p>');
  L.innerHTML=h;vistasNaTela(L)}
{let tb=0;$('#m-busca').addEventListener('input',e=>{e.stopPropagation();clearTimeout(tb);tb=setTimeout(listarMapa,200)})}
const miniMapa=p=>{const k=p.id+'|'+(window.verDesenho||0)+'|'+JSON.stringify(p).length;return miniaturas[k]||(miniaturas[k]=desenhar(p,'frente',.12).toDataURL())};
let mapaObs=null;
function atualizarMapa(){$('#mapa').innerHTML=mapaHTML();listarMapa();listarMapaEst();encaixar()}
$('#m-lista').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.mtodos){try{pedido.ids.forEach(id=>{if(pecaPorId(id)&&!mapa.itens.includes(id))mapa.itens.push(id)})}catch(x){console.warn(x)}}
  if(b.dataset.min&&!mapa.itens.includes(b.dataset.min))mapa.itens.push(b.dataset.min);
  if(b.dataset.mout)mapa.itens=mapa.itens.filter(i=>i!==b.dataset.mout);
  if(b.dataset.mv){const[id,d]=b.dataset.mv.split('|'),i=mapa.itens.indexOf(id),j=i+(+d);if(j<0||j>=mapa.itens.length)return;[mapa.itens[i],mapa.itens[j]]=[mapa.itens[j],mapa.itens[i]]}
  gravar('mapa',mapa);atualizarMapa()});

// ---------- escrever direto na ficha ----------
function linV2(o){o=o||{};if(o.__v!==2){for(const k in o)if(!/^n/.test(k))delete o[k];o.__v=2}return o}
function pecaDe(el){const r=el.closest('[data-pid]');if(!r)return null;const id=r.dataset.pid;if(F&&id===F.id)return F;return id===P.id?P:pecas.find(p=>p.id===id)}
/* v116: FICHA = mockup escolhido + REF, Nº do pedido e nome.
   A lista "Mockups" ao lado da ficha mostra a peça aberta, as peças do pedido e as peças salvas. A ficha traz tudo do mockup
   (modelo, tingimento, estampas, cores, lugares, tamanhos, notas de costura) e começa com REF, Nº do pedido, nome, grade e obs.
   em branco. Peça do pedido já vem com os dados do pedido. Escrever na ficha não muda a peça nem o pedido.
   Ao entrar na aba: vale o último que ele mexeu (o mockup que escolheu na lista ou a peça da aba Peça). */
const FICHA_K=['ref','pedido','nome','obs','previsao','grade','ov','costura','colecao','modelo','tingTexto','tecido'];
const semRefF=q=>{const c=chavePeca(q);return c.slice(c.indexOf('|'))};
function fichaDe(q,t){const f=JSON.parse(JSON.stringify(q));delete f.rascunho;delete f._v;delete f._f;delete f.copia;f.fonte=q.id;f.t=t||Date.now();
  const ant=F&&F.fonte===q.id&&semRefF(F)===semRefF(q)?F:null;
  if(ant){f.id=ant.id;if(ant._f)f._f=ant._f;for(const k of FICHA_K)if(ant[k]!==undefined)f[k]=JSON.parse(JSON.stringify(ant[k]));f.extras=[...(f.extras||[]).filter(x=>!x.daFicha),...(ant.extras||[]).filter(x=>x.daFicha)]}
  else{f.id='fc'+Date.now();if(!ehDoPedido(q)){f.ref='';f.pedido='';f.nome='';f.obs='';f.previsao='';f.grade={};f.ov={}}}
  return f}
function fonteF(id){return id===P.id?P:pecas.find(p=>p.id===id)}
function guardarF(){if(!F)return;registrarUndo('ficha');gravar('ficha',F)}
function abrirFicha(){try{fecharMockups()}catch(e){console.warn(e)}const tP=+ler('atualT',0)||0,escolhida=F&&F.fonte&&(+F.t||0)>=tP;let q=escolhida?fonteF(F.fonte):null;
  F=q?fichaDe(q,F.t):fichaDe(P,tP);gravar('ficha',F);undoBase('ficha');
  $('#ficha').innerHTML=fichaHTML(F);listarMockupsFicha();try{nomesAbertos()}catch(e){console.warn(e)}}
function fecharMockups(){}
function escolherMockup(id){const q=fonteF(id);if(!q)return;fecharMockups();F=fichaDe(q,Date.now());gravar('ficha',F);
  if(telaAtual==='ficha'){$('#ficha').innerHTML=fichaHTML(F);listarMockupsFicha();try{nomesAbertos()}catch(e){console.warn(e)}encaixar()}}
function listarMockupsFicha(){listarMockupsEm('fc-mk-l','fc-mk-b','data-fmk',F&&F.fonte)}
function listarMockupsEm(boxId,inpId,attr,sel){const box=$('#'+boxId);if(!box)return;const topo=box.scrollTop;const q=semAcento($('#'+inpId).value||'').trim(),vistos=new Set([P.id]);
  const ok=p=>!q||semAcento([p.ref,p.nome,p.produto,descricaoPeca(p),(ART[p.artigo]||{}).nome].join(' ')).includes(q);
  const item=(p,img)=>`<button type="button" class="mk-i${sel===p.id?' on':''}" ${attr}="${esc(p.id)}">${img}<span><b>${esc(descricaoPeca(p)||(ART[p.artigo]||{}).nome||'Peça')}</b>${p.ref?`<small>${esc(p.ref)}</small>`:''}</span></button>`;
  let h='';
  if(ok(P)){let src='';try{const b=IMG[`${P.artigo}-frente-peca`];src=desenhar(P,'frente',b&&b.width?Math.min(1,360/b.width):.3).toDataURL('image/png')}catch(e){console.warn(e)}
    h+=`<h4>Peça aberta</h4>`+item(P,`<img src="${src}" alt="">`)}
  let pd=[];try{pd=pedido&&pedido.ids?pedido.ids.map(pecaPorId).filter(Boolean):[]}catch(e){console.warn(e)}
  pd=pd.filter(p=>!vistos.has(p.id)&&ok(p));pd.forEach(p=>vistos.add(p.id));
  if(pd.length)h+=`<h4>Pedido${pedido.info&&pedido.info.pedido?' '+esc(pedido.info.pedido):''}</h4>`+pd.map(p=>item(p,`<img data-vis="${esc(p.id)}" alt="">`)).join('');
  const sv=pecas.filter(p=>!p.rascunho&&!vistos.has(p.id)&&ok(p)).sort((a,b)=>dataPeca(b)-dataPeca(a)).slice(0,80);
  h+=`<h4>Peças salvas</h4>`+(sv.length?sv.map(p=>item(p,`<img data-vis="${esc(p.id)}" alt="">`)).join(''):'<p class="aviso">Nenhuma peça salva encontrada.</p>');
  box.innerHTML=h;box.scrollTop=topo;vistasNaTela(box)}
function abrirDoPedido(id){const q=pecaPorId(id);if(!q)return;if(!ehDoPedido(P))gravar('propria',P);
  P=JSON.parse(JSON.stringify(q));gravar('atual',P);gravar('atualT',Date.now());desenharExtras();preencher();pintarEditor();ir('peca')}
function guardarQ(q){if(q===F)guardarF();else if(q===P)guardarP();else gravar('pecas',pecas)}
function gravarEd(el){
  const q=pecaDe(el);if(!q)return false;const c=el.dataset.c;q.ov=q.ov||{};
  const multi=c==='obs'||c.endsWith('.loc')||c.endsWith('.tam');let v=el.innerText.replace(/\u00a0/g,' ').split('\n').map(t=>t.trim()).filter((t,i,a)=>multi?true:t).join(multi?'\n':' ').trim().toUpperCase();
  const num=t=>{const m=String(t).match(/\d+(?:[.,]\d+)?/);return m?m[0].replace(',','.'):null};
  if(c.startsWith('gt:')){const g=c.slice(3),t=+v.replace(/\D/g,'')||0,lojas=LOJAS.reduce((a,l)=>a+(+q.grade[l+'|'+g]||0),0),pr=Math.max(0,t-lojas);if(pr)q.grade['PROJETO|'+g]=String(pr);else delete q.grade['PROJETO|'+g];return true}
  if(c.startsWith('g:')){const k=c.slice(2);v=v.replace(/\D/g,'');if(v)q.grade[k]=v;else delete q.grade[k];return true}
  if(c.startsWith('cost:')){const l=(q.costura||'').split('\n').filter(t=>t.trim()),i=+c.slice(5);if(v)l[i]=v;else l.splice(i,1);q.costura=l.join('\n');return true}
  if(c.startsWith('b:')){const[id,f]=c.slice(2).split('.');const alvo=id==='fr'?q.fr:id==='co'?q.co:id[0]==='x'?(q.extras||[])[+id.slice(1)]:null;const k=id+'.'+f;
    if(f==='tipo'){if(alvo)alvo.tipo=v;else if(id==='barra')q.barraTipo=v;else q.carimboTipo=v;return true}
    // na ficha tudo é só texto técnico: não mexe no desenho da peça
    if(f==='loc'&&id[0]==='x'){alvo.loc=v;return true}
    if(v)q.ov[k]=v;else delete q.ov[k];return true}
  if(c==='modelo'&&v===ART[q.artigo].nome)v='';
  if(c==='tingTexto'&&v===String(q.ting).toUpperCase())v='';
  if(c==='tecido'&&v===String((ARTX[q.artigo]||{}).tecido||'').toUpperCase())v='';
  q[c]=v;return true;
}
function redesenharFichas(){try{nomesAbertos()}catch(e){console.warn(e)}
  const a=document.activeElement,c=a&&a.dataset&&a.dataset.c,r=a&&a.closest&&a.closest('[data-pid]'),pid=r&&r.dataset.pid;
  if($('#t-ficha').classList.contains('on')&&F)$('#ficha').innerHTML=fichaHTML(F);
  if($('#t-lote').classList.contains('on'))mostrarLote();
  encaixar();
  if(c&&pid){const el=document.querySelector(`[data-pid="${pid}"] [data-c="${CSS.escape(c)}"]`);if(el){el.focus();const s=getSelection(),rg=document.createRange();rg.selectNodeContents(el);rg.collapse(false);s.removeAllRanges();s.addRange(rg)}}
}
document.addEventListener('focusin',e=>{const el=e.target;if(el.matches&&el.matches('.fichaA .ed'))el._antes=el.innerText});
document.addEventListener('click',e=>{if(!e.target.closest||e.target.closest('.ed')||e.target.closest('.pt'))return;const box=e.target.closest('.fichaA .ab');if(!box)return;const eds=box.querySelectorAll('.ed');if(eds.length!==1)return;
  const el=eds[0];el.focus();const s=getSelection(),rg=document.createRange();rg.selectNodeContents(el);rg.collapse(false);s.removeAllRanges();s.addRange(rg)});
{let dp=null;
 document.addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('.fichaA .pt');if(!h)return;e.preventDefault();const fa=h.closest('.fichaA'),s=fa.getBoundingClientRect().width/1123;
   dp={h,fa,s,x:e.clientX,y:e.clientY,l:h.offsetLeft,t:h.offsetTop,k:h.dataset.pt};h.classList.add('on');h.setPointerCapture(e.pointerId)});
 document.addEventListener('pointermove',e=>{if(!dp)return;const nx=dp.l+(e.clientX-dp.x)/dp.s,ny=dp.t+(e.clientY-dp.y)/dp.s;dp.h.style.left=nx+'px';dp.h.style.top=ny+'px';
   dp.fa.querySelectorAll(`[data-l="${dp.k}"]`).forEach(el=>{if(el.tagName==='line'){el.setAttribute('x2',nx+13);el.setAttribute('y2',ny+13)}else{el.setAttribute('cx',nx+13);el.setAttribute('cy',ny+13)}})});
 const solta=()=>{if(!dp)return;const d=dp;dp=null;d.h.classList.remove('on');const q=pecaDe(d.h);if(!q)return;if(podeMudar('linhas',q.artigo)){LIN[q.artigo]=linV2(LIN[q.artigo]);LIN[q.artigo][d.k]=[d.h.offsetLeft+13,d.h.offsetTop+13];if(q.pts)delete q.pts[d.k];gravar('linhas',LIN)}else(q.pts=q.pts||{})[d.k]=[d.h.offsetLeft+13,d.h.offsetTop+13]; /* v171: quem não muda os padrões ajusta só nesta ficha */
   guardarQ(q)};
 document.addEventListener('pointerup',solta);document.addEventListener('pointercancel',solta);}
{let dm=null; // arrastar um quadro inteiro (título, estampa, textos e medidas juntos)
 document.addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('.fichaA .mv');if(!h)return;e.preventDefault();const bx=h.parentElement,fa=h.closest('.fichaA'),s=fa.getBoundingClientRect().width/1123;
   dm={h,bx,fa,s,x:e.clientX,y:e.clientY,l:bx.offsetLeft,t:bx.offsetTop,k:h.dataset.mv};bx.style.outline='2px dashed #e3b000';h.setPointerCapture(e.pointerId)});
 document.addEventListener('pointermove',e=>{if(!dm)return;dm.bx.style.left=Math.max(0,Math.min(1123-dm.bx.offsetWidth,dm.l+(e.clientX-dm.x)/dm.s))+'px';dm.bx.style.top=Math.max(0,Math.min(794-dm.bx.offsetHeight,dm.t+(e.clientY-dm.y)/dm.s))+'px'});
 const solta=()=>{if(!dm)return;const d=dm;dm=null;d.bx.style.outline='';const q=pecaDe(d.h);if(!q)return;if(podeMudar('linhas',q.artigo)){LIN[q.artigo]=linV2(LIN[q.artigo]);LIN[q.artigo][d.k]=[d.bx.offsetLeft,d.bx.offsetTop];if(q.pts)delete q.pts[d.k];gravar('linhas',LIN)}else{(q.pts=q.pts||{})[d.k]=[d.bx.offsetLeft,d.bx.offsetTop];guardarQ(q)}
   if($('#t-ficha').classList.contains('on')&&F)$('#ficha').innerHTML=fichaHTML(F);if($('#t-lote').classList.contains('on'))mostrarLote();encaixar()};
 document.addEventListener('pointerup',solta);document.addEventListener('pointercancel',solta);}

let fichaPendente=false;
function talvezRedesenhar(){setTimeout(()=>{const a=document.activeElement;if(a&&a.matches&&a.matches('.fichaA .ed'))return; // ainda escrevendo noutro campo: espera
  if(!fichaPendente)return;fichaPendente=false;redesenharFichas();desenharExtras();preencher();pintarEditor()},350)}
document.addEventListener('focusout',e=>{const el=e.target;if(!(el.matches&&el.matches('.fichaA .ed')))return;
  if(el.innerText!==el._antes){const q=pecaDe(el);if(q&&gravarEd(el)){guardarQ(q);fichaPendente=true}}
  talvezRedesenhar()});
document.addEventListener('keydown',e=>{const el=e.target;if(e.key==='Enter'&&el.matches&&el.matches('.fichaA .ed')){const c=el.dataset.c;if(!(c==='obs'||c.endsWith('.loc')||c.endsWith('.tam'))){e.preventDefault();el.blur()}}});
document.addEventListener('paste',e=>{const el=e.target.closest&&e.target.closest('.fichaA .ed');if(!el)return;e.preventDefault();document.execCommand('insertText',false,(e.clipboardData||window.clipboardData).getData('text'))});
/* v101: apagar uma nota de costura pela bolinha × (antes só apagando todo o texto dela) */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.fichaA [data-rmnota]');if(!b)return;e.preventDefault();e.stopPropagation();const q=pecaDe(b);if(!q)return;
  const l=(q.costura||'').split('\n').filter(t=>t.trim());l.splice(+b.dataset.rmnota,1);q.costura=l.join('\n');
  guardarQ(q);if(q===P)preencher();redesenharFichas();toast('Nota apagada')},true);
$('#b-nota').onclick=()=>{if(!F)return;const l=(F.costura||'').split('\n').filter(t=>t.trim());l.push('NOVA NOTA');F.costura=l.join('\n');guardarF();$('#ficha').innerHTML=fichaHTML(F);encaixar();
  const el=$(`#ficha [data-c="cost:${l.length-1}"]`);if(el){el.focus();const s=getSelection(),rg=document.createRange();rg.selectNodeContents(el);s.removeAllRanges();s.addRange(rg)}};
// + Estampa direto na ficha (ex.: manga)
function fxLugares(){const L=(ART[(F||P).artigo].lugares||{})[$('#fx-lado').value]||{};$('#fx-onde').innerHTML=Object.keys(L).map(k=>`<option>${esc(k)}</option>`).join('');if(/manga/i.test(Object.keys(L).join()))$('#fx-onde').value=Object.keys(L).find(k=>/manga/i.test(k))}
$('#b-fx').onclick=()=>{$('#fx-est').innerHTML=listaEst().filter(([k])=>!k.startsWith('__')).map(([k,n])=>`<option value="${esc(k)}">${esc(n)}</option>`).join('');
  $('#fx-cor').innerHTML=cores.pant.map(c=>`<option>${esc(c.n)}</option>`).join('');$('#fx-est').value=padEst('barra');$('#fx-lado').value=ART[(F||P).artigo].fr?'frente':'costas';fxLugares();$('#fx-txt').value='';$('#fx-loc').value='';$('#dlg-fx').showModal()};
$('#fx-lado').onchange=fxLugares;
$('#dlg-fx').addEventListener('close',()=>{if($('#dlg-fx').returnValue!=='ok')return;const t=$('#fx-txt').value.trim();
  if(!F)return;F.extras=F.extras||[];F.extras.push({lado:$('#fx-lado').value,onde:$('#fx-onde').value,est:t?'txt:'+t.toLowerCase():$('#fx-est').value,cor:$('#fx-cor').value,tipo:$('#fx-tipo').value,ordem:'depois',loc:$('#fx-loc').value.toUpperCase(),tam:'',daFicha:1});
  guardarF();novaEstampaTalvez(F.extras[F.extras.length-1].est);$('#ficha').innerHTML=fichaHTML(F);encaixar();toast('Estampa colocada na ficha')});

function estampasDe(p){p=semPos(p);const deg=p.deg&&p.deg.on?'DEGRADÊ '+degCores(p).map(c=>String(c).toUpperCase()).join(' > '):'';
  const um=(rot,k,c)=>{const cor=deg||String(c||'').toUpperCase();return rot+': '+nomeEst(k)+(cor?' · '+cor:'')};const r=[];
  if(p.fr&&p.fr.est)r.push(um('Frente',p.fr.est,p.fr.cor));
  if(p.co&&p.co.est)r.push(um('Costas',p.co.est,p.co.cor));
  if(p.barra)r.push(um('Barra',p.barra,p.barraCor));
  if(p.carimbo)r.push(um('Carimbo',p.carimbo,corCar(p)));
  (p.extras||[]).forEach(x=>{if(x.est)r.push(um('Extra',x.est,x.cor))});return r}
/* ordem das listas da Biblioteca: sempre alfabética (A–Z), a não ser que ele escolha outra; a escolha fica guardada */
const ORD=ler('ordem',{}),cmpTxt=(a,b)=>String(a||'').localeCompare(String(b||''),'pt',{numeric:true,sensitivity:'base'});
function ordenar(lista,id,campos){const m=campos[ORD[id]]||['za','velho'].includes(ORD[id])?ORD[id]:'az',f=campos[m==='za'?'az':m==='velho'?'novo':m]||campos.az,inv=m==='za'||m==='velho';
  return lista.map(x=>[x,f(x)]).sort((a,b)=>{const r=typeof a[1]==='number'?b[1]-a[1]:cmpTxt(a[1],b[1]);return (inv?-r:r)||cmpTxt(campos.az(a[0]),campos.az(b[0]))}).map(x=>x[0])}
const dataPeca=p=>+p.mod||+String(p.id).replace(/^p/,'').split('_')[0]||0;
function listar(){const q=semAcento($('#s-busca').value||'').trim();
  const ps=ordenar(pecas.filter(p=>!p.rascunho).filter(p=>!q||semAcento([descricaoPeca(p),p.ref,p.nome,p.pedido,p.colecao,p.ting,(ART[p.artigo]||{}).nome,p.obs].join(' ')).includes(q)),'s-ord',
    {az:p=>descricaoPeca(p),novo:dataPeca,art:p=>(ART[p.artigo]||{}).nome});
  $('#lista-salvas').innerHTML=!pecas.length?'<div class="vazio">Nenhuma peça salva ainda. Monte uma peça na aba Peça e clique em Salvar.</div>':!ps.length?'<div class="vazio">Nenhuma peça encontrada.</div>':`<div class="lista">${ps.map(p=>`<div class="cartao"><img data-vis="${p.id}" alt=""><b>${esc(descricaoPeca(p)||(ART[p.artigo]||{}).nome||'')}</b>${p.copia?`<span>Cópia de ${esc(p.copia)}</span>`:''}
   <div class="botoes caixa-bt"><button class="btn claro" data-pmapa="${p.id}">${mapa.itens.includes(p.id)?'No mapa ✓':'Pôr no mapa'}</button><button class="btn claro" data-dup="${p.id}">Duplicar</button><button class="btn azul leve" data-abrir="${p.id}">Abrir</button><button class="btn perigo leve" data-apagar="${p.id}">Apagar</button></div></div>`).join('')}</div>`;
  vistasNaTela($('#lista-salvas'));
}
/* Biblioteca leve: cada peça só é desenhada quando aparece na tela, pequena, uma de cada vez, e fica guardada até a peça mudar */
const vistaCache=new Map(),vistaFila=[];let vistaObs=null,vistaRodando=false;
function vistasNaTela(raiz){const imgs=[...raiz.querySelectorAll('img[data-vis]')];
  if(!('IntersectionObserver' in window)){imgs.forEach(i=>vistaFila.push(i));vistaRodar();return}
  vistaObs=vistaObs||new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){vistaObs.unobserve(e.target);vistaFila.push(e.target)}vistaRodar()},{rootMargin:'400px 0px'});
  imgs.forEach(i=>{const p=pecas.find(x=>x.id===i.dataset.vis),c=p&&vistaCache.get(p.id);if(c&&c.j===JSON.stringify(p)){i.src=c.src;return}vistaObs.observe(i)})}
function vistaRodar(){if(vistaRodando)return;vistaRodando=true;const passo=()=>{const i=vistaFila.shift();if(!i){vistaRodando=false;return}
  if(i.isConnected){const p=pecas.find(x=>x.id===i.dataset.vis);if(p){try{const j=JSON.stringify(p),c=vistaCache.get(p.id);let src=c&&c.j===j?c.src:'';
    if(!src){const b=IMG[`${p.artigo}-frente-peca`];src=desenhar(p,'frente',b&&b.width?Math.min(1,360/b.width):.35).toDataURL('image/png');vistaCache.set(p.id,{j,src})}i.src=src}catch(e){console.error(e)}}}
  setTimeout(passo,0)};passo()}
{let tb=0;$('#s-busca').addEventListener('input',()=>{clearTimeout(tb);tb=setTimeout(listar,200)})}
$('#lista-salvas').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.dup){const o=pecas.find(p=>p.id===b.dataset.dup);const c=JSON.parse(JSON.stringify(o));c.id='p'+Date.now();c.ref=(o.ref?o.ref+' ':'')+'(CÓPIA)';delete c.copia;pecas.splice(pecas.indexOf(o)+1,0,c);gravar('pecas',pecas);
    P=JSON.parse(JSON.stringify(c));gravar('atual',P);desenharExtras();preencher();pintarEditor();ir('peca');toast('Cópia criada. É ela que está aberta agora');return}
  if(b.dataset.abrir){P=JSON.parse(JSON.stringify(pecas.find(p=>p.id===b.dataset.abrir)));gravar('atual',P);desenharExtras();preencher();pintarEditor();ir('peca')}
  if(b.dataset.pmapa){const id=b.dataset.pmapa;mapa.itens=mapa.itens.includes(id)?mapa.itens.filter(i=>i!==id):[...mapa.itens,id];gravar('mapa',mapa);listar()}
  if(b.dataset.apagar){if(b.dataset.ok){pecas=pecas.filter(p=>p.id!==b.dataset.apagar);mapa.itens=mapa.itens.filter(i=>i!==b.dataset.apagar);gravar('pecas',pecas);gravar('mapa',mapa);listar()}else{b.dataset.ok=1;b.textContent='Clique de novo para apagar'}}
});

// ---------- estampas guardadas ----------
function novaEstampaTalvez(k){} // escrever na peça não salva estampa: só a Biblioteca > Estampas salva
const txtSalvo=k=>{const I=INFO[k];return !!I&&!I.apagado&&!!(I.salva||I.ref||I.cli||I.larg||I.loc||I.nome)};
function usosEst(k){const r=[];for(const p of pecas){const ch=[p.fr&&p.fr.est,p.co&&p.co.est,p.barra,p.carimbo,...(p.extras||[]).map(x=>x.est)];if(ch.includes(k))r.push(p.id)}return [...new Set(r)]}
function todasEst(){return [...new Set([...PRONTOS.map(t=>'txt:'+t),...Object.keys(INFO).filter(k=>k.startsWith('txt:')&&txtSalvo(k)),...Object.keys(EST).filter(k=>!k.startsWith('txt:')&&!EST[k].ref)])].filter(k=>!(INFO[k]&&INFO[k].apagado))}
function listarEst(){const q=semAcento($('#e-busca').value||'').trim();
  const h=ordenar(todasEst(),'e-ord',{az:k=>nomeEst(k),loc:k=>(INFO[k]||{}).loc,tipo:k=>(INFO[k]||{}).tipo}).map(k=>{garantirTexto(k);const I=INFO[k]||{},E=EST[k]||{},us=usosEst(k);
    const tam=I.larg?`${String(I.larg).replace('.',',')} CM DE LARGURA`:(E.w?fmtCm([E.up?E.w:(Math.round(E.w*2)/2||E.w),E.h]):'');
    const busca=semAcento([nomeEst(k),I.loc,I.tipo,I.ref,I.cli,I.obs,I.cor,us.join(' ')].join(' '));if(q&&!busca.includes(q))return '';
    return `<button class="cest" data-est="${esc(k)}"><div class="im"><img decoding="async" ${miniPronta(k)?`src="${miniEstURL(k)}"`:`data-mini="${esc(k)}"`} alt=""></div><b>${esc(nomeEst(k))}</b>
      <span>${esc([I.loc||(E.car?'CARIMBO INTERNO':''),tam,I.tipo,I.cor].filter(Boolean).join(' · ')||'Clique para preencher')}</span>
      ${I.ref||I.cli?`<span>${esc([I.ref,I.cli].filter(Boolean).join(' · '))}</span>`:''}${us.length?`<span>Usada em ${us.length} peça${us.length>1?'s':''}</span>`:''}</button>`}).join('');
  $('#e-lista').innerHTML=h||'<div class="vazio">Nenhuma estampa encontrada.</div>';encherMinis()}
/* v154: a tela abre na hora; as miniaturas que ainda não existem aparecem aos poucos, sem travar */
let fazendoMinis=0;
function encherMinis(){if(fazendoMinis)return;fazendoMinis=1;const passo=()=>{const im=document.querySelector('#e-lista img[data-mini]');if(!im&&!document.querySelector('#e-lista img[data-espera]')){fazendoMinis=0;return}
  const t=performance.now();let q=im;while(q&&performance.now()-t<40){const k=q.dataset.mini,u=miniEstURL(k);q.removeAttribute('data-mini');
    if(u)q.src=u;else if((+q.dataset.tenta||0)<20){q.dataset.tenta=(+q.dataset.tenta||0)+1;q.dataset.espera=k} /* escrita com o alfabeto: a imagem das letras ainda está chegando; tenta de novo */
    q=document.querySelector('#e-lista img[data-mini]')}
  if(document.querySelector('#e-lista img[data-mini]'))return setTimeout(passo,0);
  const esp=document.querySelectorAll('#e-lista img[data-espera]');if(!esp.length){fazendoMinis=0;return}
  setTimeout(()=>{esp.forEach(i=>{i.dataset.mini=i.dataset.espera;i.removeAttribute('data-espera')});passo()},500)};setTimeout(passo,0)}
$('#e-busca').addEventListener('input',listarEst);
let estAberta=null;
function abrirEst(k){estAberta=k;trocaArq=null;const I=INFO[k]||{},E=EST[k]||{};
  $('#de-prev').innerHTML=`<img src="${imgEstURL(k)}" style="max-height:96px;max-width:90%" alt="">`;
  $('#de-nome').value=nomeEst(k);$('#de-loc').value=I.loc||(E.car?'CARIMBO INTERNO':'');$('#de-tipo').value=I.tipo||'';
  $('#de-larg').value=I.larg||'';$('#de-larg').placeholder=E.w?String(Math.round(E.w*10)/10).replace('.',','):'';
  opcoes($('#de-cor'),[['SEM COR','SEM COR (manter as cores da ilustração)'],...cores.pant.filter(c=>c.n!=='SEM COR').map(c=>[c.n,c.n])],'—');$('#de-cor').value=I.cor||'BRANCO';
  $('#de-ref').value=I.ref||'';$('#de-cli').value=I.cli||'';$('#de-obs').value=I.obs||'';
  const us=usosEst(k);$('#de-usada').textContent=us.length?'Usada em '+us.length+(us.length>1?' peças salvas.':' peça salva.'):'Ainda não usada em nenhuma peça salva.';
  $('#de-del').style.display='';travarForm($('#dlg-est form'),!podeMudar('estinfo',k)||k.startsWith('up:')&&!podeMudar('ups',k));
  $('#dlg-est').showModal()}
$('#e-lista').addEventListener('click',e=>{const b=e.target.closest('[data-est]');if(b)abrirEst(b.dataset.est)});
$('#dlg-est').addEventListener('close',()=>{const k=estAberta,v=$('#dlg-est').returnValue;estAberta=null;if(!k)return;
  if(v==='ok'){const I0=INFO[k]||{},up=x=>x.trim().toUpperCase();INFO[k]={salva:1,nome:up($('#de-nome').value),loc:$('#de-loc').value,tipo:$('#de-tipo').value,larg:$('#de-larg').value.replace(',','.'),cor:$('#de-cor').value,ref:up($('#de-ref').value),cli:up($('#de-cli').value),obs:up($('#de-obs').value)};if(I0.vis)INFO[k].vis=I0.vis;
    if(!INFO[k].nome)delete INFO[k].nome;gravar('estinfo',INFO);
    if(k.startsWith('up:')){const u=UPS.find(u=>u.k===k);if(u&&INFO[k].nome){u.nome=INFO[k].nome;EST[k].nome=u.nome;try{guardarUPS()}catch(e){console.error(e);avisoErro('Não foi possível salvar a estampa neste aparelho.')}}}
    aplicarTroca(k);toast('Estampa salva')}
  if(v==='del'){const us=usosEst(k);if(!confirm('Apagar a estampa '+nomeEst(k)+'?'+(us.length?' Ela continua nas '+us.length+' peça(s) que já usam.':'')))return;
    if(k.startsWith('up:')&&!us.length){UPS=UPS.filter(u=>u.k!==k);try{guardarUPS()}catch(e){console.error(e);avisoErro('Não foi possível salvar a estampa neste aparelho.')}try{IDB.del('imgs','estampa-'+k)}catch(e){console.warn(e)}delete EST[k];delete INFO[k]}else INFO[k]={apagado:1};
    gravar('estinfo',INFO);toast('Estampa apagada')}
  atualizarTudo();listarEst()});
$('#e-subir').onclick=()=>abrirUp(null,0);
$('#e-escrever').onclick=()=>{const t=prompt('O que vai ser escrito com o alfabeto?');if(!t||!t.trim())return;const k='txt:'+t.trim().toLowerCase();INFO[k]=INFO[k]&&!INFO[k].apagado?INFO[k]:{};INFO[k].salva=1;gravar('estinfo',INFO);atualizarTudo();listarEst();abrirEst(k)};

const MED0=[{"id": "camiseta-unissex", "g": "CAMISETAS", "nome": "CAMISETA UNISSEX", "fr": 11, "mini": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "ass": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "nuca": 2, "car": 2, "nota": "", "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "manga-longa", "g": "CAMISETAS", "nome": "CAMISETA MANGA LONGA", "fr": 11, "mini": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "ass": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "nuca": 2, "car": 2, "nota": "", "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "camiseta-over", "g": "CAMISETAS", "nome": "CAMISETA OVERSIZED", "fr": 11, "mini": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "ass": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "nota": "[CONFERIR] NÃO ESTÁ NA FICHA DE LOCALIZAÇÃO; MEDIDAS IGUAIS À UNISSEX.", "nuca": 2, "car": 2, "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "slim-gola-v", "g": "CAMISETAS", "nome": "CAMISETA SLIM GOLA V", "fr": 9, "mini": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "ass": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "nota": "[CONFERIR] NÃO ESTÁ NA FICHA DE LOCALIZAÇÃO.", "nuca": 2, "car": 2, "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "lycra-manga-longa", "g": "CAMISETAS", "nome": "LYCRA MANGA LONGA", "fr": null, "mini": [], "ass": [], "nota": "[CONFERIR] NÃO ESTÁ NA FICHA DE LOCALIZAÇÃO. SÓ COSTAS.", "nuca": 2, "car": 2, "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "babylook-acinturada", "g": "BABY LOOK", "nome": "BABY LOOK ACINTURADA (MODELAGEM ANTIGA)", "fr": 5, "mini": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "ass": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "nuca": 2, "car": 2, "nota": "", "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "babylook-reta", "g": "BABY LOOK", "nome": "BABY LOOK RETA (MODELAGEM NOVA)", "fr": 9, "mini": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "ass": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "nuca": 2, "car": 2, "nota": "", "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "cropped-manga", "g": "CROPPEDS", "nome": "CROPPED COM MANGA", "fr": 9, "mini": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "ass": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "nuca": 2, "car": 2, "nota": "", "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "cropped-afio", "g": "CROPPEDS", "nome": "CROPPED NADADOR", "fr": 5, "mini": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "ass": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "nota": "", "nuca": 2, "car": 2, "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "cropped-ribana", "g": "CROPPEDS", "nome": "CROPPED REGATA RIBANA", "fr": null, "mini": [], "ass": [], "nota": "BORDADO PEITO ABAIXO DO PONTO MAIS ALTO DO OMBRO, MEDINDO PELA PARTE BAIXA: 17CM PARA A REFERÊNCIA A, 3CM PARA A REFERÊNCIA B, 4,5CM PARA A REFERÊNCIA C.\nETIQUETA INTERNA CENTRALIZADA AO MEIO DAS COSTAS, RENTE À COSTURA DA GOLA.", "nuca": 2, "car": 2, "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "regata-machao", "g": "REGATAS", "nome": "REGATA MACHÃO", "fr": 9, "mini": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "ass": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "nuca": 2, "car": 2, "nota": "", "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "regata-friso", "g": "REGATAS", "nome": "REGATA MASCULINA COM FRISO", "fr": 9, "mini": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "ass": [["PP / P / M", 21], ["G / 2G", 23], ["3G / 4G", 25]], "nuca": 2, "car": 2, "nota": "", "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "regata-ribana", "g": "REGATAS", "nome": "REGATA RIBANA", "fr": null, "mini": [], "ass": [], "nota": "BORDADO PEITO ABAIXO DO PONTO MAIS ALTO DO OMBRO, MEDINDO PELA PARTE BAIXA: 17CM PARA A REFERÊNCIA A, 3CM PARA A REFERÊNCIA B, 4,5CM PARA A REFERÊNCIA C.\nETIQUETA INTERNA CENTRALIZADA AO MEIO DAS COSTAS, RENTE À COSTURA DA GOLA.", "nuca": 2, "car": 2, "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "vestido-manga", "g": "VESTIDOS", "nome": "VESTIDO COM MANGA", "fr": 6, "mini": [["PP / P / M", 20], ["G / 2G", 21], ["3G / 4G", 22]], "ass": [["PP / P / M", 22], ["G / 2G", 23], ["3G / 4G", 24]], "nuca": 2, "car": 2, "nota": "", "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "vestido-nadador", "g": "VESTIDOS", "nome": "VESTIDO CURTO NADADOR", "fr": 6.5, "mini": [["PP / P / M", 22], ["G / 2G", 23], ["3G / 4G", 24]], "ass": [["PP / P / M", 22], ["G / 2G", 23], ["3G / 4G", 24]], "nuca": 2, "car": 2, "nota": "", "frG": [], "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "vestido-alca-fio", "g": "VESTIDOS", "nome": "VESTIDO ALÇA FIO", "fr": 4.5, "ref": "ABAIXO DA COSTURA DO FRISO", "mini": [["PP / P / M", 8], ["G / 2G", 9]], "ass": [["PP / P / M", 8], ["G / 2G", 9]], "nota": "MINI ABAIXO DA COSTURA DO FRISO.", "nuca": 2, "car": 2, "frG": []}, {"id": "body-baby", "g": "INFANTIL", "nome": "BODY BABY", "fr": null, "frG": [["RN / P / M", 5.5], ["G / 2G", 6]], "mini": [["RN / P / M", 11.5], ["G / 2G", 12]], "ass": [], "nota": "", "nuca": 2, "car": 2, "ref": "ABAIXO DA COSTURA DA GOLA", "arteGm": [["G / 2G", 22]]}, {"id": "camiseta-infantil", "g": "INFANTIL", "nome": "CAMISETA INFANTIL", "fr": null, "frG": [["1 / 2 / 4", 5.5], ["6 / 8", 7], ["10 / 12 / 14", 8]], "mini": [["2 / 4", 15], ["6 / 8", 16], ["10 / 12 / 14", 18]], "ass": [], "nuca": 2, "car": 2, "nota": "", "ref": "ABAIXO DA COSTURA DA GOLA", "arteG": [["1 / 2 / 4", 19], ["6 / 8", 22], ["10 / 12 / 14", 27]]}, {"id": "manga-longa-infantil", "g": "INFANTIL", "nome": "CAMISETA MANGA LONGA INFANTIL", "fr": null, "frG": [["1 / 2 / 4", 5.5], ["6 / 8", 7], ["10 / 12 / 14", 8.5]], "mini": [["1 / 2 / 4", 15], ["6 / 8", 16], ["10 / 12 / 14", 18]], "ass": [], "nuca": 2, "car": 2, "nota": "", "ref": "ABAIXO DA COSTURA DA GOLA", "arteG": [["1 / 2 / 4", 19], ["6 / 8", 22], ["10 / 12 / 14", 27]]}, {"id": "vestido-infantil-manga", "g": "INFANTIL", "nome": "VESTIDO INFANTIL COM MANGA", "fr": null, "frG": [["2 / 4 / 6", 4], ["8 / 10 / 12 / 14", 5.5]], "arteG": [["2 / 4 / 6", 16], ["8 / 10 / 12 / 14", 21]], "mini": [], "ass": [], "nota": "", "nuca": 2, "car": 2, "ref": "ABAIXO DA COSTURA DA GOLA"}, {"id": "calca", "g": "BERMUDAS E CALÇAS", "nome": "CALÇA", "fr": null, "frG": [], "mini": [], "ass": [], "nota": "SEREIA, MESMA MEDIDA PARA TODOS OS TAMANHOS: 3,5CM DA COSTURA DO BOLSO E 2CM DA COSTURA LATERAL.", "nuca": 2, "car": 2, "ref": "ABAIXO DA COSTURA DA GOLA"}];
let MEDX=ler('medidas',{});
/* grupos de tamanhos guardados antes com tracinho passam a barra */
for(const k of Object.keys(MEDX))for(const c of['frG','mini','ass','arteG','arteGm'])if(Array.isArray(MEDX[k][c]))MEDX[k][c].forEach(r=>{if(r&&typeof r[0]==='string')r[0]=r[0].replace(/\s*-\s*/g,' / ')});
/* produto diferenciado: a medida de cada posição é um texto livre (vai igual para a ficha); em branco = ficha em branco */
const medLoc=(id,c)=>{if(!(ARTX[id]&&ARTX[id].dif))return null;const L=medDe(id).locs||{};return String(L[c]||'').toUpperCase()};
const medDe=id=>{if(MEDX[id])return MEDX[id];const m=MED0.find(m=>m.id===id);if(m)return m;const A=ART[id]||{};
  if(ARTX[id]&&ARTX[id].dif)return {id,g:'PRODUTOS DIFERENCIADOS',nome:A.nome||id,fr:'',frG:[],mini:[],ass:[],nuca:'',car:'',bar:'',nota:'',ref:'ABAIXO DA COSTURA DA GOLA'};
  const B=[['PP / P / M',20],['G / 2G',21],['3G / 4G',22]];return {id,g:'MOCKUPS NOVOS',nome:A.nome||id,fr:A.frontal??9,frG:[],mini:B,ass:B,nuca:A.nuca??2,car:2,nota:'',ref:'ABAIXO DA COSTURA DA GOLA'}};
/* v107: UMA regra só para saber qual é o modelo de uma peça (medidas, tamanhos e posições padrão saem daqui).
   Vale pelo tipo da peça, não pelo nome exato: "VESTIDO INFANTIL", "Vestido infantil sem manga", "VESTIDO INFANTIL COM MANGA"
   dão todos o vestido infantil. Antes as medidas exigiam o nome igual ao da cartela e as posições usavam outra regra. */
function modeloDe(nome){const n=String(nome||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase(),t=s=>n.includes(s),fio=/\bFIO\b/.test(n);
  if(t('BODY'))return 'body-baby';
  if(t('INFANTIL')||/\bKIDS?\b/.test(n)){if(t('VESTIDO'))return 'vestido-infantil-manga';if(t('MANGA LONGA'))return 'manga-longa-infantil';return 'camiseta-infantil'}
  if(t('BABY'))return t('RETA')?'babylook-reta':'babylook-acinturada';
  if(t('VESTIDO')){if(t('ALCA')||fio)return 'vestido-alca-fio';if(t('NADADOR')||t('REGATA'))return 'vestido-nadador';return 'vestido-manga'}
  if(t('CROPPED')){if(t('RIBANA'))return 'cropped-ribana';if(t('NADADOR')||t('REGATA')||fio)return 'cropped-afio';return 'cropped-manga'}
  if(t('REGATA')){if(t('RIBANA'))return 'regata-ribana';if(t('FRISO'))return 'regata-friso';if(t('MACHAO'))return 'regata-machao';return null}
  if(t('LYCRA'))return 'lycra-manga-longa';if(t('OVERSIZED')||/\bOVER\b/.test(n))return 'camiseta-over';if(t('SLIM'))return 'slim-gola-v';
  if(t('CALCA'))return 'calca';if(t('MANGA LONGA'))return 'manga-longa';if(t('UNISSEX')||t('CAMISETA'))return 'camiseta-unissex';return null}
const CART_DO_MODELO={'camiseta-unissex':'CAMISETA UNISSEX','manga-longa':'CAMISETA MANGA LONGA','babylook-acinturada':'BABY LOOK ANTIGA','babylook-reta':'BABY LOOK RETA','cropped-manga':'CROPPED COM MANGA','cropped-afio':'CROPPED NADADOR','cropped-ribana':'CROPPED REGATA RIBANA','regata-machao':'REGATA MACHÃO','regata-friso':'REGATA COM FRISO','regata-ribana':'REGATA RIBANA','vestido-manga':'VESTIDO COM MANGA','vestido-nadador':'VESTIDO NADADOR','vestido-alca-fio':'VESTIDO ALÇA FIO','body-baby':'BODY BABY','camiseta-infantil':'CAMISETA INFANTIL','manga-longa-infantil':'MANGA LONGA INFANTIL','vestido-infantil-manga':'VESTIDO INFANTIL COM MANGA'};
const MODELO_DA_CART=Object.fromEntries(Object.entries(CART_DO_MODELO).map(([a,b])=>[b,a]));
/* infantil x adulto vem do artigo (nome com INFANTIL): isso manda mais que as posições aplicadas de um artigo adulto
   (ex.: vestido infantil com as posições do VESTIDO COM MANGA continua infantil: 4 cm / 5,5 cm por tamanho) */
const ehInfantil=id=>{const m=MED0.find(x=>x.id===id);return !!(m&&m.g==='INFANTIL')};
function modeloDoArtigo(k){const x=ARTX[k]||{},porNome=modeloDe(x.nome||(ART[k]&&ART[k].nome));
  let base=MED0.some(m=>m.id===k)?k:(x.modelo&&MED0.some(m=>m.id===x.modelo))?x.modelo:(x.cartela&&MODELO_DA_CART[x.cartela])||null;
  if(porNome&&base&&ehInfantil(porNome)&&!ehInfantil(base))return porNome;return base||porNome}
function cartelaDoArtigo(k){return (ARTX[k]&&ARTX[k].cartela)||CART_DO_MODELO[modeloDoArtigo(k)]||''}
/* v138: Adulto ou Infantil é escolhido no cadastro do mockup (Biblioteca > Mockups). O site NÃO copia medidas pelo nome. */
const vazio=v=>v===''||v==null;
const grupos=()=>['PP / P / M','G / 2G','3G / 4G'].map(g=>[g,'']);
const CAMPOS=['fr','frG','arteG','mini','arteGm','ass','arteAss','nuca','nucaG','arteNuca','car','carG','arteCar','bar','barG','arteBar'];
function medNovo(id,pub,nome){const inf=pub==='INFANTIL';return {id,nome,g:pub,fr:inf?null:'',frG:inf?[['','']]:[],arteG:inf?[['','']]:[],mini:inf?[['TODOS','']]:grupos(),ass:inf?[['TODOS','']]:grupos(),nuca:2,car:2,bar:3.5,nota:'',ref:'ABAIXO DA COSTURA DA GOLA',editado:1}}
/* troca o tipo sem perder o que já foi digitado no outro */
function mudarPub(id,pub){const m=JSON.parse(JSON.stringify(medDe(id))),inf=pub==='INFANTIL';if((m.g==='INFANTIL')===inf)return;
  const guarda={};for(const c of CAMPOS)if(m[c]!==undefined)guarda[c]=m[c];
  const volta={...medNovo(id,pub,m.nome),...((inf?m.guardaInf:m.guardaAd)||{})};if(inf)m.guardaAd=guarda;else m.guardaInf=guarda;
  for(const c of CAMPOS){if(volta[c]!==undefined)m[c]=volta[c];else delete m[c]}
  m.g=pub;m.editado=1;MEDX[id]=m;gravar('medidas',MEDX);aplicarMed()}
/* ---- texto da ficha quando a medida muda por tamanho ---- */
const limpaG=g=>semTr(String(g||'').replace(/\s*\(ARTE[^)]*\)/i,'')).trim();
const nBR=v=>vazio(v)?'??':String(v).replace('.',',');
function linhasG(rows,artes){return (rows||[]).filter(r=>limpaG(r[0])).map(r=>{const g=limpaG(r[0]),a=(artes||[]).find(x=>limpaG(x[0])===g&&!vazio(x[1]));
  return `${g==='TODOS'?'':g}${a?`${g==='TODOS'?'':' '}(ARTE ${nBR(a[1])}CM)`:''}${g==='TODOS'&&!a?'':': '}${nBR(r[1])}CM`}).join('\n')}
/* nuca, carimbo e barra por tamanho (vazio = medida única) */
function locG(id,q){const m=medDe(id),R=m[q+'G'];if(!(R&&R.length))return null;const t=linhasG(R,m['arte'+(q==='nuca'?'Nuca':q==='car'?'Car':'Bar')])||'??CM';
  return t+'\n'+(q==='bar'?'DA COSTURA LATERAL E DA COSTURA DA BARRA\nAO LADO ESQUERDO DE QUEM VESTE':'ABAIXO DA COSTURA DA GOLA')}
function locBarra(id){const v=medDe(id).bar,n=vazio(v)?'3,5':nBR(v);return locG(id,'bar')??`${n}CM DA COSTURA LATERAL\n${n}CM DA COSTURA DA BARRA\nAO LADO ESQUERDO\nDE QUEM VESTE`}
function aplicarMed(){for(const id of new Set([...MED0.map(m=>m.id),...Object.keys(MEDX)])){const m=medDe(id),A=ART[id];if(!A)continue;
  if(m.fr!=null&&m.fr!=='')A.frontal=+m.fr;const MI=(m.mini||[]).filter(r=>!vazio(r[1]));if(MI.length)A.mini=[0,1,2].map(i=>+((MI[i]||MI[MI.length-1])[1]));const G=(m.frG||[]).filter(r=>r[0]),AG=(m.arteG||[]).filter(r=>r[0]&&!vazio(r[1]));A.frG=G.length?G:null;A.arteG=AG.length?AG:null;A.arteGm=(m.arteGm&&m.arteGm.length)?m.arteGm:null;A.refMed=String(m.ref||'ABAIXO DA COSTURA DA GOLA').toUpperCase();
  if((m.fr==null||m.fr==='')&&A.frG&&!vazio(A.frG[0][1]))A.frontal=+A.frG[0][1];
  if(m.nuca!==''&&m.nuca!=null)A.nuca=+m.nuca;if(m.car!==''&&m.car!=null)A.carimboCm=+m.car;A.miniG=m.mini;A.miniX=(m.miniX!=null&&m.miniX!=='')?+m.miniX:null}}
aplicarMed();
// desenho de cada medida (mockup branco + quadrado da estampa + seta da medida)
const cacheDiag={};
function diagrama(id,tipo,m){const A=ART[id],lado=tipo==='nuca'?'costas':'frente',G=lado==='frente'?A.fr:A.co,base=IMG[`${id}-${lado}-peca`];if(!A||!G||!base)return '';
  const chave=[id,tipo,JSON.stringify(m)].join('|');if(cacheDiag[chave])return cacheDiag[chave];
  const W=base.width,H=base.height,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),e=A.esc,V='#d61f1f';
  x.fillStyle='#efebe4';x.fillRect(0,0,W,H);x.filter='drop-shadow(0 2px 6px rgba(0,0,0,.18))';x.drawImage(base,0,0);x.filter='none';
  const cab=IMG[`${id}-${lado}-cabide`];if(cab)x.drawImage(cab,0,0);
  const caixa=(l,t,w,h)=>{x.save();x.fillStyle='rgba(214,31,31,.12)';x.fillRect(l,t,w,h);x.setLineDash([12,8]);x.lineWidth=5;x.strokeStyle=V;x.strokeRect(l,t,w,h);x.restore()};
  const DIF=!!(ARTX[id]&&ARTX[id].dif),seta=(x1,y1,x2,y2,txt,lx,ly)=>{if(DIF)return;x.save();x.strokeStyle=V;x.fillStyle=V;x.lineWidth=5;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();
    const p=(ax,ay,bx,by)=>{const a=Math.atan2(by-ay,bx-ax);x.beginPath();x.moveTo(bx,by);x.lineTo(bx-16*Math.cos(a-.45),by-16*Math.sin(a-.45));x.lineTo(bx-16*Math.cos(a+.45),by-16*Math.sin(a+.45));x.fill()};
    p(x1,y1,x2,y2);p(x2,y2,x1,y1);
    x.font='bold 44px Arial';const tw=x.measureText(txt).width;x.fillStyle='#fff';x.fillRect(lx-10,ly-30,tw+20,60);x.fillStyle=V;x.textBaseline='middle';x.fillText(txt,lx,ly);x.restore()};
  const marca=(xx,yy)=>{if(DIF)return;x.save();x.strokeStyle=V;x.lineWidth=2;x.setLineDash([6,6]);x.beginPath();x.moveTo(xx-60,yy);x.lineTo(xx+60,yy);x.stroke();x.restore()};
  const cm=v=>(v===''||v==null?'— ':String(v).replace('.',','))+'CM';
  // mesmas posições que o site usa para desenhar as peças
  const q={...novaPeca(),artigo:id,ting:'BRANCO',fr:{est:ALF?'txt:itapoá':refEst('fr'),pos:tipo==='fr'?'frontal':'mini',cor:'BRANCO',larg:tipo==='fr'?'':tipo==='ass'?5:8,dist:tipo==='fr'?(+m.fr||A.frontal):+((tipo==='ass'?m.ass:m.mini)[0]||[0,A.mini[0]])[1]},
    co:{est:refEst('co'),pos:'nuca',cor:'BRANCO',dist:+m.nuca},barra:refEst('barra'),carimbo:'',extras:[]};
  const pos=papel=>posicoes(q,lado).find(z=>z.papel===papel);
  if(tipo==='fr'){const z=pos('frente');if(z){caixa(z.x,z.y,z.w,z.h);marca(G.cx,G.gola);const sx=Math.min(W-30,z.x+z.w+28);seta(sx,G.gola,sx,z.y+z.h,cm(m.fr),Math.max(10,sx-190),(G.gola+z.y+z.h)/2)}}
  if(tipo==='mini'||tipo==='ass'){const g=(tipo==='mini'?m.mini:m.ass),z=pos('frente');if(z){let w=z.w,h=z.h;const cx=z.x+z.w/2,cy=z.y+z.h/2;caixa(cx-w/2,cy-h/2,w,h);marca(cx,G.ombro);
    seta(cx,G.ombro,cx,cy,g.map(r=>String(r[1]).replace('.',',')).join(' / ')+'CM',Math.max(10,cx-320),G.ombro+(cy-G.ombro)*.5)}}
  if(tipo==='nuca'){const z=pos('costas');if(z){caixa(z.x,z.y,z.w,z.h);marca(G.cx,G.gola);const sx=z.x+z.w+24;seta(sx,G.gola,sx,z.y,cm(m.nuca),Math.min(sx+14,W-140),G.gola+40)}}
  if(tipo==='barra'){const z=pos('barra'),t3=m.bar===''?'— CM':'3,5CM';if(z){caixa(z.x,z.y,z.w,z.h);const r=z.x+z.w,b=z.y+z.h;seta(r,z.y-26,G.ladoB||G.lado,z.y-26,t3,z.x-170,z.y-26);seta(z.x-26,b,z.x-26,G.barra,t3,z.x-200,(b+G.barra)/2+30)}}
  const cr=tipo==='nuca'?[0,0,W,H*.55]:tipo==='barra'?[W*.35,H*.5,W*.65,H*.5]:null;let o=c;
  if(cr){o=document.createElement('canvas');o.width=cr[2];o.height=cr[3];o.getContext('2d').drawImage(c,cr[0],cr[1],cr[2],cr[3],0,0,cr[2],cr[3])}
  return cacheDiag[chave]=o.toDataURL('image/jpeg',.82)}
function figsMed(id,m){const A=ART[id];if(!A)return '';const dif=!!(ARTX[id]&&ARTX[id].dif),SEM=A.sem||[],v=x=>x===''||x==null?'—':String(x).replace('.',','),f=[],fig=(src,cap)=>src?`<figure><img src="${src}" alt=""><figcaption>${cap}</figcaption></figure>`:'';
  if((dif||m.fr!=null&&m.fr!=='')&&A.fr&&!SEM.includes('fr'))f.push(fig(diagrama(id,'fr',m),`ESTAMPA FRONTAL ${v(m.fr)}CM ${esc(m.ref)}, MEDINDO PELA PARTE BAIXA`));
  /* v110: infantil (medida por grupo de tamanhos): mesmo texto da ficha, "2 / 4 / 6 (ARTE 16CM): 4CM" */
  else if(!dif&&(m.frG||[]).length&&A.fr&&!SEM.includes('fr'))f.push(fig(diagrama(id,'fr',{...m,fr:m.frG.map(r=>v(r[1])).join(' / ')}),`ESTAMPA FRONTAL ${m.frG.map(r=>{const g=rotG(r[0],m.arteG);return esc(g===semTr(r[0])&&!/\(ARTE /i.test(g)?g+' (ARTE ??CM)':g)+': '+v(r[1])+'CM'}).join(' · ')} ${esc(m.ref)}, MEDINDO PELA PARTE BAIXA`));
  if(dif){const L=m.locs||{},t=c=>esc(String(L[c]||'—').toUpperCase());f.length=0;
    if(A.fr&&!SEM.includes('fr'))f.push(fig(diagrama(id,'fr',m),'FRENTE: '+t('fr')));
    if(A.co&&!SEM.includes('nuca'))f.push(fig(diagrama(id,'nuca',m),'COSTAS: '+t('nuca')+(SEM.includes('car')?'':' · CARIMBO: '+t('car'))));
    if(A.fr&&!SEM.includes('bar'))f.push(fig(diagrama(id,'barra',m),'BARRA: '+t('bar')));
    return f.length?`<div class="md-figs">${f.join('')}</div>`:''}
  if(m.mini.length&&A.fr&&!SEM.includes('mini'))f.push(fig(diagrama(id,'mini',m),`ESTAMPA MINI ABAIXO DO PONTO MAIS ALTO DO OMBRO: ${m.mini.map(r=>esc(r[0])+' '+String(r[1]).replace('.',',')+'CM').join(' · ')}`));
  if(m.ass.length&&A.fr&&!SEM.includes('fr'))f.push(fig(diagrama(id,'ass',m),`ASSINATURA BORDADO ABAIXO DO PONTO MAIS ALTO DO OMBRO: ${m.ass.map(r=>esc(r[0])+' '+String(r[1]).replace('.',',')+'CM').join(' · ')}`));
  if(A.co&&!SEM.includes('nuca'))f.push(fig(diagrama(id,'nuca',m),`ESTAMPA NUCA ${v(m.nuca)}CM ABAIXO DA COSTURA DA GOLA`+(SEM.includes('car')?'':` · CARIMBO INTERNO ${v(m.car)}CM (POR DENTRO)`)));
  if(A.fr&&!SEM.includes('bar'))f.push(fig(diagrama(id,'barra',m),m.bar===''?'ESTAMPA BARRA: —CM DA COSTURA LATERAL, —CM DA COSTURA DA BARRA':'SEREIA BARRA: 3,5CM DA COSTURA LATERAL, 3,5CM DA COSTURA DA BARRA, LADO ESQUERDO DE QUEM VESTE'));
  return f.length?`<div class="md-figs">${f.join('')}</div>`:''}
/* medidas de um artigo (antes ficavam na aba Medidas; agora ficam dentro do mockup) */
/* v131: 'Seguir as medidas de outro mockup' vale para TODOS os produtos (normais e diferenciados), como origem e como destino */
const ehDif=k=>!!(ARTX[k]&&ARTX[k].dif);
/* v146: máscara da gola em todo mockup; no produto diferenciado só se ele marcar Sim em "Usa a máscara da gola" */
function usaGola(k){const x=ARTX[k];return !(x&&x.dif)||!!x.golaDif}
const nomeMk=k=>(ARTX[k]&&ARTX[k].nome)||(ART[k]&&ART[k].nome)||k;
const mkAZ=l=>l.sort((a,b)=>nomeMk(a).localeCompare(nomeMk(b),'pt-BR')); /* v170: listas de mockups pelo nome, em ordem alfabética */
function segueSel(id){return `<label class="md-seg" style="display:block;margin:0 0 10px">Seguir as medidas de outro mockup<select data-seguir="${id}" style="font-size:16px;min-height:44px;width:100%"><option value="">Escolher mockup…</option>${mkAZ(Object.keys(ART).filter(k=>k!==id)).map(k=>`<option value="${esc(k)}">${esc(nomeMk(k))}${ehDif(k)?' (diferenciado)':''}</option>`).join('')}</select></label>`}
function posDif(id){const A=ART[id]||{},SEM=A.sem||[],pos=[];
  if(A.fr&&!SEM.includes('fr'))pos.push(['fr','FRENTE','EX.: 8CM ABAIXO DO CÓS, NO MEIO']);if(A.fr&&!SEM.includes('bar'))pos.push(['bar','BARRA','EX.: 3CM DA COSTURA DA BARRA, LADO ESQUERDO']);
  if(A.co&&!SEM.includes('nuca'))pos.push(['nuca','COSTAS','EX.: 5CM ABAIXO DO CÓS']);if(!SEM.includes('car'))pos.push(['car','CARIMBO','EX.: 2CM ABAIXO DO CÓS, POR DENTRO']);
  for(const v of A.novas||[])pos.push(['n:'+v.n,v.n,'EX.: 10CM ACIMA DA BARRA']);return pos}
/* copia as medidas de src para id (uma vez; depois ele ajusta). Retorna aviso extra ou '' */
function copiarMedidas(id,src){const a=medDe(id),s0=medDe(src),dD=ehDif(id),sD=ehDif(src);let o,aviso='';
  const fm=t=>String(t).replace('.',',');
  if(!dD&&!sD){o=JSON.parse(JSON.stringify(s0))}
  else if(dD&&sD){o=JSON.parse(JSON.stringify(a));o.locs={};const L=s0.locs||{};for(const [c] of posDif(id))if(L[c])o.locs[c]=L[c]}
  else if(dD){o=JSON.parse(JSON.stringify(a));o.locs={};const ref=String(s0.ref||'ABAIXO DA COSTURA DA GOLA').toUpperCase(),L={};
    if(s0.frG&&s0.frG.length)L.fr=s0.frG.map(r=>`${r[0]}: ${fm(r[1])}CM`).join(' | ')+' '+ref;else if(s0.fr!=null&&s0.fr!=='')L.fr=`${fm(s0.fr)}CM ${ref}`;
    if(s0.nuca!=null&&s0.nuca!=='')L.nuca=`${fm(s0.nuca)}CM ${ref}`;if(s0.car!=null&&s0.car!=='')L.car=`${fm(s0.car)}CM ${ref}`;if(s0.bar)L.bar=String(s0.bar).toUpperCase();
    for(const [c] of posDif(id))if(L[c])o.locs[c]=L[c];aviso=' (textos montados a partir das medidas)'}
  else{o=JSON.parse(JSON.stringify(a));const L=s0.locs||{},num=t=>{const m=String(t||'').match(/\d+(?:[.,]\d+)?/);return m?+m[0].replace(',','.'):null};
    for(const [c,f] of [['fr','fr'],['nuca','nuca'],['car','car']]){const v=num(L[c]);if(v!=null)o[f]=v}aviso=' (só os números de frente, nuca e carimbo)'}
  o.id=id;o.nome=a.nome;o.nota=a.nota||'';o.editado=1;MEDX[id]=o;gravar('medidas',MEDX);
  const t=(ARTX[src]||{}).tecido;if(t){const x=ARTX[id]=ARTX[id]||{};x.tecido=t;salvarArtx()}
  aplicarMed();return aviso}
function mdCorpo(id){const m0=MED0.find(x=>x.id===id)||medDe(id),m=medDe(id);
  if(ARTX[id]&&ARTX[id].dif){const A=ART[id]||{},SEM=A.sem||[],L=m.locs||{},pos=[];
    if(A.fr&&!SEM.includes('fr'))pos.push(['fr','FRENTE','EX.: 8CM ABAIXO DO CÓS, NO MEIO']);if(A.fr&&!SEM.includes('bar'))pos.push(['bar','BARRA','EX.: 3CM DA COSTURA DA BARRA, LADO ESQUERDO']);
    if(A.co&&!SEM.includes('nuca'))pos.push(['nuca','COSTAS','EX.: 5CM ABAIXO DO CÓS']);if(!SEM.includes('car'))pos.push(['car','CARIMBO','EX.: 2CM ABAIXO DO CÓS, POR DENTRO']);
    for(const v of A.novas||[])pos.push(['n:'+v.n,v.n,'EX.: 10CM ACIMA DA BARRA']);
    return `${segueSel(m0.id)}${figsMed(m0.id,m)}<div class="md-t">Onde fica cada estampa (vai assim para a ficha técnica)</div>
      ${pos.map(([c,n,ex])=>`<label class="md-loc">${esc(n)}<input type="text" data-md="${m0.id}|locs|${esc(c)}" value="${esc(L[c]||'')}" placeholder="${ex}"></label>`).join('')}
      <label style="margin-top:8px">Observações<textarea data-md="${m0.id}|nota" rows="2">${esc(m.nota)}</textarea></label>`}
  const num=v=>v==null?'':String(v).replace('.',',');
    const linhas=(campo,arr)=>arr.map((r,i)=>`<div class="md-l"><input type="text" data-md="${m0.id}|${campo}|${i}|0" value="${esc(r[0])}"><input type="text" inputmode="decimal" data-md="${m0.id}|${campo}|${i}|1" value="${num(r[1])}"></div>`).join('');
  const inf=m.g==='INFANTIL';
  return `<label class="md-seg" style="display:block;margin:0 0 10px">Este mockup é<select data-pub="${m0.id}" style="font-size:16px;min-height:44px;width:100%"><option value="ADULTO"${inf?'':' selected'}>Adulto</option><option value="INFANTIL"${inf?' selected':''}>Infantil</option></select></label>${segueSel(m0.id)}
    ${Object.keys(QD).map(q=>quadro(m0.id,m,q)).join('')}
    <label style="margin-top:8px">Observações<textarea data-md="${m0.id}|nota" rows="2">${esc(m.nota)}</textarea></label>`}
/* ---- um quadro por estampa (v139) ---- */
const QD={fr:{nome:'Frente',um:'fr',g:'frG',a:'arteG',sem:'fr',ref:'cm abaixo da costura da gola',fig:'fr'},
  mini:{nome:'Mini no peito',g:'mini',a:'arteGm',sem:'mini',ref:'cm abaixo do ponto mais alto do ombro',fig:'mini'},
  ass:{nome:'Bordado no peito',g:'ass',a:'arteAss',ref:'cm abaixo do ponto mais alto do ombro',fig:'ass'},
  nuca:{nome:'Costas (nuca)',um:'nuca',g:'nucaG',a:'arteNuca',sem:'nuca',ref:'cm abaixo da costura da gola',fig:'nuca'},
  car:{nome:'Carimbo interno',um:'car',g:'carG',a:'arteCar',sem:'car',ref:'cm abaixo da costura da gola',fig:''},
  bar:{nome:'Barra',um:'bar',g:'barG',a:'arteBar',sem:'bar',ref:'cm da costura lateral e da barra',fig:'barra'}};
const TAM_AD=['PP','P','M','G','2G','3G','4G'],TAM_IN=['1','2','4','6','8','10','12','14'];
const tamDe=r=>limpaG(r[0]).split('/').map(x=>x.trim()).filter(Boolean);
const mudaTam=(m,q)=>{const Q=QD[q],R=m[Q.g]||[];return Q.um?R.length>0:!(R.length===1&&limpaG(R[0][0])==='TODOS')};
const usaQ=(id,m,q)=>q==='ass'?!m.semAss:!((ART[id]&&ART[id].sem)||[]).includes(QD[q].sem);
function quadro(id,m,q){const Q=QD[q],A=ART[id];if(A&&!A.fr&&!['nuca','car'].includes(q))return '';if(A&&!A.co&&q==='nuca')return '';
  const usa=usaQ(id,m,q),muda=mudaTam(m,q),R=m[Q.g]||[],T=m.g==='INFANTIL'?TAM_IN:TAM_AD,d=(c,extra)=>`data-qd="${id}|${q}|${c}${extra!=null?'|'+extra:''}"`;
  const v=x=>vazio(x)?'':String(x).replace('.',',');
  const campo=(c,i,val,rot,ph)=>`<label style="flex:1;min-width:110px">${rot}<input type="text" inputmode="decimal" data-qv="${id}|${q}|${c}|${i}" value="${esc(v(val))}" placeholder="${ph}"></label>`;
  const opc=(t,on,c)=>`<button type="button" class="btn${on?'':' claro'}" aria-pressed="${on}" ${d(c)}>${t}</button>`;
  let corpo='';
  if(usa){corpo=`<div style="margin:8px 0 6px">A medida muda conforme o tamanho da peça?</div><div class="botoes">${opc('Não, é igual',!muda,'igual')}${opc('Sim, muda',muda,'muda')}</div>`;
    if(!muda)corpo+=`<div style="display:flex;gap:8px;margin-top:8px">${campo('um',0,Q.um?m[Q.um]:(R[0]||[])[1],Q.ref,q==='bar'?'3,5':'EX.: 11')}</div>`;
    else{const falta=T.filter(t=>!R.some(r=>tamDe(r).includes(t)&&!vazio(r[1])));
      corpo+=R.map((r,i)=>{const g=limpaG(r[0]),a=(m[Q.a]||[]).find(x=>limpaG(x[0])===g&&g);return `<div style="border-top:1px solid #e6e0d6;margin-top:10px;padding-top:8px">
        <div class="botoes" style="flex-wrap:wrap;gap:4px">${T.map(t=>`<button type="button" class="btn${tamDe(r).includes(t)?'':' claro'}" style="min-width:44px;padding:4px 8px" aria-pressed="${tamDe(r).includes(t)}" ${d('tam',i+'|'+t)}>${t}</button>`).join('')}</div>
        <div style="display:flex;gap:8px;align-items:flex-end;margin-top:6px;flex-wrap:wrap">${campo('cm',i,r[1],Q.ref,'EX.: 11')}${campo('larg',i,a?a[1]:'','largura da estampa em cm (opcional)','do cadastro da estampa')}<button type="button" class="btn perigo leve" title="Apagar este grupo" aria-label="Apagar este grupo" ${d('tira',i)}>×</button></div></div>`}).join('');
      corpo+=`<button type="button" class="btn claro" style="margin-top:8px" ${d('mais')}>+ Grupo de tamanhos</button>${falta.length?`<p class="aviso" style="margin:6px 0 0;color:#b00">Falta medida para: ${falta.join(', ')}</p>`:''}`}}
  let img='';if(usa&&Q.fig&&A){/* o desenho mostra os números do quadro, inclusive quando muda por tamanho */
    const todos=Q.um&&muda?{...m,[Q.um]:R.filter(r=>!vazio(r[1])).map(r=>v(r[1])).join(' / ')}:m,src=diagrama(id,Q.fig,todos);if(src)img=`<img src="${src}" alt="" style="width:110px;height:auto;border-radius:8px;align-self:flex-start">`}
  return `<div data-quadro="${q}" style="border:1px solid #e6e0d6;border-radius:12px;padding:12px;margin:0 0 10px;background:#fff;display:flex;gap:14px;flex-wrap:wrap">${img}<div style="flex:1;min-width:260px">
    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${Q.nome}</b><label class="check" style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" data-quso="${id}|${q}"${usa?' checked':''}> Este mockup usa</label></div>${corpo}</div></div>`}
function gravarMed(id,m){const f=document.activeElement,chave=f&&f.dataset&&['qd','qv','quso'].find(k=>f.dataset[k]!==undefined),val=chave&&f.dataset[chave];
  m.editado=1;MEDX[id]=m;gravar('medidas',MEDX);aplicarMed();atualizarTudo();redesenharMed(id);
  if(chave){const n=[...document.querySelectorAll(`#mk-lista [data-${chave}]`)].find(x=>x.dataset[chave]===val);if(n)n.focus({preventScroll:true})}} /* o teclado continua onde estava */
/* grupos e larguras andam juntos (a largura é achada pelo nome do grupo) */
function lerGrupos(m,q){const Q=QD[q],R=(m[Q.g]||[]).map(r=>[limpaG(r[0]),r[1]]),L=R.map(r=>{const a=(m[Q.a]||[]).find(x=>limpaG(x[0])===r[0]&&r[0]);return a?a[1]:''});return {R,L}}
function porGrupos(m,q,R,L){const Q=QD[q];m[Q.g]=R;m[Q.a]=R.map((r,i)=>[r[0],L[i]])}
$('#mk-lista').addEventListener('click',e=>{const b=e.target.closest('[data-qd]');if(!b)return;e.preventDefault();const[id,q,acao,i,t]=b.dataset.qd.split('|'),Q=QD[q],m=JSON.parse(JSON.stringify(medDe(id)));let{R,L}=lerGrupos(m,q);
  const muda=mudaTam(m,q);
  if(acao==='muda'){if(muda)return;const v=Q.um?m[Q.um]:(R[0]||[])[1];const g=m.guardaG&&m.guardaG[q+m.g];R=g?g.R:[['',v??'']];L=g?g.L:['']}
  else if(acao==='igual'){if(!muda)return;m.guardaG=m.guardaG||{};m.guardaG[q+m.g]={R,L};const v=(R.find(r=>!vazio(r[1]))||[])[1];
    if(Q.um){if(vazio(m[Q.um])&&v!==undefined)m[Q.um]=v;R=[];L=[]}else{R=[['TODOS',v??'']];L=['']}}
  else if(acao==='mais'){R.push(['','']);L.push('')}
  else if(acao==='tira'){R.splice(+i,1);L.splice(+i,1);if(!R.length){R=[['','']];L=['']}}
  else if(acao==='tam'){const T=m.g==='INFANTIL'?TAM_IN:TAM_AD,tem=tamDe(R[+i]).includes(t);
    R=R.map((r,k)=>{let v=tamDe(r).filter(x=>x!==t);if(k===+i&&!tem)v.push(t);return [T.filter(x=>v.includes(x)).join(' / '),r[1]]})}
  porGrupos(m,q,R,L);gravarMed(id,m)});
$('#mk-lista').addEventListener('change',e=>{const t=e.target;
  if(t.dataset.qv!==undefined){const[id,q,c,i]=t.dataset.qv.split('|'),Q=QD[q],m=JSON.parse(JSON.stringify(medDe(id))),n=t.value.trim().replace(',','.'),v=n===''||isNaN(+n)?'':+n;
    if(c==='um'){if(Q.um)m[Q.um]=v;else m[Q.g]=[['TODOS',v]]}else{const{R,L}=lerGrupos(m,q);if(c==='cm')R[+i][1]=v;else L[+i]=v;porGrupos(m,q,R,L)}
    gravarMed(id,m);toast('Medida salva');return}
  if(t.dataset.quso!==undefined){const[id,q]=t.dataset.quso.split('|'),Q=QD[q];
    if(q==='ass'){const m=JSON.parse(JSON.stringify(medDe(id)));if(t.checked)delete m.semAss;else m.semAss=1;gravarMed(id,m);return}
    const x=ARTX[id]=ARTX[id]||{},S=new Set((ART[id]&&ART[id].sem)||[]);if(t.checked)S.delete(Q.sem);else S.add(Q.sem);x.sem=[...S];x.semMini=1;if(!salvarArtx())return;aplicarArtx();aplicarMed();atualizarTudo();redesenharMed(id)}});
$('#mk-lista').addEventListener('change',e=>{const t=e.target;
  if(t.dataset.pub!==undefined){const id=t.dataset.pub;mudarPub(id,t.value);atualizarTudo();toast(t.value==='INFANTIL'?'Agora é infantil':'Agora é adulto');redesenharMed(id);return}
  if(t.dataset.seguir!==undefined){const id=t.dataset.seguir,src=t.value;if(!src||!ART[id])return;const av=copiarMedidas(id,src);
    toast('Medidas copiadas de '+nomeMk(src)+av+' — pode ajustar');redesenharMed(id);return}
  if(t.dataset.mktec!==undefined){const k=t.dataset.mktec,x=ARTX[k]=ARTX[k]||{};x.tecido=t.value.trim().toUpperCase();t.value=x.tecido;if(!x.tecido)delete x.tecido;if(!salvarArtx())return;atualizarTudo();toast('Tecido salvo');return}
  if(!t.dataset.md)return;const[id,campo,i,j]=t.dataset.md.split('|');const m=JSON.parse(JSON.stringify(medDe(id)));
  const v=t.value.trim().toUpperCase(),n=v.replace(',','.');
  if(campo==='locs'){m.locs=m.locs||{};m.locs[i]=v}else if(i!=null){m[campo][+i][+j]=+j?(n===''?'':+n):v}else m[campo]=campo==='nota'?v:(n===''?null:+n);
  if(campo==='frG'&&+j===0){m.arteG=m.arteG||[];if(m.arteG[+i])m.arteG[+i][0]=v;if(!v){m.frG.splice(+i,1);m.arteG.splice(+i,1)}}
  m.editado=1;MEDX[id]=m;gravar('medidas',MEDX);aplicarMed();toast('Medida salva — vale para as próximas peças');redesenharMed(id)});
$('#mk-lista').addEventListener('click',e=>{const b=e.target.closest('[data-mdv]');if(!b)return;const id=b.dataset.mdv;delete MEDX[id];gravar('medidas',MEDX);aplicarMed();redesenharMed(id)});
function redesenharMed(id){const c=[...document.querySelectorAll('[data-mkmedc]')].find(x=>x.dataset.mkmedc===id);if(c)c.innerHTML=mdCorpo(id)}

// ---------- mockups (artigos) ----------
function salvarArtx(){try{localStorage.setItem('al_artx',JSON.stringify(ARTX));gravar('x',0);return true}catch(e){console.error(e);toast(e&&e.name==='QuotaExceededError'?'Não há espaço neste aparelho para salvar esta foto':'Não foi possível salvar (erro: '+(e&&e.message||e)+')');return false}}
function listarMockups(){const q=semAcento($('#mk-busca').value||'').trim();
  const abertos=new Set([...document.querySelectorAll('#mk-lista details[open]')].map(d=>d.dataset.k));
  const resumo=(k,a)=>[a.fr?'FRENTE':'',a.co?'COSTAS':''].filter(Boolean).join(' + ')+(ehDif(k)?'':` · FRONTAL ${String(a.frontal).replace('.',',')} CM · NUCA ${String(a.nuca).replace('.',',')} CM`)+(a.largMax?` · MÁX. ${String(a.largMax).replace('.',',')} CM`:'');
  let h=Object.entries(ART).filter(([k,a])=>!q||semAcento(a.nome).includes(q));
  h=ordenar(h,'mk-ord',{az:([k,a])=>a.nome,novo:([k])=>(ARTX[k]&&ARTX[k].mod)||+((/^art(\d+)/.exec(k)||[])[1]||0)}).map(([k,a])=>`<details class="mk-art" data-k="${esc(k)}"${abertos.has(k)?' open':''}><summary><img class="mk-mini" data-mkmini="${esc(k)}" alt=""><div><b>${esc(a.nome)}${ehDif(k)?' <span class="mk-dif">DIFERENCIADO</span>':''}</b><small>${resumo(k,a)}</small></div></summary><div class="mk-corpo"></div></details>`).join('');
  {const tem=new Set(Object.values(ART).map(a=>{const m=achadoDe(a.nome);return m&&m.id}));const so=MED0.filter(m0=>!ART[m0.id]&&!tem.has(m0.id)&&!(ARTX[m0.id]&&ARTX[m0.id].apagado)).filter(m0=>!q||semAcento(medDe(m0.id).nome+' '+m0.g).includes(q));
    if(so.length)h+=`<div class="md-g" style="margin-top:28px">SEM FOTO AINDA — SÓ MEDIDAS</div>`+so.map(m0=>`<details class="mk-art" data-k="${esc(m0.id)}" data-so="1"${abertos.has(m0.id)?' open':''}><summary><span class="mk-mini mk-vazio">SEM<br>FOTO</span><div><b>${esc(medDe(m0.id).nome)}</b><small>${esc(m0.g||'')}</small></div></summary><div class="mk-corpo"></div></details>`).join('')}
  $('#mk-lista').innerHTML=h||'<div class="vazio">Nenhum artigo encontrado.</div>';if(rascCard)$('#mk-lista').prepend(rascCard);
  $$('#mk-lista details[open]').forEach(abrirMk);miniNaTela()}
/* foto pequena de cada artigo: só desenha quando aparece na tela, e guarda */
const miniCache={};let miniObs=null;
function miniDesenhar(i){const k=i.dataset.mkmini,im=IMG[`${k}-frente-peca`]||IMG[`${k}-costas-peca`];if(!im||!ART[k]){i.replaceWith(Object.assign(document.createElement('span'),{className:'mk-mini mk-vazio',innerHTML:'SEM<br>FOTO'}));return}
  if(!miniCache[k]){const a=ART[k],l=IMG[`${k}-frente-peca`]?'frente':'costas',q={...novaPeca(),artigo:k,ting:'BRANCO',fr:{est:'',pos:'frontal',cor:'BRANCO',dist:a.frontal},co:{est:'',pos:'nuca',cor:'BRANCO',dist:a.nuca},barra:'',carimbo:''};
    try{miniCache[k]=desenhar(q,l,Math.min(1,160/(im.height||160))).toDataURL()}catch(e){console.error(e);return}}i.src=miniCache[k]}
function miniNaTela(){const L=$$('#mk-lista img[data-mkmini]');if(!('IntersectionObserver' in window)){L.forEach(miniDesenhar);return}
  miniObs=miniObs||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){miniObs.unobserve(e.target);setTimeout(()=>miniDesenhar(e.target),0)}}),{rootMargin:'300px 0px'});L.forEach(i=>miniObs.observe(i))}
/* v101: notas de costura do mockup, uma caixa por nota (antes era uma caixa só, uma nota por linha) */
function notasMk(k,txt,trava){const l=String(txt||'').split('\n').filter(t=>t.trim()),d=trava?' disabled':'';
  return `<div class="mk-notas" data-mknotas="${esc(k)}">${l.map((t,i)=>`<div class="mk-nota"><input type="text" data-mknota="${esc(k)}" value="${esc(t)}"${d}>${trava?'':`<button type="button" class="btn perigo leve" data-mknotax="${esc(k)}" data-i="${i}" title="Apagar esta nota">×</button>`}</div>`).join('')||'<p class="aviso" style="margin:0">Nenhuma nota.</p>'}
    ${trava?'':`<button type="button" class="btn claro b-costura" data-mknotamais="${esc(k)}">+ Nota de costura</button>`}</div>`}
function guardarNotasMk(k,box){const x=ARTX[k]=ARTX[k]||{};x.costura=[...box.querySelectorAll('[data-mknota]')].map(i=>i.value.trim().toUpperCase()).filter(Boolean).join('\n')||' '; /* ' ' = sem nenhuma nota (vazio voltaria para as notas de fábrica) */
  if(!salvarArtx())return false;aplicarArtx();atualizarTudo();return true}
$('#mk-lista').addEventListener('click',e=>{const t=e.target.closest('[data-mknotax],[data-mknotamais]');if(!t)return;e.preventDefault();
  const k=t.dataset.mknotax||t.dataset.mknotamais,box=t.closest('[data-mknotas]');
  if(t.dataset.mknotamais){const n=document.createElement('div');n.className='mk-nota';n.innerHTML=`<input type="text" data-mknota="${esc(k)}" placeholder="EX.: BAINHA 2CM"><button type="button" class="btn perigo leve" data-mknotax="${esc(k)}" title="Apagar esta nota">×</button>`;
    const vz=box.querySelector('p.aviso');if(vz)vz.remove();t.before(n);n.querySelector('input').focus();return}
  t.closest('.mk-nota').remove();if(guardarNotasMk(k,box))toast('Nota apagada')});
/* o conteúdo de cada artigo só é montado quando abre (deixa a lista leve) */
function abrirMk(d){if(d.classList.contains('mk-rasc'))return;const k=d.dataset.k,c=d.querySelector('.mk-corpo');if(!c)return;
  if(d.dataset.so){c.innerHTML=`<div class="mk-sec">MEDIDAS DE CADA ESTAMPA</div><div data-mkmedc="${esc(k)}">${mdCorpo(k)}</div>`;travarForm(c,!podeMudar('medidas',k));return}
  const a=ART[k],dif=!!(ARTX[k]&&ARTX[k].dif),comMed=!dif&&!(ARTX[k]&&ARTX[k].semMed),costPad=!!(ARTX[k]&&ARTX[k].costPad);
  const q={...novaPeca(),artigo:k,ting:'BRANCO',fr:{est:'',pos:'frontal',cor:'BRANCO',dist:a.frontal},co:{est:'',pos:'nuca',cor:'BRANCO',dist:a.nuca},barra:'',carimbo:''};
  const foto=l=>{const im=IMG[`${k}-${l}-peca`];if(!im)return '';const cv=desenhar(q,l,Math.min(1,400/(im.width||400)));return `<figure><img src="${cv.toDataURL()}" width="${cv.width}" height="${cv.height}" alt="">${l.toUpperCase()}</figure>`};
  const fotos=foto('frente')+foto('costas');
  const tecs=[...new Set(Object.values(ARTX).map(x=>x&&x.tecido).filter(Boolean))].sort();
  c.innerHTML=`<label class="md-tec" style="display:block;margin:0 0 10px">Tecido<input type="text" data-mktec="${esc(k)}" value="${esc((ARTX[k]&&ARTX[k].tecido)||'')}" list="mk-tecidos" placeholder="EX.: MALHA PENTEADA 30.1 · vai para a ficha" style="font-size:16px;min-height:44px;width:100%"><datalist id="mk-tecidos">${tecs.map(t=>`<option value="${esc(t)}">`).join('')}</datalist></label>
    <div class="mk-sec">FOTOS</div><div class="mk-fotos">${fotos||'<span class="aviso">Sem foto ainda</span>'}</div>
    <div class="botoes" style="margin-top:8px"><button type="button" class="btn claro" data-art="${esc(k)}">Trocar foto ou nome</button>${fotos?`<button type="button" class="btn claro" data-loc="${esc(k)}">Ajustar onde ficam as estampas</button>`:''}</div>
    <div class="mk-sec mk-sec-l"><span>NOTAS DE COSTURA <small class="mk-pad">(PADRÃO DA CAMISETA UNISSEX)</small></span><label class="check mk-usa"${k==='camiseta-unissex'?' title="As notas deste artigo são o padrão"':''}><input type="checkbox" data-mkcpad="${esc(k)}"${costPad||k==='camiseta-unissex'?' checked':''}${k==='camiseta-unissex'?' disabled':''}> Usar notas de costura padrão</label></div>${notasMk(k,a.costura||'',costPad)}
    ${dif?`<div class="mk-sec">MEDIDAS DE CADA ESTAMPA</div><p class="aviso" style="margin:0 0 6px">${Object.values(medDe(k).locs||{}).some(v=>v)?'Escreva onde fica cada estampa: o texto vai igual para a ficha técnica.':'Ainda em branco: preencha quando tiver as medidas deste produto.'}</p><div data-mkmedc="${esc(k)}">${mdCorpo(k)}</div>`:`<div class="mk-sec mk-sec-l"><span>MEDIDAS DE CADA ESTAMPA</span><label class="check mk-usa"><input type="checkbox" data-mkusa="${esc(k)}"${comMed?' checked':''}> Usar medidas padrão de estampa</label></div>
    <div data-mkmedw="${esc(k)}"${comMed?'':' hidden'}><div data-mkmedc="${esc(k)}">${comMed?mdCorpo(k):''}</div></div>`}`;travarForm(c,!podeMudar('artx',k)||!podeMudar('medidas',k))}
$('#mk-lista').addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.mk-art')&&d.open)abrirMk(d)},true);
$('#mk-busca').addEventListener('input',listarMockups);
/* notas de costura e "usar medidas padrão" mudam direto aqui */
$('#mk-lista').addEventListener('change',e=>{const t=e.target;
  if(t.dataset.mknota){const k=t.dataset.mknota;t.value=t.value.toUpperCase();if(guardarNotasMk(k,t.closest('[data-mknotas]')))toast('Notas de costura salvas');return}
  if(t.dataset.mkcost){const k=t.dataset.mkcost,x=ARTX[k]=ARTX[k]||{};x.costura=t.value.toUpperCase();t.value=x.costura;if(!salvarArtx())return;aplicarArtx();atualizarTudo();toast('Notas de costura salvas');return}
  if(t.dataset.mkcpad){const k=t.dataset.mkcpad,x=ARTX[k]=ARTX[k]||{};if(t.checked)x.costPad=1;else{delete x.costPad;if(!String(x.costura||'').trim())x.costura=(ART['camiseta-unissex']&&ART['camiseta-unissex'].costura)||''}if(!salvarArtx())return;aplicarArtx();atualizarTudo();const d=t.closest('details');if(d)abrirMk(d);toast(t.checked?'Este artigo segue as notas da CAMISETA UNISSEX':'Notas próprias deste artigo');return}
  if(t.dataset.mkusa){const k=t.dataset.mkusa;usarMed(k,t.checked);const w=[...document.querySelectorAll('[data-mkmedw]')].find(x=>x.dataset.mkmedw===k);if(w)w.hidden=!t.checked;redesenharMed(k);return}});
/* ligar/desligar as medidas padrão de um mockup; desligar não apaga as medidas guardadas */
const achadoDe=nome=>{const id=modeloDe(nome),m0=id&&MED0.find(m=>m.id===id);if(m0)return m0;const nn=semAcento(nome||'').replace(/[^a-z0-9 ]/g,'');return MED0.filter(m=>semAcento(m.nome).replace(/[^a-z0-9 ]/g,'').split(' ').filter(w=>w.length>2).every(w=>nn.includes(w))).sort((a,b)=>b.nome.length-a.nome.length)[0]};
function usarMed(k,comMed){const x=ARTX[k]=ARTX[k]||{};if(comMed)delete x.semMed;else x.semMed=1;salvarArtx();let falta=false;
  if(comMed&&!MEDX[k]&&!MED0.some(m=>m.id===k)){MEDX[k]={...medDe(k),nome:x.nome||(ART[k]&&ART[k].nome)||''};gravar('medidas',MEDX)}
  aplicarMed();atualizarTudo();return falta}
let artAberto=null,artImgs={};
/* conferir as linhas do mockup (ombro, gola, peito, barra): o site acha sozinho e ele corrige arrastando */
let LIN_G=null,LIN_M=false;
const LIN_COR={ombro:'#1f6fd1',gola:'#d12f2f',lado:'#1f9d55',barra:'#d17a00'},LIN_NOME={ombro:'OMBRO',gola:'GOLA',lado:'PEITO',barra:'BARRA'};
function linImg(l){const k=artAberto;return artImgs[l]||(k&&IMG[`${k}-${l}-peca`])||null}
function linPrep(){const fr=linImg('frente'),co=linImg('costas'),k=artAberto,a=ART[k]||{},x=ARTX[k]||{};LIN_M=false;
  if(!fr&&!co){$('#da-lin').hidden=true;LIN_G=null;return}
  const peito=x.peito||(a.fr&&a.esc?Math.round(2*(a.fr.lado-a.fr.cx)/a.esc*2)/2:50);$('#da-peito-cm').value=String(peito).replace('.',',');
  const cv=im=>{const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;c.getContext('2d').drawImage(im,0,0);return c};
  const nome=$('#da-nome').value||a.nome||'';LIN_G={};
  if(fr){LIN_G.frente=(!artImgs.frente&&a.fr&&a.fr.lado)?{...a.fr}:(()=>{const g=medirPNG(cv(fr),peito,ehSemManga(nome));return {cx:g.cx,gola:g.gola,ombro:g.ombro,lado:g.lado,barra:g.barra,ladoB:g.sem?g.ladoB:undefined}})();
    const f=LIN_G.frente;if(f.ombro==null)f.ombro=Math.max(0,f.gola-60);if(f.barra==null)f.barra=(fr.naturalHeight||fr.height)-5}
  if(co){LIN_G.costas=(!artImgs.costas&&a.co&&a.co.gola!=null)?{...a.co}:(()=>{const g=medirPNG(cv(co),peito);return {cx:g.cx,gola:g.gola}})()}
  $('#da-lin').hidden=true;$('#da-lin-fco').hidden=!co;linDesenhar()} /* as linhas saíram da tela: a localização agora se ajusta na aba Peça (retângulos); o site continua achando a peça sozinho */
function linDesenhar(){if(!LIN_G)return;for(const l of['frente','costas']){const im=linImg(l),c=$('#da-lin-'+l),G=LIN_G[l];if(!im||!G||!c)continue;
  const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height,larg=Math.min(LIN_G.costas&&l==='frente'||l==='costas'?220:300,(c.parentElement.parentElement.clientWidth||300)-10),esc=larg/W,dpr=devicePixelRatio||1;
  c.style.width=larg+'px';c.style.height=Math.round(H*esc)+'px';c.width=Math.round(larg*dpr);c.height=Math.round(H*esc*dpr);c._esc=esc;c._l=l;
  const x=c.getContext('2d');x.setTransform(dpr*esc,0,0,dpr*esc,0,0);x.clearRect(0,0,W,H);x.drawImage(im,0,0);
  const lw=2/esc,fs=11/esc;x.font=`600 ${fs}px Jost,sans-serif`;
  const hor=(y,cor,t,dir)=>{x.strokeStyle=cor;x.lineWidth=lw;x.setLineDash([]);x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();x.fillStyle=cor;const tw=x.measureText(t).width,x0=dir?W-tw-8/esc:0;x.fillRect(x0,y-fs*1.3,tw+8/esc,fs*1.3);x.fillStyle='#fff';x.fillText(t,x0+4/esc,y-fs*.3)}; /* etiqueta do OMBRO à direita, para não cobrir a da GOLA */
  if(l==='frente'){hor(G.ombro,LIN_COR.ombro,'OMBRO',1);hor(G.gola,LIN_COR.gola,'GOLA');hor(G.barra,LIN_COR.barra,'BARRA');
    const yp=Math.round(G.gola+(G.barra-G.gola)*.4);x.strokeStyle=LIN_COR.lado;x.lineWidth=lw;x.beginPath();x.moveTo(G.lado,G.gola);x.lineTo(G.lado,G.barra);x.moveTo(2*G.cx-G.lado,G.gola);x.lineTo(2*G.cx-G.lado,G.barra);x.stroke();
    x.setLineDash([6/esc,4/esc]);x.beginPath();x.moveTo(2*G.cx-G.lado,yp);x.lineTo(G.lado,yp);x.stroke();x.setLineDash([]);x.fillStyle=LIN_COR.lado;const t='PEITO',tw=x.measureText(t).width;x.fillRect(G.cx-tw/2-4/esc,yp-fs*1.3,tw+8/esc,fs*1.3);x.fillStyle='#fff';x.fillText(t,G.cx-tw/2,yp-fs*.3)}
  else hor(G.gola,LIN_COR.gola,'GOLA')}}
{let arr=null;const pos=(c,e)=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)/c._esc,(e.clientY-r.top)/c._esc]};
  const ini=e=>{const c=e.target;if(!c._l||!LIN_G||!LIN_G[c._l])return;const G=LIN_G[c._l],[px,py]=pos(c,e),tol=22/c._esc;let melhor=null,d0=tol;
    const ys=c._l==='frente'?['ombro','gola','barra']:['gola'];for(const k of ys){const d=Math.abs(py-G[k]);if(d<d0){d0=d;melhor=k}}
    if(c._l==='frente'){const d=Math.min(Math.abs(px-G.lado),Math.abs(px-(2*G.cx-G.lado)));if(d<tol&&d<=d0){melhor='lado'}}
    if(!melhor)return;arr={c,k:melhor};c.setPointerCapture(e.pointerId);e.preventDefault()};
  const mov=e=>{if(!arr)return;const {c,k}=arr,G=LIN_G[c._l],[px,py]=pos(c,e),im=linImg(c._l),W=im.naturalWidth||im.width,H=im.naturalHeight||im.height;
    if(k==='lado'){let v=px<G.cx?2*G.cx-px:px;G.lado=Math.round(Math.max(G.cx+5,Math.min(W-1,v)))}else G[k]=Math.round(Math.max(0,Math.min(H-1,py)));LIN_M=true;linDesenhar()};
  const fim=()=>{arr=null};
  for(const l of['frente','costas']){const c=$('#da-lin-'+l);c.addEventListener('pointerdown',ini);c.addEventListener('pointermove',mov);c.addEventListener('pointerup',fim);c.addEventListener('pointercancel',fim)}}
$('#da-peito-cm').addEventListener('input',()=>{LIN_M=true});
/* ---------- onde ficam as estampas (aba Peça): retângulos sobre o mockup + grade de 1 cm ----------
   FRONTAL = estampa de 26 cm (define a escala); MINI, CARIMBO, SEREIA (barra) e NUCA só mudam de lugar.
   Ao guardar, vira a "forma" do artigo (gola, ombro, lateral, barra) e vale para todas as peças, ficha e mapa (só o desenho). */
let LOC=null;
/* "Onde ficam as estampas": muda SÓ o lugar (desde v85 o tamanho muda só na barrinha da Peça; só a abertura da gola tem quadradinho de tamanho); dá para tirar/pôr
   cada estampa no artigo e criar posições novas; a grade (1 cm) começa no meio e no topo da peça; a escala vem da
   largura da peça em cm. Vale para todos os artigos. */
const LOC_FR=26,LOC_NOME={gola:'ABERTURA DA GOLA (CARIMBO)',fr:'FRENTE',mini:'FRENTE · MINI',car:'CARIMBO',bar:'BARRA',nuca:'COSTAS'},LOC_GRUPO={fr:'fr',mini:'mini',car:'car',bar:'bar',nuca:'nuca'};
/* abertura da gola: o carimbo interno só aparece dentro dela (máscara). Ele pode ajustar em "Onde ficam as estampas". */
/* CARTELA DE LOCALIZAÇÃO (Canva "FICHA DE LOCALIZAÇÃO - SANTACOSTA", medida em 03/12 nas fotos da cartela em alta).
   Para cada modelo: onde fica cada estampa, relativo à peça. u = do meio da peça até a lateral (1 = lateral, medida a 60% da altura);
   v = do topo da peça (0) até a barra no meio (1). fr = [meio, topo, largura]; mini = [meio, meio, largura]; bar = [canto direito, fundo, largura];
   nuca = [meio, topo, largura] e car (carimbo interno) = [meio, topo]: o topo deles é medido a partir da costura da gola no meio da peça
   (primeira linha da peça no meio), não do topo da peça. Camiseta unissex sem frontal (ele prefere a de antes). Só é usada quando ele toca em "Usar posições da cartela" (nada muda sozinho ao abrir o site). */
const CART_LOC={"CAMISETA UNISSEX":{"bar":[0.821,0.924,0.101],"mini":[0.554,0.32,0.099],"nuca":[0,0.039,0.539],"car":[0,0.032]},"CAMISETA MANGA LONGA":{"fr":[0,0.22,0.782],"bar":[0.484,0.947,0.085],"mini":[0.306,0.335,0.094],"nuca":[0,0.054,0.508]},"BABY LOOK ANTIGA":{"fr":[0,0.248,1.401],"bar":[0.994,0.941,0.122],"mini":[0.668,0.315,0.121],"nuca":[0,0.033,0.589],"car":[0,0.031]},"BABY LOOK RETA":{"fr":[0,0.268,1.163],"bar":[0.872,0.888,0.11],"mini":[0.583,0.399,0.124],"nuca":[0,0.053,0.533],"car":[0,0.068]},"CROPPED COM MANGA":{"fr":[0,0.382,0.854],"bar":[0.69,0.942,0.076],"mini":[0.469,0.522,0.077],"nuca":[0,0.06,0.31],"car":[0,0.058]},"CROPPED NADADOR":{"fr":[0,0.403,1.175],"bar":[0.924,0.936,0.108],"mini":[0.591,0.461,0.109],"nuca":[0,0.032,0.4],"car":[0,0.008]},"CROPPED REGATA RIBANA":{"bar":[0.903,0.938,null]},"REGATA MACHÃO":{"fr":[0,0.238,1.05],"bar":[0.875,0.958,0.112],"mini":[0.347,0.309,0.146],"nuca":[0,0.048,0.45],"car":[0,0.038]},"REGATA COM FRISO":{"fr":[0,0.255,0.997],"bar":[0.97,0.957,0.096],"mini":[0.467,0.35,0.097],"nuca":[0,0.037,0.4],"car":[0,0.033]},"REGATA RIBANA":{"bar":[1.033,0.957,null],"car":[0,0.013]},"VESTIDO COM MANGA":{"fr":[0,0.241,1.292],"bar":[0.846,0.896,0.154],"mini":[0.693,0.297,0.156],"nuca":[0,0.032,0.642],"car":[0,0.03]},"VESTIDO NADADOR":{"fr":[0,0.263,1.202],"bar":[0.794,0.828,0.129],"mini":[0.652,0.32,0.125],"nuca":[0,0.021,0.661],"car":[0,0.012]},"VESTIDO ALÇA FIO":{"mini":[0.425,0.245,0.137],"nuca":[0,0.021,null],"car":[0,0.012]},"BODY BABY":{"fr":[0,0.178,1.025],"bar":[1.022,0.902,0.129],"mini":[0.442,0.296,0.151],"nuca":[0,0.052,0.712]},"CAMISETA INFANTIL":{"fr":[0,0.236,1.251],"bar":[0.822,0.924,0.102],"mini":[0.562,0.32,0.102],"nuca":[0,0.04,0.535],"car":[0,0.032]},"MANGA LONGA INFANTIL":{"fr":[0,0.22,0.785],"bar":[0.485,0.948,0.09],"mini":[0.306,0.335,0.094],"nuca":[0,0.052,0.51]},"VESTIDO INFANTIL COM MANGA":{"fr":[0,0.242,1.296],"bar":[0.847,0.895,0.153],"mini":[0.692,0.298,0.15],"nuca":[0,0.032,0.642],"car":[0,0.029]}};
function marcosPeca(im){const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height;if(!W||!H)return null;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0);
  const d=x.getImageData(0,0,W,H).data,op=(i,j)=>d[(j*W+i)*4+3]>128;let top=-1,bot=-1;
  for(let j=0;j<H&&top<0;j++)for(let i=0;i<W;i++)if(op(i,j)){top=j;break}
  for(let j=H-1;j>=0&&bot<0;j--)for(let i=0;i<W;i++)if(op(i,j)){bot=j;break}
  if(top<0||bot<=top)return null;const yy=Math.round(top+.6*(bot-top));let a=-1,b=-1;for(let i=0;i<W;i++)if(op(i,yy)){if(a<0)a=i;b=i}
  if(a<0)return null;const cx=(a+b)/2,hw=Math.max(1,(b-a)/2),i0=Math.round(cx-hw*.5),i1=Math.round(cx+hw*.5);let barra=bot;
  for(let j=bot;j>top;j--){let ok=false;for(let i=i0;i<=i1;i++)if(op(i,j)){ok=true;break}if(ok){barra=j;break}}
  let gm=top;const g0=Math.round(cx-hw*.04),g1=Math.round(cx+hw*.04);for(let j=top;j<bot;j++){let ok=false;for(let i=g0;i<=g1;i++)if(op(i,j)){ok=true;break}if(ok){gm=j;break}}
  return {cx,hw,top,barra,gm}}
/* põe os quadros do "Onde ficam as estampas" (LOC) no lugar da cartela; devolve quantos quadros mudaram */
function locCartela(nome){const C=CART_LOC[nome];if(!LOC||!C)return 0;const k=LOC.k,A=ART[k];if(!A)return 0;const ref={};
  const semAnt=A.sem,tamAnt=A.tam;A.sem=null;A.tam=null;
  try{const q={...novaPeca(),artigo:k,ting:'BRANCO',fr:{est:refEst('fr'),pos:'frontal',cor:'BRANCO',dist:A.frontal},co:{est:refEst('co'),pos:'nuca',cor:'BRANCO',dist:A.nuca},barra:refEst('barra'),carimbo:'',extras:[]};
    if(LOC.temF){for(const z of posicoes(q,'frente'))ref[z.papel]=z.w;const zm=posicoes({...q,fr:{est:refEst('barra'),pos:'mini',cor:'BRANCO',dist:A.mini[0]}},'frente').find(z=>z.papel==='frente');if(zm)ref.mini=zm.w}
    if(LOC.temC)for(const z of posicoes(q,'costas'))ref[z.papel]=z.w}finally{A.sem=semAnt;A.tam=tamAnt}
  const M={};for(const l of['frente','costas']){const im=IMG[`${k}-${l}-peca`];if(im&&(l==='frente'?LOC.temF:LOC.temC))M[l]=marcosPeca(im)}
  let n=0;const por=(nb,l,c,papel)=>{const b=LOC.b[nb],m=M[l];if(!b||!m||!c)return;const H=m.barra-m.top;if(!(H>10))return;
    b.x=Math.round(m.cx+c[0]*m.hw);b.y=Math.round((nb==='nuca'||nb==='car'?m.gm:m.top)+c[1]*H);const w=ref[papel];
    if(c.length>2&&c[2]>0&&w>0){const f=c[2]*m.hw/w;if(f>.2&&f<5){b.w=b.w0*f;b.h=b.h0*f}}n++};
  por('fr','frente',C.fr,'frente');por('mini','frente',C.mini,'mini');por('bar','frente',C.bar,'barra');por('nuca','costas',C.nuca,'costas');por('car','frente',C.car,'carimbo');
  /* carimbo interno: se a abertura da gola (máscara) esconde o carimbo inteiro (ex.: cropped), a abertura desce até o fim do carimbo (ele ajusta no quadro azul) */
  {const c=LOC.b.car,g=LOC.b.gola,m=M.frente,e=LOC.esc;if(C.car&&c&&g&&m){const cb=c.y+c.h*e,gb=g.y+g.h*e;if(gb<=c.y+2){g.x=c.x;g.y=Math.min(g.y,m.gm);g.h=Math.max(.5,(cb-g.y)/e);g.w=Math.max(g.w,c.w*1.4)}}}
  if(n){LOC.cartela=nome;{const A0=ART[LOC.k];LOC.dFr=A0.frontal;LOC.dMini=(A0.mini||[])[0];LOC.dNuca=A0.nuca;LOC.dBar=0}}return n}
/* v132: 'Seguir as posições de outro mockup' (Onde ficam as estampas): cada quadro vai para o mesmo lugar RELATIVO à peça (largura e altura da peça), em qualquer produto
   (normal, infantil, diferenciado), como origem e destino. Só muda a tela aberta; vale quando ele clicar em Guardar. Retorna quantos quadros mudaram (-1 = origem sem foto). */
function locSeguir(src){if(!LOC||!ART[src]||src===LOC.k)return 0;const S=locIni(src);if(!S)return -1;
  const mar=(k,l)=>{const im=IMG[`${k}-${l}-peca`];return im?marcosPeca(im):null},M0={},M={};for(const l of['frente','costas']){M0[l]=mar(src,l);M[l]=mar(LOC.k,l)}
  const cp=(sb,db)=>{const m0=M0[sb.l],m=M[db.l];if(!m0||!m||!sb||!db)return false;const H0=m0.barra-m0.top,H=m.barra-m.top;if(!(H0>10&&H>10))return false;
    const gm=/^(nuca|car)$/.test(db._n||'')?[m0.gm,m.gm]:[m0.top,m.top];
    db.x=Math.round(m.cx+(sb.x-m0.cx)/m0.hw*m.hw);db.y=Math.round(gm[1]+(sb.y-gm[0])/H0*H);
    const w=sb.w*S.esc/m0.hw*m.hw/LOC.esc;if(w>0&&sb.w>0){const f=w/(db.w0||db.w);db.w=db.w0?db.w0*f:w;db.h=db.h0?db.h0*f:db.h*(w/db.w)}return true};
  let n=0;for(const nb of['fr','mini','bar','nuca','car']){const sb=S.b[nb],db=LOC.b[nb];if(sb&&db){db._n=nb;if(cp(sb,db))n++;delete db._n}}
  if(n){const A0=ART[LOC.k];LOC.dFr=A0.frontal;LOC.dMini=(A0.mini||[])[0];LOC.dNuca=A0.nuca;LOC.dBar=0} /* v168: posições copiadas de outro mockup valem com as distâncias padrão do artigo */
  for(const nb of Object.keys(S.b).filter(k=>/^n\d/.test(k))){const sb=S.b[nb];if(sb.l==='frente'?!LOC.temF:!LOC.temC)continue;
    let dn=Object.keys(LOC.b).find(k=>/^n\d/.test(k)&&LOC.b[k].nome===sb.nome);
    if(!dn){let i=0;while(LOC.b['n'+i])i++;dn='n'+i;LOC.b[dn]={l:sb.l,x:0,y:0,w:sb.w,h:sb.h,a:'centro',nome:sb.nome,livre:1,dentro:sb.dentro?1:0}}
    if(cp(sb,LOC.b[dn])){n++;if(S.rot[nb])LOC.rot[dn]=S.rot[nb]}}
  for(const nb of['fr','mini','bar','nuca','car'])if(S.rot[nb]!=null&&LOC.b[nb])LOC.rot[nb]=S.rot[nb];
  return n}
const CART_CH=['geoFr','geoCo','miniDx','tam','esc','peito','carCos','carX','golaM'];
function cartelaAntes(k){const x=ARTX[k]=ARTX[k]||{};if(!x.antesCartela){const a={};for(const c of CART_CH)a[c]=x[c]==null?null:JSON.parse(JSON.stringify(x[c]));x.antesCartela=a}}
function cartelaDesfazer(k){const x=ARTX[k];if(!x||!x.antesCartela)return false;for(const c of CART_CH){const v=x.antesCartela[c];if(v==null)delete x[c];else x[c]=v}delete x.antesCartela;delete x.cartela;
  if(ART0[k])ART[k]=JSON.parse(JSON.stringify(ART0[k]));return true}
/* v146: máscara da abertura da gola para TODO mockup. Mockup criado por ele com foto em que aparece o lado de dentro da gola:
   a gola lida fica quase no topo da peça e a máscara sai finíssima (o carimbo some). Só nesse caso (mockup criado, sem máscara guardada,
   gola lida a menos de 8% da altura) a máscara usa a proporção das camisetas de base (14,5% da altura). Mockups de base e máscara guardada não mudam. */
function golaPadrao(A,k){let g=A.fr.gola-A.fr.ombro;if(k&&!ART0[k]){const H=(A.fr.barra||0)-A.fr.ombro;if(H>50&&g<H*.08)g=H*.145}
  return {cx:A.fr.cx,cy:A.fr.ombro+g*.15,rx:Math.max(6*A.esc,Math.min(9*A.esc,(A.fr.lado-A.fr.cx)*.34)),ry:(A.fr.ombro+g-.6*A.esc)-(A.fr.ombro+g*.15)}}
function locIni(k){const A=ART[k];if(!A)return null;const temF=!!(A.fr&&IMG[`${k}-frente-peca`]),temC=!!(A.co&&IMG[`${k}-costas-peca`]);if(!temF&&!temC)return null;
  const e=A.esc,aj=(A.ajY||0)*e,T=A.tam||{},S={k,esc:e,b:{},sem:new Set(A.sem||[]),rot:{...(A.rot||{})},topo:{},meio:{},largPx:0,sel:null,temF,temC};
  const semAnt=A.sem,tamAnt=A.tam;A.sem=null;A.tam=null;
  /* v168: com uma peça deste artigo aberta, os quadros aparecem na altura em que estão na Peça (a distância dela); ao Guardar, a referência é tirada com essa mesma distância, então abrir e guardar sem arrastar não muda nada */
  const Pa=(typeof P!=='undefined'&&P&&P.artigo===k)?P:null,ehMiniP=Pa&&String(Pa.fr&&Pa.fr.pos).startsWith('mini');
  S.dFr=Pa&&!ehMiniP&&Pa.fr&&Pa.fr.dist!==''&&Pa.fr.dist!=null?+Pa.fr.dist||0:A.frontal;S.dMini=ehMiniP&&+Pa.fr.dist?+Pa.fr.dist:(A.mini||[])[0];
  S.dNuca=Pa&&Pa.co&&Pa.co.dist!==''&&Pa.co.dist!=null?+Pa.co.dist||0:A.nuca;S.dBar=Pa?+Pa.barraDy||0:0;
  try{const q={...novaPeca(),artigo:k,ting:'BRANCO',fr:{est:'',pos:'frontal',cor:'BRANCO',dist:S.dFr},co:{est:refEst('co'),pos:'nuca',cor:'BRANCO',dist:S.dNuca},barraDy:S.dBar,barra:refEst('barra'),carimbo:refEst('carimbo'),extras:[]};
    if(temF){S.b.fr={l:'frente',x:A.fr.cx,y:A.fr.gola+S.dFr*e+aj,w:LOC_FR,h:12,a:'topo'};
      S.b.mini={l:'frente',x:A.fr.cx+(A.miniDx!=null?A.miniDx:miniLado(A)*e),y:A.fr.ombro+S.dMini*e+aj,w:8,h:8,a:'centro'};
      const fe=posicoes(q,'frente'),c=fe.find(z=>z.papel==='carimbo'),b=fe.find(z=>z.papel==='barra');
      if(c)S.b.car={l:'frente',x:c.x+c.w/2,y:c.y,w:c.w/e,h:c.h/e,a:'topo'};
      if(b)S.b.bar={l:'frente',x:b.x+b.w,y:b.y+b.h,w:Math.max(2,b.w/e),h:Math.max(2,b.h/e),a:'barra'}}
    if(temF&&usaGola(k)){const G=A.golaM||golaPadrao(A,k);S.b.gola={l:'frente',x:G.cx,y:G.cy,w:2*G.rx/e,h:Math.max(.5,G.ry/e),a:'topo',livre:1,mascara:1}}
    if(temC){const z=posicoes(q,'costas').find(z=>z.papel==='costas');S.b.nuca={l:'costas',x:z?z.x+z.w/2:A.co.cx,y:z?z.y:A.co.gola+S.dNuca*e,w:z?z.w/e:8,h:z?z.h/e:2,a:'topo'}}
    /* v87: no Ajustar aparece a estampa de verdade, no tamanho da peça aberta (se for deste artigo) ou no padrão; não muda nada guardado */
    try{const P0=(typeof P!=='undefined'&&P&&P.artigo===k)?P:null,qr=P0?{...P0,extras:[]}:{...q,fr:{...q.fr,est:refEst('fr')}};
      const ach=(qq,l,pp)=>posicoes(qq,l).find(z=>z.papel===pp),pr=(n,z)=>{if(z&&S.b[n]){S.b[n].rw=z.w;S.b[n].rh=z.h;S.b[n].chave=z.chave}};
      if(temF){const ehMini=String(qr.fr.pos).startsWith('mini')&&qr.fr.est; /* a estampa da peça aberta vai no lugar dela; o outro lugar mostra a estampa padrão (frente: BRAVA; mini: sereia) */
        pr('fr',ach({...qr,fr:{...qr.fr,est:!ehMini&&qr.fr.est||refEst('fr'),pos:'frontal'}},'frente','frente'));pr('mini',ach({...qr,fr:{...qr.fr,est:ehMini?qr.fr.est:(padEst('barra')||refEst('fr')),pos:'mini',larg:ehMini?qr.fr.larg:'',vz:ehMini?qr.fr.vz:1}},'frente','frente'));
        pr('bar',ach({...qr,barra:qr.barra||refEst('barra')},'frente','barra'));pr('car',ach({...qr,carimbo:qr.carimbo||q.carimbo},'frente','carimbo'))}
      if(temC)pr('nuca',ach({...qr,co:{...qr.co,est:qr.co.est||q.co.est,pos:'nuca'}},'costas','costas'))}catch(e){console.error(e)}
  }finally{A.sem=semAnt;A.tam=tamAnt}
  for(const n in S.b){const b=S.b[n],f=T[n]||1;b.w0=b.w;b.h0=b.h;b.w*=f;b.h*=f;if(b.rw){b.rw*=f;b.rh*=f}} /* v168: a estampa aparece do mesmo tamanho que na Peça (antes ficava sem o ajuste de tamanho do artigo) */
  if(S.b.gola){const g=S.b.gola;delete S.b.gola;S.b={gola:g,...S.b}} /* a gola fica por baixo: tocar no carimbo pega o carimbo */
  (A.novas||[]).forEach((v,i)=>{if(v.lado==='frente'?temF:temC){S.b['n'+i]={l:v.lado,x:v.x,y:v.y,w:+v.w||8,h:+v.h||8,a:'centro',nome:v.n,livre:1,dentro:v.dentro?1:0};if(v.rot)S.rot['n'+i]=v.rot}});
  for(const l of['frente','costas']){const im=IMG[`${k}-${l}-peca`];if(im&&(l==='frente'?temF:temC)){const c=contorno(im);S.topo[l]=c.y0;S.meio[l]=c.cx;if(!S.largPx)S.largPx=c.x1-c.x0}}
  return S}
const locVe=n=>!!LOC.b[n]&&(/^n\d/.test(n)||!LOC.sem.has(LOC_GRUPO[n]));
const locNome=n=>LOC_NOME[n]||(LOC.b[n].nome+(LOC.b[n].dentro?' (DENTRO)':''));
function locRet(b){const e=LOC.esc,mn=b.mascara?0:2.5*e,w=b.rw||Math.max(b.w*e,mn),h=b.rh||Math.max(b.h*e,mn); /* quadro pequeno (ex.: carimbo) aparece com pelo menos 2,5 cm para dar para ver e tocar; o tamanho guardado não muda */return b.a==='centro'?[b.x-w/2,b.y-h/2,w,h]:b.a==='barra'?[b.x-w,b.y-h,w,h]:[b.x-w/2,b.y,w,h]}
function locCanto(b){const[rx,ry,rw,rh]=locRet(b);return b.a==='barra'?[rx,ry]:[rx+rw,ry+rh]}
function locDesenhar(semPainel){if(!LOC)return;const k=LOC.k,wrap=$('#dlg-loc .loc-wrap'),duas=LOC.temF&&LOC.temC;
  for(const l of['frente','costas']){const c=$('#dl-'+l),im=IMG[`${k}-${l}-peca`],cab=IMG[`${k}-${l}-cabide`],tem=l==='frente'?LOC.temF:LOC.temC;$('#dl-f'+(l==='frente'?'fr':'co')).hidden=!tem;if(!tem||!im)continue;
    const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height,ww=(wrap.clientWidth||320)-4,larg=Math.min(duas&&ww>=530?(ww-10)/2:ww,1400*W/H,1400),esc=larg/W,dpr=devicePixelRatio||1;
    c.style.width=larg+'px';c.style.height=Math.round(H*esc)+'px';c.width=Math.round(larg*dpr);c.height=Math.round(H*esc*dpr);c._esc=esc;c._l=l;
    const x=c.getContext('2d');x.setTransform(dpr*esc,0,0,dpr*esc,0,0);x.clearRect(0,0,W,H);x.drawImage(im,0,0,W,H);if(cab)x.drawImage(cab,0,0,W,H);
    /* v87: sem a grade de cm (dependia da medida da peça); só a linha do meio */
    const e=LOC.esc,ox=LOC.meio[l]!=null?LOC.meio[l]:W/2,oy=LOC.topo[l]||0,lw=1/esc;
    x.strokeStyle='rgba(31,111,209,.7)';x.setLineDash([6/esc,4/esc]);x.lineWidth=1.5/esc;x.beginPath();x.moveTo(ox,0);x.lineTo(ox,H);x.stroke();x.setLineDash([]);
    const fs=11/esc;x.font=`700 ${fs}px Jost,sans-serif`;
    for(const n of Object.keys(LOC.b)){const b=LOC.b[n];if(b.l!==l||!locVe(n))continue;const[rx,ry,rw,rh]=locRet(b),sel=LOC.sel===n,r=(LOC.rot[n]||0)*Math.PI/180;
      if(b.mascara){x.save();x.setLineDash([6/esc,4/esc]);x.strokeStyle='#1f6fd1';x.lineWidth=(sel?3:2)/esc;x.fillStyle='rgba(31,111,209,.12)';x.beginPath();x.ellipse(b.x,b.y,rw/2,Math.max(1,rh),0,0,Math.PI);x.closePath();x.fill();x.stroke();x.restore();x.fillStyle='#1f6fd1';const t=locNome(n),tw=x.measureText(t).width;x.fillText(t,Math.max(0,Math.min(W-tw,rx)),ry-fs*.35);const[hx,hy]=locCanto(b),s=14/esc;x.fillRect(hx-s/2,hy-s/2,s,s);continue}
      {const ei=b.chave&&IMG['e-'+b.chave];x.save();x.translate(rx+rw/2,ry+rh/2);x.rotate(r);
        /* v157: a estampa aparece em preto, no tamanho real dela na peça (antes, arte branca sobre a peça branca sumia e só se via o pontinho) */
        if(!ei){x.fillStyle='rgba(214,31,31,.12)';x.fillRect(-rw/2,-rh/2,rw,rh)}
        if(ei){const t=locPreta(b.chave,ei,rw*esc*(devicePixelRatio||1),rh*esc*(devicePixelRatio||1));x.drawImage(t||ei,-rw/2,-rh/2,rw,rh)}
        x.setLineDash([4/esc,3/esc]);x.strokeStyle=sel?'#d61f1f':'rgba(214,31,31,.7)';x.lineWidth=(sel?2:1.2)/esc;x.strokeRect(-rw/2,-rh/2,rw,rh);x.setLineDash([]);x.restore();
        /* marcação de arrastar no canto, fora da estampa, para não cobrir o desenho */
        const pr=(sel?7:5.5)/esc,hx=rx+rw+pr*.6,hy=ry+rh+pr*.6;x.beginPath();x.arc(hx,hy,pr,0,2*Math.PI);x.fillStyle='#d61f1f';x.fill();x.lineWidth=1.5/esc;x.strokeStyle='#fff';x.stroke()}
      x.fillStyle='#d61f1f';const t=locNome(n),tw=x.measureText(t).width;x.fillText(t,Math.max(0,Math.min(W-tw,rx)),ry>fs*1.4?ry-fs*.35:ry+rh+fs*1.1)}}
  if(!semPainel)locPainel()}
const cachePreta=new Map();
function locPreta(k,im,w,h){w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));const ck=k+'|'+w+'x'+h;if(cachePreta.has(ck))return cachePreta.get(ck);let t=null;
  try{const sc=Math.min(1,Math.max(w,h)*1.5/Math.max(im.width||1,im.height||1)),pw=Math.max(1,Math.round(im.width*sc)),ph=Math.max(1,Math.round(im.height*sc)),p=document.createElement('canvas');p.width=pw;p.height=ph;p.getContext('2d').drawImage(reduzir(im,pw,ph),0,0,pw,ph);
    t=tingir(ehTextura(im)?tintaForte(p):(EST[k]&&EST[k].knock?tinta(p):vazarBranco(p)),'#111111',pw,ph)}catch(e){console.warn(e)}
  if(cachePreta.size>60)cachePreta.clear();cachePreta.set(ck,t);return t}
function locPainel(){if(!LOC)return;const A=ART[LOC.k],ch=[];const f1=v=>String(Math.round(v*10)/10).replace('.',',');
  if(LOC.temF)ch.push(['fr','FRENTE'],['mini','FRENTE · MINI'],['bar','BARRA'],['car','CARIMBO']);if(LOC.temC)ch.push(['nuca','COSTAS']);
  const sel=LOC.sel&&locVe(LOC.sel)?LOC.sel:null,b=sel&&LOC.b[sel];
  if(LOC.cart==null)LOC.cart=cartelaDoArtigo(LOC.k);const X=ARTX[LOC.k]||{};
  const cartHtml=`<label style="display:block;margin-top:14px">Seguir as posições de outro mockup<select id="dl-seguir" style="font-size:16px;min-height:44px;width:100%"><option value="">Escolher mockup…</option>${mkAZ(Object.keys(ART).filter(k2=>k2!==LOC.k&&(IMG[`${k2}-frente-peca`]||IMG[`${k2}-costas-peca`]))).map(k2=>`<option value="${esc(k2)}">${esc(nomeMk(k2))}${ehDif(k2)?' (diferenciado)':''}</option>`).join('')}</select></label>`;
  const ex=t=>`<p class="aviso" style="margin:4px 0 0">${t}</p>`; /* v157: explicação de cada opção (pedido dele) */
  $('#dl-painel').innerHTML=`${cartHtml.replace('margin-top:14px','margin:0 0 4px')}${ex('Copia o lugar das estampas de outro mockup que já está certo. Depois é só conferir e clicar em Salvar.')}<div class="mk-sec" style="margin-top:14px">ESTAMPAS DESTE ARTIGO <span style="font-weight:400">(clique para tirar ou pôr)</span></div>
    ${ex('Tire os lugares que este modelo não tem (ex.: regata sem carimbo). Clique de novo para voltar.')}
    <div class="botoes">${ch.map(([g,t])=>`<button type="button" class="btn${LOC.sem.has(g)?' claro':''}" data-lsem="${g}">${LOC.sem.has(g)?'+ ':'✓ '}${t}</button>`).join('')}${Object.keys(LOC.b).filter(n=>/^n\d/.test(n)).map(n=>`<button type="button" class="btn" data-lsel="${n}">✓ ${esc(locNome(n))}</button><button type="button" class="btn perigo leve" data-ltira="${n}" title="Apagar ${esc(LOC.b[n].nome)}">✕</button>`).join('')}</div>
    <div class="procura" style="margin-top:10px"><label>Nova posição<input type="text" id="dl-novo-nome" placeholder="EX.: BUNDA, ETIQUETA, MANGA"></label><label>Lado<select id="dl-novo-lado">${LOC.temF?'<option value="frente">Frente</option>':''}${LOC.temC?'<option value="costas">Costas</option>':''}${LOC.temF?'<option value="dentro">Dentro</option>':''}</select></label></div>
    <div class="botoes" style="margin-top:8px"><button type="button" class="btn claro" id="dl-novo">+ Adicionar posição</button></div>
    ${ex('Cria um lugar novo para estampa (ex.: manga, etiqueta). Ele aparece no meio da peça: arraste até o ponto certo.')}
    <div class="procura" style="margin-top:12px">
      ${b?`<label><span>Girar ${esc(locNome(sel))} (<b id="dl-rot-v" style="font-weight:inherit">${LOC.rot[sel]||0}</b>°)</span><input type="range" id="dl-rot" min="-180" max="180" step="5" value="${LOC.rot[sel]||0}"></label>`:'<span class="aviso"><b>Girar:</b> clique numa estampa no desenho e aparece aqui a barra para girar.</span>'}</div>
    ${b?`<p class="aviso" style="margin:6px 0 0">${esc(locNome(sel))}: ${f1(b.w)} × ${f1(b.h)} cm no desenho.</p>`:''}`}
function abrirLoc(k){if(typeof k!=='string')k=P&&P.artigo;if(!k||!ART[k]){toast('Selecione um artigo antes');return}if(!podeMudar('artx',k)){toast(AV_TRAVA);return}LOC=locIni(k);if(!LOC){toast('Este artigo ainda não possui foto de mockup');return}
  $('#dl-tit').textContent='Onde ficam as estampas · '+(ART[k].nome||'');
  /* v168: a janela abre com o desenho do mesmo tamanho da tela Peça; dá para aumentar ou diminuir puxando o canto de baixo */
  {const d=$('#dlg-loc'),pw=$('#cv-frente').getBoundingClientRect().width||460,duas=LOC.temF&&LOC.temC;d.style.height='';d.style.width=Math.round(Math.min(innerWidth*.96,Math.max(520,(duas?2*pw+10:pw)+44)))+'px'}
  $('#dlg-loc').showModal();requestAnimationFrame(()=>locDesenhar())}
$('#b-loc').onclick=()=>abrirLoc();
/* "Posições da cartela em todos": cada mockup (menos os diferenciados) vai para as posições do seu modelo na cartela de localização.
   Só quando ele toca no botão; cada artigo guarda como era antes, e dá para voltar em "Onde ficam as estampas". */
if(0)window._mkCartela=()=>{const vivos=Object.keys(ART).filter(k=>!(ARTX[k]&&(ARTX[k].apagado||ARTX[k].dif))&&(IMG[`${k}-frente-peca`]||IMG[`${k}-costas-peca`]));
  const lista=vivos.map(k=>[k,cartelaDoArtigo(k)]).filter(([k,m])=>m&&CART_LOC[m]),sem=vivos.filter(k=>!lista.some(([j])=>j===k));
  if(!lista.length){toast('Nenhum mockup possui posições padrão');return}
  if(!confirm(`Colocar as estampas nas posições padrão (Ficha de Localização do Canva) em ${lista.length} mockups?\n\n${lista.map(([k,m])=>ART[k].nome+' → '+m).join('\n')}${sem.length?'\n\nSem posições padrão (ficam como estão): '+sem.map(k=>ART[k].nome).join(', '):''}\n\nDá para voltar cada um em "Onde ficam as estampas".`))return;
  let n=0;for(const[k,m]of lista){const S=locIni(k);if(!S)continue;LOC=S;try{if(locCartela(m)&&locGuardar(S))n++}catch(e){console.error(e)}finally{LOC=null}}
  if(!n){toast('Nenhum mockup mudou');return}if(!salvarArtx())return;aplicarArtx();for(const k2 in miniCache)delete miniCache[k2];vistaCache.clear();atualizarTudo();try{listarMockups()}catch(e){console.warn(e)}toast(n+' mockups nas posições padrão agora')};
$('#mk-lista').addEventListener('click',e=>{const b=e.target.closest('[data-loc]');if(b)abrirLoc(b.dataset.loc)}); /* também dentro de cada mockup, em Biblioteca → Mockups */
addEventListener('resize',()=>{if($('#dlg-loc').open)locDesenhar()});
if(window.ResizeObserver){let rl=0,w0=0;new ResizeObserver(()=>{const w=$('#dlg-loc .loc-wrap').clientWidth;if(!$('#dlg-loc').open||!LOC||w===w0)return;w0=w;cancelAnimationFrame(rl);rl=requestAnimationFrame(()=>locDesenhar(true))}).observe($('#dlg-loc'))}
$('#dlg-loc').addEventListener('click',e=>{if(!LOC)return;const t=e.target.closest('[data-lsem],[data-lsel],[data-ltira],#dl-novo,#dl-cart-ok,#dl-cart-volta');if(!t)return;
  if(t.id==='dl-cart-ok'){if(!LOC.cart){toast('Selecione o modelo da peça');return}const n=locCartela(LOC.cart);toast(n?'Estampas nas posições padrão. Confira e clique em Salvar':'Este modelo não tem posições para este artigo')}
  else if(t.id==='dl-cart-volta'){const k=LOC.k;if(!confirm('Voltar este artigo como era antes de usar as posições padrão?'))return;if(cartelaDesfazer(k)&&salvarArtx()){aplicarArtx();for(const k2 in miniCache)delete miniCache[k2];vistaCache.clear();atualizarTudo();if($('#t-mockups').classList.contains('on'))try{listarMockups()}catch(e){console.warn(e)}LOC=locIni(k);toast('Voltou como era antes')}}
  else if(t.dataset.lsem){const g=t.dataset.lsem;if(LOC.sem.has(g))LOC.sem.delete(g);else LOC.sem.add(g)}
  else if(t.dataset.lsel)LOC.sel=t.dataset.lsel;
  else if(t.dataset.ltira){delete LOC.b[t.dataset.ltira];delete LOC.rot[t.dataset.ltira];LOC.sel=null}
  else{const nome=$('#dl-novo-nome').value.trim().toUpperCase(),dentro=$('#dl-novo-lado').value==='dentro',l=dentro?'frente':$('#dl-novo-lado').value;if(!nome){$('#dl-novo-nome').focus();return}
    const im=IMG[`${LOC.k}-${l}-peca`],H=im?(im.naturalHeight||im.height):900;let i=0;while(LOC.b['n'+i])i++;
    LOC.b['n'+i]={l,x:LOC.meio[l]!=null?LOC.meio[l]:300,y:Math.round((LOC.topo[l]||0)+(H-(LOC.topo[l]||0))*.45),w:8,h:8,a:'centro',nome,livre:1,dentro:dentro?1:0};LOC.sel='n'+i}
  locDesenhar()});
$('#dlg-loc').addEventListener('change',e=>{if(!LOC||e.target.id!=='dl-seguir'||!e.target.value)return;const src=e.target.value,n=locSeguir(src);
  toast(n<0?'Este mockup ainda não tem foto':n?'Posições copiadas de '+nomeMk(src)+'. Confira e clique em Salvar':'Nada para copiar deste mockup');locDesenhar()});
$('#dlg-loc').addEventListener('input',e=>{if(!LOC)return;
  if(e.target.id==='dl-cart'){LOC.cart=e.target.value;return}
  if(e.target.id==='dl-larg'){const v=parseFloat(String(e.target.value).replace(',','.'));if(v>5&&v<400&&LOC.largPx){LOC.esc=LOC.largPx/v;locDesenhar();const i=$('#dl-larg');i.focus();i.setSelectionRange(i.value.length,i.value.length)}}
  if(e.target.id==='dl-rot'&&LOC.sel){LOC.rot[LOC.sel]=+e.target.value;const v=$('#dl-rot-v');if(v)v.textContent=e.target.value;locDesenhar(true)}});
{let ar=null;const pos=(c,e)=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/c._esc,(e.clientY-r.top)/c._esc]};
  const ini=e=>{const c=e.target;if(!c._l||!LOC)return;const[px,py]=pos(c,e),tol=10/c._esc;let hit=null;const ns=Object.keys(LOC.b).filter(n=>LOC.b[n].l===c._l&&locVe(n)).reverse();
    for(const n of ns){const b=LOC.b[n];if(!b.mascara)continue;const[hx,hy]=locCanto(b);if(Math.abs(px-hx)<tol*1.8&&Math.abs(py-hy)<tol*1.8){hit={n,tam:1,w0:b.w,h0:b.h,px,py};break}}
    if(!hit)for(const n of ns){const b=LOC.b[n],[rx,ry,rw,rh]=locRet(b);if(px>=rx-tol&&px<=rx+rw+tol&&py>=ry-tol&&py<=ry+rh+tol){hit={n,px,py,x0:b.x,y0:b.y};break}}
    if(!hit)return;LOC.sel=hit.n;ar={c,...hit};c.setPointerCapture(e.pointerId);e.preventDefault();locDesenhar()};
  const mov=e=>{if(!ar)return;const[px,py]=pos(ar.c,e),b=LOC.b[ar.n],im=IMG[`${LOC.k}-${ar.c._l}-peca`],W=im.naturalWidth||im.width,H=im.naturalHeight||im.height;
    if(ar.tam){const dx=(px-ar.px)/LOC.esc,dy=(py-ar.py)/LOC.esc,k2=b.a==='barra'?-1:b.a==='centro'?2:2;
      const nw=Math.max(.5,ar.w0+k2*dx);b.w=nw;b.h=b.livre?Math.max(.5,ar.h0+(b.a==='centro'?2:1)*dy):ar.h0*nw/ar.w0}
    else{const ox=b.x,nx=Math.round(Math.max(0,Math.min(W,ar.x0+px-ar.px))),ny=Math.round(Math.max(0,Math.min(H,ar.y0+py-ar.py)));if(b.so!=='y')b.x=nx;b.y=ny;
      } /* cada quadro anda sozinho (o carimbo não segue mais a frente) */
    locDesenhar()};
  const fim=()=>{ar=null};
  for(const l of['frente','costas']){const c=$('#dl-'+l);c.addEventListener('pointerdown',ini);c.addEventListener('pointermove',mov);c.addEventListener('pointerup',fim);c.addEventListener('pointercancel',fim)}}
$('#dlg-loc').addEventListener('close',()=>{const S=LOC;LOC=null;if(!S||$('#dlg-loc').returnValue!=='ok')return;if(!locGuardar(S))return;
  if(!salvarArtx())return;aplicarArtx();for(const k2 in miniCache)delete miniCache[k2];vistaCache.clear();atualizarTudo();if($('#t-mockups').classList.contains('on'))try{listarMockups()}catch(e){console.warn(e)}toast('Salvo: vale para todas as peças deste artigo')});
function locGuardar(S){const k=S.k,A=ART[k];if(!A)return false;
  if(S.cartela){cartelaAntes(k);ARTX[k].cartela=S.cartela}
  const x=ARTX[k]=ARTX[k]||{};if(!x.nome)x.nome=A.nome;const e=S.esc,aj=(A.ajY||0)*e,B=S.b;x.esc=e;
  if(A.fr&&S.temF){const f={...A.fr};if(B.fr){f.cx=B.fr.x;f.gola=Math.round(B.fr.y-(S.dFr!=null?S.dFr:A.frontal)*e-aj)}
    if(B.mini){f.ombro=Math.round(B.mini.y-(S.dMini!=null?S.dMini:A.mini[0])*e-aj);x.miniDx=Math.round(Math.abs(B.mini.x-f.cx))}
    if(B.car){x.carCos=Math.round(B.car.y-(CAR.dist===''||CAR.dist==null?2:+CAR.dist)*e);x.carX=Math.round(B.car.x)}
    if(B.bar){f.ladoB=Math.round(B.bar.x+3.5*e);f.barra=Math.round(B.bar.y+3.5*e-(S.dBar||0)*e);delete f.barraB}
    x.geoFr=f}
  if(B.gola)x.golaM={cx:Math.round(B.gola.x),cy:Math.round(B.gola.y),rx:Math.round(B.gola.w*e/2),ry:Math.round(B.gola.h*e)};
  if(S.largPx)x.peito=Math.round(S.largPx/e*2)/2;
  if(B.nuca)x.geoCo={...A.co,cx:B.nuca.x,gola:Math.round(B.nuca.y-(S.dNuca!=null?S.dNuca:A.nuca)*e)};
  x.tam={};for(const n of['fr','mini','car','bar','nuca'])if(B[n]&&B[n].w0){const t=B[n].w/B[n].w0;if(Math.abs(t-1)>.01)x.tam[n]=Math.round(t*1000)/1000}
  x.sem=[...S.sem];x.semMini=1;x.rot={};for(const n of['fr','mini','car','bar','nuca'])if(S.rot[n])x.rot[n]=S.rot[n];
  x.novas=Object.keys(B).filter(n=>/^n\d/.test(n)).map(n=>({n:B[n].nome,lado:B[n].l,x:Math.round(B[n].x),y:Math.round(B[n].y),w:Math.round(B[n].w*10)/10,h:Math.round(B[n].h*10)/10,rot:S.rot[n]||0,dentro:B[n].dentro?1:0}));
  x.geoV2=1;x.geoV3=1;x.locV=1;x.leitura=2;return true}
const ehSemManga=n=>{n=String(n||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();return /regata|nadador|alca|\bfio\b|ribana|friso|machao|cavad/.test(n)&&!/manga/.test(n)};
function medirPNG(c,peitoCm,semManga){ // acha gola, ombro, lados e barra numa foto de peça com fundo transparente
  const x=c.getContext('2d'),W=c.width,H=c.height,d=x.getImageData(0,0,W,H).data,op=(i,j)=>d[(j*W+i)*4+3]>40;
  let x0=W,x1=0,y0=H,y1=0;for(let j=0;j<H;j+=2)for(let i=0;i<W;i+=2)if(op(i,j)){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}
  const cx=Math.round((x0+x1)/2);let gola=y0;for(let j=y0;j<y1;j++)if(op(cx,j)){gola=j;break}
  { // bolsa/ecobag (alças no alto): o começo da peça é a primeira linha larga do corpo, não a ponta da alça
    let maxW=0;const lw=[];for(let j=y0;j<=y1;j+=2){let a=-1,b=-1;for(let i=x0;i<=x1;i+=2)if(op(i,j)){if(a<0)a=i;b=i}lw.push([j,a<0?0:b-a]);if(b-a>maxW)maxW=b-a}
    const corpo=(lw.find(([j,w])=>w>=maxW*.6)||[gola])[0];if(corpo-gola>(y1-y0)*.25){gola=corpo}}
  let lado=W;for(let f=.35;f<=.75;f+=.02){const yp=Math.round(gola+(y1-gola)*f);let l=cx;while(l<W-1&&op(l+1,yp))l++;if(l>cx+5&&l<lado)lado=l}if(lado===W){const yp=Math.round(gola+(y1-gola)*.3);lado=cx;while(lado<W-1&&op(lado+1,yp))lado++}
  /* peça sem manga (quem chama avisa pelo nome: regata, nadador, alça, ribana, friso): a cava estreita a silhueta, então o peito é o ponto mais largo; a sereia da barra mede a lateral na altura da barra; a gola, quando o fundo da gola não aparece na foto, fica a ~8cm do ombro */
  const larg=f=>{const yp=Math.round(gola+(y1-gola)*f);let l=cx,r=cx;while(l<W-1&&op(l+1,yp))l++;while(r>0&&op(r-1,yp))r--;return [l,l-r]};
  let sem=false,ladoB;
  if(semManga){sem=true;let mx=lado;for(let f=.35;f<=.75;f+=.02){const l=larg(f)[0];if(l>mx)mx=l}lado=mx;ladoB=larg(.94)[0];
    const e0=2*(lado-cx)/(peitoCm||50);if(gola-y0<5.5*e0)gola=Math.round(y0+8*e0)}
  return {cx,gola,ombro:y0,lado,barra:y1,esc:2*(lado-cx)/(peitoCm||50),sem,ladoB}}
/* quando a leitura da foto falha (peça que não é camiseta, ex.: bermuda), a escala dava 0 e as estampas ficavam invisíveis/minúsculas:
   então usa o contorno da peça (meio, topo, lados e fundo) e o peito/largura em cm */
function geoRuim(X){const f=X.geoFr;if(!(X.esc>0.5))return true;if(f&&!(f.lado>f.cx+5&&f.barra>f.gola+5))return true;
  /* gola lida lá embaixo (vestido, decote em V, peça sem gola): estampas caíam na cintura */
  return !!(f&&!X.locV&&X.leitura!==2&&f.gola-f.ombro>(f.barra-f.ombro)*.3)}
function contorno(im){const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,W,H).data;
  let x0=W,x1=0,y0=H,y1=0;for(let j=0;j<H;j+=2)for(let i=0;i<W;i+=2)if(d[(j*W+i)*4+3]>40){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}
  if(x1<=x0)return {x0:0,x1:W,y0:0,y1:H,cx:Math.round(W/2)};return {x0,x1,y0,y1,cx:Math.round((x0+x1)/2)}}
/* leitura geral da foto (qualquer peça: camiseta, regata, vestido, bermuda, bolsa…): só usa o contorno.
   topo = começo da peça; meio = meio do contorno; gola = primeiro tecido no meio, no máximo 15% abaixo do topo;
   escala = largura na parte mais estreita do corpo (entre 25% e 55% da altura), que vale "peito" cm (padrão 50).
   Depois ele acerta tudo em "Ajustar onde ficam as estampas". */
function lerPeca(im,peitoCm){const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,W,H).data,op=(i,j)=>d[(j*W+i)*4+3]>40;
  const b=contorno(im),hg=Math.max(1,b.y1-b.y0),cx=b.cx;let gola=b.y0;for(let j=b.y0;j<b.y1;j++)if(op(cx,j)){gola=j;break}gola=Math.min(gola,Math.round(b.y0+hg*.15));
  const span=j=>{let a=-1,z=-1;for(let i=b.x0;i<=b.x1;i++)if(op(i,j)){if(a<0)a=i;z=i}return a<0?0:z-a};
  let larg=b.x1-b.x0;for(let f=.25;f<=.55;f+=.02){const w=span(Math.round(b.y0+hg*f));if(w>hg*.08&&w<larg)larg=w}
  /* canto da barra com a lateral (lado esquerdo de quem veste = direita da foto): o ponto do tecido mais embaixo e à direita */
  let cb=[b.x1,b.y1],mx=-1;for(let j=Math.round(b.y0+hg*.5);j<=b.y1;j+=2)for(let i=cx;i<=b.x1;i+=2)if(op(i,j)&&i+j>mx){mx=i+j;cb=[i,j]}
  const esc=larg/(peitoCm||50);return {cx,gola,ombro:b.y0,lado:Math.round(cx+larg/2),barra:b.y1,esc,ladoB:cb[0],barraB:cb[1]}}
function consertarGeo(X,fi,ci){const peito=X.peito||50;
  if(fi){const g=lerPeca(fi,peito);X.geoFr={cx:g.cx,gola:g.gola,ombro:g.ombro,lado:g.lado,barra:g.barra,ladoB:g.ladoB,barraB:g.barraB};X.esc=g.esc}
  if(ci){const g=lerPeca(ci,peito);X.geoCo={cx:g.cx,gola:g.gola};if(!fi)X.esc=g.esc}
  X.geoV2=1;X.geoV3=1;X.leitura=2;X.v52=Object.assign(X.v52||{},{frente:1,costas:1})}
function lerFoto(f,max=1000){return new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);r(c)};im.src=fr.result};fr.readAsDataURL(f)})}
function prevArt(){const k=artAberto,v=l=>artImgs[l]?(()=>{const c=document.createElement('canvas');c.width=artImgs[l].width;c.height=artImgs[l].height;const x=c.getContext('2d');x.drawImage(artImgs[l],0,0);if(artImgs[l+'Cab'])x.drawImage(artImgs[l+'Cab'],0,0);return c.toDataURL()})():(IMG[`${k}-${l}-peca`]?IMG[`${k}-${l}-peca`].src:'');
  $('#da-prev').innerHTML=['frente','costas'].map(l=>v(l)?`<figure style="margin:0;text-align:center;font-size:11px"><img src="${v(l)}" style="height:90px;background:#ccc;border-radius:6px" alt=""><br>${l.toUpperCase()}</figure>`:'').join('')||'<span class="aviso">Sem foto ainda</span>'}
/* mockup novo: o formulário abre dentro da própria lista, no mesmo formato da tela de alterar (sem janela separada) */
let rascCard=null;
function artDentro(){const f=$('#dlg-art form');rascCard=document.createElement('details');rascCard.className='mk-art mk-rasc';rascCard.open=true;
  rascCard.innerHTML='<summary><span class="mk-mini mk-vazio">NOVO</span><div><b>NOVO MOCKUP</b><small>Preencha tudo aqui e salve</small></div></summary><div class="mk-corpo"></div>';
  rascCard.querySelector('.mk-corpo').appendChild(f);$('#mk-lista').prepend(rascCard);f.classList.add('mk-form-dentro');
  rascCard.scrollIntoView({block:'start',behavior:'smooth'});setTimeout(()=>{const n=$('#da-nome');n&&n.focus({preventScroll:true})},350)}
function artFora(){if(!rascCard)return;const f=rascCard.querySelector('form');if(f){f.classList.remove('mk-form-dentro');$('#dlg-art').appendChild(f)}rascCard.remove();rascCard=null}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('form.mk-form-dentro button[value]');if(!b)return;e.preventDefault();
  if(b.value==='ok'){const f=b.closest('form');if(!artImgs.frente&&!artImgs.costas){toast('Selecione ao menos uma foto');return}if(!f.reportValidity())return;artFora();fecharArt('ok')}
  else{artFora();artAberto=null;toast('Mockup novo cancelado')}});
/* tela de adicionar: notas de costura em uma caixa por nota (igual à lista de mockups) e as regras do "diferenciado" */
function notasDlg(txt,trava){const l=String(txt||'').split('\n').filter(t=>t.trim());if(!l.length)l.push('');
  $('#da-notas').innerHTML=l.map(t=>`<div class="mk-nota"><input type="text" data-danota value="${esc(t)}" placeholder="EX.: BAINHA 2CM"${trava?' disabled':''}><button type="button" class="btn perigo leve" data-danotax title="Apagar esta nota" aria-label="Apagar esta nota"${trava?' disabled':''}>×</button></div>`).join('')+`<button type="button" class="btn claro" data-danotamais${trava?' disabled':''}>+ Nota de costura</button>`}
function notasDlgTexto(){return[...document.querySelectorAll('#da-notas [data-danota]')].map(i=>i.value.trim().toUpperCase()).filter(Boolean).join('\n')}
$('#da-notas').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;e.preventDefault();
  if(t.hasAttribute('data-danotamais')){const n=document.createElement('div');n.className='mk-nota';n.innerHTML='<input type="text" data-danota placeholder="EX.: BAINHA 2CM"><button type="button" class="btn perigo leve" data-danotax title="Apagar esta nota" aria-label="Apagar esta nota">×</button>';t.before(n);n.querySelector('input').focus();return}
  if(t.hasAttribute('data-danotax')){const n=t.closest('.mk-nota'),ps=document.querySelectorAll('#da-notas .mk-nota');if(ps.length>1)n.remove();else n.querySelector('input').value=''}});
$('#da-notas').addEventListener('input',e=>{if(e.target.matches('[data-danota]'))e.target.value=e.target.value.toUpperCase()});
function difDlg(){const dif=$('#da-dif').value==='S',novo=!!$('#dlg-art').dataset.novo;if(!novo)return;$('#dlg-art').dataset.dif=dif?1:'';
  $('#da-med').parentElement.style.display=dif?'none':'';$('#da-av-med').style.display=dif?'none':'';$('#da-med').checked=!dif;
  $('#da-cpad-l').style.display=dif?'none':'flex';if(dif){$('#da-cpad').checked=false;$('#da-cost-t').textContent='Notas de costura só deste produto';notasDlg(notasDlgTexto(),false)}else $('#da-cost-t').textContent='Notas de costura';
  $('#da-tit').textContent=dif?'Novo produto diferenciado':'Novo mockup';$('#da-gola-l').style.display=dif?'':'none'}
$('#da-dif').onchange=difDlg;
function abrirArt(k,dentro){const novo=!k;if(novo)k='art'+Date.now();artAberto=k;artImgs={};const a=ART[k]||{nome:'',frontal:9,nuca:2,costura:''};
  const dif=novo?false:!!(ARTX[k]&&ARTX[k].dif);$('#dlg-art').dataset.dif=dif?1:'';$('#da-gola-l').style.display=dif?'':'none';$('#da-gola').value=dif&&ARTX[k].golaDif?'S':'N';$('#da-dif').value=novo?'':(dif?'S':'N');$('#da-dif').disabled=!novo;$('#da-tec').value=(ARTX[k]&&ARTX[k].tecido)||'';$('#da-med').parentElement.style.display=dif?'none':'';$('#da-av-med').style.display=dif?'none':'';$('#da-cost-t').textContent=dif?'Notas de costura só deste produto (uma por linha)':'Notas de costura padrão (uma por linha)';$('#da-med').checked=dif?false:(novo?true:!(ARTX[k]&&ARTX[k].semMed));$('#da-tit').textContent=dif?(novo?'Novo produto diferenciado':'Produto diferenciado'):(novo?'Novo mockup':'Mockup');$('#da-nome').value=a.nome||'';$('#da-frontal').value=a.frontal??'';$('#da-nuca').value=a.nuca??'';$('#da-larg').value=a.largMax||'';$('#da-cost').value=a.costura||'';
  $('#da-peito').value=a.fr&&a.esc?Math.round(2*(a.fr.lado-a.fr.cx)/a.esc*2)/2:50;$('#da-del').style.display=novo?'none':'';$('#dlg-art').dataset.novo=novo?1:'';$('#da-cpad').checked=false;$('#da-cost').disabled=false;$('#da-pub').value='';$('#da-pub').required=novo;$('#da-pub-l').style.display=novo?'':'none';$('#da-dif').required=novo;$('#da-dif-l').style.display=novo?'':'none';$('#da-tec-l').style.display=novo?'':'none';$('#da-cpad-l').style.display=novo?'flex':'none';if(!novo){$('#da-med').parentElement.style.display='none';$('#da-av-med').style.display='none';$('#da-cost-w').style.display='none';$('#da-av-dif').style.display='none'}else{$('#da-cost-w').style.display='';$('#da-av-dif').style.display='';notasDlg(a.costura||'',false);difDlg()}prevArt();if(dentro)artDentro();else $('#dlg-art').showModal();try{linPrep()}catch(e){console.error(e);$('#da-lin').hidden=true}}
$('#mk-lista').addEventListener('click',e=>{const b=e.target.closest('[data-art]');if(b)abrirArt(b.dataset.art)});
$('#mk-novo').onclick=()=>{if(rascCard){rascCard.scrollIntoView({block:'start',behavior:'smooth'});return}abrirArt(null,true)};
$('#da-cpad').onchange=()=>{const c=$('#da-cpad').checked;notasDlg(c?'':notasDlgTexto(),c)};
// separa a foto: frente (esquerda) e costas (direita); e tira o cabide (madeira/gancho) para uma camada própria
function cortar(c,x0,x1){const k=document.createElement('canvas');k.width=x1-x0;k.height=c.height;k.getContext('2d').drawImage(c,x0,0,x1-x0,c.height,0,0,x1-x0,c.height);return k}
function consertarFundo(im,cab,k,l){ // mockup guardado com fundo: tira o fundo uma vez, separa o cabide de novo e guarda
  const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height;if(!W||!H)return null;const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(im,0,0);
  if(!tirarFundo(c))return null;const novo=tirarCabide(c);const X=ARTX[k],g=medirPNG(c,50,ehSemManga(X&&X.nome));
  let cb=null;if(cab||novo){cb=document.createElement('canvas');cb.width=W;cb.height=H;const z=cb.getContext('2d');if(cab)z.drawImage(cab,0,0,W,H);if(novo)z.drawImage(novo,0,0);X.idb[l+'Cab']=1;IDB.salvarImg({id:`${k}-${l}-cabide`,src:cb.toDataURL('image/png')})}
  if(l==='frente'){X.esc=g.esc;X.geoFr={cx:g.cx,gola:g.gola,ombro:g.ombro,lado:g.lado,barra:g.barra,ladoB:g.sem?g.ladoB:undefined}}else X.geoCo={cx:g.cx,gola:g.gola};
  IDB.salvarImg({id:`${k}-${l}-peca`,src:c.toDataURL('image/png')});salvarArtx();try{aplicarArtx()}catch(e){console.warn(e)}return {c,cb}}
/* v145: limpa a beirada do recorte. (1) apaga pontinhos soltos (pedaços minúsculos separados da peça); (2) tampa furinhos minúsculos dentro da peça
   (devolve o ponto original); (3) alisa a borda: ponta de 1 ponto sai, buraquinho de 1 ponto fecha. a = pixels RGBA, o = transparência original.
   Só mexe em coisa muito pequena: o vão entre o cabide e a peça e as partes grandes não mudam. */
function limparRecorte(a,W,H,o){const N=W*H,lab=new Int32Array(N),fila=new Int32Array(N);let total=0;for(let p=0;p<N;p++)if(a[p*4+3]>20)total++;if(!total)return;
  const ponto=Math.max(24,Math.round(total*.0012)),furo=Math.max(10,Math.round(total*.00008));
  const varre=(cheio,aplica)=>{lab.fill(0);let n=0;for(let s0=0;s0<N;s0++){if(lab[s0]||cheio(s0)!==true)continue;n++;let i0=0,i1=0,toca=false;fila[i1++]=s0;lab[s0]=n;
      while(i0<i1){const p=fila[i0++],px=p%W,py=(p/W)|0;if(px===0||py===0||px===W-1||py===H-1)toca=true;
        if(px>0&&!lab[p-1]&&cheio(p-1)){lab[p-1]=n;fila[i1++]=p-1}if(px<W-1&&!lab[p+1]&&cheio(p+1)){lab[p+1]=n;fila[i1++]=p+1}if(py>0&&!lab[p-W]&&cheio(p-W)){lab[p-W]=n;fila[i1++]=p-W}if(py<H-1&&!lab[p+W]&&cheio(p+W)){lab[p+W]=n;fila[i1++]=p+W}}
      aplica(fila,i1,toca)}};
  varre(p=>a[p*4+3]>20,(f,n)=>{if(n<ponto)for(let i=0;i<n;i++)a[f[i]*4+3]=0});
  varre(p=>a[p*4+3]<=20,(f,n,toca)=>{if(!toca&&n<furo)for(let i=0;i<n;i++){const q=f[i];if(o[q]>20)a[q*4+3]=o[q]}});
  const m=new Uint8Array(N);for(let p=0;p<N;p++)m[p]=a[p*4+3]>20?1:0;
  for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const p=j*W+i,viz=m[p-1]+m[p+1]+m[p-W]+m[p+W]+m[p-W-1]+m[p-W+1]+m[p+W-1]+m[p+W+1];
    if(m[p]&&viz<=1)a[p*4+3]=0;else if(!m[p]&&viz>=7&&o[p]>20)a[p*4+3]=o[p]}}
function tirarFundo(c){ // foto com fundo (branco/cinza/colorido), inteira ou colada num fundo transparente: tira o fundo
  const W=c.width,H=c.height,x=c.getContext('2d'),im=x.getImageData(0,0,W,H),a=im.data,op=p=>a[p*4+3]>20,o0=new Uint8Array(W*H);for(let p=0;p<W*H;p++)o0[p]=a[p*4+3];
  let x0=W,x1=-1,y0=H,y1=-1;for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(op(j*W+i)){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}
  if(x1<0)return false;
  // a foto tem fundo quando a borda da parte visível é quase toda cheia (um retângulo); peça recortada não é
  const lados=[[],[],[],[]];for(let i=x0;i<=x1;i++){lados[0].push(y0*W+i);lados[1].push(y1*W+i)}for(let j=y0;j<=y1;j++){lados[2].push(j*W+x0);lados[3].push(j*W+x1)}
  const cheios=lados.filter(l=>l.filter(op).length>l.length*.9);if(cheios.length<3)return false;
  const borda=cheios.flat().filter(op);const med=k=>{const v=borda.map(p=>a[p*4+k]).sort((m,n)=>m-n);return v[v.length>>1]};const ref=[med(0),med(1),med(2)];
  const dRef=p=>Math.abs(a[p*4]-ref[0])+Math.abs(a[p*4+1]-ref[1])+Math.abs(a[p*4+2]-ref[2]);const dv=borda.map(dRef).sort((m,n)=>m-n),tol=Math.max(6,Math.min(45,dv[Math.floor(dv.length*.9)]*1.5+5));
  const perto=p=>dRef(p)<tol;
  const dif=(p,q)=>Math.abs(a[p*4]-a[q*4])+Math.abs(a[p*4+1]-a[q*4+1])+Math.abs(a[p*4+2]-a[q*4+2]);
  const fundo=new Uint8Array(W*H),fila=new Int32Array(W*H);let fi=0,ff=0;
  for(const p of borda)if(perto(p)&&!fundo[p]){fundo[p]=1;fila[ff++]=p}
  const vai=(q,p)=>{if(!fundo[q]&&op(q)&&perto(q)&&dif(p,q)<Math.min(12,tol/2+2)){fundo[q]=1;fila[ff++]=q}};
  while(fi<ff){const p=fila[fi++],px=p%W;if(px>0)vai(p-1,p);if(px<W-1)vai(p+1,p);if(p>=W)vai(p-W,p);if(p<W*(H-1))vai(p+W,p)}
  if(ff<borda.length)return false;
  /* v88: fundo preso entre o cabide e a peça (não encosta na borda da foto): só na parte de cima da peça, e só pedaços grandes */
  const refL=(ref[0]+ref[1]+ref[2])/3,lumP=q=>(a[q*4]+a[q*4+1]+a[q*4+2])/3,Lpeca=(()=>{const v=[];for(let p=0;p<W*H;p+=13)if(!fundo[p]&&op(p))v.push(lumP(p));v.sort((m,n)=>m-n);return v.length?v[v.length>>1]:255})();
  const parecida=Lpeca-refL<=15; /* v90: tecido quase da cor da parede (parede clara) */
  if(!parecida){const lim=y0+(y1-y0)*.3,minimo=Math.max(60,W*H*.0004);
    for(let j=y0;j<lim;j++)for(let i=x0;i<=x1;i++){const s0=j*W+i;if(fundo[s0]||!op(s0)||!perto(s0))continue;
      const ini=ff;fundo[s0]=1;fila[ff++]=s0;while(fi<ff){const p=fila[fi++],px=p%W;if(px>0)vai(p-1,p);if(px<W-1)vai(p+1,p);if(p>=W)vai(p-W,p);if(p<W*(H-1))vai(p+W,p)}
      if(ff-ini<minimo){for(let q=ini;q<ff;q++)fundo[fila[q]]=2}}  /* 2 = olhado, mas é peça */
    for(let p=0;p<W*H;p++)if(fundo[p]===2)fundo[p]=0}
  /* v90: sombra da peça na parede (faixa cinza que vai escurecendo em volta da peça): continua tirando o fundo para dentro enquanto
     o cinza for neutro, mais escuro que a parede e sem degrau (o tecido começa num degrau de claridade, e aí para) */
  {const satP=q=>{const mx=Math.max(a[q*4],a[q*4+1],a[q*4+2]),mn=Math.min(a[q*4],a[q*4+1],a[q*4+2]);return mx?(mx-mn)/mx:0};
    /* parede clara quase da cor do tecido: só aí a sombra confunde. Fundo bem mais escuro que a peça (cinza) já sai certo, não mexe */
    const D=!parecida?0:Math.max(8,Math.round(Math.max(W,H)*.03)),prof=new Uint16Array(W*H),f2=new Int32Array(W*H);let i2=0,e2=0;
    const ok=(q,p)=>!fundo[q]&&op(q)&&satP(q)<.12&&lumP(q)<=refL+3&&lumP(q)<=lumP(p)+1&&dif(p,q)<12; /* só desce de claridade: a sombra escurece até a peça; o tecido começa clareando */
    for(let p=0;p<W*H;p++)if(fundo[p]){const px=p%W;if((px>0&&!fundo[p-1])||(px<W-1&&!fundo[p+1])||(p>=W&&!fundo[p-W])||(p<W*(H-1)&&!fundo[p+W]))f2[e2++]=p}
    while(i2<e2){const p=f2[i2++],px=p%W;if(prof[p]>=D)continue;for(const q of[px>0?p-1:-1,px<W-1?p+1:-1,p>=W?p-W:-1,p<W*(H-1)?p+W:-1])if(q>=0&&ok(q,p)){fundo[q]=1;prof[q]=prof[p]+1;f2[e2++]=q}}}
  for(let p=0;p<W*H;p++)if(fundo[p])a[p*4+3]=0;
  // borda suave: pixel claro encostado no fundo fica meio transparente
  for(let p=W;p<W*(H-1);p++)if(!fundo[p]&&op(p)&&(fundo[p-1]||fundo[p+1]||fundo[p-W]||fundo[p+W])&&dif(p,p)===0&&Math.abs(a[p*4]-ref[0])+Math.abs(a[p*4+1]-ref[1])+Math.abs(a[p*4+2]-ref[2])<90)a[p*4+3]=128;
  limparRecorte(a,W,H,o0);
  x.putImageData(im,0,0);return true}
function separarFoto(c){tirarFundo(c);const W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data,op=(i,j)=>d[(j*W+i)*4+3]>30;
  /* v113: procura as duas peças pelo formato (dois pedaços grandes de tecido), não só pela proporção da foto. Antes, quando sobrava
     uma névoa meio transparente no vão (recorte com IA) ou a foto era mais estreita, não separava: ficava uma peça só,
     e a outra peça ia junto com os cabides */
  {const s=Math.max(1,Math.round(Math.max(W,H)/400)),w=Math.ceil(W/s),h=Math.ceil(H/s),m=new Uint8Array(w*h);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const y=Math.min(H-1,j*s);let t=0;for(;t<s;t++){const x=Math.min(W-1,i*s+t);if(d[(y*W+x)*4+3]<=128)break}if(t===s)m[j*w+i]=1} /* célula cheia só se a linha toda for tecido: vão estreito entre as peças não some na redução */
    const lab=new Int32Array(w*h),fila=new Int32Array(w*h),pecas=[];let n=0,tot=0;
    for(let p0=0;p0<w*h;p0++){if(!m[p0]||lab[p0])continue;n++;let a=0,b=0,sx=0,x0=w,x1=0;lab[p0]=n;fila[b++]=p0;
      while(a<b){const p=fila[a++],px=p%w;sx+=px;if(px<x0)x0=px;if(px>x1)x1=px;for(const q of[px>0?p-1:-1,px<w-1?p+1:-1,p-w,p+w])if(q>=0&&q<w*h&&m[q]&&!lab[q]){lab[q]=n;fila[b++]=q}}
      pecas.push({n:b,cx:sx/b,x0,x1});tot+=b}
    const g=pecas.filter(q=>q.n>tot*.15).sort((u,v)=>u.cx-v.cx);
    if(g.length>=2){const A=g[0],B=g[g.length-1];let melhor=-1,menor=1e9;const ini=Math.round(A.cx*s),fim=Math.round(B.cx*s);
      for(let i=ini;i<fim;i++){let k=0;for(let j=0;j<H;j+=2)if(d[(j*W+i)*4+3]>128)k++;if(k<menor||(k===menor&&Math.abs(i-(ini+fim)/2)<Math.abs(melhor-(ini+fim)/2))){menor=k;melhor=i}}
      if(melhor>0)return {frente:cortar(c,0,melhor),costas:cortar(c,melhor,W)}}}
  if(W<H*.9)return {frente:c};let melhor=-1,menor=1e9;
  for(let i=Math.round(W*.35);i<Math.round(W*.65);i++){let n=0;for(let j=0;j<H;j+=2)if(op(i,j))n++;if(n<menor||(n===menor&&Math.abs(i-W/2)<Math.abs(melhor-W/2))){menor=n;melhor=i}}
  /* foto larga = frente e costas; foto mais estreita (regata, cropped, bolsa) também separa quando há um vão vazio no meio */
  /* v113: as duas peças encostando (sombra ou ponta da manga): o meio quase vazio (menos de 15% da coluna mais cheia) também separa,
     desde que cada lado tenha pelo menos um quarto da roupa */
  if(W<H*1.4&&menor>Math.max(2,H*.005)){let mx=0,esq=0,tot=0;for(let i=0;i<W;i+=2){let n=0;for(let j=0;j<H;j+=2)if(op(i,j))n++;if(n>mx)mx=n;tot+=n;if(i<melhor)esq+=n}
    if(!(menor<mx*.15&&esq>tot*.25&&tot-esq>tot*.25))return {frente:c}}
  return {frente:cortar(c,0,melhor),costas:cortar(c,melhor,W)}}
function soltos(a,b,W,H){ /* pedaços que não encostam no corpo principal da peça passam de a (peça) para b (cabide) */
  const N=W*H,lab=new Int32Array(N),fila=new Int32Array(N);let cor=0,maior=0,tamMaior=0,mud=false;
  for(let s0=0;s0<N;s0++){if(lab[s0]||a[s0*4+3]<30)continue;cor++;let ini=0,fim=0;fila[fim++]=s0;lab[s0]=cor;
    while(ini<fim){const q=fila[ini++],qx=q%W;for(const v of[qx>0?q-1:-1,qx<W-1?q+1:-1,q-W,q+W])if(v>=0&&v<N&&!lab[v]&&a[v*4+3]>=30){lab[v]=cor;fila[fim++]=v}}
    if(fim>tamMaior){tamMaior=fim;maior=cor}}
  /* v89: pedaço solto claro (fiapo de tecido ou de luz) não vira cabide: ficaria branco por cima da cor. Só pedaço escuro ou colorido (gancho, madeira) vai para o cabide */
  const sl=new Float64Array(cor+1),sn=new Float64Array(cor+1);for(let q=0;q<N;q++)if(lab[q]&&lab[q]!==maior){const p=q*4,mx=Math.max(a[p],a[p+1],a[p+2]),mn=Math.min(a[p],a[p+1],a[p+2]);sl[lab[q]]+=(mx>0&&(mx-mn)/mx>.18)?0:(a[p]+a[p+1]+a[p+2])/3;sn[lab[q]]++}
  for(let q=0;q<N;q++)if(lab[q]&&lab[q]!==maior&&sn[lab[q]]>tamMaior*.2)lab[q]=maior; /* v113: pedaço grande é peça (outra parte da roupa), nunca cabide */
  for(let q=0;q<N;q++)if(lab[q]&&lab[q]!==maior){const p=q*4;if(sl[lab[q]]/sn[lab[q]]<185){b[p]=a[p];b[p+1]=a[p+1];b[p+2]=a[p+2];b[p+3]=a[p+3]}a[p+3]=0;mud=true}
  return mud}
/* v89: separa no dobro do tamanho e reduz depois: a redução deixa as bordas lisas (sem serrilhado) */
/* v112: fio claro em volta da peça (sobra do fundo branco de uma foto já recortada): some o ponto da beira bem mais claro que o tecido logo para dentro */
function bordaClara(c){const W=c.width,H=c.height,x=c.getContext('2d'),im=x.getImageData(0,0,W,H),a=im.data,L=q=>(a[q*4]+a[q*4+1]+a[q*4+2])/3,op=q=>a[q*4+3]>=30;
  for(let passo=0;passo<8;passo++){const tira=[];
    for(let j=3;j<H-3;j++)for(let i=3;i<W-3;i++){const q=j*W+i;if(!op(q))continue;
      for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const f=q-dx-dy*W;if(op(f))continue; /* do lado de fora é transparente */
        const d1=q+dx*3+dy*3*W,d2=q+dx*5+dy*5*W;if(op(d1)&&op(d2)&&L(q)>Math.max(L(d1),L(d2))+(a[q*4+3]<230?10:22)){tira.push(q);break}}}
    if(!tira.length)break;for(const q of tira)a[q*4+3]=0}
  x.putImageData(im,0,0)}
function separarLado(src,max){const s2=Math.min(1,2*max/Math.max(src.width,src.height)),g=document.createElement('canvas');g.width=Math.round(src.width*s2);g.height=Math.round(src.height*s2);const gx=g.getContext('2d');gx.imageSmoothingQuality='high';gx.drawImage(src,0,0,g.width,g.height);bordaClara(g);
  const cg=tirarCabide(g),s=Math.min(1,max/Math.max(src.width,src.height)),red=c=>{if(!c)return null;const k=document.createElement('canvas');k.width=Math.round(src.width*s);k.height=Math.round(src.height*s);const kx=k.getContext('2d');kx.imageSmoothingQuality='high';kx.drawImage(c,0,0,k.width,k.height);return k};
  return {peca:red(g),cab:red(cg)}}
function tirarCabide(c){const W=c.width,H=c.height,x=c.getContext('2d'),im=x.getImageData(0,0,W,H),a=im.data;
  const cab=document.createElement('canvas');cab.width=W;cab.height=H;const cx=cab.getContext('2d'),ci=cx.createImageData(W,H),b=ci.data;
  const sat=i=>{const mx=Math.max(a[i],a[i+1],a[i+2]),mn=Math.min(a[i],a[i+1],a[i+2]);return mx?(mx-mn)/mx:0};
  const fino=new Uint8Array(H);for(let j=0;j<H;j++){let n=0;for(let i=0;i<W;i++){const p=(j*W+i)*4;if(a[p+3]>30&&sat(p)<.18)n++}fino[j]=n>0&&n<W*.06?1:0} // linhas só com o gancho
  /* v112: só há cabide quando aparece a madeira (cor forte). Sem ela, as linhas finas são alças da peça (alça a fio), não o gancho */
  let madeira=0;for(let p=0;p<a.length;p+=4)if(a[p+3]>=30&&sat(p)>.22)madeira++;if(madeira<W*H*.002){x.putImageData(im,0,0);return null}
  let tem=false;for(let p=0,q=0;p<a.length;p+=4,q++){if(a[p+3]<30)continue;const j=(q/W)|0;
    const lum=(a[p]+a[p+1]+a[p+2])/3;if(sat(p)>.22||(fino[j]&&lum<190)){ /* gancho é escuro; a ponta clara do ombro fica na camiseta (para tingir) */b[p]=a[p];b[p+1]=a[p+1];b[p+2]=a[p+2];b[p+3]=a[p+3];a[p+3]=0;tem=true}}
  /* v88: o contorno claro do cabide (fio de luz na beira da madeira) não é peça: some o que está colado no cabide e no fundo ao mesmo tempo */
  if(tem){const R=3,perto=(p,f)=>{const i=p%W,j=(p/W)|0;for(let dj=-R;dj<=R;dj++){const jj=j+dj;if(jj<0||jj>=H)continue;for(let di=-R;di<=R;di++){const ii=i+di;if(ii<0||ii>=W)continue;if(f(jj*W+ii))return true}}return false};
    const ehCab=q=>b[q*4+3]>=30,ehFundo=q=>a[q*4+3]<30&&b[q*4+3]<30,tira=[];
    for(let q=0;q<W*H;q++)if(a[q*4+3]>=30&&perto(q,ehCab)&&perto(q,ehFundo))tira.push(q);for(const q of tira)a[q*4+3]=0}
  if(soltos(a,b,W,H))tem=true;
  x.putImageData(im,0,0);cx.putImageData(ci,0,0);return tem?cab:null}
$('#da-foto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('#da-prev').innerHTML='<span class="aviso">Separando frente e costas…</span>';
  const c=await lerFoto(f,2400);$('#da-prev').innerHTML='<span class="aviso">Separando frente e costas…</span>';const p=separarFoto(c);artImgs={};for(const l of['frente','costas'])if(p[l]){const r=separarLado(p[l],1000);artImgs[l+'Cab']=r.cab;artImgs[l]=r.peca}prevArt();try{linPrep()}catch(e){console.error(e)}};
/* uma foto para cada lado (quando a foto lado a lado não separa certo) */
for(const[id,l]of[['#da-foto-fr','frente'],['#da-foto-co','costas']])$(id).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  $('#da-prev').innerHTML='<span class="aviso">Preparando a foto…</span>';const c=await lerFoto(f,2400);tirarFundo(c);const r=separarLado(c,1000);artImgs[l+'Cab']=r.cab;artImgs[l]=r.peca;prevArt();try{linPrep()}catch(e){console.error(e)}};
$('#dlg-art').addEventListener('close',()=>fecharArt($('#dlg-art').returnValue));
function fecharArt(v){const k=artAberto;artAberto=null;if(!k)return;
  if(v==='del'){if(P.artigo===k||pecas.some(p=>p.artigo===k)){toast('Há peças salvas que utilizam este mockup. Altere o artigo dessas peças antes de continuar.');return}if(!confirm('Apagar este mockup?'))return;ARTX[k]={apagado:1};salvarArtx();delete ART[k];listarMockups();atualizarTudo();return}
  if(v!=='ok')return;const novo=$('#dlg-art').dataset.novo;if(novo&&!artImgs.frente&&!artImgs.costas){toast('Selecione ao menos uma foto');return}
  const x=ARTX[k]=ARTX[k]||{};const num=id=>{const t=$(id).value.replace(',','.');return t===''?null:+t};
  x.mod=Date.now();x.nome=$('#da-nome').value.trim().toUpperCase()||'PEÇA NOVA';x.costura=novo?($('#da-cpad').checked?'':notasDlgTexto()):$('#da-cost').value.toUpperCase();if(novo&&$('#da-cpad').checked)x.costPad=1;if(novo){const tc=$('#da-tec').value.trim().toUpperCase();if(tc)x.tecido=tc;if($('#da-pub').value)x.pub=$('#da-pub').value}
  const peitoT=parseFloat(String($('#da-peito-cm').value||'').replace(',','.')),peito=peitoT>5&&peitoT<200?peitoT:50;x.img=x.img||{};x.idb=x.idb||{};const usouLin=!!LIN_G&&(LIN_M||artImgs.frente||artImgs.costas);
  if(artImgs.frente){const g=medirPNG(artImgs.frente,peito,ehSemManga(x.nome));x.esc=g.esc;x.geoFr={cx:g.cx,gola:g.gola,ombro:g.ombro,lado:g.lado,barra:g.barra,ladoB:g.sem?g.ladoB:undefined};x.idb.frente=1;delete x.img.frente;IDB.salvarImg({id:`${k}-frente-peca`,src:artImgs.frente.toDataURL('image/png')});if(artImgs.frenteCab){x.idb.frenteCab=1;IDB.salvarImg({id:`${k}-frente-cabide`,src:artImgs.frenteCab.toDataURL('image/png')})}else delete x.idb.frenteCab}
  if(artImgs.costas){const g=medirPNG(artImgs.costas,peito);if(!x.esc)x.esc=g.esc;x.geoCo={cx:g.cx,gola:g.gola};x.idb.costas=1;delete x.img.costas;IDB.salvarImg({id:`${k}-costas-peca`,src:artImgs.costas.toDataURL('image/png')});if(artImgs.costasCab){x.idb.costasCab=1;IDB.salvarImg({id:`${k}-costas-cabide`,src:artImgs.costasCab.toDataURL('image/png')})}else delete x.idb.costasCab}
  /* linhas conferidas por ele: valem mais que as achadas sozinhas, e não são medidas de novo ao abrir */
  if(usouLin){if(LIN_G.frente){const f=LIN_G.frente;x.geoFr={cx:f.cx,gola:f.gola,ombro:f.ombro,lado:f.lado,barra:f.barra,ladoB:f.ladoB};x.esc=2*(f.lado-f.cx)/peito}
    if(LIN_G.costas){x.geoCo={cx:LIN_G.costas.cx,gola:LIN_G.costas.gola};if(!LIN_G.frente&&!x.esc)x.esc=10}x.peito=peito;x.geoV2=1;x.geoV3=1}
  if((artImgs.frente||artImgs.costas)&&!usouLin){x.peito=x.peito||peito;consertarGeo(x,artImgs.frente||IMG[`${k}-frente-peca`],artImgs.costas||IMG[`${k}-costas-peca`])}
  else if(!ART0[k]&&!x.rep80&&geoRuim(x))consertarGeo(x,artImgs.frente||IMG[`${k}-frente-peca`],artImgs.costas||IMG[`${k}-costas-peca`]);
  if(!salvarArtx())return;
  aplicarArtx();if(usouLin){for(const k2 in miniCache)delete miniCache[k2];vistaCache.clear()}for(const l of['frente','costas'])if(artImgs[l]){const im=artImgs[l];im.fk=claridade(im);IMG[`${k}-${l}-peca`]=im;IMG[`${k}-${l}-cabide`]=artImgs[l+'Cab']||null}
  if($('#dlg-art').dataset.dif){x.dif=1;if($('#da-gola').value==='S')x.golaDif=1;else delete x.golaDif}const comMed=$('#dlg-art').dataset.dif?false:(novo?$('#da-med').checked:!x.semMed);if(comMed)delete x.semMed;else x.semMed=1;salvarArtx();
  const novoMed=novo&&!$('#dlg-art').dataset.dif;if(novoMed){MEDX[k]=medNovo(k,$('#da-pub').value||'ADULTO',x.nome);gravar('medidas',MEDX);aplicarMed()}else if(comMed&&!MEDX[k]){MEDX[k]={...medDe(k),nome:x.nome};gravar('medidas',MEDX);aplicarMed()}
  if(MEDX[k]&&MEDX[k].nome!==x.nome){MEDX[k].nome=x.nome;gravar('medidas',MEDX)}
  listarMockups();atualizarTudo();if(!novo)toast('Mockup salvo');
  /* mockup novo: já abre na lista, para conferir os lugares das estampas e preencher as medidas sem procurar */
  if(novo){const d=[...document.querySelectorAll('#mk-lista details.mk-art')].find(e=>e.dataset.k===k);if(d){d.open=true;abrirMk(d);setTimeout(()=>d.scrollIntoView({block:'start',behavior:'smooth'}),60)}
    toast(novoMed?'Mockup salvo. Falta conferir onde ficam as estampas e preencher as medidas, logo abaixo.':'Produto diferenciado salvo. Falta conferir onde ficam as estampas e escrever as medidas, logo abaixo.')}}

// ---------- cores ----------
const FAMS=[['AM','AMARELO'],['AZ','AZUL'],['BG','BEGE'],['BO','BORDÔ'],['CH','CHUMBO'],['CL','CORAL'],['CQ','CAQUI'],['CZ','CINZA'],['LJ','LARANJA'],['LS','LILÁS'],['MR','MARROM'],['RS','ROSA'],['RX','ROXO'],['VD','VERDE'],['VM','VERMELHO']];
/* v153: mais cores para escolher; o nome salvo é COR + CÓDIGO, exatamente como está escrito (nada é trocado nem inventado) */
const CORES_BASE=['AMARELO','AZUL','AZUL MARINHO','BEGE','BORDÔ','BRANCO','CAQUI','CHUMBO','CINZA','CORAL','LARANJA','LILÁS','MARROM','MOSTARDA','OFF WHITE','PRETO','ROSA','TERRACOTA','TURQUESA','VERDE','VERDE MILITAR','VERMELHO','VINHO']; // v154: lista mais curta (escolha do JOTTA); cor antiga com outro nome continua igual, o resto vai para o Código
function partesCor(tipo,c){const n=String(c.n||'').trim().toUpperCase().replace(/\s+/g,' ');
  const fam=[...CORES_BASE].sort((a,b)=>b.length-a.length).find(f=>n===f||n.startsWith(f+' '))||'';
  return {fam,cod:n.slice(fam.length).trim()}}
function comporCor(tipo){const fam=$('#dc-fam').value,cod=$('#dc-cod').value.trim().toUpperCase().replace(/\s+/g,' ');
  if(tipo==='pant')return nomeCor('pant',fam,cod);return [fam,cod].filter(Boolean).join(' ')}
['#dc-fam','#dc-cod'].forEach(id=>$(id).addEventListener('input',()=>{if(editando)$('#dc-final').textContent=comporCor(editando.tipo)}));
$('#dc-fam').innerHTML='<option value="">—</option>'+CORES_BASE.map(n=>`<option>${n}</option>`).join('');
function listarCores(){const q=semAcento($('#c-busca').value||'');
  for(const t of['ting','pant']){const l=cores[t].map((c,i)=>[c,i]);$('#c-'+t).innerHTML=(ORD['c-ord']==='cart'?l:ordenar(l,'c-ord',{az:([c])=>c.n})).map(([c,i])=>semAcento(c.n).includes(q)?`<button class="cor" data-ed="${t}|${i}"><i style="background:${esc(c.h)}"></i>${esc(c.n)}${c.pantone?` <small style="opacity:.6">· PANTONE ${esc(c.pantone)}</small>`:''}${c.obs?` <small style="opacity:.6">· ${esc(c.obs)}</small>`:''}</button>`:'').join('')}
}
$('#c-busca').addEventListener('input',listarCores);
for(const[id,fn]of[['s-ord',()=>listar()],['fg-ord',()=>listarFichas()],['mg-ord',()=>listarMapas()],['e-ord',()=>listarEst()],['mk-ord',()=>listarMockups()],['c-ord',()=>listarCores()]]){const s=$('#'+id);if(!s)continue;s.value=ORD[id]||'az';if(!s.value)s.value='az';s.onchange=()=>{ORD[id]=s.value;gravar('ordem',ORD);fn()}}
function nomeCor(tipo,nome,cod){nome=nome.trim().toUpperCase();cod=cod.trim().toUpperCase();
  if(tipo==='pant'&&/\d$/.test(cod))cod+='U'; // Pantone: código termina sempre em U
  if(tipo==='pant'&&!cod&&/\d$/.test(nome))nome+='U';
  return [nome,cod].filter(Boolean).join(' ')}
let editando=null,hsv=[0,0,.5];
function abrirCor(tipo,i,sel,nomeSugerido){
  editando={tipo,i,sel};const c=i!=null?cores[tipo][i]:{n:nomeSugerido||'',h:'#888888'};
  $('#dc-tit').textContent=(i!=null?'Editar cor':'Nova cor')+(tipo==='ting'?' de tingimento':' de estampa (Pantone)');
  const pc=partesCor(tipo,c);$('#dc-fam').value=pc.fam||'';$('#dc-cod').value=pc.cod||'';$('#dc-ptn').value=tipo==='ting'?(c.pantone||''):'';$('#dc-obs').value=c.obs||'';
  $('#dc-cod-l').firstChild.textContent=tipo==='pant'?'Código Pantone':'Código';$('#dc-final').textContent=comporCor(tipo)||c.n;
  $('#dc-del').style.display=i!=null?'':'none';
  $('#dc-dica').textContent=tipo==='pant'?'O código Pantone sai com U no final (ex.: 2945 → 2945U).':'';
  $('#cartela').innerHTML=tipo==='ting'?CARTELA.map(n=>`<option value="${esc(n.toUpperCase())}">`).join(''):'';
  travarForm($('#form-cor'),i!=null&&!podeMudar('cores2',tipo+'~'+c.n));hsv=rgb2hsv(...hex2rgb(c.h));$('#dlg-cor').showModal();pintarSel();
}
function hex2rgb(h){h=String(h).replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16)||0;return[(n>>16)&255,(n>>8)&255,n&255]}
function rgb2hsv(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,mx?d/mx:0,mx]}
function hsv2hex(h,s,v){const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return '#'+[f(5),f(3),f(1)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
function pintarSel(semHex){const SV=$('#dc-sv'),HU=$('#dc-h'),x=SV.getContext('2d'),W=SV.width,H=SV.height;
  x.fillStyle=hsv2hex(hsv[0],1,1);x.fillRect(0,0,W,H);let g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.lineWidth=3;x.strokeStyle=hsv[2]>.55&&hsv[1]<.5?'#000':'#fff';x.beginPath();x.arc(hsv[1]*W,(1-hsv[2])*H,8,0,7);x.stroke();
  const y=HU.getContext('2d'),gh=y.createLinearGradient(0,0,HU.width,0);for(let i=0;i<=6;i++)gh.addColorStop(i/6,hsv2hex(i*60%360,1,1));y.fillStyle=gh;y.fillRect(0,0,HU.width,HU.height);
  y.strokeStyle='#000';y.lineWidth=3;y.strokeRect(hsv[0]/360*HU.width-3,1.5,6,HU.height-3);
  const hex=hsv2hex(...hsv);if(!semHex)$('#dc-hex').value=hex;$('#dc-amostra').style.background=hex}
function arrastar(el,fn){const mv=e=>{const r=el.getBoundingClientRect();fn(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)));pintarSel()};
  el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);mv(e);el.onpointermove=mv});el.addEventListener('pointerup',()=>el.onpointermove=null)}
arrastar($('#dc-sv'),(x,y)=>{hsv[1]=x;hsv[2]=1-y});arrastar($('#dc-h'),x=>{hsv[0]=Math.min(359.9,x*360)});
$('#dc-hex').addEventListener('input',e=>{let v=e.target.value.trim();if(!v.startsWith('#'))v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v)){hsv=rgb2hsv(...hex2rgb(v));pintarSel(1)}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-nova],[data-ed]');if(!b)return;
  if(b.dataset.nova)abrirCor(b.dataset.nova);else{const[t,i]=b.dataset.ed.split('|');abrirCor(t,+i)}});
$('#dlg-cor').addEventListener('close',()=>{
  const v=$('#dlg-cor').returnValue,{tipo,i,sel}=editando||{};if(!tipo)return;editando=null;
  const n=comporCor(tipo),h=hsv2hex(...hsv),obs=$('#dc-obs').value.trim().toUpperCase();let feito=null;
  const pantone=tipo==='ting'?$('#dc-ptn').value.trim().toUpperCase():'';if(v==='ok'&&n){if(i!=null){const velho=cores[tipo][i].n;cores[tipo][i]={n,h,obs,pantone};trocarNomeCor(tipo,velho,n)}else{const j=cores[tipo].findIndex(c=>c.n===n);if(j>=0){cores[tipo][j].h=h;cores[tipo][j].obs=obs;cores[tipo][j].pantone=pantone}else cores[tipo].push({n,h,obs,pantone})}feito=n}
  if(v==='del'&&i!=null){if(!confirm('Apagar a cor '+cores[tipo][i].n+'?'))return;cores[tipo].splice(i,1)}
  gravar('cores2',cores);for(const k in cacheURL)delete cacheURL[k];for(const k in cacheMini)delete cacheMini[k];
  if(sel&&feito){garantirOpcao(sel,feito);sel.value=feito;sel.dispatchEvent(new Event('change',{bubbles:true}))}
  atualizarTudo();
});
function trocarNomeCor(tipo,velho,novo){if(velho===novo)return;const tr=q=>{if(tipo==='ting'){if(q.ting===velho)q.ting=novo}else{['fr','co'].forEach(k=>{if(q[k]&&q[k].cor===velho)q[k].cor=novo});['barraCor','sereiaCor','carimboCor'].forEach(k=>{if(q[k]===velho)q[k]=novo});(q.extras||[]).forEach(x=>{if(x.cor===velho)x.cor=novo})}};
  tr(P);pecas.forEach(tr);gravar('pecas',pecas);gravar('atual',P)}
function atualizarTudo(){window.verDesenho=(window.verDesenho||0)+1;montarForm();desenharExtras();preencher();pintarEditor();listarCores();if($('#t-pedido').classList.contains('on')&&pedido&&pedido.ids)mostrarPedido()}

// ---------- subir arquivo de estampa / carimbo ----------
let subindo=null,upImg=null;
function abrirUp(sel,car){subindo={sel,car:sel?sel.classList.contains('selcar')||sel.id==='pd-car':!!car};upImg=null;$('#du-prev').innerHTML='<span class="aviso">Nenhuma imagem</span>';$('#du-nome').value='';$('#du-semcor').checked=false;$('#du-larg').value=subindo.car?'8':'10';
  $('#du-tit').textContent=subindo.car?'Subir carimbo interno':'Subir arquivo de estampa';$('#dlg-up').showModal()}
async function lerPDF(f){const pdfjs=await import('./arquivos/pdfjs/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc=new URL('arquivos/pdfjs/pdf.worker.min.mjs',location.href).href;
  const doc=await pdfjs.getDocument({data:new Uint8Array(await f.arrayBuffer())}).promise,pg=await doc.getPage(1),v1=pg.getViewport({scale:1});
  const sc=Math.min(10,2400/Math.max(v1.width,v1.height)),vp=pg.getViewport({scale:sc}),c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);
  await pg.render({canvasContext:c.getContext('2d'),canvas:c,viewport:vp,background:'rgba(0,0,0,0)'}).promise;return {c,cmPorPx:2.54/72/sc}}
function lerImagem(f){return new Promise((ok,erro)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,2400/Math.max(im.width,im.height)),c=document.createElement('canvas');
  c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok({c,cmPorPx:0})};im.onerror=erro;im.src=r.result};r.readAsDataURL(f)})}
/* v145: arte (estampa) que veio de fundo branco: apaga só os pontinhos CLAROS minúsculos que sobram soltos no vazio (restos do JPG). Pontos de verdade da arte (pingo do i, ponto final) são maiores e escuros, e ficam. */
function limparPontosArte(a,W,H){const N=W*H,lab=new Uint8Array(N),fila=new Int32Array(N);let total=0;for(let p=0;p<N;p++)if(a[p*4+3]>20)total++;if(!total)return;const lim=Math.max(6,Math.round(total*.00002));
  for(let s0=0;s0<N;s0++){if(lab[s0]||a[s0*4+3]<=20)continue;let i0=0,i1=0,soma=0;fila[i1++]=s0;lab[s0]=1;
    while(i0<i1){const p=fila[i0++],px=p%W;soma+=.3*a[p*4]+.59*a[p*4+1]+.11*a[p*4+2];if(i1>lim&&i0>lim)break;
      for(const q of[px>0?p-1:-1,px<W-1?p+1:-1,p>=W?p-W:-1,p<W*(H-1)?p+W:-1])if(q>=0&&!lab[q]&&a[q*4+3]>20){lab[q]=1;fila[i1++]=q}}
    if(i1<=lim&&soma/i1>170)for(let i=0;i<i1;i++)a[fila[i]*4+3]=0}}
async function processarArquivo(f){const pdf=/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name);const r=pdf?await lerPDF(f):await lerImagem(f);
  let c=r.c,larg=0;const x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height),a=d.data,W=c.width,H=c.height;let x0=W,x1=-1,y0=H,y1=-1;
  // só o branco que encosta na borda vira transparente (o branco DENTRO da arte, como uma logo branca num círculo preto, fica)
  const fundo=new Uint8Array(W*H),fila=new Int32Array(W*H);let fi=0,ff=0;const claro=p=>a[p*4+3]<20||(a[p*4]>235&&a[p*4+1]>235&&a[p*4+2]>235);
  const pus=p=>{if(!fundo[p]&&claro(p)){fundo[p]=1;fila[ff++]=p}};
  for(let i=0;i<W;i++){pus(i);pus((H-1)*W+i)}for(let j=0;j<H;j++){pus(j*W);pus(j*W+W-1)}
  while(fi<ff){const p=fila[fi++],px=p%W;if(px>0)pus(p-1);if(px<W-1)pus(p+1);if(p>=W)pus(p-W);if(p<W*(H-1))pus(p+W)}
  for(let p=0;p<W*H;p++)if(fundo[p])a[p*4+3]=0;
  limparPontosArte(a,W,H);
  let op=0,cl=0,es=0;
  for(let p=0;p<W*H;p++){const i=p*4;
    if(a[i+3]>10){const px=p%W,py=(p/W)|0;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}
    if(a[i+3]>200){op++;const l=.3*a[i]+.59*a[i+1]+.11*a[i+2];if(l>200)cl++;else if(l<90)es++}}
  x.putImageData(d,0,0);const knock=op>0&&cl/op>.03&&es/op>.1; // arte com claro e escuro: o claro vira "vazado" quando pinta de uma cor só
  if(x1>=x0){const w=x1-x0+1,h=y1-y0+1,s=Math.min(1,2000/Math.max(w,h)),k=document.createElement('canvas');k.width=Math.round(w*s);k.height=Math.round(h*s); // corta a sobra em volta
    k.getContext('2d').drawImage(c,x0,y0,w,h,0,0,k.width,k.height);if(r.cmPorPx)larg=Math.round(w*r.cmPorPx*10)/10;c=k}
  return {c,larg,pdf,knock}}
const miniCanvas=c=>{const v=document.createElement('canvas');v.width=c.width;v.height=c.height;v.getContext('2d').drawImage(c,0,0);v.style.maxHeight='110px';v.style.maxWidth='100%';return v};
$('#du-arq').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  $('#du-prev').innerHTML='<span class="aviso">Lendo o arquivo…</span>';
  let r;try{r=await processarArquivo(f)}catch(err){$('#du-prev').innerHTML='<span class="aviso">Não foi possível abrir este arquivo.</span>';return}
  upImg=r.c;upImg._knock=r.knock;if(r.larg)$('#du-larg').value=r.larg;$('#du-prev').innerHTML='';$('#du-prev').append(miniCanvas(r.c));
  if(r.pdf)$('#du-prev').insertAdjacentHTML('beforeend','<div class="aviso" style="width:100%;text-align:center">PDF lido em alta qualidade. A largura real veio do arquivo.</div>');
  if(!$('#du-nome').value)$('#du-nome').value=f.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').toUpperCase()};
let trocaArq=null;
$('#de-arq').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('#de-prev').innerHTML='<span class="aviso">Lendo o arquivo…</span>';
  try{trocaArq=await processarArquivo(f)}catch(err){$('#de-prev').innerHTML='<span class="aviso">Não foi possível abrir este arquivo.</span>';return}
  $('#de-prev').innerHTML='';$('#de-prev').append(miniCanvas(trocaArq.c));if(trocaArq.larg)$('#de-larg').value=trocaArq.larg;toast('Novo arquivo pronto. Selecione Salvar.')};
async function aplicarTroca(k){const r=trocaArq;trocaArq=null;if(!r)return;const E=EST[k]||{},w=+String($('#de-larg').value).replace(',','.')||r.larg||E.w||10,h=w*r.c.height/r.c.width;
  const u={k,nome:(INFO[k]&&INFO[k].nome)||nomeEst(k),w,h,src:r.c.toDataURL('image/png'),car:E.car?1:0,knock:r.knock?1:0};const i=UPS.findIndex(x=>x.k===k);const antes=UPS.slice();if(i>=0)UPS[i]=u;else UPS.push(u);
  try{await guardarUpImg(u);guardarUPS()}catch(e){UPS=antes;toast('O arquivo é grande demais para ser salvo neste aparelho');return}
  EST[k]={...E,nome:u.nome,w,h,up:1,knock:u.knock};IMG['e-'+k]=r.c;delete cacheURL[k];for(const c in cacheMini)if(c.startsWith(k+'|'))delete cacheMini[c];pintarEditor()}
$('#dlg-up').addEventListener('close',async()=>{const {sel,car}=subindo||{};subindo=null;if($('#dlg-up').returnValue!=='ok'||!upImg){if(sel)sel.dispatchEvent(new Event('voltar'));return}
  const nome=($('#du-nome').value||'ESTAMPA').toUpperCase(),w=+$('#du-larg').value||10,h=w*upImg.height/upImg.width,k='up:'+Date.now(),src=upImg.toDataURL('image/png');
  const u={k,nome,w,h,src,car:car?1:0,knock:upImg._knock?1:0};UPS.push(u);try{await guardarUpImg(u);guardarUPS()}catch(e){UPS.pop();toast('O arquivo é grande demais para ser salvo neste aparelho');return}
  EST[k]={nome:u.nome,w,h,car:u.car,up:1,knock:u.knock};IMG['e-'+k]=upImg;
  if($('#du-semcor').checked){INFO[k]={...(INFO[k]||{}),cor:'SEM COR'};gravar('estinfo',INFO)} /* v96: ilustração colorida entra sem aplicar cor */
  if(sel){garantirOpcao(sel,k);sel.querySelector(`option[value="${k}"]`).textContent=u.nome;sel.value=k;sel.dispatchEvent(new Event('change',{bubbles:true}))}
  atualizarTudo();if($('#t-estampas').classList.contains('on'))listarEst();abrirEst(k)});

// ---------- mais estampas (dentro da frente e das costas) ----------
function desenharExtras(){
  const A=ART[P.artigo];P.extras=P.extras||[];
  const op=(lista,v)=>{if(v&&!lista.some(([k])=>k===v))lista=[[v,v.startsWith('txt:')?v.slice(4).toUpperCase()+' (ALFABETO)':v],...lista];return lista.map(([k,t])=>`<option value="${esc(k)}"${k===v?' selected':''}>${esc(t)}</option>`).join('')};
  {
    $('#extras-todas').innerHTML=P.extras.map((x,i)=>(()=>{const lug=Object.keys((A.lugares||{})[x.lado]||{}).map(k=>[k,k.toUpperCase()]);
     return `<div class="extra${painelSel==='x'+i?' on':''}" data-i="${i}"><div class="topo">Estampa a mais ${i+1}<button type="button" class="btn perigo leve" data-rx="${i}">Tirar</button></div>
     <div class="linha">
      <label>Lado<select data-x="${i}" data-k="lado">${op([['frente','Frente'],['costas','Costas']],x.lado)}</select></label>
      <label>Onde<select data-x="${i}" data-k="onde">${op(lug,x.onde)}</select></label>
      <label>Estampa<select data-x="${i}" data-k="est" class="selest">${op(listaEst(),x.est)}</select></label>
      <label style="display:none">Ou digite um texto (vale apenas para esta peça)<input type="text" data-x="${i}" data-k="txt" value="${esc(x.est&&x.est.startsWith('txt:')&&!txtSalvo(x.est)?x.est.slice(4).toUpperCase():'')}"></label>
      <label>Cor só desta estampa<select data-x="${i}" data-k="cor" class="selpant">${op(listaCor('pant'),x.cor)}</select></label>
      <label>Tipo<select data-x="${i}" data-k="tipo">${op([['ESTAMPA','Estampa'],['BORDADO','Bordado']],x.tipo)}</select></label>
      <label>Quadro na ficha<select data-x="${i}" data-k="ordem">${op([['auto','Pela altura da estampa'],['antes','Em cima das outras'],['depois','Embaixo das outras']],x.ordem||'auto')}</select></label>
     </div>
     <label style="margin-top:10px">Localização (texto vermelho da ficha)<input type="text" data-x="${i}" data-k="loc" value="${esc(x.loc||'')}" placeholder="EX.: 5CM ABAIXO DA COSTURA DO OMBRO, CENTRALIZADA NA MANGA"></label>
     <label style="margin-top:10px">Tamanho no desenho<input type="range" min="0.2" max="80" step="0.1" data-xr="${i}" value="${(()=>{const el=posicoes(P,x.lado).find(e=>e.papel==='extra'+i);return el?Math.round(el.w/ART[P.artigo].esc*10)/10:5})()}" style="width:100%"><b data-xt="${i}" style="font-size:14px">${(()=>{const el=posicoes(P,x.lado).find(e=>e.papel==='extra'+i);return el?String(Math.round(el.w/ART[P.artigo].esc*10)/10).replace('.',',')+' cm':''})()}</b></label>
     </div>`})()).join('')}
  ligarBuscas();tilesEst();
}
/* v99: só a LARGURA (a que ele cadastra); a altura nunca aparece na ficha nem na lista */
function fmtCm(c){const f=v=>(Math.round(v*10)/10).toString().replace('.',',');return `${f(c[0])} CM`}
/* v119: estampa com número digitado ao cadastrar (Biblioteca > Estampas ou "Largura real"): esse número é o TAMANHO da ficha, também no infantil; sem número cadastrado, o infantil segue a tabela de arte por tamanho */
function tamTxt(k){garantirTexto(k);const E=EST[k],IL=+String((INFO[k]||{}).larg||'').replace(',','.');if(IL>0)return fmtCm([IL]);return E?fmtCm([E.up?E.w:(Math.round(E.w*2)/2||E.w),E.h]):''} /* v117: a medida da tabela de Estampas manda (carimbo e onde mais usar) */
document.addEventListener('click',e=>{const b=e.target.closest('[data-extra]');if(!b)return;const lado=b.dataset.extra,A=ART[P.artigo];P.extras=P.extras||[];
  P.extras.push({lado,onde:Object.keys(A.lugares[lado]||{})[lado==='frente'?1:0]||'',est:padEst('barra'),cor:P.corTodas||'BRANCO',tipo:'ESTAMPA',ordem:'auto',loc:'',tam:''});
  painelSel='x'+(P.extras.length-1);guardarP();desenharExtras();mostrarPainel();pintarEditor()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-npos]');if(!b)return;const v=(ART[P.artigo].novas||[])[+b.dataset.npos];if(!v)return;P.extras=P.extras||[];
  P.extras.push({lado:v.lado,onde:v.n,est:'',cor:P.corTodas||'BRANCO',tipo:'ESTAMPA',ordem:'auto',loc:'',tam:''});painelSel='x'+(P.extras.length-1);guardarP();desenharExtras();mostrarPainel();pintarEditor()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-rx]');if(!b)return;P.extras.splice(+b.dataset.rx,1);painelSel='fr';guardarP();desenharExtras();mostrarPainel();pintarEditor()});
// ---------- quadradinhos das estampas ----------
let painelSel='fr';
function tilesEst(){const t=(k,nome,est,sub)=>`<button type="button" class="tile${painelSel===k?' on':''}" data-tile="${k}"><span class="ti">${est&&IMG['e-'+est]!==undefined||est&&est.startsWith('txt:')?`<img src="${pretoURL(est)}" alt="">`:'<small>—</small>'}</span><b>${nome}</b><small>${esc(sub||'')}</small></button>`;
  const A=ART[P.artigo],SEM=A.sem||[];let h='';
  if(A.fr&&!(SEM.includes('fr')&&SEM.includes('mini')))h+=t('fr',String(P.fr.pos).startsWith('mini')?'Frente mini':'Frente',P.fr.est,P.fr.est?nomeEst(P.fr.est):'sem estampa');
  if(A.fr&&!SEM.includes('bar'))h+=t('barra','Barra',P.barra,P.barra?nomeEst(P.barra):'nada');
  if(A.co&&!SEM.includes('nuca'))h+=t('co','Costas',P.co.est,P.co.est?nomeEst(P.co.est):'sem estampa');
  if(!SEM.includes('car'))h+=t('car','Carimbo',P.carimbo,P.carimbo?nomeEst(P.carimbo):'sem carimbo');
  (P.extras||[]).forEach((x,i)=>h+=t('x'+i,(A.novas||[]).some(v=>v.n===x.onde)?esc(x.onde):'Mais '+(i+1),x.est,(x.onde||'').toUpperCase()));
  (A.novas||[]).forEach((v,i)=>{if(!(P.extras||[]).some(x=>x.onde===v.n&&x.lado===v.lado))h+=`<button type="button" class="tile" data-npos="${i}"><span class="ti"><small>+</small></span><b>${esc(v.n)}${v.dentro?' · DENTRO':''}</b><small>escolher estampa</small></button>`});
  h+=`<button type="button" class="tile mais" data-extra="${A.fr?'frente':'costas'}" title="Mais uma estampa">+<small style="font-size:10px">mais estampa</small></button>`;
  $('#tiles').innerHTML=h;if(!h.includes(`data-tile="${painelSel}"`)){const m=h.match(/data-tile="([^"]+)"/);if(m){painelSel=m[1];setTimeout(mostrarPainel)}}}
function mostrarPainel(){const p=painelSel[0]==='x'?'x':painelSel;$$('#b-est .pest').forEach(d=>d.classList.toggle('on',d.dataset.p===p));
  $$('#extras-todas .extra').forEach(d=>d.classList.toggle('on','x'+d.dataset.i===painelSel));$$('#tiles .tile').forEach(b=>b.classList.toggle('on',b.dataset.tile===painelSel))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tile]');if(!b)return;painelSel=b.dataset.tile;mostrarPainel()});
function mudouExtra(e){const t=e.target;if(t.dataset.x==null||!t.closest('#t-peca'))return false;if(t.value&&t.value.startsWith('__'))return true;const x=P.extras[+t.dataset.x];
  if(['est','txt'].includes(t.dataset.k)&&P.ov){const i=t.dataset.x;for(const c of['tam','cor','loc'])delete P.ov['x'+i+'.'+c]}
  if(t.dataset.k==='txt'){if(e.type!=='change')return true;const v=t.value.trim();x.est=v?'txt:'+v.toLowerCase():'';}
  else{x[t.dataset.k]=['loc','tam'].includes(t.dataset.k)?t.value.toUpperCase():t.value;if(t.dataset.k==='larg')x.tam='';if(t.dataset.k==='est'&&INFO[x.est]){const I=INFO[x.est];if(I.cor)x.cor=I.cor;if(I.tipo)x.tipo=I.tipo;if(I.loc&&!x.loc)x.loc=String(I.loc).toUpperCase()}
    if(t.dataset.k==='lado'){const L=(ART[P.artigo].lugares||{})[x.lado]||{};x.onde=Object.keys(L).find(k=>/manga/i.test(k))||Object.keys(L)[0]||'';x.dx=x.dy=0;if(e.type==='change'){guardarP();desenharExtras();pintarEditor()}return true}}
  if(e.type==='change'&&['est','txt','onde'].includes(t.dataset.k)){const k=padX(P,x);if(k&&PAD[k]){const d=PAD[k];x.dx=d.dx;x.dy=d.dy;x.vz=d.vz;x.larg=d.larg||''}} /* v95: estampa extra nova já nasce com o padrão do modelo */
  guardarP();if(e.type==='change'&&['est','txt','cor'].includes(t.dataset.k))desenharExtras();if(e.type==='change'||t.dataset.k==='larg')pintarEditor();return true}

// ---------- ler planilha (.xlsx sem biblioteca de fora) ----------
async function lerXLSX(buf){
  const u8=new Uint8Array(buf),dv=new DataView(buf);let eocd=-1;
  for(let i=u8.length-22;i>=Math.max(0,u8.length-70000);i--)if(dv.getUint32(i,true)===0x06054b50){eocd=i;break}
  if(eocd<0)throw new Error('arquivo');
  const n=dv.getUint16(eocd+10,true);let off=dv.getUint32(eocd+16,true);const files={};
  for(let k=0;k<n;k++){const met=dv.getUint16(off+10,true),csz=dv.getUint32(off+20,true),nl=dv.getUint16(off+28,true),el=dv.getUint16(off+30,true),cl=dv.getUint16(off+32,true),lo=dv.getUint32(off+42,true);
    const nome=new TextDecoder().decode(u8.subarray(off+46,off+46+nl));files[nome]={met,csz,lo};off+=46+nl+el+cl}
  const abrir=async nome=>{const f=files[nome];if(!f)return null;const nl=dv.getUint16(f.lo+26,true),el=dv.getUint16(f.lo+28,true);const d=u8.subarray(f.lo+30+nl+el,f.lo+30+nl+el+f.csz);
    if(f.met===0)return new TextDecoder().decode(d);
    const st=new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return await new Response(st).text()};
  const xml=t=>new DOMParser().parseFromString(t,'application/xml');
  const ss=[];const sst=await abrir('xl/sharedStrings.xml');
  if(sst)for(const si of xml(sst).getElementsByTagName('si'))ss.push([...si.getElementsByTagName('t')].map(t=>t.textContent).join(''));
  const folha=Object.keys(files).filter(f=>/^xl\/worksheets\/sheet\d+\.xml$/.test(f)).sort()[0];
  const doc=xml(await abrir(folha)),grade=[];
  for(const c of doc.getElementsByTagName('c')){const r=c.getAttribute('r'),m=r.match(/^([A-Z]+)(\d+)$/);if(!m)continue;
    let col=0;for(const ch of m[1])col=col*26+ch.charCodeAt(0)-64;col--;const row=+m[2]-1;
    const t=c.getAttribute('t'),v=c.getElementsByTagName('v')[0];let val='';
    if(t==='s')val=ss[+v?.textContent]??'';else if(t==='inlineStr')val=[...c.getElementsByTagName('t')].map(x=>x.textContent).join('');else val=v?v.textContent:'';
    if(val==='')continue;(grade[row]=grade[row]||[])[col]=val}
  return grade.map(r=>r||[]);
}
function lerColado(t){return t.replace(/\r/g,'').split('\n').map(l=>l.split('\t'))}

// ---------- entender a ficha de pedido ----------
const N=t=>semAcento(String(t??'').trim()).toUpperCase().replace(/\s+/g,' ');
const ROTULOS=['CLIENTE:','DATA:','PREVISAO ENTREGA:','CONTATO RESPONSAVEL:','VENDEDOR:','NUMERO PEDIDO FABRICA','NUMERO PEDIDO','N PEDIDO','Nº PEDIDO'];
const CHECK=['CHECK LIST CONTROLE DE PRODUCAO','FICHA DE PEDIDO','PLANILHA PEDIDO PARA FABRICA','FICHAS','DIMENSIONAMENTO DE ARTES','ARTES ENVIADAS PARA ESTAMPARIA','EMAIL FABRICA','CADASTRO PRODUTOS','IMPRESSAO ETIQUETAS','ENTREGUE FABRICA'];
function dataTxt(v){const n=+v;if(/^\d{5}(\.\d+)?$/.test(String(v))&&n>30000&&n<80000){const d=new Date(Date.UTC(1899,11,30)+n*864e5);return d.toISOString().slice(0,10).split('-').reverse().join('/')}return String(v).trim()}
function lerPedido(G){
  const cel=(r,c)=>(G[r]||[])[c]??'';const info={};
  // cabeçalho
  for(let r=0;r<G.length;r++)for(let c=0;c<(G[r]||[]).length;c++){const t=N(cel(r,c));if(!t)continue;
    const chave=t.startsWith('CLIENTE')?'cliente':t.startsWith('DATA')?'data':t.startsWith('PREVISAO')?'previsao':t.startsWith('CONTATO')?'contato':t.startsWith('VENDEDOR')?'vendedor':/^(NUMERO|N|Nº|NO\.?) ?(DO )?PEDIDO/.test(t)?'pedido':null;
    if(!chave||info[chave]!=null)continue;
    const ehRotulo=x=>ROTULOS.some(l=>N(x).startsWith(l.replace(':','')))||/^(CLIENTE|DATA|PREVISAO|CONTATO|VENDEDOR|PRODUTO)/.test(N(x));
    let v='';const mesma=String(cel(r,c)).split(':').slice(1).join(':').trim();if(mesma)v=mesma;
    if(!v)for(let k=c+1;k<c+8;k++){const x=cel(r,k);if(String(x).trim()){if(ehRotulo(x))break;v=x;break}}
    if(!v&&chave==='pedido'){const x=cel(r+1,c);if(String(x).trim()&&!ehRotulo(x))v=x}
    info[chave]=chave==='data'||chave==='previsao'?dataTxt(v):String(v).trim()}
  // tabela de produtos
  let hr=-1,col={};
  for(let r=0;r<G.length&&hr<0;r++){const row=G[r]||[];const i=row.findIndex(x=>N(x)==='PRODUTO');if(i>=0&&row.some(x=>N(x)==='COR')){hr=r;row.forEach((x,c)=>{if(String(x).trim())col[c]=N(x)})}}
  if(hr<0)return {erro:'Não achei a linha com PRODUTO e COR.'};
  const cPor=nome=>+Object.keys(col).find(c=>col[c]===nome);
  const cRef=+Object.keys(col).find(c=>/^(REF|REFERENCIA|COD|CODIGO)\.?$/.test(col[c]));
  const cProd=cPor('PRODUTO'),cCor=cPor('COR'),cEst=cPor('ESTAMPA'),cCE=cPor('COR ESTAMPA'),cEt=cPor('PRECO ETIQUETA');
  const tam={};for(const c in col){const m=col[c].match(/^(PP|P|M|G|2G|3G|4G)(\s*\/\s*\d+)?$/);if(m)tam[c]=m[1]}
  const conhecidas=new Set([cRef,cProd,cCor,cEst,cCE,cEt,...Object.keys(tam).map(Number)].filter(x=>!isNaN(x)));
  const ignorar=['TOTAL','PRECO FATURAMENTO','FINAL PEDIDO','VALOR FINAL'];
  const linhas=[];let vazias=0;
  for(let r=hr+1;r<G.length;r++){const pr=String(cel(r,cProd)).trim();
    if(/MOCKUPS? APROVADOS|DADOS PARA FATURAMENTO|^OBSERVA|^FORMA DE ENVIO|^CHECK LIST|^CONDICOES/.test(N(pr)))break;
    if(!pr){if(++vazias>3)break;continue}vazias=0;
    const grade={};for(const c in tam){const v=parseInt(cel(r,c));if(v)grade[tam[c]]=v}
    const notas=[];/* v146: a coluna PREÇO ETIQUETA é lida só para ser ignorada; preço não vai para a ficha (ele pediu) */
    (G[r]||[]).forEach((x,c)=>{if(conhecidas.has(c)||!String(x).trim())return;if(col[c]&&ignorar.includes(col[c]))return;if(!col[c]&&/^[\d.,]+$/.test(String(x).trim()))return;notas.push(String(x).trim())});
    linhas.push({ref:isNaN(cRef)?'':String(cel(r,cRef)).trim(),produto:pr,cor:String(cel(r,cCor)).trim(),estampa:String(cel(r,cEst)).trim(),corEst:String(cel(r,cCE)).trim(),grade,notas})}
  // anotações soltas perto da tabela (ex.: VAI TAG), antes de MOCKUPS / FATURAMENTO
  const soltas=[];let fim=G.length;
  for(let r=hr+1;r<G.length;r++)if((G[r]||[]).some(x=>/MOCKUPS? APROVADOS|DADOS PARA FATURAMENTO/.test(N(x)))){fim=r;break}
  const linhasProd=new Set();for(let r=hr+1;r<fim;r++)if(String(cel(r,cProd)).trim())linhasProd.add(r);
  for(let r=0;r<fim;r++){if(r===hr||linhasProd.has(r))continue;(G[r]||[]).forEach((x,c)=>{const t=String(x).trim(),n=N(t);if(!t||/^[\d.,R$ ]+$/.test(t))return;
    if(r<hr){if(ROTULOS.some(l=>n.startsWith(l.replace(':',''))))return;if(Object.values(info).includes(t)||Object.values(info).includes(dataTxt(x)))return;if(n==='PEDIDO PROJETO'||/^(DATA|CLIENTE|VENDEDOR|CONTATO|PREVISAO)/.test(n))return}
    soltas.push(t)})}
  // observações
  const obs=[...soltas];
  for(let r=0;r<G.length;r++)for(let c=0;c<(G[r]||[]).length;c++){if(!N(cel(r,c)).startsWith('OBSERVA'))continue;
    for(let rr=r;rr<G.length;rr++)for(let cc=c;cc<(G[rr]||[]).length;cc++){if(rr===r&&cc===c)continue;const x=String(cel(rr,cc)).trim();if(x&&!CHECK.includes(N(x)))obs.push(x)}}
  return {info,linhas,obs};
}
// ---------- casar o que a planilha diz com o que o site conhece ----------
const PALAVRAS={ // pistas do nome do produto → artigo (quanto mais pistas, mais certo)
 'camiseta-unissex':[[/CAMISETA|CAMISA|T-?SHIRT|BLUSA/,1],[/UNISSEX|UNI\b|BASICA|TRADICIONAL/,2]],
 'camiseta-over':[[/OVER/,4],[/CAMISETA/,1]],
 'manga-longa':[[/MANGA LONGA|M\.? ?LONGA|ML\b/,4],[/CAMISETA/,1],[/LYCRA/,-5]],
 'lycra-manga-longa':[[/LYCRA|UV|PROTECAO/,5]],
 'slim-gola-v':[[/SLIM/,4],[/GOLA V|DECOTE V|\bV\b/,3],[/BABY ?LOOK|BBLOOK/,1]],
 'vestido-manga':[[/VESTIDO/,4],[/MANGA/,1]],
 'cropped-manga':[[/CROP/,3],[/MANGA/,1],[/REGATA|RIBANA|FIO|NADADOR/,-2]],
 'cropped-afio':[[/CROP/,3],[/REGATA/,1],[/A FIO|FIO|NADADOR/,2]],
 'cropped-ribana':[[/CROP/,3],[/RIBANA|CANELADA/,3]],
 'regata-friso':[[/FRISO/,5],[/REGATA/,1]],
 'regata-machao':[[/MACHAO/,5],[/REGATA/,2],[/A FIO|FIO/,1],[/CROP/,-5]],
 'regata-ribana':[[/RIBANA|CANELADA/,3],[/REGATA/,1],[/CROP/,-5]]};
function acharArtigo(t){const x=N(t);let melhor=null,pts=0;
  for(const [a,ps] of Object.entries(PALAVRAS)){const v=ps.reduce((s,[re,w])=>s+(re.test(x)?w:0),0);if(v>pts){pts=v;melhor=a}}
  return melhor}
function codigos(t){return (N(t).match(/\d{3,5}/g)||[])}
const SIGLAS=/^(AZ|VD|RS|VM|LJ|AM|CZ|CH|RX|LS|CL|MR|BO|CQ|BG)$/;
const palavras=t=>N(t).replace(/[^A-Z ]/g,' ').split(' ').filter(w=>w.length>=3&&!SIGLAS.test(w));
function perto(a,b){if(a===b)return true;if(a.length<4||b.length<4||Math.abs(a.length-b.length)>1)return false;let i=0,j=0,d=0;
  while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++d>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return d+(a.length-i)+(b.length-j)<=1}
function acharCor(tipo,t){
  const x=N(t);if(!x)return null;const cs=cores[tipo];
  let c=cs.find(c=>N(c.n)===x);if(c)return {n:c.n,certo:true};
  const cod=codigos(t);if(cod.length){c=cs.find(c=>codigos(c.n).some(k=>cod.includes(k)));if(c)return {n:c.n,certo:true}}
  const ps=palavras(t);let melhor=null,pts=0;
  for(const c of cs){const pc=palavras(c.n+' '+(c.al||''));const v=ps.filter(w=>pc.some(q=>perto(w,q))).length;if(v>pts){pts=v;melhor=c}}
  if(melhor&&pts>=1&&!(ps.length===1&&/^(AZUL|VERDE|ROSA|VERMELHO|LARANJA|AMARELO|CINZA|ROXO|BEGE|MARROM)$/.test(ps[0])))return {n:melhor.n,certo:false};
  return null}
function acharEstampa(t){const x=N(t);if(!x)return null;return Object.keys(EST).find(k=>!EST[k].ref&&N(EST[k].nome).split(' (')[0]===x||N(k).replace(/-/g,' ')===x)||null}
let pedido=ler('pedido',null);
function revisar(G){try{revisar0(G)}catch(err){$('#pd-rev').innerHTML=`<div class="vazio">Não foi possível montar as peças (${esc(err.message||err)}). Envie uma captura de tela desta mensagem.</div>`;$('#pd-rev').scrollIntoView({behavior:'smooth'})}}
function revisar0(G){
  const r=lerPedido(G);if(obsGrade){r.obs=obsGrade;obsGrade=null}if(r.erro){$('#pd-rev').innerHTML=`<div class="vazio">${esc(r.erro)} Confira se copiou a planilha inteira.</div>`;return}
  pedido=r;r.carimbo='';r.carimboCor='GREY 3C';const novasT=[],novasP=[],al={};
  const pcs=r.linhas.map((l,i)=>{
    const a=[];const artigo=acharArtigo(l.produto);if(!artigo)a.push(`Não reconheci o produto “${l.produto}”: usei camiseta unissex. Se não for, troque o artigo.`);
    let ct=acharCor('ting',l.cor);if(!ct){const cart=CARTELA.find(n=>codigos(n).some(k=>codigos(l.cor).includes(k)));
      const nome=(cart||l.cor).toUpperCase();if(nome&&!cores.ting.some(c=>c.n===nome)&&!novasT.includes(nome))novasT.push(nome);ct={n:nome};a.push(`Cor “${l.cor}” não está cadastrada: escolha ou crie a cor em Tingimento.`)}
    let est=acharEstampa(l.estampa);
    if(l.estampa&&!est&&!/ILUSTRAD|LOGO|ARTE DO CLIENTE/.test(N(l.estampa))){est='txt:'+l.estampa.trim().toLowerCase();garantirTexto(est);const f=(EST[est]||{}).faltou||[];if(f.length)a.push(`Escrevi “${l.estampa}” com o alfabeto, mas não tenho a letra ${f.join(', ').toUpperCase()}.`)}
    else if(l.estampa&&!est)a.push(`A estampa “${l.estampa}” é arte do cliente: suba o arquivo em Estampa.`);
    let cp=acharCor('pant',l.corEst);if(!cp&&l.corEst){const nome=nomeCor('pant',l.corEst,'');if(!cores.pant.some(c=>c.n===nome)&&!novasP.includes(nome))novasP.push(nome);cp={n:nome};a.push(`Cor da estampa “${l.corEst}” é nova: clique nela para escolher o tom.`)}
    const q=pecaDoPedido({...l,artigo:artigo||'camiseta-unissex',ting:ct.n,est,cp:cp?cp.n:'BRANCO'},i);al[q.id]=a;return q});
  novasT.forEach(n=>cores.ting.push({n,h:'#bdbdbd'}));novasP.forEach(n=>cores.pant.push({n,h:'#9e9e9e'}));gravar('cores2',cores);
  r.ids=pcs.map(q=>q.id);r.alertas=al;pecas=[...pcs,...pecas.filter(p=>!p.rascunho||mapa.itens.includes(p.id))];gravar('pecas',pecas);lote=r.ids.slice();gravar('lote',lote);gravar('pedido',{info:r.info,obs:r.obs,ids:r.ids,alertas:al,carimbo:'',carimboCor:'GREY 3C'});
  $('#pl-cli').value=r.info.cliente||'';$('#pl-num').value=r.info.pedido||'';$('#pl-obs').value=(r.obs||[]).join('\n');
  montarForm();mostrarPedido();setTimeout(()=>$('#pd-rev').scrollIntoView({behavior:'smooth'}),50);
}
function pecaDoPedido(l,i){
  const A=ART[l.artigo],q=novaPeca();
  Object.assign(q,{id:'p'+Date.now()+'_'+i,artigo:l.artigo,ting:l.ting,tingTexto:l.cor.toUpperCase(),modelo:'',
    nome:[pedido.info.cliente,l.estampa].filter(Boolean).join(' - ').toUpperCase(),pedido:(pedido.info.pedido||'').toUpperCase(),previsao:(pedido.info.previsao||'').toUpperCase(),
    colecao:'PROJETO',ref:(l.ref||'').toUpperCase(),rascunho:1,costura:A.costura,grade:{},produto:l.produto,notas:l.notas,
    obs:[...l.notas,...pedido.obs].join('\n').toUpperCase()});
  q.fr={est:A.fr?(l.est||''):'',pos:'frontal',cor:l.cp,dist:A.frontal,tipo:'ESTAMPA'};
  q.co={est:A.co?padEst('co'):'',pos:'nuca',cor:l.cp,dist:A.nuca,tipo:'ESTAMPA'};
  q.barra=A.fr?padEst('barra'):'';q.barraCor=l.cp;q.barraTipo='ESTAMPA';q.carimbo=pedido.carimbo||'';q.carimboCor=pedido.carimboCor||'GREY 3C';q.carimboCorMao=q.carimboCor!==CAR_COR?1:0;q.extras=[];
  for(const g in l.grade)q.grade['PROJETO|'+g]=String(l.grade[g]);
  aplicarPadroes(q,false);
  return q;
}
const pecaPorId=id=>pecas.find(p=>p.id===id);
function mostrarPedido(){
  const r=pedido,i=r.info,ps=r.ids.map(pecaPorId).filter(Boolean);
  const op=(l,v)=>l.map(([k,t])=>`<option value="${esc(k)}"${k===v?' selected':''}>${esc(t)}</option>`).join('');
  $('#pd-rev').innerHTML=`<div class="bloco" style="margin-bottom:10px"><h3>Pedido ${esc(i.cliente||'')} — ${ps.length} peça${ps.length>1?'s':''}</h3>
   <div class="linha" style="margin-top:10px"><label>Carimbo interno (todas as peças)<select id="pd-car" class="selcar">${op([['','ESCOLHER CARIMBO…'],...listaEst(1)],r.carimbo||'')}</select></label>
   <label>Cor do carimbo<select id="pd-carcor" class="selpant">${op(listaCor('pant'),r.carimboCor||'GREY 3C')}</select></label></div>
   </div>
   <div class="rev">${ps.map(p=>{const a=(r.alertas||{})[p.id]||[];return `<div class="peca pd-peca" data-id="${p.id}">
     <div class="vistinhas"><img data-z1="frente" alt="" src="${desenhar(p,'frente').toDataURL()}"><img data-z1="costas" alt="" src="${desenhar(p,'costas').toDataURL()}"><span class="aviso">clique para ampliar</span></div>
     <div><b>${esc(p.produto||ART[p.artigo].nome)}</b> · <span class="aviso">${esc(Object.entries(p.grade).map(([g,v])=>g.split('|')[1]+' '+v).join(' · '))}</span>
     <div class="linha" style="margin-top:8px">
      <label>Ref.<input type="text" data-pp="ref" value="${esc(p.ref||'')}" style="max-width:130px"></label>
      <label>Artigo<select data-pp="artigo" class="selart">${op(Object.entries(ART).map(([k,x])=>[k,x.nome]).sort((a,b)=>a[1].localeCompare(b[1],'pt')),p.artigo)}</select></label>
      <label>Tingimento<select data-pp="ting" class="selting">${op([[p.ting,p.ting],...listaCor('ting').filter(([k])=>k!==p.ting)],p.ting)}</select></label>
      <label>Estampa da frente<select data-pp="est" class="selest">${op([['','SEM ESTAMPA'],...(p.fr.est&&!listaEst().some(([k])=>k===p.fr.est)?[[p.fr.est,p.fr.est.startsWith('txt:')?p.fr.est.slice(4).toUpperCase()+' (ALFABETO)':p.fr.est]]:[]),...listaEst()],p.fr.est)}</select></label>
      <label>Ou digite um texto (vale apenas para esta peça)<input type="text" data-pp="txt" value="${esc(p.fr.est&&p.fr.est.startsWith('txt:')&&!txtSalvo(p.fr.est)?p.fr.est.slice(4).toUpperCase():'')}"></label>
      <label>Cor da estampa<select data-pp="cor" class="selpant">${op([[p.fr.cor,p.fr.cor],...listaCor('pant').filter(([k])=>k!==p.fr.cor)],p.fr.cor)}</select></label>
     </div>
     ${a.map(t=>`<div class="alerta">${esc(t)}</div>`).join('')}
     <div class="botoes" style="margin-top:8px"><button class="btn claro" data-pe="${p.id}">Editar peça completa</button><button class="btn claro" data-pf="${p.id}">Ver ficha</button></div></div></div>`}).join('')}</div>
   <div class="botoes" style="margin-top:12px"><button class="btn azul" data-ir="lote">Ver todas as fichas</button><button class="btn claro" id="pd-mapa">Pôr todas no mapa</button></div>`;
  ligarBuscas($('#pd-rev'));
}
function salvarPedido(){gravar('pedido',{info:pedido.info,obs:pedido.obs,ids:pedido.ids,alertas:pedido.alertas,carimbo:pedido.carimbo,carimboCor:pedido.carimboCor})}
function emTodas(fn){pedido.ids.forEach(id=>{const q=pecaPorId(id);if(q)fn(q)});gravar('pecas',pecas)}
$('#pd-rev').addEventListener('change',e=>{const t=e.target;if(!pedido||(t.value||'').startsWith('__'))return;
  if(t.dataset.pd){const k=t.dataset.pd,v=t.value.toUpperCase();
    if(k==='obs'){pedido.obs=v.split('\n').filter(x=>x.trim());emTodas(q=>q.obs=[...(q.notas||[]),...pedido.obs].join('\n').toUpperCase())}
    else{pedido.info[k]=v;emTodas(q=>{if(k==='cliente')q.nome=[v,q.nome.split(' - ').slice(1).join(' - ')].filter(Boolean).join(' - ');else q[k]=v})}
    salvarPedido();return}
  if(t.id==='pd-car'||t.id==='pd-carcor'){pedido.carimbo=$('#pd-car').value;pedido.carimboCor=$('#pd-carcor').value;emTodas(q=>{q.carimbo=pedido.carimbo;q.carimboCor=pedido.carimboCor;q.carimboCorMao=q.carimboCor!==CAR_COR?1:0});salvarPedido();return}
  const box=t.closest('.pd-peca');if(!box)return;const q=pecaPorId(box.dataset.id),k=t.dataset.pp;if(!q)return;
  if(k==='artigo'){const A=ART[t.value];q.artigo=t.value;q.fr.dist=A.frontal;q.co.dist=A.nuca;q.costura=A.costura;if(!A.fr){q.fr.est='';q.barra=''}if(!A.co)q.co.est='';pedido.alertas[q.id]=(pedido.alertas[q.id]||[]).filter(x=>!x.startsWith('Não reconheci'))}
  if(k==='ref')q.ref=t.value.trim().toUpperCase();
  if(k==='ting'){q.ting=t.value;q.tingTexto=t.value;pedido.alertas[q.id]=(pedido.alertas[q.id]||[]).filter(x=>!x.startsWith('Cor “'))}
  if(k==='est'){q.fr.est=t.value;setTimeout(()=>novaEstampaTalvez(q.fr.est),50)}
  if(k==='txt'){const v=t.value.trim();q.fr.est=v?'txt:'+v.toLowerCase():''}
  if(k==='cor'){q.fr.cor=t.value;q.barraCor=t.value;q.co.cor=t.value;pedido.alertas[q.id]=(pedido.alertas[q.id]||[]).filter(x=>!x.startsWith('Cor da estampa'))}
  gravar('pecas',pecas);salvarPedido();mostrarPedido()});
$('#pd-rev').addEventListener('click',e=>{const t=e.target;
  const z=t.closest('[data-z1]');if(z){abrirZoom(z.dataset.z1,pecaPorId(z.closest('.pd-peca').dataset.id));return}
  if(t.dataset.pe){P=JSON.parse(JSON.stringify(pecaPorId(t.dataset.pe)));gravar('atual',P);desenharExtras();preencher();pintarEditor();ir('peca');return}
  if(t.dataset.pf){P=JSON.parse(JSON.stringify(pecaPorId(t.dataset.pf)));gravar('atual',P);preencher();ir('ficha');return}
  if(t.id==='pd-mapa'){pedido.ids.forEach(id=>{if(!mapa.itens.includes(id))mapa.itens.push(id)});gravar('mapa',mapa);toast('Peças no mapa')}});
$('#pd-arq').onchange=async e=>{const f=e.target.files[0];if(!f)return;e.target.value='';
  if(/\.xls$/i.test(f.name)){$('#pd-rev').innerHTML='<div class="vazio">Esse arquivo é do Excel antigo (.xls). Abra no Excel e salve como .xlsx, ou copie as células e cole na planilha abaixo.</div>';return}
  $('#pd-rev').innerHTML='<div class="vazio">Lendo a planilha…</div>';
  try{revisar(await lerXLSX(await f.arrayBuffer()))}catch(er){$('#pd-rev').innerHTML=`<div class="vazio">Não foi possível ler este arquivo (${esc(er.message||er)}). Copie as células da planilha e cole na tabela abaixo, ou envie o arquivo para análise.</div>`}};
const PLC=['REF','PRODUTO','COR','ESTAMPA','COR ESTAMPA','PP','P','M','G','2G','3G','4G','OBS'];
function plMontar(n){const t=$('#pl');const antes=[...t.querySelectorAll('tr.d')].map(tr=>[...tr.querySelectorAll('input')].map(i=>i.value));
  t.innerHTML=`<tr>${PLC.map(c=>`<th>${c}</th>`).join('')}</tr>`+Array.from({length:n},(_,r)=>`<tr class="d">${PLC.map((c,k)=>`<td><input aria-label="${esc(c)}, linha ${r+1}" data-r="${r}" data-c="${k}" value="${esc((antes[r]||[])[k]||'')}"></td>`).join('')}</tr>`).join('')}
plMontar(6);
$('#pl-mais').onclick=()=>plMontar($$('#pl tr.d').length+1);
$('#pl-limpa').onclick=()=>{$$('#pl input').forEach(i=>i.value='');['pl-cli','pl-num','pl-prev','pl-obs'].forEach(i=>$('#'+i).value='')};
$('#t-pedido').addEventListener('paste',e=>{const t=(e.clipboardData||window.clipboardData).getData('text');if(!t||!/[\t\n]/.test(t.trim()))return;
  e.preventDefault();const G=lerColado(t.replace(/\n$/,''));
  if(G.some(r=>r.some(x=>N(x)==='PRODUTO'))){revisar(G);return} // colou a ficha inteira
  const i=e.target.closest('#pl input');if(!i)return;const r0=+i.dataset.r,c0=+i.dataset.c;
  if($$('#pl tr.d').length<r0+G.length)plMontar(r0+G.length);
  G.forEach((row,dr)=>row.forEach((v,dc)=>{const el=$(`#pl input[data-r="${r0+dr}"][data-c="${c0+dc}"]`);if(el)el.value=v.trim()}))});
for(const[id,k]of[['pl-cli','cliente'],['pl-num','pedido'],['pl-obs','obs']])$('#'+id).addEventListener('change',()=>{if(!pedido||!pedido.ids)return;const v=$('#'+id).value.toUpperCase();
  if(k==='obs'){pedido.obs=v.split('\n').filter(x=>x.trim());emTodas(q=>q.obs=[...(q.notas||[]),...pedido.obs].join('\n').toUpperCase())}
  else{pedido.info[k]=v;emTodas(q=>{if(k==='cliente')q.nome=[v,String(q.nome||'').split(' - ').slice(1).join(' - ')].filter(Boolean).join(' - ');else q[k]=v})}
  salvarPedido();mostrarPedido()});
let obsGrade=null;
$('#pd-ler').onclick=()=>{
  const G=[['CLIENTE:',$('#pl-cli').value],['NUMERO PEDIDO FABRICA',$('#pl-num').value],PLC];
  $$('#pl tr.d').forEach(tr=>{const v=[...tr.querySelectorAll('input')].map(i=>i.value.trim());if(v[1])G.push(v)});
  obsGrade=$('#pl-obs').value.split('\n').map(x=>x.trim()).filter(Boolean);
  if(G.length<4){toast('Preencha ao menos uma linha com o produto');return}
  revisar(G)};
let lote=ler('lote',[]);
function mostrarLote(){const ps=lote.map(id=>pecas.find(p=>p.id===id)).filter(Boolean);
  $('#lote').innerHTML=ps.length?ps.map(p=>`<div class="lote-f"><div class="botoes naoimprime" style="margin-bottom:6px"><button class="btn claro" data-abrirl="${p.id}">Editar esta peça</button><button class="btn azul" data-pngl="${p.id}">Salvar esta ficha</button></div><div class="folha-wrap"><button type="button" class="btn claro amplia naoimprime">Ampliar</button><div class="folha-espaco"><div class="folha">${fichaHTML(p)}</div></div></div></div>`).join(''):'<div class="vazio">Nenhum pedido lido ainda.</div>'}
$('#lote').addEventListener('click',e=>{const b=e.target.closest('[data-abrirl]');if(!b)return;P=JSON.parse(JSON.stringify(pecas.find(p=>p.id===b.dataset.abrirl)));gravar('atual',P);desenharExtras();preencher();pintarEditor();ir('peca')});
$('#lote').addEventListener('click',e=>{const b=e.target.closest('[data-pngl]');if(b)saida('lote','salvar',b.dataset.pngl)});
$('#b-lote-mapa').onclick=()=>{lote.forEach(id=>{if(!mapa.itens.includes(id))mapa.itens.push(id)});gravar('mapa',mapa);toast('Peças no mapa')};

// ---------- barrinha de tamanho (no lugar de digitar) ----------
var FAIXAS=[['f-fr-larg',80,'frente','frente'],['f-co-larg',80,'costas','costas'],['f-barra-larg',80,'barra','frente'],['f-car-larg',80,'carimbo','frente']];
const faixaE=(papel,lado)=>posicoes(P,lado).find(e=>e.papel===papel);
FAIXAS.forEach(([id,max,papel,lado])=>{const i=$('#'+id);i.style.display='none';const r=document.createElement('input');r.type='range';r.min='0.2';r.max=max;r.step='0.1';r.id=id+'-r';r.style.width='100%';
  const t=document.createElement('span');t.id=id+'-t';t.style.cssText='font-weight:600;font-size:14px';i.after(r,t);
  r.addEventListener('input',e=>{e.stopPropagation();const el=faixaE(papel,lado);if(!el)return;const A=ART[P.artigo],agora=el.w/A.esc,v=+r.value,f=v/agora;if(!(f>0)||!isFinite(f))return;
    if(papel==='frente')P.fr.vz=Math.round((+P.fr.vz||1)*f*1000)/1000;else if(papel==='costas')P.co.vz=Math.round((+P.co.vz||1)*f*1000)/1000;else if(papel==='barra')P.barraVz=Math.round((+P.barraVz||1)*f*1000)/1000;
    else{CAR.larg=Math.round((+String(CAR.larg||'').replace(',','.')||el.wd)*f*100)/100;gravar('carPadrao',CAR)}
    t.textContent=String(v).replace('.',',')+' cm';guardarP();if(papel==='frente')guardarMiniPadrao();pintarEditor()});
  r.addEventListener('change',e=>e.stopPropagation())});
function syncFaixas(){if(!FAIXAS||!P||!ART[P.artigo])return;FAIXAS.forEach(([id,max,papel,lado])=>{const r=$('#'+id+'-r'),t=$('#'+id+'-t');if(!r)return;const el=faixaE(papel,lado);const v=el?Math.round(el.w/ART[P.artigo].esc*10)/10:0;
  if(document.activeElement!==r)r.value=Math.min(max,v||1);t.textContent=v?String(v).replace('.',',')+' cm':''})}
// ---------- estampa mini: o último ajuste dele vira o padrão (lugar, altura e tamanho no desenho) ----------
/* mini: distância do centro até o bico do peito, lida em cada artigo pela largura do corpo, ou o valor posto em Medidas */
function miniLado(A){if(A.miniX!=null&&!isNaN(A.miniX))return A.miniX;const U=ART['camiseta-unissex'],ref=U&&U.fr?(U.fr.lado-U.fr.cx)/U.esc:25,m=(A.fr.lado-A.fr.cx)/A.esc;return Math.round((m>0?m*12/ref:12)*10)/10} /* proporcional ao corpo: na camiseta unissex dá os 12 cm de sempre */
function guardarMiniPadrao(){try{if(!P||!P.fr||!P.fr.est||!String(P.fr.pos).startsWith('mini'))return;const A=ART[P.artigo];const el=faixaE('frente','frente');if(!el)return;
  gravar('miniPadrao',{dd:(+P.fr.dist||A.mini[0])-A.mini[0],w:el.w/A.esc})}catch(e){console.warn(e)}}
function usarMiniPadrao(){const M=ler('miniPadrao',null),A=ART[P.artigo];if(!M||!A)return;P.fr.dist=String(A.mini[0]+M.dd);P.fr.vz=1;
  const el=faixaE('frente','frente');if(el&&el.w)P.fr.vz=Math.round(M.w/(el.w/A.esc)*1000)/1000}
// ---------- degradê (igual ao do Canva: cores + estilo) ----------
let dgAtivo=-1;
var DG_EST=[['v','De cima para baixo','to bottom'],['h','Da esquerda para a direita','to right'],['d','Na diagonal','to bottom right'],['r','Do centro para fora','radial'],['d2','Na diagonal (outro lado)','to bottom left']];
const dgCss=(cs,e)=>{const ps=degPos(P);const L=cs.map((c,i)=>hexDe('pant',c)+' '+(ps[i]??0)+'%').join(',');return e==='r'?`radial-gradient(circle,${L})`:`linear-gradient(${(DG_EST.find(x=>x[0]===e)||DG_EST[0])[2]},${L})`};
function dgBotao(){const d=P.deg||{},b=$('#dg-b');if(!b)return;const c=P.corTodas||P.fr.cor||'BRANCO';
  b.innerHTML=d.on?`<i class="mini" style="border-radius:6px;background:${dgCss(degCores(P),degEstilo(P))}"></i><span>DEGRADÊ · ${degCores(P).map(esc).join(' > ')}</span>`:`${miniDe('pant',c)}<span>${esc(c)}</span>`}
function dgMudou(){guardarP();pintarEditor();dgBotao();dgPainel()}
function dgPainel(){const d=P.deg||{},cs=degCores(P),pn=$('#dg-p'),q='';/* a busca sempre começa vazia, para a lista mostrar todas as cores */
  const bola=(c,i)=>`<button type="button" data-dgi="${i}" title="${esc(c)}" style="width:44px;height:44px;border-radius:50%;border:${i===dgAtivo?'3px solid #6a4cff':'1px solid #bbb'};background:${hexDe('pant',c)};position:relative;flex:none">${cs.length>2?`<b data-dgx="${i}" style="position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:50%;background:#111;color:#fff;font-size:12px;line-height:20px">×</b>`:''}</button>`;
  if(d.on&&dgAtivo<0)dgAtivo=0;if(!d.on)dgAtivo=-1;
  const modo=(v,n)=>`<button type="button" data-dgmodo="${v}" style="flex:1;padding:10px;border-radius:10px;font-size:15px;border:${(v==='d')===!!d.on?'2px solid #6a4cff;background:#f3f0ff;font-weight:600':'1px solid var(--line);background:#fff'}">${n}</button>`;
  pn.innerHTML=`<div style="display:flex;gap:8px;margin-bottom:10px">${modo('s','Cor sólida')}${modo('d','Degradê')}</div>`+
   (d.on?`<div style="font-weight:600;margin:0 0 6px">Cores do degradê</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;padding:6px 4px">${cs.map(bola).join('')}${cs.length<5?`<button type="button" data-dgmais="1" style="width:44px;height:44px;border-radius:50%;border:1px dashed #888;background:#fff;font-size:22px;flex:none">+</button>`:''}</div>
    <div style="font-weight:600;margin:8px 0 6px">Estilo</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">${DG_EST.map(([e,n])=>`<button type="button" data-dge="${e}" title="${n}" style="width:56px;height:40px;border-radius:8px;border:${degEstilo(P)===e?'3px solid #6a4cff':'1px solid #bbb'};background:${dgCss(cs,e)}"></button>`).join('')}</div>
    <div style="font-weight:600;margin:4px 0 2px">Até onde vai a cor da bolinha ${dgAtivo+1}</div>
    <input type="range" id="dg-pos" min="0" max="100" step="1" value="${degPos(P)[dgAtivo]??0}" style="width:100%"><div style="font-size:13px;margin-bottom:8px"><b id="dg-pos-t">${degPos(P)[dgAtivo]??0}%</b> <span style="color:#777">(0% = começo, 100% = fim)</span></div>
    <div style="font-weight:600;margin:4px 0 6px">Cor da bolinha ${dgAtivo+1}</div>`:`<div style="font-weight:600;margin:4px 0 6px">Escolha a cor</div>`)+
   `<input type="search" placeholder="Pesquisar cor…" autocomplete="off" value="${esc(q)}"><ul style="max-height:240px;overflow:auto"></ul>`;
  dgLista()}
function dgLista(){const pn=$('#dg-p'),ul=pn.querySelector('ul'),q=pn.querySelector('input[type=search]');if(!ul)return;const t=semAcento(q.value),d=P.deg||{},atual=dgAtivo>=0?degCores(P)[dgAtivo]:(!d.on&&(P.corTodas||P.fr.cor));
  ul.innerHTML=[['__nova','+ NOVA COR…'],...(dgAtivo<0?[['SEM COR','SEM COR']]:[]),...cores.pant.filter(c=>!/ORIGINAL|SEM COR/.test(c.n)).map(c=>[c.n,c.n])].filter(([v,n])=>v==='__nova'||semAcento(n).includes(t))
    .map(([v,n])=>`<li data-dgc="${esc(v)}" class="${v===atual?'on':''}">${miniDe('pant',v)}${esc(n)}</li>`).join('')||'<li style="color:#888">Nada encontrado</li>'}
$('#dg-b').onclick=e=>{e.stopPropagation();const pn=$('#dg-p'),abrir=pn.hidden;$$('.cbx-p').forEach(x=>x.hidden=true);if(abrir){dgAtivo=-1;pn.hidden=false;lateral(pn);dgPainel()}};
$('#dg-p').addEventListener('change',e=>e.stopPropagation());
$('#dg-p').addEventListener('input',e=>{e.stopPropagation();if(e.target.matches('input[type=search]'))dgLista();if(e.target.id==='dg-pos'){const d=P.deg;d.pos=degPos(P);const v=+e.target.value;d.pos[dgAtivo]=v;for(let i=0;i<d.pos.length;i++){if(i<dgAtivo&&d.pos[i]>v)d.pos[i]=v;if(i>dgAtivo&&d.pos[i]<v)d.pos[i]=v}$('#dg-pos-t').textContent=v+'%';guardarP();pintarEditor();dgBotao();$$('#dg-p [data-dge]').forEach(b=>b.style.background=dgCss(degCores(P),b.dataset.dge))}});
$('#dg-p').addEventListener('click',e=>{e.stopPropagation();const d=P.deg=P.deg||{};const t=e.target;let b;const liga=()=>{if(!(d.cores&&d.cores.length))d.cores=degCores(P).slice();d.on=true};
  if(b=t.closest('[data-dgx]')){liga();d.cores.splice(+b.dataset.dgx,1);delete d.pos;dgAtivo=-1;dgMudou();return}
  if(b=t.closest('[data-dgmodo]')){if(b.dataset.dgmodo==='d'){liga();dgAtivo=0}else{d.on=false;dgAtivo=-1}dgMudou();return}
  if(b=t.closest('[data-dgi]')){dgAtivo=+b.dataset.dgi;dgPainel();return}
  if(t.closest('[data-dgmais]')){liga();delete d.pos;d.cores.push(d.cores[d.cores.length-1]==='PRETO'?'BRANCO':'PRETO');dgAtivo=d.cores.length-1;dgMudou();return}
  if(b=t.closest('[data-dge]')){liga();d.estilo=b.dataset.dge;dgMudou();return}
  if(b=t.closest('[data-dgc]')){const v=b.dataset.dgc;if(v==='__nova'){$('#dg-p').hidden=true;abrirCor('pant',null,$('#f-cor-todas'));return}
    if(dgAtivo>=0){liga();d.cores[dgAtivo]=v;dgMudou();return}
    d.on=false;const sel=$('#f-cor-todas');garantirOpcao(sel,v);sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}));$('#dg-p').hidden=true;dgBotao();return}});
// ---------- caixa de escolha com busca ----------
/* v101: na tela Peça a lista abre numa aba lateral por cima do painel da esquerda, da altura da tela (antes abria para baixo e obrigava a rolar a página); o desenho continua à vista */
function lateral(pn){const pai=pn.closest('#t-peca .painel');pn.classList.toggle('lado',!!pai);if(!pai)return;
  {const bt=pn.parentElement.querySelector('.cbx-b')||pn.previousElementSibling,br=bt.getBoundingClientRect(),H=Math.min(440,innerHeight-32),y=Math.max(16,Math.min(br.top-12,innerHeight-16-H));
   pn.style.setProperty('--lx',Math.round(br.right+14)+'px');pn.style.setProperty('--lw','300px');pn.style.setProperty('--ly',Math.round(y)+'px');pn.style.setProperty('--lh',H+'px');pn.style.setProperty('--ay',Math.round(br.top+br.height/2-y)+'px');
   const L=pn.closest('label')||(pn.parentElement&&pn.parentElement.parentElement);let t='';if(L)for(const n of L.childNodes){if(n.nodeType===3&&n.data.trim()){t=n.data.trim();break}}pn.dataset.tit=t;return}
  const r=pai.getBoundingClientRect(),h=document.querySelector('header').getBoundingClientRect().bottom;
  pn.style.setProperty('--lx',Math.round(r.right+12)+'px');pn.style.setProperty('--lw',Math.round(Math.min(380,innerWidth-r.right-28))+'px');pn.style.setProperty('--ly',(h>innerHeight*.8?16:Math.round(Math.max(h,0)+12))+'px');
  const L=pn.closest('label')||(pn.parentElement&&pn.parentElement.parentElement);let t='';if(L)for(const n of L.childNodes){if(n.nodeType===3&&n.data.trim()){t=n.data.trim();break}}
  pn.dataset.tit=t}
const semAcento=t=>String(t).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
/* v158: foto do artigo ao lado em toda lista de escolher artigo (Peça, Pedido); a foto pequena é feita uma vez e guardada */
const cacheArt={};
function miniArtURL(k){if(cacheArt[k])return cacheArt[k];const im=IMG[`${k}-frente-peca`]||IMG[`${k}-costas-peca`];if(!im||!(im.width||im.naturalWidth))return '';
  const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height,sc=Math.min(1,96/H),w=Math.max(1,Math.round(W*sc)),h=Math.max(1,Math.round(H*sc)),c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d');x.drawImage(reduzir(im,w,h),0,0,w,h);const cab=IMG[`${k}-${IMG[`${k}-frente-peca`]?'frente':'costas'}-cabide`];if(cab)x.drawImage(reduzir(cab,w,h),0,0,w,h);
  try{return cacheArt[k]=c.toDataURL('image/png')}catch(e){return cacheArt[k]=im.currentSrc||im.src||''}} /* foto vinda da nuvem sem permissão de cópia: usa a própria foto */
function encherArt(raiz,vez=0){const L=[...raiz.querySelectorAll('img[data-art]')];let i=0;const falta=[];
  const passo=()=>{const t=performance.now();while(i<L.length&&performance.now()-t<30){const im=L[i++];const u=miniArtURL(im.dataset.art);if(u){im.src=u;im.removeAttribute('data-art')}else falta.push(im)}
    if(i<L.length)return setTimeout(passo,0);if(falta.length&&vez<20&&raiz.isConnected)setTimeout(()=>encherArt(raiz,vez+1),500)}; /* foto ainda chegando: tenta de novo */
  passo()}
function miniDe(tipo,v){if(tipo==='art'){if(!v||v.startsWith('__'))return '<i class="mini"></i>';const u=cacheArt[v];return u?`<img class="mini" src="${u}" alt="">`:`<img class="mini" data-art="${esc(v)}" alt="">`}if(!v)return '<i class="mini"></i>';
  if(v.startsWith('__'))return '<i class="mini" style="display:grid;place-items:center;font-size:18px">+</i>';
  if(tipo==='ting')return `<i class="mini bola" style="background:${esc(hexDe('ting',v))}"></i>`;
  if(tipo==='pant')return `<i class="mini bola" style="background:${esc(hexDe('pant',v))}"></i>`;
  if(v.startsWith('txt:'))return '<i class="mini" style="display:grid;place-items:center;font-size:11px;font-weight:600">Aa</i>';
  const u=UPS.find(x=>x.k===v);return `<i class="mini" style="background-image:url('${u?u.src:''}')"></i>`}
/* v169: filtro por lugar na escolha de estampas: abre com todas; clicar num lugar mostra só as dele; clicar de novo volta a todas */
const FILTRO_EST=[['fr','Frente',['FRONTAL (PEITO)']],['mini','Mini',['MINI (LADO DO PEITO)']],['co','Costas',['NUCA','COSTAS (GRANDE)']],['barra','Barra',['BARRA']],['car','Carimbo',['CARIMBO INTERNO']]];
const ehCarimbo=k=>!!((EST[k]||{}).car||(INFO[k]||{}).loc==='CARIMBO INTERNO');
const ordemOpc=(a,b)=>{const esp=o=>!o.value||o.value.startsWith('__')||o.value==='SEM COR'?(o.value.startsWith('__')?0:1):2;return esp(a)-esp(b)||(esp(a)<2?0:String(a.textContent).localeCompare(String(b.textContent),'pt',{numeric:true,sensitivity:'base'}))};
function buscavel(sel,tipo){
  const w=document.createElement('div');w.className='cbx';sel.after(w);sel.hidden=true;
  w.innerHTML=`<button type="button" class="cbx-b"></button><div class="cbx-p" hidden><input type="search" placeholder="Pesquisar…" autocomplete="off"><ul></ul></div>`;
  const b=w.querySelector('.cbx-b'),pn=w.querySelector('.cbx-p'),q=w.querySelector('input'),ul=w.querySelector('ul');if(sel.classList.contains('selest'))q.placeholder='Procure ou escreva…';
  w.sync=()=>{const o=sel.selectedOptions[0];if(tipo==='art'&&sel.value)miniArtURL(sel.value);const h=miniDe(tipo,sel.value)+`<span>${esc(o?o.textContent:'')}</span>`;if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h;if(tipo==='art')encherArt(b)}};
  const podeCriar=tipo==='est'&&sel.classList.contains('selest');let filtro='todas';
  if(podeCriar){const fd=document.createElement('div');fd.className='cbx-f';fd.innerHTML=FILTRO_EST.map(([v,t])=>`<button type="button" data-f="${v}">${t}</button>`).join('');q.after(fd);
    fd.onclick=e=>{const bt=e.target.closest('button[data-f]');if(!bt)return;filtro=filtro===bt.dataset.f?'todas':bt.dataset.f;lista();q.focus()}} /* clicar de novo no mesmo volta a mostrar todas */
  const passa=o=>{if(!podeCriar||filtro==='todas'||!o.value||o.value.startsWith('__'))return true;const g=FILTRO_EST.find(f=>f[0]===filtro),loc=(INFO[o.value]||{}).loc||'';if(filtro==='car')return ehCarimbo(o.value);if(ehCarimbo(o.value))return false;return g[2].includes(loc)};
  const lista=()=>{const t=semAcento(q.value),tt=q.value.trim();let extra='';w.querySelectorAll('.cbx-f button').forEach(b=>b.classList.toggle('on',b.dataset.f===filtro));
    if(podeCriar&&tt&&![...sel.options].some(o=>semAcento(o.textContent.replace(/\s*(\(ALFABETO\))?\s*(·.*)?$/,''))===semAcento(tt)))extra=`<li data-v="__txt:${esc(tt)}">${miniDe(tipo,'__')}<b>✎ ESCREVER “${esc(tt.toUpperCase())}”</b>&nbsp;<small style="color:#888">(só nesta peça, não salva)</small></li>`;
    ul.innerHTML=extra+[...sel.options].sort(ordemOpc).filter(o=>o.value.startsWith('__')||((t||passa(o))&&semAcento(o.textContent+' '+o.value).includes(t)))
     .map(o=>`<li data-v="${esc(o.value)}" class="${o.value===sel.value?'on':''}">${miniDe(tipo,o.value)}${esc(o.textContent)}</li>`).join('')||'<li style="cursor:default;color:#888">Nada encontrado</li>';if(tipo==='art')encherArt(ul)};
  const fechar=()=>{pn.hidden=true};
  b.onclick=()=>{const abrir=pn.hidden;$$('.cbx-p').forEach(x=>x.hidden=true);if(abrir){pn.hidden=false;lateral(pn);q.value='';filtro='todas';lista();if(matchMedia('(pointer:fine)').matches)q.focus()}};
  q.oninput=lista;q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const li=ul.querySelector('li[data-v]:not([data-v="__up"]):not([data-v="__nova"])')||ul.querySelector('li[data-v]');if(li)li.click()}};
  ul.onclick=e=>{const li=e.target.closest('li[data-v]');if(!li)return;const v=li.dataset.v;fechar();
    if(v.startsWith('__txt:')){const k='txt:'+v.slice(6).trim().toLowerCase();garantirOpcao(sel,k);sel.value=k;w.sync();sel.dispatchEvent(new Event('change',{bubbles:true}));return}
    if(v==='__up'){abrirUp(sel);return}if(v==='__nova'){abrirCor(tipo==='ting'?'ting':'pant',null,sel);return}
    sel.value=v;w.sync();sel.dispatchEvent(new Event('change',{bubbles:true}))};
  w.sync();
}
document.addEventListener('click',e=>{if(!e.target.closest('.cbx'))$$('.cbx-p').forEach(x=>x.hidden=true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$$('.cbx-p').forEach(x=>x.hidden=true)});
function ligarBuscas(raiz=document){
  $$('.cbx').forEach(c=>{if(raiz.contains(c))c.remove()});
  raiz.querySelectorAll('select.selest,select.selcar').forEach(s=>buscavel(s,'est'));
  raiz.querySelectorAll('select.selpant').forEach(s=>buscavel(s,'pant'));raiz.querySelectorAll('select.selting').forEach(s=>buscavel(s,'ting'));raiz.querySelectorAll('select.selart').forEach(s=>buscavel(s,'art'));
}

// ---------- ver de perto ----------
let zNivel=1;
function abrirZoom(lado,q=P){
  $('#z-img').src=desenhar(q,lado,3).toDataURL('image/png');$('#z-lado').textContent=lado==='frente'?'FRENTE':'COSTAS';
  zNivel=1;$('#z-img').style.width='';$('#z-img').style.height='';$('.zarea').classList.remove('z');$('#zoom').hidden=false;
}
for(const lado of['frente','costas']){const cv=$('#cv-'+lado);let ar=null,raf=0;
  const pt=e=>{const r=cv.getBoundingClientRect(),k=cv._k||1;return[(e.clientX-r.left)*cv.width/k/r.width,(e.clientY-r.top)*cv.height/k/r.height,cv.width/k/r.width]};
  cv.addEventListener('pointerdown',e=>{const[x,y,k]=pt(e);const es=posicoes(P,lado);const m=14*k; // no desenho só se muda a ALTURA da estampa (o tamanho é na barrinha)
    const hit=es.reverse().find(q=>x>=q.x-m&&x<=q.x+q.w+m&&y>=q.y-m&&y<=q.y+q.h+m);
    ar={x0:e.clientX,y0:e.clientY,k,hit,moveu:false,esc:ART[P.artigo].esc};
    if(hit){const p=hit.papel;
      if(p==='frente'){ar.alvo=P.fr;ar.v0=+P.fr.dist||0}else if(p==='costas'){ar.alvo=P.co;ar.v0=+P.co.dist||0}
      else if(p==='barra')ar.v0=+P.barraDy||0;else if(p==='carimbo')ar.v0=CAR.dist===''||CAR.dist==null?2:+CAR.dist;
      else{ar.alvo=P.extras[+p.slice(5)];ar.v0=+ar.alvo.dy||0}}
    cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!ar||!ar.hit)return;const dx=(e.clientX-ar.x0)*ar.k,dy=(e.clientY-ar.y0)*ar.k;if(!ar.moveu&&Math.hypot(dx,dy)<6*ar.k)return;
    if(!ar.moveu){ar.moveu=true;marcarDesfazer()}const v=Math.round((ar.v0+dy/ar.esc)*10)/10,p=ar.hit.papel;
    if(p==='frente'||p==='costas')ar.alvo.dist=String(Math.max(0,v));else if(p==='barra')P.barraDy=v;else if(p==='carimbo')CAR.dist=String(Math.max(0,v));else ar.alvo.dy=v;
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;const src=desenhar(P,lado,cv._k||1);cv.getContext('2d').clearRect(0,0,cv.width,cv.height);cv.getContext('2d').drawImage(src,0,0)})});
  const fim=e=>{if(!ar)return;const a=ar;ar=null;if(a.moveu){const p=a.hit.papel;if(p==='carimbo')gravar('carPadrao',CAR);
      guardarP();if(p==='frente')guardarMiniPadrao();preencher();desenharExtras();pintarEditor()}
    else if(a.hit&&e.type==='pointerup'){const p=a.hit.papel,k=p==='frente'?'fr':p==='costas'?'co':p==='carimbo'?'car':p==='barra'?'barra':p.startsWith('extra')?'x'+p.slice(5):null;
      if(k&&$(`#tiles [data-tile="${k}"]`)){painelSel=k;mostrarPainel();/* v162: sem pulo e sem luz amarela; a seleção fica no quadrinho preto da estampa. Só rola a tela se o quadro Estampas estiver fora da vista */
        const t=$('#tiles').getBoundingClientRect();if(t.bottom<0||t.top>innerHeight-60)$('#b-est').scrollIntoView({behavior:'smooth',block:'start'})}}
    else if(e.type==='pointerup'&&e.pointerType!=='mouse')abrirZoom(lado)}; /* no computador não abre (ele clicava sem querer); no tablet/celular continua */
  cv.addEventListener('pointerup',fim);cv.addEventListener('pointercancel',fim)}
$('#zoom').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b)return;const d=+b.dataset.z;
  if(!d){$('#zoom').hidden=true;$('#z-img').removeAttribute('src');return}
  const a=$('.zarea'),cx=(a.scrollLeft+a.clientWidth/2)/a.scrollWidth,cy=(a.scrollTop+a.clientHeight/2)/a.scrollHeight;
  const im=$('#z-img');if(zNivel===1&&d>0){im.dataset.w=im.clientWidth;im.dataset.h=im.clientHeight}zNivel=Math.min(4,Math.max(1,zNivel+d));a.classList.toggle('z',zNivel>1);im.style.width=zNivel>1?(+im.dataset.w*zNivel)+'px':'';im.style.height=zNivel>1?(+im.dataset.h*zNivel)+'px':'';
  a.scrollLeft=cx*a.scrollWidth-a.clientWidth/2;a.scrollTop=cy*a.scrollHeight-a.clientHeight/2;});

// ---------- versão nova ----------
/* versão nova: confere ao abrir E toda vez que ele volta para a aba (no iPad a aba fica aberta o dia todo) */
function conferirVersao(){fetch(location.pathname+'?ver='+Date.now(),{cache:'no-store'}).then(r=>r.text()).then(t=>{const m=t.match(/VERSAO="(\d+)"/);
  if(m&&m[1]!==VERSAO&&!sessionStorage.getItem('rec'+m[1])){sessionStorage.setItem('rec'+m[1],1);location.replace(location.pathname+'?v='+m[1]+location.hash)}}).catch(()=>{})}
setTimeout(()=>{try{rodapeMenu()}catch(e){console.warn(e)}},0);conferirVersao();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')conferirVersao()});

// ---------- começar ----------
function migrar(q){if(!q)return q;const up=v=>v?(/ORIGINAL/i.test(String(v))?'SEM COR':String(v).toUpperCase()):v;
  ['fr','co'].forEach(k=>{if(q[k]&&(q[k].est==='brava'||q[k].est==='guarda'))q[k].est='txt:'+q[k].est});(q.extras||[]).forEach(x=>{if(x.est==='brava'||x.est==='guarda')x.est='txt:'+x.est});
  if(q.barra===undefined){q.barra=q.sereia===false?'':'sereia';q.barraCor=up(q.sereiaCor||'BRANCO');q.barraTipo=q.sereiaTipo||'ESTAMPA'}
  ['fr','co'].forEach(k=>{if(q[k])q[k].cor=up(q[k].cor)});q.sereiaCor=up(q.sereiaCor);q.carimboCor=up(q.carimboCor);(q.extras||[]).forEach(x=>x.cor=up(x.cor));q.barraCor=up(q.barraCor);if(q.corTodas)q.corTodas=up(q.corTodas);
  if(q.ting&&!cores.ting.some(c=>c.n===q.ting)){const c=acharCor('ting',q.ting);q.ting=c?c.n:up(q.ting)}return q}
P=migrar(P);pecas.forEach(migrar);
if(!localStorage.getItem('al_corMig1')){ // cores de tingimento: só COR + CÓDIGOS (sem nome fantasia)
  const usados=new Set(cores.ting.map(c=>c.n));
  for(const c of cores.ting){const tk=String(c.n).split(/\s+/);const f=FAMS.find(([a])=>a===tk[0]);if(!f)continue;tk.shift();
    let i=tk.length;while(i>0&&(/\d/.test(tk[i-1])||tk[i-1]==='/'))i--;const cod=tk.slice(i).join(' '),fant=tk.slice(0,i).join(' ');
    let novo=cod?f[1]+' '+cod:f[1]+(fant?' '+fant:'');if(usados.has(novo)&&novo!==c.n)novo=[f[1],fant,cod].filter(Boolean).join(' ');
    if(novo!==c.n){const velho=c.n;usados.delete(velho);usados.add(novo);c.al=fant;c.n=novo;trocarNomeCor('ting',velho,novo)}}
  gravar('cores2',cores);localStorage.setItem('al_corMig1','1')}
// linhas da ficha: o jeito que ele ajusta vira o padrão daquele artigo
/* v171: ajuste guardado na própria peça (pts) fica nela; não vira mais o padrão do artigo sozinho */
gravar('linhas',LIN);gravar('atual',P);gravar('pecas',pecas);
montarForm();desenharExtras();preencher();
preparar().then(()=>{try{const U=ART['camiseta-unissex'].costura;const fix=q=>{if(q&&q.artigo&&q.artigo!=='camiseta-unissex'&&ART[q.artigo]&&q.costura===U&&ART[q.artigo].costura!==U){q.costura=ART[q.artigo].costura||'';return 1}};let n=0;pecas.forEach(q=>{n+=fix(q)||0});if(n)gravar('pecas',pecas);if(fix(P))gravar('atual',P)}catch(e){console.warn(e)}if(semearEstampas.n){montarForm();desenharExtras()} /* v149: estampas da empresa chegaram agora: refaz as listas */if(!ler('miniPadrao',null))guardarMiniPadrao();preencher();pintarEditor();ir(location.hash.slice(1)||'peca');window.__pronto&&window.__pronto();try{const m=sessionStorage.getItem('al_msg');if(m){sessionStorage.removeItem('al_msg');ir('salvas');toast(m);clearTimeout(toast.t);toast.t=setTimeout(()=>{$('#toast').style.opacity=0},8000)}}catch(e){console.warn(e)}});
/* v171: o que um colega salvou entra aqui na hora, sem mexer na peça, ficha ou mapa abertos na tela */
let trabT=0;
window.__trab={pecas:()=>pecas,abertas:()=>[P,F].filter(Boolean),
  virouCopia(id,marca,c){if(P.id!==id||P._v!==marca)return;document.querySelectorAll('[data-pid]').forEach(e=>{if(e.dataset.pid===id)e.dataset.pid=c.id});P.id=c.id;P._v=c._v;delete P._f;if(c.copia)P.copia=c.copia;if(UNDO&&UNDO.peca){UNDO.peca.id=c.id;const f=j=>{try{const o=JSON.parse(j);o.P.id=c.id;return JSON.stringify(o)}catch(e){return j}};UNDO.peca.pilha=UNDO.peca.pilha.map(f);UNDO.peca.ult=undoSnap.peca()}},
  mudou(){clearTimeout(trabT);trabT=setTimeout(()=>{try{const y=scrollY;if(telaAtual==='salvas')listar();if(telaAtual==='fichas')listarFichas();if(telaAtual==='mapas')listarMapas();if(scrollY!==y)scrollTo(0,y)}catch(e){console.warn(e)}},150)},
  /* padrões dos modelos e linhas: mudam na memória e também no Desfazer, para desfazer uma coisa minha não voltar a do colega */
  padrao(k,m){const poe=o=>{for(const id in m){if(m[id]===undefined)delete o[id];else o[id]=JSON.parse(m[id])}return o};if(k==='linhas'){poe(LIN);return}
    poe(PAD);if(UNDO)for(const c of['peca','ficha']){const f=j=>{try{const o=JSON.parse(j);poe(o.pad);return JSON.stringify(o)}catch(e){return j}};UNDO[c].pilha=UNDO[c].pilha.map(f);if(UNDO[c].ult)UNDO[c].ult=f(UNDO[c].ult)}}};
window.__base={artx:Object.keys(ART0),medidas:MED0.map(m=>m.id),estinfo:Object.keys(EST).filter(k=>!EST[k].ref)}; /* v149: as cores são da empresa (vão para a nuvem dela na criação), não um padrão de fábrica do site */
window.__t=()=>({cores,tirarFundo,limparRecorte,processarArquivo,locSeguir,locIni,locGuardar,ART,ARTX,IMG,P,F,dockId,pecas,IDB,LOC,mapa,gravar,gerarPDF,EST,INFO,MEDX,medDe,mdCorpo,aplicarMed,novaPeca,posicoes}); /* só para o check-up (testes/checkup.py) ler o estado do site */
}
