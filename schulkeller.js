/* ================= DER SCHULKELLER =================
   Kapitel 1: Sequenzen (Troll), Kapitel 2: Wiederholungen (dreiköpfiger Hund), Kapitel 3: Verzweigungen (Gestalt)
   Neue Level: Eintrag in LEVEL ergänzen.
   Karte: # Wand, . Boden, S Start, ~ Wasser, * glühende Kohlen, V Ventil, R Regal, c Kiste, f Fass, D Tür, T Treppe, H Hebel, B Platz des Trolls
   Aufheben beim Darüberlaufen: L Taschenlampe, M Mütze, K Schlüssel, N Brille, Z Batterien, U Rucksack, J Ball, P Handy; G ist das Zielfeld
   medal: [höchste Blockzahl für Silber, für Gold]. Platin gibt es für Gold beim ersten Versuch.
   Texte bitte kurz halten: höchstens ein bis zwei Sätze je Sprechblase. */
{
const $=i=>document.getElementById(i),cv=$('cv'),X=cv.getContext('2d'),{K,mkc,rnd,LOOK,figur,L:FI,R,disc,box,word,make,blob,Px,T3}=LW;
const DV={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1]},GN={right:'Rechts',left:'Links',up:'Hoch',down:'Runter'},DN={right:'rechts',left:'links',up:'oben',down:'unten'},OPP={right:'left',left:'right',up:'down',down:'up'};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const g=(d,n=1)=>({t:'geh',d,n}),u=()=>({t:'nutz'}),mal=(n,k)=>({t:'mal',n,k}),sol=(c,k)=>({t:'solange',c,k}),wennSonst=(c,k,e)=>({t:'sonst',c,k,e});
const REIHE=['oben','Mitte','unten'],SCHLAG=[1,2,0];
/* Bedingungen: nicht|Art|Richtung */
const NW='1|wand',JW='0|wand',NG='1|gegner',JG='0|gegner';
const AZ='1|ziel',JZ='0|ziel';
/* Art der Bedingung: [Text, braucht eine Richtung] */
const FRAGE={wand:['Schüler.istWand',1],gegner:['Schüler.istGegner',1],ziel:['Schüler.istAmZiel'],aus:['Gestalt.holtAus'],da:['Gestalt.istSichtbar'],bes:['Gestalt.istBesiegt']};
/* Befehle ohne Zahl */
const EIN={nutz:'benutze',licht:'leuchte',schutz:'schützeDich',warte:'warte'};
const zz=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),raster=f=>[...Array(7)].map((_,y)=>[...Array(13)].map((_,x)=>f(x,y)).join(''));
/* ---------- Level und Geschichte ----------
   Szene: [Sprecher, Text, Teil der Erklärkarte] oder eine Funktion, die etwas vormacht
   licht: () => [Dunkelheit 0 bis 1, Lichtkreis um die Figur] */
/* zufälliger Irrgang: immer nach rechts, an der Wand nach unten */
function irrgang(mitSchatten){const G=[...Array(7)].map(()=>[...'#############']),sch=[],hor=[];let x=0,y=0;G[0][0]='S';for(const h of[[2,2,2],[3,3],[2,4],[4,2]][zz(0,3)]){const n=zz(2,3);for(let i=1;i<=n;i++){G[y][++x]='.';hor.push([x,y,i===n])}for(let i=0;i<h;i++)G[++y][x]='.'}const n=zz(2,3);for(let i=1;i<=n;i++){G[y][++x]=i===n?'G':'.';if(i<n)hor.push([x,y,false])}
 for(const[a,b,ecke]of hor)if(!ecke&&b<5&&Math.random()<.7&&[[a,b+1],[a-1,b+1],[a+1,b+1],[a,b+2]].every(([p,q])=>!G[q]||G[q][p]===undefined||G[q][p]==='#'))G[b+1][a]='.';
 if(mitSchatten){const w=hor.sort(()=>Math.random()-.5).slice(0,zz(3,4));for(const[a,b]of w)sch.push([a,b])}
 return{map:G.map(z=>z.join('')),aus:[x+1,y],schatten:sch,k:G.join()+sch.join(';')}}
