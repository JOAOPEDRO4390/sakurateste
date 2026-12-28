
(()=>{
let c={s:1,x:null,y:null};try{Object.assign(c,JSON.parse(localStorage.getItem('hotbar')))}catch(e){}
const save=()=>{try{localStorage.setItem('hotbar',JSON.stringify(c))}catch(e){}};
const $=q=>document.querySelector(q);
function apply(){const h=$('#hot');if(!h)return;const set=(k,v)=>h.style.setProperty(k,v,'important');
set('transform','scale('+c.s+')');
if(c.x==null){['top','left','bottom'].forEach(k=>h.style.removeProperty(k));set('transform-origin','left bottom');return}
const W=(h.offsetWidth||192)*c.s,H=(h.offsetHeight||168)*c.s;
set('transform-origin','left top');set('bottom','auto');
set('left',Math.max(0,Math.min(innerWidth-W,c.x*innerWidth))+'px');
set('top',Math.max(0,Math.min(innerHeight-H,c.y*innerHeight))+'px')}
function edit(){const h=$('#hot'),m=$('#menu');if(!h)return;
const old=h.getAttribute('style'),cls=h.className,vazio=!h.children.length;
if(vazio)h.innerHTML='<div style="width:62px;height:54px;background:#0008;border:1px solid #fff;grid-area:3/1"></div><div style="width:62px;height:54px;background:#0008;border:1px solid #fff;grid-area:1/3"></div>';
h.classList.remove('h');for(const[k,v]of[['display','grid'],['z-index','99997'],['visibility','visible']])h.style.setProperty(k,v,'important');
m.style.visibility='hidden';
const jogo=$('#game'),jh=jogo.classList.contains('h');jogo.classList.remove('h');
const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:99998;touch-action:none;background:#0004';
o.innerHTML='<div style="position:absolute;top:12px;left:0;right:0;text-align:center;color:#fff;font:16px sans-serif">Arraste para posicionar a hotbar<br><button style="margin-top:8px;padding:10px 24px">Pronto</button></div>';
document.body.appendChild(o);apply();
let d=null;const b=o.querySelector('button');
const move=e=>{if(!d)return;c.x=(e.clientX-d[0])/innerWidth;c.y=(e.clientY-d[1])/innerHeight;apply()};
b.onpointerdown=e=>e.stopPropagation();
o.onpointerdown=e=>{e.preventDefault();const r=h.getBoundingClientRect(),dentro=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
d=dentro?[e.clientX-r.left,e.clientY-r.top]:[r.width/2,r.height/2];o.setPointerCapture(e.pointerId);move(e)};
o.onpointermove=move;o.onpointerup=o.onpointercancel=()=>{d=null;save()};
b.onclick=()=>{save();o.remove();if(vazio)h.innerHTML='';h.className=cls;if(old==null)h.removeAttribute('style');else h.setAttribute('style',old);m.style.visibility='';if(jh)jogo.classList.add('h');apply()}}
function menu(){const v=$('#menu #v');if(!v||$('#hs'))return;const d=document.createElement('div');
d.innerHTML='<p>Tamanho da hotbar <input id="hs" type="range" min="0.6" max="1.8" step="0.05"> <span id="hv"></span></p><button id="hm">Mover hotbar</button> <button id="hr">Restaurar hotbar</button>';
v.closest('p').after(d);const r=$('#hs'),t=$('#hv'),show=()=>{r.value=c.s;t.textContent=Math.round(c.s*100)+'%'};show();
r.oninput=()=>{c.s=+r.value;t.textContent=Math.round(c.s*100)+'%';apply();save()};
$('#hm').onclick=e=>{e.stopPropagation();edit()};
$('#hr').onclick=e=>{e.stopPropagation();c={s:1,x:null,y:null};save();apply();show()}}
new MutationObserver(menu).observe(document.body,{childList:true,subtree:true});
addEventListener('resize',apply);apply();menu();
})();
