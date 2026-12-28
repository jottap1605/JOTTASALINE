/* Jotta's Aline — login, empresa e nuvem (Firebase + Cloudinary). v149: antes ficava dentro do index.html. */
/* ===== NUVEM: login Google + dados na nuvem (Firebase) + imagens (Cloudinary) =====
   Como funciona (02/12/2026):
   - Antes do site abrir, pede o login. Só entra quem está liberado (lista em /acesso, cuidada pelo dono).
   - v171: O TRABALHO É DA EMPRESA. Peças salvas, fichas e mapas ficam em trabalho/<empresa>; mockups, estampas, cores, medidas,
     padrões dos modelos e linhas da ficha, em empresas/<empresa>/p. Em u/<uid>/e/<empresa> fica só o que está aberto na tela de cada um.
   - Depois abre o site normal. Cada vez que o site grava algo no aparelho, sobe para a nuvem.
   - Padrão: item novo, qualquer pessoa cria; mudar um que já existe, só o responsável, quem muda os padrões ou quem criou.
*/
(function(){
const DONO='jottap1605@gmail.com';
/* v161: App Check = só o site de verdade consegue falar com o banco (bloqueia robôs e cópias do site).
   Chave pública do reCAPTCHA (Fraud Defense), grátis até 10 mil verificações por mês. */
const APPCHECK='6LcHB0suAAAAAA4jX0PAcO6Jmh3nKcgOhNfyj0Zw';
function ligarAppCheck(){try{if(firebase.appCheck&&location.hostname.endsWith('github.io'))firebase.appCheck().activate(new firebase.appCheck.ReCaptchaEnterpriseProvider(APPCHECK),true)}catch(e){console.warn('App Check',e)}}
const FB={apiKey:"AIzaSyDyA5gp756quFg_8Bxa9YKtEob_rm1hqVU",authDomain:"jottas-aline.firebaseapp.com",databaseURL:"https://jottas-aline-default-rtdb.firebaseio.com",projectId:"jottas-aline",storageBucket:"jottas-aline.firebasestorage.app",messagingSenderId:"172618488125",appId:"1:172618488125:web:2feefd5f379f1bedd7cd54"};
const CLD={nuvem:'wzjgmszm',preset:'aline_fichas',pasta:'aline'}; /* v147: configuração de envio só deste site (só PNG/JPG/WEBP, pasta aline/imgs, sem sobrescrever); a jotta_site fica para o portfólio */
const PFX='al_';
const COMP=['ups','estinfo','artx','medidas','cores2','padroes','linhas'];          /* da empresa */
const MARCA='{"__x":1}'; /* item da empresa apagado */
const ITENS={pecas:'id',ups:'k',linhas:'obj',padroes:'obj',artx:'obj',medidas:'obj',estinfo:'obj',cores2:'cores'};
const NAO_SOBE=new Set(['x']);
const enc=s=>encodeURIComponent(String(s)).replace(/\./g,'%2E'),dec=s=>decodeURIComponent(s);
const emailKey=e=>String(e||'').toLowerCase().replace(/\./g,',');
const LS=Storage.prototype,setOrig=LS.setItem,remOrig=LS.removeItem;
const lsSet=(k,v)=>setOrig.call(localStorage,k,v);
const lsGet=k=>localStorage.getItem(k);
const J=t=>{try{return JSON.parse(t)}catch(e){return null}};

const N=window.NUVEM={padVal:{},on:false,uid:null,email:null,iniciando:true,migrando:false,pad:{},ok:new Set(),fila:Promise.resolve(),pendentes:0};
let db=null,auth=null;

/* ---------- tela de entrada ---------- */
const tela=document.createElement('div');tela.id='nuvem-tela';
tela.innerHTML=`<div class="nv-caixa"><img src="arquivos/logo-clara.png" alt="Jotta's Aline" width="564" height="311"><p id="nv-msg">Carregando…</p><button id="nv-entrar" hidden>Entrar com Google</button><form id="nv-senha-f" hidden novalidate><div class="nv-ou"><span>ou</span></div><label class="nv-esc" for="nv-email">E-mail</label><input id="nv-email" type="email" placeholder="E-mail" autocomplete="username"><label class="nv-esc" for="nv-pass">Senha</label><input id="nv-pass" type="password" placeholder="Senha" autocomplete="current-password"><label class="nv-esc" for="nv-pass2">Repita a senha</label><input id="nv-pass2" type="password" placeholder="Repita a senha" autocomplete="new-password" hidden><button id="nv-entrar-s" type="submit">Entrar</button><div class="nv-links"><button class="nv-link" id="nv-criar" type="button">Primeiro acesso? Cadastrar senha</button><button class="nv-link" id="nv-esqueci" type="button">Esqueci minha senha</button></div></form><button id="nv-confirmei" hidden>Já confirmei meu e-mail</button><button id="nv-reenviar" class="nv-claro" hidden>Reenviar link de confirmação</button><button id="nv-copia" hidden>Baixar cópia e continuar</button><button id="nv-deNovo" hidden>Tentar de novo</button><button id="nv-sair" class="nv-claro" hidden>Sair</button><button id="nv-levar" hidden>Levar os dados deste aparelho para a nuvem</button><button id="nv-pular" class="nv-claro" hidden>Agora não</button><div id="nv-barra" hidden><i></i></div></div>`;
const css=document.createElement('style');css.textContent=`#nuvem-tela{position:fixed;inset:0;z-index:9999;background:#17150f;display:flex;align-items:center;justify-content:center;padding:24px;font-family:Jost,system-ui,sans-serif}
#nuvem-tela .nv-caixa{max-width:380px;width:100%;text-align:center;color:#f3f0ea}#nuvem-tela img{width:200px;height:auto;margin:0 auto 18px;display:block}
#nuvem-tela p{font-size:16px;line-height:1.5;margin:0 0 16px;color:#d8d3c8}#nuvem-tela button{display:block;width:100%;min-height:48px;margin:8px 0;border-radius:999px;border:0;background:#f3f0ea;color:#17150f;font:600 16px Jost,system-ui,sans-serif;cursor:pointer}
#nuvem-tela button.nv-claro{background:transparent;color:#f3f0ea;border:1px solid #6b665b}#nv-barra{height:8px;border-radius:4px;background:#3a362d;overflow:hidden;margin-top:12px}#nv-barra i{display:block;height:100%;width:0;background:#f3f0ea;transition:width .3s}
#nuvem-tela [hidden]{display:none!important}
#nuvem-tela input{display:block;width:100%;box-sizing:border-box;min-height:48px;margin:8px 0;padding:0 16px;border-radius:12px;border:1px solid #6b665b;background:#24211a;color:#f3f0ea;font:16px Jost,system-ui,sans-serif}#nuvem-tela input::placeholder{color:#a39d90}#nuvem-tela input:focus{outline:2px solid #f3f0ea;outline-offset:1px}
#nuvem-tela .nv-ou{display:flex;align-items:center;gap:10px;color:#a39d90;font-size:14px;margin:14px 0 6px}#nuvem-tela .nv-ou:before,#nuvem-tela .nv-ou:after{content:'';flex:1;border-top:1px solid #3a362d}
#nuvem-tela .nv-links{display:flex;justify-content:space-between;gap:8px}#nuvem-tela button.nv-link{display:inline-block;width:auto;min-height:44px;margin:2px 0;padding:0 4px;background:transparent;color:#d8d3c8;text-decoration:underline;font-weight:500;font-size:14px;white-space:nowrap}
#nuvem-tela .nv-esc{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
#nv-padrao{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:9998;max-width:min(560px,92vw);background:#17150f;color:#f3f0ea;padding:10px 12px 10px 16px;border-radius:14px;font:500 14px/1.35 Jost,system-ui,sans-serif;display:flex;gap:12px;align-items:center;box-shadow:0 4px 18px rgba(0,0,0,.3)}#nv-padrao[hidden]{display:none}#nv-padrao button{flex:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #6b665b;background:transparent;color:#f3f0ea;font:600 14px Jost,system-ui,sans-serif;cursor:pointer}
#nv-padrao .nv-todos{background:#e3201b;border-color:#e3201b;color:#fff}#nv-padrao button[hidden]{display:none}
#nv-aviso{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9998;background:#17150f;color:#f3f0ea;padding:8px 14px;border-radius:999px;font:500 13px Jost,system-ui,sans-serif;display:none;white-space:nowrap}`;
document.head.appendChild(css);document.body.appendChild(tela);
const $n=id=>document.getElementById(id);
const msg=t=>{$n('nv-msg').textContent=t};
const mostra=(...ids)=>{if(ids.includes('nv-entrar'))ids.push('nv-senha-f');for(const id of['nv-entrar','nv-senha-f','nv-confirmei','nv-reenviar','nv-sair','nv-levar','nv-pular','nv-copia','nv-deNovo','nv-barra'])$n(id).hidden=!ids.includes(id)};
$n('nv-deNovo').onclick=()=>location.reload();
const barra=f=>{$n('nv-barra').hidden=false;$n('nv-barra').firstChild.style.width=Math.round(f*100)+'%'};
const aviso=document.createElement('div');aviso.id='nv-aviso';aviso.setAttribute('role','status');document.body.appendChild(aviso);
const souEditor=()=>!!(N.super||N.papel==='dona'||N.papel==='editor');
/* v171: quem pode mudar este item da empresa: responsável, editores, administrador ou quem criou o item. Item novo, todos podem criar */
N.pode=(k,id)=>souEditor()||!ehPadrao(k,id)||((N.autor||{})[k]||{})[enc(id)]===ek();
const PP=()=>'empresas/'+N.eid+'/p'; /* padrões da empresa (antes /p, de todos) */
function avisar(t,ms){aviso.textContent=t;aviso.style.display='block';clearTimeout(avisar.t);if(ms)avisar.t=setTimeout(()=>{aviso.style.display='none'},ms)}

/* ---------- itens: transforma cada chave em lista de itens com id ---------- */
function itens(k,v){const m={};if(v==null)return m;const t=ITENS[k];
  if(t==='obj'){for(const id in v)m[id]=JSON.stringify(v[id])}
  else if(t==='cores'){for(const tipo of['ting','pant'])for(const c of(v[tipo]||[]))m[tipo+'~'+c.n]=JSON.stringify(c)}
  else if(t){for(const x of(Array.isArray(v)?v:[]))if(x&&x[t]!=null)m[x[t]]=JSON.stringify(x)}
  return m}
function montar(k,m){const t=ITENS[k],vals=Object.entries(m);
  if(t==='obj'){const o={};for(const[id,s]of vals){const x=J(s);if(x!==null)o[id]=x}return o}
  if(t==='cores'){const o={ting:[],pant:[]};for(const[id,s]of vals){const i=id.indexOf('~'),tipo=id.slice(0,i),x=J(s);if(x&&o[tipo])o[tipo].push(x)}
    for(const tipo in o)o[tipo].sort((a,b)=>String(a.n).localeCompare(String(b.n),'pt'));return o}
  return vals.map(([,s])=>J(s)).filter(Boolean).sort((a,b)=>String(a[t]).localeCompare(String(b[t]),'pt',{numeric:true}))}
function ehPadrao(k,id){if((N.pad[k]||new Set()).has(id))return true;const b=(window.__base||{})[k];return !!(b&&b.includes(id))}
const nomeItem=(k,id,s)=>{const x=J(s)||{};return String(x.nome||x.n||id).toUpperCase()};

/* ---------- gravar no aparelho → marcar para subir (e avisar antes de mudar um padrão) ---------- */
const sujo=()=>new Set(J(lsGet('al__sujo'))||[]);
function marcar(k){const s=sujo();s.add(k);lsSet('al__sujo',JSON.stringify([...s]));agendar()}
LS.setItem=function(k,v){
  if(this!==localStorage||!N.on||typeof k!=='string'||!k.startsWith(PFX))return setOrig.call(this,k,v);
  const nome=k.slice(PFX.length);if(NAO_SOBE.has(nome))return setOrig.call(this,k,v);
  if(COMP.includes(nome)){const antes=itens(nome,J(lsGet(k))),depois=itens(nome,J(v));
    const mudou=[...new Set([...Object.keys(antes),...Object.keys(depois)])].filter(id=>antes[id]!==depois[id]&&ehPadrao(nome,id));
    if(N.iniciando){ /* mudanças automáticas ao abrir: ficam só neste aparelho */
      setOrig.call(this,k,v);const b=itens(nome,J(lsGet('al__b_'+nome)));for(const id of mudou){if(depois[id]!==undefined)b[id]=depois[id];else delete b[id]}
      setOrig.call(this,'al__b_'+nome,JSON.stringify(montar(nome,b)));if(Object.keys(depois).some(id=>antes[id]!==depois[id]&&!ehPadrao(nome,id)))marcar(nome);return}
    if(!N.migrando){const nao=mudou.filter(id=>!N.pode(nome,id));
      if(nao.length){for(const id of nao){if(antes[id]===undefined)delete depois[id];else depois[id]=antes[id]}v=JSON.stringify(montar(nome,depois));N.bloqueado(1)}
      for(const id of mudou)if(!nao.includes(id))N.ok.add(nome+'|'+id);lsSet('al__ok',JSON.stringify([...N.ok]))}}
  setOrig.call(this,k,v);marcar(nome)};
/* v171: quem não muda os padrões tentou mudar um que já existe: avisa; se a tela já mostrava a mudança, abre de novo com o que vale */
N.bloqueado=function(voltar){avisar('Só o responsável ou quem muda os padrões pode alterar este item.',4000);
  if(voltar&&Date.now()-(+sessionStorage.getItem('nv_volta')||0)>20000){sessionStorage.setItem('nv_volta',Date.now());setTimeout(()=>location.reload(),2200)}};
LS.removeItem=function(k){remOrig.call(this,k);if(this===localStorage&&N.on&&typeof k==='string'&&k.startsWith(PFX)&&!k.startsWith('al__'))marcar(k.slice(PFX.length))};

/* ---------- subir ---------- */
let tSubir=0;function agendar(){clearTimeout(tSubir);tSubir=setTimeout(()=>N.subir(),900)}
async function subirChave(k){
  if(k==='pecas')return subirPecas();
  const raw=lsGet(PFX+k),cur=J(raw);
  if(!ITENS[k]){await db.ref(`${UE()}/ls/${enc(k)}`).set(raw);return raw}
  const a=itens(k,J(lsGet('al__b_'+k))),b=itens(k,cur);
  for(const id of new Set([...Object.keys(a),...Object.keys(b)])){if(a[id]===b[id])continue;const v=b[id]===undefined?MARCA:b[id];
    const semente=N.migrando&&!((N.padIni||{})[k]||new Set()).has(id),novo=!ehPadrao(k,id);
    if(novo||semente){if(b[id]!==undefined)await enviarPadrao(k,id,v,true)}
    else if(N.migrando){/* já existe na nuvem: fica o da nuvem */}
    else if(N.ok.has(k+'|'+id)){if((N.padVal[k]||{})[id]!==v)await enviarPadrao(k,id,v,false)}
    /* senão: mudança automática do site num padrão — fica só neste aparelho */}
  lsSet('al__b_'+k,raw===null?'null':raw);if(lsGet(PFX+k)===raw){for(const x of[...N.ok])if(x.startsWith(k+'|'))N.ok.delete(x);lsSet('al__ok',JSON.stringify([...N.ok]))}return raw}
/* v171: grava um item da empresa. Quem "usa o sistema" assina o item novo (trabalho/<empresa>/au), para poder continuar mudando o que criou. */
const negado=e=>/permission/i.test(String(e&&(e.code||e.message)));
async function enviarPadrao(k,id,val,novo){const c=`${PP()}/${k}/${enc(id)}`,sabe=v=>{(N.pad[k]=N.pad[k]||new Set()).add(id);(N.padVal[k]=N.padVal[k]||{})[id]=v};
  if(novo&&!souEditor()){try{await db.ref().update({[c]:val,[`${TB()}/au/${k}/${enc(id)}`]:ek()});((N.autor=N.autor||{})[k]=N.autor[k]||{})[enc(id)]=ek();sabe(val);return true}catch(e){if(!negado(e))throw e}}
  try{await db.ref(c).set(val);sabe(val);return true}catch(e){if(!negado(e))throw e;
    sabe((await db.ref(c).once('value')).val());N.recarregar=1;return false}} /* outra pessoa criou o mesmo item antes: vale o que está na nuvem */

/* ---------- v171: O TRABALHO DA EMPRESA (peças salvas, fichas e mapas) ----------
   trabalho/<empresa>/pc|fi|ma/<id> = {v: versão, q: quem salvou, t: hora do servidor, s: aba, d: conteúdo} ou {…, x:true} quando apagado;
   fh/<id> = folha da ficha (com atalhos no lugar das fotos), ft/<código> = cada foto uma vez só, au = quem criou cada padrão.
   A regra do banco só aceita a versão seguinte à que a pessoa abriu: se um colega salvou antes, o banco recusa e o que esta pessoa fez vira cópia.
   Cada peça leva _v (id@versão@resumo do conteúdo quando foi aberta) e _f (versão da ficha dela). Só vão para a nuvem os dados, nunca _v e _f. */
const UE=()=>`u/${N.uid}/e/${N.eid}`,TB=()=>'trabalho/'+N.eid;
const SID=Math.random().toString(36).slice(2,12);
let tv=null,tt=null;N.copias={};
function lerT(){tv=Object.assign({pc:{},fi:{},ma:{}},J(lsGet('al__tv')));tt=Object.assign({pc:0,fi:0,ma:0},J(lsGet('al__tt')))}
const salvarT=()=>{lsSet('al__tv',JSON.stringify(tv));lsSet('al__tt',JSON.stringify(tt))};
const registro=(v,d)=>Object.assign({v,q:ek(),t:firebase.database.ServerValue.TIMESTAMP,s:SID},d==null?{x:true}:{d});
const h53=t=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
  a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return (4294967296*(2097151&b)+(a>>>0)).toString(36)};
const estavel=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((r,c)=>{r[c]=v[c];return r},{}):v);
const semMarcas=p=>{const {_v,_f,...r}=p;return r},txtPeca=p=>JSON.stringify(semMarcas(p));
const resumoPeca=p=>{const {mod,rascunho,...r}=semMarcas(p);return h53(estavel(r))};
const marcaDe=(id,v,p)=>`${id}@${v}@${resumoPeca(p)}`;
const lerMarca=(m,id)=>{const x=String(m||'').split('@');return x[0]===String(id)&&+x[1]>0?{v:+x[1],h:x[2]}:null};
const nomeDe=async q=>{try{return (await lerNv(`empresas/${N.eid}/perfis/${q}/nome`,6000))||String(q).split('@')[0]}catch(e){return String(q).split('@')[0]}};
const meuNome=()=>String((N.meu||{}).nome||N.email.split('@')[0]);

