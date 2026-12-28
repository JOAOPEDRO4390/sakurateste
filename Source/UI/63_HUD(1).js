
{let r,last=null;const box=document.createElement('div');box.id='face';
box.innerHTML='<img id="fp" alt=""><img id="ff" alt="" src="data:image/png;base64,⟦b64:Assets/UI/HUD/UI_HUD_Face_Frame.png⟧">';$('#mon')?.remove();$('#hud').prepend(box);
const portrait=()=>{r??=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(192,192);
const s=new THREE.Scene(),m=P.g.clone(),c=new THREE.OrthographicCamera(-.33,.33,.33,-.33,.1,10);m.position.set(0,0,0);m.rotation.set(0,0,0);
const l=new THREE.DirectionalLight(0xffe0c0,.9);l.position.set(1,2,3);s.add(m,l,new THREE.HemisphereLight(0xffffff,0x40202a,.8));
c.position.set(.5,1.76,2);c.lookAt(0,1.64,0);r.render(s,c);return r.domElement.toDataURL()};
setInterval(()=>{if(playing&&P&&last!==S.char){last=S.char;$('#fp').src=portrait()}},400)}
