"use strict";
const roomServer='https://sack-dash-snowfall.ripplingplatypus16.chatgpt.site/api/room';
const codeInput=document.getElementById('room-code');
let duelRoom=null,connecting=false,connectID=0,notice='',noticeUntil=0;
symbols.exit=['ww......ww','.ww....ww.','..ww..ww..','...wwww...','....ww....','...wwww...','..ww..ww..','.ww....ww.','ww......ww'];
function message(msg,ms=3500){
 notice=msg;noticeUntil=performance.now()+ms;if(msg)announce(msg)
}
function note(fallback=''){return performance.now()<noticeUntil?notice:fallback}
function multiMenu(){
 connectID++;connecting=false;message('');setMode('multi');chime([587,740]);announce('Multiplayer. Create or join a private room.')
}
function enterCode(prefill=''){
 if(connecting)return;
 message('');setMode('code');codeInput.value=prefill;paint();if(!prefill)codeInput.focus()
}
function openInvitation(){
 if(!location.search)return;
 const code=new URLSearchParams(location.search).get('room')?.trim().toUpperCase();
 if(code&&/^[A-Z2-9]{6}$/.test(code)){
  enterCode(code);history.replaceState(null,'',location.pathname)
 }
}
codeInput.oninput=()=>{codeInput.value=codeInput.value.toUpperCase().replace(/[^A-Z2-9]/g,'').slice(0,6)};
async function sendDuel(action,body={}){
 const controller=new AbortController(),id=setTimeout(()=>controller.abort(),4700);
 try{
  const response=await fetch(roomServer,{method:'POST',credentials:'omit',cache:'no-store',headers:{'Content-Type':'application/json'},
   keepalive:action==='leave',body:JSON.stringify({op:'sleigh',action,...body}),signal:controller.signal});
  if(!response.ok)throw Error('Offline');
  return await response.json()
 }finally{clearTimeout(id)}
}
function sign(r){return {code:r.code,ticket:r.ticket,round:r.round}}
function leaveDuel(msg=''){
 const r=duelRoom;duelRoom=null;
 if(r){clearTimeout(r.task);sendDuel('leave',sign(r)).catch(()=>{})}
 multiMenu();if(msg)message(msg,6000)
}
function multiBack(){
 if(mode==='multi'){connecting=false;connectID++;setMode('title')}
 else if(mode==='code')multiMenu();
 else if(mode==='fly'||mode==='countdown'){
  duelRoom.confirm=!duelRoom.confirm;held.clear();stick=null;focus='';rendered=''
 }else leaveDuel()
}
async function connectDuel(action){
 if(connecting||duelRoom)return;
 const code=codeInput.value.trim().toUpperCase();
 if(action==='join'&&!/^[A-Z2-9]{6}$/.test(code)){message('ENTER ALL SIX CHARACTERS');return}
 const attempt=++connectID;connecting=true;codeInput.blur();message('CONNECTING...',7000);
 try{
  const d=await sendDuel(action,{code});
  if(attempt!==connectID){if(d.ticket)sendDuel('leave',sign(d)).catch(()=>{});return}
  if(d.error){message(d.error);return}
  const r=duelRoom={code:d.code,ticket:d.ticket,seat:d.seat,players:d.players,round:0,busy:false,command:null,
    task:0,confirm:false,offline:false,last:performance.now(),bestRTT:Infinity,locked:false};
  message('');setMode('lobby');chime([659,880]);announce('Private room '+d.code);
  r.task=setTimeout(()=>syncDuel(r),200)
 }catch{if(attempt===connectID)message("CAN'T CONNECT. TRY AGAIN.")}
 finally{if(attempt===connectID)connecting=false}
}
function requestSync(action='sync'){
 const r=duelRoom;if(!r)return;
 if(!r.command||action!=='sync')r.command=action;
 if(!r.busy)syncDuel(r)
}
async function syncDuel(r){
 if(!r||r!==duelRoom||r.busy)return;
 clearTimeout(r.task);r.busy=true;
 const action=r.command||'sync';r.command=null;
 const body=sign(r);
 if(r.round&&game&&action==='sync')Object.assign(body,{score:game.score,lives:game.hp,finished:r.locked});
 const before=performance.now();
 try{
  const d=await sendDuel(action,body),now=performance.now();
  if(r!==duelRoom)return;
  if(d.error){leaveDuel(d.error);return}
  if(r.players.length===1&&d.players.length===2)chime([784,988,1175]);
  r.offline=false;r.last=now;r.players=d.players;
  const rtt=now-before;
  if(d.starts&&(r.round!==d.round||rtt<r.bestRTT)){
   const start=now+d.starts-d.now-rtt/2;
   if(r.round!==d.round){
    r.start=start;r.round=d.round;r.locked=false;r.confirm=false;r.winner=null;r.beep=-1;message('');
    begin()
   }else if(!r.locked)r.start+=clamp(start-r.start,-45,45);
   r.deadline=r.start+d.duration;r.bestRTT=rtt
  }
  if(d.finished&&mode!=='duelEnd'){
   r.locked=true;r.winner=d.winner;r.confirm=false;
   setMode('duelEnd');chime(r.winner===r.seat?[523,659,784,1046]:[523,440,392]);
   announce(outcome()+' You delivered '+r.players[r.seat].score+'. Rival delivered '+r.players[1-r.seat].score+'.')
  }
 }catch{
  if(duelRoom===r){
   r.offline=true;
   if(performance.now()-r.last>22000){leaveDuel('CONNECTION LOST. TRY AGAIN.');return}
  }
 }finally{
  if(duelRoom===r){
   r.busy=false;
   const delay=r.command?15:r.offline?800:mode==='lobby'?750:mode==='duelEnd'?1100:480;
   r.task=setTimeout(()=>syncDuel(r),delay)
  }
 }
}
// Each pilot runs a separate sky. Both draw the same distance per delivery,
// even on phones, so one player cannot win by getting shorter routes.
function routeLength(i){
 let n=duelRoom.round*7321+i;
 for(const c of duelRoom.code)n=Math.imul(n^c.charCodeAt(0),16777619);
 return 2+((n>>>0)%(i<6?2:3))
}
function roundClock(now){
 const r=duelRoom;
 if(mode==='duelEnd')return;
 if(now<r.start){
  const n=Math.ceil((r.start-now)/1000);
  if(n!==r.beep){r.beep=n;chime([523],.075)}
  return
 }
 if(mode==='countdown'){
  const confirm=r.confirm;setMode('fly');r.confirm=confirm;
  chime([784,1046]);announce('Go! Deliver the most presents.')
 }
 game.time=Math.max(0,Math.min(45,(r.deadline-now)/1000));
 if(game.time<=0&&!r.locked)lockFlight()
}
function lockFlight(){
 const r=duelRoom;if(!r||r.locked)return;
 r.locked=true;r.confirm=false;
 game.packages=[];game.blink=0;
 setMode('locked');announce('Score locked at '+game.score+(game.score===1?' gift.':' gifts.'));chime([440,330,262]);
 requestSync()
}
function outcome(){return duelRoom.winner===-1?'DRAW!':duelRoom.winner===duelRoom.seat?'YOU WIN!':'RIVAL WINS!'}
async function copyInvite(){
 const r=duelRoom;
 try{
  await navigator.clipboard.writeText(location.origin+location.pathname+'?room='+r.code);
  if(duelRoom===r)message('INVITE LINK COPIED!',1800)
 }catch{message('SHARE THE SIX CHARACTERS ABOVE')}
}
function roomLink(label,y,action){
 const x=round(W/2),on=hit(label,x-64,y-7,128,23,action);
 punch(label,x,y,on?gold:ice)
}
function lobbyScreen(){
 const r=duelRoom,m=round(W/2),y=panel('PRIVATE ROOM',238);
 punch('SHARE THIS CODE WITH A FRIEND',m,y+43,cream);
 badge(m-81,y+60,162,38,'#7578be');
 text(r.code,m,y+68,mint,3,'center',1,navy);
 const ready=r.players.length===2;
 const line=r.offline?'RECONNECTING...':note(!ready?'WAITING FOR PLAYER 2...':r.seat===0?'PLAYER 2 JOINED!':'WAITING FOR HOST TO START');
 punch(line,m,y+110,ready?mint:gold);
 if(r.seat===0&&ready)menuButton('START ROUND',y+130,()=>requestSync('start'));
 else menuButton('COPY INVITE',y+130,copyInvite);
 if(r.seat===0&&ready)roomLink('COPY INVITE',y+177,copyInvite);
 else text('45 SECONDS / 3 LIVES EACH',m,y+177,pale);
 roomLink('LEAVE ROOM',y+208,()=>leaveDuel())
}
function raceHud(){
 const r=duelRoom,op=r.players[1-r.seat],m=round(W/2);
 smallControl('Leave match','exit',W-20,20,multiBack);
 const x=W>=510?m-125:59, y=W>=510?12:37;
 badge(x-51,y,102,17,op.locked?'#c9789b':'#807abb');
 if(r.offline){text('RECONNECTING',x,y+5,gold);return}
 text((op.locked?'OUT':'RIVAL')+' '+String(op.score).padStart(2,'0'),x-17,y+5,op.locked?gold:ice,1,'center',1);
 for(let i=0;i<3;i++)icon('heart',x+19+11*i,y+8,i<op.lives?'#ff5971':'#54527b')
}
function quitPanel(){
 const m=round(W/2),y=panel('LEAVE MATCH?',151);
 text('THE CLOCK KEEPS RUNNING.',m,y+40,gold);
 text('LEAVING LOCKS YOUR LAST SENT SCORE.',m,y+54,ice);
 menuButton('KEEP FLYING',y+73,multiBack);
 menuButton('LEAVE ROOM',y+112,()=>leaveDuel(),false,false)
}
function matchBoard(){
 const r=duelRoom,m=round(W/2),over=mode==='duelEnd',op=r.players[1-r.seat],me=r.players[r.seat];
 const title=over?outcome():game.hp?'TIME IS UP!':'OUT OF LIVES';
 const y=panel(title,220);
 punch(over?'FINAL DELIVERIES':'YOUR SCORE IS LOCKED',m,y+43,cream);
 for(let i=0;i<2;i++){
  let x=m+(i?58:-58),p=i?op:me;
  badge(x-49,y+63,98,58,over&&r.winner===p.seat?gold:'#7e79bb');
  punch(i?'RIVAL':'YOU',x,y+73,i?gold:mint);
  present(x-28,y+93,15,13,i?'#db4050':'#1a948d',gold);
  text(String(!over&&!i?game.score:p.score).padStart(2,'0'),x+11,y+92,cream,2,'center',1)
 }
 punch('VS',m,y+89,gold);
 if(over){
  if(!op.online)punch('RIVAL LEFT',m,y+146,pale);
  else if(me.again)punch('WAITING FOR RIVAL...',m,y+146,mint);
  else menuButton(op.again?'PLAY AGAIN?':'REMATCH',y+135,()=>requestSync('again'));
 }else{
  punch(r.offline?'RECONNECTING...':game.time>0&&!op.locked?'RIVAL FLYING   '+clockString():'CHECKING SCORES...',m,y+145,gold)
 }
 roomLink('LEAVE ROOM',y+193,()=>leaveDuel())
}
function multiScreen(){
 const m=round(W/2);
 if(mode==='countdown'){
  fly();
  if(duelRoom.confirm){quitPanel();return}
  const y=panel('GET READY',130);
  text(String(Math.max(1,Math.ceil((duelRoom.start-performance.now())/1000))),m,y+45,mint,5,'center',1);
  punch(useTouch?'DRAG TO FLY / TAP GIFT':'ARROWS TO FLY / SPACE TO DROP',m,y+102,cream);
  return
 }
 scene(round(t*14),t);
 if(mode==='multi'){
  let y=panel('MULTIPLAYER',247);
  punch('1 VS 1    45 SECONDS',m,y+44,mint);
  text('FLY IN SEPARATE SKIES. MOST GIFTS WINS.',m,y+65,ice);
  text('THREE HITS LOCK YOUR SCORE.',m,y+80,cream);
  for(let i=-1;i<=1;i++)icon('heart',m+i*17,y+103,'#ff4c68');
  menuButton('CREATE ROOM',y+123,()=>connectDuel('create'));
  menuButton('JOIN ROOM',y+161,()=>enterCode(),false);
  text(note('PRIVATE ROOMS ONLY'),m,y+203,gold);roomLink('BACK',y+226,multiBack)
 }else if(mode==='code'){
  let y=panel('JOIN ROOM',202);
  text('ENTER YOUR FRIEND\'S SIX-CHARACTER CODE',m,y+45,cream);
  codeInput.hidden=false;
  codeInput.style.cssText='left:'+(m-95)*100/W+'%;top:'+(y+64)*100/H+'%;width:'+19000/W+'%;height:'+3500/H+'%;font-size:'+Math.max(16,17*innerHeight/H)+'px';
  menuButton('JOIN',y+111,()=>connectDuel('join'));
  text(note(),m,y+154,gold);roomLink('BACK',y+179,multiBack)
 }else if(mode==='lobby')lobbyScreen();
 else matchBoard()
}
window.addEventListener('pagehide',e=>{
 if(!e.persisted&&duelRoom)sendDuel('leave',sign(duelRoom)).catch(()=>{})
});
