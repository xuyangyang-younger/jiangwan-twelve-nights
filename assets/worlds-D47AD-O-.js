import{U as _,aa as bt,g as M,O as ge,C as st,V as wt,ak as li,I as ct,al as T,am as xt,E as P,ai as Yt,aj as ye,an as S,ao as Ve,Q as tt,a6 as hi,a4 as ui,_ as di,X as C,ap as we,aq as ht,f as et,ar as pi,z as V,B as Et,x as lt,w as B,v as ot,A as fi,as as Ot,o as At,at as jt,au as _s,av as at,aw as nt,ax as I,i as ft,ay as Cs,K as ut,ac as D,az as j,P as Y,aA as mi,W as Ke,aB as vi,aC as Rt,ae as As,aD as Fs,e as Ws,aE as Xe,aF as gi,aG as yi,aH as wi,aI as xi,aJ as bi,aK as es,aL as ss,$ as Mi,h as pe,aM as Si,S as zi,s as ki,aN as Pi,aO as _i,aP as Ci,Y as Ai,aQ as Ts,ah as Fi,D as is,aR as Wi,aS as Ti}from"./three-BbKrfhnS.js";import{f as Ls,p as $e,g as Li,e as Ri,v as Ii,V as os,j as Rs,k as Is,S as qi,m as ji,n as Bi,R as $,o as Ei,I as $t,Z as qe,l as as,q as Oi,u as Di,z as Ni,L as Ui,w as Hi,D as Gi,t as re,x as Vi,P as ns,y as Ki,B as Me,C as rs,H as qs,E as Xi,F as $i,J as Zi,K as Yi,Y as js,M as Ji,A as Qi,N as to}from"./simulation-DaO0jMEo.js";import{R as Se,r as Bs}from"./react-BzJ3WV5g.js";import{c as Es,F as eo}from"./three-extras-DBqCG4PD.js";import{a as so,t as io}from"./audio-C3kLwxF1.js";const cs=u=>{let t;const e=new Set,s=(r,l)=>{const h=typeof r=="function"?r(t):r;if(!Object.is(h,t)){const p=t;t=l??(typeof h!="object"||h===null)?h:Object.assign({},t,h),e.forEach(d=>d(t,p))}},i=()=>t,a={setState:s,getState:i,getInitialState:()=>n,subscribe:r=>(e.add(r),()=>e.delete(r))},n=t=u(s,i,a);return a},oo=(u=>u?cs(u):cs),ao=u=>u;function no(u,t=ao){const e=Se.useSyncExternalStore(u.subscribe,Se.useCallback(()=>t(u.getState()),[u,t]),()=>t(u.getInitialState()));return Se.useDebugValue(e),e}const ls=u=>{const t=oo(u),e=s=>no(t,s);return Object.assign(e,t),e},Os=(u=>u?ls(u):ls),ro="modulepreload",co=function(u){return"/jiangwan-twelve-nights/"+u},hs={},X=function(t,e,s){let i=Promise.resolve();if(e&&e.length>0){let c=function(r){return Promise.all(r.map(l=>Promise.resolve(l).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),n=a?.nonce||a?.getAttribute("nonce");i=c(e.map(r=>{if(r=co(r),r in hs)return;hs[r]=!0;const l=r.endsWith(".css"),h=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${r}"]${h}`))return;const p=document.createElement("link");if(p.rel=l?"stylesheet":ro,l||(p.as="script"),p.crossOrigin="",p.href=r,n&&p.setAttribute("nonce",n),document.head.appendChild(p),l)return new Promise((d,f)=>{p.addEventListener("load",d),p.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${r}`)))})}))}function o(c){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=c,window.dispatchEvent(a),!a.defaultPrevented)throw c}return i.then(c=>{for(const a of c||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},je="/jiangwan-twelve-nights/assets/environment/";function Dt(u){return Array.isArray(u.material)?u.material:[u.material]}function Ze(u,t=!1){const e=new Set,s=new Set,i=new Set;u.traverse(o=>{const c=o;if(c.material)for(const a of Dt(c))e.add(a);c.geometry&&!o.isSprite&&i.add(c.geometry),o.isInstancedMesh&&o.dispose(),o.isSkinnedMesh&&o.skeleton.dispose()});for(const o of e){if(!t)for(const c of Object.values(o))c?.isTexture&&s.add(c);o.dispose()}if(!t){for(const o of s)o.dispose(),o.image?.close?.();for(const o of i)o.dispose()}u.removeFromParent()}function Kn(u,t,e,s=0){const i=new _,o=new _;o.rotation.y=s,o.add(u),o.updateMatrixWorld(!0);const c=new bt().setFromObject(o,!0),a=c.getCenter(new M),n=c.getSize(new M),r=Math.min(t/Math.max(.001,n.x),e/Math.max(.001,n.z));o.scale.setScalar(r),o.position.set(-a.x*r,-c.min.y*r,-a.z*r),i.add(o);const l=new Map,h=p=>{let d=l.get(p);return d||(d=p.clone(),l.set(p,d),d)};return u.traverse(p=>{const d=p;d.isMesh&&(d.receiveShadow=!0,d.castShadow=!0,d.material=Array.isArray(d.material)?d.material.map(h):h(d.material))}),{root:i,size:n.multiplyScalar(r),materials:[...l.values()]}}class Xn{constructor(t){this.loader=t}models=new Map;disposed=!1;preload(t){let e=this.models.get(t);return e||(e=this.loader.loadAsync(t).then(s=>s.scene),this.models.set(t,e)),e}async instantiate(t){const e=await this.preload(t);return this.disposed?null:e.getObjectByProperty("isSkinnedMesh",!0)?Es(e):e.clone(!0)}dispose(){this.disposed=!0;for(const t of this.models.values())t.then(e=>Ze(e),()=>{});this.models.clear()}}const ze=14,lo=`
  varying vec2 vWall;
  varying vec3 vNormal;
  void main() {
    vWall=vec2(position.y,instanceColor.x);
    vNormal=normalMatrix*mat3(instanceMatrix)*normal;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
  }
`,ho=`
  varying vec2 vWall;
  varying vec3 vNormal;
  void main(){
    vec3 n=normalize(vNormal);
    vec3 gold=vec3(.94,.444,.084);
    vec3 caseColor=vWall.y>.5 && vWall.x>-.25 ? vec3(.71,.026,.009) : gold;
    float hot=max(dot(n,normalize(vec3(-.44,.49,.77))),.0);
    float bright=pow(hot,17.);
    gl_FragColor=vec4(caseColor*(.38+.34*n.y+.65*hot)+bright*vec3(2.7,1.62,.42),1.);
  }`;class $n{pool=Array.from({length:ze},()=>({node:new ge,velocity:new M,spin:0,age:0,life:0,floor:0,slug:!1,bounces:0}));cases;color=new st;last=-1;next=0;constructor(t){const e=[[0,-.5],[.221,-.5],[.24,-.477],[.24,-.414],[.201,-.414],[.209,.5],[.172,.5],[.165,.22],[0,.219]].map(([i,o])=>new wt(i,o)),s=new li(e,12);this.cases=new ct(s,new T({vertexShader:lo,fragmentShader:ho}),ze),this.cases.setColorAt(0,this.color.setRGB(1,0,0)),this.cases.instanceMatrix.setUsage(xt),this.cases.name="EjectedShells",this.cases.frustumCulled=!1,this.cases.visible=!1,this.cases.count=0,this.cases.raycast=()=>{},t.add(this.cases)}update(t,e,s,i){const o=t.lastAttack,c=o?.weapon==="shotgun",a=c?.183:.018;if(o&&o.weapon!=="melee"&&this.last!==t.shots&&o.elapsed>=a&&o.elapsed<a+.2&&i>0){this.last=t.shots;const r=this.pool[this.next];this.next=(this.next+1)%ze;const l=Math.sin(t.shots*4.31)*.5+.5,{node:h}=r;h.position.set(-.028,c?.084:.069,c?.224:.071).applyQuaternion(e.quaternion).add(e.position),h.rotation.set(0,l*Math.PI,1.45,"YXZ"),r.velocity.set(-1.36-l*.63,2.08+l*.35,-.47+l*.42).applyQuaternion(e.quaternion),r.spin=(c?18:26)+l*4,r.age=0,r.life=4.1,r.slug=c,r.bounces=0,r.floor=s+(c?.014:.009)}let n=0;for(const r of this.pool){if(r.life<=0)continue;const{node:l,velocity:h}=r;r.life-=i,r.age+=i;for(let p=i;p>1e-5&&r.bounces<3;){const d=Math.min(.0125,p);p-=d,l.position.addScaledVector(h,d),l.position.y-=4.905*d*d,h.y-=9.81*d,l.rotation.y+=r.spin*d*.62,l.rotation.z+=r.spin*d,l.position.y<r.floor&&(r.bounces++,l.position.y=r.floor,h.set(.52*h.x,-h.y*.27,.61*h.z),r.spin*=.46,l.rotation.z=Math.PI*.5)}l.scale.setScalar((r.slug?.074:.042)*Math.min(1,Math.max(0,r.life)*2.6)),l.updateMatrix(),this.cases.setMatrixAt(n,l.matrix),this.cases.setColorAt(n++,this.color.setRGB(Number(r.slug),0,0))}this.cases.count=n,this.cases.visible=n>0,n&&(this.cases.instanceMatrix.needsUpdate=!0,this.cases.instanceColor.needsUpdate=!0)}hide(){this.cases.visible=!1,this.last=-1;for(const t of this.pool)t.life=0}dispose(){this.cases.removeFromParent(),this.cases.geometry.dispose(),this.cases.material.dispose(),this.cases.dispose()}}const Zn=22.4,fe=Os(()=>({showing:!1,serial:0,paused:!1,ready:!1,time:0,error:!1}));function Yn(){fe.setState(u=>({showing:!0,serial:u.serial+1,ready:!1,time:0,paused:!1,error:!1}))}function Jn(u=!1){fe.setState({showing:!1,paused:!1,error:u,ready:!1,time:0})}function Qn(){const u=fe.getState();u.showing&&u.ready&&fe.setState({paused:!u.paused})}function tr(u){const t=u.journey,e=u.street,s=Ls(u).map(i=>$e[i].name);return[[1.05,4.57,"北岸救援 06","六十号楼，收到请回答。"],[4.89,9.01,"我",t.beacon==="rescue"?"看见了。你们是跟着灯塔来的。":t.beacon==="cargo"?"港口那艘货船送来的补给，刚好撑到了今天。":"我在楼顶。十二天了，终于听清了。"],[9.56,13.49,"北岸救援 06",t.metroPass?"余晖站还在发车。最后一批人已经上车了。":"街口已经打通。你守住的那扇门，可以打开了。"],[13.98,17.64,"我",s.length?s.join("、")+(s.length>1?"都":"")+"到了。六十号一共"+["一","两","三","四"][s.length]+"人。":e.notes?.length?"对面亮灯的几户人家，我都写在这本日志里了。":e.helped?"还有街坊在等。名单我带着。":"我把钥匙压在了花盆底下。"],[18.11,21.79,"北岸救援 06",e.ginger?.visits?"带上六十。我们一起回家。":s.length?"收到。人都齐了，跟着引导灯走。":e.notes?.length?"名单收到。接完这栋，下一趟就去对面。":"收到。现在，换我们守着了。"]]}const Jt=(u,t,e)=>Math.min(1,Math.max(0,(u-t)/(e-t)));function Z(u,t,e){const s=Jt(u,t,e);return s*s*(3-2*s)}function uo(u){const t=1-Jt(u,0,14.8),e=Z(u,12.28,15.54),s=1-Z(u,1,13.65),i=1-Jt(u,0,13.89),o=(1-e)*Math.sin(2.26*u),c=.014+t**1.66*12.43+(1-e)*(1.33+.108*Math.cos(2.23*u));return{x:.83+t*t*12.84+1.94*Math.sin(s*Math.PI)+.09*o,y:c,z:-.274-34.64*i**1.66,yaw:-.186-.411*Math.sin(s*2.371),pitch:(1-e)*(.093*s-.094*Math.sin(s*4.1)+.014*Math.cos(u*1.46)),bank:(1-e)*(.162*Math.sin(s*5.76)+.021*o),slide:Z(u,15.59,16.807),wake:Z(u,6.5,14.1)*(1-.61*Z(u,17,21.3)),rotor:u*28.32-1.5*Math.max(0,u-17)**1.32}}function ce(u){const t=Math.max(0,u-16.84),e=Jt(t,0,.4),s=Jt(t,5.01,5.41),i=.2*e*e+Math.max(0,Math.min(4.61,t-.4))+.4*(s-.5*s*s);return{pace:e-s,distance:i*1.167}}const po={tang:[-9.19,-.735,.381,.982,-.056],wen:[-9.428,1.614,.644,.948,-.061],feng:[-10.139,-1.441,.89,.949,.021]};function fo(u,t){const[e,s,i,o,c]=po[u],{distance:a,pace:n}=ce(t-i),r=a*o;return{x:e+r,z:s+r*c,yaw:Math.PI/2-c+(.584+.033*Math.sin(t))*(1-Z(t+i,0,13.4)),pace:n,distance:r}}const Ds="survival-log.presentation.v1",mo={quality:"balanced",shake:!0,brightness:100,hints:!0};function vo(){try{const u=JSON.parse(localStorage.getItem(Ds)??"{}");return{quality:["fast","detail","balanced"].includes(u.quality)?u.quality:"balanced",brightness:Number.isFinite(u.brightness)?Math.min(135,Math.max(75,u.brightness)):100,shake:typeof u.shake=="boolean"?u.shake:!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,hints:u.hints!==!1}}catch{return mo}}const H=Os(()=>vo());function er(u){H.setState(u);try{localStorage.setItem(Ds,JSON.stringify(H.getState()))}catch{}}function sr(u,t,e,s){const i=Math.max(1,t*e);return u==="detail"?Math.min(1.6,Math.sqrt(43e5/i)):u==="fast"?Math.min(.87,Math.sqrt(116e4/i)):s}const go=`
  varying vec3 ray;
  void main(){
    ray = position;
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
    gl_Position = clip.xyww;
  }
`,Ye=`
  float cityRand(vec2 p) {
    vec3 v = fract(p.xyx*vec3(.1251,.1893,.1337));
    v += dot(v,v.zxy + 21.21);
    return fract((v.x+v.y)*v.z);
  }
  float cityNoise(vec2 p){
    vec2 g=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(cityRand(g),cityRand(g+vec2(1,0)),f.x),
               mix(cityRand(g+vec2(0,1)),cityRand(g+1.),f.x),f.y);
  }
`,yo=`
  varying vec3 ray;
  uniform vec3 uFog;
  uniform vec3 uAir;
  uniform vec3 uSun;
  uniform vec3 uKey;
  uniform vec3 uParams;
  uniform float uPolar;
  ${Ye}
  float cloud(vec2 p){
    mat2 rot=mat2(1.72,1.13,-1.13,1.72);
    float c=0.;
    c+=.49*cityNoise(p);p=rot*p;
    c+=.26*cityNoise(p);p=rot*p;
    c+=.125*cityNoise(p);p=rot*p;
    c+=.069*cityNoise(p);p=rot*p;
    c+=.043*cityNoise(p);
    return c;
  }
  void main(){
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    float facing=clamp(dot(d,uSun),0.,1.);
    float wet=uParams.x;
    float t=uParams.y;
    float night=uParams.z;
    float band=smoothstep(-.026,.42,y);
    float evening=1.-smoothstep(.08,.60,uSun.y);
    vec3 zenith=mix(uAir*vec3(.36,.58,.93)+vec3(.003,.006,.019),uAir*.62,wet);
    zenith=mix(zenith,vec3(.004,.011,.029),night*.78);
    vec3 horizon=mix(uFog*1.22,uAir*1.25,.24);
    vec3 base=mix(horizon,zenith,sqrt(band));
    vec3 halo=uKey*(.26+.95*evening)*(1.-wet)*mix(1.,.28,night);
    base+=halo*(pow(facing,4.)*.37+pow(facing,28.)*.69+pow(facing,190.)*1.61);
    vec2 drift=vec2(.009,-.005)*t;
    vec2 plane=d.xz/(.094+y);
    vec2 coords=plane*vec2(1.64,1.11)+drift;
    float n=cloud(coords*.61);
    float high=cloud(coords*1.74+drift);
    float layer=smoothstep(.361-wet*.22,.76-wet*.11,.78*n+.22*high);
    float shadow=cloud(coords*.61+normalize(uSun.xz+vec2(.001))*.171);
    vec3 vapor=mix(horizon,zenith,.41)*mix(1.43,.67,wet);
    vapor*=.45+.77*(1.-smoothstep(.37,.81,n))+.14*high;
    vapor+=halo*max(0.,n-shadow)*3.8*(.61+pow(facing,4.));
    float shine=(1.-layer*.91)*(1.-.92*wet);
    float disc=1.-smoothstep(.018,.022,distance(d,uSun));
    vec3 sky=mix(base,vapor,layer*.93);
    sky+=uKey*(disc*6.8+1.3*pow(facing,1000.))*shine;
    if(night>.1) {
      vec2 p=d.xz/(.84+y)*372.;
      float star=smoothstep(.985,1.,cityRand(floor(p)));
      star*=1.-smoothstep(.0,.29,length(fract(p)-.5));
      sky+=vec3(.74,.8,1.)*.72*star*shine*night;
      if(uPolar>.5) {
        // High-altitude curtain, anchored to the northern sky. Fold the
        // radial sheet back on itself and streak along the magnetic axis.
        float bearing=atan(d.x,-d.z);
        float driftA=.067*t;
        float fold=sin(3.1*bearing+driftA)+.43*sin(6.98*bearing-.611*driftA);
        float height=y-.379-.119*fold;
        float ribbon=smoothstep(-.018,.011,height)*exp(-max(0.,height)*8.14);
        float ribbons=cityNoise(vec2(bearing*87.+height*4.,t*.071))*.419+
                      cityNoise(vec2(bearing*17.-fold*.91,t*.12))*.624;
        float tail=smoothstep(.31,.89,dot(d,normalize(vec3(-.36,.62,-1.))));
        vec3 spectral=mix(vec3(.036,.629,.463),vec3(.346,.188,.592),smoothstep(-.01,.216,height));
        sky+=spectral*(.28+.71*ribbons)*ribbon*tail*night*shine;
      }
    }
    gl_FragColor = vec4(mix(uFog, sky, smoothstep(-.025,.096,y)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class wo{constructor(t,e,s){this.sun=s;const i={uFog:{value:t},uAir:{value:e},uKey:{value:s.color},uSun:{value:this.direction},uParams:{value:this.parameters},uPolar:this.polar};this.mesh=new P(new Yt(2,2,2),new T({uniforms:i,vertexShader:go,fragmentShader:yo,side:ye,depthWrite:!1})),this.mesh.name="CoastalSky",this.mesh.raycast=()=>{},this.mesh.frustumCulled=!1,this.mesh.renderOrder=901,this.mesh.visible=!1}direction=new M;parameters=new M;polar=new S(0);mesh;update(t,e,s,i,o=!1){this.polar.value=Number(o),this.mesh.visible=!t,this.parameters.set(e,s,i),this.direction.subVectors(this.sun.position,this.sun.target.position).normalize()}dispose(){this.mesh.removeFromParent(),this.mesh.material.dispose(),this.mesh.geometry.dispose()}}const xo="/jiangwan-twelve-nights/assets/harbour/pack.glb";class bo{pack=new _;guard=new _;cuff=new _;belt=new _;constructor(t,e){this.pack.name="Watch_Backpack",this.guard.name="Watch_Radio",this.cuff.name="Watch_Armband",this.belt.name="Watch_Belt";const s=[];e.traverse(i=>{i instanceof P&&s.push(i)});for(const i of s)i.castShadow=i.receiveShadow=!0,(i.name.startsWith("Pack")?this.pack:i.name.startsWith("Guard")?this.guard:i.name.startsWith("Cuff")?this.cuff:this.belt).add(i);t.getObjectByName("mixamorigSpine2")?.add(this.pack,this.guard),t.getObjectByName("mixamorigRightArm")?.add(this.cuff),t.getObjectByName("mixamorigHips")?.add(this.belt)}wear(t,e=!1,s=!1){this.guard.visible=s&&!t&&!e,this.pack.visible=t&&!e,this.belt.visible=!e,this.cuff.visible=!e}}const Zt=M,Je=tt,qt=u=>u.getWorldPosition(new Zt),_t=u=>u.getWorldQuaternion(new Je),Ut=(u,t=0,e=0)=>new Je().setFromEuler(new we(u,t,e,"YXZ"));function It(u,t){u.quaternion.copy(_t(u.parent).invert().multiply(t)),u.updateWorldMatrix(!1,!1)}function us(u,t,e){const s=qt(u),i=new Je().setFromUnitVectors(qt(t).sub(s).normalize(),e.clone().sub(s).normalize());It(u,i.multiply(_t(u)))}function Be(u,t,e,s,i){const o=qt(u),c=o.distanceTo(qt(t)),a=qt(t).distanceTo(qt(e)),n=s.clone().sub(o),r=C.clamp(n.length(),Math.abs(c-a)+.003,c+a-.002);n.normalize(),i.addScaledVector(n,-i.dot(n)).normalize();const l=(c*c+r*r-a*a)/(2*r),h=o.clone().addScaledVector(n,l).addScaledVector(i,Math.sqrt(Math.max(0,c*c-l*l)));us(u,t,h),us(t,e,o.addScaledVector(n,r))}function Mo(u,t){const e=m=>u.getObjectByName("mixamorig"+m);if(!e("Hips")||!e("LeftToeBase"))return[];const s=[-1,1],i=(m,y)=>e((m>0?"Left":"Right")+y),o=s.map(m=>_t(i(m,"Foot"))),c=s.map(m=>i(m,"ToeBase").quaternion.clone()),a=new Ve(u);a.clipAction(t).play(),a.setTime(.28);const n=[];u.traverse(m=>{m.isBone&&n.push(m)});const r=n.map(m=>m.quaternion.clone()),l=e("Hips"),h=_t(l),p=_t(e("Head")),d=l.parent.matrixWorld.clone().invert(),f=m=>{const y=m?32:24,w=m?.82:4.8,v=n.map(()=>[]),x=[],b=[];for(let k=0;k<=y;k++){n.forEach((N,dt)=>N.quaternion.copy(r[dt]));const A=k/y,F=A*Math.PI*2,R=Math.sin(F),W=Math.cos(F),G=m?.046*R:.014*R,K=m?.026*Math.sin(F*2)**2:.008*Math.sin(F*2),L=m?.41+.025*Math.cos(2*F):.31-.024*Math.cos(2*F);l.position.set(G,(m?.778:.706)+K,m?-.078:-.139).applyMatrix4(d),It(l,Ut(.068,m?-.08*W:-.094).multiply(h.clone()));const O=e("Spine");It(O,Ut(L,m?.14*W:.17+.05*R).multiply(_t(O)));const E=m?.049*R:.22*R-.076*Math.sin(2*F),J=e("Neck");It(J,Ut(-L*.65,E*.56).multiply(_t(J))),It(e("Head"),Ut(-.033,E).multiply(p.clone())),s.forEach((N,dt)=>{const Nt=(A+(N>0?0:.5))%1,ts=m&&Nt>.5?Math.sin((Nt-.5)*Math.PI*2)**2:0,oi=Nt<.5?1-Nt*4:-Math.cos((Nt-.5)*Math.PI*2),ai=m?oi*1.63*w*.25-.049:N*.223-.079,mt=ci=>i(N,ci),ni=new Zt(N*(m?.131:.174),.134+.119*ts,ai);Be(mt("UpLeg"),mt("Leg"),mt("Foot"),ni,new Zt(N*(m?.23:.39),0,1)),It(mt("Foot"),Ut(.17*ts-.02,N*.056).multiply(o[dt].clone())),mt("ToeBase").quaternion.copy(c[dt]);const be=m?-N*W:N,ri=new Zt(N*(.234-.02*be)+G,(m?.975:.859)+.086*be+K,(m?.212:.197)+.204*be);Be(mt("Arm"),mt("ForeArm"),mt("Hand"),ri,new Zt(N*.51,-1,-.91))}),x.push(w*A),b.push(...l.position.toArray()),n.forEach((N,dt)=>v[dt].push(...N.quaternion.toArray()))}const z=n.map((k,A)=>new hi(k.name+".quaternion",x,v[A]));return z.push(new ui(l.name+".position",x,b)),new di(m?"ScoutStep":"ScoutIdle",w,z).optimize()},g=[f(!1),f(!0)];return a.stopAllAction(),a.uncacheRoot(u),g}class Ns{constructor(t){this.parent=t,this.feet=["Left","Right"].map(e=>t.getObjectByName("mixamorig"+e+"Foot")),this.pad=new P(new ht(2.6,2.6),new T({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{left:{value:this.left},right:{value:this.right}},vertexShader:`varying vec2 at;
        void main(){
          at=vec2(position.x,-position.y);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`varying vec2 at;uniform vec3 left,right;
      float foot(vec3 p) {
        vec2 v=(at-p.xz-vec2(0.,.057))*vec2(10.,5.3);
        return exp(-dot(v,v))*(1.-smoothstep(.13,.37,p.y));
      }
      void main() {
        float base=.4*exp(-6.45*dot(at,at));
        float dark=base+.59*(foot(left)+foot(right));
        gl_FragColor=vec4(.004,.004,.006,clamp(dark,0.,.88));
      }`})),this.pad.name="SoleShade",this.pad.rotation.x=-Math.PI*.5,this.pad.position.y=.024,this.pad.renderOrder=1,t.add(this.pad)}left=new M;right=new M;inverse=new et;pad;feet;update(t=!0){if(this.pad.visible=t,!!t){this.parent.updateWorldMatrix(!0,!1),this.inverse.copy(this.parent.matrixWorld).invert();for(let e=0;e<2;e++){const s=e===0?this.left:this.right,i=this.feet[e];i?i.getWorldPosition(s).applyMatrix4(this.inverse):s.set(0,1,0)}}}}const So={workingboy:{count:5622,indices:[1176,1177,1184,2311,2329,2339,2340,2341,2345,3066,3812,3927,4594,5247,5326,5329,5342,5510,5511,5514,5518,5525,5529,5531,5551,5554,5557,5560,5561,5563,5582,5585,5588,5591,5614,5615,5618,5620]},zombie_ss01:{count:3096,indices:[107,178,180,183,185,378,386,389,452,518,596,598,601,602,638,649,652,654,656,759,760,1014,1142,1183,1188,1189,1195,1204,1267,1279,1281,1385,1454,1603,1604,1729,1742,1759,1770,1773,1781,2147,2148,2150,2153,2172,2180,2181,2205,2206,2207,2284,2465]},zombie_ss02:{count:3236,indices:[8,40,68,78,390,408,409,644,701,734,748,757,761,762,763,764,766,768,884,891,892,897,977,1160,1195,1372,1375,1935,1936,1939,1940,1962,1965,2017,2101,2102,2104,2105,2117,2120,2122,2123,2219,2221,2224,2292,2558,2560,2689,2713,2981,2992]},zombie_ss03:{count:3276,indices:[5,21,57,130,131,146,147,167,198,200,247,269,469,550,552,581,616,617,619,658,749,791,1039,1047,1061,1064,1065,1067,1118,1136,1153,1162,1553,1614,2197,2252,2278,2279,2293,3077]},zombie_crawler:{count:3780,indices:[15,24,25,41,132,139,140,143,220,250,283,359,388,390,391,392,393,401,496,684,685,686,707,743,745,820,863,877,944,945,950,1050,1228,2392,2535,2591,2648,2696,2736,2738,2840,2843,3004,3330,3333,3340,3677]},zombie_big:{count:25833,indices:[38,89,102,381,397,412,414,1302,1425,1663,1665,1683,1731,2057,2071,2151,2153,2156,2167,2340,2343,2353,2380,2386,2387,2391,2393,2394,2395,2397,2398,2408,2410,2412,2413,2451,2452,2453,2454,2455,2494,2495,2496,2498,5020,5354,5364,5409,5595,5601,5831,5835,5837,5911,5915,5926,6837,6883,6885,7351,10039,10040,10060,10146,10150,10155,10156,10162,10247,10248,10252,10334,10343,10344,10348,10352,10357,10391,10395,10400,10403,10404,10405,10418,10590,10593,12965,15456,15561,15564,15572,16959,16960,17128,17932,17936,17937,17978,18268,18718,19982,20089,20983,21104,21107,21108,21115,21811,23224,23235,23238,23244,23384,23391,23402,24384,24385,24738]},Zombie_Patrol_SS01:{count:23037,indices:[8875,8906,8908,8915,8916,8917,8929,12446,16797,16803,16804]},NPC1:{count:8510,indices:[45,53,58,66,71,89,94,348,382,386,392,393,404,405,409,411,412,413,414,415]},NPC3:{count:7561,indices:[88,90,92,94,97,98,102,103,105,112,125,137,138,143,144,147,148,151,152,157,579]},NPC5:{count:6744,indices:[73,150,170,172,178,184,185,186,273,274,287,291,295,300,301]},NPC9:{count:5970,indices:[73,74,77,78,85,96,245,248,249,250,266,267,268,269,270,274]}};class Us{constructor(t,e,s=[]){this.model=t,this.mesh=t.getObjectByProperty("isSkinnedMesh",!0);const i=e.split("/").pop()?.split(".")[0]??e,o=So[i],c=this.mesh?.geometry.attributes.position.count??0;this.indices=o?.count!==c?Array.from({length:c},(a,n)=>n):s.length?[...new Set([...o.indices,...s.filter(a=>a>=0&&a<c)])]:o.indices}mesh;indices;point=new M;update(t=0){const e=this.mesh;if(!e||!this.indices.length)return;const s=this.model.parent;s?.updateWorldMatrix(!0,!1),this.model.updateMatrixWorld(!0);const i=this.point;let o=1/0;for(let n=0;n<this.indices.length;n++)e.getVertexPosition(this.indices[n],i).applyMatrix4(e.matrixWorld),i.y<o&&(o=i.y);const c=s?.matrixWorld.elements[13]??0,a=s?.matrixWorld.elements[5]??1;Number.isFinite(o)&&Math.abs(a)>1e-6&&(this.model.position.y+=t-(o-c)/a)}}const zo=[1366,1688,1728,1985,2074,6549,8469,8653,11737,11749,11750,12967,14095,14150,14151,14353,14439,16832,16834,16852,20033,20815,20832,20833,20842],ko=[5557,5614,5620];class Po{root=new _;mixer;clips=new Map;shade;get feet(){return this.shade}ground;current;previous;hp;flinch=0;constructor(t,e){const s=Es(t.scene);if(s.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1)}),this.root.add(s),this.shade=new Ns(this.root),e){const o=e==="workingboy"?ko:e==="Zombie_Patrol_SS01"?zo:void 0;this.ground=new Us(s,e,o)}this.mixer=new Ve(s);const i=e==="workingboy"&&t.animations.find(o=>o.name.endsWith("StandingIdle_05"));for(const o of i?[...t.animations,...Mo(s,i)]:t.animations){const c=o.name.replace(/^Armature_/,""),a=this.mixer.clipAction(o);c==="Zmobie_Die01"&&(a.setLoop(pi,1),a.clampWhenFinished=!0),this.clips.set(c,a)}}pose(t,e,s,i,o,c=1){const a=this.clips.get(t)??this.clips.values().next().value;a&&a!==this.current&&(this.previous?.stop(),this.previous=this.current,this.current=a,a.reset().setEffectiveWeight(1).play(),this.previous&&a.crossFadeFrom(this.previous,.18,!1)),a&&(a.timeScale=c),this.root.position.set(s,0,i);const n=this.root.rotation.y;this.root.rotation.y+=Li(o,n)*(e>0?1-Math.exp(-e*18):1),this.mixer.update(e),this.ground?.update(),this.shade.update(t!=="Zmobie_Die01")}exitPose(t,e,s,i,o,c,a){const n=this.clips.get("Standingldle1"),r=this.clips.get(t);!n||!r||(n.play().setEffectiveWeight(1-i),r.play().setEffectiveWeight(i),n.time=e%n.getClip().duration,r.time=s/1.246%1*r.getClip().duration,this.root.position.set(o,.019,c),this.root.rotation.y=a,this.mixer.update(0),this.ground?.update(),this.shade.update())}floorContact(t){this.shade.update(t)}patrol(t,e){if(this.root.visible=t.hp>0||t.deadTime<8,!!this.root.visible){if(this.hp!==void 0&&this.hp>t.hp&&(this.flinch=.28),this.hp=t.hp,t.hp<=0){const s=this.clips.get("Zmobie_Die01");s&&s!==this.current&&t.deadTime>.2&&(this.pose("Zmobie_Die01",0,t.pos.x,t.pos.z,t.heading),s.time=Math.min(s.getClip().duration,t.deadTime)),this.pose("Zmobie_Die01",e,t.pos.x,t.pos.z,t.heading);return}this.flinch=Math.max(0,this.flinch-e),this.pose(this.flinch>0?"Zombie_HitReaction01":"zombie_Walking",e,t.pos.x,t.pos.z,t.heading,this.flinch>0?1.6:t.seeing?.28:t.wait>0?.18:1)}}dispose(){this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.mixer.getRoot())}}class ir{constructor(t=1){this.steps=t;const e=new V;this.points=new Et(new Float32Array((1+(this.count+1)*this.steps)*3),3).setUsage(xt);const s=[],i=this.count+1;for(let c=1;c<=this.count;c++){s.push(0,c,c+1);for(let a=1;a<this.steps;a++){const n=c+a*i;s.push(n-i,n,n+1,n-i,n+1,n+1-i)}}e.setIndex(s),e.setAttribute("position",this.points);const o=new lt({transparent:!0,depthWrite:!1,side:B,toneMapped:!1});this.root=new P(e,o),this.root.frustumCulled=!1,this.root.renderOrder=3}root;points;count=62;sample={x:0,z:0};update(t,e){if(this.root.visible=t.hp>0,!this.root.visible)return;const{rayDistance:s,height:i}=Ri(e),o=this.root.material;o.color.setHex(t.seeing?16726048:16749907),o.opacity=t.seeing?.49:.23;const c=i(t.pos);this.root.position.set(t.pos.x,.052+c,t.pos.z);const a=Ii(t,e.sneaking,e.light);for(let n=0;n<=this.count;n++){const r=t.heading-os+2*os*n/this.count,l=s(t.pos,r,a,e.sneaking),h=l*Math.sin(r)/this.steps,p=l*Math.cos(r)/this.steps;for(let d=1;d<=this.steps;d++)this.sample.x=t.pos.x+h*d,this.sample.z=t.pos.z+p*d,this.points.setXYZ(n+1+(d-1)*(this.count+1),h*d,this.steps===1?0:i(this.sample)-c,p*d)}this.points.needsUpdate=!0}}function or(u,t){const e=new et,s=new tt,i=new M(0,1,0),o=new M,c=new M(1,1,1),a=[0,5,1,4,3,3,3,1],n=[.202,.739,1.301],r=t.map(()=>[]);function l(d,f,g,m,y,w=1){e.compose(o.set(f,g,m),s.setFromAxisAngle(i,y),c.setScalar(w)),r[d].push(e.clone())}for(const d of[0,1,2])for(const f of[-1,1]){const g=f===1?0:Math.PI,m=-15.4+d*5.24+f*.402;for(let y=0;y<7;y++){const w=-36+y;l(0,w,0,m,g);for(let v=0;v<3;v++){const x=v===0?y%3===0?7:2:[1,3,4,5,6][(d*2+v+Math.floor(y/2))%5],b=a[x];for(let z=0;z<b;z++){const k=w-.475+.95*(z+.5)/b;v===2&&(y*5+z*11+d*7)%13===0||(l(x,k,n[v],m+f*(b>1?.14:0),g,x===7?.88:1),b>1&&l(x,k,n[v],m-f*.12,g))}}}}r.forEach((d,f)=>{if(!f)return;const g=d.map((m,y)=>({at:m,priority:(y+3*f)*.61803398875%1}));d.splice(0,d.length,...g.sort((m,y)=>m.priority-y.priority).map(m=>m.at))});const h=[];t.forEach(({scene:d},f)=>{d.updateMatrixWorld(!0),d.traverse(g=>{const m=g;if(!m.isMesh)return;const y=r[f],w=new ct(m.geometry,m.material,y.length);w.castShadow=!0,w.receiveShadow=!0,w.name="Market · "+m.name,y.forEach((v,x)=>w.setMatrixAt(x,e.multiplyMatrices(v,m.matrixWorld))),w.computeBoundingSphere(),u.add(w),f!==0&&h.push({instance:w,capacity:y.length})})});let p=-1;return d=>{if(d!==p){p=d;for(const{instance:f,capacity:g}of h)f.count=Math.round(g*d)}}}function Hs(u,t){const e=new Set;u.traverse(s=>{const i=s;if(i.isMesh)for(const o of Array.isArray(i.material)?i.material:[i.material]){if(!(o instanceof ot)||e.has(o))continue;e.add(o);const c=o.onBeforeCompile,a=o.customProgramCacheKey();o.onBeforeCompile=(n,r)=>{c.call(o,n,r),n.uniforms.uShoulderCoverage=t,n.fragmentShader=`uniform float uShoulderCoverage;
`+n.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          if(uShoulderCoverage<.999){
            float mask=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));
            if(mask>uShoulderCoverage*smoothstep(.188,.398,1./gl_FragCoord.w))discard;
          }`)},o.customProgramCacheKey=()=>a+"-near"}})}function _o(u){const t=u.customProgramCacheKey(),e=u.onBeforeCompile;u.onBeforeCompile=(s,i)=>{e.call(u,s,i),s.vertexShader=`varying float vPortraitY;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vPortraitY=(modelMatrix*vec4(transformed,1.)).y;`),s.fragmentShader=`varying float vPortraitY;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float nearFill=(1.-smoothstep(2.65,7.5,length(vViewPosition)))*smoothstep(.35,1.48,vPortraitY);
      vec3 toEye=normalize(vViewPosition);
      float edge=1.-saturate(dot(normal,toEye));
      float keyLight=saturate(.32+.68*dot(normal,normalize(vec3(-.43,.27,.87))));
      float dimmer=1.-.74*smoothstep(.038,.41,dot(outgoingLight,vec3(.23,.65,.12)));
      outgoingLight+=nearFill*dimmer*(vec3(.337,.291,.246)*diffuseColor.rgb*keyLight+
        vec3(.039,.051,.057)*pow(edge,3.5)*saturate(.71+normal.y*.5));
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>t+"-portrait"}class Co{constructor(t,e,s){this.id=t,this.actor=new Po(e,Rs(t)),this.root=this.actor.root,this.root.name="Neighbour_"+t,this.head=this.root.getObjectByName("mixamorigHead");const i=new Set;this.root.traverse(c=>{if(c instanceof fi)for(const a of Array.isArray(c.material)?c.material:[c.material])!(a instanceof ot)||i.has(a)||(i.add(a),_o(a))});const o=[];s.traverse(c=>{c instanceof P&&o.push(c)});for(const c of o){const a=c.name.startsWith("Head")?"Head":c.name.startsWith("Hips")?"Hips":"Spine2";c.castShadow=c.receiveShadow=!0,this.root.getObjectByName("mixamorig"+a)?.add(c)}Hs(this.root,this.fade)}actor;root;get feet(){return this.actor.feet}fade=new S(1);timer=0;head;rest=new tt;inclination=new tt;rotation=new we;posed=!1;nod=0;lean=0;playId=0;peaks="";pose(t,e,s,i,o,c){const a=so.dialogue.read(),n=a?.id===this.id&&!a.panel,r=this.head;r&&this.posed&&r.quaternion.copy(this.rest),this.posed=!1;const l=n&&(t==="Standingldle1"||t==="Standingldle5");if(this.actor.pose(l?"duihua":t,e,s,i,o,c),!r||!e)return;let h=0,p=0;if(n){a.serial!==this.playId&&(this.playId=a.serial,this.peaks=io(a.id,a.line)?.shape??"");const f=(performance.now()-a.started)/1e3,g=Math.floor(f*1e3/Math.max(1,a.duration)*this.peaks.length),m=(parseInt(this.peaks[g],16)||0)/15;h=.059*m+.022*Math.sin(Math.min(1,f/.536)*Math.PI),p=Math.sin(1.85*f)*.043*(.45+m)}const d=1-Math.exp(-11*e);this.nod+=(h-this.nod)*d,this.lean+=(p-this.lean)*d,!(this.nod<2e-4&&Math.abs(this.lean)<2e-4)&&(this.rest.copy(r.quaternion),this.inclination.setFromEuler(this.rotation.set(this.nod,this.lean*.6,this.lean)),r.quaternion.multiply(this.inclination),this.posed=!0)}field(t,e){const s=t.escort;if(this.root.visible=!!s,!s)return;this.timer+=e;const i=!t.sneaking||Math.hypot(t.pos.x-s.pos.x,t.pos.z-s.pos.z)>3.54,o=s.frozen?"GroundPickup":s.moving?i?"Joggin":$e[this.id].walk:s.mode==="shelter"&&this.timer%12<3?"duihua":s.seen?"Standingldle5":"Standingldle1";this.pose(o,e,s.pos.x,s.pos.z,s.heading,s.frozen?.46:s.moving?i?1.07:1.36:.86)}frame(t,e){const s=t.position.x-this.root.position.x,i=t.position.z-this.root.position.z;this.fade.value=e&&t.position.y<2.3?C.smoothstep(Math.hypot(s,i),.25,.68):1}dispose(){this.actor.dispose()}}function ar(){const t=new Uint8Array(65536);for(let s=0;s<16384;s++){const i=(s%128+.5)/128*2-1,o=(Math.floor(s/128)+.5)/128*2-1,c=Math.hypot(i,o),a=Math.atan2(o,i),n=1-C.smoothstep(c,.51,.992),r=.24+.595*Math.exp(-5.57*c*c)+.186*Math.exp(-160*(c-.41)**2)+.065*Math.exp(-460*(c-.69)**2)+.026*Math.cos(20*a)*c,l=Math.min(1,n*r);t.set([l*255,l*(242+12*n),l*(216+32*n),255],s*4)}const e=new Ot(t,128,128);return e.magFilter=e.minFilter=At,e.needsUpdate=!0,e}class nr{emitter;cone;lamp;axis=new M;up=new M(0,-1,0);point=new M;scatter=new S(0);constructor(t,e){const s=new _,i=e.getObjectByName("Watch_Backpack"),o=new ot({color:2106661,metalness:.4,roughness:.57}),c=new P(new Yt(.066,.075,.048),o),a=new P(new jt(.037,.033,.055,14),o);a.rotation.x=Math.PI*.5,a.position.z=.034,this.emitter=new P(new _s(.029,20),new lt),this.emitter.position.z=.062,s.add(c,a,this.emitter),s.position.set(-.122,.076,.166),s.rotation.x=.11,i?.add(s),this.lamp=new at(new nt({map:new ft().load("/jiangwan-twelve-nights/assets/combat/vfx/glow.png"),color:16768422,depthWrite:!1,blending:I,transparent:!0,opacity:.76})),this.lamp.scale.setScalar(.572),this.lamp.position.z=.078,s.add(this.lamp);const n=new jt(.018,.424,1,24,1,!0);n.translate(0,-.5,0),this.cone=new P(n,new T({transparent:!0,depthWrite:!1,side:ye,blending:I,uniforms:{strength:this.scatter},vertexShader:`
        varying float fade;
        varying float face;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.);
          face=abs(dot(normalize(normalMatrix*normal),normalize(mv.xyz)));
          fade=uv.y*uv.y;
          gl_Position=projectionMatrix*mv;
        }`,fragmentShader:`
        varying float fade;
        varying float face;
        uniform float strength;
        void main(){
          gl_FragColor=vec4(1.,.865,.592,strength*fade*pow(face,.61));
        }`})),this.cone.name="Dust in the flashlight",this.cone.renderOrder=2,this.cone.frustumCulled=!1,t.add(this.cone)}aperture(t,e,s){this.scatter.value=s,this.cone.visible=s>.001&&H.getState().quality!=="fast",this.cone.visible&&(this.axis.subVectors(t.target.position,t.position).normalize(),this.cone.position.copy(t.position),this.cone.scale.setScalar(e),this.cone.quaternion.setFromUnitVectors(this.up,this.axis))}update(t,e,s,i,o){const c=!t.drone&&t.light&&!t.arrival&&!t.boarding&&!t.gliding;if(this.lamp.visible=this.cone.visible=!!c,this.emitter.material.color.setScalar(c?4:.16),i.intensity=c?78:0,!c)return;const a=s.rotation.y;this.emitter.getWorldPosition(this.point);const n=Math.sin(a),r=Math.cos(a),l=e.height(t.pos);(t.searching||this.point.y<l+.61)&&this.point.set(t.pos.x+n*.44,l+1.092,t.pos.z+r*.44),i.position.set(this.point.x+n*.062,this.point.y,this.point.z+r*.062),i.target.position.set(t.pos.x+n*4.5,l,t.pos.z+r*4.5),i.target.position.y=e.height(i.target.position);const h=e.rayDistance({x:this.point.x,z:this.point.z},a,6.3);this.aperture(i,Math.max(.124,h),.061+(1-o)*.046)}}const Ao={home:"p.z < -4. && p.z > -21. && p.x > -14. && p.x < 12. ? 3.65 : 0.",open:"0.",plaza:"p.z < 9.36 ? 13. : (p.z < 12.29 && p.x > -14.82 && p.x < -4.21 ? 3.79 : 0.)",street:"p.z < 6.93 ? 13. : (abs(p.x+51.152)<10.359 && abs(p.z-13.446)<3.116 ? 5.18 : 0.)",bazaar:"abs(abs(p.x)-5.853)<1.68 && (abs(p.z+6.021)<2.10 || abs(p.z+.476)<2.10 || abs(p.z-5.047)<2.10) ? 3.29 : (abs(p.x)<5.32 && abs(p.z-8.946)<1.41 ? 5.856 : 0.)",yard:"p.x > -23.05 ? 13. : 0."},Fo=`
  uniform float uTime, uWind, uPixels;
  uniform vec2 uCenter;
  varying float vAlpha;
  varying float vPhase;
  void main() {
    float seed = fract(position.z * 93.71 + position.x);
    float speed = 0.83 + seed * 0.33;
    float t = uTime * speed;
    vec3 p = position;
    float size;
    #ifdef RAIN
      p.y -= t * 18.;
      p.xz += vec2(uWind * speed * 1.7 + 3.7 * t, 2.6 * t);
      size = 0.30 + seed * 0.21;
    #else
      p.y -= t * 1.81;
      p.xz += vec2(t * .39 + uWind * speed * .48 + sin(t * 1.65) * .33, cos(t * 1.12) * .43);
      size = 0.066 + seed * .095;
    #endif
    p.y = mod(p.y, 13.);
    p.xz = uCenter + mod(p.xz - uCenter + 17., 34.) - 17.;
    vec4 mv = viewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(uPixels * size / max(-mv.z, .1), 3., 88.);
    // Cutaway walls do not mean the furniture is being rained on. Drops
    // crossing roof level fade instead of striking the indoor floor.
    float low = LOWEST_DROP;
    vAlpha = smoothstep(low, low + .9, p.y) * (1. - smoothstep(11., 13., p.y))
           * smoothstep(1.2, 5.5, -mv.z) * (0.56 + seed * .44);
    #ifdef HOME
      // A roof disappears for a top-down camera. Keep the volume outside,
      // fading only those particles whose projection would fall inside it.
      vec3 view=p-cameraPosition;
      float strength=smoothstep(2.8,8.,cameraPosition.y)*smoothstep(.12,.6,-view.y/max(.001,length(view)));
      vec2 floorRay=cameraPosition.xz+view.xz*cameraPosition.y/max(.01,-view.y);
      vec2 b=abs(floorRay-vec2(-.98,-12.52))-vec2(13.09,8.48);
      float inside=1.-smoothstep(-.22,.47,max(b.x,b.y));
      vAlpha*=1.-strength*inside*.98;
    #endif
    vPhase = t * .76;
  }
`,Wo=`
  uniform sampler2D uAtlas;
  varying float vAlpha;
  varying float vPhase;
  void main() {
    vec2 p = gl_PointCoord - .5;
    #ifdef RAIN
      vec2 uv = vec2(dot(p, vec2(.33, .944)), dot(p, vec2(-.944, .33)) * 3.95) + .5;
      float alpha = smoothstep(.09, .78, texture2D(uAtlas, uv).r) * .125 * (1. - uv.x * 0.7);
      gl_FragColor = vec4(.60, .78, 1., alpha * vAlpha);
    #else
      float c = cos(vPhase), s = sin(vPhase);
      vec2 uv = mat2(c, -s, s, c) * p + .5;
      float alpha = texture2D(uAtlas, uv).a;
      gl_FragColor = vec4(.82, .92, 1., min(.68, alpha) * vAlpha);
    #endif
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class ds{texture;points;constructor(t,e,s="home"){const i=e==="rain";this.texture=new ft().load(je+e+".png");const o=new Float32Array((i?4010:1950)*3);for(let n=0;n<o.length;n++)o[n]=Math.random()*(n%3===1?13:34);const c=new V;c.setAttribute("position",new Et(o,3));const a=new T({vertexShader:Fo.replace("LOWEST_DROP",Ao[s]),fragmentShader:Wo,defines:{...i?{RAIN:1}:{},...s==="home"?{HOME:1}:{}},uniforms:{uCenter:new S(new wt),uPixels:new S(900),uWind:new S(0),uTime:new S(0),uAtlas:new S(this.texture)},transparent:!0,depthWrite:!1,blending:i?I:Cs});this.points=new ut(c,a),this.points.name="Weather_"+e,this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=8,t.add(this.points)}update(t,e,s,i,o){if(this.points.visible=t,!t)return;const c=this.points.material.uniforms;c.uCenter.value.set(e.x+.8,e.z+3),c.uWind.value+=s*i,c.uTime.value+=i,c.uPixels.value=window.innerHeight*1.3*o}dispose(){this.points.removeFromParent(),this.points.geometry.dispose(),this.points.material.dispose(),this.texture.dispose()}}const To=[[2.69,-1.297,2.46,.594,0,"WarmTube"],[-4.098,5.828,2.306,.594,0,"WarmTube"]],Lo=[[-8,11.946,3.291,1.855,1.571,"ColdTube"],[1.66,11.946,3.291,1.855,1.571,"ColdTube"],[6.49,11.946,3.291,1.855,1.571,"ColdTube"],[16.15,11.946,3.291,1.855,1.571,"ColdTube"],[20.98,11.946,3.291,1.855,1.571,"ColdTube"],[-6.03,5.592,3.408,1.648,0,"ColdTube"],[-8.094,21.09,3.408,1.648,0,"ColdTube"],[8.913,22.13,3.408,1.648,0,"ColdTube"],[17.744,19.117,3.408,1.648,0,"ColdTube"],[20.811,5.001,3.408,1.648,0,"ColdTube"],[10.956,.237,3.408,1.648,0,"ColdTube"],[-5.432,-.461,3.408,1.648,0,"ColdTube"]],Ro=[[-10.992,11.377,3.333,1.062,1.571,"ColdTube"],[-5.236,11.377,3.333,1.062,1.571,"ColdTube"],[-8.872,6.779,3.739,1.82,1.571,"ColdTube"],[-14.632,2.171,3.739,1.82,1.571,"ColdTube"],[-8.711,-2.893,3.739,1.82,1.571,"ColdTube"],[4.821,-2.911,3.739,1.82,1.571,"ColdTube"],[-13.729,-11.043,3.739,1.82,1.571,"ColdTube"],[1.729,6.341,3.739,1.82,1.571,"ColdTube"],[-1.601,-13.194,3.739,1.82,1.571,"ColdTube"],[5.741,-16.691,3.739,1.82,1.571,"ColdTube"]],Io=[[-50.447,-10.711,4.41,3.31,0,"ColdTube"],[-50.447,-25.911,4.41,3.31,0,"ColdTube"],[-42.919,-4.259,4.41,3.31,0,"ColdTube"],[-42.919,-17.93,4.057,3.31,0,"ColdTube"],[-34.161,-10.711,4.41,3.31,0,"ColdTube"],[-34.161,-25.911,4.41,3.31,0,"ColdTube"],[-26.331,-4.259,4.41,3.31,0,"ColdTube"],[-26.331,-17.93,4.057,3.31,0,"ColdTube"],[-19.44,-10.711,4.41,3.31,0,"ColdTube"],[-19.44,-25.911,4.41,3.31,0,"ColdTube"]],qo=[[-21.125,-25.571,4.534,.794,0,"ColdTube"],[-21.125,-32.289,4.248,.794,0,"WarmTube"],[-21.125,-42.732,4.534,.794,0,"ColdTube"],[-15.36,-25.571,4.248,.794,0,"WarmTube"],[-15.36,-38.196,4.534,.794,0,"ColdTube"],[-15.36,-42.732,4.248,.794,0,"WarmTube"],[-9.009,-32.289,4.534,.794,0,"ColdTube"],[-9.009,-38.196,4.248,.794,0,"WarmTube"],[-2.517,-25.571,4.534,.794,0,"ColdTube"],[-2.517,-32.289,4.248,.794,0,"WarmTube"],[-2.517,-42.732,4.534,.794,0,"ColdTube"],[5.423,-25.571,4.248,.794,0,"WarmTube"],[5.423,-38.196,4.534,.794,0,"ColdTube"],[5.423,-42.732,4.248,.794,0,"WarmTube"]],jo=[[-62.159,1.729,4.4,2.844,1.571,"WarmTube"],[-62.159,-8.861,4.4,2.844,1.571,"WarmTube"],[-52.546,-8.861,4.4,2.844,1.571,"WarmTube"],[-42.732,-8.861,4.4,2.844,1.571,"WarmTube"],[-58.772,13.332,4.261,3.26,1.571,"WarmTube"],[-57.616,13.332,4.261,3.26,1.571,"WarmTube"],[-44.595,13.332,4.261,3.26,1.571,"WarmTube"],[-43.439,13.332,4.261,3.26,1.571,"WarmTube"]],Bo={residence:To,hospital:Lo,police:Ro,market:Io,warehouse:qo,fuel:jo};function Eo(u){return Bo[u].map(([t,e,s,i,o,c])=>({x:+t,z:+e,y:+s,w:+i,a:+o,color:new st(c==="WarmTube"?16757620:10940415)}))}function Oo(u,t){const{cols:e,rows:s,step:i,x0:o,z0:c}=u.grid,a=new Uint8Array(e*s*4);for(const{x:r,z:l,y:h,w:p,a:d,color:f}of t){const g=1.33+h*.864,m=g+p*.5,y=Math.max(0,Math.floor((r-m-o)/i)),w=Math.min(e-1,Math.ceil((r+m-o)/i)),v=Math.max(0,Math.floor((l-m-c)/i)),x=Math.min(s-1,Math.ceil((l+m-c)/i)),b=Math.sin(d),z=Math.cos(d),k=255*(.49+.21*Math.min(1.2,p))*(1.224-h*.075);for(let A=v;A<=x;A++)for(let F=y;F<=w;F++){const R=o+(F+.5)*i-r,W=c+(A+.5)*i-l,G=Math.max(0,Math.abs(R*z+W*b)-p*.421),K=W*z-R*b,L=(G*G+K*K)/(g*g);if(L>=1)continue;const O=k*Math.exp(-4.72*L)*(1-L*L),E=(A*e+F)*4;a[E]=Math.min(255,a[E]+Math.round(f.r*O)),a[E+1]=Math.min(255,a[E+1]+Math.round(f.g*O)),a[E+2]=Math.min(255,a[E+2]+Math.round(f.b*O)),a[E+3]=Math.min(255,a[E+3]+Math.round(O*Math.exp(-28*L)))}}const n=new Ot(a,e,s);return n.magFilter=n.minFilter=At,n.needsUpdate=!0,n}function Do(u,t){const e=[],s=[],i=[],o=[],c=[];for(const{x:l,z:h,y:p,w:d,color:f,a:g}of u){for(const[y,w]of[[0,0],[1,0],[0,1],[1,1]])e.push(l,p,h),s.push(y,w),i.push(d,g),o.push(f.r,f.g,f.b);const m=e.length/3-4;c.push(m,m+1,m+3,m,m+3,m+2)}const a=new V;a.setAttribute("position",new D(e,3)),a.setAttribute("uv",new D(s,2)),a.setAttribute("widthYaw",new D(i,2)),a.setAttribute("glow",new D(o,3)),a.setIndex(c);const n=new T({transparent:!0,blending:I,depthWrite:!1,side:B,forceSinglePass:!0,uniforms:{uSkyClock:t},vertexShader:`
      attribute vec2 widthYaw;
      attribute vec3 glow;
      varying vec3 lum;
      varying vec2 lampUV;
      varying float fade;
      void main(){
        vec2 delta=cameraPosition.xz-position.xz;
        float reach=length(delta);
        vec2 tangent=vec2(delta.y,-delta.x)/max(.0001,reach);
        float along=abs(dot(tangent,vec2(cos(widthYaw.y),sin(widthYaw.y))));
        float width=.62+widthYaw.x*along*.5+uv.y*1.281;
        vec3 p=position;
        p.xz+=tangent*(uv.x*2.-1.)*width;
        p.y+=.304-uv.y*position.y;
        p.xz+=delta/max(.01,reach)*.224;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        lampUV=vec2(uv.x*2.-1.,uv.y);
        lum=glow;
        fade=smoothstep(.581,1.7,reach)*(1.-smoothstep(11.,27.,reach));
      }`,fragmentShader:`
      uniform float uSkyClock;
      varying vec3 lum;
      varying vec2 lampUV;
      varying float fade;
      void main(){
        float t=lampUV.y;
        float d=lampUV.x;
        float fadeY=smoothstep(0.,.094,t)*(1.-smoothstep(.12,.942,t));
        float core=exp(-d*d*5.)*fadeY;
        float bloom=exp(-d*d*3.7-pow(abs(t-.092)*8.78,2.))*smoothstep(.0,.048,t);
        float dust=.975+.021*sin(uSkyClock*1.118+d*14.13-t*4.);
        gl_FragColor=vec4(lum,(.056*core+.301*bloom)*fade*dust);
      }`}),r=new P(a,n);return r.frustumCulled=!1,r.renderOrder=36,r.name="Light through dust",r}const No={residence:3.1,market:5.48,warehouse:6.12,hospital:3.55,fuel:6.79,police:4.166};class Uo{constructor(t,e,s){this.roof=t;const i=e.district;this.top=No[i];const o=Eo(i);this.field=Oo(e,o),t.traverse(c=>{c instanceof P&&(c.castShadow=!1,c.receiveShadow=!0,c.matrixAutoUpdate=!1)}),this.glow=Do(o,s),t.add(this.glow),t.visible=!1}field;top;glow;frame(t,e,s){const i=t.position;return this.roof.visible=e||i.y<this.top,this.glow.visible=s,!e&&i.z>7.16&&i.x<-36&&i.y>4.398&&(this.roof.visible=!1),this.roof.visible}dispose(){this.field.dispose()}}const q=16749368,Q=16726553,pt=6748397,Mt=8493311,Gs={market:{damp:.44,dust:12177624,casts:[[-18.79,-13.35,.235,q,2.87,.56,1.35],[-26.98,-14.12,.235,pt,3.3,.48,1.15],[-34.52,-2.45,.235,q,3.28,.66,1.43],[-45.11,-9.84,.25,pt,3.4,.54,1.24],[-21.27,-8.99,.83,Mt,2.4,.21],[-19.81,-17.33,1.19,Q,3.54,.28],[-40.42,-16.51,2.38,pt,4.5,.16],[-51.7,-17.3,.81,q,3.35,.32]],skylight:[-25.07,-11.64,7,3.3,.13]},hospital:{damp:.68,dust:11723236,casts:[[-7.55,10.49,.21,Q,2.22,.46,1.24],[-7.7,9.87,.77,pt,2.78,.19,.81],[12.4,-3.2,.21,Q,3.5,.52,1.32],[4.04,14.37,.21,Q,3.3,.38,1.21],[17.71,17.49,.21,Q,3.42,.45,1.16],[21.34,8.54,.24,Q,3.63,.47,1.52],[-1.64,13.57,2.7,pt,3.69,.28],[9.03,6.37,1.6,Mt,4.4,.23],[-5.87,2.45,1.4,pt,3.76,.37],[16.21,-2.1,.87,q,2.37,.28],[1.57,18.7,1.9,Mt,3.66,.23]],skylight:[-8.42,13.11,4.07,2.64,-.085]},police:{damp:.79,dust:10201303,casts:[[-7.563,10.817,.21,Q,1.79,.5,1.07],[-12.98,7.454,.2,Q,2.41,.56,1.07],[-2.681,-.451,.21,Q,2.94,.49,1.04],[-6.64,-8.97,.22,Q,2.43,.46,1.43],[-3.866,9.32,1.23,q,3.13,.38,1.09],[8.14,-3.67,1.72,q,3.85,.24],[-13.79,-16.44,1.34,Mt,4.55,.21],[-12.7,-5.71,1.41,pt,3.27,.22]]},residence:{damp:.03,dust:16767629,casts:[[3.079,-1.398,.802,q,2.43,.5,1.13],[3.06,-.098,.8,pt,1.07,.09,.56],[-2.02,-2.93,.186,q,1.6,.53,.64],[-3.72,3.84,1.06,q,2.81,.66,.84],[-5.46,-3.33,.19,q,2.03,.55,.77],[3.56,-3.88,.19,q,2.31,.45,.77],[3.95,6.79,2.32,pt,2.86,.18],[-7.08,7.64,1.16,Mt,2.47,.14]],skylight:[1.44,-2.43,2.86,4.16,.22]},fuel:{damp:.59,dust:16763257,casts:[[-65.339,13.457,.23,q,2.72,.63,1.03],[-55.877,15.261,.229,q,3.35,.53,1.44],[-50,6.422,1.17,q,3.52,.45,1.31],[-44.292,-9.764,.21,q,3.74,.54,1.57],[-57.88,13.32,1.15,Q,1.81,.23],[-61.11,-8.75,.91,Q,3.46,.27],[-44.42,15.63,1.13,q,2.46,.26]]},warehouse:{damp:.28,dust:16767917,casts:[[-22.97,-32.177,.21,q,2.35,.75,1.26],[-17.77,-30.141,.25,q,2.63,.59,1.27],[-10.611,-41.71,.226,q,3.26,.55,1.42],[6.948,-26.145,.21,q,3.74,.63,1.19],[-22.881,-32.347,1.67,Q,1.54,.31,.74],[-19.02,-35.842,2.12,q,2.79,.38],[-5.241,-25.44,1.33,Mt,3.94,.26],[-13.67,-35.21,1.25,Mt,4.53,.23]],skylight:[-19.817,-31.04,5.7,3.23,-.07]}};function Vs({grid:u},t){const{x0:e,z0:s,cols:i,rows:o,step:c,cells:a}=u,n=new Float32Array(i*o),r=new Uint8Array(i*o*4);for(let p=0;p<n.length;p++){const d=p%i,f=Math.floor(p/i),g=Number(a[f][d]);n[p]=g===4?4:g>1?0:g===1?.42:28,d>0&&(n[p]=Math.min(n[p],n[p-1]+1)),f>0&&(n[p]=Math.min(n[p],n[p-i]+1)),d>0&&f>0&&(n[p]=Math.min(n[p],n[p-i-1]+1.414)),d<i-1&&f>0&&(n[p]=Math.min(n[p],n[p-i+1]+1.414))}const l=t.map(([p,d,f,g,m,y])=>({x:p,z:d,h:f,tint:new st(g).multiplyScalar(y),spread:3.43/(m*m)}));for(let p=n.length-1;p>=0;p--){const d=p%i,f=Math.floor(p/i);d<i-1&&(n[p]=Math.min(n[p],n[p+1]+1)),f<o-1&&(n[p]=Math.min(n[p],n[p+i]+1)),d<i-1&&f<o-1&&(n[p]=Math.min(n[p],n[p+i+1]+1.414)),d>0&&f<o-1&&(n[p]=Math.min(n[p],n[p+i-1]+1.414));const g=e+c*(d+.5),m=s+c*(f+.5);let y=0,w=0,v=0;for(const x of l){const b=((g-x.x)**2+(m-x.z)**2)*x.spread;if(b>5.81)continue;const z=Math.exp(-b);y+=x.tint.r*z,w+=x.tint.g*z,v+=x.tint.b*z}r[p*4]=Math.min(255,Math.round(y*255)),r[p*4+1]=Math.min(255,Math.round(w*255)),r[p*4+2]=Math.min(255,Math.round(v*255)),r[p*4+3]=Math.round(255*Math.exp(-n[p]*.365))}const h=new Ot(r,i,o);return h.magFilter=h.minFilter=At,h.needsUpdate=!0,h}const Ho=`
  uniform sampler2D uBlock,uTubes,uContact;
  uniform vec3 uAtlas;
  uniform vec4 uGrid,uMoment,uPane;
  uniform vec3 uFinish,uRoof;
  varying vec3 vAir;
  float siteRand(vec2 p){
    vec3 v=fract(p.xyx*vec3(.1031,.11363,.1378));
    v+=dot(v,v.yxz+19.29);
    return fract((v.x+v.z)*v.y);
  }
  float siteNoise(vec2 p){
    vec2 uv=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(siteRand(uv),siteRand(uv+vec2(1.,0.)),f.x),
      mix(siteRand(uv+vec2(0.,1.)),siteRand(uv+1.),f.x),f.y);
  }
  float fieldFalloff(vec2 q,float k){return exp(-k*dot(q,q));}
`,Go=`
  vec2 place=vAir.xz;
  vec2 gridUv=(place-uGrid.xy)*uGrid.zw;
  vec4 illumination=texture2D(uBlock,clamp(gridUv,0.,1.));
  illumination*=step(0.,min(gridUv.x,gridUv.y))*step(max(gridUv.x,gridUv.y),1.);
  float tick=uMoment.x;
  float surface=(1.-smoothstep(.07,.42,vAir.y))*smoothstep(.44,.88,inverseTransformDirection(normal,viewMatrix).y);
  float grit=siteNoise(vAir.xz*4.29+vAir.y*7.)*.45+siteNoise(vAir.xz*21.8)*.55;
  float moss=siteNoise(place*.97)*.52+siteNoise(place*1.71)*.25+grit*.23;
  // Roof orientation is constant per district, independent of where the survivor stands.
  float outside=smoothstep(-.13,.42,dot(place,uRoof.xy)+uRoof.z);
  #ifdef FORECOURT
    vec2 canopy=abs(place-vec2(-51.152,13.446));
    outside*=smoothstep(-.31,.25,max(canopy.x-10.32,canopy.y-3.048));
  #endif
  float wet=(uFinish.x*.79+.45*uMoment.y*outside)*surface*smoothstep(.415,.642,moss+.092*illumination.a);
  float worn=clamp(1.+(grit-.5)*.28+(moss-.5)*.18,.72,1.21);
  diffuseColor.rgb*=mix(.975,worn*(1.-wet*.38),surface);
  roughnessFactor=mix(roughnessFactor,.126,clamp(wet*1.76,0.,.91));
  float snow=uMoment.z*outside*surface*smoothstep(.238,.762,moss-.14*illumination.a);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.661,.756),snow*.87);
`,Vo=`
  float floorShade=1.-smoothstep(.0,1.2,vAir.y);
  vec3 bounced=illumination.rgb*(.435+.62*wet)*(.54+.46*floorShade);
  float afterglow=1.-smoothstep(.0,1.64,vAir.y);
  vec3 wn=inverseTransformDirection(normal,viewMatrix);
  vec2 atlasUv=(place-uAtlas.xy)*uAtlas.z+.5;
  vec3 contact=texture2D(uContact,clamp(atlasUv,0.,1.)).rgb;
  float valid=step(0.,min(atlasUv.x,atlasUv.y))*step(max(atlasUv.x,atlasUv.y),1.);
  // The lower plane includes the shadow of the object under its own
  // footprint. Restrict it to the ground and taper it up the first riser.
  float footprint=valid*(1.-smoothstep(.034,.218,vAir.y))*smoothstep(.31,.76,wn.y);
  float bent=dot(contact,vec3(.321,.386,.293));
  float baked=.185+.815*pow(max(.0,bent),1.334);
  float shadow=(1.-illumination.a*floorShade*mix(.45,.44,surface))*mix(1.,baked,footprint);
  float flutter=.993+.007*sin(tick*7.64)-.136*smoothstep(.95,.993,sin(tick*1.741))*step(.24,sin(tick*37.));
  outgoingLight*=shadow*mix(1.,.91,surface);
  outgoingLight+=bounced*flutter*mix(.75,1.,surface)*mix(1.,baked,footprint*.88);
  // Keep the overhead practicals visible in floor bounce when the roof
  // is cut away. Relief and wet specular respond to the actual lamp rows.
  vec4 tubes=texture2D(uTubes,clamp(gridUv,0.,1.));
  tubes*=step(0.,min(gridUv.x,gridUv.y))*step(max(gridUv.x,gridUv.y),1.);
  float side=.49+.51*max(.0,wn.y);
  vec3 lit=tubes.rgb*flutter*(.104+.415*diffuseColor.rgb)*side;
  float corner=illumination.a*smoothstep(1.6,3.75,vAir.y);
  outgoingLight*=1.-.165*corner;
  outgoingLight+=lit*shadow*(1.+.582*wet)+tubes.a*tubes.rgb*wet*.172;
  if(uPane.z>0.) {
    vec2 uv=place-uPane.xy;
    uv=mat2(1.,uFinish.y,-uFinish.y,1.)*uv;
    uv/=uPane.zw;
    float frame=(1.-smoothstep(.426,.538,abs(uv.x)))*(1.-smoothstep(.41,.54,abs(uv.y)));
    vec2 bars=abs(fract((uv+.5)*vec2(4.,2.))-.5);
    float pane=frame*(1.-.82*smoothstep(.337,.488,max(bars.x,bars.y)))*surface;
    vec3 tint=mix(vec3(.28,.56,.74),vec3(1.,.631,.285),uFinish.z);
    outgoingLight+=tint*pane*uMoment.w*mix(.146,.426,uFinish.z)*(.67+wet*.49)*shadow;
  }
  outgoingLight+=wet*.051*vec3(.57,.78,1.)*smoothstep(.6,.87,grit);
  if(outside*uMoment.y>.1 && surface>.11){
    vec2 cell=place*2.15;
    vec2 nearDrop=floor(cell);
    float phase=siteRand(nearDrop+17.);
    float age=fract(tick*1.67+phase*11.3);
    float radius=length(fract(cell)-vec2(.32+.36*phase,.51));
    float ring=1.-smoothstep(.01,.041,abs(radius-age*.312));
    outgoingLight+=vec3(.036,.078,.106)*ring*wet*(1.-age)*step(.47,phase);
  }
  #ifdef PATROL_LIGHTS
    vec2 a=place-vec2(-9.34,12.28);
    vec2 b=place-vec2(-.19,12.9);
    float switcher=smoothstep(-.18,.18,sin(5.9*tick));
    vec3 blue=vec3(.021,.198,1.);
    vec3 red=vec3(.958,.021,.007);
    vec3 patrol=mix(red,blue,switcher)*fieldFalloff(a,.091)+mix(blue,red,switcher)*fieldFalloff(b,.119);
    float streak=pow(max(0.,cos(tick*4.7+atan(a.y,a.x)*2.)),4.);
    outgoingLight+=patrol*(.09+.345*wet+.116*streak)*afterglow;
  #endif
  #ifdef FORECOURT
    vec2 pump=place-vec2(-58.34,13.77);
    float oil=smoothstep(.41,.61,moss+.051)*fieldFalloff(pump,.161)*surface;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.23,.225,.162)+(.56+.49*cos(vec3(.0,2.,4.)+moss*24.))*.046,oil);
    vec2 road=vec2(place.x+.255*place.y,place.y);
    float track=(1.-smoothstep(.055,.149,abs(abs(mod(road.x+2.32,5.36)-2.68)-.736)))*smoothstep(11.,18.4,place.y);
    outgoingLight*=1.-.285*track*surface;
  #endif
`;function Ko(u,t,e,s,i,o){const{x0:c,z0:a,cols:n,rows:r,step:l}=t.grid,h=t.district,{damp:p,skylight:d}=Gs[h],f={uGrid:{value:new j(c,a,1/(n*l),1/(r*l))},uMoment:{value:s},uRoof:{value:h==="police"?new M(0,1,-9.36):h==="fuel"?new M(0,1,-6.93):h==="warehouse"?new M(-1,0,-23.05):new M(0,0,-1)},uBlock:{value:e},uTubes:{value:i.field},uContact:{value:o},uAtlas:{value:new M(c+n*l*.5,a+r*l*.5,1/(Math.max(n,r)*l))},uPane:{value:new j(...d?.slice(0,4)??[0,0,0,0])},uFinish:{value:new M(p,d?.[4]??0,h==="residence"?1:h==="warehouse"?.6:0)}},g=new Set;for(const m of[u,i.roof])m.traverse(y=>{if(y instanceof P)for(const w of Array.isArray(y.material)?y.material:[y.material]){if(!(w instanceof ot)||g.has(w))continue;g.add(w);const v=w.onBeforeCompile,x=w.customProgramCacheKey();h==="police"&&(w.defines.PATROL_LIGHTS=1),h==="fuel"&&(w.defines.FORECOURT=1),w.map&&(w.map.anisotropy=Math.max(w.map.anisotropy,4)),w.onBeforeCompile=(b,z)=>{v.call(w,b,z),Object.assign(b.uniforms,f),b.vertexShader=`varying vec3 vAir;
`+b.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vAir=cameraPosition+(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;`),b.fragmentShader=Ho+b.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Go).replace("#include <opaque_fragment>",Vo+`
#include <opaque_fragment>`)},w.customProgramCacheKey=()=>x+"-field-v4"}})}const ps={police:"plaza",warehouse:"yard",fuel:"street",harbour:"open",dam:"open",bazaar:"bazaar"};function Qe(u,t,e){const s=new Float32Array(1890);for(let a=0;a<s.length;a++)s[a]=Math.random()*17;const i=new V;i.setAttribute("position",new Et(s,3));const o=new T({depthWrite:!1,transparent:!0,blending:I,uniforms:{clock:u,player:new S(t),dust:new S(new st(e))},vertexShader:`
      varying float intensity;
      uniform float clock;
      uniform vec3 player;
      void main(){
        float seed=fract(position.y*151.);
        vec3 p=position;
        float t=clock*(.516+.41*seed)+p.x;
        p.xz+=vec2(clock*.23+sin(t)*.25,cos(t)*.33);
        p.xz=mod(p.xz-player.xz+8.5,17.)-8.5+player.xz;
        p.y=.083+mod(p.y+sin(t)*.137-clock*.09,3.24);
        vec4 mv=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((11.+18.*seed)/max(.12,-mv.z),1.,4.);
        intensity=smoothstep(.15,.81,p.y)*(1.-smoothstep(2.21,3.24,p.y))*(.148+.082*sin(t*2.4))*smoothstep(.1,1.,-mv.z);
      }`,fragmentShader:`
      varying float intensity;
      uniform vec3 dust;
      void main(){gl_FragColor=vec4(dust,intensity*(1.-smoothstep(.11,.494,length(gl_PointCoord-.5))));}
    `}),c=new ut(i,o);return c.frustumCulled=!1,c}class rr{constructor(t,e,s,i,o,c,a){this.player=i,this.atlas=a,this.key=s.district;const n=ps[this.key];if(n&&(this.rain=new ds(t,"rain",n),this.snow=new ds(t,"snow",n)),!o||!c||!a||this.key==="harbour"||this.key==="metro"||this.key==="dam"||this.key==="ridge"||this.key==="eastbank"||this.key==="bazaar")return;const r=Gs[this.key];this.field=Vs(s,r.casts);const l=this.ceiling=new Uo(c,s,this.time);t.add(c),Ko(e,s,this.field,this.moment,l,a),o.traverse(d=>{d instanceof P&&(d.receiveShadow=!0,d.castShadow=/Lamp|Ink|Steel|Charcoal|Black/.test(d.name),d.material instanceof ot&&(d.material.side=B))}),this.dust=Qe(this.time,i,r.dust),t.add(this.dust,o);const h=new ft().load("/jiangwan-twelve-nights/assets/combat/vfx/glow.png"),p=(d,f,g,m,y,w=0)=>{const v=new at(new nt({map:h,depthWrite:!1,blending:I,transparent:!0,color:m}));v.position.set(d,f,g),v.scale.setScalar(y),t.add(v),this.lamps.push({light:v,id:w})};for(const[d,f,g,m,,,y]of r.casts)y&&p(d,g,f,m,y);this.key==="police"&&(p(-9.62,2.216,12.32,3439359,2.14,1),p(-8.976,2.205,12.18,16723478,2.07,2),p(-.44,2.01,12.72,3439359,1.96,2),p(.087,2.01,12.766,16723478,1.98,1))}time=new S(0);moment=new j(0,0,0,1);lamps=[];field;ceiling;rain;snow;dust;key;update(t,e,s,i){const o=t.weather;this.time.value=e;const c=!!o?.isRaining,a=!c&&!!(o?.isSnowing||o?.isColdWave),n=t.time.hour>=19||t.time.hour<6,r=ps[this.key],l=r==="bazaar"||r==="open"||r==="plaza"&&this.player.z>9.36||r==="street"&&this.player.z>6.93||r==="yard"&&this.player.x<-23.05;return this.rain?.update(c,this.player,o?.windValue??0,s,i),this.snow?.update(a,this.player,o?.windValue??0,s,i),this.moment.set(e,c?1:0,a?1:0,n?.134:c?.43:a?.65:1),this.dust&&(this.dust.visible=H.getState().quality!=="fast"&&!(c&&l)),this.lamps.forEach(({light:h,id:p},d)=>{const f=Math.sin(5.9*e);h.material.opacity=p?1.88*Math.max(.034,f*(p===1?1:-1)):.68+.072*Math.sin(e*9.364+d*1.7)}),{exposure:(n?.59:1)*(c?.778:a?.89:1),outdoor:l}}dispose(){this.rain?.dispose(),this.snow?.dispose(),this.field?.dispose(),this.ceiling?.dispose(),this.atlas?.dispose()}}const cr="/jiangwan-twelve-nights/assets/harbour/convoy.glb",{cos:St,sin:zt,PI:te}=Math,Xo=[[-31,13.3,-50],[-40,10.2,-40],[-46,8.9,-37],[42,11.5,28]];function $o(u,t){const e=new P(new mi(138,48,24),new T({depthWrite:!1,side:ye,uniforms:{clock:u},vertexShader:`varying vec3 dir;
      void main() {
        dir=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w*.99998;
      }`,fragmentShader:t+`
      varying vec3 dir;
      uniform float clock;
      void main(){
        vec3 v=normalize(dir);
        vec3 sun=normalize(vec3(-.435,.155,-.82));
        float dotL=max(0.,dot(v,sun));
        float elevation=clamp(v.y,0.,1.);
        float haze=exp(-elevation*7.);
        vec3 blue=mix(vec3(.047,.126,.205),vec3(.006,.022,.063),pow(elevation,.63));
        vec3 horizon=vec3(.23,.36,.42);
        vec3 dusk=vec3(1.55,.643,.237);
        vec3 sky=mix(blue,horizon,haze);
        sky+=dusk*pow(dotL,8.)*.38;
        sky+=dusk*pow(dotL,48.)*.77;
        vec2 p=v.xz/(.06+max(.005,v.y))*.98;
        vec2 wind=vec2(clock*.006,-clock*.004);
        float a=roughSea(p*.59+wind)*.47+roughSea(p*1.56+wind*.81)*.27
               +roughSea(p*4.01-wind)*.166+roughSea(p*9.5-wind*2.)*.081;
        float cloud=smoothstep(.363,.676,a)*smoothstep(.012,.232,v.y);
        vec3 veil=mix(vec3(.075,.134,.192),vec3(.028,.052,.079),a);
        veil+=dusk*pow(dotL,11.)*pow(max(0.,1.28-a),4.)*.63;
        sky=mix(sky,veil,cloud);
        sky+=pow(dotL,184.)*dusk*.58*(1.-cloud);
        sky+=smoothstep(.99931,.99956,dotL)*vec3(8.,5.8,3.1)*(1.-cloud*.85);
        gl_FragColor=vec4(sky,1.);
      }`}));return e.renderOrder=-200,e.frustumCulled=!1,e}function Zo(){const u=new V,t=[0,0,.084,0,.059,-.36,.109,0,.03,0,0,.084,-.109,0,.03,0,.059,-.36];for(const s of[-1,1])t.push(0,0,-.073,s*.383,.134,.017,s*.028,0,.2,s*.382,.134,.017,s*.324,.126,.151,s*.028,0,.2,s*.382,.134,.017,s*.712,.1,.28,s*.324,.126,.151);u.setAttribute("position",new D(t,3));const e=new ct(u,new lt({color:3424068,side:B}),16);return e.frustumCulled=!1,e}class Yo{hull=new S(new j(0,0,0,0));ship=new _;bob=new _;cargo=new _;rescue=new _;blades=Xo.map(([t,e,s])=>{const i=new _;return i.position.set(t,e,s+.44),i});birds=Zo();pivot=new ge;lantern=new Y(16760700,6,8,1.4);spark;spray=[];target=new M;dockAt;cargoRun=!1;constructor(t,e,s,i,o,c){t.add(e,...this.blades,this.ship,$o(s,i),this.birds),this.ship.add(this.bob),this.bob.add(this.rescue,this.cargo,this.lantern);const a=[];e.traverse(r=>{r instanceof P&&a.push(r)});const n=new Set;for(const r of a){const l=r.name.match(/^Rotor(\d)/);if(l)r.material.side=B,this.blades[Number(l[1])].add(r);else if(r.name.startsWith("Coast")){const h=r.material;if(n.has(h))continue;if(n.add(h),/Dusk|Basalt|Shadow|Boiler|Port/.test(h.name)){const p=h.name==="Dusk"||h.name==="Basalt";h.onBeforeCompile=d=>{d.vertexShader=`varying vec3 ridge;
`+d.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 ridge=(modelMatrix*vec4(transformed,1.)).xyz;`),d.fragmentShader=i+`varying vec3 ridge;
`+d.fragmentShader.replace("#include <fog_fragment>",`
                #include <fog_fragment>
                float dist=length(cameraPosition-ridge);
                float earth=roughSea(ridge.xy*vec2(.19,.71)+ridge.z*.37)+roughSea(ridge.zy*.94)*.44;
                vec3 air=vec3(.12,.203,.255)+.34*vec3(.56,.22,.091)*pow(max(0.,dot(normalize(ridge-cameraPosition),normalize(vec3(-.435,.155,-.82)))),8.);
                float depth=exp(-max(0.,ridge.y)*.236);
                vec3 ridgeColor=gl_FragColor.rgb*(1.+(earth-.707)*${p?".53":".052"});
                gl_FragColor.rgb=mix(ridgeColor,air,clamp((.145+.33*depth)*smoothstep(7.,55.,dist)+.25*smoothstep(57.,114.,dist),0.,.8));`)},h.customProgramCacheKey=()=>p?"scree":"quayside"}}else r.castShadow=r.receiveShadow=!0,(r.name.startsWith("Rescue")?this.rescue:this.cargo).add(r)}this.spark=new at(new nt({map:o,color:16768417,transparent:!0,blending:I,depthWrite:!1,opacity:1.13})),this.bob.add(this.spark),this.spark.scale.setScalar(3.9);for(let r=0;r<12;r++){const l=new at(new nt({map:c,color:13757936,depthWrite:!1,transparent:!0,opacity:.23}));this.ship.add(l),this.spray.push(l)}}update(t,e){const s=t.expedition;this.blades.forEach((l,h)=>l.rotation.z=e*(.27+.023*h)+h*1.9);const i=this.pivot;for(let l=0;l<this.birds.count;l++){const h=e*.19+l*2.59,p=(l<9?-8:22)+zt(h)*(7+l*.53),d=(l<9?-20:-24)+St(h)*11,f=(l<9?8.7:12.2)+l*.16+zt(h*3.7)*1.5;i.position.set(p,f,d),i.scale.set(1,.91+Math.sin(e*6+l)*.78,1).multiplyScalar(.44+l%4*.13),i.rotation.set(St(h*2)*.16,h-te/2,zt(h*1.7)*.49,"YXZ"),i.updateMatrix(),this.birds.setMatrixAt(l,i.matrix)}this.birds.instanceMatrix.needsUpdate=!0;const o=t.journey.beacon;if(this.ship.visible=o==="rescue"||o==="cargo",!this.ship.visible){this.hull.value.z=0;return}const c=this.cargoRun=o==="cargo";this.cargo.visible=c,this.rescue.visible=!c,!s.arrival&&this.dockAt===void 0&&(this.dockAt=s.elapsed);const a=s.arrival?1:s.beacon?Math.exp(-.397*(s.elapsed-(this.dockAt??0))):0,n=6.21*a+2.47*(s.arrival??0),r=c?-2.16-n:12.79+n;this.ship.position.set(r,-1.009,c?-18.31-.2*n:-17.218-.149*n),this.ship.rotation.y=c?-.197:te+.148,this.bob.rotation.set(.034*zt(1.63*e),.011*St(.57*e),.027*St(1.04*e)),this.bob.position.y=.077*zt(e*1.26)+.029*St(e*2.66),this.hull.value.set(r,this.ship.position.z,c?8.37:5.39,a),this.spark.position.set(c?-3.62:.796,c?5.09:3.44,0),this.lantern.position.copy(this.spark.position).add(this.target.set(1.79,0,-.85)),this.spray.forEach((l,h)=>{const p=(h*.473+e*1.76)%1,d=(.26+p*.82)*(c?2.4:1.6);l.position.set((c?8.37:5.39)*(1-.65*p),.08+Math.sin(te*p)*.29,d*(h%2?1:-1)),l.scale.setScalar(.77+p*.97),l.material.opacity=.28*a*Math.sin(te*p)})}frame(t,e){const s=Is-e,i=t.position,o=this.target,{x:c,z:a}=this.ship.position,n=this.cargoRun;if(s<2.15){const r=.41-.22*s;i.set(10+zt(r)*9.62,10.86+s*.92,-8+St(r)*9.62),o.set(10,12.64,-8)}else if(s<5.67){const r=(s-2.15)/3.52,l=n?20.06:13.97,h=-.824+.71*r,p=n?-1:1;i.set(c+p*zt(h)*l,.94+r*1.36,a+p*St(h)*l),o.set(c+p*(-1.57+1.62*r),n?1.99:1.253,a)}else{const r=(s-5.67)/2.93;n?(i.set(-23.25+4.27*r,10.24+r*3.44,-57.6+2.36*r),o.set(-1.7+r*2,4.3-r*.71,-13.13)):(i.set(42.6-r*2.93,7.52+r*3.96,12.6-r*1.36),o.set(16.86-r*1.54,6.44-r*.36,-14.64))}t.aspect<1.61&&i.sub(o).multiplyScalar(Math.min(1.8,1.61/t.aspect)).add(o),t.lookAt(o)}}class Bt{constructor(t=-1.03){this.waterLevel=t}target;lens=new Ke;mask=new vi;clip=new j;corner=new j;direction=new M;up=new M(0,1,0);uniforms={tReflection:new S(null),uMirrorProjection:new S(new et),uMirror:new S(0)};render(t,e,s,i){const o=this.waterLevel,c=H.getState().quality,a=s.getWorldDirection(this.direction),n=-a.y;if(this.uniforms.uMirror.value=0,a.y<-.625||s.position.y>19||c==="fast")return;const r=c==="detail"?1024:672,l=Math.ceil(r/Math.max(.94,s.aspect));this.target||(this.target=new Rt(r,l,{type:t.extensions.has("EXT_color_buffer_float")?As:Fs})),this.target.setSize(r,l);const h=this.lens;h.position.copy(s.position),h.position.y=o*2-h.position.y,a.y*=-1,h.up.setFromMatrixColumn(s.matrixWorld,1),h.up.y*=-1,h.lookAt(a.add(h.position)),h.projectionMatrix.copy(s.projectionMatrix),h.updateMatrixWorld(),this.uniforms.uMirrorProjection.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse);const p=this.mask.set(this.up,-o+.069).applyMatrix4(h.matrixWorldInverse),d=this.clip.set(p.normal.x,p.normal.y,p.normal.z,p.constant),f=h.projectionMatrix.elements,g=this.corner.set((Math.sign(d.x)+f[8])/f[0],(Math.sign(d.y)+f[9])/f[5],-1,(1+f[10])/f[14]);d.multiplyScalar(2/d.dot(g)),f[2]=d.x,f[6]=d.y,f[10]=d.z+1,f[14]=d.w,h.projectionMatrixInverse.copy(h.projectionMatrix).invert();const m=t.getRenderTarget(),y=t.shadowMap.autoUpdate,w=i.visible;try{t.shadowMap.autoUpdate=!1,i.visible=!1,t.setRenderTarget(this.target),t.render(e,h)}finally{t.shadowMap.autoUpdate=y,i.visible=w,t.setRenderTarget(m)}this.uniforms.tReflection.value=this.target.texture,this.uniforms.uMirror.value=1-C.smoothstep(n,.46,.625)}dispose(){this.target?.dispose()}}const lr="/jiangwan-twelve-nights/assets/harbour/shops.glb",Jo=new Map(qi.map(u=>[u.id,u.stock.reduce((t,e)=>t+e.count,0)])),Qo=["supermarket","hardware","appliance","pharmacy_garden"],ta=[16761971,16747332,8309494,10020804],ea=new st(16772038),sa=`
varying vec3 vArcade;
uniform vec3 uShelfGlow;
uniform float uDaylight, uStrip;
float flea(vec2 p) {
  vec3 t=fract(p.xyx*vec3(.1168,.1369,.0973));
  t+=dot(t,t.yzx+19.19);
  return fract((t.x+t.y)*t.z);
}
float strip(float v) {
  return smoothstep(.018,.085,abs(fract(v)-.5));
}`,ia=`
  vec3 q=vArcade;
  // The projected shadows of the tilted glazing follow the 3D goods.
  vec2 pane=mat2(.908,-.419,.419,.908)*(q.xz+q.y*vec2(-.747,.338));
  float windowMask=strip((pane.y+.24)*.79)*strip(pane.x*.461);
  float v=1.-smoothstep(.19,2.98,abs(pane.y-5.695));
  windowMask *= v+.45*(1.-smoothstep(1.86,2.1,abs(pane.y-1.68)));
  float glass=uDaylight*windowMask;
  vec2 noiseAt=q.xz+q.y*vec2(.33,1.2);
  float fibre=flea(floor(noiseAt*382.));
  vec2 bay=vec2(max(0.,abs(q.x+33.)-3.485),max(0.,abs(mod(q.z+12.78,5.24)-2.62)-.799));
  float shade=exp(-dot(bay,bay)*8.);
  float under=1.-smoothstep(.02,.34,q.y);
  float fixture=(1.-smoothstep(.78,2.8,q.y))*exp(-6.*pow(abs(q.z+9.56),2.));
  float tube=uStrip*(.29*fixture+.051);
  outgoingLight*=1.-.83*under*shade;
  outgoingLight+=diffuseColor.rgb*(uShelfGlow*tube+vec3(1.95,1.53,.91)*glass);
  outgoingLight*=.962+.074*fibre;
`,oa=`
  if(uMirror>.01 && q.y<.05){
    vec4 r=uMirrorProjection*vec4(q,1.);
    vec2 coords=.5+.5*r.xy/r.w;
    vec2 v=vec2(.0031,.0042)*(.56+fibre);
    vec3 second=texture2D(tReflection,coords+v*.25).rgb*.28;
    second+=.18*(texture2D(tReflection,coords-v).rgb+
      texture2D(tReflection,coords+v).rgb+texture2D(tReflection,coords+vec2(v.x,-v.y)).rgb+
      texture2D(tReflection,coords-vec2(v.x,-v.y)).rgb);
    float f=pow(1.-abs(normalize(cameraPosition-q).y),2.);
    outgoingLight=mix(outgoingLight,second,uMirror*(.053+.29*f));
  }`;class hr{mirror=new Bt(.002);floor=new _;department=[];spill=[];lamps=[];tint=new st;time=new S(0);sun=new S(.42);light=new S(.85);dust;shelves=new Y(16764064,0,5.46,1.83);back=new Y(9098239,0,10.13,1.55);kind=-1;move=0;lastFill=1;constructor(t,e){t.add(e,this.shelves,this.back,this.floor),this.shelves.position.set(-30.18,2.37,-8.63),this.back.position.set(-36.29,2.46,-12.53);const s=[],i=new Set;t.updateWorldMatrix(!0,!0),t.traverse(o=>{if(!(o instanceof P)||!o.visible)return;const c=/^(Rack|Store)(\d)(?:B(\d))?/.exec(o.name);c&&this.department.push({object:o,store:+c[2],band:c[3]===void 0?-1:+c[3]});const a=o.name.startsWith("Market_Ground");a&&s.push(o);const n=o.name.startsWith("Spill");n&&this.spill.push(o);const r=o.name.startsWith("Market · "),l=c||o.name.startsWith("Gallery")||n;l&&(o.castShadow=!!c,o.receiveShadow=!0),/^(scene_)?Sign_|^scene_Object015/.test(o.name)&&(o.visible=!1);for(const h of Array.isArray(o.material)?o.material:[o.material])!(h instanceof ot)||i.has(h)||(i.add(h),l&&h.emissive.getHex()!==0&&this.lamps.push({mat:h,start:h.emissiveIntensity}),!(!l&&!r&&!a)&&(h.map&&(h.map.anisotropy=4),a&&(h.roughness=.54),r&&(h.metalness=Math.min(.16,h.metalness),h.roughness=C.clamp(h.roughness,.37,.64),/shelf/i.test(h.name)&&h.color.multiplyScalar(.69)),h.customProgramCacheKey=()=>a?"arcade.floor":"arcade.shelves",h.onBeforeCompile=p=>{Object.assign(p.uniforms,{uShelfGlow:{value:this.tint},uDaylight:this.sun,uStrip:this.light}),a&&Object.assign(p.uniforms,this.mirror.uniforms),p.vertexShader=`varying vec3 vArcade;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vArcade=cameraPosition+(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;`);const d=a?`uniform mat4 uMirrorProjection;uniform sampler2D tReflection;uniform float uMirror;
`:"";p.fragmentShader=sa+`
`+d+p.fragmentShader.replace("#include <opaque_fragment>",ia+(a?oa:"")+`
#include <opaque_fragment>`)}))});for(const o of s)this.floor.attach(o);this.dust=Qe(this.time,new M(-33,1.47,-9.7),16770483),t.add(this.dust)}update(t,e,s,i,o,c,a){const n=Math.max(0,Qo.indexOf(t)),r=e==="riot",l=e==="closed",h=e==="crowded",p=Object.values(s).reduce((f,g)=>f+g,0);(n!==this.kind||!o)&&(this.lastFill=C.clamp(p/(Jo.get(t)??1),0,1)*i),n!==this.kind&&(this.kind=n,this.tint.setHex(ta[n]),this.move=.48),this.move=Math.max(0,this.move-a);const d=l?.023:r?.27+.35*Math.pow(Math.abs(Math.sin(4*c)+.21*Math.sin(23*c)),3):h?.85:1;this.time.value=c,this.light.value=d,this.sun.value=l?.021:r?.16:h?.67:.465;for(const{object:f,store:g,band:m}of this.department)f.visible=g===n&&(m<0||m<Math.round(9*this.lastFill));for(const f of this.spill)f.visible=r||l;for(const{mat:f,start:g}of this.lamps){const m=f.name==="Courtyard"?l?.027:r?.22:.94:f.name==="Emergency"?r||l?1+Math.sin(c*6.4):.009:f.name==="Jade"?.73:d;f.emissiveIntensity=g*m}return this.shelves.color.copy(ea).lerp(this.tint,.39),this.shelves.intensity=2.14*d,this.back.intensity=18*d,n===0?this.lastFill:0}frame(t,e,s,i){const o=H.getState().shake,c=o?Math.sin(e*.18)*.18:0,a=o&&s?.023*Math.sin(e*8):0,n=o?this.move*this.move:0,r=o&&i?.047:0,l=[0,-.315,.29,-.19][this.kind]??0,h=C.clamp(t.aspect,1.2,2.37),p=C.clamp(1.66/h,1,1.19);t.position.set(-31.45+(3.54+l+c+n-r)*p,2.43+a+.19*l+n*.46,-8.89+(2.57-l-c*.6+n-r)*p),t.lookAt(-33.15,1.13,-9.02-.3*l+(.5*h-.86))}reflect(t,e,s){this.mirror.render(t,e,s,this.floor)}dispose(){this.mirror.dispose()}}const Ee=[[-14.42,9.79],[-8,7.52],[-5.51,3.36],[-5.52,-5.58],[2.36,-5.64],[7.23,-9.7],[-3.41,5.16],[7.44,4.69],[7.42,.33],[10,-5.6],[4.48,-8.1]];function aa({grid:u}){const{cols:t,rows:e,cells:s,step:i,x0:o,z0:c}=u,a=new Uint8Array(t*e*4);for(let r=0;r<e;r++)for(let l=0;l<t;l++){let h=100,p=100,d=0;const f=o+(l+.5)*i,g=c+(r+.5)*i;for(let y=-6;y<=6;y++)for(let w=-6;w<=6;w++){const v=s[r+y]?.[l+w],x=w*w+y*y;v&&v!=="4"&&(p=Math.min(p,x),v!=="0"&&(h=Math.min(h,x)))}for(const[y,w]of Ee)d+=Math.exp(-.23*((f-y)**2+(g-w)**2));const m=(l+r*t)*4;a[m]=Math.round(255*Math.exp(-.39*Math.sqrt(h))),a[m+1]=Math.round(255*Math.exp(-.47*Math.sqrt(p))),a[m+2]=Math.min(255,Math.round(240*d)),a[m+3]=255}const n=new Ot(a,t,e);return n.magFilter=n.minFilter=At,n.needsUpdate=!0,n}const Oe=`
  float hash21(vec2 p) {
    vec3 p3=fract(p.xyx*vec3(.1031,.11369,.13787));
    p3+=dot(p3,p3.yzx+19.19);
    return fract((p3.x+p3.y)*p3.z);
  }
  float roughSea(vec2 p) {
    vec2 a=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash21(a),hash21(a+vec2(1.,0.)),f.x),
               mix(hash21(a+vec2(0.,1.)),hash21(a+1.),f.x),f.y);
  }
`;function na(u,t,e,s){const i=new P(new ht(306,306,222,222),new T({uniforms:{uTime:u,uField:new S(t),...e.uniforms,uHull:s.hull},vertexShader:`
      uniform float uTime;
      varying vec3 vP;
      void main(){
        vP=(modelMatrix*vec4(position,1.)).xyz;
        vP.y+=.068*sin(dot(vP.xz,vec2(.81,1.42))+uTime*1.1)+.036*cos(vP.x*1.36-vP.z*1.63+uTime);
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
      }`,fragmentShader:Oe+`
      varying vec3 vP;
      uniform float uTime;
      uniform sampler2D uField,tReflection;
      uniform mat4 uMirrorProjection;
      uniform float uMirror;
      uniform vec4 uHull;
      void main() {
        vec2 p=vP.xz;
        vec2 uv=p/vec2(34.,26.)+.5;
        vec3 data=texture2D(uField,uv).rgb;
        float wave=roughSea(p*vec2(.92,3.6)+vec2(uTime*.15,uTime*.81))*.55
          +roughSea(p*vec2(2.4,9.1)+vec2(-uTime*.61,uTime*.92))*.28
          +roughSea(p*vec2(7.3,21.)+uTime*.68)*.17;
        vec2 ripples=vec2(roughSea(p*vec2(1.1,3.9)-uTime*.62),wave);
        vec3 n=normalize(vec3((ripples.x-.5)*.41,1.,(ripples.y-.5)*.72));
        vec3 r=reflect(normalize(vP-cameraPosition),n);
        float sky=smoothstep(.24,1.,r.y)*.64+.24*wave;
        vec3 sea=mix(vec3(.004,.022,.028),vec3(.045,.106,.133),sky);
        sea*=.72+.28*roughSea(p*.63+uTime*.2);
        if(uMirror>.0){
          vec4 mirror=uMirrorProjection*vec4(vP.x,-1.03,vP.z,1.);
          vec2 uv2=mirror.xy/mirror.w*.5+.5;
          vec2 normalShift=n.xz*vec2(.063,.19)*(.65+.68*wave);
          vec3 reflected=texture2D(tReflection,clamp(uv2+normalShift,.001,.999)).rgb;
          float fresnel=pow(clamp(1.-abs(r.y),0.,1.),2.);
          sea=mix(sea,reflected*vec3(.75,.88,.97),(.24+.65*fresnel)*uMirror);
        }
        float hot=max(0.,dot(r,normalize(vec3(-.435,.155,-.82))));
        sea+=vec3(1.,.48,.19)*(.22*pow(hot,88.)+1.91*pow(hot,651.));
        vec2 tower=p-vec2(10.,-8.);
        sea+=vec3(.3,.13,.04)*smoothstep(.58,.91,wave)*exp(-dot(tower,tower)*.012);
        float spec=max(0.,dot(r,normalize(vec3(-.12,.65,-.73))));
        sea+=pow(spec,74.)*vec3(.18,.31,.37)+pow(spec,310.)*vec3(.69,.83,.97);
        sea+=vec3(1.,.37,.09)*data.b*pow(smoothstep(.08,.8,wave),4.)*1.72;
        float edge=step(0.,min(uv.x,uv.y))*step(max(uv.x,uv.y),1.)*data.g;
        float foam=smoothstep(.52,.84,wave+edge*.29)*edge;
        sea=mix(sea,vec3(.31,.49,.49),foam);
        if(uHull.z>0.) {
          vec2 toBoat=p-uHull.xy;
          vec2 bowDir=uHull.z>7.?vec2(.981,.196):vec2(-.989,.1475);
          vec2 local=vec2(dot(toBoat,bowDir),dot(toBoat,vec2(-bowDir.y,bowDir.x)));
          float behind=uHull.z-local.x;
          float width=uHull.z*.299;
          float bow=smoothstep(0.,4.,behind)*width;
          float scale=smoothstep(.0,1.4,behind)*(1.-smoothstep(9.,26.,behind));
          float a=abs(local.y)+(wave-.5)*1.86;
          float v=sin(3.*behind+wave*6.-uTime*4.)*.3;
          float flank=exp(-abs(a-(bow+behind*.207+v))*1.39);
          float streak=exp(-abs(a-bow)*1.48);
          float stern=smoothstep(2.*uHull.z-1.,2.*uHull.z+3.,behind)*(1.-smoothstep(.4,width+.7,a));
          float wake=(.74*flank+streak+stern)*scale*uHull.w;
          float shade=exp(-max(0.,abs(local.y)-width)-max(0.,abs(local.x)-uHull.z));
          sea*=1.-shade*.57;
          sea=mix(sea,vec3(.54,.79,.81),clamp(wake*smoothstep(.27,.72,wave),0.,.81));
        }
        float mist=smoothstep(32.,119.,length(vP-cameraPosition))*.72;
        gl_FragColor=vec4(mix(sea,vec3(.063,.103,.146),mist),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return i.rotation.x=-Math.PI/2,i.position.y=-1.03,i}function me(u,t,e,s){const i=new jt(.13,t,u,20,1,!0);i.translate(0,-u/2,0);const o=new T({transparent:!0,depthWrite:!1,side:ye,blending:I,uniforms:{tint:new S(new st(e)),power:new S(s)},vertexShader:`
      varying float a;
      void main() {
        vec4 mv=modelViewMatrix*vec4(position,1.);
        a=pow(uv.y,2.)*smoothstep(0.,.12,1.-uv.y)*sqrt(abs(dot(normalMatrix*normal,normalize(mv.xyz))));
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform vec3 tint; uniform float power; varying float a;
      void main(){gl_FragColor=vec4(tint,power*a);}
    `});return new P(i,o)}class ur{clock=new S(0);mirror=new Bt;sea;inbound;beam=new _;flare=new Y(16756051,0,13,1.65);light;field;fired=new S(0);cameraOnly=new S(0);vessel=[];rim=new Ws(16767890,0,34,.17,.53,1.38);focus=new M;disc=new _;fog=[];constructor(t,e,s,i,o){this.field=aa(s);let c;const a=new Set;e.traverse(d=>{if(!(d instanceof P))return;const f=d.material;d.castShadow=!["Wire","Glass","Pilot","Status","Lamp","Beacon"].includes(f.name),d.receiveShadow=!0,d.name.startsWith("Salvage")&&this.vessel.push(d),!a.has(f)&&(a.add(f),f.name==="Beacon"&&(c=f),/Moss|Kelp|Straw/.test(f.name)&&(f.side=B),f.map&&(f.map.anisotropy=4),f.onBeforeCompile=g=>{Object.assign(g.uniforms,{uPlayer:{value:i},uField:{value:this.field},uLit:this.fired,uPhotoOnly:this.cameraOnly}),g.vertexShader=`varying vec3 vDock;
`+g.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vDock=(modelMatrix*vec4(transformed,1.)).xyz;`),g.fragmentShader=Oe+`varying vec3 vDock; uniform sampler2D uField; uniform vec3 uPlayer; uniform float uLit, uPhotoOnly;
`+g.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          vec3 delta=vDock-uPlayer;
          vec3 aim=normalize(cameraPosition-uPlayer-vec3(0.,1.,0.));
          float len=dot(aim,delta);
          float lateral=length(delta-aim*len);
          if(uPhotoOnly<.5 && delta.y>.43 && len>.54 && lateral<1.46 &&
             hash21(floor(gl_FragCoord.xy))>smoothstep(.87,1.46,lateral)) discard;
          vec3 field=texture2D(uField,vDock.xz/vec2(34.,26.)+.5).rgb;
          float ground=1.-smoothstep(.08,.92,vDock.y);
          float wet=ground*smoothstep(.47,.65,roughSea(vDock.xz*.92)+.18*(roughSea(vDock.xz*4.15)-.5));
          `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor=mix(roughnessFactor,.18,wet*.87);
          diffuseColor.rgb*=1.-.34*wet;
          `).replace("#include <opaque_fragment>",`
          outgoingLight+=field.b*ground*vec3(.39,.135,.032)*(.26+.68*wet+.31*normal.y);
          outgoingLight+=vec3(1.,.38,.06)*.67*uLit*exp(-.132*dot(vDock.xz-vec2(10.,-5.),vDock.xz-vec2(10.,-5.)));
          outgoingLight*=1.-.72*ground*field.r;
          #include <opaque_fragment>
          `)},f.customProgramCacheKey=()=>"salt-air-3")}),this.light=c,t.add(this.beam,this.disc,this.flare,this.rim,this.rim.target),this.beam.position.set(10,13,-8),this.flare.position.set(10,3.38,-5.81),this.rim.position.copy(this.beam.position);for(const d of[-1,1]){const f=me(33,3.77,16764550,1.15);f.rotation.z=d*1.37,this.beam.add(f)}const n=me(5.8,2.14,16757590,.089);Ee.forEach(([d,f],g)=>{const m=n.clone();m.position.set(d,g>=9?2.92:4.23,f),t.add(m)});const r=new ft().load("/jiangwan-twelve-nights/assets/combat/vfx/glow.png");for(const[d,f]of Ee){const g=new at(new nt({map:r,color:16755806,transparent:!0,blending:I,depthWrite:!1,opacity:.55}));g.position.set(d,f===-5.6||f===-8.1?2.72:4.17,f),g.scale.setScalar(1.65),t.add(g)}const l=new at(new nt({map:r,color:16757857,transparent:!0,blending:I,depthWrite:!1,opacity:1.4}));l.position.copy(this.beam.position),l.scale.setScalar(8),this.beam.add(l),l.position.set(0,0,0);const h=new P(new Xe(.41,.464,36),new lt({transparent:!0,opacity:.66,color:11599846,depthWrite:!1,blending:I}));h.rotation.x=-Math.PI*.5,this.disc.add(h);const p=new ft().load("/jiangwan-twelve-nights/assets/combat/vfx/smoke.png");p.repeat.set(.188,.188),p.offset.set(.402,.401),this.inbound=new Yo(t,o,this.clock,Oe,r,p),this.sea=na(this.clock,this.field,this.mirror,this.inbound),t.add(this.sea);for(let d=0;d<14;d++){const f=new at(new nt({map:p,color:11456729,opacity:.18,transparent:!0,depthWrite:!1}));f.scale.set(12+d%3*4,3.7,1),this.fog.push(f),t.add(f)}}reflect(t,e,s){this.mirror.render(t,e,s,this.sea)}turnOffset;update(t,e,s){const i=t.expedition?.arrival;this.inbound.update(t,s),i&&this.turnOffset===void 0&&(this.turnOffset=(Is-i-s)*.798-2.11);const o=s*.798+(this.turnOffset??0);this.clock.value=s;const c=t.journey.beacon==="rescue"||t.journey.beacon==="cargo";if(this.fired.value=c?1:0,this.light.emissiveIntensity=c?10:.023,this.light.color.setHex(c?16773037:1517353),this.flare.intensity=c?24:0,this.beam.visible=c,this.beam.rotation.y=o,this.rim.intensity=c?1410:0,this.rim.target.position.set(10+Math.cos(o)*19,0,-8-Math.sin(o)*19),this.vessel.forEach(a=>{a.position.y=.058*Math.sin(s*1.16)+.022*Math.cos(s*2.47),a.rotation.z=.016*Math.sin(s)}),this.disc.visible=!c,!c){const a=e.siteById.get(t.journey.beacon?t.journey.beacon==="fused"?"signal":"lamp":"relay");this.focus.set(a.stand.x,.047,a.stand.z),this.disc.position.copy(this.focus),this.disc.scale.setScalar(.92+.11*Math.sin(s*3))}this.fog.forEach((a,n)=>{const r=(s*.015+n*.173)%1;a.position.set(r*56-28,.43+Math.sin(n+s*.4)*.48,n*7.54%31-15),a.material.opacity=.18*Math.sin(r*Math.PI)})}setPhotography(t,e=!1){this.cameraOnly.value=Number(t||e),this.disc.visible=!t&&this.fired.value===0}dispose(){this.field.dispose(),this.mirror.dispose()}}class dr{mesh;matrix=new et;color=new st;anchor={x:0,z:0};constructor(t){const e=new V;e.setAttribute("position",new D([-.148,0,-.115,0,0,-.014,.148,0,-.115,.148,0,-.022,0,0,.093,-.148,0,-.022],3)),e.setIndex([0,1,4,4,5,0,1,2,3,3,4,1]);const s=new lt({color:16777215,transparent:!0,opacity:.89,side:B,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.mesh=new ct(e,s,112),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(xt),this.mesh.count=0,t.add(this.mesh)}update(t,e){const s=this.mesh;if(s.count=0,!t.path.length||!H.getState().hints)return;const i=t.intent==="exit"?7725055:t.intent?16761464:8781787;let o=.18;for(let c=t.path.length-1;c>=0&&s.count<112;c--){const a=t.path[c],n=t.path[c-1]??t.pos,r=a.x-n.x,l=a.z-n.z,h=Math.hypot(r,l);for(;o<h&&s.count<112;o+=.78){const p=this.anchor;p.x=a.x-o*r/h,p.z=a.z-o*l/h,!(ji(t.pos,p)<.55)&&(this.matrix.makeRotationY(Math.atan2(r,l)),this.matrix.setPosition(p.x,e.height(p)+.066,p.z),s.setMatrixAt(s.count,this.matrix),this.color.setHex(i).multiplyScalar(.65+.53*Math.max(0,Math.cos(s.count*.65+t.elapsed*3.35))**4),s.setColorAt(s.count++,this.color))}o-=h}s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}}const Ks=[[-16.204,-11.882,2.522,"ff3f19",96,.65],[-16.204,-7.104,2.522,"48deff",96,.65],[-16.204,-2.326,2.522,"ff9833",96,.65],[-16.204,2.452,2.522,"49fcb7",96,.65],[-16.204,7.23,2.522,"ff9833",96,.65],[-16.204,12.008,2.522,"48deff",96,.65],[-16.204,16.786,2.522,"fa4a66",96,.65],[16.204,-11.882,2.522,"ff3f19",96,.65],[16.204,-7.104,2.522,"48deff",96,.65],[16.204,-2.326,2.522,"ff9833",96,.65],[16.204,2.452,2.522,"49fcb7",96,.65],[16.204,7.23,2.522,"ff9833",96,.65],[16.204,12.008,2.522,"48deff",96,.65],[16.204,16.786,2.522,"fa4a66",96,.65],[-16,14.914,3.027,"ffb45b",106,.34],[-12,14.914,3.027,"ffb45b",106,.34],[-8,14.914,3.027,"ffb45b",106,.34],[-4,14.914,3.027,"ffb45b",106,.34],[0,14.914,3.027,"ffb45b",106,.34],[4,14.914,3.027,"ffb45b",106,.34],[8,14.914,3.027,"ffb45b",106,.34],[12,14.914,3.027,"ffb45b",106,.34],[16,14.914,3.027,"ffb45b",106,.34],[-4.329,9.946,3.13,"ff561c",56,.37],[-2.985,9.946,3.13,"ff561c",56,.37],[2.985,9.946,3.13,"ff561c",56,.37],[4.329,9.946,3.13,"ff561c",56,.37],[-4.341,10.456,4.694,"ff6034",143,.493],[4.341,10.456,4.694,"ff6034",143,.493],[-1.273,10.07,4.41,"ff8838",156,.73],[1.343,9.913,4.42,"ff7b32",132,.67],[-2.469,12.916,4.186,"ff5222",33,.43],[0,12.916,3.96,"ff5222",33,.43],[2.469,12.916,4.186,"ff5222",33,.43],[-2.469,6.915,3.991,"ff5222",33,.43],[0,6.915,3.784,"ff5222",33,.43],[2.469,6.915,3.991,"ff5222",33,.43],[-2.469,2.223,3.896,"ff5222",33,.43],[0,2.223,3.624,"ff5222",33,.43],[2.469,2.223,3.896,"ff5222",33,.43],[-2.469,-3.377,3.866,"ff5222",33,.43],[0,-3.377,3.668,"ff5222",33,.43],[2.469,-3.377,3.866,"ff5222",33,.43],[-2.469,-9.053,3.861,"ff5222",33,.43],[0,-9.053,3.557,"ff5222",33,.43],[2.469,-9.053,3.861,"ff5222",33,.43],[-5.167,5.047,2.339,"ffe1a0",92,.479],[-3.999,5.047,2.185,"ff8123",126,.744],[5.167,5.047,2.339,"ffe1a0",92,.479],[3.999,5.047,2.185,"44efbc",126,.744],[-5.167,-.476,2.339,"ffe1a0",92,.479],[-3.999,-.476,2.185,"61f58c",126,.744],[5.167,-.476,2.339,"c6edff",92,.479],[3.999,-.476,2.185,"ff584c",126,.744],[-5.167,-6.021,2.339,"ffe1a0",92,.479],[-3.999,-6.021,2.185,"ff9122",126,.744],[5.167,-6.021,2.339,"c6edff",92,.479],[3.999,-6.021,2.185,"35e4fc",126,.744],[-10.139,-13.086,4.235,"8cdbfd",165,.551],[-10.139,-5.672,4.235,"8cdbfd",165,.551],[-10.139,2.04,4.235,"8cdbfd",165,.551],[10.139,-13.086,4.235,"8cdbfd",165,.551],[10.139,-5.672,4.235,"8cdbfd",165,.551],[10.139,2.04,4.235,"8cdbfd",165,.551],[-2.419,-11.38,1.627,"57dffd",59,.34],[-16.264,-14.794,1.307,"ff7a2a",23,.34],[-10.165,-14.794,1.307,"ff7a2a",23,.34],[-4.066,-14.794,1.307,"ff7a2a",23,.34],[2.033,-14.794,1.307,"ff7a2a",23,.34],[8.132,-14.794,1.307,"ff7a2a",23,.34],[14.231,-14.794,1.307,"ff7a2a",23,.34],[-8.139,-19.265,1.773,"ff902b",173,.34],[11.423,-19.265,1.773,"ff902b",173,.34],[-15.69,-3.175,1.162,"f5c15f",26,.34],[-13.836,-3.175,1.162,"f5c15f",26,.34],[12.762,10.642,1.962,"9bfed1",83,.34],[-9.219,13.211,1.948,"ffb555",64,.34],[-12.54,1.075,1.948,"ffb555",64,.34],[12.975,13.486,1.948,"ffb555",64,.34],[9.985,4.062,1.948,"ffb555",64,.34]],Xs=Ks.map(([u,t,e,s,i,o])=>({p:new M(+u,+e,+t),rgb:new st("#"+s),w:+i,r:+o}));function ra(){const i=new Uint8Array(741888),o=new Float32Array(i.length);for(const{p:a,rgb:n,w:r,r:l}of Xs){const h=a.x/.445+46-.5,p=a.z/.445+84/2-.5,d=a.y/.445-.5,f=Math.min(6,1.6+Math.sqrt(r)*.326),g=f/.445;for(let m=Math.max(0,Math.ceil(d-g));m<=Math.min(23,d+g);m++)for(let y=Math.max(0,Math.ceil(p-g));y<=Math.min(83,p+g);y++)for(let w=Math.max(0,Math.ceil(h-g));w<=Math.min(91,h+g);w++){const v=4*(w+92*(y+m*84)),x=((h-w)**2+(d-m)**2+(p-y)**2)*.445*.445;if(x>f*f)continue;const b=r*.0134*(1-x/(f*f))**2/(.456+.79*l*l+x);o[v]+=n.r*b,o[v+1]+=n.g*b,o[v+2]+=n.b*b}}for(let a=0;a<i.length;a++)i[a]=Math.min(255,Math.sqrt(o[a])*127);const c=new gi(i,92,84,24);return c.format=yi,c.magFilter=c.minFilter=At,c.unpackAlignment=1,c.needsUpdate=!0,c}const ca=`
 float rainHash(vec2 p) {
   vec3 a=fract(vec3(p.xyx)*vec3(.13351,.14971,.16273));
   a+=dot(a,a.yzx+31.723);
   return fract((a.x+a.z)*a.y);
 }
 float dropsNoise(vec2 p) {
   vec2 i=floor(p), f=fract(p);
   f=f*f*(3.-2.*f);
   float a=rainHash(i);
   float b=rainHash(i+vec2(1.,0.));
   float c=rainHash(i+vec2(0.,1.));
   float d=rainHash(i+1.);
   return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
 }
`,la=`
 uniform sampler2D tReflection;
 uniform mat4 uMirrorProjection;
 uniform float uMirror;
 vec3 wharfReflection(vec3 p, vec2 distortion) {
   vec4 uv=uMirrorProjection*vec4(p,1.);
   vec2 co=uv.xy/max(.001,uv.w)*.5+.5;
   co+=distortion;
   vec3 val=texture2D(tReflection,clamp(co,.002,.998)).rgb;
   return min(val,vec3(3.1));
 }
 vec2 ringRipple(vec2 p,float t) {
   vec2 cell=floor(p);
   float seed=rainHash(cell);
   float age=fract(t*1.626+seed*137.);
   vec2 f=fract(p)-.234-.52*vec2(seed,rainHash(cell+.314));
   float len=length(f);
   float q=(len-age*.233)*74.;
   return (f/max(.001,len))*(sin(q)*exp(-q*q*.058)*(1.-age));
 }
`,ha=`
 varying vec3 vJetty;
 varying float vPaperHeight;
 uniform vec4 uBayTime;
 uniform vec3 uAt;
 uniform highp sampler3D tBay;
 uniform sampler2D tGround;
`,ua=`
 #include <project_vertex>
 vJetty=cameraPosition+(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;
 vPaperHeight=position.y;
`,da=`
 #include <clipping_planes_fragment>
 if (uBayTime.z<.5) {
   if(vJetty.y>1.02&&vJetty.z>14.969) discard;
   vec3 q=vJetty-uAt;
   vec3 d=normalize(cameraPosition-uAt-vec3(0.,.92,0.));
   float h=dot(q,d), r=length(q-d*h);
   if(q.y>.52&&h>.616&&r<1.42&&rainHash(floor(gl_FragCoord.xy))>smoothstep(.927,1.42,r))discard;
 }
`,pa=`
 vec3 wNorm=inverseTransformDirection(normal,viewMatrix);
 vec3 uvBay=(vJetty.xzy+.354*wNorm.xzy)/vec3(40.94,37.38,10.68)+vec3(.5,.5,0.);
 vec3 lit=texture(tBay,clamp(uvBay,0.,1.)).rgb;
 lit*=lit*4.*(1.-smoothstep(.947,1.,max(abs(uvBay.x-.5),abs(uvBay.y-.5))*2.));
 outgoingLight+=lit*diffuseColor.rgb*(.94-.186*wNorm.y);
 outgoingLight+=lit*.029;
`,fa=`
 vec2 groundUV=(vJetty.xz+vec2(19.,18.))/38.;
 vec3 pavement=texture2D(tGround,groundUV).rgb;
 pavement=pavement*pavement;
 vec2 loc=vJetty.xz;
 float crust=dropsNoise(loc*.913)*.68+dropsNoise(loc*3.131)*.22+dropsNoise(loc*12.)*.1;
 float wet=smoothstep(.264,.714,crust+uBayTime.y*.104);
 vec3 eye=normalize(cameraPosition-vJetty);
 float glaze=.071+.614*pow(1.-clamp(eye.y,0.,1.),2.);
 float blendWet=glaze*(.17+.77*wet);
 outgoingLight=outgoingLight*(.16+.31*pavement.r)
     +mix(diffuseColor.rgb,vec3(.116,.124,.127),.386)*pavement*(3.93-.89*wet);
 if(uMirror>.001){
   float m=mix(.043,.007,wet*wet);
   vec2 grit=vec2(dropsNoise(loc*27.),dropsNoise(loc*vec2(18.,34.)))-.5;
   vec2 wrinkle=(wNorm.xz*.23+grit*.5)*m;
   if(uBayTime.y>.35){
     vec2 rip=ringRipple(loc*2.09,uBayTime.x)+ringRipple(loc*1.543,uBayTime.x*.839);
     wrinkle+=vec2(.011,.052)*rip;
     outgoingLight+=vec3(.08,.132,.194)*length(rip);
   }
   vec3 image=wharfReflection(vJetty,wrinkle);
   image+=wharfReflection(vJetty,wrinkle+.36*m*vec2(.381,.89));
   image+=wharfReflection(vJetty,wrinkle-.37*m*vec2(.643,1.32));
   outgoingLight=mix(outgoingLight,image*.409,blendWet*uMirror);
 } else {
   outgoingLight+=wet*lit*.183;
 }
`,ma=`
 vec2 q=vJetty.xz;
 float t=uBayTime.x;
 float roll=dropsNoise(q*vec2(.53,3.74)+vec2(t*.194,t*.872))*.62
           +dropsNoise(q*vec2(1.53,9.3)-t*.82)*.284
           +dropsNoise(q*vec2(4.69,15.47)+vec2(t*.694,-t*1.54))*.094;
 float eddy=dropsNoise(q*vec2(.972,6.219)+vec2(t*.42,-t*.736));
 vec2 r=vec2(eddy-.5,roll-.5);
 vec3 surface=mix(vec3(.006,.026,.046),vec3(.061,.126,.216),roll);
 if(uMirror>.001){
   vec3 reflection=wharfReflection(vJetty,r*vec2(.063,.248));
   surface=mix(surface,reflection*.884,uMirror*.765);
 }
 float lane=abs(q.y+33.122);
 float trail=(q.x-uFerry)*-1.;
 float wake=1.-smoothstep(.068,.925,abs(lane-(1.87+max(trail-3.,0.)*.192))+.69*roll);
 surface+=vec3(.36,.593,.634)*wake*smoothstep(-6.,2.,trail)*(1.-smoothstep(10.,25.,trail));
 outgoingLight=surface+outgoingLight*.27;
`,va=u=>u==="Sea"?"river":/^(Paving|Setts|Slurry)$/.test(u)?"rain":/^(Lantern|Apricot)$/.test(u)?"paper":/^(Awning|Breeze|Sail|Garden)$/.test(u)?"linen":"scene";class ga{constructor(t,e,s){this.set=t,this.at=e,this.atlas=s;const i=[];t.traverse(o=>{if(!(o instanceof P))return;const c=o.material,a=va(c.name);if(a==="rain"&&i.push(o),a==="river"&&(this.sea=o),o.castShadow=/^(Stalls|Gate|Piers|Truck|Dock|Streetwall|Leg|Fixtures|Repeat(?:Moto|Cart|Crate|Vat|Tub|ShadeTable|Sack)|StallRoof|Payload)/.test(o.name)&&!/Wire|Nickel|Gilt|Rope|Rice|Status|Mantle/.test(c.name),o.receiveShadow=!/^(Farbank|RepeatTower|Backdrop|Catenary|Ferry|River)/.test(o.name),this.handled.has(c))return;this.handled.add(c);const n=a==="rain"?this.asphalt:a==="river"?this.river:void 0;c.emissiveIntensity>1.8&&(c.emissiveIntensity=1.72+(c.emissiveIntensity-1.72)*.412),a==="paper"&&(c.emissiveIntensity*=.81),a==="rain"&&(c.roughness=.437,c.normalScale.multiplyScalar(.562)),c.onBeforeCompile=r=>{Object.assign(r.uniforms,{uBayTime:{value:this.sky},uAt:{value:e},tGround:{value:s},tBay:{value:this.field},uFerry:this.ferry},n?.uniforms),r.vertexShader=`varying vec3 vJetty; varying float vPaperHeight; uniform vec4 uBayTime;
`+r.vertexShader.replace("#include <project_vertex>",ua),a==="linen"&&(r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float k=smoothstep(2.375,2.65,position.y)*(1.-smoothstep(2.67,2.911,position.y));
          transformed.x+=.021*k*sin(5.6*position.z+uBayTime.x*2.035);
          transformed.y+=.023*k*sin(4.7*position.z+uBayTime.x*2.253);
        `));const l=a==="rain"?fa:a==="river"?ma:a==="paper"?`
          outgoingLight*=.81+.24*cos(vPaperHeight*6.732);
        `:"";r.fragmentShader=ha+ca+(n?la:"")+`uniform float uFerry;
`+r.fragmentShader.replace("#include <clipping_planes_fragment>",da).replace("#include <opaque_fragment>",pa+l+`
#include <opaque_fragment>`)},c.customProgramCacheKey=()=>"jiangwan-09-"+a}),this.tarmac.add(...i),t.add(this.tarmac,this.rim,this.key)}asphalt=new Bt(.001);river=new Bt(-1.403);sky=new j;field=ra();tarmac=new _;sea;path=new M;ferry=new S(0);rim=new Y(16755041,3.6,5.75,1.77);key=new Y(7720700,4.7,6.47,1.857);handled=new Set;track(t,e,s){let i=0,o=0,c=0,a=0,n=0,r=0,l=0;for(const h of Xs){if(!s(h.rgb))continue;const p=h.p.distanceToSquared(this.at);if(p>63)continue;const d=h.w/(1+p)**2.72;i+=d,o+=h.p.x*d,c+=h.p.y*d,a+=h.p.z*d,n+=h.rgb.r*d,r+=h.rgb.g*d,l+=h.rgb.b*d}if(i<1e-6){t.intensity=0;return}t.position.set(o/i,c/i,a/i),t.color.setRGB(n/i,r/i,l/i),t.intensity=Math.min(13,Math.sqrt(i)*16.933)*(.96+.036*Math.cos(e*4.1))}update(t,e,s){this.sky.x=t,this.sky.y=e?1:0,this.ferry.value=s,this.track(this.rim,t,i=>i.r>=i.b),this.track(this.key,t,i=>i.r<i.b)}exposed(t){this.sky.z=Number(t)}render(t,e,s){const i=s.getWorldDirection(this.path),o=s.position.z<-9.9&&i.z<-.06;this.asphalt.uniforms.uMirror.value=0,this.river.uniforms.uMirror.value=0,(!o||s.position.z>-14.45&&H.getState().quality==="detail")&&this.asphalt.render(t,e,s,this.tarmac),o&&this.river.render(t,e,s,this.sea)}dispose(){this.asphalt.dispose(),this.river.dispose(),this.field.dispose()}}const vt=C.lerp,yt=C.smoothstep,$s=Math.PI;function ya(u){const t=[],e=[],s=[];for(const[o,c,a,n,r]of Ks){if(+a<1.4||+c>14.07)continue;t.push(+o,+a,+c);const l=new st("#"+n);e.push(l.r,l.g,l.b),s.push(Math.sqrt(+r)*.183)}const i=new V;for(const[o,c,a]of[["position",t,3],["color",e,3],["size",s,1]])i.setAttribute(o,new D(c,a));return new ut(i,new T({transparent:!0,blending:I,depthWrite:!1,vertexColors:!0,uniforms:{uT:u},vertexShader:`
      uniform float uT;
      attribute float size;
      varying vec3 tint;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(771.*size/max(1.,-v.z),7.,215.);
        tint=color*(.127+.013*sin(position.x*3.23+uT*5.1))*smoothstep(.3,4.,-v.z);
      }`,fragmentShader:`
       varying vec3 tint;
       void main(){
         vec2 p=gl_PointCoord-.5;
         float f=max(0.,1.-2.*length(p));
         gl_FragColor=vec4(tint,pow(f,2.9));
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
       }`}))}function wa(u,t){const e=[],s=[];function i(a,n,r,l,h){for(let p=0;p<l;p++){const d=1.254*p+h*.724;e.push(a+Math.sin(d)*.27,r,n+Math.cos(d)*.31),s.push(p*.3487129%1,.324+.242*(p*.21711%1),d,h)}}for(const[a,n]of $t.entries())i(n.x,n.z,1.281,28,a);i(0,$.dock,1.903,18,-1),i(4.918,-6.045,1.367,14,-1),i(-14.533,-9.614,1.356,16,-1);const o=new V;o.setAttribute("position",new D(e,3)),o.setAttribute("motion",new D(s,4));const c=new ut(o,new T({transparent:!0,depthWrite:!1,uniforms:{uClock:u,uIce:t},vertexShader:`
      uniform float uClock,uIce;
      attribute vec4 motion;
      varying float alpha;
      varying float phase;
      void main(){
        float t=fract(uClock*motion.y+motion.x);
        phase=motion.z+uClock*.36;
        vec3 p=position;
        p.y+=t*(.58+motion.y*.53);
        p.x+=t*(.731+.81*sin(phase));
        p.z+=t*(.17+.663*cos(phase*.74));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((.27+t*.927)*585./max(-mv.z,.1),.8,183.);
        alpha=sin(t*3.14159)*.119*step(motion.w+.5,uIce)*smoothstep(.5,3.,-mv.z);
      }`,fragmentShader:`
        varying float alpha;
        varying float phase;
        void main(){
          vec2 p=gl_PointCoord-.5;
          float n=.793+.143*cos(9.6*p.x+phase)*sin(p.y*11.+phase)+.064*sin(19.*p.y+phase*2.);
          gl_FragColor=vec4(.77,.918,1.,smoothstep(0.,.463,.5-length(p)*n)*alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));return c.renderOrder=4,c}function fs(u){const t=new _,e=new lt({color:u,transparent:!0,opacity:.94,depthWrite:!1,toneMapped:!1}),s=new Yt(.77,.043,.051);for(const i of[-1,1])for(const o of[-1,1]){const c=new P(s,e);c.position.set(.802*i,0,1.166*o);const a=new P(s,e);a.position.set(1.166*i,0,.802*o),a.rotation.y=$s/2,t.add(c,a)}return{group:t,mat:e}}class xa{pieces=new ct(new wi(1),new ot({color:12056319,emissive:4627629,emissiveIntensity:.94,metalness:.17,roughness:.205,flatShading:!0}),44);piece=new ge;constructor(){this.pieces.frustumCulled=!1,this.pieces.visible=!1,this.pieces.instanceMatrix.setUsage(xt)}update(t,e){if(this.pieces.visible=!!t&&e>=0&&e<.936,!t||!this.pieces.visible)return;let s=0;for(let i=0;i<44;i++){const o=e-i*.31947%1*.254;if(o<0)continue;const c=2.39996*i,a=1.249+o*(1.584+i*.7931%1*1.588-4.905*o);if(a<1.15)continue;const n=.204+i*.6143%1*.32+o*(.537+i*.1739%1*.544),r=(.041+.077*(i*.2336%1))*yt(a,1.15,1.264);this.piece.position.set(t.x+Math.cos(c)*n,a,t.z+Math.sin(c)*n),this.piece.scale.set(r*.69,r,r*1.315),this.piece.rotation.set(c+o*5.71,c*.54+o*12.1,o*7.48),this.piece.updateMatrix(),this.pieces.setMatrixAt(s++,this.piece.matrix)}this.pieces.count=s,this.pieces.instanceMatrix.needsUpdate=!0}}const ba=["Bridge","Traveler","Payload","Hoist","Spreader"];class pr{lighting;parts={};roofs=[];high=[];alwaysCut=[];lightState=new S(0);time=new S(0);marker=fs(8908543);cursor=fs(16760661);ray=new P(new jt(.009,.009,1,6),new lt({color:16766094,transparent:!0,opacity:.84,depthWrite:!1}));cursorShadow=new P(new ht(1.16,1.16),new lt({color:16766314,transparent:!0,opacity:.21,depthWrite:!1}));lamps=ya(this.time);vapour=wa(this.time,this.lightState);spray=new xa;focus=new M;track=new M;coldLamp=new Y(6479871,0,5.11,1.747);heat=[];lampMaterials=[];cart=new M;crane=!1;constructor(t,e,s,i){this.lighting=new ga(e,s,i),e.traverse(o=>{if(!(o instanceof P))return;const c=o.name,a=o.material,n=c.slice(0,c.length-a.name.length);if((this.parts[n]??=[]).push(o),/^Stock\d/.test(c)&&(o.visible=!1),/^Bin\dStatus/.test(c)){const r=a.clone();this.heat[+c[3]]=r,o.material=r}/^Hoist/.test(c)&&(o.matrixAutoUpdate=!1,o.frustumCulled=!1),/^(Gate|Catenary|Garlands|Backdrop|RearLetter|Repeat(?:Round|Silk|Shade(?!Table)))/.test(c)&&this.high.push(o),/^(StallRoof|StallLetters)/.test(c)&&this.roofs.push(o),/^(Rails|Bridge|Traveler|Spreader|Hoist|Payload)/.test(c)&&this.alwaysCut.push(o),c.startsWith("Repeat")&&o instanceof ct&&o.computeBoundingSphere(),a.name==="Lantern"&&!this.lampMaterials.includes(a)&&this.lampMaterials.push(a)}),this.cursorShadow.rotation.x=-$s/2,this.cursor.group.scale.setScalar(.49),t.add(this.lamps,this.vapour,this.spray.pieces,this.marker.group,this.cursor.group,this.ray,this.cursorShadow,this.coldLamp),this.marker.group.visible=this.cursor.group.visible=this.ray.visible=this.cursorShadow.visible=!1}move(t,e){const{x:s,z:i,ox:o,oz:c,y:a,loaded:n}=Bi(t,e);this.cart.set(s+o,a,i+c);for(const p of ba)for(const d of this.parts[p]??[])if(p==="Bridge")d.position.z=i-$.dock;else if(p==="Traveler")d.position.set(s,0,i-$.dock);else if(p==="Hoist"){const f=$.head-$.load-.833,g=($.head-a-.833)/f;d.matrix.set(1,-o/f,0,s+o*$.head/f,0,g,0,$.head*(1-g),0,-c/f,1,i-$.dock+c*$.head/f,0,0,0,1),d.matrixWorldNeedsUpdate=!0}else d.position.set(s+o,a-$.load,i+c-$.dock);for(const p of this.parts.BridgeTag??[])p.position.z=i-$.dock;for(const p of this.parts.Payload??[])p.userData.loaded=n;if(this.marker.group.visible=this.cursor.group.visible=this.ray.visible=this.cursorShadow.visible=!!t&&t.stage==="steer",this.coldLamp.intensity=t?.stage==="lower"?13+24*yt(a,1,4):t?8:1.22,this.coldLamp.position.set(s+o,a-.181,i+c),!t||t.stage!=="steer")return;const{bin:r,ready:l}=Ei(t,e),h=$t.some(p=>Math.abs(p.x-s-o)<1.35&&Math.abs(p.z-i-c)<1.36)?1.314:Math.abs(s+o)<1.25&&Math.abs(i+c-$.dock)<1.36?2.035:.086;this.marker.mat.color.set(l?7471020:r.color),this.marker.group.position.set(r.x,1.352,r.z),this.marker.group.scale.setScalar(1.056+.046*Math.sin(this.time.value*6.341)),this.cursor.mat.color.setHex(l?8060872:16761692),this.cursor.group.position.set(s+o,h+.039,i+c),this.cursorShadow.position.set(s+o,h,i+c),this.cursorShadow.material.color.copy(this.cursor.mat.color),this.ray.position.set(s+o,(h+a)*.5,i+c),this.ray.scale.y=a-h,this.ray.material.color.copy(this.cursor.mat.color)}update(t,e,s){const o=t.expedition.crane;this.crane=!!o;const c=t.journey.ice??0;this.time.value=e,this.lightState.value=c,this.move(o,c);const a=o?.stage==="rewind"||o?.stage==="done"?o.time:1/0;this.spray.update($t[c-1],a);for(let r=0;r<3;r++){for(const h of this.parts["Stock"+r]??[])h.visible=r<c,h.position.y=r===c-1&&a<.48?-.424*(1-yt(a,0,.32))+.036*Math.sin(12*a)*(1-yt(a,.2,.48)):0;const l=this.heat[r];l&&(l.emissive.setHex(r<c?3801046:16726298),l.emissiveIntensity=r<c?2.8:.881+.584*Math.cos(6.173*e+.923*r))}for(const r of this.lampMaterials)r.emissiveIntensity=.941+.084*Math.sin(e*3.021)+.026*Math.sin(e*7.675);const n=(e*1.114+24.1)%74-37;this.lighting.update(e,!!t.weather.isRaining,n);for(const r of this.parts.Shuttle??[])r.position.set(n,.047*Math.sin(e*1.373),0);for(let r=0;r<2;r++){const l=Math.sin(e*1.078+3.6*r);for(const h of this.parts["Ferry"+r]??[])h.position.set(.084*l,.097*l,.041*Math.cos(e*1.147+r*2.71))}this.vapour.visible=H.getState().quality!=="fast"}setPhotography(t,e){const s=t||e||this.crane;this.lighting.exposed(s),this.lamps.visible=s;for(const i of this.high)i.visible=s&&!this.crane;for(const i of this.roofs)i.visible=s;for(const i of this.alwaysCut)i.visible=s&&(!i.name.startsWith("Payload")||i.userData.loaded)}frame(t,e,s,i,o,c){const a=e.expedition.crane;if(!a){const z=yt(i,1.09,3.32);this.focus.copy(s).lerp(this.track.set(0,.67,1.16),z),t.position.set(this.focus.x+c+z*8.63,(12.09-z*.82)*o*i,this.focus.z+(7.86-z*2.33)*o*i),t.lookAt(this.focus);return}const n=e.journey.ice??0,r=a.stage==="rewind"||a.stage==="done"?n-1:n,l=$t[Math.max(0,Math.min(2,r))],h=a.stage==="lower"?yt(a.time,0,1.792):a.stage==="done"?1:a.stage==="rewind"?1-yt(a.time,.181,1.329):0,p=$t[Math.min(n,2)],d=a.stage==="rewind"?yt(a.time,1.65,4.64):0,f=vt(l.x,p.x,d),g=vt(l.z,p.z,d),m=Math.hypot(f-this.cart.x,g-this.cart.z),y=C.clamp(.09+.059*m,.09,.29),w=vt(this.cart.x,f,y),v=vt(this.cart.z,g,y),x=C.clamp(w*1.064,-9.81,9.81),b=Math.max(1,1.54/t.aspect);this.focus.set(w,vt(3.741,1.664,h),v),t.position.set(x,vt(11.961,3.947,h)*b,v+vt(10.283,4.863,h)*b),t.fov=vt(45.5,40.5,h),t.updateProjectionMatrix(),t.lookAt(this.focus)}reflect(t,e,s){this.lighting.render(t,e,s)}dispose(){this.lighting.dispose()}}const{lerp:Ma,smoothstep:Sa}=C,rt=M,za=new rt(0,1,0),le=new tt().setFromAxisAngle(za,qe),ka=new rt(0,0,1).applyQuaternion(le);class Pa{carriage=new _;pulley=new _;wheels=[];gripL=new M(-.205,-.505,.029);gripR=new M(.205,-.505,.029);reset=new Map;focus=new rt;grab=new rt;travelling=!1;constructor(t){t.add(this.carriage),this.carriage.add(this.pulley),this.carriage.quaternion.copy(le),this.carriage.visible=!1;const e=new ot({color:8225659,metalness:.72,roughness:.42}),s=new ot({color:15242548,metalness:.36,roughness:.42}),i=new ot({color:2369580,roughness:.72}),o=(a,n,r,l,h,p,d=0)=>{const f=new P(r,n);return f.position.set(l,h,p),f.rotation.z=d,f.castShadow=f.receiveShadow=!0,a.add(f),f},c=(a,n)=>new jt(a,a,n,16);for(const a of[-1,1]){this.wheels.push(o(this.pulley,e,c(.074,.122),0,.098,a*.126,Math.PI*.5)),o(this.pulley,s,new Yt(.028,.198,.434),.09*a,.033,0);for(const n of[-1,1])o(this.pulley,i,c(.031,.043),a*.102,.098,.126*n,Math.PI*.5);o(this.carriage,e,c(.017,.431),a*.046,-.271,0),o(this.carriage,i,c(.029,.213),a*.215,-.505,.029,Math.PI*.5),o(this.carriage,s,c(.041,.027),a*.325,-.505,.029,Math.PI*.5)}o(this.carriage,e,c(.019,.624),0,-.505,.029,Math.PI*.5),o(this.carriage,s,new Yt(.117,.157,.098),0,-.457,.025)}restore(){this.reset.forEach((t,e)=>e.quaternion.copy(t)),this.reset.clear(),this.carriage.visible=!1}landed(){const t=this.travelling;return this.travelling=!1,t}pose(t,e,s){this.travelling=!0;const{x:i,y:o,z:c,t:a,grip:n,seconds:r}=as(e),l=Sa(n,0,1),h=t.root;this.carriage.visible=!0,this.carriage.position.set(i,o,c),this.pulley.rotation.x=.188-.112*a,this.wheels.forEach(f=>f.rotation.y=r*42),this.carriage.updateMatrixWorld(!0);const p=Math.sin(r*3.61)*.055+Math.cos(a*Math.PI)*.097;t.pose("StandingIdle_03",s,i,c,qe),h.rotation.y=qe,h.position.addScaledVector(ka,-p*l),h.position.y=Ma(Oi({x:i,z:c}),o-2.518,l),h.updateMatrixWorld(!0),t.floorContact(l<.14);const d=(f,g)=>h.getObjectByName("mixamorig"+(f>0?"Left":"Right")+g);for(const f of[-1,1]){const g=(v,x,b,z,k)=>{const A=d(f,v),F=d(f,x),R=d(f,b);if(!A||!F||!R)return;this.reset.set(A,A.quaternion.clone()),this.reset.set(F,F.quaternion.clone());const W=R.getWorldPosition(new rt).lerp(z,l);Be(A,F,R,W,k.applyQuaternion(le))};this.grab.copy(f>0?this.gripR:this.gripL),this.grab.y-=.086,this.grab.z-=.053,this.carriage.localToWorld(this.grab),g("Arm","ForeArm","Hand",this.grab,new rt(f*.74,0,-.88));const m=d(f,"Hand");if(m){this.reset.set(m,m.quaternion.clone());const v=m.parent.getWorldQuaternion(new tt).invert(),x=le.clone().multiply(new tt().setFromAxisAngle(new rt(1,0,0),.187));m.quaternion.slerp(v.multiply(x),l);for(const b of["Pinky","Ring","Middle","Index","Thumb"])for(let z=0;z<3;z++){const k=d(f,"Hand"+b+(z+1));if(!k)continue;this.reset.set(k,k.quaternion.clone());const A=b==="Thumb"?new tt().setFromEuler(new we([.83,.46,.43][z],f*.41,f*.29)):new tt().setFromAxisAngle(new rt(1,0,0),[.837,1.29,.992][z]);k.quaternion.slerp(A,l)}}const y=Math.sin(r*3.61+f*.77)*.137,w=new rt(f*.176,.277+f*.058+.092*Math.sin(a*Math.PI),.276+y+f*.113);g("UpLeg","Leg","Foot",h.localToWorld(w),new rt(.217*f,0,1))}h.updateMatrixWorld(!0),this.focus.copy(h.position),this.focus.y+=1.08}frame(t,e){const{seconds:s,u:i}=as(e),{x:o,y:c,z:a}=this.focus;s<1.95?(t.position.set(o+2.976+i*1.74,c+1.181+s*.27,a+3.233),t.lookAt(o-.279,c+.25,a)):s<4.66?(t.position.set(.471+o*.62,c+.021-.76*Math.sin(s*.972),a+5.19+.44*Math.sin(s)),t.lookAt(o-.182,c+.293,a)):(t.position.set(o+3.391,c+1.531,a-1.314),t.lookAt(o-.361,c-.029,a+.21))}}const De=`
  float grain(vec2 p) {
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float eddy(vec2 p) {
    vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(grain(i),grain(i+vec2(1,0)),f.x),mix(grain(i+vec2(0,1)),grain(i+1.),f.x),f.y);
  }
`,ms=-1.0365,_a=M;class Ca{constructor(t,e,s){this.clock=s;const i=[];e.updateMatrixWorld(!0),e.traverse(a=>{a instanceof P&&i.push(a)}),t.add(this.light,this.wheel,this.handle,...this.gate),this.wheel.position.set(3.003,.898,-2.287),this.handle.position.set(-8.15,2.592,-8.415),this.light.position.set(0,1.47,-9.416);const o=new Set;for(const a of i){const n=a.material,r=l=>{a.position.sub(l.position),l.add(a)};if(a.name.startsWith("Wheel")&&r(this.wheel),a.name.startsWith("Handle")&&r(this.handle),n.name==="Stream"&&(a.visible=!1),a.name.startsWith("Sluice")&&r(this.gate[Number(a.name[6])]),a.name.startsWith("GateLight")){const l=n.clone();this.lights[Number(a.name[9])]=l,a.material=l}a.name.startsWith("Cascade")&&(this.fall[Number(a.name[7])].push(a),a.castShadow=!1,!o.has(n)&&(o.add(n),n.side=B,n.onBeforeCompile=l=>{Object.assign(l.uniforms,{uClock:this.clock,uGates:this.flow}),l.vertexShader=`uniform float uClock;varying vec3 vBank;
`+l.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float tremor=sin(position.y*4.21+uClock*15.+position.x*3.)*.055+sin(position.y*10.+uClock*21.+position.x*5.8)*.032;
          transformed.z+=tremor*smoothstep(0.,5.,6.-position.y);
          transformed.y+=cos(uClock*11.+position.x*7.+position.z*5.)*.102*(1.-smoothstep(-.82,.29,position.y));
          vBank=transformed;
        `),l.fragmentShader=De+`uniform float uClock;uniform vec3 uGates;varying vec3 vBank;
`+l.fragmentShader.replace("#include <clipping_planes_fragment>",`
            #include <clipping_planes_fragment>
            float gate=vBank.x<-1.34?uGates.x:vBank.x>1.34?uGates.z:uGates.y;
            float drop=max(0.,6.-vBank.y);
            vec2 col=vec2(vBank.x*4.8,2.*sqrt(drop)-uClock*3.48);
            float cell=eddy(col+vec2(eddy(col*1.4),0.));
            float ripple=cell*.68+eddy(col*vec2(4.,2.))*.32;
            if(drop>8.6*gate*gate+ripple*gate*.7) discard;
          `).replace("#include <opaque_fragment>",`
            float white=smoothstep(.27,.78,ripple+drop*.019);
            outgoingLight=mix(outgoingLight*.42+vec3(.046,.106,.11),vec3(.83,1.13,1.15)*(.66+cell*.69),white);
            #include <opaque_fragment>
          `)},n.customProgramCacheKey=()=>"spillway-4"))}this.river=this.stream(),this.spume=this.spray(),t.add(this.river,this.spume);const c=new ft().load("/jiangwan-twelve-nights/assets/combat/vfx/smoke.png");c.repeat.set(.18,.18),c.offset.set(.409,.407);for(let a=0;a<17;a++){const n=new at(new nt({map:c,depthWrite:!1,transparent:!0,color:13958399}));n.renderOrder=1,n.scale.set(4.71+a%4,2.4+a%3,1),this.haze.push(n),t.add(n)}}mirror=new Bt(ms);river;flow=new S(new _a);spume;gate=[new _,new _,new _];lights=[];fall=[[],[],[]];wheel=new _;handle=new _;haze=[];light=new Y(11859187,0,9,1.75);slide=new S(0);first=!0;wheelAngle=0;level=0;stream(){const t=new ht(11.19,33.71,48,132);t.rotateX(-Math.PI/2),t.translate(0,ms,2.02);const e=new ot({color:3171932,metalness:.21,roughness:.196});e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uClock:this.clock,uLevel:this.slide,uGates:this.flow,...this.mirror.uniforms}),i.vertexShader=`uniform float uClock,uLevel;varying vec3 vRiver;
`+i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float adv=position.z-uClock*(.28+uLevel*.42);
        float wake=sin(adv*2.9+position.x*.68)*cos(position.x*4.67+adv*.77);
        transformed.y+=wake*(.027+.04*uLevel)+.018*cos(adv*5.-position.x*2.33);
        vRiver=transformed;
      `),i.fragmentShader=De+`
        uniform float uClock,uLevel,uMirror;
        uniform vec3 uGates;
        uniform mat4 uMirrorProjection;
        uniform sampler2D tReflection;
        varying vec3 vRiver;
        float wave(vec2 p){
          vec2 drift=vec2(.066,-.51-uLevel*.79)*uClock;
          float deep=eddy(p*vec2(1.1,2.)+drift);
          return deep*.62+eddy(p*vec2(3.4,5.85)+drift*2.47+deep*.94)*.38;
        }
      `+i.fragmentShader.replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec2 p=vRiver.xz;
        float water=wave(p);
        vec2 slope=(vec2(wave(p+vec2(.043,0)),wave(p+vec2(0,.043)))-water)*(.94+.61*uLevel);
        vec3 wn=normalize(vec3(-slope.x,1.,-slope.y));
        normal=normalize(mat3(viewMatrix)*wn);
      `).replace("#include <opaque_fragment>",`
        vec3 eye=normalize(cameraPosition-vRiver);
        float fres=pow(1.-max(.0,dot(eye,wn)),4.);
        vec3 sky=mix(vec3(.23,.377,.47),vec3(.7,.577,.399),smoothstep(-.1,.7,reflect(-eye,wn).x));
        vec3 glitter=vec3(.99,.56,.19)*pow(max(0.,dot(normalize(vec3(.67,.68,-.265)),reflect(-eye,wn))),111.)*2.36;
        if(uMirror>.001){
          vec4 projected=uMirrorProjection*vec4(vRiver.x,-1.0365,vRiver.z,1.);
          vec2 uvMir=projected.xy/projected.w*.5+.5+slope*.096;
          vec2 edge=smoothstep(vec2(.00),vec2(.067),min(uvMir,1.-uvMir));
          sky=mix(sky,texture2D(tReflection,uvMir).rgb,uMirror*edge.x*edge.y);
        }
        vec2 flow=vec2(.07,-.58-uLevel*.9)*uClock;
        vec2 adv=p*vec2(2.1,1.12)+flow;
        float froth=eddy(adv+water)*.66+eddy(adv*4.+water)*.34;
        float wash=0.;
        for(int j=0;j<3;j++){
          vec2 d=(p-vec2(float(j-1)*2.69,-9.827))*vec2(.73,.381);
          wash+=max(0.,uGates[j]-.73)*3.7*exp(-dot(d,d));
        }
        float coast=.364*sin(p.y*.591)+.268*cos(p.y*.823);
        float bank=abs(p.x-coast)-(3.842+.413*cos(p.y*.481)+.28*sin(p.y*.964));
        float shore=smoothstep(-1.59,-.31,bank);
        float foam=smoothstep(.48,.78,froth+.173*water+.33*min(1.,wash)+.21*shore)*
          min(1.,.064+shore*.78+wash+.22*uLevel);
        outgoingLight=mix(outgoingLight*.81+vec3(.012,.108,.09)*(.37+water),sky,.11+.65*fres);
        outgoingLight=mix(outgoingLight,vec3(.667,.791,.753),foam)+glitter;
        #include <opaque_fragment>
      `)},e.customProgramCacheKey=()=>"ravine-water-2";const s=new P(t,e);return s.receiveShadow=!0,s}spray(){const t=new Float32Array(2880);for(let o=0;o<t.length;o++)t[o]=Math.random();const e=new V;e.setAttribute("position",new Et(t,3));const s=new T({depthWrite:!1,transparent:!0,uniforms:{uClock:this.clock,uGates:this.flow},vertexShader:`
        uniform float uClock;
        uniform vec3 uGates;
        varying float opacity;
        void main() {
          int id=int(mod(float(gl_VertexID),3.));
          float age=fract(position.z*14.+uClock*(1.18+position.x*.63));
          float a=position.x*6.283185;
          vec3 p=vec3(float(id-1)*2.69,-.904,-9.93);
          p.xz+=vec2(cos(a),sin(a))*(.44+age*(.52+position.y));
          p.y+=4.*age*(1.-age)*(.23+1.53*position.y);
          p.z+=age*.97;
          vec4 mv=viewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp((24.+44.*position.z)/max(.1,-mv.z),1.,17.);
          opacity=smoothstep(.876,1.,uGates[id])*(.95-.91*age)*.79;
        }
      `,fragmentShader:`
        varying float opacity;
        void main() {
          gl_FragColor=vec4(.67,.85,.857,opacity*(1.-smoothstep(.07,.5,length(gl_PointCoord-.5))));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),i=new ut(e,s);return i.frustumCulled=!1,i}update(t,e,s){const i=this.clock.value,o=H.getState().quality==="fast";this.first&&(this.level=t),this.level=C.damp(this.level,t,3.5,s),this.slide.value=this.level/3;for(let c=0;c<3;c++){const a=c<t,n=this.first?Number(a):C.clamp(this.flow.value.getComponent(c)+(a?1:-1)*s*1.33,0,1);this.flow.value.setComponent(c,n),this.fall[c].forEach(r=>r.visible=n>.01),this.lights[c].emissive.setHex(a?7143393:16738073),this.lights[c].emissiveIntensity=a?4.6:.78+.26*Math.cos(i*1.73),this.gate[c].position.y=C.smoothstep(n,0,.87)*1.374-.043}this.handle.rotation.z=-this.level*2.62,this.wheelAngle=(this.wheelAngle-s*(.29*this.level+(e?.26:0)))%(Math.PI*2),this.wheel.rotation.x=this.wheelAngle,this.spume.visible=t>0&&!o,this.light.intensity=this.level*1.04,this.haze.forEach((c,a)=>{const n=a%3,r=(i*.445+a*.7188)%1,l=this.flow.value.getComponent(n);c.visible=!o&&l>.81,c.visible&&(c.position.set((n-1)*2.69+Math.sin(i*.68+a*1.297)*1.041+r*.45,-.74+r*(1.417+.41*(a%4)),-10.15+r*1.846+Math.cos(a*5.32)*.853),c.material.opacity=.28*Math.sin(r*Math.PI)*l,c.material.rotation=r*2.6+.78*a)}),this.first=!1}reflect(t,e,s){this.mirror.render(t,e,s,this.river)}dispose(){this.mirror.dispose()}}const Aa=M,{smoothstep:Fa}=C,Zs=[[-15.221,4.882],[16.986,4.768],[-8.15,-8.667],[16.51,-6.876],[-17.18,3.212],[17.74,10.35],[-18.853,-3.86]];function Wa(u){const{cols:t,rows:e,step:s,x0:i,z0:o,cells:c}=u.grid,a=new Uint8Array(t*e*4),n=[];for(let l=-5;l<=5;l++)for(let h=-5;h<=5;h++)h*h+l*l<=25&&n.push([h,l,Math.exp(-.51*Math.hypot(h,l))]);for(let l=0;l<e;l++)for(let h=0;h<t;h++){const p=i+(h+.5)*s,d=o+(l+.5)*s;let f=0,g=0;for(const[y,w,v]of n){const x=c[l+w]?.[h+y];(x==="1"||x==="2")&&(f=Math.max(f,v))}for(const[y,w]of Zs)g+=Math.exp(-.53*((y-p)**2+(w-d)**2));const m=(l*t+h)*4;a[m]=Math.round(f*255),a[m+1]=Math.min(255,Math.round(g*255)),a[m+2]=Math.round(u.height({x:p,z:d})*51),a[m+3]=255}const r=new Ot(a,t,e);return r.magFilter=r.minFilter=At,r.needsUpdate=!0,r}class Ta{constructor(t){this.mesh=t,t.geometry.computeBoundingSphere();const e=new et;this.transforms=new Float32Array(t.instanceMatrix.array),this.order=new Int32Array(t.count).fill(-1),t.instanceMatrix.setUsage(xt),t.frustumCulled=!1;for(let s=0;s<t.count;s++){t.getMatrixAt(s,e);const i=t.geometry.boundingSphere.clone().applyMatrix4(e).applyMatrix4(t.matrixWorld);i.radius+=i.radius>2?3.63:.85,this.spheres.push(i)}}transforms;spheres=[];order;cull(t,e,s){let i=0,o=!1;const c=this.mesh.instanceMatrix.array;for(let a=0;a<this.spheres.length;a++){const n=this.spheres[a];if(!(!t.intersectsSphere(n)||e.distanceToSquared(n.center)>(s+n.radius)**2)){if(this.order[i]!==a){this.order[i]=a,o=!0;for(let r=0;r<16;r++)c[16*i+r]=this.transforms[16*a+r]}i++}}this.mesh.count=i,this.mesh.visible=!!i,o&&(this.mesh.instanceMatrix.needsUpdate=!0)}}class fr{constructor(t,e,s,i){this.map=s,this.player=i,this.field=Wa(s),this.ride=new Pa(t),this.whitewater=new Ca(t,e,this.clock);const o=new Set;t.updateMatrixWorld(!0),e.updateMatrixWorld(!0);for(const r of[t,e])r.traverse(l=>{if(!(l instanceof P)||!l.material||l.name.startsWith("Cascade")||l.name.startsWith("GateLight")||!l.name&&!(l instanceof ct))return;const h=l.material;if(!h.isMeshStandardMaterial||h.name==="Stream")return;const p=/^(Needles|Frond|October)$/.test(h.name),d=/^(OctoberRust|Fernwood|Kelp|Forsythia|Moss|Frond|Lichen)$/.test(h.name),f=/^(RidgeFir|BlueFir|OldPine|Layer|Crest|Far|DeepWater)$/.test(h.name),g=/^(Earth|Silt|Leaves|Granite|Lichen|WetStone)$/.test(h.name);if(l.receiveShadow=!f,l.castShadow=!d&&!f&&!/^(Navigation|Status|Lamp|Wire|Rope|Silt|Amber|amber|Glass)$/.test(h.name),l instanceof ct&&this.groves.push(new Ta(l)),l.name.startsWith("BusLight")){l.material=this.cable;return}if(l.name.startsWith("LockState")&&this.lock.push(l),o.has(h)||(o.add(h),p&&(h.transparent=!1,h.alphaTest=.266,h.depthWrite=!0,h.alphaToCoverage=!1,h.shadowSide=B,h.emissiveIntensity=.47),(p||d)&&(h.side=B),h.map&&(h.map.anisotropy=p?2:4),f))return;const m=p||d&&!g,y=/^(Needles|October|Bole|Trunk|Ochre)$/.test(h.name);h.onBeforeCompile=w=>{Object.assign(w.uniforms,{uSurvivor:{value:i},uTime:this.clock,uProfile:{value:this.field},uSeason:this.season,uPhoto:this.photo});const v=m?`
          #ifdef USE_INSTANCING
          vec3 plant=(instanceMatrix*vec4(transformed,1.)).xyz;
          float wave=sin(uTime*1.146+dot(plant.xz,vec2(.622,.466))) + .4*sin(2.37*uTime+plant.z*2.47);
          float strength=(.012+.024*clamp(uSeason.z,0.,2.))*wave;
          transformed.xz+=vec2(1.,.41)*strength*min(1.5,.254+position.y*.157);
          #endif
        `:"",x=y?`
          #ifdef USE_INSTANCING
            vec3 foot = instanceMatrix[3].xyz;
            vec3 delta = foot-uSurvivor;
            float toward=smoothstep(.27,1.46,delta.z);
            float side=1.-smoothstep(4.85,6.73,abs(delta.x));
            float wide=1.-smoothstep(17.05,26.0,cameraPosition.y-uSurvivor.y);
            float away=1.-smoothstep(11.,15.56,delta.z);
            vCut=toward*side*wide*away*(1.-min(1.,uPhoto));
          #endif
        `:"";w.vertexShader=`uniform float uTime,uPhoto; uniform vec3 uSurvivor; uniform vec4 uSeason; varying vec3 vForest;varying float vCut;
`+w.vertexShader.replace("#include <project_vertex>",`vCut=0.;
`+x+v+`
#include <project_vertex>
 vForest=cameraPosition+(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;`),w.fragmentShader=De+`
          uniform vec3 uSurvivor;
          uniform float uPhoto, uTime;
          uniform sampler2D uProfile;
          uniform vec4 uSeason;
          varying vec3 vForest;
          varying float vCut;
        `+w.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          vec3 eye=uSurvivor+vec3(0.,1.,0.);
          vec3 ray=normalize(cameraPosition-eye);
          vec3 diff=vForest-eye;
          float dist=dot(ray,diff);
          float sideGap=length(diff-ray*dist);
          ${p||m?`if(uPhoto>1.5) {
            vec3 fromLens=vForest-cameraPosition;
            // A free photo camera may stand on the opposite bank.
            float forward=uPhoto>2.5?clamp(length(cameraPosition-eye),1.17,3.21):length(cameraPosition-eye);
            float nearLens=length(fromLens);
            // Wind moves individual cards through the near plane. Clear the
            // boughs between the shoulder pivot and the lens, keeping the shadows.
            float fade=smoothstep(forward+.12,forward+.68,nearLens);
            if(fade<.01 || fade<grain(floor(gl_FragCoord.xy)))discard;
          }`:""}
          if(vCut>.91 && diff.y>-.61) discard;
          if(uPhoto<.5 && dist>.43 && vForest.y>uSurvivor.y+.286 && sideGap<1.27)discard;
          vec2 cell=(vForest.xz+vec2(23.,13.))/vec2(46.,28.4);
          vec3 field=texture2D(uProfile,cell).rgb;
          float base=1.-smoothstep(.03,1.44,abs(vForest.y-5.*field.b));
          float cloud=eddy(vForest.xz*.337+vec2(.037,.016)*uTime);
        `).replace("#include <alphatest_fragment>",`
          #include <alphatest_fragment>
          if(vCut>.014 && diff.y>-.59 && (vCut>diffuseColor.a*.85 || vCut>.69+grain(floor(gl_FragCoord.xy))*.17))discard;
        `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          float faceUp=max(0.,normalize(cross(dFdx(vForest),dFdy(vForest))).y);
          float stratum=eddy(vForest.xz*1.036+vForest.y*.86);
          float wet=smoothstep(.17,.7,stratum)*base*uSeason.w;
          roughnessFactor=mix(roughnessFactor,.203,wet*.83);
          diffuseColor.rgb*=.879+cloud*.244-.43*wet;
          ${g?"diffuseColor.rgb*=mix(vec3(.48,.53,.536),vec3(1.38,1.168,1.06),stratum);":""}
          float snow=uSeason.y*smoothstep(.22,.88,faceUp)*smoothstep(.11,.57,stratum+.21*cloud);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.657,.75,.82),snow*.866);
        `).replace("#include <opaque_fragment>",`
          outgoingLight*=1.-.66*field.r*base;
          outgoingLight+=field.g*base*vec3(.311,.112,.027)*(.915+.23*sin(uTime*9.7+vForest.z));
          ${p?"outgoingLight+=.21*diffuseColor.rgb*max(0.,dot(ray,normalize(vec3(-1.,.06,.19))))*uSeason.x;":""}
          #include <opaque_fragment>
        `)},h.customProgramCacheKey=()=>"pines5-"+Number(p)+"-"+Number(g)+"-"+Number(m)+"-"+Number(y)});const c=new ft().load("/jiangwan-twelve-nights/assets/combat/vfx/glow.png"),a=new ft().load("/jiangwan-twelve-nights/assets/combat/vfx/smoke.png");a.repeat.set(.188,.188),a.offset.set(.405,.405);for(const[r,l]of Zs){const h=new at(new nt({map:c,blending:I,transparent:!0,color:16757587,depthWrite:!1}));h.position.set(r,s.height({x:r,z:l})+(this.lamps.length<2?.48:this.lamps.length<=3?1.863:1.12),l),t.add(h),this.lamps.push(h)}for(let r=0;r<20;r++){const l=new at(new nt({map:a,transparent:!0,depthWrite:!1,color:r<8?11972773:13230566}));this.puffs.push(l),t.add(l)}const n=new P(new Xe(.442,.487,52),new lt({color:8781783,transparent:!0,side:B,depthWrite:!1,blending:I}));n.rotation.x=-Math.PI*.5,this.guide.add(n),this.pollen=this.motes(),t.add(this.guide,this.pollen)}ride;field;whitewater;clock=new S(0);photo=new S(0);season=new S(new j(1,0,0,0));frustum=new xi;pv=new et;groves=[];puffs=[];guide=new _;lamps=[];pollen;lock=[];cable=new ot({color:9850412,emissive:7677197});cameraTarget=new Aa;guiding=!1;motes(){const t=new Float32Array(4098);for(let o=0;o<t.length;o++)t[o]=Math.random();const e=new V;e.setAttribute("position",new Et(t,3));const s=new T({depthWrite:!1,transparent:!0,blending:I,uniforms:{uClock:this.clock,uBank:new S(this.player)},vertexShader:`
        uniform float uClock;
        uniform vec3 uBank;
        varying float light;
        void main(){
          vec3 p=position*vec3(27.,6.8,27.);
          float a=uClock*(.74+position.x)+p.x*3.;
          p.xz+=vec2(.37*uClock+.446*sin(a),.38*cos(a)+.13*uClock);
          p.xz=mod(p.xz-uBank.xz+13.5,27.)+uBank.xz-13.5;
          p.y=mod(p.y+.18*cos(a)-.168*uClock,6.8);
          light=smoothstep(.19,.87,p.y)*(1.-smoothstep(5.24,6.8,p.y))*(.188+.16*sin(a));
          p.y+=uBank.y;
          vec4 mv=viewMatrix*vec4(p,1.);
          gl_PointSize=clamp((13.+27.*position.y)/max(-mv.z,.03),1.,6.);
          gl_Position=projectionMatrix*mv;
          light*=smoothstep(1.,3.71,-mv.z);
        }
      `,fragmentShader:`
        varying float light;
        void main(){gl_FragColor=vec4(1.,.741,.338,light*(1.-smoothstep(.04,.49,length(gl_PointCoord-.5))));}
      `}),i=new ut(e,s);return i.frustumCulled=!1,i}update(t,e,s,i){const o=t.expedition,c=H.getState().quality==="fast",a=t.weather.isSnowing||t.weather.isColdWave,n=t.weather.isRaining;this.season.value.set(i,a?1:0,t.weather.windValue??.33,n?1:0),this.clock.value=e,this.ride.restore(),this.whitewater.update(t.journey.gates??0,!!t.journey.hydro,o.paused?0:s),this.cable.emissive.setHex(t.journey.hydro?8912862:16733731),this.cable.emissiveIntensity=t.journey.hydro?4:.777,this.lock.forEach(h=>h.visible=!!t.journey.gates),this.pollen.visible=!c&&!a&&!n;const r=Di(t),l=r?this.map.siteById.get(r).stand:Ni(t)?Ui:void 0;this.guiding=!!l,l&&(this.guide.position.set(l.x,this.map.height(l)+.048,l.z),this.guide.scale.setScalar(1+.109*Math.sin(e*3.2))),this.lamps.forEach((h,p)=>{const d=p<2;h.scale.setScalar((d?2.47:1.51)+.132*Math.sin(e*16+p)),h.material.opacity=(d?.76:.37)+.066*Math.cos(e*9+p*.91)+.357*(1-i)}),this.puffs.forEach((h,p)=>{const d=p<8;if(h.visible=!c||d,!h.visible)return;const f=(e*(d?.234:.018)+p*.273)%1;if(d){const g=this.lamps[p%2].position;h.position.set(g.x+.76*f*f,g.y+f*2.41,g.z+.064*Math.cos(e+p)),h.material.rotation=f*1.43+p,h.scale.setScalar(.439+f*1.49)}else h.position.set(f*62-31,3.016+2.818*Math.sin(p*.89+e*.17),p*7.51%32-13),h.scale.set(16+p%3*4,3.48,1);h.material.opacity=(d?.181:.126)*Math.sin(f*Math.PI)})}frame(t,e,s,i,o,c){const a=e.expedition,n=this.cameraTarget;if(a.gliding)this.ride.frame(t,a.gliding);else if(Hi(e))a.found==="sluice"?(t.position.set(-3.773,3.839,.279),n.set(t.aspect<1.6?2.872:3.926,5.731,-11.99)):(t.position.set(13.16,5.54,-3.36),n.set(17.983,5.758,-7.95)),t.lookAt(n);else{const r=Fa(i,1.09,3.31);this.ride.landed()&&s.set(a.pos.x,this.map.height(a.pos)+.36,a.pos.z),n.set(0,3.35,.412).lerp(s,1-r),n.y+=.38*(1-r),t.position.set(n.x+c+r*5.29,n.y+(10.03-r*2.14)*o*i,n.z+(9.41+r*.59)*o*i),t.lookAt(n)}}setPhotography(t,e=!1){this.photo.value=t?e?3:1:e?2:0,this.guide.visible=this.guiding&&!t}reflect(t,e,s){s.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.pv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse));const o=(H.getState().quality==="fast"?43:72)+Math.max(0,s.position.y-13);this.groves.forEach(c=>c.cull(this.frustum,s.position,o)),this.whitewater.reflect(t,e,s)}dispose(){this.field.dispose(),this.whitewater.dispose()}}const La=Object.assign({"./sweep/annex.json":()=>X(()=>import("./annex-EXyWndCB.js"),[]).then(u=>u.default),"./sweep/bazaar.json":()=>X(()=>import("./bazaar-Buexh6C9.js"),[]).then(u=>u.default),"./sweep/dam.json":()=>X(()=>import("./dam-Ds0YM1VC.js"),[]).then(u=>u.default),"./sweep/eastbank.json":()=>X(()=>import("./eastbank-n8QxLUk7.js"),[]).then(u=>u.default),"./sweep/fuel.json":()=>X(()=>import("./fuel-BFAP6oke.js"),[]).then(u=>u.default),"./sweep/harbour.json":()=>X(()=>import("./harbour-CNoxirx5.js"),[]).then(u=>u.default),"./sweep/hospital.json":()=>X(()=>import("./hospital-Cd7ky3uv.js"),[]).then(u=>u.default),"./sweep/market.json":()=>X(()=>import("./market-WXiOPzNj.js"),[]).then(u=>u.default),"./sweep/metro.json":()=>X(()=>import("./metro-Bx9-K6Ew.js"),[]).then(u=>u.default),"./sweep/police.json":()=>X(()=>import("./police-DVvQCaA6.js"),[]).then(u=>u.default),"./sweep/refuge.json":()=>X(()=>import("./refuge-BkCVwWoz.js"),[]).then(u=>u.default),"./sweep/residence.json":()=>X(()=>import("./residence-CQBlOPLQ.js"),[]).then(u=>u.default),"./sweep/ridge.json":()=>X(()=>import("./ridge-qw3LIdND.js"),[]).then(u=>u.default),"./sweep/warehouse.json":()=>X(()=>import("./warehouse-DevMuAqe.js"),[]).then(u=>u.default)});class Ys{constructor(t){this.data=t;const{cols:e,rows:s,runs:i,words:o}=t,c=atob(i),a=this.columns=new Uint32Array(e*s);let n=0,r=0;const l=()=>{let h=0,p=0;for(;;){if(n>=c.length||p>28)throw Error("Incomplete camera survey");const d=c.charCodeAt(n++);if(h|=(d&127)<<p,d<128)return h;p+=7}};for(;n<c.length;){const h=l(),p=l();if(h<1||r+h>a.length||p<0||p>=o.length)throw Error("Invalid camera survey");a.fill(o[p],r,r+h),r+=h}if(r!==a.length)throw Error("Truncated camera survey")}columns;static async load(t){const e=La["./sweep/"+t+".json"];return new Ys(await e())}solid(t,e,s,i){const{x0:o,z0:c,cols:a,rows:n,step:r,scale:l}=this.data,h=Math.max(0,Math.floor((t-o-i)/r)),p=Math.min(a-1,Math.floor((t-o+i)/r)),d=Math.max(0,Math.floor((s-c-i)/r)),f=Math.min(n-1,Math.floor((s-c+i)/r)),g=Math.max(0,Math.floor((e-i)/l)),m=Math.min(31,Math.floor((e+i)/l));if(g>m)return!1;const y=4294967295<<g&4294967295>>>31-m;for(let w=d;w<=f;w++)for(let v=h;v<=p;v++)if(this.columns[w*a+v]&y)return!0;return!1}hasView(t,e){const s=e.x-t.x,i=e.y-t.y,o=e.z-t.z,c=Math.hypot(s,i,o),a=Math.ceil(c/.087);for(let n=1;n<a;n++){const r=n/a;if(c*(1-r)<.398)break;if(this.solid(t.x+s*r,t.y+i*r,t.z+o*r,0))return!1}return!0}clip(t,e,s,i,o,c=.095){const a=Math.hypot(e.x,e.y,e.z),n=Math.max(1,Math.ceil(a/.061)),r={x:0,z:0};for(let l=1;l<=n;l++){const h=l/n,p=r.x=t.x+e.x*h,d=t.y+e.y*h,f=r.z=t.z+e.z*h;if(d<s.height(r)+.218||this.solid(p,d,f,c)||vs(p,d,f,c,i)||vs(p,d,f,c,o))return Math.max(0,(l-1)/n-.014/a)}return 1}}function vs(u,t,e,s,i){return!!i&&u>=i.min.x-s&&u<=i.max.x+s&&e>=i.min.z-s&&e<=i.max.z+s&&t>=i.min.y-s&&t<=i.max.y+s}function Ra(u,t,e){const s=Math.cos(e),i=Math.sin(e);return{x:-s*u-i*t,z:i*u-s*t}}function mr(u){return((180-u*180/Math.PI)%360+360)%360}function vr(u,t,e){const s=u-Math.atan2(e.x-t.x,e.z-t.z);return Math.atan2(Math.sin(s),Math.cos(s))*180/Math.PI}const Ia=["KeyJ","KeyL","KeyI","KeyK"],gs={eastbank:Math.PI,ridge:Math.PI,bazaar:3.031,dam:2.437,harbour:2.624,metro:2.336,market:-1.49,hospital:1.629,residence:.386,fuel:1.457,police:-2.645,warehouse:2.239},ke=(u,t,e)=>Math.max(t,Math.min(e,u));class qa{active=!1;quiet=!1;heading=Math.PI;pitch=.181;distance=3.26;manual=0;held=new Set;listeners=new Set;steering=new Set;bearings=new Set;drag;seen=!1;zone="market";subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});get=()=>this.active;compact=()=>this.active&&this.quiet;interfaceMode(){this.active&&(this.quiet=!this.quiet,this.notify())}observe(t){return this.bearings.add(t),t(this.heading),()=>{this.bearings.delete(t)}}aim(){for(const t of this.bearings)t(this.heading)}steer(t){return this.steering.add(t),()=>{this.steering.delete(t)}}refresh(){for(const t of this.steering)t()}notify(){for(const t of this.listeners)t()}prepare(t){this.zone=t,this.distance=3.26,this.pitch=t==="ridge"?-.104:t==="bazaar"?-.154:t==="metro"?.167:t==="dam"?.139:t==="fuel"||t==="market"||t==="police"?.104:.158,this.heading=gs[t],this.seen=!1,this.manual=0,this.release(),this.active&&(this.active=!1,this.notify())}toggle(t){!t?.ready||t.paused||t.arrival||t.boarding||t.gliding||t.found||(this.release(),this.active=!this.active,this.active&&(!this.seen&&t.elapsed>0&&(t.moving||t.searching||t.elapsed>16)?this.heading=t.heading:this.seen||(this.heading=gs[this.zone]),this.seen=!0,this.manual=0),this.notify(),this.refresh())}direction(t,e){return this.active?Ra(t,e,this.heading):{x:t,z:e}}key(t,e){return!this.active||!Ia.some(s=>s===t)?!1:(e?this.held.add(t):this.held.delete(t),!0)}release(){this.drag=void 0,this.held.clear()}wheel(t){this.distance=ke(this.distance+t*.00278,1.71,4.94)}down(t,e,s){this.drag={x:t,y:e,id:s,rotating:!1}}move(t,e,s,i){const o=this.drag;if(!o||o.id!==s||!o.rotating&&Math.hypot(t-o.x,e-o.y)<4)return;const c=3.78/Math.max(440,i);this.nudge((o.x-t)*c,(e-o.y)*c*.78),o.rotating=!0,o.x=t,o.y=e}up(t){if(this.drag?.id!==t)return!1;const e=this.drag.rotating;return this.drag=void 0,e}nudge(t,e){this.manual=2.82,this.heading+=t,this.pitch=ke(this.pitch+e,-.416,1.014),t&&this.refresh()}step(t,e){if(!this.active||t.paused)return;this.manual=Math.max(0,this.manual-e);const s=Number(this.held.has("KeyJ"))-Number(this.held.has("KeyL")),i=Number(this.held.has("KeyK"))-Number(this.held.has("KeyI"));if(s||i)this.nudge(s*e*2.425,i*e*1.23);else if(!this.drag&&!this.manual&&(t.path.length&&t.moving||t.searching)){const o=t.heading-this.heading,c=Math.atan2(Math.sin(o),Math.cos(o));this.heading+=ke(c,-.95,.95)*(1-Math.exp(-e*3.66))}}}const it=new qa,gr=()=>Bs.useSyncExternalStore(it.subscribe,it.get),yr=()=>Bs.useSyncExternalStore(it.subscribe,it.compact);function wr(u){return!!u?.ready&&it.active&&!(u.arrival||u.boarding||u.gliding||u.coach)}const{damp:Ht,lerp:Pe,clamp:ys,smoothstep:Gt}=C,ja=new M(0,1,0),_e=new M,Vt=new M,ee=new bt;class xr{constructor(t,e,s){this.volume=t,this.map=e;const i=e.siteById.get(Gi);if(i){const{x:o,z:c}=i.pos,a=e.height(i.pos);this.drop=new bt(new M(o-.611,a,c-.587),new M(o+.611,a+1.094,c+.587))}Hs(s,this.fade)}eye=new M;offset=new M;frame=new M;fade=new S(1);drop;first=!0;arm=1;hidden=!1;height=1;shoulder=0;gait=0;stride=0;pin;reset(){this.first=!0,this.fade.value=1,this.hidden=!1,this.pin=void 0}labelVisible(t,e,s,i){return this.volume.hasView(t.position,{x:e,y:i,z:s})}render(t,e,s,i){const o=e.expedition,c=e.arms.active,a=o.sneaking&&!c;o.paused&&(s=0,it.release()),it.step(o,s),it.aim();const n=it.heading,r=it.pitch,l=H.getState().shake,h=this.map.height(o.pos),p=o.district==="ridge"?Gt(o.pos.z,6.327,11.611)*Gt(-Math.cos(n),.566,.968)*.826:o.district==="bazaar"?Gt(o.pos.z,5.87,11.81)*Gt(-Math.cos(n),.43,.96):0,d=(o.searching?1.035:a?1.065:1.339)+p*(c?0:.428),f=c?1:0;this.first&&(this.height=h+d,this.shoulder=f,this.stride=0),this.height=Ht(this.height,h+d,13.8,s),this.shoulder=Ht(this.shoulder,f,13.9,s),this.stride=Ht(this.stride,o.moving&&!c&&l?1:0,13,s),this.gait+=s*(a?6.61:10.97)*this.stride;const g=ys(r+this.shoulder*.016-(l?i*.035:0),-.42,1.025),m=Pe(it.distance,Math.min(2.1,it.distance*.632),this.shoulder);this.eye.set(o.pos.x,this.height+Math.sin(this.gait*2)*this.stride*(a?.008:.017),o.pos.z);const y=re(o);y&&(ee.min.set(y.x-24,-.7,-11.86),ee.max.set(y.x+8.87,3.65,-8.48)),_e.set(Math.sin(n)*Math.cos(g),-Math.sin(g),Math.cos(n)*Math.cos(g));const w=Pe(.519,.584,this.shoulder)+Math.cos(this.gait)*this.stride*.011;this.offset.set(-Math.cos(n)*w,.056,Math.sin(n)*w).addScaledVector(_e,-m);const v=this.volume.clip(this.eye,this.offset,this.map,this.drop,y?ee:void 0);this.arm=this.first?v:Math.min(v,Ht(this.arm,v,5.18,s)),this.frame.copy(this.eye).addScaledVector(this.offset,Math.max(.012,this.arm));const x=this.arm*m,b=(1-this.arm)*w*.651;b>.006&&x>.79&&(Vt.set(-Math.cos(n)*b,0,Math.sin(n)*b),this.frame.addScaledVector(Vt,this.volume.clip(this.frame,Vt,this.map,this.drop,y?ee:void 0))),t.position.copy(this.frame),this.hidden=x<(this.hidden?1.143:.987);const z=this.hidden?0:1;this.fade.value=this.first||x<.645?z:Ht(this.fade.value,z,32,s),Math.abs(this.fade.value-z)<.003&&(this.fade.value=z),this.first=!1,Vt.copy(this.frame).add(_e),t.up.copy(ja),t.lookAt(Vt);const k=Pe(56.2+p*12.44,46.93,this.shoulder)+ys(1.6-t.aspect,0,.65)*10+6.84*(1-Gt(x,.93,1.934));Math.abs(t.fov-k)>.008&&(t.fov=k,t.updateProjectionMatrix()),this.pin?.isConnected||(this.pin=document.querySelector("[data-roaming-compass]")??void 0),this.pin&&this.pin.setAttribute("transform","rotate("+(180-n*180/Math.PI)+")")}}const{smoothstep:se,lerp:ws}=C,Js=16747318,Qs=7723519;function Ba(u){const t=[];for(const e of[-18,-14,-10,-6,-2,2,6,10,14,18])for(const s of[-6.15,1.28,6.33,10.97]){const i=e<0==s<1;t.push([e,s,4.31,i?Js:Qs,4.41,(e+22+Math.floor(s))%3===0?.155:.49])}for(const e of[-16,-8,8,16])for(const s of[-3.65,4.1])t.push([e,s+.98,2.7,16756569,2.11,.62]);for(const[e,s]of[[4.36,8.74],[-8.44,11.45],[14.01,-3.57]])t.push([e,s+.99,1.3,7208959,2.41,.85]);return t.push([-15.46,12.39,1.7,6933759,4.29,.91]),Vs(u,t)}const Ea=`
  varying vec3 vAt;
  uniform sampler2D uAir;
  uniform vec3 uTraveler;
  uniform vec4 uPower;
  uniform float uStudio;
  float dustHash(vec2 p){
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
    q+=dot(q,q.yzx+19.19);
    return fract((q.x+q.y)*q.z);
  }
  float marbling(vec2 p) {
    vec2 d=fract(p);d=d*d*(3.-2.*d);
    vec2 a=floor(p);
    return mix(mix(dustHash(a),dustHash(a+vec2(1.,0.)),d.x),
      mix(dustHash(a+vec2(0.,1.)),dustHash(a+1.),d.x),d.y);
  }
`,Oa=`
  #include <clipping_planes_fragment>
  if(uStudio<.5 && vAt.y>.43){
    vec3 dx=vAt-uTraveler-vec3(0.,1.02,0.);
    vec3 dir=normalize(cameraPosition-uTraveler-vec3(0.,1.02,0.));
    float range=dot(dir,dx);
    float radius=length(dx-dir*range);
    if(range>.031 && radius<1.61 && dustHash(floor(gl_FragCoord.xy))>smoothstep(.69,1.61,radius))discard;
    if(vAt.z>12.42 && vAt.y>1.69 && cameraPosition.z>12.26)discard;
  }
  vec4 atlas=texture2D(uAir,(vAt.xz+vec2(21.,10.))/vec2(42.,24.));
  float circuit=mix(uPower.x,uPower.y,smoothstep(-1.31,1.31,vAt.x));
  float lower=1.-smoothstep(.03,.89,vAt.y);
  float tide=lower*smoothstep(.29,.71,marbling(vAt.xz*.73)+.136*(marbling(vAt.xz*5.43)-.5));
  float trainMask=1.-smoothstep(-8.55,-4.89,vAt.z);
  float carLeft=vAt.x-uPower.z;
  float carLit=smoothstep(-25.,-21.,carLeft)*(1.-smoothstep(7.,8.24,carLeft));
`,Da=`
  vec3 pool=atlas.rgb*mix(.36,1.17,circuit)*(.23+.89*lower);
  vec3 flooring=vec3(.076,.078,.094)+diffuseColor.rgb*.91;
  // Suppress the unfiltered key light on tile. The oblique reflector supplies the grazing lobe.
  outgoingLight-=reflectedLight.directSpecular*.76*lower;
  outgoingLight+=pool*flooring;
  outgoingLight+=.24*pool*tide;
  outgoingLight*=1.-.71*atlas.w*lower;
  outgoingLight+=vec3(.013,.044,.058)*(.48+.52*circuit);
  float headLight=exp(-.091*pow(max(0.,abs(carLeft-9.6)),2.));
  outgoingLight+=trainMask*(vec3(.77,.49,.225)*carLit*(.19+.18*abs(sin(.618*carLeft)))+vec3(.57,.44,.283)*headLight)*(.18+.38*lower);
  if(vAt.y<.046 && vAt.z>-8.36){
    float wave=abs(fract(.5*(vAt.x+uPower.w*1.44))-.5);
    float signal=step(.387,wave)*(1.-smoothstep(.01,.065,abs(vAt.z+7.84)));
    outgoingLight+=vec3(.08,.47,.34)*signal*min(uPower.x,uPower.y);
  }
`,Na=`
    if(uMirror>.01 && vAt.y<.037 && vAt.y>-.02){
      vec4 cameraUV=uMirrorProjection*vec4(vAt,1.);
      vec2 uv=cameraUV.xy/cameraUV.w*.5+.5;
      vec3 v=normalize(cameraPosition-vAt);
      float grazing=pow(1.-abs(v.y),3.);
      float trace=uMirror*grazing*(.14+.57*tide);
      vec2 delta=vec2(marbling(vAt.xz*11.51)-.5,marbling(vAt.zx*11.83)-.5)*.014;
      vec3 reflection=texture2D(tReflection,uv+delta).rgb*.56;
      reflection+=.22*(texture2D(tReflection,uv+delta*1.83+vec2(.002,-.004)).rgb+
        texture2D(tReflection,uv-delta*1.51+vec2(.002,.003)).rgb);
      outgoingLight=mix(outgoingLight,reflection,trace);
    }
`;class br{power=new j(0,0,-60,0);studio=new S(0);mirror=new Bt(.01);field;deck=new _;roof=new _;train=new _;left=new _;right=new _;signs=new _;clock=new S(0);front=new Y(16763257,13.6,10.5,1.37);cabin=new Y(16763792,5.18,5.28,1.7);probes=[new Y(16732194,7.4,5.22,1.53),new Y(16732194,7.4,5.22,1.53)];goal=new _;rings=[];fluorescents=[];positions=[[-17.98,3.2],[16.93,-1.17]];player;constructor(t,e,s,i){this.field=Ba(s),this.player=i;const o=new Set,c=[];e.traverse(n=>{n instanceof P&&c.push(n)});for(const n of c){const r=n.name,l=r.startsWith("Deck"),h=r.startsWith("Roof"),p=/^(Train|Door)/.test(r);l&&this.deck.add(n),h&&this.roof.add(n),r.startsWith("Signs")&&this.signs.add(n),r.startsWith("Train")&&this.train.add(n),r.startsWith("DoorL")&&this.left.add(n),r.startsWith("DoorR")&&this.right.add(n);let d=n.material;(h&&/Led|Lamp/.test(d.name)||l)&&(d=n.material=d.clone(),h&&this.fluorescents.push({mat:d,side:r.startsWith("RoofW")?1:2,intensity:d.emissiveIntensity})),n.castShadow=!h&&!l&&!/^(Signs|Dust|Way)/.test(r)&&!/(Wire|Lamp|Led|Status|Beacon)/.test(r),n.receiveShadow=!h,!o.has(d)&&(o.add(d),d.map&&(d.map.anisotropy=4),/Moss|Kelp|Straw/.test(d.name)&&(d.side=B),d.name==="Glass"&&(d.roughness=.24),!h&&d.emissiveIntensity>1&&(d.emissiveIntensity*=.66),d.customProgramCacheKey=()=>l?"deck-reflection-1":"metro-station-1",d.onBeforeCompile=f=>{Object.assign(f.uniforms,{uAir:{value:this.field},uPower:{value:this.power},uStudio:this.studio,uTraveler:{value:i}}),l&&Object.assign(f.uniforms,this.mirror.uniforms),f.vertexShader=`varying vec3 vAt;
`+f.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAt=(modelMatrix*vec4(transformed,1.)).xyz;`);const g=l?`uniform sampler2D tReflection; uniform mat4 uMirrorProjection; uniform float uMirror;
`:"";f.fragmentShader=Ea+g+f.fragmentShader.replace("#include <clipping_planes_fragment>",Oa).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(max(roughnessFactor,.384*lower),.28,tide*.48);diffuseColor.rgb*=1.-tide*.34;`).replace("#include <opaque_fragment>",Da+(l?Na:"")+`
#include <opaque_fragment>`)},p&&d.name==="Beacon"&&(d.toneMapped=!1))}this.front.position.set(8.85,1,-9.21),this.cabin.position.set(1.1,2.33,-9.18),this.train.add(this.left,this.right,this.front,this.cabin);for(const n of[-1,1]){const r=me(8.1,1.43,16770222,.36);r.rotation.z=Math.PI*.475,r.position.set(8.46,.65,-10.02+n*1.078),this.train.add(r)}for(let n=0;n<this.probes.length;n++){const[r,l]=this.positions[n];this.probes[n].position.set(r,2.39,l),t.add(this.probes[n])}const a=Qe(this.clock,i,16633486);t.add(this.deck,this.roof,this.train,this.signs,this.goal,a);for(const n of[-14,-6,6,14])for(const r of[-6.03,6.4]){const l=me(4.27,1.64,n<0==r<1?Js:Qs,.084);l.position.set(n,4.22,r),t.add(l)}for(let n=0;n<2;n++){const r=new P(new Xe(.81,.855,48),new lt({color:7798729,transparent:!0,depthWrite:!1,side:B,blending:I}));r.rotation.x=-Math.PI/2,this.rings.push(r),this.goal.add(r)}}update(t,e){this.clock.value=e;const s=t.expedition,i=t.journey.rail??0,o=re(s);this.train.visible=!!o&&o.x>-31&&o.x<48,this.train.position.x=o?.x??-60,this.train.position.y=o?Math.min(1,Math.abs(o.x)*.25)*.011*Math.sin(o.x*2.49):0,this.right.position.x=.84*(o?.doors??0),this.left.position.x=-this.right.position.x,this.power.set(i&1?1:0,i&2?1:0,this.train.position.x,e);for(const[r,l]of this.probes.entries()){const h=!!(i&r+1);l.intensity=h?9:5.2+3.6*Math.sin(e*5.77),l.color.setHex(h?6422503:16726804)}for(const r of this.fluorescents)r.mat.emissiveIntensity=r.intensity*(r.side&i?.97:.32+.036*Math.sin(e*34));const c=Vi(t),[a,n]=c?this.positions[c==="west"?0:1]:[ns.x,ns.z];this.goal.position.set(a,.056,n);for(const[r,l]of this.rings.entries()){const h=r?e*.52%1:0;l.material.opacity=r?.82*(1-h):.89,l.scale.setScalar((c?1.35:1)+h*.66)}}board(t,e,s){const i=re(e),o=i.film,c=C.clamp((o-.1)/1.72,0,1),a=ws(e.pos.x,0,se(o,0,.91))+i.x,n=ws(e.pos.z,-9.67,c),r=Math.PI-1.75*se(o,1.69,2.75)-.95*se(o,3.28,4.93);t.pose(o<1.8?"SlowlyWalk":"StandingIdle_03",s,a,n,r,1.24),t.root.position.y=se(c,.35,.61)*.048+this.train.position.y,this.player.copy(t.root.position)}frame(t,e){const s=re(e),i=s.film;if(i<2.62)t.position.set(3.13-.45*i,1.57-.105*i,-5.024-.48*i),t.lookAt(-.19,1.19,-7.57-i*.71);else if(i<5.56){const o=i-2.62;t.position.set(s.x+2.61-.196*o,1.48+.04*o,-10.38+.268*o),t.lookAt(s.x-.08,1.404+.049*o,-9.29)}else{const o=i-5.56;t.position.set(17.59-.34*o,1.05+.11*o,-5.56+.14*o),t.lookAt(4.81+2.17*o,1.43,-8.91)}}setPhotography(t,e=!1){this.studio.value=t||e?1:0,this.goal.visible=!t}reflect(t,e,s){this.roof.visible=s.position.y<4.22,this.signs.visible=s.position.y<4.37,this.mirror.render(t,e,s,this.deck)}dispose(){this.field.dispose(),this.mirror.dispose()}}const Ce={morning:8.3,midday:13.1,dusk:18.3,night:22};function xe({hour:u,minute:t,period:e}){return!Number.isFinite(u+t)||u<0||u>=24||Ki(u)!==e?Number.isFinite(Ce[e])?Ce[e]:Ce.morning:u+Math.min(60,Math.max(0,t))/60}function Qt(u){const t=Math.min(1,Math.max(0,(Math.abs(u-12.7)-5.3)/1.94));return t*t*(3-2*t)}function Ua(u){return(u<5.85||u>19.58?0:Math.min(1,(u-5.85)*.76,(19.58-u)*.91))*(.5+.46*Math.cos((u-8.57)*.553)**2)}const Ha="P_EmployeeWall_06_0",Ga="P_EmployeeWall_09_0",Va="scene_Object014_02_0",Ka="scene_Object017_17_0",Xa=/^(P_Window_00155|G_Window_0015[67]_P)/,$a=/^(SP_Pre_Ornament_Guardrail|P_Decoration_0010[34]|P_Herb_|P_Weed|P_Grass)/,kt=(u,t)=>Math.abs(u-t)<.017;function Pt(u,t){const e=u.getObjectByName(t),s=e.geometry,i=s.getAttribute("position"),o=Array.from({length:i.count},(a,n)=>new M().fromBufferAttribute(i,n).applyMatrix4(e.matrixWorld)),c=s.index?Array.from(s.index.array):o.map((a,n)=>n);return{source:e,points:o,indices:c}}function ie(u,t,e=!0){const s=[];for(let i=0;i<u.indices.length;i+=3){const o=u.indices[i],c=u.indices[i+1],a=u.indices[i+2];(t(u.points[o])&&t(u.points[c])&&t(u.points[a]))===e&&s.push(o,c,a)}return s}class Za{constructor(t){this.model=t,this.tiles.name="EastConservatory",this.tiles.position.y=-6.98197,this.tiles.visible=!1}tiles=new _;surfaces=[];changeInstances=[];south=[];ready=!1;active=!1;removeSubset(t,e){const s=t.source,i=s.geometry.clone().setIndex(ie(t,e,!1));this.surfaces.push({mesh:s,before:s.geometry,after:i})}patch(t,e,s,i,o,c,a=!1){const{source:n,points:r}=t,l=ie(t,e);if(!l.length)throw new Error("Missing apartment surface "+s);const h=Math.min(...l.map(x=>r[x][i])),p=Math.max(...l.map(x=>r[x][i])),d=(c-o)/(p-h),f=n.geometry.clone().applyMatrix4(n.matrixWorld).setIndex(l),g=f.getAttribute("position"),m=f.getAttribute("uv"),y=l[0],w=l.find(x=>Math.abs(r[x][i]-r[y][i])>.1),v=w!==void 0&&m&&s!=="EmployeeGround_annex"?(m.getX(w)-m.getX(y))/(r[w][i]-r[y][i]):0;for(const x of new Set(l)){const b=r[x][i],z=o+(b-h)*d;i==="x"?g.setX(x,z):g.setZ(x,z),v&&m.setX(x,m.getX(x)+(b-h)*(d-1)*v)}this.add(f,n,s,a)}add(t,e,s,i=!1){t.computeBoundingBox(),t.computeBoundingSphere();const o=new P(t,e.material);o.name=s,o.castShadow=e.castShadow,o.receiveShadow=!0,this.tiles.add(o),i&&this.south.push(o)}moveInstances(t,e){const s=[],i=[],o=new et().makeTranslation(Me,0,0),c=t.matrixWorld.clone().invert().multiply(o).multiply(t.matrixWorld),a=t.geometry.boundingBox,n=new bt;let r=!1;for(let l=0;l<t.count;l++){const h=new et;t.getMatrixAt(l,h),s.push(h),n.copy(a).applyMatrix4(h.clone().premultiply(t.matrixWorld)),n.max.x>9.2&&n.min.x<14.68&&n.max.z>-10.48&&n.min.z<-3.94?(r=!0,e&&i.push(h.clone().premultiply(c))):i.push(h)}r&&this.changeInstances.push(l=>{const h=l?i:s;for(let p=0;p<h.length;p++)t.setMatrixAt(p,h[p]);t.count=h.length,t.instanceMatrix.needsUpdate=!0,t.computeBoundingSphere()})}build(){const t=this.model;t.updateMatrixWorld(!0);const e=Pt(t,Ha),s=Pt(t,Ga),i=Pt(t,Va),o=Pt(t,Ka),c=Pt(t,"P_EmployeeGround_06_0"),a=Pt(t,"P_EmployeeWall_11_0"),n=Pt(t,"scene_Object048_0"),r=v=>v.x>9.14,l=v=>kt(v.x,9.48)&&v.z>-10.51,h=v=>v.x>9.14&&v.y<1.02&&v.z>=-7.27&&v.z<=-5.21,p=rs.maxX+.3,d=Math.max(...c.points.map(v=>v.x)),f=(d+p)*.5;this.patch(c,()=>!0,"EmployeeGround_annex","x",d,f),this.patch(c,()=>!0,"EmployeeGround_annex","x",f,p),this.removeSubset(e,r),this.removeSubset(i,l),this.removeSubset(s,h);const g=ie(s,h),m=Math.min(...g.map(v=>s.points[v].z)),y=Math.max(...g.map(v=>s.points[v].z));for(const v of[0,Me]){const x=s.source.geometry.clone().applyMatrix4(s.source.matrixWorld),b=x.getAttribute("position");for(const z of new Set(g))b.setZ(z,-10.48+(b.getZ(z)-m)*6.25/(y-m));x.setIndex(g).translate(v,3,0),this.add(x,s.source,"EastWindow_Lintel")}for(const[v,x,b,z]of[[e,r,-10.48,-4.23],[i,l,-10.48,-3.93]])this.patch(v,x,"EastEntrance_North","z",b,-7.22),this.patch(v,x,"EastEntrance_South","z",-5.24,z);for(const[v,x]of[[e,r],[s,r],[i,l],[o,l]]){const b=v.source.geometry.clone().applyMatrix4(v.source.matrixWorld);b.setIndex(ie(v,x)).translate(Me,0,0),this.add(b,v.source,"EastWindow_"+v.source.name)}this.patch(i,v=>kt(v.z,-10.48),"NorthPanelBase","x",12.245,p),this.patch(o,v=>kt(v.z,-10.48),"NorthPanel","x",12.245,p);const w=rs.maxX;this.patch(e,v=>kt(v.z,-4.23),"SouthPanelBase","x",9.18,w),this.patch(i,v=>kt(v.z,-3.94)&&v.x>-2.5,"SouthOutsideBase","x",9.48,p),this.patch(a,v=>kt(v.z,-4.24)&&v.x>-2.5,"SouthPanel","x",9.18,w,!0),this.patch(n,v=>kt(v.z,-3.94)&&v.x>-2.5,"SouthOutside","x",9.48,p,!0),t.traverse(v=>{const x=v;!x.isInstancedMesh||!x.geometry.boundingBox||!x.visible||(Xa.test(x.name)?this.moveInstances(x,!0):$a.test(x.name)&&this.moveInstances(x,!1))}),t.add(this.tiles),this.ready=!0}setExpanded(t,e){if(this.active!==t){this.ready||this.build(),this.tiles.visible=this.active=t;for(const s of this.surfaces)s.mesh.geometry=t?s.after:s.before;for(const s of this.changeInstances)s(t);this.cutaway(e)}}cutaway(t){for(const e of this.south)e.visible=!t}dispose(){for(const t of this.surfaces)(this.active?t.before:t.after).dispose()}}const xs=new bt(new M(-25,-2,-32),new M(24,16,16)),bs=new bt(new M(-.82,-1,-20.91),new M(11.65,7,-18.52)),Ya=new bt(new M(-4.78,-1,-3.76),new M(-.55,5,1.38));class Mr{constructor(t,e){this.model=t,this.sightline=e,this.annex=new Za(t),t.position.y=qs.sceneYOffset,t.updateMatrixWorld(!0);const s=new et,i=new et,o=new bt;let c=null;t.traverse(a=>{const n=a;if(!n.isMesh)return;const{name:r}=n,l=Dt(n),h=l[0];if(/Xmas|^Pb_shop|^P_InformationBoard_001|^P_DoorFrame_005|^P_DoorSash_020|^P_Lamp_002/i.test(r)||/Xmas/i.test(h.name)){n.visible=!1;return}const p=n.userData.layer==="terrain"||/Sidewalk|EmployeeGround/.test(r),d=/Weed|Grass|Herb_|FallenLeaves/i.test(r),f=/Sidewalk/.test(r);n.castShadow=!p&&!d&&!/MergedFootline|Window|Carpet|Newspaper|PaperDecal/.test(r),n.receiveShadow=!0,/^P_(Lamp|WallLamp)/.test(r)&&this.lights.push(...l),/^P_EmployeeWall_(07|11)|^scene_Object048|^P_Cupboard|^P_VentilationFan|^P_WaterPipe|^scene_MergedFootline_Metal/.test(r)&&this.facade.push(n),f?n.position.y+=.0355:/EmployeeGround_01/.test(r)?n.position.y+=.0098:/P_Chair_015/.test(r)?n.position.y-=.1768:/P_WallLamp_001/.test(r)?n.position.y-=2.02:/P_ClothesHanger_010/.test(r)?n.position.y-=1.08:/P_Cabinet_015/.test(r)?n.position.y-=.05:/P_BarCounter/.test(r)?n.position.y+=.08:/P_BBQbox|P_ToolTable|P_Chair_002|P_FlowerPot_00[35]_S1_M0[123]|G_Potting/.test(r)?n.position.y+=.04:/P_Facility_00112|^P_FlowerPot_006/.test(r)&&(n.visible=!1);const g=n,m=n.geometry.boundingBox;if(g.isInstancedMesh&&m){h.name.includes("CMN_Asphalt")&&(c=g);let y=0,w=0;for(let v=0;v<g.count;v++)if(g.getMatrixAt(v,s),o.copy(m).applyMatrix4(i.multiplyMatrices(g.matrixWorld,s)),!!o.intersectsBox(xs)&&!(d&&(o.intersectsBox(Ya)||o.intersectsBox(bs)))&&!(r.includes("GarbageBag")&&o.intersectsBox(bs))){if(r.startsWith("P_Socket_001")&&o.min.z>-5){const x=g.matrixWorld.clone().invert().multiply(new et().makeTranslation(0,-.49,0)).multiply(g.matrixWorld);s.premultiply(x),g.setMatrixAt(v,s)}r.includes("G_DecoA_005")&&o.max.y<1.1&&w++,y!==v&&g.setMatrixAt(y,s),y++}g.count=y,r.includes("G_DecoA_005")&&this.trim.push({mesh:g,count:y,interiorCount:w}),g.instanceMatrix.needsUpdate=!0,y===0?n.visible=!1:g.computeBoundingSphere()}else m&&!o.copy(m).applyMatrix4(n.matrixWorld).intersectsBox(xs)&&(n.visible=!1);if(n.visible&&r.startsWith("P_RoadIns_00133_")&&g.count===1){const y=h.clone();y.transparent=!0,y.depthWrite=!1,n.material=y,this.roadsideLamp.push(n),r.endsWith("_1")&&m&&(g.getMatrixAt(0,s),o.copy(m).applyMatrix4(i.multiplyMatrices(g.matrixWorld,s)),o.getCenter(this.lampCenter),this.lampCenter.y=1.5)}n.visible&&!p&&!d&&!/RoadIns|Carpet|Newspaper|PaperDecal/.test(r)&&e?.bind(n);for(const y of l)d&&(y.alphaTest=.32,y.alphaToCoverage=!0,y.side=B,y.metalness=0,y.roughness=.88,y.normalScale.setScalar(.44)),p&&(y.roughness=.96,y.metalness=.03);n.updateMatrix(),n.matrixAutoUpdate=!1}),c&&this.extendStreet(t,c),this.cutaway(!0)}annex;facade=[];lights=[];trim=[];roadsideLamp=[];lampCenter=new M;viewPoint=new M;inside=!1;lighting=-1;annexBound=!1;extendStreet(t,e){const s=new ct(e.geometry,e.material,100);s.name="StreetContinuation";const i=new et().makeScale(9,1,9);let o=0;for(let c=-5;c<5;c++)for(let a=-6;a<4;a++)i.setPosition(6.74772+c*9,-7.71,-4.50184+a*9),s.setMatrixAt(o++,i);s.receiveShadow=!0,t.add(s)}cutaway(t){if(this.inside!==t){this.inside=t,this.annex.cutaway(t);for(const e of this.facade)e.visible=!t;for(const e of this.trim)e.mesh.count=t?e.interiorCount:e.count}}setExpanded(t){this.annex.setExpanded(t,this.inside),t&&!this.annexBound&&(this.model.getObjectByName("EastConservatory")?.traverse(e=>{const s=e;s.isMesh&&!s.name.includes("EmployeeGround")&&this.sightline?.bind(s)}),this.annexBound=!0)}dispose(){this.annex.dispose()}clearSightline(t){if(!this.roadsideLamp.length)return;const e=this.viewPoint.copy(this.lampCenter).applyMatrix4(t.matrixWorldInverse),s=t.matrixWorld.elements[9],i=t.position.y/Math.max(.01,s),o=Math.abs(e.x*t.projectionMatrix.elements[0]/Math.max(.1,-e.z)),c=C.smoothstep(i+e.z,1.4,3.2),a=1-C.smoothstep(o,.89,1.15),n=1-c*a;for(const r of this.roadsideLamp)r.visible=n>.001,r.material.opacity=n}setPower(t,e){const s=t?e?2.7:.55:0;if(s!==this.lighting){this.lighting=s;for(const i of this.lights)i.emissiveMap||i.emissive.set("#864c23"),i.emissiveIntensity=s}}}const Ja=`
  varying vec2 vFloor;
  uniform vec4 uClimate; // time, sheet water, snow, interior sun
  uniform vec4 uPractical; // night, power, yard fire, sun offset
  float pool(vec2 delta, float spread) {
    return exp2(-spread*dot(delta,delta));
  }
  float grit(vec2 p) {
    vec3 n = fract(p.xyx*vec3(.13451,.1031,.11369));
    n += dot(n,n.yzx+19.13);
    return fract((n.x+n.z)*n.y);
  }
  float stain(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f *= f*(3.-2.*f);
    return mix(mix(grit(i),grit(i+vec2(1.,0.)),f.x),
               mix(grit(i+vec2(0.,1.)),grit(i+1.),f.x),f.y);
  }
  float windowLight(vec2 v, vec2 extent) {
    float a = abs(v.x+.42*v.y);
    float b = abs(v.y-.36*v.x);
    float mask = (1.-smoothstep(extent.x-.10, extent.x+.10, a)) *
                 (1.-smoothstep(extent.y-.14, extent.y+.14, b));
    float bar = .14+.86*smoothstep(.016,.091,b);
    bar *= .21+.79*smoothstep(.02,.114,abs(a-.44*extent.x));
    return mask*bar;
  }
`,Qa=`
  vec2 ground = vFloor;
  float openSky = step(-3.938,ground.y);
  openSky = max(openSky, step(ground.x,-14.23));
  openSky = max(openSky, step(21.11,-ground.y));
  openSky = max(openSky, step(14.62,ground.x));
  float water = uClimate.y*openSky;
  float powder = uClimate.z*openSky;
  float grain = stain(ground*4.7);
  float worn = .46*stain(ground*.92)+.21*grain+.33*stain(ground*vec2(1.11,.43));
  // A broad drainage pattern, coarser aggregate and pinhead grit, with
  // derivative-based filtering at the much wider tower camera angle.
  float pixel = max(length(dFdx(ground)),length(dFdy(ground)));
  float aggregate = (stain(ground*21.)-.5)*(1.-smoothstep(.022,.061,pixel));
  float sand = (stain(ground*68.)-.5)*(1.-smoothstep(.011,.025,pixel));
  float scrape = (stain(ground*vec2(30.,8.))-.5)*(1.-smoothstep(.025,.054,pixel));
  float chip = aggregate*.82 + sand*.89 + scrape*.41;
  float drainage = worn + .096*chip + .081*(grain-.5);
  float puddle = smoothstep(.499,.584,drainage)*water;
  float dusting = smoothstep(.236,.61,drainage+.112*chip)*powder;
  float roughWear = .77+.27*worn+.18*grain+.83*chip*openSky;
  vec2 doorTrack = vec2(ground.x+3.32-.615*(3.47+ground.y),ground.y);
  float apron = step(-3.93,ground.y)*step(ground.y,2.984)*step(-11.745,ground.x)*step(ground.x,7.37);
  float path = (1.-smoothstep(.32,1.55,abs(doorTrack.x)+.41*chip+.68*(grain-.5)))*apron;
  diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.124,.085,.06),.74*path);
  dusting*=1.-.31*path;
  float ridge = (1.-smoothstep(.053,.14,abs(abs(doorTrack.x)-.456+.07*chip)))*path;
  diffuseColor.rgb *= 1.-.21*ridge;
  diffuseColor.rgb *= mix(1.,roughWear, .55+openSky*.45);
  diffuseColor.rgb *= 1.-.19*water-.36*puddle;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.74,.817,.87)*(.98+.32*chip), dusting);
`,tn=`
  vec2 p = vFloor;
  if(openSky>.5) {
    // Two stoves, a rotating ambulance beacon, and the near sodium posts.
    float pit = pool(p-vec2(-9.23,1.83),.75)+pool(p-vec2(6.19,1.61),.75);
    float sodium = pool(p-vec2(-10.84,3.65),.235)+pool(p-vec2(7.13,3.48),.235);
    float ambulance = pool(p-vec2(-14.12,8.53),.119)*uPractical.x;
    float em = sin(4.45*uClimate.x);
    vec3 flash = mix(vec3(.66,.023,.004),vec3(.024,.156,.94),step(.0,em));
    outgoingLight += flash * (.42*ambulance*em*em*em*em);
    outgoingLight += (vec3(1.,.29,.043)*pit*uPractical.z*(.58+.19*grain) +
                      vec3(.19,.114,.044)*sodium*uPractical.x)*(.81+.34*water);
    if(water>.01) {
      vec2 tile=p*2.91;
      vec2 center=vec2(grit(floor(tile)),grit(floor(tile)+8.))*.2+.4;
      float f=fract(uClimate.x*1.51+grit(floor(tile)+16.)*3.);
      float ring=abs(length(fract(tile)-center)-f*.38);
      float ripple=(1.-smoothstep(.0,.053,ring))*(1.-smoothstep(.035,.084,pixel));
      vec3 horizon=mix(vec3(.16,.204,.239),vec3(.076,.13,.172),uPractical.x);
      float accent=pool(p-vec2(-3.1,1.09),.218);
      horizon+=vec3(.22,.097,.042)*accent*(.19+.38*grain);
      outgoingLight+=horizon*puddle*(.24+grain*.22+ripple*(1.-f)*.82+.13*chip);
    }
    outgoingLight+=dusting*mix(vec3(.096,.122,.146),vec3(.027,.044,.085),uPractical.x)*(.96+.49*chip);
  } else {
    vec2 position = p - vec2(uPractical.w,.0);
    float sunbeam = windowLight(position-vec2(-3.61,-8.48),vec2(1.54,1.24))
                  + windowLight(position-vec2(-11.51,-9.16),vec2(1.84,1.31))
                  + windowLight(position-vec2(4.96,-6.55),vec2(2.38,1.4))
                  + windowLight(position-vec2(-5.28,-14.98),vec2(2.33,1.76));
    // Slender glazing bars cross the bay's ceramic floor. East light
    // travels across the walkway independently of the potting lamps.
    if (p.x > 9.47 && p.y < -4.22 && p.y > -10.48) {
      vec2 roof = (p - vec2(9.38+.74*uPractical.w, -10.47+uPractical.w*.63)) / vec2(.746,1.053);
      vec2 uv = abs(fract(roof+.5)-.5);
      float bar = min(smoothstep(.019,.11,uv.x),smoothstep(.022,.12,uv.y));
      float sun = uClimate.w * (.36 + bar*.66);
      outgoingLight *= 1. + sun*.56;
      outgoingLight += vec3(.167,.104,.039)*sun;
      outgoingLight += vec3(.036,.117,.089)*pool(p-vec2(12.,-9.47),.732)*uPractical.y;
    }
    float lamp = pool(p-vec2(-1.04,-9.84),1.34)+pool(p-vec2(4.43,-7.57),1.13)
               + pool(p-vec2(-7.89,-20.44),1.16);
    outgoingLight *= .904 + .61*uClimate.w*sunbeam;
    outgoingLight += vec3(.13,.089,.042)*uClimate.w*sunbeam;
    outgoingLight += lamp * vec3(.146,.061,.012)*(.37+.63*uPractical.y);
  }
`;class en{climate=new S(new j(0,0,0,1));lamps=new S(new j(0,1,1,0));inject(t){t.uniforms.uClimate=this.climate,t.uniforms.uPractical=this.lamps,t.fragmentShader=Ja+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+Qa).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, .14, puddle*.95 + water*.05);`).replace("#include <opaque_fragment>",tn+`
#include <opaque_fragment>`)}update(t,e,s){const{isRaining:i,isColdWave:o,isSnowing:c}=t.weather,a=xe(t.time),n=1-Math.exp(-s*1.68),r=(o||c)&&!i,l=this.climate.value,h=this.lamps.value,p=i||r?0:Ua(a);l.set(e,l.y+(Number(i)-l.y)*n,l.z+(Number(r)-l.z)*n,l.w+(p-l.w)*n);const d=Math.max(Qt(a+.64),i?.48:.12,Qt(a)),f=C.clamp((a-13)*.168,-.97,.97);h.set(h.x+(d-h.x)*n,+!t.power.isPowerOff,.61+.097*Math.sin(e*11)+.062*Math.sin(e*24.3),h.w+(f-h.w)*n)}}const Ct=400,Ne=Ct/32,Ae=-16,Fe=-22,oe=u=>Math.max(0,Math.min(Ct-1,Math.floor(u*Ne)));class Sr{pixels=new Uint8Array(Ct*Ct);texture=new Ot(this.pixels,Ct,Ct,bi);light=new en;foot=new wt;plot=new j;edit=new j;constructor(){this.texture.magFilter=this.texture.minFilter=At}imprint(t,e,s){const i=oe(t.minX-Ae-s),o=oe(t.maxX-Ae+s),c=oe(t.minZ-Fe-s),a=oe(t.maxZ-Fe+s);for(let n=c;n<=a;n++){const r=Fe+(n+.5)/Ne,l=Math.max(0,t.minZ-r,r-t.maxZ);for(let h=i;h<=o;h++){const p=Ae+(h+.5)/Ne,d=Math.max(0,t.minX-p,p-t.maxX),f=e*Math.exp(-4.3*(d*d+l*l)/(s*s)),g=n*Ct+h;this.pixels[g]=Math.max(82,Math.round(this.pixels[g]*(1-f)))}}}rebuild(t,e=!1){this.pixels.fill(255);for(const s of Xi)(!e||s!==$i)&&this.imprint(s,.43,.77);if(e){for(const s of Zi)this.imprint(s,.43,.77);this.imprint({minX:14.38,maxX:14.68,minZ:-10.48,maxZ:-4.23},.43,.77),this.imprint({minX:9.18,maxX:14.68,minZ:-4.23,maxZ:-3.94},.43,.77)}for(const s of Yi)this.imprint(s,.51,.67);for(const s of js)this.imprint(s,.43,.63);for(const s of t){if(s.y!==0||s.key==="east-frame")continue;const i=s.equipment==="generator"?.19:s.equipment==="wind"?.04:.39,o=s.width*i,c=s.depth*i;this.imprint({minX:s.x-o,maxX:s.x+o,minZ:s.z-c,maxZ:s.z+c},.63,.68)}this.texture.needsUpdate=!0}bind(t,e=!1){t.traverse(s=>{const i=s;if(!(!i.isMesh||!e&&!/EmployeeGround|Sidewalk|Carpet/.test(i.name)&&i.userData.layer!=="terrain"))for(const o of Dt(i))o.onBeforeCompile=c=>{c.uniforms.uAmbient=new S(this.texture),c.uniforms.uFoot=new S(this.foot),c.uniforms.uPlot=new S(this.plot),c.uniforms.uEdit=new S(this.edit),c.vertexShader=`varying vec2 vFloor;
`+c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
            vec4 contactPoint = vec4(transformed, 1.);
            #ifdef USE_INSTANCING
              contactPoint = instanceMatrix * contactPoint;
            #endif
            vFloor = (modelMatrix * contactPoint).xz;`),this.light.inject(c),c.fragmentShader=`uniform sampler2D uAmbient; uniform vec2 uFoot; uniform vec4 uPlot, uEdit;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
              vec2 stepAway = vFloor - uFoot;
              float shade = texture2D(uAmbient, (vFloor + vec2(16., 22.)) / 32.).r;
              outgoingLight *= shade * (1. - .53 * exp(-8. * dot(stepAway, stepAway)));
              if (uEdit.x > 0.) {
                vec2 d = vFloor - uPlot.xy;
                vec2 dd = abs(d) - uPlot.zw;
                float edge = max(dd.x, dd.y);
                float aa = max(.005, fwidth(edge));
                if (uEdit.x < 1.5) {
                  vec2 lines = abs(fract(vFloor * 2. + .5) - .5) / max(vec2(.01), fwidth(vFloor) * 2.);
                  float grid = (1. - min(1., min(lines.x, lines.y))) * (1. - smoothstep(1.5, 4., length(d)));
                  outgoingLight = mix(outgoingLight, vec3(.66, .84, .90), .205 * grid);
                }
                vec3 ink = uEdit.y > .5 ? vec3(.15, 1.62, .88) : vec3(2.1, .12, .03);
                float fill = 1. - smoothstep(-aa, aa, edge);
                float line = 1. - smoothstep(.012, .028 + aa, abs(edge - .045));
                // A pair of chevrons marks the front and the required standing spot.
                float forward = dot(d, uEdit.zw) - dot(uPlot.zw, abs(uEdit.zw));
                float across = abs(dot(d, vec2(-uEdit.w, uEdit.z)));
                float tip = abs(forward - .46 + across * .6);
                float arrow = (1. - smoothstep(.02, .045 + aa, min(tip, abs(forward - .31 + across * .6)))) *
                  (1. - smoothstep(.16, .22 + aa, across));
                outgoingLight = mix(outgoingLight, ink, min(.9, .115 * fill + .84 * line + .84 * arrow));
              }
              #include <opaque_fragment>`)}})}follow(t,e){this.foot.set(t,e)}guide(t,e,s,i,o,c,a){this.plot.set(t,e,s*.5,i*.5);const n=o*Math.PI/2;this.edit.set(a?2:1,Number(c),Math.sin(n),Math.cos(n))}clearGuide(){this.edit.x=0}dispose(){this.texture.dispose()}}const sn=.11,on=1.65,an=`
  uniform vec4 uSightAxis;
  uniform vec4 uSightRange;
  uniform vec4 uSightFront;
`,nn=`
  float sightOpacity = 1.;
  if (uSightRange.x > 0.) {
    // Measure the fragment in metres at the survivor's depth. vViewPosition
    // includes the GLB's original skin, instance and parent transforms.
    vec2 q = -vViewPosition.xy * (uSightRange.x / vViewPosition.z) - uSightAxis.xy;
    float along = clamp(dot(q, uSightAxis.zw), 0., uSightRange.y);
    q -= uSightAxis.zw * along;
    float d2 = dot(q, q);
    if (d2 < 1.) {
      // Reject the floor and the rear side of the actor's vertical plane.
      float ahead = uSightFront.w - dot(vViewPosition, uSightFront.xyz);
      float height = uSightRange.z - dot(vViewPosition, viewMatrix[1].xyz);
      float t = along / uSightRange.y;
      float radius = .385 + .03 * smoothstep(.22, .61, t) - .15 * smoothstep(.68, 1., t);
      radius += uSightRange.w * (.17 - .12*t);
      float reveal = 1. - smoothstep(radius, radius + .43, sqrt(d2));
      sightOpacity -= reveal * smoothstep(.015, .10, height) * smoothstep(.01, .20, ahead);
      if (sightOpacity < .001) discard;
    }
  }
`;function zr(u,t,e,s){if(!t||u.phase!=="playing"||u.survival.isSleeping||e||s.aimingMolotov||s.activePanel==="defense"||s.activePanel==="building"||u.arms.active&&!u.survival.protagonistTarget)return!1;const i=u.feel.action;return!(i?.kind==="repair"&&i.stage==="working")}class kr{groups=new Map;axis=new S(new j);range=new S(new j(0,0,0,0));front=new S(new j);low=new M;high=new M;enabled=!1;bind(t){const e=t.renderOrder;for(const s of Dt(t)){if(!s.isMeshStandardMaterial)continue;const i=this.groups.get(s)??this.install(s);!i.blend||i.layers.has(t)||(i.layers.set(t,e),this.enabled&&(t.renderOrder=e+1))}}install(t){const e=!t.transparent&&t.blending===Cs&&!t.alphaToCoverage,s={layers:new Map,blend:e};this.groups.set(t,s);const i=()=>{this.groups.delete(t),t.removeEventListener("dispose",i)};t.addEventListener("dispose",i);const o=t.onBeforeCompile,c=t.customProgramCacheKey()+"|follow-sightline-v3-"+Number(e);return t.onBeforeCompile=(a,n)=>{o.call(t,a,n),a.uniforms.uSightAxis=this.axis,a.uniforms.uSightRange=this.range,a.uniforms.uSightFront=this.front,a.fragmentShader=an+a.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+nn).replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+(e?"gl_FragColor.a = sightOpacity;":"gl_FragColor.a *= sightOpacity;"))},t.customProgramCacheKey=()=>c,e&&(t.blending=this.enabled?es:ss),s}enable(t){if(t!==this.enabled){this.enabled=t;for(const[e,s]of this.groups)if(s.blend){e.blending=t?es:ss;for(const[i,o]of s.layers)i.renderOrder=t?o+1:o}}}update(t,e,s=!1,i=1){const o=this.range.value;if(o.x=0,!t||!e)return this.enable(!1);const c=t.matrixWorldInverse,a=this.low.set(e.x,e.y+sn,e.z).applyMatrix4(c),n=this.high.set(e.x,e.y+on,e.z).applyMatrix4(c);if(a.z>-.2||n.z>-.2)return this.enable(!1);const r=t.matrixWorld.elements,l=r[12]-e.x,h=r[14]-e.z,p=Math.hypot(l,h);if(p<.01)return this.enable(!1);const d=-(a.z+n.z)*.5,f=a.x*(-d/a.z),g=a.y*(-d/a.z),m=n.x*(-d/n.z)-f,y=n.y*(-d/n.z)-g,w=Math.max(1e-5,Math.hypot(m,y));this.axis.value.set(f,g,m/w,y/w);const v=C.damp(o.w,Number(s),20,Math.max(0,i));o.set(d,w,r[13]-e.y,v),this.front.value.set(l/p,0,h/p,0).applyMatrix4(c),this.front.value.w=p,this.enable(!0)}}const{sin:U,cos:Kt,PI:Ue,sqrt:rn,hypot:cn,atan2:ti}=Math,{lerp:We,smoothstep:ei,clamp:ve}=C,ln=Ue*2,he=new M,gt=new M,Ft=new M,He=new M,hn=new we,ue=new tt,Te=new tt,Le=new M(1,0,0);function un(u){u-=Math.floor(u);const t=.61,e=ve((u-t)/(1-t),0,1);return{advance:u<t?(.5*t-u)*.317:(ei(e,0,1)-.5)*.317*t,lift:U(Ue*e)*.047,flex:U(2*Ue*e)*.22}}function dn(u,t,e,s,i){const o=u.rest.distanceTo(t.rest),c=t.rest.distanceTo(e.rest),a=s.y-u.point.y,n=s.z-u.point.z,r=Math.max(1e-5,cn(a,n)),l=ve((r*r+o*o-c*c)/(2*r),-o,o),h=i*rn(Math.max(0,o*o-l*l));he.set(t.rest.x,u.point.y+(a*l+n*h)/r,u.point.z+(n*l-a*h)/r)}const Re=(u,t,e,s)=>{const i=t.rest.y-u.rest.y,o=t.rest.z-u.rest.z,c=s.y-e.y,a=s.z-e.z;return ti(i*a-o*c,i*c+o*a)};function de(u,t,e){u.point.copy(t),u.rotation.copy(e),u.parent&&(Te.copy(u.parent.rotation).invert(),u.bone.position.copy(t).sub(u.parent.point).applyQuaternion(Te),u.bone.quaternion.copy(Te).multiply(u.rotation))}function Wt(u,t,e,s=0,i=0){de(u,t,ue.setFromEuler(hn.set(e,s,i,"YXZ")))}function ae(u){return He.copy(u.rest).sub(u.parent.rest).applyQuaternion(u.parent.rotation).add(u.parent.point)}class pn{bind={};feet=[new M,new M,new M,new M];get face(){return this.bind.Crown.point}constructor(t){t.updateMatrixWorld(!0),t.traverse(e=>{if(!(e instanceof Mi))return;const s=e.getWorldPosition(new M);this.bind[e.name]={bone:e,rest:s,point:s.clone(),rotation:e.getWorldQuaternion(new tt),parent:this.bind[e.parent?.name??""]}})}step({time:t,pace:e,distance:s,sit:i,nod:o,yaw:c,roll:a,blink:n,stroke:r,jump:l=0,nest:h=0}){const p=this.bind,d=s/.317,f=ln*d,g=U(t*3.05)*.0024+U(t*5.78)*54e-5,m=U(f)*.009*e,y=p.Pelvis,w=p.Chest;Wt(y,He.set(-m,y.rest.y-.12*i+.008*Kt(f*2)*e,y.rest.z-.036*i),-.415*i-.08*e-.13*l,-m*5,.045*e*U(f)),Wt(w,He.set(m,w.rest.y+.002*i+g-.0075*U(f*2)*e+r*.0027,w.rest.z-.02*i),-.153*i+.036*e+.128*l,m*4.2,-.037*e*U(f)),Wt(p.Ruff,ae(p.Ruff),-.106*i+o*.33,c*.43,a*.24),Wt(p.Crown,ae(p.Crown),o+g*4+.014*U(f*2)*e,c,a),p.Tag.bone.rotation.set(-.17-.09*Kt(f)*e,-.077*U(t*1.643),.103*U(f)*e+.033*U(t*3.5));for(let v=0;v<2;v++){const x=v?"R":"L",b=v?1:-1,z=p["Ear"+x].bone,k=Math.pow(.5+.5*Kt(t*2.37+.616*b),62);z.rotation.set(-k*.26-r*.34,.071*b+.2*b*k,-b*k*.27-b*r*.37);const A=p["Lid"+x].bone;A.scale.y=Math.max(.012,1-n*.99),A.position.z=.067-n*.01;const F=p["Pupil"+x].bone;F.position.x=ve(.0058*c,-.0038,.0038),F.position.y=ve(-.0067*o,-.0025,.0032);for(let R=0;R<2;R++){const W=R===1,G=p[(W?"Thigh":"Front")+x],K=p[(W?"Calf":"Elbow")+x],L=p[(W?"Sock":"Mitten")+x],O=W?p["Hock"+x]:L,E=un(d+v*.5+(W?.388:0)),J=e*(1-i);if(gt.set(L.rest.x+b*i*(W?.013:.002),L.rest.y+E.lift*J+l*(W?.057:.041),L.rest.z+E.advance*J+i*(W?.093:-.004)+l*(W?.045:.032)),this.feet[v+2*R].copy(gt),G.point.copy(ae(G)),W){const N=O.rest.distanceTo(L.rest),dt=We(ti(L.rest.z-O.rest.z,O.rest.y-L.rest.y),1.214,i)-E.flex*J;Ft.set(gt.x,gt.y+Kt(dt)*N,gt.z-U(dt)*N)}else Ft.copy(gt);dn(G,K,O,Ft,W?1:-1),de(G,G.point,ue.setFromAxisAngle(Le,Re(G,K,G.point,he))),de(K,he,ue.setFromAxisAngle(Le,Re(K,O,he,Ft))),W&&de(O,Ft,ue.setFromAxisAngle(Le,Re(O,L,Ft,gt))),Wt(L,gt,E.flex*J)}}for(let v=0;v<12;v++){const x=p["Plume"+String(v).padStart(2,"0")],b=.23*U(t*2.1-v*.287)+.15*U(t*1.13-v*.149),z=[.34,.71,1.06,1.31,1.46,1.56,1.63,1.69,1.66,1.52,1.21,.82][v],k=(v<3?[-.37,-.53,-.45][v]:-.072+.075*Kt(v*.76+t*.88))+h*(v<3?.285:.017),A=We(z-.41*e+b*.61,k,i),F=We(b+.21*U(v*.37),ei(v,0,8.66-h*1.8)*3.51+.162+.13*U(t*1.37-.47*v),i);Wt(x,ae(x),A,F)}}}const Pr={angle:0,zoom:1,focus:-1,progress:0,meters:0,dots:[]},fn=u=>C.euclideanModulo(u+Math.PI,Math.PI*2)-Math.PI,mn=(u,t)=>{let e=t%(u.length*.975+1.09);for(const s of u){const i=s==="0"?.268:.696;if(e<i)return Math.min(1,e*19,(i-e)*19);if(e-=.975,e<0)return 0}return 0},Tt=new M(-2.31,9.4,-7.11);class vn{camera=new Ke(42,1,.14,220);keys=new Set;view;yaw=0;pitch=0;targetYaw=0;targetPitch=0;zoom=1;targetZoom=1;progress=0;hold=-1;index=-1;elapsed=0;interval=0;blinks=new Map;world=new M;drag;lamp=0;startLamp=0;current;locked=!1;opening=!1;open(t,e){return this.elapsed=0,this.interval=.07,this.progress=0,this.hold=this.index=-1,this.current=t,this.camera.position.copy(Tt),this.view=e,this.opening=!0,this.home(),this.yaw=this.targetYaw,this.pitch=this.targetPitch-.071,this.zoom=.857,this.lamp=0,()=>this.close()}home(){const t=this.current?.sources??[],e=new M(-2,11,-39);if(t.length){e.set(0,0,0);for(const{site:i}of t)e.add(new M(i.x,i.y,i.z));e.divideScalar(t.length)}const s=e.sub(Tt);this.targetYaw=Math.atan2(s.x,-s.z),this.targetPitch=Math.atan2(s.y,Math.hypot(s.x,s.z))+.042,this.targetZoom=1,this.hold=this.index=-1,this.progress=0,this.keys.clear()}get active(){return!!this.view}close(){this.view=void 0,this.current=void 0,this.keys.clear(),this.drag=void 0,this.locked=!1,this.blinks.clear(),this.lamp=0}setZoom(t){this.locked||(this.targetZoom=C.clamp(this.targetZoom*t,1,4.5),this.opening=!1)}begin(t,e){this.drag={x:t,y:e}}move(t,e){if(!this.drag||this.locked)return;const s=.81/Math.max(360,innerHeight)/this.zoom;this.targetYaw-=(t-this.drag.x)*s,this.targetPitch=C.clamp(this.targetPitch+(e-this.drag.y)*s,-.255,.63),this.drag={x:t,y:e},this.opening=!1}end(){this.drag=void 0}cycle(t){const e=this.current?.sources.length??0;if(this.locked||!e)return;const s=this.index<0&&t<0?0:this.index;this.focus(C.euclideanModulo(s+t,e))}focus(t){if(this.locked)return;const e=this.current?.sources[t]?.site;e&&(this.index=t,this.aim(e))}aim(t){const e=t.x-Tt.x,s=t.z-Tt.z;this.targetYaw=Math.atan2(e,-s),this.targetPitch=Math.atan2(t.y-Tt.y,Math.hypot(e,s)),this.targetZoom=2.52,this.opening=!1}reply(t){this.lamp=t?.625:.236,this.startLamp=this.lamp}brightness(t){return this.blinks.get(t)??0}get answering(){return this.lamp<=0?0:Math.min(1,(this.startLamp-this.lamp)*21,this.lamp*19)}update(t){if(!this.view)return;this.elapsed+=t,this.elapsed>.61&&(this.opening=!1);const e=(r,l)=>Number(this.keys.has(r)||this.keys.has(l));if(!this.locked){const r=t*1.12/this.zoom;this.targetYaw+=(e("KeyD","ArrowRight")-e("KeyA","ArrowLeft"))*r,this.targetPitch=C.clamp(this.targetPitch+(e("KeyW","ArrowUp")-e("KeyS","ArrowDown"))*r,-.255,.63)}const s=1-Math.exp(-t*(this.opening?5.8:this.drag?27:9.8));this.pitch+=(this.targetPitch-this.pitch)*s,this.yaw+=fn(this.targetYaw-this.yaw)*s,this.zoom+=(this.targetZoom-this.zoom)*s;const i=this.camera;i.aspect=innerWidth/Math.max(1,innerHeight),i.rotation.set(this.pitch,-this.yaw,0,"YXZ"),i.zoom=this.zoom,i.updateProjectionMatrix(),i.updateMatrixWorld(!0),this.lamp-=t;let o=-1,c=.062,a=0;const n=[];for(const[r,l]of(this.current?.sources??[]).entries()){const{site:h,pattern:p}=l,d=this.world.set(h.x,h.y,h.z),f=d.distanceTo(Tt);d.project(i);const g=mn(p,this.elapsed+r*.42);this.blinks.set(h.id,g);const m=d.z<1&&d.z>0&&Math.abs(d.x)<.971&&Math.abs(d.y)<.931,y=Math.hypot(d.x*i.aspect,d.y)*.5;m&&y<c&&(c=y,o=r,a=f),n.push({x:(d.x+1)*50,y:(1-d.y)*50,visible:m,brightness:g})}o!==this.hold&&(this.hold=o,this.progress=0),o>=0&&(this.zoom>=1.65?(this.progress=Math.min(1,this.progress+t/.92),this.progress===1&&(this.index=o)):this.progress=0),this.interval+=t,this.interval>=.032&&(this.interval%=.032,this.view({angle:C.euclideanModulo(Math.round(this.yaw*180/Math.PI),360),zoom:this.zoom,focus:o,progress:this.progress,meters:Math.round(a),dots:n}))}}const Lt=new vn,gn=`
  attribute vec4 status;
  varying vec2 pane, slant;
  varying vec4 vStatus;
  varying float cameraRange;
  void main() {
    vStatus=status;
    pane=uv;
    mat4 transform=modelMatrix*instanceMatrix;
    vec4 p=transform*vec4(position,1.);
    vec3 view=cameraPosition-p.xyz;
    cameraRange=length(view);
    slant=vec2(dot(view,normalize(transform[0].xyz)),view.y)/max(5.,dot(view,normalize(transform[2].xyz)));
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,yn=`
  varying vec2 pane, slant;
  varying vec4 vStatus;
  varying float cameraRange;
  uniform vec3 conditions;
  uniform vec3 haze;
  float gaussian(vec2 p,float w){return exp2(-dot(p,p)*w);}
  float segment(vec2 p,vec2 a,vec2 b){
    vec2 ba=b-a;
    return length(p-a-ba*clamp(dot(p-a,ba)/max(.0001,dot(ba,ba)),0.,1.));
  }
  void main(){
    float t=conditions.x;
    float seed=vStatus.x;
    vec2 uv=pane, q=uv-slant*.243;
    float shade=.91-.39*abs(.5-q.y);
    shade*=.59+.42*smoothstep(0.,.17,pane.y);
    float tapestry=.66+.31*sin(uv.x*71.+sin(uv.y*4.15+t*.517));
    vec2 curtain=vec2(.18+.031*sin(uv.y*5.+t*.8+seed),.16+.074*cos(uv.y*6.88+t*.315));
    float textile=1.-smoothstep(-.008,.008,min(uv.x-curtain.x,1.-uv.x-curtain.y));
    float shadeY=.91-.14*fract(seed);
    float blind=smoothstep(shadeY-.006,shadeY+.006,uv.y);
    shade*=mix(1.,.25+.52*fract(uv.y*31.),blind);
    vec2 person=q-vec2(.446+.091*sin(seed+t*.47),.368+.009*cos(seed+2.*t));
    float head=length((person-vec2(.011*sin(seed+t*1.1),.235))*vec2(1.35,1.));
    float shoulders=length((person-vec2(0.,.071))*vec2(.74,1.27));
    float torso=max(abs(person.x)-.104-person.y*.061,person.y-.12);
    float neck=max(abs(person.x)-.039,abs(person.y-.15)-.065);
    vec2 elbow=vec2(.166,-.045+.026*sin(t+seed));
    vec2 palm=vec2(.264,.106+.027*cos(seed+.91*t));
    float arm=min(segment(person,vec2(.087,.081),elbow)-.043,
                  segment(person,elbow,palm)-.031);
    arm=min(arm,length(person-palm)-.041);
    float silhouette=1.-smoothstep(-.008,.022,min(min(head-.085,neck),min(arm,min(shoulders-.104,torso))));
    shade*=.88+.12*fract(26.*q.y);
    shade*=.84+.16*smoothstep(.004,.026,abs(q.x-.245));
    shade*=1.-.86*silhouette;
    vec3 room=mix(vec3(.158,.426,.428),vec3(1.,.552,.203),vStatus.z);
    room*=shade*(.64+.72*conditions.y);
    room*=mix(1.,.19+.65*tapestry,textile);
    // Window mullions sit in front of the resident. The signalling lamp
    // projects through the lower right pane, beyond the drape.
    float frame=min(abs(uv.y-.773),abs(uv.x-.5));
    frame=min(frame,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
    room*=.044+.956*smoothstep(.011,.021,frame);
    vec2 bulb=(person-palm-vec2(.026,.019))*vec2(1.32,1.);
    float pulse=vStatus.y;
    float falloff=gaussian(bulb,103.)*.94+gaussian(bulb,16.)*.14+gaussian(bulb,927.)*4.1;
    room+=vec3(1.,.773,.31)*falloff*(pulse*3.41+vStatus.z*.056);
    room+=vec3(.32,.78,.91)*gaussian(uv-.5,7.)*vStatus.w*.62;
    float fog=1.-exp(-pow(conditions.z*cameraRange,2.));
    gl_FragColor=vec4(mix(room,haze,fog*.82),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class wn{geometry=new ht(1,1);conditions=new M;haze=new st;status=new pe(new Float32Array(36),4);pose=new ge;panes=new ct(this.geometry,new T({vertexShader:gn,fragmentShader:yn,uniforms:{conditions:{value:this.conditions},haze:{value:this.haze}}}),9);constructor(t){this.geometry.setAttribute("status",this.status),this.status.setUsage(xt),this.panes.frustumCulled=!1,this.panes.raycast=()=>{},this.panes.name="StreetWatch",this.panes.count=0,t.add(this.panes)}update(t,e,s){const i=Qt(xe(t.time));this.conditions.set(e,i,s?.density??.011),s&&this.haze.copy(s.color);let o=0;const c=(n,r)=>{const l=this.pose;l.position.set(n.x,n.y-.026,n.z),l.rotation.y=-n.angle,l.scale.set(n.width,1.717,1),l.updateMatrix(),this.panes.setMatrixAt(o,l.matrix),this.status.setXYZW(o,n.x*3+n.y*.33,r?0:Lt.brightness(n.id),Number(r),r?0:Lt.answering),o++};let a;for(const n of t.street.notes??[]){const r=Ji(n.address);r&&c(r,!0),a=n.address}if(Lt.active&&Lt.current&&Lt.current.index===(t.street.notes?.length??0))for(const{site:n}of Lt.current.sources)n.id!==a&&c(n,!1);this.panes.count=o,o>0&&(this.status.needsUpdate=!0,this.panes.instanceMatrix.needsUpdate=!0)}}const Ms=`varying vec3 vBlock; varying vec3 vFace;
`,xn=`
  vec3 bPos = vBlock;
  vec3 bN = abs(normalize(vFace));
  vec2 panel = bN.y>.55 ? bPos.xz : vec2(bN.x>.54?bPos.z:bPos.x,bPos.y);
  float streaks = cityNoise(panel*vec2(5.7,.44));
  float erosion = cityNoise(panel*.74)*.42+cityNoise(panel*3.14)*.26+.32*streaks;
  float age = smoothstep(.326,.87,erosion);
  float street = (1.-smoothstep(.04,1.23,bPos.y));
  float snow = smoothstep(.1,.74,erosion)*uSurface.y*smoothstep(.75,.92,vFace.y);
  float glaze = smoothstep(.19,.64,erosion)*uSurface.x*smoothstep(.75,.92,vFace.y);
  diffuseColor.rgb *= (1.-age*.381-.161*street)*(1.-.31*glaze);
  diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.57,.69,.77),snow);
  // Lane paint and road are independent from the original interactive tiles.
  float avenue = step(27.,abs(bPos.x+3.)) + step(27.,abs(bPos.z+5.91));
  if(street>.91 && avenue>.5 && vFace.y>.91){
    vec2 uv = abs(fract(bPos.xz/2.)-.5);
    float gutter = 1.-smoothstep(.481,.501,max(uv.x,uv.y));
    diffuseColor.rgb *= .78+.205*gutter;
  }
`,bn=`
  float under = 1.-smoothstep(.15,7.1,bPos.y);
  float occlude = .71+.29*smoothstep(.2,14.,bPos.y);
  occlude *= (1.-under*.14*smoothstep(.38,.87,erosion));
  float dist = length(bPos.xz-vec2(-2.,-7.));
  vec3 aged = outgoingLight * occlude;
  // Light on a backstreet wall and the sodium reflection below it.
  vec2 road = abs(bPos.xz+vec2(3.,5.99));
  vec2 wall = road-vec2(33.5,33.09);
  vec2 lights = vec2(sin(.204*bPos.x+.72)*4.,sin(.204*bPos.z)*4.);
  float glow = exp(-.086*wall.x*wall.x-.268*lights.y*lights.y)
             + exp(-.10*wall.y*wall.y-.298*lights.x*lights.x);
  aged += vec3(.217,.111,.032)*glow*under*(.22+glaze)*uSurface.z;
  float veil = .24*smoothstep(35.,129.,dist);
  outgoingLight = mix(aged, fogColor, veil);
`;class _r{constructor(t,e){this.group=t,this.scene=e;const s=new Set;t.traverse(i=>{const o=i;if(o.isMesh){o.raycast=()=>{},o.castShadow=!1,o.receiveShadow=!1,o.isInstancedMesh&&o.computeBoundingSphere();for(const c of Dt(o)){if(s.has(c))continue;s.add(c);const a=c;a.isMeshStandardMaterial&&(a.emissive.getHex()!==0&&this.lights.set(a,a.emissiveIntensity),a.customProgramCacheKey=()=>"north-quarter-weather",a.onBeforeCompile=n=>{n.uniforms.uSurface=this.surface,n.vertexShader=Ms+n.vertexShader.replace("#include <project_vertex>",`
            #include <project_vertex>
            vFace = inverseTransformDirection(transformedNormal, viewMatrix);
            vec4 b = vec4(transformed,1.);
            #ifdef USE_INSTANCING
              b = instanceMatrix*b;
            #endif
            vBlock = (modelMatrix*b).xyz;
          `),n.fragmentShader=Ms+`uniform vec3 uSurface;
`+Ye+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+xn).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.28,glaze);`).replace("#include <opaque_fragment>",`#ifdef USE_FOG
`+bn+`
#endif
#include <opaque_fragment>`)})}}}),this.signals=new wn(t)}lights=new Map;surface=new S(new M);signals;update(t,e,s){this.signals.update(t,e,this.scene.fog);const i=xe(t.time),{isRaining:o,isSnowing:c,isColdWave:a}=t.weather,n=Math.max(Qt(i),o?.42:.1),r=this.surface.value,l=1-Math.exp(-s*2.2);r.x+=(Number(o)-r.x)*l,r.y+=(Number(!o&&(c||a))-r.y)*l,r.z+=(n-r.z)*l;for(const[h,p]of this.lights)h.name==="Warning"?h.emissiveIntensity=p*(.3+1.06*Math.max(0,Math.sin(e*2.87))**12):h.emissiveIntensity=p*(h.name==="Porcelain"?.64+.48*n:.024+1.38*n)}frame(t){const e=Math.abs(t.matrixWorld.elements[9]),s=Math.max(1,t.position.y/Math.max(.01,e)),i=Math.abs(t.matrixWorld.elements[10]),o=Math.abs(t.matrixWorld.elements[8]),c=s/Math.max(.01,t.projectionMatrix.elements[0]),a=Math.abs(t.position.x+2.6)+o*s,n=Math.abs(t.position.z+7)+i*s;this.group.visible=e<.94||a+c*1.67>18.15||n+c*1.58>17.12}}function Mn(){let u=734662;const t=()=>(u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296),e=[],s=[],i=[],o=(a,n,r,l,h)=>{e.push(a,r,n),s.push(l*(.137+.26*h),l*(.18+.139*h),l*(.044+.044*h))};for(let a=0;a<2930;a++){const n=t()*18.78-11.36,r=t()*6.61-3.78,l=Math.abs(n+3.4-.64*(r+3.5)),h=C.smoothstep(l,.34,1.54),p=qs.defenseSlots.some(({position:v})=>(v.x-n)**2+(v.z-r)**2<.57**2);if(js.some(v=>n>v.minX-.03&&n<v.maxX+.03&&r>v.minZ-.03&&r<v.maxZ+.03)||p||t()<.91*(1-h))continue;const f=Math.sin(n*2.69+r)*Math.cos(r*3.12+n*.67)+.7*Math.cos(r*6.28-n*5.31),g=(r>2.3||r<-3.35)&&Math.abs(n-.79)>1;if(!g&&f<-.18-t()*.48)continue;const m=(g?.215:(.072+.052*t())*(.9+f*.35))*(.34+.74*h),y=t()**2,w=3+Math.floor(t()*5);for(let v=0;v<w;v++){const x=e.length/3,b=.51+.48*t(),z=t()*2*Math.PI,k=Math.cos(z),A=Math.sin(z),F=.005+.009*t(),R=m*(.46+.68*t()),W=R*(.23+.71*t()),G=.077*t(),K=n+G*k,L=r+G*A,O=K+.37*W*k,E=L+.37*W*A,J=y*.73+.27*t();o(K-F*A,L+F*k,-.011,.086*b,J),o(K+F*A,L-F*k,-.011,.086*b,J),o(O-F*.55*A,E+F*.55*k,R*.69,.63*b,J),o(O+F*.55*A,E-F*.55*k,R*.69,.63*b,J),o(K+W*k,L+W*A,R,b,J),i.push(x,x+1,x+2,x+2,x+1,x+3,x+2,x+3,x+4)}}const c=new V;return c.setAttribute("position",new D(e,3)),c.setAttribute("color",new D(s,3)),c.setIndex(i),c.computeVertexNormals(),c}class Sn{scatter=new S(.291);cover=new S(0);mesh;constructor(t){const e=new Si({side:B,vertexColors:!0});e.onBeforeCompile=i=>{i.uniforms.uTransmit=this.scatter,i.fragmentShader=`uniform float uTransmit;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight += vColor.rgb*vec3(1.11,1.01,.81)*uTransmit;
          #include <opaque_fragment>
        `),i.uniforms.uGust=t,i.uniforms.uFrost=this.cover,i.vertexShader=`uniform vec2 uGust; uniform float uFrost;
`+i.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float flex=max(position.y,.0);
          float wave=.61*sin(position.x*2.73+uGust.x*2.)+.39*cos(position.z*4.-uGust.x*1.7);
          transformed.x+=uGust.y*flex*(.14+.33*wave);
          transformed.z+=flex*.12*sin(position.x*6.3+uGust.x*2.2);
          transformed.y*=1.-.33*uFrost;
          vColor.rgb=mix(vColor.rgb,vec3(.52,.59,.68),smoothstep(.031,.137,flex)*uFrost);
        `)},e.customProgramCacheKey=()=>"yard-verge";const s=this.mesh=new P(Mn(),e);s.name="WasteGround",s.receiveShadow=!0,s.raycast=()=>{}}update(t,e){const{isColdWave:s,isSnowing:i,isRaining:o}=t.weather;this.scatter.value=.067+.292*(1-Qt(xe(t.time))),this.cover.value=C.damp(this.cover.value,Number(!o&&(s||i)),1.68,e)}}const si=[[-9.23,1.83],[6.19,1.61]],zn=/^(Pine|Moss|Kelp|Fern|Straw|DryLeaf|OakLeaf|OakShade)$/,kn=`
  uniform vec2 uWind;
  void sway(inout vec3 p) {
    float t = uWind.x;
    float h = smoothstep(.03, 5.0, p.y);
    float wave = .63*sin(.94*t + p.z*.87) + .37*sin(1.8*t + p.x*1.12);
    p.x += .19 * uWind.y * wave * h;
    p.z += .071 * uWind.y * sin(1.32*t + .86*p.z) * h;
    p.y += .041 * uWind.y * cos(2.23*t + p.z*2.8 + p.x) * h;
  }
`,Pn=`
  if(cameraPosition.y > 3.89) {
    vec3 ray = vViewPosition * mat3(viewMatrix);
    if(ray.y > .01 && ray.y < cameraPosition.y - 1.44) {
      vec2 floorHit = cameraPosition.xz - ray.xz * (cameraPosition.y / ray.y);
      vec2 edge = abs(floorHit - vec2(.18,-12.56)) - vec2(14.93,8.97);
      if(max(edge.x,edge.y) < 0.) discard;
    }
  }
`,_n=`
  varying vec2 coord;
  uniform vec2 uWind;
  uniform float seed;
  float hash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(.1231,.1337,.0917));
    q += dot(q,q.yzx + 31.63);
    return fract((q.x + q.y)*q.z);
  }
  float noise(vec2 p) {
    vec2 q = floor(p), f = fract(p);
    f *= f*(3.-2.*f);
    return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);
  }
  void main() {
    vec2 p = vec2(coord.x*2.-1.,coord.y);
    float t = uWind.x + seed;
    vec2 q = vec2(p.x*3.+seed,p.y*4.-t*3.8);
    float a = noise(q) + .57*noise(2.34*q+vec2(2.1,t*.31)) + .22*noise(q*4.75);
    p.x -= (.21*uWind.y + .22*sin(4.4*p.y-3.*t+seed))*p.y;
    float heat = 1.25 - dot(vec2(.96,1.57),vec2(abs(p.x),p.y)) + (a-.8)*.94;
    float mask = smoothstep(.0,.24,heat)*smoothstep(.0,.09,p.y)*(1.-smoothstep(.76,.99,p.y));
    mask *= 1.-smoothstep(.82,.99,abs(coord.x*2.-1.));
    vec3 fire = mix(vec3(1.69,.105,.001),vec3(4.63,1.98,.22),smoothstep(.0,.81,heat));
    gl_FragColor = vec4(fire,mask);
  }
`;function Cn(u,t,e){const s=new T({vertexShader:`
      varying vec2 coord;
      void main(){
        coord = uv;
        vec4 p = modelViewMatrix*vec4(.0,.0,.0,1.);
        p.xy += vec2(position.x, uv.y*1.18);
        gl_Position = projectionMatrix*p;
      }`,fragmentShader:_n,uniforms:{uWind:e,seed:new S(u*5.4)},transparent:!0,depthWrite:!1,blending:I}),i=new P(new ht(1.03,1.5),s);return i.position.set(u,.79,t),i.renderOrder=3,i}function An(u){const t=new V,e=[],s=[],i=n=>{const r=Math.sin(n*13.207)*5937.43;return r-Math.floor(r)},o=(n,r,l,h,p)=>{e.push(r,l,h),s.push(i(n*3+2),i(n*3+3),i(n*3+4),p)};for(const[n,r]of si)for(let l=0;l<48;l++)o(l+Math.round(n*117)+2e3,n,.83,r,l<35?1:2);for(let n=0;n<418;n++)o(n,i(n*4+9)*21-14,i(n*4+10)*2.43+.32,-i(n*4+11)*16-4.22,0);t.setAttribute("position",new D(e,3)),t.setAttribute("aSeed",new D(s,4));const c=new T({transparent:!0,depthWrite:!1,uniforms:{uWind:u,uLight:new S(1)},vertexShader:`
      uniform vec2 uWind;
      uniform float uLight;
      attribute vec4 aSeed;
      varying vec4 tint;
      void main(){
        float t = uWind.x;
        vec3 p = position;
        float size = 2.5;
        float phase = t*(.33+aSeed.y*.51) + aSeed.x*53.;
        if (aSeed.w < .5) {
          p += vec3(cos(phase),sin(phase*.59),sin(phase*.77))*.29;
          tint = vec4(1.93,1.35,.73, (.13 + .24*sin(phase)*sin(phase))*uLight);
          size = 1.35 + aSeed.z*2.4;
        } else {
          bool smoke = aSeed.w > 1.5;
          float f = fract(aSeed.x+t*(smoke ? .31 : .52+.49*aSeed.y));
          p.y += (smoke ? .37 : 0.) + f*(1. + aSeed.z*2.4);
          p.xz += (aSeed.yz-.5)*(.34 + .63*f) + vec2(sin(phase*3.),cos(phase*2.3))*.091;
          p.x += f*f*uWind.y*(smoke ? 1.26 : .5);
          size = smoke ? 32. + 65.*f : 2.3 + 2.*aSeed.y;
          tint = smoke ? vec4(.125,.113,.105,.18*sin(f*3.14159)) :
                         vec4(4.,.94,.071,(1.-f)*(.74+.24*sin(phase*9.4)));
        }
        vec4 v = modelViewMatrix*vec4(p,1.);
        gl_Position = projectionMatrix*v;
        gl_PointSize = clamp(size*12./max(.1,-v.z),1.,142.);
      }`,fragmentShader:`
      varying vec4 tint;
      void main(){
        vec2 p = gl_PointCoord*2.-1.;
        float a = max(.0, 1. - dot(p,p));
        gl_FragColor = vec4(tint.rgb,tint.a*a*a);
      }`}),a=new ut(t,c);return a.renderOrder=4,a}class Cr{wind=new S(new wt);meadow=new Sn(this.wind);dust=An(this.wind);bulbs=new Map;blooms=[];constructor(t,e,s,i){const o=new Set;t.traverse(c=>{const a=c;if(!a.isMesh)return;if(a.receiveShadow=!0,a.name.startsWith("Rugs")){a.material=a.material.clone(),i.bind(a,!0);return}const n=a.name.startsWith("Trees")||a.name.startsWith("Perimeter")&&a.material.name==="Wire";n&&(a.material=a.material.clone()),a.castShadow=!/^Street(Soot|Kelp|Fender|Paper|Enamel)/.test(a.name);for(const r of Dt(a)){const l=r;if(!o.has(l)){if(o.add(l),zn.test(l.name)&&(l.side=B,l.onBeforeCompile=h=>{h.uniforms.uWind=this.wind,h.vertexShader=kn+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 sway(transformed);`)},l.customProgramCacheKey=()=>"block-leaves"),n){const h=l.onBeforeCompile,p=l.customProgramCacheKey()+"|canopy-1";l.onBeforeCompile=(d,f)=>{h.call(l,d,f),d.fragmentShader=d.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+Pn)},l.customProgramCacheKey=()=>p}/^(Status|BlueFlash|Hearth|Fire|Lamp)$/.test(l.name)&&this.bulbs.set(l.name,l)}}/^Street/.test(a.name)||e.bind(a)});for(const[c,a]of si)t.add(Cn(c,a,this.wind));t.add(this.dust,this.meadow.mesh);for(const[c,a,n,r,l]of[[-9.23,1.18,1.83,2.36,16737050],[6.19,1.18,1.61,2.36,16737050],[-14.21,2.52,8.25,2.96,3834879],[-13.88,2.52,9.3,2.96,16725536],[-1,1.19,-9.8,1.24,16757326],[4.43,.84,-7.58,1.15,16757326],[-9.48,.85,-3.07,1.13,16757326],[-7.89,.86,-20.44,1.16,16757326]]){const h=new at(new nt({map:s,color:l,transparent:!0,depthWrite:!1,blending:I}));h.position.set(c,a,n),h.scale.set(r,r,1),h.raycast=()=>{},this.blooms.push(h),t.add(h)}}update(t,e,s){const i=t.time.period==="night"||t.time.period==="dusk";this.meadow.update(t,s);const o=t.power.isPowerOff,c=Math.min(2,.51+t.weather.windValue*.29);this.wind.value.set(e,C.damp(this.wind.value.y,c,2,s));const a=.71+.14*Math.sin(11*e)+.09*Math.sin(24.3*e)+.06*Math.sin(5.7*e),n=Math.pow(Math.max(0,Math.sin(4.45*e)),4)*(i?1:.43),r=Math.pow(Math.max(0,-Math.sin(4.45*e)),4)*(i?1:.43),l=o?.35:i?.92:.49;this.dust.material.uniforms.uLight.value=i?.35:.78;for(const[h,p]of this.bulbs)p.emissiveIntensity=h==="Hearth"?l*3.27:h==="Lamp"?i?3.1:.66:h==="Fire"?a*5.7:.16+6*(h==="BlueFlash"?n:r);this.blooms.forEach((h,p)=>{h.material.opacity=p<2?a*.74:p===2?n:p===3?r:l*.71})}}const Fn=[[-3.61,-8.48,1.37,1.01],[-11.51,-9.16,1.47,1.05],[4.96,-6.55,1.29,1.08],[-5.28,-14.98,1.51,1.032]];class Ar{root=new _;air=new S(new j);power=new S(0);constructor(){this.root.name="Floating dust and skylight";const t=[],e=[],s=[],i=[];let o=1559;const c=()=>(o=Math.imul(16807,o)>>>0)/4294967296;for(const[p,d,f,g]of Fn){for(let m=0;m<30;m++){const y=(m+.5)/15-1;for(const[w,v]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])t.push(p+w*f,v*3.93,d+y*g),e.push(w,v,y,(p+14)*4.19)}for(let m=0;m<102;m++)s.push(p+(c()-.5)*2.1*f,.26+c()*3.39,d+(c()-.5)*2.26*g),i.push(c(),c(),c())}const a=new V;a.setAttribute("position",new D(t,3)),a.setAttribute("panel",new D(e,4));const n=new T({transparent:!0,depthWrite:!1,blending:I,side:B,uniforms:{air:this.air},vertexShader:`
        attribute vec4 panel;
        uniform vec4 air;
        varying vec4 vWell;
        varying vec3 vRay;
        void main(){
          vWell=panel;
          vec3 p=position;
          p.x+=air.z*(1.-panel.y);
          vRay=p-cameraPosition;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,fragmentShader:`
        uniform vec4 air;
        varying vec4 vWell;
        varying vec3 vRay;
        void main(){
          vec3 q=vWell.xyz;
          float soft=.037+.184*(1.-q.y);
          float x=abs(q.x);
          float edge=(1.-smoothstep(.71,1.,abs(q.z)))*(1.-smoothstep(.74,1.,x));
          float sash=(.17+.83*smoothstep(0.,soft,abs(x-.37))) *
                     (.24+.76*smoothstep(.01,.19,abs(q.z)));
          float scatter=.88+.12*cos(vWell.w+q.x*24.+q.z*31.+air.x*.31);
          float sigma=edge*scatter*sash*(.14+.86*q.y*q.y);
          // Correct view-dependent slice density and fade at the lens.
          sigma*=abs(normalize(vRay).z)*smoothstep(.32,1.13,length(vRay));
          gl_FragColor=vec4(vec3(1.,.758,.463),air.y*sigma*.014);
        }`});n.forceSinglePass=!0;const r=new P(a,n);r.renderOrder=2,this.root.add(r);const l=new V;l.setAttribute("position",new D(s,3)),l.setAttribute("choice",new D(i,3));const h=new ut(l,new T({transparent:!0,depthWrite:!1,blending:I,uniforms:{air:this.air,power:this.power},vertexShader:`
        attribute vec3 choice;
        uniform vec4 air;
        uniform float power;
        varying float density;
        void main(){
          float t=air.x*(.31+choice.y*.48);
          vec3 p=position+vec3(sin(t+choice.x*57.3),sin(t*.62+choice.y*43.),
            cos(t*.81+choice.z*32.21))*vec3(.237,.306,.132);
          p.x+=air.z*clamp(1.-position.y*.245,0.,1.);
          vec4 eye=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp((1.79+choice.z*3.54)/max(.26,-eye.z),1.18,4.2);
          density=(.139*air.y+.017+power*.046)*(.58+.42*cos(t*2.67+choice.y*41.));
          density*=smoothstep(.49,1.18,-eye.z)*(1.-smoothstep(4.,8.,-eye.z));
        }`,fragmentShader:`
        varying float density;
        void main(){
          vec2 d=gl_PointCoord-.5;
          gl_FragColor=vec4(vec3(1.,.839,.59),density*(1.-smoothstep(.01,.244,dot(d,d))));
        }`}));h.renderOrder=3,this.root.add(h)}update(t,e,s,i,o){this.air.value.set(t,e,s,i),this.power.value=Number(o),this.root.children[0].visible=e>.016}}class Fr{constructor(t,e,s){this.room=t;const i=new ft;this.city=i.load(Qi.ui.bgApocalypse,()=>{this.cityLoaded=!0},void 0,s),this.city.colorSpace=zi,t.updateMatrixWorld(!0),t.traverse(c=>{const a=c;a.isMesh&&(a.receiveShadow=!0,a.castShadow=!a.name.includes("Plane")&&!a.name.includes("Window"),a.material.name==="M_Window_039_S1_T1_M01_2"&&this.window(a))}),this.walls(e).then(()=>{this.wallsLoaded=!0},s);const o=new V;this.offsets=new Float32Array(330);for(let c=0;c<this.offsets.length;c+=3)this.offsets[c]=-8.6+Math.random()*9,this.offsets[c+1]=-2.4+Math.random()*3.9,this.offsets[c+2]=-1.8+Math.random()*4.1;o.setAttribute("position",new Et(this.offsets.slice(),3)),this.dust=new ut(o,new ki({map:i.load(je+"soft.png"),color:16764298,transparent:!0,size:.047,opacity:.35,depthWrite:!1,blending:I})),t.add(this.dust)}dust;offsets;city;elapsed=0;disposed=!1;cityLoaded=!1;wallsLoaded=!1;get ready(){return this.cityLoaded&&this.wallsLoaded}window(t){const{geometry:e,material:s}=t,i=e.getAttribute("position"),o=e.getAttribute("uv"),c=new M;for(let a=0;a<i.count;a++)c.fromBufferAttribute(i,a).applyMatrix4(t.matrixWorld),o.setXY(a,.39-c.z*.193,.48+c.y*.32);o.needsUpdate=!0,s.alphaTest=0,s.map=s.emissiveMap=this.city,s.normalMap=s.aoMap=s.metalnessMap=s.roughnessMap=null,s.color.setScalar(.15),s.emissive.setRGB(1.85,1.45,1.22),s.metalness=0,s.roughness=1,t.castShadow=!1}async walls(t){const e=await Promise.all(["03","06","07"].map(o=>t.instantiate(je+"p_thinwall_005_s1_m01_"+o+".glb")));if(this.disposed||!e.every(Boolean))return;const s=(o,c,a,n,r,l)=>{const h=e[o].clone(!0);h.position.set(c,a,n),h.scale.setScalar(r),h.rotation.y=l,h.traverse(p=>{p.isMesh&&(p.receiveShadow=!0)}),this.room.add(h)},i=Math.PI/2;for(const o of[-3.95,-2.15,2.09,3.89])s(0,-9.13,-3.13,o,1.8,i);s(1,-9.13,-3.13,-.03,1.84,i),s(2,-9.13,1.6,-.03,1.84,i);for(let o=0;o<7;o++)s(0,-8.13+o*2,-3.13,-3.34,2,0),s(0,-8.13+o*2,-3.13,4.29,2,Math.PI)}update(t){this.elapsed+=t;const{position:e}=this.dust.geometry.attributes,s=this.elapsed;for(let i=0;i<e.count;i++)e.setX(i,this.offsets[i*3]+Math.sin(i*8.5+s*.44)*.23),e.setY(i,this.offsets[i*3+1]+Math.cos(i+s*.37)*.17);e.needsUpdate=!0}dispose(){this.disposed=!0,this.city.dispose()}}const Wn=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,Ss=`
  uniform sampler2D uSource;
  uniform vec2 uStep;
  varying vec2 vUv;
  vec3 tap(vec2 offset) {
    vec3 c = texture2D(uSource, vUv + uStep * offset).rgb;
    #ifdef PREFILTER
      // Select highlights in linear HDR space. The soft knee keeps the
      // sunlit yard clear while lamps, sparks and flames spill into the air.
      float peak = max(max(c.r, c.g), c.b);
      float weight = smoothstep(.45, 1.25, peak);
      return min(c, vec3(5.)) * weight;
    #else
      return c;
    #endif
  }
  void main() {
    vec3 c = tap(vec2(0.)) * .25;
    c += (tap(vec2(1., 0.)) + tap(vec2(-1., 0.)) +
          tap(vec2(0., 1.)) + tap(vec2(0., -1.))) * .125;
    c += (tap(vec2(1., 1.)) + tap(vec2(1., -1.)) +
          tap(vec2(-1., 1.)) + tap(vec2(-1., -1.))) * .0625;
    gl_FragColor = vec4(c, 1.);
  }
`,Tn=`
  uniform sampler2D uSource;
  uniform vec2 uStep;
  uniform mat4 uInvProjection;
  uniform vec2 uFocal;
  varying vec2 vUv;
  vec3 pointAt(vec2 uv) {
    vec4 p = uInvProjection * vec4(uv * 2. - 1., textureLod(uSource, uv, 0.).r * 2. - 1., 1.);
    return p.xyz / p.w;
  }
  vec3 stableAxis(vec2 uv, vec2 delta, vec3 p) {
    vec3 a = pointAt(uv + delta) - p, b = p - pointAt(uv - delta);
    return abs(a.z) < abs(b.z) ? a : b;
  }
  void main() {
    // Snap to pixel centres. Adjacent depth taps must move by one pixel
    // even when the full buffer has an odd dimension.
    vec2 uv = (floor(vUv/uStep)+.5)*uStep;
    vec3 p = pointAt(uv);
    if (p.z < -88.) {gl_FragColor = vec4(1.,1.,0.,1.);return;}
    vec3 dx = stableAxis(uv, vec2(uStep.x,0.), p);
    vec3 dy = stableAxis(uv, vec2(0.,uStep.y), p);
    vec3 n = normalize(cross(dx,dy));
    float angle = 6.2831853 * fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.005838))));
    vec2 dir = vec2(cos(angle),sin(angle));
    vec2 radius = min(.75*uFocal/-p.z, .136*vec2(uFocal.x/uFocal.y,1.));
    float occlusion = 0.;
    for (int i=0;i<14;++i) {
      float s = (float(i)+.8)/14.;
      vec2 q = uv + round(radius*(.044+.956*s*s)*dir / uStep)*uStep;
      vec3 v = pointAt(q) - p;
      float d2 = dot(v,v);
      float range = max(.0,1.-d2*.57);
      occlusion += max(.0,(dot(n,v)-.018)*inversesqrt(d2+.0009) - .052)*range*range;
      dir = mat2(-.737369,.67549,-.67549,-.737369)*dir;
    }
    float visibility = max(.39,1.-occlusion*(2.42/14.));
    gl_FragColor = vec4(visibility,-p.z/88.,0.,1.);
  }
`,Ln=`
  uniform sampler2D uSource, uBloom, uAmbient, uDepth;
  uniform mat4 uInvProjection;
  uniform vec2 uHalfStep;
  uniform float uOcclusion;
  uniform vec4 uLens;
  uniform vec4 uFilm; // stock, grain, vignette, depth blur scale
  uniform vec4 uFrame; // bounds of this capture tile in the full frame
  uniform vec2 uPixel;
  uniform vec2 uStep;
  uniform float uStrength;
  varying vec2 vUv;
  vec2 edgeWeight(vec2 d, float z) {
    vec2 sampleAO = texture2D(uAmbient, vUv + d).rg;
    float weight = .015+1./(1.+abs(z-88.*sampleAO.y)*4.);
    return vec2(sampleAO.r, 1.)*weight;
  }
  float contact() {
    float depth = texture2D(uDepth, vUv).r;
    vec4 p = uInvProjection * vec4(vUv*2.-1.,depth*2.-1.,1.);
    float z = -p.z/p.w;
    vec2 d = uHalfStep;
    vec2 w = edgeWeight(vec2(0.),z)*1.51;
    w += edgeWeight(d,z) + edgeWeight(-d,z);
    d.x = -d.x;
    w += edgeWeight(d,z) + edgeWeight(-d,z);
    return mix(1.,w.x/w.y, uOcclusion*(1.-smoothstep(54.,85.,z)));
  }
  void main() {
    vec3 c = texture2D(uSource, vUv).rgb;
    if (uLens.z>.01) {
      vec4 q = uInvProjection * vec4(vUv*2.-1.,texture2D(uDepth,vUv).r*2.-1.,1.);
      float distanceToLens = -q.z/q.w;
      float blur = uLens.z * uFilm.w * min(1.,abs(1. - uLens.w/distanceToLens)*1.9);
      vec2 dir = vec2(.707,.707);
      for (int i=0; i<22; i++) {
        float r = sqrt((float(i)+.5)/22.);
        c += textureLod(uSource,vUv+dir*r*uPixel*blur,0.).rgb;
        dir = mat2(-.737369,.67549,-.67549,-.737369)*dir;
      }
      c /= 23.;
    }
    if (uOcclusion > .0) c *= contact();
    vec3 glow = texture2D(uBloom, vUv + uStep).rgb
              + texture2D(uBloom, vUv - uStep).rgb
              + texture2D(uBloom, vUv + vec2(uStep.x, -uStep.y)).rgb
              + texture2D(uBloom, vUv - vec2(uStep.x, -uStep.y)).rgb;
    c += glow * (.25 * uStrength);
    vec2 p = (uFrame.xy+vUv*uFrame.zw) * 2. - 1.;
    // Cool the fill light, retain the warmth of sun, exit lamps and fires.
    float lightness = dot(c, vec3(.2126,.7152,.0722));
    c = mix(vec3(lightness), c, .958);
    c *= mix(vec3(.904,1.013,1.107),vec3(1.054,1.022,.99),smoothstep(.025,.58,lightness));
    c *= 1. - .265 * uFilm.z * smoothstep(.26, 1.91, dot(p, p));
    gl_FragColor = vec4(c*uLens.x, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    vec3 film = gl_FragColor.rgb;
    film = mix(vec3(dot(film,vec3(.2126,.7152,.0722))),film,uLens.y);
    film += film*(1.-film)*(film-.51)*.24;
    film += vec3(.013,.018,.022)*pow(max(vec3(0.),1.-film),vec3(3.));
    if(uFilm.x>.5){
      float l=dot(film,vec3(.218,.702,.08));
      if(uFilm.x<1.5){
        // Warm shoulder, cooler open shadows.
        film=mix(vec3(l),film,.91)*vec3(1.072,.971,.834)+vec3(.016,.01,.017);
        film+=vec3(.03,.003,-.018)*smoothstep(.33,.85,l);
      } else if(uFilm.x<2.5){
        film=mix(vec3(l),film,.794);
        film*=mix(vec3(.68,1.036,1.18),vec3(1.038,1.017,1.),smoothstep(.09,.77,l));
        film+=vec3(-.014,.021,.032)*(1.-l);
      } else if(uFilm.x<3.5) {
        l=dot(film,vec3(.336,.603,.061));
        film=vec3(.025+.96*smoothstep(.047,.94,l)) * vec3(1.025,1.,.979);
      } else {
        vec3 lifted=mix(vec3(l),film,.88);
        film=mix(vec3(.104,.069,.128),vec3(.975,.918,.832),lifted);
        film+=vec3(.064,.009,-.028)*sin(clamp(l,0.,1.)*3.14159);
      }
    }
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))-.5;
    gl_FragColor.rgb = clamp(film+grain*uFilm.y, .0,1.);
  }
`;function Xt(u,t,e=!1){return new T({vertexShader:Wn,fragmentShader:u,depthTest:!1,depthWrite:!1,defines:e?{PREFILTER:1}:{},uniforms:{uSource:new S(t),uStep:new S(new wt)}})}class Wr{constructor(t){this.renderer=t;const s=t.extensions.has("EXT_color_buffer_float")?As:Fs;this.hdr=new Rt(1,1,{type:s,samples:Math.min(t.capabilities.maxSamples,2),depthTexture:new Pi(1,1,_i),resolveDepthBuffer:!0}),this.quarter=new Rt(1,1,{type:s,depthBuffer:!1}),this.eighth=new Rt(1,1,{type:s,depthBuffer:!1}),this.contacts=new Rt(1,1,{type:s,format:Ci,depthBuffer:!1}),this.ambient=Xt(Tn,this.hdr.depthTexture),this.ambient.uniforms.uInvProjection=this.inv,this.ambient.uniforms.uFocal=new S(new wt),this.bright=Xt(Ss,this.hdr.texture,!0),this.blur=Xt(Ss,this.quarter.texture),this.finish=Xt(Ln,this.hdr.texture),this.finish.uniforms.uBloom=new S(this.eighth.texture),this.finish.uniforms.uStrength=new S(.186),this.finish.uniforms.uDepth=new S(this.hdr.depthTexture),this.finish.uniforms.uAmbient=new S(this.contacts.texture),this.finish.uniforms.uInvProjection=this.inv,this.finish.uniforms.uHalfStep=new S(new wt),this.finish.uniforms.uOcclusion=new S(1),this.finish.uniforms.uLens=new S(new j(1,1,0,0)),this.finish.uniforms.uPixel=new S(new wt),this.finish.uniforms.uFilm=new S(this.picture),this.finish.uniforms.uFrame=new S(this.frame),this.readFocus=Xt(`
      uniform sampler2D uSource;
      uniform vec2 uStep;
      uniform mat4 uInvProjection;
      void main(){
        float depth=texture2D(uSource,uStep).r;
        vec4 v=uInvProjection*vec4(uStep*2.-1.,depth*2.-1.,1.);
        float mm=round(max(0.,-v.z/v.w)*1000.);
        gl_FragColor=vec4(mod(mm,256.),mod(floor(mm/256.),256.),floor(mm/65536.),depth<.9999998?255.:0.)/255.;
      }`,this.hdr.depthTexture),this.readFocus.uniforms.uInvProjection=this.inv,this.resize()}quad=new eo;hdr;quarter;contacts;ambient;inv=new S(new et);eighth;bright;blur;finish;pixel=new Rt(1,1,{depthBuffer:!1});readFocus;bytes=new Uint8Array(4);picture=new j(0,.008,1,1);frame=new j(0,0,1,1);focusDistance(t,e){const s=this.renderer.getRenderTarget();try{this.readFocus.uniforms.uStep.value.set(t,1-e),this.pass(this.pixel,this.readFocus),this.renderer.readRenderTargetPixels(this.pixel,0,0,1,1,this.bytes);const[i,o,c,a]=this.bytes;return a?(i+o*256+c*65536)/1e3:null}finally{this.renderer.setRenderTarget(s)}}setContactShadows(t){this.finish.uniforms.uOcclusion.value=Number(t)}resize(){const{width:t,height:e}=this.renderer.domElement;this.hdr.setSize(t,e),this.contacts.setSize(Math.ceil(t/2),Math.ceil(e/2)),this.ambient.uniforms.uStep.value.set(1/t,1/e),this.finish.uniforms.uPixel.value.set(1/t,1/e),this.finish.uniforms.uHalfStep.value.set(.69/this.contacts.width,.69/this.contacts.height),this.quarter.setSize(Math.ceil(t/4),Math.ceil(e/4)),this.eighth.setSize(Math.ceil(t/8),Math.ceil(e/8)),this.bright.uniforms.uStep.value.set(1.48/t,1.48/e),this.blur.uniforms.uStep.value.set(1.35/this.quarter.width,1.35/this.quarter.height),this.finish.uniforms.uStep.value.set(.42/this.eighth.width,.42/this.eighth.height)}pass(t,e){this.renderer.setRenderTarget(t),this.quad.material=e,this.quad.render(this.renderer)}preparePost(){const t=this.renderer,e=t.getRenderTarget(),s=new ht(2,2),i=new Ai(-1,1,1,-1,0,1);try{t.setRenderTarget(this.quarter),t.compile(new P(s,[this.ambient,this.bright,this.blur]),i),t.setRenderTarget(null),t.compile(new P(s,this.finish),i)}finally{t.setRenderTarget(e),s.dispose()}}prepare(t,e,s){const i=this.renderer.getRenderTarget();try{this.renderer.setRenderTarget(this.hdr),this.renderer.compile(t,s,e)}finally{this.renderer.setRenderTarget(i)}}warm(t,e){const s=this.renderer.getRenderTarget();try{this.renderer.setRenderTarget(this.hdr),this.renderer.render(t,e)}finally{this.renderer.setRenderTarget(s)}}render(t,e,s){const i=this.renderer,o=i.info.autoReset;i.info.autoReset=!1,i.info.reset(),i.setRenderTarget(this.hdr),i.render(t,e);const c=this.finish.uniforms.uLens.value;if(s?c.copy(s):c.set(1,1,0,0),this.inv.value.copy(e.projectionMatrixInverse),this.finish.uniforms.uOcclusion.value>0){const a=e.projectionMatrix.elements;this.ambient.uniforms.uFocal.value.set(a[0],a[5]),this.pass(this.contacts,this.ambient)}this.pass(this.quarter,this.bright),this.pass(this.eighth,this.blur),this.pass(null,this.finish),i.info.autoReset=o}dispose(){this.pixel.dispose(),this.readFocus.dispose(),this.contacts.dispose(),this.ambient.dispose(),this.hdr.dispose(),this.quarter.dispose(),this.eighth.dispose(),this.bright.dispose(),this.blur.dispose(),this.finish.dispose(),this.quad.dispose()}}const Ge=80,Ie=300+Ge,Rn=`
  varying vec2 vP;
  varying vec2 vMaterial;
  float spot(vec2 p) {
    return exp2(-dot(p,p)*6.5);
  }
  void main() {
    vec2 p=vP;
    float a=spot(p);
    float wet=vMaterial.y;
    vec3 pigment=vec3(.003,.004,.007);
    if (wet > .0) {
      // Footprint, scuffed toe, gap at the instep, irregular compressed edge.
      float r = min(length(vec2(p.x*1.47,(p.y-.23)*2.04)),
                    length(vec2((p.x+.07)*1.88,(p.y+.43)*2.39)));
      float grain = fract(sin(dot(floor(p*19.),vec2(1.44,18.943)))*7364.72);
      r += .106*grain;
      float aa=max(.06, min(.28,fwidth(r)));
      a=1.-smoothstep(.79-aa,.91+aa,r);
      a*=.74+.26*grain;
      float lip = smoothstep(.79,.97,r)*(1.-smoothstep(.97,1.14,r));
      pigment = mix(vec3(.024,.015,.011),vec3(.046,.059,.073),wet);
      pigment+=lip*wet*vec3(.20,.28,.39);
      a+=.39*lip*wet;
    }
    gl_FragColor=vec4(pigment,vMaterial.x*a);
  }
`;function zs(u,t,e){const s=i=>u.getObjectByName("mixamorig"+t+i);return{heel:s(e?"Hand":"Foot"),toe:s(e?"HandMiddle2":"ToeBase"),wasDown:!1,x:1/0,z:1/0}}function In(u,t){return{pelvis:u.getObjectByName("mixamorigHips")??u,feet:[zs(u,"Left",t),zs(u,"Right",t)]}}class Tr{shape=new Ts;quad=new ht(2,2);places=new pe(new Float32Array(Ie*4),4);directions=new pe(new Float32Array(Ie*4),4);surface=new P(this.shape,new T({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
      attribute vec4 aCenter, aFace;
      varying vec2 vP; varying vec2 vMaterial;
      void main() {
        vP=position.xy;
        vMaterial=aFace.zw;
        vec2 delta=mat2(-aFace.y,aFace.x,aFace.x,aFace.y)*(position.xy*aCenter.zw);
        vec2 pos=aCenter.xy+delta;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos.x,.013,pos.y,1.);
      }`,fragmentShader:Rn}));records=Array.from({length:Ge},()=>({time:0,x:0,z:0,dx:0,dz:0,size:1,powder:0}));joints=new WeakMap;ankle=new M;toe=new M;cursor=0;count=0;snow=!1;raining=!1;constructor(t){this.places.setUsage(xt),this.directions.setUsage(xt),this.shape.setIndex(this.quad.index),this.shape.setAttribute("position",this.quad.getAttribute("position")),this.shape.setAttribute("aCenter",this.places),this.shape.setAttribute("aFace",this.directions),this.shape.instanceCount=0,this.surface.name="GroundTracks",this.surface.renderOrder=1,this.surface.visible=!1,this.surface.frustumCulled=!1,this.surface.raycast=()=>{},t.add(this.surface)}place(t,e,s,i,o,c,a,n=0){this.count>=Ie||a<.005||(this.places.setXYZW(this.count,t,e,s,i),this.directions.setXYZW(this.count,o,c,a,n),this.count++)}reset(){for(const t of this.records)t.time=0;this.count=0,this.shape.instanceCount=0}begin(t,e){this.count=0,this.raining=!!e?.weather.isRaining,this.snow=!this.raining&&!!(e?.weather.isColdWave||e?.weather.isSnowing);for(const s of this.records)s.time<=0||(s.time=e?.phase==="playing"?Math.max(0,s.time-t):0,this.place(s.x,s.z,.154*s.size,.202*s.size,s.dx,s.dz,(s.powder>.5?.56:.43)*C.smoothstep(s.time,0,2),s.powder))}add(t,e,s){let i=this.joints.get(t);i||(i=In(t,e.isCrawler),this.joints.set(t,i));const o=e.isBoss?1.84:e.isCrawler?.93:1,c=e.state==="dead"||e.isCrawler;i.pelvis.getWorldPosition(this.ankle),this.place(this.ankle.x,this.ankle.z,.93*o,(c?1.59:.96)*o,Math.sin(t.rotation.y),Math.cos(t.rotation.y),s*(c?.74:.57));for(const a of i.feet){if(!a.heel)continue;a.heel.getWorldPosition(this.ankle),a.toe?a.toe.getWorldPosition(this.toe):this.toe.copy(this.ankle);const n=this.ankle,r=this.toe,l=Math.hypot(r.x-n.x,r.z-n.z),h=l>.01?(r.x-n.x)/l:Math.sin(t.rotation.y),p=l>.01?(r.z-n.z)/l:Math.cos(t.rotation.y),d=n.x*.42+r.x*.58,f=n.z*.42+r.z*.58,g=Math.min(n.y,r.y)/o,m=1-C.smoothstep(g,.082,.41);this.place(d,f,(.251+.12*(1-m))*o,(.382+.081*(1-m))*o,h,p,s*m*.91);const y=g<.105;if(y&&!a.wasDown&&(this.raining||this.snow)&&e.state==="walking"&&(d-a.x)**2+(f-a.z)**2>.095*o*o){const w=this.records[this.cursor];this.cursor=(this.cursor+1)%Ge,w.x=a.x=d,w.z=a.z=f,w.dx=h,w.dz=p,w.size=o,w.time=this.snow?9.4:3.65,w.powder=this.snow?1:.08}a.wasDown=y}}finish(){if(this.shape.instanceCount=this.count,this.surface.visible=this.count>0,!!this.count)for(const t of[this.places,this.directions])t.clearUpdateRanges(),t.addUpdateRange(0,this.count*4),t.needsUpdate=!0}dispose(){this.surface.removeFromParent(),this.surface.material.dispose(),this.shape.dispose(),this.quad.dispose()}}function qn(){const u=new P(new jt(3.61,.15,16,48,1,!0),new T({transparent:!0,depthWrite:!1,blending:I,side:B,vertexShader:`
      varying vec3 vN, vE;
      varying float vT;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        vN=normalMatrix*normal;
        vT=uv.y;
        vE=-eye.xyz;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec3 vN, vE; varying float vT;
      void main(){
        float soft=abs(dot(normalize(vN),normalize(vE)));
        float d=1.-vT;
        float mask=(1.-smoothstep(.32,1.,d))*pow(soft,1.24);
        gl_FragColor=vec4(vec3(1.,.793,.44),(.42*exp(-d*16.)+.056)*mask);
      }`}));return u.material.forceSinglePass=!0,u.geometry.translate(0,8,0),u.geometry.rotateX(Math.PI),u.quaternion.setFromUnitVectors(new M(0,-1,0),new M(0,-.774,.634)),u.position.set(0,.537,2.876),u}function ks(u,t){const e=new P(new _s(u,90),new T({transparent:!0,depthWrite:!1,side:B,uniforms:{phase:{value:0},blades:{value:t}},vertexShader:"varying vec2 vP;void main(){vP=2.*uv-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec2 vP;
      uniform float phase,blades;
      void main() {
        float k=length(vP);
        float a=atan(vP.y,vP.x);
        float wave=.5+.5*cos(blades*(a-phase));
        float tip=smoothstep(.93,.95,k);
        float alpha=(.07+.17*pow(wave,6.))*smoothstep(.037,.21,k)*(1.-smoothstep(.985,1.,k));
        gl_FragColor=vec4(mix(vec3(.023,.035,.05),vec3(.64,.37,.24),tip),alpha);
      }`}));return e.material.forceSinglePass=!0,e}const jn=`
  uniform float uTime,uPower;
  attribute vec4 aRand;
  varying vec3 vSmoke;
  varying vec2 vUv;
  void main(){
    vUv=uv;
    float seed=aRand.x;
    float k=fract(uTime*aRand.y+seed);
    float visible=smoothstep(.01,.24,k)*(1.-smoothstep(.57,1.,k));
    float a=seed*113.3+.45*k;
    vec3 p;
    float r;
    if(aRand.w<.5){
      // The two emergency flares are fixed to the concrete. The wind bends
      // their rising plumes away from the rotor column at touchdown.
      vec3 base=aRand.z>.5 ? vec3(-5.142,.423,6.831):vec3(6.87,.423,-4.81);
      vec3 drift=mix(vec3(-.373,.94,-.174),normalize(base*vec3(1.,.0,1.))+.12,uPower);
      p=base+3.92*k*drift+.346*k*vec3(sin(a),cos(a),sin(a*1.4));
      r=.15+2.68*k;
      visible*=.27;
    }else{
      float radial=1.736+k*9.57;
      p=vec3(cos(a)*radial,.25+.61*k+seed*k,sin(a)*radial);
      visible*=uPower*.063;
      r=1.3+k*3.817;
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    visible*=smoothstep(.1,2.1,-eye.z);
    float c=cos(a+k*3.),s=sin(a+k*3.);
    eye.xy+=mat2(c,s,-s,c)*position.xy*r;
    gl_Position=projectionMatrix*eye;
    vSmoke=vec3(visible,aRand.w,seed*7.1);
  }
`,Bn=`
  varying vec3 vSmoke; varying vec2 vUv;
  ${Ye}
  void main(){
    vec2 p=vUv-.5;
    float shape=1.-smoothstep(.08,.51,length(p));
    if(shape<.005 || vSmoke.x<.0001)discard;
    vec2 st=p*3.52+vSmoke.z;
    float f=cityNoise(st)*.58+.31*cityNoise(st*2.)+.11*cityNoise(st*4.1);
    float w=smoothstep(.23,.69,f);
    vec3 tint=vSmoke.y<.5?mix(vec3(.52,.057,.014),vec3(1.,.34,.09),f):vec3(.714,.469,.285);
    gl_FragColor=vec4(tint,vSmoke.x*shape*w);
  }
`;class En{air=new S(0);power=new S(0);main=ks(6.314,4);tail=ks(1.154,5);constructor(t,e){this.main.rotation.x=-Math.PI/2,this.tail.rotation.y=Math.PI/2,this.main.position.set(0,3.732,-.42),this.tail.position.set(-.418,3.22,-8.12),e.add(this.main,this.tail,qn());let s=529;const i=()=>(s=s*16807%2147483647,s/2147483647),o=[];for(let h=0;h<168;h++)o.push(i(),h<68?.25+i()*.23:.43+i()*.57,h%2,h<68?0:1);const c=new ht(1,1),a=new Ts;a.setIndex(c.index),a.setAttribute("position",c.getAttribute("position")),a.setAttribute("uv",c.getAttribute("uv")),a.setAttribute("aRand",new pe(new Float32Array(o),4)),a.instanceCount=o.length/4;const n=new P(a,new T({transparent:!0,depthWrite:!1,uniforms:{uTime:this.air,uPower:this.power},vertexShader:jn,fragmentShader:Bn}));n.frustumCulled=!1,t.add(n);const r=[];for(let h=0;h<680;h++)r.push(i(),i(),i());const l=new ut(new V,new T({uniforms:{uTime:this.air,uPower:this.power},depthWrite:!1,transparent:!0,vertexShader:`
        uniform float uTime,uPower;
        varying float light;
        void main(){
          float k=fract(position.x+uTime*(.47+.648*position.z));
          float a=position.y*6.283-1.2*k+sin(position.x*3.+k)*.36;
          float r=.65+10.*k;
          vec3 p=vec3(cos(a)*r,.055+(.37+1.82*position.x)*k*k+.127*sin(k*16.+a),sin(a)*r);
          vec4 v=modelViewMatrix*vec4(p,1.);
          light=smoothstep(.0,.42,k)*(1.-smoothstep(.68,1.,k))*uPower*(.15+.54*position.z);
          gl_Position=projectionMatrix*v;
          gl_PointSize=clamp(24.*position.z/max(.2,-v.z),1.,5.5);
        }`,fragmentShader:`varying float light;
        void main(){float k=1.-smoothstep(.04,.51,length(gl_PointCoord-.5));gl_FragColor=vec4(vec3(1.4,.87,.48),light*k);}`}));l.geometry.setAttribute("position",new D(r,3)),l.frustumCulled=!1,t.add(l)}update(t,e,s){this.air.value=t,this.power.value=e,this.main.material.uniforms.phase.value=s,this.tail.material.uniforms.phase.value=-s*3.245}}const ne="/jiangwan-twelve-nights/assets/harbour/",On=(u=0,t=0,e=0)=>new M(u,t,e);async function Dn(u,t,e){const s=[ne+"airlift.glb",ne+"roof.glb",ne+"quarter.glb","/jiangwan-twelve-nights/assets/characters/workingboy.glb",xo],i=Ls(e);for(const n of i)s.push(Rs(n),to(n));const o=s.length;e.street.ginger?.visits&&s.push(ne+"ginger.glb");const c=await Promise.allSettled(s.map(n=>u.loadAsync(n))),a=c.flatMap(n=>n.status==="fulfilled"?[n.value]:[]);try{if(a.length<o)throw new Error("无法读取楼顶场景");for(const n of c.slice(0,o))if(n.status!=="fulfilled")throw n.reason;return new ii(t,a.slice(0,5),a[o],i.map((n,r)=>[n,a[5+2*r],a[6+2*r]]))}catch(n){for(const r of a)Ze(r.scene);throw n}}function Ps(u,t){const e=new P(new ht(u,t),new T({uniforms:{opacity:{value:.61}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float opacity;void main(){
      float v=exp(-4.81*dot(p,p));
      gl_FragColor=vec4(.007,.012,.016,v*opacity);
    }`}));return e.rotation.x=-Math.PI/2,e.position.y=.024,e}class ii{scene=new Fi;camera=new Ke(38,1.778,.062,372);grade=new j(1.04,1.016,0,6);sun=new is(16752733,3.96);sky;craft;hatch=new _;blade=new _;fan=new _;shadow=Ps(6.4,11.3);lamp=new Ws(16767896,279,23,.32,.731,1.85);inside=new Y(16751441,0,2.37,1.75);flares=[];wash;time=new S(0);breeze=new S(0);hero=new _;shade;mixer;idle;walk;contact;head;baseline=new tt;kitten;pet=new _;petShadow=Ps(1.02,1.14);amber=[];markers=[];point=On();party=[];constructor(t,[e,s,i,o,c],a,n=[]){for(const[b,z,k]of n){const A=new Co(b,z,k.scene);this.party.push(A),this.scene.add(A.root)}const{scene:r,sun:l,lamp:h,inside:p,hero:d}=this;r.background=new st(.289,.356,.412),r.fog=new Wi(12492165,.0112),r.environment=t.environment,r.environmentRotation.y=-.605,r.environmentIntensity=.338,l.position.set(29,8.099,-10.411),l.target.position.set(-1,1,0),l.castShadow=H.getState().quality!=="fast",l.shadow.mapSize.setScalar(H.getState().quality==="detail"?3072:2048),Object.assign(l.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:66}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.017,l.shadow.bias=-187e-6,l.shadow.radius=2.4,this.sky=new wo(r.fog.color,new st(.136,.313,.483),l);const f=new is(8895729,.81);f.position.set(-8,11,9),r.add(this.sky.mesh,new Ti(12442111,11242101,1.24),l,l.target,f);const g=i.scene;g.position.set(0,-21.78,3);const m=s.scene,y=this.craft=e.scene,w=[];m.traverse(b=>{if(!(b instanceof P))return;b.receiveShadow=!0,b.castShadow=!/^(NorthTower|Deck)/.test(b.name);const z=b.material;b.name.startsWith("Sleeve")&&(z.onBeforeCompile=k=>{k.uniforms.uRise=this.time,k.uniforms.uWash=this.breeze,k.vertexShader=`uniform float uRise,uWash;
`+k.vertexShader.replace("#include <begin_vertex>",`
            #include <begin_vertex>
            float u=clamp(((position.x>0.?10.02:-9.81)-position.x)/2.446,0.,1.);
            transformed.y+=u*u*(.67*uWash+.17*sin(12.*u-6.1*uRise));
            transformed.z+=u*(.43*cos(3.4*uRise-u*3.)+.19*sin(8.*u-11.3*uRise));
          `)},z.customProgramCacheKey=()=>"north-sock"),z.name==="Flares"&&this.amber.push(z),z.name==="Green"&&this.markers.push(z),z.name==="Tarmac"&&(z.roughness=.4,z.metalness=.19)}),y.traverse(b=>{b instanceof P&&(b.castShadow=!0,b.receiveShadow=!0,/^(Hatch|MainRotor|TailRotor)/.test(b.name)&&w.push(b))}),this.blade.position.set(0,3.636,-.42),this.fan.position.set(-.41,3.22,-8.12),y.add(this.blade,this.fan,this.hatch);for(const b of w){const z=b.name.startsWith("Hatch")?this.hatch:b.name.startsWith("MainRotor")?this.blade:this.fan;if(z.attach(b),z!==this.hatch){const k=b.material.clone();k.transparent=!0,k.depthWrite=!1,k.opacity=.293,k.side=B,k.forceSinglePass=!0,b.material=k,b.castShadow=!1}}h.position.set(0,.535,2.896),h.target.position.set(0,-7.205,9.236),p.position.set(-1.058,1.98,-.61),y.add(h,h.target,p);for(const[b,z]of[[-5.142,6.831],[6.87,-4.81]]){const k=new Y(16731666,12,3.12,1.79);this.flares.push(k),k.position.set(b,.56,z),r.add(k)}r.add(g,m,y,this.shadow,d),this.wash=new En(r,y);const v=o.scene;d.add(v),new bo(v,c.scene).wear(!0),d.traverse(b=>{b instanceof P&&(b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1)}),this.contact=new Us(v,"workingboy"),this.shade=new Ns(d),this.head=d.getObjectByName("mixamorigHead"),this.head&&this.baseline.copy(this.head.quaternion),this.mixer=new Ve(v);const x=b=>this.mixer.clipAction(o.animations.find(z=>z.name==="Armature_"+b)).play();this.idle=x("StandingIdle_05"),this.walk=x("SlowlyWalk"),a&&(this.kitten=new pn(a.scene),a.scene.traverse(b=>{b instanceof P&&(b.frustumCulled=!1,b.castShadow=!0,b.receiveShadow=!0)}),this.pet.add(a.scene),this.pet.scale.setScalar(1.25),this.pet.rotation.y=1.655,r.add(this.pet,this.petShadow))}residents(t){const e=ce(t),{hero:s,head:i}=this;s.position.set(-8.37+e.distance,.019,.214-e.distance*.063),s.rotation.y=1.63+.639*(1-Z(t,0,11.68)),this.idle.time=t%this.idle.getClip().duration,this.walk.time=e.distance/1.278*this.walk.getClip().duration,this.walk.time%=this.walk.getClip().duration,this.walk.setEffectiveWeight(e.pace),this.idle.setEffectiveWeight(1-e.pace),i&&i.quaternion.copy(this.baseline),this.mixer.update(0),i&&(this.baseline.copy(i.quaternion),i.rotateX(-.162*(1-Z(t,9.28,15.03))+.073*(1-Z(t,0,2.815))),i.rotateY(.059*Math.sin(t*1.69))),this.contact.update(),this.shade.update();for(const[o,c]of this.party.entries()){const a=fo(c.id,t);c.actor.exitPose($e[c.id].walk,t+2.57*o,a.distance,a.pace,a.x,a.z,a.yaw)}if(this.kitten){const o=1-Z(t,15.92,16.48),c=ce(t-.697);this.kitten.step({time:t,pace:c.pace,distance:c.distance/1.25,sit:o,nod:-.198*o-.037*Math.sin(t*1.67),yaw:.171*Math.sin(t*2.78)*o,roll:.061*Math.sin(t*2.143),blink:Math.max(0,Math.cos(t*2.34))**76,stroke:0}),this.pet.position.set(-8.261+c.distance,.021,.903-c.distance*.07),this.petShadow.position.copy(this.pet.position),this.petShadow.position.y=.031}}direct(t,e,s){const{camera:i,point:o,grade:c}=this;let a=36,n=0,r=7;const{x:l,y:h,z:p}=e;if(t<4.69){const d=t/4.69;i.position.set(-10.46+.471*d,1.104+.326*d,2.043+.669*d),o.set(-1.12,3.148+.58*d,-6.927+2.121*d),a=41.5-d*3.61,n=.22,r=3+35*Z(t,.994,2.795)}else if(t<9.373){const d=(t-4.69)/4.683;i.position.set(l-6.738-5.15*d,h+3.851-3.46*d,p+11.21-4.66*d),o.set(l,h+1.712,p-1.295),a=32.881+d*1.1,n=.142,r=13.089}else if(t<13.82){const d=(t-9.373)/4.447;i.position.set(-10.523-.069*d,1.51-.56*d,1.884+.033*d),o.set(l,h+1.344-.51*d,p-.66),a=41.24+.5*d,n=.18,r=12.36}else if(t<17.711){const d=(t-13.82)/3.891;i.position.set(-6.425+.42*d,.33+1.366*d,4.281-2.838*d),o.set(l-.151,h+1.285+.268*d,p+.061),a=33.71+d*2.84,n=.134,r=6.893}else{const d=(t-17.711)/4.689;i.position.set(-10.361+2.821*d,1.087-.49*d,4.961-1.038*d),o.set(-1.091+.605*d,1.536,-.692),a=31.68+3.245*d,n=.108,r=9.6-d*2.53}if(this.party.length){if(t<4.69){const d=t/4.69;i.position.set(-10.53+.346*d,1.579+.215*d,3.811+.56*d),o.set(-1.786,3.057+.618*d,-7.338+2.181*d),a=43.86-2.881*d,r=4.224+33*Z(t,1.349,3.695)}else if(t>=9.373&&t<13.82){const d=(t-9.373)/4.447;i.position.set(-9.716+.187*d,1.575-.562*d,3.303+.18*d),o.set(l,h+1.22-.51*d,p-.916),a=43.58+d}else if(t>=16.91&&t<18.928){const d=(t-16.91)/2.018,f=ce(t).distance;i.position.set(-4.438+f*.743,1.344-.119*d,-1.917+.849*d),o.set(-8.891+f,1.23-.113*d,.192),a=35.4+2.45*d,r=4.411-d*.53,n=.089}else if(t>=18.928){const d=(t-17.711)/4.689;i.position.set(-10.43+1.186*d,1.48-.489*d,8.059-1.868*d),o.set(-3.284+1.791*d,1.56,-.53),a=36.93+1.26*d,r=9.154-d*1.01,n=.061}}if(i.fov=C.radToDeg(2*Math.atan(Math.tan(C.degToRad(a/2))*Math.max(1,1.44/s))),i.aspect=s,i.updateProjectionMatrix(),i.lookAt(o),H.getState().shake){const d=e.wake;i.rotateZ(Math.sin(t*1.47)*.0023+d*83e-5*Math.sin(t*32.3)),i.rotateX(d*57e-5*Math.sin(t*43.43))}c.set(1.024,1.056,H.getState().quality==="fast"?0:n,r),i.updateMatrixWorld()}update(t,e){const s=uo(t),{craft:i,shadow:o}=this;i.position.set(s.x,s.y,s.z),i.rotation.set(s.pitch,s.yaw,s.bank,"YXZ"),this.blade.rotation.y=s.rotor,this.fan.rotation.x=-s.rotor*3.245,this.hatch.position.set(-.129*Z(s.slide,0,.127),0,-s.slide*1.364),this.inside.intensity=1.32*s.slide,this.lamp.intensity=269-193*Z(t,15.43,16.96),this.time.value=t,this.breeze.value=s.wake,o.position.set(s.x,.025,s.z-.35),o.scale.setScalar(1+s.y*.129),o.rotation.set(-Math.PI/2,s.yaw,0,"YXZ"),o.material.uniforms.opacity.value=.62*Math.exp(-s.y*.394),this.wash.update(t,s.wake,s.rotor),this.sky.update(!1,0,t+53.62,0);for(const a of this.markers)a.emissiveIntensity=5.18+2.61*Math.sin(4.3*t);const c=.13*Math.sin(24.2*t)+.153*Math.sin(42.74*t);for(const a of this.amber)a.emissiveIntensity=13*(1+c);for(const[a,n]of this.flares.entries())n.intensity=16.2+c*14+1.3*Math.cos(a+t*9.3);this.residents(t),this.direct(t,s,e)}dispose(){for(const t of this.party)t.dispose();this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.mixer.getRoot()),this.sun.shadow.dispose(),this.scene.environment=null,Ze(this.scene),this.scene.clear()}}const Lr=Object.freeze(Object.defineProperty({__proto__:null,AirScene:ii,assemble:Dn},Symbol.toStringTag,{value:"Module"}));export{Us as $,lr as A,$n as B,cr as C,Zn as D,Kn as E,Ns as F,Ta as G,ur as H,je as I,pn as J,Ua as K,Fr as L,br as M,Co as N,Mr as O,Sr as P,kr as Q,dr as R,Bt as S,xr as T,Cr as U,_r as V,Ar as W,zr as X,ds as Y,Hs as Z,X as _,Jn as a,Tr as a0,sr as a1,Wr as a2,Lt as a3,Pr as a4,tr as a5,Z as a6,Qn as a7,er as a8,mr as a9,vr as aa,gr as ab,yr as ac,Lr as ad,H as b,Os as c,Ze as d,wo as e,wr as f,it as g,xo as h,Ys as i,fr as j,pr as k,rr as l,Po as m,De as n,bo as o,Yn as p,nr as q,ar as r,or as s,ir as t,fe as u,hr as v,Xn as w,Dt as x,Qt as y,xe as z};
