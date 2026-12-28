// cena
const rd=new THREE.WebGLRenderer({antialias:true});rd.setPixelRatio(Math.min(devicePixelRatio,1.5));rd.shadowMap.enabled=true;document.body.prepend(rd.domElement);
const sc=new THREE.Scene();sc.background=new THREE.Color(0x231a2f);sc.fog=new THREE.Fog(0x231a2f,18,80);
const cam=new THREE.PerspectiveCamera(60,1,.1,300);
function size(){rd.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
const hemi=new THREE.HemisphereLight(0xffc7d6,0x26304a,.46);sc.add(hemi);
const sun=new THREE.DirectionalLight(0xffd2a0,.55);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-25,right:25,top:25,bottom:-25});sun.shadow.mapSize.set(1024,1024);sc.add(sun,sun.target);