const LEVEL=[
{n:'Licht an!',map:['cc..f...RRRRR','c............','.............','S.......Lc...','.............','f..........cc','ff...c.....cc'],aus:[13,3],spur:[[10,2,12,2]],medal:[2,1],licht:()=>W.hat.L?[.12,90]:[1,17],pal:['right','left'],auftrag:'Hol die Taschenlampe!',ziele:[['Taschenlampe',()=>W.hat.L]],
 szene:[['ich','Stockdunkel! Und meine Füße bewegen sich nicht mehr!'],['krause','Da unten laufen sie nur nach Plan. Ein Befehl sieht so aus:',0],['krause','Vor dem Punkt steht, wer etwas tun soll.',1],['krause','Nach dem Punkt steht, was er tun soll.',2],['krause','In der Klammer steht, wie viele Felder er geht.',3],['krause','Schau, so läuft das ab:'],()=>vor([g('right',2)]),['krause','Erst denken, dann starten: Wer es sofort schafft, bekommt Platin!']],
 tipps:['Ein einziger Block reicht. Stell nur die Zahl richtig ein.','Zähle die Bodenpunkte bis zum Blinken. Dein eigenes Feld zählt nicht mit.'],
 sieg:[['ich','Licht! Und da sind Fußspuren.']]},
{n:'Um die Regale',map:['S....R...R...','.....R...R...','RRR..R...R..M','RRR..R...R...','.....RR.RR...','.............','RRRR...RRRRRR'],aus:[13,1],spur:[[1,0,4,0],[4,1,4,5],[5,5,12,5],[12,4,12,3]],medal:[6,4],licht:()=>[W.hat.M?.15:.42,60],pal:['right','left','up','down'],auftrag:'Folge den Fußspuren!',ziele:[['Fundstück',()=>W.hat.M]],
 szene:[['krause','Für jede Ecke brauchst du einen neuen Block. Zum Beispiel:'],()=>vor([g('right',2),g('down',1)])],
 tipps:['Fahre den Weg mit dem Finger nach. Er hat drei Ecken.','Zähle für jedes gerade Stück die Felder.'],
 sieg:[['ich','Emils Mütze! Er war hier.'],['krause','Gut! Mehrere Befehle nacheinander heißen Sequenz.']]},
{n:'Die verschlossene Tür',map:['.K...RR.#....','........#..RR','........#....','....S...D....','RRR.....#....','RRR..ff.#...T','RRR..ff.#....'],medal:[9,7],licht:()=>[.36,56],pal:['right','left','up','down','nutz'],auftrag:'Hol den Schlüssel, öffne die Tür und geh zur Treppe!',ziele:[['Schlüssel',()=>W.hat.K],['Tür offen',()=>W.auf],['Treppe',()=>cell(W.h.x,W.h.y)==='T']],
 szene:[['krause','Neuer Befehl: Mit Schüler.benutze() öffnest du Türen neben dir.'],()=>vor([g('right',3),u()]),['ich','Abgeschlossen! Zuerst brauche ich den Schlüssel.'],['krause','Lauf einfach darüber, dann hebst du ihn auf.']],
 tipps:['Der Schlüssel liegt oben links. Lauf einfach auf sein Feld.','Danach gehst du zurück zur Tür. Erst direkt davor kommt Schüler.benutze().','Die Tür ist offen? Dann musst du noch bis zur Treppe gehen.'],
 sieg:[['krause','Siehst du? Auf die Reihenfolge kommt es an.'],['ich','Puh, was stinkt da unten so?']]},
{n:'Der Troll',boss:'troll',map:['........H.BBB','..........BBB','S.........BBB','..........BBB','..........BBB','....H.....BBB'],o:[1,3],aus:[6,-1],medal:[10,8],licht:()=>[W.heb.size>1?.08:.24,64],pal:['right','left','up','down','nutz'],auftrag:'Zieh beide Hebel!',ziele:[['Hebel unten',()=>W.heb.has('4,5')],['Hebel oben',()=>W.heb.has('8,0')]],
 szene:[['troll','HALT! HIER KOMMT KEINER VORBEI!'],['emil','Hilfe! Ich bin hier eingesperrt!'],['krause','Schau genau hin: Er schlägt immer gleich. Mitte, unten, oben.'],()=>trollVor(),['krause','Nach jedem deiner Blöcke schlägt er einmal. Steh dann woanders!'],['krause','Zieh beide Hebel mit Schüler.benutze(). Dann fällt der Käfig.']],
 tipps:['Sein erster Schlag trifft die Mitte. Wo stehst du nach deinem ersten Block?','Wichtig ist nur, wo du am Ende eines Blocks stehst.','Auch beim Hebelziehen schlägt er zu. Zieh den unteren, wenn er nicht nach unten schlägt.'],
 sieg:[['troll','Öh? Käfig?'],()=>emilKommt(),['emil','Danke! Eine Gestalt in einer Kutte hat Nora und Juri mitgenommen.'],['emil','Hinter meiner Zelle geht es tiefer runter. Ich hole Hilfe!'],()=>emilGeht()]},
{n:'Bretter im Wasser',kap:1,steg:1,map:['S..~~~~~~~~~~','~~...~~~~~~~~','~~~~...~~~~~~','~~~~~~...~~~~','~~~~~~~~...~~','~~~~~~~~~~N..','~~~~~~~~~~~~~'],aus:[13,5],medal:[5,3],licht:()=>[.25,64],pal:['right','left','up','down','mal'],auftrag:'Lauf über die Bretter bis zum Fundstück!',ziele:[['Fundstück',()=>W.hat.N]],
 szene:[['ich','Alles überflutet! Nur ein paar Bretter führen hinüber.'],['krause','Immer dasselbe Muster? Dann nimm eine Schleife:'],()=>vor([mal(2,[g('right',2),g('down',1)])]),['krause','Was in der Schleife steckt, wird wiederholt. Wie oft brauchst du es?']],
 tipps:['Das Muster ist immer gleich: ein Stück nach rechts, dann eins nach unten.','Zähle, wie oft das Muster bis zum Fundstück vorkommt.'],
 sieg:[['ich','Noras Brille! Sie war hier.']]},
{n:'Kein Strom',map:['ff..RR...cc..','.............','.............','S..H..H..H..H','.............','.............','cc...ff..RRR.'],aus:[13,3],medal:[5,3],licht:()=>[.9-.2*W.heb.size,26+W.heb.size*12],pal:['right','left','up','down','nutz','mal'],auftrag:'Schalte alle vier Sicherungen ein!',ziele:[1,2,3,4].map(n=>[n+'.',()=>W.heb.size>=n]),
 szene:[['ich','Hier ist der Strom ausgefallen.'],['krause','Schalte alle vier Sicherungen mit Schüler.benutze() ein. Such das Muster!']],
 tipps:['Wie viele Felder sind es immer bis zur nächsten Sicherung?','In die Schleife gehören zwei Blöcke: hingehen und einschalten.'],
 sieg:[['ich','Der Strom ist wieder da!']]},
{n:'Im Dampf',bau:()=>{const a=zz(5,11);return{map:raster((x,y)=>y<1||y>5||x>a?'#':y===3&&x===0?'S':y===3&&x===a?'V':'.'),aus:[a+1,3],k:a}},vorlage:()=>[sol('',[])],medal:[4,3],licht:()=>[.1,80],pal:['right','left','nutz','solange'],bed:[JW,NW],auftrag:'Dreh am Ende des Gangs das Ventil zu!',ziele:[['Ventil zu',()=>W.ventil]],
 szene:[['ich','Ein Rohr ist geplatzt! Vor lauter Dampf sehe ich nichts.'],['krause','Der Gang ist jedes Mal anders lang. Zählen hilft hier nicht. Stell lieber eine Frage:'],['krause','Diese Bedingung fragt: Ist rechts vom Schüler eine Wand? Die Antwort ist wahr oder falsch.','n1'],['krause','„nicht“ dreht die Antwort um. Es steht ganz vorn, weil es für die ganze Frage gilt.','n2'],['krause','„Wiederhole solange“ läuft weiter, solange die Antwort „wahr“ ist.']],
 tipps:['Du willst weitergehen, solange rechts keine Wand ist. Welche der beiden Bedingungen ist dann wahr?','In die Schleife gehört nur ein einziger Schritt nach rechts.','Das Ventil drehst du erst nach der Schleife zu, mit Schüler.benutze().'],
 sieg:[['ich','Geschafft! Der Dampf ist weg.']]},
{n:'Glühende Kohlen',bau:()=>{const a=zz(7,12),b=zz(4,6);return{map:raster((x,y)=>x>a||y>b?'#':y===0?(x?'.':'S'):y===b?(x?'.':'U'):x===a?'.':'*'),aus:[-1,b],k:a*10+b}},medal:[8,6],licht:()=>[.24,62],pal:['right','left','up','down','solange'],bed:[JW,NW],auftrag:'Lauf außen herum zum Fundstück!',ziele:[['Fundstück',()=>W.hat.U]],
 szene:[['ich','Die alte Heizung! Überall glühende Kohlen.'],['krause','Nur am Rand ist Platz. Der Raum ist jedes Mal anders groß, also lauf immer bis zur Wand.']],
 tipps:['Der Weg hat drei Teile: nach rechts, nach unten, nach links.','Jeder Teil ist eine eigene Schleife. Die Richtung in der Bedingung und die Richtung des Schritts müssen gleich sein.'],
 sieg:[['ich','Noras Rucksack! Sie muss ganz nah sein.']]},
{n:'Drei Absätze',bau:()=>{let a,b,c;do{a=zz(2,5);b=zz(2,4);c=zz(2,3)}while(a===b||b===c);const e=[a,a,a+b,a+b,a+b+c,a+b+c,a+b+c];return{map:raster((x,y)=>x>e[y]?'#':x===0&&y===0?'S':y===6&&x===e[6]?'T':'.'),k:a*100+b*10+c}},medal:[9,4],licht:()=>[.3,60],pal:['right','left','up','down','mal','solange'],bed:[JW,NW],auftrag:'Geh über alle drei Absätze zur Treppe!',ziele:[['Treppe',()=>cell(W.h.x,W.h.y)==='T']],
 szene:[['krause','Drei Absätze, jeder anders breit. Aber der Ablauf ist immer gleich.'],['krause','Eine Schleife passt auch in eine andere Schleife!']],
 tipps:['Beschreibe einen Absatz: bis zur Wand nach rechts, dann zwei Felder nach unten.','Außen steht, wie oft. Innen steht „solange“ für das Stück bis zur Wand.'],
 sieg:[['ich','Was knurrt denn da unten?']]},
{n:'Drei Köpfe',boss:'hund',bau:()=>{let k;do{k=[zz(6,9),zz(5,9),zz(5,9)]}while(k[1]>=k[0]&&k[2]>=k[1]||k[0]===k[1]&&k[1]===k[2]);return{map:raster((x,y)=>x===0&&y===0?'S':'.'),koepfe:k,k:k.join()}},aus:[13,6],medal:[10,7],licht:()=>[W.satt.size>2?.06:.22,64],pal:['right','left','up','down','nutz','mal','solange'],bed:[JW,NW,JG,NG],vorlage:()=>[sol('1|gegner|right',[g('right')]),u(),sol('1|wand|left',[g('left')])],auftrag:'Bring jedem Kopf eine Wurst!',ziele:[1,2,3].map(n=>[n+'. Kopf',()=>W.satt.size>=n]),
 szene:[['hund','WUFF! GRRR! KLÄFF!'],['nora','Hilfe! Er lässt mich nicht vorbei!'],['krause','Die Tür ist hinter dir zugefallen! Aber der Hund hat nur Hunger. Links liegen drei Würste, eine für jeden Kopf.'],['krause','Neue Frage: Schüler.istGegner(rechts) ist wahr, wenn ein Kopf direkt vor dir ist.'],['krause','Der erste Kopf geht so: hingehen, füttern, zurück zur Wand.'],()=>vor([sol('1|gegner|right',[g('right')]),u(),sol('1|wand|left',[g('left')])]),['krause','Dieser Plan steht schon da. Die nächste Wurst liegt zwei Felder tiefer. Ergänze ihn für alle drei Köpfe!']],
 tipps:['Der fertige Teil füttert einen Kopf. Was musst du tun, um zur nächsten Wurst zu kommen?','Zwei Felder nach unten, dann beginnt alles von vorn. Wie oft?','Setze alles zusammen in eine „Wiederhole … mal“-Schleife.'],
 sieg:[['hund','Wuff … zzz.'],()=>noraKommt(),['nora','Danke! Auf Wurst wäre ich nie gekommen.'],['nora','Die Gestalt hat Juri in den letzten Raum gebracht. Sei vorsichtig!']]},
{n:'Schattenwesen',kap:2,bau:()=>{const p=[2,3,4,5,6,7,8,9,10,11].sort(()=>Math.random()-.5).slice(0,zz(3,4)).sort((a,b)=>a-b);return{map:['cc..f...RR.cc','.............','.............','S...........P','.............','.............','f..RRR...c.ff'],schatten:p.map(x=>[x,3]),k:p.join()}},aus:[13,3],vorlage:()=>[sol('1|wand|right',[g('right')])],medal:[6,4],licht:()=>[.42,44],pal:['right','left','licht','solange','falls'],bed:[JW,NW,JG,NG],auftrag:'Lauf bis zur Wand. Vertreibe die Schatten!',ziele:[['Fundstück',()=>W.hat.P]],
 szene:[['ich','Was ist das? Da bewegen sich Schatten!'],['krause','Die vertragen kein Licht. Neuer Befehl: Schüler.leuchte()!'],['krause','Aber nur, wenn wirklich einer vor dir ist. Sonst ist die Batterie bald leer.'],['krause','Dafür gibt es „Falls“: Es prüft die Frage genau einmal. Nur bei „wahr“ passiert, was darin steht.'],['krause','Der Weg bis zur Wand steht schon da. Was fehlt noch?']],
 tipps:['Starte den Plan in Gedanken: Wo bleibst du stehen und warum?','Prüfe vor jedem Schritt, ob rechts ein Schatten ist. „Falls“ gehört also in die Schleife, über Schüler.geheRechts().'],
 sieg:[['ich','Juris Handy! Er hat es hier verloren.']]},
{n:'Schmaler Steg',bau:()=>{let s;do{s=[];for(let i=0;i<6;i++){if(Math.random()<.5)s.push([4+i,i]);if(i<5&&Math.random()<.5)s.push([4+i,i+1])}}while(s.length<3);return{map:raster((x,y)=>y===0&&x<3?'.':y===0&&x===3?'S':x===9&&y===6?'J':(x===3+y||x===4+y)&&x<10||(y===6&&x>9)?'.':'*'),schatten:s,k:s.join(';')}},aus:[13,6],medal:[9,7],licht:()=>[.24,60],pal:['right','left','up','down','licht','mal','falls'],bed:[JG,NG],auftrag:'Geh über den Steg zum Fundstück!',ziele:[['Fundstück',()=>W.hat.J]],
 szene:[['krause','Rechts, runter, rechts, runter. Das Muster kennst du!'],['krause','Aber die Schatten stehen jedes Mal woanders. Schau vor jedem Schritt nach!']],
 tipps:['Eine Stufe besteht aus zwei Schritten: nach rechts und nach unten. Wie viele Stufen sind es?','Vor dem Schritt nach rechts prüfst du rechts. Und vor dem Schritt nach unten?'],
 sieg:[['ich','Juris Basketball. Ich bin auf der richtigen Spur!']]},
{n:'Der Irrgang',bau:()=>irrgang(false),vorlage:()=>[sol('1|ziel|right',[wennSonst('',[],[])])],medal:[6,4],licht:()=>[.3,56],pal:['right','left','up','down','solange','falls','sonst'],bed:[JW,NW,JZ,AZ],auftrag:'Finde durch den Irrgang zum Ziel!',ziele:[['Ziel',()=>cell(W.h.x,W.h.y)==='G']],
 szene:[['ich','Ein Irrgang! Und er sieht jedes Mal anders aus.'],['krause','Du brauchst eine Regel: Wohin gehst du, wenn rechts eine Wand ist? Und wohin sonst?'],['krause','„Falls … Sonst“ hat zwei Wege. Bei „wahr“ gilt der obere, bei „falsch“ der untere.'],['krause','Neue Frage: Schüler.istAmZiel(). So weiß die Schleife, wann Schluss ist.']],
 tipps:['Fahre den Weg mit dem Finger nach. Frage dich auf jedem Feld: Ist rechts eine Wand?','Solange rechts frei ist, gehst du nach rechts. Nur an einer Wand geht es nach unten.'],
 sieg:[['krause','Stark! Eine Regel für alle Irrgänge.']]},
{n:'Drei Möglichkeiten',bau:()=>irrgang(true),medal:[8,6],licht:()=>[.4,48],pal:['right','left','up','down','licht','solange','falls','sonst'],bed:[JW,NW,JG,NG,JZ,AZ],auftrag:'Geh durch den Irrgang und vertreibe die Schatten!',ziele:[['Ziel',()=>cell(W.h.x,W.h.y)==='G']],
 szene:[['ich','Noch ein Irrgang. Und diesmal sind Schatten darin!'],['krause','Jetzt gibt es drei Möglichkeiten: Schatten, Wand oder freier Weg.'],['krause','Ein „Falls … Sonst“ passt auch in ein anderes hinein.']],
 tipps:['Deine Regel aus dem letzten Irrgang stimmt noch. Was kommt neu dazu?','Prüfe zuerst, ob rechts ein Schatten ist. Falls nicht, gilt die alte Regel.'],
 sieg:[['ich','Da vorne ist Licht. Und eine Stimme …']]},
{n:'Die Gestalt',boss:'null',map:['RRRRRR.RRRRRR','.............','.............','S............','.............','.............','cc.........ff'],aus:[13,3],medal:[8,6],licht:()=>[W.g.hp<1?.08:.34,58],pal:['licht','schutz','warte','solange','falls','sonst'],bed:['0|aus','0|da','0|bes','1|bes'],auftrag:'Reagiere richtig, bis die Gestalt aufgibt!',ziele:[1,2,3,4].map(n=>[n+'. Treffer',()=>W.g.hp<=4-n]),
 szene:[['gestalt','Niemand löst mein Rätsel. Niemand!'],['juri','Pass auf! Er macht jedes Mal etwas anderes. Schau erst hin!'],()=>zeigG('aus'),['krause','Er hebt die Arme: Er holt aus! Dann hilft Schüler.schützeDich().'],()=>zeigG('da'),['krause','Er steht nur da: Jetzt Schüler.leuchte()!'],()=>zeigG('weg'),['krause','Er ist verschwunden: Dann Schüler.warte().'],['krause','Neu: Vor dem Punkt steht jetzt Gestalt. Die Frage geht also an ihn, zum Beispiel Gestalt.holtAus().']],
 tipps:['Lege zuerst fest, wie lange der Kampf dauert: solange die Gestalt nicht besiegt ist.','In jeder Runde gibt es drei Fälle. Das kennst du aus dem letzten Level.','Achtung: Auch beim Ausholen ist er sichtbar. Welche Frage musst du deshalb zuerst stellen?'],
 sieg:[['gestalt','Halt! Genug! Endlich hat jemand mein Rätsel gelöst.'],()=>juriKommt(),['null','Ich bin Herr Null. Ich war hier früher Informatiklehrer. Alle haben mich vergessen.'],['juri','Er wollte nur nicht mehr allein sein. Kommt, wir gehen alle nach oben!']]}];