/* envia a versão seguinte. Devolve {v} se entrou ou {outro} com o que um colega salvou antes */
async function enviar(tipo,id,base,d,extra){const c=`${TB()}/${tipo}/${enc(id)}`;
  for(let i=0;i<4;i++){const v=base+1,up=Object.assign({[c]:registro(v,d)},extra?extra(v):{});
    try{await db.ref().update(up);return {v}}catch(e){if(!negado(e))throw e;
      const n=(await db.ref(c).once('value')).val();
      if(!n){if(!base)throw e;base=0;continue}
      if(d==null?n.x:n.d===d)return {v:n.v};
      if(n.v===base)throw e; /* recusado por outro motivo: não é um colega */
      if(n.s===SID){base=n.v;continue} /* foi esta mesma aba que salvou */
      return {outro:n}}}
  throw new Error('envio '+tipo)}

/* peças: a lista do site (memória), a do aparelho e a base (o que já está na nuvem) mudam juntas */
const listaPecas=()=>window.__trab?window.__trab.pecas():(J(lsGet(PFX+'pecas'))||[]);
function porPecas(muds,pessoal){const l=listaPecas(),b=J(lsGet('al__b_pecas'))||[];
  for(const [id,p] of muds)for(const x of[l,b]){const i=x.findIndex(q=>q.id===id);if(!p){if(i>=0)x.splice(i,1)}else{const c=JSON.parse(JSON.stringify(p));if(i>=0)x[i]=c;else x.push(c)}}
  lsSet(PFX+'pecas',JSON.stringify(l));lsSet('al__b_pecas',JSON.stringify(b));if(window.__trab&&!pessoal)window.__trab.mudou('pc')}
/* a nuvem confirmou o que ESTA pessoa salvou: a peça aberta passa a valer a partir desta versão */
function confirmar(campo,id,antes,agora){const f=q=>{if(q&&q.id===id&&q[campo]===antes){q[campo]=agora;return true}return false};
  const l=listaPecas();if(l.filter(f).length)lsSet(PFX+'pecas',JSON.stringify(l));
  const b=J(lsGet('al__b_pecas'))||[];if(b.filter(f).length)lsSet('al__b_pecas',JSON.stringify(b));
  if(window.__trab)window.__trab.abertas().forEach(f);
  for(const k of['atual','propria','ficha']){const q=J(lsGet(PFX+k));if(f(q)){lsSet(PFX+k,JSON.stringify(q));marcar(k)}}}
const comMarcas=(id,p,v)=>{p._v=marcaDe(id,v,p);if(tv.fi['f'+id])p._f=`f${id}@${tv.fi['f'+id]}`;return p};
async function subirPecas(){const raw=lsGet(PFX+'pecas'),cur=J(raw)||[],a=new Map((J(lsGet('al__b_pecas'))||[]).map(p=>[p.id,p])),b=new Map(cur.map(p=>[p.id,p])),up={};
  const base=(id,p)=>{const l=J(lsGet('al__b_pecas'))||[],i=l.findIndex(q=>q.id===id);if(!p){if(i>=0)l.splice(i,1)}else if(i>=0)l[i]=p;else l.push(p);lsSet('al__b_pecas',JSON.stringify(l))};
  for(const id of new Set([...a.keys(),...b.keys()])){const A=a.get(id),B=b.get(id);if(A&&B&&txtPeca(A)===txtPeca(B))continue;
    if((A&&A.rascunho)||(B&&B.rascunho))up[`${UE()}/i/pecas/${enc(id)}`]=B&&B.rascunho?txtPeca(B):null; /* peça do pedido ainda não salva: só desta pessoa */
    if(B&&!B.rascunho)await enviarPeca(B,base);else{if(A&&!A.rascunho&&!B)await apagar('pc',id);base(id,B&&{...B});if(!B&&listaPecas().some(q=>q.id===id))base(id,listaPecas().find(q=>q.id===id))}}
  if(Object.keys(up).length)await db.ref().update(up);
  const l=J(lsGet(PFX+'pecas'))||[],z=new Map((J(lsGet('al__b_pecas'))||[]).map(p=>[p.id,txtPeca(p)]));
  return l.length===z.size&&l.every(p=>z.get(p.id)===txtPeca(p))?lsGet(PFX+'pecas'):null}
async function enviarPeca(B,base){const id=B.id;delete N.copias[id];const m=lerMarca(B._v,id),r=await enviar('pc',id,m?m.v:0,txtPeca(B));
  if(r.v){tv.pc[id]=r.v;salvarT();base(id,{...B});confirmar('_v',id,B._v,marcaDe(id,r.v,B));return}
  const n=r.outro,dele=n.x?null:J(n.d);
  if(dele)comMarcas(id,dele,n.v);if(n.x)delete tv.pc[id];else tv.pc[id]=n.v;
  /* esta pessoa abriu e salvou sem mudar nada (ou as duas ficaram iguais): vale a versão mais nova */
  if(dele&&(m&&m.h===resumoPeca(B)||resumoPeca(dele)===resumoPeca(B))){N.copias[id]='vale';porPecas([[id,dele]]);confirmar('_v',id,B._v,dele._v);salvarT();return}
  let t=Date.now();while(listaPecas().some(p=>p.id==='p'+t))t++;const nid='p'+t,c={...semMarcas(B),id:nid};if(dele)c.copia=meuNome();
  const w=await enviar('pc',nid,0,txtPeca(c));if(!w.v)throw new Error('cópia da peça');
  tv.pc[nid]=w.v;salvarT();c._v=marcaDe(nid,w.v,c);N.copias[id]=nid;
  porPecas([[id,dele],[nid,c]]);if(window.__trab)window.__trab.virouCopia(id,B._v,c);
  for(const k of['atual','propria']){const q=J(lsGet(PFX+k));if(q&&q.id===id&&q._v===B._v){q.id=nid;q._v=c._v;delete q._f;if(c.copia)q.copia=c.copia;lsSet(PFX+k,JSON.stringify(q));marcar(k)}}
  const quem=await nomeDe(n.q);avisar(dele?`${quem} também alterou esta peça. A sua foi salva como cópia.`:`${quem} apagou esta peça. A sua foi salva de novo.`,8000)}
/* apagar deixa o registro (x) para os outros computadores saberem. Se um colega mudou depois, não apaga: volta com a versão dele */
async function apagar(tipo,id,extra){const c=`${TB()}/${tipo}/${enc(id)}`;let b=tv[tipo][id];
  if(!b){const n=(await db.ref(c).once('value')).val();if(!n||n.x)return;b=n.v}
  const r=await enviar(tipo,id,b,null,extra);
  if(r.v){delete tv[tipo][id];salvarT();return}
  await aplicar(tipo,id,r.outro);avisar(`${await nomeDe(r.outro.q)} alterou este item antes. Ele não foi apagado.`,8000)}

/* fichas: a folha vai com atalhos e cada foto uma vez só (mesmos atalhos que o aparelho já usa) */
async function folhaLeve(html){let h=String(html||'');const fotos={};
  for(const u of new Set(h.match(/data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+/g)||[])){if(u.length<=2000)continue;
    const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(u)),id=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,40);fotos[id]=u;h=h.split(u).join('idb-img:'+id)}
  return {h,fotos}}
const atalhos=h=>[...new Set([...String(h).matchAll(/idb-img:([0-9a-f]{40})/g)].map(m=>m[1]))];
let ftJa=null;
async function subirFotos(fotos){ftJa=ftJa||new Set(J(lsGet('al__ft'))||[]);
  for(const id in fotos){if(ftJa.has(id))continue;try{await db.ref(`${TB()}/ft/${id}`).set(fotos[id])}catch(e){if(!negado(e))throw e;if((await db.ref(`${TB()}/ft/${id}`).once('value')).val()==null)throw e}
    ftJa.add(id);lsSet('al__ft',JSON.stringify([...ftJa]))}}
async function enviarFicha(id,v,base){const {html,_b,...meta}=v,{h,fotos}=await folhaLeve(html);await subirFotos(fotos);
  return enviar('fi',id,base,JSON.stringify(meta),n=>({[`${TB()}/fh/${enc(id)}`]:{v:n,h}}))}
function fichaConfirmada(id,antes,v){tv.fi[id]=v;salvarT();confirmar('_f',id.slice(1),antes,`${id}@${v}`)}
async function subirFicha(id){const IDB=window.__IDB,v=await IDB.__get('fichas',id);if(!v)return;const m=lerMarca(v._b,id),r=await enviarFicha(id,v,m?m.v:0);
  if(r.v){fichaConfirmada(id,v._b,r.v);return}
  const n=r.outro,pid=id.slice(1),virou=N.copias[pid];
  if(virou!=='vale'){ /* o colega salvou a ficha antes: a desta pessoa vira cópia (se a peça também virou cópia, é a ficha da cópia) */
    const nova={...v,id:virou?'f'+virou:id+'-'+Date.now()};delete nova._b;if(virou)nova.pid=virou;if(!n.x)nova.copia=meuNome();
    const w=await enviarFicha(nova.id,nova,0);if(!w.v)throw new Error('cópia da ficha');await IDB.__put('fichas',nova);fichaConfirmada(nova.id,undefined,w.v);
    if(!virou)avisar(`${await nomeDe(n.q)} também salvou esta ficha. A sua foi salva como cópia.`,8000)}
  delete N.copias[pid];await aplicar('fi',id,n);confirmar('_f',pid,v._b,n.x?undefined:`${id}@${n.v}`)}

