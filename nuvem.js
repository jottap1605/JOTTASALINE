/* Jotta's Aline — login, empresa e nuvem (Firebase + Cloudinary). v149: antes ficava dentro do index.html. */
/* ===== NUVEM: login Google + dados na nuvem (Firebase) + imagens (Cloudinary) =====
   Como funciona (02/12/2026):
   - Antes do site abrir, pede o login. Só entra quem está liberado (lista em /acesso, cuidada pelo dono).
   - Puxa da nuvem: padrões de todos (/p) + o que é de cada um (/u/<uid>) e grava no aparelho (chaves al_*).
   - Depois abre o site normal. Cada vez que o site grava algo no aparelho, sobe para a nuvem.
   - Padrão (estampas, mockups, cores, medidas): item novo vai para todos; mudar um que já existe vale só
     para quem mudou (fica em /u/<uid>/meus) e antes aparece um aviso.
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
const COMP=['ups','estinfo','artx','medidas','cores2'];          /* de todos */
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
tela.innerHTML=`<div class="nv-caixa"><img src="arquivos/logo-clara.png" alt="Jotta's Aline" width="564" height="311"><p id="nv-msg">Carregando…</p><button id="nv-entrar" hidden>Entrar com Google</button><form id="nv-senha-f" hidden novalidate><div class="nv-ou"><span>ou acesse com e-mail e senha</span></div><label class="nv-esc" for="nv-email">E-mail</label><input id="nv-email" type="email" placeholder="E-mail" autocomplete="username"><label class="nv-esc" for="nv-pass">Senha</label><input id="nv-pass" type="password" placeholder="Senha" autocomplete="current-password"><label class="nv-esc" for="nv-pass2">Repita a senha</label><input id="nv-pass2" type="password" placeholder="Repita a senha" autocomplete="new-password" hidden><button id="nv-entrar-s" type="submit">Entrar</button><div class="nv-links"><button class="nv-link" id="nv-criar" type="button">Primeiro acesso? Cadastrar senha</button><button class="nv-link" id="nv-esqueci" type="button">Esqueci minha senha</button></div></form><button id="nv-confirmei" hidden>Já confirmei meu e-mail</button><button id="nv-reenviar" class="nv-claro" hidden>Reenviar link de confirmação</button><button id="nv-sair" class="nv-claro" hidden>Sair</button><button id="nv-levar" hidden>Levar os dados deste aparelho para a nuvem</button><button id="nv-pular" class="nv-claro" hidden>Agora não</button><div id="nv-barra" hidden><i></i></div></div>`;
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
const mostra=(...ids)=>{if(ids.includes('nv-entrar'))ids.push('nv-senha-f');for(const id of['nv-entrar','nv-senha-f','nv-confirmei','nv-reenviar','nv-sair','nv-levar','nv-pular','nv-barra'])$n(id).hidden=!ids.includes(id)};
const barra=f=>{$n('nv-barra').hidden=false;$n('nv-barra').firstChild.style.width=Math.round(f*100)+'%'};
const aviso=document.createElement('div');aviso.id='nv-aviso';document.body.appendChild(aviso);
/* v142: mudar um padrão do site não abre mais uma janela (cancelar recarregava a página e perdia o trabalho). A mudança é salva e aparece este aviso com o botão Desfazer */
const barraPadrao=document.createElement('div');barraPadrao.id='nv-padrao';barraPadrao.setAttribute('role','status');barraPadrao.hidden=true;barraPadrao.innerHTML='<span></span><button type="button" class="nv-todos" hidden>Tornar padrão para todos</button><button type="button" class="nv-desf">Desfazer</button>';document.body.appendChild(barraPadrao);
/* v149: pode tornar padrão para todos da empresa: dona, quem "pode mudar os padrões" (editor) e o administrador geral */
async function souEditor(){return !!(N.super||N.papel==='dona'||N.papel==='editor')}
const PP=()=>'empresas/'+N.eid+'/p'; /* padrões da empresa (antes /p, de todos) */
function avisoPadrao(nomes,desfazer,tornar){const sp=barraPadrao.querySelector('span'),bt=barraPadrao.querySelector('.nv-todos'),bd=barraPadrao.querySelector('.nv-desf');
  sp.textContent='Você alterou um padrão do site ('+nomes+'). Por ora, a alteração vale apenas para a sua conta; as demais pessoas continuam vendo o padrão original.';bt.hidden=true;barraPadrao.hidden=false;
  bd.onclick=()=>{barraPadrao.hidden=true;desfazer()};clearTimeout(avisoPadrao.t);avisoPadrao.t=setTimeout(()=>{barraPadrao.hidden=true},tornar?25000:15000);
  if(tornar)souEditor().then(ok=>{if(!ok||barraPadrao.hidden)return;bt.hidden=false;bt.onclick=async()=>{bt.disabled=true;try{await tornar();sp.textContent='Concluído: a alteração agora vale para todas as pessoas.';bt.hidden=true;bd.hidden=true;clearTimeout(avisoPadrao.t);avisoPadrao.t=setTimeout(()=>{barraPadrao.hidden=true;bd.hidden=false},4000)}catch(e){console.error(e);bt.disabled=false;sp.textContent='Não foi possível definir como padrão neste momento. A alteração continua válida apenas na sua conta.'}}})}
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
    const novos=mudou.filter(id=>!N.ok.has(nome+'|'+id));
    if(novos.length&&!N.migrando){const nomes=novos.slice(0,3).map(id=>nomeItem(nome,id,depois[id]||antes[id])).join(', ')+(novos.length>3?'…':''),antesRaw=lsGet(k);
      novos.forEach(id=>N.ok.add(nome+'|'+id));
      setOrig.call(this,k,v);marcar(nome);
      const tornar=novos.every(id=>depois[id]!==undefined)?async()=>{const up={};for(const id of novos){up[`${PP()}/${nome}/${enc(id)}`]=depois[id];up[`u/${N.uid}/meus/${nome}/${enc(id)}`]=null}
        await db.ref().update(up);for(const id of novos){(N.pad[nome]=N.pad[nome]||new Set()).add(id);(N.padVal[nome]=N.padVal[nome]||{})[id]=depois[id]}}:null;
      avisoPadrao(nomes,()=>{if(antesRaw===null)remOrig.call(localStorage,k);else setOrig.call(localStorage,k,antesRaw);novos.forEach(id=>N.ok.delete(nome+'|'+id));marcar(nome);setTimeout(()=>location.reload(),50)},tornar);
      return}}
  setOrig.call(this,k,v);marcar(nome)};
