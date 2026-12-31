/*! See licenses.txt for third-party notices. */
(()=>{var jn=Object.create;var wn=Object.defineProperty;var ti=Object.getOwnPropertyDescriptor;var ei=Object.getOwnPropertyNames;var ni=Object.getPrototypeOf,ii=Object.prototype.hasOwnProperty;var ze=(R,t)=>()=>(R&&(t=R(R=0)),t);var Tn=(R,t)=>()=>(t||R((t={exports:{}}).exports,t),t.exports);var ri=(R,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of ei(t))!ii.call(R,a)&&a!==e&&wn(R,a,{get:()=>t[a],enumerable:!(n=ti(t,a))||n.enumerable});return R};var si=(R,t,e)=>(e=R!=null?jn(ni(R)):{},ri(t||!R||!R.__esModule?wn(e,"default",{value:R,enumerable:!0}):e,R));var An=Tn((ha,_e)=>{var A=A||{REVISION:"ALPHA"};(function(R){"use strict";var t=1192092896e-16,e=1e-37,n=256,a=512,u=1024,s=2048,h=4096,i=1,r=2,o=3,l=4,f=new Int32Array([-1,1,4,-1,4,-1,-1,-1,8,-1,-1,-1,-1,-1,-1,-1,8]),m=(function(){return function(w){return w&65280}})(),g=(function(){return function(w){return w&255}})(),c=(function(){return function(w){return f[(w&65280)>>8]}})(),p=0,d=1,x=2,_=3,y=1,v=1,b=2,S=(function(){function w(C,P){this.size=(C+7|0)&-8,typeof P>"u"?this.buffer=new ArrayBuffer(this.size):(this.buffer=P,this.size=P.length),this.u8=new Uint8Array(this.buffer),this.i32=new Int32Array(this.buffer),this.f32=new Float32Array(this.buffer),this.f64=new Float64Array(this.buffer)}return w})(),M=(function(){function w(C,P,L,I){this.type=m(L)|0,this.channel=g(L)|0,this.cols=C|0,this.rows=P|0,typeof I>"u"?this.allocate():(this.buffer=I,this.data=this.type&n?this.buffer.u8:this.type&a?this.buffer.i32:this.type&u?this.buffer.f32:this.buffer.f64)}return w.prototype.allocate=function(){delete this.data,delete this.buffer,this.buffer=new S(this.cols*c(this.type)*this.channel*this.rows),this.data=this.type&n?this.buffer.u8:this.type&a?this.buffer.i32:this.type&u?this.buffer.f32:this.buffer.f64},w.prototype.copy_to=function(C){for(var P=C.data,L=this.data,I=0,U=this.cols*this.rows*this.channel|0;I<U-4;I+=4)P[I]=L[I],P[I+1]=L[I+1],P[I+2]=L[I+2],P[I+3]=L[I+3];for(;I<U;++I)P[I]=L[I]},w.prototype.resize=function(C,P,L){typeof L>"u"&&(L=this.channel);var I=C*c(this.type)*L*P;I>this.buffer.size?(this.cols=C,this.rows=P,this.channel=L,this.allocate()):(this.cols=C,this.rows=P,this.channel=L)},w})(),T=(function(){function w(C){this.levels=C|0,this.data=new Array(C),this.pyrdown=A.imgproc.pyrdown}return w.prototype.allocate=function(C,P,L){for(var I=this.levels;--I>=0;)this.data[I]=new M(C>>I,P>>I,L)},w.prototype.build=function(C,P){typeof P>"u"&&(P=!0);var L=2,I=C,U=this.data[0];if(!P)for(var F=C.cols*C.rows;--F>=0;)U.data[F]=C.data[F];for(U=this.data[1],this.pyrdown(I,U);L<this.levels;++L)I=U,U=this.data[L],this.pyrdown(I,U)},w})(),E=(function(){function w(C,P,L,I,U){typeof C>"u"&&(C=0),typeof P>"u"&&(P=0),typeof L>"u"&&(L=0),typeof I>"u"&&(I=0),typeof U>"u"&&(U=-1),this.x=C,this.y=P,this.score=L,this.level=I,this.angle=U}return w})();R.U8_t=n,R.S32_t=a,R.F32_t=u,R.S64_t=s,R.F64_t=h,R.C1_t=i,R.C2_t=r,R.C3_t=o,R.C4_t=l,R.U8C1_t=n|i,R.U8C3_t=n|o,R.U8C4_t=n|l,R.F32C1_t=u|i,R.F32C2_t=u|r,R.S32C1_t=a|i,R.S32C2_t=a|r,R.EPSILON=t,R.FLT_MIN=e,R.COLOR_RGBA2GRAY=p,R.COLOR_RGB2GRAY=d,R.COLOR_BGRA2GRAY=x,R.COLOR_BGR2GRAY=_,R.BOX_BLUR_NOSCALE=y,R.SVD_U_T=v,R.SVD_V_T=b,R.get_data_type=m,R.get_channel=g,R.get_data_type_size=c,R.data_t=S,R.matrix_t=M,R.pyramid_t=T,R.keypoint_t=E})(A);(function(R){"use strict";var t=(function(){var e=(function(){function s(h){this.next=null,this.data=new A.data_t(h),this.size=this.data.size,this.buffer=this.data.buffer,this.u8=this.data.u8,this.i32=this.data.i32,this.f32=this.data.f32,this.f64=this.data.f64}return s.prototype.resize=function(h){delete this.data,this.data=new A.data_t(h),this.size=this.data.size,this.buffer=this.data.buffer,this.u8=this.data.u8,this.i32=this.data.i32,this.f32=this.data.f32,this.f64=this.data.f64},s})(),n,a,u=0;return{allocate:function(s,h){n=a=new e(h);for(var i=0;i<s;++i){var r=new e(h);a=a.next=r,u++}},get_buffer:function(s){var h=n;return n=n.next,u--,s>h.size&&h.resize(s),h},put_buffer:function(s){a=a.next=s,u++}}})();R.cache=t,t.allocate(30,640*4)})(A);(function(R){"use strict";var t=(function(){var e=new Int32Array(96);return{get_gaussian_kernel:function(n,a,u,s){var h=0,i=0,r=0,o=0,l=0,f=0,m=A.cache.get_buffer(n<<2),g=m.f32;if((n&1)==1&&n<=7&&a<=0)switch(n>>1){case 0:g[0]=1,f=1;break;case 1:g[0]=.25,g[1]=.5,g[2]=.25,f=1;break;case 2:g[0]=.0625,g[1]=.25,g[2]=.375,g[3]=.25,g[4]=.0625,f=1;break;case 3:g[0]=.03125,g[1]=.109375,g[2]=.21875,g[3]=.28125,g[4]=.21875,g[5]=.109375,g[6]=.03125,f=1;break}else for(o=a>0?a:((n-1)*.5-1)*.3+.8,l=-.5/(o*o);h<n;++h)i=h-(n-1)*.5,r=Math.exp(l*i*i),g[h]=r,f+=r;if(s&A.U8_t)for(f=256/f,h=0;h<n;++h)u[h]=g[h]*f+.5|0;else for(f=1/f,h=0;h<n;++h)u[h]=g[h]*f;A.cache.put_buffer(m)},perspective_4point_transform:function(n,a,u,s,h,i,r,o,l,f,m,g,c,p,d,x,_){var y=a,v=f,b=r,S=y*v*b,M=d,T=y*M,E=v*T,w=m,C=y*w,P=i,L=u,I=p,U=L*I,F=U*P,O=I*P*w,B=I*b,H=I*w,z=v*b,k=M*v,D=M*P,N=w*P,V=1/(B-H-z+k-D+N),J=y*I,X=L*P,q=b*y,G=M*q,Z=L*v,Y=U*w,j=L*w*P,nt=b*M*v,K=M*L,st=-(E-S+C*P-P*T-U*v+F-O+B*v)*V,rt=(S-E-J*b+J*w+F-v*X+D*v-O)*V,at=y,ot=(-w*T+G+Z*b-U*b+Y-j+D*w-nt)*V,pt=(-G+q*w-K*v+Y-j+K*P+nt-B*w)*V,yt=L,Rt=(-C+q+Z-X+H-B-k+D)*V,bt=(-T+C+U-Z+D-N-B+z)*V;y=s,v=g,b=l,S=y*v*b,M=_,T=y*M,E=v*T,w=c,C=y*w,P=o,L=h,I=x,U=L*I,F=U*P,O=I*P*w,B=I*b,H=I*w,z=v*b,k=M*v,D=M*P,N=w*P,V=1/(B-H-z+k-D+N),J=y*I,X=L*P,q=b*y,G=M*q,Z=L*v,Y=U*w,j=L*w*P,nt=b*M*v,K=M*L;var Ot=-(E-S+C*P-P*T-U*v+F-O+B*v)*V,xt=(S-E-J*b+J*w+F-v*X+D*v-O)*V,gt=y,It=(-w*T+G+Z*b-U*b+Y-j+D*w-nt)*V,Pt=(-G+q*w-K*v+Y-j+K*P+nt-B*w)*V,$t=L,Ft=(-C+q+Z-X+H-B-k+D)*V,Bt=(-T+C+U-Z+D-N-B+z)*V;v=pt-bt*yt,b=st*pt,S=st*yt,T=ot*rt,E=at*ot,C=rt*Rt;var he=at*Rt;I=1/(b-S*bt-T+E*bt+C*yt-he*pt),F=-ot+yt*Rt;var Mt=-ot*bt+pt*Rt;N=-rt+at*bt;var ee=st-he;X=st*bt-C,q=-rt*yt+at*pt;var zt=S-E,St=b-T;j=v*I;var wt=N*I,Tt=q*I,ht=n.data;ht[0]=Ot*j+xt*(F*I)-gt*(Mt*I),ht[1]=Ot*wt+xt*(ee*I)-gt*(X*I),ht[2]=-Ot*Tt-xt*(zt*I)+gt*(St*I),ht[3]=It*j+Pt*(F*I)-$t*(Mt*I),ht[4]=It*wt+Pt*(ee*I)-$t*(X*I),ht[5]=-It*Tt-Pt*(zt*I)+$t*(St*I),ht[6]=Ft*j+Bt*(F*I)-Mt*I,ht[7]=Ft*wt+Bt*(ee*I)-X*I,ht[8]=-Ft*Tt-Bt*(zt*I)+St*I},qsort:function(n,a,u,s){var h=7,i,r,o,l,f=0,m=0,g=0,c=0,p=0,d=0,x=0,_=0,y=0,v=0,b=0,S=0,M=0,T=0,E=0,w=0,C=0,P=0,L=e;if(!(u-a+1<=1))for(L[0]=a,L[1]=u;f>=0;)for(m=L[f<<1],g=L[(f<<1)+1],f--;;)if(p=g-m+1,p<=h){for(x=m+1;x<=g;x++)for(_=x;_>m&&s(n[_],n[_-1]);_--)i=n[_],n[_]=n[_-1],n[_-1]=i;break}else{for(P=0,v=m,S=g,T=m+(p>>1),p>40&&(y=p>>3,E=m,w=m+y,C=m+(y<<1),r=n[E],o=n[w],l=n[C],m=s(r,o)?s(o,l)?w:s(r,l)?C:E:s(l,o)?w:s(r,l)?E:C,E=T-y,w=T,C=T+y,r=n[E],o=n[w],l=n[C],T=s(r,o)?s(o,l)?w:s(r,l)?C:E:s(l,o)?w:s(r,l)?E:C,E=g-(y<<1),w=g-y,C=g,r=n[E],o=n[w],l=n[C],g=s(r,o)?s(o,l)?w:s(r,l)?C:E:s(l,o)?w:s(r,l)?E:C),E=m,w=T,C=g,r=n[E],o=n[w],l=n[C],T=s(r,o)?s(o,l)?w:s(r,l)?C:E:s(l,o)?w:s(r,l)?E:C,T!=v&&(i=n[T],n[T]=n[v],n[v]=i,T=v),m=b=v+1,g=M=S,r=n[T];;){for(;m<=g&&!s(r,n[m]);)s(n[m],r)||(m>b&&(i=n[b],n[b]=n[m],n[m]=i),P=1,b++),m++;for(;m<=g&&!s(n[g],r);)s(r,n[g])||(g<M&&(i=n[M],n[M]=n[g],n[g]=i),P=1,M--),g--;if(m>g)break;i=n[m],n[m]=n[g],n[g]=i,P=1,m++,g--}if(P==0){for(m=v,g=S,x=m+1;x<=g;x++)for(_=x;_>m&&s(n[_],n[_-1]);_--)i=n[_],n[_]=n[_-1],n[_-1]=i;break}for(p=Math.min(b-v,m-b),d=m-p|0,c=0;c<p;++c,++d)i=n[v+c],n[v+c]=n[d],n[d]=i;for(p=Math.min(S-M,M-g),d=S-p+1|0,c=0;c<p;++c,++d)i=n[m+c],n[m+c]=n[d],n[d]=i;if(p=m-b,d=M-g,p>1)d>1?p>d?(++f,L[f<<1]=v,L[(f<<1)+1]=v+p-1,m=S-d+1,g=S):(++f,L[f<<1]=S-d+1,L[(f<<1)+1]=S,m=v,g=v+p-1):(m=v,g=v+p-1);else if(d>1)m=S-d+1,g=S;else break}},median:function(n,a,u){for(var s,h=0,i=0,r=0,o=a+u>>1;;){if(u<=a)return n[o];if(u==a+1)return n[a]>n[u]&&(s=n[a],n[a]=n[u],n[u]=s),n[o];for(h=a+u>>1,n[h]>n[u]&&(s=n[h],n[h]=n[u],n[u]=s),n[a]>n[u]&&(s=n[a],n[a]=n[u],n[u]=s),n[h]>n[a]&&(s=n[h],n[h]=n[a],n[a]=s),i=a+1,s=n[h],n[h]=n[i],n[i]=s,r=u;;){do++i;while(n[a]>n[i]);do--r;while(n[r]>n[a]);if(r<i)break;s=n[i],n[i]=n[r],n[r]=s}s=n[a],n[a]=n[r],n[r]=s,r<=o?a=i:r>=o&&(u=r-1)}return 0}}})();R.math=t})(A);(function(R){"use strict";var t=(function(){return{identity:function(e,n){typeof n>"u"&&(n=1);for(var a=e.data,u=e.rows,s=e.cols,h=s+1|0,i=u*s,r=i;--i>=0;)a[i]=0;for(i=r,r=0;r<i;)a[r]=n,r=r+h},transpose:function(e,n){for(var a=0,u=0,s=n.rows,h=n.cols,i=0,r=0,o=0,l=n.data,f=e.data;a<s;r+=1,i+=h,a++)for(o=r,u=0;u<h;o+=s,u++)f[o]=l[i+u]},multiply:function(e,n,a){for(var u=0,s=0,h=0,i=0,r=0,o=0,l=0,f=0,m=n.cols,g=n.rows,c=a.cols,p=n.data,d=a.data,x=e.data,_=0;u<g;i+=m,u++)for(l=0,s=0;s<c;f++,l++,s++){for(o=l,r=i,_=0,h=0;h<m;r++,o+=c,h++)_+=p[r]*d[o];x[f]=_}},multiply_ABt:function(e,n,a){for(var u=0,s=0,h=0,i=0,r=0,o=0,l=0,f=n.cols,m=n.rows,g=a.rows,c=n.data,p=a.data,d=e.data,x=0;u<m;i+=f,u++)for(o=0,s=0;s<g;l++,s++){for(r=i,x=0,h=0;h<f;r++,o++,h++)x+=c[r]*p[o];d[l]=x}},multiply_AtB:function(e,n,a){for(var u=0,s=0,h=0,i=0,r=0,o=0,l=0,f=0,m=n.cols,g=n.rows,c=a.cols,p=n.data,d=a.data,x=e.data,_=0;u<m;i++,u++)for(l=0,s=0;s<c;f++,l++,s++){for(o=l,r=i,_=0,h=0;h<g;r+=m,o+=c,h++)_+=p[r]*d[o];x[f]=_}},multiply_AAt:function(e,n){for(var a=0,u=0,s=0,h=0,i=0,r=0,o=0,l=0,f=0,m=n.cols,g=n.rows,c=n.data,p=e.data,d=0;a<g;h+=g+1,i=r,a++)for(l=h,f=h,o=i,u=a;u<g;l++,f+=g,u++){for(r=i,d=0,s=0;s<m;s++)d+=c[r++]*c[o++];p[l]=d,p[f]=d}},multiply_AtA:function(e,n){for(var a=0,u=0,s=0,h=0,i=0,r=0,o=0,l=0,f=0,m=n.cols,g=n.rows,c=n.data,p=e.data,d=0;a<m;o+=m,a++)for(h=a,f=o+a,l=f,u=a;u<m;l++,f+=m,u++){for(i=h,r=u,d=0,s=0;s<g;i+=m,r+=m,s++)d+=c[i]*c[r];p[l]=d,p[f]=d}},identity_3x3:function(e,n){typeof n>"u"&&(n=1);var a=e.data;a[0]=a[4]=a[8]=n,a[1]=a[2]=a[3]=0,a[5]=a[6]=a[7]=0},invert_3x3:function(e,n){var a=e.data,u=n.data,s=a[4],h=a[8],i=a[5],r=a[7],o=a[0],l=o*s,f=o*i,m=a[3],g=a[1],c=m*g,p=a[2],d=m*p,x=a[6],_=x*g,y=x*p,v=1/(l*h-f*r-c*h+d*r+_*i-y*s);u[0]=(s*h-i*r)*v,u[1]=-(g*h-p*r)*v,u[2]=-(-g*i+p*s)*v,u[3]=-(m*h-i*x)*v,u[4]=(o*h-y)*v,u[5]=-(f-d)*v,u[6]=-(-m*r+s*x)*v,u[7]=-(o*r-_)*v,u[8]=(l-c)*v},multiply_3x3:function(e,n,a){var u=e.data,s=n.data,h=a.data,i=s[0],r=s[1],o=s[2],l=s[3],f=s[4],m=s[5],g=s[6],c=s[7],p=s[8],d=h[0],x=h[1],_=h[2],y=h[3],v=h[4],b=h[5],S=h[6],M=h[7],T=h[8];u[0]=i*d+r*y+o*S,u[1]=i*x+r*v+o*M,u[2]=i*_+r*b+o*T,u[3]=l*d+f*y+m*S,u[4]=l*x+f*v+m*M,u[5]=l*_+f*b+m*T,u[6]=g*d+c*y+p*S,u[7]=g*x+c*v+p*M,u[8]=g*_+c*b+p*T},mat3x3_determinant:function(e){var n=e.data;return n[0]*n[4]*n[8]-n[0]*n[5]*n[7]-n[3]*n[1]*n[8]+n[3]*n[2]*n[7]+n[6]*n[1]*n[5]-n[6]*n[2]*n[4]},determinant_3x3:function(e,n,a,u,s,h,i,r,o){return e*s*o-e*h*r-u*n*o+u*a*r+i*n*h-i*a*s}}})();R.matmath=t})(A);(function(R){"use strict";var t=(function(){var e=function(s,h,i,r){r=s[h],s[h]=s[i],s[i]=r},n=function(s,h){return s=Math.abs(s),h=Math.abs(h),s>h?(h/=s,s*Math.sqrt(1+h*h)):h>0?(s/=h,h*Math.sqrt(1+s*s)):0},a=function(s,h,i,r,o,l){var f=A.EPSILON,m=0,g=0,c=0,p=0,d=0,x=0,_=0,y=0,v=0,b=l*l*30,S=0,M=0,T=0,E=0,w=0,C=0,P=0,L=0,I=0,U=A.cache.get_buffer(l<<2),F=A.cache.get_buffer(l<<2),O=U.i32,B=F.i32;if(r)for(;m<l;m++){for(c=m*o,g=0;g<l;g++)r[c+g]=0;r[c+m]=1}for(c=0;c<l;c++){if(i[c]=s[(h+1)*c],c<l-1){for(p=c+1,S=Math.abs(s[h*c+p]),m=c+2;m<l;m++)M=Math.abs(s[h*c+m]),S<M&&(S=M,p=m);O[c]=p}if(c>0){for(p=0,S=Math.abs(s[c]),m=1;m<c;m++)M=Math.abs(s[h*m+c]),S<M&&(S=M,p=m);B[c]=p}}if(l>1)for(;v<b;v++){for(c=0,S=Math.abs(s[O[0]]),m=1;m<l-1;m++)M=Math.abs(s[h*m+O[m]]),S<M&&(S=M,c=m);for(d=O[c],m=1;m<l;m++)M=Math.abs(s[h*B[m]+m]),S<M&&(S=M,c=B[m],d=m);if(T=s[h*c+d],Math.abs(T)<=f)break;for(E=(i[d]-i[c])*.5,w=Math.abs(E)+n(T,E),C=n(T,w),P=w/C,C=T/C,w=T/w*T,E<0&&(C=-C,w=-w),s[h*c+d]=0,i[c]-=w,i[d]+=w,m=0;m<c;m++)_=h*m+c,y=h*m+d,L=s[_],I=s[y],s[_]=L*P-I*C,s[y]=L*C+I*P;for(m=c+1;m<d;m++)_=h*c+m,y=h*m+d,L=s[_],I=s[y],s[_]=L*P-I*C,s[y]=L*C+I*P;for(m=d+1,_=h*c+m,y=h*d+m;m<l;m++,_++,y++)L=s[_],I=s[y],s[_]=L*P-I*C,s[y]=L*C+I*P;if(r)for(_=o*c,y=o*d,m=0;m<l;m++,_++,y++)L=r[_],I=r[y],r[_]=L*P-I*C,r[y]=L*C+I*P;for(g=0;g<2;g++){if(x=g==0?c:d,x<l-1){for(p=x+1,S=Math.abs(s[h*x+p]),m=x+2;m<l;m++)M=Math.abs(s[h*x+m]),S<M&&(S=M,p=m);O[x]=p}if(x>0){for(p=0,S=Math.abs(s[x]),m=1;m<x;m++)M=Math.abs(s[h*m+x]),S<M&&(S=M,p=m);B[x]=p}}}for(c=0;c<l-1;c++){for(p=c,m=c+1;m<l;m++)i[p]<i[m]&&(p=m);if(c!=p&&(e(i,p,c,S),r))for(m=0;m<l;m++)e(r,o*p+m,o*c+m,S)}A.cache.put_buffer(U),A.cache.put_buffer(F)},u=function(s,h,i,r,o,l,f,m){for(var g=A.EPSILON*2,c=A.FLT_MIN,p=0,d=0,x=0,_=0,y=Math.max(l,30),v=0,b=0,S=0,M=0,T=0,E=0,w=0,C=0,P=0,L=0,I=0,U=0,F=0,O=0,B=0,H=0,z=0,k=4660,D=0,N=0,V=0,J=A.cache.get_buffer(f<<3),X=J.f64;p<f;p++){for(x=0,I=0;x<l;x++)C=s[p*h+x],I+=C*C;if(X[p]=I,r){for(x=0;x<f;x++)r[p*o+x]=0;r[p*o+p]=1}}for(;_<y;_++){for(T=0,p=0;p<f-1;p++)for(d=p+1;d<f;d++){for(v=p*h|0,b=d*h|0,B=X[p],H=0,z=X[d],x=2,H+=s[v]*s[b],H+=s[v+1]*s[b+1];x<l;x++)H+=s[v+x]*s[b+x];if(!(Math.abs(H)<=g*Math.sqrt(B*z))){for(H*=2,U=B-z,F=n(H,U),U<0?(O=(F-U)*.5,w=Math.sqrt(O/F),E=H/(F*w*2)):(E=Math.sqrt((F+U)/(F*2)),w=H/(F*E*2)),B=0,z=0,x=2,P=E*s[v]+w*s[b],L=-w*s[v]+E*s[b],s[v]=P,s[b]=L,B+=P*P,z+=L*L,P=E*s[v+1]+w*s[b+1],L=-w*s[v+1]+E*s[b+1],s[v+1]=P,s[b+1]=L,B+=P*P,z+=L*L;x<l;x++)P=E*s[v+x]+w*s[b+x],L=-w*s[v+x]+E*s[b+x],s[v+x]=P,s[b+x]=L,B+=P*P,z+=L*L;if(X[p]=B,X[d]=z,T=1,r)for(S=p*o|0,M=d*o|0,x=2,P=E*r[S]+w*r[M],L=-w*r[S]+E*r[M],r[S]=P,r[M]=L,P=E*r[S+1]+w*r[M+1],L=-w*r[S+1]+E*r[M+1],r[S+1]=P,r[M+1]=L;x<f;x++)P=E*r[S+x]+w*r[M+x],L=-w*r[S+x]+E*r[M+x],r[S+x]=P,r[M+x]=L}}if(T==0)break}for(p=0;p<f;p++){for(x=0,I=0;x<l;x++)C=s[p*h+x],I+=C*C;X[p]=Math.sqrt(I)}for(p=0;p<f-1;p++){for(d=p,x=p+1;x<f;x++)X[d]<X[x]&&(d=x);if(p!=d&&(e(X,p,d,I),r)){for(x=0;x<l;x++)e(s,p*h+x,d*h+x,C);for(x=0;x<f;x++)e(r,p*o+x,d*o+x,C)}}for(p=0;p<f;p++)i[p]=X[p];if(!r){A.cache.put_buffer(J);return}for(p=0;p<m;p++){for(I=p<f?X[p]:0;I<=c;){for(N=1/l,x=0;x<l;x++)k=k*214013+2531011,D=(k>>16&32767&256)!=0?N:-N,s[p*h+x]=D;for(_=0;_<2;_++)for(d=0;d<p;d++){for(I=0,x=0;x<l;x++)I+=s[p*h+x]*s[d*h+x];for(V=0,x=0;x<l;x++)C=s[p*h+x]-I*s[d*h+x],s[p*h+x]=C,V+=Math.abs(C);for(V=V?1/V:0,x=0;x<l;x++)s[p*h+x]*=V}for(I=0,x=0;x<l;x++)C=s[p*h+x],I+=C*C;I=Math.sqrt(I)}for(w=1/I,x=0;x<l;x++)s[p*h+x]*=w}A.cache.put_buffer(J)};return{lu_solve:function(s,h){var i=0,r=0,o=0,l=1,f=s.cols,m=s.data,g=h.data,c,p,d,x;for(i=0;i<f;i++){for(o=i,r=i+1;r<f;r++)Math.abs(m[r*f+i])>Math.abs(m[o*f+i])&&(o=r);if(Math.abs(m[o*f+i])<A.EPSILON)return 0;if(o!=i){for(r=i;r<f;r++)e(m,i*f+r,o*f+r,c);e(g,i,o,c),l=-l}for(d=-1/m[i*f+i],r=i+1;r<f;r++){for(p=m[r*f+i]*d,o=i+1;o<f;o++)m[r*f+o]+=p*m[i*f+o];g[r]+=p*g[i]}m[i*f+i]=-d}for(i=f-1;i>=0;i--){for(x=g[i],o=i+1;o<f;o++)x-=m[i*f+o]*g[o];g[i]=x*m[i*f+i]}return 1},cholesky_solve:function(s,h){var i=0,r=0,o=0,l=0,f=0,m=0,g=0,c=s.cols,p=s.data,d=h.data,x,_;for(i=0;i<c;i++)for(_=1,l=i*c,f=l,r=i;r<c;r++){for(x=p[f+i],o=0;o<i;o++)x-=p[o*c+i]*p[f+o];if(r==i){if(p[f+i]=x,x==0)return 0;_=1/x}else p[l+r]=x,p[f+i]=x*_;f=f+c}for(l=0,m=0;m<c;m++){for(x=d[m],g=0;g<m;g++)x-=p[l+g]*d[g];d[m]=x,l=l+c}for(l=0,m=0;m<c;m++)d[m]/=p[l+m],l=l+c;for(m=c-1;m>=0;m--){for(x=d[m],g=m+1,l=g*c;g<c;g++)x-=p[l+m]*d[g],l=l+c;d[m]=x}return 1},svd_decompose:function(s,h,i,r,o){typeof o>"u"&&(o=0);var l=0,f=0,m=0,g=s.rows,c=s.cols,p=g,d=c,x=s.type|A.C1_t;p<d&&(l=1,f=p,p=d,d=f);var _=A.cache.get_buffer(p*p<<3),y=A.cache.get_buffer(d<<3),v=A.cache.get_buffer(d*d<<3),b=new A.matrix_t(p,p,x,_.data),S=new A.matrix_t(1,d,x,y.data),M=new A.matrix_t(d,d,x,v.data);if(l==0)A.matmath.transpose(b,s);else{for(f=0;f<c*g;f++)b.data[f]=s.data[f];for(;f<d*p;f++)b.data[f]=0}if(u(b.data,p,S.data,M.data,d,p,d,p),h){for(f=0;f<d;f++)h.data[f]=S.data[f];for(;f<c;f++)h.data[f]=0}if(l==0){if(i&&o&A.SVD_U_T)for(f=p*p;--f>=0;)i.data[f]=b.data[f];else i&&A.matmath.transpose(i,b);if(r&&o&A.SVD_V_T)for(f=d*d;--f>=0;)r.data[f]=M.data[f];else r&&A.matmath.transpose(r,M)}else{if(i&&o&A.SVD_U_T)for(f=d*d;--f>=0;)i.data[f]=M.data[f];else i&&A.matmath.transpose(i,M);if(r&&o&A.SVD_V_T)for(f=p*p;--f>=0;)r.data[f]=b.data[f];else r&&A.matmath.transpose(r,b)}A.cache.put_buffer(_),A.cache.put_buffer(y),A.cache.put_buffer(v)},svd_solve:function(s,h,i){var r=0,o=0,l=0,f=0,m=0,g=s.rows,c=s.cols,p=0,d=0,x=0,_=s.type|A.C1_t,y=A.cache.get_buffer(g*g<<3),v=A.cache.get_buffer(c<<3),b=A.cache.get_buffer(c*c<<3),S=new A.matrix_t(g,g,_,y.data),M=new A.matrix_t(1,c,_,v.data),T=new A.matrix_t(c,c,_,b.data),E=i.data,w=S.data,C=M.data,P=T.data;for(this.svd_decompose(s,M,S,T,0),x=A.EPSILON*C[0]*c;r<c;r++,m+=c){for(d=0,o=0;o<c;o++)if(C[o]>x){for(l=0,p=0,f=0;l<g;l++,f+=c)p+=w[f+o]*E[l];d+=p*P[m+o]/C[o]}h.data[r]=d}A.cache.put_buffer(y),A.cache.put_buffer(v),A.cache.put_buffer(b)},svd_invert:function(s,h){var i=0,r=0,o=0,l=0,f=0,m=0,g=h.rows,c=h.cols,p=0,d=0,x=h.type|A.C1_t,_=A.cache.get_buffer(g*g<<3),y=A.cache.get_buffer(c<<3),v=A.cache.get_buffer(c*c<<3),b=new A.matrix_t(g,g,x,_.data),S=new A.matrix_t(1,c,x,y.data),M=new A.matrix_t(c,c,x,v.data),T=s.data,E=b.data,w=S.data,C=M.data;for(this.svd_decompose(h,S,b,M,0),d=A.EPSILON*w[0]*c;i<c;i++,f+=c)for(r=0,l=0;r<g;r++,m++){for(o=0,p=0;o<c;o++,l++)w[o]>d&&(p+=C[f+o]*E[l]/w[o]);T[m]=p}A.cache.put_buffer(_),A.cache.put_buffer(y),A.cache.put_buffer(v)},eigenVV:function(s,h,i){for(var r=s.cols,o=r*r,l=s.type|A.C1_t,f=A.cache.get_buffer(r*r<<3),m=A.cache.get_buffer(r<<3),g=new A.matrix_t(r,r,l,f.data),c=new A.matrix_t(1,r,l,m.data);--o>=0;)g.data[o]=s.data[o];if(a(g.data,r,c.data,h?h.data:null,r,r),i)for(;--r>=0;)i.data[r]=c.data[r];A.cache.put_buffer(f),A.cache.put_buffer(m)}}})();R.linalg=t})(A);(function(R){"use strict";var t=(function(){var a=function(c){return c*c},u=function(c,p,d,x,_){for(var y=0,v=0,b=0,S=0,M=0,T=0,E=0,w=0,C=0,P=0,L=0;y<_;++y)v+=c[y].x,b+=c[y].y,T+=p[y].x,E+=p[y].y;for(v/=_,b/=_,T/=_,E/=_,y=0;y<_;++y)P=c[y].x-v,L=c[y].y-b,S+=Math.sqrt(P*P+L*L),P=p[y].x-T,L=p[y].y-E,w+=Math.sqrt(P*P+L*L);S/=_,w/=_,M=Math.SQRT2/S,C=Math.SQRT2/w,d[0]=d[4]=M,d[2]=-v*M,d[5]=-b*M,d[1]=d[3]=d[6]=d[7]=0,d[8]=1,x[0]=x[4]=C,x[2]=-T*C,x[5]=-E*C,x[1]=x[3]=x[6]=x[7]=0,x[8]=1},s=function(c,p){for(var d=0,x=0,_=p-1|0,y=0,v=0,b=0,S=0;d<_;++d)for(y=c[d].x-c[_].x,v=c[d].y-c[_].y,x=0;x<d;++x)if(b=c[x].x-c[_].x,S=c[x].y-c[_].y,Math.abs(b*v-S*y)<=A.EPSILON*(Math.abs(y)+Math.abs(v)+Math.abs(b)+Math.abs(S)))return!0;return!1},h=new A.matrix_t(3,3,A.F32_t|A.C1_t),i=new A.matrix_t(3,3,A.F32_t|A.C1_t),r=new A.matrix_t(6,6,A.F32_t|A.C1_t),o=new A.matrix_t(6,1,A.F32_t|A.C1_t),l=(function(){function c(){}return c.prototype.run=function(p,d,x,_){var y=0,v=0,b=x.type|A.C1_t,S=x.data,M=h.data,T=i.data,E,w,C=0,P=0;u(p,d,M,T,_);for(var L=A.cache.get_buffer(2*_*6<<3),I=A.cache.get_buffer(2*_<<3),U=new A.matrix_t(6,2*_,b,L.data),F=new A.matrix_t(1,2*_,b,I.data),O=U.data,B=F.data;y<_;++y)E=p[y],w=d[y],C=M[0]*E.x+M[1]*E.y+M[2],P=M[3]*E.x+M[4]*E.y+M[5],v=y*2*6,O[v]=C,O[v+1]=P,O[v+2]=1,O[v+3]=0,O[v+4]=0,O[v+5]=0,v+=6,O[v]=0,O[v+1]=0,O[v+2]=0,O[v+3]=C,O[v+4]=P,O[v+5]=1,B[y<<1]=T[0]*w.x+T[1]*w.y+T[2],B[(y<<1)+1]=T[3]*w.x+T[4]*w.y+T[5];return A.matmath.multiply_AtA(r,U),A.matmath.multiply_AtB(o,U,F),A.linalg.lu_solve(r,o),S[0]=o.data[0],S[1]=o.data[1],S[2]=o.data[2],S[3]=o.data[3],S[4]=o.data[4],S[5]=o.data[5],S[6]=0,S[7]=0,S[8]=1,A.matmath.invert_3x3(i,i),A.matmath.multiply_3x3(x,i,x),A.matmath.multiply_3x3(x,x,h),A.cache.put_buffer(L),A.cache.put_buffer(I),1},c.prototype.error=function(p,d,x,_,y){for(var v=0,b,S,M=x.data;v<y;++v)b=p[v],S=d[v],_[v]=a(S.x-M[0]*b.x-M[1]*b.y-M[2])+a(S.y-M[3]*b.x-M[4]*b.y-M[5])},c.prototype.check_subset=function(p,d,x){return!0},c})(),f=new A.matrix_t(9,9,A.F32_t|A.C1_t),m=new A.matrix_t(9,9,A.F32_t|A.C1_t),g=(function(){function c(){}return c.prototype.run=function(p,d,x,_){for(var y=0,v=0,b=x.data,S=h.data,M=i.data,T=f.data,E=m.data,w=0,C=0,P=0,L=0,I=0,U=0,F=0,O=0,B=0,H=0,z=0,k=0;y<_;++y)F+=d[y].x,O+=d[y].y,z+=p[y].x,k+=p[y].y;for(F/=_,O/=_,z/=_,k/=_,y=0;y<_;++y)I+=Math.abs(d[y].x-F),U+=Math.abs(d[y].y-O),B+=Math.abs(p[y].x-z),H+=Math.abs(p[y].y-k);if(Math.abs(I)<A.EPSILON||Math.abs(U)<A.EPSILON||Math.abs(B)<A.EPSILON||Math.abs(H)<A.EPSILON)return 0;for(I=_/I,U=_/U,B=_/B,H=_/H,S[0]=B,S[1]=0,S[2]=-z*B,S[3]=0,S[4]=H,S[5]=-k*H,S[6]=0,S[7]=0,S[8]=1,M[0]=1/I,M[1]=0,M[2]=F,M[3]=0,M[4]=1/U,M[5]=O,M[6]=0,M[7]=0,M[8]=1,y=81;--y>=0;)T[y]=0;for(y=0;y<_;++y)w=(d[y].x-F)*I,C=(d[y].y-O)*U,P=(p[y].x-z)*B,L=(p[y].y-k)*H,T[0]+=P*P,T[1]+=P*L,T[2]+=P,T[6]+=P*-w*P,T[7]+=P*-w*L,T[8]+=P*-w,T[10]+=L*L,T[11]+=L,T[15]+=L*-w*P,T[16]+=L*-w*L,T[17]+=L*-w,T[20]+=1,T[24]+=-w*P,T[25]+=-w*L,T[26]+=-w,T[30]+=P*P,T[31]+=P*L,T[32]+=P,T[33]+=P*-C*P,T[34]+=P*-C*L,T[35]+=P*-C,T[40]+=L*L,T[41]+=L,T[42]+=L*-C*P,T[43]+=L*-C*L,T[44]+=L*-C,T[50]+=1,T[51]+=-C*P,T[52]+=-C*L,T[53]+=-C,T[60]+=-w*P*-w*P+-C*P*-C*P,T[61]+=-w*P*-w*L+-C*P*-C*L,T[62]+=-w*P*-w+-C*P*-C,T[70]+=-w*L*-w*L+-C*L*-C*L,T[71]+=-w*L*-w+-C*L*-C,T[80]+=-w*-w+-C*-C;for(y=0;y<9;++y)for(v=0;v<y;++v)T[y*9+v]=T[v*9+y];return A.linalg.eigenVV(f,m),b[0]=E[72],b[1]=E[73],b[2]=E[74],b[3]=E[75],b[4]=E[76],b[5]=E[77],b[6]=E[78],b[7]=E[79],b[8]=E[80],A.matmath.multiply_3x3(x,i,x),A.matmath.multiply_3x3(x,x,h),w=1/b[8],b[0]*=w,b[1]*=w,b[2]*=w,b[3]*=w,b[4]*=w,b[5]*=w,b[6]*=w,b[7]*=w,b[8]=1,1},c.prototype.error=function(p,d,x,_,y){for(var v=0,b,S,M=0,T=0,E=0,w=x.data;v<y;++v)b=p[v],S=d[v],M=1/(w[6]*b.x+w[7]*b.y+1),T=(w[0]*b.x+w[1]*b.y+w[2])*M-S.x,E=(w[3]*b.x+w[4]*b.y+w[5])*M-S.y,_[v]=T*T+E*E},c.prototype.check_subset=function(p,d,x){if(x==4){var _=0,y=p[0],v=p[1],b=p[2],S=p[3],M=d[0],T=d[1],E=d[2],w=d[3],C=y.x,P=y.y,L=1,I=v.x,U=v.y,F=1,O=b.x,B=b.y,H=1,z=M.x,k=M.y,D=1,N=T.x,V=T.y,J=1,X=E.x,q=E.y,G=1,Z=A.matmath.determinant_3x3(C,P,L,I,U,F,O,B,H),Y=A.matmath.determinant_3x3(z,k,D,N,V,J,X,q,G);if(Z*Y<0&&_++,C=v.x,P=v.y,I=b.x,U=b.y,O=S.x,B=S.y,z=T.x,k=T.y,N=E.x,V=E.y,X=w.x,q=w.y,Z=A.matmath.determinant_3x3(C,P,L,I,U,F,O,B,H),Y=A.matmath.determinant_3x3(z,k,D,N,V,J,X,q,G),Z*Y<0&&_++,C=y.x,P=y.y,I=b.x,U=b.y,O=S.x,B=S.y,z=M.x,k=M.y,N=E.x,V=E.y,X=w.x,q=w.y,Z=A.matmath.determinant_3x3(C,P,L,I,U,F,O,B,H),Y=A.matmath.determinant_3x3(z,k,D,N,V,J,X,q,G),Z*Y<0&&_++,C=y.x,P=y.y,I=v.x,U=v.y,O=S.x,B=S.y,z=M.x,k=M.y,N=T.x,V=T.y,X=w.x,q=w.y,Z=A.matmath.determinant_3x3(C,P,L,I,U,F,O,B,H),Y=A.matmath.determinant_3x3(z,k,D,N,V,J,X,q,G),Z*Y<0&&_++,_!=0&&_!=4)return!1}return!0},c})();return{affine2d:l,homography2d:g}})(),e=(function(){function a(u,s,h,i){typeof u>"u"&&(u=0),typeof s>"u"&&(s=.5),typeof h>"u"&&(h=.5),typeof i>"u"&&(i=.99),this.size=u,this.thresh=s,this.eps=h,this.prob=i}return a.prototype.update_iters=function(u,s){var h=Math.log(1-this.prob),i=Math.log(1-Math.pow(1-u,this.size));return(i>=0||-h>=s*-i?s:Math.round(h/i))|0},a})(),n=(function(){var a=function(s,h,i,r,o,l,f){for(var m=1e3,g=[],c=0,p=0,d=0,x=0,_=!1;d<m;++d){for(c=0;c<r&&d<m;){for(_=!1,x=0;!_;)for(_=!0,x=g[c]=Math.floor(Math.random()*o)|0,p=0;p<c;++p)if(x==g[p]){_=!1;break}if(l[c]=h[x],f[c]=i[x],!s.check_subset(l,f,c+1)){d++;continue}++c}break}return c==r&&d<m},u=function(s,h,i,r,o,l,f,m){var g=0,c=0,p=0,d=l*l;for(s.error(i,r,h,f,o);c<o;++c)p=f[c]<=d,m[c]=p,g+=p;return g};return{ransac:function(s,h,i,r,o,l,f,m){if(typeof m>"u"&&(m=1e3),o<s.size)return!1;var g=s.size,c=m,p=0,d=!1,x=[],_=[],y=!1,v=l.cols,b=l.rows,S=l.type|A.C1_t,M=A.cache.get_buffer(v*b<<3),T=A.cache.get_buffer(o),E=A.cache.get_buffer(o<<2),w=new A.matrix_t(v,b,S,M.data),C=new A.matrix_t(o,1,A.U8C1_t,T.data),P=-1,L=0,I=0,U=E.f32;if(o==g){if(h.run(i,r,w,o)<=0)return A.cache.put_buffer(M),A.cache.put_buffer(T),A.cache.put_buffer(E),!1;if(w.copy_to(l),f)for(;--o>=0;)f.data[o]=1;return A.cache.put_buffer(M),A.cache.put_buffer(T),A.cache.put_buffer(E),!0}for(;p<c;++p){if(y=a(h,i,r,g,o,x,_),!y){if(p==0)return A.cache.put_buffer(M),A.cache.put_buffer(T),A.cache.put_buffer(E),!1;break}I=h.run(x,_,w,g),!(I<=0)&&(L=u(h,w,i,r,o,s.thresh,U,C.data),L>Math.max(P,g-1)&&(w.copy_to(l),P=L,f&&C.copy_to(f),c=s.update_iters((o-L)/o,c),d=!0))}return A.cache.put_buffer(M),A.cache.put_buffer(T),A.cache.put_buffer(E),d},lmeds:function(s,h,i,r,o,l,f,m){if(typeof m>"u"&&(m=1e3),o<s.size)return!1;var g=s.size,c=m,p=0,d=!1,x=[],_=[],y=!1,v=l.cols,b=l.rows,S=l.type|A.C1_t,M=A.cache.get_buffer(v*b<<3),T=A.cache.get_buffer(o),E=A.cache.get_buffer(o<<2),w=new A.matrix_t(v,b,S,M.data),C=new A.matrix_t(o,1,A.U8_t|A.C1_t,T.data),P=0,L=0,I=E.f32,U=1e9,F=0,O=0;if(s.eps=.45,c=s.update_iters(s.eps,c),o==g){if(h.run(i,r,w,o)<=0)return A.cache.put_buffer(M),A.cache.put_buffer(T),A.cache.put_buffer(E),!1;if(w.copy_to(l),f)for(;--o>=0;)f.data[o]=1;return A.cache.put_buffer(M),A.cache.put_buffer(T),A.cache.put_buffer(E),!0}for(;p<c;++p){if(y=a(h,i,r,g,o,x,_),!y){if(p==0)return A.cache.put_buffer(M),A.cache.put_buffer(T),A.cache.put_buffer(E),!1;break}L=h.run(x,_,w,g),!(L<=0)&&(h.error(i,r,w,I,o),O=A.math.median(I,0,o-1),O<U&&(U=O,w.copy_to(l),d=!0))}return d&&(F=2.5*1.4826*(1+5/(o-g))*Math.sqrt(U),F=Math.max(F,.001),P=u(h,l,i,r,o,F,I,C.data),f&&C.copy_to(f),d=P>=g),A.cache.put_buffer(M),A.cache.put_buffer(T),A.cache.put_buffer(E),d}}})();R.ransac_params_t=e,R.motion_model=t,R.motion_estimator=n})(A);(function(R){"use strict";var t=(function(){var e=function(s,h,i,r){for(var o=0,l=s.channel,f=s.cols,m=s.rows,g=s.data,c=h.data,p=f/i,d=m/r,x=p*d*65536|0,_=0,y=0,v=0,b=0,S=0,M=0,T=0,E=0,w=0,C=0,P=0,L=0,I=0,U=0,F=0,O=0,B=A.cache.get_buffer(i*l<<2),H=A.cache.get_buffer(i*l<<2),z=A.cache.get_buffer(f*2*3<<2),k=B.i32,D=H.i32,N=z.i32;_<i;_++){for(w=_*p,C=w+p,S=w+1-1e-6|0,M=C|0,S=Math.min(S,f-1),M=Math.min(M,f-1),S>w&&(N[E++]=_*l|0,N[E++]=(S-1)*l|0,N[E++]=(S-w)*256|0,o++),v=S;v<M;v++)o++,N[E++]=_*l|0,N[E++]=v*l|0,N[E++]=256;C-M>.001&&(o++,N[E++]=_*l|0,N[E++]=M*l|0,N[E++]=(C-M)*256|0)}for(_=0;_<i*l;_++)k[_]=D[_]=0;for(y=0,b=0;b<m;b++){for(P=f*b,E=0;E<o;E++)for(I=N[E*3],S=N[E*3+1],U=N[E*3+2],T=0;T<l;T++)k[I+T]+=g[P+S+T]*U;if((y+1)*d<=b+1||b==m-1){if(F=Math.max(b+1-(y+1)*d,0)*256|0,O=256-F,L=i*y,F<=0)for(_=0;_<i*l;_++)c[L+_]=Math.min(Math.max((D[_]+k[_]*256)/x,0),255),D[_]=k[_]=0;else for(_=0;_<i*l;_++)c[L+_]=Math.min(Math.max((D[_]+k[_]*O)/x,0),255),D[_]=k[_]*F,k[_]=0;y++}else for(_=0;_<i*l;_++)D[_]+=k[_]*256,k[_]=0}A.cache.put_buffer(H),A.cache.put_buffer(B),A.cache.put_buffer(z)},n=function(s,h,i,r){for(var o=0,l=s.channel,f=s.cols,m=s.rows,g=s.data,c=h.data,p=f/i,d=m/r,x=1/(p*d),_=0,y=0,v=0,b=0,S=0,M=0,T=0,E=0,w=0,C=0,P=0,L=0,I=0,U=0,F=0,O=0,B=A.cache.get_buffer(i*l<<2),H=A.cache.get_buffer(i*l<<2),z=A.cache.get_buffer(f*2*3<<2),k=B.f32,D=H.f32,N=z.f32;_<i;_++){for(w=_*p,C=w+p,S=w+1-1e-6|0,M=C|0,S=Math.min(S,f-1),M=Math.min(M,f-1),S>w&&(o++,N[E++]=(S-1)*l|0,N[E++]=_*l|0,N[E++]=(S-w)*x),v=S;v<M;v++)o++,N[E++]=v*l|0,N[E++]=_*l|0,N[E++]=x;C-M>.001&&(o++,N[E++]=M*l|0,N[E++]=_*l|0,N[E++]=(C-M)*x)}for(_=0;_<i*l;_++)k[_]=D[_]=0;for(y=0,b=0;b<m;b++){for(P=f*b,E=0;E<o;E++)for(S=N[E*3]|0,I=N[E*3+1]|0,U=N[E*3+2],T=0;T<l;T++)k[I+T]+=g[P+S+T]*U;if((y+1)*d<=b+1||b==m-1){if(F=Math.max(b+1-(y+1)*d,0),O=1-F,L=i*y,Math.abs(F)<.001)for(_=0;_<i*l;_++)c[L+_]=D[_]+k[_],D[_]=k[_]=0;else for(_=0;_<i*l;_++)c[L+_]=D[_]+k[_]*O,D[_]=k[_]*F,k[_]=0;y++}else for(_=0;_<i*l;_++)D[_]+=k[_],k[_]=0}A.cache.put_buffer(H),A.cache.put_buffer(B),A.cache.put_buffer(z)},a=function(s,h,i,r,o,l,f,m){for(var g=0,c=0,p=0,d=0,x=0,_=0,y=0,v=0,b=0,S=l[0],M=0,T=r<<1,E=r*3,w=r<<2;g<o;++g){for(_=h[d],c=0;c<m;++c)s[c]=_;for(c=0;c<=r-2;c+=2)s[c+m]=h[d+c],s[c+m+1]=h[d+c+1];for(;c<r;++c)s[c+m]=h[d+c];for(_=h[d+r-1],c=r;c<m+r;++c)s[c+m]=_;for(c=0;c<=r-4;c+=4){for(_=s[c]*S,y=s[c+1]*S,v=s[c+2]*S,b=s[c+3]*S,p=1;p<f;++p)M=l[p],_+=s[p+c]*M,y+=s[p+c+1]*M,v+=s[p+c+2]*M,b+=s[p+c+3]*M;i[x+c]=Math.min(_>>8,255),i[x+c+1]=Math.min(y>>8,255),i[x+c+2]=Math.min(v>>8,255),i[x+c+3]=Math.min(b>>8,255)}for(;c<r;++c){for(_=s[c]*S,p=1;p<f;++p)_+=s[p+c]*l[p];i[x+c]=Math.min(_>>8,255)}d+=r,x+=r}for(g=0;g<r;++g){for(_=i[g],c=0;c<m;++c)s[c]=_;for(p=g,c=0;c<=o-2;c+=2,p+=T)s[c+m]=i[p],s[c+m+1]=i[p+r];for(;c<o;++c,p+=r)s[c+m]=i[p];for(_=i[(o-1)*r+g],c=o;c<m+o;++c)s[c+m]=_;for(x=g,c=0;c<=o-4;c+=4,x+=w){for(_=s[c]*S,y=s[c+1]*S,v=s[c+2]*S,b=s[c+3]*S,p=1;p<f;++p)M=l[p],_+=s[p+c]*M,y+=s[p+c+1]*M,v+=s[p+c+2]*M,b+=s[p+c+3]*M;i[x]=Math.min(_>>8,255),i[x+r]=Math.min(y>>8,255),i[x+T]=Math.min(v>>8,255),i[x+E]=Math.min(b>>8,255)}for(;c<o;++c,x+=r){for(_=s[c]*S,p=1;p<f;++p)_+=s[p+c]*l[p];i[x]=Math.min(_>>8,255)}}},u=function(s,h,i,r,o,l,f,m){for(var g=0,c=0,p=0,d=0,x=0,_=0,y=0,v=0,b=0,S=l[0],M=0,T=r<<1,E=r*3,w=r<<2;g<o;++g){for(_=h[d],c=0;c<m;++c)s[c]=_;for(c=0;c<=r-2;c+=2)s[c+m]=h[d+c],s[c+m+1]=h[d+c+1];for(;c<r;++c)s[c+m]=h[d+c];for(_=h[d+r-1],c=r;c<m+r;++c)s[c+m]=_;for(c=0;c<=r-4;c+=4){for(_=s[c]*S,y=s[c+1]*S,v=s[c+2]*S,b=s[c+3]*S,p=1;p<f;++p)M=l[p],_+=s[p+c]*M,y+=s[p+c+1]*M,v+=s[p+c+2]*M,b+=s[p+c+3]*M;i[x+c]=_,i[x+c+1]=y,i[x+c+2]=v,i[x+c+3]=b}for(;c<r;++c){for(_=s[c]*S,p=1;p<f;++p)_+=s[p+c]*l[p];i[x+c]=_}d+=r,x+=r}for(g=0;g<r;++g){for(_=i[g],c=0;c<m;++c)s[c]=_;for(p=g,c=0;c<=o-2;c+=2,p+=T)s[c+m]=i[p],s[c+m+1]=i[p+r];for(;c<o;++c,p+=r)s[c+m]=i[p];for(_=i[(o-1)*r+g],c=o;c<m+o;++c)s[c+m]=_;for(x=g,c=0;c<=o-4;c+=4,x+=w){for(_=s[c]*S,y=s[c+1]*S,v=s[c+2]*S,b=s[c+3]*S,p=1;p<f;++p)M=l[p],_+=s[p+c]*M,y+=s[p+c+1]*M,v+=s[p+c+2]*M,b+=s[p+c+3]*M;i[x]=_,i[x+r]=y,i[x+T]=v,i[x+E]=b}for(;c<o;++c,x+=r){for(_=s[c]*S,p=1;p<f;++p)_+=s[p+c]*l[p];i[x]=_}}};return{grayscale:function(s,h,i,r,o){typeof o>"u"&&(o=A.COLOR_RGBA2GRAY);var l=0,f=0,m=0,g=0,c=0,p=0,d=4899,x=9617,_=1868,y=4;(o==A.COLOR_BGRA2GRAY||o==A.COLOR_BGR2GRAY)&&(d=1868,_=4899),(o==A.COLOR_RGB2GRAY||o==A.COLOR_BGR2GRAY)&&(y=3);var v=y<<1,b=y*3|0;r.resize(h,i,1);var S=r.data;for(f=0;f<i;++f,g+=h,m+=h*y){for(l=0,c=m,p=g;l<=h-4;l+=4,c+=y<<2,p+=4)S[p]=s[c]*d+s[c+1]*x+s[c+2]*_+8192>>14,S[p+1]=s[c+y]*d+s[c+y+1]*x+s[c+y+2]*_+8192>>14,S[p+2]=s[c+v]*d+s[c+v+1]*x+s[c+v+2]*_+8192>>14,S[p+3]=s[c+b]*d+s[c+b+1]*x+s[c+b+2]*_+8192>>14;for(;l<h;++l,++p,c+=y)S[p]=s[c]*d+s[c+1]*x+s[c+2]*_+8192>>14}},resample:function(s,h,i,r){var o=s.rows,l=s.cols;o>r&&l>i&&(h.resize(i,r,s.channel),s.type&A.U8_t&&h.type&A.U8_t&&o*l/(r*i)<256?e(s,h,i,r):n(s,h,i,r))},box_blur_gray:function(s,h,i,r){typeof r>"u"&&(r=0);var o=s.cols,l=s.rows,f=l<<1,m=o<<1,g=0,c=0,p=0,d=0,x=(i<<1)+1|0,_=i+1|0,y=_+1|0,v=r&A.BOX_BLUR_NOSCALE?1:1/(x*x),b=A.cache.get_buffer(o*l<<2),S=0,M=0,T=0,E=0,w=0,C=b.i32,P=s.data,L=0;for(h.resize(o,l,s.channel),p=0;p<l;++p){for(M=p,S=_*P[T],g=T+1|0,d=T+i|0;g<=d;++g)S+=P[g];for(E=T+_|0,w=T,L=P[w],c=0;c<i;++c,M+=l)C[M]=S,S+=P[E]-L,E++;for(;c<o-y;c+=2,M+=f)C[M]=S,S+=P[E]-P[w],C[M+l]=S,S+=P[E+1]-P[w+1],E+=2,w+=2;for(;c<o-_;++c,M+=l)C[M]=S,S+=P[E]-P[w],E++,w++;for(L=P[E-1];c<o;++c,M+=l)C[M]=S,S+=L-P[w],w++;T+=o}if(T=0,P=h.data,v==1)for(p=0;p<o;++p){for(M=p,S=_*C[T],g=T+1|0,d=T+i|0;g<=d;++g)S+=C[g];for(E=T+_,w=T,L=C[w],c=0;c<i;++c,M+=o)P[M]=S,S+=C[E]-L,E++;for(;c<l-y;c+=2,M+=m)P[M]=S,S+=C[E]-C[w],P[M+o]=S,S+=C[E+1]-C[w+1],E+=2,w+=2;for(;c<l-_;++c,M+=o)P[M]=S,S+=C[E]-C[w],E++,w++;for(L=C[E-1];c<l;++c,M+=o)P[M]=S,S+=L-C[w],w++;T+=l}else for(p=0;p<o;++p){for(M=p,S=_*C[T],g=T+1|0,d=T+i|0;g<=d;++g)S+=C[g];for(E=T+_,w=T,L=C[w],c=0;c<i;++c,M+=o)P[M]=S*v,S+=C[E]-L,E++;for(;c<l-y;c+=2,M+=m)P[M]=S*v,S+=C[E]-C[w],P[M+o]=S*v,S+=C[E+1]-C[w+1],E+=2,w+=2;for(;c<l-_;++c,M+=o)P[M]=S*v,S+=C[E]-C[w],E++,w++;for(L=C[E-1];c<l;++c,M+=o)P[M]=S*v,S+=L-C[w],w++;T+=l}A.cache.put_buffer(b)},gaussian_blur:function(s,h,i,r){typeof r>"u"&&(r=0),typeof i>"u"&&(i=0),i=i==0?Math.max(1,4*r+1-1e-8)*2+1|0:i;var o=i>>1,l=s.cols,f=s.rows,m=s.type,g=m&A.U8_t;h.resize(l,f,s.channel);var c=s.data,p=h.data,d,x,_=i+Math.max(f,l)|0,y=A.cache.get_buffer(_<<2),v=A.cache.get_buffer(i<<2);g?(d=y.i32,x=v.i32):m&A.S32_t?(d=y.i32,x=v.f32):(d=y.f32,x=v.f32),A.math.get_gaussian_kernel(i,r,x,m),g?a(d,c,p,l,f,x,i,o):u(d,c,p,l,f,x,i,o),A.cache.put_buffer(y),A.cache.put_buffer(v)},pyrdown:function(s,h,i,r){typeof i>"u"&&(i=0),typeof r>"u"&&(r=0);var o=s.cols,l=s.rows,f=o>>1,m=l>>1,g=f-(i<<1),c=m-(r<<1),p=0,d=0,x=i+r*o,_=0,y=0,v=0;h.resize(f,m,s.channel);var b=s.data,S=h.data;for(d=0;d<c;++d){for(_=x,v=y,p=0;p<=g-2;p+=2,v+=2,_+=4)S[v]=b[_]+b[_+1]+b[_+o]+b[_+o+1]+2>>2,S[v+1]=b[_+2]+b[_+3]+b[_+o+2]+b[_+o+3]+2>>2;for(;p<g;++p,++v,_+=2)S[v]=b[_]+b[_+1]+b[_+o]+b[_+o+1]+2>>2;x+=o<<1,y+=f}},scharr_derivatives:function(s,h){var i=s.cols,r=s.rows,o=i<<1,l=0,f=0,m=0,g,c,p,d,x,_,y=0,v=0,b=0,S=0,M,T;h.resize(i,r,2);var E=s.data,w=h.data,C=A.cache.get_buffer(i+2<<2),P=A.cache.get_buffer(i+2<<2);for(s.type&A.U8_t||s.type&A.S32_t?(M=C.i32,T=P.i32):(M=C.f32,T=P.f32);f<r;++f,v+=i){for(y=(f>0?f-1:1)*i|0,b=(f<r-1?f+1:r-2)*i|0,S=f*o|0,l=0,m=1;l<=i-2;l+=2,m+=2)g=E[y+l],c=E[b+l],M[m]=(g+c)*3+E[v+l]*10,T[m]=c-g,g=E[y+l+1],c=E[b+l+1],M[m+1]=(g+c)*3+E[v+l+1]*10,T[m+1]=c-g;for(;l<i;++l,++m)g=E[y+l],c=E[b+l],M[m]=(g+c)*3+E[v+l]*10,T[m]=c-g;for(l=i+1|0,M[0]=M[1],M[l]=M[i],T[0]=T[1],T[l]=T[i],l=0;l<=i-4;l+=4)g=T[l+2],c=T[l+1],p=T[l+3],d=T[l+4],x=M[l+2],_=M[l+3],w[S++]=x-M[l],w[S++]=(g+T[l])*3+c*10,w[S++]=_-M[l+1],w[S++]=(p+c)*3+g*10,w[S++]=M[l+4]-x,w[S++]=(d+g)*3+p*10,w[S++]=M[l+5]-_,w[S++]=(T[l+5]+p)*3+d*10;for(;l<i;++l)w[S++]=M[l+2]-M[l],w[S++]=(T[l+2]+T[l])*3+T[l+1]*10}A.cache.put_buffer(C),A.cache.put_buffer(P)},sobel_derivatives:function(s,h){var i=s.cols,r=s.rows,o=i<<1,l=0,f=0,m=0,g,c,p,d,x,_,y=0,v=0,b=0,S=0,M,T;h.resize(i,r,2);var E=s.data,w=h.data,C=A.cache.get_buffer(i+2<<2),P=A.cache.get_buffer(i+2<<2);for(s.type&A.U8_t||s.type&A.S32_t?(M=C.i32,T=P.i32):(M=C.f32,T=P.f32);f<r;++f,v+=i){for(y=(f>0?f-1:1)*i|0,b=(f<r-1?f+1:r-2)*i|0,S=f*o|0,l=0,m=1;l<=i-2;l+=2,m+=2)g=E[y+l],c=E[b+l],M[m]=g+c+E[v+l]*2,T[m]=c-g,g=E[y+l+1],c=E[b+l+1],M[m+1]=g+c+E[v+l+1]*2,T[m+1]=c-g;for(;l<i;++l,++m)g=E[y+l],c=E[b+l],M[m]=g+c+E[v+l]*2,T[m]=c-g;for(l=i+1|0,M[0]=M[1],M[l]=M[i],T[0]=T[1],T[l]=T[i],l=0;l<=i-4;l+=4)g=T[l+2],c=T[l+1],p=T[l+3],d=T[l+4],x=M[l+2],_=M[l+3],w[S++]=x-M[l],w[S++]=g+T[l]+c*2,w[S++]=_-M[l+1],w[S++]=p+c+g*2,w[S++]=M[l+4]-x,w[S++]=d+g+p*2,w[S++]=M[l+5]-_,w[S++]=T[l+5]+p+d*2;for(;l<i;++l)w[S++]=M[l+2]-M[l],w[S++]=T[l+2]+T[l]+T[l+1]*2}A.cache.put_buffer(C),A.cache.put_buffer(P)},compute_integral_image:function(s,h,i,r){var o=s.cols|0,l=s.rows|0,f=s.data,m=o+1|0,g=0,c=0,p=0,d=0,x=0,_=0,y=0,v=0;if(h&&i){for(;x<m;++x)h[x]=0,i[x]=0;for(p=m+1|0,d=1,x=0,v=0;x<l;++x,++p,++d){for(g=c=0,_=0;_<=o-2;_+=2,v+=2,p+=2,d+=2)y=f[v],g+=y,c+=y*y,h[p]=h[d]+g,i[p]=i[d]+c,y=f[v+1],g+=y,c+=y*y,h[p+1]=h[d+1]+g,i[p+1]=i[d+1]+c;for(;_<o;++_,++v,++p,++d)y=f[v],g+=y,c+=y*y,h[p]=h[d]+g,i[p]=i[d]+c}}else if(h){for(;x<m;++x)h[x]=0;for(p=m+1|0,d=1,x=0,v=0;x<l;++x,++p,++d){for(g=0,_=0;_<=o-2;_+=2,v+=2,p+=2,d+=2)g+=f[v],h[p]=h[d]+g,g+=f[v+1],h[p+1]=h[d+1]+g;for(;_<o;++_,++v,++p,++d)g+=f[v],h[p]=h[d]+g}}else if(i){for(;x<m;++x)i[x]=0;for(p=m+1|0,d=1,x=0,v=0;x<l;++x,++p,++d){for(c=0,_=0;_<=o-2;_+=2,v+=2,p+=2,d+=2)y=f[v],c+=y*y,i[p]=i[d]+c,y=f[v+1],c+=y*y,i[p+1]=i[d+1]+c;for(;_<o;++_,++v,++p,++d)y=f[v],c+=y*y,i[p]=i[d]+c}}if(r){for(x=0;x<m;++x)r[x]=0;for(p=m+1|0,d=0,x=0,v=0;x<l;++x,++p,++d){for(_=0;_<=o-2;_+=2,v+=2,p+=2,d+=2)r[p]=f[v]+r[d],r[p+1]=f[v+1]+r[d+1];for(;_<o;++_,++v,++p,++d)r[p]=f[v]+r[d]}for(p=m+o|0,d=o,x=0;x<l;++x,p+=m,d+=m)r[p]+=r[d];for(_=o-1;_>0;--_)for(p=_+l*m,d=p-m,x=l;x>0;--x,p-=m,d-=m)r[p]+=r[d]+r[d+1]}},equalize_histogram:function(s,h){var i=s.cols,r=s.rows,o=s.data;h.resize(i,r,s.channel);var l=h.data,f=i*r,m=0,g=0,c,p,d=A.cache.get_buffer(1024);for(c=d.i32;m<256;++m)c[m]=0;for(m=0;m<f;++m)++c[o[m]];for(g=c[0],m=1;m<256;++m)g=c[m]+=g;for(p=255/f,m=0;m<f;++m)l[m]=c[o[m]]*p+.5|0;A.cache.put_buffer(d)},canny:function(s,h,i,r){var o=s.cols,l=s.rows,f=s.data;h.resize(o,l,s.channel);var m=h.data,g=0,c=0,p=0,d=o<<1,x=0,_=0,y=0,v=0,b=0,S=0,M=0,T=0,E=A.cache.get_buffer(l*d<<2),w=A.cache.get_buffer(3*(o+2)<<2),C=A.cache.get_buffer((l+2)*(o+2)<<2),P=A.cache.get_buffer(l*o<<2),L=w.i32,I=C.i32,U=P.i32,F=E.i32,O=new A.matrix_t(o,l,A.S32C2_t,E.data),B=1,H=o+2+1|0,z=2*(o+2)+1|0,k=o+2|0,D=k+1|0,N=0;for(this.sobel_derivatives(s,O),i>r&&(g=i,i=r,r=g),g=3*(o+2)|0;--g>=0;)L[g]=0;for(g=(l+2)*(o+2)|0;--g>=0;)I[g]=0;for(;c<o;++c,p+=2)v=F[p],b=F[p+1],L[H+c]=(v^v>>31)-(v>>31)+((b^b>>31)-(b>>31));for(g=1;g<=l;++g,p+=d){if(g==l)for(c=z+o;--c>=z;)L[c]=0;else for(c=0;c<o;c++)v=F[p+(c<<1)],b=F[p+(c<<1)+1],L[z+c]=(v^v>>31)-(v>>31)+((b^b>>31)-(b>>31));for(x=p-d|0,I[D-1]=0,_=0,c=0;c<o;++c,x+=2){if(y=L[H+c],y>i){if(v=F[x],b=F[x+1],S=v^b,v=(v^v>>31)-(v>>31)|0,b=(b^b>>31)-(b>>31)|0,M=v*13573,T=M+(v+v<<15),b<<=15,b<M){if(y>L[H+c-1]&&y>=L[H+c+1]){y>r&&!_&&I[D+c-k]!=2?(I[D+c]=2,_=1,U[N++]=D+c):I[D+c]=1;continue}}else if(b>T){if(y>L[B+c]&&y>=L[z+c]){y>r&&!_&&I[D+c-k]!=2?(I[D+c]=2,_=1,U[N++]=D+c):I[D+c]=1;continue}}else if(S=S<0?-1:1,y>L[B+c-S]&&y>L[z+c+S]){y>r&&!_&&I[D+c-k]!=2?(I[D+c]=2,_=1,U[N++]=D+c):I[D+c]=1;continue}}I[D+c]=0,_=0}I[D+o]=0,D+=k,c=B,B=H,H=z,z=c}for(c=D-k-1,g=0;g<k;++g,++c)I[c]=0;for(;N>0;)D=U[--N],D-=k+1,I[D]==1&&(I[D]=2,U[N++]=D),D+=1,I[D]==1&&(I[D]=2,U[N++]=D),D+=1,I[D]==1&&(I[D]=2,U[N++]=D),D+=k,I[D]==1&&(I[D]=2,U[N++]=D),D-=2,I[D]==1&&(I[D]=2,U[N++]=D),D+=k,I[D]==1&&(I[D]=2,U[N++]=D),D+=1,I[D]==1&&(I[D]=2,U[N++]=D),D+=1,I[D]==1&&(I[D]=2,U[N++]=D);for(D=k+1,B=0,g=0;g<l;++g,D+=k)for(c=0;c<o;++c)m[B++]=(I[D+c]==2)*255;A.cache.put_buffer(E),A.cache.put_buffer(w),A.cache.put_buffer(C),A.cache.put_buffer(P)},warp_perspective:function(s,h,i,r){typeof r>"u"&&(r=0);for(var o=s.cols|0,l=s.rows|0,f=h.cols|0,m=h.rows|0,g=s.data,c=h.data,p=0,d=0,x=0,_=0,y=0,v=0,b=0,S=0,M=0,T=0,E=0,w=0,C=0,P=0,L=0,I=i.data,U=I[0],F=I[1],O=I[2],B=I[3],H=I[4],z=I[5],k=I[6],D=I[7],N=I[8],V=0;d<m;++d)for(S=F*d+O,M=H*d+z,T=D*d+N,p=0;p<f;++p,++V,S+=U,M+=B,T+=k)E=1/T,v=S*E,b=M*E,_=v|0,y=b|0,v>0&&b>0&&_<o-1&&y<l-1?(w=Math.max(v-_,0),C=Math.max(b-y,0),x=o*y+_|0,P=g[x]+w*(g[x+1]-g[x]),L=g[x+o]+w*(g[x+o+1]-g[x+o]),c[V]=P+C*(L-P)):c[V]=r},warp_affine:function(s,h,i,r){typeof r>"u"&&(r=0);for(var o=s.cols,l=s.rows,f=h.cols,m=h.rows,g=s.data,c=h.data,p=0,d=0,x=0,_=0,y=0,v=0,b=0,S=0,M=0,T=0,E=0,w=i.data,C=w[0],P=w[1],L=w[2],I=w[3],U=w[4],F=w[5],O=0;d<m;++d)for(v=P*d+L,b=U*d+F,p=0;p<f;++p,++O,v+=C,b+=I)_=v|0,y=b|0,_>=0&&y>=0&&_<o-1&&y<l-1?(S=v-_,M=b-y,x=o*y+_,T=g[x]+S*(g[x+1]-g[x]),E=g[x+o]+S*(g[x+o+1]-g[x+o]),c[O]=T+M*(E-T)):c[O]=r},skindetector:function(s,h){for(var i,r,o,l,f=s.width*s.height;f--;)l=f*4,i=s.data[l],r=s.data[l+1],o=s.data[l+2],i>95&&r>40&&o>20&&i>r&&i>o&&i-Math.min(r,o)>15&&Math.abs(i-r)>15?h[f]=255:h[f]=0}}})();R.imgproc=t})(A);(function(R){"use strict";var t=(function(){var e=new Int32Array([0,3,1,3,2,2,3,1,3,0,3,-1,2,-2,1,-3,0,-3,-1,-3,-2,-2,-3,-1,-3,0,-3,1,-2,2,-1,3]),n=new Uint8Array(512),a=new Int32Array(25),u=new Int32Array(25),s=function(r,o,l){for(var f=0,m=e;f<l;++f)r[f]=m[f<<1]+m[(f<<1)+1]*o;for(;f<25;++f)r[f]=r[f-l]},h=function(r,o,l,f,m){for(var g=25,c=0,p=r[o],d=m,x=0,_=0,y=0;c<g;++c)f[c]=p-r[o+l[c]];for(c=0;c<16;c+=2)x=Math.min(f[c+1],f[c+2]),x=Math.min(x,f[c+3]),!(x<=d)&&(x=Math.min(x,f[c+4]),x=Math.min(x,f[c+5]),x=Math.min(x,f[c+6]),x=Math.min(x,f[c+7]),x=Math.min(x,f[c+8]),d=Math.max(d,Math.min(x,f[c])),d=Math.max(d,Math.min(x,f[c+9])));for(_=-d,c=0;c<16;c+=2)y=Math.max(f[c+1],f[c+2]),y=Math.max(y,f[c+3]),y=Math.max(y,f[c+4]),y=Math.max(y,f[c+5]),!(y>=_)&&(y=Math.max(y,f[c+6]),y=Math.max(y,f[c+7]),y=Math.max(y,f[c+8]),_=Math.min(_,Math.max(y,f[c])),_=Math.min(_,Math.max(y,f[c+9])));return-_-1},i=20;return{set_threshold:function(r){i=Math.min(Math.max(r,0),255);for(var o=-255;o<=255;++o)n[o+255]=o<-i?1:o>i?2:0;return i},detect:function(r,o,l){typeof l>"u"&&(l=3);var f=8,m=25,g=r.data,c=r.cols,p=r.rows,d=0,x=0,_=0,y=0,v=0,b=0,S=A.cache.get_buffer(3*c),M=A.cache.get_buffer((c+1)*3<<2),T=S.u8,E=M.i32,w=a,C=u,P=Math.max(3,l),L=Math.min(p-2,p-l),I=Math.max(3,l),U=Math.min(c-3,c-l),F=0,O=0,B,H=h,z=n,k=i,D=0,N=0,V=0,J=0,X=0,q=0,G=0,Z=0,Y=0,j=0,nt=0,K=0;s(w,c,16);var st=w[0],rt=w[1],at=w[2],ot=w[3],pt=w[4],yt=w[5],Rt=w[6],bt=w[7],Ot=w[8],xt=w[9],gt=w[10],It=w[11],Pt=w[12],$t=w[13],Ft=w[14],Bt=w[15];for(d=0;d<c*3;++d)T[d]=0;for(d=P;d<L;++d){for(G=d*c+I|0,b=(d-3)%3,q=b*c|0,X=b*(c+1)|0,x=0;x<c;++x)T[q+x]=0;if(J=0,d<L-1){for(x=I;x<U;++x,++G)if(D=g[G],N=-D+255,V=z[N+g[G+st]]|z[N+g[G+Ot]],V!=0&&(V&=z[N+g[G+at]]|z[N+g[G+gt]],V&=z[N+g[G+pt]]|z[N+g[G+Pt]],V&=z[N+g[G+Rt]]|z[N+g[G+Ft]],V!=0)){if(V&=z[N+g[G+rt]]|z[N+g[G+xt]],V&=z[N+g[G+ot]]|z[N+g[G+It]],V&=z[N+g[G+yt]]|z[N+g[G+$t]],V&=z[N+g[G+bt]]|z[N+g[G+Bt]],V&1)for(y=D-k,F=0,_=0;_<m;++_)if(v=g[G+w[_]],v<y){if(++F,F>f){++J,E[X+J]=x,T[q+x]=H(g,G,w,C,k);break}}else F=0;if(V&2)for(y=D+k,F=0,_=0;_<m;++_)if(v=g[G+w[_]],v>y){if(++F,F>f){++J,E[X+J]=x,T[q+x]=H(g,G,w,C,k);break}}else F=0}}if(E[X+c]=J,d!=P)for(b=(d-4+3)%3,Z=b*c|0,X=b*(c+1)|0,b=(d-5+3)%3,Y=b*c|0,J=E[X+c],_=0;_<J;++_)x=E[X+_],j=x+1|0,nt=x-1|0,K=T[Z+x],K>T[Z+j]&&K>T[Z+nt]&&K>T[Y+nt]&&K>T[Y+x]&&K>T[Y+j]&&K>T[q+nt]&&K>T[q+x]&&K>T[q+j]&&(B=o[O],B.x=x,B.y=d-1,B.score=K,O++)}return A.cache.put_buffer(S),A.cache.put_buffer(M),O}}})();R.fast_corners=t,t.set_threshold(20)})(A);(function(R){"use strict";var t=(function(){var e=function(a,u,s,h,i,r,o,l,f,m){var g=0,c=0,p=l*s+o|0,d=p;for(g=l;g<m;++g,p+=s,d=p)for(c=o;c<f;++c,++d)u[d]=-4*a[d]+a[d+i]+a[d-i]+a[d+r]+a[d-r]},n=function(a,u,s,h,i,r,o){var l=-2*a[u]+a[u+h]+a[u-h],f=-2*a[u]+a[u+i]+a[u-i],m=a[u+r]+a[u-r]-a[u+o]-a[u-o],g=Math.sqrt((l-f)*(l-f)+4*m*m)|0;return Math.min(Math.abs(s-g),Math.abs(-(s+g)))};return{laplacian_threshold:30,min_eigen_value_threshold:25,detect:function(a,u,s){typeof s>"u"&&(s=5);var h=0,i=0,r=a.cols,o=a.rows,l=a.data,f=5,m=5*r|0,g=3+3*r|0,c=3-3*r|0,p=A.cache.get_buffer(r*o<<2),d=p.i32,x=0,_=0,y=0,v=0,b,S=0,M=this.laplacian_threshold,T=this.min_eigen_value_threshold,E=Math.max(5,s)|0,w=Math.max(3,s)|0,C=Math.min(r-5,r-s)|0,P=Math.min(o-3,o-s)|0;for(h=r*o;--h>=0;)d[h]=0;for(e(l,d,r,o,f,m,E,w,C,P),_=w*r+E|0,i=w;i<P;++i,_+=r)for(h=E,y=_;h<C;++h,++y)x=d[y],(x<-M&&x<d[y-1]&&x<d[y+1]&&x<d[y-r]&&x<d[y+r]&&x<d[y-r-1]&&x<d[y+r-1]&&x<d[y-r+1]&&x<d[y+r+1]||x>M&&x>d[y-1]&&x>d[y+1]&&x>d[y-r]&&x>d[y+r]&&x>d[y-r-1]&&x>d[y+r-1]&&x>d[y-r+1]&&x>d[y+r+1])&&(v=n(l,y,x,f,m,g,c),v>T&&(b=u[S],b.x=h,b.y=i,b.score=v,++S,++h,++y));return A.cache.put_buffer(p),S}}})();R.yape06=t})(A);(function(R){"use strict";var t=(function(){var e=function(h,i,r){var o=0,l,f;for(l=r,f=0;f<l;f++,o++)l=Math.sqrt(r*r-f*f)+.5|0,i[o]=l+h*f;for(l--;l<f&&l>=0;l--,o++)f=Math.sqrt(r*r-l*l)+.5|0,i[o]=l+h*f;for(;-l<f;l--,o++)f=Math.sqrt(r*r-l*l)+.5|0,i[o]=l+h*f;for(f--;f>=0;f--,o++)l=-Math.sqrt(r*r-f*f)-.5|0,i[o]=l+h*f;for(;f>l;f--,o++)l=-Math.sqrt(r*r-f*f)-.5|0,i[o]=l+h*f;for(l++;l<=0;l++,o++)f=-Math.sqrt(r*r-l*l)-.5|0,i[o]=l+h*f;for(;l<-f;l++,o++)f=-Math.sqrt(r*r-l*l)-.5|0,i[o]=l+h*f;for(f++;f<0;f++,o++)l=Math.sqrt(r*r-f*f)+.5|0,i[o]=l+h*f;return i[o]=i[0],i[o+1]=i[1],o},n=function(h,i,r){var o=0;return h[i+1]!=0&&o++,h[i-1]!=0&&o++,h[i+r]!=0&&o++,h[i+r+1]!=0&&o++,h[i+r-1]!=0&&o++,h[i-r]!=0&&o++,h[i-r+1]!=0&&o++,h[i-r-1]!=0&&o++,o},a=function(h,i,r,o,l){var f,m;if(r>0)for(i-=o*l,m=-l;m<=l;++m){for(f=-l;f<=l;++f)if(h[i+f]>r)return!1;i+=o}else for(i-=o*l,m=-l;m<=l;++m){for(f=-l;f<=l;++f)if(h[i+f]<r)return!1;i+=o}return!0},u=function(h,i,r,o,l,f,m,g){var c=0,p=0,d=m-1|0,x=0,_=0,y=0,v=0,b=0;if(x=h[i+f[p]],x<=l)if(x>=o)if(_=h[i+f[d]],_<=l)if(_>=o){r[i]=0;return}else if(d++,y=h[i+f[d]],y>l)if(d++,v=h[i+f[d]],v>l)b=3;else if(v<o)b=6;else{r[i]=0;return}else if(d++,v=h[i+f[d]],v>l)b=7;else if(v<o)b=2;else{r[i]=0;return}else if(d++,y=h[i+f[d]],y>l)if(d++,v=h[i+f[d]],v>l)b=3;else if(v<o)b=6;else{r[i]=0;return}else if(y<o)if(d++,v=h[i+f[d]],v>l)b=7;else if(v<o)b=2;else{r[i]=0;return}else{r[i]=0;return}else{if(_=h[i+f[d]],_>l){r[i]=0;return}if(d++,y=h[i+f[d]],y>l){r[i]=0;return}if(d++,v=h[i+f[d]],v>l){r[i]=0;return}b=1}else{if(_=h[i+f[d]],_<o){r[i]=0;return}if(d++,y=h[i+f[d]],y<o){r[i]=0;return}if(d++,v=h[i+f[d]],v<o){r[i]=0;return}b=0}for(p=1;p<=m;p++)switch(x=h[i+f[p]],b){case 0:if(x>l){if(y=v,d++,v=h[i+f[d]],v<o){r[i]=0;return}{c-=x+y,b=0;break}}if(x<o){if(y>l){r[i]=0;return}if(v>l){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v>l){r[i]=0;return}{c-=x+y,b=8;break}}if(y<=l){r[i]=0;return}if(v<=l){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v>l){c-=x+y,b=3;break}if(v<o){c-=x+y,b=6;break}{r[i]=0;return}case 1:if(x<o){if(y=v,d++,v=h[i+f[d]],v>l){r[i]=0;return}{c-=x+y,b=1;break}}if(x>l){if(y<o){r[i]=0;return}if(v<o){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v<o){r[i]=0;return}{c-=x+y,b=9;break}}if(y>=o){r[i]=0;return}if(v>=o){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v<o){c-=x+y,b=2;break}if(v>l){c-=x+y,b=7;break}{r[i]=0;return}case 2:if(x>l){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],x<o){if(v>l){r[i]=0;return}{c-=x+y,b=4;break}}if(v>l){c-=x+y,b=7;break}if(v<o){c-=x+y,b=2;break}{r[i]=0;return}case 3:if(x<o){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],x>l){if(v<o){r[i]=0;return}{c-=x+y,b=5;break}}if(v>l){c-=x+y,b=3;break}if(v<o){c-=x+y,b=6;break}{r[i]=0;return}case 4:if(x>l){r[i]=0;return}if(x<o){if(y=v,d++,v=h[i+f[d]],v>l){r[i]=0;return}{c-=x+y,b=1;break}}if(v>=o){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v<o){c-=x+y,b=2;break}if(v>l){c-=x+y,b=7;break}{r[i]=0;return}case 5:if(x<o){r[i]=0;return}if(x>l){if(y=v,d++,v=h[i+f[d]],v<o){r[i]=0;return}{c-=x+y,b=0;break}}if(v<=l){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v>l){c-=x+y,b=3;break}if(v<o){c-=x+y,b=6;break}{r[i]=0;return}case 7:if(x>l){r[i]=0;return}if(x<o){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v>l){c-=x+y,b=3;break}if(v<o){c-=x+y,b=6;break}{r[i]=0;return}case 6:if(x>l){r[i]=0;return}if(x<o){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v<o){c-=x+y,b=2;break}if(v>l){c-=x+y,b=7;break}{r[i]=0;return}case 8:if(x>l){if(v<o){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v<o){r[i]=0;return}{c-=x+y,b=9;break}}if(x<o){if(y=v,d++,v=h[i+f[d]],v>l){r[i]=0;return}{c-=x+y,b=1;break}}{r[i]=0;return}case 9:if(x<o){if(v>l){r[i]=0;return}if(y=v,d++,v=h[i+f[d]],v>l){r[i]=0;return}{c-=x+y,b=8;break}}if(x>l){if(y=v,d++,v=h[i+f[d]],v<o){r[i]=0;return}{c-=x+y,b=0;break}}{r[i]=0;return}default:break}r[i]=c+g*h[i]},s=(function(){function h(i,r,o){this.dirs=new Int32Array(1024),this.dirs_count=e(i,this.dirs,o)|0,this.scores=new Int32Array(i*r),this.radius=o|0}return h})();return{level_tables:[],tau:7,init:function(h,i,r,o){typeof o>"u"&&(o=1);var l;for(r=Math.min(r,7),r=Math.max(r,3),l=0;l<o;++l)this.level_tables[l]=new s(h>>l,i>>l,r)},detect:function(h,i,r){typeof r>"u"&&(r=4);var o=this.level_tables[0],l=o.radius|0,f=l-1|0,m=o.dirs,g=o.dirs_count|0,c=g>>1,p=h.data,d=h.cols|0,x=h.rows|0,_=d>>1,y=o.scores,v=0,b=0,S=0,M=0,T=0,E=0,w=0,C=0,P=this.tau|0,L=0,I,U=Math.max(l+1,r)|0,F=Math.max(l+1,r)|0,O=Math.min(d-l-2,d-r)|0,B=Math.min(x-l-2,x-r)|0;for(S=F*d+U|0,b=F;b<B;++b,S+=d)for(v=U,M=S;v<O;++v,++M)T=p[M]+P,E=p[M]-P,E<p[M+l]&&p[M+l]<T&&E<p[M-l]&&p[M-l]<T?y[M]=0:u(p,M,y,E,T,m,c,g);for(S=F*d+U|0,b=F;b<B;++b,S+=d)for(v=U,M=S;v<O;++v,++M)C=y[M],w=Math.abs(C),w<5?(++v,++M):n(y,M,d)>=3&&a(y,M,C,_,l)&&(I=i[L],I.x=v,I.y=b,I.score=w,++L,v+=f,M+=f);return L}}})();R.yape=t})(A);(function(R){"use strict";var t=(function(){var e=new Int32Array([8,-3,9,5,4,2,7,-12,-11,9,-8,2,7,-12,12,-13,2,-13,2,12,1,-7,1,6,-2,-10,-2,-4,-13,-13,-11,-8,-13,-3,-12,-9,10,4,11,9,-13,-8,-8,-9,-11,7,-9,12,7,7,12,6,-4,-5,-3,0,-13,2,-12,-3,-9,0,-7,5,12,-6,12,-1,-3,6,-2,12,-6,-13,-4,-8,11,-13,12,-8,4,7,5,1,5,-3,10,-3,3,-7,6,12,-8,-7,-6,-2,-2,11,-1,-10,-13,12,-8,10,-7,3,-5,-3,-4,2,-3,7,-10,-12,-6,11,5,-12,6,-7,5,-6,7,-1,1,0,4,-5,9,11,11,-13,4,7,4,12,2,-1,4,4,-4,-12,-2,7,-8,-5,-7,-10,4,11,9,12,0,-8,1,-13,-13,-2,-8,2,-3,-2,-2,3,-6,9,-4,-9,8,12,10,7,0,9,1,3,7,-5,11,-10,-13,-6,-11,0,10,7,12,1,-6,-3,-6,12,10,-9,12,-4,-13,8,-8,-12,-13,0,-8,-4,3,3,7,8,5,7,10,-7,-1,7,1,-12,3,-10,5,6,2,-4,3,-10,-13,0,-13,5,-13,-7,-12,12,-13,3,-11,8,-7,12,-4,7,6,-10,12,8,-9,-1,-7,-6,-2,-5,0,12,-12,5,-7,5,3,-10,8,-13,-7,-7,-4,5,-3,-2,-1,-7,2,9,5,-11,-11,-13,-5,-13,-1,6,0,-1,5,-3,5,2,-4,-13,-4,12,-9,-6,-9,6,-12,-10,-8,-4,10,2,12,-3,7,12,12,12,-7,-13,-6,5,-4,9,-3,4,7,-1,12,2,-7,6,-5,1,-13,11,-12,5,-3,7,-2,-6,7,-8,12,-7,-13,-7,-11,-12,1,-3,12,12,2,-6,3,0,-4,3,-2,-13,-1,-13,1,9,7,1,8,-6,1,-1,3,12,9,1,12,6,-1,-9,-1,3,-13,-13,-10,5,7,7,10,12,12,-5,12,9,6,3,7,11,5,-13,6,10,2,-12,2,3,3,8,4,-6,2,6,12,-13,9,-12,10,3,-8,4,-7,9,-11,12,-4,-6,1,12,2,-8,6,-9,7,-4,2,3,3,-2,6,3,11,0,3,-3,8,-8,7,8,9,3,-11,-5,-6,-4,-10,11,-5,10,-5,-8,-3,12,-10,5,-9,0,8,-1,12,-6,4,-6,6,-11,-10,12,-8,7,4,-2,6,7,-2,0,-2,12,-5,-8,-5,2,7,-6,10,12,-9,-13,-8,-8,-5,-13,-5,-2,8,-8,9,-13,-9,-11,-9,0,1,-8,1,-2,7,-4,9,1,-2,1,-1,-4,11,-6,12,-11,-12,-9,-6,4,3,7,7,12,5,5,10,8,0,-4,2,8,-9,12,-5,-13,0,7,2,12,-1,2,1,7,5,11,7,-9,3,5,6,-8,-13,-4,-8,9,-5,9,-3,-3,-4,-7,-3,-12,6,5,8,0,-7,6,-6,12,-13,6,-5,-2,1,-10,3,10,4,1,8,-4,-2,-2,2,-13,2,-12,12,12,-2,-13,0,-6,4,1,9,3,-6,-10,-3,-5,-3,-13,-1,1,7,5,12,-11,4,-2,5,-7,-13,9,-9,-5,7,1,8,6,7,-8,7,6,-7,-4,-7,1,-8,11,-7,-8,-13,6,-12,-8,2,4,3,9,10,-5,12,3,-6,-5,-6,7,8,-3,9,-8,2,-12,2,8,-11,-2,-10,3,-12,-13,-7,-9,-11,0,-10,-5,5,-3,11,8,-2,-13,-1,12,-1,-8,0,9,-13,-11,-12,-5,-10,-2,-10,11,-3,9,-2,-13,2,-3,3,2,-9,-13,-4,0,-4,6,-3,-10,-4,12,-2,-7,-6,-11,-4,9,6,-3,6,11,-13,11,-5,5,11,11,12,6,7,-5,12,-2,-1,12,0,7,-4,-8,-3,-2,-7,1,-6,7,-13,-12,-8,-13,-7,-2,-6,-8,-8,5,-6,-9,-5,-1,-4,5,-13,7,-8,10,1,5,5,-13,1,0,10,-13,9,12,10,-1,5,-8,10,-9,-1,11,1,-13,-9,-3,-6,2,-1,-10,1,12,-13,1,-8,-10,8,-11,10,-6,2,-13,3,-6,7,-13,12,-9,-10,-10,-5,-7,-10,-8,-8,-13,4,-6,8,5,3,12,8,-13,-4,2,-3,-3,5,-13,10,-12,4,-13,5,-1,-9,9,-4,3,0,3,3,-9,-12,1,-6,1,3,2,4,-8,-10,-10,-10,9,8,-13,12,12,-8,-12,-6,-5,2,2,3,7,10,6,11,-8,6,8,8,-12,-7,10,-6,5,-3,-9,-3,9,-1,-13,-1,5,-3,-7,-3,4,-8,-2,-8,3,4,2,12,12,2,-5,3,11,6,-9,11,-13,3,-1,7,12,11,-1,12,4,-3,0,-3,6,4,-11,4,12,2,-4,2,1,-10,-6,-8,1,-13,7,-11,1,-13,12,-11,-13,6,0,11,-13,0,-1,1,4,-13,3,-9,-2,-9,8,-6,-3,-13,-6,-8,-2,5,-9,8,10,2,7,3,-9,-1,-6,-1,-1,9,5,11,-2,11,-3,12,-8,3,0,3,5,-1,4,0,10,3,-6,4,5,-13,0,-10,5,5,8,12,11,8,9,9,-6,7,-4,8,-12,-10,4,-10,9,7,3,12,4,9,-7,10,-2,7,0,12,-2,-1,-6,0,-11]),n=new A.matrix_t(3,3,A.F32_t|A.C1_t),a=new A.matrix_t(32,32,A.U8_t|A.C1_t),u=function(s,h,i,r,o,l){var f=Math.cos(i),m=Math.sin(i);n.data[0]=f,n.data[1]=-m,n.data[2]=(-f+m)*l*.5+r,n.data[3]=m,n.data[4]=f,n.data[5]=(-m-f)*l*.5+o,A.imgproc.warp_affine(s,h,n,128)};return{describe:function(s,h,i,r){var o=32,l=0,f=0,m=0,g=0,c=0,p=0,d=0,x=0,_=s.data,y=s.cols,v=s.rows,b=a.data,S=528,M=0;r.type&A.U8_t?r.resize(o,i,1):(r.type=A.U8_t,r.cols=o,r.rows=i,r.channel=1,r.allocate());var T=r.data,E=0;for(l=0;l<i;++l){for(m=h[l].x,g=h[l].y,c=h[l].angle,u(s,a,c,m,g,32),M=0,f=0;f<o;++f)p=b[S+e[M+1]*32+e[M]],M+=2,d=b[S+e[M+1]*32+e[M]],M+=2,x=p<d|0,p=b[S+e[M+1]*32+e[M]],M+=2,d=b[S+e[M+1]*32+e[M]],M+=2,x|=(p<d)<<1,p=b[S+e[M+1]*32+e[M]],M+=2,d=b[S+e[M+1]*32+e[M]],M+=2,x|=(p<d)<<2,p=b[S+e[M+1]*32+e[M]],M+=2,d=b[S+e[M+1]*32+e[M]],M+=2,x|=(p<d)<<3,p=b[S+e[M+1]*32+e[M]],M+=2,d=b[S+e[M+1]*32+e[M]],M+=2,x|=(p<d)<<4,p=b[S+e[M+1]*32+e[M]],M+=2,d=b[S+e[M+1]*32+e[M]],M+=2,x|=(p<d)<<5,p=b[S+e[M+1]*32+e[M]],M+=2,d=b[S+e[M+1]*32+e[M]],M+=2,x|=(p<d)<<6,p=b[S+e[M+1]*32+e[M]],M+=2,d=b[S+e[M+1]*32+e[M]],M+=2,x|=(p<d)<<7,T[E+f]=x;E+=o}}}})();R.orb=t})(A);(function(R){"use strict";var t=(function(){var e=A.imgproc.scharr_derivatives;return{track:function(n,a,u,s,h,i,r,o,l,f){typeof r>"u"&&(r=30),typeof o>"u"&&(o=new Uint8Array(h)),typeof l>"u"&&(l=.01),typeof f>"u"&&(f=1e-4);var m=(i-1)*.5,g=i*i|0,c=g<<1,p=n.data,d=a.data,x=p[0].data,_=d[0].data,y=p[0].cols,v=p[0].rows,b=0,S=0,M=A.cache.get_buffer(g<<2),T=A.cache.get_buffer(c<<2),E=A.cache.get_buffer(v*(y<<1)<<2),w=new A.matrix_t(y,v,A.S32C2_t,E.data),C=M.i32,P=T.i32,L=E.i32,I=0,U=0,F=0,O=0,B=0,H=0,z=0,k=0,D=0,N=0,V=0,J=0,X=0,q=0,G=0,Z=0,Y=0,j=0,nt=0,K=0,st=0,rt=0,at=0,ot=0,pt=0,yt=0,Rt=0,bt=0,Ot=0,xt=0,gt=0,It=0,Pt=0,$t=14,Ft=14,Bt=Ft-5,he=1<<Bt-1,Mt=1<<$t,ee=1<<Ft-1,zt=1/(1<<20),St=0,wt=0,Tt=0,ht=0,Lt=0,Kt=0,Qt=0,Wt=0,kt=0,Xt=0,ne=0,Mn=0,Qn=11920929e-14;for(l*=l;K<h;++K)o[K]=1;var Sn=n.levels-1|0;for(ot=Sn;ot>=0;--ot)for(z=1/(1<<ot),b=y>>ot,S=v>>ot,I=b<<1,x=p[ot].data,_=d[ot].data,bt=b-i|0,Ot=S-i|0,e(p[ot],w),pt=0;pt<h;++pt){if(K=pt<<1,st=K+1,k=u[K]*z,D=u[st]*z,ot==Sn?(N=k,V=D):(N=s[K]*2,V=s[st]*2),s[K]=N,s[st]=V,k-=m,D-=m,Z=k|0,Y=D|0,rt=Z<=Rt|Z>=bt|Y<=Rt|Y>=Ot,rt!=0){ot==0&&(o[pt]=0);continue}for(xt=k-Z,gt=D-Y,St=(1-xt)*(1-gt)*Mt+.5|0,wt=xt*(1-gt)*Mt+.5|0,Tt=(1-xt)*gt*Mt+.5|0,ht=Mt-St-wt-Tt,Wt=0,kt=0,Xt=0,at=0;at<i;++at)for(U=(at+Y)*b+Z|0,F=U<<1,O=at*i|0,B=O<<1,rt=0;rt<i;++rt,++U,++O,F+=2)Lt=x[U]*St+x[U+1]*wt+x[U+b]*Tt+x[U+b+1]*ht,Lt=Lt+he>>Bt,Kt=L[F]*St+L[F+2]*wt+L[F+I]*Tt+L[F+I+2]*ht,Kt=Kt+ee>>Ft,Qt=L[F+1]*St+L[F+3]*wt+L[F+I+1]*Tt+L[F+I+3]*ht,Qt=Qt+ee>>Ft,C[O]=Lt,P[B++]=Kt,P[B++]=Qt,Wt+=Kt*Kt,kt+=Kt*Qt,Xt+=Qt*Qt;if(Wt*=zt,kt*=zt,Xt*=zt,ne=Wt*Xt-kt*kt,Mn=(Xt+Wt-Math.sqrt((Wt-Xt)*(Wt-Xt)+4*kt*kt))/c,Mn<f||ne<Qn){ot==0&&(o[pt]=0);continue}for(ne=1/ne,N-=m,V-=m,J=0,X=0,yt=0;yt<r;++yt){if(j=N|0,nt=V|0,rt=j<=Rt|j>=bt|nt<=Rt|nt>=Ot,rt!=0){ot==0&&(o[pt]=0);break}for(xt=N-j,gt=V-nt,St=(1-xt)*(1-gt)*Mt+.5|0,wt=xt*(1-gt)*Mt+.5|0,Tt=(1-xt)*gt*Mt+.5|0,ht=Mt-St-wt-Tt,It=0,Pt=0,at=0;at<i;++at)for(H=(at+nt)*b+j|0,O=at*i|0,B=O<<1,rt=0;rt<i;++rt,++H,++O)Lt=_[H]*St+_[H+1]*wt+_[H+b]*Tt+_[H+b+1]*ht,Lt=Lt+he>>Bt,Lt=Lt-C[O],It+=Lt*P[B++],Pt+=Lt*P[B++];if(It*=zt,Pt*=zt,q=(kt*Pt-Xt*It)*ne,G=(kt*It-Wt*Pt)*ne,N+=q,V+=G,s[K]=N+m,s[st]=V+m,q*q+G*G<=l)break;if(yt>0&&Math.abs(q+J)<.01&&Math.abs(G+X)<.01){s[K]-=q*.5,s[st]-=G*.5;break}J=q,X=G}}A.cache.put_buffer(M),A.cache.put_buffer(T),A.cache.put_buffer(E)}}})();R.optical_flow_lk=t})(A);(function(R){"use strict";var t=(function(){var e=function(n,a){var u=n.width*.25+.5|0;return a.x<=n.x+u&&a.x>=n.x-u&&a.y<=n.y+u&&a.y>=n.y-u&&a.width<=n.width*1.5+.5|0&&a.width*1.5+.5|0>=n.width};return{edges_density:.07,detect_single_scale:function(n,a,u,s,h,i,r,o){var l=o.size[0]*r|0,f=o.size[1]*r|0,m=.5*r+1.5|0,g=m,c,p,d,x,_,y=h-l|0,v=i-f|0,b=h+1|0,S,M,T,E,w=1/(l*f),C,P,L,I,U,F,O,B=!0,H,z,k,D,N,V,J,X,q,G,Z,Y=0,j=l,nt=f*b,K=nt+l,st=l*f*255*this.edges_density|0,rt=[];for(_=0;_<v;_+=g)for(Y=_*b,x=0;x<y;x+=m,Y+=m){if(M=n[Y]-n[Y+j]-n[Y+nt]+n[Y+K],s&&(S=s[Y]-s[Y+j]-s[Y+nt]+s[Y+K],S<st||M<20)){x+=m,Y+=m;continue}for(M*=w,T=(a[Y]-a[Y+j]-a[Y+nt]+a[Y+K])*w-M*M,E=T>0?Math.sqrt(T):1,C=o.complexClassifiers,U=C.length,B=!0,c=0;c<U;++c){for(P=C[c],H=P.threshold,L=P.simpleClassifiers,F=L.length,z=0,p=0;p<F;++p){if(I=L[p],k=0,N=I.features,O=N.length,I.tilted===1)for(d=0;d<O;++d)D=N[d],V=~~(x+D[0]*r)+~~(_+D[1]*r)*b,G=~~(D[2]*r),Z=~~(D[3]*r),J=G*b,X=Z*b,k+=(u[V]-u[V+G+J]-u[V-Z+X]+u[V+G-Z+J+X])*D[4];else for(d=0;d<O;++d)D=N[d],V=~~(x+D[0]*r)+~~(_+D[1]*r)*b,G=~~(D[2]*r),Z=~~(D[3]*r),X=Z*b,k+=(n[V]-n[V+G]-n[V+X]+n[V+X+G])*D[4];z+=k*w<I.threshold*E?I.left_val:I.right_val}if(z<H){B=!1;break}}B&&(rt.push({x,y:_,width:l,height:f,neighbor:1,confidence:z}),x+=m,Y+=m)}return rt},detect_multi_scale:function(n,a,u,s,h,i,r,o,l){typeof o>"u"&&(o=1.2),typeof l>"u"&&(l=1);for(var f=r.size[0],m=r.size[1],g=[];l*f<h&&l*m<i;)g=g.concat(this.detect_single_scale(n,a,u,s,h,i,l,r)),l*=o;return g},group_rectangles:function(n,a){typeof a>"u"&&(a=1);var u,s,h=n.length,i=[];for(u=0;u<h;++u)i[u]={parent:-1,element:n[u],rank:0};for(u=0;u<h;++u)if(i[u].element){for(var r=u;i[r].parent!=-1;)r=i[r].parent;for(s=0;s<h;++s)if(u!=s&&i[s].element&&e(i[u].element,i[s].element)){for(var o=s;i[o].parent!=-1;)o=i[o].parent;if(o!=r){i[r].rank>i[o].rank?i[o].parent=r:(i[r].parent=o,i[r].rank==i[o].rank&&i[o].rank++,r=o);for(var l,f=s;i[f].parent!=-1;)l=f,f=i[f].parent,i[l].parent=r;for(f=u;i[f].parent!=-1;)l=f,f=i[f].parent,i[l].parent=r}}}var m=[],g=0;for(u=0;u<h;u++){s=-1;var c=u;if(i[c].element){for(;i[c].parent!=-1;)c=i[c].parent;i[c].rank>=0&&(i[c].rank=~g++),s=~i[c].rank}m[u]=s}var p=[];for(u=0;u<g+1;++u)p[u]={neighbors:0,x:0,y:0,width:0,height:0,confidence:0};for(u=0;u<h;++u){var d=n[u],x=m[u];p[x].neighbors==0&&(p[x].confidence=d.confidence),++p[x].neighbors,p[x].x+=d.x,p[x].y+=d.y,p[x].width+=d.width,p[x].height+=d.height,p[x].confidence=Math.max(p[x].confidence,d.confidence)}var _=[];for(u=0;u<g;++u)h=p[u].neighbors,h>=a&&_.push({x:(p[u].x*2+h)/(2*h),y:(p[u].y*2+h)/(2*h),width:(p[u].width*2+h)/(2*h),height:(p[u].height*2+h)/(2*h),neighbors:p[u].neighbors,confidence:p[u].confidence});var y=[];for(h=_.length,u=0;u<h;++u){var d=_[u],v=!0;for(s=0;s<h;++s){var b=_[s],S=b.width*.25+.5|0;if(u!=s&&d.x>=b.x-S&&d.y>=b.y-S&&d.x+d.width<=b.x+b.width+S&&d.y+d.height<=b.y+b.height+S&&(b.neighbors>Math.max(3,d.neighbors)||d.neighbors<3)){v=!1;break}}v&&y.push(d)}return y}}})();R.haar=t})(A);(function(R){"use strict";var t=(function(){var e=function(a,u){var s=a.width*.25+.5|0;return u.x<=a.x+s&&u.x>=a.x-s&&u.y<=a.y+s&&u.y>=a.y-s&&u.width<=a.width*1.5+.5|0&&u.width*1.5+.5|0>=a.width},n=new A.pyramid_t(1);return{interval:4,scale:1.1486,next:5,scale_to:1,prepare_cascade:function(a){for(var u=a.stage_classifier.length,s=0;s<u;s++)for(var h=a.stage_classifier[s].feature,i=a.stage_classifier[s].count,r=a.stage_classifier[s]._feature=new Array(i),o=0;o<i;o++)r[o]={size:h[o].size,px:new Array(h[o].size),pz:new Array(h[o].size),nx:new Array(h[o].size),nz:new Array(h[o].size)}},build_pyramid:function(a,u,s,h){typeof h>"u"&&(h=4);var i=a.cols,r=a.rows,o=0,l=0,f=0,m=!1,g=a,c=a,p=A.U8_t|A.C1_t;this.interval=h,this.scale=Math.pow(2,1/(this.interval+1)),this.next=this.interval+1|0,this.scale_to=Math.log(Math.min(i/u,r/s))/Math.log(this.scale)|0;var d=(this.scale_to+this.next*2)*4|0;for(n.levels!=d&&(n.levels=d,n.data=new Array(d),m=!0,n.data[0]=a),o=1;o<=this.interval;++o)l=i/Math.pow(this.scale,o)|0,f=r/Math.pow(this.scale,o)|0,g=n.data[o<<2],(m||l!=g.cols||f!=g.rows)&&(n.data[o<<2]=new A.matrix_t(l,f,p),g=n.data[o<<2]),A.imgproc.resample(a,g,l,f);for(o=this.next;o<this.scale_to+this.next*2;++o)c=n.data[(o<<2)-(this.next<<2)],g=n.data[o<<2],l=c.cols>>1,f=c.rows>>1,(m||l!=g.cols||f!=g.rows)&&(n.data[o<<2]=new A.matrix_t(l,f,p),g=n.data[o<<2]),A.imgproc.pyrdown(c,g);for(o=this.next*2;o<this.scale_to+this.next*2;++o)c=n.data[(o<<2)-(this.next<<2)],l=c.cols>>1,f=c.rows>>1,g=n.data[(o<<2)+1],(m||l!=g.cols||f!=g.rows)&&(n.data[(o<<2)+1]=new A.matrix_t(l,f,p),g=n.data[(o<<2)+1]),A.imgproc.pyrdown(c,g,1,0),g=n.data[(o<<2)+2],(m||l!=g.cols||f!=g.rows)&&(n.data[(o<<2)+2]=new A.matrix_t(l,f,p),g=n.data[(o<<2)+2]),A.imgproc.pyrdown(c,g,0,1),g=n.data[(o<<2)+3],(m||l!=g.cols||f!=g.rows)&&(n.data[(o<<2)+3]=new A.matrix_t(l,f,p),g=n.data[(o<<2)+3]),A.imgproc.pyrdown(c,g,1,1);return n},detect:function(a,u){var s=this.interval,h=this.scale,i=this.next,r=this.scale_to,o=0,l=0,f=0,m=0,g=0,c=0,p=0,d=0,x=0,_=0,y=0,v=0,b=0,S=0,M=0,T=0,E=0,w=0,C,P,L,I,U,F=!0,O=!0,B=1,H=1,z=[0,1,0,1],k=[0,0,1,1],D=[],N=a.data,V=1,J=2,X=4,q=[],G=[0,0,0],Z=[0,0,0],Y=[0,0,0];for(o=0;o<r;o++){for(M=o<<2,T=N[M+(i<<3)].cols-(u.width>>2),E=N[M+(i<<3)].rows-(u.height>>2),Z[0]=N[M].cols*V,Z[1]=N[M+(i<<2)].cols*V,Z[2]=N[M+(i<<3)].cols*V,Y[0]=N[M].cols*X-T*X,Y[1]=N[M+(i<<2)].cols*J-T*J,Y[2]=N[M+(i<<3)].cols*V-T*V,d=u.stage_classifier.length,l=0;l<d;l++)for(L=u.stage_classifier[l].feature,P=u.stage_classifier[l]._feature,x=u.stage_classifier[l].count,f=0;f<x;f++)for(I=P[f],U=L[f],_=U.size|0,p=0;p<_;p++)I.px[p]=U.px[p]*V+U.py[p]*Z[U.pz[p]],I.pz[p]=U.pz[p],I.nx[p]=U.nx[p]*V+U.ny[p]*Z[U.nz[p]],I.nz[p]=U.nz[p];for(q[0]=N[M].data,q[1]=N[M+(i<<2)].data,p=0;p<4;p++)for(q[2]=N[M+(i<<3)+p].data,G[0]=z[p]*J+k[p]*(N[M].cols*J),G[1]=z[p]*V+k[p]*(N[M+(i<<2)].cols*V),G[2]=0,c=0;c<E;c++){for(g=0;g<T;g++){for(w=0,F=!0,d=u.stage_classifier.length,l=0;l<d;l++){for(w=0,C=u.stage_classifier[l].alpha,P=u.stage_classifier[l]._feature,x=u.stage_classifier[l].count,f=0;f<x;f++)if(I=P[f],v=q[I.pz[0]][G[I.pz[0]]+I.px[0]],b=q[I.nz[0]][G[I.nz[0]]+I.nx[0]],v<=b)w+=C[f<<1];else{for(O=!0,_=I.size,S=1;S<_;S++){if(I.pz[S]>=0&&(y=q[I.pz[S]][G[I.pz[S]]+I.px[S]],y<v)){if(y<=b){O=!1;break}v=y}if(I.nz[S]>=0&&(m=q[I.nz[S]][G[I.nz[S]]+I.nx[S]],m>b)){if(v<=m){O=!1;break}b=m}}w+=O?C[(f<<1)+1]:C[f<<1]}if(w<u.stage_classifier[l].threshold){F=!1;break}}F&&(D.push({x:(g*4+z[p]*2)*B,y:(c*4+k[p]*2)*H,width:u.width*B,height:u.height*H,neighbor:1,confidence:w}),++g,G[0]+=X,G[1]+=J,G[2]+=V),G[0]+=X,G[1]+=J,G[2]+=V}G[0]+=Y[0],G[1]+=Y[1],G[2]+=Y[2]}B*=h,H*=h}return D},group_rectangles:function(a,u){typeof u>"u"&&(u=1);var s,h,i=a.length,r=[];for(s=0;s<i;++s)r[s]={parent:-1,element:a[s],rank:0};for(s=0;s<i;++s)if(r[s].element){for(var o=s;r[o].parent!=-1;)o=r[o].parent;for(h=0;h<i;++h)if(s!=h&&r[h].element&&e(r[s].element,r[h].element)){for(var l=h;r[l].parent!=-1;)l=r[l].parent;if(l!=o){r[o].rank>r[l].rank?r[l].parent=o:(r[o].parent=l,r[o].rank==r[l].rank&&r[l].rank++,o=l);for(var f,m=h;r[m].parent!=-1;)f=m,m=r[m].parent,r[f].parent=o;for(m=s;r[m].parent!=-1;)f=m,m=r[m].parent,r[f].parent=o}}}var g=[],c=0;for(s=0;s<i;s++){h=-1;var p=s;if(r[p].element){for(;r[p].parent!=-1;)p=r[p].parent;r[p].rank>=0&&(r[p].rank=~c++),h=~r[p].rank}g[s]=h}var d=[];for(s=0;s<c+1;++s)d[s]={neighbors:0,x:0,y:0,width:0,height:0,confidence:0};for(s=0;s<i;++s){var x=a[s],_=g[s];d[_].neighbors==0&&(d[_].confidence=x.confidence),++d[_].neighbors,d[_].x+=x.x,d[_].y+=x.y,d[_].width+=x.width,d[_].height+=x.height,d[_].confidence=Math.max(d[_].confidence,x.confidence)}var y=[];for(s=0;s<c;++s)i=d[s].neighbors,i>=u&&y.push({x:(d[s].x*2+i)/(2*i),y:(d[s].y*2+i)/(2*i),width:(d[s].width*2+i)/(2*i),height:(d[s].height*2+i)/(2*i),neighbors:d[s].neighbors,confidence:d[s].confidence});var v=[];for(i=y.length,s=0;s<i;++s){var x=y[s],b=!0;for(h=0;h<i;++h){var S=y[h],M=S.width*.25+.5|0;if(s!=h&&x.x>=S.x-M&&x.y>=S.y-M&&x.x+x.width<=S.x+S.width+M&&x.y+x.height<=S.y+S.height+M&&(S.neighbors>Math.max(3,x.neighbors)||x.neighbors<3)){b=!1;break}}b&&v.push(x)}return v}}})();R.bbf=t})(A);(function(R){"use strict";typeof _e>"u"||typeof _e.exports>"u"?window.jsfeat=R:_e.exports=R})(A)});function en(R){return document.createElementNS("http://www.w3.org/1999/xhtml",R)}function dt(...R){let t="THREE."+R.shift();Ae?Ae("warn",t,...R):console.warn(t,...R)}function ct(...R){let t="THREE."+R.shift();Ae?Ae("error",t,...R):console.error(t,...R)}function nn(...R){let t=R.join(" ");t in En||(En[t]=!0,dt(...R))}function mn(){let R=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ut[R&255]+ut[R>>8&255]+ut[R>>16&255]+ut[R>>24&255]+"-"+ut[t&255]+ut[t>>8&255]+"-"+ut[t>>16&15|64]+ut[t>>24&255]+"-"+ut[e&63|128]+ut[e>>8&255]+"-"+ut[e>>16&255]+ut[e>>24&255]+ut[n&255]+ut[n>>8&255]+ut[n>>16&255]+ut[n>>24&255]).toLowerCase()}function et(R,t,e){return Math.max(t,Math.min(e,R))}function oi(R,t){return(R%t+t)%t}function ke(R,t,e){return(1-e)*R+e*t}function ci(){let R={enabled:!0,workingColorSpace:Qe,spaces:{},convert:function(a,u,s){return this.enabled===!1||u===s||!u||!s||(this.spaces[u].transfer===we&&(a.r=Gt(a.r),a.g=Gt(a.g),a.b=Gt(a.b)),this.spaces[u].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[u].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===we&&(a.r=oe(a.r),a.g=oe(a.g),a.b=oe(a.b))),a},workingToColorSpace:function(a,u){return this.convert(a,this.workingColorSpace,u)},colorSpaceToWorking:function(a,u){return this.convert(a,u,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===pn?je:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,u=this.workingColorSpace){return a.fromArray(this.spaces[u].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,u,s){return a.copy(this.spaces[u].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,u){return nn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),R.workingToColorSpace(a,u)},toWorkingColorSpace:function(a,u){return nn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),R.colorSpaceToWorking(a,u)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return R.define({[Qe]:{primaries:t,whitePoint:n,transfer:je,toXYZ:Rn,fromXYZ:In,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Rn,fromXYZ:In,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),R}function Gt(R){return R<.04045?R*.0773993808:Math.pow(R*.9478672986+.0521327014,2.4)}function oe(R){return R<.0031308?R*12.92:1.055*Math.pow(R,.41666)-.055}function He(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap?Ee.getDataURL(R):R.data?{data:Array.from(R.data),width:R.width,height:R.height,type:R.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}function qe(R,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?R+(t-R)*6*e:e<1/2?t:e<2/3?R+(t-R)*6*(2/3-e):R}function Hn(R){let t={};for(let e in R){t[e]={};for(let n in R[e]){let a=R[e][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=a.clone():Array.isArray(a)?t[e][n]=a.slice():t[e][n]=a}}return t}function mt(R){let t={};for(let e=0;e<R.length;e++){let n=Hn(R[e]);for(let a in n)t[a]=n[a]}return t}function Me(R,t){return!R||R.constructor===t?R:typeof t.BYTES_PER_ELEMENT=="number"?new t(R):Array.prototype.slice.call(R)}function gi(R){return ArrayBuffer.isView(R)&&!(R instanceof DataView)}var sn,an,on,cn,ln,hn,un,fn,dn,Ye,fe,Ze,Bn,zn,kn,Vn,pe,Te,Se,Je,$e,Ke,pn,Et,Qe,je,we,de,tn,En,Ae,me,ut,ua,ai,Ut,Ct,tt,Ve,Cn,$,Ge,Rn,In,At,ie,Ee,li,Ce,hi,We,ce,Ht,re,Dt,ui,fi,qt,ve,_t,Pn,Ln,xe,Re,di,Dn,se,Vt,ye,ue,pi,mi,Un,Nn,Fn,On,xi,ae,Xe,le,Gn,Yt,be,lt,ft,jt,Ie,Pe,Le,vt,Zt,De,Ue,Ne,ge,Jt,Fe,Oe,Wn,Be,xn,_i,gn,vi,yi,bi,Mi,Si,wi,Ti,rn,it,fa,_n=ze(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */sn=0,an=1,on=2,cn=3,ln=4,hn=5,un=6,fn=7,dn=300,Ye=1e3,fe=1001,Ze=1002,Bn=1006,zn=1008,kn=1009,Vn=1023,pe=2300,Te=2301,Se=2302,Je=2400,$e=2401,Ke=2402,pn="",Et="srgb",Qe="srgb-linear",je="linear",we="srgb",de=2e3,tn=2001;En={},Ae=null;me=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let a=n[t];if(a!==void 0){let u=a.indexOf(e);u!==-1&&a.splice(u,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let a=n.slice(0);for(let u=0,s=a.length;u<s;u++)a[u].call(this,t);t.target=null}}},ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ua=Math.PI/180,ai=180/Math.PI;Ut=class R{constructor(t=0,e=0){R.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6],this.y=a[1]*e+a[4]*n+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=et(this.x,t.x,e.x),this.y=et(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=et(this.x,t,e),this.y=et(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(et(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),a=Math.sin(e),u=this.x-t.x,s=this.y-t.y;return this.x=u*n-s*a+t.x,this.y=u*a+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(t=0,e=0,n=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=a}static slerpFlat(t,e,n,a,u,s,h){let i=n[a+0],r=n[a+1],o=n[a+2],l=n[a+3],f=u[s+0],m=u[s+1],g=u[s+2],c=u[s+3];if(h<=0){t[e+0]=i,t[e+1]=r,t[e+2]=o,t[e+3]=l;return}if(h>=1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=c;return}if(l!==c||i!==f||r!==m||o!==g){let p=i*f+r*m+o*g+l*c;p<0&&(f=-f,m=-m,g=-g,c=-c,p=-p);let d=1-h;if(p<.9995){let x=Math.acos(p),_=Math.sin(x);d=Math.sin(d*x)/_,h=Math.sin(h*x)/_,i=i*d+f*h,r=r*d+m*h,o=o*d+g*h,l=l*d+c*h}else{i=i*d+f*h,r=r*d+m*h,o=o*d+g*h,l=l*d+c*h;let x=1/Math.sqrt(i*i+r*r+o*o+l*l);i*=x,r*=x,o*=x,l*=x}}t[e]=i,t[e+1]=r,t[e+2]=o,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,a,u,s){let h=n[a],i=n[a+1],r=n[a+2],o=n[a+3],l=u[s],f=u[s+1],m=u[s+2],g=u[s+3];return t[e]=h*g+o*l+i*m-r*f,t[e+1]=i*g+o*f+r*l-h*m,t[e+2]=r*g+o*m+h*f-i*l,t[e+3]=o*g-h*l-i*f-r*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,a){return this._x=t,this._y=e,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,a=t._y,u=t._z,s=t._order,h=Math.cos,i=Math.sin,r=h(n/2),o=h(a/2),l=h(u/2),f=i(n/2),m=i(a/2),g=i(u/2);switch(s){case"XYZ":this._x=f*o*l+r*m*g,this._y=r*m*l-f*o*g,this._z=r*o*g+f*m*l,this._w=r*o*l-f*m*g;break;case"YXZ":this._x=f*o*l+r*m*g,this._y=r*m*l-f*o*g,this._z=r*o*g-f*m*l,this._w=r*o*l+f*m*g;break;case"ZXY":this._x=f*o*l-r*m*g,this._y=r*m*l+f*o*g,this._z=r*o*g+f*m*l,this._w=r*o*l-f*m*g;break;case"ZYX":this._x=f*o*l-r*m*g,this._y=r*m*l+f*o*g,this._z=r*o*g-f*m*l,this._w=r*o*l+f*m*g;break;case"YZX":this._x=f*o*l+r*m*g,this._y=r*m*l+f*o*g,this._z=r*o*g-f*m*l,this._w=r*o*l-f*m*g;break;case"XZY":this._x=f*o*l-r*m*g,this._y=r*m*l-f*o*g,this._z=r*o*g+f*m*l,this._w=r*o*l+f*m*g;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,a=Math.sin(n);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],a=e[4],u=e[8],s=e[1],h=e[5],i=e[9],r=e[2],o=e[6],l=e[10],f=n+h+l;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(o-i)*m,this._y=(u-r)*m,this._z=(s-a)*m}else if(n>h&&n>l){let m=2*Math.sqrt(1+n-h-l);this._w=(o-i)/m,this._x=.25*m,this._y=(a+s)/m,this._z=(u+r)/m}else if(h>l){let m=2*Math.sqrt(1+h-n-l);this._w=(u-r)/m,this._x=(a+s)/m,this._y=.25*m,this._z=(i+o)/m}else{let m=2*Math.sqrt(1+l-n-h);this._w=(s-a)/m,this._x=(u+r)/m,this._y=(i+o)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(et(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let a=Math.min(1,e/n);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,a=t._y,u=t._z,s=t._w,h=e._x,i=e._y,r=e._z,o=e._w;return this._x=n*o+s*h+a*r-u*i,this._y=a*o+s*i+u*h-n*r,this._z=u*o+s*r+n*i-a*h,this._w=s*o-n*h-a*i-u*r,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,a=t._y,u=t._z,s=t._w,h=this.dot(t);h<0&&(n=-n,a=-a,u=-u,s=-s,h=-h);let i=1-e;if(h<.9995){let r=Math.acos(h),o=Math.sin(r);i=Math.sin(i*r)/o,e=Math.sin(e*r)/o,this._x=this._x*i+n*e,this._y=this._y*i+a*e,this._z=this._z*i+u*e,this._w=this._w*i+s*e,this._onChangeCallback()}else this._x=this._x*i+n*e,this._y=this._y*i+a*e,this._z=this._z*i+u*e,this._w=this._w*i+s*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),u=Math.sqrt(n);return this.set(a*Math.sin(t),a*Math.cos(t),u*Math.sin(e),u*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cn.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cn.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,a=this.z,u=t.elements;return this.x=u[0]*e+u[3]*n+u[6]*a,this.y=u[1]*e+u[4]*n+u[7]*a,this.z=u[2]*e+u[5]*n+u[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,a=this.z,u=t.elements,s=1/(u[3]*e+u[7]*n+u[11]*a+u[15]);return this.x=(u[0]*e+u[4]*n+u[8]*a+u[12])*s,this.y=(u[1]*e+u[5]*n+u[9]*a+u[13])*s,this.z=(u[2]*e+u[6]*n+u[10]*a+u[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,a=this.z,u=t.x,s=t.y,h=t.z,i=t.w,r=2*(s*a-h*n),o=2*(h*e-u*a),l=2*(u*n-s*e);return this.x=e+i*r+s*l-h*o,this.y=n+i*o+h*r-u*l,this.z=a+i*l+u*o-s*r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,a=this.z,u=t.elements;return this.x=u[0]*e+u[4]*n+u[8]*a,this.y=u[1]*e+u[5]*n+u[9]*a,this.z=u[2]*e+u[6]*n+u[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=et(this.x,t.x,e.x),this.y=et(this.y,t.y,e.y),this.z=et(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=et(this.x,t,e),this.y=et(this.y,t,e),this.z=et(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,a=t.y,u=t.z,s=e.x,h=e.y,i=e.z;return this.x=a*i-u*h,this.y=u*s-n*i,this.z=n*h-a*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ve.copy(this).projectOnVector(t),this.sub(Ve)}reflect(t){return this.sub(Ve.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(et(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,a=this.z-t.z;return e*e+n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let a=Math.sin(e)*t;return this.x=a*Math.sin(n),this.y=Math.cos(e)*t,this.z=a*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ve=new tt,Cn=new Ct,$=class R{constructor(t,e,n,a,u,s,h,i,r){R.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,a,u,s,h,i,r)}set(t,e,n,a,u,s,h,i,r){let o=this.elements;return o[0]=t,o[1]=a,o[2]=h,o[3]=e,o[4]=u,o[5]=i,o[6]=n,o[7]=s,o[8]=r,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,a=e.elements,u=this.elements,s=n[0],h=n[3],i=n[6],r=n[1],o=n[4],l=n[7],f=n[2],m=n[5],g=n[8],c=a[0],p=a[3],d=a[6],x=a[1],_=a[4],y=a[7],v=a[2],b=a[5],S=a[8];return u[0]=s*c+h*x+i*v,u[3]=s*p+h*_+i*b,u[6]=s*d+h*y+i*S,u[1]=r*c+o*x+l*v,u[4]=r*p+o*_+l*b,u[7]=r*d+o*y+l*S,u[2]=f*c+m*x+g*v,u[5]=f*p+m*_+g*b,u[8]=f*d+m*y+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],a=t[2],u=t[3],s=t[4],h=t[5],i=t[6],r=t[7],o=t[8];return e*s*o-e*h*r-n*u*o+n*h*i+a*u*r-a*s*i}invert(){let t=this.elements,e=t[0],n=t[1],a=t[2],u=t[3],s=t[4],h=t[5],i=t[6],r=t[7],o=t[8],l=o*s-h*r,f=h*i-o*u,m=r*u-s*i,g=e*l+n*f+a*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let c=1/g;return t[0]=l*c,t[1]=(a*r-o*n)*c,t[2]=(h*n-a*s)*c,t[3]=f*c,t[4]=(o*e-a*i)*c,t[5]=(a*u-h*e)*c,t[6]=m*c,t[7]=(n*i-r*e)*c,t[8]=(s*e-n*u)*c,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,a,u,s,h){let i=Math.cos(u),r=Math.sin(u);return this.set(n*i,n*r,-n*(i*s+r*h)+s+t,-a*r,a*i,-a*(-r*s+i*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(Ge.makeScale(t,e)),this}rotate(t){return this.premultiply(Ge.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ge.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let a=0;a<9;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ge=new $,Rn=new $().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),In=new $().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At=ci();Ee=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ie===void 0&&(ie=en("canvas")),ie.width=t.width,ie.height=t.height;let a=ie.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),n=ie}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=en("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let a=n.getImageData(0,0,t.width,t.height),u=a.data;for(let s=0;s<u.length;s++)u[s]=Gt(u[s]/255)*255;return n.putImageData(a,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gt(e[n]/255)*255):e[n]=Gt(e[n]);return{data:e,width:t.width,height:t.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},li=0,Ce=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=mn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let u;if(Array.isArray(a)){u=[];for(let s=0,h=a.length;s<h;s++)a[s].isDataTexture?u.push(He(a[s].image)):u.push(He(a[s]))}else u=He(a);n.url=u}return e||(t.images[this.uuid]=n),n}};hi=0,We=new tt,ce=class R extends me{constructor(t=R.DEFAULT_IMAGE,e=R.DEFAULT_MAPPING,n=fe,a=fe,u=Bn,s=zn,h=Vn,i=kn,r=R.DEFAULT_ANISOTROPY,o=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hi++}),this.uuid=mn(),this.name="",this.source=new Ce(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=u,this.minFilter=s,this.anisotropy=r,this.format=h,this.internalFormat=null,this.type=i,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(We).x}get height(){return this.source.getSize(We).y}get depth(){return this.source.getSize(We).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let a=this[e];if(a===void 0){dt(`Texture.setValues(): property '${e}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dn)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ye:t.x=t.x-Math.floor(t.x);break;case fe:t.x=t.x<0?0:1;break;case Ze:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ye:t.y=t.y-Math.floor(t.y);break;case fe:t.y=t.y<0?0:1;break;case Ze:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ce.DEFAULT_IMAGE=null;ce.DEFAULT_MAPPING=dn;ce.DEFAULT_ANISOTROPY=1;Ht=class R{constructor(t,e,n,a,u,s,h,i,r,o,l,f,m,g,c,p){R.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,a,u,s,h,i,r,o,l,f,m,g,c,p)}set(t,e,n,a,u,s,h,i,r,o,l,f,m,g,c,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=a,d[1]=u,d[5]=s,d[9]=h,d[13]=i,d[2]=r,d[6]=o,d[10]=l,d[14]=f,d[3]=m,d[7]=g,d[11]=c,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new R().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,a=1/re.setFromMatrixColumn(t,0).length(),u=1/re.setFromMatrixColumn(t,1).length(),s=1/re.setFromMatrixColumn(t,2).length();return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=n[4]*u,e[5]=n[5]*u,e[6]=n[6]*u,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,a=t.y,u=t.z,s=Math.cos(n),h=Math.sin(n),i=Math.cos(a),r=Math.sin(a),o=Math.cos(u),l=Math.sin(u);if(t.order==="XYZ"){let f=s*o,m=s*l,g=h*o,c=h*l;e[0]=i*o,e[4]=-i*l,e[8]=r,e[1]=m+g*r,e[5]=f-c*r,e[9]=-h*i,e[2]=c-f*r,e[6]=g+m*r,e[10]=s*i}else if(t.order==="YXZ"){let f=i*o,m=i*l,g=r*o,c=r*l;e[0]=f+c*h,e[4]=g*h-m,e[8]=s*r,e[1]=s*l,e[5]=s*o,e[9]=-h,e[2]=m*h-g,e[6]=c+f*h,e[10]=s*i}else if(t.order==="ZXY"){let f=i*o,m=i*l,g=r*o,c=r*l;e[0]=f-c*h,e[4]=-s*l,e[8]=g+m*h,e[1]=m+g*h,e[5]=s*o,e[9]=c-f*h,e[2]=-s*r,e[6]=h,e[10]=s*i}else if(t.order==="ZYX"){let f=s*o,m=s*l,g=h*o,c=h*l;e[0]=i*o,e[4]=g*r-m,e[8]=f*r+c,e[1]=i*l,e[5]=c*r+f,e[9]=m*r-g,e[2]=-r,e[6]=h*i,e[10]=s*i}else if(t.order==="YZX"){let f=s*i,m=s*r,g=h*i,c=h*r;e[0]=i*o,e[4]=c-f*l,e[8]=g*l+m,e[1]=l,e[5]=s*o,e[9]=-h*o,e[2]=-r*o,e[6]=m*l+g,e[10]=f-c*l}else if(t.order==="XZY"){let f=s*i,m=s*r,g=h*i,c=h*r;e[0]=i*o,e[4]=-l,e[8]=r*o,e[1]=f*l+c,e[5]=s*o,e[9]=m*l-g,e[2]=g*l-m,e[6]=h*o,e[10]=c*l+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ui,t,fi)}lookAt(t,e,n){let a=this.elements;return _t.subVectors(t,e),_t.lengthSq()===0&&(_t.z=1),_t.normalize(),qt.crossVectors(n,_t),qt.lengthSq()===0&&(Math.abs(n.z)===1?_t.x+=1e-4:_t.z+=1e-4,_t.normalize(),qt.crossVectors(n,_t)),qt.normalize(),ve.crossVectors(_t,qt),a[0]=qt.x,a[4]=ve.x,a[8]=_t.x,a[1]=qt.y,a[5]=ve.y,a[9]=_t.y,a[2]=qt.z,a[6]=ve.z,a[10]=_t.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,a=e.elements,u=this.elements,s=n[0],h=n[4],i=n[8],r=n[12],o=n[1],l=n[5],f=n[9],m=n[13],g=n[2],c=n[6],p=n[10],d=n[14],x=n[3],_=n[7],y=n[11],v=n[15],b=a[0],S=a[4],M=a[8],T=a[12],E=a[1],w=a[5],C=a[9],P=a[13],L=a[2],I=a[6],U=a[10],F=a[14],O=a[3],B=a[7],H=a[11],z=a[15];return u[0]=s*b+h*E+i*L+r*O,u[4]=s*S+h*w+i*I+r*B,u[8]=s*M+h*C+i*U+r*H,u[12]=s*T+h*P+i*F+r*z,u[1]=o*b+l*E+f*L+m*O,u[5]=o*S+l*w+f*I+m*B,u[9]=o*M+l*C+f*U+m*H,u[13]=o*T+l*P+f*F+m*z,u[2]=g*b+c*E+p*L+d*O,u[6]=g*S+c*w+p*I+d*B,u[10]=g*M+c*C+p*U+d*H,u[14]=g*T+c*P+p*F+d*z,u[3]=x*b+_*E+y*L+v*O,u[7]=x*S+_*w+y*I+v*B,u[11]=x*M+_*C+y*U+v*H,u[15]=x*T+_*P+y*F+v*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],a=t[8],u=t[12],s=t[1],h=t[5],i=t[9],r=t[13],o=t[2],l=t[6],f=t[10],m=t[14],g=t[3],c=t[7],p=t[11],d=t[15];return g*(+u*i*l-a*r*l-u*h*f+n*r*f+a*h*m-n*i*m)+c*(+e*i*m-e*r*f+u*s*f-a*s*m+a*r*o-u*i*o)+p*(+e*r*l-e*h*m-u*s*l+n*s*m+u*h*o-n*r*o)+d*(-a*h*o-e*i*l+e*h*f+a*s*l-n*s*f+n*i*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],a=t[2],u=t[3],s=t[4],h=t[5],i=t[6],r=t[7],o=t[8],l=t[9],f=t[10],m=t[11],g=t[12],c=t[13],p=t[14],d=t[15],x=l*p*r-c*f*r+c*i*m-h*p*m-l*i*d+h*f*d,_=g*f*r-o*p*r-g*i*m+s*p*m+o*i*d-s*f*d,y=o*c*r-g*l*r+g*h*m-s*c*m-o*h*d+s*l*d,v=g*l*i-o*c*i-g*h*f+s*c*f+o*h*p-s*l*p,b=e*x+n*_+a*y+u*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=x*S,t[1]=(c*f*u-l*p*u-c*a*m+n*p*m+l*a*d-n*f*d)*S,t[2]=(h*p*u-c*i*u+c*a*r-n*p*r-h*a*d+n*i*d)*S,t[3]=(l*i*u-h*f*u-l*a*r+n*f*r+h*a*m-n*i*m)*S,t[4]=_*S,t[5]=(o*p*u-g*f*u+g*a*m-e*p*m-o*a*d+e*f*d)*S,t[6]=(g*i*u-s*p*u-g*a*r+e*p*r+s*a*d-e*i*d)*S,t[7]=(s*f*u-o*i*u+o*a*r-e*f*r-s*a*m+e*i*m)*S,t[8]=y*S,t[9]=(g*l*u-o*c*u-g*n*m+e*c*m+o*n*d-e*l*d)*S,t[10]=(s*c*u-g*h*u+g*n*r-e*c*r-s*n*d+e*h*d)*S,t[11]=(o*h*u-s*l*u-o*n*r+e*l*r+s*n*m-e*h*m)*S,t[12]=v*S,t[13]=(o*c*a-g*l*a+g*n*f-e*c*f-o*n*p+e*l*p)*S,t[14]=(g*h*a-s*c*a-g*n*i+e*c*i+s*n*p-e*h*p)*S,t[15]=(s*l*a-o*h*a+o*n*i-e*l*i-s*n*f+e*h*f)*S,this}scale(t){let e=this.elements,n=t.x,a=t.y,u=t.z;return e[0]*=n,e[4]*=a,e[8]*=u,e[1]*=n,e[5]*=a,e[9]*=u,e[2]*=n,e[6]*=a,e[10]*=u,e[3]*=n,e[7]*=a,e[11]*=u,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,a))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),a=Math.sin(e),u=1-n,s=t.x,h=t.y,i=t.z,r=u*s,o=u*h;return this.set(r*s+n,r*h-a*i,r*i+a*h,0,r*h+a*i,o*h+n,o*i-a*s,0,r*i-a*h,o*i+a*s,u*i*i+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,a,u,s){return this.set(1,n,u,0,t,1,s,0,e,a,1,0,0,0,0,1),this}compose(t,e,n){let a=this.elements,u=e._x,s=e._y,h=e._z,i=e._w,r=u+u,o=s+s,l=h+h,f=u*r,m=u*o,g=u*l,c=s*o,p=s*l,d=h*l,x=i*r,_=i*o,y=i*l,v=n.x,b=n.y,S=n.z;return a[0]=(1-(c+d))*v,a[1]=(m+y)*v,a[2]=(g-_)*v,a[3]=0,a[4]=(m-y)*b,a[5]=(1-(f+d))*b,a[6]=(p+x)*b,a[7]=0,a[8]=(g+_)*S,a[9]=(p-x)*S,a[10]=(1-(f+c))*S,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,n){let a=this.elements,u=re.set(a[0],a[1],a[2]).length(),s=re.set(a[4],a[5],a[6]).length(),h=re.set(a[8],a[9],a[10]).length();this.determinant()<0&&(u=-u),t.x=a[12],t.y=a[13],t.z=a[14],Dt.copy(this);let r=1/u,o=1/s,l=1/h;return Dt.elements[0]*=r,Dt.elements[1]*=r,Dt.elements[2]*=r,Dt.elements[4]*=o,Dt.elements[5]*=o,Dt.elements[6]*=o,Dt.elements[8]*=l,Dt.elements[9]*=l,Dt.elements[10]*=l,e.setFromRotationMatrix(Dt),n.x=u,n.y=s,n.z=h,this}makePerspective(t,e,n,a,u,s,h=de,i=!1){let r=this.elements,o=2*u/(e-t),l=2*u/(n-a),f=(e+t)/(e-t),m=(n+a)/(n-a),g,c;if(i)g=u/(s-u),c=s*u/(s-u);else if(h===de)g=-(s+u)/(s-u),c=-2*s*u/(s-u);else if(h===tn)g=-s/(s-u),c=-s*u/(s-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return r[0]=o,r[4]=0,r[8]=f,r[12]=0,r[1]=0,r[5]=l,r[9]=m,r[13]=0,r[2]=0,r[6]=0,r[10]=g,r[14]=c,r[3]=0,r[7]=0,r[11]=-1,r[15]=0,this}makeOrthographic(t,e,n,a,u,s,h=de,i=!1){let r=this.elements,o=2/(e-t),l=2/(n-a),f=-(e+t)/(e-t),m=-(n+a)/(n-a),g,c;if(i)g=1/(s-u),c=s/(s-u);else if(h===de)g=-2/(s-u),c=-(s+u)/(s-u);else if(h===tn)g=-1/(s-u),c=-u/(s-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return r[0]=o,r[4]=0,r[8]=0,r[12]=f,r[1]=0,r[5]=l,r[9]=0,r[13]=m,r[2]=0,r[6]=0,r[10]=g,r[14]=c,r[3]=0,r[7]=0,r[11]=0,r[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let a=0;a<16;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},re=new tt,Dt=new Ht,ui=new tt(0,0,0),fi=new tt(1,1,1),qt=new tt,ve=new tt,_t=new tt,Pn=new Ht,Ln=new Ct,xe=class R{constructor(t=0,e=0,n=0,a=R.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,a=this._order){return this._x=t,this._y=e,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let a=t.elements,u=a[0],s=a[4],h=a[8],i=a[1],r=a[5],o=a[9],l=a[2],f=a[6],m=a[10];switch(e){case"XYZ":this._y=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-o,m),this._z=Math.atan2(-s,u)):(this._x=Math.atan2(f,r),this._z=0);break;case"YXZ":this._x=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(h,m),this._z=Math.atan2(i,r)):(this._y=Math.atan2(-l,u),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,m),this._z=Math.atan2(-s,r)):(this._y=0,this._z=Math.atan2(i,u));break;case"ZYX":this._y=Math.asin(-et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(i,u)):(this._x=0,this._z=Math.atan2(-s,r));break;case"YZX":this._z=Math.asin(et(i,-1,1)),Math.abs(i)<.9999999?(this._x=Math.atan2(-o,r),this._y=Math.atan2(-l,u)):(this._x=0,this._y=Math.atan2(h,m));break;case"XZY":this._z=Math.asin(-et(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,r),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-o,m),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pn.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pn,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ln.setFromEuler(this),this.setFromQuaternion(Ln,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xe.DEFAULT_ORDER="XYZ";Re=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},di=0,Dn=new tt,se=new Ct,Vt=new Ht,ye=new tt,ue=new tt,pi=new tt,mi=new Ct,Un=new tt(1,0,0),Nn=new tt(0,1,0),Fn=new tt(0,0,1),On={type:"added"},xi={type:"removed"},ae={type:"childadded",child:null},Xe={type:"childremoved",child:null},le=class R extends me{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=R.DEFAULT_UP.clone();let t=new tt,e=new xe,n=new Ct,a=new tt(1,1,1);function u(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(u),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ht},normalMatrix:{value:new $}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=R.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=R.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Re,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return se.setFromAxisAngle(t,e),this.quaternion.multiply(se),this}rotateOnWorldAxis(t,e){return se.setFromAxisAngle(t,e),this.quaternion.premultiply(se),this}rotateX(t){return this.rotateOnAxis(Un,t)}rotateY(t){return this.rotateOnAxis(Nn,t)}rotateZ(t){return this.rotateOnAxis(Fn,t)}translateOnAxis(t,e){return Dn.copy(t).applyQuaternion(this.quaternion),this.position.add(Dn.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Un,t)}translateY(t){return this.translateOnAxis(Nn,t)}translateZ(t){return this.translateOnAxis(Fn,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ye.copy(t):ye.set(t,e,n);let a=this.parent;this.updateWorldMatrix(!0,!1),ue.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vt.lookAt(ue,ye,this.up):Vt.lookAt(ye,ue,this.up),this.quaternion.setFromRotationMatrix(Vt),a&&(Vt.extractRotation(a.matrixWorld),se.setFromRotationMatrix(Vt),this.quaternion.premultiply(se.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(On),ae.child=t,this.dispatchEvent(ae),ae.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xi),Xe.child=t,this.dispatchEvent(Xe),Xe.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(On),ae.child=t,this.dispatchEvent(ae),ae.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,a=this.children.length;n<a;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let a=this.children;for(let u=0,s=a.length;u<s;u++)a[u].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ue,t,pi),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ue,mi,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let a=this.children;for(let u=0,s=a.length;u<s;u++)a[u].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(h=>({...h})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function u(h,i){return h[i.uuid]===void 0&&(h[i.uuid]=i.toJSON(t)),i.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=u(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let i=h.shapes;if(Array.isArray(i))for(let r=0,o=i.length;r<o;r++){let l=i[r];u(t.shapes,l)}else u(t.shapes,i)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let i=0,r=this.material.length;i<r;i++)h.push(u(t.materials,this.material[i]));a.material=h}else a.material=u(t.materials,this.material);if(this.children.length>0){a.children=[];for(let h=0;h<this.children.length;h++)a.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let h=0;h<this.animations.length;h++){let i=this.animations[h];a.animations.push(u(t.animations,i))}}if(e){let h=s(t.geometries),i=s(t.materials),r=s(t.textures),o=s(t.images),l=s(t.shapes),f=s(t.skeletons),m=s(t.animations),g=s(t.nodes);h.length>0&&(n.geometries=h),i.length>0&&(n.materials=i),r.length>0&&(n.textures=r),o.length>0&&(n.images=o),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=a,n;function s(h){let i=[];for(let r in h){let o=h[r];delete o.metadata,i.push(o)}return i}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let a=t.children[n];this.add(a.clone())}return this}};le.DEFAULT_UP=new tt(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yt={h:0,s:0,l:0},be={h:0,s:0,l:0};lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Et){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,At.colorSpaceToWorking(this,e),this}setRGB(t,e,n,a=At.workingColorSpace){return this.r=t,this.g=e,this.b=n,At.colorSpaceToWorking(this,a),this}setHSL(t,e,n,a=At.workingColorSpace){if(t=oi(t,1),e=et(e,0,1),n=et(n,0,1),e===0)this.r=this.g=this.b=n;else{let u=n<=.5?n*(1+e):n+e-n*e,s=2*n-u;this.r=qe(s,u,t+1/3),this.g=qe(s,u,t),this.b=qe(s,u,t-1/3)}return At.colorSpaceToWorking(this,a),this}setStyle(t,e=Et){function n(u){u!==void 0&&parseFloat(u)<1&&dt("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let u,s=a[1],h=a[2];switch(s){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,e);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,e);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,e);break;default:dt("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let u=a[1],s=u.length;if(s===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(u,16),e);dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Et){let n=Gn[t.toLowerCase()];return n!==void 0?this.setHex(n,e):dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gt(t.r),this.g=Gt(t.g),this.b=Gt(t.b),this}copyLinearToSRGB(t){return this.r=oe(t.r),this.g=oe(t.g),this.b=oe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Et){return At.workingToColorSpace(ft.copy(this),t),Math.round(et(ft.r*255,0,255))*65536+Math.round(et(ft.g*255,0,255))*256+Math.round(et(ft.b*255,0,255))}getHexString(t=Et){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=At.workingColorSpace){At.workingToColorSpace(ft.copy(this),e);let n=ft.r,a=ft.g,u=ft.b,s=Math.max(n,a,u),h=Math.min(n,a,u),i,r,o=(h+s)/2;if(h===s)i=0,r=0;else{let l=s-h;switch(r=o<=.5?l/(s+h):l/(2-s-h),s){case n:i=(a-u)/l+(a<u?6:0);break;case a:i=(u-n)/l+2;break;case u:i=(n-a)/l+4;break}i/=6}return t.h=i,t.s=r,t.l=o,t}getRGB(t,e=At.workingColorSpace){return At.workingToColorSpace(ft.copy(this),e),t.r=ft.r,t.g=ft.g,t.b=ft.b,t}getStyle(t=Et){At.workingToColorSpace(ft.copy(this),t);let e=ft.r,n=ft.g,a=ft.b;return t!==Et?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(t,e,n){return this.getHSL(Yt),this.setHSL(Yt.h+t,Yt.s+e,Yt.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yt),t.getHSL(be);let n=ke(Yt.h,be.h,e),a=ke(Yt.s,be.s,e),u=ke(Yt.l,be.l,e);return this.setHSL(n,a,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,a=this.b,u=t.elements;return this.r=u[0]*e+u[3]*n+u[6]*a,this.g=u[1]*e+u[4]*n+u[7]*a,this.b=u[2]*e+u[5]*n+u[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ft=new lt;lt.NAMES=Gn;jt=class{constructor(t,e,n,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,a=e[n],u=e[n-1];n:{t:{let s;e:{i:if(!(t<a)){for(let h=n+2;;){if(a===void 0){if(t<u)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(u=a,a=e[++n],t<a)break t}s=e.length;break e}if(!(t>=u)){let h=e[1];t<h&&(n=2,u=h);for(let i=n-2;;){if(u===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===i)break;if(a=u,u=e[--n-1],t>=u)break t}s=n,n=0;break e}break n}for(;n<s;){let h=n+s>>>1;t<e[h]?s=h:n=h+1}if(a=e[n],u=e[n-1],u===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,u,a)}return this.interpolate_(n,u,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,a=this.valueSize,u=t*a;for(let s=0;s!==a;++s)e[s]=n[u+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ie=class extends jt{constructor(t,e,n,a){super(t,e,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Je,endingEnd:Je}}intervalChanged_(t,e,n){let a=this.parameterPositions,u=t-2,s=t+1,h=a[u],i=a[s];if(h===void 0)switch(this.getSettings_().endingStart){case $e:u=t,h=2*e-n;break;case Ke:u=a.length-2,h=e+a[u]-a[u+1];break;default:u=t,h=n}if(i===void 0)switch(this.getSettings_().endingEnd){case $e:s=t,i=2*n-e;break;case Ke:s=1,i=n+a[1]-a[0];break;default:s=t-1,i=e}let r=(n-e)*.5,o=this.valueSize;this._weightPrev=r/(e-h),this._weightNext=r/(i-n),this._offsetPrev=u*o,this._offsetNext=s*o}interpolate_(t,e,n,a){let u=this.resultBuffer,s=this.sampleValues,h=this.valueSize,i=t*h,r=i-h,o=this._offsetPrev,l=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-e)/(a-e),c=g*g,p=c*g,d=-f*p+2*f*c-f*g,x=(1+f)*p+(-1.5-2*f)*c+(-.5+f)*g+1,_=(-1-m)*p+(1.5+m)*c+.5*g,y=m*p-m*c;for(let v=0;v!==h;++v)u[v]=d*s[o+v]+x*s[r+v]+_*s[i+v]+y*s[l+v];return u}},Pe=class extends jt{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t,e,n,a){let u=this.resultBuffer,s=this.sampleValues,h=this.valueSize,i=t*h,r=i-h,o=(n-e)/(a-e),l=1-o;for(let f=0;f!==h;++f)u[f]=s[r+f]*l+s[i+f]*o;return u}},Le=class extends jt{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t){return this.copySampleValue_(t-1)}},vt=class{constructor(t,e,n,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Me(e,this.TimeBufferType),this.values=Me(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Me(t.times,Array),values:Me(t.values,Array)};let a=t.getInterpolation();a!==t.DefaultInterpolation&&(n.interpolation=a)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Le(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pe(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ie(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case pe:e=this.InterpolantFactoryMethodDiscrete;break;case Te:e=this.InterpolantFactoryMethodLinear;break;case Se:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pe;case this.InterpolantFactoryMethodLinear:return Te;case this.InterpolantFactoryMethodSmooth:return Se}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,a=e.length;n!==a;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,a=e.length;n!==a;++n)e[n]*=t}return this}trim(t,e){let n=this.times,a=n.length,u=0,s=a-1;for(;u!==a&&n[u]<t;)++u;for(;s!==-1&&n[s]>e;)--s;if(++s,u!==0||s!==a){u>=s&&(s=Math.max(s,1),u=s-1);let h=this.getValueSize();this.times=n.slice(u,s),this.values=this.values.slice(u*h,s*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,a=this.values,u=n.length;u===0&&(ct("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let h=0;h!==u;h++){let i=n[h];if(typeof i=="number"&&isNaN(i)){ct("KeyframeTrack: Time is not a valid number.",this,h,i),t=!1;break}if(s!==null&&s>i){ct("KeyframeTrack: Out of order keys.",this,h,i,s),t=!1;break}s=i}if(a!==void 0&&gi(a))for(let h=0,i=a.length;h!==i;++h){let r=a[h];if(isNaN(r)){ct("KeyframeTrack: Value is not a valid number.",this,h,r),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===Se,u=t.length-1,s=1;for(let h=1;h<u;++h){let i=!1,r=t[h],o=t[h+1];if(r!==o&&(h!==1||r!==t[0]))if(a)i=!0;else{let l=h*n,f=l-n,m=l+n;for(let g=0;g!==n;++g){let c=e[l+g];if(c!==e[f+g]||c!==e[m+g]){i=!0;break}}}if(i){if(h!==s){t[s]=t[h];let l=h*n,f=s*n;for(let m=0;m!==n;++m)e[f+m]=e[l+m]}++s}}if(u>0){t[s]=t[u];for(let h=u*n,i=s*n,r=0;r!==n;++r)e[i+r]=e[h+r];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,a=new n(this.name,t,e);return a.createInterpolant=this.createInterpolant,a}};vt.prototype.ValueTypeName="";vt.prototype.TimeBufferType=Float32Array;vt.prototype.ValueBufferType=Float32Array;vt.prototype.DefaultInterpolation=Te;Zt=class extends vt{constructor(t,e,n){super(t,e,n)}};Zt.prototype.ValueTypeName="bool";Zt.prototype.ValueBufferType=Array;Zt.prototype.DefaultInterpolation=pe;Zt.prototype.InterpolantFactoryMethodLinear=void 0;Zt.prototype.InterpolantFactoryMethodSmooth=void 0;De=class extends vt{constructor(t,e,n,a){super(t,e,n,a)}};De.prototype.ValueTypeName="color";Ue=class extends vt{constructor(t,e,n,a){super(t,e,n,a)}};Ue.prototype.ValueTypeName="number";Ne=class extends jt{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t,e,n,a){let u=this.resultBuffer,s=this.sampleValues,h=this.valueSize,i=(n-e)/(a-e),r=t*h;for(let o=r+h;r!==o;r+=4)Ct.slerpFlat(u,0,s,r-h,s,r,i);return u}},ge=class extends vt{constructor(t,e,n,a){super(t,e,n,a)}InterpolantFactoryMethodLinear(t){return new Ne(this.times,this.values,this.getValueSize(),t)}};ge.prototype.ValueTypeName="quaternion";ge.prototype.InterpolantFactoryMethodSmooth=void 0;Jt=class extends vt{constructor(t,e,n){super(t,e,n)}};Jt.prototype.ValueTypeName="string";Jt.prototype.ValueBufferType=Array;Jt.prototype.DefaultInterpolation=pe;Jt.prototype.InterpolantFactoryMethodLinear=void 0;Jt.prototype.InterpolantFactoryMethodSmooth=void 0;Fe=class extends vt{constructor(t,e,n,a){super(t,e,n,a)}};Fe.prototype.ValueTypeName="vector";Oe=class{constructor(t,e,n){let a=this,u=!1,s=0,h=0,i,r=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(o){h++,u===!1&&a.onStart!==void 0&&a.onStart(o,s,h),u=!0},this.itemEnd=function(o){s++,a.onProgress!==void 0&&a.onProgress(o,s,h),s===h&&(u=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(o){a.onError!==void 0&&a.onError(o)},this.resolveURL=function(o){return i?i(o):o},this.setURLModifier=function(o){return i=o,this},this.addHandler=function(o,l){return r.push(o,l),this},this.removeHandler=function(o){let l=r.indexOf(o);return l!==-1&&r.splice(l,2),this},this.getHandler=function(o){for(let l=0,f=r.length;l<f;l+=2){let m=r[l],g=r[l+1];if(m.global&&(m.lastIndex=0),m.test(o))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wn=new Oe,Be=class{constructor(t){this.manager=t!==void 0?t:Wn,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(a,u){n.load(t,a,e,u)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Be.DEFAULT_MATERIAL_NAME="__DEFAULT";xn="\\[\\]\\.:\\/",_i=new RegExp("["+xn+"]","g"),gn="[^"+xn+"]",vi="[^"+xn.replace("\\.","")+"]",yi=/((?:WC+[\/:])*)/.source.replace("WC",gn),bi=/(WCOD+)?/.source.replace("WCOD",vi),Mi=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gn),Si=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gn),wi=new RegExp("^"+yi+bi+Mi+Si+"$"),Ti=["material","materials","bones","map"],rn=class{constructor(t,e,n){let a=n||it.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,a)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,u=n.length;a!==u;++a)n[a].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},it=class R{constructor(t,e,n){this.path=e,this.parsedPath=n||R.parseTrackName(e),this.node=R.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new R.Composite(t,e,n):new R(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_i,"")}static parseTrackName(t){let e=wi.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let u=n.nodeName.substring(a+1);Ti.indexOf(u)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=u)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(u){for(let s=0;s<u.length;s++){let h=u[s];if(h.name===e||h.uuid===e)return h;let i=n(h.children);if(i)return i}return null},a=n(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let a=0,u=n.length;a!==u;++a)t[e++]=n[a]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let a=0,u=n.length;a!==u;++a)n[a]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let a=0,u=n.length;a!==u;++a)n[a]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let a=0,u=n.length;a!==u;++a)n[a]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,a=e.propertyName,u=e.propertyIndex;if(t||(t=R.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let r=e.objectIndex;switch(n){case"materials":if(!t.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===r){r=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(r!==void 0){if(t[r]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[r]}}let s=t[a];if(s===void 0){let r=e.nodeName;ct("PropertyBinding: Trying to update property for track: "+r+"."+a+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let i=this.BindingType.Direct;if(u!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[u]!==void 0&&(u=t.morphTargetDictionary[u])}i=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=u}else s.fromArray!==void 0&&s.toArray!==void 0?(i=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(i=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[i],this.setValue=this.SetterByBindingTypeAndVersioning[i][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=rn;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];fa=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181")});var Ai,Ei,Ci,Ri,Ii,Pi,Li,Di,Ui,Ni,Fi,Oi,Bi,zi,ki,Vi,Gi,Hi,Wi,Xi,qi,Yi,Zi,Ji,$i,Ki,Qi,ji,tr,er,nr,ir,rr,sr,ar,or,cr,lr,hr,ur,fr,dr,pr,mr,xr,gr,_r,vr,yr,br,Mr,Sr,wr,Tr,Ar,Er,Cr,Rr,Ir,Pr,Lr,Dr,Ur,Nr,Fr,Or,Br,zr,kr,Vr,Gr,Hr,Wr,Xr,qr,Yr,Zr,Jr,$r,Kr,Qr,jr,ts,es,ns,is,rs,ss,as,os,cs,ls,hs,us,fs,ds,ps,ms,xs,gs,_s,vs,ys,bs,Ms,Ss,ws,Ts,As,Es,Cs,Rs,Is,Ps,Ls,Ds,Us,Ns,Fs,Os,Bs,zs,ks,Vs,Gs,Hs,Ws,Xs,qs,Ys,Zs,Js,$s,Ks,Qs,js,ta,ea,na,ia,ra,Q,W,Xn,id,rd,sd,ad,od,qn=ze(()=>{_n();_n();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Ai=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ei=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ci=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ri=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ii=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pi=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Li=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Di=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ui=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ni=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fi=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oi=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bi=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zi=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ki=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vi=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gi=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hi=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wi=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xi=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qi=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yi=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zi=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ji=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$i=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ki=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qi=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ji=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,er=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nr="gl_FragColor = linearToOutputTexel( gl_FragColor );",ir=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rr=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ar=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,or=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cr=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ur=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dr=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xr=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gr=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_r=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yr=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,br=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mr=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sr=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wr=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tr=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ar=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Er=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ir=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ur=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nr=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fr=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Or=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Br=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zr=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kr=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vr=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wr=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zr=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jr=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$r=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kr=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qr=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jr=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ts=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,es=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ns=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,is=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rs=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ss=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,as=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,os=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cs=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ls=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hs=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,us=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fs=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ds=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ps=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ms=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xs=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gs=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_s=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vs=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ys=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bs=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ms=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ss=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ws=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ts=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,As=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Es=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cs=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rs=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Is=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ps=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ls=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ds=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Us=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ns=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fs=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Os=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bs=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zs=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ks=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vs=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gs=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hs=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ws=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xs=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qs=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ys=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zs=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Js=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$s=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ks=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qs=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,js=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ta=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ea=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,na=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ia=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ra=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Q={alphahash_fragment:Ai,alphahash_pars_fragment:Ei,alphamap_fragment:Ci,alphamap_pars_fragment:Ri,alphatest_fragment:Ii,alphatest_pars_fragment:Pi,aomap_fragment:Li,aomap_pars_fragment:Di,batching_pars_vertex:Ui,batching_vertex:Ni,begin_vertex:Fi,beginnormal_vertex:Oi,bsdfs:Bi,iridescence_fragment:zi,bumpmap_pars_fragment:ki,clipping_planes_fragment:Vi,clipping_planes_pars_fragment:Gi,clipping_planes_pars_vertex:Hi,clipping_planes_vertex:Wi,color_fragment:Xi,color_pars_fragment:qi,color_pars_vertex:Yi,color_vertex:Zi,common:Ji,cube_uv_reflection_fragment:$i,defaultnormal_vertex:Ki,displacementmap_pars_vertex:Qi,displacementmap_vertex:ji,emissivemap_fragment:tr,emissivemap_pars_fragment:er,colorspace_fragment:nr,colorspace_pars_fragment:ir,envmap_fragment:rr,envmap_common_pars_fragment:sr,envmap_pars_fragment:ar,envmap_pars_vertex:or,envmap_physical_pars_fragment:_r,envmap_vertex:cr,fog_vertex:lr,fog_pars_vertex:hr,fog_fragment:ur,fog_pars_fragment:fr,gradientmap_pars_fragment:dr,lightmap_pars_fragment:pr,lights_lambert_fragment:mr,lights_lambert_pars_fragment:xr,lights_pars_begin:gr,lights_toon_fragment:vr,lights_toon_pars_fragment:yr,lights_phong_fragment:br,lights_phong_pars_fragment:Mr,lights_physical_fragment:Sr,lights_physical_pars_fragment:wr,lights_fragment_begin:Tr,lights_fragment_maps:Ar,lights_fragment_end:Er,logdepthbuf_fragment:Cr,logdepthbuf_pars_fragment:Rr,logdepthbuf_pars_vertex:Ir,logdepthbuf_vertex:Pr,map_fragment:Lr,map_pars_fragment:Dr,map_particle_fragment:Ur,map_particle_pars_fragment:Nr,metalnessmap_fragment:Fr,metalnessmap_pars_fragment:Or,morphinstance_vertex:Br,morphcolor_vertex:zr,morphnormal_vertex:kr,morphtarget_pars_vertex:Vr,morphtarget_vertex:Gr,normal_fragment_begin:Hr,normal_fragment_maps:Wr,normal_pars_fragment:Xr,normal_pars_vertex:qr,normal_vertex:Yr,normalmap_pars_fragment:Zr,clearcoat_normal_fragment_begin:Jr,clearcoat_normal_fragment_maps:$r,clearcoat_pars_fragment:Kr,iridescence_pars_fragment:Qr,opaque_fragment:jr,packing:ts,premultiplied_alpha_fragment:es,project_vertex:ns,dithering_fragment:is,dithering_pars_fragment:rs,roughnessmap_fragment:ss,roughnessmap_pars_fragment:as,shadowmap_pars_fragment:os,shadowmap_pars_vertex:cs,shadowmap_vertex:ls,shadowmask_pars_fragment:hs,skinbase_vertex:us,skinning_pars_vertex:fs,skinning_vertex:ds,skinnormal_vertex:ps,specularmap_fragment:ms,specularmap_pars_fragment:xs,tonemapping_fragment:gs,tonemapping_pars_fragment:_s,transmission_fragment:vs,transmission_pars_fragment:ys,uv_pars_fragment:bs,uv_pars_vertex:Ms,uv_vertex:Ss,worldpos_vertex:ws,background_vert:Ts,background_frag:As,backgroundCube_vert:Es,backgroundCube_frag:Cs,cube_vert:Rs,cube_frag:Is,depth_vert:Ps,depth_frag:Ls,distanceRGBA_vert:Ds,distanceRGBA_frag:Us,equirect_vert:Ns,equirect_frag:Fs,linedashed_vert:Os,linedashed_frag:Bs,meshbasic_vert:zs,meshbasic_frag:ks,meshlambert_vert:Vs,meshlambert_frag:Gs,meshmatcap_vert:Hs,meshmatcap_frag:Ws,meshnormal_vert:Xs,meshnormal_frag:qs,meshphong_vert:Ys,meshphong_frag:Zs,meshphysical_vert:Js,meshphysical_frag:$s,meshtoon_vert:Ks,meshtoon_frag:Qs,points_vert:js,points_frag:ta,shadow_vert:ea,shadow_frag:na,sprite_vert:ia,sprite_frag:ra},W={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $}},envmap:{envMap:{value:null},envMapRotation:{value:new $},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0},uvTransform:{value:new $}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}}},Xn={basic:{uniforms:mt([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:mt([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new lt(0)}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:mt([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:mt([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:mt([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new lt(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:mt([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:mt([W.points,W.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:mt([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:mt([W.common,W.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:mt([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:mt([W.sprite,W.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new $},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distanceRGBA:{uniforms:mt([W.common,W.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distanceRGBA_vert,fragmentShader:Q.distanceRGBA_frag},shadow:{uniforms:mt([W.lights,W.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Xn.physical={uniforms:mt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};id=new Float32Array(16),rd=new Float32Array(9),sd=new Float32Array(4),ad={[sn]:an,[on]:un,[ln]:fn,[cn]:hn,[an]:sn,[un]:on,[fn]:ln,[hn]:cn},od=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839])});function vn(R,t){let e=new te.default.pyramid_t(3);return e.allocate(R,t,te.default.U8_t|te.default.C1_t),e}function sa(R,t){let{data:e,cols:n,rows:a}=R,u=24,s=0;for(let h=12;h<a-12;h+=u)for(let i=12;i<n-12;i+=u){let r=520,o,l;for(let f=h;f<Math.min(h+u,a-12);f+=2)for(let m=i;m<Math.min(i+u,n-12);m+=2){let g=0,c=0,p=0;for(let x=-n;x<=n;x+=2*n)for(let _=-1;_<=1;_+=2){let y=f*n+m+x+_,v=e[y+1]-e[y-1],b=e[y+n]-e[y-n];g+=v*v,c+=v*b,p+=b*b}let d=(g*p-c*c)/(g+p+1);d>r&&(r=d,o=m,l=f)}o!==void 0&&(t[s*2]=o,t[s*2+1]=l,s++)}return s}function aa(R,t){let e,n,a,u;for(let s=0;s<4;s++){let h=0,i=0,r=0,o=0,l=0,f=0,m=0;for(let d of R){let x=d.weight;h+=x,i+=x*d.u,r+=x*d.v,o+=x*d.a,l+=x*d.b,f+=x*Nt(d.u,d.v),m+=x*(d.u*d.a+d.v*d.b)}let g=f-Nt(i,r)/h;if(g<.024*h)return;a=(m-(i*o+r*l)/h)/g,e=(o-a*i)/h,n=(l-a*r)/h;let c=[];for(let d of R)d.e=Nt(d.a-e-d.u*a,d.b-n-d.v*a),c.push(d.e);u=yn(c);let p=Math.max(.45*.45/(t*t),u*3);for(let d of R)d.weight=1/(1+d.e/p)}return{x:e,y:n,z:a,err:Math.sqrt(u)*t}}function oa(R,t,e){let n=new tt(t.x,t.y,t.z);if(n.length()*e<.28)return n;let a=n.clone().normalize(),u=new $,s=[];for(let h=0;h<3;h++){let i=0,r=0,o=0,l=0,f=0,m=0,g=0;for(let p of R){let d=p.b,x=-p.a,_=p.u*d+p.v*x,y=(d*n.x+x*n.y+_*n.z)**2/(Nt(n.x+p.u*n.z,n.y+p.v*n.z)+1e-12),v=1/(Nt(d,x)+.15/(e*e)+y*10);i+=v*d*d,r+=v*d*x,o+=v*d*_,l+=v*x*x,f+=v*x*_,m+=v*_*_,g+=v*(d*d+x*x)}let c=.0035*g+1e-6;u.set(i+c,r,o,r,l+c,f,o,f,m+c).invert(),n.copy(a).applyMatrix3(u).normalize()}for(let h of R){let i=n.x+h.u*n.z,r=n.y+h.v*n.z,o=Nt(i,r);o>.014&&s.push((h.a*i+h.b*r)/o)}return n.multiplyScalar(s.length?yn(s):0)}function Yn(R,t,e=1){let n=[],a=Math.floor(R.length*.46),u=e*e;for(let s=0;s<R.length;s++){let h=R[s],i=R[(s+a)%R.length],r=(u+h.x*i.x+h.y*i.y)/Math.sqrt((u+Nt(h.x,h.y))*(u+Nt(i.x,i.y))),o=(u+h.u*i.u+h.v*i.v)/Math.sqrt((u+Nt(h.u,h.v))*(u+Nt(i.u,i.v)));n.push(Math.abs(r-o)*t*e/Math.sqrt(Math.max(.01,1-r*r)))}return yn(n)}function Zn(R,t,e=.81*Math.max(R,t)){let n=vn(R,t),a=vn(R,t),u=null,s=-1,h=0,i=Math.ceil(R/24)*Math.ceil(t/24),r=new Float32Array(2*i),o=r.slice(),l=r.slice(),f=new Uint8Array(i),m=f.slice(),g=new tt,c=new tt,p=new Ct,d=vn(R,t),x=new tt,_=1.65,y=te.default.optical_flow_lk,v=(R-1)/2,b=(t-1)/2;function S(){let T=c.set(1,0,0).applyQuaternion(p).clone(),E=c.set(0,-1,0).applyQuaternion(p).clone(),w=c.set(-v,b,-e).applyQuaternion(p),C={data:[e*T.x-v*T.z,e*E.x-v*E.z,e*w.x-v*w.z,-e*T.y-b*T.z,-e*E.y-b*E.z,-e*w.y-b*w.z,-T.z,-E.z,-w.z]};return te.default.imgproc.warp_perspective(a.data[0],d.data[0],C),d.build(d.data[0]),d}function M(T,E,w){if(!u||E<=0||E>300||Math.min(h,w)<14)return;p.copy(T).invert().multiply(u);let C=u.angleTo(T)*e;if(C>e*.34)return;let P=C>4?S():a;y.track(n,P,r,o,h,11,15,f,.018,3e-4),y.track(P,n,o,l,h,11,15,m,.018,3e-4);let L=[];for(let q=0;q<h;q++){if(!f[q]||!m[q])continue;let G=q*2,Z=r[G],Y=r[G+1],j=o[G],nt=o[G+1];if(Nt(Z-l[G],Y-l[G+1])>1||j<8||nt<8||j>=R-8||nt>=t-8)continue;let K=(j-v)/e,st=(b-nt)/e;if(P===d&&(c.set(K,st,-1).applyQuaternion(p),K=-c.x/c.z,st=-c.y/c.z,Math.abs(K)*e>v-9||Math.abs(st)*e>b-9))continue;let rt=(Z-v)/e,at=(b-Y)/e;c.set(rt,at,-1).applyQuaternion(p),L.push({x:rt,y:at,u:K,v:st,a:c.x+K*c.z,b:c.y+st*c.z,weight:1})}if(L.length<Math.max(12,h*.28))return;let I=aa(L,e);if(!I)return;let{x:U,y:F,z:O,err:B}=I,H=Math.hypot(U,F,O*.4)*e;if(B>1.6+.55*H)return;let z=oa(L,I,e).multiplyScalar(_).applyQuaternion(T),k=Yn(L,e),D=k,N=e;if(C>2||H>1.2)for(let q=0;q<=12;q++){let G=(.6+.04*q)*Math.max(R,t),Z=Yn(L,e,G/e);Z<D&&(D=Z,N=G)}C>5&&D<.16&&k>D+.03&&(e+=.23*(N-e)),(H<.13+.023*C||D<.097+.006*C&&C+H>1.7||H<.115*C&&k<.045*C)&&z.set(0,0,0);let V=C*1e3/(e*E);V>Math.PI/3&&z.multiplyScalar((Math.PI/(3*V))**2),z.clampLength(0,.0023*E);let J=z.dot(x.set(0,0,1).applyQuaternion(T)),X=1/(1+(B/.35)**4+(C/Math.max(1,H))**2);return _=Math.max(.65,Math.min(3.3,1.65+(_+J*X-1.65)*Math.exp(-C/e))),g.add(z),{size:H,turn:C,err:B,separation:k,minimum:D,f:e,matches:L.length,dp:z.toArray(),position:g.toArray()}}return function(E,w,C){let P=a.data[0];E.length===R*t?P.data.set(E):te.default.imgproc.grayscale(E,R,t,P),a.build(P);let L=w&&new Ct().fromArray(w),I=new Float32Array(r.length),U=sa(P,I),F=L&&M(L,C-s,U);return u=L,s=C,r.set(I),h=U,[n,a]=[a,n],{valid:!!F,points:U,...F}}}var te,yn,Nt,Jn=ze(()=>{te=si(An());qn();yn=R=>R.sort((t,e)=>t-e)[R.length>>1],Nt=(R,t)=>R*R+t*t});var ca=Tn(()=>{Jn();var bn,$n,Kn;self.onmessage=({data:R})=>{let{seq:t,w:e,h:n,frame:a,rotation:u,stamp:s}=R;(!bn||$n!==e||Kn!==n)&&(bn=Zn(e,n),$n=e,Kn=n);let{valid:h,points:i,position:r}=bn(new Uint8ClampedArray(a),u,s);self.postMessage({seq:t,valid:h,points:i,position:r})}});ca();})();
