function sensei(h){const w=h.A[0].e.children[h.A[0].e.children.length-1];h.g.traverse(o=>{if(o.isMesh)o.visible=false});
let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647,M=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide});
const C={coat:0x302830,hak:0x2a2326,cream:0xb9ab94,red:0x8c2b28,skin:0xb47a52,shade:0x8e5c3e,hair:0xc4c0b8,wrap:0xcfc5b2,wood:0x3a2418,black:0x151113,iron:0x3b332d};
const add=(g,c,p)=>{if(g.index)g=g.toNonIndexed();const n=g.attributes.position.count,a=[],k=new THREE.Color();for(let i=0;i<n;i+=3){k.set(c).multiplyScalar(.98+rn()*.04);for(let j=0;j<3;j++)a.push(k.r,k.g,k.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(a,3));smooth(g);const o=new THREE.Mesh(g,M);o.castShadow=true;o.userData.nb=true;p.add(o);p.children.unshift(p.children.pop());return o};
const poly=(v,c,p)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));return add(g,c,p)};
// anéis: [y,rx,rz,cz,cx]
const loft=(R,c,p,o={})=>{R=fine(R);const s=(o.s||20)*2,a0=o.gap||0,v=[],P=R.map(([y,rx,rz,cz=0,cx=0],i)=>[...Array(s+1)].map((_,j)=>{const a=a0+(6.2832-2*a0)*j/s,m=!a0&&j==s?0:j,q=1+Math.sin(a*7+i*.4)*(o.f??.05)*.6,t=o.jag&&i==R.length-1?Math.abs(Math.sin(a*9))*o.jag*1.4:0;return[cx+Math.sin(a)*rx*q,y+t,cz+Math.cos(a)*rz*q]}));
for(let i=0;i<P.length-1;i++)for(let j=0;j<s;j++){const A=P[i][j],B=P[i][j+1],D=P[i+1][j],E=P[i+1][j+1];v.push(...A,...D,...B,...B,...D,...E)}return poly(v,c,p)};
const blob=(x,y,z,sx,sy,sz,c,p,d=1)=>{const g=new THREE.IcosahedronGeometry(1,d+2);g.scale(sx,sy,sz);g.translate(x,y,z);return add(g,c,p)};
const bx=(x,y,z,a,b,d,c,p,rz=0,rx=0)=>{const g=new THREE.BoxGeometry(a,b,d,2,2,1);g.rotateX(rx);g.rotateZ(rz);g.translate(x,y,z);return add(g,c,p)};
const strip=(pts,wd,c,p)=>{const v=[];for(let i=0;i<pts.length-1;i++){const[x,y,z]=pts[i],[X,Y,Z]=pts[i+1];v.push(x-wd,y,z,X-wd,Y,Z,x+wd,y,z,x+wd,y,z,X-wd,Y,Z,X+wd,Y,Z)}return poly(v,c,p)};
const T=h.chest;
// tronco, quimono e haori aberto
loft([[0,.2,.14],[.15,.19,.135],[.34,.23,.165],[.5,.27,.16],[.62,.22,.12],[.7,.08,.075]],C.cream,T,{f:.02});
loft([[.72,.1,.1],[.66,.26,.155],[.55,.33,.19],[.36,.27,.19],[.12,.23,.17]],C.coat,T,{gap:.55,s:24});
loft([[.12,.23,.17],[-.08,.27,.2],[-.24,.3,.22],[-.38,.33,.24]],C.coat,T,{gap:.5,s:28,jag:.09,f:.08});
for(const q of[-1,1])strip([[q*.07,.73,.075],[q*.11,.6,.16],[q*.12,.4,.19],[q*.11,.13,.18]],.028,C.black,T);
strip([[.09,.72,.085],[.035,.56,.17],[-.06,.38,.185],[-.13,.15,.165]],.033,C.wrap,T);
strip([[-.09,.72,.08],[-.02,.57,.158],[.02,.5,.168]],.03,C.wrap,T);
// faixa vermelha e pontas
loft([[.15,.235,.175],[.11,.255,.195],[.04,.25,.19],[0,.23,.17]],C.red,T,{f:.04});
blob(.03,.08,.2,.055,.045,.03,C.red,T);
strip([[.02,.06,.22],[.035,-.12,.245],[.03,-.34,.265]],.033,C.red,T);
strip([[.06,.06,.215],[.11,-.08,.235],[.125,-.21,.25]],.026,C.red,T);
// bainha e cabo no quadril esquerdo
bx(.31,-.16,.0,.055,.8,.07,C.black,T,.25,.35);bx(.19,.19,.215,.05,.25,.05,C.wood,T,.4,.3);bx(.225,.075,.19,.12,.025,.11,C.iron,T,.3,.3);
for(let i=0;i<4;i++)bx(.178-i*.0+(1.5-i)*-.022,.19+(i-1.5)*.052,.243+(i-1.5)*.016,.055,.012,.02,C.iron,T,.4);
// pescoço e rosto
loft([[.66,.075,.072],[.82,.062,.065]],C.skin,T,{s:12});
loft([[.765,.028,.025,.085],[.8,.085,.08,.035],[.86,.112,.105,.012],[.93,.125,.115],[1,.122,.118],[1.06,.095,.098],[1.09,.01,.01]],C.skin,T,{s:18,f:.02});
for(const q of[-1,1]){blob(q*.128,.92,-.005,.022,.05,.03,C.skin,T);
bx(q*.048,.932,.11,.045,.012,.012,C.shade,T);bx(q*.048,.927,.114,.034,.004,.008,C.black,T);
bx(q*.055,.962,.118,.078,.022,.024,C.hair,T,q*.22);
strip([[q*.012,.855,.125],[q*.06,.838,.125],[q*.085,.775,.105]],.014,C.hair,T);
strip([[q*.115,1.02,.04],[q*.138,.93,.02],[q*.132,.8,0]],.018,C.hair,T)}
poly([0,.945,.112,-.025,.872,.115,0,.877,.152, 0,.945,.112,0,.877,.152,.025,.872,.115, -.025,.872,.115,.025,.872,.115,0,.877,.152],C.skin,T);
bx(0,.828,.113,.05,.01,.012,C.shade,T);
// barba, cabelo e coque
loft([[.815,.082,.04,.08],[.77,.07,.045,.09],[.72,.042,.03,.105],[.665,.004,.004,.11]],C.hair,T,{s:14,f:.12});
loft([[1.12,.01,.01,-.015],[1.095,.09,.09,-.015],[1.04,.136,.13,-.02],[.99,.142,.128,-.025]],C.hair,T,{s:22});
loft([[1.02,.14,.13,-.02],[.92,.14,.13,-.025],[.83,.11,.09,-.04],[.76,.07,.05,-.05]],C.hair,T,{gap:1.35,s:18,jag:.03});
blob(0,1.125,-.02,.05,.028,.05,C.red,T);blob(0,1.175,-.025,.075,.052,.07,C.hair,T);
// braços e mangas
h.A.slice(0,2).forEach((a,i)=>{const s=a.s,e=a.e,q=i?1:-1;
loft([[.09,.04,.05,0,-q*.08],[.05,.11,.11,0,-q*.04],[-.1,.11,.12],[-.24,.13,.14],[-.36,.14,.15]],C.coat,s,{s:16,f:.08});
loft([[.02,.1,.11],[-.1,.13,.14],[-.22,.155,.165]],C.coat,e,{s:18,jag:.07,f:.1});
loft([[-.02,.05,.05],[-.31,.032,.028]],C.skin,e,{s:10});
blob(0,-.355,0,.027,.055,.045,C.skin,e);
for(let f=0;f<4;f++)bx(0,-.425+Math.abs(f-1.5)*.008,-.03+f*.02,.017,.075,.016,C.skin,e);
bx(-q*.018,-.37,.048,.018,.065,.018,C.skin,e,0,-.4)});
// hakama, ataduras e sandálias
h.legs.forEach(l=>{loft([[.04,.13,.14],[-.2,.155,.165],[-.48,.17,.175]],C.hak,l.h,{s:18,f:.12});
const k=l.k;loft([[.02,.168,.172],[-.1,.18,.185],[-.21,.19,.19]],C.hak,k,{s:20,jag:.06,f:.12});
loft([[-.02,.07,.07],[-.43,.048,.05]],C.wrap,k,{s:12});
for(let j=0;j<6;j++){const y=-.16-j*.045,r=.079-j*.005;loft([[y,r,r],[y-.038,r+.004,r+.004]],C.wrap,k,{s:12})}
blob(0,-.445,.045,.062,.035,.11,C.wrap,k);
for(let t=0;t<4;t++)blob(-.04+t*.027,-.452,.15,.014,.016,.028,C.skin,k,0);
bx(0,-.485,.05,.14,.03,.29,C.wood,k);
for(const q of[-1,1])strip([[q*.058,-.465,.04],[q*.03,-.412,.08],[0,-.425,.14]],.009,C.black,k)});
// acabamento
for(const q of[-1,1]){blob(q*.074,.895,.092,.034,.02,.028,C.skin,T);blob(q*.017,.872,.128,.014,.012,.014,C.skin,T,0);
for(let i=0;i<5;i++)strip([[q*(.015+i*.012),1.098-i*.004,.05],[q*(.03+i*.024),1.06-i*.01,.11-i*.022],[q*(.07+i*.016),1.005-i*.012,.112-i*.028]],.004,0xe8e5de,T);
strip([[q*.04,.79,.122],[q*.022,.74,.122],[0,.675,.116]],.006,0xe8e5de,T);
strip([[q*.02,.04,.215],[q*.09,.11,.225],[q*.12,.075,.2]],.022,C.red,T);
strip([[q*.1,.7,.1],[q*.135,.55,.19],[q*.14,.36,.21],[q*.13,.15,.19],[q*.16,-.1,.215]],.012,0x4a3d48,T)}
bx(0,.814,.118,.042,.012,.012,0x7a4636,T);
h.legs.forEach(l=>{for(const x of[-.075,0,.075]){strip([[x*.7,0,.145],[x,-.2,.17],[x*1.2,-.47,.182]],.011,0x1a1518,l.h);strip([[x*1.1,.01,.18],[x*1.25,-.19,.2]],.012,0x1a1518,l.k)}});
for(const d of HERO)if(d.p=='katana'){part(d,w,new THREE.MeshStandardMaterial({color:d.c,roughness:d.r,metalness:Math.min(d.m,.6)})).userData.nb=d.n!='steel'}}
function sk(h,hat){heroSkin(h,{npc:true,hat});return h}
const M={},mat=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c}));
function mesh(g,c,x,y,z,p=sc){const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
const box=(w,h,d,c,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,p);
const cyl=(a,b,h,c,x,y,z,p,n=8)=>mesh(new THREE.CylinderGeometry(a,b,h,n),c,x,y,z,p);
const walls=[];
const gnd=box(70,1,150,0x3b4a36,0,-.5,-55);gnd.receiveShadow=true;gnd.castShadow=false;
for(let z=6;z>-100;z-=1.6)box(2.6+R(),.08,1.3,0x8a8290,Math.sin(z*.08)*2,.03,z).receiveShadow=true;
box(70,.04,5,0x35617a,0,.02,-30);
for(let z=-33;z<=-27;z+=.6)box(4,.15,.5,0x7a4a2c,Math.sin(z*.08)*2,.12,z);
const puff=new THREE.IcosahedronGeometry(1,0);
for(let i=0;i<70;i++){const x=(i%2?1:-1)*(6+R()*18),z=8-R()*105;if(Math.abs(z+30)<4||z<-70&&Math.abs(x)<15)continue;
cyl(.18,.35,3,0x4a2f2a,x,1.5,z);for(let j=0;j<4;j++){const m=mesh(puff,[0xf0a6bd,0xe58aab,0xffc6d6][j%3],x+R()*2-1,3+R(),z+R()*2-1);m.scale.setScalar(.8+R()*.8)}walls.push([x,z,.5]);for(const q of[-1,1]){const b=cyl(.05,.12,1.8,0x4a2f2a,x+q*.6,2.8,z);b.rotation.z=-q*.8}}
for(let i=0;i<260;i++){const x=(i%2?1:-1)*(16+R()*14),z=10-R()*115;cyl(.09,.12,7,0x5f8a4c,x,3.5,z,sc,5).castShadow=false}
const rock=new THREE.DodecahedronGeometry(1,0);for(let i=0;i<110;i++){const q=i%2?1:-1,r=mesh(rock,i%3?0x6a6472:0x55606a,q*(3.8+R()*11),.1,8-R()*108);r.scale.set(.2+R()*.6,.15+R()*.45,.2+R()*.6);r.rotation.y=R()*6}
const grass=new THREE.InstancedMesh(new THREE.ConeGeometry(.07,.5,3),mat(0x66814a),2500),o=new THREE.Object3D();for(let i=0;i<2500;i++){o.position.set((i%2?1:-1)*(2.8+R()*13),.2,8-R()*110);o.rotation.set(R()*.5-.25,R()*6,R()*.5-.25);o.scale.setScalar(.5+R());o.updateMatrix();grass.setMatrixAt(i,o.matrix)}sc.add(grass);
function torii(z,x=0){prop('torii',x,z);for(const s of[-1,1])walls.push([x+s*2.4,z,.4])}
torii(-8);torii(-44,-.7);torii(-68,1.4);
function house(x,z){prop('house',x,z);walls.push([x,z,2.8])}
house(-10,-18);house(11,-41);house(-11,-52);house(9,-12);
// templo e portão da segunda região