LS.removeItem=function(k){remOrig.call(this,k);if(this===localStorage&&N.on&&typeof k==='string'&&k.startsWith(PFX)&&!k.startsWith('al__'))marcar(k.slice(PFX.length))};

/* ---------- subir ---------- */
let tSubir=0;function agendar(){clearTimeout(tSubir);tSubir=setTimeout(()=>N.subir(),900)}
async function subirChave(k){
  const raw=lsGet(PFX+k),cur=J(raw),up={},u='u/'+N.uid;
  if(ITENS[k]){const a=itens(k,J(lsGet('al__b_'+k))),b=itens(k,cur);
    for(const id of new Set([...Object.keys(a),...Object.keys(b)])){if(a[id]===b[id])continue;
      if(COMP.includes(k)){const semente=N.migrando&&!((N.padIni||{})[k]||new Set()).has(id);
        if(!ehPadrao(k,id)||semente){if(b[id]!==undefined){up[`${PP()}/${k}/${enc(id)}`]=b[id];(N.pad[k]=N.pad[k]||new Set()).add(id);(N.padVal[k]=N.padVal[k]||{})[id]=b[id]}}
        else if(N.migrando){/* já existe na nuvem: fica o da nuvem */}
        else if(N.ok.has(k+'|'+id))up[`${u}/meus/${k}/${enc(id)}`]=b[id]===undefined?'{"__x":1}':((N.padVal[k]||{})[id]===b[id]?null:b[id]); /* igual ao padrão = sem cópia própria */
        /* senão: mudança automática do site num padrão — fica só neste aparelho */}
      else up[`${u}/i/${k}/${enc(id)}`]=b[id]!==undefined?b[id]:null}}
  else up[`${u}/ls/${enc(k)}`]=raw;
  await enviarPartes(k,up);
  if(ITENS[k])lsSet('al__b_'+k,raw===null?'null':raw);return raw}
function fiConhecida(id,ms){const c=J(lsGet('al__fiMeta'))||{};if(ms==null)delete c[id];else c[id]=ms;lsSet('al__fiMeta',JSON.stringify(c))}
/* v148: envia as mudanças. O que é de todos (p/...) vai item por item: se outra pessoa criou o mesmo item antes (a regra só deixa
   dona e editores mudarem um item que já existe), este item vira um padrão e a versão desta pessoa fica como cópia própria (meus), sem travar o resto. */