let kp=0;for(const l of LEVEL){l.v=[240,160];l.o=l.o||[1,2];l.fh=2;if(l.kap!=null)kp=l.kap;l.kap=kp}
const KAPITEL=[{kind:'emil',name:'Emil',gelernt:'Eine Sequenz ist eine Folge von Befehlen. Die Reihenfolge zählt.'},{kind:'nora',name:'Nora',gelernt:'„Wiederhole … mal“ nimmst du, wenn du die Anzahl kennst. „Wiederhole solange“ nimmst du, wenn du sie nicht kennst.'},{kind:'juri',name:'Juri',gelernt:'„Falls“ prüft eine Frage einmal. „Sonst“ gilt, wenn die Antwort falsch ist. So reagiert ein Plan auf jede Lage.'}],MED=['','Bronze','Silber','Gold','Platin'];
/* ---------- Sprites ---------- */
let ICH=figur(LOOK);const EMIL=FI(['#d8903a','#985a20'],['#e2503f','#9c2c38'],['#4a5a6a','#334050']);
const KRAUSE=FI(['#c8ccd6','#8f95a6'],['#5b7f4a','#3d5a33'],['#5a4a3a','#3f3328']);
const KISTE=make(16,20,c=>{box(c,0,0,16,20,['#d8a066','#a8703c','#6f4524']);R(c,2,6,12,1,'#5d3520');R(c,2,13,12,1,'#5d3520');R(c,7,7,2,6,'#6f4524')}),FASS=make(16,22,c=>{R(c,2,0,12,22,K);R(c,1,4,14,14,K);R(c,3,1,10,20,'#5f86a8');R(c,2,5,12,12,'#5f86a8');R(c,4,2,3,18,'#94b8d4');R(c,2,6,12,2,'#3d5a78');R(c,2,15,12,2,'#3d5a78')});
const IC={L:make(16,16,c=>{R(c,2,6,9,6,K);R(c,3,7,7,4,'#e2503f');R(c,3,7,7,1,'#ff8a78');R(c,10,4,4,10,K);R(c,11,5,2,8,'#fff3b0')}),
 M:make(16,16,c=>{blob(c,[[8,8,5]],['#8ab4ff','#4a7ee0','#2f55a4',K]);R(c,2,9,12,4,K);R(c,3,10,10,2,'#fff')}),
 K:make(16,16,c=>{disc(c,5,7,4,K);disc(c,5,7,3,'#ffcf4a');disc(c,5,7,1,K);R(c,8,6,7,4,K);R(c,8,7,6,1,'#ffcf4a');R(c,11,9,3,4,K);R(c,12,8,1,3,'#ffcf4a')})};
const HEBEL=[0,1].map(a=>make(16,16,c=>{box(c,3,9,10,6,['#aeb9d2','#7f89a8','#4d5478']);for(let i=0;i<7;i++){const x=a?11-i*.6:4+i*.6;R(c,x|0,2+i,3,2,K);R(c,(x|0)+1,2+i,1,2,'#d8dfee')}const x=a?11:3;R(c,x-1,0,5,5,K);R(c,x,1,3,3,a?'#4fc46a':'#e2503f')}));
const REGAL=[0,1].map(k=>make(16,18,c=>{box(c,0,0,16,18,['#b98a5c','#8a6040','#5d3f2b']);for(const y of[3,10]){R(c,2,y,12,5,'#33241c');let x=2;for(let i=0;x<12;i++){const w=2+rnd(i,y,k)*3|0,h=3+rnd(i,y,k+2)*2|0;R(c,x,y+5-h,Math.min(w,14-x),h,['#c05a4a','#4a7ea8','#d0a860','#6f9a6a','#a8a0b8'][rnd(i,y,k+4)*5|0]);x+=w+(rnd(i,k,y)>.8?2:0)}}}));
const troll=m=>{const p=new Px(92,82),c=p.g,S=['#b7cf94','#8aa870','#5b7650'],O=['#86a8d8','#5878ac','#3a5480'],x=48,t=m==='zu'?4:0;
 p.l(x-10,62,x-12,71,6,S).l(x+10,62,x+12,71,6,S).e(x-14,75,9,4,S).e(x+14,75,9,4,S);
 p.l(x+18,44+t,x+24,60+t,5,S).e(x+24,62+t,5,5,S);
 blob(c,[[x,50+t,17],[x-9,54+t,14],[x+9,54+t,14]],[...S,K]);p.e(x,58+t,19,12,O);R(c,x-13,40+t,3,12,O[1]);R(c,x+10,40+t,3,12,O[1]);R(c,x-6,54+t,12,9,K);R(c,x-5,55+t,10,7,O[0]);disc(c,x-12,50+t,1,'#ffcf4a');disc(c,x+11,50+t,1,'#ffcf4a');
 p.l(x-14,24+t,x-24,19+t,3,S).l(x+14,24+t,x+24,19+t,3,S).e(x,24+t,17,14,S);
 p.l(x-13,38+t,x+13,38+t,3,['#ff9a78','#e2603f','#a8382d']).l(x+10,40+t,x+14,50+t,2,['#ff9a78','#e2603f','#a8382d']);
 for(const d of[-7,7]){R(c,x+d-3,18+t,6,7,K);R(c,x+d-2,19+t,4,5,'#fff8d8');R(c,x+d-2+(m==='zu'?1:0),21+t,2,3,K);R(c,x+d-4,m==='zu'?14+t:16+t,8,2,'#3d5238')}
 p.e(x-1,27+t,6,5,['#cfe0ae','#9dbb80','#6f8c60']);R(c,x-9,34+t,18,2,K);R(c,x-7,32+t,3,3,'#fff8d8');R(c,x+5,32+t,2,3,'#fff8d8');
 p.e(x+2,10+t,8,5,['#ffe680','#f2b830','#bd8020']);R(c,x-10,12+t,14,2,K);
 const W2=['#b87a48','#8a5430','#5d3520'];
 if(m==='hoch')p.l(x-16,42,x-26,26,5,S).l(x-28,22,x-34,6,3,W2).e(x-35,8,6,7,W2).e(x-27,24,5,5,S);else if(m==='hau')p.l(x-16,44,x-28,56,5,S).l(x-30,57,x-40,62,3,W2).e(x-40,63,6,7,W2).e(x-29,57,5,5,S);else p.l(x-17,44+t,x-23,60+t,5,S).e(x-23,62+t,5,5,S).l(x-24,60+t,x-28,74,3,W2);
 return p.c};
const TR={ruhig:troll('ruhig'),hoch:troll('hoch'),hau:troll('hau'),zu:troll('zu')};
const KAEFIG=make(60,72,c=>{R(c,28,0,4,8,K);R(c,29,0,2,8,'#aeb9d2');for(const x of[0,11,22,34,45,55]){R(c,x,8,5,62,K);R(c,x+1,9,3,60,'#7f89a8');R(c,x+1,9,1,60,'#d8dfee')}for(const y of[6,64]){R(c,0,y,60,7,K);R(c,1,y+1,58,5,'#7f89a8');R(c,1,y+1,58,1,'#d8dfee')}});
IC.N=make(16,16,c=>{for(const x of[4,11]){disc(c,x,8,4,K);disc(c,x,8,3,'#e8628c');disc(c,x,8,2,'#d8f4ff')}R(c,6,7,4,2,K)});
const VENTIL=[0,1].map(z=>make(16,18,c=>{R(c,6,9,4,9,K);R(c,7,9,2,8,'#7f89a8');disc(c,8,7,6,K);disc(c,8,7,5,z?'#4fc46a':'#e2503f');disc(c,8,7,3,K);R(c,3,6,11,2,z?'#4fc46a':'#e2503f');R(c,7,2,2,11,z?'#4fc46a':'#e2503f');R(c,7,6,2,2,'#fff')})),WURST=make(16,16,c=>{for(let i=0;i<9;i++)disc(c,4+i,9-Math.round(Math.sin(i/8*3)*-2),3,K);for(let i=0;i<9;i++)disc(c,4+i,9-Math.round(Math.sin(i/8*3)*-2),2,'#d8603a');for(let i=1;i<8;i+=2)R(c,4+i,8-Math.round(Math.sin(i/8*3)*-2),1,2,'#ffb08a')});
IC.U=make(16,16,c=>{blob(c,[[8,8,5],[6,10,4],[10,10,4]],['#c79af0','#9058c8','#5f3690',K]);R(c,5,9,6,4,K);R(c,6,10,4,2,'#ffcf4a')});
const NORA=FI(['#3a3340','#231e2b'],['#a068dc','#6c40a4'],['#4a5f9e','#33437a'],{frisur:'lang'});
/* Der Hund: ein Körper, drei Hälse, drei Köpfe an wechselnden Stellen */
const FELL=['#d29a62','#a06a3c','#6b4224'],HB=['#4a86ec','#f2b830','#e2503f'];
function hundBild(){const p=new Px(240,160),[ox,oy]=L.o,c=p.g,px=x=>(x+ox)*16,py=y=>(y+oy)*16,alle=W.satt.size>2,u=alle?10:0,cx=px(11)+2,cy=py(3)-2+u;
 p.l(cx+20,cy-16,cx+28,cy-30+u,3,FELL).l(cx-8,cy+28,cx-10,py(5)+12,5,FELL).l(cx+12,cy+28,cx+12,py(5)+12,5,FELL);
 blob(c,[[cx,cy-14,20],[cx+3,cy+6,23],[cx-2,cy+20,19]],[...FELL,K]);p.e(cx-12,py(5)+12,8,4,FELL).e(cx+12,py(5)+12,8,4,FELL);
 W.k.forEach((k,i)=>{const s=W.satt.has(i),hx=px(k)+13,hy=py(i*2)+4+(s?4:0);p.l(cx-10,cy-14+i*15,hx+12,hy+5,8,FELL);p.l(hx+10,hy-4,hx+13,hy+13,2,T3([HB[i],HB[i]]));
  p.e(hx,hy,13,11,FELL).e(hx-9,hy+4,8,6,['#f6dcb8','#e2bc8c','#b98a5c']);p.e(hx-15,hy+1,3,2,['#5a4a5a','#2a2230',K]);p.l(hx+5,hy-9,hx+11,hy+3,3,['#8a5a34','#6b4224','#4a2c18']);
  if(s){R(c,hx-7,hy-3,5,2,K);R(c,hx-13,hy+9,4,4,K);R(c,hx-12,hy+9,3,3,'#f08a9a')}else{R(c,hx-7,hy-6,5,6,K);R(c,hx-6,hy-5,3,4,'#fff8d8');R(c,hx-6,hy-4,2,2,K);R(c,hx-8,hy-8,6,2,'#4a2c18');R(c,hx-14,hy+7,11,2,K);R(c,hx-13,hy+8,2,3,'#fff');R(c,hx-7,hy+8,2,3,'#fff')}});return p.c}
IC.J=make(16,16,c=>{disc(c,8,8,6,K);disc(c,8,8,5,'#e8803a');disc(c,6,6,2,'#ffb070');R(c,8,3,1,11,K);R(c,3,8,11,1,K)});
IC.P=make(16,16,c=>{R(c,4,1,8,14,K);R(c,5,2,6,12,'#4a5a78');R(c,6,3,4,8,'#7fe0f0');R(c,7,12,2,1,'#fff')});
const JURI=FI(['#2f2a3a','#1c1824'],['#4fae5a','#2f7a3c'],['#4a5a6a','#334050']);
const SCHATTEN=[0,1].map(f=>make(18,20,c=>{blob(c,[[9,8,6],[5,13,4],[13,13,4],[9,13,5]],['#6a52b8','#3c2c78','#221848','#a890f0']);for(const x of[2,7,12])R(c,x+f,17,3,2,'#221848');for(const x of[6,11]){R(c,x-1,6,3,4,'#fff');R(c,x-1+f,7,2,2,K)}R(c,7,12,5,1,'#fff')}));
/* Die Gestalt: hohe Kutte, kahler Kopf, runde Brille */
const gestalt=z=>{const p=new Px(52,72),c=p.g,KU=['#7a5a8a','#4f3860','#2f2040'],H=['#ffe6cc','#eac6a2','#b98c68'],f=z==='frei';
 p.q([[17,30],[35,30],[44,68],[38,64],[32,69],[26,65],[20,69],[14,64],[8,68]],KU);
 if(z==='aus')p.l(17,34,6,14,4,KU).l(35,34,46,14,4,KU).e(6,11,3,3,H).e(46,11,3,3,H);else p.l(17,35,14,50,4,KU).l(35,35,38,50,4,KU).e(15,53,3,3,H).e(37,53,3,3,H);
 p.e(26,30,12,6,KU);p.e(26,18,11,12,H);R(c,21,8,5,2,'#fff8f0');for(const x of[21,31]){disc(c,x,19,4,K);disc(c,x,19,3,z==='aus'?'#e0a0ff':'#d8f0f8');R(c,x,19,1,2,K)}R(c,25,18,3,1,K);
 if(f){R(c,22,26,9,1,K);R(c,21,25,1,1,K);R(c,31,25,1,1,K)}else{R(c,22,26,9,1,K);R(c,17,13,6,1,'#7a5a48');R(c,29,13,6,1,'#7a5a48')}
 word(c,'0',24,50,'#d8c050');return p.c};
