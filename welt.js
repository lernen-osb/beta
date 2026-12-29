/* ================= DIE LERNWELT =================
   Grafik und Figuren liegen in grafik.js.
   Neue Lernbereiche: Karte in MAPS ergänzen und mit warp() verbinden.
   Neue Texte: act(x,y,Name,[Sätze]). Aussehen der Figur: LOOK ändern. */
{
const $=i=>document.getElementById(i),cv=$('wc'),X=cv.getContext('2d');
const {K,mkc,rnd,LOOK,FRISUR,spr,figur,L,R,disc,box,GL,word,make,blob,Px,hell,T3,zahl,gross,scharf}=LW;
const FIG={kind:figur(LOOK),kabel:L(['#6a6472','#4a4552'],['#3f8fa8','#2a6478'],['#4a4038','#332c26'],{frisur:'kurz'}),mia:L(['#f0c050','#bd8a2c'],['#e8628c','#a83a68'],['#6a5aa8','#4a3c80'],{frisur:'lang'}),tom:L(['#3a3340','#231e2b'],['#f08a3a','#b95a20'],['#4a5a6a','#334050'],{haut:['#b97a50','#8a5535']}),frau:L(['#8a3a30','#5f2424'],['#5a78d8','#3b52a0'],['#3a3a50','#28283a'],{frisur:'lang'}),rico:L(['#3d4a8c','#252d5c'],['#f2b830','#bd8020'],['#4a4a5e','#30303f'],{frisur:'igel'}),ben:L(['#c8502e','#8e3320'],['#6fae4a','#477a30'],['#3d4460','#2a2f45']),nora:L(['#3a3340','#231e2b'],['#a068dc','#6c40a4'],['#4a5f9e','#33437a'],{frisur:'lang'}),juri:L(['#2f2a3a','#1c1824'],['#4fae5a','#2f7a3c'],['#4a5a6a','#334050']),null:L(['#f3d3b0','#d9ab84'],['#5a4070','#38264a'],['#4a3460','#2f2040'],{haut:['#f3d3b0','#c99a72']}),emil:L(['#d8903a','#985a20'],['#e2503f','#9c2c38'],['#4a5a6a','#334050']),lea:L(['#8a3a30','#5f2424'],['#f2b830','#bd8020'],['#3d4460','#2a2f45'],{frisur:'lang'}),paul:L(['#3a3340','#231e2b'],['#4a7ee0','#2f55a4'],['#e8e4dc','#b0a898'],{haut:['#b97a50','#8a5535'],frisur:'locken'}),sport:L(['#d8603a','#983a28'],['#4fae5a','#2f7a3c'],['#2f3a5a','#1f2740'],{frisur:'lang'}),haus:L(['#c8ccd6','#8f95a6'],['#5b7f4a','#3d5a33'],['#5a4a3a','#3f3328'])};
const LEAF=[['#a4e06a','#5dba4c','#2f8a45','#17502f'],['#b9e574','#74c04c','#3c8f3f','#17502f']];
const TREE=[0,1].map(k=>make(34,46,g=>{R(g,12,34,10,11,K);R(g,13,34,8,10,'#8a5a34');R(g,13,34,3,10,'#b07a48');R(g,10,43,14,2,K);blob(g,[[17,11,10],[9,18,8],[25,18,8],[8,27,7],[26,27,7],[17,28,9],[17,20,10]],LEAF[k]);
 for(let i=0;i<16;i++){const x=5+rnd(i,k,3)*23|0,y=5+rnd(i,k,4)*26|0;R(g,x,y,2,1,LEAF[k][i&1?0:2]);R(g,x+1,y+1,1,1,LEAF[k][2])}}));
const BUSH=make(16,16,g=>blob(g,[[8,8,5],[4,10,3],[12,10,3]],LEAF[0]));
const SIGN=make(16,17,g=>{R(g,6,9,4,8,K);R(g,7,9,2,7,'#8a5a34');box(g,0,0,16,11,['#f0c88a','#d0985a','#9a6334']);R(g,3,3,10,1,'#6b4226');R(g,3,5,8,1,'#6b4226');R(g,3,7,9,1,'#6b4226')});
const FENCE=make(16,15,g=>{R(g,0,5,16,4,K);R(g,0,6,16,2,'#d8cfe0');for(const x of[1,9]){R(g,x,1,6,14,K);R(g,x+1,0,4,1,K);R(g,x+1,1,4,13,'#f6f1f8');R(g,x+4,2,1,12,'#b9adc8')}});
const BENCH=make(32,17,g=>{box(g,0,0,32,6,['#d8925a','#b46c3c','#824826']);box(g,0,7,32,5,['#e8a86c','#c47c46','#8c502a']);for(const x of[3,26])R(g,x,12,3,5,K)});
const LAMP=make(12,38,g=>{R(g,4,9,4,28,K);R(g,5,9,1,28,'#7c88a8');R(g,2,35,8,3,K);box(g,1,1,10,10,['#fffbd0','#ffe680','#f0b840']);R(g,0,0,12,2,K)});
const BAR=make(16,20,g=>{R(g,3,6,2,14,K);R(g,11,6,2,14,K);box(g,0,3,16,8,['#fff','#f4f1ea','#c8c0b8']);for(const x of[2,8,13])for(let i=0;i<6;i++)R(g,Math.min(14,x+(5-i>>1)),4+i,2,1,'#e2503f');box(g,5,0,6,4,['#ffe680','#ffb93a','#cf8120'])});
const FLOW=['#f25a6a','#ffd54a','#f08ad0','#ffffff'].map(c=>[0,1].map(f=>make(16,16,g=>{for(const[x,y]of[[4,5],[11,4],[7,11],[13,12]]){const a=x+(f&&y<8?1:0);R(g,x-1,y+2,1,2,'#2f8a45');R(g,x+1,y+3,2,1,'#2f8a45');R(g,a-1,y-1,3,3,c);R(g,a,y,1,1,c==='#ffd54a'?'#d0702a':'#ffe680')}})));
const RUF=make(16,17,g=>{R(g,2,0,12,14,K);R(g,3,1,10,12,'#fff');R(g,6,14,4,3,K);R(g,7,12,2,4,'#fff');R(g,7,3,2,5,'#e2503f');R(g,7,10,2,2,'#e2503f')});
/* Hohes Gras: ganzer Büschel im Boden, untere Hälfte noch einmal vor der Figur */
const GRAS=make(16,16,g=>{R(g,0,0,16,16,'#57ad4a');for(let i=0;i<5;i++)for(let j=0;j<2;j++){const x=i*3+(j?0:1),y=j*7;for(let k=0;k<8;k++){R(g,x+(k<3?0:k<6?1:0),y+k,2,1,k<3?'#b4ec78':k<6?'#7fd05c':'#3c9440')}R(g,x+2,y+3,1,5,'#2f7f3c')}});
/* Roboter Bit: klein für die Welt (vorn, hinten, seitlich) */
const BITK=(()=>{const f=(d,b)=>make(16,18,g=>{const y=b?1:0;R(g,7,y,2,4,K);R(g,6,y,4,2,'#e2503f');R(g,2,3+y,12,9,K);R(g,3,4+y,10,7,'#dfe8f2');R(g,3,4+y,10,1,'#fff');R(g,3,10+y,10,1,'#9fb0c4');if(d!=='up'){const x=d==='right'?6:d==='left'?3:4;R(g,x,5+y,7,4,'#16324a');R(g,x+1,6+y,1,2,'#6ff2e0');R(g,x+4,6+y,2,2,'#6ff2e0')}else{R(g,6,6+y,4,3,'#9fb0c4')}R(g,1,6+y,2,3,K);R(g,13,6+y,2,3,K);R(g,4,12,8,4,K);R(g,5,12,6,3,'#4a86ec');R(g,b?4:3,15,4,3,K);R(g,b?9:10,15,3,3,K)});return Object.fromEntries(['down','up','left','right'].map(d=>[d,[f(d,0),f(d,1)]]))})();
/* Drei Gebäude, vereinfacht nach dem echten Gelände. Blick vom Schulhof auf die Schule. */
const FEN=(g,x,y,w,h,f=1)=>{R(g,x-2,y-2,w+4,h+4,K);R(g,x-1,y-1,w+2,h+2,'#fffaf0');const n=Math.max(1,Math.round(w/9));for(let i=0;i<n;i++){const a=x+Math.round(i*w/n),b=Math.round(w/n)-1;R(g,a,y,b,h,'#5aa5e0');R(g,a,y,b,Math.max(2,h*.3|0),'#3b7fc4');R(g,a+1,y+(h*.45|0),Math.min(3,b-1),2,'#d4f1ff')}if(f)R(g,x-3,y+h+1,w+6,2,'#cfc8d8')};
const DACH=(g,x,y,w,h,[l,m,d])=>{R(g,x,y,w,h,K);R(g,x+1,y+1,w-2,h-2,l);R(g,x+4,y+4,w-8,h-7,d);R(g,x+5,y+5,w-10,h-9,m)};
/* Schule: langer Hauptbau, Treppenhaus mit Eingang, niedriger Anbau */
const SCHOOL=make(400,152,g=>{
 DACH(g,288,56,111,34,['#e6e2da','#cdc7bc','#a49d92']);R(g,300,64,40,16,'#b9b2a6');R(g,301,65,38,13,'#ddd8ce');
 R(g,288,88,111,64,K);R(g,289,89,109,62,'#efe9dc');R(g,289,89,109,4,'#3b78b8');R(g,289,142,109,9,'#a89cb0');for(const x of[298,324,350,376])FEN(g,x,99,16,13);for(const x of[298,379])FEN(g,x,122,x===379?14:16,13);
 /* zweiter Eingang im Anbau */R(g,329,111,46,41,K);R(g,330,112,44,40,'#4a86c8');R(g,330,112,44,2,'#8cb8e4');R(g,335,115,34,37,K);for(const x of[336,353]){R(g,x,116,15,36,'#2f8f86');R(g,x,116,2,36,'#4fc4b4');R(g,x+3,119,10,16,K);R(g,x+4,120,8,14,'#a8e4ff');R(g,x+5,122,2,6,'#fff')}R(g,348,138,2,4,'#ffcf4a');R(g,354,138,2,4,'#ffcf4a');
 DACH(g,0,14,290,36,['#8d8794','#6a6472','#4a4552']);for(const x of[24,70,226,262]){R(g,x,22,16,9,K);R(g,x+1,23,14,6,'#a8a2b0');R(g,x+1,23,14,2,'#cfcad6')}for(let x=12;x<280;x+=18)R(g,x,42,8,1,'#5a5462');
 R(g,0,48,290,104,K);R(g,1,49,288,102,'#f4ead6');R(g,1,49,288,3,'#cbbfa6');for(const y of[80,111])R(g,1,y,288,3,'#dccfb4');for(let y=54;y<140;y+=4)for(let x=(y%8)*2;x<288;x+=22)if(rnd(x,y)>.8)R(g,x+3,y,6,1,'#e6d9be');
 R(g,1,142,288,9,'#a89cb0');R(g,1,142,288,1,'#d8cfe0');for(let x=12;x<288;x+=16)R(g,x,143,1,8,'#7d7088');
 for(const y of[57,88,119])for(const x of[8,34,60,86,114,212,236,260]){FEN(g,x+2,y,18,16);if(y===119)for(let i=0;i<5;i++)R(g,x+3+i*4,y+15+(i&1),3,3,['#f25a6a','#ffd54a'][i&1])}
 /* Treppenhaus */R(g,143,0,66,152,K);R(g,144,1,64,150,'#5b93cf');R(g,144,1,8,150,'#8cb8e4');R(g,200,1,8,150,'#3e6fa8');R(g,144,1,64,4,'#b8d4f0');for(let y=12;y<150;y+=10)R(g,144,y,64,1,'#4c82bc');
 disc(g,176,26,15,K);disc(g,176,26,13,'#ffcf4a');disc(g,176,26,11,'#fffdf2');for(const[a,b]of[[0,-9],[0,9],[-9,0],[9,0]])R(g,176+a,26+b,1,1,K);R(g,176,19,1,8,K);R(g,176,26,6,1,'#c23b3b');
 FEN(g,156,52,40,30);R(g,153,93,46,14,K);R(g,154,94,44,12,'#2f8a45');word(g,'SCHULE',159,97,'#fff');
 R(g,158,111,36,41,K);R(g,159,112,34,40,'#fff8ec');R(g,161,116,30,36,K);for(const x of[162,176]){R(g,x,117,14,35,'#2f8f86');R(g,x,117,2,35,'#4fc4b4');R(g,x+2,120,10,14,K);R(g,x+3,121,8,12,'#a8e4ff');R(g,x+4,123,2,5,'#fff')}R(g,173,137,2,4,'#ffcf4a');R(g,177,137,2,4,'#ffcf4a')});
/* Mensa: dunkles Rippendach, große Glasfront */
const MENSA=make(160,130,g=>{R(g,0,0,160,72,K);R(g,1,1,158,70,'#5a5560');for(let x=3;x<158;x+=12){R(g,x,1,7,70,'#7d7784');R(g,x,1,2,70,'#a29caa');R(g,x+7,1,2,70,'#403c48')}R(g,1,1,158,2,'#b8b2c0');for(let x=10;x<150;x+=12){R(g,x,58,4,4,'#c8d8e4')}
 R(g,3,70,154,60,K);R(g,4,71,152,58,'#f0dcb8');R(g,4,71,152,4,'#c4a878');R(g,4,121,152,8,'#a89cb0');FEN(g,10,92,46,28,0);FEN(g,104,92,46,28,0);R(g,49,76,62,13,K);R(g,50,77,60,11,'#c8562e');word(g,'MENSA',66,79,'#fff');
 FEN(g,64,92,32,28,0);
 /* Eingang zum Schulvorplatz: Vordach an der rechten Seite */
 R(g,120,14,40,38,K);R(g,121,15,38,36,'#c8562e');R(g,156,15,3,36,'#f0a070');for(const y of[21,43])R(g,121,y,38,1,'#9a3c1c');R(g,121,26,35,13,'#9a3c1c');word(g,'MENSA',124,30,'#fff')});
/* Turnhalle: großes helles Dach mit Oberlichtern, links der niedrige Eingangsbau */
const HALLE=make(224,234,g=>{DACH(g,0,14,50,134,['#efe4d0','#d9ccb4','#b3a488']);for(const y of[34,70,106])R(g,18,y,9,6,'#f8f4ea');
 R(g,0,146,50,40,K);R(g,1,147,48,38,'#efe4d0');R(g,1,147,48,3,'#c4b698');R(g,1,178,48,7,'#a89cb0');FEN(g,9,156,30,14);
 /* Eingang zum Schulhof: blaues Vordach von oben gesehen */
 R(g,3,12,44,26,K);R(g,4,13,42,24,'#3b78b8');R(g,4,13,42,3,'#8cb8e4');for(const x of[13,24,35])R(g,x,16,1,8,'#2b5f98');R(g,4,25,42,12,'#2b5f98');word(g,'HALLE',10,28,'#fff');
 DACH(g,48,0,176,180,['#f4f6f4','#d3dad6','#9aa6a2']);for(let y=18;y<168;y+=3)R(g,54,y,164,1,'#c9d1cd');for(const y of[26,58,90,122,154])for(const x of[70,92,114,186]){R(g,x,y,11,6,'#8a9692');R(g,x+1,y+1,9,4,'#fff')}for(const y of[40,72,104,136]){R(g,140,y,38,6,K);R(g,141,y+1,36,4,'#4a5458')}R(g,132,5,2,170,'#aab4b0');
 R(g,48,178,176,56,K);R(g,49,179,174,54,'#dfe6ea');for(let x=53;x<222;x+=6)R(g,x,179,1,46,'#c3ccd2');R(g,49,179,174,4,'#3b78b8');R(g,49,225,174,8,'#a89cb0');for(const x of[58,86,166,194])FEN(g,x,190,22,12);R(g,102,205,68,15,K);R(g,103,206,66,13,'#2b5f98');word(g,'TURNHALLE',109,210,'#fff')});
const PLATTE=make(32,20,g=>{R(g,3,12,3,8,K);R(g,26,12,3,8,K);R(g,0,2,32,11,K);R(g,1,3,30,8,'#2f7a9a');R(g,1,3,30,1,'#fff');R(g,1,10,30,1,'#fff');R(g,1,7,30,1,'#8fc4d8');R(g,15,0,2,12,'#fff')});
const KORB=make(16,34,g=>{R(g,7,10,2,24,K);R(g,1,0,14,11,K);R(g,2,1,12,9,'#fff');R(g,5,4,6,4,'#e2503f');R(g,6,5,4,2,'#fff');R(g,5,10,6,1,'#e8803a');R(g,6,11,1,4,'#fff');R(g,9,11,1,4,'#fff')});
const ZAUN=make(16,24,g=>{for(const x of[0,15])R(g,x,0,1,24,'#4a6a5a');R(g,0,1,16,1,'#4a6a5a');R(g,0,21,16,1,'#4a6a5a');for(let i=0;i<20;i+=4)for(let x=0;x<16;x++){if((x+i)%4===0){R(g,x,2+i%20,1,1,'#7fa08c');R(g,x,4+i%18,1,1,'#7fa08c')}}});
/* Hinterer Schulhof: Laube, Picknicktisch, Baumstumpf, Volleyballnetz */
const LAUBE=make(112,92,g=>{R(g,8,44,96,40,K);R(g,9,45,94,38,'#3a2a20');for(let x=12;x<100;x+=8)R(g,x,46,1,24,'#5a4230');for(let y=50;y<70;y+=8)R(g,10,y,92,1,'#5a4230');
 R(g,33,48,46,24,K);R(g,34,49,44,22,'#b8834e');R(g,36,51,40,18,'#2c6a48');R(g,40,55,16,1,'#e8f4ec');R(g,40,59,24,1,'#e8f4ec');R(g,40,63,12,1,'#e8f4ec');R(g,64,54,8,8,'#e8f4ec');R(g,65,55,6,6,'#2c6a48');
 for(let y=0;y<4;y++)R(g,6,74+y*4,100,4,y&1?'#a8743f':'#b8834e');R(g,5,73,102,1,K);R(g,5,90,102,2,K);
 for(const x of[7,30,78,101]){R(g,x-1,40,6,50,K);R(g,x,40,4,49,'#c08a54');R(g,x,40,1,49,'#e0b07a')}
 for(let y=0;y<44;y++){const w=8+y*1.1|0;R(g,56-w-1,y,2*w+2,1,K);R(g,56-w,y,2*w,1,y%7===6?'#7a3c24':y%7===0?'#d08a5c':'#b0623c');R(g,56+w*.4|0,y,w*.6|0,1,y%7===6?'#642e1a':'#964e2e')}for(let y=2;y<42;y+=7)for(let x=0;x<112;x+=9)if(Math.abs(x+(y%2)*4-56)<6+y*1.1)R(g,x+(y%2)*4,y,1,5,'#7a3c24');R(g,3,43,106,3,K);R(g,4,43,104,2,'#e0b07a');
 for(let i=0;i<22;i++){const x=6+rnd(i,2)*28|0;disc(g,x,42+rnd(i,5)*16*(1-x/40)|0,3,['#2f8a45','#4fae4c','#7cc95e'][i%3])}});
const TISCH=make(48,28,g=>{for(const y of[0,20]){R(g,2,y,44,7,K);R(g,3,y+1,42,4,'#c47c46');R(g,3,y+1,42,1,'#e8a86c')}R(g,8,7,3,14,K);R(g,37,7,3,14,K);R(g,0,7,48,11,K);R(g,1,8,46,8,'#d8925a');R(g,1,8,46,1,'#f0b880');R(g,1,12,46,1,'#a8643a')});
const STUMPF=make(16,14,g=>{R(g,2,4,12,10,K);R(g,3,5,10,8,'#8a5a34');R(g,3,5,3,8,'#b07a48');R(g,1,1,14,6,K);R(g,2,2,12,4,'#e8c48c');R(g,5,3,6,2,'#c89a60')});
const NETZ=make(16,112,g=>{for(const y of[0,92]){R(g,5,y,6,20,K);R(g,6,y+1,4,18,'#3b78b8');R(g,6,y+1,1,18,'#8cb8e4')}R(g,6,14,4,84,'#f4f4fa');for(let y=16;y<96;y+=4)R(g,6,y,4,1,'#8a94a8');R(g,7,14,1,84,'#8a94a8')});
/* ---------- Innenräume: Möbel ---------- */
const PC=make(16,26,g=>{box(g,0,11,16,13,['#f0c88a','#d0985a','#9a6334']);R(g,2,16,12,1,'#9a6334');R(g,1,24,3,2,K);R(g,12,24,3,2,K);box(g,1,0,14,11,['#f4f4fa','#c4c8d8','#8f95a6']);R(g,3,2,10,6,'#1c3560');R(g,4,3,5,1,'#6ff2e0');R(g,4,5,7,1,'#8fd05a');R(g,3,13,10,2,'#f4f4fa');R(g,3,14,10,1,'#8f95a6')});
const STOOL=make(16,16,g=>{R(g,3,4,10,5,K);R(g,4,4,8,4,'#e2503f');R(g,4,4,8,1,'#ff8a78');R(g,4,9,2,4,K);R(g,10,9,2,4,K)});
const LOCK=make(16,32,g=>{box(g,0,0,16,32,['#9fd0f0','#5a9fd0','#33689a']);R(g,3,4,10,1,'#33689a');R(g,3,6,10,1,'#33689a');R(g,3,8,10,1,'#33689a');R(g,11,16,2,4,'#ffcf4a');R(g,1,29,14,2,'#33689a')});
const PLANT=make(16,30,g=>{blob(g,[[8,8,6],[4,14,4],[12,14,4]],LEAF[0]);box(g,3,18,10,11,['#ff9a78','#d9654a','#96383a']);R(g,2,17,12,3,K);R(g,3,18,10,1,'#ff9a78')});
const CRATE=make(16,20,g=>{box(g,0,0,16,20,['#d8a066','#a8703c','#6f4524']);R(g,2,6,12,1,'#5d3520');R(g,2,13,12,1,'#5d3520');R(g,7,7,2,6,'#6f4524')});
const BARREL=make(16,22,g=>{R(g,2,0,12,22,K);R(g,1,4,14,14,K);R(g,3,1,10,20,'#a8703c');R(g,2,5,12,12,'#a8703c');R(g,4,2,3,18,'#d8a066');R(g,2,6,12,2,'#7f89a8');R(g,2,15,12,2,'#7f89a8')});
const DESK=make(32,24,g=>{box(g,0,6,32,16,['#d8925a','#a8643a','#743f22']);R(g,3,12,26,1,'#743f22');R(g,1,22,3,2,K);R(g,28,22,3,2,K);R(g,4,2,8,6,'#fff');R(g,5,4,6,1,'#7d7088');R(g,20,3,5,5,K);R(g,21,4,3,3,'#e2503f')});
const AUTOMAT=make(16,34,g=>{box(g,0,2,16,31,['#ffc46a','#e8803a','#a84c22']);R(g,1,0,14,4,K);R(g,2,1,12,2,'#fff8ec');R(g,4,1,2,1,'#e2503f');R(g,7,1,2,1,'#e2503f');R(g,10,1,2,1,'#e2503f');R(g,2,6,12,11,K);R(g,3,7,10,9,'#16324a');R(g,4,8,5,1,'#6ff2e0');R(g,4,10,8,1,'#ffcf4a');R(g,4,12,8,1,'#ffcf4a');R(g,4,14,3,1,'#6ff2e0');for(let i=0;i<3;i++)for(let j=0;j<2;j++)R(g,3+i*3,19+j*3,2,2,j?'#fff':'#fff8ec');R(g,12,19,2,5,'#4fc46a');R(g,3,26,10,3,K);R(g,5,28,6,3,'#fff');R(g,1,32,3,2,K);R(g,12,32,3,2,K)});
/* ---------- Gute Taten: Dinge zum Finden ---------- */
const TONNE=make(16,24,g=>{box(g,1,5,14,19,['#6fc47a','#3f9a4c','#2a6a36']);R(g,0,3,16,4,K);R(g,1,4,14,2,'#6fc47a');R(g,5,1,6,3,K);R(g,6,2,4,1,'#6fc47a');for(const x of[4,8,11])R(g,x,9,1,12,'#2a6a36')});
const BALL=make(12,12,g=>{disc(g,6,6,5,K);disc(g,6,6,4,'#fff');R(g,3,5,7,1,'#4a86e8');R(g,6,2,1,4,'#ffcf4a');R(g,4,7,1,3,'#ffcf4a');R(g,8,7,1,2,'#4a86e8')});
const DING={ball:BALL,
 schluessel:make(14,12,g=>{disc(g,4,5,4,K);disc(g,4,5,3,'#ffcf4a');disc(g,4,5,1,K);R(g,7,3,7,4,K);R(g,7,4,6,2,'#ffcf4a');R(g,9,6,2,3,K);R(g,12,6,2,3,K);R(g,9,6,1,2,'#d09a28');R(g,12,6,1,2,'#d09a28')}),
 heft:make(12,14,g=>{R(g,0,0,12,14,K);R(g,1,1,10,12,'#e2503f');R(g,1,1,2,12,'#9c2c38');R(g,4,3,6,4,'#fff');R(g,5,4,4,1,'#7d7088');R(g,11,2,1,11,'#fff')}),
 dose:make(10,12,g=>{R(g,1,1,8,11,K);R(g,2,2,6,9,'#e2503f');R(g,2,5,6,3,'#fff');R(g,2,2,6,1,'#c8d0e0')}),
 papier:make(12,10,g=>{disc(g,6,5,4,K);disc(g,6,5,3,'#fff');R(g,4,4,3,1,'#b8b0c8');R(g,6,6,2,1,'#b8b0c8')}),
 tuete:make(12,12,g=>{R(g,1,2,10,10,K);R(g,2,3,8,8,'#f2b830');R(g,2,3,8,2,'#fff0b0');R(g,4,6,4,3,'#e2503f')})};
/* art, Karte, x, y, Nummer der guten Tat, Bild */
const GLANZ=[1,3,2].map(n=>make(7,7,g=>{R(g,3,3-n,1,2*n+1,'#fff');R(g,3-n,3,2*n+1,1,'#fff')}));
const FUND=[['m0','hof',17,30,0,'dose'],['m1','hof',25,15,0,'papier'],['m2','hof',40,12,0,'tuete'],['m3','hof',60,12,0,'dose'],['m4','hof',8,18,0,'papier'],['ball','hof',4,20,1,'ball'],['schluessel','og',1,4,2,'schluessel'],['heft','hof',58,20,3,'heft']];
const daLiegt=f=>f[1]===M.id&&!STAND.taten[f[4]]&&!STAND.hat[f[0]],muell=()=>FUND.filter(f=>f[4]===0&&STAND.hat[f[0]]).length;
/* Text für Figuren, die etwas vermissen: gesucht wird einmalig zurückgegeben */
const bringt=(nr,was,danke,sonst)=>()=>{if(STAND.hat[was]&&!STAND.taten[nr]){STAND.taten[nr]=1;return danke}return sonst(!!STAND.taten[nr])};
/* ---------- Karten ---------- */
/* Fortschritt. Gespeichert wird er mit dem Code am Lernpass-Automaten. */
const STAND={keller:[],taten:[],hat:{},gesichert:'',rek:{},pc:{},robo:false,start:false,emil:false,nora:false,juri:false};
const MAPS={};let M,P={x:27,y:17,px:27,py:17,d:'up',t:0,mv:0},mode='title',lock=false;
const neu=(id,name,w,h)=>{const m=MAPS[id]={id,name,w,h,bg:mkc(w*16,h*16),so:new Set(),ob:[],ac:{},wa:{},np:[],li:[],fl:[],wt:[],gr:new Set()};m.g=m.bg.getContext('2d');
 m.wall=(x,y,a=1,b=1)=>{for(let i=0;i<a;i++)for(let j=0;j<b;j++)m.so.add((x+i)+','+(y+j))};
 m.put=(img,x,y,a=1,b=1,dx=0,dy=0)=>{m.ob.push({img,px:x*16+dx,py:(y+1)*16-img.height+dy,z:(y+1)*16});if(a)m.wall(x,y-b+1,a,b)};
 m.act=(x,y,who,t)=>m.ac[x+','+y]=[who,t];m.warp=(x,y,to)=>{m.wa[x+','+y]=to;m.so.delete(x+','+y)};
 m.who=(fig,x,y,d,who,t)=>{const n={fig,x,y,d,b:d,who,t};m.np.push(n);m.wall(x,y);m.act(x,y,who,t);m.ac[x+','+y].n=n};return m};
const BALD='Hier entsteht ein neuer Lernbereich. Kommt bald!';
{/* Schulhof: Schule oben, Mensa links, Turnhalle unten, Sportplatz unten links, Feld rechts */
 const BR=67,HO=41,m=neu('hof','Schulhof',BR,HO),g=m.g,path=new Set(),W=new Set(),feld=new Set(),frei=new Set(),RE=(S,x,y,a,b)=>{for(let i=0;i<a;i++)for(let j=0;j<b;j++)S.add((x+i)+','+(y+j))},has=(S,x,y)=>S.has(x+','+y);
 /* gepflastert */RE(path,14,11,28,3);RE(path,16,14,4,24);RE(path,4,18,12,3);RE(path,19,21,4,2);RE(path,25,14,6,2);RE(path,42,11,21,2);
 /* begehbar */for(const k of path)frei.add(k);RE(frei,16,14,26,8);RE(frei,16,22,7,1);RE(frei,42,7,21,15);
 RE(W,36,17,5,4);
 for(let y=0;y<HO;y++)for(let x=0;x<BR;x++){const a=x*16,b=y*16;R(g,a,b,16,16,(x+y)&1?'#86d06c':'#8ed873');for(let i=0;i<3;i++){const u=a+rnd(x,y,i)*13|0,v=b+2+rnd(x,y,i+5)*12|0;R(g,u,v,1,2,'#5fae55');R(g,u+2,v,1,2,'#5fae55');R(g,u+1,v+1,1,1,'#b4ec90')}}
 /* Feld: Ackerreihen mit Fahrspuren */
 for(let y=23;y<HO;y++)for(let x=35;x<BR;x++)feld.add(x+','+y);for(const k of feld){const[x,y]=k.split(',').map(Number),a=x*16,b=y*16;R(g,a,b,16,16,'#4f9a3c');for(let i=0;i<16;i+=4){R(g,a,b+i,16,1,'#3c8030');for(let q=0;q<3;q++)R(g,a+(rnd(x,y,i+q)*14|0),b+i+1,2,1,'#7cc45a')}}
 for(let y=12*16;y<HO*16;y++)for(const o of[0,9]){const x=58*16+o-Math.round((y-192)*.28);if(has(feld,x>>4,y>>4))R(g,x,y,2,1,'#c9c08a')}
 const area=(S,f,edge,cut)=>{for(const k of S){const[x,y]=k.split(',').map(Number),a=x*16,b=y*16;f(a,b,x,y);const n=!has(S,x,y-1),s=!has(S,x,y+1),w=!has(S,x-1,y),e=!has(S,x+1,y);if(n)R(g,a,b,16,2,edge);if(s)R(g,a,b+14,16,2,edge);if(w)R(g,a,b,2,16,edge);if(e)R(g,a+14,b,2,16,edge);for(const[c,u,v]of[[n&&w,a,b],[n&&e,a+12,b],[s&&w,a,b+12],[s&&e,a+12,b+12]])if(c){R(g,u,v,4,4,cut);R(g,u===a?u+2:u,v===b?v+2:v,2,2,edge)}}};
 area(path,(a,b,x,y)=>{R(g,a,b,16,16,'#e6dccb');R(g,a,b,8,8,(x+y)&1?'#ded3c0':'#ebe2d3');R(g,a+8,b+8,8,8,(x+y)&1?'#d9cdb8':'#e2d7c5');R(g,a,b+7,16,1,'#d0c4ae');R(g,a+7,b,1,16,'#d0c4ae')},'#b9ab92','#8ed873');
 area(W,(a,b,x,y)=>{R(g,a,b,16,16,'#3f8fe0');m.wt.push([a,b])},'#7d7088','#8ed873');
 for(const k of W){const[x,y]=k.split(',').map(Number);if(!has(W,x,y-1)){R(g,x*16,y*16,16,7,'#a89cb0');R(g,x*16,y*16,16,2,'#d8cfe0');R(g,x*16,y*16+7,16,2,'#2b62b0')}}
 /* Sportplatz: nur zum Anschauen */
 {const a=3*16,b=24*16,w=10*16,h=12*16,L=(x,y,w,h)=>R(g,x,y,w,h,'#f6eef0');R(g,0,22*16,34,19*16,'#a8404a');for(let i=0;i<4;i++)R(g,2+i*10,22*16,1,19*16,'#e8c8cc');R(g,a-2,b-2,w+4,h+4,'#7a2c38');R(g,a,b,w,h,'#c24a56');for(let i=0;i<120;i++)R(g,a+rnd(i,1)*w|0,b+rnd(i,2)*h|0,2,1,'#b03e4a');
  L(a+6,b+6,w-12,1);L(a+6,b+h-7,w-12,1);L(a+6,b+6,1,h-12);L(a+w-7,b+6,1,h-12);L(a+6,b+h/2,w-12,1);for(let i=0;i<360;i+=6){const q=i/57.3;L(a+w/2+Math.cos(q)*18|0,b+h/2+Math.sin(q)*18|0,2,1)}for(const y of[b+6,b+h-38]){L(a+w/2-24,y,1,32);L(a+w/2+24,y,1,32);L(a+w/2-24,y===b+6?y+31:y,49,1)}
  R(g,34,37*16,14*16-34,4*16,'#7cc95e');for(let x=0;x<11;x++)if(x&1)R(g,34+x*16,37*16,16,64,'#74c056');L(34,37*16+4,190,1)}
 /* Volleyballfeld aus Sand */
 {const a=45*16,b=14*16,w=9*16,h=6*16;R(g,a-2,b-2,w+4,h+4,'#b89a5c');R(g,a,b,w,h,'#f0dca0');for(let i=0;i<170;i++)R(g,a+rnd(i,3)*(w-2)|0,b+rnd(i,4)*(h-1)|0,2,1,['#dcc27c','#fff0c0'][i&1]);for(const[x,y,p,q]of[[6,6,w-12,2],[6,h-8,w-12,2],[6,6,2,h-12],[w-8,6,2,h-12]])R(g,a+x,b+y,p,q,'#3b78b8')}
 /* Gebäude */
 m.put(SCHOOL,17,10,0);m.put(MENSA,4,17,0);m.put(HALLE,20,36,0);
 for(let y=-1;y<=HO;y++)for(let x=-1;x<=BR;x++)if(!frei.has(x+','+y)||W.has(x+','+y))m.wall(x,y);
 m.warp(27,10,['flur',10,8,'up']);m.warp(28,10,['flur',11,8,'up']);m.warp(38,10,['flur',17,8,'up']);m.warp(39,10,['flur',18,8,'up']);R(g,38*16-4,176,40,5,'#a89cb0');R(g,38*16-4,176,40,1,'#fff');R(g,27*16-4,176,40,5,'#a89cb0');R(g,27*16-4,176,40,1,'#fff');
 {const a=14*16,b=11*16+6;R(g,a,b,13,32,K);R(g,a,b+1,12,30,'#c23b3b');R(g,a+1,b+3,9,26,'#e2503f');for(let i=0;i<4;i++)R(g,a+4+i,b+16-i,1,2*i+1,'#ffe680')}for(const y of[11,12,13]){m.act(13,y,'Mensa',['Hier riecht es gut! Aber die Mensa hat noch geschlossen. Kommt bald!'])}{const a=20*16+8,b=22*16+4;R(g,a,b,32,12,K);R(g,a+1,b+1,30,11,'#c23b3b');R(g,a+3,b+2,26,9,'#e2503f');for(let i=0;i<4;i++)R(g,a+12+i,b+4+i,8-2*i,1,'#ffe680')}for(const x of[20,21,22])m.warp(x,23,['halle',10,2,'down']);
 /* Bäume: dicht zur Straße hin, locker auf dem Hof */
 let q=0;const tree=(x,y)=>m.put(TREE[q++&1],x,y,2,2,-1);
 for(const y of[2,4,6,8])for(let x=y%4?-1:0;x<BR;x+=2){if(x>=15&&x<42&&y>4||x>=42&&y>6)continue;if(x>=3&&x<14&&y>8)continue;tree(x,y)}for(const y of[10,12])for(const x of[0,2])if(!(x===2&&y===12))tree(x,y);tree(14,10);tree(1,14);tree(1,17);tree(1,20);
 for(let x=17;x<34;x+=2)tree(x,40);for(let x=16;x<34;x+=2)tree(x,39);
 for(const y of[24,27,30,33,36])tree(14,y);
 for(const[x,y]of[[21,15],[32,15],[23,21],[30,20],[34,22],[39,15]])tree(x,y);
 for(let x=36;x<63;x++)m.put(BUSH,x,22);for(let y=8;y<23;y+=2)for(const x of[63,65])tree(x,y);
 /* hinterer Schulhof */
 for(const[x,y]of[[43,9],[53,9],[60,9],[42,16],[43,21],[61,14],[54,21]])tree(x,y);
 m.put(NETZ,49,19,1,6,0,2);m.put(TISCH,46,8,3,1);m.put(TISCH,49,10,3,1);m.put(TISCH,56,8,3,1);m.put(BENCH,46,21,2);m.put(BENCH,50,21,2);
 m.put(LAUBE,55,17,7,3);for(const y of[19,21])for(const x of[56,57,59,60])m.put(STUMPF,x+(y===21?0:0),y);m.put(SIGN,62,18);m.act(62,18,'Schild',['Das grüne Klassenzimmer: Unterricht an der frischen Luft. Kommt bald!']);for(const x of[57,58,59])m.act(x,17,'Tafel',['Hier draußen entsteht ein neuer Lernbereich. Kommt bald!']);
 m.put(LAMP,44,13,1,1,2);m.put(LAMP,53,13,1,1,2);for(const[x,y,c]of[[45,10,2],[52,7,1],[59,10,0],[62,11,3],[43,14,1],[62,20,2],[55,9,3],[44,20,0]])if(!path.has(x+','+y))m.fl.push([x*16,y*16,c]);
 for(let x=2;x<14;x++){m.put(ZAUN,x,22);m.put(ZAUN,x,36)}m.put(KORB,7,24,0);m.put(KORB,7,35,0);
 /* hohes Gras, in dem der Roboter wohnt */
 for(const[x0,y0,x1,y1]of[[20,17,23,20],[31,16,34,20],[25,19,28,21]])for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const k=x+','+y;if(path.has(k)||W.has(k)||m.so.has(k)||(x+y*3)%11===0&&(x===x0||x===x1))continue;m.gr.add(k);g.drawImage(GRAS,x*16,y*16)}
 for(const[x,y,c]of[[20,14,1],[29,17,2],[34,14,3],[35,15,0],[41,17,1],[41,20,2],[35,21,3],[33,14,1],[25,18,0],[29,21,1]])m.fl.push([x*16,y*16,c]);
 m.put(BENCH,36,15,2);m.put(BENCH,5,19,2);m.put(BENCH,10,19,2);m.put(BENCH,23,14,2);m.put(PLATTE,24,17,2);m.put(LAMP,15,14,1,1,2);m.put(LAMP,35,13,1,1,2);m.put(LAMP,16,29,1,1,2);m.put(BUSH,26,11);m.put(BUSH,29,11);m.put(BUSH,18,11);m.put(BUSH,33,11);
 m.put(TONNE,31,14);m.act(31,14,'Mülleimer',()=>{const n=muell();if(STAND.taten[0])return['Hier ist alles sauber. Gut gemacht!'];if(n===5){STAND.taten[0]=1;return['Alles eingeworfen. Der Schulhof ist wieder sauber!']}return[n?`Du hast ${n} von 5 Stücken Müll. Such noch weiter!`:'Auf dem Schulhof liegen 5 Stücke Müll herum. Sammle sie ein und bring sie hierher!']});
 m.put(SIGN,24,11);m.act(24,11,'Schild',['Schule. Erdgeschoss: Klasse 7. Keller: Klasse 8. Obergeschoss: Klasse 9 und 10.']);
 m.put(SIGN,15,17);m.act(15,17,'Schild',['Oben links: Eingang zur Mensa. Weiter unten rechts: Turnhalle mit Minispielen.']);m.put(SIGN,16,22);m.act(16,22,'Schild',['Sportplatz. Heute nur zum Zuschauen!']);
 m.put(AUTOMAT,30,11);m.ac['30,11']=['Lernpass-Automat',null,'automat'];
 m.who('mia',30,16,'left','Mia',['Hallo! Bist du neu hier?','Geh einfach zur Schule und durch die grüne Tür. Drinnen warten die Lernräume.','Hast du schon einen Code? Dann gib ihn am Automaten neben dem Eingang ein.']);
 m.who('rico',21,12,'right','Rico',['Na, Lust auf eine Runde Schere, Stein, Papier?']);m.np[m.np.length-1].duell=true;
 m.who('lea',47,16,'right','Lea',bringt(1,'ball',['Unser Volleyball! Wo hast du den denn gefunden? Danke!'],ok=>ok?['Spielst du mit? Uns fehlt noch jemand am Netz!']:['Unser Volleyball ist weg! Der Wind hat ihn in Richtung Mensa geweht.']));m.who('paul',51,17,'left','Paul',bringt(1,'ball',['Der Ball! Danke, jetzt können wir endlich spielen!'],ok=>[ok?'Achtung, Aufschlag!':'Volleyball ohne Ball ist ziemlich langweilig.','Gleich haben wir Unterricht im grünen Klassenzimmer. Da drüben bei der Laube.']));
 m.who('tom',35,18,'right','Tom',['Ich schaue gern aufs Wasser. Danach lerne ich viel besser.','Hast du das gehört? Im hohen Gras piept manchmal etwas …']);
}
const raum=(m,F,W,T)=>{const g=m.g;for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const a=x*16,b=y*16;if(y<2){R(g,a,b,16,16,W[1]);if(y===0){R(g,a,b,16,5,T);R(g,a,b+5,16,1,K);R(g,a,b+6,16,1,W[0])}else{R(g,a,b+9,16,7,W[2]);R(g,a,b+8,16,1,W[0]);R(g,a,b+15,16,1,K)}}
 else{R(g,a,b,16,16,F[(x+y)&1]);R(g,a,b,16,1,F[2]);R(g,a,b,1,16,F[2]);if(y===2)R(g,a,b,16,3,'#0002')}}
 m.wall(0,0,m.w,2);m.wall(0,0,1,m.h);m.wall(m.w-1,0,1,m.h);m.wall(0,m.h-1,m.w,1);R(g,0,0,10,m.h*16,T);R(g,10,6,1,m.h*16,K);R(g,m.w*16-10,0,10,m.h*16,T);R(g,m.w*16-11,6,1,m.h*16,K);R(g,0,m.h*16-10,m.w*16,10,T);R(g,10,m.h*16-11,m.w*16-20,1,K)};
