/* ================= MINISPIELE IN DER TURNHALLE =================
   Neues Spiel: Eintrag in SPIELE ergänzen (titel, regel, start, bild, taste) und in welt.js eine Station setzen. */
{
const $=i=>document.getElementById(i),cv=$('cv'),{K,rnd,LOOK,figur,L:FI,R,disc,word,gross,scharf,make,Px,T3}=LW,X=scharf(cv);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,zz=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),misch=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
let ICH=figur(LOOK),S=null,G=null,fx=[],rek={};
const funken=(x,y,cs,n=16)=>{for(let i=0;i<n;i++)fx.push({x,y,vx:(Math.random()-.5)*3,vy:-Math.random()*2.6,c:cs[i%cs.length],l:500+Math.random()*300})};
const ball=(x,y,r=6)=>{disc(X,x|0,y|0,r,K);disc(X,x|0,y|0,r-1,'#e8803a');disc(X,(x|0)-2,(y|0)-2,Math.max(1,r-4),'#ffb070')};
const HALLE=make(240,160,g=>{R(g,0,0,240,104,'#f4e8cc');for(let x=0;x<240;x+=30)R(g,x,0,1,104,'#dcca9c');R(g,0,88,240,16,'#3b78b8');R(g,0,88,240,2,'#8cb8e4');R(g,0,103,240,2,K);for(let y=105;y<160;y+=8){R(g,0,y,240,8,(y/8|0)&1?'#d9a25e':'#d29a55');R(g,0,y,240,1,'#bf8644');for(let x=(y*7)%40;x<240;x+=40)R(g,x,y,1,8,'#bf8644')}R(g,0,130,240,2,'#fff8ec')});
const zeigT=a=>{$('tas').innerHTML='';a.forEach(([t,k,d],i)=>{const b=document.createElement('button');if(k){const s=document.createElement('small');s.textContent=k;b.append(s)}b.append(t);b.onclick=()=>S.taste(i);if(d)b.setAttribute('aria-label',d);$('tas').append(b)})};
const an=(a,b,c)=>{[['a1',a],['a2',b],['a3',c]].forEach(([i,t])=>{$(i).innerHTML='';if(t){$(i).append(t[0]+' ');const e=document.createElement('b');e.textContent=t[1];$(i).append(e)}})};
/* ---------- 1: Binärkörbe ---------- */
const koerbe={titel:'Binärkörbe',regel:'Jeder Korb zählt so viel, wie über ihm steht. Triff die Körbe, deren Summe die Zielzahl ergibt. Noch ein Wurf holt den Ball wieder heraus. Du hast 60 Sekunden!',einheit:'Treffer',
 start(){G={t:60,n:0,w:[8,4,2,1],an:[],ba:[],z:0};this.neu()},
 neu(){const g=G;if(g.n>=6&&g.w.length<5)g.w=[16,8,4,2,1];const max=2**g.w.length-1;let z;do z=zz(g.n<2?1:g.n<6?3:5,max);while(z===g.z);g.z=z;g.an=g.w.map(()=>0);g.ba=[];g.fertig=false;this.tasten()},
 tasten(){zeigT(G.w.map((w,i)=>[G.an[i]+'','Korb '+w,`Korb ${w} werfen`]));[...$('tas').children].forEach((b,i)=>b.setAttribute('aria-pressed',!!G.an[i]))},
 pos(i){const n=G.w.length,a=240/n;return a*i+a/2},
 taste(i){const g=G;if(g.fertig||i>=g.w.length||g.ba.some(b=>b.i===i))return;if(g.an[i]){g.an[i]=0;funken(this.pos(i),66,['#e8803a','#fff'],6);this.tasten();this.pruefe()}else g.ba.push({i,t:0})},
 pruefe(){const g=G;if(!g.ba.length&&g.w.reduce((s,w,i)=>s+w*g.an[i],0)===g.z){g.fertig=true;g.n++;funken(120,40,['#ffcf4a','#4fc46a','#fff'],30);$('aus').textContent=`${g.an.join('')} = ${g.z}`;$('aus').hidden=false;const k=lauf;setTimeout(()=>{if(k===lauf&&S===this){$('aus').hidden=true;this.neu()}},1100)}},
 bild(t,dt){const g=G;if(!g.fertig)g.t-=dt/1000;an(['Zielzahl',g.z+''],['Treffer',g.n+''],['Zeit',Math.max(0,Math.ceil(g.t))+' s']);
  g.w.forEach((w,i)=>{const x=this.pos(i)|0;R(X,x-15,20,30,32,K);R(X,x-14,21,28,30,'#fff');R(X,x-8,37,16,12,'#e2503f');R(X,x-7,38,14,10,'#fff');const s=w+'';gross(X,s,x,22,'#1f4a7c');R(X,x-9,52,18,3,'#e8803a');if(g.an[i])ball(x,60,6);for(let q=0;q<5;q++)R(X,x-8+q*4,55,1,12,'#fffc');R(X,x-7,60,14,1,'#fff9')});
  let hoch=false;for(const b of g.ba){b.t+=dt/520;const x=this.pos(b.i),q=Math.min(1,b.t);hoch=hoch||q<.4;ball(120+(x-120)*q,120+(50-120)*q-Math.sin(q*Math.PI)*46,7);if(q>=1){b.weg=1;g.an[b.i]=1;funken(x,58,['#ffcf4a','#fff'],8)}}if(g.ba.some(b=>b.weg)){g.ba=g.ba.filter(b=>!b.weg);this.tasten();this.pruefe()}
  X.drawImage(ICH.up[hoch?1:0],0,0,16,21,104,104-(hoch?5:0),32,42);if(g.t<=0&&!g.fertig)ende(g.n,g.n?`Du hast ${g.n} ${g.n===1?'Zahl':'Zahlen'} aus Zweierpotenzen gebaut.`:'Tipp: Fang immer mit dem größten Korb an, der noch passt.')}};