/* recebe um registro da nuvem (ao abrir o site ou na hora em que o colega salva) e guarda no aparelho */
let dbLocal=null;const bancoLocal=async()=>dbLocal||(dbLocal=await abrirIdb().then(d=>{d.onversionchange=()=>{d.close();dbLocal=null};d.onclose=()=>{dbLocal=null};return d}));
const pendIdb=(st,id)=>idbSujo().some(x=>x.st===st&&x.id===id);
async function guardarLocal(st,fn){const d=await bancoLocal(),I=window.__IDB;await idbOp(d,st,'readwrite',fn);if(I){I.v++;if(window.__trab)window.__trab.mudou(st==='mapas'?'ma':'fi')}}
async function baixarFicha(id,n){const I=window.__IDB,d=await bancoLocal();if(I)I.pf++; /* enquanto baixa, o site não faz a limpeza de fotos sem uso */
  try{const f=(await db.ref(`${TB()}/fh/${enc(id)}`).once('value')).val()||{};
    for(const h of atalhos(f.h)){if(await idbOp(d,'fimgs','readonly',s=>s.getKey(h))!==undefined)continue;const src=(await db.ref(`${TB()}/ft/${h}`).once('value')).val();if(!src)throw new Error('foto da ficha '+h);await idbOp(d,'fimgs','readwrite',s=>s.put({id:h,src}))}
    await guardarLocal('fichas',s=>s.put({...J(n.d),id,html:f.h||''}))}finally{if(I)I.pf--}}
async function aplicar(tipo,id,n){
  if(tipo==='pc'){if(n.x){delete tv.pc[id];porPecas([[id,null]])}else{tv.pc[id]=n.v;porPecas([[id,comMarcas(id,J(n.d),n.v)]])}}
  else if(tipo==='ma'){if(n.x){delete tv.ma[id];await guardarLocal('mapas',s=>s.delete(id))}else{await guardarLocal('mapas',s=>s.put(J(n.d)));tv.ma[id]=n.v}}
  else{const pid=id.slice(1),marca=n.x?undefined:`${id}@${n.v}`;if(n.x){delete tv.fi[id];await guardarLocal('fichas',s=>s.delete(id))}else{await baixarFicha(id,n);tv.fi[id]=n.v}
    const p=listaPecas().find(q=>q.id===pid&&!q.rascunho);if(p&&p._f!==marca){const l=listaPecas();p._f=marca;lsSet(PFX+'pecas',JSON.stringify(l));const b=J(lsGet('al__b_pecas'))||[],q=b.find(q=>q.id===pid);if(q){q._f=marca;lsSet('al__b_pecas',JSON.stringify(b))}}}
  salvarT()}
/* o que esta pessoa mudou e ainda não subiu não é trocado: na hora de subir, o banco recusa e vira cópia */
function mexido(tipo,id){if(tipo!=='pc')return pendIdb(tipo==='fi'?'fichas':'mapas',id);
  const a=(J(lsGet('al__b_pecas'))||[]).find(p=>p.id===id),b=listaPecas().find(p=>p.id===id);if(b&&b.rascunho)return true;return (a?txtPeca(a):'')!==(b?txtPeca(b):'')}
async function chegou(tipo,id,n){if(!n||!n.v)return;if(n.s!==SID&&!mexido(tipo,id)&&(n.x?tv[tipo][id]:(tv[tipo][id]||0)<n.v))await aplicar(tipo,id,n);
  if(n.s!==SID&&n.t>tt[tipo]){tt[tipo]=n.t;salvarT()}}
async function puxarTrabalho(){const d=await bancoLocal(),ST={fi:'fichas',ma:'mapas'};
  for(const tipo of['fi','ma','pc']){const zero=!tt[tipo],q=db.ref(`${TB()}/${tipo}`),v=(await (zero?q:q.orderByChild('t').startAt(tt[tipo])).once('value')).val()||{};
    const l=Object.entries(v).sort((a,b)=>a[1].t-b[1].t);let n=0,falhou=false;
    if(tipo==='pc'){const muds=[];for(const [e,r] of l){const id=dec(e);if(mexido('pc',id))continue;if(r.x){if(tv.pc[id]){delete tv.pc[id];muds.push([id,null])}}else if((tv.pc[id]||0)<r.v){tv.pc[id]=r.v;muds.push([id,comMarcas(id,J(r.d),r.v)])}}
      if(muds.length)porPecas(muds);if(l.length)tt.pc=l[l.length-1][1].t;salvarT();continue}
    const locais=new Set(await idbOp(d,ST[tipo],'readonly',s=>s.getAllKeys()));
    for(const [e,r] of l){const id=dec(e);if(tipo==='fi'){msg('Carregando fichas… '+(++n)+' de '+l.length);barra(n/l.length)}
      try{if(!pendIdb(ST[tipo],id)&&(r.x?(tv[tipo][id]||locais.has(id)):(tv[tipo][id]||0)<r.v))await aplicar(tipo,id,r)}catch(er){console.error(tipo,id,er);falhou=true}
      if(!falhou)tt[tipo]=r.t}
    salvarT();
    /* o aparelho perdeu alguma (limpeza do navegador): baixa de novo. O que não é da empresa sai */
    for(const id in tv[tipo])if(!pendIdb(ST[tipo],id)&&await idbOp(d,ST[tipo],'readonly',s=>s.getKey(id))===undefined){try{const r=(await db.ref(`${TB()}/${tipo}/${enc(id)}`).once('value')).val();if(r)await aplicar(tipo,id,r)}catch(er){console.error(tipo,id,er)}}
    for(const id of locais)if(!tv[tipo][id]&&!pendIdb(ST[tipo],id))await idbOp(d,ST[tipo],'readwrite',s=>s.delete(id))}}
/* acompanha na hora o que os colegas salvam */
let filaVivo=Promise.resolve();
function ligarVivo(){if(N.vivo)return;N.vivo=1;
  for(const tipo of['pc','fi','ma']){const q=db.ref(`${TB()}/${tipo}`).orderByChild('t').startAt(tt[tipo]||0),f=s=>{const id=dec(s.key),n=s.val();filaVivo=filaVivo.then(()=>chegou(tipo,id,n)).catch(e=>console.error('chegou',tipo,id,e))};
    q.on('child_added',f,semAcesso);q.on('child_changed',f,semAcesso)}}
/* perdeu o acesso com o site aberto (removido da empresa): abre de novo, e a entrada apaga a cópia deste computador */
function semAcesso(e){console.warn('sem acesso',e&&e.message);if(Date.now()-(+sessionStorage.getItem('nv_sem')||0)<20000)return;sessionStorage.setItem('nv_sem',Date.now());location.reload()}

/* padrões da empresa: a primeira leitura abre o site; as seguintes são mudanças dos colegas */
function lerPadroes(ms){return new Promise((ok,er)=>{let prim=ms>0;const t=prim&&setTimeout(()=>{prim=false;er(new Error('tempo'))},ms);
  if(N.ouveP)return;N.ouveP=1;
  db.ref(PP()).on('value',s=>{const v=s.val()||{};if(prim){prim=false;clearTimeout(t);ok(v)}else padroesMudaram(v)},e=>{if(prim){prim=false;clearTimeout(t);er(e)}else semAcesso(e)})})}
function padroesMudaram(P){for(const k of COMP){const novo={},pk=P[k]||{},velho=N.padVal[k]||{};for(const e in pk)novo[dec(e)]=pk[e];
    const muds=[...new Set([...Object.keys(novo),...Object.keys(velho)])].filter(id=>novo[id]!==velho[id]);N.pad[k]=new Set(Object.keys(novo));N.padVal[k]=novo;if(!muds.length)continue;
    const loc=itens(k,J(lsGet(PFX+k))),b=itens(k,J(lsGet('al__b_'+k))),viva={};
    for(const id of muds){const v=novo[id]===MARCA?undefined:novo[id];if(loc[id]===v)continue;
      if(k==='padroes'||k==='linhas'){if(loc[id]===b[id])viva[id]=v}else N.recarregar=1}
    if(Object.keys(viva).length){for(const id in viva)for(const m of[loc,b]){if(viva[id]===undefined)delete m[id];else m[id]=viva[id]}
      lsSet(PFX+k,JSON.stringify(montar(k,loc)));lsSet('al__b_'+k,JSON.stringify(montar(k,b)));if(window.__trab)window.__trab.padrao(k,viva)}}
  const urls=J(lsGet('al__imgurl'))||{},im=P.imgs||{};N.pad.imgs=new Set(Object.keys(im).map(dec));for(const e in im)if(urls[dec(e)]!==im[e]&&!pendIdb('imgs',dec(e)))N.recarregar=1}
/* mockup, estampa, cor ou medida que um colega mudou entra na próxima troca de tela (nunca no meio do que está sendo feito) */
N.antesDeIr=function(t,voltando,pedidoAberto){if(!N.recarregar||N.iniciando||pedidoAberto||sujo().size||idbSujo().length||!navigator.onLine)return false;
  if(!['peca','ficha','mapa','pedido','salvas','fichas','mapas','mockups','estampas','cores'].includes(t))return false;
  N.recarregar=0;history.replaceState(null,'',location.pathname+'#'+t);location.reload();return true};
N.subir=function(){N.fila=N.fila.then(async()=>{if(!N.on||!navigator.onLine)return;const s=sujo();if(!s.size)return;let falhou=0;
  for(const k of[...s]){try{const raw=await subirChave(k);const s2=sujo();if(lsGet(PFX+k)===raw)s2.delete(k); /* v148: mudou durante o envio = continua na fila */lsSet('al__sujo',JSON.stringify([...s2]))}catch(e){falhou=1;console.error('subir',k,e);window.avisoErro&&avisoErro('Não foi possível enviar para a nuvem neste momento. Os dados estão salvos neste aparelho e o envio será tentado novamente.')}}
  if(sujo().size&&!falhou)agendar()}).catch(e=>console.error(e));return N.fila};

/* imagens, fichas e mapas (IndexedDB) */
const idbSujo=()=>J(lsGet('al__sujoIdb'))||[];
/* v148: cada pedido de envio ganha um número (n). Depois de enviar, sai da fila só o pedido que foi enviado; uma mudança feita durante o envio continua na fila */
let seqIdb=0;
function marcarIdb(st,id,op){const l=idbSujo().filter(x=>!(x.st===st&&x.id===id));l.push({st,id,op,n:Date.now()*1000+(seqIdb++%1000)});lsSet('al__sujoIdb',JSON.stringify(l));agendarIdb()}
let tIdb=0;function agendarIdb(){clearTimeout(tIdb);tIdb=setTimeout(()=>N.subirIdb(),600)}
/* v147: antes de enviar ao Cloudinary confere se é imagem (PNG/JPG/WEBP) e o tamanho (até 10 MB, limite do Cloudinary); se recusar ou falhar, avisa e a imagem continua guardada no computador */
const CLD_MAX=10*1024*1024;
function cldConferir(src){const m=/^data:image\/(png|jpe?g|webp);base64,/i.exec(typeof src==='string'?src:'');
  if(!m)return 'tipo';if(Math.floor((src.length-m[0].length)*3/4)>CLD_MAX)return 'tamanho';return ''}
function cldAvisar(t){const n=Date.now();if(n-(cldAvisar.t||0)<20000)return;cldAvisar.t=n;avisar(t,7000)}
async function cloud(src,pasta){const bad=cldConferir(src);if(bad){cldAvisar('Imagem não enviada: use PNG, JPG ou WEBP de até 10 MB. Ela continua salva neste computador.');throw new Error('imagem recusada: '+bad)}
  const f=new FormData();f.append('file',src);f.append('upload_preset',CLD.preset);f.append('folder',CLD.pasta+'/'+pasta);
  const r=await fetch(`https://api.cloudinary.com/v1_1/${CLD.nuvem}/image/upload`,{method:'POST',body:f});const j=await r.json();if(!j.secure_url)throw new Error('cloudinary '+JSON.stringify(j.error||j));return j.secure_url}
N.subirIdb=function(){N.fila=N.fila.then(async()=>{if(!N.on||!navigator.onLine)return;const IDB=window.__IDB;
  for(const x of idbSujo()){N.pendentes=idbSujo().length;try{
    if(x.st==='imgs'){if(x.op!=='del'&&N.pode('imgs',x.id)){const v=await IDB.__get('imgs',x.id);if(v&&v.src){const url=v.src.startsWith('http')?v.src:await cloud(v.src,'imgs');
        const m=J(lsGet('al__imgurl'))||{};m[x.id]=url;lsSet('al__imgurl',JSON.stringify(m));await enviarPadrao('imgs',x.id,url,!ehPadrao('imgs',x.id))}}} /* apagar no aparelho não apaga a imagem da empresa: fichas e peças podem usar */
    else if(x.st==='fichas'){if(sujo().has('pecas'))await subirPecas(); /* a peça vai antes da ficha dela */
      if(x.op==='del')await apagar('fi',x.id,()=>({[`${TB()}/fh/${enc(x.id)}`]:null}));else await subirFicha(x.id)}
    else if(x.st==='mapas'){if(x.op==='del')await apagar('ma',x.id);else{const v=await IDB.__get('mapas',x.id);if(v){const r=await enviar('ma',x.id,tv.ma[x.id]||0,JSON.stringify(v));if(r.v){tv.ma[x.id]=r.v;salvarT()}else await aplicar('ma',x.id,r.outro)}}} /* mapa mudado ganha outro id: mesmo id = mesmo mapa */
    lsSet('al__sujoIdb',JSON.stringify(idbSujo().filter(y=>!(y.st===x.st&&y.id===x.id&&y.op===x.op&&y.n===x.n))))
  }catch(e){console.error('subirIdb',x,e);/* v148: imagem recusada (tipo/tamanho) sai da fila de envio: tentar de novo nunca daria certo. Ela continua guardada neste computador. */
    if(/imagem recusada/.test(e&&e.message||'')){lsSet('al__sujoIdb',JSON.stringify(idbSujo().filter(y=>!(y.st===x.st&&y.id===x.id&&y.op===x.op&&y.n===x.n))));continue}
    if(x.st==='imgs'&&x.op!=='del')cldAvisar('Não foi possível salvar a imagem na nuvem. Ela continua salva neste computador e será enviada de novo.')}}N.pendentes=idbSujo().length}).catch(e=>console.error(e));return N.fila};
