"use strict";
const screenArt = document.getElementById("art");
let ctx=screenArt.getContext("2d",{alpha:false}), W,H,t=0;
const PI=Math.PI, TAU=2*PI, round=Math.round, floor=Math.floor, sin=Math.sin, cos=Math.cos;
const ink='#171337', ice='#e5faff', cream='#fff7d4', gold='#ffda68', candy='#ff5362', mint='#5bf1d1';
let seed=4178;
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
function rand(a,b){return a+floor(random()*(1+b-a))}
function pick(list){return list[floor(random()*list.length)]}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(round(x),round(y),round(w),round(h))}
function line(x1,y1,x2,y2,c,w=1){
 let n=Math.max(1,Math.abs(x1-x2),Math.abs(y1-y2));
 for(let i=0;i<=n;i++)rect(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,w,w,c)
}
function oval(x,y,rx,ry,c){
 rx=round(rx);ry=round(ry);for(let j=-ry;j<=ry;j++){let r=round(rx*Math.sqrt(1-(j/(ry+.3))**2));rect(x-r,y+j,2*r+1,1,c)}
}
function glow(x,y,r,color){
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,g)
}
function skyGradient(y,h,c){
 let g=ctx.createLinearGradient(0,y,0,y+h);c.forEach((col,i)=>g.addColorStop(i/(c.length-1),col));rect(0,y,W,h,g)
}
function layer(w,h,fn){
 let target=document.createElement('canvas'),old=ctx;target.width=w;target.height=h;ctx=target.getContext('2d');fn();ctx=old;return target
}
function stamp(sprite,x,y,palette,s=1,mirror=false){
 sprite.forEach((row,j)=>{for(let i=0;i<row.length;i++){let color=palette[row[i]];if(color)rect(x+s*(mirror?row.length-1-i:i),y+j*s,s,s,color)}})
}
function box(x,y,w,h,c,k=2){
 rect(x+k,y,w-2*k,h,c);rect(x,y+k,w,h-2*k,c);
 if(k>1)rect(x+1,y+1,w-2,h-2,c)
}
const alphabet={
 A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',I:'0e04040404040e',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'1111111515150a',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',
 '0':'0e11111319110e','1':'040c040404040e','2':'0e11010204081f','3':'1e01010e01011e','4':'02060a121f0202','5':'1f10101e01011e','6':'0e10101e11110e','7':'1f010204080808','8':'0e11110e11110e','9':'0e11110f01010e',
 '!':'04040404040004','?':'0e110102040004','.':'00000000000004',':':'00040000000400','/':'01010204081010',"'":'04040800000000','-':'0000000e000000','+':'0004041f040400',',':'00000000000408','<':'00020408040200','>':'00080402040800'
};
const glyphs={};
for(const [letter,data] of Object.entries(alphabet)){
 glyphs[letter]=data.match(/../g).map(x=>parseInt(x,16).toString(2).padStart(5,'0'))
}
function text(str,x,y,c=ice,s=1,align='center',bold=0,shade=null){
 str=str.toUpperCase();let step=6*s+bold;
 let length=str.length*step-s;
 if(shade)text(str,x,y+s,shade,s,align,bold);
 x=round(x-(align==='center'?length/2:align==='right'?length:0));
 for(let ch of str){
 let g=glyphs[ch];if(g)for(let j=0;j<7;j++)for(let i=0;i<5;i++)if(g[j][i]==='1')rect(x+i*s,y+j*s,s+bold,s,c);
 x+=step
 }
}
function sparkle(x,y,size,c){rect(x-size,y,1+size*2,1,c);rect(x,y-size,1,1+size*2,c);if(size>=3)rect(x-1,y-1,3,3,c);rect(x,y,1,1,'#ffffff')}
const redWear={h:'#ff8b69',a:'#f33755',b:'#ac204a',d:'#672051',r:'#633043',s:'#ffad78',p:'#ffdaa1',m:'#ffbd39',w:cream,k:ink,f:'#d97a57',l:'#9f4939',c:'#fff'};
const greenWear={...redWear,h:'#8cffe0',a:'#1ed2b3',b:'#15878f',d:'#16507a',r:'#3f2442',s:'#d9784c',p:'#f5ab67',m:'#ffe662',f:'#ab4e42',l:'#612e43'};
const kidHead=[
'......kkkkk.......',
'.....kwwwwwk......',
'.....kwwwwsk......',
'....kkkssskkk.....',
'...kaahhhhhhak....',
'..kbaahaaaaaaak...',
'..kbbbaaaaaaaak...',
'.kbbbbbbbbbbbbbk..',
'.kwwwwwwwwwwwwwk..',
'.kswwwwwwwwwwwwk..',
'..krrllrlrppprk...',
'..krrrprppppppk...',
'..krspprppkppkk...',
'..krfsppppkppkk...',
'...krssfppppppk...',
'....kksssspppk....',
'.....kkkkkkkk.....'];
const kidBody=[
'...kmmwwmmwmkk....',
'..kammmmmmmbbak...',
'.kahakbbwakbhak...',
'.kbbkhaaaabkkbk...',
'.kwwkaaawwbbkwk...',
'..kkkbbbbbbbkk....'];
const running=[
['....kbaakkbbak....','...kbbbk..kbak....','..kwwkk...kwwkk...','..kddk....kdddk...','...kk......kkk....'],
['.kkkbbakkkbaakk...','kwwbbak...kbaawk..','kdwkkk.....kwwdk..','.kk.........kdk...','.............k....'],
['.....kkbbakk......','......kaabk.......','.....kbwwk........','.....kdddk........','......kkk.........']];
const outfitColors=[
 [redWear.h,redWear.a,redWear.b,redWear.d],[greenWear.h,greenWear.a,greenWear.b,greenWear.d],
 ['#ffe397','#ffac24','#d76422','#81363f'],['#d3acff','#a774ff','#6742ac','#4d287e'],
 ['#91eeff','#3a9cff','#215fbe','#293589'],['#ffb6e3','#fa63b1','#ae327f','#702665']
];
const skinColors=[['#ffe4c0','#f7b17c','#cf7a54'],['#f7b374','#d77b4f','#ac4a39'],['#ca814d','#a95e39','#853733'],['#90533a','#723444','#582635'],['#ffd39c','#e6925a','#ba683a']];
const hairColors=[['#51253a','#933e2b'],['#261d3a','#463048'],['#984021','#e37329'],['#b06a30','#ffd769']];
let looks=[[0,0,0,0],[1,1,1,0]];
function outfit(i){
 let look=online?.members?.find(v=>v.slot===i)?.look||looks[i]||[i,0,1,0];
 if(typeof trial!=='undefined'&&trial&&state==='dress'&&editor===i){look=look.slice();look[trial.k]=trial.j}
 let [h,a,b,d]=outfitColors[look[0]],[p,s,f]=skinColors[look[1]],[r,l]=hairColors[look[2]];
 return {...redWear,h,a,b,d,p,s,f,r,l,hat:look[3],coat:look[4]||0,scarf:look[5]||0,boots:look[6]||0,extra:look[7]||0,cap:look[8]??look[0],m:outfitColors[look[9]??2][1]}
}
function tagColor(i){return ['#ff8892',mint,gold,'#daa3ff'][i]}
function kid(x,y,id,s=1,phase=-1,flip=false,portrait=false){
 let p=outfit(id);
 let f=phase<0?0:[0,1,1,0,2,2][floor(phase*12)%6],dy=f===1?-1:0;
 ctx.save();ctx.translate(round(x),round(y));ctx.scale(flip?-s:s,s);
 let [h,a,b,d]=outfitColors[p.cap],cap={...p,h,a,b,d};
 stamp(kidHead,-9,dy-26,cap);hatDetails(cap,dy);
 if(!portrait){
 if(phase>=0){
   let j=round(1.4*sin(phase*14));
   line(-5,dy-10,-11,dy-11+j,ink,4);line(-11,dy-11+j,-15,dy-10+j,ink,4);
   line(-5,dy-9,-11,dy-10+j,p.m,2);line(-11,dy-10+j,-14,dy-9+j,p.m,2);
   rect(-10,dy-10+j,2,2,p.w)
 }
 stamp(kidBody,-9,dy-10,p);stamp(running[f],-9,dy-4,p);
 if(phase>=0&&f===1){rect(-8,-9,5,4,ink);rect(-8,-8,4,2,p.a);rect(-9,-8,2,2,p.w);rect(5,-9,3,3,p.w)}
 clothing(p,dy,f)
 }
 ctx.restore()
}
function present(x,y,w,h,c,r){
 rect(x,y,w,h,ink);rect(x+1,y+1,w-2,h-2,c);rect(x+1,y+3,w-2,1,'#39164d65');rect(x-1,y,w+2,3,ink);rect(x,y+1,w,2,c);rect(x+w/2-1,y+1,2,h-2,r);line(x+w/2-3,y-2,x+w/2,y,r,2);line(x+w/2+3,y-2,x+w/2,y,r,2)
}
const sackSprite=[
'......kkk..kkkk..kkk......',
'.....khaaakkaahkkhhak.....',
'.....kbhaaaaaahhaabbk.....',
'......kbbaaaaaaaabbk......',
'.......kdbbbbbbbbdk.......',
'........kggggggggk........',
'.......koyyyyyyyyok.......',
'......kabbbaaaaabggk......',
'.....kahhhhaaaabggygk.....',
'....kahhhaaaabagybagak....',
'...kahhaaaaabbygabaggk....',
'...khhaaaaaabbgaaaaabbk...',
'..kahaaaayaaaaaaaabaabk...',
'..kaaaaygyggaaaaabaaabk...',
'.khaaaaaggggaaaabbaaabbk..',
'.khaaaagyaygaaaabbaaabbk..',
'.kaaaaaaaaaaaaabbbaaabbk..',
'.kbaaaaaaaaaabbbbbaabbdk..',
'.kbbbaaaaabbbbbbbabbdddk..',
'..kbbbbbbbbbbbbbbbbdddk...',
'...kdddddddddddddddddk....',
'....kkkkkkkkkkkkkkkkk.....'];
function sack(x,y,s=1){
 ctx.save();ctx.translate(round(x),round(y));ctx.scale(s,s);
 stamp(sackSprite,-13,-21,{k:ink,h:'#ff8b6a',a:'#f7364e',b:'#c12047',d:'#7e2148',y:cream,g:'#ffce43',o:'#de7926'});ctx.restore()
}


;
"use strict";
outfitColors.push(
 ['#e6ff94','#99d644','#438247','#1b5246'],['#ffffff','#e6f6ff','#8bbde0','#5274ad'],
 ['#9091ac','#424260','#2a2446','#1a1527'],['#ffbf82','#fb712e','#aa3627','#61243a'],
 ['#ffeaee','#ffadbb','#d06885','#8d3d69'],['#78a2fe','#3e4ca0','#252e75','#29204f'],
 ['#77dfbc','#288c68','#1a594b','#19374b'],['#e0bc83','#ae7446','#6b433b','#41213d'],
 ['#fffeba','#f5e252','#d89820','#885134'],['#adeaff','#4bcfe2','#2383b0','#284682']
);
const gearNames=[
 ['POM','BAND','BEAR','FOX EARS','ELF CAP','FROST CROWN','REINDEER','BUNNY','SANTA','SNOW OWL','STAR CAP','POLAR CAT','AURORA','NORTH STAR','ROYAL TOQUE'],
 ['PAJAMAS','STRIPE KNIT','SNOWFLAKE','PLAID','PUFFER','ELF COAT','TEDDY COAT','STAR KNIT','OVERALLS','TRAIL VEST','LONG PARKA','CANDY COAT','ROYAL CAPE'],
 ['CLASSIC','HOLLY','CANDY CANE','RAINBOW','FIRESIDE','TARTAN','FAUX FUR','MOONLIGHT','MISTLETOE','ICE RIBBON','SKY BLUE','SUNRISE','STARLIGHT'],
 ['SLIPPERS','FUR BOOTS','ICE SKATES','RED SNEAKERS','MOON BOOTS','RAIN BOOTS','ELF SHOES','SNOWSHOES','CLOUD BOOTS','CANDY SOCKS','GOLD TRIM','FIRE BOOTS','STAR BOOTS'],
 ['NONE','FRECKLES','GLASSES','EARMUFFS','BOW','SNOW GOGGLES','ROSY CHEEKS','MONOCLE','STAR CLIP','SLEEP MASK','FANCY SPECS','SPARKLES','HALO']
];
const gearKeys=['TOQUE','COAT','SCARF','BOOTS','EXTRA'];
const dyeKeys=['CLOTHES','TOQUE','TRIM','SKIN','HAIR'];
const dyes=[0,8,9,1,2];
const variants=[16,5,4,15,13,13,13,13,16,16];
let editPage=0,trial=null,closetReturn='menu';
function needed(k,j){return Math.max(0,(j-(k===3?3:1))*5+(k-2))}
function rewardAt(level){let k=(level-1)%5;return gearNames[k][floor((level-1)/5)+(k===0?3:1)]}
function restoreLooks(){
 let original=looks;
 try{let saved=JSON.parse(localStorage.getItem('dashLooks'));if(Array.isArray(saved)&&saved.length===2)original=saved}catch{}
 looks=original.map((v,i)=>variants.map((limit,k)=>{
 let j=v?.[k];
 if(!Number.isInteger(j)||j<0||j>=limit)j=k===8?(v?.[0]||0):k===9?2:0;
 if(k>=3&&k<=7&&needed(k,j)>cleared)return 0;
 return j>=0&&j<limit?j:0
 }))
}
function changeLook(k,j){
 let a=looks[editor];
 trial=null;
 if(k>=3&&k<=7&&needed(k,j)>cleared){trial={k,j};return}
 a[k]=j;
 try{if((k===0||k===8)&&!editor)localStorage.setItem('colorSet','yes');localStorage.setItem('dashLooks',JSON.stringify(looks))}catch{}
}
function closet(back='menu'){editor=0;editPage=0;trial=null;closetReturn=back;go('dress')}
function dress(){
 const m=round(W/2),y=panel('WARDROBE',294,256);
 const look=looks[editor];
 function tab(label,x,yy,w,active,tap){
 let hot=action(label,x,yy,w,18,tap);
 box(x,yy,w,18,active?gold:hot?'#7167b2':'#3c3670');text(label,x+w/2,yy+5,active?'#502639':cream,1,'center',1)
 }
 tab('P1 / ONLINE',m-135,y+37,88,editor===0,()=>{editor=0;trial=null});
 tab('LOCAL P2',m-42,y+37,72,editor===1,()=>{editor=1;trial=null});
 text(cleared+'/60 WON',m+86,y+43,mint);
 box(m-136,y+64,91,135,'#3d3973');
 for(let i=0;i<12;i++)sparkle(m-130+(i*23)%80,y+72+(i*37)%110,1,'#716a9f');
 oval(m-90,y+171,33,6,'#201d43');
 kid(m-90,y+170,editor,3,-1);
 text(trial?'PREVIEW':'EQUIPPED',m-90,y+184,trial?gold:mint);
 tab('GEAR',m-37,y+64,79,editPage===0,()=>{editPage=0;trial=null;buttonsDirty=true});
 tab('COLOURS',m+47,y+64,89,editPage===1,()=>{editPage=1;trial=null;buttonsDirty=true});
 if(!editPage)for(let k=3;k<=7;k++){
 let line=y+86+23*(k-3),id=trial?.k===k?trial.j:look[k],name=gearNames[k-3][id],lv=needed(k,id);
 text(gearKeys[k-3],m-36,line+6,'#bab8e6',1,'left');
 for(let dir of [-1,1]){
 let x=dir===1?m+116:m+6;
 let hot=action((dir===1?'Next ':'Previous ')+gearKeys[k-3],x,line,20,19,()=>changeLook(k,(id+dir+variants[k])%variants[k]));
 box(x,line,20,19,hot?'#948ce8':'#534985');text(dir===1?'+':'-',x+10,line+6,cream,1,'center',1)
 }
 text(name,m+71,line+6,lv>cleared?gold:ice);
 }else for(let d=0;d<5;d++){
 let k=dyes[d],line=y+85+[0,27,54,81,99][d],colors=k===1?skinColors.map(c=>c[0]):k===2?hairColors.map(c=>c[1]):outfitColors.map(c=>c[1]);
 text(dyeKeys[d],m-36,line+(d<3?9:4),'#ccc5ef',1,'left');
 colors.forEach((c,j)=>{
 let x=m+8+16*(j%8),yy=line+floor(j/8)*13;
 let hot=action(dyeKeys[d]+' colour '+(j+1),x,yy,16,13,()=>changeLook(k,j));
 box(x,yy,15,13,j===look[k]?gold:hot?ice:ink,1);rect(x+2,yy+2,11,9,c);if(j===look[k]){rect(x+5,yy+4,5,5,ink);rect(x+6,yy+5,3,3,cream)}
 })
 }
 const lv=trial?needed(trial.k,trial.j):cleared+1;
 let hint=lv>60?'ALL 60 REWARDS UNLOCKED!':(trial?'UNLOCK':'NEXT')+'  '+rewardAt(lv)+'  /  PART '+Math.ceil(lv/20)+' LV '+((lv-1)%20+1);
 text(hint,m,y+207,trial?gold:mint);
 button('DONE',m,y+220,133,()=>{trial=null;go(closetReturn)},true)
}
function hatDetails(p,dy){
 ctx.save();ctx.translate(0,dy);
 let j=p.hat;
 if(j===1){rect(-7,-20,13,2,p.m);rect(-2,-25,4,2,p.m)}
 if(j===2||j===9){for(let i of [-6,5]){oval(i,-23,3,3,ink);oval(i,-23,2,2,j===9?cream:p.h);if(j===9)rect(i-1,-24,2,2,ink)}rect(-7,-18,13,2,p.b)}
 if([3,7,11].includes(j)){
 for(let d of [-1,1]){let a=d*5;for(let i=0;i<6;i++){let w=j===7?2:1+floor(i/2);rect(a-w,-28+i,2*w+1,1,ink);if(i>0)rect(a-w+1,-28+i,2*w-1,1,j===3?'#ff873e':j===7?'#ffd3da':p.m)}}
 }
 if(j===4||j===8){
 let a=j===8?candy:'#25ac64';box(-7,-25,12,7,a);box(-11,-24,7,4,a);rect(-11,-22,3,5,a);oval(-10,-17,2,2,j===8?cream:gold);rect(-7,-19,14,2,j===8?ice:candy)
 }
 if(j===5||j===14){let c=j===5?'#90f7ff':gold;rect(-6,-22,13,3,c);for(let i of [-6,0,6]){rect(i-1,-25,3,5,c);rect(i,-26,1,1,cream)}rect(-1,-22,3,2,j===5?'#2377bc':candy)}
 if(j===6)for(let d of [-1,1]){line(d*4,-22,d*7,-28,'#bb7135',2);rect(d*7-1,-26,4,2,gold);rect(d*5,-27,1,4,gold)}
 if(j===10||j===13){sparkle(0,-23,4,j===10?gold:ice);rect(-6,-18,13,2,j===10?gold:mint)}
 if(j===12)for(let i=0;i<4;i++)rect(-6,-22+i,13,1,[mint,'#5dcffa','#957bfa','#ffbada'][i]);
 ctx.restore()
}
function clothing(p,dy,f){
 ctx.save();ctx.translate(0,dy);
 let j=p.coat,a=p.a,b=p.b,m=p.m;
 if(j){
 rect(-4,-8,8,4,a);
 if(j===1||j===11){rect(-4,-7,8,1,j===11?candy:cream);rect(-4,-5,8,1,j===11?cream:m)}
 if(j===2||j===7)sparkle(0,-6,2,j===2?ice:gold);
 if(j===3){rect(-3,-8,2,4,b);rect(1,-8,2,4,b);rect(-4,-6,8,1,m)}
 if(j===4||j===9){rect(-5,-8,10,6,j===4?b:m);for(let k of [-8,-6,-4])rect(-5,k,10,1,a);rect(-1,-8,1,6,ink)}
 if(j===5){rect(-5,-8,10,5,'#20a572');rect(-5,-5,10,2,ink);rect(-1,-5,3,2,gold)}
 if(j===6){box(-5,-8,10,6,'#b87032');oval(0,-6,2,2,'#ffdc9e')}
 if(j===8){rect(-4,-6,8,4,'#4c5ca7');for(let q of [-3,2])rect(q,-9,2,4,'#6179ed')}
 if(j===10||j===12){rect(-5,-8,10,7,j===10?a:'#903899');rect(-5,-3,10,2,j===10?cream:gold);rect(0,-8,1,5,m)}
 }
 if(p.scarf){
 let k=p.scarf,c=[m,'#188e65',candy,gold,'#ef5e35','#17755d',ice,'#663eb5','#289c68',mint,'#389bff','#ffb572',gold][k];
 rect(-6,-10,12,2,c);rect(-5,-9,3,5,c);
 for(let i=-5;i<6;i+=3)rect(i,-10,1,2,k===3?outfitColors[(i+5)%6][1]:k===1||k===8?candy:k===5?ink:cream);
 rect(-5,-5,3,1,k%2?gold:cream)
 }
 if(p.boots){
 let k=p.boots,c=[b,'#905132',ice,candy,'#8b75ad',gold,'#28ac73','#b36938','#c7f3ff','#e64564','#a44e38','#ff8122','#7537bf'][k];
 for(let q of f===2?[0]:f===1?[-8,6]:[-5,4]){rect(q-1,-2,3,2,c);rect(q-1,-2,3,1,k%2?ice:gold);rect(q-1,0,4,1,k===2||k===7?ice:ink);if(k>=10)rect(q+2,-1,2,1,gold)}
 }
 switch(p.extra){
 case 1:rect(-1,-12,1,1,p.r);rect(1,-12,1,1,p.r);break;
 case 2:case 7:case 10:
 for(let x of p.extra===7?[1]:[1,5]){rect(x-1,-15,4,4,p.extra===2?ink:gold);rect(x,-14,2,2,'#7ad3e8');rect(x,-14,1,1,ice)}break;
 case 3:oval(-5,-14,3,3,m);break;
 case 4:box(-7,-18,4,4,candy);box(-2,-18,4,4,candy);rect(-4,-17,3,2,gold);break;
 case 5:case 9:box(-1,-15,8,4,ink);rect(0,-14,6,2,p.extra===5?'#57dbed':'#a187d1');break;
 case 6:rect(-1,-12,3,1,'#fc6b68');rect(5,-12,2,1,'#fc6b68');break;
 case 8:sparkle(-4,-16,2,gold);break;
 case 11:sparkle(-10,-10,2,ice);sparkle(9,-21,2,gold);break;
 case 12:oval(0,-28,7,1,gold);rect(-4,-28,9,1,ink);break
 }
 ctx.restore()
}