const GS={aus:gestalt('aus'),da:gestalt('da'),frei:gestalt('frei')},DECKEL=make(20,24,c=>{disc(c,10,12,9,K);disc(c,10,12,8,'#8a94a8');disc(c,9,11,6,'#b0bacc');disc(c,10,12,4,'#8a94a8');R(c,8,10,4,4,K);R(c,9,11,2,2,'#d8dfee')});
/* ---------- Zustand ---------- */
let W,L,MAP={},cur=0,plan=[],ids=1,bg,tok=0,lauf=false,szene=false,tp=0,fx=[],shake=0,erreicht=0,schritt=null,ziel=null,hund=null,dk=1,rr=20;const plaene=[],versuche=[],best=[];
const hoch=l=>l.reduce((s,b)=>s+1+hoch(b.k||[])+hoch(b.e||[]),0);
const cell=(x,y)=>x===-1&&y===W.s.y&&!W.zu?'E':MAP.aus&&x===MAP.aus[0]&&y===MAP.aus[1]?(W.offen?'A':'#'):(MAP.map[y]||'')[x]||'#';
const kopf=(x,y)=>L.boss==='hund'&&y>=0&&y<6&&y%2===0&&W.k[y/2]===x;
const koerper=(x,y)=>L.boss==='hund'&&y>=0&&y<6&&(x>=10||(y%2===0&&x>=W.k[y/2]));
const fest=(x,y)=>{const c=cell(x,y);return'#RBcf~*EA'.includes(c)||(c==='D'&&!W.auf)||koerper(x,y)||!!schatten(x,y)};
const schatten=(x,y)=>W.sch.find(s=>!s.weg&&s.x===x&&s.y===y),mauer=(x,y)=>{const c=cell(x,y);return'#RBcfEA'.includes(c)||(c==='D'&&!W.auf)};
/* Räume mit „bau“ sehen bei jedem Start anders aus */
function wuerfle(){if(!L.bau){MAP={map:L.map,aus:L.aus};return}let n,i=0;do n=L.bau();while(n.k===MAP.k&&i++<50);MAP={aus:L.aus,...n}}
function zurueck(){let s={x:0,y:0};MAP.map.forEach((r,y)=>{const x=r.indexOf('S');if(x>=0)s={x,y}});W={s,zu:true,sch:(MAP.schatten||[]).map(([x,y])=>({x,y})),blitz:0,deckel:0,g:L.boss==='null'?{z:'da',hp:4,x:8,n:0}:null,juri:L.boss==='null'?{x:11,y:4,d:'left'}:null,h:{...s,d:'right'},hat:{},auf:false,heb:new Set(),satt:new Set(),k:MAP.koepfe||[],wurst:L.boss==='hund',wg:new Set([0]),ventil:false,runde:0,tr:'ruhig',ty:0,welle:null,kf:-80,emil:L.boss==='troll'?{x:6,y:-1,d:'down'}:null,nora:L.boss==='hund'?{x:12,y:6,d:'left'}:null};fx=[];$('ruf').textContent='';bg=kulisse();hund=L.boss==='hund'?hundBild():null;ziele();trollPlan()}
const oeffne=()=>{if(!MAP.aus||W.offen)return;W.offen=true;bg=kulisse();shake=120;funken(MAP.aus[0],MAP.aus[1],['#fff','#d8dfee'],8)};
/* ---------- Kulisse: alter Schulkeller mit Fliesen und Rohren ---------- */
function kulisse(){const[w,h]=L.v,[ox,oy]=L.o;return make(w,h,c=>{const innen=(x,y)=>cell(x,y)!=='#',face=(x,y)=>{if(innen(x,y))return 0;for(let i=1;i<=L.fh;i++)if(innen(x,y+i))return i;return 0};
 for(let ty=0;ty<h/16;ty++)for(let tx=0;tx<w/16;tx++){const x=tx-ox,y=ty-oy,a=tx*16,b=ty*16,f=face(x,y);
  if(cell(x,y)==='~'){R(c,a,b,16,16,'#2f6f8a');R(c,a,b,16,16,(x+y)&1?'#2b6680':'#2f6f8a');if(!innen(x,y-1)){R(c,a,b,16,5,'#1c4458')}}
  else if(cell(x,y)==='*'){R(c,a,b,16,16,'#3a1a1c');for(let i=0;i<9;i++){const u=rnd(x,y,i)*12|0,v=rnd(x,y,i+20)*12|0;disc(c,a+3+u*.8|0,b+3+v*.8|0,3,['#5a2420','#8a2f1e','#c8481e'][i%3]);R(c,a+2+(u*.8|0),b+2+(v*.8|0),2,1,'#ff8a3a')}if(!innen(x-1,y)||cell(x-1,y)!=='*')R(c,a,b,2,16,'#22161c');if(cell(x+1,y)!=='*')R(c,a+14,b,2,16,'#22161c');if(cell(x,y-1)!=='*')R(c,a,b,16,2,'#22161c');if(cell(x,y+1)!=='*')R(c,a,b+14,16,2,'#22161c')}
  else if(L.steg&&innen(x,y)&&x>=0&&x<13){R(c,a,b,16,16,'#1c4458');for(let i=0;i<4;i++){R(c,a,b+i*4,16,3,rnd(x,y*4+i)>.5?'#b8834e':'#a8743f');R(c,a,b+i*4,16,1,'#d8a56c');R(c,a+(rnd(x,y,i)*12|0),b+i*4+1,2,1,'#7a5028')}}
  else if(innen(x,y)){R(c,a,b,16,16,(x+y)&1?'#b8b4a8':'#aba79b');R(c,a,b,16,1,'#8b877d');R(c,a,b,1,16,'#8b877d');R(c,a+1,b+1,15,1,'#cfcbbf');for(let i=0;i<4;i++)R(c,a+2+(rnd(x,y,i)*12|0),b+3+(rnd(x,y,i+9)*11|0),2,1,'#96928a');if(rnd(x,y,5)>.7){R(c,a+5,b+6,4,1,'#8b877d');R(c,a+8,b+7,1,4,'#8b877d')}if(!innen(x,y-1))R(c,a,b,16,3,'#0004')}
  else if(f){const unten=f===1;if(unten){R(c,a,b,16,16,'#7fb09c');for(let i=0;i<16;i+=8)for(let j=0;j<16;j+=8){R(c,a+i,b+j,7,7,rnd(tx*2+i,ty*2+j)>.85?'#6a9a88':'#8fc0ab');R(c,a+i,b+j,7,1,'#b4dcc8')}R(c,a,b+14,16,2,'#4a7466');if(L.fh===1){R(c,a,b,16,4,'#e8dfc4');R(c,a,b+4,16,1,'#4a7466')}}
   else{R(c,a,b,16,16,'#e2d8ba');R(c,a,b,16,2,'#f6efd8');R(c,a,b+14,16,2,'#4a7466');if(rnd(tx,3)>.55){R(c,a+4,b+5,7,5,'#c4b48c');for(let i=0;i<2;i++)R(c,a+4,b+7+i*2-1,7,1,'#a8805c')}}}
  else{R(c,a,b,16,16,'#2b3743');if(rnd(tx,ty)>.5){R(c,a+(rnd(tx,ty,2)*8|0),b+5,6,3,'#23303a');R(c,a+(rnd(tx,ty,2)*8|0),b+4,6,1,'#394855')}if(innen(x,y-1)){R(c,a,b,16,3,'#6a9a88');R(c,a,b+3,16,1,'#4a7466')}if(innen(x-1,y))R(c,a,b,3,16,'#55857a');if(innen(x+1,y))R(c,a+13,b,3,16,'#55857a')}}
 /* Rohre */const rohr=(y,k)=>{R(c,0,y,w,6,K);R(c,0,y+1,w,4,k[1]);R(c,0,y+1,w,1,k[0]);R(c,0,y+4,w,1,k[2]);for(let x=14;x<w;x+=46){R(c,x,y-1,6,8,K);R(c,x+1,y,4,6,k[0])}};rohr(6,['#f0b080','#c87848','#8a4a2c']);if(h>100)rohr(h-10,['#a8c0d8','#6f8cac','#4a6078']);
 if(L.spur)for(const[x0,y0,x1,y1]of L.spur){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0)),q=x0===x1;for(let i=0;i<=n;i++){const a=(x0+Math.sign(x1-x0)*i+ox)*16,b=(y0+Math.sign(y1-y0)*i+oy)*16;for(const[p,z]of[[3,5],[10,10]])q?R(c,a+z-1,b+p,3,4,'#6f5f48'):R(c,a+p,b+z,4,3,'#6f5f48')}}
 if(L.boss==='troll'){[['O','#2f68cc'],['M','#8a5a16'],['U','#8c2f6a']].forEach(([t,f],i)=>{const a=ox*16,b=(oy+i*2)*16+8;R(c,a-14,b+2,12,12,K);R(c,a-13,b+3,10,10,f);word(c,t,a-10,b+6,'#fff');c.globalAlpha=.16;R(c,a,b-8,160,32,f);c.globalAlpha=1});
  /* Kammer von Emil */const a=(6+ox)*16,q=oy*16;R(c,a-3,q-29,22,29,K);R(c,a-2,q-28,20,28,'#33485a');R(c,a-2,q-28,20,3,'#22323f')}
 for(const[x,y]of lampen()){R(c,x-4,y-4,8,3,K);R(c,x-3,y-1,6,5,K);R(c,x-2,y,4,3,'#ffe9a0')}})}
