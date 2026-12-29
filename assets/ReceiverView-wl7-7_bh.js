import{z as U,B as X,al as T,ax as y,K as D,aq as H,E as A,aV as O,aw as Y,av as G,ah as L,W as $,az as K,U as M,g as S,D as q,P as v,aS as N,C as u,aR as J,v as Q,w as Z,X as V}from"./three-BbKrfhnS.js";import{b as C}from"./worlds-D47AD-O-.js";import{a8 as W}from"./simulation-DaO0jMEo.js";import"./three-shaders-ykT57hW7.js";import"./react-BzJ3WV5g.js";import"./three-extras-DBqCG4PD.js";import"./audio-C3kLwxF1.js";import"./game-data-y78p7bLS.js";import"./district-grids-CzD2YDxy.js";function j(h,i,a,e,t){const s=document.createElement("canvas");s.width=s.height=128;const n=s.getContext("2d"),o=n.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"#fff"),o.addColorStop(.16,"rgba(255,255,255,.51)"),o.addColorStop(.45,"rgba(255,255,255,.116)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,0,128,128);const r=new O(s),l=new Y({map:r,color:t,blending:y,transparent:!0,depthTest:!0,depthWrite:!1}),p=new G(l);return p.position.set(h,i,a),p.scale.setScalar(e),p}function P(h){const i=h?612:152,a=new Float32Array(i*3);for(let n=0;n<a.length;n++)a[n]=(Math.sin((n+.132)*2917.34)*48168.73%1+1)%1;const e=new U;e.setAttribute("position",new X(a,3));const t=new T({transparent:!0,depthWrite:!1,blending:y,uniforms:{time:{value:0},rain:{value:0},snow:{value:0},height:{value:900}},vertexShader:`
    uniform float time, rain, snow, height;
    varying float a; varying vec3 tint; varying float streak;
    void main(){
      float k=position.z;
      vec3 p;
      float radius;
      float phase=position.y*41.73+k*11.;
      ${h?`
      streak=rain;
      float speed=mix(.24,1.72,rain)*(.66+.41*k);
      float v=fract(position.y+time*speed);
      p=vec3(position.x*5.8-4.+.64*v+snow*.174*sin(time*1.72+phase),2.622-1.981*v,-.941-2.54*k);
      radius=(1.+position.x*1.2+rain*7.24)*(1.56-.56*k);
      a=mix(.299,.153,rain)*smoothstep(0.,.17,v)*(1.-smoothstep(.83,.98,v));
      tint=vec3(.55,.77,1.);
      `:`
      streak=0.;
      float u=fract(position.y+.043*time*(.5+k*.42));
      p=vec3(-1.027+position.x*2.142+.088*sin(phase+.71*time),.716+u*.994,-.111+.706*k+.075*cos(phase+time*.51));
      float lamp=1.-smoothstep(.03,.683,length(p-vec3(-.61,1.137,.207)));
      tint=mix(vec3(.81,.94,1.),vec3(1.36,.862,.351),lamp);
      a=(.046+.29*lamp)*(.4+.6*pow(abs(cos(time*1.413+phase)),2.))*sin(3.14159*u);
      radius=(1.656+k*1.518)*(.842+lamp*.236);
      `}
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      gl_PointSize=max(1.,radius*height/900.);
    }`,fragmentShader:`
      varying float a; varying vec3 tint; varying float streak;
      void main(){
        vec2 q=gl_PointCoord-.5;
        q.x=(q.x-q.y*.243*streak)*(1.+9.*streak);
        gl_FragColor=vec4(tint,a*(1.-smoothstep(.076,.5,length(q))));
      }`}),s=new D(e,t);return s.frustumCulled=!1,s}function z(h){const i=new H(h?2.19:.438,h?1.546:.155),a=new T({transparent:!0,depthWrite:!1,blending:y,uniforms:{time:{value:0},wet:{value:0},tilt:{value:0}},vertexShader:`
      varying vec2 p;
      void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec2 p;uniform float time,wet,tilt;
      float noise(vec2 q){return fract(43.855*sin(dot(q,vec2(73.7,127.1))));}
      float pane(vec2 a){
        float n=noise(floor(a));
        vec2 q=fract(a)-.5;
        q.x+=.18*sin(16.*n);
        q.y+=.16*cos(22.*n);
        q.y*=.571;
        float d=length(q);
        return smoothstep(.621,.752,n)*(1.-smoothstep(.041,.127,d))*
          (.23+.936*smoothstep(.011,.064,-q.y+q.x*.467));
      }
      void main(){
        float u=p.x+.147*p.y+tilt;
        float streak=(1.-smoothstep(.013,.115,abs(u-.226)))*.059+
          (1.-smoothstep(.017,.079,abs(u-.933)))*.15;
        ${h?`
        float drops=wet*(pane(p*vec2(49.,36.))+.69*pane(vec2(12.*p.x+3.,p.y*8.+.44*time)));
        gl_FragColor=vec4(.376,.709,1.,.032+streak+.486*drops);
        `:`
        float rim=1.-smoothstep(.008,.043,min(p.y,1.-p.y));
        gl_FragColor=vec4(1.,.848,.633,.015+streak+.252*rim);
        `}
      }
    `}),e=new A(i,a);return h?e.position.set(-.746,1.69,-.812):e.position.set(.178,1.098,.308),e}class tt{outside=P(!0);dust=P(!1);sash=z(!0);lens=z(!1);lamp=j(-.62,1.293,.161,.662,16750390);button=j(.178,.842,.328,.108,7929801);constructor(i){i.add(this.outside,this.dust,this.sash,this.lens,this.lamp,this.button)}update(i,a,e,t,s){const n=!!a.isRaining,o=this.outside.material.uniforms;o.rain.value=+n,o.snow.value=+!n,this.outside.visible=n||a.isColdWave||a.isSnowing;for(const r of[this.dust,this.outside])r.material.uniforms.time.value=i,r.material.uniforms.height.value=window.innerHeight;this.sash.material.uniforms.time.value=i,this.sash.material.uniforms.wet.value=+n,this.sash.material.uniforms.tilt.value=e*.388,this.lens.material.uniforms.tilt.value=e,this.lamp.material.opacity=.347*t,this.button.material.opacity=s}dispose(){for(const i of[this.outside,this.dust,this.sash,this.lens])i.material.dispose(),i.geometry.dispose();for(const i of[this.button,this.lamp])i.material.map?.dispose(),i.material.dispose()}}const f=V.lerp,F=V.clamp,w={Tuner:[.311,.894,.313],Band:[.046,.894,.313],Cursor:[.178,1.101,.301],Meter:[.178,.925,.303],Feed:[.772,1.07,.194],TakeUp:[1.032,1.07,.194]},I=new u(9758463),et=new u(16739907),it=new u(6422460),st=new u(16757585),at=new u(8408617),nt=new u(9025228),R=new u(4743028),B=new u(1189182),ot=h=>h<.45?B.clone().lerp(R,h/.45):R.clone().lerp(nt,(h-.45)/.55);class gt{scene=new L;camera=new $(36,1,.027,32);grade=new K;axes={};rig=new M;target=new S;point=new S;key=new q(16768949,1.161);side=new q(11259903,1.77);lamp=new v(16756051,1.053,1.83,1.867);plate=new v(16751427,.026,.261,1.954);edge=new v(16760707,.659,1.83,1.901);fill=new N(13887231,11895908,1.213);materials=new Set;weather=new tt(this.scene);indicator;dial;cursor;bulb;ambient;loaded=!1;failed=!1;dead=!1;elapsed=0;time=0;pointerX=0;pointerY=0;feed=0;hand=0;needle=0;open=0;voltage=1;rpm=0;panorama=0;gain=50;frequency=980;current;constructor(i,a){const e=this.scene;e.environment=a.environment,e.environmentRotation.copy(a.environmentRotation),e.environmentIntensity=.268,e.background=B.clone(),e.fog=new J(1648186,.079),e.add(this.rig,this.key,this.key.target,this.side,this.side.target,this.fill,this.lamp,this.plate,this.edge);const t=this.key;t.position.set(-1.024,2.012,1.58),t.target.position.set(.165,1.034,-.186),t.castShadow=!0,Object.assign(t.shadow.camera,{near:.23,far:4.38,left:-1.483,right:1.501,bottom:-1.307,top:1.32}),t.shadow.camera.updateProjectionMatrix(),t.shadow.mapSize.setScalar(C.getState().quality==="fast"?1024:2048),t.shadow.bias=-164e-6,t.shadow.normalBias=.00115,this.side.position.set(-.356,1.968,-1.376),this.side.target.position.set(.517,1.137,.121),this.lamp.position.set(-.607,1.223,.185),this.plate.position.set(.178,1.091,.378),this.edge.position.set(1.26,1.522,.456),i.instantiate("/jiangwan-twelve-nights/assets/refit/listening.glb").then(s=>{if(!s||this.dead)throw Error("Missing desk");this.install(s),this.loaded=!0}).catch(()=>{this.failed=!0})}install(i){for(const e of Object.keys(w)){const t=this.axes[e]=new M;t.position.fromArray(w[e]),t.name=e,this.rig.add(t)}this.rig.add(i);const a=[];i.traverse(e=>{if(!(e instanceof A)||!(e.material instanceof Q))return;const t=e.material=e.material.clone(),s=t.name.replace("Refit","");this.materials.add(t);const n=e.name.startsWith("Riverbank");e.castShadow=!n,e.receiveShadow=!n,t.envMapIntensity=1.016,(e.name.startsWith("Treillage")||e.name.startsWith("Drape"))&&(t.side=Z),t.map&&(t.map.anisotropy=4),s==="Alloy"&&(t.metalness=.54,t.roughness=.336,t.envMapIntensity=1.284),s==="Scope"&&(this.dial=t),s==="Cursor"&&(this.cursor=t),s==="Filament"&&(t.emissive.setHex(16760169),t.emissiveIntensity=1.684,n?this.ambient=t:this.bulb=t),s==="LED"&&(t.emissive.copy(I),t.emissiveIntensity=1.228,n||(this.indicator=t)),s in w?a.push([e,s]):e.name.startsWith("Feed")?a.push([e,"Feed"]):e.name.startsWith("TakeUp")&&a.push([e,"TakeUp"])});for(const[e,t]of a){const s=this.axes[t];s.add(e),e.position.sub(s.position)}if(!this.indicator||!this.dial||Object.values(this.axes).some(e=>!e.children.length))throw Error("No dial");this.rig.updateMatrixWorld(!0)}enter(i,a){this.current=i,this.elapsed=this.rpm=this.hand=this.feed=this.open=0,this.panorama=i.mode==="tune"?0:.255,this.pointerX=this.pointerY=0,this.frequency=i.dial.mhz,this.gain=i.dial.gain;const e=a.time.hour+a.time.minute/60,t=W(Math.min((e-5.37)/2.2,(19.72-e)/2.16)),s=a.weather.isRaining||a.weather.isSnowing,n=t*(s?.573:1),o=ot(t*(s?.719:1));this.scene.background.copy(o),this.scene.fog.color.copy(o),this.scene.environmentIntensity=.296+.172*n,this.fill.intensity=.831+.572*n,this.key.intensity=1.98+.33*n,this.side.intensity=1.018+1.159*n,this.voltage=a.power.isPowerOff?.06:1-n*.233,this.ambient.emissiveIntensity=1.849-t*1.651}dials(i,a){const e=this.time,t=i.active,s=1-Math.exp(-a*31),n=i.strength;this.needle=f(this.needle,n,.014+(1-s)*.05+s*.568),this.rpm=f(this.rpm,t?1:0,1-Math.exp(-a*(t?7.3:3.9))),this.gain=f(this.gain,i.dial.gain,s),this.frequency=f(this.frequency,i.dial.mhz,s);const o=(this.frequency-880)/200;this.feed+=a*this.rpm;const r=this.axes;r.Feed.rotation.z=-this.feed*2.317,r.TakeUp.rotation.z=-this.feed*3.463,r.Band.rotation.z=(.5-this.gain*.01)*4.88,r.Tuner.rotation.z=(.5-o)*4.88,r.Cursor.position.x=-.009+.375*o;const l=.028*Math.sin(e*51.54)*Math.cos(e*28.21),p=t?.287+.668*i.level+l:this.needle+l*(1-n);r.Meter.rotation.z=(.5-p)*1.041,this.cursor&&this.cursor.emissive.setHex(12399378).multiplyScalar(.216+.12*n);const m=this.voltage*(.994+.006*Math.sin(e*14.2));this.lamp.intensity=.657*m,this.bulb.emissiveIntensity=4.295*m,this.edge.intensity=.521*m,this.plate.intensity=.0041+n*.0048,this.dial.emissive.copy(at).lerp(st,.491+n*.506).multiplyScalar(1.122),this.indicator.emissive.copy(t?et:i.locked?it:I);const c=t?.549+.451*Math.cos(e*6):i.locked?.975:.43;this.indicator.emissiveIntensity=1.737*c,this.hand=c}project(i,a,e){const t=this.point,s=(n,o,r,l,p,m=0,c=0)=>{const d=i.parts[n]??={x:0,y:0,r:0};t.set(o,r,l).project(this.camera),d.x=(t.x+1)*a*.5,d.y=(1-t.y)*e*.5;const g=t.x;t.set(o+p,r,l).project(this.camera),d.r=Math.abs(t.x-g)*a*.5,m&&(t.set(m,c,l).project(this.camera),d.dx=(t.x+1)*a*.5-d.x,d.dy=(1-t.y)*e*.5-d.y)};s("mhz",.311,.894,.335,.093),s("gain",.046,.894,.335,.093),s("scale",-.009,1.098,.308,.076,.366,1.098),s("record",.178,.842,.333,.047),s("speaker",-.234,.989,.304,.156),s("tape",.902,1.053,.247,.234)}frame(i,a){const e=window.innerWidth,t=window.innerHeight,s=this.camera,n=i.mode==="tune",o=i.mode==="listening"||i.mode==="heard",r=1-Math.exp(-3.764*a);this.open=f(this.open,o?1:0,r),this.panorama=f(this.panorama,o?1:n?0:.281,r);const l=this.panorama,p=this.open,m=i.drag?0:1-Math.exp(-a*2.913);this.pointerX=f(this.pointerX,i.pointer.x,m),this.pointerY=f(this.pointerY,i.pointer.y,m);const c=1-W(this.elapsed/.836),d=.222-.426*l+this.pointerX*.031+Math.sin(this.time*.513)*.008+c*c*.273,g=1.212+Math.sin(this.time*.42)*.005+this.pointerY*.023+.146*c*c+.058*l;s.position.set(d,g,2.029+.137*l+.422*c*c),this.target.set(.011+.349*p,1.01+.068*p,.253-.091*p),s.lookAt(this.target);const x=this.target.distanceTo(s.position),_=F(e*.282,304,461)+F(e*.048,36,109),b=Math.min(e*.408,_)*(1-p),k=Math.max(1.034,1.389*t/(e-b)),E=k*(1+.067*l)+Math.max(.015,2.114*t/e-k)*p+.164*c*c;s.fov=2*Math.atan(.5*E/x)*180/Math.PI,s.setViewOffset(e,t,b*.48,t*(.042+.027*p),e,t),s.updateMatrixWorld(!0),this.project(i,e,t),this.grade.set(1.024,1.049,C.getState().quality==="fast"?0:4.134+l*.943,x-.049),this.weather.update(this.time,this.state.weather,(d-.217)*.51,this.voltage,this.hand)}state;draw(i,a,e,t){if(this.failed){i.fail();return}if(!this.loaded||i.fallback||this.dead)return;const s=i!==this.current;s&&this.enter(i,t),this.state=t,document.hidden&&(e=0),this.time+=e,this.elapsed+=e,this.dials(i,e),this.frame(i,e),s&&a.prepare(this.scene,this.scene,this.camera),a.render(this.scene,this.camera,this.grade),i.ready||i.prepared()}dispose(){this.dead=!0,this.weather.dispose(),this.key.shadow.dispose();for(const i of this.materials)i.dispose();this.materials.clear(),this.scene.clear(),this.state=void 0,this.current=void 0}}export{gt as ReceiverView};
