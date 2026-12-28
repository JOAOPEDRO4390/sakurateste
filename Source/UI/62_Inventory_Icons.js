
{const IC={"mon": "⟦b64:Assets/UI/Icons/UI_Icon_mon.png⟧", "katana": "⟦b64:Assets/UI/Icons/UI_Icon_katana.png⟧", "roxa": "⟦b64:Assets/UI/Icons/UI_Icon_roxa.png⟧", "pergaminho": "⟦b64:Assets/UI/Icons/UI_Icon_pergaminho.png⟧", "cabaca": "⟦b64:Assets/UI/Icons/UI_Icon_cabaca.png⟧", "terra": "⟦b64:Assets/UI/Icons/UI_Icon_terra.png⟧", "mochila": "⟦b64:Assets/UI/Icons/UI_Icon_mochila.png⟧"},img=n=>`<img src="data:image/png;base64,${IC[n]}" alt="">`,KEY=['katana','roxa','pergaminho','cabaca','terra'],NOME=['Katana','Katana do Trovão','Pergaminho','Cabaça de cura','Jutsu da Terra'];
$('#hud').insertAdjacentHTML('afterbegin',img('mon').replace('<img','<img id="mon"'));
$('#game').insertAdjacentHTML('beforeend','<div id="wn"></div><div id="souls"></div>');
const old=bar;
bar=function(){old();const have=ITEMS().filter(x=>x[3]&&!S.stash[x[0]]).map(x=>x[0]),w=S.hand?2:S.k?1:0;
const slot=(n,area,ic,extra='')=>`<button class="sl" data-h="${n}" style="grid-area:${area}" title="${NOME[n]||'Mochila'}">${ic?img(ic):''}${extra}</button>`;
const opt=(n,area,extra)=>have.includes(n)?slot(n,area,KEY[n],extra):`<div class="sl" style="grid-area:${area}"></div>`;
const nxt=w==0&&S.katana2?1:0;
$('#hot').innerHTML=opt(2,'1/2')+opt(4,'2/1','<b id="cd"></b>')+opt(3,'3/2',`<b>${S.seals}</b>`)+slot(nxt,'2/3',w==1?'roxa':'katana')+slot(9,'3/3','mochila');
$('#wn').textContent=w==1?NOME[1]:NOME[0];
document.querySelectorAll('[data-h]').forEach(b=>b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();equip(+b.dataset.h)})};
inventory=function(){bar();panel('<h1>持ち物 · Mochila</h1><div class="inv">'+ITEMS().filter(x=>x[3]).map(x=>{const n=x[0];return `<div class="cel"><div class="sl">${img(KEY[n])}</div>${NOME[n]}<button data-e="${n}">${n<3?'Equipar':'Pôr na barra'}</button><button data-g="${n}">${S.stash[n]?'Na bolsa':'Guardar'}</button></div>`}).join('')+'</div><button id="ic">Fechar</button>');
invOpen=true;$('#menu').style.cssText='left:40%;background:#171016ee;padding-left:14px;border-left:2px solid #b8964f';
$('#ic').onclick=()=>{invOpen=false;$('#menu').style.cssText='';play();bar()};
document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const n=+b.dataset.g;S.stash[n]=!S.stash[n];if(n==2)S.hand=false;store();paint();inventory()});
document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const n=+b.dataset.e;S.stash[n]=false;if(n<3){S.hand=n==2;if(n<2)S.k=n}store();paint();inventory()})};
setInterval(()=>{$('#souls').textContent='魂  '+S.xp;const i=$('#info');if(i.textContent.startsWith('Essência'))i.textContent=''},100);bar()}