async function enviarPartes(k,up){const meu={},pad=[];for(const c in up){if(c.startsWith(PP()+'/'))pad.push(c);else meu[c]=up[c]}
  if(Object.keys(meu).length)await db.ref().update(meu);
  for(const c of pad){try{await db.ref(c).set(up[c])}catch(e){if(!/permission/i.test(String(e&&(e.code||e.message))))throw e;
    const id=dec(c.split('/').pop()),nuvem=(await db.ref(c).once('value')).val();(N.pad[k]=N.pad[k]||new Set()).add(id);(N.padVal[k]=N.padVal[k]||{})[id]=nuvem;
    if(nuvem!==up[c])await db.ref(`u/${N.uid}/meus/${k}/${c.split('/').pop()}`).set(up[c])}}}
N.subir=function(){N.fila=N.fila.then(async()=>{if(!N.on||!navigator.onLine)return;const s=sujo();if(!s.size)return;
  for(const k of[...s]){try{const raw=await subirChave(k);const s2=sujo();if(lsGet(PFX+k)===raw)s2.delete(k); /* v148: mudou durante o envio = continua na fila */lsSet('al__sujo',JSON.stringify([...s2]))}catch(e){console.error('subir',k,e);window.avisoErro&&avisoErro('Não foi possível enviar para a nuvem neste momento. Os dados estão guardados neste aparelho e o envio será tentado novamente.')}}}).catch(e=>console.error(e));return N.fila};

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
N.subirIdb=function(){N.fila=N.fila.then(async()=>{if(!N.on||!navigator.onLine)return;const IDB=window.__IDB,u='u/'+N.uid;
  for(const x of idbSujo()){N.pendentes=idbSujo().length;try{
    if(x.st==='imgs'){if(x.op==='del'){await db.ref(`${u}/meus/imgs/${enc(x.id)}`).remove();const m=J(lsGet('al__imgurl'))||{};delete m[x.id];lsSet('al__imgurl',JSON.stringify(m))} /* v148: apaga a cópia própria (antes a condição estava invertida e nada era apagado). A imagem de todos (p/imgs) fica, como os outros padrões */
      else{const v=await IDB.__get('imgs',x.id);if(v&&v.src){const url=v.src.startsWith('http')?v.src:await cloud(v.src,'imgs');
        if(ehPadrao('imgs',x.id))await db.ref(`${u}/meus/imgs/${enc(x.id)}`).set(url);else{try{await db.ref(`${PP()}/imgs/${enc(x.id)}`).set(url)}catch(e){if(!/permission/i.test(String(e&&(e.code||e.message))))throw e;await db.ref(`${u}/meus/imgs/${enc(x.id)}`).set(url)}(N.pad.imgs=N.pad.imgs||new Set()).add(x.id)} /* v148: se outra pessoa já criou esta imagem, fica como cópia própria */
        const m=J(lsGet('al__imgurl'))||{};m[x.id]=url;lsSet('al__imgurl',JSON.stringify(m))}}}
    else if(x.st==='fichas'){if(x.op==='del'){await db.ref().update({[`${u}/fi/${enc(x.id)}`]:null,[`${u}/fh/${enc(x.id)}`]:null});fiConhecida(x.id,null)}
      else{const v=await IDB.__get('fichas',x.id);if(v){const {html,...meta}=v,ms=JSON.stringify(meta);await db.ref().update({[`${u}/fi/${enc(x.id)}`]:ms,[`${u}/fh/${enc(x.id)}`]:html||''});fiConhecida(x.id,ms)}}}
    else if(x.st==='mapas'){if(x.op==='del')await db.ref(`${u}/ma/${enc(x.id)}`).remove();else{const v=await IDB.__get('mapas',x.id);if(v)await db.ref(`${u}/ma/${enc(x.id)}`).set(JSON.stringify(v))}}
    lsSet('al__sujoIdb',JSON.stringify(idbSujo().filter(y=>!(y.st===x.st&&y.id===x.id&&y.op===x.op&&y.n===x.n))))
  }catch(e){console.error('subirIdb',x,e);/* v148: imagem recusada (tipo/tamanho) sai da fila de envio: tentar de novo nunca daria certo. Ela continua guardada neste computador. */
    if(/imagem recusada/.test(e&&e.message||'')){lsSet('al__sujoIdb',JSON.stringify(idbSujo().filter(y=>!(y.st===x.st&&y.id===x.id&&y.op===x.op&&y.n===x.n))));continue}
    if(x.st==='imgs'&&x.op!=='del')cldAvisar('Não foi possível guardar a imagem na nuvem. Ela continua salva neste computador e será enviada de novo.')}}N.pendentes=idbSujo().length}).catch(e=>console.error(e));return N.fila};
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
  const u='u/'+N.uid;msg('Carregando os dados da nuvem…');
  const [sp,su]=await comTempo(Promise.all([db.ref(PP()).once('value'),db.ref(u).child('ls').once('value').then(async ls=>({ls:ls.val(),i:(await db.ref(u+'/i').once('value')).val(),meus:(await db.ref(u+'/meus').once('value')).val(),fi:(await db.ref(u+'/fi').once('value')).val(),ma:(await db.ref(u+'/ma').once('value')).val(),mig:(await db.ref(u+'/migrou').once('value')).val()}))]),temLocal()?8000:25000);
  const P=sp.val()||{},S=su;N.migrou=!!S.mig;
  const pendente=sujo();
  /* padrões de todos + o que a pessoa mudou */
  for(const k of COMP){const m={},pk=P[k]||{};N.pad[k]=new Set(Object.keys(pk).map(dec));
    N.padVal[k]={};for(const e in pk){m[dec(e)]=pk[e];N.padVal[k][dec(e)]=pk[e]}const meus=(S.meus||{})[k]||{};
    for(const e in meus){const id=dec(e),v=meus[e];if(v==='{"__x":1}')delete m[id];else m[id]=v}
    lsSet('al__c_'+k,JSON.stringify(montar(k,m))); /* como está na nuvem */
    if(pendente.has(k))continue;
    if(Object.keys(m).length||lsGet(PFX+k)!==null){const val=JSON.stringify(montar(k,m));lsSet(PFX+k,val);lsSet('al__b_'+k,val)}}
  N.pad.imgs=new Set(Object.keys(P.imgs||{}).map(dec));
  /* o que é de cada um */
  for(const k of Object.keys(ITENS).filter(k=>!COMP.includes(k))){if(pendente.has(k))continue;const it=(S.i||{})[k];if(!it&&lsGet(PFX+k)===null)continue;
    const m={};for(const e in(it||{}))m[dec(e)]=it[e];const val=JSON.stringify(montar(k,m));lsSet(PFX+k,val);lsSet('al__b_'+k,val)}
  for(const e in(S.ls||{})){const k=dec(e);if(!pendente.has(k)&&S.ls[e]!=null)lsSet(PFX+k,S.ls[e])}
  /* imagens, fichas, mapas */
  const d=await abrirIdb(),urls=J(lsGet('al__imgurl'))||{},imgs={};for(const e in(P.imgs||{}))imgs[dec(e)]=P.imgs[e];
  const mi=(S.meus||{}).imgs||{};for(const e in mi)imgs[dec(e)]=mi[e];
  const pendIdb=new Set(idbSujo().map(x=>x.st+'|'+x.id));
  const baixar=Object.entries(imgs).filter(([id,url])=>urls[id]!==url&&!pendIdb.has('imgs|'+id));
  let n=0;for(const[id,url]of baixar){msg('Carregando imagens… '+(++n)+' de '+baixar.length);barra(n/baixar.length);
    try{const rsp=await fetch(url);if(!rsp.ok)throw new Error('download '+rsp.status);const b=await rsp.blob();if(!/^image\//.test(b.type))throw new Error('não é imagem: '+b.type); /* v148: página de erro não é guardada como imagem */const src=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)});
      await idbOp(d,'imgs','readwrite',s=>s.put({id,src}));urls[id]=url;lsSet('al__imgurl',JSON.stringify(urls))}catch(e){console.error('img',id,e)}}
  const fi=S.fi||{},locais=new Set(await idbOp(d,'fichas','readonly',s=>s.getAllKeys()));
  /* v148: além das fichas que faltam, baixa as que mudaram em outro computador (o resumo na nuvem é diferente do último que este aparelho conhece) e não têm mudança pendente aqui.
     Primeira vez com esta versão: considera iguais as que já estão no aparelho (não baixa tudo de novo). */
  let conh=J(lsGet('al__fiMeta'));if(!conh){conh={};for(const e in fi){const id=dec(e);if(locais.has(id))conh[id]=fi[e]}}
  const faltam=Object.keys(fi).map(dec).filter(id=>!pendIdb.has('fichas|'+id)&&(!locais.has(id)||conh[id]!==fi[enc(id)]));n=0;
  for(const id of faltam){msg('Carregando fichas… '+(++n)+' de '+faltam.length);barra(n/faltam.length);
    try{const h=(await db.ref(`${u}/fh/${enc(id)}`).once('value')).val();const meta=J(fi[enc(id)])||{};await idbOp(d,'fichas','readwrite',s=>s.put({...meta,id,html:h||''}));conh[id]=fi[enc(id)]}catch(e){console.error('ficha',id,e)}}
  for(const id in conh)if(!(enc(id)in fi))delete conh[id];lsSet('al__fiMeta',JSON.stringify(conh));
  for(const id of locais)if(!(enc(id)in fi)&&!pendIdb.has('fichas|'+id))await idbOp(d,'fichas','readwrite',s=>s.delete(id));
  const ma=S.ma||{};for(const e in ma){const v=J(ma[e]);if(v&&!pendIdb.has('mapas|'+v.id))await idbOp(d,'mapas','readwrite',s=>s.put(v))}
  const mloc=await idbOp(d,'mapas','readonly',s=>s.getAllKeys());for(const id of mloc)if(!(enc(id)in ma)&&!pendIdb.has('mapas|'+id))await idbOp(d,'mapas','readwrite',s=>s.delete(id));
  d.close()}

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
  window.addEventListener('online',()=>{N.subir();N.subirIdb()});
  setInterval(()=>{if(sujo().size||idbSujo().length){avisar(navigator.onLine?'Salvando na nuvem…':'Sem conexão · salvo no aparelho')}else if(!navigator.onLine)avisar('Sem conexão');else aviso.style.display='none'},2000)}

