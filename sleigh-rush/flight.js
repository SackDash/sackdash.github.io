"use strict";
const heading=wordmark('SLEIGH','RUSH',4);
const statusLine=document.getElementById('status');
const held=new Set(),step=1/100,spacing=132,tolerance=36,flightTime=90;
const bestKey='sleighRushBest1';
let best=Number(readKey(bestKey,'0'))||0,mode='title',game=null,stick=null;
let backdrop,mountains,district,houses=[],spruces=[],topEdge=59,lowEdge,street,compact;
let useTouch=window.matchMedia('(any-pointer: coarse)').matches;
let frozenTime=0,prev=0,carry=0;
const fineMotion=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const randomBetween=(lo,hi)=>lo+(hi-lo)*Math.random();
const altitude=f=>topEdge+(lowEdge-topEdge)*f;
function shapeHouse(i){
 let mix=mod(17*i+floor(i/3)*13,101);
 return {x:spacing*i+mod(mix*5,25)-12,y:street+mod(mix*7,15),style:mod(mix,10),pine:mod(i,4)}
}
function refresh(){
 const oldHeight=lowEdge-topEdge;
 resizeCanvas(310,290);compact=H>W*1.14;
 street=H-(compact?126:71);lowEdge=street-17;
 if(game&&oldHeight){
  game.y=altitude((game.y-topEdge)/oldHeight);
  for(const gift of game.packages){
   gift.y=altitude((gift.y-topEdge)/oldHeight);
   gift.goal=shapeHouse(game.target)
  }
  game.bits=[];game.popups=[];
  game.scroll=game.x-W/2+game.dir*Math.min(36,W*.09);
 }
 stick=null;seed=537;
 backdrop=layer(W,H,()=>{
  firmament(W,street+50,round(W*.796),round(66+(street-170)*.13),clamp(round(W*.047),16,27),true);
  rect(0,street+49,W,H,'#9fbeff')
 });
 mountains=layer(920,H,()=>{
  ridge(920,street+35,round(Math.min(148,street*.52)));
  trees(920,street+39,.96)
 });
 district=layer(730,95,()=>{
  trees(730,63,1.1);distantTown(730,63);
  rect(0,63,730,32,'#889ade');rect(0,69,730,26,'#cadfff')
 });
 if(!houses.length){
  for(let i=0;i<10;i++)houses.push(layer(110,80,()=>cottage(55,1,i)));
  for(let i=0;i<4;i++)spruces.push(layer(72,118,()=>{
   if(i===1)decorated(36,107,86);
   else fir(36,110,[78,90,104,65][i],['#0b193e','#183764','#3f689f','#92c5ef'],1)
  }))
 }
 twinkles=[];paint()
}
function tile(img,scroll,y){
 for(let x=-mod(round(scroll),img.width);x<W;x+=img.width)blit(img,x,y)
}
function scene(cam,clock){
 blit(backdrop,0,0);
 twinkle(W,street*.72,clock);
 tile(mountains,cam*.15,0);tile(district,cam*.36,street-5);
 rect(0,street+56,W,H-street-56,'#698ed5');
 rect(0,street+62,W,H-street-62,'#daedff');
 let from=floor(cam/spacing)-1,to=from+Math.ceil(W/spacing)+3;
 for(let i=from;i<=to;i++){
  let {x,y,pine}=shapeHouse(i);
  blit(spruces[pine],x-cam+spacing/2-36,y-53)
 }
 for(let i=from;i<=to;i++){
  let {x,y,style}=shapeHouse(i);x-=cam;
  for(let j=0;j<4;j++){
   let p=mod(clock*.23+j*.25+i*.4,1);
   oval(x-12*p+sin(p*7)*3,y-p*37,3+p*5,3+p*4,'#eff3ff34')
  }
  blit(houses[style],x-55,y-1)
 }
 for(let i=0;i<3;i++){
  for(let x=-mod(round(cam*1.12)+47*i,40)-10;x<W+40;x+=40){
   let y=street+81+i*17+sin((x+cam*1.12)*.05)*4;
   oval(x,y+10,34,20,['#c2e0ff','#90bbf8','#5a84ce'][i])
  }
 }
 if(compact){
  rect(0,street+113,W,H,'#5374b9');
  for(let x=-mod(cam*1.25,43);x<W+52;x+=43){
   oval(x,street+130+sin((x+cam*1.25)*.072)*4,39,15,'#3257a0')
  }
 }
 snowfall(W,H,clock,W*H/1450,cam*.37)
}
// Each stream has its own horizontal speed and altitude pattern. Streams
// repeat well outside the viewport so turns never pop hazards into view.
function stream(type,first,speed,period,center,swing,rate,phase=randomBetween(0,6)){
 return {type,first,speed,period,center,swing,rate,phase}
}
function traffic(fn){
 const g=game;
 for(let lane of g.lanes){
  let {type,first,speed,period,center,swing,rate,phase}=lane;
  if(lane.tallOnly&&lowEdge-topEdge<245)continue;
  let x=first+speed*g.elapsed,lo=floor((g.scroll-x-40)/period),hi=Math.ceil((g.scroll+W+40-x)/period);
  for(let j=lo;j<=hi;j++){
   let dx=x+j*period;if(dx<g.scroll-38||dx>g.scroll+W+38)continue;
   let angle=phase+j*2.22+rate*g.elapsed;
   fn(type,dx,altitude(clamp(center+sin(angle)*swing,-.016,1.02))-5,speed<0?-1:1,angle)
  }
 }
}
function plane(x,y,dir,clock){
 at(x,y,1,()=>{
  let p={k:navy,w:'#fff9d8',b:'#aac7e8',t:'#5675b0',r:'#ea3745',g:gold,h:'#7cf6ff'};
  stamp([
   'kkk........kkkkk...............',
   'krkk.......krrrkk..............',
   'krrkk.......krrwkk.............',
   'krrrkk.......kwwwkk............',
   'kwwwwkkkkkkkkkwwwwkkkkkkk......',
   '.kbwwwwwwwwwwwwwwwwwwwwwkk.....',
   '..kbwwwwwwwwwwwwwwwwkkkhhkk....',
   '...kbbwhhwhhwhhwhhwwkkkhhhkk...',
   '....kbbbbbbbbbbbbbbbbbbbbbbkk..',
   '...kkrrrrrrrrrrrrrrrrrrrrrrrkk.',
   '..kkttbbbbbbbbbbbbbbbbbbbbbkk..',
   '..kkkkkkkkkkkwwwwwwkkkkkkkkk...',
   '..........kkwwwwwkk............',
   '.........kkwwwwkk..............',
   '........kkrrrkk................',
   '........kkkkkk.................'
  ],-15,-8,p);
  rect(-17,-1,8,2,navy);rect(-16,-1,6,1,candy);
  if(sin(clock*9)>0){glow(-14,-8,7,'#ff6a48aa');rect(-15,-9,2,2,gold)}
  for(let i=0;i<3;i++)rect(-22-mod(clock*52+i*14,44),i*3-2,7,1,'#f3fcff99')
 },dir)
}
function satellite(x,y,clock){
 at(x,y,1,()=>{
  rect(-14,-2,28,4,navy);rect(-14,-1,28,2,'#de94cc');
  for(let u of [-18,7]){
   rect(u,-7,12,14,navy);rect(u+1,-6,10,12,'#a7cdff');rect(u+2,-5,8,10,'#2f4e9e');
   rect(u+5,-5,1,10,'#68cfff');rect(u+2,-2,8,1,'#6bcfff');rect(u+2,2,8,1,'#6bcfff')
  }
  box(-6,-9,13,18,navy);rect(-5,-7,11,14,'#c0772a');rect(-4,-7,8,12,gold);
  rect(-5,-4,11,3,'#7c609a');rect(-4,-4,8,2,cream);
  oval(0,2,3,3,ink);oval(0,2,2,2,'#8ab5ff');rect(-1,1,2,1,ice);
  rect(-1,-15,3,7,navy);oval(0,-14,2,2,candy);
  if(sin(clock*7)>0)glow(0,-14,8,'#fc6064bb')
 })
}
function balloon(x,y,clock){
 at(x,y,1,()=>{
  for(let a of [-1,1])line(a*7,4,a*4,14,navy,2);
  oval(0,-6,14,16,navy);oval(0,-6,13,15,'#b02955');oval(0,-7,12,14,'#fa495c');
  oval(0,-6,9,15,'#ff953b');oval(0,-7,8,14,'#ffef89');oval(0,-6,4,15,'#d52157');oval(0,-8,3,12,'#ff4654');
  rect(-11,0,23,3,'#aa2250');rect(-10,0,21,1,cream);
  rect(-9,-15,2,5,'#fffcb0');rect(-8,-16,2,2,cream);
  box(-5,6,11,4,navy);rect(-4,7,9,1,gold);box(-5,13,11,8,navy);rect(-4,14,9,5,'#ae5837');rect(-4,14,9,2,'#ffb04c');
  glow(0,11,6,'#ffb62797');rect(0,10,2,2+round(sin(clock*15)),cream)
 })
}
function goose(x,y,dir,clock){
 at(x,y,1,()=>{
  let a=round(sin(clock*10)*7);
  line(-9,-2,-4,0,navy,3);oval(-1,0,7,4,navy);oval(-1,0,6,3,'#d1d7f3');rect(-4,1,8,2,cream);
  line(2,0,7,-6,ink,4);line(4,0,8,-5,ice,2);oval(9,-5,4,4,navy);
  rect(7,-6,2,3,cream);rect(10,-7,1,1,ice);rect(12,-5,4,2,'#ffb441');
  line(-1,0,-7,a,navy,4);line(-7,a,-11,a-1,navy,3);line(0,1,-6,a+1,'#67649a',2);
  rect(-8,a,3,1,'#bebae5')
 },dir)
}
const bounds={balloon:[13,19],plane:[15,6],satellite:[17,7],birds:[12,5]};
function obstacle(type,x,y,dir,clock){
 x=round(x);y=round(y);
 if(type==='plane')plane(x,y,dir,clock);
 if(type==='satellite')satellite(x,y,clock);
 if(type==='balloon')balloon(x,y,clock);
 if(type==='birds')goose(x,y,dir,clock)
}
function announce(str){statusLine.textContent=str}
function setMode(next){
 mode=next;if(next!=='code'){codeInput.hidden=true;codeInput.blur()}held.clear();stick=null;carry=0;rendered='';focus='';hover='';
 if(mode!=='fly')announce({title:'Sleigh Rush',help:'How to play',pause:'Paused',end:'Flight over. '+game?.score+' gifts delivered.'}[mode]||'')
}
function begin(){
 let face=duelRoom?(duelRoom.seat===0?1:-1):(Math.random()<.5?-1:1);
 game={x:0,y:altitude(.49),vx:0,vy:0,dir:face,scroll:-W/2+face*Math.min(36,W*.09),elapsed:0,
  active:!!duelRoom,hp:3,immune:0,score:0,oldBest:best,target:face*(duelRoom?1:(Math.random()<.5?1:2)),
  time:duelRoom?45:flightTime,packages:[],bits:[],popups:[],cooldown:0,blink:0,combo:0,runBest:0,
  lanes:[
   stream('satellite',-157*face,34*face,680,.03,.065,.82),
   stream('plane',365*face,-74*face,750,.269,.105,1),
   stream('balloon',465*face,12*face,765,.686,.23,.92),
   stream('birds',202*face,-43*face,625,.88,.13,1.74),
   {...stream('birds',-243*face,48*face,610,.42,.1,1.4),tallOnly:true},
   {...stream('balloon',293*face,-10*face,700,.935,.092,1.24),tallOnly:true}
  ]};
 if(duelRoom){setMode('countdown');announce('Get ready for 45 seconds. Three hits lock your score.');return}
 setMode('fly');announce('Follow the gold arrow. Fly with arrows or a drag, then drop a present.');chime([392,523,659,784])
}
function pause(){
 if(duelRoom){held.clear();stick=null;return}
 if(mode==='fly'){frozenTime=t;setMode('pause')}
 else if(mode==='pause'){setMode('fly');chime([660,880])}
}
function finish(){
 if(duelRoom){lockFlight();return}
 frozenTime=t;setMode('end');chime(game.hp?[523,659,784,1046]:[392,330,262,196],.145)
}
function closeEnough(){return Math.abs(game.x-shapeHouse(game.target).x)<=tolerance}
function burst(x,y,hue,n){
 for(let i=0;i<n;i++){
  const a=randomBetween(0,TAU),v=randomBetween(19,80);
  game.bits.push({x,y,vx:cos(a)*v,vy:sin(a)*v-25,color:i%2?hue:cream,life:randomBetween(.24,.62)})
 }
}
function pop(x,y,msg,color){game.popups.push({x,y,msg,color,life:.95})}
function delivery(hit){
 const g=game;g.score++;g.combo++;g.runBest=Math.max(g.runBest,g.combo);
 if(!duelRoom&&g.score>best){best=g.score;saveKey(bestKey,best)}
 let reward=!duelRoom&&g.score%5===0&&g.hp<3;
 if(reward)g.hp++;
 pop(hit.x,hit.y-25,reward?'+1 HEART':'+1 GIFT',reward?'#ff9aa4':gold);
 burst(hit.x,hit.y-8,gold,32);chime(reward?[523,659,784,1046,1318]:[659,880,1109]);
 // Pick a different roof in either direction, usually continuing along the street.
 const sign=g.dir*(Math.random()>.32?1:-1);
 g.target+=sign*(duelRoom?routeLength(g.score):floor(randomBetween(2,Math.min(6,4+g.score/6))));
 if(duelRoom)requestSync();
 if(g.score===5||g.score===10){
  const bird=g.score===5;g.lanes.push(stream(bird?'birds':'plane',g.x+sign*(W*.6+80),sign*(bird?-54:-83),bird?730:890,bird?.55:.79,.19,1.48))
 }
 announce(g.score+' delivered. Next house to the '+(g.x<shapeHouse(g.target).x?'right':'left'))
}
function drop(auto=false){
 if(mode!=='fly'||(duelRoom&&(duelRoom.confirm||performance.now()>=duelRoom.deadline)))return;
 const g=game;
 if(g.cooldown>0||g.packages.length)return;
 let goal=shapeHouse(g.target),good=closeEnough();
 if(auto&&!good)return;
 g.active=true;
 g.packages.push({x:g.x,y:g.y+11,goal,good,age:0,duration:clamp(Math.sqrt(Math.max(1,goal.y-g.y)/950),.17,.51)});
 g.cooldown=.27;chime([587,440],.06)
}
function damage(type){
 const g=game;g.hp--;g.immune=2.2;g.blink=.18;g.vx*=-.25;g.combo=0;
 burst(g.x,g.y,candy,16);pop(g.x,g.y-28,'OUCH!','#ff9a9f');
 chime([233,174,117],.11);
 announce('Hit '+type+'. '+g.hp+(g.hp===1?' heart remaining.':' hearts remaining.'));
 if(!g.hp)finish();else if(duelRoom)requestSync()
}
function tick(dt){
 const g=game;if(mode!=='fly')return;
 let x=Number(held.has('KeyD')||held.has('ArrowRight'))-Number(held.has('KeyA')||held.has('ArrowLeft'));
 let y=Number(held.has('KeyS')||held.has('ArrowDown'))-Number(held.has('KeyW')||held.has('ArrowUp'));
 if(stick){x=stick.dx;y=stick.dy}
 if(x||y)g.active=true;
 if(!g.active)return;
 g.elapsed+=dt;if(!duelRoom)g.time=Math.max(0,flightTime-g.elapsed);g.immune=Math.max(0,g.immune-dt);g.blink=Math.max(0,g.blink-dt);g.cooldown=Math.max(0,g.cooldown-dt);
 if(g.time<=0){
  const lastGift=g.packages.find(p=>p.good);
  if(lastGift)delivery(lastGift.goal);
  g.packages=[];finish();return
 }
 const maxV=duelRoom?160:Math.min(167,W*.42);
 g.vx+=(x*maxV-g.vx)*dt*(x?9:14);
 g.vy+=(y*clamp((lowEdge-topEdge)*.98,123,250)-g.vy)*dt*(y?10:15);
 if(Math.abs(g.vx)>8)g.dir=Math.sign(g.vx);
 g.x+=g.vx*dt;g.y=clamp(g.y+g.vy*dt,topEdge,lowEdge);
 let aim=g.x-W/2+g.dir*Math.min(36,W*.09)+g.vx*.14;
 g.scroll+=(aim-g.scroll)*dt*6;
 if(g.y>=lowEdge-9&&closeEnough())drop(true);
 if(!g.immune)traffic((kind,ox,oy)=>{
  if(g.immune)return;
  const [rx,ry]=bounds[kind];
  const dx=(ox-g.x)*g.dir,dy=oy-g.y;
  if((Math.abs(dx+4)<rx+16&&Math.abs(dy+4)<ry+12)||
     (Math.abs(dx-35)<rx+10&&Math.abs(dy+5)<ry+6))damage(kind)
 });
 if(mode!=='fly')return;
 for(const p of g.packages){
  p.age+=dt;
  if(p.age>=p.duration){
   if(p.good)delivery(p.goal);
   else{pop(p.x,p.goal.y-20,'MISS',ice);burst(p.x,p.goal.y,ice,9);g.combo=0;chime([294,220])}
  }
 }
 g.packages=g.packages.filter(p=>p.age<p.duration);
 for(const p of g.bits){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=95*dt}
 for(const p of g.popups){p.life-=dt;p.y-=dt*22}
 g.bits=g.bits.filter(b=>b.life>0);g.popups=g.popups.filter(b=>b.life>0)
}

