// controles
const keys={};let joy={x:0,y:0},run=false;
function moveVec(){let x=joy.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),f=-joy.y+(keys.KeyW?1:0)-(keys.KeyS?1:0),l=Math.min(1,Math.hypot(x,f));const s=Math.sin(yaw),c=Math.cos(yaw),vx=s*f-c*x,vz=c*f+s*x,n=Math.hypot(vx,vz)||1;return{x:vx/n,z:vz/n,l}}
const map={KeyJ:'light',KeyK:'heavy',Space:'jump',KeyF:'dodge',KeyC:'aim',KeyR:'swap',KeyG:'invoke',KeyL:'parry',KeyQ:'special',Tab:'lock',KeyE:'use'};

let mv,lk;const cv=rd.domElement,st=$('#stick');
cv.onpointerdown=e=>{if(!playing)return;if(e.pointerType=='mouse')return;cv.setPointerCapture(e.pointerId);if(e.pointerType!='mouse'&&e.clientX<innerWidth/2){mv={id:e.pointerId,x:e.clientX,y:e.clientY};st.style.cssText=`display:block;left:${mv.x-50}px;top:${mv.y-50}px`}else{lk={id:e.pointerId,x:e.clientX,y:e.clientY};if(e.pointerType=='mouse')act(e.button==2?'heavy':'light')}};
cv.onpointermove=e=>{if(mv&&e.pointerId==mv.id){let x=(e.clientX-mv.x)/50,y=(e.clientY-mv.y)/50,l=Math.max(1,Math.hypot(x,y));joy={x:x/l,y:y/l}}if(lk&&e.pointerId==lk.id){yaw-=(e.clientX-lk.x)*.006*cfg.sens;pitch=Math.max(-.7,Math.min(.9,pitch+(e.clientY-lk.y)*.003*cfg.sens));lk.x=e.clientX;lk.y=e.clientY}};
cv.onpointerup=cv.onpointercancel=e=>{if(mv&&e.pointerId==mv.id){mv=null;joy={x:0,y:0};st.style.display='none'}if(lk&&e.pointerId==lk.id)lk=null};
addEventListener('contextmenu',e=>e.preventDefault());
[['light','Ataque',16,70],['heavy','Forte',82,108],['dodge','Esquiva',84,30],['jump','Pular',152,30],['block','Parry',16,138],['run','Correr',152,100],['pause','Pausa',16,274],['aim','Zoom',82,246],['invoke','Invocar',152,170],['special','Especial',150,100],['lock','Mira',16,206],['use','Altar',82,178]].forEach(([k,n,r,b])=>{const el=document.createElement('button');el.textContent=n;el.id='b_'+k;el.style.cssText=`right:calc(${r}px + env(safe-area-inset-right));bottom:${b}px`;el.onpointerdown=e=>{e.preventDefault();if(k=='block'){keys.KeyL=true;act('parry')}else if(k=='run'){run=!run;el.style.background=run?'#a83a55':''}else if(k=='pause')pause();else act(k)};el.onpointerup=el.onpointercancel=el.onpointerleave=()=>{if(k=='block')keys.KeyL=false};$('#pad').append(el)});
// entrada: teclado, mouse e manete
const ACT=[['up','Andar para frente','KeyW',-1],['down','Andar para trás','KeyS',-1],['left','Esquerda','KeyA',-1],['right','Direita','KeyD',-1],['run','Correr','ShiftLeft',10],['light','Ataque','KeyJ',2],['heavy','Ataque forte','KeyK',3],['jump','Pular','Space',0],['dodge','Esquiva','KeyF',1],['parry','Parry','KeyL',4],['special','Especial','KeyQ',5],['aim','Zoom','KeyC',6],['invoke','Invocar','KeyG',7],['lock','Travar mira','Tab',11],['use','Altar','KeyE',8],['swap','Trocar katana','KeyR',14],['w1','Katana','Digit1',-1],['w2','Katana roxa','Digit2',-1],['w3','Pergaminho','Digit3',12],['w4','Jutsu','Digit4',13],['w5','Subsolo (SB)','Digit5',15],['inv','Inventário','KeyI',-1]];
let bind={k:{},p:{}},waiting=null;ACT.forEach(([id,,c,b])=>{bind.k[id]=c;bind.p[id]=b});try{const o=JSON.parse(localStorage.getItem('skura_bind'));if(o){Object.assign(bind.k,o.k);Object.assign(bind.p,o.p)}}catch(x){}
const saveBind=()=>{try{localStorage.setItem('skura_bind',JSON.stringify(bind))}catch(x){}};
function fire(id,down){const a=ACT.find(x=>x[0]==id),c=a[2];keys[c]=down;if(!down||!playing)return;if(id[0]=='w'&&id.length==2)return equip(+id[1]-1);if(id=='inv')return equip(9);if(map[c])act(map[c])}
function lockMouse(){if(!matchMedia('(pointer:fine)').matches||document.pointerLockElement)return;try{const r=cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(x){}}
function input(code,down){const ids=ACT.filter(a=>bind.k[a[0]]==code).map(a=>a[0]);if(!ids.length&&code=='Mouse0')ids.push('light');if(!ids.length&&code=='Mouse2')ids.push('heavy');ids.forEach(i=>fire(i,down));return ids.length}
function assign(dev,val){const id=waiting.id,old=bind[dev][id];for(const k in bind[dev])if(bind[dev][k]===val)bind[dev][k]=old;bind[dev][id]=val;waiting=null;saveBind();if($('#binds'))bindUI()}
addEventListener('keydown',e=>{if(waiting){e.preventDefault();if(waiting.dev=='k'&&e.code!='Escape')assign('k',e.code);else{waiting=null;bindUI()}return}if(e.code=='Enter'&&!playing&&!$('#skip').classList.contains('h'))return endCine();if(!playing)return;if(e.code=='Escape'||e.code=='KeyP')return pause();if(e.repeat)return e.preventDefault();if(input(e.code,true))e.preventDefault()});
addEventListener('keyup',e=>input(e.code,false));
addEventListener('mousedown',e=>{if(waiting&&waiting.dev=='k'){e.preventDefault();return assign('k','Mouse'+e.button)}if(!playing||e.target!=cv)return;if(!document.pointerLockElement&&matchMedia('(pointer:fine)').matches)return lockMouse();input('Mouse'+e.button,true)},true);
addEventListener('mouseup',e=>input('Mouse'+e.button,false));
addEventListener('mousemove',e=>{if(!playing||!document.pointerLockElement)return;yaw-=e.movementX*.0028*cfg.sens;pitch=Math.max(-.7,Math.min(.9,pitch+e.movementY*.0018*cfg.sens))});
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&playing)pause()});
{const c=document.createElement('style');c.textContent='canvas{cursor:none}';document.head.append(c)}
const keyName=c=>c.replace('Key','').replace('Digit','').replace('Mouse0','Clique esq.').replace('Mouse2','Clique dir.').replace('Mouse1','Clique meio');
const padName=b=>b<0?'—':['A','B','X','Y','LB','RB','LT','RT','Select','Start','L3','R3','↑','↓','←','→'][b]||'Botão '+b;
function bindUI(){let box=$('#binds');if(!box){box=document.createElement('div');box.id='binds';box.style.cssText='max-height:42vh;overflow:auto;margin:8px 0';$('#menu').insertBefore(box,$('#b'))}
box.innerHTML='<p>Clique e aperte a nova tecla ou botão (Esc cancela). Analógicos: andar e câmera.</p>'+ACT.map(([id,n])=>'<div style="display:flex;gap:6px;align-items:center"><span style="flex:1">'+n+'</span>'+['k','p'].map(d=>'<button data-b="'+id+'" data-d="'+d+'" style="width:110px;font-size:12px">'+(waiting&&waiting.id==id&&waiting.dev==d?'aperte…':d=='k'?keyName(bind.k[id]):'🎮 '+padName(bind.p[id]))+'</button>').join('')+'</div>').join('')+'<button id="rb">Restaurar padrão</button>';
box.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{waiting={id:b.dataset.b,dev:b.dataset.d};bindUI()});$('#rb').onclick=()=>{ACT.forEach(([id,,c,b])=>{bind.k[id]=c;bind.p[id]=b});saveBind();bindUI()}}
let prevB=[],stick=false,focusI=0,lastT=performance.now(),navT=0;
function padLoop(now){requestAnimationFrame(padLoop);const dt=Math.min(.05,(now-lastT)/1000);lastT=now;if(!$('#choice').classList.contains('h')&&document.pointerLockElement)document.exitPointerLock();
const g=[...(navigator.getGamepads?navigator.getGamepads():[])].find(p=>p&&p.connected);if(!g)return;
const dz=v=>Math.abs(v||0)<.18?0:v,B=g.buttons.map(b=>b.pressed||b.value>.5),hit=i=>B[i]&&!prevB[i],up=i=>!B[i]&&prevB[i],lx=dz(g.axes[0]),ly=dz(g.axes[1]),first=B.findIndex((v,i)=>v&&!prevB[i]);
if(waiting&&waiting.dev=='p'){if(first>=0)assign('p',first)}
else if(playing){if(lx||ly){const l=Math.max(1,Math.hypot(lx,ly));joy={x:lx/l,y:ly/l};stick=true}else if(stick){joy={x:0,y:0};stick=false}
yaw-=dz(g.axes[2])*3*cfg.sens*dt;pitch=Math.max(-.7,Math.min(.9,pitch+dz(g.axes[3])*1.6*cfg.sens*dt));
if(hit(9))pause();else for(const[id]of ACT){const b=bind.p[id];if(b<0)continue;if(hit(b)){if(id=='run')run=!run;else fire(id,true)}else if(up(b)&&id!='run')fire(id,false)}}
else{const list=[...document.querySelectorAll(!$('#choice').classList.contains('h')?'#choice button':'#menu:not(.h) button:not([disabled])')];
if(!list.length){if((hit(9)||hit(0))&&!$('#skip').classList.contains('h'))endCine()}else{const dir=(B[13]||B[15]||ly>.5)?1:(B[12]||B[14]||ly<-.5)?-1:0;
if(dir&&now>navT){focusI+=dir;navT=now+180}if(!dir)navT=0;focusI=(focusI%list.length+list.length)%list.length;list.forEach((b,i)=>b.style.outline=i==focusI?'3px solid #ffd070':'');if(dir)list[focusI].scrollIntoView({block:'nearest'});
if(hit(0)){list[focusI].click()}else if(hit(1)){const b=$('#b')||$('#r');if(b)b.click()}}}
prevB=B}
requestAnimationFrame(padLoop);