const mat=(m,x,to)=>{const g=m.g,y=(m.h-1)*16;R(g,x*16-1,y-1,34,17,K);R(g,x*16,y,32,16,'#c23b3b');R(g,x*16+2,y+2,28,12,'#e2503f');for(let i=0;i<4;i++)R(g,x*16+12+i,y+5+i,8-2*i,1,'#ffe680');m.warp(x,m.h-1,to[0]);m.warp(x+1,m.h-1,to[1]);};
const tuer=(g,x,c)=>{R(g,x-2,1,36,31,K);R(g,x-1,2,34,30,'#fff8ec');R(g,x+1,4,30,28,K);for(const u of[2,17]){R(g,x+u,5,13,27,c[1]);R(g,x+u,5,2,27,c[0]);R(g,x+u+3,8,8,10,K);R(g,x+u+4,9,6,8,'#a8e4ff');R(g,x+u+5,10,2,3,'#fff')}R(g,x+13,20,2,3,'#ffcf4a');R(g,x+18,20,2,3,'#ffcf4a')};
const fahne=(g,x,n,c)=>{R(g,x,5,16,23,K);R(g,x+1,6,14,18,c[1]);R(g,x+1,6,3,18,c[0]);R(g,x+1,24,5,3,c[1]);R(g,x+10,24,5,3,c[1]);zahl(g,n,x+8,11,'#fff')};
/* Treppen: 2 Felder breit, x in Pixeln */
const treppe=(g,x,hoch)=>{R(g,x-2,1,36,31,K);R(g,x-1,2,34,30,'#fff8ec');R(g,x+1,4,30,28,hoch?'#f7e6b8':'#120e1c');
 for(let i=0;i<6;i++){const c=(hoch?['#8f6a4c','#a67d58','#bd9166','#d2a677','#e6bd8c','#f6d6a6']:['#8f84a8','#7a6e94','#61567c','#483f64','#332c4c','#231d38'])[i],w=hoch?30-i*2:30-i*4,a=hoch?i:i*2;R(g,x+1+a,28-i*4,w,4,c);R(g,x+1+a,28-i*4,w,1,hoch?'#fff0cc':'#b8adcc')}
 for(const u of[3,28]){R(g,x+u-1,hoch?10:14,3,hoch?22:18,K);R(g,x+u,hoch?11:15,1,hoch?21:17,'#ffcf4a')}};