const lampen=()=>[[],[[56,20],[120,20],[200,20]],[[72,20],[190,20]],[[48,36],[160,36]],[[60,20],[180,20]],[],[],[[40,20]],[[24,20]],[[40,20],[120,20]]][cur]||[];
/* ---------- Zeichnen ---------- */
const sh=mkc(240,160),sg=sh.getContext('2d');
function bild(t,dt){const[ox,oy]=L.o,H=W.h,px=x=>Math.round((x+ox)*16),py=y=>Math.round((y+oy)*16);X.imageSmoothingEnabled=false;X.setTransform(1,0,0,1,0,0);if(shake>0&&!calm)X.translate((t/40|0)%2?2:-2,0);X.drawImage(bg,0,0);
 const Y=[],sch=(a,b)=>R(X,a+3,b+13,10,3,'#0004'),fertigW=L.boss==='hund'&&W.satt.size>2;
 MAP.map.forEach((r,y)=>[...r].forEach((c,x)=>{const a=px(x),b=py(y),z=b+16;
  if(c==='*'){const q=(t/300+x*3.7+y*5.1)%6;disc(X,a+5+(x*7+y*3)%6,b+6+(x*5+y)%5,2+(q<2?1:0),q<3?'#ffb03a':'#ff7a2a');if(q>4.4)R(X,a+(x*5)%12,b+8-(q-4.4)*9|0,2,2,'#ffe08a')}
  else if(c==='G'){const q=(t/500|0)%2;R(X,a+1,b+1,14,14,'#2f7a4a');R(X,a+2,b+2,12,12,'#58c47a');R(X,a+4-q,b+4-q,8+2*q,8+2*q,'#2f7a4a');R(X,a+6,b+6,4,4,'#fff')}
  else if(c==='V')Y.push([z-3,()=>{X.drawImage(VENTIL[W.ventil?1:0],a,b-4)}]);
  else if(c==='~'){const o=(t/240+x*5.3+y*3|0)%22;if(o<11)R(X,a+2+o%5,b+5,7,1,'#6fb0c8');if(o>9)R(X,a+7-o%4,b+11,6,1,'#6fb0c8')}
  else if(c==='R')Y.push([z,()=>X.drawImage(REGAL[(x+y)&1],a,b-2)]);
  else if(c==='c')Y.push([z,()=>X.drawImage(KISTE,a,b-4)]);else if(c==='f')Y.push([z,()=>X.drawImage(FASS,a,b-6)]);
  else if(IC[c]&&!W.hat[c])Y.push([z-3,()=>{const q=calm?0:Math.sin(t/300)*2|0;sch(a,b);X.drawImage(IC[c],a,b-1-q);if((t/220|0)%4===0){R(X,a+12,b-q,1,3,'#fff');R(X,a+11,b+1-q,3,1,'#fff')}}]);
  else if(c==='H')Y.push([z-3,()=>X.drawImage(HEBEL[W.heb.has(x+','+y)?1:0],a,b-1)]);
  else if(c==='D')Y.push([z,()=>{if(W.auf){R(X,a,b-14,5,30,K);R(X,a+1,b-13,3,28,'#8a93a8')}else{R(X,a,b-14,16,30,K);R(X,a+1,b-13,14,28,'#6f7c96');R(X,a+1,b-13,3,28,'#9aa6be');R(X,a+3,b-9,10,8,'#55617a');R(X,a+3,b+3,10,8,'#55617a');R(X,a+10,b-1,4,5,K);R(X,a+11,b,2,3,'#ffcf4a')}}]);
  else if(c==='T')Y.push([b,()=>{R(X,a,b,16,16,K);for(let i=0;i<4;i++)R(X,a+1+i,b+1+i*4,14-i,3,['#b8b4a8','#8b877d','#625f58','#3d3b38'][i])}])}));
 /* Ausgang: Eisentür, die erst nach dem Auftrag aufgeht */
 if(MAP.aus&&L.boss!=='troll'&&!W.offen){const a=px(MAP.aus[0]),b=py(MAP.aus[1]);Y.push([b+16,()=>{R(X,a,b-12,16,28,K);R(X,a+1,b-11,14,26,'#8a4a34');R(X,a+1,b-11,3,26,'#b8684a');R(X,a+3,b-7,10,7,'#6b3626');R(X,a+3,b+4,10,7,'#6b3626');R(X,a+7,b-1,3,4,'#ffcf4a')}])}
 /* Eingang: Eisentür, die hinter der Figur zufällt */
 if(W.zu){const a=px(-1),b=py(W.s.y);Y.push([b+15.5,()=>{R(X,a,b-12,16,28,K);R(X,a+1,b-11,14,26,'#6f7c96');R(X,a+1,b-11,3,26,'#9aa6be');R(X,a+3,b-7,10,7,'#55617a');R(X,a+3,b+4,10,7,'#55617a');R(X,a+11,b-1,2,4,'#ffcf4a')}])}
 for(const s of W.sch)if(!s.weg){const a=px(s.x),b=py(s.y);Y.push([b+16,()=>{R(X,a+3,b+13,10,3,'#0005');X.drawImage(SCHATTEN[calm?0:(t/300+s.x|0)&1],a-1,b-5-((t/500+s.x|0)&1))}])}
 if(W.g){const G=W.g,a=px(G.x)-18,b=py(3)-50+(calm?0:Math.sin(t/500)*3|0);if(G.z!=='weg')Y.push([py(3)+16,()=>{R(X,a+12,py(3)+12,28,4,'#0005');X.drawImage(GS[G.hp<1?'frei':G.z],a,b);if(G.z==='aus'){const q=4+((t/120|0)%3);disc(X,a+26,b+2,q+2,'#5a2a9a');disc(X,a+26,b+2,q,'#c890ff')}}]);else for(let i=0;i<5;i++){const q=(t/300+i*1.3)%5;disc(X,a+14+i*6,b+60-q*8|0,4-q*.7|0,'#8a78a8')}if(W.ball!=null)Y.push([999,()=>{const e=W.ball,x=px(G.x)+(px(W.h.x)+12-px(G.x))*e|0;disc(X,x,py(3)+2,7,'#5a2a9a');disc(X,x,py(3)+2,5,'#c890ff');disc(X,x-1,py(3)+1,2,'#fff')}])}
 if(L.boss==='troll'){const k=py(5)+2;if(W.welle!==null)Y.push([0,()=>{const r=W.wr,b=py(r*2),a=px(W.welle);X.globalAlpha=.4;R(X,px(0),b,160,32,'#ffef9a');X.globalAlpha=1;for(let i=0;i<4;i++)disc(X,a+8+i*6,b+20-i%2*9,8-i,i&1?'#fff':'#d8d0bc')}]);
  Y.push([k-10,()=>{R(X,px(10)+2,k-8,46,6,'#0004');X.drawImage(TR[W.tr],px(10)-24,k-82+W.ty)}]);
  Y.push([k,()=>{const y=k-72+W.kf;X.drawImage(KAEFIG,px(10)-6,y);if(W.kf<0){R(X,px(10)+22,0,4,Math.max(0,y+2),K);R(X,px(10)+23,0,2,Math.max(0,y+2),'#aeb9d2')}}])}
 if(hund){Y.push([1,()=>X.drawImage(hund,0,!calm&&!fertigW&&(t/420|0)%2?1:0)]);if(fertigW&&!calm)for(let i=0;i<3;i++){const q=(t/500+i)%3;Y.push([999,()=>word(X,'Z',px(W.k[i])+20+q*4|0,py(i*2)-10-q*4|0,'#fff')])}}
 if(L.boss==='hund'){for(let i=0;i<3;i++){const a=px(0),b=py(i*2);if(!W.wg.has(i))Y.push([b+3,()=>{sch(a,b);X.drawImage(WURST,a,b)}]);if(!W.satt.has(i))Y.push([998,()=>{const u=px(W.k[i])+25,v=py(i*2)-7-((t/400+i|0)%2);disc(X,u+8,v+8,9,K);disc(X,u+8,v+8,8,'#fff');X.drawImage(WURST,u,v)}])}if(W.wurst&&!H.weg)Y.push([999,()=>X.drawImage(WURST,px(H.x)+1,py(H.y)-20)])}
 const fig=(f,o)=>{const a=px(o.x),b=py(o.y),s=o.sink|0;Y.push([b+16.5,()=>{if(!s)sch(a,b);const q=f[o.d][o.mv?(t/100|0)%4:0];if(s<21)X.drawImage(q,0,0,16,21-s,a+(o.lx||0),b-6+s,16,21-s)}])};if(W.emil)fig(EMIL,W.emil);if(W.nora)fig(NORA,W.nora);if(W.juri)fig(JURI,W.juri);if(W.deckel>0)Y.push([998,()=>X.drawImage(DECKEL,px(H.x)+9,py(H.y)-8)]);if(!H.weg)fig(ICH,H);
 Y.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 if(L.boss==='troll'&&!W.offen){for(let i=0;i<5;i++){R(X,px(6)-2+i*4,py(0)-28,2,28,K);R(X,px(6)-2+i*4,py(0)-28,1,28,'#7f89a8')}}
 /* Licht: gleitet weich zum neuen Wert, sobald sich etwas ändert */
 const[zd,zr]=L.licht(),f=Math.min(1,dt/260);dk+=(zd-dk)*f;rr+=(zr-rr)*f;
 sg.globalCompositeOperation='source-over';sg.clearRect(0,0,240,160);sg.fillStyle=`rgba(6,10,22,${dk})`;sg.fillRect(0,0,240,160);sg.globalCompositeOperation='destination-out';const li=(x,y,r)=>{for(const q of[r,r*.75|0,r*.5|0])if(q>0)disc(sg,x,y,q,'rgba(0,0,0,.42)')};
 W.blitz=Math.max(0,W.blitz-dt/500);if(!H.weg)li(px(H.x)+8,py(H.y)+4,rr+W.blitz*34|0);if(W.g&&W.g.z!=='weg')li(px(W.g.x)+8,py(3)-14,40);if(W.juri)li(px(W.juri.x)+8,py(W.juri.y)+2,22);if(cur===12||cur===13)MAP.map.forEach((z,y)=>{const x=z.indexOf('G');if(x>=0)li(px(x)+8,py(y)+8,22)});for(const s of W.sch)if(!s.weg)li(px(s.x)+8,py(s.y)+6,11);if(cur===2&&!W.hat.K)li(px(1)+8,py(0)+8,26);if(cur===5)for(const h of W.heb){const[x,y]=h.split(',').map(Number);li(px(x)+8,py(y)+4,40)}for(const[x,y]of lampen())li(x,y+8,48+((t/900+x|0)%7===0?-4:0));if(W.offen&&MAP.aus)li(px(MAP.aus[0])+8,py(MAP.aus[1])+6,24);X.drawImage(sh,0,0);
 /* im Dunkeln: Bodenpunkte zum Zählen und das Blinken der Lampe */
 if(cur===0&&!W.hat.L){for(let x=1;x<8;x++)if(Math.abs(x-H.x)>.6)R(X,px(x)+7,py(3)+9,2,2,'#8fa3c0');if((t/450|0)%2){const a=px(8),b=py(3);R(X,a+7,b+4,2,8,'#fff3b0');R(X,a+4,b+7,8,2,'#fff3b0');R(X,a+7,b+7,2,2,'#fff')}}
 /* Dampf: verdeckt alles außer der nächsten Umgebung, bis das Ventil zu ist */
 if(cur===6){dampf+=((W.ventil?0:1)-dampf)*Math.min(1,dt/500);if(dampf>.02){sg.globalCompositeOperation='source-over';sg.clearRect(0,0,240,160);sg.fillStyle='#b9c6cd';sg.fillRect(0,0,240,160);for(let i=0;i<34;i++){const q=calm?0:t/60,x=(i*47+q*(i%3+1)*.35)%280-20,y=(i*29)%170+(calm?0:Math.sin(t/900+i)*6)|0;disc(sg,x|0,y,13+i%4*4,['#d3dde2','#c5d1d8','#aebcc4'][i%3])}sg.globalCompositeOperation='destination-out';for(const q of[33,27,21])disc(sg,px(H.x)+8,py(H.y)+4,q,'rgba(0,0,0,.6)');X.globalAlpha=Math.min(1,dampf);X.drawImage(sh,0,0);X.globalAlpha=1}}
 for(const p of fx)R(X,p.x|0,p.y|0,2,2,p.c)}
let dampf=1,last=0;function loop(t){const dt=Math.min(50,t-last);last=t;shake-=dt;for(const p of fx){p.x+=p.vx*dt/16;p.y+=p.vy*dt/16;p.vy+=.12*dt/16;p.l-=dt}fx=fx.filter(p=>p.l>0);bild(t,dt);requestAnimationFrame(loop)}
const funken=(x,y,cs,n=16)=>{const a=(x+L.o[0])*16+8,b=(y+L.o[1])*16+4;for(let i=0;i<n;i++)fx.push({x:a,y:b,vx:(Math.random()-.5)*3,vy:-Math.random()*2.6,c:cs[i%cs.length],l:400+Math.random()*300})};
/* ---------- Dialog ---------- */
LW.GL.Z='1111100010001000100011111';
const NAME={ich:'Du',krause:'Krause (Funk)',emil:'Emil',nora:'Nora',troll:'Troll',hund:'Hund',juri:'Juri',gestalt:'Gestalt',null:'Herr Null'};let wart=null;
function sag(w,s){const c=$('wer').getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,16,16);if(w==='troll')c.drawImage(TR.ruhig,24,4,46,46,0,0,16,16);else if(w==='gestalt'||w==='null')c.drawImage(GS[w==='null'?'frei':'da'],12,2,28,28,0,0,16,16);else if(w==='hund')c.drawImage(hund,(W.k[1]+L.o[0])*16-6,(2+L.o[1])*16-10,32,32,0,0,16,16);else c.drawImage({ich:ICH,emil:EMIL,nora:NORA,juri:JURI,krause:KRAUSE}[w].down[0],0,0,16,16,0,1,16,16);
 $('wer').setAttribute('aria-label',NAME[w]);$('txt').innerHTML='<b></b> <span></span>';$('txt').firstChild.textContent=NAME[w]+':';$('txt').lastChild.textContent=s}
class Ende extends Error{}
class Halt extends Error{}
class Genug extends Error{}
const klick=()=>new Promise((ok,no)=>{wart={ok,no}});
const karte=p=>{const n=typeof p==='string';$('karte').hidden=p==null||n;$('karte').dataset.p=p||0;$('karte2').hidden=!n;$('karte2').dataset.p=p||''};
async function spiele(z,uebersprung){const k=tok;szene=true;ui();for(const s of z){if(typeof s==='function'){karte();$('wei').hidden=true;$('ueb').hidden=!uebersprung;await s();if(k!==tok)throw new Ende}
  else{sag(s[0],s[1]);karte(s[2]);$('wei').hidden=false;$('ueb').hidden=!uebersprung;$('wei').focus({preventScroll:true});await klick();if(k!==tok)throw new Ende}}
 $('wei').hidden=$('ueb').hidden=true}
