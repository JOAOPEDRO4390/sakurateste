
(()=>{const m=document.getElementById('menu'),B=document.body,MARCA='<div class="marca"><b>SOMBRAS DE SAKURA</b><i>桜の陰</i></div>';
const capa=document.createElement('div');capa.id='capa';capa.innerHTML='<video muted loop autoplay playsinline poster="data:image/jpeg;base64,⟦b64:Assets/UI/Menus/UI_Menu_Poster.jpg⟧" src="data:video/mp4;base64,⟦b64:Assets/UI/Menus/UI_Menu_Cover.mp4⟧"></video>';B.appendChild(capa);const v=capa.firstChild;
// trilha: tenta já na entrada; se o navegador bloquear, começa no primeiro toque ou tecla
const som=()=>{try{Promise.resolve(audio()).catch(()=>{})}catch(e){}};som();
for(const ev of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(ev,som,true);
let titulo=false;const ver=()=>{const oculto=m.classList.contains('h'),raiz=!oculto&&!!m.querySelector('[data-i]');const antes=titulo;if(raiz)titulo=true;else if(oculto||m.querySelector('#r'))titulo=false;
if(raiz&&!m.querySelector('.marca'))m.insertAdjacentHTML('afterbegin',MARCA);
if(m.classList.contains('raiz')!=raiz)m.classList.toggle('raiz',raiz);if(B.classList.contains('capa')!=titulo)B.classList.toggle('capa',titulo);
if(capa.classList.contains('on')!=titulo){capa.classList.toggle('on',titulo);titulo?v.play().catch(()=>{}):v.pause()}
if(antes&&!titulo&&m.classList.contains('h'))passagem();
const c=document.getElementById('carrega');if(c&&(raiz||document.getElementById('err')?.textContent)){c.id='';c.style.opacity=0;c.style.pointerEvents='none';setTimeout(()=>c.remove(),600)}};
// tela preta de 3 s ao começar, com o jogo congelado, e sumindo devagar
function passagem(){if(document.getElementById('passa'))return;const p=document.createElement('div');p.id='passa';p.textContent='carregando';B.appendChild(p);
const t0=performance.now();let quer=false;(function segura(){try{if(playing){quer=true;playing=false}if(cine)cine.t=0}catch(e){}
if(performance.now()-t0<3000)return requestAnimationFrame(segura);try{if(quer&&m.classList.contains('h'))playing=true}catch(e){}p.style.opacity=0;p.style.pointerEvents='none';setTimeout(()=>p.remove(),1900)})()}
new MutationObserver(ver).observe(m,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});ver();
if(location.hash=='#menu')return;
const a=document.createElement('div');a.id='abre';a.innerHTML=MARCA+'<p>Toque ou pressione qualquer tecla</p>';B.appendChild(a);
let fim=false;const t0=performance.now();const bloq=()=>m.querySelectorAll('button:not([disabled])').forEach(b=>{b.disabled=true;b.dataset.sp=1});const ob=new MutationObserver(bloq);ob.observe(m,{childList:true,subtree:true});bloq();
const sair=e=>{if(e){e.preventDefault();e.stopImmediatePropagation()}if(fim||performance.now()-t0<600)return;fim=true;removeEventListener('keydown',sair,true);ob.disconnect();v.play().catch(()=>{});a.style.opacity=0;a.style.pointerEvents='none';
setTimeout(()=>{a.remove();m.querySelectorAll('[data-sp]').forEach(b=>{b.disabled=false;delete b.dataset.sp})},1200)};
addEventListener('keydown',sair,true);a.addEventListener('click',sair);
const pad=()=>{if(fim)return;if([...(navigator.getGamepads?navigator.getGamepads():[])].some(g=>g&&g.buttons.some(b=>b.pressed))){som();sair()}requestAnimationFrame(pad)};pad()})();