/* ---------- 2: Logik-Hürden ---------- */
const aussage=n=>{const w=Math.random()<.5,B=k=>k.toString(2),a=zz(2,9);let d=zz(2,9);while(d===a)d=zz(2,9);
 if(n<4){const g=Math.max(a,d),k=Math.min(a,d);return Math.random()<.5?[w?`${g} > ${k}`:`${k} > ${g}`,w]:[w?`${k} < ${g}`:`${g} < ${k}`,w]}
 const art=n<9?zz(0,1):zz(0,3);if(art===0){const z=zz(2,n<12?7:15);return[`${B(z)} = ${w?z:z+(Math.random()<.5?1:-1)}`,w]}if(art===1){const e=a===d,s=a+d;return[`${a} + ${d} = ${w?s:s+zz(1,2)}`,w]}
 const p=Math.random()<.5,q=Math.random()<.5,A=v=>{const x=zz(3,9),y=zz(1,x-1);return v?`${x} > ${y}`:`${x} < ${y}`};return art===2?[`${A(p)} und ${A(q)}`,p&&q]:[`nicht ${A(p)}`,!p]};
const huerden={titel:'Logik-Hürden',regel:'Lies die Aussage über der Bahn. Ist sie wahr, kommt eine Hürde: Spring! Ist sie falsch, kommt ein Ball von oben: Bleib am Boden. Es wird immer schneller.',einheit:'Hürden',
 start(){G={n:0,l:3,v:62,x:0,h:0,vy:0,o:null,puls:0};this.neu();zeigT([['Springen','Leertaste']]);$('tas').firstChild.style.fontSize='24px'},
 neu(){const[s,w]=aussage(G.n);G.o={s,w,x:300+Math.min(60,G.v*.3),ok:false};$('aus').textContent=s;$('aus').hidden=false},
 taste(){if(G.h===0){G.vy=172;G.h=.1}},
 bild(t,dt){const g=G,s=dt/1000;g.x+=g.v*s;g.o.x-=g.v*s;if(g.h>0||g.vy>0){g.h+=g.vy*s;g.vy-=430*s;if(g.h<=0){g.h=0;g.vy=0}}
  an(['Hürden',g.n+''],['Leben','♥'.repeat(g.l)+'♡'.repeat(3-g.l)],['Tempo',(g.v/62).toFixed(1).replace('.',',')+'×']);
  for(let i=0;i<9;i++){const x=(i*32-g.x)%288;R(X,(x+288)%288-24|0,132,14,2,'#fff8ec')}for(let i=0;i<4;i++){const x=((i*80-g.x*.4)%320+320)%320-40|0;R(X,x,50,34,38,K);R(X,x+1,51,32,36,'#d9a25e');for(let y=55;y<86;y+=6)R(X,x+3,y,28,2,'#8a5a34')}
  const o=g.o,nah=o.x<69+g.v*.25; /* erst im letzten Moment sichtbar: Man muss die Aussage lesen */
  if(!nah){R(X,o.x-9|0,100,18,18,K);R(X,o.x-8|0,101,16,16,'#7f6fc0');{const q=o.x-3|0;R(X,q,105,5,2,'#fff');R(X,q+4,106,2,3,'#fff');R(X,q+2,109,2,2,'#fff');R(X,q+2,113,2,2,'#fff')}}
  else if(o.w){for(const q of[-9,7])R(X,o.x+q|0,112,3,20,K);R(X,o.x-11|0,108,23,9,K);for(let q=0;q<21;q++)R(X,(o.x-10|0)+q,109,1,7,(q>>2)&1?'#e2503f':'#fff')}else{ball(o.x,88+(calm?0:Math.sin(t/90)*2),9)}
  const y=134-42-g.h,bl=t<g.puls&&(t/70|0)&1;R(X,50,131,20,3,'#0003');if(!bl)X.drawImage(ICH.right[g.h?1:(t/90|0)%4],0,0,16,21,44,y|0,32,42);
  if(!o.ok&&Math.abs(o.x-60)<9){const fehler=o.w?g.h<14:g.h>9;if(fehler){o.ok=true;g.l--;g.puls=t+900;funken(60,110,['#e2503f','#fff'],14);$('aus').textContent=`${o.s}: ${o.w?'wahr':'falsch'}!`}}
  if(o.x<34&&!o.ok){o.ok=true;g.n++;g.v=Math.min(150,g.v+3.2);funken(60,100,['#4fc46a','#ffcf4a'],8)}if(o.x<(g.puls>t?-6:26)){if(g.l<1)ende(g.n,g.n<5?'Tipp: Lies zuerst die Aussage, dann entscheide.':'Starke Reaktion! „wahr“ und „falsch“ sitzen.');else this.neu()}}};
