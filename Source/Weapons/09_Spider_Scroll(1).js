const PA=[⟦dados:Assets/Models/Weapons/Spider_Scroll.dat:0⟧];
function spiderScroll(){const s=new THREE.Group();s.userData.claw=1;for(const[c,v,ix]of PA){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v.map(a=>a/1000),3));g.setIndex(ix);g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:c,roughness:.55,side:2,emissive:c,emissiveIntensity:.15}));m.castShadow=true;s.add(m)}return s}
function paint(){const w=[...P.A[0].e.children].reverse().find(o=>!o.userData.claw);w.visible=!S.hand;if(S.hand&&!P.roll){P.roll=spiderScroll();P.roll.position.set(0,-.36,.08);P.A[1].e.add(P.roll)}if(P.roll)P.roll.visible=!!S.hand;w.children.slice(2).filter(o=>!o.userData.nb).forEach(o=>{o.material.color.set(S.k?0xc48cff:0xdfe8f0);o.material.emissive.set(S.k?0x6a20c0:0)})}

let cine=null,aim=false,moving=false;
const glow=(o,x,y,z,a)=>{const m=new THREE.Mesh(o,new THREE.MeshBasicMaterial({color:0x4fb8ff,transparent:true,opacity:a,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));m.position.set(x,y,z);sc.add(m);return m};