const laeufer=(g,x0,x1,mx,y1,c)=>{const q=(x,y,w,h)=>R(g,x,y,w,h,'#ffcf4a');q(x0,64,x1-x0,16);q(mx,32,32,y1-32);R(g,x0+3,67,x1-x0-6,10,c);R(g,mx+3,32,26,y1-32,c);R(g,mx,67,mx+32===x1?29:32,10,c)};
{/* Erdgeschoss */
 const m=neu('flur','Erdgeschoss · Klasse 7',22,10),g=m.g;raum(m,['#f2e6cc','#e6d5b4','#cfba94'],['#fff6dc','#f0dca8','#d69a62'],'#6d5a7c');laeufer(g,64,320,160,144,'#3f7fc0');
 tuer(g,64,['#7ac4ff','#3b86c8']);fahne(g,100,'7',['#7ac4ff','#2f74b4']);m.warp(4,1,['pc',6,8,'up']);m.warp(5,1,['pc',7,8,'up']);m.act(6,1,'Schild',['PC-Kabinett: Informatik für Klasse 7.']);
 R(g,129,5,14,23,K);R(g,130,6,12,21,'#ffcf4a');R(g,132,8,8,17,'#a8d8ee');R(g,133,9,3,6,'#fff');m.act(8,1,'Spiegel',['Das bist du! Umziehen kannst du dich an den Spinden.']);
 R(g,156,8,40,17,K);R(g,157,9,38,15,'#c98a52');for(const[x,y,w,c]of[[160,11,9,'#fff'],[172,12,8,'#ffe680'],[183,11,9,'#a8e4ff'],[161,18,8,'#c8f0a8'],[174,18,9,'#ffb0b8']]){R(g,x,y,w,5,c);R(g,x+1,y+2,w-3,1,'#7d7088')}
 for(const x of[10,11])m.act(x,1,'Pinnwand',['Heute in der Lernwelt: Das PC-Kabinett (Klasse 7) und der Keller (Klasse 8) sind offen! Der Raum für Klasse 9 wird gerade eingerichtet.']);
 m.put(AUTOMAT,12,2);m.ac['12,2']=['Lernpass-Automat',null,'automat'];
 /* Treppenhaus */treppe(g,224,0);treppe(g,288,1);m.warp(14,1,['keller',2,2,'down']);m.warp(15,1,['keller',2,2,'down']);m.warp(18,1,['og',18,2,'down']);m.warp(19,1,['og',19,2,'down']);
 for(const x of[1,2]){m.put(LOCK,x,2);m.ac[x+',2']=['Spind',null]}
 m.put(PLANT,1,8);m.put(PLANT,20,8);m.put(BENCH,5,8,2);m.put(BENCH,14,8,2);mat(m,10,[['hof',27,11,'down'],['hof',28,11,'down']]);mat(m,17,[['hof',38,11,'down'],['hof',39,11,'down']]);
 m.who('frau',8,5,'down','Frau Linde',['Willkommen in unserer Schule!','Hier unten ist Klasse 7. Rechts im Treppenhaus geht es runter in den Keller zu Klasse 8 und hoch zu Klasse 9 und 10.','Möchtest du dich umziehen? Dann geh zu den Spinden ganz links.','Und bevor du gehst: Hol dir am Automaten neben der Pinnwand deinen Code. Sonst ist dein Stand weg!']);
}
{/* Obergeschoss */
 const m=neu('og','Obergeschoss · Klasse 9 und 10',22,8),g=m.g;raum(m,['#ece4f2','#ddd2e8','#bfb0d0'],['#fbf4ff','#e4d6f0','#a98cc4'],'#54457a');laeufer(g,64,320,288,80,'#7a50c0');
 tuer(g,64,['#b890f0','#7a50c0']);fahne(g,100,'9',['#b890f0','#6a42ac']);m.warp(4,1,['neun',6,8,'up']);m.warp(5,1,['neun',7,8,'up']);m.act(6,1,'Schild',['Informatik für Klasse 9.']);
 tuer(g,144,['#b8b2c4','#847c94']);R(g,142,17,36,5,K);for(let i=0;i<34;i++)R(g,143+i,18,1,3,(i>>2)&1?'#e2503f':'#fff');fahne(g,180,'10',['#b8b2c4','#847c94']);for(const x of[9,10,11])m.act(x,1,'Schild',['Raum für Klasse 10. Noch nicht eröffnet.']);
 for(const x of[208,242]){R(g,x,4,30,21,K);R(g,x+1,5,28,19,'#fff');for(const u of[3,16]){R(g,x+u,7,11,15,'#7ec8f0');R(g,x+u,17,11,5,'#5dba4c');R(g,x+u+2,9,5,2,'#fff')}}for(const x of[13,14,15,16])m.act(x,1,'Fenster',['Von hier oben siehst du den ganzen Schulhof.']);
 treppe(g,288,0);m.warp(18,1,['flur',18,2,'down']);m.warp(19,1,['flur',19,2,'down']);m.act(17,1,'Treppenhaus',['Treppe runter: Erdgeschoss und Keller.']);m.act(20,1,'Treppenhaus',['Treppe runter: Erdgeschoss und Keller.']);
 m.put(PLANT,1,2);m.put(PLANT,1,6);m.put(PLANT,20,6);m.put(BENCH,7,6,2);m.put(BENCH,13,6,2);
}
{/* Turnhalle mit drei Minispielen */
 const m=neu('halle','Turnhalle',22,13),g=m.g;raum(m,['#d9a25e','#d29a55','#bf8644'],['#fff8e8','#efe0c0','#3b78b8'],'#4a6a8c');
 const L=(x,y,w,h,c='#fff8ec')=>R(g,x,y,w,h,c);L(40,60,272,2);L(40,176,272,2);L(40,60,2,118);L(310,60,2,118);L(175,60,2,118);for(let i=0;i<360;i+=5){const q=i/57.3;L(176+Math.cos(q)*26|0,119+Math.sin(q)*26|0,2,2)}for(const[x,d]of[[42,1],[310,-1]]){const w=34*d;L(Math.min(x,x+w),96,34,2,'#3b78b8');L(Math.min(x,x+w),140,34,2,'#3b78b8');L(x+w,96,2,46,'#3b78b8')}
 tuer(g,160,['#7ab0e4','#3b78b8']);m.warp(10,1,['hof',21,22,'up']);m.warp(11,1,['hof',21,22,'up']);
 /* Sprossenwände */for(const x of[112,226]){R(g,x,3,34,28,K);R(g,x+1,4,32,26,'#d9a25e');for(let y=6;y<30;y+=5){R(g,x+3,y,28,2,'#8a5a34');R(g,x+3,y,28,1,'#f0c890')}for(const q of[1,16,30])R(g,x+q,4,3,26,'#a8703c')}
 /* 1: Körbe mit Stellenwerten */[['8',48],['4',70],['2',92]].forEach(([z,x])=>{R(g,x-1,4,20,15,K);R(g,x,5,18,13,'#fff');zahl(g,z,x+9,7,'#2b5f98');R(g,x+3,19,12,2,'#e8803a');for(let i=0;i<4;i++)R(g,x+4+i*3,21,1,6,'#fff')});
 const WAGEN=make(32,26,c=>{for(const[x,y]of[[6,6],[14,4],[22,6],[10,11],[19,11]]){disc(c,x,y,5,K);disc(c,x,y,4,'#e8803a');disc(c,x-1,y-2,1,'#ffb070')}R(c,1,12,30,2,K);for(let x=1;x<31;x+=5)R(c,x,12,2,10,'#7f89a8');R(c,1,20,30,2,K);for(const x of[5,25]){disc(c,x,23,2,K)}});
 const HUERDE=make(32,24,c=>{for(const x of[3,26]){R(c,x,4,3,18,K);R(c,x-2,21,7,3,K)}R(c,0,2,32,8,K);for(let x=1;x<31;x++)R(c,x,3,1,6,(x>>2)&1?'#e2503f':'#fff')});
 const PODEST=make(48,30,c=>{for(const[x,y,h,z,f]of[[0,12,18,'2','#aeb9d2'],[16,4,26,'1','#ffcf4a'],[32,16,14,'3','#d09060']]){R(c,x,y,17,h,K);R(c,x+1,y+1,15,h-1,f);R(c,x+1,y+1,15,2,'#fff8');zahl(c,z,x+8,y+4,K)}});
 const spiel=(x,y,n,k)=>m.ac[x+','+y]=[n,null,k];
 m.put(WAGEN,3,4,2);spiel(3,4,'Binärkörbe','koerbe');spiel(4,4,'Binärkörbe','koerbe');
 m.put(HUERDE,10,8,2);m.put(HUERDE,10,9,2);for(const x of[10,11])for(const y of[8,9])spiel(x,y,'Logik-Hürden','huerden');
 m.put(PODEST,16,4,3);for(const x of[16,17,18])spiel(x,4,'Sortier-Staffel','staffel');
 m.put(SIGN,5,4);m.act(5,4,'Schild',['Binärkörbe: Wirf so in die Körbe, dass die Summe stimmt!']);m.put(SIGN,12,9);m.act(12,9,'Schild',['Logik-Hürden: Spring nur, wenn die Aussage wahr ist!']);m.put(SIGN,19,4);m.act(19,4,'Schild',['Sortier-Staffel: Sortiere das Team mit möglichst wenigen Tauschungen!']);
 for(const[x,y]of[[1,11],[2,11],[18,11]])m.put(BENCH,x,y,2);
 m.who('sport',8,4,'down','Frau Sprung',()=>{const k=STAND.rek,z=[k.koerbe&&'Binärkörbe '+k.koerbe,k.huerden&&'Logik-Hürden '+k.huerden,k.staffel&&'Sortier-Staffel '+k.staffel].filter(Boolean);return['Willkommen in der Turnhalle! Hier trainieren wir Kopf und Beine.',z.length?'Deine Rekorde: '+z.join(', ')+'.':'Links Körbe, in der Mitte Hürden, rechts die Staffel. Stell dich davor und leg los!']});
}
{/* PC-Kabinett */
 const m=neu('pc','PC-Kabinett · Klasse 7',14,10),g=m.g;raum(m,['#c4d6e6','#b4c8dc','#98b0c8'],['#f4fbff','#d4e6f2','#8fb0cc'],'#4a5878');
 R(g,70,3,84,24,K);R(g,71,4,82,22,'#f4f4fa');R(g,74,7,76,16,'#1c3560');word(g,'PC',80,10,'#6ff2e0',2);for(const[y,w]of[[10,30],[13,20],[16,34]])R(g,108,y,w,1,'#8fd05a');for(const x of[4,5,6,7,8,9])m.act(x,1,'Tafel',['Heute: Ordnung am Computer. Setz dich an einen Rechner und öffne den Verzeichnisbaum-Trainer!']);
 for(const x of[20,176]){R(g,x,4,28,19,K);R(g,x+1,5,26,17,'#fff');R(g,x+3,7,10,13,'#7ec8f0');R(g,x+15,7,10,13,'#7ec8f0');R(g,x+4,9,4,2,'#fff');R(g,x+16,9,4,2,'#fff')}
 let n=1;for(const y of[4,6])for(const x of[2,3,4,9,10,11]){g.drawImage(STOOL,x*16,(y+1)*16-3);m.put(PC,x,y);m.ac[x+','+y]=['Rechner '+n++,null,'schulpc']}
 m.put(PLANT,12,8);m.put(PLANT,1,8);mat(m,6,[['flur',4,2,'down'],['flur',5,2,'down']]);
 m.who('ben',12,5,'left','Ben',['Meine Dateien hießen früher alle „neu1“ und „neu2“. Ich habe nie etwas wiedergefunden!']);
 m.who('kabel',7,3,'down','Herr Kabel',()=>{const n=(STAND.pc.verzeichnisbaum||[]).length;return n>4?['Alle Übungen geschafft! Jetzt herrscht hier endlich Ordnung. Danke!']:n?['Schon '+n+' von 5 Übungen geschafft. Setz dich ruhig wieder an einen Rechner!']:['Gut, dass du da bist! Auf den Schulrechnern herrscht Chaos.','Setz dich an einen Rechner und hilf mir beim Aufräumen!']});
}
{/* Raum für Klasse 9 */
 const m=neu('neun','Informatikraum · Klasse 9',14,10),g=m.g;raum(m,['#ead2b8','#dfc2a4','#c4a27e'],['#fbf4ff','#ddd0f0','#a48cc8'],'#4c3a6c');
 R(g,70,3,84,24,K);R(g,71,4,82,22,'#f4f4fa');R(g,74,7,76,16,'#2c2050');zahl(g,'9',87,11,'#ffcf4a');for(const[y,x,w,c]of[[10,100,24,'#b890f0'],[13,106,30,'#6ff2e0'],[16,106,20,'#6ff2e0'],[19,100,16,'#b890f0']])R(g,x,y,w,1,c);for(const x of[4,5,6,7,8,9])m.act(x,1,'Tafel',['Klasse 9: Die Lernprogramme werden gerade eingerichtet. Kommt bald!']);
 for(const x of[20,176]){R(g,x,4,28,19,K);R(g,x+1,5,26,17,'#fff');R(g,x+3,7,10,13,'#7ec8f0');R(g,x+15,7,10,13,'#7ec8f0');R(g,x+4,9,4,2,'#fff');R(g,x+16,9,4,2,'#fff')}
 let n=1;for(const[x,y]of[[2,4],[3,4],[10,4],[11,4],[2,7],[3,7],[10,7],[11,7]]){g.drawImage(STOOL,x*16,(y+1)*16-3);m.put(PC,x,y);m.act(x,y,'Rechner '+n++,['Hier starten bald die Lernprogramme für Klasse 9. Kommt bald!'])}
 m.put(DESK,6,3,2);for(const x of[6,7])m.act(x,3,'Lehrertisch',['Ein Stapel Hefte und eine Tasse Tee.']);m.put(PLANT,1,2);m.put(PLANT,12,2);
 mat(m,6,[['og',4,2,'down'],['og',5,2,'down']]);
}
{/* Keller */
 const m=neu('keller','Keller · Klasse 8',14,10),g=m.g;raum(m,['#8a7f98','#7e738e','#665c78'],['#a094bd','#75698f','#51477f'],'#2a2440');
 for(let y=6;y<32;y+=5)for(let x=(y%2)*8;x<224;x+=16){R(g,x,y+4,16,1,'#51477f');R(g,x,y,1,4,'#51477f')}R(g,0,0,224,5,'#2a2440');R(g,0,0,10,160,'#2a2440');R(g,214,0,10,160,'#2a2440');
 R(g,30,2,20,30,K);for(let i=0;i<5;i++){R(g,31,27-i*5,18,5,['#5a5074','#75698f','#8f84a8','#b0a4c8','#d8cfe0'][i]);R(g,31,27-i*5,18,1,'#efe8f8')}m.warp(2,1,['flur',14,2,'down']);
 /* Eisentür in den alten Teil des Kellers */R(g,92,0,40,32,K);R(g,93,1,38,30,'#8a93a8');R(g,93,1,38,2,'#c3cbe0');R(g,97,4,30,28,K);R(g,98,5,17,27,'#0d1a24');R(g,98,5,9,27,'#143a44');R(g,98,5,4,27,'#1f6a6c');
 R(g,107,4,20,28,K);R(g,108,5,18,27,'#5d6880');R(g,108,5,3,27,'#8a93a8');R(g,110,8,14,9,'#4a546a');R(g,110,20,14,9,'#4a546a');for(const y of[6,18,30])for(const x of[109,124])R(g,x,y,1,1,'#c3cbe0');R(g,109,17,2,4,'#ffcf4a');
 for(let i=0;i<5;i++)R(g,117-i,9+i,1+2*i,1,'#ffcf4a');R(g,117,10,1,2,K);R(g,117,13,1,1,K);
 for(let y=2;y<4;y++)R(g,96,y*16,24,16,y===2?'#4ac0b044':'#4ac0b01e');
 m.warp(6,1,['schulkeller']);m.warp(7,1,['schulkeller']);m.li=[[80,14],[144,14],[200,14]];
 for(const[i,x,y]of[[CRATE,11,3],[CRATE,12,3],[CRATE,12,4],[BARREL,1,8],[BARREL,2,8],[CRATE,1,7],[BARREL,12,8],[BARREL,11,8]])m.put(i,x,y);
 m.act(11,3,'Kiste',['Alte Informatikbücher. Ganz oben liegt „Programmieren für Anfänger“.']);
 m.who('haus',9,4,'left','Hausmeister Krause',bringt(2,'schluessel',['Mein Schlüsselbund! Du hast mir den Tag gerettet. Danke!'],ok=>[...(STAND.juri?['Alle drei sind wieder da! Und Herr Null auch. Du bist ein Held!']:STAND.nora?['Nora ist auch zurück! Nur Juri fehlt noch.']:STAND.emil?['Emil ist wieder da, großartig! Jetzt fehlen noch Nora und Juri.']:['Geh durch die Eisentür. Ich bin am Funkgerät.']),...(ok?[]:['Ach ja, mein Schlüsselbund ist weg. Zuletzt war ich ganz oben im Obergeschoss.'])]));
}
/* ---------- Ausgabe ---------- */
let S=3,W=0,H=0,cx=0,cy=0;
/* Zoom: -1 = weit, 0 = mittel, 1 = nah. Ganze Stufen, damit die Pixel scharf bleiben. */
let zoom=0;try{const z=+sessionStorage.getItem('lernwelt-zoom');if([-1,1].includes(z))zoom=z}catch(_){}
const zoomS=z=>Math.max(2,Math.round(Math.min(innerHeight/220,innerWidth/290))+z);
const size=()=>{const a=innerWidth,b=innerHeight;S=zoomS(zoom);W=Math.ceil(a/S);H=Math.ceil(b/S);cv.width=W;cv.height=H;cv.style.width=W*S+'px';cv.style.height=H*S+'px';const s=innerWidth};
addEventListener('resize',size);size();
const shade=mkc(1,1),sg=shade.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const DV={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1]},OPP={right:'left',left:'right',up:'down',down:'up'};
const BF=[...Array(5)].map((_,i)=>({x:380+i*60,y:236+i*22,c:['#fff','#ffd54a','#f08ad0'][i%3]}));
function flame(x,y,t){const f=(t/110+x|0)%3;R(X,x-2,y+4,4,8,K);R(X,x-1,y+4,2,7,'#8a5430');R(X,x-3,y-2,6,6,'#f0641e');R(X,x-2+(f===1),y-5,4,4,'#f0641e');R(X,x-1-(f===2),y-7+(f===0),2,3,'#ff9a2a');R(X,x-2,y-1,4,4,'#ffcf4a');R(X,x-1,y,2,3,'#fff6c0')}
function draw(t){const mw=M.w*16,mh=M.h*16,hx=Math.round(P.px*16),hy=Math.round(P.py*16),T=mode==='title',fx=T?440:hx,fy=T?95:hy;
 cx=mw<=W?Math.round((mw-W)/2):Math.max(0,Math.min(mw-W,fx+8-W/2|0));{/* In Räumen oben Platz für die Lernpass-Anzeige lassen */const o=M.id==='hof'?0:Math.ceil(82/S);cy=mh+2*o<=H?Math.round((mh-H)/2):mh+o<=H?-o:Math.max(-o,Math.min(mh-H,fy+8-H/2|0))}
 X.setTransform(1,0,0,1,0,0);R(X,0,0,W,H,'#16121f');X.setTransform(1,0,0,1,-cx,-cy);X.drawImage(M.bg,0,0);
 const vis=(x,y,w,h)=>x<cx+W&&x+w>cx&&y<cy+H&&y+h>cy,k=t/300|0;
 for(const[x,y]of M.wt)if(vis(x,y,16,16)){const o=(t/240+x*.7+y|0)%22;X.fillStyle='#8fd0ff';if(o<11)X.fillRect(x+2+o%5,y+5,7,1);if(o>9)X.fillRect(x+7-o%4,y+11,6,1);X.fillStyle='#2f78c8';X.fillRect(x+9-o%6,y+8,5,1)}
 for(const[x,y,c]of M.fl)if(vis(x,y,16,16))X.drawImage(FLOW[c][(k+(x>>4))&1],x,y);
 const Y=[];for(const o of M.ob)if(vis(o.px,o.py,o.img.width,o.img.height))Y.push([o.z,o.img,o.px,o.py]);
 const wer=(f,d,x,y,fr)=>{R(X,x+3,y+13,10,3,'#0003');R(X,x+2,y+14,12,1,'#0003');Y.push([y+16.5,f[d][fr],x,y-6])};
 for(const n of M.np){wer(FIG[n.fig],n.d,Math.round(n.x*16),Math.round(n.y*16),n.mv?(t/110|0)%4:0);if(n.ruf)Y.push([1e4,RUF,n.x*16,n.y*16-26])};if(mode!=='title')wer(FIG.kind,P.d,hx,hy,P.mv?(t/110|0)%4:0);
 for(const k of M.gr){const[x,y]=k.split(',').map(Number);if(!vis(x*16,y*16,16,16))continue;const da=mode!=='title'&&Math.abs(P.px-x)<.9&&Math.abs(P.py-y)<.9,q=da&&P.mv?((t/70|0)%2?1:-1):0;Y.push([y*16+16.8,GRAS,x*16+q,y*16+7,1])}
 if(STAND.robo&&mode!=='title'&&B.x!=null){const f=P.mv?P.t:1,x=B.fx+(B.x-B.fx)*f,y=B.fy+(B.y-B.fy)*f;if(Math.abs(x-P.px)+Math.abs(y-P.py)>.3){const a=Math.round(x*16),b=Math.round(y*16);R(X,a+3,b+13,10,3,'#0003');Y.push([b+16.3,BITK[B.d][P.mv||(t/500|0)%4===0?(t/120|0)&1:0],a,b-3])}}
 for(const f of FUND)if(daLiegt(f)){const i=DING[f[5]],x=f[2]*16+8-(i.width>>1),y=f[3]*16+14-i.height;R(X,x+1,y+i.height-1,i.width-2,2,'#0003');Y.push([f[3]*16+4,i,x,y]);const q=(t/160+f[2]*3|0)%14;if(q<3){const u=x+i.width-2,v=y;Y.push([1e4,GLANZ[q],u-3,v-3])}}
 if(M.id==='hof'&&STAND.taten[1]&&!calm){const q=t/900%2,a=q<1?q:2-q;Y.push([18*16,BALL,(47.4+4*a)*16|0,(16+a-1.2-Math.sin(q%1*Math.PI)*2.2)*16|0])}
 Y.sort((a,b)=>a[0]-b[0]);for(const o of Y)if(o[4])X.drawImage(o[1],0,7,16,9,o[2],o[3],16,9);else X.drawImage(o[1],o[2],o[3]);
 if(ruft){const b=(t/200|0)&1;X.drawImage(RUF,hx,hy-26-b)}
 if(M.id==='hof')for(const b of BF){const x=b.x+Math.sin(t/900+b.y)*46|0,y=b.y+Math.sin(t/600+b.x)*22|0,f=(t/140|0)&1;R(X,x-1-f,y-1,2,2,b.c);R(X,x+1+f,y-1,2,2,b.c);R(X,x+(f?1:0),y,1,2,K)}
 if(M.li.length){if(shade.width!==mw||shade.height!==mh){shade.width=mw;shade.height=mh}sg.globalCompositeOperation='source-over';sg.clearRect(0,0,mw,mh);sg.fillStyle='rgba(18,12,42,.48)';sg.fillRect(0,0,mw,mh);sg.globalCompositeOperation='destination-out';const f=(t/170|0)%2;for(const r of[52,38,24])for(const[x,y]of M.li)disc(sg,x,y+10,r+f,'rgba(0,0,0,.4)');for(const r of[46,30])disc(sg,112,26,r+f,'rgba(0,0,0,.4)');for(const r of[34,24])disc(sg,hx+8,hy+4,r,'rgba(0,0,0,.4)');X.drawImage(shade,0,0);for(const[x,y]of M.li)flame(x,y,t)}
 const n=ziel();if(n&&mode==='go'&&!P.mv&&!lock){const[x,y]=n,b=(t/250|0)&1;const u=x*16+4,v=y*16-20-b;R(X,u,v,9,10,K);R(X,u+1,v+1,7,8,'#fff');R(X,u+4,v+2,1,4,'#e2503f');R(X,u+4,v+7,1,1,'#e2503f')}}