N.esvaziar=async function(cb){for(let i=0;i<200;i++){await N.subir();await N.subirIdb();const n=idbSujo().length+sujo().size;if(cb)cb(n);if(!n)return true;if(!navigator.onLine)return false;await new Promise(r=>setTimeout(r,500))}return false};
N.ligarIdb=()=>ligarIdb();
function ligarIdb(){const IDB=window.__IDB;if(!IDB||IDB.__ligado)return;IDB.__ligado=1;
  IDB.__put=IDB.put.bind(IDB);IDB.__del=IDB.del.bind(IDB);IDB.__get=IDB.get.bind(IDB);
  IDB.put=async function(st,v){const r=await IDB.__put(st,v);if(N.on&&v&&v.id!=null)marcarIdb(st,v.id,'put');return r};
  IDB.del=async function(st,id){const r=await IDB.__del(st,id);if(N.on)marcarIdb(st,id,'del');return r}}

/* ---------- puxar ---------- */
function abrirIdb(){return new Promise((ok,er)=>{const r=indexedDB.open('jottas-aline',3);r.onupgradeneeded=()=>{const d=r.result;for(const n of['fichas','mapas','imgs','fimgs'])if(!d.objectStoreNames.contains(n))d.createObjectStore(n,{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>er(r.error)})}
function idbOp(d,st,modo,fn){return new Promise((ok,er)=>{const t=d.transaction(st,modo),r=fn(t.objectStore(st));t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>er(t.error)})}
const comTempo=(p,ms)=>Promise.race([p,new Promise((_,er)=>setTimeout(()=>er(new Error('tempo')),ms))]);
/* este aparelho já tem os dados desta pessoa? (então dá para abrir sem internet) */
function temLocal(){return lsGet('al__dono')===N.uid&&!!(lsGet('al__b_artx')||lsGet(PFX+'atual'))}
async function puxar(){
  const u=UE();msg('Carregando os dados da nuvem…');
  const [P,ls,ras,au]=await comTempo(Promise.all([lerPadroes(temLocal()?8000:25000),db.ref(u+'/ls').once('value').then(x=>x.val()||{}),db.ref(u+'/i/pecas').once('value').then(x=>x.val()||{}),
    souEditor()?null:db.ref(TB()+'/au').once('value').then(x=>x.val())]),temLocal()?8000:25000);
  N.autor=au||{};if(au)lsSet('al__au',JSON.stringify(au));
  const pendente=sujo();
  /* padrões da empresa */
  for(const k of COMP){const m={},pk=P[k]||{};N.pad[k]=new Set(Object.keys(pk).map(dec));
    N.padVal[k]={};for(const e in pk){N.padVal[k][dec(e)]=pk[e];if(pk[e]!==MARCA)m[dec(e)]=pk[e]}
    lsSet('al__c_'+k,JSON.stringify(montar(k,m))); /* como está na nuvem */
    if(pendente.has(k))continue;
    if(Object.keys(m).length||lsGet(PFX+k)!==null){const val=JSON.stringify(montar(k,m));lsSet(PFX+k,val);lsSet('al__b_'+k,val)}}
  N.pad.imgs=new Set(Object.keys(P.imgs||{}).map(dec));
  if(lsGet(PFX+'linMig2')===null)lsSet(PFX+'linMig2','1'); /* as linhas da empresa já estão no lugar novo */
  /* o que está aberto na tela de cada um */
  for(const e in ls){const k=dec(e);if(!pendente.has(k)&&ls[e]!=null)lsSet(PFX+k,ls[e])}
  /* primeira vez com o trabalho por empresa neste aparelho: fica só o que ainda não tinha subido */
  if(lsGet('al__tv')===null){const b=new Map((J(lsGet('al__b_pecas'))||[]).map(p=>[p.id,txtPeca(p)])),l=pendente.has('pecas')?(J(lsGet(PFX+'pecas'))||[]).filter(p=>b.get(p.id)!==txtPeca(p)):[];
    lsSet(PFX+'pecas',JSON.stringify(l));lsSet('al__b_pecas','[]');salvarT()}
  await puxarTrabalho();
  if(!pendente.has('pecas')){const r=[];for(const e in ras){const p=J(ras[e]);if(p&&!tv.pc[p.id])r.push(p)}for(const c of[PFX+'pecas','al__b_pecas'])lsSet(c,JSON.stringify([...(J(lsGet(c))||[]).filter(p=>!p.rascunho),...r]))}
  /* imagens */
  const d=await bancoLocal(),urls=J(lsGet('al__imgurl'))||{},imgs={};for(const e in(P.imgs||{}))imgs[dec(e)]=P.imgs[e];
  const baixar=Object.entries(imgs).filter(([id,url])=>urls[id]!==url&&!pendIdb('imgs',id));
  let n=0;for(const[id,url]of baixar){msg('Carregando imagens… '+(++n)+' de '+baixar.length);barra(n/baixar.length);
    try{const rsp=await fetch(url);if(!rsp.ok)throw new Error('download '+rsp.status);const b=await rsp.blob();if(!/^image\//.test(b.type))throw new Error('não é imagem: '+b.type); /* v148: página de erro não é guardada como imagem */const src=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)});
      await idbOp(d,'imgs','readwrite',s=>s.put({id,src}));urls[id]=url;lsSet('al__imgurl',JSON.stringify(urls))}catch(e){console.error('img',id,e)}}}

/* ---------- v171: levar para a empresa o que estava só com a pessoa (u/<uid>) ----------
   Só copia: u/<uid> fica como estava. Cada item é lido de volta e comparado antes de o site passar a usar o lugar novo.
   Se parar no meio, da próxima vez continua: o que já chegou igual não é enviado de novo. */
async function levarParaEmpresa(){const u='u/'+N.uid,nova=UE(),ler1=c=>db.ref(c).once('value').then(s=>s.val());
  if(await lerNv(nova+'/levou',temLocal()?8000:25000))return;
  const ja=await ler1(u+'/levou');if(ja&&ja!==N.eid){await db.ref(nova+'/levou').set(Date.now());return} /* esse trabalho é de outra empresa */
  msg('Conferindo o trabalho salvo…');const dona=N.super||N.papel==='dona';
  const [ls,it,ma,fi,meus]=(await Promise.all(['ls','i','ma','fi','meus'].map(k=>ler1(u+'/'+k)))).map(x=>x||{});
  /* o que ainda não tinha subido deste computador */
  const d=await bancoLocal(),meu=lsGet('al__dono')===N.uid&&(!lsGet('al__eid')||lsGet('al__eid')===N.eid)&&lsGet('al__tv')===null,fhL={};
  if(meu){for(const k of sujo()){if(COMP.includes(k)&&!['padroes','linhas'].includes(k))continue;const raw=lsGet(PFX+k);if(raw===null)continue;
      if(ITENS[k]){it[k]={};const m=itens(k,J(raw));for(const id in m)it[k][enc(id)]=m[id]}else ls[enc(k)]=raw}
    for(const x of idbSujo()){if(x.st==='mapas'){const v=x.op!=='del'&&await idbOp(d,'mapas','readonly',s=>s.get(x.id));if(v)ma[enc(x.id)]=JSON.stringify(v);else if(x.op==='del')delete ma[enc(x.id)]}
      if(x.st==='fichas'){const v=x.op!=='del'&&await idbOp(d,'fichas','readonly',s=>s.get(x.id));if(v){let {html,...m}=v;html=String(html||'');
          for(const h of atalhos(html)){const f=await idbOp(d,'fimgs','readonly',s=>s.get(h));if(!f)throw new Error('foto da ficha '+h);html=html.split('idb-img:'+h).join(f.src)}fi[enc(x.id)]=JSON.stringify(m);fhL[enc(x.id)]=html}
        else if(x.op==='del')delete fi[enc(x.id)]}}}
  const todas=Object.values(it.pecas||{}).map(J).filter(Boolean),salvas=todas.filter(p=>!p.rascunho),rasc=todas.filter(p=>p.rascunho);
  const temMeus=dona&&Object.keys(meus).length,tem=salvas.length+Object.keys(fi).length+Object.keys(ma).length+Object.keys(it.padroes||{}).length+Object.keys(it.linhas||{}).length+(temMeus?1:0);
  const fhs={};let antes={};
  if(tem){
    msg('As peças salvas, as fichas e os mapas passam a ser da empresa: todos os usuários podem ver e alterar. Antes, salve uma cópia neste computador.');mostra('nv-copia','nv-sair');
    await new Promise(ok=>{$n('nv-copia').onclick=ok});mostra('nv-barra');
    let n=0;const F=Object.keys(fi);for(const e of F){msg('Preparando a cópia… '+(++n)+' de '+F.length);barra(n/F.length);const h=fhL[e]!==undefined?fhL[e]:await ler1(`${u}/fh/${e}`);fhs[e]=h==null?'':h}
    antes=await ler1(PP())||{};
    const primeira=dona&&(!(antes.padroes||antes.linhas)||!!await ler1(nova+'/antes')); /* a empresa já tem padrões levados por outra pessoa: só completa o que falta */
    const partes=['{"app":"jottas-aline","empresa":'+JSON.stringify(N.eid)+',"data":'+JSON.stringify(new Date().toISOString())+',"p":',JSON.stringify(antes),',"u":',JSON.stringify({ls,i:it,ma,fi,meus}),',"fh":{'];
    F.forEach((e,i)=>partes.push((i?',':'')+JSON.stringify(e)+':'+JSON.stringify(fhs[e])));partes.push('}}');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(partes,{type:'application/json'}));a.download='copia-'+N.eid+'-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},60000);
    /* 1) padrões da empresa: padrões dos modelos, linhas da ficha e, do responsável, o que valia só para ele */
    msg('Levando para a empresa…');const P={},troca={};
    if(temMeus)for(const k in meus)for(const e in meus[k])if(primeira||(antes[k]||{})[e]===undefined)(P[k]=P[k]||{})[e]=meus[k][e];
    for(const k of['padroes','linhas'])for(const e in it[k]||{}){if((antes[k]||{})[e]!==undefined&&!primeira)continue;(P[k]=P[k]||{})[e]=it[k][e]}
    for(const k in P)for(const e in P[k])if((antes[k]||{})[e]!==P[k][e]){const v=(antes[k]||{})[e];(troca[k]=troca[k]||{})[e]=v===undefined?null:v}
    if(Object.keys(troca).length&&!await ler1(nova+'/antes'))await db.ref(nova+'/antes').set(troca); /* como estava, para poder voltar */
    const certos=[];for(const k in P)for(const e in P[k])if((antes[k]||{})[e]!==P[k][e]){if(k==='imgs'||COMP.includes(k)){const ok=await enviarPadrao(k,dec(e),P[k][e],(antes[k]||{})[e]===undefined);if(ok)certos.push([k,e])}}
    /* 2) peças, mapas e fichas */
    const la={};for(const t of['pc','ma','fi'])la[t]=await ler1(TB()+'/'+t)||{};const nomes={};
    const poe=async(t,id,d,envia)=>{const r=la[t][enc(id)];if(r&&r.d===d&&!envia)return id;let nid=id;if(r&&r.d!==d)nid=id+'-'+N.uid.slice(0,6).toLowerCase(); /* já existe outro com o mesmo código: entra com código novo */
      const d2=nid===id?d:JSON.stringify({...J(d),id:nid}),r2=la[t][enc(nid)];if(r2&&r2.d===d2&&!envia)return nid;
      const w=envia?await envia(nid,r2&&r2.d===d2?r2.v:0):await enviar(t,nid,0,d2);if(!w.v)throw new Error('já existe '+t+' '+nid);return nid};
    n=0;const total=salvas.length+Object.keys(ma).length+F.length,passo=()=>{msg('Levando para a empresa… '+(++n)+' de '+total);barra(n/total)};
    for(const p of salvas){passo();nomes[p.id]=await poe('pc',p.id,txtPeca(p))}
    const mapas={};for(const e in ma){passo();const m=J(ma[e]);if(!m)continue;const ids=((m.mapa||{}).itens||[]);if(ids.some(i=>nomes[i]&&nomes[i]!==i))m.mapa.itens=ids.map(i=>nomes[i]||i);
      const r=rasc.filter(p=>ids.includes(p.id)).map(semMarcas);if(r.length)m.pecas=r;mapas[e]=m;m.id=await poe('ma',m.id||dec(e),JSON.stringify(m))}
    const fichas={};for(const e of F){passo();const m=J(fi[e])||{},id=dec(e);if(nomes[m.pid]&&nomes[m.pid]!==m.pid)m.pid=nomes[m.pid];m.id=id;
      const jaFoi=la.fi[e]&&la.fi[e].d===JSON.stringify(m);const nid=await poe('fi',id,JSON.stringify(m),jaFoi?undefined:async nid=>{const w=await enviarFicha(nid,{...m,id:nid,html:fhs[e]},0);return w});m.id=nid;fichas[e]=m}
    /* 3) lê tudo de volta e compara */
    msg('Conferindo se tudo chegou igual…');const pc=await ler1(TB()+'/pc')||{},mm=await ler1(TB()+'/ma')||{},ff=await ler1(TB()+'/fi')||{},pp=await ler1(PP())||{},erro=t=>{throw new Error('conferência: '+t)};
    for(const p of salvas){const r=pc[enc(nomes[p.id])];if(!r||r.d!==txtPeca({...p,id:nomes[p.id]}))erro('peça '+p.id)}
    for(const e in mapas){const r=mm[enc(mapas[e].id)];if(!r||r.d!==JSON.stringify(mapas[e]))erro('mapa '+e)}
    for(const [k,e] of certos)if((pp[k]||{})[e]!==P[k][e])erro('padrão '+k+' '+e);
    const fotos={};n=0;for(const e of F){msg('Conferindo se tudo chegou igual… '+(++n)+' de '+F.length);barra(n/F.length);const id=enc(fichas[e].id),r=ff[id];if(!r||r.d!==JSON.stringify(fichas[e]))erro('ficha '+e);
      const f=await ler1(`${TB()}/fh/${id}`);let h=(f||{}).h||'';for(const x of atalhos(h)){if(!fotos[x])fotos[x]=await ler1(`${TB()}/ft/${x}`);if(!fotos[x])erro('foto '+x);h=h.split('idb-img:'+x).join(fotos[x])}if(h!==fhs[e])erro('folha '+e)}}
  /* o que está aberto na tela continua da pessoa */
  if(Object.keys(ls).length)await db.ref(nova+'/ls').set(ls);
  if(rasc.length)await db.ref(nova+'/i/pecas').set(Object.fromEntries(rasc.map(p=>[enc(p.id),txtPeca(p)])));
  await db.ref(u+'/levou').set(N.eid);await db.ref(nova+'/levou').set(Date.now());
  if(meu){const s=new Set([...sujo()].filter(k=>COMP.includes(k)&&!['padroes','linhas'].includes(k)));lsSet('al__sujo',JSON.stringify([...s]));lsSet('al__sujoIdb',JSON.stringify(idbSujo().filter(x=>x.st==='imgs')))}}
/* volta atrás: devolve para u/<uid> o trabalho como está agora (com o que foi feito depois), do jeito que a versão 169 lê. Só pelo console, antes de voltar a versão. */
N.voltarParaPessoa=async function(){if(!await N.esvaziar())throw new Error('ainda há dados subindo');const u='u/'+N.uid,ler1=c=>db.ref(c).once('value').then(s=>s.val()),
    pc=await ler1(TB()+'/pc')||{},ma=await ler1(TB()+'/ma')||{},fi=await ler1(TB()+'/fi')||{},p=await ler1(PP())||{},ls=await ler1(UE()+'/ls'),ras=await ler1(UE()+'/i/pecas')||{};
  const vivos=o=>Object.fromEntries(Object.entries(o).filter(([,r])=>!r.x).map(([e,r])=>[e,r.d])),tira=o=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>v!==MARCA));
  const F=vivos(fi),fotos={};for(const e in F){let h=((await ler1(`${TB()}/fh/${e}`))||{}).h||'';for(const x of atalhos(h)){fotos[x]=fotos[x]||await ler1(`${TB()}/ft/${x}`);h=h.split('idb-img:'+x).join(fotos[x])}await db.ref(`${u}/fh/${e}`).set(h)}
  await db.ref(u).update({'i/pecas':{...ras,...vivos(pc)},'i/padroes':tira(p.padroes),'i/linhas':tira(p.linhas),ma:vivos(ma),fi:F,ls:ls||{},meus:Object.fromEntries(COMP.filter(k=>k!=='padroes'&&k!=='linhas').map(k=>[k,Object.fromEntries(Object.entries(p[k]||{}).filter(([,v])=>v===MARCA))])),levou:null,[`e/${N.eid}/levou`]:null});
  return {pecas:Object.keys(vivos(pc)).length,fichas:Object.keys(F).length,mapas:Object.keys(vivos(ma)).length}};

/* ---------- levar os dados deste aparelho (site antigo: sc_* + banco estudio-santacosta) ---------- */
function temDadosAntigos(){const n=k=>{const v=J(lsGet('sc_'+k));return v?(Array.isArray(v)?v.length:Object.keys(v).length):0};return n('pecas')+n('ups')+n('artx')+n('estinfo')+n('medidas')>0}
async function lerAntigos(){const ls={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('sc_'))ls[k]=localStorage.getItem(k)}
  const idb={fichas:[],mapas:[],imgs:[]};try{const d=await new Promise((ok,er)=>{const r=indexedDB.open('estudio-santacosta');r.onsuccess=()=>ok(r.result);r.onerror=()=>er(r.error)});
    for(const st of Object.keys(idb))if(d.objectStoreNames.contains(st))idb[st]=await idbOp(d,st,'readonly',s=>s.getAll());d.close()}catch(e){}
  return {app:'estudio-santacosta',ls,idb}}