/* ---------- v149: empresa ----------
   Cada pessoa faz parte de uma empresa (usuarios/<e-mail> = id da empresa). A empresa guarda o cadastro, o logo, as lojas da grade,
   a cartela, as estampas e a tipografia (empresas/<id>/info), quem faz parte (membros), o perfil de cada um (perfis) e os padrões (p).
   O que é de cada pessoa (peças, fichas, mapas) continua em u/<uid>. O administrador geral (super) cria empresas. */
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
      if(!eid){msg('O e-mail '+N.email+' ainda não está vinculado a nenhuma empresa. Solicite a inclusão ao responsável pela sua empresa e acesse novamente.');mostra('nv-sair');return}
      N.eid=eid;N.papel=await lerNv('empresas/'+eid+'/membros/'+ek())||'';
      if(!N.papel&&!N.super){msg('O e-mail '+N.email+' não está mais vinculado à empresa. Entre em contato com o responsável.');mostra('nv-sair');return}
      msg('Carregando a empresa…');let r=await carregarEmpresa();
      if(r.emp.info&&r.emp.info.cadastroPendente){ /* v167: empresa nova: a responsável completa o cadastro antes de usar */
        if(N.papel!=='dona'){msg('O cadastro da sua empresa ainda não foi concluído pelo responsável. Tente novamente mais tarde.');mostra('nv-sair');return}
        N.info=r.emp.info;msg('Conclua o cadastro da empresa para começar.');await primeiroCadastro();msg('Carregando a empresa…');r=await carregarEmpresa()}
      usarEmpresa(r.emp,r.alf)}
    catch(e){console.error(e);if(temCache&&temLocal()){usarEmpresa(cache,J(lsGet('al__alf')));avisar('Sem conexão: abrindo o conteúdo guardado neste aparelho',5000)}
      else{msg('Não foi possível conectar à nuvem. Verifique a conexão com a internet e tente novamente.');mostra('nv-sair');return}}}
  if(lsGet('al__dono')&&lsGet('al__dono')!==N.uid||lsGet('al__eid')&&lsGet('al__eid')!==N.eid){ /* outra pessoa (ou outra empresa) neste aparelho: limpa o que era da anterior */
    const emp=lsGet('al__emp'),al=lsGet('al__alf');for(const k of Object.keys(localStorage))if(k.startsWith(PFX))remOrig.call(localStorage,k);try{indexedDB.deleteDatabase('jottas-aline')}catch(e){}
    if(emp)lsSet('al__emp',emp);if(al)lsSet('al__alf',al)}
  lsSet('al__dono',N.uid);lsSet('al__eid',N.eid);N.on=true;
  if(!navigator.onLine&&temLocal()){avisar('Sem conexão: abrindo o conteúdo guardado neste aparelho',5000);abrirSite();return}
  try{await puxar()}catch(e){console.error(e);if(!lsGet('al__b_artx')&&!lsGet(PFX+'atual')){msg('Não foi possível conectar à nuvem. Verifique a conexão com a internet e tente novamente.');mostra('nv-sair');return}avisar('Sem conexão: abrindo o conteúdo guardado neste aparelho',5000)}
  if(!lsGet('al__levou')&&temDadosAntigos()){ /* pergunta em cada aparelho que tem o site antigo */
    msg('Este computador contém peças, fichas, estampas e mockups da versão anterior. Deseja levar todo o conteúdo para a sua conta? Nada será apagado deste computador.');mostra('nv-levar','nv-pular');
    $n('nv-levar').onclick=async()=>{mostra('nv-barra');msg('Consolidando os dados…');N.levarDepois=await lerAntigos();abrirSite()};
    $n('nv-pular').onclick=()=>{lsSet('al__levou','pulou');abrirSite()};return}
  abrirSite()}