/* ---------- Bewegung ---------- */
let tip=null;const held=[],KEY={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right'};
const press=d=>{if(!held.includes(d))held.push(d);if(mode==='go')tip=d},free=d=>{const i=held.indexOf(d);if(i>=0)held.splice(i,1)};
const ziel=()=>{const[a,b]=DV[P.d],x=P.x+a,y=P.y+b;return M.ac[x+','+y]?[x,y]:null};
/* Begleiter: geht immer auf das Feld, das die Figur gerade verlassen hat */
let B={x:null},ruft=false,schritte=0;
function folgt(x,y){B.fx=B.x??x;B.fy=B.y??y;B.x=x;B.y=y;const a=B.x-B.fx,b=B.y-B.fy;if(a||b)B.d=a>0?'right':a<0?'left':b>0?'down':'up'}
/* Im hohen Gras: nach ein paar Schritten kann der Roboter auftauchen */
function imGras(){if(STAND.robo||!M.gr.has(P.x+','+P.y))return false;schritte++;if(schritte<30||(schritte<150&&Math.random()>.03))return false;schritte=0;lock=true;held.length=0;tip=null;ruft=true;(async()=>{await schlaf(650);ruft=false;$('fade').classList.add('on');await schlaf(240);roboDuell();$('fade').classList.remove('on');lock=false})();return true}
function tick(dt){if(P.mv){P.t+=dt/185;const[a,b]=DV[P.d];if(P.t>=1){P.px=P.x;P.py=P.y;P.mv=0;const w=M.wa[P.x+','+P.y];if(w){geh(w);return}if(mode==='go'){finde();if(seh()||imGras())return}}else{P.px=P.x-a*(1-P.t);P.py=P.y-b*(1-P.t);return}}
 const d=held[held.length-1]||tip;tip=null;if(mode!=='go'||lock||!d)return;const [a,b]=DV[d];P.d=d;const x=P.x+a,y=P.y+b;if(x<0||y<0||x>=M.w||y>=M.h||M.so.has(x+','+y))return;folgt(P.x,P.y);P.x=x;P.y=y;P.t=0;P.mv=1}
/* Dinge aufheben: einfach darüberlaufen */
function finde(){const f=FUND.find(f=>f[2]===P.x&&f[3]===P.y&&daLiegt(f));if(!f)return;STAND.hat[f[0]]=1;const n=muell();melde(f[4]===0?n<5?`Müll aufgehoben: ${n} von 5`:'Alles eingesammelt! Bring es zum Mülleimer vor der Schule.':{ball:'Ein Volleyball! Den vermisst bestimmt jemand.',schluessel:'Ein Schlüsselbund! Der gehört bestimmt Hausmeister Krause.',heft:'Ein Heft! Auf dem Umschlag steht „Emil“.'}[f[0]],4200);merke()}
/* Figuren mit „sicht“ bemerken den Spieler einmal, laufen hin und sprechen ihn an */
function seh(){for(const n of M.np){if(!n.sicht||n.los)continue;const[a,b]=DV[n.b];for(let i=1;i<=n.sicht;i++){const x=n.x+a*i,y=n.y+b*i;if(x===P.x&&y===P.y){kommt(n,a,b,i-1);return true}if(M.so.has(x+','+y))break}}return false}
async function kommt(n,a,b,w){lock=true;n.los=true;held.length=0;tip=null;n.d=n.b;n.ruf=true;await schlaf(750);n.ruf=false;const e=n.x+','+n.y,ac=M.ac[e];delete M.ac[e];M.so.delete(e);
 n.mv=1;for(let i=0;i<w;i++){const x=n.x,y=n.y;for(let k=1;k<=12;k++){n.x=x+a*k/12;n.y=y+b*k/12;await schlaf(16)}n.x=x+a;n.y=y+b}n.mv=0;const z=n.x+','+n.y;M.so.add(z);M.ac[z]=ac;P.d=OPP[n.b];lock=false;aktion()}
let ot=0;const ort=()=>{$('ort').textContent=M.name;$('ort').classList.add('on');clearTimeout(ot);ot=setTimeout(()=>$('ort').classList.remove('on'),2600)};
const setz=(id,x,y,d)=>{M=MAPS[id];P={x,y,px:x,py:y,d,t:0,mv:0};B={x,y,fx:x,fy:y,d}};
const schlaf=ms=>new Promise(r=>setTimeout(r,ms));
async function geh(w){lock=true;$('fade').classList.add('on');await schlaf(260);if(BEREICH[w[0]]){setz('keller',6,2,'down');zeig(w[0])}else{setz(...w);ort();vorladen()}$('fade').classList.remove('on');await schlaf(120);if(M.id==='keller'&&!STAND.start)await kellerStart();lock=false}
/* Die Geschichte beginnt erst, wenn man zum ersten Mal den Keller betritt */
async function kellerStart(){STAND.start=true;held.length=0;tip=null;const n=M.np[0];n.ruf=true;await schlaf(700);n.ruf=false;P.d='right';
 rede('Hausmeister Krause',['Drei Kinder sind im alten Keller verschwunden: Emil, Nora und Juri!','Nimm mein Funkgerät und such sie. Ich helfe dir von hier aus.'],n)}
/* Lernbereiche liegen in eigenen Dateien und werden im Rahmen über der Welt geöffnet.
   Zurück geht es, wenn die Datei parent.postMessage('lernwelt:zurueck','*') sendet. */
const BEREICH={schulkeller:{url:'schulkeller.html',titel:'Der Schulkeller',karten:['flur','keller'],tipps:['Erst denken, dann starten: So gibt es Platin.','Mit „Schritt“ siehst du jeden Befehl einzeln.','Krause hilft dir über Funk. Klick auf „Tipp“.','Dein Plan wird immer von oben nach unten gelesen.']},
 minispiele:{url:'minispiele.html',titel:'Turnhalle',karten:['halle'],tipps:['Computer rechnen nur mit 0 und 1.','Sortieren heißt: vergleichen und tauschen.','„wahr“ oder „falsch“? Dazwischen gibt es nichts.']},
 schulpc:{url:'schulpc.html',titel:'Schulrechner',karten:['pc'],tipps:['Ein guter Dateiname verrät, was drinsteckt.','Ein Pfad ist die genaue Adresse einer Datei.','Ordner können Dateien und weitere Ordner enthalten.']}};
const FR={};let offenB=null;
function rahmenFuer(v){if(FR[v])return FR[v];const f=document.createElement('iframe');f.id='f-'+v;f.className='rahmen';f.title=BEREICH[v].titel;f.hidden=true;f.src=BEREICH[v].url;document.body.append(f);return FR[v]={f,da:false}}
/* Lernbereiche schon laden, wenn man in die Nähe kommt */
const vorladen=()=>{for(const v in BEREICH)if(BEREICH[v].karten.includes(M.id))rahmenFuer(v)};
const gruss=v=>FR[v].f.contentWindow.postMessage({typ:'look',look:LOOK,rek:STAND.rek,pc:STAND.pc,keller:STAND.keller},'*');
/* Emil taucht nach seiner Rettung auf dem Schulhof auf */
function emil(){if(STAND.emil)return;STAND.emil=true;MAPS.hof.who('emil',31,12,'left','Emil',bringt(3,'heft',['Mein Informatikheft! Da steht alles drin, was ich weiß. Danke!'],ok=>['Da bist du ja! Danke, dass du mich aus dem Keller geholt hast.',...(STAND.juri?[]:[STAND.nora?'Jetzt fehlt nur noch Juri!':'Nora und Juri sind noch da unten. Wir müssen sie finden!']),...(ok?[]:['Sag mal, hast du mein Heft gesehen? Ich hatte es zuletzt im grünen Klassenzimmer.'])]))}
function nora(){emil();if(STAND.nora)return;STAND.nora=true;MAPS.hof.who('nora',32,13,'left','Nora',['Danke für die Rettung! Der Hund mag mich jetzt übrigens.','Juri ist noch da unten. Du schaffst das!'])}
/* Nach dem Finale: Juri auf dem Schulhof, Herr Null im Obergeschoss */
function juri(){nora();if(STAND.juri)return;STAND.juri=true;MAPS.hof.who('juri',34,12,'down','Juri',['Endlich wieder Tageslicht! Danke, dass du nicht aufgegeben hast.']);MAPS.og.who('null',13,4,'down','Herr Null',['Ein richtiges Klassenzimmer! Das habe ich so vermisst.','Null ist übrigens keine schlechte Zahl. Beim Programmieren fängt vieles mit ihr an.'])}
const ld=$('lc').getContext('2d');let ladeT=0,ladeV=null;
function ladeBild(t){if(!ladeV)return;const q=t/1000,g=ld,run=FIG.kind.right[(t/110|0)%4];g.imageSmoothingEnabled=false;
 if(ladeV==='schulpc'){R(g,0,0,192,96,'#d4e6f2');R(g,0,0,192,8,'#b4c8dc');R(g,0,64,192,32,'#98b0c8');R(g,0,64,192,2,'#7890aa');
  R(g,20,66,152,30,K);R(g,21,67,150,29,'#cf9650');R(g,21,67,150,3,'#eab878');R(g,86,58,20,9,K);R(g,87,58,18,8,'#9aa4b8');R(g,46,4,100,56,K);R(g,47,5,98,54,'#d8dce8');R(g,51,9,90,44,K);R(g,52,10,88,42,'#1c3560');R(g,138,55,3,2,(t/300|0)&1?'#4fc46a':'#2f7a3c');
  const n=Math.min(14,(t-ladeT)/90|0),W=[30,46,22,52,38,26,44];for(let i=0;i<n;i++){const y=13+(i%7)*5;if(i<7||n<=7)R(g,56,y,W[i%7],2,'#6ff2e0');else R(g,56+W[i%7]+4,y,8,2,'#8fd05a')}if((t/250|0)&1&&n<7)R(g,56,13+n*5,4,3,'#fff');
  g.drawImage(FIG.kind.up[0],0,0,16,21,80,62,32,42)}
 else if(ladeV==='minispiele'){R(g,0,0,192,96,'#efe0c0');for(let x=0;x<192;x+=24){R(g,x,0,1,60,'#d4c094')}R(g,0,58,192,3,'#3b78b8');R(g,0,61,192,35,'#cf9650');for(let y=66;y<96;y+=7)R(g,0,y,192,1,'#b57e3c');for(let i=0;i<8;i++){const x=(i*32-q*60)%224;R(g,(x+224)%224-16,61+(i%5)*7,1,7,'#b57e3c')}
  g.drawImage(run,70,56);const b=Math.abs(Math.sin(q*5))*22;disc(g,104,76-b|0,6,K);disc(g,104,76-b|0,5,'#e8803a');disc(g,102,74-b|0,2,'#ffb070');R(g,99,80,10,2,'#0004')}
 else{R(g,0,0,192,96,'#1a2230');for(let y=0;y<96;y+=8)for(let x=-16;x<208;x+=16)R(g,(x+(y/8&1)*8-(q*24)%16)|0,y-(((q*12)%8)|0),15,7,(y/8&1)?'#222c3c':'#1f2938');const o=(q*24)%16;for(let i=-2;i<15;i++){const x=i*16-o|0,y=36+i*8-o/2|0;R(g,x,y,17,96,'#4a4460');R(g,x,y,17,2,'#9a90b8');R(g,x,y,1,96,'#2c2440')}
  g.drawImage(run,72,56-(((q*3)%1)*3|0));for(let k=0;k<3;k++){const x=((k*80-q*24)%240+240)%240-20|0,f=(t/110+k|0)%3;R(g,x,14,3,9,'#6b4226');R(g,x-2,8,7,6,'#f0641e');R(g,x-1+(f===1),4,4,5,'#ffcf4a')}
  const v=g.createRadialGradient(84,66,14,84,66,110);v.addColorStop(0,'#0000');v.addColorStop(1,'#060a16e8');g.fillStyle=v;g.fillRect(0,0,192,96)}
 const d=FR[ladeV].da?1:Math.min(.9,(t-ladeT)/2600),m=Math.min(d,(t-ladeT)/1300);$('lb').style.width=Math.round(m*100)+'%';requestAnimationFrame(ladeBild)}
/* Übergang mit Ladebildschirm. extra: zum Beispiel {spiel:'koerbe'} */
async function zeig(v,extra){held.length=0;tip=null;
 if(!BEREICH[v]){if(offenB)FR[offenB].f.hidden=true;offenB=null;ladeV=null;$('laden').hidden=true;mode='go';$('wv').hidden=false;window.focus();ort();vorladen();merke();feier();return}
 mode='bereich';const b=rahmenFuer(v),neu=!b.lief;$('lt').textContent=BEREICH[v].titel;$('ls').textContent=BEREICH[v].tipps[Math.random()*BEREICH[v].tipps.length|0];ladeV=v;ladeT=performance.now();$('laden').classList.remove('weg');$('laden').hidden=false;$('wv').hidden=true;requestAnimationFrame(ladeBild);
 await schlaf(neu?1500:800);while(!b.da&&ladeV===v)await schlaf(60);if(ladeV!==v)return;
 b.lief=true;offenB=v;b.f.hidden=false;gruss(v);b.f.contentWindow.postMessage({typ:'start',...extra},'*');b.f.focus();await schlaf(180);$('laden').classList.add('weg');await schlaf(320);if(ladeV===v){ladeV=null;$('laden').hidden=true}}
addEventListener('message',e=>{const v=Object.keys(FR).find(k=>FR[k].f.contentWindow===e.source);if(!v)return;const d=e.data;if(d==='lernwelt:zurueck'){if(offenB===v)zeig('welt')}else if(d==='lernwelt:hallo'){FR[v].da=true;gruss(v)}else if(d==='lernwelt:gerettet:emil')emil();else if(d==='lernwelt:gerettet:nora')nora();else if(d==='lernwelt:gerettet:juri')juri();else if(d?.typ==='rekord'&&['koerbe','huerden','staffel'].includes(d.spiel))STAND.rek[d.spiel]=+d.wert||0;else if(d?.typ==='pc'&&v==='schulpc'&&d.stand)STAND.pc=d.stand;else if(d?.typ==='medaille'&&v==='schulkeller'&&LP.LEVEL[d.level])STAND.keller[d.level]=Math.max(STAND.keller[d.level]||0,Math.min(4,d.m|0));else return;merke()});
/* ---------- Umziehen am Spind ---------- */
const WAHL=[['Frisur','frisur',[['Kurz','kurz'],['Lang','lang'],['Locken','locken']]],
 ['Haarfarbe','haar',[['Braun',['#a5623a','#74402a']],['Schwarz',['#3a3340','#231e2b']],['Blond',['#f0c050','#bd8a2c']],['Rot',['#d8603a','#983a28']]]],
 ['Hautfarbe','haut',[['Hell',['#f8cba0','#d9935f']],['Mittel',['#dba070','#ad7048']],['Dunkel',['#9a6040','#6c3f2c']]]],
 ['Oberteil','pulli',[['Türkis',['#22b5a4','#147f7c']],['Rot',['#e2503f','#9c2c38']],['Blau',['#4a7ee0','#2f55a4']],['Lila',['#a068dc','#6c40a4']],['Gelb',['#f2b830','#bd8020']],/* ab dieser Karma-Stufe */['Grün',['#4fae5a','#2f7a3c'],2],['Rosa',['#f08ac0','#b4527e'],3],['Schwarz',['#4a4658','#2c2838'],4],['Weiß mit Goldsaum',['#fff6dc','#e8b030'],5]]]];
let dreh=0;const vor=$('vor'),vg=vor.getContext('2d');
const gleich=(a,b)=>a+''===b+'';
function spindBild(){vg.imageSmoothingEnabled=false;vg.clearRect(0,0,64,24);['down','right','up','left'].forEach((d,i)=>vg.drawImage(FIG.kind[d][0],i*16,2))}
function spind(){mode='spind';held.length=0;$('sp').hidden=false;
 $('wahl').innerHTML=WAHL.map(([t,k,o],i)=>`<fieldset><legend>${t}</legend>${o.map(([n,w,ab],j)=>`<button data-w="${i},${j}"${ab>stufe().nr?' disabled':''} aria-pressed="${gleich(LOOK[k],w)}" aria-label="${t}: ${n}${ab>stufe().nr?`, ab Stufe ${ab}`:''}" title="${n}${ab>stufe().nr?`, ab Stufe ${ab}`:''}"${Array.isArray(w)?` class="fb" style="background:${w[0]};border-bottom-color:${w[1]}"`:''}>${ab>stufe().nr?'Stufe '+ab:Array.isArray(w)?'':n}</button>`).join('')}</fieldset>`).join('');spindBild()}
$('wahl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const[i,j]=b.dataset.w.split(',').map(Number),k=WAHL[i][1];LOOK[k]=WAHL[i][2][j][1];FIG.kind=figur(LOOK);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));spindBild()};
const spindZu=()=>{merke();$('sp').hidden=true;mode='go';P.d='down';window.focus();document.activeElement?.blur()};$('spOk').onclick=spindZu;
/* ---------- Dialoge ---------- */
let D=null,ti=0;const seite=()=>{const s=D.t[D.i],e=$('wt');let i=calm?s.length:0;e.textContent=s.slice(0,i);$('wm').textContent=D.i<D.t.length-1?'weiter ▼':'schließen';clearInterval(ti);D.f=calm;if(!calm)ti=setInterval(()=>{e.textContent=s.slice(0,i+=2);if(i>=s.length){clearInterval(ti);if(D)D.f=true}},26)};
const rede=(wer,t,n)=>{D={t:typeof t==='function'?t():t,i:0,n};mode='talk';$('wn').textContent=wer+':';$('wd').hidden=false;seite()};
function aktion(){if(D){if(!D.f){clearInterval(ti);$('wt').textContent=D.t[D.i];D.f=true}else if(++D.i<D.t.length)seite();else{const n=D.n;D=null;$('wd').hidden=true;mode='go';if(n&&n.duell){n.los=true;duell(n)}else{if(n)n.d=n.b;if(karma()>gezeigt){merke();feier()}}}return}
 if(mode!=='go'||lock||P.mv)return;const z=ziel();if(!z)return;const a=M.ac[z+''];if(a[2])return a[2]==='automat'?automat():a[2]==='schulpc'?zeig('schulpc'):zeig('minispiele',{spiel:a[2]});if(!a[1])return spind();if(a.n)a.n.d=OPP[P.d];rede(a[0],a[1],a.n)}
/* ---------- Schere, Stein, Papier ---------- */
const HAND={schere:(p,h)=>p.l(27,21,43,12,2,h).l(27,26,44,30,2,h).e(19,25,10,9,h).e(27,32,4,3,h).l(19,31,26,29,2,h),stein:(p,h)=>{p.e(22,24,12,11,h);for(const y of[16,22,28,33])p.e(31,y,4,2.6,h);p.l(18,20,27,22,2,h)},papier:(p,h)=>p.l(18,18,23,7,2,h).l(26,18,38,12,2,h).l(27,22,43,19,2,h).l(27,27,43,27,2,h).l(25,32,38,35,2,h).e(20,25,10,10,h)};
const hand=(k,haut,stoff)=>{const p=new Px(48,42);p.l(-4,26,7,26,7,T3(stoff));HAND[k](p,T3(haut));return p.c};
const RI={haar:['#3d4a8c','#252d5c'],haut:['#f8cba0','#d9935f'],pulli:['#f2b830','#bd8020']};
const ricoGross=m=>{const p=new Px(60,74),h=T3(RI.haut),j=T3(RI.pulli),o=T3(['#4a4a5e','#30303f']),w=['#fff','#f4f1ea','#b9adc8'];p.l(25,54,24,66,3,o).l(35,54,36,66,3,o).e(23,69,6,3,w).e(37,69,6,3,w);
 if(m==='froh')p.l(20,40,11,30,3,j).e(10,26,3,3,h).l(40,40,49,30,3,j).e(50,26,3,3,h);else p.l(20,40,15,51,3,j).e(14,55,3,3,h).l(40,40,45,51,3,j).e(46,55,3,3,h);
 p.e(30,46,11,13,j);const g=p.g,r=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};r(K,30,36,1,22);r('#fff8ec',26,34,9,2);p.e(17,22,2,3,h).e(43,22,2,3,h).e(30,20,13,12,h);
 p.q([[16,20],[11,10],[19,11],[19,3],[25,7],[30,1],[35,7],[41,3],[41,11],[49,10],[44,20],[39,15],[34,17],[29,14],[24,17],[20,15]],T3(RI.haar));
 for(const x of[24,34])if(m==='traurig'){r(K,x,23,4,1);r(K,x+(x<30?0:2),20,2,1)}else{r(K,x,20,3,5);r('#fff',x+1,21,1,1)}
 if(m==='froh'){r(K,27,27,8,4);r('#e2503f',28,28,6,2)}else if(m==='traurig')r(K,28,29,5,1);else{r(K,27,28,6,1);r(K,33,27,1,1)}return p.c};
const RG={ruhig:ricoGross('ruhig'),froh:ricoGross('froh'),traurig:ricoGross('traurig')};
const ichGross=()=>{const p=new Px(84,84),h=T3(LOOK.haar),j=T3(LOOK.pulli);p.l(24,58,13,78,6,j).l(60,58,71,78,6,j).e(42,74,21,22,j).e(42,72,15,17,T3(LOOK.tasche));p.g.fillStyle=LOOK.tasche[1];p.g.fillRect(33,70,19,2);p.l(42,46,42,50,6,T3(LOOK.haut)).e(21,33,3,5,T3(LOOK.haut)).e(63,33,3,5,T3(LOOK.haut));
 /* Haare als eine Fläche mit gemeinsamer Kontur */
 const H={kurz:[[42,28,20],[31,37,10],[53,37,10],[42,42,8],[35,13,8],[47,11,8]],lang:[[42,28,20],[30,40,11],[54,40,11],[30,52,10],[54,52,10],[42,54,12],[35,13,8],[47,11,8]],locken:[[42,28,17],[24,24,10],[60,24,10],[28,13,9],[41,9,10],[55,13,9],[25,37,9],[59,37,9],[35,43,8],[49,43,8]]}[LOOK.frisur],[b,d]=LOOK.haar,l='#'+[1,3,5].map(i=>Math.min(255,parseInt(b.slice(i,i+2),16)*1.18+10|0).toString(16).padStart(2,'0')).join('');
 blob(p.g,H,[l,b,d,K]);const bis=LOOK.frisur==='lang'?60:42;
 if(LOOK.frisur==='locken')for(let i=0;i<22;i++){const x=22+rnd(i,3)*38|0,y=8+rnd(i,7)*34|0;for(const[a,c]of[[0,1],[1,0],[2,0],[3,1],[3,2],[2,3]])p.p(x+a,y+c,d)}
 else for(let i=0;i<8;i++){const x=28+i*4;for(let y=14+Math.abs(i-3.5)*3|0;y<bis-Math.abs(i-3.5)*2;y++)if((y+i*7)%17>4)p.p(x+((y-16)*(i-3.5)/40|0),y,d)}
 return p.c};
const DB=make(240,160,g=>{R(g,0,0,240,96,'#a8e0f6');for(const[x,y]of[[6,10],[196,20]]){disc(g,x+10,y+8,7,'#fff');disc(g,x+20,y+5,9,'#fff');disc(g,x+31,y+9,6,'#fff')}g.drawImage(SCHOOL,-64,-50);for(const x of[-12,14,186,212])g.drawImage(TREE[x&2?1:0],x,54);
 for(let y=94;y<160;y+=6)R(g,0,y,240,6,(y/6|0)&1?'#8ed873':'#82cc68');for(let i=0;i<40;i++)R(g,rnd(i,1)*238|0,98+rnd(i,2)*58|0,1,2,'#5fae55');const E=(x,y,a,b,c)=>{for(let i=-b;i<=b;i++){const w=Math.round(a*Math.sqrt(1-i*i/(b*b+.5)));R(g,x-w,y+i,2*w,1,c)}};E(190,117,37,8,'#5fae55');E(190,115,35,7,'#f4e6bc');E(54,156,58,13,'#5fae55');E(54,154,56,12,'#f4e6bc')});
const NAME={schere:'Schere',stein:'Stein',papier:'Papier'},SCHLAG={schere:'papier',stein:'schere',papier:'stein'},dx=scharf($('dc'));let G=null;
const sagD=s=>$('dt').textContent=s;
function knoepfe(a){$('dk').innerHTML='';for(const[t,f,bild]of a){const b=document.createElement('button');if(bild)b.append(bild);b.append(t);if(/^\d+$/.test(t))b.className='zahl';b.onclick=f;$('dk').append(b)}$('dk').querySelector('button')?.focus()}
function wahlD(){G.ph='wahl';G.a=G.b='stein';G.m='ruhig';knoepfe([...Object.keys(NAME).map(k=>[NAME[k],()=>spiel(k),hand(k,LOOK.haut,LOOK.pulli)]),['Lieber nicht',duellZu]])}
function duell(n){mode='duell';held.length=0;G={n,ich:ichGross(),s:[0,0]};$('du').hidden=false;$('dp').textContent='Du 0 : 0 Rico';sagD('Was nimmst du?');wahlD()}
async function spiel(k){const g=G,da=()=>G===g;g.ph='zeigt';$('dk').innerHTML='';for(const w of['Schere …','Stein …','Papier!']){sagD(w);g.t0=performance.now();await schlaf(460);if(!da())return}
 const b=Object.keys(NAME)[Math.random()*3|0];g.a=k;g.b=b;g.ph='offen';await schlaf(500);if(!da())return;
 if(k===b){sagD('Beide '+NAME[k]+'. Unentschieden, gleich noch einmal!');await schlaf(1300);if(da())wahlD();return}
 const sieg=SCHLAG[k]===b;g.s[sieg?0:1]++;g.m=sieg?'traurig':'froh';$('dp').textContent=`Du ${g.s[0]} : ${g.s[1]} Rico`;sagD(sieg?`${NAME[k]} schlägt ${NAME[b]}. Du hast gewonnen!`:`${NAME[b]} schlägt ${NAME[k]}. Rico gewinnt!`);
 knoepfe([['Weiter',duellZu],['Revanche',()=>{sagD('Was nimmst du?');wahlD()}]])}
function duellZu(){if(!G)return;if(G.robo){roboZu();return}M.ac[G.n.x+','+G.n.y][1]=['Na, noch eine Runde Schere, Stein, Papier?'];G=null;$('du').hidden=true;mode='go';window.focus();document.activeElement?.blur()}
function duellBild(t){const g=G;if(!g)return;if(g.robo){roboBild(t);return}dx.imageSmoothingEnabled=false;dx.drawImage(DB,0,0);const bob=calm?0:(t/450|0)&1;dx.drawImage(RG[g.m],160,43+bob);dx.drawImage(g.ich,12,76+(1-bob));if(g.ph==='wahl')return;
 const y=g.ph==='zeigt'&&!calm?-Math.abs(Math.sin((performance.now()-g.t0)/460*Math.PI))*12|0:0;for(const x of[48,120]){disc(dx,x,46,27,K);disc(dx,x,46,25,x<99?'#fff8ec':'#ffe9a8')}
 const ha=g.ha===LOOK.haut+g.a?g.hi:(g.ha=LOOK.haut+g.a,g.hi=hand(g.a,LOOK.haut,LOOK.pulli)),hb=g.hc===g.b?g.hj:(g.hc=g.b,g.hj=hand(g.b,RI.haut,RI.pulli));dx.drawImage(ha,25,24+y);dx.save();dx.translate(143,24+y);dx.scale(-1,1);dx.drawImage(hb,0,0);dx.restore()}
/* ---------- Duell mit Roboter Bit: Binärzahlen ---------- */
const BITG=(()=>{const f=m=>{const p=new Px(64,72),c=p.g,H=['#fff','#dfe8f2','#9fb0c4'],BL=['#8ab8ff','#4a86ec','#2b55a8'],R_=(q,x,y,w,h)=>{c.fillStyle=q;c.fillRect(x,y,w,h)};
 p.l(32,10,32,3,1,H).e(32,3,3,3,['#ff9a88','#e2503f','#96283a']);p.l(24,60,22,66,4,BL).l(40,60,42,66,4,BL).e(21,68,8,3,H).e(43,68,8,3,H);
 if(m==='froh')p.l(14,46,5,34,3,H).l(50,46,59,34,3,H).e(5,32,4,4,BL).e(59,32,4,4,BL);else p.l(14,46,8,56,3,H).l(50,46,56,56,3,H).e(8,58,4,4,BL).e(56,58,4,4,BL);
 p.e(32,50,16,13,BL);p.e(32,26,24,17,H);R_(K,14,16,36,21);R_('#16324a',15,17,34,19);const A=m==='traurig'?'#ff9a88':'#6ff2e0';
 if(m==='traurig'){R_(A,20,24,7,2);R_(A,37,24,7,2);R_(A,27,31,10,1);R_(A,26,32,1,1);R_(A,37,32,1,1)}else{R_(A,21,20,2,8);R_(A,38,20,6,1);R_(A,38,27,6,1);R_(A,37,21,1,6);R_(A,44,21,1,6);R_(A,27,31,10,1);R_(A,26,30,1,1);R_(A,37,30,1,1);if(m==='froh')R_(A,28,32,8,2)}
 R_('#fff',28,47,8,6);R_(K,29,48,6,4);R_('#ffcf4a',30,49,1,2);R_('#ffcf4a',33,49,1,2);return p.c};return{ruhig:f('ruhig'),froh:f('froh'),traurig:f('traurig')}})();
const DB2=make(240,160,g=>{g.drawImage(DB,0,0);for(let x=0;x<240;x+=16)for(let y=88;y<160;y+=14)if(!(y>100&&y<128&&x>140&&x<232)&&!(y>138&&x<112))g.drawImage(GRAS,x+(y&2?0:-6),y);});
const bin=(n,l)=>n.toString(2).padStart(l,'0'),summe=(b)=>{const t=[...b].map((c,i)=>+c*2**(b.length-1-i)).filter(Boolean);return t.length?t.join(' + '):'0'};
const dtx=h=>{$('dt').innerHTML='';for(const[t,k]of h){const e=document.createElement(k||'span');e.textContent=t;$('dt').append(e)}};
const stand=()=>$('dp').textContent=`Bit ${'■'.repeat(G.hp)}${'□'.repeat(4-G.hp)}   Du ${'♥'.repeat(G.leben)}${'♡'.repeat(3-G.leben)}`;
function roboDuell(){mode='duell';held.length=0;$('ort').classList.remove('on');G={robo:1,ich:ichGross(),m:'ruhig',hp:4,leben:3,n:0,alt:[],zeige:''};$('du').hidden=false;$('du').firstElementChild.setAttribute('aria-label','Binärzahlen-Duell gegen Roboter Bit');stand();sagD('Piep! Ein Roboter springt aus dem Gras. „Ich bin Bit. Kennst du dich mit Binärzahlen aus?“');knoepfe([['Herausfordern',roboFrage],['Weglaufen',roboZu]])}
/* Abwechselnd: Binärzahl lesen oder Binärzahl mit Schaltern einstellen. Die Zahlen werden größer. */
function roboFrage(){const g=G;g.m='ruhig';g.n++;const l=g.hp>1?4:5,von=g.hp===4?3:g.hp>1?6:17,bis=g.hp===4?7:g.hp>1?15:31;let z;do z=von+Math.floor(Math.random()*(bis-von+1));while(g.alt.includes(z)&&g.alt.length<bis-von);g.alt.push(z);g.z=z;g.l=l;if(g.n%2)roboLesen();else roboStellen()}
const werte=l=>[...Array(l)].map((_,i)=>2**(l-1-i));
function roboLesen(){const g=G,b=bin(g.z,g.l),a=new Set([g.z]);g.zeige=b;for(const k of[parseInt([...b].reverse().join(''),2),g.z+1,g.z-1,g.z+2,g.z^2,g.z+4])if(k>0&&a.size<4)a.add(k);sagD('Welche Dezimalzahl ist das?');
 const l=[...a].sort((x,y)=>x-y).map(k=>[k+'',()=>roboAntwort(k===g.z,k+'')]);l.push(['Stellenwerte zeigen',()=>{g.hilfe=true;g.zeige=b}]);g.hilfe=false;knoepfe(l);document.activeElement?.blur()}
function roboStellen(){const g=G;g.zeige='';g.hilfe=false;const s=Array(g.l).fill(0),w=werte(g.l);dtx([['Stelle die Zahl '],[g.z+'','b'],[' als Binärzahl ein.']]);$('dk').innerHTML='';
 w.forEach((v,i)=>{const b=document.createElement('button');b.className='bit';const m=()=>{b.innerHTML=`<small>${v}</small>${s[i]}`;b.setAttribute('aria-pressed',!!s[i]);b.setAttribute('aria-label',`Stelle ${v}: ${s[i]}`)};m();b.onclick=()=>{s[i]^=1;m();g.zeige=s.join('')};$('dk').append(b)});g.zeige=s.join('');
 const f=document.createElement('button');f.textContent='Fertig';f.onclick=()=>roboAntwort(parseInt(s.join(''),2)===g.z,s.join(''));$('dk').append(f)}
function roboAntwort(ok,a){const g=G,b=bin(g.z,g.l);g.zeige=b;g.hilfe=true;if(ok){g.hp--;g.m='traurig';g.blitz=performance.now()}else{g.leben--;g.m='froh'}stand();const e=`${b} = ${summe(b)}${/\+/.test(summe(b))?' = '+g.z:''}`;
 if(!g.hp){sagD(`Richtig! ${e}. „Piep! Du bist klasse. Darf ich mitkommen?“`);g.m='froh';knoepfe([['Na klar!',()=>{STAND.robo=true;B={x:P.x,y:P.y,fx:P.x,fy:P.y,d:P.d};roboZu()}]]);return}
 if(!g.leben){sagD(`Leider falsch. ${e}. Bit saust zurück ins Gras. Such ihn noch einmal!`);knoepfe([['Weiter',roboZu]]);return}
 sagD(ok?`Richtig! ${e}`:`Leider falsch. ${e}`);knoepfe([['Nächste Frage',roboFrage]])}
function roboZu(){const neu=STAND.robo;G=null;$('du').hidden=true;mode='go';window.focus();document.activeElement?.blur();if(neu){$('ort').textContent='Bit begleitet dich jetzt!';$('ort').classList.add('on');clearTimeout(ot);ot=setTimeout(()=>$('ort').classList.remove('on'),3000);merke();feier()}}
function roboBild(t){const g=G,bob=calm?0:(t/420|0)&1,tr=g.blitz&&performance.now()-g.blitz<400&&(t/60|0)&1;dx.drawImage(DB2,0,0);if(!tr)dx.drawImage(BITG[g.m],158,46-bob*2);dx.drawImage(g.ich,12,76+(1-bob));
 if(g.zeige){const n=g.zeige.length,w=n*20+8,x=78-w/2|0;R(dx,x-2,10,w+4,48,K);R(dx,x,12,w,44,'#16324a');[...g.zeige].forEach((c,i)=>{gross(dx,c,x+14+i*20,14,c==='1'?'#ffcf4a':'#9fc0da',2);if(g.hilfe){const v=2**(n-1-i)+'';gross(dx,v,x+14+i*20,42,'#6ff2e0')}})}}
/* ---------- Lernpass ---------- */
const karma=()=>LP.karma(STAND),stufe=()=>LP.stufe(karma()),el=(t,k,x)=>{const e=document.createElement(t);if(k)e.className=k;if(x!=null)e.textContent=x;return e},knopf=(x,f,k='')=>{const b=el('button','kn '+k,x);b.onclick=f;return b};
let gezeigt=0,ktT=0;
const lookNr=()=>WAHL.map(([,k,o])=>Math.max(0,o.findIndex(([,w])=>gleich(LOOK[k],w)))),meinCode=()=>LP.code(STAND,lookNr()),offenS=()=>karma()>0&&STAND.gesichert!==meinCode();
/* Merkt sich den Stand, solange dieser Tab offen ist (gegen versehentliches Neuladen) */
const merke=()=>{leiste();try{sessionStorage.setItem('lernwelt',JSON.stringify({l:LOOK,st:STAND}))}catch(_){}};
function leiste(){const p=karma(),s=LP.stufe(p),b=$('lp');b.innerHTML='';b.append('Lernpass',el('small','',s.name),el('b','',p));const i=el('i'),j=el('i');j.style.width=s.voll*100+'%';i.append(j);b.append(i);b.setAttribute('aria-label',`Lernpass öffnen. ${p} Karma, Stufe ${s.nr}: ${s.name}`)}
const melde=(x,ms)=>{const k=$('kt');k.hidden=true;void k.offsetWidth;k.textContent=x;k.hidden=false;clearTimeout(ktT);ktT=setTimeout(()=>k.hidden=true,ms)};
/* Neues Karma zeigen, sobald man wieder in der Welt ist */
function feier(){const p=karma(),v=gezeigt;gezeigt=p;if(p<=v)return;const a=LP.stufe(v),b=LP.stufe(p),n=b.nr>a.nr;melde(`+${p-v} Karma!`+(n?` Neue Stufe: ${b.name}. Am Spind gibt es einen neuen Pullover!`:''),n?6000:3200)}
const passZu=()=>{$('pa').hidden=$('au').hidden=true;mode='go';window.focus();document.activeElement?.blur()};
function pass(zu){if(mode!=='go'&&mode!=='pass'||lock||P.mv&&mode==='go')return;mode='pass';held.length=0;tip=null;$('kt').hidden=true;$('pa').hidden=false;const w=$('pa').firstChild,p=karma(),s=LP.stufe(p),h=el('div'),t=el('div'),c=make(16,21,g=>g.drawImage(FIG.kind.down[0],0,0,16,21,0,0,16,21)),kb=el('div','kb'),i=el('i'),g=el('div');h.id='ph';g.id='pk';w.innerHTML='';i.style.width=s.voll*100+'%';kb.append(i);
 t.append(el('h2','','Mein Lernpass'),el('div','st',`Stufe ${s.nr}: ${s.name}`),kb,el('p','',`${p} Karma`+(s.naechste?`, noch ${s.fehlt} bis „${s.naechste}“`:', höchste Stufe erreicht!')));if(p)t.append(el('p','',offenS()?'Noch nicht gespeichert. Hol dir am Automaten einen Code.':'Gespeichert.'));h.append(c,t,knopf('Schließen',passZu));
 for(const k of LP.KARTEN){const q=LP.karte(k,STAND),b=el('button',q.da?'':'neu'),r=el('div','mr');b.dataset.k=k.id;b.append(el('div','rd'+(q.rand?k.ohne?' mk':' m'+q.rand:'')),make(72,40,LP.BILD[k.id]),el('b','',k.name),el('small','',k.ort));for(const x of q.t)r.append(el('i','mi'+(x[1]?k.ohne?' mk':' m'+x[1]:'')));
  b.append(r,el('div','wie',!q.da?'Noch nicht geschafft':q.da===q.t.length?'Alles geschafft':`${q.da} von ${q.t.length} ${k.art}`),el('div','rst'+(q.rest?'':' voll'),q.rest?`Noch ${q.rest} Karma möglich`:'Alles geholt!'));b.onclick=()=>details(k);g.append(b)}
 w.append(h,g);(zu?g.querySelector(`[data-k="${zu}"]`):h.lastChild).focus()}
function details(k){const w=$('pa').firstChild,q=LP.karte(k,STAND),d=el('div'),u=el('ul');d.id='pd';w.innerHTML='';for(const[n,m,h,x,t]of q.t){const l=el('li'),i=el('i','mi'+(m?k.ohne?' mk':' m'+m:''));l.append(i,el('b','',n+(m&&!k.ohne?` (${LP.MED[m]})`:'')),el('small','',t),el('span','',`${h} / ${x}`));u.append(l)}
 d.append(el('h2','',k.name),el('p','',`${k.ort}. ${q.rest?`Hier sind noch ${q.rest} Karma möglich. Es zählt immer dein bestes Ergebnis.`:'Hier hast du alles geholt!'}`),u);if(k.teile(STAND).length&&['seq','wdh','vzw'].includes(k.id))d.append(el('p','','Eine neue Chance auf Platin bekommst du, wenn du dich das nächste Mal mit deinem Code anmeldest.'));const b=knopf('Zurück',()=>pass(k.id));d.append(b);w.append(d);b.focus()}
$('lp').onclick=()=>pass();
/* ---------- Einstellungen ---------- */
$('eb').append(make(11,11,g=>{R(g,4,0,3,11,K);R(g,0,4,11,3,K);for(const[x,y]of[[1,1],[8,1],[1,8],[8,8]])R(g,x,y,2,2,K);R(g,2,2,7,7,K);R(g,4,4,3,3,'#f6edd4')}));
function einstellungen(){if(mode!=='go'||lock||P.mv)return;mode='automat';held.length=0;tip=null;$('kt').hidden=true;$('au').hidden=false;const w=$('au').firstChild,r=el('div','rh');w.setAttribute('aria-label','Einstellungen');w.innerHTML='';w.append(el('h2','','Einstellungen'),el('p','','Wie nah möchtest du dran sein?'));
 const B=[['Nah',1],['Mittel',0],['Weit',-1]].map(([n,z])=>{const b=knopf(n,()=>{zoom=z;try{sessionStorage.setItem('lernwelt-zoom',z)}catch(_){}size();B.forEach(x=>x.setAttribute('aria-pressed',x===b))});b.setAttribute('aria-pressed',z===zoom);if(z===-1&&zoomS(-1)===zoomS(0)){b.disabled=true;b.title='Weiter weg geht es in diesem Fenster nicht'}r.append(b);return b});r.style.flexWrap='nowrap';for(const b of B)b.style.flex='1 1 0';
 const u=el('div','rh');u.append(knopf('Fertig',passZu,'gr'));w.append(r,u);(B.find(b=>b.getAttribute('aria-pressed')==='true')||B[1]).focus()}
$('eb').onclick=einstellungen;
/* Code als Textdatei: möglichst mit „Speichern unter“ (Chrome, Edge), sonst als normaler Download.
   Ergebnis: 'fertig', 'laden' oder '' (abgebrochen) */
async function alsDatei(c){const z=new Date(),q=n=>String(n).padStart(2,'0'),tag=`${z.getFullYear()}-${q(z.getMonth()+1)}-${q(z.getDate())}`,s=stufe(),name=`Lernwelt-Code_${tag}_${q(z.getHours())}-${q(z.getMinutes())}.txt`;
 const t=['\ufeffDie Lernwelt: dein Speichercode','',c,'',`Gespeichert am ${q(z.getDate())}.${q(z.getMonth()+1)}.${z.getFullYear()} um ${q(z.getHours())}:${q(z.getMinutes())} Uhr`,`Karma: ${karma()}, Stufe ${s.nr}: ${s.name}`,'','So spielst du weiter: Geh zum Lernpass-Automaten, wähle „Anmelden mit Code“ und öffne diese Datei.','Wenn du weiterspielst, speichere am Ende eine neue Datei.',''].join('\r\n');
 if(self.showSaveFilePicker)try{const f=await showSaveFilePicker({suggestedName:name,types:[{description:'Textdatei',accept:{'text/plain':['.txt']}}]}),w=await f.createWritable();await w.write(t);await w.close();return'fertig'}catch(e){if(e?.name==='AbortError')return''}
 const a=el('a'),u=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);return'laden'}