/* ---------- abrir o site ---------- */
function abrirSite(){
  if(abrirSite.foi)return;abrirSite.foi=1;
  window.__pronto=()=>{setTimeout(()=>{N.iniciando=false;N.subir();N.subirIdb();
    if(N.levarDepois){const d=N.levarDepois;N.levarDepois=null;N.padIni={};for(const k in N.pad)N.padIni[k]=new Set(N.pad[k]);N.migrando=true;
    for(const k of COMP){lsSet('al__b_'+k,lsGet('al__c_'+k)||'null');marcar(k)} /* tudo o que está neste aparelho e não está na nuvem sobe */window.__importarDados&&window.__importarDados(d,true)}},1500)};
  /* v149: o site fica no app.js (antes, dentro do index.html) */
  const n=document.createElement('script');n.src='app.js?v='+VERSAO;
  n.onload=()=>{ligarIdb();if(!N.levarDepois)tela.style.display='none';else msg('Consolidando os dados…')};
  n.onerror=()=>{msg('Não foi possível abrir o sistema. Verifique a conexão com a internet e recarregue a página.');mostra('nv-sair')};
  document.body.appendChild(n);
  window.addEventListener('online',()=>{N.subir();N.subirIdb();if(N.on){lerPadroes(0);ligarVivo()}});
  if(navigator.onLine){lerPadroes(0);ligarVivo()}
  let salvando=0;setInterval(()=>{if(sujo().size||idbSujo().length){salvando=1;avisar(navigator.onLine?'Salvando na nuvem…':'Sem conexão · salvo no aparelho')}else if(!navigator.onLine)avisar('Sem conexão');else if(salvando){salvando=0;avisar('Salvo na nuvem',1500)}},2000)} /* v169: depois de salvar, mostra "Salvo na nuvem" por um instante */

/* ---------- v149: empresa ----------
   Cada pessoa faz parte de uma empresa (usuarios/<e-mail> = id da empresa). A empresa guarda o cadastro, o logo, as lojas da grade,
   a cartela, as estampas e a tipografia (empresas/<id>/info), quem faz parte (membros), o perfil de cada um (perfis) e os padrões (p).
   O trabalho (peças salvas, fichas, mapas) também é da empresa (v171). O administrador geral (super) cria empresas. */
const ek=()=>emailKey(N.email);
const lerNv=async(c,ms)=>(await comTempo(db.ref(c).once('value'),ms||15000)).val();
const slug=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);
/* foto/logo: reduz no aparelho antes de guardar (perfil 160 px, logo 480 px), para caber leve na nuvem */
function reduzirFoto(file,max,tipo){return new Promise((ok,er)=>{const fr=new FileReader();fr.onerror=()=>er(fr.error);fr.onload=()=>{const im=new Image();im.onerror=()=>er(new Error('imagem'));im.onload=()=>{
  const e=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*e));c.height=Math.max(1,Math.round(im.height*e));
  const x=c.getContext('2d');if(tipo==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(im,0,0,c.width,c.height);ok(c.toDataURL(tipo,.85))};im.src=fr.result};fr.readAsDataURL(file)})}
/* v151: a Santacosta já está na nuvem (criada na v150; nada dela fica mais no código). Se o administrador ficar sem empresa, volta a ligar ele à Santacosta. */
async function religarSantacosta(){const E='santacosta';if(!await lerNv('empresas/'+E+'/info/nome'))return null;await db.ref('usuarios/'+ek()).set(E);return E}
/* monta window.EMPRESA (lido pelo site ao abrir) e guarda uma cópia para abrir sem internet */
async function carregarEmpresa(){const info=await lerNv('empresas/'+N.eid+'/info')||{};
  const per=await lerNv('empresas/'+N.eid+'/perfis/'+ek()).catch(()=>null);
  let alf=null;const T=info.tipo||{};
  if(T.alf){const c=J(lsGet('al__alf'));if(c&&c.id===T.alf&&c.json)alf=c;else{try{const a=await lerNv('alfabetos/'+T.alf,30000);if(a){alf={id:T.alf,json:a.json,png:a.png};try{lsSet('al__alf',JSON.stringify(alf))}catch(e){console.warn(e)}}}catch(e){console.error(e)}}}
  const emp={id:N.eid,papel:N.papel,super:N.super,email:N.email,info,perfil:per||{}};lsSet('al__emp',JSON.stringify(emp));return {emp,alf}}
function usarEmpresa(emp,alf){N.eid=emp.id;N.papel=emp.papel;N.super=!!emp.super;N.info=emp.info||{};N.meu=emp.perfil||{};const i=N.info;
  window.EMPRESA={id:emp.id,nome:i.nome||'',logo:i.logo||'',lojas:i.lojas||[],prontos:i.prontos||[],ting:i.ting||[],cartela:i.cartela||[],pad:i.pad||{},tipo:i.tipo||{},alf:alf&&alf.id===((i.tipo||{}).alf)?alf:null,semear:i.semear||null};N.tipografia()}

/* quem saiu da empresa não fica com a cópia do trabalho neste computador */
function apagarLocal(){for(const k of Object.keys(localStorage))if(k.startsWith(PFX))remOrig.call(localStorage,k);if(dbLocal){dbLocal.close();dbLocal=null}try{indexedDB.deleteDatabase('jottas-aline')}catch(e){}}
function limparAparelho(){if(lsGet('al__dono')===N.uid)apagarLocal()}
async function entrou(user){
  N.uid=user.uid;N.email=String(user.email||'').toLowerCase();
  msg('Conferindo o acesso…');
  const cache=J(lsGet('al__emp'));const temCache=cache&&cache.email===N.email&&cache.id;
  let alf=null;
  if(!navigator.onLine&&temCache&&temLocal()){usarEmpresa(cache,J(lsGet('al__alf')))} /* sem internet: vale o que já foi conferido neste aparelho */
  else{try{
      N.super=N.email===DONO||await lerNv('super/'+ek(),temLocal()?6000:15000).catch(()=>false)===true;
      let eid=await lerNv('usuarios/'+ek(),temLocal()?6000:15000);
      if(!eid&&N.email===DONO)eid=await religarSantacosta();
      if(!eid){msg('O e-mail '+N.email+' ainda não está vinculado a nenhuma empresa. Solicite a inclusão ao responsável pela sua empresa e acesse novamente.');limparAparelho();mostra('nv-sair');return}
      N.eid=eid;N.papel=await lerNv('empresas/'+eid+'/membros/'+ek())||'';
      if(!N.papel&&N.super){try{await db.ref('empresas/'+eid+'/membros/'+ek()).set('dona');N.papel='dona'}catch(e){console.warn(e)}} /* o trabalho só abre para quem é da empresa */
      if(!N.papel&&!N.super){msg('O e-mail '+N.email+' não está mais vinculado à empresa. Entre em contato com o responsável.');limparAparelho();mostra('nv-sair');return}
      msg('Carregando a empresa…');let r=await carregarEmpresa();
      if(r.emp.info&&r.emp.info.cadastroPendente){ /* v167: empresa nova: a responsável completa o cadastro antes de usar */
        if(N.papel!=='dona'){msg('O cadastro da sua empresa ainda não foi concluído pelo responsável. Tente novamente mais tarde.');mostra('nv-sair');return}
        N.info=r.emp.info;msg('Conclua o cadastro da empresa para começar.');await primeiroCadastro();msg('Carregando a empresa…');r=await carregarEmpresa()}
      usarEmpresa(r.emp,r.alf)}
    catch(e){console.error(e);if(temCache&&temLocal()){usarEmpresa(cache,J(lsGet('al__alf')));avisar('Sem conexão: abrindo o conteúdo salvo neste aparelho',5000)}
      else{msg('Não foi possível conectar à nuvem. Verifique a conexão com a internet e tente novamente.');mostra('nv-sair');return}}}
  if(lsGet('al__dono')&&lsGet('al__dono')!==N.uid||lsGet('al__eid')&&lsGet('al__eid')!==N.eid){ /* outra pessoa (ou outra empresa) neste aparelho: limpa o que era da anterior */
    const emp=lsGet('al__emp'),al=lsGet('al__alf');apagarLocal();
    if(emp)lsSet('al__emp',emp);if(al)lsSet('al__alf',al)}
  lsSet('al__dono',N.uid);lsSet('al__eid',N.eid);lerT();N.ok=new Set(J(lsGet('al__ok'))||[]);N.autor=J(lsGet('al__au'))||{};
  for(const k of COMP){const m=itens(k,J(lsGet('al__c_'+k)));N.pad[k]=new Set(Object.keys(m));N.padVal[k]=m} /* se abrir sem internet, vale a última cópia */
  if(navigator.onLine)try{await levarParaEmpresa()}catch(e){console.error(e);
    if(!/tempo/.test(e&&e.message||'')||!temLocal()||lsGet('al__tv')===null){msg('Não foi possível levar o trabalho para a empresa agora. Nada foi alterado nem apagado. Verifique a internet e tente de novo.');mostra('nv-deNovo','nv-sair');return}}
  N.on=true;
  if(!navigator.onLine&&temLocal()){avisar('Sem conexão: abrindo o conteúdo salvo neste aparelho',5000);abrirSite();return}
  try{await puxar()}catch(e){console.error(e);if(!lsGet('al__b_artx')&&!lsGet(PFX+'atual')){msg('Não foi possível conectar à nuvem. Verifique a conexão com a internet e tente novamente.');mostra('nv-sair');return}avisar('Sem conexão: abrindo o conteúdo salvo neste aparelho',5000)}
  if(!lsGet('al__levou')&&temDadosAntigos()){ /* pergunta em cada aparelho que tem o site antigo */
    msg('Este computador contém peças, fichas, estampas e mockups da versão anterior. Deseja levar todo o conteúdo para a sua conta? Nada será apagado deste computador.');mostra('nv-levar','nv-pular');
    $n('nv-levar').onclick=async()=>{mostra('nv-barra');msg('Consolidando os dados…');N.levarDepois=await lerAntigos();abrirSite()};
    $n('nv-pular').onclick=()=>{lsSet('al__levou','pulou');abrirSite()};return}
  abrirSite()}

/* chamado pelo site depois de importar: espera subir tudo e marca que já levou */
N.depoisDeImportar=async function(migracao){tela.style.display='flex';mostra('nv-barra');msg('Enviando para a nuvem…');
  const ok=await N.esvaziar(n=>{msg('Enviando para a nuvem… faltam '+n);});
  if(migracao&&ok){lsSet('al__levou',String(Date.now()));await db.ref(UE()+'/migrou').set(Date.now())}N.migrando=false;
  msg(ok?'Pronto! Tudo está na nuvem.':'Parte ficou neste aparelho e sobe quando a internet voltar.')}