function badge(x,y,w,h,frame='#7671b6'){
 box(x-1,y-1,w+2,h+3,navy,4);box(x,y,w,h,frame,3);box(x+1,y+1,w-2,h-2,'#191841',3)
}
function arrow(x,y,dir,c=gold){
 at(x,y,1,()=>stamp(['...k......','...kyk....','...kyyk...','kkkkwyyk..','kyyywwyyk.','kyyywwyyyk','kyyywwyyk.','kkkkwyyk..','...kyyk...','...kyk....','...k......'],-5,-5,{k:navy,y:c,w:cream}),dir)
}
function waypoint(){
 const g=game,goal=shapeHouse(g.target),x=round(goal.x-g.scroll),y=goal.y;
 const ready=closeEnough(),tint=ready?mint:gold;
 if(x>-tolerance&&x<W+tolerance){
  let grad=ctx.createLinearGradient(0,topEdge-16,0,y);
  grad.addColorStop(0,tint+'03');grad.addColorStop(.78,tint+'30');grad.addColorStop(1,tint+'64');
  rect(x-tolerance,topEdge-16,tolerance*2,y-topEdge+16,grad);
  for(let i=-1;i<2;i+=2){
   for(let b=0;b<(y-topEdge)/21;b++){
    const yPos=y-mod(b*21+t*27,y-topEdge);
    rect(x+tolerance*i,yPos,1,6,tint+'cf')
   }
  }
  glow(x,y,46,tint+'bc');box(x-12,y-3,24,8,navy);rect(x-11,y-2,22,5,tint);rect(x-9,y-1,18,2,ink);
  let dy=y-22+sin(t*6)*3;
  if(!ready){
   for(let j=0;j<2;j++){
    const chevron=['yy.......yy','yyy.....yyy','.yyy...yyy.','..yyy.yyy..','...yyyyy...','....yyy....','.....y.....'];
    for(let a of [-1,1])stamp(chevron,x-10+a,dy-4+j*7,{y:navy},2);
    stamp(chevron,x-10,dy-5+j*7,{y:j?tint:cream},2)
   }
  }
  for(let i=0;i<5;i++){
   let p=mod(i*.21+t*.5,1);sparkle(x+sin(i*17)*17,y-4-p*46,1+round(p),tint)
  }
  badge(x-23,y+24,46,16,tint);
  text(ready?'HERE!':'TARGET',x,y+29,tint,1,'center',1)
 }
 if(ready&&!g.packages.length){
  let sy=g.y-42,sx=g.x-g.scroll;
  for(let i=0;i<5;i++)rect(sx-1,g.y+13+i*(y-g.y-14)/5,2,2,cream);
  if(sy<34)sy=g.y+18;
  let prompt=useTouch?'TAP GIFT!':'SPACE!';
  let w=prompt.length*7+11;box(sx-w/2-2,sy-2,w+4,19,navy,3);box(sx-w/2,sy,w,15,mint);
  text(prompt,sx,sy+4,ink,1,'center',1)
 }else if(!ready){
  const dir=goal.x>g.x?1:-1;
  let outside=x<28||x>W-28,ax=outside?(dir===1?W-38:38):x;
  let ay=outside?round(altitude(.44)):goal.y-48;
  if(outside){
   badge(ax-33,ay-10,66,20,'#ffc03a');
   punch(Math.ceil(Math.abs(goal.x-g.x)/3)+' M',ax-7*dir,ay-3,gold);
   arrow(ax+dir*(21+round(sin(t*8))),ay,dir)
  }else if(!g.active||Math.abs(goal.x-g.x)>95){
   glow(ax,ay-7,14,'#ffb73a85');icon('star',ax,ay-6,ink,2);icon('star',ax,ay-8,gold,2)
  }
 }
}
function effects(){
 const g=game;
 for(let p of g.packages){
  let v=p.age/p.duration,x=p.x+(p.good?p.goal.x-p.x:0)*v-g.scroll,y=p.y+(p.goal.y-p.y)*v*v;
  glow(x,y,14,'#ffca548e');present(x-6,y-5,12,10,'#fb355b',gold)
 }
 for(let b of g.bits){
  if(b.life>.32)sparkle(b.x-g.scroll,b.y,2,b.color);else rect(b.x-g.scroll,b.y,2,2,b.color)
 }
 for(let b of g.popups){
  const x=b.x-g.scroll,w=b.msg.length*7+8;
  box(x-w/2,b.y-4,w,15,'#18113bda');punch(b.msg,x,b.y,b.color)
 }
}
function trail(x,y,dir,s,clock){
 for(let i=0;i<18;i++){
  const p=mod(clock*1.12+i*.37,1),px=x-dir*s*(21+p*40),py=y+s*(9+sin(i*29+clock*5)*p*6);
  if(i%4===0)sparkle(px,py,round(s*(1-p)+1),gold);
  else rect(px,py,s,s,i%2?cream:gold)
 }
}
function clockString(){
 let v=Math.ceil(game.time);return floor(v/60)+':'+String(v%60).padStart(2,'0')
}
function hud(){
 const g=game,m=round(W/2);
 badge(8,8,65,24);
 for(let i=0;i<3;i++){
  let x=23+i*18;icon('heart',x,20,i<g.hp?'#ff4258':'#494979',1.5);
  if(i<g.hp)rect(x-5,16,3,2,'#ffa78b')
 }
 badge(m-67,7,134,26);present(m-57,15,13,12,'#f23354',gold);
 text(String(g.score).padStart(2,'0'),m-35,13,cream,2,'left',1);
 rect(m-2,11,1,18,'#595382');
 text(clockString(),m+32,13,g.time<11?'#ff6b73':gold,2,'center',1);
 if(mode!=='fly'||duelRoom?.confirm)return;
 audioButton(W-48,20);
 if(duelRoom)raceHud();else smallControl('Pause','pause',W-20,20,pause);
 if(!g.active){
  const instruction=useTouch?'DRAG TO FLY':'WASD OR ARROWS TO FLY';
  const w=instruction.length*7+16,y=compact?street+62:46;
  badge(m-w/2,y-5,w,19,gold);punch(instruction,m,y,cream)
 }
 if(useTouch){
  const jx=stick?.x??43,jy=stick?.y??H-43;
  ctx.save();ctx.globalAlpha=stick?.91:.64;
  oval(jx,jy,29,29,ink);oval(jx,jy,27,27,pale);oval(jx,jy,26,26,'#272452');
  arrow(jx-19,jy,-1,ice);arrow(jx+19,jy,1,ice);
  text('+',jx,jy-22);text('+',jx,jy+16);
  let dx=jx+(stick?.dx??0)*14,dy=jy+(stick?.dy??0)*14;
  oval(dx,dy,13,13,navy);oval(dx,dy,11,11,'#796be1');oval(dx,dy-2,10,9,'#b8b3ff');ctx.restore()
 }
 const bx=W-40,by=H-40,ready=closeEnough();
 let hot=hit('Drop present',bx-30,by-30,60,60,()=>drop());
 oval(bx,by+1,28,28,navy);oval(bx,by,26,26,ready?mint:hot?cream:'#9389eb');oval(bx,by,24,24,ready?'#235553':'#2e2962');
 if(ready){glow(bx,by,28,'#6bf8c67a');sparkle(bx+17,by-16,3,ice)}
 present(bx-10,by-12,21,17,'#fc4552',gold);text(useTouch?'DROP':'SPACE',bx,by+8,ready?mint:cream,1,'center',1)
}
function fly(){
 const g=game;scene(g.scroll,t);
 waypoint();
 traffic((kind,x,y,dir,angle)=>obstacle(kind,x-g.scroll,y,dir,t+angle));
 let sx=g.x-g.scroll,sy=g.y+sin(t*4)*1.25;
 if(g.immune){glow(sx,sy,39,'#79faff96');ctx.globalAlpha=sin(t*28)>0?.64:1}
 trail(sx,sy,g.dir,1,t);sleigh(sx,sy,1,g.dir);ctx.globalAlpha=1;
 effects();
 if(g.blink&&fineMotion)rect(0,0,W,H,'#ff384633');
 hud()
}
function menuButton(label,y,action,primary=true,big=true){
 let x=round(W/2),w=202,h=big?30:25;
 let on=hit(label,x-w/2,y,w,h+4,action);
 if(on)y--;
 keycap(x-w/2,y,w,h,on,primary);
 let c=primary?'#441d31':ice;
 text(label,x,y+round((h-(big?14:7))/2)-2,c,big?2:1,'center',1,primary?null:'#352b7c')
}
function homeButton(){
 smallControl('Back to arcade',null,42,21,null,'../')
}
function titleScreen(){
 const m=round(W/2),base=round((H-(compact?332:290))/2);
 const cam=round(t*23);scene(cam,t);
 let w=Math.min(W-42,compact?365:332),h=round(w/heading.width*heading.height);
 let y=base+(compact?20:W>490?17:26);
 blit(heading,m-w/2,y,w,h);
 const heroY=round(base+(compact?154:140)+3*sin(t*2.7));
 const s=compact&&W>=400?3:2;
 trail(m-14*s,heroY,1,s,t);sleigh(m-14*s,heroY,s,1);
 if(W>425&&!compact){
  balloon(m-174,heroY-22+sin(t*2.5)*4,t);
  plane(m+174,heroY-26,-1,t);
  goose(m+153,heroY+9,-1,t)
 }
 if(compact&&H>485){
  balloon(m-103,base-22+sin(t*2.5)*5,t);
  plane(m+60,base-34+sin(t*1.2)*3,1,t);
  goose(m+112,heroY+15,1,t);
  satellite(m-113,heroY-37+sin(t)*4,t)
 }
 let y0=base+(compact?218:181);
 menuButton('SOLO FLIGHT',y0,begin);
 menuButton('MULTIPLAYER',y0+38,multiMenu,false);
 const yb=y0+84;
 badge(m-105,yb-6,105,19);icon('star',m-94,yb+3,gold);
 punch('BEST '+String(best).padStart(2,'0'),m-50,yb,cream);
 const on=hit('HOW TO PLAY',m+4,yb-9,102,25,()=>{setMode('help');chime([659])});
 badge(m+6,yb-6,98,19,on?gold:'#7671b6');punch('HOW TO PLAY',m+55,yb,on?gold:ice);
 homeButton();settings()
}
function panel(title,h){
 rect(0,0,W,H,'#0a082caa');
 const x=round(W/2),y=round((H-h)/2);
 box(x-146,y-3,292,h+7,navy,5);box(x-144,y-1,288,h+2,'#817bd1',4);
 box(x-142,y+1,284,h-2,'#201e50',3);rect(x-140,y+2,280,1,'#56549e');
 text(title,x,y+15,gold,2,'center',1,'#70313d');
 return y
}
function help(){
 const x=round(W/2),y=panel('HOW TO PLAY',259);
 punch('DROP AS MANY GIFTS AS YOU CAN IN 90S.',x,y+40,cream);
 const lines=[
  useTouch?'DRAG TO FLY. FOLLOW THE GOLD ARROW.':'FLY WITH WASD OR THE ARROW KEYS.',
  useTouch?'TAP THE GIFT WHEN THE BEAM TURNS GREEN.':'FOLLOW THE ARROW. PRESS SPACE IN THE',
  useTouch?'OR FLY LOW OVER THE MARKED CHIMNEY.':'GREEN BEAM OR SKIM THE MARKED CHIMNEY.',
 ];
 lines.forEach((v,i)=>text(v,x,y+58+i*14,ice));
 for(let [name,offset] of [['plane',-97],['satellite',-35],['balloon',32],['birds',94]])obstacle(name,x+offset,y+126,1,t);
 text('DODGE ALL FOUR. EACH HIT COSTS A HEART.',x,y+157,cream);text('EVERY 5 GIFTS RESTORES ONE HEART.',x,y+170,mint);
 menuButton('START FLIGHT',y+190,begin);
 const on=hit('Back to menu',x-60,y+229,120,25,()=>setMode('title'));punch('< BACK',x,y+236,on?gold:ice)
}
function paused(){
 const x=round(W/2),y=panel('PAUSED',192);
 text(useTouch?'DRAG TO FLY. TAP THE GIFT TO DROP.':'WASD OR ARROWS TO FLY. SPACE TO DROP.',x,y+46,ice);
 text('SKIM A MARKED CHIMNEY TO AUTO-DROP.',x,y+60,cream);
 menuButton('RESUME',y+83,pause);
 menuButton('RESTART',y+123,begin,false,false);
 const on=hit('Return to menu',x-70,y+158,140,26,()=>setMode('title'));punch('MAIN MENU',x,y+167,on?gold:ice)
}
function results(){
 const x=round(W/2),g=game,y=panel(g.hp?'TIME IS UP!':'OUT OF HEARTS',222);
 text(g.score+' '+(g.score===1?'GIFT':'GIFTS')+' DELIVERED',x,y+48,ice,2,'center',1);
 punch(g.score>g.oldBest?'NEW BEST!':'BEST '+best+' GIFTS',x,y+78,gold);
 text('LONGEST STREAK  '+g.runBest,x,y+96,mint);
 menuButton('FLY AGAIN',y+117,begin);menuButton('MAIN MENU',y+157,()=>setMode('title'),false,false);
 let on=hit('Choose another game',x-80,y+192,160,23,null,'../');punch('< ARCADE',x,y+198,on?gold:cream)
}
function paint(){
 hitList=[];
 if(['multi','code','lobby','countdown','locked','duelEnd'].includes(mode)){
  multiScreen()
 }else if(mode==='title'||mode==='help'){
  if(mode==='help'){scene(round(t*23),t);help()}else titleScreen()
 }else{
  fly();if(duelRoom?.confirm)quitPanel();else if(mode==='pause')paused();if(mode==='end')results()
 }
 controls()
}
function keyDown(e){
 if(e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.target===codeInput&&e.key!=='Escape'){if(e.key==='Enter'){e.preventDefault();connectDuel('join')}return}
 if(e.key==='Escape'&&(duelRoom||mode==='multi'||mode==='code')){
  if(!e.repeat)multiBack();paint();return
 }
 if(duelRoom?.confirm){menuKeys(e);return}
 if(e.key==='Escape'||e.code==='KeyP'){
  if(e.repeat)return;
  if(mode==='fly'||mode==='pause')pause();else if(mode==='help'||mode==='end')setMode('title');
  paint();return
 }
 if(mode!=='fly'){menuKeys(e);return}
 if(e.key==='Tab'){keyMode=true;return}
 if(e.code==='Enter'&&focus)return;
 if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)drop();return}
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD'].includes(e.code)){
  e.preventDefault();held.add(e.code)
 }
}
function touchPoint(e){return {x:e.clientX*W/innerWidth,y:e.clientY*H/innerHeight}}
screenArt.addEventListener('pointerdown',e=>{
 if(mode!=='fly'||stick||duelRoom?.confirm)return;
 useTouch=true;
 let p=touchPoint(e);
 const fixed=Math.hypot(p.x-43,p.y-(H-43))<34;
 stick={x:fixed?43:p.x,y:fixed?H-43:p.y,id:e.pointerId,dx:0,dy:0};
 screenArt.setPointerCapture(e.pointerId);drag(e)
});
function drag(e){
 if(!stick||e.pointerId!==stick.id)return;
 let p=touchPoint(e),x=p.x-stick.x,y=p.y-stick.y,r=Math.hypot(x,y);
 stick.dx=r<3?0:x/Math.max(r,20);stick.dy=r<3?0:y/Math.max(r,20)
}
screenArt.addEventListener('pointermove',drag);
for(let name of ['pointercancel','pointerup','lostpointercapture'])screenArt.addEventListener(name,e=>{if(stick?.id===e.pointerId)stick=null});
window.addEventListener('keydown',keyDown);
window.addEventListener('keyup',e=>held.delete(e.code));
window.addEventListener('blur',()=>{if(mode==='fly'){pause();paint()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='fly')pause()});
window.addEventListener('resize',refresh);
function frame(now){
 let dt=Math.min(.1,Math.max(0,(now-prev)/1000));prev=now;
 if(duelRoom?.round)roundClock(now);
 if(mode==='fly'){
  carry+=dt;
  while(carry>=step&&mode==='fly'){carry-=step;tick(step)}
  t=game.elapsed+(game.active?0:now*.001)
 }else if(mode==='pause'||mode==='end')t=frozenTime;
 else t=fineMotion?now*.001:0;
 paint();requestAnimationFrame(frame)
}
refresh();openInvitation();requestAnimationFrame(frame)