/* ---------- Lernpass-Automat: anmelden, speichern, abmelden ---------- */
function automat(seite='start'){mode='automat';held.length=0;tip=null;$('kt').hidden=true;$('au').hidden=false;$('au').firstChild.setAttribute('aria-label','Lernpass-Automat');const w=$('au').firstChild,r=el('div','rh'),p=x=>w.append(el('p','',x));w.innerHTML='';w.append(el('h2','',{start:'Lernpass-Automat',code:'Dein Code',ein:'Anmelden',ab:'Abmelden'}[seite]));
 if(seite==='start'){const n=karma();p(n?`Du hast ${n} Karma. ${offenS()?'Dein Stand ist noch nicht gespeichert.':'Dein Stand ist gespeichert.'}`:'Hast du schon einen Code? Dann melde dich an. Sonst spiel einfach los und speichere später hier.');
  if(n)r.append(knopf('Speichern',()=>automat('code'),'gr'));r.append(knopf('Anmelden mit Code',()=>automat('ein'),n?'':'gr'));if(n)r.append(knopf('Abmelden',()=>automat('ab')));r.append(knopf('Schließen',passZu))}
 if(seite==='code'){const c=meinCode();STAND.gesichert=c;merke();p('Speichere den Code als Datei auf deinem Laufwerk. Du kannst ihn auch abschreiben oder fotografieren. Damit spielst du später weiter, auch an einem anderen Gerät.');const o=el('output','code',c);w.append(o);p('Wichtig: Wenn du weiterspielst, hol dir am Ende einen neuen Code.');
  const k=knopf('Kopieren',async()=>{let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch(_){const s=getSelection(),a=document.createRange();a.selectNodeContents(o);s.removeAllRanges();s.addRange(a);try{ok=document.execCommand('copy')}catch(_){}}k.textContent=ok?'Kopiert!':'Code ist markiert'});const h=el('p','fe'),d=knopf('Als Datei speichern',async()=>{d.disabled=true;const x=await alsDatei(c);d.disabled=false;h.className=x?'gut':'fe';h.textContent={fertig:'Gespeichert! Merk dir, wo die Datei liegt.',laden:'Die Datei wird heruntergeladen. Verschiebe sie jetzt aus „Downloads“ auf dein Laufwerk!'}[x]||''},'gr');h.setAttribute('role','status');w.append(h);r.append(d,k,knopf('Fertig',passZu))}
 if(seite==='ein'){p('Öffne deine Datei oder tippe den Code ein. Groß- und Kleinschreibung ist egal.');const f=el('form'),i=el('input'),e=el('p','fe'),ok=knopf('Anmelden',null,'gr');i.setAttribute('aria-label','Code');i.placeholder='XXXX-XXXX-XXXX-XXXX';i.autocomplete='off';i.spellcheck=false;i.setAttribute('autocapitalize','characters');e.setAttribute('role','alert');let warn='';
  i.oninput=()=>{const am=i.selectionStart===i.value.length;if(am&&!/-$/.test(i.value))i.value=(i.value.toUpperCase().replace(/[^A-Z0-9]/g,'').match(/.{1,4}/g)||[]).join('-');e.textContent='';ok.textContent='Anmelden';warn=''};
  f.onsubmit=v=>{v.preventDefault();const a=LP.lies(i.value);if(a.fehler){e.textContent=a.fehler;i.focus();return}if(offenS()&&warn!==i.value){warn=i.value;e.textContent='Achtung: Dein jetziger Stand ist nicht gespeichert und geht dabei verloren.';ok.textContent='Trotzdem anmelden';return}
   uebernimm(a.stand,a.look);STAND.gesichert=meinCode();merke();gezeigt=karma();w.innerHTML='';const s=stufe();w.append(el('h2','','Willkommen zurück!'));p(`Du hast ${karma()} Karma und bist auf Stufe ${s.nr}: ${s.name}.`);const z=el('div','rh'),b=knopf('Weiterspielen',passZu,'gr');z.append(b,knopf('Lernpass ansehen',()=>{passZu();pass()}));w.append(z);b.focus()};
  const a=el('input'),o=knopf('Datei öffnen',()=>a.click());a.type='file';a.accept='.txt,text/plain';a.hidden=true;o.type='button';a.onchange=async()=>{const d=a.files[0];a.value='';if(!d)return;let t='';try{t=await d.slice(0,5000).text()}catch(_){}const m=t.toUpperCase().match(/\b[A-Z0-9]{4}(-[A-Z0-9]{4}){3}\b/);if(!m){e.textContent='In dieser Datei steckt kein Lernwelt-Code. Hast du die richtige ausgewählt?';return}i.value=m[0];warn='';ok.textContent='Anmelden';e.textContent='';f.requestSubmit?f.requestSubmit():ok.click()};
  r.append(ok,o,knopf('Zurück',()=>automat()));r.lastChild.type='button';f.append(i,a,e,r);w.append(f);i.focus();return}
 if(seite==='ab'){p(offenS()?'Achtung: Dein Stand ist noch nicht gespeichert! Ohne Code ist er danach weg.':'Dein Stand ist gespeichert. Danach kann jemand anderes neu anfangen.');if(offenS())r.append(knopf('Erst speichern',()=>automat('code'),'gr'));r.append(knopf('Abmelden',()=>{neuAnfang();passZu();titel()}),knopf('Zurück',()=>automat()))}
 w.append(r);r.querySelector('button').focus()}
