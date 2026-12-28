
// Rei Macaco: charuto no bolso, vultos pretos e parry
const MOUTH=[0,1.07,.44],CIG={rest:[-.95,0,.42,-.75],bolso:[.19,-.39,-.02,-1.46],boca:[-1.27,-1.01,.04,-1.3],fora:[-.48,.24,.13,-1.74]},
CIGK=[[0,'rest'],[.6,'bolso'],[.85,'bolso'],[1.45,'boca'],[2.1,'boca'],[2.45,'fora'],[2.9,'fora'],[3.3,'bolso'],[3.6,'rest']];
function cigarInit(e){if(e.ember)return;const m=c=>new THREE.MeshStandardMaterial({color:c,roughness:.8,flatShading:true});
const bag=new THREE.Mesh(new THREE.BoxGeometry(.2,.17,.07),m(0x2a1610)),flap=new THREE.Mesh(new THREE.BoxGeometry(.22,.05,.09),m(0xc99a4a));bag.position.set(.32,.28,.34);flap.position.set(.32,.38,.34);e.body.add(bag,flap);
const band=new THREE.Mesh(new THREE.CylinderGeometry(.032,.032,.05,8),m(0xc99a4a));band.position.y=-.06;e.cigar.add(band);
e.ember=new THREE.Mesh(new THREE.SphereGeometry(.033,8,6),new THREE.MeshBasicMaterial({color:0xff6a10}));e.ember.position.y=.155;e.cigar.add(e.ember)}
function cigarWisp(p,v,size,life){const m=new THREE.MeshBasicMaterial({color:0xc8c6d0,transparent:true,opacity:.45,depthWrite:false}),o=new THREE.Mesh(new THREE.IcosahedronGeometry(size,1),m);o.position.copy(p);sc.add(o);fx.push({o,m,t:life,max:.45});const t0=performance.now();o.onBeforeRender=()=>{const u=(performance.now()-t0)/1000;o.position.copy(p).addScaledVector(v,u);o.scale.setScalar(1+u*2.5)}}
function cigarPose(e,t,dt){cigarInit(e);let i=0;while(i<CIGK.length-2&&t>CIGK[i+1][0])i++;const[t0,a]=CIGK[i],[t1,b]=CIGK[i+1],u=Math.max(0,Math.min(1,(t-t0)/(t1-t0))),k=u*u*(3-2*u),v=CIG[a].map((x,j)=>x+(CIG[b][j]-x)*k),sh=e.sh[1],el=e.el[1];
sh.rotation.set(v[0],v[1],v[2]);el.rotation.set(v[3],0,0);
e.hd.rotation.x=t>1.45&&t<2.1?.08:t>=2.35&&t<3?-.3:0;
const c=e.cigar;if(c.parent!==el)el.add(c);c.visible=t>.7&&t<3.25;c.position.set(0,-.54,.08);
const q=sh.quaternion.clone().multiply(el.quaternion).invert();c.quaternion.copy(q.multiply(new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),new V(0,-.12,1).normalize())));
e.ember.scale.setScalar(t>1.45&&t<2.1?1.3+Math.sin(t*14)*.35:.9);
e.wisp=(e.wisp||0)-dt;if(e.wisp>0)return;e.wisp=.07;e.g.updateMatrixWorld(true);
if(c.visible)cigarWisp(e.ember.getWorldPosition(new V()),new V(0,.7,0),.05,.9);
if(t>2.4&&t<3.1){const from=e.body.localToWorld(new V(...MOUTH)),f=new V(Math.sin(e.g.rotation.y),0,Math.cos(e.g.rotation.y));cigarWisp(from,f.multiplyScalar(3+R()*2).add(new V((R()-.5)*1.6,R()*.8-.1,(R()-.5)*1.6)),.14,1.4)}}
kingRage=function(e){e.p2=true;e.taken=0;e.cur=null;set(e,'idle',1);let time=0;scene(8,[[2.8,'Isso está ficando divertido.','Rei Macaco']],(t,dt)=>{time+=dt;kPose(e,dt,{crouch:.1});cigarPose(e,Math.min(3.6,time*.8),dt);const a=e.g.rotation.y;look([e.p.x+Math.sin(a+.4)*4.5,21,e.p.z+Math.cos(a+.4)*4.5],[e.p.x,20.6,e.p.z])},()=>{e.cigar.visible=false;e.hd.rotation.x=0;e.cd=1;msg('Golpeie o centro da fumaça 3 vezes para dissipá-la',3500)})};
// vulto preto em todo movimento
function darkGhost(e){const c=e.g.clone(),m=new THREE.MeshBasicMaterial({color:0x020104,transparent:true,opacity:.6,depthWrite:false});c.traverse(o=>{if(o.isMesh){o.material=m;o.castShadow=false}});const a=e.g.rotation.y;c.position.x-=Math.sin(a)*.3;c.position.z-=Math.cos(a)*.3;sc.add(c);fx.push({o:c,m,t:.42,max:.6})}
const aiCig=kingAI;kingAI=function(e,dt){cigarInit(e);const x=e.p.x,z=e.p.z;aiCig(e,dt);if(e.over||e.state=='wait')return;
if(e.state=='smoke')cigarPose(e,e.t,dt);else{e.cigar.visible=false;e.hd.rotation.x=e.cur?e.hd.rotation.x:0}
const now=[e.g.rotation.y,e.body,e.sh[0],e.sh[1],e.el[0],e.el[1],e.lg[0],e.lg[1]].flatMap(o=>typeof o=='number'?[o]:[o.rotation.x,o.rotation.y,o.rotation.z]),speed=Math.hypot(e.p.x-x,e.p.z-z)/dt,turn=e.prev?now.reduce((a,v,i)=>a+Math.abs(v-e.prev[i]),0)/dt:0;e.prev=now;
e.gt2=(e.gt2||0)-dt;if((speed>.5||turn>1.2)&&e.gt2<=0){e.gt2=speed>15?.035:.09;e.g.updateMatrixWorld(true);darkGhost(e)}};
// parry do Rei Macaco
const hurtBase=hurt;hurt=function(e,d,push){if(e.king&&e.hp>0&&!gin&&Math.abs(P.p.y-18)<=3&&(P.state=='atk'||P.state=='rush')&&['idle','side','back','kparry'].includes(e.state)&&T>=(e.pcd||0)&&R()<(e.p2?.45:.3)){
e.pcd=T+3.5;clang(P,e);tone(1800,.35,'square',.4);tone(2600,.5,'triangle',.3);shake=.45;set(e,'kparry',.45);e.cur=null;e.cd=.7;set(P,'stun',1.1);P.queue=null;P.vx=P.vz=0;msg('Parry do Rei Macaco! Atordoado',1100);return}
hurtBase(e,d,push)};
// estrelas e cambaleio enquanto atordoado
{const stars=new THREE.Group();for(let i=0;i<4;i++){const o=new THREE.Mesh(new THREE.OctahedronGeometry(.09),new THREE.MeshBasicMaterial({color:0xffd840}));o.position.set(Math.cos(i*PI/2)*.42,0,Math.sin(i*PI/2)*.42);stars.add(o)}let was=false;
const tick=()=>{requestAnimationFrame(tick);const on=!!P&&P.state=='stun'&&S.stage==8;if(on){if(!stars.parent)sc.add(stars);stars.position.set(P.p.x,P.p.y+2.15,P.p.z);stars.rotation.y=T*7;P.g.rotation.z=Math.sin(T*14)*.09}else if(was){sc.remove(stars);P.g.rotation.z=0}was=on};requestAnimationFrame(tick)}