N.sair=async function(){if((sujo().size||idbSujo().length)&&!confirm('Ainda há dados sendo enviados para a nuvem. Deseja sair mesmo assim?'))return;await auth.signOut();location.reload()};

/* ---------- v149: janelas Perfil, Empresa, Pessoas e Empresas ---------- */
const hh=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'); /* texto digitado nunca vira código */
const FONTES=['Jost','Archivo Black','Bebas Neue','DM Serif Display','Pacifico','Space Mono','Playfair Display','Anton','Righteous'];
const PAPEIS={dona:'Responsável',editor:'Muda os padrões',membro:'Usa o sistema'};
/* v167: planos. Cada pessoa ocupa uma vaga (a1, a2…); a trava fica nas regras do banco: sem vaga livre, o banco recusa a pessoa nova.
   Empresa sem plano (as antigas, como a Santacosta até o administrador escolher um) não tem limite. Só o administrador muda o plano. */
const PLANOS={individual:{nome:'Individual',acessos:1},empresa:{nome:'Empresa',acessos:2},empresa3:{nome:'Empresa + 1 acesso',acessos:3}};
const planoNovo=t=>{t=PLANOS[t]?t:'empresa';const n=PLANOS[t].acessos,v={};for(let i=1;i<=n;i++)v['a'+i]=true;return {tipo:t,acessos:n,vagas:v}};
const nomePlano=pl=>(PLANOS[pl&&pl.tipo]||{}).nome||'Plano';
const qtAc=n=>n+' '+(n===1?'acesso':'acessos');
const vagaLivre=(pl,sl)=>Object.keys((pl&&pl.vagas)||{}).sort().find(v=>!(sl||{})[v]);
const barraAc=(u,t)=>`<div class="pr-ac"><div class="pr-ac-l"><b>${u} de ${t} ${t===1?'acesso usado':'acessos usados'}</b></div><div class="pr-bar" role="img" aria-label="${u} de ${t} acessos usados"><span style="width:${Math.min(100,Math.round(u/t*100))}%"></span></div></div>`;
const caixaPlano=(pl,u)=>`<div class="pr-plano"><div><b>Plano ${hh(nomePlano(pl))}</b><small>${qtAc(pl.acessos)}</small></div>${barraAc(u,pl.acessos)}</div>`;
const podeEmpresa=()=>N.super||N.papel==='dona';
/* v159: dentro da janela Conta, cada parte (empresa, pessoas, empresas) é montada num pedaço da mesma janela, sem título nem botão Fechar próprios */
function montarEm(alvo,id,html){if(!alvo)return janela(id,html);alvo.innerHTML=html.replace(/^<h3>.*?<\/h3>/,'').replace(/<button class="btn cancela" type="button" data-fechar>[^<]*<\/button>/g,'');return alvo}
function janela(id,html){let dl=document.getElementById(id);if(dl)dl.remove();dl=document.createElement('dialog');dl.id=id;dl.className='nv-dlg';dl.innerHTML=html;document.body.appendChild(dl);
  dl.addEventListener('close',()=>dl.remove());dl.querySelectorAll('[data-fechar]').forEach(b=>b.onclick=()=>dl.close());dl.showModal();return dl}
const iniciais=t=>String(t||'?').trim().split(/[\s@.]+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join('')||'?';
N.avatar=(foto,nome,tam)=>foto?`<img class="nv-av" src="${hh(foto)}" alt="" style="width:${tam}px;height:${tam}px">`:`<span class="nv-av" aria-hidden="true" style="width:${tam}px;height:${tam}px;font-size:${Math.round(tam*.4)}px">${hh(iniciais(nome))}</span>`;
const avisoDlg=(dl,t,ruim)=>{const a=dl.querySelector('.nv-msg');if(a){a.textContent=t;a.classList.toggle('ruim',!!ruim)}};

N.perfil=function(){let foto=(N.meu||{}).foto||'';const nome=(N.meu||{}).nome||'';
  const dl=janela('nv-perfil',`<h3>Meu perfil</h3><div class="padrao dica1"><span>Seu nome e sua foto aparecem no menu e para as outras pessoas da empresa.</span></div>
    <div class="nv-linha"><span id="pf-av">${N.avatar(foto,nome||N.email,72)}</span><div class="botoes"><label class="btn claro" style="cursor:pointer">Trocar foto<input type="file" id="pf-foto" accept="image/png,image/jpeg,image/webp" hidden></label><button class="btn perigo leve" id="pf-tira" type="button"${foto?'':' hidden'}>Tirar foto</button></div></div>
    <label>Nome<input type="text" id="pf-nome" value="${hh(nome)}" autocomplete="name" maxlength="60"></label>
    <p class="aviso">${hh(N.email)} · ${hh((N.info||{}).nome||'')} · ${hh(N.super&&!N.papel?'Administrador geral':PAPEIS[N.papel]||'')}</p>
    <p class="nv-msg" role="status"></p>
    <div class="botoes"><button class="btn azul" id="pf-ok" type="button">Salvar</button><button class="btn cancela" type="button" data-fechar>Cancelar</button></div>`);
  const pinta=()=>{dl.querySelector('#pf-av').innerHTML=N.avatar(foto,dl.querySelector('#pf-nome').value||N.email,72);dl.querySelector('#pf-tira').hidden=!foto};
  dl.querySelector('#pf-foto').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type)){avisoDlg(dl,'Use uma foto PNG, JPG ou WEBP.',1);return}
    try{foto=await reduzirFoto(f,160,'image/jpeg');pinta();avisoDlg(dl,'')}catch(er){avisoDlg(dl,'Não foi possível ler esta foto.',1)}};
  dl.querySelector('#pf-tira').onclick=()=>{foto='';pinta()};dl.querySelector('#pf-nome').oninput=pinta;
  dl.querySelector('#pf-ok').onclick=async()=>{const b=dl.querySelector('#pf-ok');b.disabled=true;const v={nome:dl.querySelector('#pf-nome').value.trim(),foto};
    try{await db.ref('empresas/'+N.eid+'/perfis/'+ek()).set(v);N.meu=v;const c=J(lsGet('al__emp'));if(c){c.perfil=v;lsSet('al__emp',JSON.stringify(c))}window.rodapeMenu&&rodapeMenu();dl.close()}
    catch(er){console.error(er);b.disabled=false;avisoDlg(dl,'Não foi possível salvar agora. Confira a internet e tente de novo.',1)}}};

N.empresa=async function(alvo){const pode=podeEmpresa(),i=JSON.parse(JSON.stringify(N.info||{})),e=i.end||{};let logo=i.logo||'';
  const campo=(id,rot,v,x)=>`<label>${rot}<input type="text" id="em-${id}" value="${hh(v)}"${pode?'':' disabled'}${x||''}></label>`;
  const dl=montarEm(alvo,'nv-empresa',`<h3>Empresa</h3>${pode?'':'<p class="aviso">Só a pessoa responsável pela empresa pode mudar estes dados.</p>'}
    <div class="nv-sec">Na ficha e no mapa</div>
    <div class="nv-linha"><div id="em-logo-v" class="nv-logo">${logo?`<img src="${hh(logo)}" alt="Logo atual">`:'<span>Sem logo</span>'}</div>${pode?`<div class="botoes"><label class="btn claro" style="cursor:pointer">Trocar logo<input type="file" id="em-logo" accept="image/png,image/jpeg,image/webp" hidden></label><button class="btn perigo leve" id="em-logo-x" type="button"${logo?'':' hidden'}>Tirar logo</button></div>`:''}</div>
    ${campo('nome','Nome da empresa (aparece na ficha e no mapa)',i.nome,' maxlength="40"')}
    <div class="nv-sec">Cadastro</div>
    <div class="nv-g2">${campo('razao','Razão social',i.razao)}${campo('cnpj','CNPJ',i.cnpj,' inputmode="numeric"')}${campo('ie','Inscrição estadual',i.ie)}${campo('resp','Responsável',i.resp)}${campo('tel','Telefone',i.tel,' inputmode="tel"')}${campo('email','E-mail',i.email,' inputmode="email"')}${campo('site','Site',i.site)}${campo('insta','Instagram',i.insta)}</div>
    <div class="nv-sec">Endereço</div>
    <div class="nv-g2">${campo('cep','CEP',e.cep,' inputmode="numeric"')}${campo('rua','Rua',e.rua)}${campo('num','Número',e.num)}${campo('comp','Complemento',e.comp)}${campo('bairro','Bairro',e.bairro)}${campo('cidade','Cidade',e.cidade)}${campo('uf','Estado (UF)',e.uf,' maxlength="2"')}</div>
    <p class="nv-msg" role="status"></p>
    <div class="botoes">${pode?'<button class="btn azul" id="em-ok" type="button">Salvar</button>':''}<button class="btn cancela" type="button" data-fechar>${pode?'Cancelar':'Fechar'}</button></div>`);
  if(!pode)return;
  const pintaLogo=()=>{dl.querySelector('#em-logo-v').innerHTML=logo?`<img src="${hh(logo)}" alt="Logo novo">`:'<span>Sem logo</span>';dl.querySelector('#em-logo-x').hidden=!logo};
  dl.querySelector('#em-logo').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type)){avisoDlg(dl,'Use um logo PNG, JPG ou WEBP.',1);return}
    try{logo=await reduzirFoto(f,480,'image/png');pintaLogo();avisoDlg(dl,'')}catch(er){avisoDlg(dl,'Não foi possível ler este arquivo.',1)}};
  dl.querySelector('#em-logo-x').onclick=()=>{logo='';pintaLogo()};
  dl.querySelector('#em-ok').onclick=async()=>{const v=id=>dl.querySelector('#em-'+id).value.trim(),lista=id=>v(id).split('\n').map(x=>x.trim()).filter(Boolean);
    if(!v('nome')){avisoDlg(dl,'Escreva o nome da empresa.',1);dl.querySelector('#em-nome').focus();return}
    const novo={nome:v('nome'),razao:v('razao'),cnpj:v('cnpj'),ie:v('ie'),resp:v('resp'),tel:v('tel'),email:v('email'),site:v('site'),insta:v('insta'),
      end:{cep:v('cep'),rua:v('rua'),num:v('num'),comp:v('comp'),bairro:v('bairro'),cidade:v('cidade'),uf:v('uf').toUpperCase()},
      logo};
    const b=dl.querySelector('#em-ok');b.disabled=true;await salvarInfo(dl,novo,b,true)}};

/* grava o cadastro da empresa e recarrega a página (o site lê a empresa ao abrir) */
async function salvarInfo(dl,novo,b,nome){avisoDlg(dl,'Salvando…');
  try{await db.ref('empresas/'+N.eid+'/info').update(novo);if(nome)await db.ref('empresasLista/'+N.eid+'/nome').set(novo.nome).catch(()=>{});
    if(novo.tipo&&novo.tipo.alf!==(J(lsGet('al__alf'))||{}).id)remOrig.call(localStorage,'al__alf');
    const c=J(lsGet('al__emp'));if(c){c.info={...c.info,...novo};lsSet('al__emp',JSON.stringify(c))}
    avisoDlg(dl,'Salvo. A página vai recarregar para mostrar as mudanças.');await N.esvaziar();setTimeout(()=>location.reload(),700)}
  catch(er){console.error(er);b.disabled=false;avisoDlg(dl,'Não foi possível salvar agora. Confira a internet e tente de novo.',1)}}

/* v149: ajustes das fichas (fica em Biblioteca > Fichas): lojas da grade, escritas prontas, coleção da peça nova e as letras das escritas.
   O alfabeto desenhado de uma empresa (ex.: Santacosta) só aparece para ela; as outras escolhem uma fonte. */
N.ajustesFichas=function(){const pode=podeEmpresa(),i=N.info||{},T=i.tipo||{},meus=i.alfabetos||{};
  const dis=pode?'':' disabled';
  const dl=janela('nv-ajfichas',`<h3>Ajustes das fichas</h3>${pode?'':'<p class="aviso">Só a pessoa responsável pela empresa pode mudar estes ajustes.</p>'}
    <label>Lojas da grade (uma por linha)<textarea id="af-lojas" rows="4"${dis}>${hh((i.lojas||[]).join('\n'))}</textarea></label>
    <label>Escritas prontas (uma por linha)<textarea id="af-prontos" rows="3"${dis}>${hh((i.prontos||[]).join('\n'))}</textarea></label>
    <label>Coleção que já vem na peça nova<input type="text" id="af-colecao" value="${hh((i.pad||{}).colecao)}"${dis}></label>
    <label>Maiúsculas ou minúsculas nas escritas<select id="af-caixa"${dis}><option value="">Como foi escrito</option><option value="alta">Tudo em maiúsculas</option></select></label>
    <p class="nv-msg" role="status"></p>
    <div class="botoes">${pode?'<button class="btn azul" id="af-ok" type="button">Salvar</button>':''}<button class="btn cancela" type="button" data-fechar>${pode?'Cancelar':'Fechar'}</button></div>`);
  dl.querySelector('#af-caixa').value=T.caixa||'';
  if(!pode)return;
  dl.querySelector('#af-ok').onclick=async()=>{const v=id=>dl.querySelector('#af-'+id).value.trim(),lista=id=>v(id).split('\n').map(x=>x.trim()).filter(Boolean);
    const tipo={...T};delete tipo.caixa;if(v('caixa'))tipo.caixa=v('caixa');
    const b=dl.querySelector('#af-ok');b.disabled=true;
    await salvarInfo(dl,{lojas:lista('lojas').map(x=>x.toUpperCase()),prontos:lista('prontos').map(x=>x.toLowerCase()),pad:{...(i.pad||{}),colecao:v('colecao').toUpperCase()},tipo},b)}};

