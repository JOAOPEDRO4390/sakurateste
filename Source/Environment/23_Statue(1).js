function statueModel(){const g=new THREE.Group();sc.add(g);let sd=11;const rn=()=>(sd=sd*16807%2147483647)/2147483647,M=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,side:THREE.DoubleSide});
const ST=0xa9ab9f,SH=0x8f9187,CR=0x73766e,DK=0x3b3e39,MO=0x5f6e24,IR=0x3a302c,V3=(a)=>new THREE.Vector3(...a);
const add=(q,c,va=.22)=>{if(q.index)q=q.toNonIndexed();const n=q.attributes.position.count,a=[],k=new THREE.Color();for(let i=0;i<n;i+=3){k.set(c).multiplyScalar(1-va/2+rn()*va);for(let j=0;j<3;j++)a.push(k.r,k.g,k.b)}q.setAttribute('color',new THREE.Float32BufferAttribute(a,3));va<.3?smooth(q):q.computeVertexNormals();const o=new THREE.Mesh(q,M);o.castShadow=o.receiveShadow=true;g.add(o);return o};
const blob=(x,y,z,a,b,c,col,d=2)=>{const q=new THREE.IcosahedronGeometry(1,d+1);q.scale(a,b,c);q.translate(x,y,z);return add(q,col,.04)};
// bloco de pedra com bordas irregulares
const rock=(w,h,d,x,y,z,c=CR)=>{const q=new THREE.BoxGeometry(w,h,d,Math.ceil(w*5),Math.ceil(h*5),3),p=q.attributes.position,j=(a,b,c,s)=>(Math.abs(Math.sin(a*12.9+b*78.2+c*37.7+s)*437.5)%1-.5)*.07;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),e=p.getZ(i);p.setXYZ(i,a+j(a,b,e,1),b+j(a,b,e,2),e+j(a,b,e,3))}q.translate(x,y,z);return add(q,c,.3)};
const limb=(a,b,r1,r2,c=ST,s=14)=>{const A=V3(a),d=V3(b).sub(A),q=new THREE.CylinderGeometry(r2,r1,d.length(),s,4,true);q.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V3([0,1,0]),d.clone().normalize())));q.translate(...A.addScaledVector(d,.5).toArray());add(q,c,.04);blob(...b,r2,r2,r2,c,1)};
// anéis [y,rx,rz,cz]; f = profundidade das dobras
const loft=(R,c,f=0,s=28,gap=0,jag=0)=>{R=fine(R);s*=2;const v=[],P=R.map(([y,rx,rz,cz=0],i)=>[...Array(s+1)].map((_,j)=>{const a=gap+(6.2832-2*gap)*j/s,q=1+f*Math.sin(a*9+i*.3);return[Math.sin(a)*rx*q,y+(jag&&i==R.length-1?Math.abs(Math.sin(a*8))*jag:0),cz+Math.cos(a)*rz*q]}));for(let i=0;i<P.length-1;i++)for(let j=0;j<s;j++){const A=P[i][j],B=P[i][j+1],D=P[i+1][j],E=P[i+1][j+1];v.push(...A,...D,...B,...B,...D,...E)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(v,3));add(q,c,.04)};
const fold=(pts,r,c=ST)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V3)),24,r,5),c,.04);
// cruz, placa e base
rock(.95,6.4,.45,0,3.2,-.35);rock(4.7,.85,.46,0,4.5,-.34);rock(1.5,.38,.62,0,5.65,-.3,SH);rock(1.7,.5,1.1,0,.2,-.15);rock(.9,.22,.5,0,.52,.14,SH);
for(let i=0;i<13;i++)rock(.035+rn()*.035,.12+rn()*.05,.02,-.55+i*.09,5.65,.03,DK);
for(let[x,y]of[[-2.2,4.55],[2.1,4.4],[.1,6.2],[.3,5.2],[-.3,1.6]])for(let i=0;i<5;i++){const X=x+(rn()-.5)*.14,Y=y-.09;limb([x,y,-.09],[X,Y,-.09],.008,.006,DK,4);x=X;y=Y}
for(const[x,y]of[[-1.7,4.75],[1.5,4.8],[.25,6.35],[.3,5.85],[-.35,.6],[.5,.5],[.35,1.4],[-2,4.2]])for(let i=0;i<14;i++)blob(x+(rn()-.5)*.4,y+(rn()-.5)*.22,y<1?.1:-.1,.02+rn()*.05,.02+rn()*.03,.025,MO,0);
// corpo
loft([[2.55,.2,.14,.04],[2.78,.34,.2,.03],[2.98,.28,.17,.03],[3.18,.2,.13,.04],[3.4,.24,.16,.04],[3.65,.27,.17,.03],[3.88,.33,.13],[4,.1,.09,.02]],ST);
blob(0,3.08,.168,.018,.028,.008,DK,1);
// cabeça inclinada, rosto e cabelo
limb([0,3.95,.03],[-.03,4.14,.1],.085,.072);
blob(-.05,4.29,.15,.16,.21,.16,ST,3);
for(const q of[-1,1]){fold([[-.05+q*.1,4.315,.285],[-.05+q*.06,4.295,.305],[-.05+q*.025,4.305,.305]],.007,DK);fold([[-.05+q*.11,4.35,.285],[-.05+q*.06,4.37,.305],[-.05+q*.015,4.35,.31]],.012)}
limb([-.05,4.34,.3],[-.05,4.25,.34],.012,.022,ST,6);fold([[-.09,4.18,.29],[-.05,4.19,.305],[-.01,4.18,.29]],.01,CR);
blob(-.04,4.38,.09,.2,.19,.18,SH,3);
for(const q of[-1,1])for(let i=0;i<7;i++){const o=i*.017;fold([[-.05,4.52-o*.5,.2-o*3],[-.05+q*(.15+o*.3),4.4,.24-o*1.8],[-.05+q*(.19+o*.5),4.15,.17-o],[-.05+q*(.17+o),3.92,.2-o],[q*(.14+o*1.4),3.6+i*.03,.2-o*.7]],.022,i%2?SH:ST)}
// braços, mãos e cravos
for(const q of[-1,1]){limb([q*.3,3.86,.03],[q*1.05,4.17,.03],.11,.075);limb([q*1.05,4.17,.03],[q*1.82,4.52,0],.078,.045);blob(q*1.92,4.55,0,.11,.085,.05,ST);
for(let f=0;f<4;f++)fold([[q*1.96,4.6-f*.036,0],[q*2.1,4.6-f*.036,.02],[q*2.09,4.56-f*.036,.09]],.018);limb([q*1.92,4.55,.04],[q*1.92,4.55,.09],.03,.03,IR,6);
fold([[q*.52,4.02,.1],[q*.42,3.85,.16],[q*.45,3.4,.08],[q*.4,2.9,0]],.065,SH);fold([[q*.6,4.05,.08],[q*.55,3.7,.04],[q*.48,3.2,-.05]],.05)}
// túnica do busto com dobras
loft([[3.42,.27,.19,.05],[3.54,.295,.215,.045],[3.68,.29,.2,.035],[3.84,.33,.16,.01]],SH,.05,36,0,.07);
for(let i=0;i<4;i++)fold([[-.29,3.82-i*.07,.1],[-.1,3.66-i*.07,.245],[.1,3.64-i*.07,.245],[.29,3.8-i*.07,.1]],.013);
fold([[.3,3.9,.12],[.08,3.68,.27],[-.13,3.44,.24],[-.27,3.25,.1]],.035);
// pano da cintura
loft([[2.82,.32,.22,.03],[2.55,.33,.22,.04],[2.2,.27,.19,.05],[1.85,.21,.15,.06]],SH,.09,40,0,.3);
for(let i=0;i<4;i++){const y=2.9-i*.075;fold([[-.34,y,.08],[-.2,y-.04-i*.05,.24],[.03,y-.1-i*.09,.29+i*.005],[.24,y-.03-i*.04,.23],[.34,y+.02,.07]],.038-i*.004,i%2?SH:ST)}
blob(-.32,2.83,.14,.1,.08,.08,ST,1);
for(let i=0;i<3;i++)fold([[-.34-i*.03,2.8,.08-i*.06],[-.42-i*.02,2.3,.08-i*.06],[-.34-i*.04,1.8,.04-i*.05],[-.4,1.35+i*.15,-.05]],.06,i%2?ST:SH);
// pernas e pés
for(const q of[-1,1]){const z=q<0?.12:.07;limb([q*.16,2.7,.04],[q*.11,1.68,z+.1],.165,.085);blob(q*.11,1.68,z+.11,.092,.11,.09,ST);limb([q*.11,1.65,z+.09],[q*.055,.78,z],.092,.043);blob(q*.092,1.38,z+.04,.09,.24,.085,ST);
blob(q*.06,.71,z+.09,.065,.06,.15,ST);for(let t=0;t<5;t++)blob(q*.06+(t-2)*.026,.69,z+.23,.014,.018,.035,ST,1)}
limb([-.06,.74,.2],[-.06,.8,.26],.025,.03,IR,6);
// flechas [ponta, penas]
for(const[a,b]of[[[-.65,4.8,-.1],[-1.4,5.65,.3]],[[.7,4.85,-.1],[1.3,5.95,.3]],[[.3,3.35,0],[1.45,3.9,.3]],[[-.25,2.98,0],[-1.45,3.15,.35]],[[.3,2.75,0],[1.45,3,.35]],[[-.3,2.2,0],[-1.55,1.7,.3]],[[-.3,1.7,-.1],[-1.4,1.25,.2]],[[.35,1.7,-.1],[1.6,1.2,.3]],[[-.35,.75,-.1],[-1.45,.8,.2]]]){limb(a,b,.017,.017,IR,6);const d=V3(b).sub(V3(a)).normalize(),s=V3([-d.y,d.x,0]).normalize(),v=[];for(let i=0;i<6;i++)for(const q of[-1,1]){const p=V3(b).addScaledVector(d,-i*.055),r=p.clone().addScaledVector(d,.1).addScaledVector(s,q*.085),e=p.clone().addScaledVector(d,-.045);v.push(...p.toArray(),...r.toArray(),...e.toArray())}const f=new THREE.BufferGeometry();f.setAttribute('position',new THREE.Float32BufferAttribute(v,3));add(f,0xb9b6a8)}
return g}
function statue(){setStage();const z=Math.max(-88,Math.min(-8,P.p.z-8));P.p.x=0;P.p.z=z+8;P.g.rotation.y=PI;const g=statueModel();g.position.set(0,-6.5,z);
scene(26,['Me escute, seu tolo...','Eu morri para que você vencesse os inimigos.','Ele não era pra ter fugido.','Eu estou sentindo dor, e essa dor só vai curar...','quando você cumprir seu juramento.'].map((x,i)=>[4.5+i*3.7,x,'Estátua']),t=>{g.position.y=-6.5*(t<4?1-t/4:t>22?Math.min(1,(t-22)/4):0);if(t<4||t>22){shake=.9;for(let i=0;i<3;i++){const an=R()*7,r=.8+R()*1.4;bit(Math.sin(an)*r,.1,z+Math.cos(an)*r*.6,R()<.5?0x5a3a22:0x7a5430,.08+R()*.18,new V(Math.sin(an)*2,3+R()*5,Math.cos(an)*2),.7)}if(R()<.12)smoke(new V(R()*3-1.5,0,z+R()*2-1));if(t<4&&R()<.07)bolt((R()<.5?-1:1)*(1.8+R()*1.5),z+R()*2-1)}look([1.2,2.4,z+9],[0,3,z])},()=>{sc.remove(g);msg('Caminhe até o fim da floresta.',5000)})}