/* Einen Stand einsetzen: Figuren, Begleiter und Lernbereiche richten sich danach */
const LOOK0=JSON.parse(JSON.stringify(LOOK));
function uebernimm(s,look){for(const[k,f]of[['hof','emil'],['hof','nora'],['hof','juri'],['og','null']]){const m=MAPS[k],i=m.np.findIndex(n=>n.fig===f);if(i<0)continue;const n=m.np[i],z=n.x+','+n.y;m.np.splice(i,1);m.so.delete(z);delete m.ac[z]}
 for(const v in FR){FR[v].f.remove();delete FR[v]}Object.assign(STAND,{keller:[],taten:[],hat:{},gesichert:'',rek:{},pc:{},robo:false,start:false,emil:false,nora:false,juri:false},s);STAND.emil=STAND.nora=STAND.juri=false;STAND.start=!!s.start||STAND.keller.some(Boolean);if(STAND.keller[14])juri();else if(STAND.keller[9])nora();else if(STAND.keller[3])emil();
 if(look)look.forEach((j,i)=>{const w=WAHL[i]?.[2][j];if(w)LOOK[WAHL[i][1]]=w[1]});FIG.kind=figur(LOOK);B={x:P.x,y:P.y,fx:P.x,fy:P.y,d:P.d};schritte=0;leiste();vorladen()}
