function fguard(x,z,lv,kind){const e=guard(x,z,kind==1),hand=e.A[0].e.children,w=hand[hand.length-2],blade=hand[hand.length-1];
if(kind==0||kind==2){blade.visible=false;if(kind==0)w.visible=true;else{e.nk=true;e.A.forEach(a=>{const g=new THREE.Group();g.position.y=-.34;a.e.add(g);for(const[dx,l]of[[0,.7],[-.09,.3],[.09,.3]])box(.03,.03,l,0xcfd4dc,dx,0,.12+l/2,g)})}}
e.p.y=lv*6;Object.assign(e,{lv,gy:lv*6,dig:1e9,mult:1.6,hp:700,max:700,xp:700});return e}
