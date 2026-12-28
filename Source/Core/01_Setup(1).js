
const $=s=>document.querySelector(s),V=THREE.Vector3,R=Math.random,PI=Math.PI;
const KEY='sakura1',fresh=()=>({boss:false,cp:0,xp:0,up:0,char:0,stage:0});
let save=null;try{save=JSON.parse(localStorage.getItem(KEY))}catch(e){}
let S=save||fresh(),cfg={vol:.5,sens:1};
let testing=false,devLv=0,devW={};const WPN={katana:['Katana',{k:0,hand:false}],roxa:['Katana roxa',{katana2:true,k:1,hand:false}],perg:['Pergaminho',{scroll:true,hand:true}],sb:['SUBSOLO',{subsolo:true,hand:false}]};const copy=o=>JSON.parse(JSON.stringify(o));function store(){if(testing)return;save=S;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
