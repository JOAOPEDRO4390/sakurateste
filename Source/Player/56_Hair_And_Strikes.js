// v2.21: cabelo gerado no Blender, mão fechada no cabo e golpes novos
{const HAIR={v:"⟦dados:Assets/Animations/Characters/Hair_And_Strikes.dat:0⟧",i:"⟦dados:Assets/Animations/Characters/Hair_And_Strikes.dat:1⟧"};
const bin=(x,T)=>{const c=atob(x),u=new Uint8Array(c.length);for(let i=0;i<c.length;i++)u[i]=c.charCodeAt(i);return new T(u.buffer)};
const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(bin(HAIR.v,Int16Array),a=>a/10000),3));hg.setIndex(new THREE.BufferAttribute(bin(HAIR.i,Uint16Array),1));hg.computeVertexNormals();
const hc=new Float32Array(hg.attributes.position.count*3);for(let k=0;k<hc.length/3;k++){const c=k<396?.82:.86+.2*((Math.floor((k-396)/19)*37%11)/10);hc.set([c,c,c],k*3)}hg.setAttribute('color',new THREE.BufferAttribute(hc,3));
const hm=new THREE.MeshStandardMaterial({color:new THREE.Color(.8,.81,.84),roughness:.55,vertexColors:true,side:THREE.DoubleSide,emissive:0x121318});
// tira a mão aberta original (triângulos abaixo do pulso)
for(const d of HD)if(d.p=='elbow_R'&&(d.k=='skin'||d.k=='leather'))d.cutHand=true;
const cut=g=>{const P=g.attributes.position,I=g.index.array,out=[];for(let t=0;t<I.length;t+=3)if((P.getY(I[t])+P.getY(I[t+1])+P.getY(I[t+2]))/3>-.295)out.push(I[t],I[t+1],I[t+2]);g.setIndex(out)};
const s3=sensei;sensei=function(h){s3(h);const R=h.v3;
const add=(g,m,p,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.userData.nb=true;o.castShadow=true;p.add(o);p.children.unshift(p.children.pop());return o};
for(const d of HD){if(d.p=='head'&&d.k=='hair'){if(!d.brows){d.brows=true;const P=d.geo.attributes.position,I=d.geo.index.array,out=[];for(let t=0;t<I.length;t+=3){const y=(P.getY(I[t])+P.getY(I[t+1])+P.getY(I[t+2]))/3,z=(P.getZ(I[t])+P.getZ(I[t+1])+P.getZ(I[t+2]))/3;if(z>.085&&y<.228)out.push(I[t],I[t+1],I[t+2])}d.geo.setIndex(out)}}
if(d.cutHand&&d.geo&&!d.done){d.done=true;cut(d.geo)}}
add(hg,hm,R.head);
// punho: palma, quatro dedos em volta do cabo e polegar (presos à espada, que passa por dentro)
const skin=new THREE.MeshStandardMaterial({color:new THREE.Color(220/255,165/255,136/255),roughness:.6}),glove=new THREE.MeshStandardMaterial({color:0x242025,roughness:.5});
add(new THREE.SphereGeometry(.034,16,12),glove,R.w,0,.028,.1).scale.set(1,.8,1.45);
for(let i=0;i<4;i++){add(new THREE.TorusGeometry(.027,.0115,8,18,PI*1.65),i%2?skin:skin,R.w,0,0,.064+i*.023).rotation.z=PI*.7}
const th=add(new THREE.CylinderGeometry(.011,.013,.06,10),skin,R.w,.027,.012,.138);th.rotation.x=PI/2-.35;
add(new THREE.CylinderGeometry(.03,.034,.06,14),glove,h.A[0].e,0,-.3,0)};
// golpes: [tempo, braço, antebraço, lâmina, giro do tronco, inclinação] (x<0 = direita, z>0 = frente)
const K={
h:[[0,[-.3,-.9,.2],[-.1,-.3,1],[0,.5,.9],0,0],[.28,[-.8,.35,-.1],[-.1,.9,-.2],[-.3,.5,-.8],-.6,-.08],[.5,[-.3,-.1,1],[.1,0,1],[.1,0,1],.1,.15],[.68,[.35,-.6,.7],[.8,-.4,.5],[.8,-.5,-.1],.65,.22],[1,[-.3,-.9,.2],[-.1,-.3,1],[0,.5,.9],0,0]],
t:[[0,[-.3,-.9,.2],[-.1,-.3,1],[0,.5,.9],0,0],[.28,[.3,-.2,.8],[.9,.1,.2],[.6,.2,-.8],.7,.05],[.5,[-.2,-.1,1],[-.1,0,1],[0,0,1],0,.12],[.7,[-.95,-.1,.2],[-.9,0,.1],[-.7,0,-.7],-.65,.08],[1,[-.3,-.9,.2],[-.1,-.3,1],[0,.5,.9],0,0]],
v:[[0,[-.3,-.9,.2],[-.1,-.3,1],[0,.5,.9],0,0],[.32,[-.25,.95,.15],[.1,.8,-.5],[0,.2,-1],-.2,-.18],[.52,[-.2,.2,1],[0,.3,1],[0,.6,.8],0,.1],[.66,[-.15,-.7,.7],[.05,-.6,.8],[0,-.55,.85],.15,.4],[1,[-.3,-.9,.2],[-.1,-.3,1],[0,.5,.9],0,0]]};
const p2=pose,down=new V(0,-1,0),Z=new V(0,0,1),Y=new V(0,1,0),X=new V(1,0,0),a=new V(),b=new V(),qs=new THREE.Quaternion(),qe=new THREE.Quaternion(),qt=new THREE.Quaternion();
pose=function(h,dt,sp){p2(h,dt,sp);const R=h.v3;if(!R||h.state!='atk'||window.ANIM2)return;const n=K[h.k]?h.k:'h',k=Math.max(0,Math.min(1,h.t/(h.dur||1))),F=K[n];
let i=0;while(i<F.length-2&&k>F[i+1][0])i++;let u=(k-F[i][0])/(F[i+1][0]-F[i][0]);u=u*u*(3-2*u);const w=Math.min(1,k/.1,(1-k)/.12);
const dir=(j)=>new V().fromArray(F[i][j]).lerp(new V().fromArray(F[i+1][j]),u).normalize();
const s=h.A[0].s,e=h.A[0].e;qs.setFromUnitVectors(down,dir(1));b.copy(dir(2)).applyQuaternion(qt.copy(qs).invert());qe.setFromUnitVectors(down,b);
s.quaternion.slerp(qs,w);e.quaternion.slerp(qe,w);
qt.copy(s.quaternion).multiply(e.quaternion).invert();b.copy(dir(3)).applyQuaternion(qt);R.w.quaternion.slerp(qs.setFromUnitVectors(Z,b),w);
const yaw=F[i][4]+(F[i+1][4]-F[i][4])*u,lean=F[i][5]+(F[i+1][5]-F[i][5])*u;
h.chest.quaternion.premultiply(qt.setFromAxisAngle(Y,yaw*w)).premultiply(qe.setFromAxisAngle(X,lean*w));
R.w.position.set(0,0,-.1).applyQuaternion(R.w.quaternion);R.w.position.y-=.34}}
