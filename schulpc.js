/* ================= SCHULRECHNER (Klasse 7) =================
   Neues Lernprogramm: HTML-Datei in den Ordner legen und unten in PROGRAMME eintragen.
   Haken: Das Programm meldet eine geschaffte Übung mit  parent.postMessage({typ:'geschafft',uebung:'kürzel'},'*')  */
{
const{K,R,disc,make}=LW,$=i=>document.getElementById(i);
const PROGRAMME=[
 {id:'verzeichnisbaum',name:'Verzeichnisbaum-Trainer',url:'verzeichnisbaum.html',uebungen:[['sort','Einsortieren'],['xsort','Im Explorer'],['find','Pfad finden'],['write','Pfad schreiben'],['build','Eigene Ordner']],
  bild:g=>{const o=(x,y)=>{R(g,x,y+1,5,2,K);R(g,x,y+2,11,8,K);R(g,x+1,y+2,3,1,'#ffe08a');R(g,x+1,y+3,9,6,'#f2b830');R(g,x+1,y+3,9,1,'#ffe08a');R(g,x+1,y+8,9,1,'#bd8020')};R(g,1,1,30,30,K);R(g,2,2,28,28,'#fff8ec');R(g,2,2,28,4,'#2f68cc');R(g,26,3,2,2,'#fff');R(g,8,16,2,12,'#7a6a8a');R(g,8,19,5,2,'#7a6a8a');R(g,8,26,5,2,'#7a6a8a');o(4,7);o(13,14);o(13,21)}}
];
/* Hintergrundbild */
{const g=$('bg').getContext('2d'),r=(q=>()=>(q=q*16807%2147483647)/2147483647)(5);[['#4a90d8',0],['#62a6e6',38],['#84c0f0',70],['#aedaf8',96]].forEach(([c,y])=>R(g,0,y,320,180-y,c));for(const y of[38,70,96])for(let x=0;x<320;x+=4)R(g,x,y-2,2,2,y===38?'#62a6e6':y===70?'#84c0f0':'#aedaf8');
 for(const[x,y,s]of[[60,40,1],[190,26,1.4],[270,62,1]]){for(const[a,b,q]of[[0,0,9],[11,-4,11],[24,0,9],[12,3,9]])disc(g,x+a*s|0,y+b*s|0,q*s|0,'#f4fbff')}
 for(let x=0;x<320;x++){const a=128+Math.sin(x/38)*10|0,b=146+Math.sin(x/27+2)*8|0;R(g,x,a,1,180-a,'#5fb85a');R(g,x,a,1,2,'#93dc78');R(g,x,b,1,180-b,'#3f9a4c');R(g,x,b,1,2,'#6cc864')}
 for(let i=0;i<70;i++){const x=r()*320|0,y=158+r()*20|0;R(g,x,y,1,2,'#6cc864');if(i%6===0)R(g,x+3,y,2,2,i%12?'#ffcf4a':'#fff')}}
let stand={},akt=null;const melde=m=>{if(parent!==self)parent.postMessage(m,'*')},offen={};
const fertig=p=>p.uebungen.filter(([k])=>stand[p.id]?.includes(k)).length;
function zeichne(){const f=document.activeElement?.dataset?.p;$('sym').innerHTML='';$('zet').innerHTML='';
 for(const p of PROGRAMME){const li=document.createElement('li'),b=document.createElement('button'),n=fertig(p),alle=n===p.uebungen.length;b.dataset.p=p.id;b.append(make(32,32,p.bild),p.name);if(alle){const i=document.createElement('i');i.textContent='✓';b.append(i)}b.setAttribute('aria-label',`${p.name} öffnen, ${n} von ${p.uebungen.length} Übungen geschafft`);b.onclick=()=>oeffne(p);li.append(b);$('sym').append(li);
  const h=document.createElement('h2'),q=document.createElement('p'),u=document.createElement('ul');h.textContent=p.name;q.textContent=alle?'Super, alles geschafft!':`${n} von ${p.uebungen.length} Übungen geschafft`;for(const[k,t]of p.uebungen){const l=document.createElement('li'),c=document.createElement('b'),ok=stand[p.id]?.includes(k);c.textContent=ok?'✓':'';if(ok){l.className='ok';c.setAttribute('aria-label','geschafft')}l.append(c,t);u.append(l)}$('zet').append(h,q,u)}
 if(f)$('sym').querySelector(`[data-p="${f}"]`)?.focus()}
function oeffne(p){akt=p;$('flaeche').hidden=true;$('prog').hidden=false;$('desk').hidden=false;$('pn').textContent=p.name;for(const k in offen)offen[k].hidden=k!==p.id;
 if(offen[p.id]){offen[p.id].focus();return}const s=$('start'),f=document.createElement('iframe'),t0=performance.now();s.innerHTML='';s.append(make(32,32,p.bild),p.name+' startet …');s.hidden=false;f.title=p.name;f.src=p.url;offen[p.id]=f;f.onload=()=>setTimeout(()=>{s.hidden=true;if(akt===p)f.focus()},Math.max(0,700-(performance.now()-t0)));$('prog').append(f);$('prog').append(s)}
function desktop(){const p=akt;akt=null;$('flaeche').hidden=false;$('prog').hidden=true;$('desk').hidden=true;$('pn').textContent='';zeichne();$('sym').querySelector(p?`[data-p="${p.id}"]`:'button').focus()}
$('desk').onclick=desktop;$('auf').onclick=()=>{if(parent!==self)melde('lernwelt:zurueck');else location.href='index.html'};
const uhr=()=>$('uhr').textContent=new Date().toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}).replace(':','.')+' Uhr';uhr();setInterval(uhr,10000);
const taste=e=>{if(akt||e.repeat)return;const B=[...$('sym').querySelectorAll('button')],i=B.indexOf(document.activeElement);if(e.code==='Escape')$('auf').click();else if(e.code==='ArrowRight'||e.code==='ArrowLeft')B[(i+(e.code==='ArrowRight'?1:B.length-1)+B.length)%B.length]?.focus();else if(e.fern&&['Enter','Space'].includes(e.code))B[Math.max(0,i)]?.click()};addEventListener('keydown',taste);
addEventListener('message',e=>{const d=e.data;if(e.source===parent&&parent!==self){if(d?.typ==='look'){if(d.pc){stand=d.pc;if(!akt)zeichne()}}else if(d?.typ==='start'){if(!akt)desktop()}else if(d?.typ==='taste')taste({code:d.code,fern:1});return}
 const p=PROGRAMME.find(p=>offen[p.id]?.contentWindow===e.source);if(p&&d?.typ==='geschafft'&&p.uebungen.some(([k])=>k===d.uebung)&&!stand[p.id]?.includes(d.uebung)){stand={...stand,[p.id]:[...(stand[p.id]||[]),d.uebung]};melde({typ:'pc',stand})}});
zeichne();melde('lernwelt:hallo');
}
