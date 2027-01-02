'use strict';
const $=id=>document.getElementById(id),canvas=$('scene'),v=$('film'), body=document.body;
let split=false,hideTimer,watch,active=false,tracking=false,lastEvent=0,pose=null,zero=null,dx=0,dy=0;
let loaded=false,dirty=true,uploaded=-1,source,preview=true,lock=null;
const panel=$('alignment'),pref='vr360.eyeGap',eye=panel.querySelector('.eye');
eye.after(eye.cloneNode(true));
let gap=0,resume=false;
// Each viewport is half the screen. A clip-space step is half as large in CSS.
function changeGap(n){
 gap=Math.max(-22,Math.min(14,Math.round(n*2)/2));
 panel.style.setProperty('--move',gap/2+'%');
 $('value').textContent=gap>0?'+'+gap:String(gap);
 $('closer').disabled=gap===-22;$('apart').disabled=gap===14;dirty=true
}
try{changeGap(Number(localStorage.getItem(pref))||0)}catch{changeGap(0)}
$('closer').onclick=()=>changeGap(gap-.5);
$('apart').onclick=()=>changeGap(gap+.5);
$('resetGap').onclick=()=>changeGap(0);
$('calibrate').onclick=()=>{
 resume=!v.paused;v.pause();reveal();panel.hidden=false;
 document.querySelector('main').inert=true;$('done').focus()
};
function finishAlignment(){
 panel.hidden=true;document.querySelector('main').inert=false;
 try{localStorage.setItem(pref,String(gap))}catch{}
 if(resume)play();
 if(split)wake();
 reveal(split||resume?2200:0)
}
$('done').onclick=finishAlignment;
addEventListener('keydown',e=>{
 if(panel.hidden)return;
 if(e.key==='ArrowLeft')$('closer').click();
 if(e.key==='ArrowRight')$('apart').click();
 if(e.key==='Escape')finishAlignment()
});
function say(t,w=false){$('hint').textContent=t;$('hint').className=w?'warn':''}
function reveal(delay=0){
  clearTimeout(hideTimer);body.classList.remove('hide');
  if(delay&&panel.hidden&&(split||!v.paused)&&!$('hint').className)hideTimer=setTimeout(()=>body.classList.add('hide'),delay)
}
function fail(t){say(t,true);reveal()}
const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false});
if(!gl){fail('无法显示全景，请在 Safari 中打开网页。');throw Error('WebGL unavailable')}
canvas.addEventListener('webglcontextlost',()=>{v.pause();fail('全景画面已中断，请刷新页面重新打开。')});
const program=gl.createProgram();
function compile(kind,src){
  const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s)
}
compile(gl.VERTEX_SHADER,`attribute vec2 position;varying vec2 p;
void main(){p=position;gl_Position=vec4(p,0.,1.);}`);
compile(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 p;
uniform sampler2D film;
uniform mat3 camera;
uniform float aspect,offset,scale;
void main(){
 vec3 ray=normalize(camera*vec3((p.x-offset)*aspect*scale,p.y*scale,1.));
 vec2 uv=vec2(fract(0.5+atan(ray.x,ray.z)/6.283185307),0.5-asin(clamp(ray.y,-1.,1.))/3.141592654);
 gl_FragColor=texture2D(film,uv);
}`);
gl.linkProgram(program);
if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
gl.useProgram(program);
const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const pos=gl.getAttribLocation(program,'position');
gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(pos);
const un=k=>gl.getUniformLocation(program,k),cam=un('camera'),aspect=un('aspect'),scale=un('scale'),offset=un('offset');
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
const {sin,cos,atan2,PI}=Math,rad=PI/180;
function resize(){
 const ratio=Math.min(3,devicePixelRatio||1);
 canvas.width=2*Math.round(canvas.clientWidth*ratio/2);canvas.height=Math.round(canvas.clientHeight*ratio);
 if(split&&canvas.width<canvas.height)mode(false);
 if(!panel.hidden&&canvas.width<canvas.height)finishAlignment();
 dirty=true
}
function orientation(e){
 if(![e.alpha,e.beta,e.gamma].every(Number.isFinite)||!active)return;
 // Z-X-Y rotations in device coordinates, then screen axes in east/up/north.
 const a=e.alpha*rad,b=e.beta*rad,g=e.gamma*rad;
 const r=[cos(a)*cos(g)-sin(a)*sin(b)*sin(g),-cos(b)*sin(g),sin(a)*cos(g)+cos(a)*sin(b)*sin(g)];
 const u=[-sin(a)*cos(b),sin(b),cos(a)*cos(b)];
 const f=[-cos(a)*sin(g)-sin(a)*sin(b)*cos(g),-cos(b)*cos(g),-sin(a)*sin(g)+cos(a)*sin(b)*cos(g)];
 const angle=(screen.orientation?.angle??window.orientation??0)*rad;
 pose=[r.map((x,i)=>x*cos(angle)-u[i]*sin(angle)),u.map((x,i)=>x*cos(angle)+r[i]*sin(angle)),f];
 lastEvent=performance.now();
 if(zero===null&&Math.hypot(f[0],f[2])>.1)zero=atan2(f[0],f[2]);
 dirty=true;
 if(!tracking&&zero!==null){
  clearInterval(watch);tracking=true;$('motion').textContent='已跟随转头';$('motion').classList.add('on');
  say('轻转手机检查方向，面向正前方时点「回正」。');reveal(3300)
 }
}
function center(){zero=pose?atan2(pose[2][0],pose[2][2]):null;dx=0;dy=active||!source?0:-.16;dirty=true}
// Use the same window for permission and events, including in the scene viewer.
let sensors=window,request=null;
function stopMotion(){
 request=null;clearInterval(watch);sensors.removeEventListener('deviceorientation',orientation);
 tracking=active=false;pose=null;center();$('motion').textContent='开启陀螺仪';$('motion').classList.remove('on');say('可拖动画面环视。')
}
addEventListener('pagehide',()=>{if(active||request)stopMotion()});
async function enable(){
 if(active||request)return;
 const sensor=sensors.DeviceOrientationEvent;
 if(/MicroMessenger/i.test(navigator.userAgent)&&!sensor)return fail('请点右上角「···」，选择在 Safari 中打开。');
 if(!isSecureContext)return fail('请用 Safari 从安全链接打开此页。');
 if(!sensor)return fail('当前浏览器未提供方向数据，请用 iPhone 的 Safari 打开。');
 if(typeof sensor.requestPermission==='function'){
  const token=request={};
  try{
   const permission=await sensor.requestPermission();
   if(request!==token)return;
   if(permission!=='granted')return fail('未获运动与方向权限。请点「开启陀螺仪」并选「允许」。没弹窗时，请彻底退出 Safari 后重开。')
  }catch{
   if(request===token)fail('未能请求权限。请在 Safari 里直接点「开启陀螺仪」。');
   return
  }finally{if(request===token)request=null}
 }
 active=true;center();$('motion').textContent='等待转动';say('请将手机立起，屏幕朝向自己，左右轻转。');
 lastEvent=performance.now();sensors.addEventListener('deviceorientation',orientation);
 watch=setInterval(()=>{
  if(!document.hidden&&performance.now()-lastEvent>5000){
   stopMotion();fail('还没收到方向数据。请立起手机，点「开启陀螺仪」后左右轻转。')
  }
 },800)
}
$('motion').onclick=()=>{if(active){stopMotion();say('已关闭陀螺仪，可拖动画面环视。')}else enable()};
$('center').onclick=()=>{center();reveal(1300)};
function matrix(){
 const basis=pose||[[1,0,0],[0,cos(dy),-sin(dy)],[0,sin(dy),cos(dy)]];
 const h=dx-(zero||0);
 return basis.flatMap(([x,y,z])=>[cos(h)*x+sin(h)*z,y,cos(h)*z-sin(h)*x])
}
function upload(img){
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);loaded=dirty=true
}
function frame(){
 if(!preview&&v.readyState>=2&&uploaded!==v.currentTime&&!v.seeking){
  upload(v);uploaded=v.currentTime
 }
 if(dirty&&loaded){
  const eyes=split?2:1,w=canvas.width/eyes,h=canvas.height;
  gl.uniformMatrix3fv(cam,false,matrix());gl.uniform1f(aspect,w/h);gl.uniform1f(scale,split ? .89 : Math.min(1.28,1.12*h/w));
  for(let i=0;i<eyes;i++){
   gl.viewport(i*w,0,w,h);gl.uniform1f(offset,split?(2*i-1)*gap/100:0);
   gl.drawArrays(gl.TRIANGLES,0,3)
  }
  dirty=false
 }
 requestAnimationFrame(frame)
}
function mode(flag){
 if(!flag&&v.paused)lock?.release();split=flag;body.classList.toggle('split',flag);$('mode').textContent=flag?'退出眼镜':'眼镜模式';dirty=true;reveal()
}
$('vr').onclick=()=>{
 if(split){mode(false);return}
 if(canvas.width<canvas.height)return fail('请关闭竖排方向锁定，横放手机后再点「眼镜模式」。');
 mode(true);center();wake();
 if(!active&&(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches))enable();
 else if(tracking)say('已跟随转头，轻点画面可显示控制栏。');
 if(source&&v.paused)play();else reveal(2200)
};
let pointer;
canvas.onpointerdown=e=>{pointer={x:e.clientX,y:e.clientY,a:dx,b:dy,moved:false};canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{
 if(!pointer)return;
 const x=e.clientX-pointer.x,y=e.clientY-pointer.y;
 if(Math.hypot(x,y)>5)pointer.moved=true;
 if(pointer.moved){
  dx=pointer.a-x*2.1*(split?2:1)/canvas.clientWidth;
  dy=Math.min(PI/2,Math.max(-PI/2,pointer.b+y*2.1/canvas.clientHeight));dirty=true
 }
};
canvas.onpointercancel=()=>pointer=null;
canvas.onpointerup=()=>{
 if(pointer&&!pointer.moved){if(body.classList.contains('hide'))reveal(4500);else if(split||!v.paused)body.classList.add('hide')}
 pointer=null
};
const time=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
async function wake(){if(!lock&&navigator.wakeLock&&(split||!v.paused)&&!document.hidden){
 try{lock=await navigator.wakeLock.request('screen');lock.onrelease=()=>lock=null}catch{}
}}
document.addEventListener('visibilitychange',()=>{lastEvent=performance.now();wake()});
v.onloadedmetadata=()=>{
 $('seek').max=v.duration;$('end').textContent=time(v.duration);
 if(Math.abs(v.videoWidth/v.videoHeight-2)>.04)fail('请选择宽高比为 2 比 1 的单目 360° 全景视频。')
};
v.ontimeupdate=()=>{$('now').textContent=time(v.currentTime);$('seek').value=v.currentTime};
$('seek').oninput=e=>{preview=false;v.currentTime=+e.target.value;reveal(3500)};
v.onplay=()=>{preview=false;$('symbol').setAttribute('d','M6 5H10V19H6Z M14 5H18V19H14Z');$('play').ariaLabel='暂停';wake();reveal(2600)};
v.onpause=()=>{$('symbol').setAttribute('d','M7 4L20 12L7 20Z');$('play').ariaLabel='播放';lock?.release();reveal()};
v.onerror=()=>fail('无法读取视频。请点「选择视频」，选择手机能播放的全景 MP4。');
function play(){v.muted=false;v.play().catch(()=>fail('请点左下角播放，或重新选择全景 MP4。'))}
$('play').onclick=()=>v.paused?play():v.pause();
function load(file){
 v.pause();if(source)URL.revokeObjectURL(source);
 uploaded=-1;source=URL.createObjectURL(file);v.src=source;v.load();center()
}
function openPanorama(file,back){
 if(back){
  sensors=window.parent;
  const button=document.createElement('button');
  button.textContent='返回';
  button.onclick=()=>{
   v.pause();stopMotion();lock?.release();
   URL.revokeObjectURL(source);
   back()
  };
  $('brand').prepend(button)
 }
 body.classList.remove('empty');preview=false;load(file);
 $('title').textContent=file.name.replace(/\.[^.]+$/,'');
 if(!active)say(back?'全景视频可以转头看。要走动，请返回选择三维包。':'拖动环视，或开启陀螺仪。');
 play()
}
$('pick').onchange=e=>{
 const file=e.target.files[0];if(!file)return;
 e.target.value='';openPanorama(file)
};
addEventListener('resize',resize);resize();requestAnimationFrame(frame);
upload(harbor());
say(/MicroMessenger/i.test(navigator.userAgent)?'如无法转头，请点微信右上角「···」，选择在 Safari 中打开。':'拖动环视港口。所选视频仅在本机播放。');