/* v154: Tipografia (letras das escritas) fica em Biblioteca > Estampas, embaixo de Ordenar. Só a responsável pela empresa muda. */
N.tipografia=function(){const sl=document.getElementById('e-tipo');if(!sl||!N.eid)return;const pode=podeEmpresa(),i=N.info||{},T=i.tipo||{},meus=i.alfabetos||{};
  sl.innerHTML=Object.entries(meus).map(([k,n])=>`<option value="a:${hh(k)}">${hh(n)}</option>`).join('')+FONTES.map(f=>`<option value="f:${hh(f)}">Fonte ${hh(f)}</option>`).join('');
  sl.value=T.fonte?'f:'+T.fonte:T.alf?'a:'+T.alf:'f:'+FONTES[0];if(!sl.value)sl.selectedIndex=0;sl.disabled=!pode;sl.title=pode?'Letras usadas nas escritas com o alfabeto, em todas as fichas da empresa':'Só a pessoa responsável pela empresa pode mudar a tipografia';
  sl.onchange=async()=>{const tp=sl.value,tipo=tp.startsWith('f:')?{fonte:tp.slice(2)}:{alf:tp.slice(2)};if(T.caixa)tipo.caixa=T.caixa;sl.disabled=true;
    await salvarInfo(sl.closest('.bloco'),{tipo},sl)}};
N.pessoas=async function(alvo){if(!podeEmpresa())return;const E='empresas/'+N.eid;
  const dl=montarEm(alvo,'nv-pessoas',`<h3>Acessos da empresa</h3><div id="ps-lista"><p class="aviso">Carregando…</p></div>
    <div id="ps-novo-l"><div class="nv-g2" style="margin-top:12px"><label>E-mail<input type="email" id="ps-novo" placeholder="nome@empresa.com" autocomplete="off"></label><label>Permissão<select id="ps-papel"><option value="membro">${PAPEIS.membro}</option><option value="editor">${PAPEIS.editor}</option><option value="dona">${PAPEIS.dona}</option></select></label></div>
    <div class="botoes" style="margin-top:12px"><button class="btn azul" id="ps-add" type="button">Incluir</button></div></div>
    <div class="pr-cheio" id="ps-cheio" hidden>Todos os acessos do plano estão em uso.</div>
    <p class="nv-msg" role="status"></p>
    <div class="botoes"><button class="btn cancela" type="button" data-fechar>Fechar</button></div>`);
  let m={},pl=null,vg={},sl={};
  const desenhar=async()=>{let pf={};try{[m,pf,pl,vg,sl]=await Promise.all([lerNv(E+'/membros'),lerNv(E+'/perfis'),lerNv(E+'/plano'),lerNv(E+'/vaga'),lerNv(E+'/slot')]);m=m||{};pf=pf||{};vg=vg||{};sl=sl||{}}catch(er){avisoDlg(dl,'Não foi possível carregar a lista.',1);return}
    const l=Object.keys(m).sort((a,b)=>(m[a]==='dona'?0:1)-(m[b]==='dona'?0:1)||a.localeCompare(b));
    dl.querySelector('#ps-lista').innerHTML=l.map(k=>{const em=k.replace(/,/g,'.'),p=pf[k]||{},eu=k===ek();return `<div class="nv-pessoa">${N.avatar(p.foto,p.nome||em,40)}<div class="nv-pn"><b>${hh(p.nome||em)}</b>${p.nome?`<small>${hh(em)}</small>`:''}</div>
      <select data-pp="${hh(k)}" aria-label="O que ${hh(p.nome||em)} pode fazer"${eu?' disabled':''}>${Object.entries(PAPEIS).map(([v,t])=>`<option value="${v}"${m[k]===v?' selected':''}>${t}</option>`).join('')}</select>
      ${eu?'<span class="nv-eu">Você</span>':`<button class="btn perigo leve" type="button" data-tira="${hh(k)}">Remover</button>`}</div>`}).join('')||'<p class="aviso">Nenhum usuário cadastrado.</p>';
    const cheio=!!pl&&l.length>=pl.acessos;dl.querySelector('#ps-novo-l').hidden=cheio;dl.querySelector('#ps-cheio').hidden=!cheio;
    dl.querySelectorAll('[data-pp]').forEach(x=>x.onchange=async()=>{try{await db.ref(E+'/membros/'+x.dataset.pp).set(x.value);avisoDlg(dl,'Alterado.')}catch(er){avisoDlg(dl,'Não foi possível alterar agora.',1);desenhar()}});
    dl.querySelectorAll('[data-tira]').forEach(b=>b.onclick=async()=>{const k=b.dataset.tira,quem=(pf[k]||{}).nome||k.replace(/,/g,'.');if(!confirm('Remover '+quem+' da empresa? Essa pessoa não vai mais conseguir entrar no sistema.'))return;const up={[E+'/membros/'+k]:null,['usuarios/'+k]:null};
      if(vg[k]){up[E+'/vaga/'+k]=null;if(sl[vg[k]]===k)up[E+'/slot/'+vg[k]]=null}
      try{await db.ref().update(up);avisoDlg(dl,'Usuário removido.');desenhar();N.atualizarPlano&&N.atualizarPlano()}catch(er){console.error(er);avisoDlg(dl,'Não foi possível remover agora.',1)}})};
  dl.querySelector('#ps-add').onclick=async()=>{const e=dl.querySelector('#ps-novo').value.trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){avisoDlg(dl,'Informe um e-mail válido.',1);dl.querySelector('#ps-novo').focus();return}
    const k=emailKey(e);if(m[k]){avisoDlg(dl,'Este e-mail já está cadastrado.',1);return}
    const up={['usuarios/'+k]:N.eid,[E+'/membros/'+k]:dl.querySelector('#ps-papel').value};
    if(pl){const v=vagaLivre(pl,sl);if(!v){avisoDlg(dl,'Todos os acessos do plano estão em uso.',1);return}up[E+'/vaga/'+k]=v;up[E+'/slot/'+v]=k}
    try{const ja=await lerNv('usuarios/'+k).catch(()=>null);if(ja&&ja!==N.eid){avisoDlg(dl,'Este e-mail já está vinculado a outra empresa.',1);return}
      await db.ref().update(up);dl.querySelector('#ps-novo').value='';avisoDlg(dl,'Usuário incluído.');desenhar();N.atualizarPlano&&N.atualizarPlano()}
    catch(er){console.error(er);avisoDlg(dl,/permission/i.test(String(er&&(er.code||er.message)))?(pl?'Não foi possível incluir: o e-mail já está vinculado a outra empresa ou os acessos do plano estão em uso.':'Este e-mail já está vinculado a outra empresa.'):'Não foi possível incluir agora.',1)}};
  await desenhar()};

/* v159: Conta = uma janela só (pedido dele): plano, dados da empresa e acessos juntos. v167: o painel do administrador abre à parte. */
N.conta=async function(){const pode=podeEmpresa();
  const dl=janela('nv-conta',`<h3>Conta · ${hh((N.info||{}).nome||'Empresa')}</h3><div id="ct-plano"></div>
    <div id="ct-empresa"></div>
    ${pode?'<div class="nv-sec">Acessos da empresa</div><div id="ct-pessoas"></div>':''}
    ${N.super?'<div class="nv-sec">Painel do administrador</div><div class="botoes"><button class="btn azul" id="ct-painel" type="button">Abrir painel</button></div>':''}
    <div class="botoes" style="margin-top:16px"><button class="btn cancela" type="button" data-fechar>Fechar</button></div>`);
  N.atualizarPlano=async()=>{const c=dl.querySelector('#ct-plano');if(!c||!dl.isConnected)return;try{const [pl,m]=await Promise.all([lerNv('empresas/'+N.eid+'/plano'),lerNv('empresas/'+N.eid+'/membros')]);c.innerHTML=pl?caixaPlano(pl,Object.keys(m||{}).length):''}catch(er){c.innerHTML=''}};
  if(N.super)dl.querySelector('#ct-painel').onclick=()=>{dl.close();N.empresas()};
  await Promise.all([N.atualizarPlano(),N.empresa(dl.querySelector('#ct-empresa'))]);if(pode)await N.pessoas(dl.querySelector('#ct-pessoas'));return dl};
N.empresas=async function(alvo){if(!N.super)return;
  /* v167: painel do administrador: plano e acessos de cada empresa; criar empresa com plano. A responsável completa o cadastro no primeiro acesso. */
  const opPlano=(sel,antiga)=>(antiga?'<option value="">Sem plano (sem limite)</option>':'')+Object.entries(PLANOS).map(([t,p])=>`<option value="${t}"${t===sel?' selected':''}>${hh(p.nome)} (${qtAc(p.acessos)})</option>`).join('');
  const dl=montarEm(alvo,'nv-empresas',`<h3>Painel do administrador</h3>
    <div id="es-lista"><p class="aviso">Carregando…</p></div>
    <div class="botoes" id="es-abrir-l" style="margin-top:12px"><button class="btn azul" id="es-abrir" type="button">Criar empresa</button><button class="btn cancela" type="button" data-fechar>Fechar</button></div>
    <div id="es-form" hidden style="margin-top:12px">
    <div class="nv-g3"><label>Nome da empresa nova<input type="text" id="es-nome" maxlength="40" autocomplete="off"></label><label>E-mail do responsável<input type="email" id="es-email" placeholder="nome@empresa.com" autocomplete="off"></label><label>Plano<select id="es-plano">${opPlano('empresa')}</select></label></div>
    <div class="botoes" style="margin-top:12px"><button class="btn azul" id="es-add" type="button">Criar</button><button class="btn cancela" id="es-cancela" type="button">Cancelar</button></div></div>
    <p class="nv-msg" role="status"></p>`);
  if(!alvo)dl.classList.add('nv-largo');
  const form=dl.querySelector('#es-form'),abrirL=dl.querySelector('#es-abrir-l'),mostrarForm=v=>{form.hidden=!v;abrirL.style.display=v?'none':'';if(v)dl.querySelector('#es-nome').focus()};
  dl.querySelector('#es-abrir').onclick=()=>mostrarForm(true);
  dl.querySelector('#es-cancela').onclick=()=>{dl.querySelector('#es-nome').value='';dl.querySelector('#es-email').value='';mostrarForm(false)};
  let dados={};
  const desenhar=async()=>{let l={};try{l=await lerNv('empresasLista')||{}}catch(er){avisoDlg(dl,'Não foi possível carregar a lista.',1);return}
    const ids=Object.keys(l).sort((a,b)=>String(l[a].nome).localeCompare(String(l[b].nome)));
    const r=await Promise.all(ids.map(k=>Promise.all([lerNv('empresas/'+k+'/plano').catch(()=>null),lerNv('empresas/'+k+'/membros').catch(()=>null),lerNv('empresas/'+k+'/vaga').catch(()=>null),lerNv('empresas/'+k+'/slot').catch(()=>null),lerNv('empresas/'+k+'/info/cadastroPendente').catch(()=>null)])));
    dados={};ids.forEach((k,n)=>{const [pl,m,vg,sl,pend]=r[n];dados[k]={pl,m:m||{},vg:vg||{},sl:sl||{},pend}});
    dl.querySelector('#es-lista').innerHTML=ids.map(k=>{const v=l[k],d=dados[k],u=Object.keys(d.m).length;
      const sub=k===N.eid?'Sua empresa':(d.pend?'Cadastro pendente':'Responsável: '+hh(String(v.dona||'').replace(/,/g,'.')));
      return `<div class="pr-emp"><span class="nv-av" aria-hidden="true" style="width:40px;height:40px;font-size:16px">${hh(iniciais(v.nome))}</span><span class="nv-pn"><b>${hh(v.nome)}</b><small>${sub}</small></span>
        <select data-plano="${hh(k)}" aria-label="Plano de ${hh(v.nome)}">${opPlano(d.pl&&d.pl.tipo,!d.pl)}</select>${d.pl?barraAc(u,d.pl.acessos):`<div class="pr-ac"><div class="pr-ac-l">${u} ${u===1?'usuário':'usuários'}, sem limite</div></div>`}</div>`}).join('')||'<p class="aviso">Nenhuma empresa ainda.</p>';
    dl.querySelectorAll('[data-plano]').forEach(x=>x.onchange=()=>mudarPlano(x.dataset.plano,x.value))};
  /* trocar o plano: dá uma vaga a quem ainda não tem; não deixa um plano menor que as pessoas que já estão na empresa */
  const mudarPlano=async(k,t)=>{const d=dados[k];if(!d)return;if(!t){avisoDlg(dl,'Não é possível remover o plano de uma empresa por esta tela.',1);desenhar();return}
    const pl=planoNovo(t),gente=Object.keys(d.m);
    if(gente.length>pl.acessos){avisoDlg(dl,`Esta empresa possui ${gente.length} usuários. Para mudar para um plano de ${qtAc(pl.acessos)}, o responsável deve remover usuários antes.`,1);desenhar();return}
    const E='empresas/'+k,up={[E+'/plano']:pl},sl={};
    for(const [v,q] of Object.entries(d.sl))if(pl.vagas[v]&&d.m[q]&&d.vg[q]===v)sl[v]=q; /* vagas que continuam valendo */
    for(const [v,q] of Object.entries(d.sl))if(!sl[v])up[E+'/slot/'+v]=null;
    for(const q of gente)if(!Object.values(sl).includes(q)){const v=vagaLivre(pl,sl);sl[v]=q;up[E+'/vaga/'+q]=v;up[E+'/slot/'+v]=q}
    try{await db.ref().update(up);avisoDlg(dl,'Plano alterado.');desenhar()}catch(er){console.error(er);avisoDlg(dl,'Não foi possível trocar o plano agora.',1);desenhar()}};
  dl.querySelector('#es-add').onclick=async()=>{const nome=dl.querySelector('#es-nome').value.trim(),e=dl.querySelector('#es-email').value.trim().toLowerCase(),pl=planoNovo(dl.querySelector('#es-plano').value);
    if(!nome){avisoDlg(dl,'Informe o nome da empresa.',1);dl.querySelector('#es-nome').focus();return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){avisoDlg(dl,'Informe o e-mail do responsável.',1);dl.querySelector('#es-email').focus();return}
    let id=slug(nome)||'empresa';const k=emailKey(e);
    try{if(await lerNv('usuarios/'+k)){avisoDlg(dl,'Este e-mail já está vinculado a outra empresa.',1);return}
      for(let n=2;await lerNv('empresasLista/'+id);n++)id=slug(nome)+'-'+n;
      const E='empresas/'+id;
      await db.ref().update({[E+'/info']:{nome:nome.toUpperCase(),lojas:[],prontos:[],ting:[],pad:{},tipo:{fonte:'Jost'},criada:Date.now(),cadastroPendente:true},[E+'/plano']:pl,
        [E+'/membros/'+k]:'dona',[E+'/vaga/'+k]:'a1',[E+'/slot/a1']:k,['usuarios/'+k]:id,['empresasLista/'+id]:{nome:nome.toUpperCase(),dona:k,criada:Date.now()}});
      dl.querySelector('#es-nome').value='';dl.querySelector('#es-email').value='';mostrarForm(false);avisoDlg(dl,'Empresa criada.');desenhar()}
    catch(er){console.error(er);avisoDlg(dl,'Não foi possível criar agora.',1)}};
  await desenhar();return dl};

