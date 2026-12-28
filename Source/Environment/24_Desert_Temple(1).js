// deserto
m0=sc.children.length;
box(120,1,160,0xd9b873,0,-.5,-55).receiveShadow=true;const sand=std(0xcfa862);
for(let i=0;i<40;i++){const q=i%2?1:-1;orb(sc,1,sand,q*(24+R()*30),-.5,10-R()*125,8+R()*10,2+R()*5,6+R()*10)}
for(let i=0;i<30;i++){const x=(i%2?1:-1)*(5+R()*13),z=4-R()*100,h=2+R()*2;cyl(.28,.32,h,0x3f7a3a,x,h/2,z);for(const q of[-1,1]){box(.6,.2,.2,0x3f7a3a,x+q*.45,h*.55,z);cyl(.16,.16,h*.35,0x3f7a3a,x+q*.7,h*.72,z)}walls.push([x,z,.5])}
for(const[x,z]of[[-10,-20],[11,-45],[-12,-72]])house(x,z);torii(-12);torii(-58);
for(let k=0;k<4;k++){box(9-k*1.6,2,7-k*1.2,0xb9a58c,0,1+k*3,-112);mesh(new THREE.ConeGeometry(8-k*1.4,1,4),0x5a2f2a,0,2.5+k*3,-112).rotation.y=PI/4}
yinyang(3,1);const W7=grab(m0);WL.push(walls.splice(0));AL.push([[3,1],[3,1]]);
const mist=new THREE.Group();{const m=new THREE.MeshBasicMaterial({color:0xaab4c8,transparent:true,opacity:.13,depthWrite:false});for(let i=0;i<60;i++){const o=new THREE.Mesh(new THREE.CircleGeometry(2+R()*2.5,12),m);o.rotation.x=-PI/2;o.position.set(R()*8-4,.15+R()*.5,6-i*1.8);mist.add(o)}sc.add(mist);mist.visible=false}
function hitShadow(e){if(++e.hits>=3){e.hits=0;smoke(e.p);const to=tree(e.p.z);e.p.copy(to);smoke(to);set(e,'perch',1.4);msg('Ele sumiu na fumaça!',900)}}
function shadowIntro(){gin={t:0};playing=false;lock=null;keys.KeyW=false;$('#game').classList.add('h');P.p.x=0;P.p.z=Math.max(-90,Math.min(-4,P.p.z));P.g.rotation.y=PI;set(P,'idle',1)}
function shadowFilm(dt){const g=gin,t=(g.t+=dt),k=Math.min(1,t/2.5),z=P.p.z-7,mix=(a,b)=>Math.round(a+(b-a)*k),col=mix(0x8f,0x0c)*65536+mix(0xae,0x12)*256+mix(0x9a,0x1c);sc.background.set(col);sc.fog.color.set(col);hemi.intensity=.7-.3*k;sun.intensity=.8-.55*k;hemi.color.set(0x8aa0e0);pose(P,dt,0);
if(t>2.6&&!g.a){g.a=1;smoke(new V(0,0,z))}if(t>3.3&&!g.e){g.e=shadow(0,z);g.e.g.rotation.y=0;E.forEach(m=>sc.remove(m.g));E=[g.e]}if(g.e)pose(g.e,dt,0);
if(t>4.3&&!g.b){g.b=1;voice('Você acha que vai escapar dessa floresta com vida?','O Sombra')}
cam.position.set(1.6,2.2,P.p.z+(t<3?3:-3.5));cam.lookAt(0,1.7,z);if(t>9){gin=null;play();msg('O Sombra')}}
function night(){sc.background.set(0x0c121c);sc.fog.color.set(0x0c121c);hemi.intensity=.45;sun.intensity=.3;hemi.color.set(0x8aa0e0)}
// templo de areia
m0=sc.children.length;
for(const q of[-1,1]){box(17,7,1.5,0x9a7a50,q*11.6,3.5,-92);cyl(.9,1.1,9,0xb89a68,q*4,4.5,-91)}box(9,1.4,2,0x6b4a30,0,7.7,-92);
const gates=[-1,1].map(q=>{const d=box(3.1,6.8,.6,0x756a5c,q*1.55,3.4,-92);orb(d,.45,std(0x8d1720),-q*.6,0,.35,1,1,.2);return d});
W7.add(grab(m0));
m0=sc.children.length;
box(40,1,46,0xc2a06a,0,-.5,-23).receiveShadow=true;
for(const[w,x,z,ry]of[[46,-19.5,-23,PI/2],[46,19.5,-23,-PI/2],[39,0,-45,0],[39,0,0,PI]]){const p=mesh(new THREE.PlaneGeometry(w,16),0x6e5638,x,8,z);p.rotation.y=ry;p.castShadow=false}
const shaft=new THREE.MeshBasicMaterial({color:0xffe0a0,transparent:true,opacity:.09,blending:THREE.AdditiveBlending,depthWrite:false});
for(const q of[-1,1])for(let z=-6;z>-44;z-=9){cyl(.9,1.1,14,0xa88c60,q*17,7,z);box(2.6,.7,2.6,0x8a7048,q*17,13.6,z);orb(sc,1,std(0xd0ae74),q*18,0,z-4.5,2.6,.9,3);const r=cyl(.6,2,18,0,q*9,8,z,sc,10);r.material=shaft;r.rotation.z=-q*.5;r.castShadow=false}
for(const x of[-10,10]){box(2.4,1,2,0x8a7450,x,.5,-43);box(1.4,2.4,1,0x9a845c,x,2.2,-43);orb(sc,.6,std(0x9a845c),x,3.9,-43);for(let i=0;i<3;i++)orb(sc,.22,std(0x8d1720),x+Math.sin(i*2.1)*.35,2.3+Math.cos(i*2.1)*.35,-42.4)}
for(const z of[-10,-34]){const l=new THREE.PointLight(0xffc070,1,30);l.position.set(0,7,z);sc.add(l)}
yinyang(4,-5);const W8=grab(m0);WL.push([]);AL.push([[4,-5],[4,-5]]);
function guard(x,z,nk){const h=sk(human(0x1c1014,0x8d1720,2,nk?0:1),nk?'none':'kabuto'),red=new THREE.MeshBasicMaterial({color:0xff2010}),w=h.A[0].e.children[h.A[0].e.children.length-1];w.visible=false;
for(const q of[-1,1])orb(h.chest,.028,red,q*.055,.91,.165);box(.3,.13,.1,0x14080a,0,.82,.12,h.chest);box(.22,.5,.05,0x8d1720,0,-.3,.34,h.chest);
if(nk){mesh(new THREE.ConeGeometry(.5,.24,10),0x8a5a38,0,1.15,0,h.chest);h.sticks=[0,1].map(i=>{const g=new THREE.Group();g.position.y=-.34;h.A[i].e.add(g);for(let j=0;j<3;j++)mesh(new THREE.TorusGeometry(.035,.01,4,8),0x9a98a6,0,0,.06+j*.06,g);const st=cyl(.04,.04,.55,0x14080a,0,0,.5,g);st.rotation.x=PI/2;cyl(.05,.05,.1,0xb8804a,0,.25,0,st);return g})}
else{const g=new THREE.Group();g.position.y=-.34;h.A[0].e.add(g);const p=cyl(.04,.04,2.5,0x140c0e,0,0,.6,g);p.rotation.x=PI/2;const b=mesh(new THREE.TorusGeometry(.8,.07,4,20,PI*.6),0xcfd4dc,0,-.75,1.7,g);b.rotation.set(0,-PI/2,0)}
return actor(h,x,z,{hp:nk?340:420,max:nk?340:420,r:.5,guard:true,nk,xp:500,cd:1,dig:5,hit:.6})}
function guardAI(e,dt){if(S.stage==8&&Math.abs(P.p.y-e.p.y)>2.5&&e.state!='dead'){pose(e,dt,0);return}e.t+=dt;e.cd-=dt;e.dig-=dt;const d=Math.hypot(P.p.x-e.p.x,P.p.z-e.p.z)||1,go=v=>{e.p.x+=(P.p.x-e.p.x)/d*v*dt;e.p.z+=(P.p.z-e.p.z)/d*v*dt;solid(e)};let sp=0;
if(e.state=='dead'){pose(e,dt,0);if(e.t>2)e.g.visible=false;return}
if(e.sticks)e.sticks.forEach((g,i)=>g.rotation.x=e.state=='atk'?T*26+i*3:Math.sin(T*3+i)*.3+1.2);
if(e.state=='idle'&&d<17){face(e,P.p);const rg=e.nk?2.1:3.1;if(!e.nk&&e.dig<=0&&d>4){e.dig=8;set(e,'dig',.7);tone(90,.6,'sawtooth')}else if(d>rg){sp=e.nk?5.5:3.2;go(sp)}else if(e.cd<=0){e.k=R()<.5?'h':'v';e.n=e.nk?3:1;set(e,'atk',e.nk?.6:1.4);tone(250,.15)}else if(d<1.8){sp=2;go(-2)}}
else if(e.state=='atk'){e.hit=.62;if(!e.done&&e.t>e.dur*.68){e.done=true;tone(650,.08,'sawtooth');if(inArc(e,P,e.nk?2.4:3.4,1.2))hitP(e.nk?28:60,e)}if(e.t>=e.dur){if(--e.n>0){e.k=e.k=='h'?'v':'h';set(e,'atk',.4)}else{set(e,'retreat',.6);e.cd=1.2}}}
else if(e.state=='retreat'){sp=3;go(-3);if(e.t>=e.dur)set(e,'idle',1)}
else if(e.state=='dig'){e.p.y=-2.2*Math.min(1,e.t/e.dur);bit(e.p.x+R()-.5,.1,e.p.z+R()-.5,0xc2a06a,.15,new V(R()-.5,4,R()-.5),.5);if(e.t>=e.dur)set(e,'under',1.1)}
else if(e.state=='under'){e.under=true;if(d>.6)go(8);bit(e.p.x,.1,e.p.z,0xa8884e,.25,new V(R()-.5,3,R()-.5),.4);if(e.t>=e.dur){e.under=false;e.done=false;set(e,'pop',.7)}}
else if(e.state=='pop'){const u=e.t/e.dur;e.p.y=Math.max(0,Math.sin(u*PI)*2.6);if(!e.done&&u>.75){e.done=true;shake=.4;if(Math.hypot(P.p.x-e.p.x,P.p.z-e.p.z)<2.6&&P.p.y<1)hitP(70,e)}if(u>=1){e.p.y=0;set(e,'retreat',.5)}}
else if(e.t>=(e.dur||1))set(e,'idle',1);
pose(e,dt,sp)}
function mkMound(r){const g=new THREE.Group(),m=std(0xb8945a);m.flatShading=true;orb(g,r,m,0,0,0,1,.4,1);for(let i=0;i<9;i++){const a=i*.7,o=mesh(new THREE.DodecahedronGeometry(r*.22,0),0,Math.sin(a)*r,.08,Math.cos(a)*r,g);o.material=m}sc.add(g);g.visible=false;return g}
function areia(p,n,sp,size){for(let i=0;i<n;i++){const a=R()*7;bit(p.x+Math.sin(a)*R(),.1,p.z+Math.cos(a)*R(),R()<.6?0xc2a06a:0x8a6a44,size*(.4+R()),new V(Math.sin(a)*sp*R(),2+R()*sp,Math.cos(a)*sp*R()),.4+R()*.4)}}
function furrow(p,r){const m=new THREE.MeshBasicMaterial({color:0x7a5c36,transparent:true,opacity:.8}),o=new THREE.Mesh(new THREE.CircleGeometry(r,7),m);o.rotation.x=-PI/2;o.position.set(p.x,.04+R()*.02,p.z);sc.add(o);fx.push({o,m,t:1.6,max:.8})}
function tunnel(m,p,r,dt){m.visible=true;m.position.set(p.x,Math.sin(T*22)*.07,p.z);m.rotation.y+=dt*6;m.trail=(m.trail||0)-dt;if(m.trail<0){m.trail=.07;furrow(p,r*.8);areia(p,3,3,r*.2)}}
