"use strict";
// Shared palette, lettering and winter scenery adapted from Sack Dash.
let twinkles=[];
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
function present(x,y,w,h,c,r){
 rect(x,y,w,h,ink);rect(x+1,y+1,w-2,h-2,c);rect(x+1,y+3,w-2,1,'#39164d65');rect(x-1,y,w+2,3,ink);rect(x,y+1,w,2,c);rect(x+w/2-1,y+1,2,h-2,r);line(x+w/2-3,y-2,x+w/2,y,r,2);line(x+w/2+3,y-2,x+w/2,y,r,2)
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
function windowPane(x,y,w,h){
 box(x-3,y-3,w+6,h+7,'#26183b');rect(x-1,y-1,w+2,h+2,'#a25041');
 rect(x,y,w,h,'#ff9d3d');rect(x+1,y+3,w-2,h-4,'#ffd560');rect(x+2,y+h*.5,w-4,h*.45,'#fff19a');
 rect(x+w/2-1,y,2,h,'#9d4536');rect(x,y+h*.45,w,2,'#a33f35');
 rect(x-4,y+h+1,w+8,3,ink);rect(x-4,y+h,w+8,2,'#b3defd');glow(x+w/2,y+h/2,h*1.3,'#ff8a2550')
}
const logoLetters={
 S:['01111111','11111111','11100000','11100000','11111110','01111111','00000111','00000111','11111111','11111110'],
 A:['00111100','01111110','11100111','11100111','11100111','11111111','11111111','11100111','11100111','11100111'],
 C:['01111111','11111111','11100000','11100000','11100000','11100000','11100000','11100000','11111111','01111111'],
 K:['11100111','11100111','11101110','11111100','11111000','11111100','11101110','11100111','11100111','11100111'],
 D:['11111110','11111111','11100111','11100111','11100111','11100111','11100111','11100111','11111111','11111110'],
 H:['11100111','11100111','11100111','11100111','11111111','11111111','11100111','11100111','11100111','11100111']
};

const navy='#100e30', pale='#c8dcff', snowWhite='#f7feff';
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
const mod=(n,m)=>(n%m+m)%m;
function at(x,y,k,fn,face=1){
 ctx.save();ctx.translate(round(x),round(y));ctx.scale(k*face,k);fn();ctx.restore()
}
function clip(x,y,w,h,fn){
 ctx.save();ctx.beginPath();ctx.rect(round(x),round(y),w,h);ctx.clip();fn();ctx.restore()
}
function blit(img,x,y,w=img.width,h=img.height){ctx.drawImage(img,round(x),round(y),round(w),round(h))}
function resizeCanvas(minWidth,minHeight){
 const scale=Math.min(innerWidth/minWidth,innerHeight/minHeight);
 W=screenArt.width=round(innerWidth/scale);H=screenArt.height=round(innerHeight/scale);
 ctx.imageSmoothingEnabled=false;hover='';rendered=''
}
Object.assign(logoLetters,{
 F:['11111111','11111111','11100000','11100000','11111110','11111110','11100000','11100000','11100000','11100000'],
 O:['01111110','11111111','11100111','11100111','11100111','11100111','11100111','11100111','11111111','01111110'],
 T:['111111111','111111111','000111000','000111000','000111000','000111000','000111000','000111000','000111000','000111000'],
 I:Array(10).fill('111'),
 L:[...Array(8).fill('1110000'),'1111111','1111111'],
 R:['11111110','11111111','11100111','11100111','11111110','11111100','11101110','11100111','11100111','11100111'],
 E:['11111111','11111111','11100000','11100000','11111110','11111110','11100000','11100000','11111111','11111111'],
 G:['01111111','11111111','11100000','11100000','11101111','11101111','11100111','11100111','11111111','01111111'],
 U:[...Array(8).fill('11100111'),'11111111','01111110']
});
// Construct a stepped, bevelled pixel wordmark at its native resolution.
function wordmark(first,second,s,frost=true){
 const words=[first,second],cells=[],edges=[];
 let pen=2*s;
 words.forEach((word,n)=>{
  for(const letter of word){
   let rows=logoLetters[letter];edges.push([pen,rows[0].length*s]);
   rows.forEach((row,j)=>[...row].forEach((v,i)=>{
    if(v==='1')cells.push({x:pen+i*s,y:(4+j)*s,n,j,top:!j||rows[j-1][i]==='0',left:!i||row[i-1]==='0',base:j===9||rows[j+1][i]==='0'})
   }));pen+=s*(rows[0].length+1)
  }
  if(!n)pen+=3*s
 });
 return layer(pen+s,18*s,()=>{
  const lip=Math.max(1,round(s/2));
  for(const {x,y} of cells)rect(x-s,y-s,3*s,5*s,navy);
  for(const {x,y,n} of cells)rect(x,y+s,s,s*2,n?'#861837':'#9e4751');
  for(const {x,y} of cells)rect(x-lip,y-lip,s+2*lip,s*2+lip,'#30132f');
  for(const {x,y,n,j,top,left,base} of cells){
   const colors=n?['#ff9470','#ff7958','#ff6954','#ff5950','#ff5047','#f84146','#fc3740','#f32b41','#e82340','#d8163a']:['#ffffff','#fffffc','#fffce9','#fff8da','#fff5c8','#ffefb9','#ffe49e','#ffda86','#ffce69','#ffbc57'];
   rect(x,y,s,s,colors[j]);if(top)rect(x,y,s,lip,n?'#ffbb85':'#ffffff');
   if(left)rect(x,y,1,s,n?'#ff9a69':'#fffcec');
   if(base)rect(x,y+s-lip,s,lip,n?'#bf1641':'#e98f42')
  }
  if(frost)for(let i of [0,Math.floor(first.length*.64),first.length+1,edges.length-1]){
   const [x,w]=edges[i];if(w<s*6)continue;
   const y=3*s+1;
   box(x-1,y-1,w+2,s+3,navy);box(x+s,y-s,w-s*3,s*2,navy);
   box(x,y,w,s+1,'#b7ddff',1);box(x+s+1,y-s+1,w-s*3-2,s*2,snowWhite,1);box(x,y,w,s,snowWhite,1);
   rect(x+s,y+s,2,s,'#c9eaff');rect(x+w-2*s,y+s,1,s,'#c9eaff')
  }
 })
}
const symbols={
 sound:['....w.......','...ww...w...','..www.w..w..','wwwww..w..w.','wwwww..w..w.','wwwww..w..w.','wwwww..w..w.','..www.w..w..','...ww...w...','....w.......'],
 mute:['....w......','...ww......','..www......','wwwww.w...w','wwwww..w.w.','wwwww...w..','wwwww..w.w.','..www.w...w','...ww......','....w......'],
 full:['wwww..wwww','w........w','w........w','w........w','..........','..........','w........w','w........w','w........w','wwww..wwww'],
 pause:Array(9).fill('www..www'),play:['ww.....','www....','wwwww..','wwwwww.','wwwwwww','wwwwww.','wwwww..','www....','ww.....'],
 heart:['.www..www.','wwwwwwwwww','wwwwwwwwww','wwwwwwwwww','.wwwwwwww.','..wwwwww..','...wwww...','....ww....','.....w....'],
 person:['..www..','.wwwww.','.wwwww.','..www..','.......','.wwwww.','wwwwwww','wwwwwww','wwwwwww'],
 star:['.....w.....','....www....','....www....','wwwwwwwwwww','.wwwwwwwww.','..wwwwwww..','..wwwwwww..','..www.www..','.ww.....ww.'],
 ig:['.wwwwwwww.','ww......ww','w......w.w','w..wwww..w','w..w..w..w','w..w..w..w','w..wwww..w','w........w','ww......ww','.wwwwwwww.']
};
function icon(name,x,y,c=ice,s=1){
 const a=symbols[name];stamp(a,x-floor(a[0].length*s/2),y-floor(a.length*s/2),{w:c},s)
}
function punch(str,x,y,c=ice,s=1){text(str,x,y,c,s,'center',1,ink)}
function keycap(x,y,w,h,selected,hot=true){
 const shades=hot?['#9f412f','#ed8531',selected?'#ffe47d':'#ffca42','#fff494']:['#261957','#48409c',selected?'#8274e9':'#5956bd','#969aff'];
 box(x-2,y-2,w+4,h+6,navy,4);box(x,y,w,h+2,shades[0],3);box(x,y,w,h-1,shades[1],3);box(x+1,y,w-2,h-4,shades[2],3);
 rect(x+3,y,w-6,2,shades[3]);rect(x+1,y+2,2,h-8,shades[3]);rect(x+4,y+3,5,1,shades[3]);
 if(selected){rect(x+4,y-1,w-8,2,'#fff');rect(x-1,y+4,2,h-9,'#fff')}
}
const nav=document.querySelector('nav');
let hitList=[],rendered='',hover='',focus='',keyMode=false;
function hit(label,x,y,w,h,action,href,external=false){
 hitList.push({label,x:round(x),y:round(y),w:round(w),h:round(h),action,href,external});return (keyMode?focus:hover)===label
}
function controls(){
 const hash=hitList.map(a=>[a.label,a.x,a.y,a.w,a.h].join('|')).join('/');
 if(rendered===hash)return;
 const old=focus;rendered=hash;
 nav.replaceChildren();hover='';focus='';
 for(const a of hitList){
  const el=document.createElement(a.href?'a':'button');el.textContent=a.label;el.setAttribute('aria-label',a.label);
  if(a.href)el.href=a.href;
  if(a.external){el.target='_blank';el.rel='noopener noreferrer'}
  el.style.cssText='left:'+100*a.x/W+'%;top:'+100*a.y/H+'%;width:'+100*a.w/W+'%;height:'+100*a.h/H+'%';
  el.onmouseenter=()=>{hover=a.label;keyMode=false};el.onmouseleave=()=>hover='';
  el.onfocus=()=>focus=a.label;el.onblur=()=>focus='';
  el.onclick=()=>{if(a.action)a.action();else chime([550,880]);paint()};
  nav.appendChild(el);
  if(keyMode&&old===a.label)el.focus()
 }
}
function menuKeys(e,horizontal=false){
 if(e.key==='Tab'){keyMode=true;return}
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
 const idx=hitList.findIndex(a=>a.label===focus);
 if(e.key.startsWith('Arrow')){
  keyMode=true;e.preventDefault();
  let dir=['ArrowRight','ArrowDown'].includes(e.key)?1:-1;
  let len=horizontal&&['ArrowLeft','ArrowRight'].includes(e.key)?2:hitList.length;
  nav.children[idx<0?(dir>0?0:len-1):mod(idx+dir,len)]?.focus()
 }else if((e.code==='Space'||e.key==='Enter')&&hitList.length){
  e.preventDefault();nav.children[Math.max(0,idx)]?.click()
 }
}
function readKey(k,d){try{return localStorage.getItem(k)??d}catch{return d}}
function saveKey(k,v){try{localStorage.setItem(k,v)}catch{}}
let soundOn=readKey('foothillsSound','on')!=='off',audio;
function chime(notes,duration=.084,gain=.058){
 if(!soundOn)return;
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();
  notes.forEach((n,i)=>{
   const osc=audio.createOscillator(),amp=audio.createGain(),a=audio.currentTime+i*duration;
   osc.type='triangle';osc.frequency.setValueAtTime(n,a);amp.gain.setValueAtTime(gain,a);
   amp.gain.exponentialRampToValueAtTime(.0001,a+duration*3.2);osc.connect(amp);amp.connect(audio.destination);
   osc.start(a);osc.stop(a+duration*3.4)
  })
 }catch{}
}
function smallControl(label,name,cx,cy,fn,href){
 let w=name?22:64;
 const on=hit(label,cx-w/2-1,cy-12,w+2,24,fn,href);
 box(cx-w/2-1,cy-11,w+2,24,navy,3);box(cx-w/2,cy-10,w,21,on?cream:'#6769ae',3);
 box(cx-w/2+1,cy-9,w-2,19,on?'#554b96':'#201e50',3);
 if(name)icon(name,cx,cy,ice);else punch('< ARCADE',cx,cy-3,cream)
}
function audioButton(cx,cy){
 smallControl(soundOn?'Mute sound':'Enable sound',soundOn?'sound':'mute',cx,cy,()=>{
  soundOn=!soundOn;saveKey('foothillsSound',soundOn?'on':'off');chime([659,880])
 })
}
function settings(){
 const full=document.fullscreenEnabled;
 audioButton(W-(full?49:21),21);
 if(full)smallControl('Toggle fullscreen','full',W-21,21,async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}
 })
}