/* chamado pelo site depois de importar: espera subir tudo e marca que já levou */
N.depoisDeImportar=async function(migracao){tela.style.display='flex';mostra('nv-barra');msg('Enviando para a nuvem…');
  const ok=await N.esvaziar(n=>{msg('Enviando para a nuvem… faltam '+n);});
  if(migracao&&ok){lsSet('al__levou',String(Date.now()));await db.ref('u/'+N.uid+'/migrou').set(Date.now())}N.migrando=false;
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
const caixaPlano=(pl,u)=>`<div class="pr-plano"><div><b>Plano ${hh(nomePlano(pl))}</b><small>${qtAc(pl.acessos)} · Para ampliar o plano, entre em contato com o suporte Jotta's Aline.</small></div>${barraAc(u,pl.acessos)}</div>`;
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
  const dl=montarEm(alvo,'nv-pessoas',`<h3>Acessos da empresa</h3><p class="aviso">Cada usuário acessa com o próprio e-mail, pela conta Google ou com e-mail e senha. Usuários removidos perdem o acesso imediatamente.</p><div id="ps-lista"><p class="aviso">Carregando…</p></div>
    <div id="ps-novo-l"><div class="nv-g2" style="margin-top:12px"><label>E-mail<input type="email" id="ps-novo" placeholder="nome@empresa.com" autocomplete="off"></label><label>Permissão<select id="ps-papel"><option value="membro">${PAPEIS.membro}</option><option value="editor">${PAPEIS.editor}</option><option value="dona">${PAPEIS.dona}</option></select></label></div>
    <div class="botoes" style="margin-top:12px"><button class="btn azul" id="ps-add" type="button">Incluir</button></div></div>
    <div class="pr-cheio" id="ps-cheio" hidden>Todos os acessos do plano estão em uso. Para incluir um novo usuário, remova um usuário existente ou solicite a ampliação do plano.</div>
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
    dl.querySelectorAll('[data-tira]').forEach(b=>b.onclick=async()=>{const k=b.dataset.tira,up={[E+'/membros/'+k]:null,['usuarios/'+k]:null};
      if(vg[k]){up[E+'/vaga/'+k]=null;if(sl[vg[k]]===k)up[E+'/slot/'+vg[k]]=null}
      try{await db.ref().update(up);avisoDlg(dl,'Usuário removido. O acesso foi encerrado.');desenhar();N.atualizarPlano&&N.atualizarPlano()}catch(er){console.error(er);avisoDlg(dl,'Não foi possível remover agora.',1)}})};
  dl.querySelector('#ps-add').onclick=async()=>{const e=dl.querySelector('#ps-novo').value.trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){avisoDlg(dl,'Informe um e-mail válido.',1);dl.querySelector('#ps-novo').focus();return}
    const k=emailKey(e);if(m[k]){avisoDlg(dl,'Este e-mail já está cadastrado.',1);return}
    const up={['usuarios/'+k]:N.eid,[E+'/membros/'+k]:dl.querySelector('#ps-papel').value};
    if(pl){const v=vagaLivre(pl,sl);if(!v){avisoDlg(dl,'Todos os acessos do plano estão em uso.',1);return}up[E+'/vaga/'+k]=v;up[E+'/slot/'+v]=k}
    try{const ja=await lerNv('usuarios/'+k).catch(()=>null);if(ja&&ja!==N.eid){avisoDlg(dl,'Este e-mail já está vinculado a outra empresa.',1);return}
      await db.ref().update(up);dl.querySelector('#ps-novo').value='';avisoDlg(dl,'Usuário incluído. O acesso já está liberado para este e-mail.');desenhar();N.atualizarPlano&&N.atualizarPlano()}
    catch(er){console.error(er);avisoDlg(dl,/permission/i.test(String(er&&(er.code||er.message)))?(pl?'Não foi possível incluir: o e-mail já está vinculado a outra empresa ou os acessos do plano estão em uso.':'Este e-mail já está vinculado a outra empresa.'):'Não foi possível incluir agora.',1)}};
  await desenhar()};

/* v159: Conta = uma janela só (pedido dele): plano, dados da empresa e acessos juntos. v167: o painel do administrador abre à parte. */
N.conta=async function(){const pode=podeEmpresa();
  const dl=janela('nv-conta',`<h3>Conta · ${hh((N.info||{}).nome||'Empresa')}</h3><div class="padrao dica1"><span>Plano, dados cadastrais${pode?' e usuários':''} da empresa. As alterações feitas aqui valem para todos os usuários da empresa.</span></div>
    <div id="ct-plano"></div>
    <div id="ct-empresa"></div>
    ${pode?'<div class="nv-sec">Acessos da empresa</div><div id="ct-pessoas"></div>':''}
    ${N.super?'<div class="nv-sec">Painel do administrador</div><p class="aviso">Empresas clientes, planos e acessos em uso. Visível apenas para o administrador.</p><div class="botoes"><button class="btn azul" id="ct-painel" type="button">Abrir painel</button></div>':''}
    <div class="botoes" style="margin-top:16px"><button class="btn cancela" type="button" data-fechar>Fechar</button></div>`);
  N.atualizarPlano=async()=>{const c=dl.querySelector('#ct-plano');if(!c||!dl.isConnected)return;try{const [pl,m]=await Promise.all([lerNv('empresas/'+N.eid+'/plano'),lerNv('empresas/'+N.eid+'/membros')]);c.innerHTML=pl?caixaPlano(pl,Object.keys(m||{}).length):''}catch(er){c.innerHTML=''}};
  if(N.super)dl.querySelector('#ct-painel').onclick=()=>{dl.close();N.empresas()};
  await Promise.all([N.atualizarPlano(),N.empresa(dl.querySelector('#ct-empresa'))]);if(pode)await N.pessoas(dl.querySelector('#ct-pessoas'));return dl};
N.empresas=async function(alvo){if(!N.super)return;
  /* v167: painel do administrador: plano e acessos de cada empresa; criar empresa com plano. A responsável completa o cadastro no primeiro acesso. */
  const opPlano=(sel,antiga)=>(antiga?'<option value="">Sem plano (sem limite)</option>':'')+Object.entries(PLANOS).map(([t,p])=>`<option value="${t}"${t===sel?' selected':''}>${hh(p.nome)} (${qtAc(p.acessos)})</option>`).join('');
  const dl=montarEm(alvo,'nv-empresas',`<h3>Painel do administrador</h3><div class="padrao dica1"><span>Visível apenas para o administrador. Relação das empresas clientes, com o plano contratado e os acessos em uso.</span></div>
    <div id="es-lista"><p class="aviso">Carregando…</p></div>
    <div class="botoes" id="es-abrir-l" style="margin-top:12px"><button class="btn azul" id="es-abrir" type="button">Criar empresa</button><button class="btn cancela" type="button" data-fechar>Fechar</button></div>
    <div id="es-form" hidden style="margin-top:12px"><p class="aviso">Informe o nome da empresa, o e-mail do responsável e o plano. No primeiro acesso, o responsável conclui o cadastro da empresa.</p>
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
      dl.querySelector('#es-nome').value='';dl.querySelector('#es-email').value='';mostrarForm(false);avisoDlg(dl,'Empresa criada. O acesso do responsável já está liberado para a conclusão do cadastro.');desenhar()}
    catch(er){console.error(er);avisoDlg(dl,'Não foi possível criar agora.',1)}};
  await desenhar();return dl};