$('wei').onclick=()=>{const w=wart;wart=null;w?.ok()};$('ueb').onclick=()=>{const w=wart;wart=null;tok++;w?.no(new Ende);bereit()};
const auftrag=()=>sag('krause',L.auftrag);
function bereit(){pause=null;karte();$('med').hidden=true;$('blende').classList.remove('zu');document.body.classList.remove('zeigt');szene=lauf=false;schritt=null;$('wei').hidden=$('ueb').hidden=true;plan=plaene[cur]||(L.vorlage?mitId(L.vorlage()):[]);ziel=null;zurueck();auftrag();zeig();ui()}
/* ---------- Bewegung in Szenen ---------- */
let tempo=1;const zeit=ms=>new Promise((ok,no)=>{const k=tok;setTimeout(()=>k===tok?ok():no(new Ende),ms)});
function weg(x0,y0,x1,y1){const q=[[x0,y0,[]]],s=new Set([x0+','+y0]);while(q.length){const[x,y,p]=q.shift();if(x===x1&&y===y1)return p;for(const d in DV){const a=x+DV[d][0],b=y+DV[d][1],k=a+','+b;if(s.has(k)||(fest(a,b)&&!(a===x1&&b===y1)))continue;s.add(k);q.push([a,b,[...p,d]])}}return[]}
async function geh(o,p){o.mv=1;for(const d of p){o.d=d;const x=o.x,y=o.y;for(let i=1;i<=8;i++){o.x=x+DV[d][0]*i/8;o.y=y+DV[d][1]*i/8;await zeit(18)}o.x=x+DV[d][0];o.y=y+DV[d][1]}o.mv=0}
async function einlauf(){const h=W.h,s=W.s;W.zu=false;bg=kulisse();h.x=-1;h.y=s.y;$('blende').classList.remove('zu');await zeit(250);await geh(h,weg(-1,s.y,s.x,s.y));h.d='right';W.zu=true;bg=kulisse();shake=130;funken(-1,s.y,['#fff','#9aa6be'],8);await zeit(260)}
async function auslauf(){const h=W.h;for(const s of W.sch)s.weg=true;oeffne();await zeit(260);if(MAP.aus){await geh(h,weg(h.x,h.y,...MAP.aus))}else{h.d='down';for(let i=0;i<21;i++){h.sink=i;await zeit(28)}}h.weg=true;$('blende').classList.add('zu');await zeit(380)}
async function vor(p){zurueck();document.body.classList.add('zeigt');plan=mitId(p);zeig();await zeit(1000);try{await folge(plan)}catch(e){if(!(e instanceof Halt))throw e;await zeit(500)}mark(0);await zeit(800);plan=[];document.body.classList.remove('zeigt');zurueck();zeig()}
async function trollVor(){zurueck();await zeit(400);for(let i=0;i<3;i++){await hau();await zeit(300)}zurueck()}
const neben=()=>fest(W.h.x-1,W.h.y)?W.h.x+1:W.h.x-1;
async function emilKommt(){oeffne();await zeit(300);const e=W.emil;await geh(e,weg(6,-1,neben(),W.h.y));e.d=e.x<W.h.x?'right':'left';W.h.d=OPP[e.d]}
async function emilGeht(){W.zu=false;bg=kulisse();await zeit(200);await geh(W.emil,weg(W.emil.x,W.emil.y,-1,W.s.y));W.emil=null}
async function noraKommt(){const n=W.nora;await geh(n,weg(12,6,neben(),W.h.y));n.d=n.x<W.h.x?'right':'left';W.h.d=OPP[n.d]}
async function juriKommt(){const n=W.juri;await geh(n,weg(n.x,n.y,W.h.x+1,W.h.y));n.d='left';W.h.d='right'}
async function zeigG(z){W.g.z=z;shake=z==='aus'?150:0;await zeit(350)}
/* ---------- Ausführen ---------- */
const nah=()=>Object.values(DV).map(([a,b])=>[W.h.x+a,W.h.y+b]).find(([x,y])=>cell(x,y)==='D');
const HINDERNIS={R:'ein Regal',c:'eine Kiste',f:'ein Fass',B:'der Troll',D:'eine verschlossene Tür','~':'Wasser','*':'glühende Kohle',E:'der Eingang'};
let act=0,pause=null;const zt=ms=>zeit(ms/tempo);
async function tu(b){const h=W.h;if(b.t==='geh'){h.d=b.d;const[a,c]=DV[b.d];for(let i=0;i<b.n;i++){const x=h.x+a,y=h.y+c;if(fest(x,y)){h.mv=0;shake=200;h.lx=a*3;await zeit(150);h.lx=0;if(schatten(x,y))throw new Halt('Huch, ein Schatten! An dem komme ich nicht vorbei.');if(koerper(x,y))throw new Halt('Schnapp! Das war zu nah am Hund.');throw new Halt(`Autsch! ${i?`Nach ${i} ${i===1?'Feld':'Feldern'} kommt`:'Da ist'} ${HINDERNIS[cell(x,y)]||'eine Wand'}.`)}
   h.mv=1;const x0=h.x,y0=h.y;for(let k=1;k<=8;k++){h.x=x0+a*k/8;h.y=y0+c*k/8;await zt(26)}h.x=x;h.y=y;const z=cell(x,y);if('LMKNZUJP'.includes(z)&&!W.hat[z]){W.hat[z]=1;funken(x,y,['#fff','#ffcf4a']);ziele()}if(L.boss==='hund'&&x===0&&y%2===0&&y<6&&!W.wurst&&!W.wg.has(y/2)){W.wurst=true;W.wg.add(y/2);funken(x,y,['#d8603a','#fff'],8)}}h.mv=0;ziele()}
 else if(L.boss==='null'){await rundeG(b.t)}
 else if(b.t==='licht'){W.blitz=1;const s=Object.values(DV).map(([a,c])=>schatten(h.x+a,h.y+c)).filter(Boolean);await zt(260);if(!s.length)throw new Halt('Hier ist kein Schatten. Das verschwendet nur Batterie!');for(const q of s){q.weg=true;funken(q.x,q.y,['#a890f0','#fff'],18)}await zt(260)}
 else if(b.t!=='nutz'){await zt(300)}
 else{const z=cell(h.x,h.y),r=h.y/2;await zt(180);if(z==='H'&&!W.heb.has(h.x+','+h.y)){W.heb.add(h.x+','+h.y);shake=150;funken(h.x,h.y,['#4fc46a','#fff'])}
  else if(z==='V'){W.ventil=true;shake=150;funken(h.x,h.y,['#4fc46a','#fff'])}
  else if(kopf(h.x+1,h.y)){if(W.satt.has(r))throw new Halt('Dieser Kopf ist schon satt.');if(!W.wurst)throw new Halt('Ich habe keine Wurst. Die nächste liegt links an der Wand.');W.wurst=false;W.satt.add(r);hund=hundBild();funken(h.x+1,h.y,['#f08a9a','#fff','#ffcf4a'])}
  else if(L.boss==='hund')throw new Halt('Hier ist kein Kopf zum Füttern.');
  else if(nah()&&!W.auf){const[x,y]=nah();h.d=x>h.x?'right':'left';if(!W.hat.K){shake=150;throw new Halt('Abgeschlossen. Mir fehlt der Schlüssel.')}W.auf=true;funken(x,y,['#ffcf4a','#fff'])}
  else throw new Halt('Hier gibt es nichts zu benutzen.');ziele();await zt(300)}}
const pruef=c=>{const[n,k,d]=c.split('|'),x=W.h.x+DV[d][0],y=W.h.y+DV[d][1],G=W.g,r=k==='wand'?mauer(x,y):k==='gegner'?kopf(x,y)||!!schatten(x,y):k==='ziel'?cell(W.h.x,W.h.y)==='G':k==='aus'?G.z==='aus':k==='da'?G.z!=='weg':G.hp<1;return+n?!r:r};
/* Eine Runde gegen die Gestalt: erst wirkt der Befehl, dann wechselt ihr Zustand */
async function rundeG(t){const G=W.g,z=G.z;if(t==='schutz')W.deckel=1;if(t==='licht')W.blitz=1;
 if(z==='aus'){for(let i=0;i<=8;i++){W.ball=i/8;await zt(34)}W.ball=null;shake=200;if(t!=='schutz'){funken(W.h.x,W.h.y,['#c890ff','#fff']);await zt(200);throw new Halt('Getroffen! Er hatte gerade ausgeholt. Da hätte ich mich schützen müssen.')}funken(W.h.x+1,W.h.y,['#fff','#c890ff'],14)}
 else if(t==='licht'){await zt(250);if(z==='weg')throw new Halt('Da ist gerade niemand. Das verschwendet nur Batterie!');G.hp--;shake=160;funken(G.x,2,['#fff','#ffcf4a','#c890ff'],24);ziele()}
 await zt(380);W.deckel=0;if(G.hp<1){G.z='da';return}G.n++;const neu=['aus','da','weg'].filter(q=>q!==z||Math.random()<.25);G.z=G.n<4?['weg','aus','da','aus','weg','da'][(G.n+(G.s=G.s??zz(0,2)))%6]:neu[Math.random()*neu.length|0];await zt(260)}
const zeichen=(id,s,k='')=>{const e=document.querySelector(`#plan [data-id="${id}"] .bdg`);if(e){e.textContent=s;e.className='bdg '+k}};
async function halt(){if(pause)await pause()}
async function folge(l){for(const b of l){
  if(b.t==='mal'){for(let i=1;i<=b.n;i++){await halt();mark(b.id);zeichen(b.id,`${i}. Runde`);await zt(240);if(!b.k.length)break;await folge(b.k)}zeichen(b.id,'')}
  else if(b.t==='solange'){if(!b.c){mark(b.id);throw new Halt('Welche Bedingung soll gelten? Zieh eine in den Block.')}for(let i=0;;i++){await halt();mark(b.id);const r=pruef(b.c);zeichen(b.id,r?'wahr':'falsch',r?'ja':'nein');await zt(260);if(!r)break;if(!b.k.length)throw new Halt('Die Schleife ist leer. Was soll ich darin tun?');if(i>40)throw new Halt('Ich komme aus der Schleife nicht mehr heraus!');await folge(b.k)}await zt(200);zeichen(b.id,'')}
  else if(b.t==='falls'||b.t==='sonst'){await halt();mark(b.id);if(!b.c)throw new Halt('Welche Bedingung soll gelten? Zieh eine in den Block.');const r=pruef(b.c);zeichen(b.id,r?'wahr':'falsch',r?'ja':'nein');await zt(330);await folge(r?b.k:b.e||[]);zeichen(b.id,'')}
  else{await halt();mark(b.id);act++;await tu(b);if(ziel!=='vor'&&L.boss){if(fertig()){if(L.boss==='troll')await kaefig();throw new Genug}if(L.boss==='troll'){await zt(100);const r=SCHLAG[W.runde%3];if(await hau())throw new Halt(`Uff! Nach Block ${act} schlug er ${r===1?'in die Mitte':'nach '+REIHE[r]}. Da stand ich.`)}}await zt(130)}}}
async function hau(){const r=SCHLAG[W.runde%3];W.runde++;trollPlan(r);W.tr='hoch';W.ty=(r-1)*12;$('ruf').textContent='Schlag: '+REIHE[r];await zt(400);W.tr='hau';shake=220;W.wr=r;for(let i=9;i>=0;i--){W.welle=i;await zeit(30)}const tr=(W.h.y>>1)===r;W.welle=null;W.tr='ruhig';W.ty=0;$('ruf').textContent='';if(tr)funken(W.h.x,W.h.y,['#fff','#e2503f']);return tr}
const fertig=()=>L.ziele.every(z=>z[1]());
async function kaefig(){await zeit(300);for(let i=0;W.kf<0;i++){W.kf=Math.min(0,W.kf+2+i*1.2);await zeit(22)}shake=350;W.tr='zu';W.kf=0;for(const x of[10,11,12])funken(x,5,['#fff','#d8dfee'],8);await zeit(700)}
async function starte(einzeln){if(szene)return;if(lauf){if(schritt){const s=schritt;schritt=null;if(!einzeln)starte.e=false;s();ui()}else if(!einzeln){tok++;lauf=false;bereit()}return}
 if(!plan.length){sag('ich','Mein Plan ist noch leer.');return}
 const offen=l=>{for(const b of l){if(b.c==='')return b;const r=offen([...(b.k||[]),...(b.e||[])]);if(r)return r}return null},o=offen(plan);if(o){mark(o.id,1);sag('ich','Welche Bedingung soll gelten? Zieh eine in den Block.');return}
 const k=++tok;if(L.bau)wuerfle();zurueck();mark(0);lauf=true;starte.e=einzeln;act=0;let erst=true;pause=async()=>{if(erst){erst=false;return}if(!starte.e)return;ui(1);await new Promise(o=>schritt=o);if(k!==tok)throw new Ende};
 versuche[cur]=(versuche[cur]||0)+1;ui();leiter();auftrag();
 try{await zeit(250);try{await folge(plan)}catch(e){if(!(e instanceof Genug))throw e}
  if(!fertig())throw new Halt(fehlt());lauf=false;pause=null;mark(0);await sieg()}
 catch(e){if(e instanceof Ende)return;if(!(e instanceof Halt))throw e;lauf=false;pause=null;W.h.mv=0;mark(aktiv,1);sag('ich',e.message);ui()}}
