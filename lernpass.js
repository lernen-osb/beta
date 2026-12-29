/* ================= LERNPASS: Karten, Karma, Speichercode =================
   Karma: Werte in WERT ändern. Stufen: STUFEN. Karten: KARTEN.
   Der Code enthält den ganzen Stand. Es gibt keinen Server und keine Namen. */
const LP=(()=>{
const{K,R,disc,gross}=LW,MED=['','Bronze','Silber','Gold','Platin'];
const WERT={keller:[0,10,15,20,25],mini:[0,4,6,8,10],pc:20,bit:30,tat:5};
const STUFEN=[[0,'Neu hier'],[60,'Helfende Hand'],[160,'Gute Seele'],[300,'Vorbild'],[450,'Legende der Schule']];
/* Schulkeller: Name, Blöcke für Silber, Blöcke für Gold (gleiche Zahlen wie in schulkeller.js) */
const LEVEL=[['Licht an!',2,1],['Um die Regale',6,4],['Die verschlossene Tür',9,7],['Der Troll',10,8],['Bretter im Wasser',5,3],['Kein Strom',5,3],['Im Dampf',4,3],['Glühende Kohlen',8,6],['Drei Absätze',9,4],['Drei Köpfe',10,7],['Schattenwesen',6,4],['Schmaler Steg',9,7],['Der Irrgang',6,4],['Drei Möglichkeiten',8,6],['Die Gestalt',8,6]];
/* Turnhalle: ab wann gibt es Bronze, Silber, Gold, Platin? */
const MINI={koerbe:['Binärkörbe','Treffer',[4,6,9,12]],huerden:['Logik-Hürden','Hürden',[5,10,16,24]],staffel:['Sortier-Staffel','Punkte',[20,30,38,45]]};
const PCU=[['sort','Einsortieren'],['xsort','Im Explorer'],['find','Pfad finden'],['write','Pfad schreiben'],['build','Eigene Ordner']];
/* Gute Taten: Reihenfolge nicht ändern, sie steht so im Code (bis zu 8) */
const TATEN=[['Sauberer Schulhof','Auf dem Schulhof liegt Müll herum. Der Mülleimer steht vor der Schule.'],['Ein Ball für Lea','Lea und Paul fehlt auf dem Volleyballfeld etwas.'],['Krauses Schlüssel','Hausmeister Krause im Keller hat etwas verloren.'],['Emils Heft','Emil vermisst etwas. Dafür musst du ihn erst aus dem Keller retten.']];
const mini=(k,w)=>MINI[k][2].filter(g=>(w||0)>=g).length;
const bl=n=>n===1?'1 Block':n+' Blöcke';
/* ---------- Bilder ---------- */
const mauer=g=>{R(g,0,0,72,40,'#4a4460');for(let y=0;y<40;y+=8)for(let x=-8;x<72;x+=16)R(g,x+(y/8&1)*8,y,15,7,'#5c5678')};
const block=(g,x,y,w,c)=>{R(g,x,y,w,8,K);R(g,x+1,y+1,w-2,6,c);R(g,x+3,y+3,w-8,1,'#fff')};
const BILD={
 seq:g=>{mauer(g);for(const y of[7,15,23])block(g,18,y,36,'#4a86e8')},
 wdh:g=>{mauer(g);R(g,16,6,42,28,K);R(g,17,7,40,26,'#e89a2c');R(g,24,13,34,14,'#5c5678');block(g,25,16,30,'#4a86e8')},
 vzw:g=>{mauer(g);block(g,20,5,32,'#35a052');R(g,35,13,2,6,'#fff');R(g,18,18,36,2,'#fff');R(g,18,20,2,4,'#fff');R(g,52,20,2,4,'#fff');block(g,6,24,26,'#4a86e8');block(g,40,24,26,'#4a86e8')},
 ord:g=>{R(g,0,0,72,40,'#62a6e6');const o=(x,y)=>{R(g,x,y,7,3,K);R(g,x,y+2,16,10,K);R(g,x+1,y+1,5,2,'#ffe08a');R(g,x+1,y+3,14,8,'#f2b830')};R(g,21,14,2,20,K);R(g,21,20,12,2,K);R(g,21,32,12,2,K);o(14,4);o(33,14);o(33,26)},
 bit:g=>{R(g,0,0,72,40,'#8fd05a');for(let i=0;i<40;i++)R(g,i*37%72,i*23%40,1,3,'#4fae5a');disc(g,36,21,13,K);disc(g,36,21,12,'#fff');R(g,27,15,18,12,K);R(g,28,16,16,10,'#16324a');R(g,32,19,1,4,'#6ff2e0');R(g,38,19,3,4,'#6ff2e0');R(g,39,20,1,2,'#16324a');R(g,35,5,2,4,K);disc(g,36,5,2,'#e2503f')},
 tat:g=>{R(g,0,0,72,40,'#ffd9a0');for(let i=0;i<9;i++)R(g,i*8,0,4,40,'#ffcf8a');const h=(d,c)=>{disc(g,29,15,9-d,c);disc(g,43,15,9-d,c);for(let i=0;i<19-d;i++){const w=17-d-i;if(w>0)R(g,36-w,17+i,2*w+1,1,c)}};h(0,K);h(1,'#e2503f');disc(g,26,12,2,'#ffb0a0')},
 halle:g=>{R(g,0,0,72,28,'#f4e8cc');R(g,0,28,72,12,'#d29a55');R(g,0,27,72,1,K);['8','4','2'].forEach((s,i)=>{R(g,5+i*22,3,18,17,K);R(g,6+i*22,4,16,15,'#fff');gross(g,s,14+i*22,5,'#1f4a7c');R(g,8+i*22,20,12,2,'#e8803a')});disc(g,36,31,6,K);disc(g,36,31,5,'#e8803a')}};
/* ---------- Karten: teile(stand) liefert [Name, Medaille 0-4, erreichtes Karma, höchstes Karma, Hinweis] ---------- */
const kap=(a,b)=>s=>LEVEL.slice(a,b).map(([n,si,go],i)=>{const m=s.keller[a+i]||0;return[`${a+i+1}. ${n}`,m,WERT.keller[m],25,['Noch nicht geschafft','Silber: höchstens '+bl(si),'Gold: höchstens '+bl(go),'Platin: Gold im 1. Versuch','Besser geht es nicht!'][m]]});
const KARTEN=[
 {id:'seq',name:'Sequenzen',ort:'Keller, Kapitel 1',art:'Leveln',teile:kap(0,4)},
 {id:'wdh',name:'Wiederholungen',ort:'Keller, Kapitel 2',art:'Leveln',teile:kap(4,10)},
 {id:'vzw',name:'Verzweigungen',ort:'Keller, Kapitel 3',art:'Leveln',teile:kap(10,15)},
 {id:'ord',name:'Verzeichnisbaum',ort:'PC-Kabinett',art:'Übungen',ohne:true,teile:s=>PCU.map(([k,n])=>{const d=(s.pc.verzeichnisbaum||[]).includes(k);return[n,d?3:0,d?WERT.pc:0,WERT.pc,d?'Geschafft!':'Noch nicht geschafft']})},
 {id:'bit',name:'Duell mit Bit',ort:'Schulhof, im hohen Gras',art:'Duellen',ohne:true,teile:s=>[['Binärzahlen-Duell',s.robo?3:0,s.robo?WERT.bit:0,WERT.bit,s.robo?'Gewonnen!':'Lauf durchs hohe Gras und finde Bit']]},
 {id:'tat',name:'Gute Taten',ort:'Auf dem Schulgelände',art:'Taten',ohne:true,teile:s=>TATEN.map(([n,h],i)=>{const d=!!s.taten?.[i];return[n,d?3:0,d?WERT.tat:0,WERT.tat,d?'Danke für deine Hilfe!':h]})},
 {id:'halle',name:'Turnhalle',ort:'Für zwischendurch',art:'Spielen',teile:s=>Object.entries(MINI).map(([k,[n,e,g]])=>{const m=mini(k,s.rek[k]);return[n,m,WERT.mini[m],10,(s.rek[k]?`Rekord: ${s.rek[k]} ${e}. `:'')+(m<4?`${MED[m+1]}: ab ${g[m]} ${e}`:'Besser geht es nicht!')]})}];
const karte=(k,s)=>{const t=k.teile(s),da=t.filter(x=>x[1]).length;return{t,da,rest:t.reduce((a,x)=>a+x[3]-x[2],0),rand:da===t.length?Math.min(...t.map(x=>x[1])):0}};
const karma=s=>KARTEN.reduce((a,k)=>a+k.teile(s).reduce((b,x)=>b+x[2],0),0);
const stufe=p=>{let i=0;while(STUFEN[i+1]&&p>=STUFEN[i+1][0])i++;const[a,name]=STUFEN[i],n=STUFEN[i+1];return{nr:i+1,name,voll:n?(p-a)/(n[0]-a):1,naechste:n&&n[1],fehlt:n?n[0]-p:0}};
/* ---------- Speichercode: 16 Zeichen = Version, Prüfzahl, Stand ----------
   Kommen neue Inhalte dazu: eine neue Fassung in FELDER ergänzen (alte stehen lassen) und VERSION erhöhen.
   Dann gelten alte Codes weiter. In Fassung 1 sind 8 gute Taten schon als Platz vorgesehen. */
const ABC='23456789ABCDEFGHJKLMNPQRSTUVWXYZ',VERSION=1,LAENGE=16;
const FELDER={1:[...Array(15).fill(5),2,2,2,2,2,2,5,5,5,...Array(8).fill(2),3,4,3,9]};
const pruef=t=>{let h=0x811c9dc5;for(const c of 'lernpass:'+t)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return(h^h>>>10^h>>>20)&1023};
const maske=(p,bits)=>{let x=p+7919,m=0n;for(let i=0;i<bits;i+=15){x=(x*48271)%2147483647;m=m<<15n|BigInt(x>>>8&32767)}return m&((1n<<BigInt(bits))-1n)};
const text=(n,l)=>{let s='';for(let i=0;i<l;i++){s=ABC[Number(n&31n)]+s;n>>=5n}return s};
function code(s,look){const w=[...Array(15)].map((_,i)=>s.keller[i]||0).concat(PCU.map(([k])=>+(s.pc.verzeichnisbaum||[]).includes(k)),+!!s.robo,Object.keys(MINI).map(k=>mini(k,s.rek[k])),[...Array(8)].map((_,i)=>+!!s.taten?.[i]),look);
 let n=0n;FELDER[VERSION].forEach((b,i)=>n=n*BigInt(b)+BigInt(Math.min(b-1,Math.max(0,w[i]|0))));const l=LAENGE-3,p=pruef(VERSION+':'+n);return(text(BigInt(VERSION),1)+text(BigInt(p),2)+text(n^maske(p,l*5),l)).match(/.{4}/g).join('-')}
/* liefert {fehler} oder {stand,look} */
function lies(t){t=t.toUpperCase().replace(/[^A-Z0-9]/g,'');if(!t)return{fehler:'Gib zuerst deinen Code ein.'};const f=[...t].find(c=>!ABC.includes(c));if(f)return{fehler:`Das Zeichen ${f} kommt in keinem Code vor. Schau noch einmal genau hin.`};
 if(t.length!==LAENGE)return{fehler:t.length<LAENGE?`Da fehlt noch etwas: ${t.length} von ${LAENGE} Zeichen.`:`Das sind zu viele Zeichen: ${t.length} statt ${LAENGE}.`};
 const falsch={fehler:'Dieser Code stimmt nicht. Vergleiche jedes Zeichen, zum Beispiel 5 und S oder 8 und B.'},z=a=>[...a].reduce((n,c)=>n<<5n|BigInt(ABC.indexOf(c)),0n),v=Number(z(t[0])),F=FELDER[v];if(!F)return falsch;
 const p=Number(z(t.slice(1,3)));let n=z(t.slice(3))^maske(p,(LAENGE-3)*5);if(pruef(v+':'+n)!==p)return falsch;const w=[];for(let i=F.length-1;i>=0;i--){w[i]=Number(n%BigInt(F[i]));n/=BigInt(F[i])}if(n)return falsch;
 const rek={};Object.keys(MINI).forEach((k,i)=>{const m=w[21+i];if(m)rek[k]=MINI[k][2][m-1]});const pc=PCU.filter((_,i)=>w[15+i]).map(x=>x[0]);
 return{stand:{keller:w.slice(0,15),pc:pc.length?{verzeichnisbaum:pc}:{},robo:!!w[20],rek,taten:w.slice(24,32)},look:w.slice(32)}}
return{MED,WERT,STUFEN,LEVEL,MINI,KARTEN,BILD,mini,karte,karma,stufe,code,lies,LAENGE}})();