/* v167: primeiro acesso da responsável: o cadastro da empresa é obrigatório, e ela diz quem vai usar (até o limite do plano). O site só abre depois. */
const OBRIG=[['nome','Nome da empresa (aparece na ficha e no mapa)',' maxlength="40"'],['razao','Razão social',''],['cnpj','CNPJ',' inputmode="numeric" placeholder="00.000.000/0000-00"'],['tel','Telefone',' inputmode="tel"'],['email','E-mail de contato da empresa',' inputmode="email"'],['cidade','Cidade',''],['uf','Estado (UF)',' maxlength="2"']];
function primeiroCadastro(){return new Promise(async pronto=>{const E='empresas/'+N.eid,i=N.info||{},en=i.end||{};
  let pl=null,m={};try{[pl,m]=await Promise.all([lerNv(E+'/plano'),lerNv(E+'/membros')]);m=m||{}}catch(er){}
  const livres=pl?Math.max(0,pl.acessos-Object.keys(m).length):3;
  const val=k=>k==='cidade'||k==='uf'?(en[k]||''):(i[k]||'');
  const dl=janela('nv-primeiro',`<h3>Cadastro da empresa</h3><div class="padrao dica1"><span>Para começar a utilizar o sistema, preencha os dados da empresa e informe os usuários que terão acesso. Essas informações podem ser alteradas posteriormente em Conta.</span></div>
    <div class="nv-sec">Dados da empresa (obrigatórios)</div>
    <div class="nv-g2">${OBRIG.map(([k,r,x])=>`<label${k==='nome'?' class="nv-cheia"':''}>${r}<input type="text" id="pc-${k}" value="${hh(val(k))}" required aria-required="true"${x}></label>`).join('')}</div>
    <div class="nv-sec">Usuários</div>
    ${pl?`<p class="aviso">Plano ${hh(nomePlano(pl))}: ${qtAc(pl.acessos)}, sendo 1 utilizado pelo responsável.${livres?` Você pode cadastrar mais ${livres===1?'1 usuário':livres+' usuários'} agora ou posteriormente, em Conta.`:' Para cadastrar mais usuários, solicite a ampliação do plano.'}</p>`:'<p class="aviso">Informe os e-mails dos usuários que terão acesso. Este campo pode ficar em branco e ser preenchido posteriormente, em Conta.</p>'}
    ${Array.from({length:livres},(_,n)=>`<div class="nv-g2"><label>E-mail do usuário ${n+1}<input type="email" data-pc-mail placeholder="nome@empresa.com" autocomplete="off"></label><label>Permissão<select data-pc-papel><option value="membro">${PAPEIS.membro}</option><option value="editor">${PAPEIS.editor}</option></select></label></div>`).join('')}
    <p class="aviso" style="margin-top:8px">Cada usuário acessa com o próprio e-mail, pela conta Google ou com senha cadastrada na tela de acesso.</p>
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
  msg(c?'Utilize o e-mail cadastrado pela sua empresa. Após o cadastro da senha, você receberá um link de confirmação por e-mail.':'Acesse o Jotta\'s Aline com sua conta Google ou com seu e-mail e senha.')};
$n('nv-criar').onclick=()=>modo(modoSenha==='criar'?'entrar':'criar');
$n('nv-senha-f').onsubmit=async ev=>{ev.preventDefault();const e=$n('nv-email').value.trim().toLowerCase(),s1=$n('nv-pass').value,b=$n('nv-entrar-s');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){msg('Informe um e-mail válido.');$n('nv-email').focus();return}
  if(modoSenha==='criar'){if(s1.length<8){msg('A senha deve ter no mínimo 8 caracteres.');$n('nv-pass').focus();return}if(s1!==$n('nv-pass2').value){msg('As senhas informadas não coincidem.');$n('nv-pass2').focus();return}}
  else if(!s1){msg('Informe a senha.');$n('nv-pass').focus();return}
  b.disabled=true;msg(modoSenha==='criar'?'Cadastrando a senha…':'Acessando…');
  try{if(modoSenha==='criar'){const c=await auth.createUserWithEmailAndPassword(e,s1);try{await c.user.sendEmailVerification()}catch(er){console.warn(er)}mostrarConfirmar(c.user)}
    else await auth.signInWithEmailAndPassword(e,s1)}
  catch(er){console.warn(er);msg(erroSenha(er))}finally{b.disabled=false}};
$n('nv-esqueci').onclick=async()=>{const e=$n('nv-email').value.trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){msg('Informe seu e-mail no campo E-mail e selecione novamente Esqueci minha senha.');$n('nv-email').focus();return}
  try{await auth.sendPasswordResetEmail(e);msg('Caso este e-mail esteja cadastrado, você receberá um link para redefinir a senha. Verifique também a caixa de spam.')}catch(er){console.warn(er);msg(erroSenha(er))}};
function mostrarConfirmar(u){msg('Enviamos um link de confirmação para '+u.email+'. Acesse seu e-mail, clique no link e, em seguida, selecione Já confirmei meu e-mail. Caso não encontre a mensagem, verifique a caixa de spam.');mostra('nv-confirmei','nv-reenviar','nv-sair')}
$n('nv-confirmei').onclick=async()=>{const u=auth.currentUser;if(!u){location.reload();return}msg('Verificando…');
  try{await u.reload();const v=auth.currentUser;if(v&&v.emailVerified){await v.getIdToken(true);entrou(v)}else msg('Seu e-mail ainda não foi confirmado. Clique no link enviado e tente novamente.')}catch(er){console.warn(er);msg(erroSenha(er))}};
$n('nv-reenviar').onclick=async()=>{const u=auth.currentUser;if(!u)return;try{await u.sendEmailVerification();msg('Link de confirmação reenviado para '+u.email+'. Verifique também a caixa de spam.')}catch(er){console.warn(er);msg(erroSenha(er))}};
const comSenha=u=>(u.providerData||[]).some(x=>x&&x.providerId==='password');
auth.onAuthStateChanged(u=>{if(u&&!u.emailVerified&&comSenha(u)){mostrarConfirmar(u);return}if(u)entrou(u);else{modo('entrar');if(!navigator.onLine)msg('Sem conexão. Para usar sem internet, entre uma vez com internet neste aparelho.');mostra('nv-entrar')}});
})();

