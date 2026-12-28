function mecha(h){h.g.traverse(o=>{if(o.isMesh)o.visible=false});h.T.color.set(0x84262c);h.T.roughness=.45;h.T.side=THREE.DoubleSide;
const mk=(c,m,r)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,side:THREE.DoubleSide}),D=mk(0x251c23,.35,.5),R_=h.T,G=mk(0xc29a52,.55,.35),St=mk(0xd5d9e0,.6,.25),E_=new THREE.MeshBasicMaterial({color:0xff1a10}),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const put=(g,m,p,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{if(g.index)g=g.toNonIndexed();smooth(g);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;p.add(o);p.children.unshift(p.children.pop());return o};
// caixa de cantos redondos
const rb=(p,m,w,hh,d,x,y,z,rx,ry,rz)=>{const g=new THREE.BoxGeometry(w,hh,d,6,6,6),a=g.attributes.position,r=Math.min(w,hh,d)*.48,H=[w/2-r,hh/2-r,d/2-r];for(let i=0;i<a.count;i++){const v=[a.getX(i),a.getY(i),a.getZ(i)],n=v.map((c,k)=>Math.max(-H[k],Math.min(H[k],c))),e=v.map((c,k)=>c-n[k]),l=Math.hypot(...e)||1;a.setXYZ(i,...n.map((c,k)=>c+e[k]/l*r))}return put(g,m,p,x,y,z,rx,ry,rz)};
const tube=(p,m,pts,r)=>put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a=>V(...a))),32,r,8),m,p);
const lat=(p,m,prof,x=0,y=0,z=0,sz=1,a0=0,len=Math.PI*2)=>{const g=new THREE.LatheGeometry(prof.map(a=>new THREE.Vector2(...a)),36,a0,len);g.scale(1,1,sz);return put(g,m,p,x,y,z)};
const ball=(p,m,r,x,y,z,sx=1,sy=1,sz=1)=>{const g=new THREE.IcosahedronGeometry(r,3);g.scale(sx,sy,sz);return put(g,m,p,x,y,z)};
// placa curva com friso dourado. ang = direção, len = abertura
const arc=(p,m,r0,r1,hh,y,ang,len,sz=1,x=0,z=0)=>{lat(p,m,[[r1,-hh/2],[(r0+r1)/2+.012,0],[r0,hh/2]],x,y,z,sz,ang-len/2,len);const rim=(r,yy)=>tube(p,G,[...Array(9)].map((_,i)=>{const a=ang-len/2+len*i/8;return[x+Math.sin(a)*r,yy,z+Math.cos(a)*r*sz]}),.011);rim(r1,y-hh/2)};
const c=h.chest,PI_=Math.PI;
// couraça
lat(c,D,[[.19,0],[.21,.14],[.29,.36],[.34,.52],[.27,.65],[.1,.72]],0,0,0,.7);
for(let i=0;i<4;i++)arc(c,R_,.335-i*.022,.33-i*.025,.085,.53-i*.092,0,2.5,.75);
arc(c,D,.3,.34,.07,.63,0,1.7,.72);for(const q of[-1,1]){tube(c,R_,[[q*.12,.55,.25],[q*.17,.69,.16],[q*.17,.7,-.06],[q*.13,.55,-.2]],.032);ball(c,G,.028,q*.15,.585,.245)}
// corda trançada
for(const s of[0,PI_])tube(c,G,[...Array(65)].map((_,i)=>{const a=i/64*PI_*2,t=a*14+s;return[Math.sin(a)*(.255+Math.cos(t)*.022),-.005+Math.sin(t)*.03,Math.cos(a)*(.205+Math.cos(t)*.022)]}),.032);
ball(c,G,.075,0,0,.24,1.2,.9,.8);for(const q of[-1,1]){tube(c,G,[[q*.04,-.02,.27],[q*.09,-.12,.3],[q*.085,-.31,.31]],.032);tube(c,G,[[0,0,.26],[q*.12,.04,.27],[q*.11,-.06,.28],[q*.02,-.02,.28]],.025)}
// tabardo, emblema e saia em camadas
for(let i=0;i<8;i++){const y=-.06-i*.07,w=.19+i*.006;rb(c,R_,w,.085,.026,0,y,.235+Math.sin(i*.45)*.04)}
put(new THREE.TorusGeometry(.066,.013,10,36),G,c,0,-.34,.295);for(let i=0;i<5;i++){const a=i*PI_*.4;ball(c,G,.026,Math.sin(a)*.032,-.34+Math.cos(a)*.032,.295,1,1,.4)}ball(c,R_,.014,0,-.34,.31);
for(let i=0;i<4;i++){const r=.265+i*.043,y=-.05-i*.095;for(const a of[-1.35,1.35,PI_])arc(c,i%2?D:R_,r-.025,r+.025,.115,y,a,1.15,.85)}
for(const q of[-1,1])for(let i=0;i<3;i++)tube(c,i%2?R_:D,[[q*(.1+i*.05),-.04,.2-i*.04],[q*(.15+i*.07),-.3,.24-i*.07],[q*(.17+i*.08),-.55,.21-i*.08]],.045-i*.005);
// cabeça: máscara, elmo, protetor de nuca e chifres
lat(c,D,[[.09,.62],[.085,.76]]);ball(c,D,.13,0,.86,.02,1,1.12,1);
tube(c,D,[[-.11,.85,.09],[-.07,.79,.145],[0,.77,.165],[.07,.79,.145],[.11,.85,.09]],.028);tube(c,G,[[-.07,.8,.165],[-.02,.825,.175],[0,.81,.18],[.02,.825,.175],[.07,.8,.165]],.008);
for(const q of[-1,1]){ball(c,E_,.022,q*.048,.878,.14,1.4,.45,.6);tube(c,D,[[q*.1,.925,.11],[q*.05,.905,.155],[0,.89,.165]],.018);
arc(c,R_,.1,.15,.11,.93,q*1.15,.7,1);
tube(c,G,[[q*.02,1.04,.16],[q*.12,1.07,.17],[q*.2,1.15,.15],[q*.2,1.25,.12]],.022);tube(c,G,[[q*.2,1.25,.12],[q*.215,1.3,.11],[q*.28,1.31,.1]],.012)}
lat(c,D,[[.18,0],[.172,.07],[.14,.125],[.08,.165],[.001,.18]],0,.93,0);for(let i=0;i<9;i++){const a=i*PI_*2/9;tube(c,G,[[Math.sin(a)*.175,.95,Math.cos(a)*.175],[Math.sin(a)*.135,1.062,Math.cos(a)*.135],[0,1.11,0]],.005)}
arc(c,R_,.17,.2,.055,.935,0,1.9);for(let i=0;i<3;i++)arc(c,i%2?D:R_,.165+i*.03,.205+i*.032,.07,.9-i*.055,PI_,3.5);ball(c,G,.04,0,1.04,.175,.8,1.2,.5);
// braços
h.A.forEach((a,i)=>{const q=i%2?1:-1,s=a.s,e=a.e,w=e.children[e.children.length-1];
ball(s,D,.115,0,0,0);lat(s,D,[[.07,-.34],[.088,-.2],[.098,-.1],[.075,0]]);
for(let j=0;j<(i<2?4:2);j++)arc(s,j%2?D:R_,.125+j*.012,.15+j*.015,.095,(i<2?.07:-.07)-j*.078,q*PI_/2,2.7);
ball(e,D,.082,0,0,0);ball(e,G,.045,0,0,-.07);lat(e,D,[[.048,-.33],[.066,-.24],[.088,-.1],[.07,0]]);
arc(e,R_,.098,.078,.2,-.17,q*PI_/2,3.4);for(const y of[-.06,-.285])put(new THREE.TorusGeometry(y<-.2?.064:.084,.012,8,28),G,e,0,y,0,PI_/2);
ball(e,D,.062,0,-.34,0,1,1.15,1);for(let f=0;f<4;f++)tube(e,D,[[-.05,-.305-f*.025,.02],[0,-.31-f*.025,.072],[.05,-.305-f*.025,.02]],.013);
tube(w,D,[[0,0,-.14],[0,0,.18]],.028);for(let j=0;j<5;j++)put(new THREE.TorusGeometry(.03,.007,8,20),G,w,0,0,-.11+j*.062);ball(w,G,.038,0,0,-.15);
put(new THREE.CylinderGeometry(.082,.082,.022,32),G,w,0,0,.19,PI_/2);
for(const[m,wd,th,off]of[[St,.05,.012,-.012],[D,.026,.018,.02]]){const g=new THREE.BoxGeometry(th,wd,.95,1,1,32),p=g.attributes.position;for(let j=0;j<p.count;j++){const u=p.getZ(j)/.95+.5,t=Math.min(1,(1-u)*7);p.setXYZ(j,p.getX(j),p.getY(j)*(.25+.75*t)+off*t+u*u*.24,p.getZ(j))}put(g,m,w,0,0,.67)}});
// pernas: coxa, joelheira, canela e pés
h.legs.forEach(l=>{const t=l.h,k=l.k;lat(t,D,[[.11,-.47],[.14,-.36],[.175,-.18],[.13,.02]]);arc(t,R_,.16,.185,.2,-.2,0,2.1);
ball(k,D,.11,0,0,0);ball(k,R_,.085,0,0,.07,1,1.2,.7);lat(k,D,[[.07,-.43],[.08,-.34],[.118,-.14],[.095,0]]);
arc(k,R_,.12,.095,.27,-.21,0,2.3);for(const y of[-.075,-.35])put(new THREE.TorusGeometry(y<-.2?.084:.114,.016,10,32),G,k,0,y,0,PI_/2);
ball(k,D,.115,0,-.44,.06,1,.55,1.45);for(const q of[-1,1])ball(k,R_,.06,q*.055,-.455,.2,.9,.7,1.3);tube(k,G,[[-.11,-.45,.07],[-.06,-.39,.11],[0,-.375,.12],[.06,-.39,.11],[.11,-.45,.07]],.015)});
return h}
