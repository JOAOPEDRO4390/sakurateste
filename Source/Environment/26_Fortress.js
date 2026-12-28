// portas do templo e fortaleza
const tdoors=[[0,-44.7],[0,-.3]].map(([x,z])=>[-1,1].map(q=>{const d=box(2.6,6,.3,0x5a4632,x+q*1.3,3,z,W8);orb(d,.35,std(0x8d1720),-q*.5,0,z<-9?.2:-.2,1,1,.3);return d}));
m0=sc.children.length;const wins=new THREE.MeshBasicMaterial({color:0x1a2450});
const FL=[],exits=[];let fm=sc.children.length;
for(let i=0;i<4;i++){if(i){FL.push(grab(fm));fm=sc.children.length}const y=i*6,s=i%2?1:-1;if(i==3){const fl=(w,d,x,z)=>box(w,.4,d,0x3c3440,x,y-.2,z).receiveShadow=true;fl(48,64,0,-18);
for(const q of[-1,1]){box(.6,1.1,64,0x7a1f22,q*24,y+.55,-18);box(1,.25,64,0x1f1c28,q*24,y+1.2,-18)}for(const z of[14,-50]){box(48,1.1,.6,0x7a1f22,0,y+.55,z);box(48,.25,1,0x1f1c28,0,y+1.2,z)}
for(const x of[-23,23])for(const z of[13,-18,-49]){cyl(.35,.45,5,0x7a1f22,x,y+2.5,z);mesh(new THREE.ConeGeometry(1.4,1,4),0x1f1c28,x,y+5.4,z).rotation.y=PI/4;const l=mesh(new THREE.SphereGeometry(.35,8,6),0,x*.96,y+3.6,z);l.material=new THREE.MeshBasicMaterial({color:0xffa040})}
for(const r of[13,9]){const t=mesh(new THREE.TorusGeometry(r,.12,4,48),0x8d1720,0,y+.03,-22);t.rotation.x=PI/2}
for(const q of[-1,1])cyl(.5,.6,9,0xb3322c,q*6,y+4.5,-46);box(16,.8,1.2,0x1c1216,0,y+9.2,-46);box(13.5,.5,.8,0xb3322c,0,y+7.6,-46);
const moon=new THREE.Mesh(new THREE.SphereGeometry(7,18,14),new THREE.MeshBasicMaterial({color:0xe8eeff,fog:false}));moon.position.set(-30,y+22,-95);sc.add(moon);
for(let k=0;k<40;k++){const a=k*2.4,r=45+k%7*6;box(4+k%3*3,3+k*7%11,4,0x0c0e18,Math.sin(a)*r,y-16+(k%5),Math.cos(a)*r-18)}
for(const z of[-4,-36]){const l=new THREE.PointLight(0xffa050,1.1,34);l.position.set(0,y+6,z);sc.add(l)}continue}
box(28,.4,34,i?0x4a3226:0x3a2820,0,y-.2,-16).receiveShadow=true;
for(const[w,x,z,ry]of[[34,-13.8,-16,PI/2],[34,13.8,-16,-PI/2],[28,0,-33,0],[28,0,1,PI]]){const p=mesh(new THREE.PlaneGeometry(w,6),0x6a4a34,x,y+3,z);p.rotation.y=ry;for(const o of[-9,0,9]){const n=new THREE.Mesh(new THREE.PlaneGeometry(3,2.4),wins);n.position.set(x+(ry?(x<0?.05:x>0?-.05:o):o),y+3.2,z+(x?o:(z<0?.05:-.05)));n.rotation.y=ry;sc.add(n)}}
for(const x of[-6,6])for(const z of[-7,-16,-25])box(.6,5.6,.6,0x7a1f22,x,y+2.8,z);
{box(5,5.2,.3,0x3a1c10,0,y+2.6,-32.8);box(6,.5,.6,0xd9b36c,0,y+5.4,-32.7);const d=box(4,4.6,.2,0,0,y+2.3,-32.6);d.material=new THREE.MeshBasicMaterial({color:0x241014});exits.push(d)}}
FL.push(grab(fm));const W9=new THREE.Group();sc.add(W9);FL.forEach(g=>W9.add(g));
m0=sc.children.length;box(80,1,90,0x14161c,200,-.5,-25);for(let i=0;i<7;i++){const w=30-i*3;box(w,6,w*.6,0x241c22,200,3+i*7.5,-40);mesh(new THREE.ConeGeometry(w*.8,2,4),0x12101a,200,7+i*7.5,-40).rotation.y=PI/4;for(let x=-w/2+2;x<w/2;x+=4){const n=box(1,1.6,.1,0,200+x,3+i*7.5,-40+w*.3+.1);n.material=wins}}box(5,5,.3,0x0c0608,200,2.5,-30.8);
W9.add(grab(m0));WL.push([]);AL.push([[3,-3],[3,-3]]);yinyang(3,-3,FL[0]);
function ground(a){return(a.lv||0)*6}
function nextFloor(){moving=true;$('#fade').style.opacity=1;tone(90,.8,'sine',.4);setTimeout(()=>{P.lv=(P.lv||0)+1;const roof=P.lv==3;P.p.set(0,P.lv*6,roof?-8:-2);P.gy=P.lv*6;P.vy=0;P.g.rotation.y=PI;yaw=PI;cam.position.set(1.4,P.p.y+3,P.p.z+5);if(roof){S.roof=true;store()}$('#fade').style.opacity=0;moving=false;msg(roof?'O terraço':'Andar '+(P.lv+1),2500)},1000)}
function fortIntro(){P.fort=true;P.p.set(200,0,-6);P.g.rotation.y=PI;scene(11,[],(t,dt)=>{if(R()<dt*.8){bolt(200+R()*40-20,-42);hemi.intensity=1.6}hemi.intensity+=(.35-hemi.intensity)*dt*5;P.chest.rotation.x=-.3;if(t<7)look([201.5,.5,-3],[199.5,3+t*5,-38]);else look([204,3,-9+t*.2],[200,5,-30]);$('#fade').style.opacity=t>9.8?1:0},()=>{$('#fade').style.opacity=0;P.p.set(0,0,-3);P.chest.rotation.x=0;yaw=PI;msg('A Fortaleza',4000)})}
const vase=(x,y,z,p=sc,c=0x2a5a8a)=>{const m=mesh(new THREE.LatheGeometry([[.15,0],[.4,.4],[.3,.8],[.14,1],[.22,1.15]].map(a=>new THREE.Vector2(...a)),10),c,x,y,z,p);return m},chest=(x,y,z,p=sc)=>{box(1.3,.7,.8,0x6a3c1c,x,y+.35,z,p);const l=cyl(.42,.42,1.3,0x7a4a22,x,y+.7,z,p,10);l.rotation.z=PI/2;for(const q of[-.45,.45])box(.1,1.15,.86,0xd9b36c,x+q,y+.55,z,p)},chair=(x,y,z,p=sc)=>{box(.8,.1,.8,0x7a1f22,x,y+.6,z,p);box(.8,.9,.1,0x4a2a18,x,y+1.1,z-.36,p);for(const a of[-.32,.32])for(const b of[-.32,.32])box(.09,.6,.09,0x4a2a18,x+a,y+.3,z+b,p)};
m0=sc.children.length;
for(let x=-11;x<12;x+=3.6)for(let z=-7;z>-33;z-=4.4){box(3.4,.02,4.2,0xb9a262,x,.03,z);box(.1,.025,4.2,0x2a3a22,x-1.65,.035,z)}
box(5,.03,9,0x7a1820,0,.06,-20);
for(const q of[-1,1]){for(let z=-9;z>-33;z-=9){box(2.6,.25,1.4,0x3a2012,q*11,.7,z);for(const a of[-1.1,1.1])box(.15,.6,1.2,0x3a2012,q*11+a,.3,z);vase(q*11,.82,z);for(const a of[-1,1])box(.9,.18,.9,0x8a1f2a,q*11+a*.7,.12,z+1.5)
for(let j=0;j<4;j++){const sc_=box(.12,3,1.1,j%2?0xe8d8b0:0xd8c090,q*(12.9-(j%2)*.35),1.5,z-2.6-j*1.05)}box(.08,3.4,1.3,0xf0e6d0,q*13.3,5,z-1);box(.09,2.4,.2,0x20141c,q*13.25,5,z-1)}
vase(q*11.8,0,-5,sc,0xd8d0c0);vase(q*11.8,0,-32,sc,0x8a2a2a);chest(q*9,0,-33.6);chair(q*6,0,-33.4);
box(.5,.35,28,0x5a2a1a,q*13,6.6,-19);for(let z=-8;z>-34;z-=6){const l=mesh(new THREE.SphereGeometry(.45,10,8),0,q*8,6.6,z);l.material=new THREE.MeshBasicMaterial({color:0xffc870});l.scale.y=1.4;box(.03,1.8,.03,0x20141c,q*8,8,z)}}
const mi=grab(m0);W5.add(mi);
m0=sc.children.length;
for(const q of[-1,1]){box(7,4.5,4,0xd8c7a4,q*13,2.25,-102);for(const y of[3,5]){box(9,.35,5.4,0x1f1c28,q*13,y,-101.6)}for(let i=0;i<3;i++){const w=box(1.1,1.4,.1,0,q*(11+i*2),1.7,-99.9);w.material=new THREE.MeshBasicMaterial({color:0xffcf80})}
for(let z=-92;z>-99;z-=2.4){box(.5,1.1,.5,0x8a8690,q*5,.55,z);const l=box(.6,.5,.6,0,q*5,1.3,z);l.material=new THREE.MeshBasicMaterial({color:0xffb45e});mesh(new THREE.ConeGeometry(.55,.4,4),0x6a6672,q*5,1.75,z)}
cyl(.2,.3,1.4,0x4a2f2a,q*8,.7,-96);for(let i=0;i<3;i++)orb(sc,.8,std(0xf0a6bd),q*8+i*.5-.5,1.7+i*.3,-96);box(.4,3,.1,0x8a1f2a,q*3,2.6,-99.3)}
box(20,.5,5,0x2a2430,0,11.6,-102);mesh(new THREE.ConeGeometry(8,3,4),0x1f1c28,0,13.2,-102).rotation.y=PI/4;
const me=grab(m0);W4.add(me);
m0=sc.children.length;
for(let i=0;i<3;i++){const y=i*6,n9=sc.children.length;for(const q of[-1,1]){const x=q*12.8,free=(i%2?-1:1)!=q&&!(i&&((i-1)%2?-1:1)==q);vase(x,y,-2,sc,q>0?0x8a2a2a:0x2a5a8a);vase(x-q*.9,y,-30.5,sc,0xd8d0c0);chest(q*9,y,-31.8);chair(q*3.5,y,-32);if(free){chest(x,y,-14);chair(x,y,-19);vase(x,y,-25)}box(.1,2.6,1.2,0x8a1f2a,q*13.6,y+3.2,-22)}FL[i].add(grab(n9))}const nr=sc.children.length;
for(let x=-18;x<19;x+=6)for(const z of[-48,10]){const l=mesh(new THREE.SphereGeometry(.5,10,8),0,x,21.6,z);l.material=new THREE.MeshBasicMaterial({color:0xffa040});l.scale.y=1.35;box(.04,2.6,.04,0x20141c,x,23.4,z)}
for(const x of[-22,22])for(let z=-40;z<10;z+=12){box(.5,1.6,.5,0x6a6672,x,18.8,z);const l=box(.8,.7,.8,0,x,19.9,z);l.material=new THREE.MeshBasicMaterial({color:0xffc060});mesh(new THREE.ConeGeometry(.75,.5,4),0x35303c,x,20.5,z)}
FL[3].add(grab(nr));
// guardas da fortaleza
