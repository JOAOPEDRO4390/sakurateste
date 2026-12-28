// áudio
let ac,out,trilha;
function audio(){if(ac){if(trilha)trilha.play().catch(()=>{});return ac.resume()}ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=cfg.vol;out.connect(ac.destination);
const n=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;const w=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();w.buffer=n;w.loop=true;f.frequency.value=300;g.gain.value=.06;w.connect(f).connect(g).connect(out);w.start();
// trilha sonora: Stillness of the Blade (em loop)
trilha=new Audio('data:audio/mpeg;base64,⟦b64:Assets/Audio/Music/Music_Stillness_of_the_Blade.mp3⟧');trilha.loop=true;
const mg=ac.createGain();mg.gain.value=.5;ac.createMediaElementSource(trilha).connect(mg).connect(out);trilha.play().catch(()=>{});
// luta contra o Buda (fase 3): toca ate sair da fase
const normal=trilha,buda=new Audio('data:audio/mpeg;base64,⟦b64:Assets/Audio/Music/Music_Boss_Buda.mp3⟧');buda.loop=true;ac.createMediaElementSource(buda).connect(mg);
const guardiao=new Audio('data:audio/mpeg;base64,⟦b64:Assets/Audio/Music/Music_Boss_Guardiao.mp3⟧');guardiao.loop=true;ac.createMediaElementSource(guardiao).connect(mg);
// luta contra o Rei Macaco: Sands of the Forgotten Throne
const macaco=new Audio('data:audio/mpeg;base64,⟦b64:Assets/Audio/Music/Music_Boss_Rei_Macaco.mp3⟧');macaco.loop=true;ac.createMediaElementSource(macaco).connect(mg);
const lutaRei=()=>S.stage==8&&P&&P.hp>0&&P.lv==3&&E.some(e=>e.king&&e.met&&!e.over&&e.hp>0);
const lutaChefe1=()=>{if(S.stage||!P||P.hp<=0)return false;const e=E.find(e=>e.boss);return!!e&&e.hp>0&&(!!e.awake||!!(e.seat&&gin))};
let lb=false;setInterval(()=>{const st=S.stage||0;lb=st==2&&(lb||!S.boss2);const t=lutaRei()?macaco:lb?buda:lutaChefe1()?guardiao:normal;if(t!==trilha){trilha.pause();t.currentTime=0;trilha=t;t.play().catch(()=>{})}},300)}
function tone(f,d,type='square',v=.15){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(out);o.start();o.stop(ac.currentTime+d)}
