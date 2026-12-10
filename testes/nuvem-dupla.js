/* nuvem de mentira compartilhada entre os navegadores do teste (guardada no Python) */
(function(){if(window.firebase)return;const C=window.__CONTA;
const cmd=(op,p,v)=>window.__nuvem(JSON.stringify({op,p,v})).then(r=>JSON.parse(r));
function ref(p){const ps=String(p||'').split('/').filter(Boolean),path=ps.join('/');return{child:c=>ref(path+'/'+c),
  once:async()=>{const v=await cmd('get',path);return{val:()=>v}},
  set:async v=>cmd('set',path,v),update:async m=>cmd('update',path,m),remove:async()=>cmd('set',path,null),
  on:(ev,cb)=>{let ult;const f=async()=>{const v=await cmd('get',path);const s=JSON.stringify(v);if(s!==ult){ult=s;cb({val:()=>v})}};f();setInterval(f,700)}}}
const A={onAuthStateChanged(cb){setTimeout(()=>cb({uid:C.uid,email:C.email}),50)},signInWithPopup:async()=>{},signOut:async()=>{}};
const auth=()=>A;auth.GoogleAuthProvider=function(){};window.firebase={initializeApp(){},auth,database:()=>({ref})};})();
