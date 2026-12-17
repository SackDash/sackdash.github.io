"use strict";
const redWear={h:'#ff8b69',a:'#f33755',b:'#ac204a',d:'#672051',r:'#633043',s:'#ffad78',p:'#ffdaa1',m:'#ffbd39',w:cream,k:ink,f:'#d97a57',l:'#9f4939',c:'#fff'};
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

const title=wordmark('FOOTHILLS','ARCADE',3);
const games=[
 {name:'Sack Dash',url:'sack-dash/',logo:wordmark('SACK','DASH',2),players:'1-4 PLAYERS'},
 {name:'Sleigh Rush',url:'sleigh-rush/',logo:wordmark('SLEIGH','RUSH',2),players:'1-2 PLAYERS'}
];
let pageIndex=0;
for(const game of extraGames){
 if(!game.name||!game.url)continue;
 const item={name:game.name,url:game.url,players:game.players||'1 PLAYER'};
 if(game.cover){item.image=new Image();item.image.src=game.cover}
 games.push(item)
}
const pageCount=Math.ceil(games.length/2);
function flipPage(dir){
 pageIndex=mod(pageIndex+dir,pageCount);chime([587,784]);paint()
}
const cardW=208,cardH=158,picW=200,picH=114;
const motion=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let portrait,background,topY;
function landscape(){
 seed=5173;
 const y=H-53;
 firmament(W,y,portrait?34:Math.max(35,W*.086),portrait?Math.max(27,topY-6):topY+71,portrait?11:16);
 ridge(W,y-15,round(Math.min(126,H*.38)));trees(W,y-10);
 distantTown(W,y+1);
 for(let x=0;x<W;x++){
  let d=sin(x*.04)*3;
  rect(x,y+d,1,65,'#758edb');rect(x,y+5+d,1,60,'#b8d9ff');
  rect(x,y+12+3*sin(x*.017),1,56,'#e2f6ff');rect(x,y+19+3*sin(x*.022),1,53,'#aac8ff');
  rect(x,y+30+4*cos(x*.023),1,38,'#819fe3')
 }
 for(let i=0;i<W*.55;i++)rect(rand(0,W),rand(y+16,H),rand(2,14),1,pick(['#ffffff64','#5366b34f']));
 for(let i=0;i<2;i++){
  const s=i?-1:1,x=i?W:0;
  for(let j=0;j<(W/2-146)/36;j++){
   fir(x+s*(j*39+30),H-32,rand(37,79),['#132253','#1f386d','#4e6cbd','#8aaeef'],1);
   if(j%3===0)cottage(x+s*(j*38+54),H-76,j+1)
  }
  for(let j=0;j<3;j++)fir(x+s*(j*17+10),H-13,round(H*(.45-j*.105)),['#0d1538','#1b2a58','#4864a5','#94b5e9'],1);
  for(let j=0;j<2;j++)for(let a=-5;a<W/2+20;a+=rand(9,18)){
   let b=H+7+j*9+3*sin(a*.067)-Math.max(0,67-a)*.32;
   oval(x+s*a,b,20,10,'#243e84');oval(x+s*a,b-3,20,7,'#5775bc');oval(x+s*a,b-6,19,4,'#93b5ed')
  }
  for(let a=-6;a<Math.max(50,W/2-184);a+=rand(9,16))fir(x+s*a,H+8,rand(18,46),['#0a1231','#17204b','#334784','#5978bc'],1)
 }
 const span=round(W/(portrait?2:Math.max(3,round(W/171))));
 for(let i=0;i<W;i+=span)stringLights(i,-6,span,portrait?15:21,portrait?14:15,true)
}
function roomPoster(){
 seed=582;
 // Timber walls, a frosty window, fireplace and stockings.
 rect(0,0,picW,picH,'#5d2338');
 for(let j=0;j<15;j++){
  const y=j*8;
  rect(0,y,200,7,pick(['#a14539','#953839','#8b3437']));rect(0,y,200,1,'#be5541');
  for(let i=0;i<12;i++)rect(rand(0,200),y+rand(2,6),rand(3,11),1,'#55203864')
 }
 for(let x of [1,60,122,189]){rect(x,0,8,109,'#4c1a2b');rect(x+1,0,2,109,'#d16c42')}
 box(66,23,53,56,'#411632');rect(68,25,49,51,'#ffad54');rect(70,27,45,47,'#243070');
 for(let j=0;j<40;j++)rect(rand(71,114),rand(29,73),1,1,ice);
 for(let a=0;a<4;a++)fir(72+a*13,74,rand(11,27),['#162054','#24458a','#617ac6','#869de4'],1);
 rect(91,26,3,50,'#74303c');rect(69,51,47,3,'#753137');box(64,74,57,6,'#4e2032');
 rect(65,74,55,2,'#ff9450');
 rect(130,0,65,110,'#5e2030');
 for(let i=0;i<12;i++)for(let j=0;j<4;j++){
  let x=130+j*17-i%2*7;rect(x,i*9,16,8,pick(['#bc4f3c','#ae4836','#d66342']));rect(x,i*9,16,1,'#e07e47')
 }
 box(136,61,51,41,ink,5);box(139,65,45,36,'#49132b',4);box(121,47,79,10,ink);
 rect(122,48,78,6,'#f58c45');rect(122,50,78,4,'#963944');
 for(let j of [133,155,178]){
  rect(j,54,9,13,navy);box(j-4,62,13,8,navy);rect(j+1,55,7,12,candy);box(j-3,63,11,6,candy);rect(j-1,54,11,4,cream)
 }
 rect(0,93,200,21,'#5c1c31');
 for(let i=0;i<4;i++){
  rect(0,95+i*6,200,5,'#bc5339');rect(0,95+i*6,200,1,'#f79050');
  for(let j=0;j<10;j++)rect(rand(0,199),96+i*6+rand(0,3),rand(4,21),1,'#763735')
 }
 rect(51,99,121,9,'#751f39');rect(52,100,119,7,'#d1393c');rect(55,105,112,1,'#ffac52');
 glow(105,76,75,'#ff913b57');decorated(23,99,77);
 stringLights(0,23,100,14,9);stringLights(100,23,100,14,9)
}
function sackAction(){
 glow(162,85,37,'#ff842aa3');
 for(let j=0;j<7;j++){
  let x=143+j*6,h=round(8+4*sin(t*10+j*11)+5*sin(t*4+j*.7));
  for(let i=0;i<h;i++)rect(x+2*sin(t*10+i*.27),92-i,round(7-5*i/h),2,i<h*.46?'#ffef6b':'#ff9036')
 }
 const hop=round(2*sin(t*6));
 oval(77,102,23,3,'#51193799');
 at(79,99+hop,2,()=>{
  let fl=round(sin(t*7)*1.5);
  line(-5,-9,-11,-9+fl,ink,4);line(-11,-9+fl,-15,-10+fl,ink,4);
  line(-5,-8,-11,-8+fl,gold,2);line(-11,-8+fl,-14,-9+fl,gold,2);rect(-11,-8+fl,1,2,cream);
  stamp(kidHead,-9,-26,redWear);stamp(kidBody,-9,-10,redWear);stamp(running[1],-9,-4,redWear);
  rect(-8,-9,5,4,ink);rect(-8,-8,4,2,candy);rect(-9,-8,2,2,ice);rect(5,-9,3,3,cream)
 });
 oval(139,103,26,4,'#672131');glow(139,79,37,'#ffce4a93');sack(139,102,2);
 present(154,91,16,14,'#11897c',gold);
 for(let [x,y] of [[111,76],[155,53],[124,49],[168,80]])sparkle(x,y,round(2.5+sin(t*3+x)),gold)
}
function skyPoster(){
 seed=46;
 firmament(picW,109,26,50,13,true);ridge(picW,116,49);trees(picW,120,.65);
 for(let i=-10;i<230;i+=14)fir(i,124,rand(19,44),['#121943','#20346d','#4779b6','#7eb2ea'],1);
 cottage(176,85,0);cottage(6,91,1)
}
function skyAction(){
 snowfall(picW,picH,t,55,t*25);
 for(let i=0;i<20;i++){
  let p=mod(i*.31+t*.77,1);let x=28-p*42,y=87+sin(p*7+i)*5+7*p;
  if(i%5===0)sparkle(x,y,2,gold);else rect(x,y,2,2,cream)
 }
 let p=mod(t*.65,1);if(p<.85)present(49-13*p,95+p*21,11,10,'#f23544',gold);
 sleigh(72,84+sin(t*3)*1.5,2);
 for(let i=0;i<3;i++)sparkle([22,108,182][i],[54,41,74][i],round(1.5+sin(t*3+i)),cream)
}
function cabinet(i,x,y){
 let game=games[i];
 const hover=hit('Play '+game.name,x-2,y-2,cardW+4,cardH+6,null,game.url);
 if(hover)y-=2;
 box(x-3,y+1,cardW+6,cardH+6,'#090c27a0',6);
 box(x-3,y-3,cardW+6,cardH+8,navy,6);box(x-1,y-1,cardW+2,cardH+3,hover?gold:'#817ed3',4);box(x,y,cardW,cardH,hover?'#ffaf3d':'#46468e',3);
 box(x+1,y+1,cardW-2,cardH-4,navy,3);box(x+3,y+picH+5,cardW-6,cardH-picH-10,'#201e4d',3);
 rect(x+4,y+picH+5,cardW-8,1,'#45467c');
 at(x+4,y+4,1,()=>{
  if(i<2){
   blit(game.poster,0,0);clip(0,0,picW,picH,()=>i?skyAction():sackAction());
   blit(game.logo,100-game.logo.width/2,2);
   sparkle(i?12:17,22,2,gold);sparkle(i?188:184,13,2,gold)
  }else if(game.image?.naturalWidth){
   blit(game.image,0,0,picW,picH)
  }else{
   blit(games[1].poster,0,0);
   box(4,39,192,31,'#110f38ea',3);
   punch(game.name.slice(0,26),100,game.name.length<=14?48:51,cream,game.name.length<=14?2:1)
  }
 });
 let mid=y+136;
 icon('person',x+18,mid,i?mint:'#ffa074');if(i<=1)icon('person',x+24,mid+1,gold);
 text(game.players.slice(0,12),x+(i<=1?34:29),mid-3,ice,1,'left',1);
 keycap(x+119,mid-12,80,24,hover);
 icon('play',x+132,mid-1,'#4e2033');text('PLAY',x+165,mid-8,'#4e2033',2,'center',1);
 if(hover)for(let a of [-1,1])sparkle(x+(a===1?cardW:0),y+20+sin(t*4+a)*4,3,gold)
}
function footer(x,y){
 for(let [offset,name,symbol,color,url] of [[-71,'SUPPORT CREATOR','heart','#ff6577','https://ko-fi.com/foothillsarcade'],[68,'@FOOTHILLSARCADE','ig','#ff9cd4','https://www.instagram.com/foothillsarcade/']]){
  const narrow=W<300;
  if(narrow)offset=symbol==='ig'?60:-63;
  let w=name.length*(narrow?6:7)+(narrow?23:27);
  let on=hit(symbol==='ig'?'Instagram @foothillsarcade':'Support Creator',x+offset-w/2,y-11,w,22,null,url,true);
  box(x+offset-w/2,y-9,w,19,on?'#342c6b':'#14143bee',3);
  icon(symbol,x+offset-w/2+11,y,color);
  const left=x+offset-w/2+20;
  if(symbol==='ig'){
   stamp(['.wwww.','w....w','w.www.','w.w.w.','w.www.','w.....','.wwww.'],left,y-3,{w:ice});
  }
  text(name,left,y-3,on?gold:ice,1,'left',narrow?0:1)
 }
}
function paint(){
 hitList=[];const m=round(W/2),y=topY;
 blit(background,0,0);twinkle(W,H*.58,t);snowfall(W,H,t,W*H/1100);
 let w=portrait?Math.min(W-18,320):title.width,h=round(w/title.width*title.height);
 let ty=y+(portrait?9:0);
 blit(title,m-w/2,ty,w,h);
 for(let a of [-1,1]){
  let dx=portrait?w*.435:w*.51;
  sparkle(m+dx*a,ty+(a>0?h*.3:h*.8),round(3+1.4*sin(t*3+a)),gold);
  sparkle(m+dx*a-6*a,ty+h*.86,1,ice)
 }
 const cy=y+(portrait?55:73);
 punch('CHOOSE A GAME',m,cy-3,cream);
 for(let a of [-1,1]){
  rect(m+(a===1?58:-85),cy,27,1,'#a292d0');sparkle(m+53*a,cy,2,gold)
 }
 const cardY=y+(portrait?76:97);
 const start=pageIndex*2,solo=start+1>=games.length;
 for(let i=0;i<(solo?1:2);i++){
  cabinet(start+i,m+(portrait||solo?-104:i?10:-218),cardY+(portrait?(solo?89:178*i):0))
 }
 if(pageCount>1){
  for(let dir of [-1,1]){
   const x=m+dir*100;
   const on=hit(dir<0?'Previous games':'Next games',x-14,cy-13,28,26,()=>flipPage(dir));
   keycap(x-11,cy-10,22,19,on,false);punch(dir<0?'<':'>',x,cy-4)
  }
 }
 footer(m,cardY+(portrait?364:188));settings();controls()
}
function size(){
 portrait=innerWidth/innerHeight<1.04;
 resizeCanvas(portrait?263:496,portrait?487:330);
 topY=round((H-(portrait?444:292))/2);
 if(portrait)topY=Math.max(29,topY);
 background=layer(W,H,landscape);twinkles=[];paint()
}
games[0].poster=layer(picW,picH,roomPoster);
games[1].poster=layer(picW,picH,skyPoster);
window.addEventListener('resize',size);
window.addEventListener('keydown',e=>{
 if(pageCount>1&&(e.key==='PageUp'||e.key==='PageDown')){
  e.preventDefault();flipPage(e.key==='PageUp'?-1:1)
 }else menuKeys(e,true)
});
let lastFrame=0;
function loop(now){
 if(now-lastFrame>32){lastFrame=now;t=motion?now/1000:0;paint()}requestAnimationFrame(loop)
}
size();requestAnimationFrame(loop)
