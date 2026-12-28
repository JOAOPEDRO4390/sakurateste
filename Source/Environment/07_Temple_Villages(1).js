box(14,4,3,0x6d2a30,0,2,-108);box(17,.6,5,0x241f30,0,4.6,-108);box(5,3.6,.4,0x1c1216,0,1.8,-106.4);for(let i=-2;i<=2;i++)box(.2,3.6,.1,0xd9b36c,i,1.8,-106.1);
for(let i=0;i<14;i++){const m=mesh(new THREE.ConeGeometry(16+R()*12,18+R()*22,5),0x2b2340,-90+i*14,6,-135-R()*25);m.castShadow=false}
function lantern(x,z){prop('lantern',x,z)}
for(let z=0;z>-100;z-=9)lantern(Math.sin(z*.08)*2+(z%2?2.6:-2.6),z);
const AL=[[[3,-1],[-3,-62]],[[3,-1],[-6,-52]]];let altars=AL[0];
const spins=[];let yy;
function yinyang(x,z,p=sc){if(!yy){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),dot=(y,r,col,a=0,b=Math.PI*2)=>{g.fillStyle=col;g.beginPath();g.arc(128,y,r,a,b);g.fill()};dot(128,126,'#fff6d8');dot(128,126,'#5a4320',-Math.PI/2,Math.PI/2);dot(65,63,'#5a4320');dot(191,63,'#fff6d8');dot(65,18,'#fff6d8');dot(191,18,'#5a4320');yy=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide,transparent:true})}
const gold=new THREE.MeshStandardMaterial({color:0xe8b040,metalness:.7,roughness:.3,emissive:0x6a4000}),dark=mat(0x26222a),fire=new THREE.MeshBasicMaterial({color:0xffc02a}),core=new THREE.MeshBasicMaterial({color:0xfff2a0});
const m=(geo,mt,a,b,c)=>{const o=mesh(geo,0,x+a,b,z+c,p);o.material=mt;return o},hex=(r,h,mt,y)=>m(new THREE.CylinderGeometry(r,r,h,6),mt,0,y,0);
hex(1.75,.12,dark,.06);hex(1.6,.08,gold,.16);hex(1.45,.22,dark,.31);hex(1.58,.1,gold,.47);
const d=m(new THREE.CircleGeometry(.85,32),yy,0,.54,0);d.rotation.x=-PI/2;m(new THREE.TorusGeometry(.95,.09,6,32),gold,0,.55,0).rotation.x=PI/2;
for(let i=0;i<6;i++){const a=i*PI/3,cx=Math.sin(a)*1.4,cz=Math.cos(a)*1.4;m(new THREE.CylinderGeometry(.14,.16,.14,8),gold,cx,.58,cz);m(new THREE.ConeGeometry(.12,.4,6),fire,cx,.86,cz);const fc=m(new THREE.CircleGeometry(.16,20),yy,Math.sin(a+PI/6)*1.27,.31,Math.cos(a+PI/6)*1.27);fc.rotation.y=a+PI/6}
for(let i=0;i<3;i++)m(new THREE.BoxGeometry(.8,.1,.25),gold,0,.4-i*.14,1.45+i*.2);
for(const[a,h,mt]of[[0,1.3,fire],[-.4,.8,fire],[.4,.8,fire],[0,.7,core]]){const fl=m(new THREE.ConeGeometry(h*.22,h,4),mt,a,.55+h/2,-.85+(mt==core?.12:0));spins.push(fl)}}
for(const[x,z]of altars){yinyang(x,z);const l=new THREE.PointLight(0xffa04a,1.2,9);l.position.set(x,2,z);sc.add(l)}
const pN=500,pp=new Float32Array(pN*3);for(let i=0;i<pN;i++)pp.set([R()*40-20,R()*10,R()*40-20],i*3);
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));
const petals=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffc0d2,size:.12}));petals.frustumCulled=false;sc.add(petals);
// vilas
const grab=(n)=>{const g=new THREE.Group();sc.children.slice(n).forEach(c=>{sc.remove(c);g.add(c)});sc.add(g);return g};
const doors=[];for(const q of[-1,1]){box(13,4,.8,0x5a2a2e,q*9,2,-100);box(13.4,.4,1.4,0x241f30,q*9,4.2,-100);const h=new THREE.Group();h.position.set(q*2.5,0,-100);sc.add(h);box(2.5,3.8,.25,0x7a1f22,-q*1.25,1.9,0,h);for(let y=1;y<4;y++)box(2.4,.12,.3,0xd9b36c,-q*1.25,y,0,h);doors.push({h,q})}
{const HZ=[{"f":0,"p":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:0⟧","c":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:1⟧"},{"f":0,"p":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:2⟧","c":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:3⟧"},{"f":0,"p":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:4⟧","c":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:5⟧"},{"f":1,"p":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:6⟧","c":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:7⟧"},{"f":1,"p":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:8⟧","c":"⟦dados:Assets/Models/Environment/Temple_Villages.dat:9⟧"}];const dec=(b,T)=>new T(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer),k=new THREE.Color();
for(const d of HZ){const P=Float32Array.from(dec(d.p,Int16Array),v=>v/100),C=dec(d.c,Uint8Array),F=new Float32Array(C.length);
for(let i=0;i<C.length;i+=3){k.setHex(C[i]<<16|C[i+1]<<8|C[i+2]);F.set([k.r,k.g,k.b],i)}
const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(P,3));q.setAttribute('color',new THREE.BufferAttribute(F,3));
if(d.f)q.computeVertexNormals();sc.add(new THREE.Mesh(q,new(d.f?THREE.MeshLambertMaterial:THREE.MeshBasicMaterial)({vertexColors:true,side:THREE.DoubleSide,fog:!!d.f})))}}
{const a=prop3('arvore');a.position.set(6,0,-37.5);sc.add(a)}
for(let i=0;i<8;i++){const z=-5-i*12.5,x=Math.sin(z*.08)*2+(i%2?3.4:-3.4);(window.PT||(window.PT=[])).push([x,z]);walls.push([x,z,.2]);
const m=(w,h,d,y,c,basic)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new(basic?THREE.MeshBasicMaterial:THREE.MeshLambertMaterial)({color:c}));o.position.set(x,y,z);sc.add(o)};
m(.16,2.5,.16,1.25,0x2a1a12);m(.5,.1,.5,2.5,0x1c1216);m(.34,.42,.34,2.75,0xffc070,true);m(.6,.12,.6,3.02,0x1c1216)}
const W1=grab(sc.children.findIndex(o=>o===gnd)),WL=[walls.splice(0)];
let n0=sc.children.length;
box(70,1,150,0x27303a,0,-.5,-55).receiveShadow=true;
for(let z=6;z>-100;z-=1.5)box(3.4,.08,1.3,0x555a6e,0,.03,z);
for(const z of[-30,-64])for(let x=-14;x<15;x+=1.5)box(1.3,.09,3,0x4d5266,x,.03,z);
for(const[x,z]of[[-8,-10],[8,-10],[-8,-20],[8,-21],[-12,-39],[12,-39],[-5,-42],[6,-46],[-11,-74],[11,-74],[-8,-86],[9,-88]])house(x,z);
torii(-4);torii(-58);torii(-96);
for(let z=-6;z>-96;z-=7)for(const q of[-2.6,2.6])lantern(q,z);
cyl(1.2,1.2,.9,0x666a7a,9,.45,-57);walls.push([9,-57,1.4]);
for(const q of[-1,1])for(const y of[0,1])box(.25,5,.25,0x3a241c,-12+q*1.2,2.5,-55+(y?1.2:-1.2));box(3.4,.3,3.4,0x3a241c,-12,5,-55);mesh(new THREE.ConeGeometry(2.8,1.4,4),0x1f2233,-12,6.4,-55).rotation.y=PI/4;walls.push([-12,-55,1.9]);
for(let i=0;i<8;i++){const x=(i%2?5:-5),z=-24-i*8;box(2,.9,1,0x6b4a35,x,.45,z);box(2.4,.12,1.6,0x34456e,x,2.1,z);box(.1,2,.1,0x3a241c,x,1,z);walls.push([x,z,1.1])}
for(let i=0;i<200;i++){const x=(i%2?1:-1)*(16+R()*12);cyl(.09,.12,7,0x33564a,x,3.5,8-R()*112,sc,5)}
const moon=mesh(new THREE.SphereGeometry(5,16,12),0,-30,35,-130);moon.material=new THREE.MeshBasicMaterial({color:0xdfe8ff,fog:false});
for(const[x,z]of AL[1])yinyang(x,z);
for(const z of[-10,-32,-64,-90]){const l=new THREE.PointLight(0xffa04a,1.3,16);l.position.set(0,3,z);sc.add(l)}
const W2=grab(n0);WL.push(walls.splice(0));
function setStage(){const i=S.stage||0;ARENA.visible=i==2;W3.children.forEach(o=>{if(o.geometry&&o.geometry.parameters&&o.geometry.parameters.height==5)o.visible=false});W4.visible=i==3;W5.visible=i==4;W6.visible=i==5;W7.visible=i==6;W8.visible=i==7;W9.visible=i==8;invOpen=false;gates.forEach((d,j)=>d.position.x=(j?1:-1)*(S.clear7?4.6:1.55));petals.material.color.set(i==5?0x9ab83a:0xffc0d2);petals.material.size=i==5?.22:.12;gin=null;$('#sub').textContent='';allies=[];girl.g.visible=false;talk=null;hz.forEach(h=>h.o.forEach(o=>sc.remove(o)));hz=[];W1.visible=!i;W2.visible=i==1;W3.visible=i==2;gate2.position.y=-7;if(drop){sc.remove(drop);drop=null}altars=AL[i];walls.length=0;walls.push(...WL[i]);const c=i?0x0e1430:0x231a2f;sc.background.set(c);sc.fog.color.set(c);sc.fog.far=i?60:80;hemi.intensity=i?.45:.46;hemi.color.set(i?0x6f8cff:0xffc7d6);sun.intensity=i?.5:.55;sun.color.set(i?0x8fb0ff:0xffd2a0);sc.fog.near=i==3?5:18;if(i==3){sc.fog.far=42;sc.background.set(0x9a7c58);sc.fog.color.set(0x9a7c58);hemi.color.set(0xffc090);hemi.intensity=.7;sun.color.set(0xffa060);sun.intensity=.9}if(i==4){sc.background.set(0x140c10);sc.fog.color.set(0x140c10);hemi.color.set(0xffd0a0);hemi.intensity=.65;sun.intensity=.4}if(i==5){sc.background.set(0x8fae9a);sc.fog.color.set(0x8fae9a);sc.fog.far=95;hemi.color.set(0xdfffd0);hemi.intensity=.7;sun.color.set(0xfff0c0);sun.intensity=.8}if(i==6){sc.background.set(0xf0c890);sc.fog.color.set(0xf0c890);sc.fog.far=110;hemi.color.set(0xfff0d0);hemi.intensity=.7;sun.color.set(0xffe0a0);sun.intensity=1}if(i==7){sc.background.set(0x3a2a18);sc.fog.color.set(0x3a2a18);sc.fog.far=75;hemi.color.set(0xffd8a0);hemi.intensity=.6;sun.intensity=.7}if(i==8){sc.background.set(0x05060e);sc.fog.color.set(0x05060e);sc.fog.far=130;hemi.color.set(0x9aa8ff);hemi.intensity=.6;sun.intensity=.25}}
// budas