/* v167: primeiro acesso da responsável: o cadastro da empresa é obrigatório, e ela diz quem vai usar (até o limite do plano). O site só abre depois. */
const OBRIG=[['nome','Nome da empresa (aparece na ficha e no mapa)',' maxlength="40"'],['razao','Razão social',''],['cnpj','CNPJ',' inputmode="numeric" placeholder="00.000.000/0000-00"'],['tel','Telefone',' inputmode="tel"'],['email','E-mail de contato da empresa',' inputmode="email"'],['cidade','Cidade',''],['uf','Estado (UF)',' maxlength="2"']];
function primeiroCadastro(){return new Promise(async pronto=>{const E='empresas/'+N.eid,i=N.info||{},en=i.end||{};
  let pl=null,m={};try{[pl,m]=await Promise.all([lerNv(E+'/plano'),lerNv(E+'/membros')]);m=m||{}}catch(er){}
  const livres=pl?Math.max(0,pl.acessos-Object.keys(m).length):3;
  const val=k=>k==='cidade'||k==='uf'?(en[k]||''):(i[k]||'');
  const dl=janela('nv-primeiro',`<h3>Cadastro da empresa</h3>
    <div class="nv-sec">Dados da empresa (obrigatórios)</div>
    <div class="nv-g2">${OBRIG.map(([k,r,x])=>`<label${k==='nome'?' class="nv-cheia"':''}>${r}<input type="text" id="pc-${k}" value="${hh(val(k))}" required aria-required="true"${x}></label>`).join('')}</div>
    <div class="nv-sec">Usuários</div>
    ${pl?`<p class="aviso">Seu plano tem ${qtAc(pl.acessos)}.${livres?` Você pode incluir mais ${livres===1?'1 usuário':livres+' usuários'}.`:''}</p>`:''}
    ${Array.from({length:livres},(_,n)=>`<div class="nv-g2"><label>E-mail do usuário ${n+1}<input type="email" data-pc-mail placeholder="nome@empresa.com" autocomplete="off"></label><label>Permissão<select data-pc-papel><option value="membro">${PAPEIS.membro}</option><option value="editor">${PAPEIS.editor}</option></select></label></div>`).join('')}
    <p class="nv-msg" role="status"></p>
    <div class="botoes"><button class="btn azul" id="pc-ok" type="button">Concluir cadastro</button><button class="btn cancela" id="pc-sair" type="button">Sair</button></div>`);
  dl.addEventListener('cancel',e=>e.preventDefault()); /* não fecha com Esc: o cadastro é obrigatório */
  dl.querySelector('#pc-sair').onclick=()=>auth.signOut().then(()=>location.reload());
  dl.querySelector('#pc-ok').onclick=async()=>{const v=k=>dl.querySelector('#pc-'+k).value.trim();
    for(const [k,r] of OBRIG)if(!v(k)){avisoDlg(dl,'Preencha o campo '+r.replace(/ \(.*\)$/,'')+'.',1);dl.querySelector('#pc-'+k).focus();return}
    if(v('cnpj').replace(/\D/g,'').length!==14){avisoDlg(dl,'O CNPJ deve conter 14 dígitos.',1);dl.querySelector('#pc-cnpj').focus();return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email'))){avisoDlg(dl,'Informe um e-mail de contato válido.',1);dl.querySelector('#pc-email').focus();return}
    if(!/^[A-Za-z]{2}$/.test(v('uf'))){avisoDlg(dl,'Informe a sigla do estado com 2 letras (ex.: SP).',1);dl.querySelector('#pc-uf').focus();return}
    const mails=[...dl.querySelectorAll('[data-pc-mail]')],papeis=[...dl.querySelectorAll('[data-pc-papel]')],gente=[];
    for(let n=0;n<mails.length;n++){const e=mails[n].value.trim().toLowerCase();if(!e)continue;
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){avisoDlg(dl,'Verifique o e-mail do usuário '+(n+1)+'.',1);mails[n].focus();return}
      const k=emailKey(e);if(k===ek()||m[k]||gente.some(g=>g.k===k)){avisoDlg(dl,'O e-mail do usuário '+(n+1)+' já está cadastrado.',1);mails[n].focus();return}
      gente.push({k,papel:papeis[n].value})}
    const b=dl.querySelector('#pc-ok');b.disabled=true;avisoDlg(dl,'Salvando…');
    const up={},sl=Object.assign({},await lerNv(E+'/slot').catch(()=>null));
    for(const [k] of OBRIG)if(k!=='cidade'&&k!=='uf')up[E+'/info/'+k]=k==='nome'?v(k).toUpperCase():v(k);
    up[E+'/info/end/cidade']=v('cidade');up[E+'/info/end/uf']=v('uf').toUpperCase();up[E+'/info/cadastroPendente']=null;up['empresasLista/'+N.eid+'/nome']=v('nome').toUpperCase();
    for(const g of gente){up['usuarios/'+g.k]=N.eid;up[E+'/membros/'+g.k]=g.papel;if(pl){const vg=vagaLivre(pl,sl);sl[vg]=g.k;up[E+'/vaga/'+g.k]=vg;up[E+'/slot/'+vg]=g.k}}
    try{await db.ref().update(up);dl.remove();pronto()}
    catch(er){console.error(er);b.disabled=false;avisoDlg(dl,/permission/i.test(String(er&&(er.code||er.message)))?'Não foi possível salvar: um dos e-mails informados já está vinculado a outra empresa. Verifique e tente novamente.':'Não foi possível salvar agora. Verifique a conexão com a internet e tente novamente.',1)}};
})}

const cssDlg=document.createElement('style');cssDlg.textContent=`.nv-dlg.nv-largo{width:min(900px,94vw);max-width:94vw}.nv-g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px 12px}.nv-g3 label{margin:0}.nv-g2 .nv-cheia{grid-column:1/-1}
.pr-plano{display:flex;justify-content:space-between;align-items:center;gap:16px;border:1px solid #0002;border-radius:12px;padding:12px 14px;margin:12px 0}.pr-plano small{color:#6b665b;display:block}
.pr-ac{min-width:220px}.pr-ac-l{font-size:14px;margin-bottom:6px;text-align:right}.pr-bar{height:8px;border-radius:8px;background:#e9e3d6;overflow:hidden}.pr-bar span{display:block;height:100%;background:var(--azul)}
.pr-cheio{border:1px solid #0002;border-radius:12px;padding:10px 14px;margin-top:12px;background:#fbf8f1}
.pr-emp{display:grid;grid-template-columns:40px minmax(180px,1fr) 220px 230px;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #0001}.pr-emp select{margin:0}
.nv-dlg{width:min(640px,94vw);max-height:90vh;overflow:auto}.nv-dlg h3{margin-top:0}
.nv-sec{font:600 12px Jost,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#6b665b;margin:18px 0 6px;border-top:1px solid #0001;padding-top:12px}
.nv-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}.nv-g2 label{margin:0}@media(max-width:560px){.nv-g2{grid-template-columns:1fr}}
.nv-linha{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin:6px 0 10px}.nv-linha .botoes{margin:0}
.nv-logo{width:160px;height:80px;border:1px dashed #0004;border-radius:12px;display:flex;align-items:center;justify-content:center;background:#fff;overflow:hidden}.nv-logo img{max-width:100%;max-height:100%;object-fit:contain}.nv-logo span{color:#6b665b;font-size:13px}
.nv-av{border-radius:50%;object-fit:cover;flex:none;display:inline-flex;align-items:center;justify-content:center;background:#e9e3d6;color:#17150f;font-weight:600;font-family:Jost,system-ui,sans-serif}
.nv-pessoa{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #0001}.nv-pn{flex:1;min-width:0;display:flex;flex-direction:column}.nv-pn b,.nv-pn small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nv-pn small{color:#6b665b}
.nv-pessoa select{max-width:200px}.nv-eu{font-size:13px;color:#6b665b;padding:0 8px}

.nv-msg{min-height:1.3em;margin:10px 0 0;font-size:14px;color:#2b6b3a}.nv-msg.ruim{color:#b3261e}`;document.head.appendChild(cssDlg);

document.addEventListener('click',e=>{const b=e.target.closest('[data-nv]');if(!b)return;const a=b.dataset.nv;if(a==='sair')N.sair();else if(a==='perfil')N.perfil();else if(a==='conta')N.conta();else if(a==='empresa')N.empresa();else if(a==='pessoas')N.pessoas();else if(a==='empresas')N.empresas();else if(a==='ajfichas')N.ajustesFichas()});
/* ---------- começar ---------- */
try{firebase.initializeApp(FB);ligarAppCheck();auth=firebase.auth();db=firebase.database()}catch(e){msg(navigator.onLine?'Não foi possível carregar o login. Verifique a conexão com a internet e recarregue a página.':'Sem conexão. Abra o sistema uma vez com internet neste computador para usar sem internet depois.');return}
$n('nv-entrar').onclick=()=>{msg('Abrindo o Google…');auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e=>{msg(e&&e.code==='auth/popup-blocked'?'O navegador bloqueou a janela do Google. Clique de novo em Entrar.':'Não deu para entrar ('+(e&&e.code||'erro')+'). Tente de novo.');mostra('nv-entrar')})};
$n('nv-sair').onclick=()=>auth.signOut().then(()=>location.reload());
/* v167: entrar com e-mail e senha. Quem cria senha confirma o e-mail pelo link antes de entrar (as regras do banco só deixam entrar e-mail confirmado). */
let modoSenha='entrar';
const ERROS_SENHA={'auth/invalid-credential':'E-mail ou senha incorretos.','auth/wrong-password':'E-mail ou senha incorretos.','auth/user-not-found':'E-mail ou senha incorretos.','auth/invalid-email':'Informe um e-mail válido.',
  'auth/email-already-in-use':'Este e-mail já possui acesso. Utilize Entrar ou Esqueci minha senha.','auth/weak-password':'A senha deve ter no mínimo 8 caracteres.',
  'auth/too-many-requests':'Muitas tentativas consecutivas. Aguarde alguns minutos e tente novamente.','auth/network-request-failed':'Sem conexão com a internet. Verifique a conexão e tente novamente.','auth/operation-not-allowed':'O acesso com e-mail e senha ainda não está disponível. Utilize Entrar com Google.'};
const erroSenha=e=>ERROS_SENHA[e&&e.code]||'Não foi possível acessar agora ('+(e&&e.code||'erro')+'). Tente novamente.';
const modo=m=>{modoSenha=m;const c=m==='criar';$n('nv-pass2').hidden=!c;$n('nv-pass').autocomplete=c?'new-password':'current-password';$n('nv-pass').placeholder=c?'Nova senha (mínimo de 8 caracteres)':'Senha';
  $n('nv-entrar-s').textContent=c?'Cadastrar senha':'Entrar';$n('nv-criar').textContent=c?'Já possuo senha':'Primeiro acesso? Cadastrar senha';$n('nv-esqueci').hidden=c;
  msg(c?'Use o e-mail cadastrado pela sua empresa.':'Entre com a sua conta Google ou com e-mail e senha.')};
$n('nv-criar').onclick=()=>modo(modoSenha==='criar'?'entrar':'criar');
$n('nv-senha-f').onsubmit=async ev=>{ev.preventDefault();const e=$n('nv-email').value.trim().toLowerCase(),s1=$n('nv-pass').value,b=$n('nv-entrar-s');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){msg('Informe um e-mail válido.');$n('nv-email').focus();return}
  if(modoSenha==='criar'){if(s1.length<8){msg('A senha deve ter no mínimo 8 caracteres.');$n('nv-pass').focus();return}if(s1!==$n('nv-pass2').value){msg('As senhas informadas não coincidem.');$n('nv-pass2').focus();return}}
  else if(!s1){msg('Informe a senha.');$n('nv-pass').focus();return}
  b.disabled=true;msg(modoSenha==='criar'?'Cadastrando a senha…':'Acessando…');
  try{if(modoSenha==='criar'){const c=await auth.createUserWithEmailAndPassword(e,s1);try{await c.user.sendEmailVerification()}catch(er){console.warn(er)}mostrarConfirmar(c.user)}
    else await auth.signInWithEmailAndPassword(e,s1)}
  catch(er){console.warn(er);msg(erroSenha(er))}finally{b.disabled=false}};
$n('nv-esqueci').onclick=async()=>{const e=$n('nv-email').value.trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){msg('Informe o seu e-mail.');$n('nv-email').focus();return}
  try{await auth.sendPasswordResetEmail(e);msg('Se o e-mail estiver cadastrado, você vai receber um link para criar uma nova senha.')}catch(er){console.warn(er);msg(erroSenha(er))}};
function mostrarConfirmar(u){msg('Enviamos um link de confirmação para '+u.email+'.');mostra('nv-confirmei','nv-reenviar','nv-sair')}
$n('nv-confirmei').onclick=async()=>{const u=auth.currentUser;if(!u){location.reload();return}msg('Verificando…');
  try{await u.reload();const v=auth.currentUser;if(v&&v.emailVerified){await v.getIdToken(true);entrou(v)}else msg('O e-mail ainda não foi confirmado.')}catch(er){console.warn(er);msg(erroSenha(er))}};
$n('nv-reenviar').onclick=async()=>{const u=auth.currentUser;if(!u)return;try{await u.sendEmailVerification();msg('Link reenviado.')}catch(er){console.warn(er);msg(erroSenha(er))}};
const comSenha=u=>(u.providerData||[]).some(x=>x&&x.providerId==='password');
auth.onAuthStateChanged(u=>{if(u&&!u.emailVerified&&comSenha(u)){mostrarConfirmar(u);return}if(u)entrou(u);else{modo('entrar');if(!navigator.onLine)msg('Sem conexão. Para usar sem internet, entre uma vez com internet neste aparelho.');mostra('nv-entrar')}});
})();

