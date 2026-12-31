// 本地绘制试看片，转动手机即可检查视角。
function harbor() {
 const sheet=document.createElement('canvas'),c=sheet.getContext('2d');
 const W=sheet.width=4096,H=sheet.height=2048,Y=1035;
 let seed=71103;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function path(points,color,width){
  c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}
 }
 function sky(y,h,colors){
  const grad=c.createLinearGradient(0,y,0,y+h);
  for(const [t,col] of colors)grad.addColorStop(t,col);
  rect(0,y,W,h,grad)
 }
 sky(0,Y,[[0,'#14234a'],[.35,'#214d76'],[.69,'#568eaa'],[.84,'#f8b896'],[.95,'#ff945f'],[1,'#c35d59']]);
 const sun=2114;
 function glow(x,y,r,col){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#ffc97d00');
  rect(x-r,y-r,2*r,2*r,g)
 }
 glow(sun,956,680,'#ffcd78ea');glow(sun,940,195,'#fff5bb');
 c.beginPath();c.arc(sun,940,37,0,Math.PI*2);c.fillStyle='#ffffd9';c.fill();
 for(let i=0;i<115;i++){
  let x=rnd()*W,y=450+rnd()*480,w=25+rnd()*280;
  if(x+w>W)continue;
  path([x,y,x+w*.7,y-rnd()*18,x+w,y+2,x+w*.4,y+5],y<800?'#f1b8b339':'#e78c8044')
 }
 for(let i=0;i<23;i++){
  const x=100+rnd()*3800,y=690+rnd()*190,s=6+rnd()*7;
  path([x-s,y-5,x,y,x+s,y-3], '#1f324eb0',2)
 }
 for(let i=0;i<2;i++){
  for(let x=0;x<W;){
   const w=9+Math.floor(rnd()*35),h=15+rnd()*60*(.35+Math.cos(x/230)**2);
   const col=i?'#865869':'#bb7574';rect(x,Y-h,w,h,col);
   if(rnd()>.7)rect(x+w*.5,Y-h-13,2,16,col);
   for(let j=0;j<5;j++)rect(x+rnd()*w,Y-rnd()*h,3,2,'#ffcb8b90');
   x+=w+rnd()*8
  }
 }
 function crane(x,s,dir,col){
  c.save();c.translate(x,Y);c.scale(dir*s,s);
  for(const k of [-1,1]){
   path([k*64,0,k*21,-177,k*21,-207],col,13);
   path([k*63,0,-k*39,-117],col,4);
   rect(k*64-17,-10,34,10,col)
  }
  path([-55,-45,55,-45],col,9);
  path([-127,-175,228,-175],col,16);
  path([-123,-186,230,-186],col,2);
  for(let i=-120;i<228;i+=14)rect(i,-186,2,10,col);
  path([-122,-180,0,-286,222,-180,0,-267,-122,-180],col,3);
  path([-16,-179,0,-290,23,-179],col,9);
  path([0,-275,115,-180],col,3);
  rect(-116,-206,47,30,col);rect(61,-168,28,14,col);
  rect(65,-165,20,5,'#efa36e');
  for(const a of [120,153])rect(a,-168,1.5,70,col);
  rect(114,-105,45,6,col);rect(113,-98,48,19,'#b24c39');
  rect(-2,-297,5,6,'#ffdc87');c.restore()
 }
 for(let x=190;x<W-80;x+=196)if(x<1590||x>2450)crane(x,.26+rnd()*.27,-1,'#664962');
 for(const [x,s] of [[320,.97],[1130,.82],[1660,.65],[1840,1.03],[2400,.69],[3110,1.15],[3540,.8]])crane(x,s,x===2400||x===3540?-1:1,'#263950');
 rect(0,Y-16,W,25,'#243548');
 function ship(x,s){
  c.save();c.translate(x,Y+26);c.scale(s,s);
  path([-150,-49,185,-49,154,-5,-105,-5],'#182c42');
  path([-122,-17,162,-17,154,-5,-105,-5],'#c25440');
  rect(-100,-106,36,59,'#ebc39c');rect(-110,-104,56,9,'#223950');rect(-89,-131,3,29,'#293f59');
  for(let j=0;j<6;j++)for(let k=0;k<2+(j%2);k++){
   const X=-57+37*j,T=-68-19*k;
   rect(X,T,36,18,['#b2523c','#34566f','#dc8547','#723d46'][Math.floor(rnd()*4)]);
   for(let i=0;i<8;i++)rect(X+4*i+2,T+2,2,15,'#192e432f')
  }
  c.restore()
 }
 const edge=Y+9;
 sky(edge,H-edge,[[0,'#db8362'],[.13,'#52617a'],[.4,'#194564'],[1,'#0c2137']]);
 for(let j=0;j<410;j++){
  const x=Math.floor(rnd()*W),y=Y-12-rnd()*6;
  rect(x,y,4,3,'#ffd885');glow(x,y,11,'#ffba4966')
 }
 for(let i=0;i<480;i++){
  const x=i%3-1; c.globalAlpha=.42*(1-i/480);
  c.drawImage(sheet,0,edge-1-Math.round(i*.72),W,1,x*rnd()*i*.19,edge+i,W,1)
 }
 c.globalAlpha=1;
 for(let i=0;i<15500;i++){
  let d=rnd()**2*710,x=rnd()*W,w=4+rnd()*(12+d*.11);
  if(i<1700){x=sun+(rnd()-.5)*(75+d*.39);d*=.76}
  rect(x,edge+d,w,1+rnd()*d*.009,i<1700?'#ffcf7e88':i%2?'#ffc5aa38':'#0b314737')
 }
 ship(1920,.85);ship(2760,1.19);ship(640,.88);
 return sheet
}
