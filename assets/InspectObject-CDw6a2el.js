import{r as C,a as ce,j as m}from"./react-BzJ3WV5g.js";import{aC as L,aN as de,ae as ue,aO as pe,V as T,al as I,aL as me,E as z,aq as q,D as ee,aS as fe,P as he,b3 as ge,b4 as ve,U as V,v as we,g as X,I as xe,A as be,aa as oe,ah as se,Y as ye,w as Me,C as Se,a$ as ke,W as Ce,X as Y,b5 as je}from"./three-BbKrfhnS.js";import{G as ne,M as re,a as Pe}from"./three-extras-DBqCG4PD.js";import{d as W}from"./worlds-D47AD-O-.js";import{D as ze,C as De}from"./index-CeYYUks3.js";import{B as Re,c5 as Ae,aL as Ee,bu as _e,R as Le,ab as Te,Z as Ie,_ as We,a0 as Be}from"./icons-D1yAVORD.js";import"./three-shaders-ykT57hW7.js";import"./simulation-DaO0jMEo.js";import"./game-data-y78p7bLS.js";import"./district-grids-CzD2YDxy.js";import"./audio-C3kLwxF1.js";function Fe(e){const g=e.extensions.has("EXT_color_buffer_float"),d=new L(1,1,{type:ue,samples:Math.min(e.capabilities.maxSamples,4),depthBuffer:!0,depthTexture:new de(1,1,pe)}),n=new T,r=new I({depthTest:!1,depthWrite:!1,blending:me,uniforms:{source:{value:d.texture},zMap:{value:d.depthTexture},stepSize:{value:new T},range:{value:new T},focus:{value:3},radius:{value:6}},vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`
      uniform sampler2D source;
      uniform sampler2D zMap;
      uniform vec2 stepSize;
      uniform vec2 range;
      uniform float focus;
      uniform float radius;
      varying vec2 coord;
      float depthAt(vec2 point){
        float z=texture2D(zMap,point).x;
        return range.x*range.y/(range.y+z*(range.x-range.y));
      }
      void main(){
        vec4 orig=texture2D(source,coord);
        float depth=depthAt(coord);
        float delta=depth-focus;
        float blur=min(1.,max(smoothstep(.48,2.51,delta),.45*smoothstep(1.,1.58,-delta)));
        float alpha=orig.a;
        vec3 rgb=orig.rgb/max(.001,alpha);
        if (blur>.015 && depth<range.y-.05) {
          float total=1.;
          vec2 dir=vec2(0.,1.);
          for(int i=0;i<17;i++){
            dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
            vec2 off=dir*sqrt((float(i)+.39)/17.)*stepSize*radius*blur;
            vec2 samplePoint=coord+off;
            float neighbor = depthAt(samplePoint);
            vec4 color = texture2D(source,samplePoint);
            float w = smoothstep(-.49,-.08,neighbor-depth) * color.a;
            rgb += color.rgb*w;
            total += w;
          }
          rgb/=total;
        }
        gl_FragColor=vec4(rgb,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb*=alpha;
      }`}),u=new z(new q(2,2),r);return u.frustumCulled=!1,{draw(i,a,t){if(!g){e.render(i,a);return}e.getDrawingBufferSize(n),d.setSize(n.x,n.y),r.uniforms.stepSize.value.set(1/n.x,1/n.y),r.uniforms.radius.value=n.y*.0155,r.uniforms.range.value.set(a.near,a.far),r.uniforms.focus.value=t,e.setRenderTarget(d),e.render(i,a),e.setRenderTarget(null),e.render(u,a)},dispose(){u.geometry.dispose(),r.dispose(),d.dispose()}}}const He=["台灯","天光","侧光"];function Ne(e,g,d){const r=new L(384,384),u=new L(384,384,{depthBuffer:!1}),i=new L(384,384,{depthBuffer:!1}),a=new se;a.add(g);const t=new ye(-1.3,1.3,1.3,-1.3,.01,2.8);t.position.set(0,d-.26,0),t.up.set(0,0,1),t.lookAt(0,d,0);const f=new I({side:Me,uniforms:{floorY:{value:d}},vertexShader:`
      varying float gap;
      uniform float floorY;
      void main() {
        vec4 p = modelMatrix * vec4(position,1.);
        gap = max(0., p.y - floorY);
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      varying float gap;
      void main() {
        gl_FragColor = vec4(exp(-gap*16.), exp(-gap*4.), 0., 1.);
      }`});a.overrideMaterial=f;const x=e.getClearColor(new Se).clone(),h=e.getClearAlpha(),c=e.getRenderTarget(),o=new I({uniforms:{mask:{value:r.texture},dir:{value:new T(1/384,0)}},vertexShader:`varying vec2 coord;
      void main(){ coord=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 coord;
      uniform vec2 dir;
      uniform sampler2D mask;
      void main(){
        vec2 sum=vec2(0.);
        float w=0.;
        for(int i=-8;i<=8;i++){
          float k=float(i);
          float weight=exp(-.078*k*k);
          sum.r+=texture2D(mask,coord+dir*k).r*weight;
          sum.g+=texture2D(mask,coord+dir*k*4.).g*weight;
          w+=weight;
        }
        gl_FragColor=vec4(sum/w,0.,1.);
      }`,depthWrite:!1,depthTest:!1}),v=new z(new q(2,2),o);v.frustumCulled=!1;const w=e.shadowMap.enabled;try{e.shadowMap.enabled=!1,e.setClearColor(0,0),e.setRenderTarget(r),e.render(a,t),e.setRenderTarget(u),e.render(v,t),o.uniforms.dir.value.set(0,1/384),o.uniforms.mask.value=u.texture,e.setRenderTarget(i),e.render(v,t)}finally{a.remove(g),e.setRenderTarget(c),e.setClearColor(x,h),e.shadowMap.enabled=w,r.dispose(),u.dispose(),f.dispose(),o.dispose(),v.geometry.dispose()}const p=new I({uniforms:{mask:{value:i.texture}},vertexShader:`varying vec2 coord;
      void main(){
        coord=vec2(uv.x,1.-uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 coord; uniform sampler2D mask;
      void main(){
        vec2 pressure=texture2D(mask,coord).rg;
        gl_FragColor=vec4(.012,.008,.005,min(.89, .55*pressure.r+.45*pressure.g));
      }`,transparent:!0,depthWrite:!1}),l=new z(new q(2.6,2.6),p);return l.rotation.x=-Math.PI/2,l.position.y=d+.0017,l.renderOrder=1,{plane:l,dispose:()=>i.dispose()}}function Ge(e,g,d){const n=new ee,r=new ee,u=new fe(14017516,9722940,.41),i=new he(16756314,1.034,2,.989);e.add(n,r,u),g.toneMapping=ge,g.shadowMap.enabled=!0,g.shadowMap.type=ve,n.castShadow=!0,Object.assign(n.shadow.camera,{left:-2.8,right:2.8,top:2.8,bottom:-2.8,near:1,far:13}),n.shadow.mapSize.set(1024,1024),n.shadow.blurSamples=10,n.shadow.radius=6,n.shadow.bias=-46e-5,n.shadow.normalBias=.0038;let a=!1;const t=new V;e.add(t),t.add(i),i.position.set(1.551,.434,-1.682),new ne().setMeshoptDecoder(re).loadAsync("/jiangwan-twelve-nights/assets/stock/examine.glb").then(({scene:h})=>{if(a){W(h);return}h.traverse(c=>{if(c instanceof z&&(c.castShadow=c.receiveShadow=!0,c.material instanceof we)){const o=c.material;o.envMapIntensity=.37,o.onBeforeCompile=v=>{v.vertexShader=`varying vec3 tablePoint;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 tablePoint=(modelMatrix * vec4(transformed,1.)).xyz;`),v.fragmentShader=`varying vec3 tablePoint;
`+v.fragmentShader.replace("#include <opaque_fragment>",`
              float radius=length(tablePoint.xz);
              float rolloff=mix(.144,1.,1.-smoothstep(.77,3.19,radius));
              outgoingLight=mix(outgoingLight*rolloff,outgoingLight,clamp(dot(totalEmissiveRadiance,vec3(2.)),0.,1.));
              #include <opaque_fragment>
            `)}}}),t.add(h),d()}).catch(()=>{});function x(h){const c=h===1,o=h===2;i.intensity=c?.47:o?1.54:1.018,g.toneMappingExposure=c?1.015:o?.958:1,e.environmentIntensity=c?.521:o?.263:.384,n.color.setHex(c?15923455:o?16757879:16765601),n.intensity=c?2.49:o?3.33:2.91,n.position.set(c?-2.78:o?4.76:-3.28,o?2.943:5.514,c?3.948:o?.194:4.116),n.shadow.radius=o?3:c?9:6.8,r.color.setHex(c?16768937:12050687),r.position.set(o?-4.9:3.51,3.176,-4.43),r.intensity=c?1.547:o?3.782:2.186,u.intensity=c?.469:o?.227:.343}return x(0),{table:t,light:x,dispose(){a=!0,n.shadow.dispose()}}}function Oe(e){e.updateWorldMatrix(!0,!0);const g=[],d=new X,n=()=>g.push(d.x,d.y,d.z);e.traverse(u=>{if(!(u instanceof z))return;if(u instanceof xe||u instanceof be){const t=new oe().setFromObject(u,!0);if(!t.isEmpty())for(let f=0;f<8;f++)d.set((f&1?t.max:t.min).x,(f&2?t.max:t.min).y,(f&4?t.max:t.min).z),n();return}const i=u.geometry.getAttribute("position"),a=Math.max(1,Math.floor(i.count/12e3));for(let t=0;t<i.count;t+=a)d.fromBufferAttribute(i,t).applyMatrix4(u.matrixWorld),n()});const r=new Float32Array(g);return(u,i,a,t)=>{const f=Math.cos(a),x=Math.sin(a),h=Math.cos(t),c=Math.sin(t),v=1.278/Math.tan(i*Math.PI/360);let w=1.884;for(let p=0;p<r.length;p+=3){const l=r[p]*f+r[p+2]*x,M=r[p+2]*f-r[p]*x,D=r[p+1]*h-M*c,S=r[p+1]*c+M*h;w=Math.max(w,S+v*Math.max(Math.abs(D),Math.abs(l)/u))}return w}}const te={1:-.19,2:.35,3:-.39,4:.28,100:.32,330:.62,306:-.369,407:3.615,310:.3,311:-.32,314:.46,360:-.48,417:.285,1753:2.72,400:.52,401:-.42,402:.67,403:.31,482:-2.34,483:2.04,484:-2.62,485:.48,491:.62,405:.46},ae={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down","+":"in","=":"in","-":"out",Home:"reset"};function Ye(e,g,d,n,r,u){const i=new ke({antialias:!0,alpha:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(window.devicePixelRatio,1.8));const a=i.domElement;e.appendChild(a),a.setAttribute("aria-label","拖动旋转，滚轮缩放，双击复位");let t=!1;const f=new se,x=Fe(i),h=new Ce(31,1,.04,40),c=new V;f.add(c);let o,v,w,p=r??te[g]??.217,l=u??.32,M=1,D=1,S;const U=[];let E=0;const ie=()=>{if(E=0,t||!S||!v||!e.clientWidth||!e.clientHeight)return;const s=e.clientWidth/e.clientHeight;h.aspect=s,h.updateProjectionMatrix(),c.rotation.y=p;const b=Math.max(1.17,v(s,h.fov,p,l)/M);h.position.set(0,Math.sin(l)*b,Math.cos(l)*b),h.lookAt(0,0,0),A.table.visible=l>.037,o&&(o.plane.visible=A.table.visible),e.dataset.angle=l>.037?"worktop":"free",x.draw(f,h,b)},R=()=>{!t&&!E&&(E=requestAnimationFrame(ie))},A=Ge(f,i,R),K=new ResizeObserver(()=>{i.setSize(e.clientWidth,e.clientHeight,!1),R()});K.observe(e);function k(s,b,j=1){p+=s,l=Y.clamp(l+b,-1.47,1.48),M=Y.clamp(M*j,.61,2.42),R()}function B(s){switch(s){case"left":return k(-Math.PI/6,0);case"right":return k(Math.PI/6,0);case"up":return k(0,.2);case"down":return k(0,-.2);case"in":return k(0,0,1.21);case"out":return k(0,0,1/1.21);case"reset":p=r??te[g]??.217,l=u??(D<.72?.66:.32),M=1,R()}}let F=0,H=0;a.onpointerdown=s=>{s.isPrimary&&(a.setPointerCapture(s.pointerId),F=s.clientX,H=s.clientY)},a.onpointermove=s=>{a.hasPointerCapture(s.pointerId)&&(k((s.clientX-F)*.011,(s.clientY-H)*.009),F=s.clientX,H=s.clientY)},a.onwheel=s=>{s.preventDefault(),k(0,0,Math.exp(-Y.clamp(s.deltaY,-200,200)*.00155))},a.ondblclick=()=>B("reset");const N=d?.startsWith("/jiangwan-twelve-nights/assets/stock/"),Z=new RegExp("^"+(N?"Item":"Plan")+g+"(?![0-9])"),$=new ne().setMeshoptDecoder(re);return N&&$.register(s=>({name:"StockSelection",beforeRoot(){const b=s.json;for(const j of b.scenes)j.nodes=j.nodes.filter(_=>Z.test(b.nodes[_].name));return null}})),$.loadAsync(d||"/jiangwan-twelve-nights/assets/bench/parts.glb").then(({scene:s})=>{if(t){W(s);return}S=s;const b=new Pe,j=new je(i);w=j.fromScene(b,.03),j.dispose(),b.dispose(),f.environment=w.texture;const _=[];s.traverse(y=>{y instanceof z&&((!d||N)&&!Z.test(y.name)||g===360&&/Sidewalk/.test(y.name)||g===491&&y.name!=="G_BarbedWire_001"?_.push(y):y.castShadow=y.receiveShadow=!0)}),_.forEach(y=>{U.push(y),y.removeFromParent()}),s.updateMatrixWorld(!0);const G=new oe().setFromObject(s,!0);if(G.isEmpty())throw Error("Empty object");const J=G.getSize(new X),O=2/J.length(),le=G.getCenter(new X),P=new V;P.add(s),P.scale.setScalar(O),P.position.copy(le).multiplyScalar(-O),D=J.y*O;const Q=-D/2;v=Oe(P),o=Ne(i,P,Q),c.add(P,o.plane),A.table.position.y=Q,B("reset"),n("ready")}).catch(()=>{t||n("error")}),{move:B,lamp:s=>{A.light(s),R()},dispose:()=>{if(t=!0,K.disconnect(),cancelAnimationFrame(E),a.onpointerdown=a.onpointermove=a.onwheel=a.ondblclick=null,a.remove(),w?.dispose(),A.dispose(),o?.dispose(),x.dispose(),S){for(const s of U)S.add(s);(!S.parent||!v||!o)&&W(S)}W(f),i.dispose(),i.forceContextLoss()}}}function at({id:e,name:g,url:d,close:n,angle:r,elevation:u,portrait:i}){const a=C.useRef(null),t=C.useRef(),[f,x]=C.useState("loading"),[h,c]=C.useState(0),[o,v]=C.useState(0);C.useEffect(()=>{if(a.current){try{t.current=Ye(a.current,e,d,x,r,u)}catch{x("error")}return()=>{t.current?.dispose(),t.current=void 0}}},[e,d,h,r,u]),C.useEffect(()=>{t.current?.lamp(o)},[o,h,e]);const w=p=>t.current?.move(p);return C.useEffect(()=>{const p=l=>{l.ctrlKey||l.altKey||l.metaKey||!ae[l.key]||(l.preventDefault(),l.stopPropagation(),w(ae[l.key]))};return window.addEventListener("keydown",p,!0),()=>window.removeEventListener("keydown",p,!0)},[]),ce.createPortal(m.jsxs(ze,{className:"sl-inspect",label:"查看模型",onClose:n,children:[m.jsxs("header",{children:[m.jsx(Re,{size:20}),m.jsx("h3",{children:g}),m.jsx("div",{className:"inspect-lighting","aria-label":"查看灯光",children:He.map((p,l)=>{const M=[Ae,Ee,_e][l];return m.jsxs("button",{"aria-pressed":o===l,"data-lamp":l,onClick:()=>v(l),children:[m.jsx(M,{size:15}),p]},l)})}),m.jsx(De,{onClick:n})]}),m.jsxs("div",{className:"inspect-stage",ref:a,"data-testid":"inspect-stage","data-status":f,"data-subject":e,"data-lamp":o,children:[f==="loading"&&i&&m.jsx("img",{className:"inspect-portrait",alt:"",src:i}),f==="loading"&&m.jsx("span",{children:"正在准备模型…"}),f==="error"&&m.jsx("button",{className:"sl-secondary",onClick:()=>{x("loading"),c(p=>p+1)},children:"模型加载失败，重试"})]}),m.jsxs("div",{className:"inspect-controls",children:[m.jsx("span",{children:"拖动旋转　滚轮缩放　双击复位"}),m.jsx("button",{"aria-label":"向左转",title:"向左转 ←",onClick:()=>w("left"),children:m.jsx(Le,{size:18})}),m.jsx("button",{"aria-label":"向右转",title:"向右转 →",onClick:()=>w("right"),children:m.jsx(Te,{size:18})}),m.jsx("button",{"aria-label":"缩小",title:"缩小 −",onClick:()=>w("out"),children:m.jsx(Ie,{size:18})}),m.jsx("button",{"aria-label":"放大",title:"放大 +",onClick:()=>w("in"),children:m.jsx(We,{size:18})}),m.jsx("button",{"aria-label":"复位",title:"复位 Home",onClick:()=>w("reset"),children:m.jsx(Be,{size:18})})]})]}),document.body)}export{at as default};
