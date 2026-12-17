"use strict";
// Santa's face, sleigh, harness and running reindeer share a palette but move independently.
const winterInk={
 k:navy,w:'#fffdec',i:'#c7e5ff',a:'#f43348',r:'#c12041',d:'#7a2142',h:'#ff8361',s:'#ffb279',
 p:'#ffe0a4',f:'#ef7756',b:'#b76036',c:'#e99747',l:'#743444',g:'#ffcb3b',y:'#fff095',o:'#dc7723'
};
const santaFace=[
 '.......kkkkkkk.......',
 '.....kkhhhaaaakk.....',
 '...kkhaaaaaaaahak....',
 '..khhaaaaaaaaarrak...',
 '.khaarraaaaaaarrak...',
 '.kaarrraaaaaaarrrk...',
 '.karrkkkkkkkkkkkkkk..',
 'karrkwwwwwwwwwwwwwwk.',
 'krrkwwwwwwwwwwwwwwwk.',
 '.kkkkiiiiiiiiiiiiikk.',
 'kwwkkiwssppppppppsk..',
 'kwwikiwspwwpppwwwpk..',
 '.iik.kiwspkkppppkkk..',
 '.....kiwspkkphhpkkk..',
 '....kiwwffppffffppk..',
 '....kiwwwwwwppwwwwwk.',
 '.....kiwwwwwddwwwwwk.',
 '.....kiwwwwwwwwwwwik.',
 '......kiiwwwwwwwwik..',
 '.......kkiiwwwwikk...',
 '.........kkkkkk......'
];
const sled=[
 'kkkkkk.............................kkkkk..',
 'kyyyggkk.........................kkgyyygk.',
 'kgahhgggkk......................kgghhaagk.',
 '.kgahaayggkkkkkkkkkkkkkkkkkkkkkkggahhargk.',
 '.kgaahaaagyyyyyyyyyyyyyyyyyyyyygaaaarrgk..',
 '..kgahaaaaaaaaaaaaaaaaaaaaaaaaaaaaarrrgk..',
 '..kgaaaaaaaaayaaaaaaaaaaaaaaaaaaaarrrgk...',
 '...kgraaaaaagyaaaaaaaaaaaaaaaaaarrrrgk....',
 '...kgraaaaygyyygyaaaaaaaaaaaaaarrrrgk.....',
 '....kgrrrrrrgygrrrrrrrrrrrrrrrrrrrgk......',
 '.....kgrrrrrgyrrrrrrrrrrrrrrrrrrrgk.......',
 '......kkggggggggggggggggggggggggkk........',
 '........kkkkkkkkkkkkkkkkkkkkkkkk..........'
];
const deerHead=[
 '.....k....k..........',
 '...k.k...kck..k......',
 '..kckck..kck.kck.....',
 '..kccckk.kckkck......',
 '...kkcck..kcck.......',
 '.....kck.kck.........',
 'kkk..kkkkkkkk........',
 'kcckkcccccccck.......',
 '.kbbchcccccccck......',
 '..kkbccccwkkcck......',
 '...kbccccwkkcckkkk...',
 '...kbccccckkcpppkkk..',
 '...kbbcccppppppkhaak.',
 '...kbcccpppppppkaaak.',
 '...kbcccpplpppppkkk..',
 '...kbcccwppplllpk....',
 '...klbccwwppppkk.....',
 '...kllbbwwwkkk.......',
 '....kkkkkkk..........'
];
function sleigh(x,y,s=1,direction=1,clock=t){
 const run=clock*11,up=round(sin(clock*5)*1.4);
 at(x,y,s,()=>{
  // Gilded runner, supports and cargo.
  for(const [off,c] of [[2,navy],[1,'#d7852d'],[0,'#fff08e']]){
   for(let dx of [-16,4])line(dx,4,dx+3,9,c,2);
   rect(-23,9+off,37,2,c);line(13,9+off,18,5+off,c,2);rect(17,4+off,2,2,c)
  }
  present(-24,-12,9,10,'#169995',gold);present(-19,-9,10,10,'#9a45bf',cream);
  box(-11,-11,19,15,ink,4);box(-10,-10,17,14,'#ec2441',4);
  stamp(santaFace,-13,-24,winterInk);
  line(4,-5,11,-7,navy,5);line(5,-4,11,-6,candy,3);rect(8,-6,2,4,cream);rect(11,-6,3,3,'#343355');
  stamp(sled,-25,-6,winterInk);
  // The reins slacken as the reindeer rises.
  for(let i=0;i<22;i++){
   let u=i/21,r=-5+u*up+5*sin(PI*u);
   rect(13+i,r,1,3,navy);rect(13+i,r+1,1,1,gold)
  }
  at(33,up-2,1,()=>{
   function leg(ax,ay,phase,front){
    const swing=cos(run+phase),bend=sin(run+phase);
    let bx=ax+round(3*swing)+(front?1:-3),by=ay+3+round(bend),cx=bx+round(3*swing)+(front?2:-2),cy=by+2+round(bend*2);
    for(let j of [0,1]){
     let col=j?(phase?'#9c4936':'#de8442'):navy;
     line(ax,ay+j,bx,by+j,col,4-j*2);line(bx,by+j,cx,cy+j,col,4-j*2)
    }rect(cx,cy+1,4,3,navy)
   }
   leg(-6,0,PI,false);leg(3,0,0,true);
   line(-7,-2,-11,-5,navy,4);line(-7,-1,-10,-4,cream,2);
   oval(0,-1,10,6,navy);oval(0,-1,9,5,'#a94230');oval(1,-2,8,4,'#d87935');
   rect(-4,-4,2,1,'#ffbe65');rect(-6,-2,2,1,'#ffbe65');
   rect(-3,2,10,2,'#ffc77b');rect(-2,-6,3,9,'#a7203b');rect(-2,-5,2,6,candy);rect(-2,0,2,2,gold);
   leg(-6,0,0,false);leg(4,0,PI,true);
   stamp(deerHead,1,-20,winterInk);
   line(4,-5,11,-2,navy,3);line(4,-5,11,-2,candy,2);rect(10,-1,3,3,gold);rect(11,-1,1,1,cream);
   glow(19,-7,7,'#ff472881')
  })
 },direction)
}
const lightColors=['#ff5a49','#ffd04a','#52ffca','#80afff','#ff7eba'];
function stringLights(x,y,w,dip,step=9,big=false){
 const pos=i=>y+sin(i/w*PI)*dip;
 for(let i=0;i<=w;i++)rect(x+i,pos(i),1,big?3:2,navy);
 for(let i=round(step/2),j=0;i<w;i+=step,j++){
  let c=lightColors[j%lightColors.length],yy=pos(i)+2;
  rect(x+i-1,yy,3,big?4:2,navy);glow(x+i,yy+3,big?13:6,c+'68');
  oval(x+i,yy+(big?5:2),big?2:1,big?3:1,c);rect(x+i-1,yy+(big?3:1),1,big?3:1,'#fff9dd')
 }
}
function fullMoon(x,y,r){
 glow(x,y,r*3.6,'#9ad7ff51');glow(x,y,r*1.8,'#c3e9ff60');
 oval(x,y,r,r,'#acdfff');oval(x,y-1,r,r-1,'#ffffdf');
 for(const [a,b,s] of [[-.55,.2,.19],[-.32,.48,.13],[.41,-.4,.17],[.1,-.65,.1],[.56,0,.07],[-.57,-.2,.08],[.35,-.24,.06]])
  oval(x+r*a,y+r*b,r*s,r*s,'#ffeec4')
}
function firmament(w,h,mx,my,r,aurora=false){
 let gr=ctx.createLinearGradient(0,0,0,h);
 const colors=aurora?['#0f0c3a','#1f215f','#2454a2','#398dce','#7bdef2','#ffc3c9']:['#100c32','#1b1853','#282b78','#4b51ad','#9a6dcc','#f798b7','#ffcc98'];
 colors.forEach((c,i)=>gr.addColorStop(i/(colors.length-1),c));rect(0,0,w,h+1,gr);
 for(let i=0;i<w*h/370;i++){
  const x=rand(0,w),y=rand(0,floor(h*.84));
  if(Math.hypot(x-mx,y-my)<r+3)continue;
  let c=pick(['#c5cdff','#858de6','#7d7cd0','#e5ecff','#a2cfff']);
  if(i%19===0)sparkle(x,y,rand(1,2),c);else rect(x,y,1,1,c)
 }
 if(aurora)for(let band of [0,1]){
  for(let i=0;i<w;i++){
   let y=h*(.52+band*.13+sin(i*.016+band*3)*.115+sin(i*.036)*.03),c=band?'#69ffe0':'#69b9ff';
   let size=h*(.29+.11*cos(i*.044+band)+.06*random());
   let g=ctx.createLinearGradient(0,y-size,0,y+6);g.addColorStop(0,c+'00');g.addColorStop(.87,c+(i%4?'63':'80'));g.addColorStop(1,c+'00');
   rect(i,y-size,1,size+6,g)
  }
 }
 for(let j=0;j<w/16;j++){
  const x=rand(0,w),y=rand(floor(h*.62),floor(h*.93));
  for(let k=0;k<7;k++)rect(x+rand(-20,22),y+rand(-5,4),rand(9,49),rand(1,3),'#ffe2ed20')
 }
 if(r)fullMoon(mx,my,r)
}
function peak(x,y,r,h,index){
 let colors=[['#6159ad','#9081d2','#ffcee6','#be9de5'],['#353380','#544eab','#e1daff','#9396ef'],['#262863','#43478c','#8eb7f2','#768ee1']][index];
 let step=0;
 for(let i=-r;i<=r;i++){
  let u=Math.abs(i)/r,edge=round(y+h*(u+sin(i*.2)*.017+sin(i*.53)*.014)+rand(-1,1)),side=i<0;
  let snow=round(h*(.28-.42*u+.07*cos(i*.24)+.04*sin(i*.59)+.025*sin(i*1.8)));
  step=clamp(step+rand(-2,2),-6,6);
  rect(x+i,edge,1,Math.max(0,y+h-edge+3),colors[0]);
  if(side)rect(x+i,edge,1,Math.max(0,round(h*(1-u)+i*.37)+step),colors[1]);
  if(snow>0){
   rect(x+i,edge,1,snow,colors[3]);let facet=side?snow*.65+3*sin(i*.2):snow*.17+3*cos(i*.21);
   if(facet>0)rect(x+i,edge,1,Math.min(snow,facet),colors[2])
  }
 }
}
function ridge(w,base,height){
 for(let d=0;d<2;d++){
  for(let x=-15;x<w+height;x+=rand(round(height*.58),round(height*.97))){
   let h=round(height*rand(70,100)/100)-round(d*height*.15);
   peak(x,base-h,round(height*1.13),h,d)
  }
 }
}
function trees(w,base,amplitude=1){
 for(let j=0;j<3;j++){
  let c=['#373677','#282c6a','#1a2256'][j];
  for(let x=-4;x<w+11;x+=rand(4,8)){
   const y=base+(j-1)*10+amplitude*(sin(x*.025+j)*9+cos(x*.012)*7);
   rect(x-5,y-7,12,36,c);fir(x,y,round(rand(12,26)*amplitude),[c])
  }
 }
}
function roofTile(x,y,depth,bright){
 rect(x,y,1,depth+4,navy);rect(x,y+2,1,depth+1,bright?'#4775bd':'#585db0');
 rect(x,y+1,1,depth,bright?'#a1d3ff':'#a2aff6');rect(x,y,1,round(depth*.55),bright?'#f3fcff':'#d9edff')
}
const paints=[['#ac4536','#6e2833'],['#328779','#175269'],['#7453a2','#442f6f'],['#bc6942','#733336'],['#436faa','#2e3866']];
function cottage(x,y,n,lit=true){
 const [wall,beam]=paints[mod(n,5)],side=mod(n,2)?-1:1;
 at(x,y,1,()=>{
  // Centre coordinates are the mouth of the chimney.
  rect(-6,0,12,29,ink);rect(-5,2,10,24,'#a84939');
  for(let i=0;i<5;i++){rect(-5,3+i*4,10,1,'#65243a');rect(-3+i%2*5,4+i*4,1,3,'#65243a')}
  box(-9,0,18,6,navy,1);rect(-7,2,14,3,'#eb7542');rect(-7,1,14,1,'#ffb367');rect(-8,0,4,2,ice);rect(3,0,5,2,ice);
  rect(-48,23,75,49,navy);rect(-47,24,73,46,wall);
  for(let i=28;i<69;i+=4)rect(-47,i,73,1,beam);
  for(let i=-51;i<=30;i++){
   let top=round(13+Math.max(0,Math.abs(i+10)-29)*1.18);
   rect(i,top,1,23,beam);roofTile(i,top,8+round(cos(i*.65)),false)
  }
  for(let i=-42;i<=23;i+=16){rect(i,30,3,41,beam);rect(i,30,1,41,wall)}
  for(let i of [-37,-23,7])windowPane(i,42,10,13);
  rect(-8,43,12,24,navy);rect(-7,44,10,23,beam);rect(-6,45,8,6,'#ffb64f');rect(-1,56,2,2,gold);
  for(let i=-24;i<=24;i++){
   let top=round(5+Math.abs(i)*.93);
   if(top<27)rect(i-24,top,1,30-top,wall);
   roofTile(i-24,top,5+round(cos(i*.76)*1.2),true)
  }
  windowPane(-28,21,8,8);
  stringLights(-48,34,75,2,7);
  rect(-51,65,83,4,pale);rect(-51,65,83,2,ice);
  if(lit)glow(-22,47,17,'#ff86432c')
 },side)
}
function distantTown(w,y){
 for(let i=-10;i<w+24;i+=rand(8,22)){
  let h=rand(8,17);rect(i-8,y-h,17,h+5,'#212153');rect(i-7,y-h+1,15,h+3,'#493072');
  for(let j=-9;j<=9;j++)roofTile(i+j,y-h-4+Math.abs(j)*.6,3,false);
  for(let j of [-5,1]){rect(i+j,y-h+5,3,4,gold);rect(i+j,y-h+6,3,2,'#ffd38c');glow(i+j,y-h+5,7,'#ff945469')}
 }
}
function snowfall(w,h,clock,count,wind=0){
 for(let i=0;i<count;i++){
  let speed=6+mod(i*7,17),x=mod(i*113.85+clock*4+5*sin(i*13+clock*.8)-wind*(speed/24),w),y=mod(i*73.61+clock*speed,h);
  let size=speed>=20?2:1;rect(x,y,size,size,speed>16?'#f6faffc5':'#dbedff7a')
 }
}
function twinkle(w,h,clock){
 for(let i=0;i<w/16;i++){
  let v=sin(i*11+clock*1.8);if(v>.5)sparkle(mod(i*73.89,w),mod(i*293.29,h),v>.92?2:1,'#c6eaff')
 }
}