;
"use strict";
let landscape,logo,twinkles=[],stars=[],snow=[];
const logoLetters={
 S:['01111111','11111111','11100000','11100000','11111110','01111111','00000111','00000111','11111111','11111110'],
 A:['00111100','01111110','11100111','11100111','11100111','11111111','11111111','11100111','11100111','11100111'],
 C:['01111111','11111111','11100000','11100000','11100000','11100000','11100000','11100000','11111111','01111111'],
 K:['11100111','11100111','11101110','11111100','11111000','11111100','11101110','11100111','11100111','11100111'],
 D:['11111110','11111111','11100111','11100111','11100111','11100111','11100111','11100111','11111111','11111110'],
 H:['11100111','11100111','11100111','11100111','11111111','11111111','11100111','11100111','11100111','11100111']
};
function makeLogo(){
 seed=25;
 return layer(332,82,()=>{
 let cells=[];
 [...'SACKDASH'].forEach((ch,n)=>{
 let x=19+n*37+(n>3?10:0),y=26;
 logoLetters[ch].forEach((row,j)=>{[...row].forEach((v,i)=>{if(v==='1')cells.push({x:x+i*4,y:y+4*j,n,j,i,top:!j||logoLetters[ch][j-1][i]==='0',side:!i||row[i-1]==='0',base:j===9||logoLetters[ch][j+1][i]==='0'})})})
 });
 for(let {x,y} of cells)rect(x-4,y-4,12,19,'#110e30')
 for(let {x,y,n} of cells)rect(x-1,y+4,6,7,n<4?'#934056':'#771844')
 for(let {x,y} of cells)rect(x-2,y-2,8,9,'#351439')
 for(let {x,y,n,j,i,side,top,base} of cells){
 let row=n<4?['#fffdfa','#fffceb','#fff7dd','#fff7dd','#fff0c9','#ffebbb','#ffe5ac','#ffde92','#ffcf7c','#ffbd68']:['#ff8768','#ff695c','#ff6156','#ff5450','#ff444d','#fb3747','#f63146','#f52944','#e92649','#d41d46'];
 rect(x,y,4,4,row[j]);if(top)rect(x,y,4,2,n<4?'#ffffff':'#ffad82');
 if(side)rect(x,y,1,4,n<4?'#ffffff':'#ffac80');
 if(base)rect(x,y+2,4,2,n<4?'#e88651':'#b41746');
 }
 // Soft caps of frost along the lettering.
 function cap(x,y,w){
 for(let j=0;j<2;j++){
 let b=j===0?2:0,k=b?ink:'#f6ffff';
 box(x-b,y-b,w+b*2,5+b*2,k);box(x+3-b,y-2-b,w-9+2*b,5+2*b,k);box(x+8-b,y-4-b,8+2*b,5+2*b,k);
 if(j){rect(x+1,y+4,w-2,2,'#acdafa');rect(x+4,y+4,3,5,'#bfebff');rect(x+4,y+3,3,4,'#f9ffff');rect(x+w-7,y+3,3,4,'#c5ebff')}
 }
 }
 cap(94,23,25);cap(189,23,24);cap(281,23,29);
 // Floppy Santa hat.
 stamp(['...........kkkkkk..........',
 '.........kkhhhhhhkk........',
 '.......kkhhhaaaaaaak.......',
 '......khhaaaaaaaaabakk.....',
 '.....khaaaaaaaaaabbbbak....',
 '....khaaaabaaaaaaaabbbak...',
 '...khaaaabaaaaaaaaaabbbk...',
 '..khaaaabaaaaaaaaaaaabbbk..',
 '..kaaaabaaaaaakkkkkkkkkkkk.',
 '.kaaaabaaakkkkwwwwwwwwwwwwk',
 '.kaaabkkkkwwwwwwwwwwwwwwwwk',
 '.kbabkwwwwwwwwwwwwwwsssssck',
 '.kbabkwwwwwwwwssssccckkkkk.',
 '.kbbbkwwwwsssccckkkk.......',
 '.kbbbkssscckkk.............',
 '..kkk.kkkkk................',
 '...kkkk....................',
 '..kwwwwk...................',
 '.kwwwwwwk..................',
 '.kwwwwwsk..................',
 '..ksssck...................',
 '...kkkk....................'],0,0,{k:ink,w:'#ffffff',s:'#d5efff',c:'#a3c3f3',b:'#c22749',a:'#fb3c4a',h:'#ff8560'},2)
 })
}
function fir(x,y,h,colors,flake=0){
 let w=h*.26;
 rect(x-h*.035,y-h*.24,h*.07,h*.25,colors[0]);
 for(let tier=5;tier>=0;tier--){
 let top=y-h+tier*h*.121,bottom=top+h*(.21+tier*.023),r=w*(.34+tier*.14);
 let slope=bottom-top;
 for(let i=-round(r);i<=round(r);i++){
 let d=Math.abs(i)/r,edge=round(top+slope*d**.84)+rand(-1,1),b=round(bottom-h*.035*(1-d)+sin(i*1.7)*1.5+rand(-1,2));
 rect(x+i,edge,1,Math.max(1,b-edge),colors[0]);
 if(colors[1]){
 let trim=rand(1,3)+Math.abs(sin(i*.5))*h*.024;
 if(b-edge>trim)rect(x+i,edge,1,b-edge-trim,colors[1]);
 if(flake>0){
 let z=edge+rand(0,2),thick=(1-d)*h*.052+rand(0,2)+sin(i*.44)*h*.014;
 rect(x+i,z,1,Math.max(1,thick),colors[2]);if(i<r*.32&&colors[3])rect(x+i,z,1,Math.max(1,thick*.46),colors[3]);
 }
 }
 }
 }
}
function bulb(x,y,c,size=1){
 glow(x,y,size*5,c+'80');oval(x,y,size,size,c);rect(x,y,1,1,cream);
 twinkles.push([x,y,c,random()*6])
}
function decorated(x,y,h){
 let d=h/135;
 oval(x,y,h*.35,h*.06,'#6781cd');fir(x,y,h,['#0a193b','#103657','#277493','#82c6ea'],1);
 for(let j=0;j<5;j++){
 let width=(12+5*j)*d,base=y-h+(.20+.158*j)*h;
 let cord=u=>base+5*d*cos(PI*u/2)+u*(j%2?-3:3);
 for(let i=-width;i<=width;i++)rect(x+i,cord(i/width),1,2,'#102144');
 for(let i=-width;i<=width;i+=7*d)bulb(x+i,cord(i/width)+1,pick(['#ffbb40','#ff4b58','#ffdc51','#5dffea','#ffa239']),1);
 for(let i=0;i<=j+1;i++){
 let xx=x+rand(-width*.8,width*.8),yy=base+rand(9,14);
 oval(xx,yy,2,2,'#78234c');oval(xx,yy-1,2,2,pick(['#ed394a','#ffb234','#26d7b8']));rect(xx-1,yy-2,1,1,cream)
 }
 }
 glow(x,y-h-2,22,'#ffbd4c88');
 stamp(['.....w.....','.....y.....','....ywy....','yyyywwwyyyy','.yywwwwwyy.','..yywwwyy..','...yyyyy...','..yyy.yyy..','..yy...yy..','.y.......y.'],x-10,y-h-13,{w:cream,y:'#ffcc44'},2)
 present(x-21,y-10,15,11,'#ee4144',gold);present(x-8,y-15,13,16,mint,cream);present(x+6,y-9,16,10,gold,'#de3454')
}
function moon(x,y){
 glow(x,y,75,'#8bcaff44');glow(x,y,35,'#cdfaff55');
 oval(x,y,17,17,'#a6dfff');oval(x,y-1,17,16,'#fffee3');
 for(let [dx,dy,r] of [[-9,4,3],[-5,9,2],[8,-7,3],[2,-11,2],[10,0,1],[-10,0,1]])oval(x+dx,y+dy,r,r,'#ffeec2')
}
function mountain(x,y,r,col,snow,shade){
 let b=191;for(let i=-r;i<=r;i++){
 let f=Math.abs(i)/r,top=y+(b-y)*f+sin(i/4)*1.1+sin(i*2)*1.5;
 let length=(b-y)*(.31+sin(i/5)*.08+sin(i/2.4)*.034+sin(i)*.022-f*.57);
 rect(x+i,top,1,b-top+4,col);
 if(length>0)rect(x+i,top,1,length,i<sin(i/7)*9-2?shade:snow)
 }
}
function windowPane(x,y,w,h){
 box(x-3,y-3,w+6,h+7,'#26183b');rect(x-1,y-1,w+2,h+2,'#a25041');
 rect(x,y,w,h,'#ff9d3d');rect(x+1,y+3,w-2,h-4,'#ffd560');rect(x+2,y+h*.5,w-4,h*.45,'#fff19a');
 rect(x+w/2-1,y,2,h,'#9d4536');rect(x,y+h*.45,w,2,'#a33f35');
 rect(x-4,y+h+1,w+8,3,ink);rect(x-4,y+h,w+8,2,'#b3defd');glow(x+w/2,y+h/2,h*1.3,'#ff8a2550')
}
let chimney;
function cabin(x,y){
 ctx.save();ctx.translate(x,y);chimney=[x+30,y-121];
 oval(0,-1,84,8,'#6785cd');
 // Timber and brick.
 rect(19,-119,19,56,ink);rect(21,-118,15,51,'#7f3d4a');
 for(let j=0;j<10;j++){rect(21,-118+j*5,15,1,'#491f3d');rect(25+6*(j%2),-118+j*5,1,5,'#491f3d')}
 rect(16,-121,25,8,ink);box(15,-123,26,6,'#dbf6ff');rect(18,-118,21,2,'#849ee0');
 rect(-60,-66,162,65,ink);
 for(let j=0;j<15;j++){
 let r=6+j*4;
 rect(-r,-110+j*4,r*2,5,ink)
 }
 for(let j=0;j<18;j++){
 let yy=-105+6*j,r=Math.min(56,5+j*7);
 rect(-r,yy,r+(j>7?100:r),5,pick(['#904347','#8a3b43','#783647']));
 rect(-r,yy,r+(j>7?100:r),1,'#b35646');
 for(let i=0;i<7;i++)rect(rand(-r,r),yy+rand(1,4),rand(1,7),1,'#55223b69')
 }
 for(let i of [-58,-23,21,53]){rect(i,-58,6,57,'#3a1831');rect(i+1,-57,2,56,'#b3543a')}
 // Gable with piled snow and lights.
 for(let i=-71;i<=118;i++){
 let yy=-117+Math.min(Math.abs(i)*.83,55),v=i>70?rand(-1,1):0;
 rect(i,yy-2,1,22,ink);rect(i,yy+12,1,5,'#6b2e3a');rect(i,yy+9,1,4,'#bd6544');
 let dip=round(1.3*sin(i*.27));
 rect(i,yy-4+v,1,15+dip,'#7387d3');rect(i,yy-4+v,1,12+dip,'#adceff');rect(i,yy-5+v,1,7+dip,'#e5f9ff');
 if(i%7===0)rect(i,yy+5,2,rand(3,10),'#bddfff')
 }
 for(let i=-68;i<100;i+=7)bulb(i,-97+Math.min(Math.abs(i)*.83,55),pick(['#ffd552','#ff4350','#53fcc7','#ff8e20']));
 windowPane(-10,-80,20,19);windowPane(-48,-40,17,23);windowPane(29,-40,17,23);windowPane(70,-40,17,23);
 rect(-15,-45,30,44,ink);rect(-12,-42,24,39,'#b65738');for(let i=-10;i<12;i+=5)rect(i,-41,1,37,'#75313a');
 rect(-9,-39,18,11,'#ffbf47');rect(-1,-39,2,11,'#803639');oval(8,-18,1,1,gold);
 oval(0,-26,8,8,'#113738');oval(0,-27,7,7,'#1f815f');oval(0,-27,4,4,'#894033');rect(-4,-23,8,3,candy);
 for(let i=0;i<3;i++){rect(-17-i*3,-5+i*4,34+i*6,5,ink);rect(-17-i*3,-5+i*4,34+i*6,2,'#bcd7fe')}
 for(let i of [-20,20]){rect(i-2,-34,5,10,ink);rect(i-1,-32,3,6,cream);glow(i,-29,16,'#ffa32aa0')}
 ctx.restore();
 for(let b of twinkles)if(b.length===4&&b[1]<0){b[0]+=x;b[1]+=y}
}
function fence(x,y,n){
 for(let j of [0,9]){
 rect(x,y+j,n*16,5,'#312047');rect(x,y+j+1,n*16,2,'#78404b');rect(x,y+j-1,n*16,2,'#c9e5ff')
 }
 for(let i=0;i<=n;i++){
 let xx=x+i*16;rect(xx-2,y-4,6,22,ink);rect(xx-1,y-3,3,20,'#804552');rect(xx-1,y-3,1,20,'#c4725d');box(xx-3,y-6,8,4,'#dff5ff');oval(xx,y+17,6,2,'#b9ddff')
 }
}
function makeScene(){
 seed=476;twinReset();
 let mid=round(W/2),narrow=W<380, treeX=narrow?mid-126:Math.min(mid-144,round(W*.134)), homeX=narrow?mid+155:Math.max(mid+163,round(W*.885));
 landscape=layer(W,270,()=>{
 skyGradient(0,205,['#130e3d','#21216a','#3945a0','#755cc4','#ec88be','#ffc6ac']);
 glow(mid,109,145,'#7959e250');
 let mx=mid-Math.min(mid-25,194),my=W<440?65:50;
 moon(mx,my);
 for(let j=0;j<180;j++){
 let x=rand(0,W),y=rand(0,136);if(Math.hypot(x-mx,y-my)<22)continue;
 rect(x,y,1,1,pick(['#aab0ff','#cde4ff','#939bee','#ffffff']));if(j%8===0)stars.push([x,y,random()*6])
 }
 for(let j=0;j<32;j++){
 let x=rand(0,W),y=rand(74,151);
 for(let k=0;k<9;k++)rect(x+rand(-30,22),y+rand(-4,5),rand(6,43),rand(1,3),'#ffa9e122')
 }
 for(let x=-22;x<W+66;x+=rand(42,93))mountain(x,rand(103,136),rand(62,103),'#6356ad','#e8b3e3','#a886d4');
 mountain(mid-116,95,90,'#443f93','#b4b7ff','#797ed8');mountain(mid+112,110,92,'#504394','#e2b0e0','#8e77d3');
 for(let j=0;j<3;j++){
 let c=['#414497','#2e337a','#1b245a'][j];
 for(let x=-4;x<W+12;x+=rand(4,9)){
 let y=round(178+j*13+sin(x*.025+j)*8);
 rect(x-5,y-9,13,48,c);fir(x,y,rand(12,32)+j*5,[c])
 }
 }
 for(let x=0;x<W;x++){
 let y=185+sin(x*.025)*3;
 rect(x,y,1,91,'#7e9fe6');rect(x,y+5,1,90,'#acc6f7')
 }
 for(let x=-5;x<W+10;x+=rand(12,27)){
 let high=Math.abs(mid-x)>130?rand(47,111):rand(23,46);
 fir(x,rand(194,202),high,['#182154','#263c78','#526fb6','#7996d9'],1)
 }
 for(let x=0;x<W;x++){
 let y=202+sin(x/33)*3+cos(x/49)*2;rect(x,y,1,83,'#ceeaff');rect(x,y+7,1,75,'#a3cbff');
 rect(x,217+sin(x*.031)*3,1,60,'#d9f2ff');rect(x,236+sin(x*.037)*3,1,50,'#9cb8f5');
 rect(x,245+sin(x*.021)*4,1,50,'#708bd7');
 }
 for(let i=0;i<W*.5;i++)rect(rand(0,W),rand(204,265),rand(2,16),1,pick(['#ffffff70','#6168c13b']));
 fence(treeX+12,191,5);fence(homeX-101,187,5);
 cabin(homeX,201);
 decorated(treeX,213,narrow?113:131);
 for(let x of [-7,W+9]){fir(x,226,rand(74,106),['#0d193b','#1d285a','#4563ad','#85aaec'],1)}
 for(let j=0;j<2;j++)for(let x=-10;x<W+24;x+=rand(7,19)){
 let y=258+j*11+7*sin(x*.021)+Math.min(0,Math.min(x,W-x)-92)*.28;
 oval(x,y+8,23,9,j?'#182352':'#5067b3');oval(x,y+2,19,6,j?'#263e80':'#8daafa');oval(x,y,17,4,j?'#4560a6':'#c0dfff')
 }
 for(let i=0;i<24;i++){
 let x=rand(0,66),y=rand(244,270)+x*.24;if(i%2)x=W-x;
 fir(x,y+14,rand(20,45),['#091535','#131d4c','#304886','#587ad2'],1)
 }
 });
 for(let i=0;i<140;i++)snow.push([random()*W,random()*270,5+random()*14,random()*6]);
}
function twinReset(){twinkles=[];stars=[];snow=[]}
function winter(){
 let mid=round(W/2);
 ctx.drawImage(landscape,0,0);
 for(let i=0;i<8;i++){
 let p=(t*.15+i/8)%1;oval(chimney[0]+p*32+sin(7*p)*5,chimney[1]-p*60-4,4+p*8,4+p*6,'#e9dafe22')
 }
 for(let [x,y,p] of stars)if(sin(t*2+p)>.1)sparkle(x,y,1+round(sin(t*2+p)),'#d0edff');
 for(let [x,y,c,p] of twinkles)if(sin(3*t+p)>.35){glow(x,y,6,c+'6a');rect(x,y,1,1,'#ffffdd')}
 for(let [x,y,v,a] of snow){
 let j=(y+v*t)%270,i=(x+W+8*sin(t*.65+a)+t*3)%W;
 let s=v>16?2:1;rect(i,j,s,s,v>14?'#eafaffce':'#dce8ff88')
 }
 for(let b=0;b<2;b++){
 let x=mid+(b?-64:-7)+2*sin(t*2+b*4),y=b?237:232;
 oval(x,y+1,24,3,'#7189d4');oval(x,y+1,16,2,'#4c61b3');
 for(let i=0;i<6;i++){let p=(t*2+i*.16)%1;oval(x-7-p*34,y-2-8*sin(p*PI),3-p*2,2-p,ice)}
 let runningKid=layer(68,56,()=>kid(38,53,b,2,t+b*.19));ctx.drawImage(runningKid,round(x-31),round(y-43+sin(t*12+b*4)),55,45)
 }
 let sx=mid+84;oval(sx,232,31,4,'#7189d4');oval(sx,231,23,3,'#495aa7');
 glow(sx,210,33,'#ffe46675');sack(sx,231,2);present(sx+14,221,14,13,'#288d83',gold);
 for(let [dx,dy,p] of [[-30,-28,0],[24,-41,2],[30,-19,4],[-17,-49,1]])sparkle(sx+dx,231+dy,round(2+sin(t*3+p)),cream);
 const scale=Math.min(1,(W-90)/332),y=round(83-74*scale+sin(t*1.75)*1.2);
 ctx.drawImage(logo,mid-round(166*scale),y,round(332*scale),round(82*scale));
 for(let [dx,dy] of [[-173,59],[171,40],[158,84],[-145,88],[132,19],[-60,18]])sparkle(mid+dx*scale,dy+(1-scale)*60,round(2.5+1.5*sin(t*3+dx)),gold)
}


