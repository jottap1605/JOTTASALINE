/* Só para testes (testes/checkup.py): imita o login do Google e a nuvem (Firebase), para o site abrir sem internet.
   A "nuvem" de mentira fica guardada no próprio navegador de teste (sobrevive ao recarregar). Não é usada pelo site de verdade. */
(function(){if(window.firebase)return;
const K='__nuvem_teste',ler=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}},gravar=o=>localStorage.setItem(K,JSON.stringify(o));
const partes=p=>String(p||'').split('/').filter(Boolean);
function pega(o,ps){for(const x of ps){if(o==null||typeof o!=='object')return null;o=o[x]}return o===undefined?null:o}
function poe(o,ps,v){let c=o;for(let i=0;i<ps.length-1;i++){if(typeof c[ps[i]]!=='object'||c[ps[i]]===null)c[ps[i]]={};c=c[ps[i]]}if(v===null||v===undefined)delete c[ps[ps.length-1]];else c[ps[ps.length-1]]=v}
function ref(p){const ps=partes(p);return{child:c=>ref(ps.concat(partes(c)).join('/')),
  once:async()=>{const v=pega(ler(),ps);return{val:()=>v==null?null:JSON.parse(JSON.stringify(v))}},
  set:async v=>{const o=ler();if(!ps.length)return;poe(o,ps,v);gravar(o)},
  update:async m=>{const o=ler();for(const k in m)poe(o,ps.concat(partes(k)),m[k]);gravar(o)},
  remove:async()=>{const o=ler();poe(o,ps,null);gravar(o)}}}
/* v151: a nuvem de teste já começa com a empresa Santacosta, como a nuvem real (imagens genéricas em testes/nuvem-teste) */
(function(){const o=ler();if(o.empresas&&o.empresas.santacosta&&o.empresas.santacosta.info)return;
  const pega1=u=>{const x=new XMLHttpRequest();x.open('GET',u,false);x.send();return JSON.parse(x.responseText)};
  const s=pega1('testes/nuvem-teste/empresa.json'),alf=pega1('testes/nuvem-teste/alfabeto.json'),E='santacosta',D='jottap1605@gmail,com';
  o.alfabetos=o.alfabetos||{};o.alfabetos[E]={nome:'Alfabeto Santacosta',json:JSON.stringify(alf),png:'testes/nuvem-teste/alfabeto.png',empresa:E};
  o.empresas=o.empresas||{};const e=o.empresas[E]=o.empresas[E]||{};
  e.info={nome:s.nome,razao:'',cnpj:'',ie:'',tel:'',email:'',site:'',insta:'',resp:'',end:{cep:'',rua:'',num:'',comp:'',bairro:'',cidade:'',uf:''},
    logo:s.logo,lojas:s.lojas,prontos:s.prontos,ting:s.ting,cartela:s.cartela,pad:s.pad,tipo:{alf:E},alfabetos:{[E]:'Alfabeto Santacosta'},semear:{est:s.est},criada:1};
  e.membros=Object.assign({},e.membros,{[D]:'dona'});o.usuarios=Object.assign({},o.usuarios,{[D]:E});
  o.empresasLista=Object.assign({},o.empresasLista,{[E]:{nome:s.nome,criada:1}});gravar(o)})();
/* outra conta no teste: localStorage __conta_teste = {uid,email} */
/* v167: __conta_teste = 'ninguem' abre a tela de entrada; contas com senha ficam em __senhas_teste {email:{senha,ok}} (ok = e-mail confirmado) */
const ct=localStorage.getItem('__conta_teste');
const SEN=()=>{try{return JSON.parse(localStorage.getItem('__senhas_teste'))||{}}catch(e){return {}}},gravaSen=o=>localStorage.setItem('__senhas_teste',JSON.stringify(o));
const usuarioSenha=e=>{const u={uid:'s-'+e,email:e,providerData:[{providerId:'password'}],get emailVerified(){return !!(SEN()[e]||{}).ok},reload:async()=>{},getIdToken:async()=>'t',sendEmailVerification:async()=>{localStorage.setItem('__link_teste',e)}};return u};
const conta=ct==='ninguem'?null:(()=>{try{const c=JSON.parse(ct);return c&&c.senha?usuarioSenha(c.email):c}catch(e){return null}})()||{uid:'checkup',email:'jottap1605@gmail.com'};
let ouvinte=null;const erro=c=>Object.assign(new Error(c),{code:c});
const A={currentUser:conta,onAuthStateChanged(cb){ouvinte=cb;setTimeout(()=>cb(conta),50)},signInWithPopup:async()=>{},signOut:async()=>{localStorage.setItem('__conta_teste','ninguem')},
  async createUserWithEmailAndPassword(e,s){const o=SEN();if(o[e])throw erro('auth/email-already-in-use');o[e]={senha:s,ok:false};gravaSen(o);const u=usuarioSenha(e);A.currentUser=u;localStorage.setItem('__conta_teste',JSON.stringify({senha:1,email:e}));return {user:u}},
  async signInWithEmailAndPassword(e,s){const o=SEN();if(!o[e]||o[e].senha!==s)throw erro('auth/invalid-credential');const u=usuarioSenha(e);A.currentUser=u;localStorage.setItem('__conta_teste',JSON.stringify({senha:1,email:e}));setTimeout(()=>ouvinte&&ouvinte(u),10);return {user:u}},
  async sendPasswordResetEmail(e){localStorage.setItem('__reset_teste',e)}};
const auth=()=>A;auth.GoogleAuthProvider=function(){};
window.firebase={initializeApp(){},auth,database:()=>({ref})};})();