function fehlt(){if(cur===0){const n=8-W.h.x;return n>0?`Noch nicht da! Es ${n===1?'fehlt noch ein Feld':`fehlen noch ${n} Felder`}.`:'Das war die falsche Richtung.'}const f=L.ziele.find(z=>!z[1]());if(L.boss==='null')return'Mein Plan ist zu Ende, aber die Gestalt hat noch nicht aufgegeben.';return'Plan zu Ende. Es fehlt noch: '+f[0].replace(/^(\d)\.$/,'die $1. Sicherung')+'.'}
/* ---------- Medaillen ---------- */
const nurBloecke=n=>n<=L.medal[1]?3:n<=L.medal[0]?2:1,bl=n=>n===1?'1 Block':n+' Blöcke';
function medaille(){const n=hoch(plan),m=nurBloecke(n);return m===3&&versuche[cur]===1?4:m}
function leiter(){const v=versuche[cur]||0,n=hoch(plan),j=n?nurBloecke(n):0;$('leiter').innerHTML=[[1,'geschafft'],[2,'bis '+bl(L.medal[0])],[3,'bis '+bl(L.medal[1])],[4,'Gold im 1. Versuch']].map(([m,s])=>`<li class="${(best[cur]||0)>=m?'hat':''}${m===4&&v&&(best[cur]||0)<4?' vorbei':''}${m===j||m===4&&j===3&&!v?' jetzt':''}"><i class="med m${m}"></i><span><b>${MED[m]}</b>${s}</span></li>`).join('');$('anz').textContent=bl(n)+(v?` · Versuch ${v}`:'')}
async function sieg(){const m=medaille(),n=hoch(plan),neu=m>(best[cur]||0);best[cur]=Math.max(best[cur]||0,m);if(!lehrer)melde({typ:'medaille',level:cur,m:best[cur]});erreicht=Math.max(erreicht,cur+1);nav();leiter();funken(W.h.x,W.h.y,['#ffcf4a','#fff','#4fc46a'],26);
 try{szene=true;ui();await zeit(cur===0||cur===6?1100:350);oeffne2();await spiele(L.sieg,false);
  $('medB').className='med gross m'+m;$('medT').textContent=MED[m]+'!';$('medS').textContent=`${bl(n)}, ${versuche[cur]}. Versuch`;$('medN').textContent=m===4?'Besser geht es nicht!':m===3?'Platin gibt es für Gold im 1. Versuch.':`${MED[m+1]}: höchstens ${bl(L.medal[m-1])}. Geht es kürzer?`;$('med').hidden=false;$('medW').focus({preventScroll:true});
  const w=await klick();$('med').hidden=true;if(w==='nochmal'){tok++;bereit();return}
  await auslauf()}catch(e){if(e instanceof Ende)return;throw e}
 if(L.boss){melde('lernwelt:gerettet:'+KAPITEL[L.kap].kind);abschluss()}else lade(cur+1)}
const oeffne2=()=>{if(L.boss!=='troll')oeffne()};
$('medW').onclick=()=>{const w=wart;wart=null;w?.ok('weiter')};$('medN2').onclick=()=>{const w=wart;wart=null;w?.ok('nochmal')};
function abschluss(){const k=L.kap,z=LEVEL.map((l,i)=>[l,i]).filter(([l])=>l.kap===k);$('eT').textContent=`Kapitel ${k+1} geschafft!`;$('eL').innerHTML=['Emil','Nora','Juri'].map((n,i)=>`<li class="${i<=k?'':'fehlt'}">${i<=k?'✓ '+n+' gefunden':n+' vermisst'}</li>`).join('');$('eM').innerHTML=z.map(([l,i])=>`<i class="med m${best[i]||0}" title="${l.n}: ${MED[best[i]||0]||'offen'}"></i>`).join('');$('eG').textContent=KAPITEL[k].gelernt;$('mehr').hidden=cur+1>=LEVEL.length;$('ende').hidden=false;(cur+1<LEVEL.length?$('mehr'):$('heim')).focus()}
/* ---------- Oberfläche ---------- */
const melde=m=>{if(parent!==self)parent.postMessage(m,'*')};
const nav=()=>{$('nav').innerHTML=KAPITEL.map((_,k)=>`<div role="group" aria-label="Kapitel ${k+1}"><span>Kapitel ${k+1}</span>${LEVEL.map((l,i)=>l.kap!==k?'':`<button data-i="${i}" aria-current="${i===cur}" ${i>erreicht&&!lehrer?'disabled ':''}class="${best[i]?'':i>erreicht?'zu':''}" title="${l.n}${best[i]?' ('+MED[best[i]]+')':''}">${best[i]?`<i class="med m${best[i]}"></i>`:''}${i+1}</button>`).join('')}</div>`).join('');$('lname').textContent=''};
$('nav').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)lade(+b.dataset.i)};
/* ---------- Lehrermodus: alle Level frei, Start ohne Szene ----------
   Das Kennwort steht hier nur als Prüfzahl. Das ist eine einfache Hürde, kein echter Schutz. */
let lehrer=false;const pz=t=>{let h=0x811c9dc5;for(const c of new TextEncoder().encode('keller:'+t))h=Math.imul(h^c,16777619)>>>0;return h};
const lehrerAn=an=>{lehrer=an;$('lehr').textContent=an?'Lehrer: an':'Lehrer';$('lehr').setAttribute('aria-pressed',an);nav()};
$('lehr').onclick=()=>{if(lehrer){lehrerAn(false);return}$('lk').value='';$('lf').textContent='';$('lm').hidden=false;$('lk').focus()};
$('lform').onsubmit=e=>{e.preventDefault();if(pz($('lk').value.trim())===1085525467){$('lm').hidden=true;$('lk').value='';lehrerAn(true)}else{$('lf').textContent='Das Kennwort stimmt nicht.';$('lk').select()}};
$('lz').onclick=()=>{$('lm').hidden=true;$('lk').value=''};addEventListener('keydown',e=>{if(e.key==='Escape')$('lm').hidden=true});
/* Leertaste oder Enter blättert Texte weiter, egal wo der Fokus gerade liegt */
const weiterTaste=e=>{if(!['Space','Enter','NumpadEnter'].includes(e.code)||!$('lm').hidden)return;const a=document.activeElement;if(a?.matches?.('input,select,textarea'))return;
 const b=!$('med').hidden?(a===$('medN2')?a:$('medW')):!$('ende').hidden?($('ende').contains(a)&&a.matches('button')?a:$('mehr').hidden?$('heim'):$('mehr')):!$('wei').hidden?(a===$('ueb')?a:$('wei')):null;if(!b)return;e.preventDefault?.();if(!e.repeat)b.click()};
addEventListener('keydown',weiterTaste);addEventListener('message',e=>{if(e.source===parent&&parent!==self&&e.data?.typ==='taste')weiterTaste({code:e.data.code})});
function ziele(){$('auf').innerHTML=`<b>${cur+1}. ${L.n}</b><ul>${L.ziele.map(z=>`<li class="${z[1]()?'ok':''}">${z[0]}</li>`).join('')}</ul>`}
function trollPlan(an){$('tro').hidden=L.boss!=='troll';if(L.boss==='troll')$('tro').innerHTML='Plan des Trolls: '+SCHLAG.map((r,i)=>`<span class="${['o','m','t'][r]}${an===r?' on':''}">${i+1}. ${REIHE[r]}</span>`).join('')}
function ui(p){document.body.classList.toggle('sperr',szene);document.body.classList.toggle('lauf',lauf);$('run').textContent=lauf?(p?'▶ Weiter':'■ Stopp'):'▶ Ausführen';$('run').disabled=$('tipp').disabled=$('nsz').disabled=szene;knoepfe();$('stp').disabled=szene||(lauf&&!p);$('stp').textContent=lauf&&p?'Nächster Schritt':'Schritt'}
/* ---------- Blöcke in der Form des Blockverlies ---------- */
const BEF=k=>k==='nutz'?'Schüler.benutze':`Schüler.gehe${GN[k]}`,neuB=k=>mitId([EIN[k]?{t:k}:k==='falls'?{t:k,c:'',k:[]}:k==='sonst'?wennSonst('',[],[]):k==='mal'?mal(3,[]):k==='solange'?sol('',[]):g(k)])[0];
function mitId(l){return l.map(b=>({...b,id:ids++,...(b.k?{k:mitId(b.k)}:{}),...(b.e?{e:mitId(b.e)}:{})}))}
/* Bedingung als eigener Baustein: nicht|Art|Richtung */
const cnd=(c,id)=>{const[n,k,d]=c.split('|'),t=FRAGE[k][0]+'(',ri=FRAGE[k][1];return`<${id?'div':'button'} class="cnd${+n?' neg':''}" ${id?`data-in="${id}"`:`data-c="${n}|${k}"`}>${+n?'<i>nicht</i>':''}<span>${t}</span>${!ri?'':id?`<select aria-label="Richtung">${Object.keys(DN).map(x=>`<option value="${x}"${x===d?' selected':''}>${DN[x]}</option>`).join('')}</select>`:'<span class="zahl">rechts</span>'}<span>)</span></${id?'div':'button'}>`};
const num=(n,was)=>`<span class="num"><button class="stp" data-m="-1" aria-label="weniger">−</button><input type="number" inputmode="numeric" min="1" max="20" value="${n}" aria-label="${was}"><button class="stp" data-m="1" aria-label="mehr">+</button></span>`,WEG='<button class="x" aria-label="Block löschen">×</button>';
function html(b){if(EIN[b.t])return`<div class="blk ${b.t}" data-id="${b.id}"><span>Schüler.${EIN[b.t]}()</span>${WEG}</div>`;
 if(b.t==='geh')return`<div class="blk geh" data-id="${b.id}"><span>${BEF(b.d)}(</span>${num(b.n,'Anzahl Felder')}<span>)</span>${WEG}</div>`;
 const kopf=b.t==='mal'?`<span>Wiederhole</span>${num(b.n,'Anzahl Runden')}<span>mal:</span>`:`<span>${b.t==='solange'?'Wiederhole solange':'Falls'}</span><span class="slot">${b.c?cnd(b.c,b.id):''}</span>`;
 return`<div class="blk c ${b.t}" data-id="${b.id}"><div class="hd">${kopf}${WEG}<span class="bdg"></span></div><div class="stack${ziel===b.id+''?' ziel':''}" data-o="${b.id}">${b.k.map(html).join('')}</div>${b.e?`<div class="mid">Sonst</div><div class="stack${ziel===b.id+'e'?' ziel':''}" data-o="${b.id}e">${b.e.map(html).join('')}</div>`:''}</div>`}
const palB=k=>k==='mal'?`<button class="blk c" data-k="mal"><span class="hd"><span>Wiederhole</span><span class="zahl">3</span><span>mal:</span></span><span class="stack"></span></button>`:k==='solange'?`<button class="blk c" data-k="solange"><span class="hd"><span>Wiederhole solange</span><span class="slot"></span></span><span class="stack"></span></button>`:k==='falls'||k==='sonst'?`<button class="blk c ${k}" data-k="${k}"><span class="hd"><span>Falls</span><span class="slot"></span></span><span class="stack"></span>${k==='sonst'?'<span class="mid">Sonst</span><span class="stack"></span>':''}</button>`:`<button class="blk ${k}" data-k="${k}">${EIN[k]?`<span>Schüler.${EIN[k]}()</span>`:`<span>${BEF(k)}(</span><span class="zahl">1</span><span>)</span>`}</button>`;
const gruppe=(t,l)=>l.length?`<h3>${t}</h3>${l.join('')}`:'';
function zeig(){const S=k=>k==='mal'||k==='solange',F=k=>k==='falls'||k==='sonst';$('liste').innerHTML=gruppe('Aktionen',L.pal.filter(k=>!S(k)&&!F(k)).map(palB))+gruppe('Schleifen',L.pal.filter(S).map(palB))+gruppe('Verzweigungen',L.pal.filter(F).map(palB))+gruppe('Bedingungen',(L.bed||[]).map(c=>cnd(c+'|right')));
 $('plan').innerHTML=`<div class="hat">wenn ▶ gestartet</div><div class="stack" data-o="0">${plan.map(html).join('')}</div>`;leiter();knoepfe()}