;
"use strict";
const levelW=480,levelH=270,finish={x:432,y:225};
const walls=[],objects=[],obstacles=[];
let house;
function rug(x,y,w,h,c,c2){
 for(let i=0;i<h;i+=3)rect(x-2,y+i,w+4,1,'#e9ae74');
 rect(x,y,w,h,'#4c243b');rect(x+1,y+1,w-2,h-2,c);rect(x+3,y+3,w-6,h-6,c2);rect(x+4,y+4,w-8,h-8,c);
 for(let i=8;i<w-6;i+=7)for(let j of [6,h-7])rect(x+i,y+j,2,1,c2);
 for(let j=0;j<2;j++){
 let n=Math.min(w,h)*.32-j*4;for(let a of [-1,1])for(let b of [-1,1])line(x+w/2+n*a,y+h/2,x+w/2,y+h/2+n*b,c2)
 }
 sparkle(x+w/2,y+h/2,2,c2)
}
function pot(x,y){
 box(x-6,y-8,12,9,ink);rect(x-4,y-6,8,6,'#b74b36');rect(x-5,y-7,10,2,'#ed8d4b');
 for(let i=0;i<16;i++){let X=x+rand(-7,7),Y=y-rand(9,18);oval(X,Y,3,4,'#133b42');oval(X,Y-1,2,3,pick(['#218071','#56ac63','#2f8756']));if(i%4===0)rect(X,Y,2,2,candy)}
}
function lamp(x,y){
 rect(x-3,y-2,7,2,ink);rect(x,y-9,2,8,'#ffbd5d');box(x-5,y-13,11,7,ink);
 rect(x-3,y-13,7,4,'#ff8838');rect(x-4,y-10,9,3,'#ffe76e');glow(x,y-9,24,'#ffb72573')
}
function woodTop(x,y,w,h){
 box(x,y-3,w,h+3,'#31182b');rect(x+2,y-1,w-4,h-6,'#bc623a');rect(x+2,y-2,w-4,2,'#ffb263');
 rect(x+2,y+h-6,w-4,4,'#733341');rect(x+2,y+h-6,w-4,1,'#eb9258');
 for(let i=0;i<w*h*.012;i++)rect(rand(x+2,x+w-8),rand(y,y+h-8),rand(2,6),1,'#75293170')
}
function bed(x,y,w,h,i){
 let p=i?greenWear:redWear;
 box(x,y-7,w,h+8,ink);rect(x+2,y-5,w-4,h+3,'#884042');rect(x+2,y-4,w-4,2,'#ee9550');rect(x+2,y+1,w-4,h-6,'#d6c4e2');
 box(x+4,y+2,w-8,8,'#fff7d2');rect(x+3,y+11,w-6,17,p.b);
 rect(x+4,y+12,w-8,14,p.a);rect(x+2,y+10,w-4,3,cream);
 for(let i=-1;i<=1;i++)sparkle(x+12+i*6,y+19,1,p.h);
 rect(x+2,y+h-5,w-4,4,'#71323b');rect(x+2,y+h-6,w-4,2,'#e08a50')
}
function drawItem(x,y,w,h,name,b){
 let cx=round(x+w/2),cy=round(y+h/2);
 oval(cx,y+h-1,w/2+1,3,'#32132e6b');
 if(name==='bed')return bed(x,y,w,h,b);
 if(name==='plant')return pot(cx,y+h-2);
 if(name==='tree'){
 fir(cx,y+h-3,43,['#0b3432','#16644b','#3a9458','#77ad61'],1);
 for(let i=0;i<14;i++)rect(cx+rand(-5,5),y-rand(-8,18),2,2,pick([candy,ice,gold]));
 sparkle(cx,y+h-46,4,gold);glow(cx,y+h-46,10,'#ffc1207a');
 present(x-3,y+7,10,8,candy,gold);present(x+12,y+5,10,10,gold,candy);return
 }
 if(name==='sofa'){
 let p=b?['#204050','#287078','#55b4a1','#a2e8c0']:['#602139','#aa2945','#e55854','#ff9e6b'];
 box(x,y-4,w,h+4,ink);box(x+1,y-3,w-2,h+2,p[0]);
 box(x+2,y-3,w-4,8,p[2]);rect(x+4,y-3,w-8,1,p[3]);
 for(let i of [x+4,cx+1]){rect(i,y+6,floor(w/2)-5,h-11,p[1]);rect(i,y+6,floor(w/2)-5,3,p[2])}
 for(let i of [x+1,x+w-6]){box(i,y+3,5,h-6,p[1]);rect(i,y+3,5,4,p[2]);rect(i+1,y+3,3,1,p[3])}
 box(x+5,y+1,7,7,'#ffb45c');rect(x+6,y+2,5,4,cream);return
 }
 if(name==='books'){
 rect(x,y-6,w,h+6,ink);
 for(let j=y-4;j<y+h-6;j+=9){
 rect(x+1,j-1,w-2,2,'#be6344');
 for(let k=x+2;k<x+w-3;k+=3){let d=rand(4,7);rect(k,j+8-d,2,d,pick(['#eb9e51','#a94150','#499c96','#446394','#fbd396']));rect(k,j+6,2,1,'#ffda9577')}
 }
 rect(x+1,y+h-3,w-2,2,'#994542');return
 }
 if(name==='fire'){
 rect(x,y-11,w,h+11,ink);for(let j=0;j<6;j++)for(let i=0;i<4;i++)rect(x+1+i*7,y-10+j*4,6,3,'#a4473b');
 rect(x+6,y-3,16,15,ink);rect(x-2,y-12,w+4,3,ink);rect(x-2,y-12,w+4,1,'#ffc572');
 for(let i of [x+3,x+w-7]){rect(i,y-9,4,7,candy);rect(i,y-9,4,2,cream);rect(i-1,y-4,5,3,'#d93746')}
 return
 }
 woodTop(x,y,w,h);
 if(name==='night')lamp(cx,y+4);
 if(name==='desk'){rect(cx-7,y+1,14,9,ink);rect(cx-6,y+1,12,8,cream);rect(cx,y+1,1,8,'#d68d60');for(let i=3;i<=7;i+=2)rect(cx+2,y+i,3,1,'#a6624d');lamp(x+6,y+6)}
 if(name==='dinner'){
 rect(x+20,y-2,15,h-4,'#922538');rect(x+21,y-2,13,h-6,'#d33642');
 for(let i of [x+9,x+w-10])for(let j of [y+7,y+19,y+31]){
 oval(i,j,5,4,'#893136');oval(i,j-1,5,4,cream);oval(i,j-1,3,2,'#eda656');rect(i-7,j-3,1,6,ice)
 }
 for(let i of [-10,10]){rect(cx-1,cy+i-9,3,6,cream);rect(cx,cy+i-12,1,3,gold);glow(cx,cy+i-12,9,'#ffb72970')}
 oval(cx,cy-4,8,5,'#175343');oval(cx,cy-5,6,4,'#33814c');rect(cx-2,cy-6,4,3,candy)
 }
 if(['stove','sink','counter'].includes(name)){
 rect(x+1,y-4,w-2,h-4,'#dab386');rect(x+1,y-4,w-2,1,cream);
 if(name==='sink'){
 rect(cx-9,y-3,18,6,ink);rect(cx-8,y-2,16,4,'#6b99b6');rect(cx-1,y-6,3,6,ice);rect(x+4,y-6,5,7,'#59bfa9')
 }else if(name==='stove'){for(let i=0;i<3;i++){oval(x+7+i*10,y,4,3,ink);oval(x+7+i*10,y,2,1,'#a1544a')}}
 else {oval(cx,y,6,4,cream);for(let i=-3;i<5;i+=3)oval(cx+i,y-1,2,2,'#a95122')}
 }
}
function makeHouse(){
 seed=5235;
 house=layer(480,270,()=>{
 rect(0,0,480,270,ink);
 for(let j=43;j<258;j+=6)for(let i=-rand(0,26);i<480;i+=28){
 rect(i,j,28,6,'#783742');rect(i,j,27,5,pick(['#ab5a42','#b56343','#b66044','#ac5640','#b35a42']));
 rect(i,j,27,1,'#d97b4959');rect(i+rand(1,10),j+rand(2,4),rand(4,13),1,'#68203233')
 }
 decorateFloor();
 for(let [x,y,w,h] of walls){
 rect(x,y+3,w+2,h+1,'#39143168');rect(x,y,w,h,'#271935');rect(x+1,y+1,w-2,h-2,'#61263a');rect(x+1,y+1,w-2,h-5,'#a7503b');rect(x+1,y+1,w-2,1,'#ed9257');
 if(w<h)rect(x+1,y+1,1,h-4,'#ed9257');
 if(w>28)for(let i=x+6;i<x+w-3;i+=10)rect(i,y+2,1,2,'#69333b')
 }
 for(let x of [29,84,142,197,259,323,377,441]){
 rect(x-10,31,21,14,ink);rect(x-9,32,19,11,'#597dd2');rect(x-9,39,19,4,'#c3edff');rect(x,31,1,12,ink);rect(x-9,36,19,1,ink);
 for(let a of [-11,9])rect(x+a,30,4,13,'#c63344')
 }
 for(let i=12;i<470;i++){
 let y=31+sin(PI*(i-12)/27)*3;rect(i,y,1,3,'#205749');if(i%7===0){let c=pick([gold,candy,mint]);rect(i,y+2,2,2,c);glow(i,y+3,6,c+'88')}
 }
 for(let o of objects)drawItem(...o);
 rect(10,45,460,210,'#19134a36');
 for(let [x,y] of [[55,57],[106,206],[233,176],[388,176],[390,221],[368,98],[189,75]])glow(x,y,54,'#ffbd502e');
 for(let x of [29,84,142,197,259,323,377,441])glow(x,40,32,'#62cfff35')
 })
}
function drawFire(){
 let fire=objects.find(o=>o[4]==='fire');if(!fire)return;
 ctx.save();ctx.translate(fire[0]-385,fire[1]-150);
 for(let i=0;i<5;i++){
 let h=round(5+sin(t*9+i)*2+2*cos(t*7+i));
 rect(392+3*i,161-h,3,h,'#ff6d1a');rect(392+3*i,163-h,2,h-2,gold)
 }
 glow(399,160,34+sin(t*8)*2,'#ff881588');ctx.restore()
}
const pathData=[];
function patrol([x,y,tx,ty,speed,start],time){
 let len=Math.hypot(tx-x,ty-y),u=((start+time*speed)%(2*len))/len,v=1-Math.abs(u-1);
 return {x:x+(tx-x)*v,y:y+(ty-y)*v,a:Math.atan2(ty-y,tx-x)+(u>1?PI:0)}
}
const halfArc=.585,reach=69;
function rayLength(x,y,dx,dy,maxDistance,candidates=obstacles){
 let end=maxDistance;
 // Intersect a ray with every solid wall or piece of furniture.
 for(let i=0;i<candidates.length;i++){
 let o=candidates[i],xl=o[0]-x,yl=o[1]-y,xh=xl+o[2],yh=yl+o[3];
 if(dx===0&&(xl>0||xh<0)||dy===0&&(yl>0||yh<0))continue;
 let x1=dx===0?-Infinity:xl/dx,x2=dx===0?Infinity:xh/dx,y1=dy===0?-Infinity:yl/dy,y2=dy===0?Infinity:yh/dy;
 let near=Math.max(Math.min(x1,x2),Math.min(y1,y2)),far=Math.min(Math.max(x1,x2),Math.max(y1,y2));
 if(far>=Math.max(0,near)&&near<end)end=Math.max(0,near)
 }
 return end
}
function sees(g,p){
 if(p.hidden||p.stun>0)return false;
 let dx=p.x-g.x,dy=p.y-g.y,d=Math.hypot(dx,dy);
 if(d>reach)return false;if(d<8)return true;
 return (dx*cos(g.a)+dy*sin(g.a))>=Math.cos(halfArc)*d && rayLength(g.x,g.y,dx/d,dy/d,d)>=d
}
function cast(g){
 let x=g.x,y=g.y;
 const nearby=obstacles.filter(o=>o[0]<=x+reach&&o[1]<=y+reach&&o[0]+o[2]>=x-reach&&o[1]+o[3]>=y-reach);
 ctx.beginPath();ctx.moveTo(x,y);
 for(let i=-40;i<=40;i++){
 let a=g.a+i*halfArc/40,dx=cos(a),dy=sin(a),r=rayLength(x,y,dx,dy,reach,nearby);
 ctx.lineTo(round(x+r*dx),round(y+r*dy))
 }
 ctx.closePath();
 let grd=ctx.createRadialGradient(x,y,2,x,y,reach);grd.addColorStop(0,'#fffaabaa');grd.addColorStop(1,'#ffe76c66');
 ctx.fillStyle=grd;ctx.fill();ctx.strokeStyle='#ffe188ad';ctx.lineWidth=1;ctx.stroke()
}
function guard(g,i){
 let x=round(g.x),y=round(g.y),step=round(1.6*sin(t*11)),santa=i===pathData.length-1;
 ctx.save();ctx.translate(x,y);if(cos(g.a)<-.5)ctx.scale(-1,1);
 oval(0,1,santa?13:9,2,'#35112c88');
 for(let a of [-1,1]){rect(a*3-2,-6+a*step,5,7,ink);rect(a*3-1,-6+a*step,3,4,'#fff6be');rect(a*3-1,-5+a*step,3,2,candy)}
 let suit=santa?'#ed223e':['#239d65','#088d86','#44962a','#297049'][i%4],r=santa?10:7;
 box(-r,-16,r*2+1,14,ink);box(-r+1,-15,r*2-1,11,suit);
 rect(-r+1,-6,r*2-1,2,cream);rect(-r+1,-10,r*2-1,3,ink);rect(-2,-10,5,3,gold);rect(-1,-9,3,1,ink);
 box(-r,-27,r*2+1,14,ink);box(2-r,-25,r*2-3,10,'#ffbd84');
 if(!santa){
 for(let d of [-1,1]){line(d*6,-19,d*10,-22,ink,2);line(d*6,-18,d*9,-20,'#ffb67b',2)}
 rect(-6,-23,3,5,'#873d2e')
 }
 let back=sin(g.a)<-.5;
 if(back)box(1-r,-25,2*r-1,11,santa?'#cee5f5':'#8b3d25');
 else{
 if(santa){oval(0,-16,9,5,'#d6eaff');oval(1,-17,8,5,'#fffdec');rect(-1,-16,4,1,'#964446')}
 rect(-1,-22,2,3,ink);rect(5,-22,2,3,ink);
 rect(1,-19,4,2,'#ed8867');if(!santa)rect(1,-16,3,1,'#87352c')
 }
 // A long striped stocking cap and white beard distinguish Santa at the finish.
 for(let j=9;j>=0;j--){
 let a=r-1-floor(j*.63),v=-floor(j*j/12);
 rect(v-a-1,-26-j,2*a+3,3,ink);rect(v-a,-26-j,2*a+1,2,j%5===3&&!santa?'#39c864':suit)
 }
 box(-r-1,-27,2*r+3,5,ink);rect(-r,-26,2*r+1,3,santa?'#fffef4':'#ff3645');
 oval(-9,-32,3,3,ink);oval(-9,-32,2,2,santa?ice:gold);
 let fx=Math.abs(cos(g.a))*(r+1),fy=sin(g.a)*7-8;box(fx-3,fy-3,7,7,ink);rect(fx-1,fy-1,4,3,cream);glow(fx,fy,8,'#ffe94f80');
 ctx.restore()
}
function blocked(x,y){
 return obstacles.some(([a,b,w,h])=>x>a-5&&x<a+w+5&&y>b-4&&y<b+h+4)
}
function racer(p,i){
 let x=round(p.x),y=round(p.y),color=outfit(i).a;
 oval(x,y,9,2,'#47112c90');
 if(p.hidden){
 box(x-9,y-12,19,14,ink);box(x-8,y-11,17,12,outfit(i).b);box(x-7,y-11,15,8,color);
 for(let dx of [-4,0,4])rect(x+dx,y-9,2,2,cream);rect(x-6,y-3,13,1,ink)
 }else{kid(x,y,i,1,p.walking?t:-1,p.flip)}
 if(p.stun>0){
 glow(x,y-10,21,'#ff334bba');text('CAUGHT!',x,y-33,gold,1,'center',0,ink)
 }else if(p.danger>0){
 box(x-10,y-33,20,6,ink);rect(x-9,y-32,18*p.danger/.27,4,candy);text('!',x,y-43,gold,1,'center',1,ink)
 }else{
 let yy=y-(p.hidden?24:37),xx=x;if(yy<29)yy=y+6;
 box(xx-7,yy,15,11,ink);text('P'+(i+1),xx,yy+2,tagColor(i));rect(xx-2,yy+11,5,1,ink);rect(xx-1,yy+12,3,1,ink)
 }
}