/* ---------- 3: Sortier-Staffel ---------- */
const HAAR=[['#a5623a','#74402a'],['#3a3340','#231e2b'],['#f0c050','#bd8a2c'],['#d8603a','#983a28']],HAUT=[['#f8cba0','#d9935f'],['#dba070','#ad7048'],['#9a6040','#6c3f2c']],TR=[['#e2503f','#9c2c38'],['#4a7ee0','#2f55a4'],['#4fae5a','#2f7a3c'],['#a068dc','#6c40a4'],['#f2b830','#bd8020'],['#22b5a4','#147f7c'],['#e8628c','#a83a68']];
const staffel={titel:'Sortier-Staffel',regel:'Bring das Team in die richtige Reihenfolge, die kleinste Nummer steht links. Du darfst immer nur zwei Nachbarn tauschen. Drei Runden: Je weniger Tauschungen, desto mehr Punkte!',einheit:'Punkte',
 start(){G={r:0,p:0};this.neu()},
 neu(){const n=4+G.r;let z;do z=misch([...Array(20)].map((_,i)=>i*4+zz(3,6))).slice(0,n);while(this.min(z)<n-1);G.k=z.map((n,i)=>({n,x:this.pos(i,z.length),f:FI(HAAR[zz(0,3)],TR[i%7],['#3d4460','#2a2f45'],{haut:HAUT[zz(0,2)],frisur:['kurz','lang','locken'][zz(0,2)]})}));G.best=this.min(z);G.t=0;G.fertig=false;zeigT(z.slice(1).map((_,i)=>['⇄',`${i+1} und ${i+2}`,`Platz ${i+1} und ${i+2} tauschen`]))},
 min(z){let s=0;z.forEach((a,i)=>z.slice(i+1).forEach(b=>{if(a>b)s++}));return s},pos(i,n){const a=224/n;return 8+a*i+a/2},
 taste(i){const g=G;if(g.fertig||i>=g.k.length-1)return;[g.k[i],g.k[i+1]]=[g.k[i+1],g.k[i]];g.t++;if(this.min(g.k.map(k=>k.n))===0){g.fertig=true;const zu=g.t-g.best,p=Math.max(2,10+g.r*5-zu*2);g.p+=p;funken(120,90,['#ffcf4a','#4fc46a','#fff'],34);$('aus').textContent=zu?`Sortiert! ${g.t} statt ${g.best} Tauschungen: ${p} Punkte`:`Perfekt! ${g.t} Tauschungen: ${p} Punkte`;$('aus').hidden=false;const k=lauf;setTimeout(()=>{if(k!==lauf||S!==this)return;$('aus').hidden=true;if(++g.r>2)ende(g.p,'So arbeitet Bubblesort: immer zwei Nachbarn vergleichen und nur tauschen, wenn sie falsch stehen.');else this.neu()},1900)}},
 bild(t,dt){const g=G;an(['Runde',g.r+1+' von 3'],['Tauschungen',g.t+''],['Punkte',g.p+'']);if(!g.fertig){$('aus').hidden=true}
  g.k.forEach((k,i)=>{const z=this.pos(i,g.k.length),dx=z-k.x;k.x+=dx*Math.min(1,dt/90);const geht=Math.abs(dx)>1,b=g.fertig?Math.abs(Math.sin(t/140+i))*6:0,y=94-b;R(X,k.x-11|0,133,22,3,'#0003');X.drawImage((geht?k.f[dx>0?'right':'left']:k.f.down)[geht?(t/90|0)%4:0],0,0,16,21,k.x-14|0,y|0,28,37);const s=k.n+'';R(X,k.x-13|0,(y|0)-20,26,17,K);R(X,(k.x|0)-12,(y|0)-19,24,15,g.fertig?'#ffcf4a':'#fff');gross(X,s,k.x|0,(y|0)-17,'#1f4a7c')})}};
