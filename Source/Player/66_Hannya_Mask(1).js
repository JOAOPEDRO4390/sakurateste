
// ===== v3.1: máscara hannya (美月) modelada no Blender =====
{const M={p:"⟦dados:Assets/Models/Characters/Hannya_Mask.dat:0⟧",c:"⟦dados:Assets/Models/Characters/Hannya_Mask.dat:1⟧",i:"⟦dados:Assets/Models/Characters/Hannya_Mask.dat:2⟧"};
const bin=(x,T)=>new T(Uint8Array.from(atob(x),c=>c.charCodeAt(0)).buffer);
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(bin(M.p,Int16Array),a=>a/10000),3));
g.setAttribute('color',new THREE.BufferAttribute(bin(M.c,Uint8Array),3,true));g.setIndex(new THREE.BufferAttribute(bin(M.i,Uint16Array),1));g.computeVertexNormals();
const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.08,side:THREE.DoubleSide,emissive:0x0c0a0a});
// tira os fios e detalhes do rosto que atravessariam a máscara
const apara=geo=>{if(geo.userData.aparada||!geo.index)return;geo.userData.aparada=true;const P=geo.attributes.position,I=geo.index.array,out=[];
for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2],x=(P.getX(a)+P.getX(b)+P.getX(c))/3,y=(P.getY(a)+P.getY(b)+P.getY(c))/3,z=(P.getZ(a)+P.getZ(b)+P.getZ(c))/3;
if(!(z>.1&&Math.abs(x)<.11&&y<.265))out.push(a,b,c)}geo.setIndex(out)};
const s5=sensei;sensei=function(h){s5(h);const R=h.v3;R.head.children.forEach(o=>{if(o.isMesh)apara(o.geometry)});
const o=new THREE.Mesh(g,mat);o.scale.set(1.1,1,1.03);o.userData.nb=true;o.castShadow=true;R.head.add(o);R.head.children.unshift(R.head.children.pop())}}