;
"use strict";
let sections=[],cookies=[],spawns=[],mapSeed=0;
function shuffle(a){for(let i=a.length-1;i;i--){let j=rand(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
function nextMap(){
 let n=crypto.getRandomValues(new Uint32Array(1))[0]||1;
 return n===mapSeed?n+1:n
}
// Each race has nine connected rooms. All racers rebuild the same floor from the room key.
function generateMap(key){
 mapSeed=key;seed=key>>>0;
 for(let n=0;n<50;n++){
 generateFloor();
 if(reachable(480,268,sections.map(([x,y,w,h])=>({x:x+w/2,y:y+h/2})))&&
 !pathData.some(a=>spawns.some(p=>sees(patrol(a,0),p))))return
 }
 throw Error('No traversable house');
}
function generateFloor(){
 walls.length=objects.length=obstacles.length=pathData.length=cookies.length=sections.length=spawns.length=0;
 walls.push([0,28,480,17],[0,255,480,15],[0,28,10,240],[470,28,10,240]);
 // Reserve a four-door route across the house. Add the remaining rooms and two shortcuts.
 let links=[],open=new Set(),used=new Set([0]),u=0;
 const edge=(a,b)=>Math.min(a,b)*10+Math.max(a,b);
 for(let i=0;i<9;i++){
 if(i%3<2)links.push([i,i+1]);
 if(i<6)links.push([i,i+3])
 }
 for(let step of shuffle([1,1,3,3])){
 open.add(edge(u,u+step));u+=step;used.add(u)
 }
 while(used.size<9){
 let [a,b]=pick(links.filter(([a,b])=>used.has(a)!==used.has(b)));
 open.add(edge(a,b));used.add(a);used.add(b)
 }
 for(let [a,b] of shuffle(links)){if(open.size===10)break;open.add(edge(a,b))}
 function divider(x,y,vertical,id){
 const length=vertical?66:150;
 const add=(at,n)=>walls.push(vertical?[x,y+at,5,n]:[x+at,y,n,6]);
 if(!open.has(id)){add(0,length);return}
 let width=vertical?rand(26,34):rand(32,44);
 let gap=floor((length-width)/2)+(vertical?rand(-5,5):rand(-9,9));
 add(0,gap);add(gap+width,length-gap-width)
 }
 let themes=shuffle(['study','dining','kitchen','library','study','library','kitchen']);
 let staffed=shuffle([1,2,3,4,5,6,7]).slice(0,4);
 for(let i=0;i<9;i++){
 let x=10+155*(i%3),y=45+72*floor(i/3),r=x+150,b=y+66,cx=x+75,cy=y+33;
 if(i%3<2)divider(r,y,true,edge(i,i+1));
 if(i<6)divider(x,b,false,edge(i,i+3));
 if(i%3<2&&i<6)walls.push([r,b,5,6]);
 let theme=i===0?'bedroom':i===8?'parlour':themes.pop();
 sections.push([x,y,150,66,theme]);
 const put=(u,v,w,h,name,n=0)=>objects.push([x+u,y+v,w,h,name,n]);
 if(i===0){
 put(5,1,24,27,'bed');put(121,1,24,27,'bed',1);
 put(8,48,18,13,'night');put(125,48,17,14,'plant');
 for(let offset of [-10,10,-30,30])spawns.push({x:cx+offset,y:cy});
 continue
 }
 if(i===8){
 finish.x=r-36;finish.y=b-12;
 put(7,7,28,13,'fire');put(129,44,16,17,'tree');put(5,46,34,16,'sofa');
 pathData.push([x+16,cy,r-27,cy,30,rand(0,210)]);
 continue
 }
 let reverse=rand(0,1);
 let items={
 kitchen:['stove','sink','counter','plant'],study:['books','desk','plant','sofa'],
 library:['books','books','desk','plant'],dining:['counter','night','sofa','counter']
 }[theme];
 items.forEach((name,j)=>{
 let w=name==='plant'||name==='night'?17:rand(29,36);
 let at=(j%2)^reverse?150-w-rand(5,12):rand(5,12);
 put(at,j<2?6:46,w,15,name,reverse)
 });
 if(staffed.includes(i)){
 let v=rand(19,25);
 pathData.push(rand(0,1)?[cx,y+14,cx,b-14,v,rand(0,74)]:[x+14,cy,r-14,cy,v,rand(0,243)])
 }
 }
 // Swap rows while keeping furniture upright. This also keeps the sack label clear of the HUD.
 if(rand(0,1)){
 for(let a of walls)a[1]=300-a[1]-a[3];
 const flipRow=y=>y+144*(1-floor((y-45)/72));
 for(let a of [...objects,...sections])a[1]=flipRow(a[1]);
 for(let p of [...spawns,finish])p.y=flipRow(p.y);
 for(let a of pathData){a[1]=flipRow(a[1]);a[3]=flipRow(a[3])}
 }
 if(rand(0,1)){
 for(let a of [...walls,...objects,...sections])a[0]=480-a[0]-a[2];
 for(let p of [...spawns,finish])p.x=480-p.x;
 for(let a of pathData){a[0]=480-a[0];a[2]=480-a[2]}
 }
 obstacles.push(...walls,...objects)
}
// Verify connected walkable space with a margin around items and objectives.
function reachable(width=480,height=268,extra=[]){
 const nx=width/4,ny=height/4,seen=new Uint8Array(nx*ny),q=new Int32Array(nx*ny);
 const cell=p=>round(p.y/4)*nx+round(p.x/4);
 let goals=[...spawns,...cookies,finish,...extra];
 if(goals.some(p=>blocked(p.x,p.y)))return false;
 for(let cookie of cookies)if(obstacles.some(([x,y,w,h])=>cookie.x>x-10&&cookie.x<x+w+10&&cookie.y>y-10&&cookie.y<y+h+12))return false;
 for(let [x,y,w,h] of obstacles){
 for(let j=Math.max(0,Math.ceil((y-3)/4));j<=Math.min(ny-1,floor((y+h+3)/4));j++){
 seen.fill(1,j*nx+Math.max(0,Math.ceil((x-4)/4)),j*nx+Math.min(nx,floor((x+w+4)/4)+1))
 }}
 let i=0,end=1;q[0]=cell(spawns[0]);if(seen[q[0]])return false;seen[q[0]]=2;
 while(i<end){let a=q[i++];for(let k of [a-1,a+1,a-nx,a+nx])if(seen[k]===0){seen[k]=2;q[end++]=k}}
 return goals.every(p=>seen[cell(p)]===2)
}
function decorateFloor(){
 for(let [x,y,w,h,name] of sections){
 if(name==='kitchen'){
 for(let j=0;j<h;j+=10)for(let i=0;i<w;i+=10){
 let a=Math.min(10,w-i),b=Math.min(10,h-j);
 rect(x+i,y+j,a,b,'#8f5f61');rect(x+i,y+j,a-1,b-1,((i+j)/10)%2?'#c59170':'#ecc090')
 }
 }else{
 let [c,d]=({bedroom:['#46498f','#9996d3'],study:['#314e64','#639584'],dining:['#872439','#db8052'],parlour:['#952337','#de8d50'],library:['#3c356d','#ac829a']})[name];
 rug(x+floor(w*.14),y+floor(h*.15),floor(w*.72),floor(h*.7),c,d)
 }
 }
}
function cookieAt(x,y){
 let z=round(y-3+sin(t*4+x));glow(x,z,16,'#ffcb2ca0');
 oval(x,z,8,8,'#632d33');oval(x,z-1,7,7,'#ffab21');oval(x,z-2,6,6,'#ffe45a');oval(x-2,z-3,4,4,'#fff681');
 for(let [u,v] of [[-3,-3],[1,-6],[3,0],[-2,2]])rect(x+u,z+v,2,2,'#ab521c');sparkle(x+6,z-7,2,cream)
}


;
"use strict";
// Permanent level keys, in story order. Each defines the full layout and patrol clock.
const storyKeys=Object.freeze([
 7813, 18664, 45141, 40366, 82469, 62068, 96358, 107209, 110247, 128911,
 131949, 127174, 153651, 148876, 159727, 170578, 189242, 231345, 210944, 237421,
 232646, 251310, 262161, 257386, 283863, 286901, 321191, 316416, 350706, 322492,
 348969, 344194, 362858, 365896, 376747, 418850, 414075, 424926, 427964, 438815,
 449666, 491769, 471368, 474406, 485257, 519547, 514772, 517810, 528661, 539512,
 558176, 561214, 603317, 582916, 632832, 612431, 654534, 634133, 644984, 663648
]);
const boardW=624,boardH=424,cellW=148,cellH=92;
let footprint=[],doors=[],activePart=0,beacons=0;
function adj(i){
 const x=i%4,y=i>>2;
 return [x?i-1:-1,x<3?i+1:-1,y?i-4:-1,y<3?i+4:-1].filter(v=>v>=0)
}
function distances(i,graph){
 let q=[i],d={[i]:0};
 for(let u of q)for(let v of graph[u])if(d[v]==null){d[v]=d[u]+1;q.push(v)}
 return d
}
function storyMap(key,index){
 mapSeed=key;seed=key>>>0;activePart=floor(index/20);beacons=0;
 const stage=index%20;
 // Every new room attaches to an existing one by a real doorway.
 for(let attempt=0;attempt<160;attempt++){
 let cells=[rand(0,15)],edges=[];
 while(cells.length<10){
 let choices=cells.flatMap(a=>adj(a).filter(b=>!cells.includes(b)).map(b=>[a,b]));
 let e=pick(choices);edges.push(e);cells.push(e[1])
 }
 if(![0,3].every(v=>cells.some(k=>k%4===v)&&cells.some(k=>(k>>2)===v)))continue;
 for(let a of cells)for(let b of adj(a))if(a<b&&cells.includes(b)&&!edges.some(e=>e.includes(a)&&e.includes(b))&&random()<.60-stage*.019)edges.push([a,b]);
 let graph=Array.from({length:16},()=>[]);
 for(let [a,b] of edges){graph[a].push(b);graph[b].push(a)}
 let all=Object.fromEntries(cells.map(a=>[a,distances(a,graph)]));
 let far=i=>cells.slice().sort((a,b)=>all[i][b]-all[i][a])[0];
 let start=far(pick(cells)),end=far(start);
 let other=shuffle(cells.filter(i=>i!==start&&i!==end));
 let targets=other.slice(0,3).sort((a,b)=>all[start][a]-all[start][b]);
 let trip=[start,...targets,end].reduce((acc,i,j,l)=>j?acc+all[l[j-1]][i]:0,0);
 if(trip>13&&attempt<130)continue;
 footprint=cells;doors=edges;
 walls.length=objects.length=obstacles.length=pathData.length=cookies.length=sections.length=spawns.length=0;
 let entry=Array.from({length:16},()=>[null,null,null,null]);
 for(let [u,v] of edges){
 let a=Math.min(u,v),b=Math.max(u,v),across=b-a===1;
 let gap=across?rand(29,35):rand(33,43),middle=across?42+rand(-5,5):70+rand(-8,8);
 entry[a][across?1:2]=entry[b][across?3:0]=[middle-floor(gap/2),gap]
 }
 let count=Math.min(8,3+floor(stage/4)+activePart);
 let staffed=shuffle(other.slice()).slice(0,count);
 let stripe=rand(0,1);
 let themes=shuffle(['study','library','dining','kitchen','music','greenhouse','den','games']);
 for(let i of cells){
 let x=20+cellW*(i%4),y=44+cellH*(i>>2),r=x+140,b=y+84,cx=x+70,cy=y+42;
 let type=i===start?'bedroom':i===end?'parlour':themes.pop();
 sections.push([x,y,140,84,type,i]);
 function side(a,b,vertical,slot){
 let door=entry[i][slot],len=vertical?84:140;
 function segment(at,n){walls.push(vertical?[a,b+at,8,n]:[a+at,b,n,8])}
 if(!door)segment(0,len);else{segment(0,door[0]);segment(door[0]+door[1],len-door[0]-door[1])}
 }
 side(x,y-8,false,0);side(r,y,true,1);side(x,b,false,2);side(x-8,y,true,3);
 for(let X of [x-8,r])for(let Y of [y-8,b])walls.push([X,Y,8,8]);
 const put=(u,v,w,h,name,n)=>objects.push([x+u,y+v,w,h,name,n]);
 if(i===start){
 put(12,5,24,31,activePart===0?'bed':activePart===1?'bench':'chimney',0);
 put(102,7,26,18,activePart===2?'pine':'books');
 put(109,60,21,18,activePart===2?'pine':'plant');put(8,63,29,18,activePart===2?'snowbox':'sofa',1);
 spawns.push({x:x+51,y:y+42});continue
 }
 if(i===end){
 finish.x=r-31;finish.y=b-13;
 put(4,6,27,15,activePart===2?'pine':'fire');put(119,activePart===2?16:55,17,17,activePart===2?'pine':'tree');
 put(4,60,35,18,activePart===2?'snowbox':'sofa',0);continue
 }
 let corner=rand(0,1),L=corner?6:99,R=corner?101:6;
 let plan={
 study:['desk','books','plant','sofa'],library:['books','books','desk','plant'],
 dining:['counter','night','dinner','plant'],kitchen:['sink','stove','counter','counter'],
 music:['piano','night','sofa','plant'],greenhouse:['plant','plant','plant','plant'],
 den:['books','night','sofa','sofa'],games:['desk','plant','chest','books']
 }[type];
 if(activePart===1)plan=[pick(['bench','desk','books']),pick(['chest','plant','stove']),pick(['bench','chest','sofa']),pick(['plant','chest','books'])];
 if(activePart===2)plan=[pick(['chimney','pine']),pick(['pine','snowbox']),pick(['snowbox','pine']),pick(['chimney','pine'])];
 for(let j=0;j<4;j++){
 let name=plan[j],w=['night','plant','chimney','pine'].includes(name)?18:rand(28,34),h=rand(15,19);
 let u=j%2?R:L,v=j<2?rand(5,8):rand(59,62);
 if(name==='dinner'){w=37;h=30;v=54}
 if(name==='pine')v=Math.max(v,12);
 put(u,v,w,h,name,j%2)
 }
 let order=targets.indexOf(i);
 if(order!==-1)cookies[order]={x:cx+pick([-23,0,23]),y:cy+rand(-1,1),got:false,room:i};
 if(staffed.includes(i)){
 let speed=18+rand(0,4)+stage*.76+activePart*2;
 let vertical=(i%4+(i>>2)+stripe)%2;
 pathData.push(vertical?[cx,y+21,cx,b-21,speed,rand(0,119)]:[x+13,cy,r-13,cy,speed,rand(0,219)])
 }
 }
 pathData.push([finish.x-95,finish.y-28,finish.x+3,finish.y-28,22+stage*.82+activePart*2,rand(0,190)]);
 // Keep just one copy of each shared wall.
 let unique=new Map(walls.map(o=>[o.join(','),o]));walls.splice(0,walls.length,...unique.values());
 obstacles.push(...walls,...objects);
 if(reachable(boardW,boardH,sections.map(([x,y])=>({x:x+70,y:y+42}))))return
 }
 // Deterministic recovery for an unusually unlucky sequence of random draws.
 storyMap((key+17291)>>>0,index)
}
function storyRoom(x,y,w,h,type){
 const outside=activePart===2;
 for(let j=0;j<h;j+=6)for(let i=-rand(0,25);i<w;i+=28){
 let a=x+Math.max(0,i),n=Math.min(28,w-i)+Math.min(i,0);
 rect(a,y+j,n,6,['#753442','#63324b','#486799'][activePart]);
 rect(a,y+j,n-1,5,pick([['#a45541','#ad5b40','#bc6a4c'],['#804455','#9e514a','#9b4c5c'],['#7b99cb','#819bd2','#7899c9']][activePart]));
 rect(a,y+j,n-1,1,'#fff2cd22')
 }
 let color={bedroom:['#494992','#aaa2ff'],study:['#244861','#6ea29b'],library:['#473475','#ac88aa'],dining:['#882c46','#dc925f'],kitchen:['#8f644c','#ffdd8e'],parlour:['#942941','#f2a540'],music:['#4f4685','#ae92df'],greenhouse:['#166254','#8da965'],den:['#8e3340','#d37860'],games:['#196676','#77b7cd']}[type];
 if(outside){
 rect(x,y,w,h,'#5f88d0');rect(x+1,y+1,w-2,h-2,'#7b9eda');
 for(let i=0;i<42;i++)rect(x+rand(2,w-14),y+rand(0,h-2),rand(2,10),1,pick(['#eefaff70','#4248964d']));
 for(let row=0;row<7;row++){
 for(let col=0;col<8;col++){
 let xx=x+((row%2)*7)+col*17;
 rect(xx,y+row*12,16,10,pick(['#5678b1','#6186be','#5d7fb7']));rect(xx+1,y+row*12,14,1,'#a4cff4')
 }}
 for(let u=1;u<w-5;u+=5)rect(x+u,y,5,rand(1,5),ice)
 }else if(type==='kitchen'){
 for(let i=0;i<w;i+=10)for(let j=0;j<h;j+=12)rect(x+i,y+j,9,11,(i/10+j/12)%2?'#c18463':'#dcaa7c')
 }else rug(x+15,y+13,w-30,h-26,...color);
 if(activePart===1){
 for(let j of [3,h-6]){rect(x+3,y+j,w-6,3,'#543049');for(let i=6;i<w-4;i+=7)rect(x+i,y+j,3,2,'#df9c4c')}
 }
}
function buildStoryHouse(){
 seed=mapSeed;
 house=layer(boardW,boardH,()=>{
 let bg=['#192445','#251b43','#132751'][activePart];
 rect(0,0,boardW,boardH,bg);
 for(let j=0;j<400;j++)rect(rand(0,boardW),rand(30,boardH),1,1,pick(['#8dbaff77','#e3efff99','#715fa8']));
 for(let i=0;i<16;i++)if(!footprint.includes(i)){
 let x=20+cellW*(i%4),y=44+cellH*(i>>2);
 for(let j=0;j<8;j++){
 let X=x+rand(9,130),Y=y+rand(39,79);
 oval(X,Y,13,3,'#0c1835');
 fir(X,Y,rand(25,43),['#0a1633','#192e57','#374e84','#6485b7'],1)
 }
 }
 for(let [x,y,w,h] of sections){rect(x-8,y-6,w+16,h+17,'#0c0d24');}
 for(let [x,y,w,h] of sections){rect(x-8,y-8,w+16,h+16,activePart===2?'#8fb7e1':'#af6649')}
 for(let s of sections)storyRoom(...s);
 for(let [x,y,w,h] of walls){
 let dark=activePart===2?'#223667':'#342039',face=['#913c39','#227161','#485fa1'][activePart];
 rect(x,y,w,h,dark);rect(x+1,y+1,w-2,h-3,face);rect(x+1,y+1,w-2,1,activePart===2?'#ccecff':'#e7925d');
 if(w<h)rect(x+1,y+1,1,h-4,activePart===2?'#ccecff':'#dc8651')
 }
 // A string of fairy lights traces only solid lintels. Door gaps stay legible.
 for(let [x,y,w,h] of walls)if(w>35){
 for(let u=7;u<w-3;u+=12){
 let c=pick([gold,candy,mint,ice]);rect(x+u,y+2,2,2,c);glow(x+u,y+3,5,c+'77')
 }}
 for(let obj of objects)storyItem(...obj);
 for(let [x,y,w,h] of sections){rect(x,y,w,h,'#1617431f');glow(x+65,y+42,44,activePart===2?'#acecff27':'#ffab5522')}
 })
}
function storyItem(x,y,w,h,name,n){
 let m=x+floor(w/2);
 if(name==='pine'){fir(m,y+h-2,30,['#152853','#214471','#96c5e7','#e3faff'],1);return}
 if(name==='chimney'){rect(x,y-4,w,h+4,ink);for(let j=0;j<h;j+=5)for(let i=0;i+7<w;i+=8)rect(x+1+i,y+j,7,4,'#99495a');box(x-2,y-7,w+4,6,ice);return}
 if(name==='snowbox'){box(x,y,w,h,ink);box(x+1,y+1,w-2,h-3,'#416499');box(x,y-2,w,9,'#cbebfe');return}
 if(name==='piano'){box(x,y,w,h,ink);rect(x+2,y+5,w-4,6,ice);for(let i=4;i<w-4;i+=4)rect(x+i,y+5,2,4,ink);return}
 if(name==='bench'||name==='chest'){woodTop(x,y,w,h);present(x+2,y-4,10,11,candy,gold);present(x+13,y+1,10,9,mint,cream);return}
 drawItem(x,y,w,h,name,n)
}
function storyToken(c,i){
 if(activePart===0){if(!c.got)cookieAt(c.x,c.y);return}
 if(activePart===1){
 if(!c.got){glow(c.x,c.y,21,'#ffdb77dd');present(c.x-9,c.y-10,18,15,gold,candy);sparkle(c.x,c.y-15+sin(t*4),3,cream)}
 return
 }
 let x=c.x,y=c.y,lit=c.got,next=beacons===i;
 oval(x,y+3,9,3,ink);rect(x-5,y-10,11,14,ink);rect(x-4,y-8,9,8,lit?mint:next?gold:'#7771a4');
 if(lit||next){glow(x,y-6,21,lit?'#42fdef85':'#ffd445ba');sparkle(x,y-12,3,lit?mint:gold)}
 if(!lit){box(x-6,y-25,13,12,ink);text(String(i+1),x,y-23,next?gold:ice,1,'center',1)}
}
function destination(){
 let x=finish.x,y=finish.y;
 if(!activePart)return sack(x,y);
 if(activePart===1){
 rect(x-16,y,34,2,gold);rect(x-12,y-5,3,6,gold);rect(x+9,y-5,3,6,gold);
 box(x-16,y-16,31,12,ink);box(x-15,y-15,29,10,candy);rect(x-14,y-8,28,2,gold);
 present(x-10,y-24,12,10,mint,gold);present(x+2,y-22,10,10,gold,candy);return
 }
 for(let i of [-7,4])rect(x+i,y-7,3,8,ink);
 oval(x-3,y-10,10,6,ink);oval(x-3,y-10,9,5,'#a05233');
 for(let i of [-1,1]){line(x+6+i*3,y-19,x+6+i*7,y-29,gold,2);rect(x+6+i*8,y-27,2,4,gold)}
 oval(x+6,y-17,7,7,ink);oval(x+6,y-17,6,6,'#bf7144');rect(x+6,y-20,2,3,ink);oval(x+12,y-15,2,2,candy);glow(x+12,y-15,9,'#ff363779')
}


;
"use strict";
let online=null,netMessage='',connecting=false,lastCopy=0,joinAttempt=0;
const codeEntry=document.getElementById('code');
function lobbyMenu(){netMessage='';go('multi')}
function askCode(){
 if(connecting)return;
 netMessage='';codeEntry.value='';go('join');render();codeEntry.focus()
}
codeEntry.oninput=()=>{codeEntry.value=codeEntry.value.toUpperCase().replace(/[^A-Z2-9]/g,'').slice(0,6)};
function showInput(m,y){
 let s=codeEntry.style;s.display='block';s.left=(m-91)*100/W+'%';s.top=y*100/H+'%';s.width=18200/W+'%';s.height=3200/H+'%';s.fontSize=17*innerHeight/H+'px'
}
function leaveRoom(){
 joinAttempt++;connecting=false;
 const o=online;online=null;
 if(o){clearTimeout(o.task);send({op:'leave',code:o.code,ticket:o.ticket}).catch(()=>{})}
 lobbyMenu()
}
async function send(body){
 const response=await fetch('https://sack-dash-snowfall.ripplingplatypus16.chatgpt.site/api/room',{credentials:'omit',method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',keepalive:body.op==='leave',signal:AbortSignal.timeout(5500)});
 if(!response.ok)throw Error('ROOM SERVER UNAVAILABLE');
 return response.json()
}
async function connect(op){
 if(connecting)return;
 if(location.protocol==='file:'){netMessage='OPEN THE ONLINE GAME TO RACE';return}
 if(op==='join'&&codeEntry.value.length!==6){netMessage='ENTER ALL SIX CHARACTERS';return}
 let n=++joinAttempt;
 connecting=true;netMessage='CONNECTING...';
 try{
 let look=[...looks[0]];try{if(!localStorage.getItem('colorSet'))look[0]=-1}catch{}
 let a=performance.now(),d=await send({op,code:codeEntry.value,look});
 if(n!==joinAttempt){if(d.ticket)send({op:'leave',code:d.code,ticket:d.ticket}).catch(()=>{});return}
 if(d.error){netMessage=d.error;return}
 netMessage='';online={code:d.code,slot:d.slot,ticket:d.ticket,members:d.players,seed:d.seed,starts:0,localStart:0,finish:0,champion:null,scores:d.scores,round:0,advanceAt:0,busy:false,task:null,last:performance.now(),rtt:performance.now()-a};
 go('lobby');queueSync()
 }catch{if(n===joinAttempt)netMessage='CONNECTION FAILED. TRY AGAIN.'}
 finally{if(n===joinAttempt)connecting=false}
}
function host(){return online.members[0].slot===online.slot}
function queueSync(){
 const o=online;if(!o)return;
 clearTimeout(o.task);o.task=setTimeout(()=>sync(),o.command?10:state==='lobby'?850:state==='onlineWon'?(o.advanceAt?240:850):165)
}
function onlineAction(op){
 let o=online;if(!o)return;
 o.command=op;if(!o.busy)sync()
}
async function sync(){
 const o=online;if(!o||o.busy)return;
 clearTimeout(o.task);o.busy=true;
 let advance=o.advanceAt&&performance.now()>=o.advanceAt;
 let op=o.command||(advance?'next':'sync');o.command=null;
 const p=players[o.slot],racing=!!o.starts;
 let frame=racing&&p&&state!=='onlineWon'?[p.x,p.y,p.hidden,p.flip,p.walking,p.caught,p.stun>0,o.finish]:null;
 try{
 const a=performance.now();
 let d=await send({op,code:o.code,ticket:o.ticket,seed:o.seed,frame,racing,checking:o.checking});
 if(o!==online)return;
 if(d.error){leaveRoom();netMessage=d.error;return}
 let now=performance.now();
 o.rtt=now-a;o.last=now;
 if(netMessage==='RECONNECTING...')netMessage='';
 if(d.players.map(p=>p.slot).join()!==o.members.map(p=>p.slot).join())buttonsDirty=true;
 if(o.champion!==d.champion)buttonsDirty=true;
 Object.assign(o,{members:d.players,scores:d.scores,totals:d.totals,round:d.round,champion:d.champion,
 current:d.current,reason:d.reason,checking:!d.current&&d.players.some(p=>p.done),
 advanceAt:d.advanceAt?now+d.advanceAt-d.now-o.rtt/2:0});
 if(d.starts&&(!racing||d.seed!==o.seed)){
 o.starts=d.starts;o.seed=d.seed;o.finish=0;o.localStart=now+d.starts-d.now-o.rtt/2;
 mode=4;start(d.seed);
 }else if(!d.starts&&racing){
 o.countedMatch=false;o.countedRound=null;o.starts=0;o.finish=0;o.seed=d.seed;go('lobby')
 }
 if(d.starts){
 for(let u of d.players){
 let other=players[u.slot];if(!other||u.slot===o.slot||!u.frame)continue;
 let [x,y,h,f,w,c,s]=u.frame;
 Object.assign(other,{tx:x,ty:y,hidden:h,flip:f,walking:w,caught:c,stun:s?.3:0});
 if(Math.hypot(other.x-x,other.y-y)>50)Object.assign(other,{x,y})
 }
 if(d.current||d.champion!==null){
 trackRound(o);
 winner=d.champion??d.current.slot;
 if(d.current)time=d.current.ms/1000;
 if(state!=='onlineWon'){
 go('onlineWon');sound(d.champion===null?[523,659,784,1047]:[523,659,784,1047,0,784,1047,1319]);
 announcer.textContent='Player '+(winner+1)+' wins '+(d.champion!==null?'the match':'round '+d.round)+'. '+d.scores.map((v,i)=>'P'+(i+1)+' '+v).join(', ')
 }
 }else if(o.finish&&!d.players.find(p=>p.slot===o.slot).done&&d.now-o.starts-o.finish>2900){o.finish=Math.max(3001,d.now-o.starts)}
 }
 }catch{
 if(o===online){
 if(performance.now()-o.last>21000){leaveRoom();netMessage='CONNECTION LOST. JOIN AGAIN.';return}
 netMessage='RECONNECTING...'
 }
 }finally{if(o===online){o.busy=false;queueSync()}}
}
function onlineClock(){return (performance.now()-online.localStart)/1000}
function copyCode(){
 if(!online)return;
 let code=online.code;
 navigator.clipboard?.writeText(code).then(()=>{lastCopy=performance.now()+1600}).catch(()=>{netMessage='SHARE THE SIX CHARACTERS ABOVE'})
}
function multiplayerScreen(){
 let m=round(W/2);
 if(state==='multi'){
 let y=panel('MULTIPLAYER',282,238);
 if(location.protocol==='file:'){
 text('PRIVATE ROOMS REQUIRE INTERNET',m,y+46,cream);
 button('OPEN ONLINE GAME',m,y+68,206,()=>location.href='https://foothillsarcade.github.io/sack-dash/',true);
 button('LOCAL 2 PLAYER RACE',m,y+112,206,()=>choose(2));
 text('SHARE ONE KEYBOARD FOR LOCAL PLAY.',m,y+160,mint);link('BACK',m,y+197,()=>go('menu'));return
 }
 text('ONLINE   /   2 TO 4 KIDS   /   BEST OF 7',m,y+42,cream);
 button('CREATE ROOM',m,y+61,206,()=>connect('create'),true);
 button('JOIN WITH CODE',m,y+96,206,askCode);
 button('LOCAL 2 PLAYER RACE',m,y+131,206,()=>{if(!connecting)choose(2)});
 text(netMessage||'FRESH 3 X 3 MAP EVERY ROUND',m,y+175,netMessage?gold:'#b8b7e4');
 link('BACK',m,y+209,()=>{joinAttempt++;connecting=false;go('menu')});
 }else if(state==='join'){
 let y=panel('JOIN ROOM',272,215);
 text('ENTER YOUR FRIEND\'S ROOM CODE',m,y+45,cream);showInput(m,y+62);
 text(netMessage,m,y+106,gold);
 button('JOIN RACE',m,y+125,183,()=>connect('join'),true);link('BACK',m,y+178,leaveRoom)
 }else if(state==='lobby'){
 const o=online,y=panel('PRIVATE ROOM',284,245);
 text('ROOM CODE',m-50,y+41,'#c9cbff');text(o.code,m-50,y+55,cream,2,'center',1);
 button('COPY',m+58,y+41,75,copyCode);
 text(lastCopy>performance.now()?'CODE COPIED':o.members.length+' / 4 KIDS READY',m,y+83,mint);
 for(let i=0;i<4;i++){
 let u=o.members.find(v=>v.slot===i),x=m-96+i*64;
 box(x-28,y+99,57,55,u?'#413976':'#302956');
 if(u){kid(x,y+132,i);text('P'+(i+1)+(u.slot===o.slot?' YOU':u===o.members[0]?' HOST':''),x,y+139,tagColor(i))}
 else text('OPEN',x,y+122,'#9b91c4')
 }
 text('BEST OF 7   /   FIRST TO 4 WINS',m,y+159,gold,1,'center',1);
 text(netMessage||'TIES GO TO THE LOWEST TOTAL WIN TIME',m,y+171,ice);
 if(host()&&o.members.length>=2)button('START MATCH',m,y+184,184,()=>onlineAction('start'),true);
 else text(host()?'WAITING FOR A FRIEND...':'WAITING FOR THE HOST...',m,y+190,gold,1,'center',1);
 link('LEAVE ROOM',m,y+224,leaveRoom)
 }else if(state==='onlineWon'){
 const o=online,over=o.champion!==null;
 let title=winner===o.slot?'YOU WIN':'P'+(winner+1)+' WINS';
 let y=panel(title+(over?' THE MATCH!':' ROUND '+o.round+'!'),296,246);
 const last=o.current;
 text(last?'ROUND '+o.round+' / 7    P'+(last.slot+1)+'    '+(last.ms/1000).toFixed(3)+'S':'ROUND '+o.round+' / 7',m,y+41,cream,1,'center',1);
 const slots=[0,1,2,3].filter(i=>o.members.some(p=>p.slot===i)||o.scores[i]);
 for(let j=0;j<slots.length;j++){
 let i=slots[j],x=m+(j-(slots.length-1)/2)*68;
 let active=o.members.some(p=>p.slot===i);
 box(x-31,y+59,62,84,i===winner?'#c28838':'#52478b');
 box(x-30,y+60,60,82,i===winner?'#5c384c':'#352d65');
 kid(x,y+93,i);
 text('P'+(i+1)+(i===o.slot?' YOU':active?'':' LEFT'),x,y+98,tagColor(i),1,'center',1);
 for(let n=0;n<4;n++){
 let u=x-18+n*12;
 oval(u,y+117,5,5,ink);oval(u,y+117,4,4,n<o.scores[i]?gold:'#534a7d');
 if(n<o.scores[i])sparkle(u,y+116,2,cream)
 }
 text(o.scores[i]?(o.totals[i]/1000).toFixed(3)+'S':'--',x,y+129,ice)
 }
 text(netMessage||(over?o.reason:'FIRST TO 4 WINS   /   7 ROUNDS MAX'),m,y+154,mint,1,'center',1);
 if(!over){
 let seconds=Math.max(0,Math.ceil((o.advanceAt-performance.now())/1000));
 text(seconds?'NEW MAP IN '+seconds:'LOADING MAP...',m,y+180,gold,2,'center',1)
 }else if(host())button('BACK TO LOBBY',m,y+175,184,()=>onlineAction('lobby'),true);
 else text('WAITING FOR THE HOST',m,y+186,gold,1,'center',1);
 link('LEAVE ROOM',m,y+221,leaveRoom)
 }else if(state==='quit'){
 let y=panel('LEAVE RACE?',268,167);text('THE RACE KEEPS RUNNING.',m,y+44,ice);
 button('KEEP RACING',m,y+68,174,()=>go('run'),true);
 button('LEAVE ROOM',m,y+105,174,leaveRoom)
 }
}
window.addEventListener('pagehide',()=>{if(online)leaveRoom()});


;
"use strict";
// Only enable this link when the owner supplies a public tipping page.
const supportPage='https://ko-fi.com/foothillsarcade';
const portable=globalThis.location?.protocol==='file:'||!!globalThis.localEdition;
let counts={},playerToken='',checkpoints=[],candidate=null,scoreLevel=0,scoreFrom='menu';
let boardData=null,boardNote='',pendingScore=false,scoreRequest=0;
try{
 counts=JSON.parse(localStorage.getItem('dashCounters')||'{}')||{};
 playerToken=localStorage.getItem('dashRunner')||''
}catch{}
function countEvent(name){
 counts[name]=(Number(counts[name])||0)+1;
 try{localStorage.setItem('dashCounters',JSON.stringify(counts))}catch{}
}
function checkpoint(p,final=false){
 const at=round(time*1000),prior=checkpoints.at(-1)?.[0]||0;
 if((final&&at>prior)||at-prior>=100)checkpoints.push([at,round(p.x*100),round(p.y*100)])
}
function startingStats(){
 candidate=null;checkpoints=[];
 if(mode===1)countEvent('attempts')
}
function clearedStats(){
 checkpoint(players[0],true);
 candidate={level:chapter,ms:round(time*1000),path:checkpoints};
 countEvent('finishes')
}
function trackRound(o){
 if(o.current&&o.countedRound!==o.seed){
 o.countedRound=o.seed;countEvent('rounds');if(o.current.slot===o.slot)countEvent('wins')
 }
 if(o.champion!==null&&!o.countedMatch){
 o.countedMatch=true;countEvent('matches');if(o.champion===o.slot)countEvent('crowns')
 }
}
function statsScreen(){
 const m=round(W/2),y=panel('PLAYER STATS',286,254);
 kid(m-110,y+68,0);
 text('STORY PROGRESS',m-87,y+42,mint,1,'left',1);
 text(cleared+' / 60',m+123,y+42,cream,1,'right',1);
 box(m-87,y+56,210,8,ink);
 if(cleared)rect(m-86,y+57,round(cleared*208/60),6,mint);
 const rows=[['STORY STARTS',counts.attempts||0],['SUCCESSFUL RUNS',counts.finishes||0],['TIMES CAUGHT IN STORY',counts.caught||0],['LOCAL RACES',counts.local||0]];
 if(!portable)rows.push(['ONLINE ROUNDS WON',(counts.wins||0)+' / '+(counts.rounds||0)],['ONLINE MATCHES WON',(counts.crowns||0)+' / '+(counts.matches||0)]);
 else rows.push(['P1 LOCAL WINS',counts.p1||0],['P2 LOCAL WINS',counts.p2||0]);
 rows.forEach(([k,v],i)=>{
 const z=y+76+i*17;
 if(i%2===0)box(m-128,z-4,256,15,'#352f61');
 text(k,m-121,z,ice,1,'left');text(String(v),m+121,z,gold,1,'right',1)
 });
 text('NEW STATS COUNT ON THIS BROWSER.',m,y+182,'#c2c2ea');
 button(portable?'LEVEL SELECT':'LEADERBOARDS',m,y+196,187,portable?story:()=>openScores(chapter,'stats'),true);
 link('MENU',m,y+236,()=>go('menu'))
}
function openScores(level,from=scoreFrom){
 if(portable)return;
 scoreFrom=from;scoreLevel=(level+60)%60;boardData=null;go('board');scoreCall('board')
}
async function scoreCall(op){
 const req=++scoreRequest;
 pendingScore=true;boardNote=op==='board'?'LOADING...':'SAVING...';buttonsDirty=true;
 try{
 if(!/^[a-f0-9]{32}$/.test(playerToken)){
 playerToken=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
 try{localStorage.setItem('dashRunner',playerToken)}catch{}
 }
 const d=await send({op,level:scoreLevel,token:playerToken,...(op==='postTime'?candidate:{})});
 if(req!==scoreRequest)return;
 if(d.error)boardNote=d.error;
 else{boardData=d;boardNote=op==='postTime'?'TIME POSTED!':op==='removeTime'?'TIME REMOVED':''}
 }catch{if(req===scoreRequest)boardNote='COULD NOT REACH THE BOARD'}
 finally{if(req===scoreRequest){pendingScore=false;buttonsDirty=true}}
}
function boardScreen(){
 const m=round(W/2),y=panel('LEADERBOARD',290,258),l=scoreLevel,d=boardData;
 link('PREV',m-115,y+43,()=>openScores(l-1));link('NEXT',m+115,y+43,()=>openScores(l+1));
 text('PART '+(1+floor(l/20))+'   LV '+(l%20+1),m,y+40,mint,1,'center',1);
 text(chapters[l][0],m,y+55,cream,1,'center',1);
 for(let i=0;i<5;i++){
 let row=d?.rows[i],z=y+73+i*17;
 box(m-129,z-4,258,15,row?.me?'#1b6263':i%2?'#28244e':'#373064');
 text(String(i+1),m-118,z,i?ice:gold,1,'left',1);
 text(row?row.name+(row.me?'  YOU':''):'---',m-98,z,row?.me?mint:ice,1,'left');
 text(row?timer(row.ms/1000):'--',m+118,z,gold,1,'right',1)
 }
 let can=scoreFrom==='won'&&candidate?.level===l&&d&&(!d.mine||candidate.ms<d.mine);
 text('LOCAL BEST   '+(records[l]?timer(records[l]):'--'),m,y+160,cream,1,'center',1);
 let caption=can?'POST '+timer(candidate.ms/1000)+' PUBLICLY AS '+d.name:d?.mine?'YOUR POSTED TIME   '+timer(d.mine/1000):d?.rows.length?'POST A TIME AFTER BEATING THIS LEVEL':'NO TIMES YET. BE THE FIRST!';
 text(boardNote||caption,m,y+176,mint);
 if(!pendingScore){
 if(!d)button('TRY AGAIN',m,y+190,166,()=>scoreCall('board'));
 else if(can)button('POST TIME',m,y+190,166,()=>scoreCall('postTime'),true);
 else if(d.mine)link('REMOVE MY TIME',m,y+201,()=>{if(confirm('Remove your public time for this level?'))scoreCall('removeTime')});
 else if(l<=cleared)button('PLAY LEVEL',m,y+190,166,()=>selectLevel(l),true);
 else text('LEVEL LOCKED',m,y+200,gold)
 }
 link('BACK',m-90,y+235,()=>go(scoreFrom));
 link('PREV PART',m-9,y+235,()=>openScores(l-20));link('NEXT PART',m+87,y+235,()=>openScores(l+20))
}
let shareNote='';
function supportLink(m,y){
 if(!portable)link('SUPPORT SACK DASH',m,y,()=>{shareNote='';go('support')})
}
function supportScreen(){
 const m=round(W/2),y=panel('SUPPORT SACK DASH',284,226);
 kid(m-39,y+78,0);sack(m+39,y+77);sparkle(m,y+60,4,gold);
 text('CHALLENGE A FRIEND TO BEAT YOUR TIME.',m,y+91,ice);
 const linkURL=portable?'https://foothillsarcade.github.io/sack-dash/':location.origin+'/sack-dash/';
 button('COPY GAME LINK',m,y+108,198,async()=>{
 try{await navigator.clipboard.writeText(linkURL);shareNote='LINK COPIED!'}catch{shareNote=linkURL.split('://')[1].toUpperCase()}
 },true);
 if(supportPage)button('SUPPORT ON KO-FI',m,y+143,198,()=>window.open(supportPage,'_blank','noopener,noreferrer'));
 else text('FREE TO PLAY. NO DOWNLOAD.',m,y+151,mint);
 text(shareNote||linkURL.split('://')[1].toUpperCase(),m,y+179,gold,1,'center',1);
 link('BACK',m,y+202,()=>go('menu'))
}


;
"use strict";
const ui=document.getElementById('controls'),announcer=document.getElementById('announcer');
let state='menu',mode=2,players=[],time=0,count=0,best=0,winner=0,record=false,beforePause;
const held=new Set(),touches=new Map();
let audio,enabled=true,ox=0,oy=0,mobile=matchMedia('(pointer: coarse)').matches,offset=0;
let actions=[],focusIndex=-1,hover=-1,focusKey=false,buttonsDirty=true;
try{enabled=localStorage.getItem('dashAudio')!=='off'}catch{}
function initSound(){
 try{if(!audio)audio=new AudioContext();if(audio.state==='suspended')audio.resume()}catch{}
}
function sound(notes,speed=.085){
 if(!enabled||!audio)return;
 notes.forEach((n,i)=>{
 if(!n)return;
 let o=audio.createOscillator(),g=audio.createGain(),a=audio.currentTime+i*speed;
 o.type='triangle';o.frequency.value=n;g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(.115,a+.008);g.gain.exponentialRampToValueAtTime(.0001,a+.29);
 o.connect(g);g.connect(audio.destination);o.start(a);o.stop(a+.3)
 })
}
function timer(v){
 let n=floor(v*100);return [floor(n/6000),floor(n/100)%60,n%100].map(s=>String(s).padStart(2,'0')).join(':').replace(/:(\d\d)$/,'.$1')
}
const menuStates=['menu','stats','board','support','help','ready','multi','join','lobby','dress','chapters'];
function fit(){
 const ratio=innerWidth/innerHeight,menu=menuStates.includes(state);
 if(menu){
 W=Math.max(300,round(ratio*270));H=Math.max(270,round(W/ratio));offset=round((H-270)/2);if(!landscape||landscape.width!==W)makeScene()
 }else{
 let w=mode===1?boardW:480,h=mode===1?boardH:270;W=Math.max(w,round(ratio*h));H=Math.max(h,round(w/ratio));offset=0
 }
 screenArt.width=W;screenArt.height=H;ctx.imageSmoothingEnabled=false;
 ox=round((W-(mode===1?boardW:480))/2);oy=round((H-(mode===1?boardH:270))/2);buttonsDirty=true
}
function go(s){
 state=s;if(state!=='join'){codeEntry.blur();codeEntry.style.display='none'}held.clear();touches.clear();hover=-1;focusIndex=-1;buttonsDirty=true;fit();
 announcer.textContent=({menu:'Sack Dash. Choose a mode.',ready:mode===2?'Two player race. Player one uses WASD and Space. Player two uses the arrow keys and Enter.':'Time trial. Move with WASD or arrows. Hold Space to hide.',help:'Reach the sack before your rival. Avoid the light. Hold still under a blanket to hide.',countdown:'Ready',run:'Go!',pause:'Paused',won:resultTitle()})[state]||state;
}
const chapters=[];
const parts=['SACK DASH','THE WORKSHOP','THE LAST LIGHT'];
const destinations=['SACK','SLEIGH','REINDEER'];
const goals=['GET 3 COOKIES. REACH THE SACK.','GET 3 GIFTS. REACH THE SLEIGH.','LIGHT 1 2 3. FIND THE REINDEER.'];
const titles=[
 'Lights Out|Cookie Trail|Tinsel Trouble|Silent Steps|Before Dawn|Frosted Glass|Slipper Tracks|The Long Hall|Velvet Ribbon|Holly Hedge|Hush Now|Sleigh Bells|One More Bite|Crumb Chase|Stocking Run|Midnight Snack|Under the Tree|Secret Pocket|Magic Thread|Into the Sack',
 'Toy Town|Wind Up|The Gift List|Parcel Post|Little Drummer|Wrapping Paper|Brass Buttons|Toy Train|Northbound|Ribbon Reel|The Sorting Room|Clockwork|Wish Lists|Candy Stripes|The Packing Line|Jingle Shift|Last Dispatch|Loading Bay|Sleigh Tracks|Taking Flight',
 'Storm Warning|Over the Eaves|Lamp One|Blue Shadows|Cold Front|Whiteout|Roof Runner|Distant Bells|Lost Tracks|Snowdrift|The First Flare|Wind Chill|High Places|Moonbeam|Silver Hooves|A Warm Glow|Polar Night|Bright Skies|Home in Sight|The Last Light'
];
const storyLines=[
 ['A COOKIE CRUMB LANDS ON YOUR PILLOW.','A TRAIL LEADS AWAY FROM THE BED.','WHY ARE THERE TINY BOOTS IN THE HALL?','ELVES ARE SEARCHING EVERY ROOM.','A BELL CHIMES INSIDE THE SACK.','THE SACK IS BIGGER ON THE INSIDE.','A SMALL VOICE CALLS FOR HELP.','A SILVER TAG READS NORTH POLE.','YOU PULL THE THREAD ON THE TAG.','THE SACK OPENS INTO A WORKSHOP!'],
 ['A TOY TRAIN IS MISSING ITS CARGO.','THREE GOLDEN GIFTS FELL OFF THE LINE.','THE SLEIGH IS DUE TO LEAVE SOON.','THE ELVES ARE COUNTING EVERY BOX.','A TOY DRUM COVERS YOUR FOOTSTEPS.','THE LAST TRAIN ROLLS OUT OF SIGHT.','THE WIND RATTLES THE LOADING DOORS.','A REINDEER HAS SLIPPED ITS HARNESS.','FOLLOW THE TRACKS TO THE SLEIGH.','A STORM SWALLOWS THE ROOFTOPS.'],
 ['ONE REINDEER IS LOST IN THE STORM.','THE ROOF LIGHTS HAVE GONE DARK.','LIGHT THE BEACONS IN NUMBER ORDER.','A FAINT BELL ANSWERS THROUGH THE SNOW.','A HOOFPRINT APPEARS ON THE NEXT ROOF.','THE WIND IS HIDING THE WAY HOME.','THE BEACONS CUT THROUGH THE BLIZZARD.','A RED NOSE GLOWS BEYOND THE CHIMNEY.','THE SLEIGH IS CIRCLING BACK.','ONE LAST TRAIL OF LIGHT WILL DO IT.']
];
for(let part=0;part<3;part++)titles[part].split('|').forEach((name,n)=>{
 chapters.push([name.toUpperCase(),storyLines[part][floor(n/2)],(part===0?142:part===1?133:148)-3*n])
});
let chapter=0,cleared=0,records=[],editor=0,notice=0,page=0,reason='',newItem=false;
function readProgress(){
 try{
 let v=JSON.parse(localStorage.getItem('dashStoryV3'));
 if(v&&Array.isArray(v.records)){cleared=Math.max(0,Math.min(60,v.cleared|0));records=v.records.slice(0,60)}
 else{
 let old=JSON.parse(localStorage.getItem('dashStoryV2'));
 if(old&&Array.isArray(old.records)){
 cleared=Math.max(0,Math.min(5,Math.max(old.unlocked|0,old.records.filter(v=>v>0).length)));
 saveProgress()
 }
 }
 }catch{}
 chapter=Math.min(cleared,59)
}
function saveProgress(){try{localStorage.setItem('dashStoryV3',JSON.stringify({cleared,records}))}catch{}}
function story(){mode=1;page=floor(chapter/20);go('chapters')}
function selectLevel(i){if(i>cleared||i<0||i>=chapters.length){sound([156]);return}chapter=i;page=floor(i/20);best=records[i]||0;choose(1)}
function storyList(){
 const m=round(W/2),y=panel('STORY MODE',290,256);
 let selected=Math.min(19,Math.max(0,cleared-20*page))+page*20;
 for(let j=0;j<3;j++){
 let x=m-134+j*90,hot=action('Part '+(j+1)+' '+parts[j],x,y+36,87,19,()=>{page=j;buttonsDirty=true;hover=-1});
 box(x,y+36,87,19,page===j?gold:hot?'#655fad':'#40376f');
 text('PART '+(j+1),x+43,y+42,page===j?ink:cream,1,'center',1)
 }
 text(parts[page],m-131,y+64,mint,1,'left',1);
 text(Math.max(0,Math.min(20,cleared-page*20))+'/20 CLEAR',m+131,y+64,cream,1,'right');
 for(let n=0;n<20;n++){
 let idx=n+20*page,x=m-132+n%5*54,yy=y+79+floor(n/5)*26;
 let locked=idx>cleared,done=idx<cleared,hot=action('Part '+(page+1)+' Level '+(n+1)+' '+chapters[idx][0]+(locked?' locked':''),x,yy,48,23,()=>selectLevel(idx));
 if(hot)selected=idx;
 let color=hot?'#8274cc':locked?'#37335b':done?'#216b68':'#ffbf4d';
 box(x,yy+2,48,22,ink);box(x,yy,48,21,color);
 rect(x+3,yy,42,1,locked?'#51497b':done?'#59dfbd':cream);
 text(String(n+1).padStart(2,'0'),x+18,yy+7,locked?'#b1a7d5':done||hot?ice:ink,1,'center',1);
 if(locked){box(x+32,yy+6,7,7,'#b1a7d5');rect(x+33,yy+7,5,5,color);rect(x+31,yy+10,9,6,'#b1a7d5');rect(x+35,yy+12,1,2,ink)}
 else if(done){line(x+31,yy+10,x+34,yy+13,mint,2);line(x+34,yy+13,x+40,yy+7,mint,2)}
 else sparkle(x+35,yy+10,3,hot?gold:cream)
 }
 let lv=selected%20+1;
 text('LV '+lv+'  '+chapters[selected][0]+'  '+chapters[selected][2]+'S',m,y+191,cream,1,'center',1);
 let desc=selected>cleared?(lv===1?'CLEAR PART '+page+' FIRST':'CLEAR LEVEL '+(lv-1)+' FIRST'):records[selected]?'BEST '+timer(records[selected]):'REWARD';
 text(desc+'  /  '+rewardAt(selected+1),m,y+206,gold);
 link('MENU',m-90,y+232,()=>go('menu'));
 link('WARDROBE',m-19,y+232,()=>closet('chapters'));
 link(cleared===60?'REPLAY':'CONTINUE',m+80,y+232,()=>selectLevel(Math.min(59,cleared)))
}
function resultTitle(){return mode===1?(chapter===59?'HOME AT LAST!':chapter%20===19?'PART CLEAR!':'LEVEL CLEAR!'):winner===-1?'PHOTO TIE!':'P'+(winner+1)+' WINS!'}
function choose(n){mode=n;go('ready')}
function reset(p,i){
 // Online runners share the exact starting line and can pass through each other.
 let pos=spawns[i];p.x=online?(spawns[0].x+spawns[1].x)/2:pos.x;p.y=pos.y;
 p.hidden=false;p.danger=0;p.flip=p.x>240;p.walking=false;p.stun=0
}
function start(key){
 reason='';newItem=false;startingStats();
 if(mode===1){storyMap(storyKeys[chapter],chapter);buildStoryHouse()}
 else{activePart=0;generateMap(online?key:nextMap());makeHouse()}
 players=Array.from({length:mode},(_,i)=>{let p={caught:0};reset(p,i);return p});
 time=0;notice=0;count=online?Math.max(0,-onlineClock()):3;go('countdown');sound([440])
}
function pause(){
 if(online){if(state==='quit')go('run');else if(state==='run'||state==='countdown')go('quit');else leaveRoom();return}
 if(state==='run'||state==='countdown'){beforePause=state;go('pause')}
 else if(state==='pause')go(beforePause)
}
function finishRun(i){
 if(online){
 if(!online.finish){online.finish=round(onlineClock()*1000);sync()}
 return
 }
 winner=i;record=mode===1&&(!best||time<best);
 if(mode===1){
 clearedStats();
 if(record){best=time;records[chapter]=time}
 newItem=cleared===chapter;cleared=Math.max(cleared,chapter+1);saveProgress()
 }
 if(mode===2){countEvent('local');if(i>=0)countEvent(i?'p2':'p1')}
 go('won');sound([523,659,784,1047,0,784,1047,1319],.11)
}
function getInput(i){
 let alt=mode===1||!!online,wasd=i===0,arrow=alt||i===1;
 let down=(a,b)=>!!((wasd&&held.has(a))||(arrow&&held.has(b)));
 let x=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),y=down('KeyS','ArrowDown')-down('KeyW','ArrowUp'),hide=down('Space','Enter')||(arrow&&held.has('NumpadEnter'));
 for(let touch of touches.values())if(touch.i===i){
 if(touch.hide)hide=true;
 else {x=touch.dx;y=touch.dy}
 }
 let length=Math.hypot(x,y);return {x:length?x/length:0,y:length?y/length:0,hide}
}
function tick(dt){
 if(state==='countdown'){
 let n=Math.ceil(count);count=online?-onlineClock():count-dt;
 if(count<=0){state='run';announcer.textContent='Go!';sound([880,1320])}
 else if(n!==Math.ceil(count))sound([440]);return
 }
 if(state!=='run'&&state!=='quit')return;
 time=online?onlineClock():time+dt;
 if(time<0||online?.finish)return;
 if(mode===1&&time>=chapters[chapter][2]){reason='TIME IS UP!';go('lost');sound([330,247,196]);return}
 let guards=pathData.map(d=>patrol(d,time)),done=[];
 players.forEach((p,i)=>{
 if(online&&i!==online.slot){
 if(p.tx!=null){p.x+=(p.tx-p.x)*Math.min(1,dt*14);p.y+=(p.ty-p.y)*Math.min(1,dt*14)}
 return
 }
 if(p.stun>0){p.stun-=dt;if(p.stun<=0)reset(p,i);return}
 let control=getInput(online?0:i);p.hidden=control.hide;
 p.walking=!p.hidden&&!!(control.x||control.y);
 if(p.walking){
 let speed=mode===1?47:60;
 let dx=control.x*dt*speed,dy=control.y*dt*speed;if(dx)p.flip=dx<0;
 if(!blocked(p.x+dx,p.y))p.x+=dx;
 if(!blocked(p.x,p.y+dy))p.y+=dy;
 }
 if(guards.some(g=>sees(g,p))){
 if(mode===1){countEvent('caught');reason='CAUGHT!';p.walking=false;go('lost');sound([330,220,147]);return}
 p.danger+=dt;
 if(p.danger>=.27){p.caught++;p.stun=.85;p.walking=false;sound([330,220,147]);return}
 }else p.danger=0;
 if(mode===1)checkpoint(p);
 if(mode===1)for(let c of cookies)if(!c.got&&Math.hypot(c.x-p.x,c.y-p.y)<13){
 if(activePart===2&&cookies[beacons]!==c){notice=time+.8;continue}
 c.got=true;beacons++;notice=0;sound([784,1047,1319]);announcer.textContent=beacons+' of 3'
 }
 if(Math.hypot(p.x-finish.x,p.y-finish.y)<15){
 if(mode===1&&cookies.some(c=>!c.got))notice=time+1.1;
 else done.push(i)
 }
 });
 if(done.length)finishRun(done.length>1?-1:done[0])
}
function hud(){
 let hw=mode===1?boardW:480;rect(0,0,hw,28,'#151431');rect(0,26,hw,2,'#3c2b55');
 if(online){
 text('ROUND '+online.round+'/7',9,4,cream,1,'left',1);
 text('ROOM '+online.code,9,16,mint,1,'left');
 text(timer(Math.max(0,time)),145,7,gold,2,'center',1);
 for(let u of online.members){let i=u.slot,x=224+i*48;
 box(x,3,43,20,i===online.slot?'#514690':'#30284f');
 text('P'+(i+1),x+5,10,tagColor(i),1,'left',1);text(String(online.scores[i]),x+33,10,gold,1,'center',1);
 if(i===online.slot)rect(x+2,21,39,2,mint)}
 return
 }
 if(mode===1){
 let remaining=Math.max(0,chapters[chapter][2]-time);
 kid(17,27,0);text('PART '+(activePart+1)+'   LV '+(chapter%20+1),35,10,mint,1,'left',1);
 text(destinations[activePart],177,10,cream,1,'center',1);
 text(timer(remaining),292,6,remaining<=10?candy:gold,2,'center',1);
 text(['COOKIES','GIFTS','BEACONS'][activePart],397,10,cream,1,'center',1);
 for(let j=0;j<3;j++){let x=442+23*j;oval(x,14,8,8,'#62597d');oval(x,14,6,6,'#242144');if(cookies[j].got){if(!activePart)cookieAt(x,18);else if(activePart===1)present(x-6,8,13,12,gold,candy);else sparkle(x,14,5,mint)}}
 text(beacons+'/3',533,6,cream,2,'center',1);return
 }
 for(let i=0;i<mode;i++){
 let x=12+i*296;
 kid(x+3,26,i);text('P'+(i+1),x+17,6,tagColor(i),2,'left',1);
 text('CAUGHT',x+51,4,'#c1bada',1,'left');text('X '+players[i].caught,x+51,15,cream,1,'left')
 }
 text(timer(time),215,6,gold,2,'center',1);text('DEC 25',128,10,'#ccc4f2')
}
function backdrop(){
 rect(0,0,W,H,'#11132e');
 for(let j=-2;j<H;j+=17)for(let i=0;i<W;i+=20)sparkle(i+(j%2)*10,j,1,'#22224a');
 ctx.save();ctx.translate(ox,oy);
 ctx.drawImage(house,0,0);drawFire();
 if(mode===1)for(let j=0;j<88;j++){
 let px=round((j*121+sin(t+j)*3)%boardW),py=32+(j*79+t*(activePart===2?29:10))%389;
 if(!footprint.includes(floor((px-12)/cellW)+4*floor((py-36)/cellH)))rect(px,py,1,1,ice)
 }
 let guards=pathData.map(d=>patrol(d,time));
 for(let g of guards)cast(g);
 glow(finish.x,finish.y-6,23,'#ffd85599');destination();
 sparkle(finish.x+14,finish.y-20,2+round(sin(t*3)),gold);
 let tag=finish.y-(mode===1?42:37)+round(sin(t*4));
 let goalSign=()=>{let tw=destinations[activePart].length*6+6;box(finish.x-tw/2,tag,tw,11,ink);text(destinations[activePart],finish.x,tag+2,gold);rect(finish.x-2,tag+11,5,1,gold);rect(finish.x-1,tag+12,3,1,gold)};
 if(mode===1)cookies.forEach(storyToken);
 if(mode===1){guards.forEach(guard);goalSign()}else{goalSign();guards.forEach(guard)}
 if(online){
 for(let u of online.members)if(u.slot!==online.slot){
 let p=players[u.slot],me=players[online.slot];
 if(Math.hypot(p.x-me.x,p.y-me.y)>7)racer(p,u.slot)
 }
 racer(players[online.slot],online.slot)
 }else players.forEach(racer);
 hud();
 let info=online?(netMessage||(online.finish||online.checking?'CHECKING FINISH...':state==='countdown'?'YOU ARE P'+(online.slot+1)+'   /   MOVE WITH WASD OR ARROWS   /   SPACE TO HIDE':'')):mode===1&&notice>time?(activePart===2?'LIGHT BEACON '+(beacons+1)+' NEXT':goals[activePart]):'';
 if(info){let x=mode===1?312:240,y=mode===1?405:238;let w=Math.max(200,info.length*6+12);box(x-w/2,y,w,15,ink);text(info,x,y+4,gold)}

 if(state==='countdown'||(state==='run'&&time<.42)){
 let msg=state==='countdown'?String(Math.ceil(count)):'GO!';
 if(mode===1)ctx.translate(72,77);
 box(204,110,72,47,ink,4);box(206,112,68,43,'#403877',3);text(msg,240,118,gold,4,'center',1,ink)
 }
 ctx.restore()
}
const icons={
 race:['..aaa...bbb..','.aaaaa.bbbbb.','.aaaaa.bbbbb.','..aaa...bbb..','.............','.aaaaabb.bbb.','aaaaaaabbbbbb','aaaaaaabbbbbb','aaaaaaabbbbbb'],
 clock:['....aaa....','.....a...a.','...aaaaaa..','..a.....a..','.a...a...a.','.a...a...a.','.a...aaa.a.','.a.......a.','..a.....a..','...aaaaa...'],
 book:['aaaaa.aaaaa','a...aaa...a','a.a..a..a.a','a....a....a','a.aa.a.aa.a','a....a....a','aaaaa.aaaaa','.....a.....'],
 sound:['....a......','...aa...a..','..aaa.a..a.','aaaaa..a..a','aaaaa..a..a','aaaaa..a..a','..aaa.a..a.','...aa...a..','....a......'],
 mute:['....a......','...aa......','..aaa.a...a','aaaaa..a.a.','aaaaa...a..','aaaaa..a.a.','..aaa.a...a','...aa......','....a......'],
 full:['aaaa...aaaa','a.........a','a.........a','a.........a','...........','a.........a','a.........a','a.........a','aaaa...aaaa'],
 pause:['aaa..aaa','aaa..aaa','aaa..aaa','aaa..aaa','aaa..aaa','aaa..aaa','aaa..aaa','aaa..aaa','aaa..aaa'],
 close:['aa.....aa','aaa...aaa','.aaa.aaa.','..aaaaa..','...aaa...','..aaaaa..','.aaa.aaa.','aaa...aaa','aa.....aa']
};
function icon(name,x,y,color,s=1){let p=icons[name];stamp(p,x-round(p[0].length*s/2),y-round(p.length*s/2),{a:color,b:'#984033'},s)}
function action(label,x,y,w,h,fn){
 let n=actions.length;actions.push({label,x,y,w,h,fn});return n===hover||focusKey&&focusIndex===n
}
function control(label,x,y,fn,name){
 let on=action(label,x,y,21,21,fn);
 box(x,y+1,21,21,'#090e2d');box(x+1,y+1,19,19,on?'#e9e9ff':'#68649c');box(x+2,y+2,17,17,on?'#50498c':'#231f50');icon(name,x+11,y+11,ice)
}
function button(label,x,y,w,fn,primary=false,iconName=null,s=1){
 let h=s===1?25:29,l=round(x-w/2);
 let on=action(label,l,y,w,h+3,fn);if(on)y--;
 let col=primary?['#a9462f','#ec8e34','#ffcd48','#fff485','#4e2331']:['#23174b','#443983','#605ac0','#a49df8','#ffffff'];
 box(l-1,y,w+2,h+4,ink,4);box(l,y+1,w,h+2,col[0],3);box(l+1,y+1,w-2,h,col[1],3);box(l+2,y+1,w-4,h-3,on?(primary?'#ffe079':'#7876e4'):col[2],2);
 rect(l+4,y+1,w-8,2,col[3]);rect(l+2,y+3,2,h-7,col[3]);rect(l+w-4,y+3,2,h-7,col[1]);rect(l+5,y+4,4,1,col[3]);
 if(on){rect(l+4,y-1,w-8,1,cream);rect(l-1,y+4,1,h-5,cream);rect(l+w,y+4,1,h-5,cream)}
 let width=label.length*(6*s+1)-s,gap=iconName?(s===1?18:29):0;
 if(iconName)icon(iconName,x-(width+gap)/2+gap*.34,y+floor(h/2),col[4],s===1?1:1.5);
 text(label,x+gap/2,y+round((h-7*s)/2)-1,col[4],s,'center',1,primary?null:'#373271')
}
function link(label,x,y,fn,ic){
 let w=label.length*7+(ic?18:0);
 let on=action(label,x-w/2-4,y-5,w+8,18,fn),c=on?gold:cream;
 box(x-w/2-5,y-4,w+10,16,'#110f38cc');if(ic)icon(ic,x-w/2+6,y+4,c);
 text(label,x+(ic?9:0),y,c,1,'center',1,ink)
}
function speaker(x,y){control(enabled?'Mute sound':'Enable sound',x,y,()=>{enabled=!enabled;try{localStorage.setItem('dashAudio',enabled?'on':'off')}catch{}if(enabled)sound([659,880]);buttonsDirty=true},enabled?'sound':'mute')}
function full(x,y){
 if(document.fullscreenEnabled)control('Toggle fullscreen',x,y,async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}},'full')
}
function menu(){
 let m=round(W/2),a=offset;
 if(a){
 skyGradient(0,H,['#0e0b29','#130e3d','#151844','#263e80','#151336']);
 for(let j=0;j<64;j++)sparkle((j*113)%W,round((j*177+t*4)%H),1,'#666da4');
 }
 ctx.save();ctx.translate(0,a);winter();ctx.restore();
 if(a>0){
 let g=ctx.createLinearGradient(0,a+256,0,a+278);g.addColorStop(0,'#1b275c00');g.addColorStop(.62,'#1b275c');rect(0,a+256,W,23,g);rect(0,a+278,W,H,'#1b275c')
 }
 if(state!=='menu')return;
 button('MULTIPLAYER',m,a+98,222,lobbyMenu,true,'race',2);
 button('STORY MODE',m,a+136,222,story,false,'clock',2);
 link('CUSTOMIZE',m-(portable?76:108),a+175,()=>closet());
 link('STATS',m-(portable?10:47),a+175,()=>go('stats'));
 if(!portable)link('RANKINGS',m+14,a+175,()=>openScores(chapter,'menu'));
 link('HOW TO PLAY',m+(portable?65:94),a+175,()=>go('help'));
 supportLink(m,a+250);
 link('< ARCADE',39,16,()=>location.assign('../'));
 speaker(W-(document.fullscreenEnabled?57:31),9);full(W-31,9)
}
function panel(title,w,h){
 let m=round(W/2),y=round((H-h)/2),x=m-w/2;
 rect(0,0,W,H,'#0b092aab');
 box(x-3,y-3,w+6,h+8,'#0d0a27',5);box(x-1,y-1,w+2,h+2,'#8986ea',4);box(x,y,w,h,'#534985',3);box(x+2,y+2,w-4,h-5,'#211d49',2);
 text(title,m,y+14,gold,2,'center',1,'#8b3748');
 return y
}
function instructions(){
 let m=round(W/2),race=mode===2,help=state==='help',y=panel(help?'HOW TO PLAY':race?'LOCAL RACE':chapters[chapter][0],288,246);
 let labels=help?['CHRISTMAS NIGHT','SNEAK FROM BED TO SANTA\'S SACK.']:race?['FIRST TO THE SACK WINS!','3 X 3 ROOMS. ONE KEYBOARD.']:[goals[floor(chapter/20)]+' '+chapters[chapter][2]+'S',chapters[chapter][1]];
 text(labels[0],m,y+39,cream,1,'center',1);text(labels[1],m,y+52,'#c0c5ef');
 for(let i=0;i<(race||help?2:1);i++){
 let xx=m+(race||help?(i?62:-62):0);
 box(xx-58,y+69,116,51,'#353067');kid(xx-36,y+105,i,1,-1,!!i);text('P'+(i+1),xx+11,y+75,i?mint:'#ff8788',1,'center',1);
 text(i?'ARROW KEYS':race||help?'WASD':'WASD / ARROWS',xx+12,y+90,ice);text(i?'HOLD ENTER':'HOLD SPACE',xx+12,y+104,gold)
 }
 text('HOLD TO HIDE UNDER A BLANKET.',m,y+131,mint,1,'center',1);
 text(help?'COMPLETE 3 GOALS BEFORE THE FINISH.':'YOU STAY STILL WHILE HIDDEN.',m,y+144,ice);
 text(race?'CAUGHT? BACK TO BED.':help?'STORY MODE IS ONE LIFE PER TRY.':'CAUGHT ONCE? RESTART THE LEVEL.',m,y+157,ice);
 text(mobile?'DRAG TO MOVE. HOLD HIDE FOR COVER.':help?'ELVES PATROL. SANTA GUARDS THE SACK.':race?'FURNITURE BLOCKS FLASHLIGHTS.':'REWARD  '+rewardAt(chapter+1),m,y+170,'#b9c0ed');
 button(help?'GOT IT':race?'START RACE':'START LEVEL',m,y+187,187,help?()=>go('menu'):start,true);
 if(!help)link('BACK',m,y+226,race?lobbyMenu:story);
 else text('ESC TO PAUSE',m,y+226,'#aaa5da')
}
function chapterResult(){
 let m=round(W/2),lost=state==='lost',y=panel(lost?reason:resultTitle(),289,244);
 text('PART '+(activePart+1)+'  LV '+(chapter%20+1)+'  '+chapters[chapter][0],m,y+41,cream);
 text(cookies.filter(v=>v.got).length+' / 3 '+['COOKIES','GIFTS','BEACONS'][activePart],m,y+58,gold,1,'center',1);
 text(lost?'SAME MAP. RESTART FROM 0 / 3.':timer(time)+(record?'  NEW BEST!':''),m,y+76,mint);
 text(lost?'HOLD SPACE BEFORE THE LIGHT HITS.':chapter===59?'THE REINDEER IS HOME FOR CHRISTMAS!':chapter===39?'THE SLEIGH LIFTS INTO A BLIZZARD.':chapter===19?'YOU SLIDE INTO THE ELVES\' WORKSHOP.':'THE NEXT LEVEL IS OPEN.',m,y+92,ice);
 text((lost?'REWARD':newItem?'UNLOCKED':'OWNED')+'  '+rewardAt(chapter+1),m,y+110,gold,1,'center',1);
 button(lost?'RETRY LEVEL':chapter===59?'PLAY AGAIN':chapter%20===19?'NEXT PART':'NEXT LEVEL',m,y+130,188,lost?start:()=>selectLevel((chapter+1)%60),true);
 button('LEVEL SELECT',m,y+166,188,story);
 if(!lost&&!portable){
 link('WARDROBE',m-90,y+216,()=>closet('won'));link('POST TIME',m,y+216,()=>openScores(chapter,'won'));link('MENU',m+90,y+216,()=>go('menu'))
 }else{link('WARDROBE',m-55,y+216,()=>closet(lost?'lost':'won'));link('MAIN MENU',m+55,y+216,()=>go('menu'))}
}
function results(){
 if(mode===1)return chapterResult();
 let m=round(W/2),y=panel(resultTitle(),252,212);
 text(timer(time),m,y+43,cream,2,'center',1);
 if(mode===2){
 for(let i=0;i<2;i++){
 let x=m+(i?55:-55);kid(x-26,y+98,i,1,-1,!!i);text('P'+(i+1),x+12,y+73,i?mint:'#ff8692',1,'center',1);text('CAUGHT '+players[i].caught,x+12,y+87,ice)
 }
 }else{
 text('BEST  '+timer(best),m,y+74,mint,1,'center',1);
 text('TIMES CAUGHT  '+players[0].caught,m,y+90,ice)
 }
 button(mode===2?'REMATCH':'TRY AGAIN',m,y+113,184,start,true);button('MAIN MENU',m,y+149,184,()=>go('menu'));
 link('CHANGE MODE',m,y+190,lobbyMenu)
}
function pauseScreen(){
 let m=round(W/2),y=panel('PAUSED',236,184);
 text(mode===2?'2 PLAYER RACE':'STORY MODE',m,y+40,'#c4c9ef');
 button('RESUME',m,y+59,170,pause,true);button('RESTART',m,y+95,170,start);link('MAIN MENU',m,y+144,()=>go('menu'));speaker(m+82,y+146)
}
function touchPad(){
 for(let i=0;i<(online?1:mode);i++){
 let x=i?W-42:42,y=H-42;
 ctx.globalAlpha=.77;
 oval(x,y,29,29,ink);oval(x,y,26,26,'#3d3968');let c=i?mint:'#ff8895';rect(x-17,y-4,35,9,c);rect(x-4,y-17,9,35,c);
 for(let pt of touches.values())if(pt.i===i&&!pt.hide)oval(x+pt.dx*20,y+pt.dy*20,8,8,cream);
 let hideX=(online||mode===1)?W-42:i?W-110:110;
 oval(hideX,y,23,23,ink);oval(hideX,y,20,20,c);text('HIDE',hideX,y-3,ink,1,'center',1);
 ctx.globalAlpha=1;
 }
}
function render(){
 actions=[];
 if(menuStates.includes(state))menu();else backdrop();
 if(['multi','join','lobby','onlineWon','quit'].includes(state))multiplayerScreen();
 if(state==='stats')statsScreen();
 if(state==='support')supportScreen();
 if(state==='board')boardScreen();
 if(state==='dress')dress();
 if(state==='chapters')storyList();
 if(state==='lost')chapterResult();
 if(state==='ready'||state==='help')instructions();
 if(state==='pause')pauseScreen();
 if(state==='won')results();
 if(state==='run'||state==='countdown'){
 let side=ox+(mode===1?144:0);speaker(side+421,oy+3);control(online?'Leave race':'Pause',side+448,oy+3,pause,online?'close':'pause');if(mobile)touchPad()
 }
 if(buttonsDirty){
 buttonsDirty=false;ui.replaceChildren();
 actions.forEach(({label,x,y,w,h},index)=>{
 let b=document.createElement('button');b.textContent=label;b.style.cssText='left:'+100*x/W+'%;top:'+100*y/H+'%;width:'+100*w/W+'%;height:'+100*h/H+'%';
 b.onfocus=()=>{focusIndex=index};b.onblur=()=>{focusIndex=-1};b.onmouseenter=()=>{hover=index;focusKey=false};b.onmouseleave=()=>{hover=-1};
 b.onclick=()=>{initSound();let a=actions[index];if(!a||a.label!==label)return;if(!label.includes('sound'))sound([659]);a.fn();render()};
 ui.appendChild(b)
 })
 }
}
function point(e){return {x:e.clientX/innerWidth*W,y:e.clientY/innerHeight*H}}
screenArt.addEventListener('pointerdown',e=>{
 if(!['run','countdown'].includes(state))return;
 initSound();if(e.pointerType==='touch')mobile=true;
 let {x,y}=point(e),i=(online||mode===1)?0:+(x>W/2),hx=(online||mode===1)?W-42:i?W-110:110;
 let hide=Math.hypot(x-hx,y-(H-42))<27;
 let bx=i?W-42:42,by=H-42;
 if(Math.hypot(x-bx,y-by)>39){bx=x;by=y}
 touches.set(e.pointerId,{i,hide,bx,by,dx:0,dy:0});screenArt.setPointerCapture(e.pointerId);drag(e)
});
function drag(e){
 let pt=touches.get(e.pointerId);if(!pt)return;
 let {x,y}=point(e),len=Math.hypot(x-pt.bx,y-pt.by);
 pt.dx=len<4?0:(x-pt.bx)/len;pt.dy=len<4?0:(y-pt.by)/len
}
screenArt.onpointermove=drag;screenArt.onlostpointercapture=e=>touches.delete(e.pointerId);
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.target===codeEntry&&e.code!=='Escape'){if(e.code==='Enter')connect('join');return}
 if(e.key==='Tab'){focusKey=true;return}
 if(e.code==='Escape'&&!e.repeat){e.preventDefault();
 if(state==='board'){go(scoreFrom)}else if(state==='dress'){trial=null;go(closetReturn)}else if(online||['run','countdown','pause'].includes(state))pause();else if(state==='join')leaveRoom();else{joinAttempt++;connecting=false;go('menu')}render();return
 }
 if(['run','countdown'].includes(state)){
 if(['Space','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 held.add(e.code);return
 }
 if(e.repeat)return;
 if(e.code==='ArrowDown'||e.code==='ArrowUp'){
 e.preventDefault();focusKey=true;let d=e.code==='ArrowDown'?1:-1;
 ui.children[(focusIndex+(focusIndex<0?1-d:d)+actions.length)%actions.length]?.focus()
 }
 if((e.code==='Enter'||e.code==='Space')&&focusIndex<0){e.preventDefault();ui.firstChild?.click()}
});
window.addEventListener('keyup',e=>held.delete(e.code));
window.addEventListener('blur',()=>{held.clear();if(!online&&(state==='run'||state==='countdown'))pause()});
window.addEventListener('resize',fit);
let last=0;
function frame(now){
 let dt=Math.min((now-last)/1000,.1);last=now;t=now/1000;
 while(dt>0){let step=Math.min(dt,1/90);tick(step);dt-=step}
 render();requestAnimationFrame(frame)
}
readProgress();restoreLooks();logo=makeLogo();go('menu');render();requestAnimationFrame(frame)