const SPIELE={koerbe,huerden,staffel};
/* ---------- Ablauf ---------- */
let karteT=0,lauf=0,akt='koerbe',an_=false;const melde=m=>{if(parent!==self)parent.postMessage(m,'*')};
function karte(t,x,e,k){$('kt').textContent=t;$('kx').textContent=x;$('ke').textContent=e;$('los').textContent=k;$('kar').hidden=false;karteT=performance.now();$('los').focus({preventScroll:true})}
function waehle(k){lauf++;akt=SPIELE[k]?k:'koerbe';S=SPIELE[akt];an_=false;fx=[];$('ti').textContent=S.titel;$('aus').style.top=S===koerbe?'45%':'';$('aus').className=S===staffel?'':'gr';$('aus').hidden=true;$('tas').innerHTML='';an();karte(S.titel,S.regel,rek[akt]?`Dein Rekord: ${rek[akt]} ${S.einheit}`:'','Los!')}
function ende(w,text){an_=false;lauf++;$('aus').hidden=true;$('tas').innerHTML='';const neu=w>(rek[akt]||0);if(neu){rek[akt]=w;melde({typ:'rekord',spiel:akt,wert:w})}const med=LP.mini(akt,w),noch=med<4?` ${LP.MED[med+1]} gibt es ab ${LP.MINI[akt][2][med]} ${S.einheit==='Punkte'?'Punkten':S.einheit==='Treffer'?'Treffern':S.einheit}.`:'';karte(med?LP.MED[med]+'!':neu&&w?'Neuer Rekord!':'Vorbei!',`${w} ${S.einheit}. ${text}${noch}`,neu?'':`Dein Rekord: ${rek[akt]||0} ${S.einheit}`,'Nochmal')}
$('los').onclick=()=>{lauf++;$('kar').hidden=true;fx=[];an_=true;S.start();document.activeElement?.blur()};
const raus=()=>{lauf++;an_=false;if(parent!==self)melde('lernwelt:zurueck');else location.href='index.html'};$('zur').onclick=$('halle').onclick=raus;
const taste=e=>{if(e.code==='Escape'){if(!e.repeat)raus();return}
 if(!$('kar').hidden){ /* Karte: Enter oder Leertaste startet, Pfeile wechseln den Knopf */
  if(['Enter','NumpadEnter','Space'].includes(e.code)){e.preventDefault?.();if(!e.repeat&&performance.now()-karteT>450)(document.activeElement===$('halle')?$('halle'):$('los')).click()}
  else if(['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code)){e.preventDefault?.();(document.activeElement===$('halle')?$('los'):$('halle')).focus()}return}
 if(e.repeat||!an_)return;if(S===huerden){if(['Space','ArrowUp','KeyW'].includes(e.code)){e.preventDefault?.();S.taste(0)}}else if(/^(Digit|Numpad)[1-9]$/.test(e.code))S.taste(+e.code.slice(-1)-1)};addEventListener('keydown',taste);
cv.addEventListener('pointerdown',e=>{if(!an_)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*240;if(S===huerden)S.taste(0);else if(S===koerbe)S.taste(Math.floor(x/(240/G.w.length)));else{const n=G.k.length;S.taste(Math.max(0,Math.min(n-2,Math.round((x-8)/(224/n))-1)))}});
let last=0;function loop(t){const dt=Math.min(50,t-last);last=t;X.imageSmoothingEnabled=false;X.drawImage(HALLE,0,0);if(an_)S.bild(t,dt);for(const p of fx){p.x+=p.vx*dt/16;p.y+=p.vy*dt/16;p.vy+=.12*dt/16;p.l-=dt;R(X,p.x|0,p.y|0,2,2,p.c)}fx=fx.filter(p=>p.l>0);requestAnimationFrame(loop)}
addEventListener('message',e=>{if(e.source!==parent)return;const d=e.data;if(d?.typ==='look'){Object.assign(LOOK,d.look);ICH=figur(LOOK);if(d.rek)rek={...d.rek}}if(d?.typ==='start')waehle(d.spiel);if(d?.typ==='taste')taste({code:d.code})});
self.MS=()=>({akt,an:an_,G,S});waehle('koerbe');melde('lernwelt:hallo');requestAnimationFrame(loop);
}