function neuAnfang(){Object.assign(LOOK,JSON.parse(JSON.stringify(LOOK0)));uebernimm({});gezeigt=0;merke();try{sessionStorage.removeItem('lernwelt')}catch(_){}}
function titel(){mode='title';setz('hof',27,17,'up');$('obr').hidden=true;$('ort').classList.remove('on');$('ti').hidden=false;const da=karma()>0;$('neuan').hidden=!da;$('go').textContent=da?'Weiterspielen':'Welt betreten';$('th').textContent=da?`Hier ist noch ein Stand mit ${karma()} Karma offen. Ist das deiner?`:'Hast du schon einen Code? Der Lernpass-Automat steht neben dem Schuleingang.'}
$('neuan').onclick=()=>{neuAnfang();titel();$('go').focus()};
addEventListener('beforeunload',e=>{if(mode!=='title'&&offenS())e.preventDefault()});
/* ---------- Eingabe ---------- */
addEventListener('keydown',e=>{if(mode==='pass'||mode==='automat'){if(e.code==='Escape'||mode==='pass'&&e.code==='KeyL'&&!e.repeat){e.preventDefault();passZu()}return}if(mode==='go'&&e.code==='KeyL'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();pass();return}if(mode==='spind'){if(e.code==='Escape')spindZu();return}if(mode==='duell'){const d=KEY[e.code],B=[...$('dk').querySelectorAll('button')];if(e.code==='Escape')duellZu();else if((d==='left'||d==='right')&&B.length){e.preventDefault();B[(B.indexOf(document.activeElement)+(d==='right'?1:B.length-1)+B.length)%B.length].focus()}return}if(mode==='bereich'&&offenB&&!e.repeat){/* Tasten landen noch in der Welt: weiterreichen */const f=FR[offenB].f;f.focus();f.contentWindow.postMessage({typ:'taste',code:e.code},'*');if(['Space','Enter'].includes(e.code))e.preventDefault()}if(mode==='bereich'||e.ctrlKey||e.metaKey||e.altKey)return;const d=KEY[e.code];if(d){e.preventDefault();if(!e.repeat){free(d);press(d)}return}if(['Space','Enter','KeyE'].includes(e.code)){e.preventDefault();if(mode==='title'){$('go').click();return}if(!e.repeat)aktion()}});
addEventListener('keyup',e=>{const d=KEY[e.code];if(d)free(d)});addEventListener('blur',()=>held.length=0);
$('wd').onclick=aktion;$('ab').onpointerdown=e=>{e.preventDefault();aktion()};
const pad=$('pad'),pd=['up','left','right','down'];let pk=null;const pset=d=>{if(pk===d)return;if(pk)free(pk);pk=d;if(d)press(d);[...pad.children].forEach((i,j)=>i.classList.toggle('on',pd[j]===d))};
const pm=e=>{const r=pad.getBoundingClientRect(),x=e.clientX-r.left-78,y=e.clientY-r.top-78;if(Math.hypot(x,y)<14)return;pset(Math.abs(x)>Math.abs(y)?(x>0?'right':'left'):(y>0?'down':'up'))};
pad.onpointerdown=e=>{e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch(_){ }pm(e)};pad.onpointermove=e=>{if(pk)pm(e)};pad.onpointerup=pad.onpointercancel=()=>pset(null);
const touch=()=>document.body.classList.add('touch');if(matchMedia('(pointer:coarse)').matches)touch();addEventListener('pointerdown',e=>{if(e.pointerType==='touch')touch()});
$('go').onclick=()=>{$('ti').hidden=true;$('obr').hidden=false;$('go').blur();mode='go';gezeigt=karma();ort()};
let last=0,nt=0;function loop(t){const dt=Math.min(50,t-last);last=t;if(mode==='duell')duellBild(t);if(mode!=='bereich'){tick(dt);if(t>nt&&!D){nt=t+2600;const n=M.np[Math.random()*M.np.length|0];if(n&&!lock&&!(n.sicht&&!n.los))n.d=n.d===n.b?['down','left','right'][Math.random()*3|0]:n.b}draw(t)}requestAnimationFrame(loop)}
self.LERNWELT=()=>({karte:M.id,x:P.x,y:P.y,mode});
const hot=self.claude?.hot;hot?.snapshot?.(()=>({m:M.id,x:P.x,y:P.y,d:P.d,v:mode,b:offenB,l:LOOK,st:STAND}));
const start=d=>{setz('hof',27,17,'up');let e=null;if(!d)try{e=JSON.parse(sessionStorage.getItem('lernwelt'))}catch(_){}const q=d||e;
 if(q?.l){Object.assign(LOOK,q.l)}if(q?.st){const g=q.st.gesichert;uebernimm(q.st);STAND.gesichert=g||'';if(q.st.juri)juri();else if(q.st.nora)nora();else if(q.st.emil)emil()}FIG.kind=figur(LOOK);gezeigt=karma();leiste();titel();
 if(d&&MAPS[d.m]&&d.x<MAPS[d.m].w&&d.y<MAPS[d.m].h&&!MAPS[d.m].so.has(d.x+','+d.y)&&d.v!=='title'){setz(d.m,d.x,d.y,d.d);$('ti').hidden=true;$('obr').hidden=false;zeig(d.v==='bereich'?BEREICH[d.b]?d.b:'schulkeller':'welt')}requestAnimationFrame(loop)};
hot?.ready?hot.ready(start):start(hot?.data);
}