const finde=(id,l=plan)=>{for(let i=0;i<l.length;i++){if(l[i].id===id)return[l,i];for(const q of[l[i].k,l[i].e])if(q){const r=finde(id,q);if(r)return r}}return null},liste=o=>{o=o+'';const f=finde(parseInt(o));return f?f[0][f[1]][o.endsWith('e')?'e':'k']:plan};
/* Rückgängig: jeder Stand des Plans wird je Level gemerkt */
const verlauf=[],kopie=p=>JSON.parse(JSON.stringify(p)),V=()=>verlauf[cur]=verlauf[cur]||[kopie(plaene[cur]||plan)];
const knoepfe=()=>{$('undo').disabled=szene||lauf||V().length<2;$('leer').disabled=szene||lauf||!plan.length};
const geaendert=()=>{V().push(kopie(plan));plaene[cur]=plan;zurueck();zeig();mark(0)};
$('undo').onclick=()=>{const v=V();if(v.length<2)return;v.pop();plan=kopie(v[v.length-1]);plaene[cur]=plan;ziel=null;zurueck();zeig()};
$('leer').onclick=()=>{plan=[];ziel=null;geaendert()};
let aktiv=0;const mark=(id,err)=>{aktiv=id;document.querySelectorAll('#plan .blk').forEach(b=>{b.classList.toggle('run',+b.dataset.id===id&&!err);b.classList.toggle('err',+b.dataset.id===id&&!!err)});if(!id)document.querySelectorAll('#plan .bdg').forEach(b=>b.textContent='')};
/* Antippen und Ziehen (Maus und Finger). Angetippte Blöcke landen in der zuletzt gewählten Schleife. */
let zug=null,gezogen=false;const frei=()=>!szene&&!lauf;
$('plan').addEventListener('click',e=>{if(!frei())return;const el=e.target.closest('.blk'),f=el&&finde(+el.dataset.id);if(f&&e.target.closest('.x')){f[0].splice(f[1],1);if(ziel&&!finde(parseInt(ziel)))ziel=null;geaendert();return}const m=f&&e.target.closest('[data-m]');if(m){const b=f[0][f[1]];b.n=Math.max(1,Math.min(20,b.n+ +m.dataset.m));geaendert();$('plan').querySelector(`[data-id="${b.id}"] [data-m="${m.dataset.m}"]`)?.focus({preventScroll:true});return}
 if(e.target.matches('input,select,option'))return;const s=e.target.closest('.mid,.stack,.blk.c'),o=!s?'0':s.classList.contains('mid')?s.nextElementSibling.dataset.o:s.classList.contains('stack')?s.dataset.o:s.dataset.id;ziel=o==='0'?null:o;document.querySelectorAll('#plan .stack').forEach(x=>x.classList.toggle('ziel',!!ziel&&x.dataset.o===ziel))});
$('plan').addEventListener('change',e=>{const el=e.target.closest('.blk');if(!el||!frei())return;const[l,i]=finde(+el.dataset.id);if(e.target.matches('select'))l[i].c=l[i].c.replace(/[^|]*$/,e.target.value);else l[i].n=Math.max(1,Math.min(20,parseInt(e.target.value)||1));geaendert()});
/* Bedingung einsetzen: in die gewählte Schleife, sonst in den ersten freien Platz */
const schleifen=(l=plan)=>l.flatMap(b=>[...(b.c!=null?[b]:[]),...schleifen(b.k||[]),...schleifen(b.e||[])]);
function setzeBed(c){const s=schleifen(),z=s.find(b=>b.id===parseInt(ziel)&&!b.c)||s.find(b=>!b.c)||s.find(b=>b.id===parseInt(ziel));if(!z){sag('krause',s.length?'Tippe zuerst den Block an, in den die Bedingung soll.':'Hol dir zuerst einen Block, der eine Bedingung braucht.');return}z.c=c+'|right';geaendert();auftrag()}
$('liste').addEventListener('click',e=>{const c=e.target.closest('.cnd');if(c){if(frei()&&!gezogen)setzeBed(c.dataset.c);gezogen=false;return}const b=e.target.closest('.blk');if(!b||!frei()||gezogen){gezogen=false;return}const n=neuB(b.dataset.k);liste(ziel).push(n);if(n.k)ziel=n.id+'';geaendert();auftrag()});
addEventListener('pointerdown',e=>{gezogen=false;const el=e.target.closest?.('.cnd')||e.target.closest?.('.blk');if(!el||!frei()||e.target.closest('.x,[data-m],input,select,#karte,#karte2')||e.button)return;zug={el,x:e.clientX,y:e.clientY,k:el.dataset.k,id:+el.dataset.id||0,bed:el.classList.contains('cnd'),aus:+el.dataset.in||0}});
const platz=e=>[...$('plan').querySelectorAll('.blk.c')].filter(b=>{const f=finde(+b.dataset.id);if(!f||f[0][f[1]].c==null)return false;const r=b.querySelector('.hd').getBoundingClientRect();return e.clientX>r.left-10&&e.clientX<r.right+30&&e.clientY>r.top-8&&e.clientY<r.bottom+10}).pop();
const drin=e=>{const r=$('plan').getBoundingClientRect();return e.clientX>r.left-20&&e.clientX<r.right+20&&e.clientY>r.top-20&&e.clientY<r.bottom+20};
function stelle(e){let s=$('plan').querySelector('.stack');for(const x of $('plan').querySelectorAll('.blk.c>.stack')){if(zug.id&&zug.el.contains(x))continue;const r=x.parentNode.getBoundingClientRect(),q=x.getBoundingClientRect();if(e.clientY>q.top-10&&e.clientY<q.bottom+2&&e.clientX>r.left+12&&s.contains(x))s=x}const a=[...s.children].filter(b=>b.classList.contains('blk')&&b!==zug.el);const i=a.findIndex(b=>{const r=b.getBoundingClientRect();return e.clientY<r.top+Math.min(r.height/2,26)});return[s,i<0?a.length:i,a]}
addEventListener('pointermove',e=>{if(!zug)return;if(!zug.g){if(Math.hypot(e.clientX-zug.x,e.clientY-zug.y)<7)return;const r=zug.el.getBoundingClientRect();zug.dx=zug.x-r.left;zug.dy=zug.y-r.top;zug.g=zug.el.cloneNode(true);zug.g.classList.add('geist');document.body.append(zug.g);if(zug.id||zug.aus)zug.el.style.opacity=.3;zug.s=document.createElement('div');zug.s.className='strich'}
 zug.g.style.left=e.clientX-zug.dx+'px';zug.g.style.top=e.clientY-zug.dy+'px';zug.s.remove();const d=drin(e);if(zug.bed){const p=platz(e);document.querySelectorAll('#plan .slot').forEach(s=>s.classList.toggle('heiss',!!p&&s===p.querySelector('.hd .slot')));$('pal').classList.toggle('weg',!!zug.aus&&!d);return}if(d){const[s,i,a]=stelle(e);if(a[i])a[i].before(zug.s);else s.append(zug.s)}$('pal').classList.toggle('weg',!!zug.id&&!d)});
const los=e=>{const z=zug;if(!z)return;if(!z.g){zug=null;return}gezogen=true;setTimeout(()=>gezogen=false,60);z.s.remove();if(z.bed){const p=e.type==='pointerup'&&platz(e);zug=null;z.g.remove();z.el.style.opacity='';$('pal').classList.remove('weg');if(e.type!=='pointerup')return;const zu=p&&finde(+p.dataset.id),v=z.aus&&finde(z.aus),c=v?v[0][v[1]].c:z.el.dataset.c+'|right';if(v&&!(p&&+p.dataset.id===z.aus))v[0][v[1]].c='';if(zu)zu[0][zu[1]].c=c;if(zu||v)geaendert();document.querySelectorAll('.heiss').forEach(s=>s.classList.remove('heiss'));return}const rein=e.type==='pointerup'&&drin(e);let o=0,i=0;if(rein){const[s,j]=stelle(e);o=s.dataset.o;i=j}zug=null;$('pal').classList.remove('weg');z.g.remove();z.el.style.opacity='';if(e.type!=='pointerup')return;
 if(z.id){const f=finde(z.id),[b]=f[0].splice(f[1],1);if(rein)liste(o).splice(i,0,b);geaendert()}else if(rein){const b=neuB(z.k);liste(o).splice(i,0,b);if(b.k)ziel=b.id+'';geaendert();auftrag()}};
addEventListener('pointerup',los);addEventListener('pointercancel',los);
$('run').onclick=()=>starte(false);$('stp').onclick=()=>starte(true);$('tem').onclick=()=>{tempo=tempo===1?2:tempo===2?4:1;$('tem').textContent='Tempo '+tempo+'×'};
$('tipp').onclick=()=>{if(lauf||szene)return;sag('krause',`Tipp ${tp+1} von ${L.tipps.length}: ${L.tipps[tp]}`);tp=(tp+1)%L.tipps.length};
$('nsz').onclick=()=>erzaehl(false);
$('back').onclick=$('heim').onclick=()=>{$('ende').hidden=true;if(!szene&&lauf){tok++;bereit()}else if(W.h.weg){tok++;bereit()}if(parent!==self)melde('lernwelt:zurueck');else location.href='index.html'};$('mehr').onclick=()=>{$('ende').hidden=true;lade(cur+1)};
async function erzaehl(rein){if(lauf)return;tok++;pause=null;if(rein&&lehrer){bereit();return}zurueck();plan=[];zeig();szene=true;ui();sag('krause',L.auftrag);try{if(rein)await einlauf();if(!rein||!L.gesehen){L.gesehen=true;ziel='vor';await spiele(L.szene,true)}}catch(e){if(e instanceof Ende)return;throw e}bereit()}
function lade(i){tok++;const w=wart;wart=null;w?.no(new Ende);$('med').hidden=$('ende').hidden=true;cur=i;L=LEVEL[i];cv.width=L.v[0];cv.height=L.v[1];tp=0;lauf=false;schritt=null;ziel=null;MAP={};wuerfle();plan=plaene[i]||[];zurueck();[dk,rr]=L.licht();$('blende').classList.add('zu');W.h.x=-1;nav();zeig();karte();document.body.classList.remove('zeigt');$('wei').hidden=$('ueb').hidden=true;erzaehl(true)}
addEventListener('message',e=>{if(e.source===parent&&e.data?.typ==='look'){Object.assign(LOOK,e.data.look);ICH=figur(LOOK);if(szene&&wart)$('txt').firstChild?.textContent==='Du:'&&sag('ich',$('txt').lastChild.textContent)}});
const hot=self.claude?.hot;hot?.snapshot?.(()=>({v:2,cur,erreicht,plaene:plaene.map(p=>p||null),best,versuche,ges:LEVEL.map(l=>!!l.gesehen)}));
const boot=d=>{if(d?.v===2){d.plaene.forEach((p,i)=>{if(p&&LEVEL[i])plaene[i]=mitId(p)});erreicht=d.erreicht||0;(d.best||[]).forEach((m,i)=>best[i]=m||0);(d.versuche||[]).forEach((m,i)=>versuche[i]=m||0);LEVEL.forEach((l,i)=>l.gesehen=d.ges?.[i])}let lief=false;const los=()=>{if(lief)return;lief=true;lade(Math.min(d?.cur||0,LEVEL.length-1));requestAnimationFrame(loop)};
 /* In der Welt wartet der Keller auf das Startzeichen, damit hinter dem Ladebildschirm nichts abläuft */
 if(parent===self){los();return}let welt=false;addEventListener('message',e=>{if(e.source!==parent)return;if(e.data?.typ==='look'){welt=true;/* Stand aus dem Lernpass übernehmen */if(!lief&&e.data.keller){e.data.keller.forEach((m,i)=>{if(LEVEL[i]&&m){best[i]=Math.max(best[i]||0,m);LEVEL[i].gesehen=true}});let n=0;while(best[n])n++;if(n>erreicht){erreicht=n;d={...d,cur:n}}}}if(e.data?.typ==='start')los()});melde('lernwelt:hallo');setTimeout(()=>{if(!welt)los()},1800)};
self.SK=()=>({cur,szene,lauf,x:W.h.x,y:W.h.y,best:[...best],dk:+dk.toFixed(2),wart:!!wart});
hot?.ready?hot.ready(boot):boot(hot?.data);
}
