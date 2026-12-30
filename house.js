var tt=Object.freeze({ceiling:2.75,eye:1.62,exterior:.24,partition:.12,skirt:.08,door:.85,head:2.1,handle:1,slider:2.25,sill:.85,lowSill:.1,passage:.65,landing:.8,cut:2.35}),oi=Object.freeze({bed:[[1.8,2,.5],[1.5,2,.5],[1.2,2,.5]],night:[[.45,.4,.48]],bench:[[1.25,.42,.43]],wardrobe:[[1.8,.6,2.46],[1.2,.6,2.46],[.9,.6,2.46]],sofa:[[2.15,.9,.42],[1.65,.88,.42]],chair:[[.78,.78,.41]],tea:[[1.1,.6,.38],[.85,.85,.38]],tv:[[1.8,.42,.46],[1.48,.42,.46]],dine:[[1.4,.8,.75],[.9,.9,.75]],diningChair:[[.44,.46,.45]],kitchenette:[[2.4,.6,.88],[1.8,.6,.88],[1.5,.6,.88],[1.2,.6,.88],[.9,.6,.88]],fridge:[[.72,.68,1.82]],washer:[[.6,.6,.85]],wc:[[.38,.68,.41]],sink:[[.9,.5,.82],[.6,.5,.82],[.45,.5,.82]],shower:[[.9,.9,2.05]],handshower:[[.22,.1,2.05]],seat:[[3.6,.68,.45],[2.4,.68,.45],[1.8,.68,.45]],desk:[[1.2,.6,.75],[.9,.6,.75]],shelf:[[1.2,.36,1.36]],lamp:[[.48,.48,1.58]],plant:[[.58,.58,1.18]]}),Sn=Object.freeze({headboard:1.05,tableLamp:.36,back:.78,tvCenter:1.1,screen:[1.45,1.23],upperDepth:.35,upperBottom:1.48,mirror:1.45});function uh(i,e,t,n,s,r){let[o,a,c]=oi[i][e],l=s%2,f=(l?a:o)*.5,h=(l?o:a)*.5;return{kind:i,index:e,w:o,d:a,h:c,a:t,b:n,turn:(s+4)%4,i:r,box:[t-f,n-h,t+f,n+h]}}var ts=[[0,1],[1,0],[0,-1],[-1,0]];function Wt(i,e,t){let[n,s]=ts[i.turn];return[i.a+s*e+n*t,i.b-n*e+s*t]}var{max:fh,min:dh,abs:Tc}=Math,Ec=tt.passage/2+.002,Ac=(i,e,t,n)=>[i-t/2,e-n/2,i+t/2,e+n/2],on=(i,e,t=0)=>i[0]<e[2]+t-1e-7&&i[2]>e[0]-t+1e-7&&i[1]<e[3]+t-1e-7&&i[3]>e[1]-t+1e-7,ph=(i,e)=>[dh(i[0],e[0]),dh(i[1],e[1]),fh(i[0],e[0]),fh(i[1],e[1])];function mh(i,e,t){let n=[],s=[],r=[];for(let o of t){if(o.i!==e&&o.j!==e)continue;let a=o.c===i[o.b]?1:-1,c=(h,u)=>{let d=o.point(o.at),m=o.point(o.at);m[o.b]+=a*u;let x=ph(d,m);return x[o.a]-=h/2,x[o.a+2]+=h/2,x};if(o.type==="窗"&&s.push({axis:o.a,box:c(o.w+.04,.22),sill:o.sill}),o.type!=="门"&&o.type!=="通")continue;let l=o.point(o.at),f=l.slice();f[o.b]+=a*.472,r.push({center:l,landing:f,wall:o}),n.push({box:c(.662,.812),fridge:c(tt.landing,.92)})}return{windows:s,doors:r,landings:n}}function Cc(i,e,t,n=!1){let s=t.map(E=>E.box),[r,o,a,c]=i,l=(r+a)/2,f=(o+c)/2,h=[r+.467,o+.467,a-.467,c-.467],u=(E,D)=>{let F=ph(E,D);for(let B of s)if(on(B,F,Ec))return!1;return!0},d=e.map(E=>E.landing);if(!n&&d.length<=1||!n&&d.every(E=>u(E,[E[0],f])&&u([E[0],f],[l,f])))return!0;function m(E){let D=h[E],F=h[E+2],B=[D,F,(D+F)/2,...d.map(q=>q[E])];for(let q of s)for(let z of[q[E]-Ec,q[E+2]+Ec])z>D&&z<F&&B.push(z);return[...new Set(B)].sort((q,z)=>q-z)}let x=m(0),g=m(1),p=x.length,y=[];for(let E of g)for(let D of x)y.push([D,E]);let _=([E,D])=>g.indexOf(D)*p+x.indexOf(E),v=new Int32Array(y.length).fill(-1),S=([E,D])=>Tc(E-l)+Tc(D-f),T=d.length?_(d[0]):y.reduce((E,D,F)=>u(D,D)&&(E<0||S(D)<S(y[E]))?F:E,-1);if(T<0||!u(y[T],y[T]))return null;let R=[T];v[T]=T;let L=T;for(let E=0;E<R.length;E++){let D=R[E];S(y[D])<S(y[L])&&(L=D);for(let F of[D+p,D-p,D+1,D-1])v[F]!==-1||Tc(D-F)===1&&Math.floor(D/p)!==Math.floor(F/p)||u(y[D],y[F])&&(v[F]=D,R.push(F))}if(d.some(E=>v[_(E)]<0))return null;if(!n)return!0;let M=[];function b(E){let D=[E];for(;v[E]!==E;)E=v[E],D.push(E);return D}for(let E of e){let D=b(L),F=b(_(E.landing)),B=D.find(J=>F.includes(J)),q=[...D.slice(0,D.indexOf(B)),...F.slice(0,F.indexOf(B)+1).reverse()].map(J=>y[J]);q.push(E.center);let z=[];for(let J of q){let U=z.length;U>1&&[0,1].some(G=>z[U-2][G]===J[G]&&z[U-1][G]===J[G])&&z.pop(),z.push(J)}for(let J=0;J+1<z.length;J+=2)M.push([z[J],z[J+1],z[J+2]||z[J+1]])}return{hub:y[L],routes:M}}var{min:Wn,max:po,abs:gh}=Math,mo=[.5,0,1,.25,.75],Rc=[0,1,.5,.25,.75],mr=[0,2,1,3],nd=new Set(["wardrobe","fridge","shelf","tv","sink"]),xh=([i,e,t,n])=>(t-i)*(n-e);function _h(i,e,t){let n=i[e],[s,r,o,a,c]=n,l=o-s,f=a-r,h=i.filter(Z=>Z[4]==="卧室").sort((Z,ce)=>xh(ce)-xh(Z)),u=c==="卧室"&&n!==h[0],d=[],m=[],{windows:x,doors:g,landings:p}=mh(n,e,t),y=[0,1,2,3].map(Z=>t.some(ce=>(ce.i===e||ce.j===e)&&ce.thickness>.2&&ce.c===n[Z]&&ce.b===Z%2)?.15:.095),_=s+y[0],v=r+y[1],S=o-y[2],T=a-y[3],R=null,L=(Z,ce,P,k,I)=>uh(Z,ce,k,I,P,e),M=(Z,ce,P,k,I,O=0)=>L(ce,P,(Z.turn+O+4)%4,...Wt(Z,k,I));function b(Z,ce,P,k,I=0){let[O,X]=oi[Z][ce],Q=P%2,ee=Q?v:_,W=Q?T:S,oe=ee+O*.5+I+(W-ee-O-2*I)*k,A=X*.5;return L(Z,ce,P,...[[oe,v+A],[_+A,oe],[oe,T-A],[S-A,oe]][P])}function E(Z,ce=[]){let P=Z.box;if(P[0]<_-1e-6||P[1]<v-1e-6||P[2]>S+1e-6||P[3]>T+1e-6||R&&["dine","diningChair","kitchenette","fridge"].includes(Z.kind)&&on(P,R,.04)||p.some(k=>on(P,Z.kind==="fridge"?k.fridge:k.box))||nd.has(Z.kind)&&x.some(k=>on(P,k.box)))return!1;if(["tv","wardrobe","sink","kitchenette","fridge"].includes(Z.kind)){let k=Z.turn%2,I=1-k;if(!t.some(O=>(O.i===e||O.j===e)&&O.a===k&&O.type!=="通"&&O.c===n[I+(Z.turn===2||Z.turn===3?2:0)]&&O.left<=[Z.a,Z.b][k]&&O.right>=[Z.a,Z.b][k]))return!1}for(let k of[d,ce])for(let I of k)if(on(P,I.box,.012))return!1;return!0}function D(...Z){for(let ce=0;ce<Z.length;ce++)if(!E(Z[ce],Z.slice(0,ce)))return;if(Cc(n,g,d.concat(Z))){for(let ce of Z)ce.guest=u,d.push(ce);return Z[0]}}function F(Z,ce=mr,P=Rc,k=!1){for(let I in oi[Z])for(let O of ce)for(let X of P){let Q=b(Z,+I,O,X);if(Z==="kitchenette"){let ee=x.some(W=>on(Q.box,W.box));if(ee&&!k)continue;Q.upper=!ee}if(D(Q))return Q}}function B(Z,ce,P,k,I){let[O,X]=Wt(Z,0,k),Q=Z.turn%2;ce=Wn(ce,Q?2*Wn(X-v,T-X):2*Wn(O-_,S-O)),P=Wn(P,Q?2*Wn(O-_,S-O):2*Wn(X-v,T-X)),Wn(ce,P)>.8&&m.push({a:O,b:X,w:ce,d:P,turn:Z.turn,style:I,i:e})}function q(){let Z=c==="套房"?[1,3,2,0]:u?[3,1,0,2]:[1,3,0,2],ce;e:for(let P of u?[1,2]:[0,1,2])for(let k of[!1,!0])for(let I of Z)for(let O of[.5,.34,.66,0,1,.18,.82]){let X=b("bed",P,I,O);if(!(!k&&x.some(Q=>on(X.box,Q.box)))&&D(X)){ce=X;break e}}if(ce){for(let P of[-1,1])D(M(ce,"night",0,P*(ce.w/2+.268),-.8));if(B(ce,ce.w+.94,1.9,.55,u?2:1),c==="套房"){let P=F("seat",[0,2],[1,.76,.5,0]);if(P||F("seat",[1,3]),P)for(let k of[-1,1]){let I=M(P,"tea",1,.45*k,1.22);if(D(I)){for(let O of[-1,1])if(D(M(I,"chair",0,1.1*O,0,O>0?-1:1)))break;B(I,2.52,1.62,0,0);break}}}else{!u&&(ce.turn%2?l:f)>3.34&&D(M(ce,"bench",0,0,1.29)),u&&J();e:for(let P of[0,1,2])for(let k of[2,3,1,0])for(let I of Rc){let O=b("wardrobe",P,k,I);if(!E(O))continue;let X=O.box.slice(),Q=k%2===0?1:0;if(k>=2?(X[Q+2]=X[Q],X[Q]-=.65):(X[Q]=X[Q+2],X[Q+2]+=.65),!d.some(ee=>on(X,ee.box))&&D(O))break e}}F("plant")}}function z(){for(let Z of[0,1]){let[ce,P]=oi.dine[Z];for(let k of[0,1])for(let I of c==="客厅"?[.75,.25,.5,1,0]:[.5,1,0,.25,.75])for(let O of[.5,0,1,.25,.75]){let X=k?P+1.04:ce,Q=k?ce:P+1.04,ee=L("dine",Z,k,_+X/2+I*(S-_-X),v+Q/2+O*(T-v-Q));if(!E(ee))continue;let W=[];for(let oe of[-1,1])for(let A of Z?[0]:[-.34,.34])W.push(M(ee,"diningChair",0,A,oe*(P/2+.268),oe>0?2:0));if(D(ee,...W))return ee}}}function J(){for(let Z of[0,1])for(let ce of[0,2,1,3])for(let P of mo){let k=b("desk",Z,ce,P);if(D(k,M(k,"diningChair",0,0,.566,2)))return k}}function U(){let Z=l>=f?[1,3,2,0]:[0,2,1,3],ce=!i.some(I=>I[4]==="餐厅"&&Wn(I[2]-I[0],I[3]-I[1])>=1.76&&po(I[2]-I[0],I[3]-I[1])>=2.5),P,k;e:for(let I of[!0,!1])for(let O of[0,1])for(let X of Z){let Q=X%2?S-_:T-v;if(!(I&&(Q<3.02||Q>5.78)))for(let ee of Q<4.4&&po(l,f)>6?[0,1,.19,.81,.35,.65,.5]:[.5,.35,.65,0,1,.19,.81]){let W=b("sofa",O,X,ee);if(!E(W))continue;let oe=I&&[0,1].map(A=>M(W,"tv",A,0,Q-(W.d+oi.tv[A][1])/2,2)).find(A=>E(A));if(!(I&&!oe))for(let A of[0,1]){let Me=M(W,"tea",A,0,W.d/2+.39+oi.tea[A][1]/2);if(D(W,Me,...oe?[oe]:[])){if(oe&&(R=[Wn(W.a,oe.a)-.49,Wn(W.b,oe.b)-.49,po(W.a,oe.a)+.49,po(W.b,oe.b)+.49]),ce&&!z()){d.length=0,R=null;continue}P=W,k=Me;break e}}}}if(!P&&(P=F("sofa",Z,mo),P)){let I=M(P,"tea",0,0,P.d/2+.69);D(I)&&(k=I)}if(P&&B(P,P.w+.65,2.04,.95,0),k){for(let I of[1,-1])if(D(M(k,"chair",0,I*(k.w/2+.82),0,I>0?-1:1)))break}if(i.some(I=>I[4]==="厨房"||I[4]==="餐厅")||G(),P){for(let I of[-1,1])if(D(M(P,"lamp",0,I*(P.w/2+.32),0)))break}F("plant",[2,0,1,3])}function G(){for(let Z of[!1,!0])for(let ce of[0,1,2,3,4])for(let P of mr)for(let k of[0,1]){let I=b("kitchenette",ce,P,k);if(!E(I))continue;let O=x.some(X=>on(I.box,X.box));if(!(O&&!Z)){I.upper=!O;for(let X of[1,-1])if(D(I,M(I,"fridge",0,X*(I.w/2+.382),.04)))return}}F("kitchenette",mr,mo)||F("kitchenette",mr,mo,!0),F("fridge")}function K(){let Z=(k,I)=>{let O=[];for(let X of mr)for(let Q of Rc){let ee=b(k,I,X,Q);E(ee)&&O.push(ee)}return O},ce=[0,1,2].flatMap(k=>Z("sink",k)),P=Z("wc",0);for(let k of["shower","handshower"]){let I=X=>x.some(Q=>Q.axis===X.turn%2&&on(X.box,Q.box)&&(X.turn%2?Math.abs(X.a-(Q.box[0]+Q.box[2])*.5):Math.abs(X.b-(Q.box[1]+Q.box[3])*.5))<.571),O=Z(k,0).sort((X,Q)=>+I(X)-I(Q));for(let X of ce)for(let Q of P)if(!on(X.box,Q.box,.05)){for(let ee of O)if(!(on(ee.box,X.box,.022)||on(ee.box,Q.box,.022))&&(ee.left=Wt(ee,-.45,0).some((W,oe)=>gh(W-n[oe])<.18||gh(W-n[oe+2])<.18),D(X,Q,ee)))return}}F("wc"),F("sink"),F("handshower")}(c==="卧室"||c==="套房")&&q(),c==="客厅"&&U(),c==="厨房"&&(G(),F("washer")),c==="浴室"&&K(),c==="餐厅"&&(i.some(Z=>Z[4]==="厨房")||G(),z(),F("plant")),c==="书房"&&(J(),F("shelf"),F("chair",[2,3,1,0]),F("plant")),c==="阳台"&&(F("plant"),F("chair",[2,0,1,3]));let ie=Cc(n,g,d,!0);if(!ie)throw Error("通道不足，请给门口多留一些空间");return{items:d,rugs:m,...ie}}var{abs:Pc,min:Xn,max:Un,hypot:vh}=Math,gn=(i,e,t)=>Un(e,Xn(i,t)),Dt=i=>Math.round(i*10)/10,yh=i=>JSON.parse(JSON.stringify(i)),go=[["经典两室",[[0,0,3.6,3.8,"卧室"],[3.6,0,7.2,3.8,"卧室"],[0,3.8,7.2,8,"客厅"],[7.2,0,9.5,3.8,"书房"],[7.2,3.8,9.5,6,"厨房"],[7.2,6,9.5,8,"浴室"]]],["温馨一居",[[0,0,3,4,"卧室"],[0,4,3,6,"浴室"],[3,0,8,6,"客厅"],[4.8,-1.5,8,0,"阳台"]]],["南北三居",[[0,0,3.3,4,"卧室"],[3.3,0,8.5,7.5,"客厅"],[8.5,0,12,4,"卧室"],[0,4,3.3,7.5,"卧室"],[8.5,4,12,5.7,"厨房"],[8.5,5.7,12,7.5,"浴室"],[3.3,-1.5,8.5,0,"阳台"]]],["手枪小宅",[[0,0,3,3.5,"卧室"],[3,0,6,3.5,"卧室"],[6,0,9,3.5,"厨房"],[0,3.5,6,6,"客厅"],[0,6,3,8.2,"书房"],[0,8.2,3,10,"浴室"]]],["阳光横厅",[[0,0,11,4.5,"客厅"],[0,4.5,4,8,"卧室"],[4,4.5,7,8,"书房"],[7,4.5,9,8,"浴室"],[9,4.5,11,8,"厨房"]]],["狭长小家",[[0,0,4,3.6,"卧室"],[0,3.6,4,8.6,"客厅"],[0,8.6,2,11,"厨房"],[2,8.6,4,11,"浴室"]]],["转角书屋",[[0,0,4,4,"卧室"],[0,4,4,6,"书房"],[0,6,8,10.2,"客厅"],[4,4,6,6,"厨房"],[6,4,8,6,"浴室"]]],["自由起笔",[[0,0,6,5,"客厅"]]]],Pi=i=>({preset:+i,name:go[i][0],rooms:yh(go[i][1]),edits:+i==0?{"0/2/0/1":{type:"门",at:.744}}:{}}),Mh=i=>[(i[0]+i[2])/2,(i[1]+i[3])/2],xo=i=>[0,1,2,3].map(e=>(e<2?Xn:Un)(...i.map(t=>t[e])));function Cs(i){let e=[];for(let s=0;s<i.rooms.length;s++)for(let r=0;r<2;r++)for(let o=0;o<2;o++){let u=function(m,x){let g=m-h;if(g>.001&&(x<0||s<x)){let p=[s,x,r,o].join("/"),y=i.edits[p]||{},_=a[4]==="套房"&&g>4.5||a[4]==="客厅"||a[4]==="阳台"||!!y.low,v=g<.72&&y.type==="窗"?"墙":y.type||(x<0&&g>=1.55&&a[4]!=="厨房"&&!(a[4]==="客厅"&&i.rooms.length===1&&r===0&&o===1)&&(r===0||a[4]==="阳台"||g>3.6&&a[4]==="客厅"&&o===0)?"窗":"墙"),S=v==="窗"?Xn(g-.36,g*(_?.78:.6)):tt.door,T=gn(h+g*(y.at??.5),h+S/2+.14,m-S/2-.14);e.push({key:p,i:s,j:x,a:r,b:c,c:l,n:o,left:h,right:m,len:g,at:T,w:S,type:v,wide:_,point:R=>r?[l,R]:[R,l]})}h=m},a=i.rooms[s],c=1-r,l=a[c+2*o],f=a[r+2],h=a[r],d=[];i.rooms.forEach((m,x)=>{m[c+2*(1-o)]===l&&m[r]<f&&m[r+2]>h&&d.push(x)}),d.sort((m,x)=>i.rooms[m][r]-i.rooms[x][r]);for(let m of d){let x=i.rooms[m];x[r]>h&&u(x[r],-1),u(Xn(f,x[r+2]),m)}u(f,-1)}let t=i.rooms.map((s,r)=>r),n=s=>s.len+([s.i,s.j].some(r=>i.rooms[r][4]==="客厅")?4:0)-([s.i,s.j].some(r=>i.rooms[r][4]==="浴室")?2:0);for(let s of e.filter(r=>r.j>=0&&r.len>=.92).sort((r,o)=>(o.type!=="墙")-(r.type!=="墙")+(n(o)-n(r))*.01)){let r=t[s.i],o=t[s.j];if(r!==o){s.type==="墙"&&(s.type="门");for(let a=0;a<t.length;a++)t[a]===o&&(t[a]=r)}}if(t.some(s=>s!==t[0]))throw Error("新房间请紧挨小屋画，留出一扇门的宽度");for(let s of e){let r=s.j>=0&&[s.i,s.j].some(o=>i.rooms[o][4]==="阳台");if(s.slider=r&&s.type==="门",s.thickness=s.j<0||r?tt.exterior:tt.partition,s.sill=s.type==="窗"?s.wide?tt.lowSill:tt.sill:0,s.head=s.type==="门"?s.slider?tt.slider:tt.head:2.35,s.type==="门"||s.type==="通"){s.w=s.type==="通"?s.len:s.slider?Xn(Un(.85,s.len*.72),s.len-.14):tt.door;let o=Xn(s.w*.5+.153,s.len*.5);s.at=gn(s.at,s.left+o,s.right-o),s.type==="通"&&(s.at=(s.left+s.right)/2)}}return e}function _o(i){if(!i.rooms.length||i.rooms.length>24)throw Error("请一次画一套小屋，最多二十四间");for(let[e,t]of i.rooms.entries()){if(Xn(t[2]-t[0],t[3]-t[1])<1.04)throw Error("房间太窄了，稍微拉宽一点");for(let n of i.rooms.slice(0,e))if(Xn(t[2],n[2])>Un(t[0],n[0])&&Xn(t[3],n[3])>Un(t[1],n[1]))throw Error("这里已有房间，试试往空白处拉")}return Cs(i)}function vo(i,e,t,n){let s=yh(i),r=s.rooms;if(delete s.preset,t==="涂房"){let o=[...e,...n].map((c,l)=>{let f=r.flatMap(h=>[h[l%2],h[l%2+2]]).sort((h,u)=>Pc(h-c)-Pc(u-c))[0];return Pc(c-f)<.5?f:Dt(c)});for(let c of[0,1])o[c]>o[c+2]&&([o[c],o[c+2]]=[o[c+2],o[c]]);if((o[2]-o[0])*(o[3]-o[1])<1)throw Error("按住拖出一个房间");let a=r.findIndex(c=>c[0]<=o[0]&&c[1]<=o[1]&&c[2]>=o[2]&&c[3]>=o[3]);if(a>=0){let c=r[a],l=(o[2]-o[0])/(c[2]-c[0])<(o[3]-o[1])/(c[3]-c[1])?0:1;o[1-l]=c[1-l],o[3-l]=c[3-l],o[l]-c[l]<=c[l+2]-o[l+2]?(o[l]=c[l],c[l]=o[l+2]):(o[l+2]=c[l+2],c[l+2]=o[l])}r.push([...o,"卧室"])}else if(t==="拖墙"){let o=Dt(n[e.b]),a=[[e.i,e.b+2*e.n]];for(let[c,l]of a){let f=r[c],h=l<2?l+2:l-2;r.forEach((u,d)=>{u[h]===e.c&&u[e.a]<f[e.a+2]&&u[e.a+2]>f[e.a]&&!a.some(([m])=>m===d)&&a.push([d,h])})}for(let[c,l]of a)r[c][l]=o}else if(t==="擦墙"){if(e.j<0)throw Error("外墙要保留，挑两间房中间的墙");let o=r[e.i],a=r[e.j];if(o[e.a]===a[e.a]&&o[e.a+2]===a[e.a+2]){let c=o[4]==="卧室"&&a[4]==="卧室"?"套房":[o[4],a[4]].includes("客厅")?"客厅":o[4];r[e.i]=[...xo([o,a]),c],r.splice(e.j,1);let l={};for(let[f,h]of Object.entries(s.edits)){let[u,d,m,x]=f.split("/").map(Number);[u,d].includes(e.i)||[u,d].includes(e.j)||(l[[u-(u>e.j),d-(d>e.j),m,x].join("/")]=h)}s.edits=l}else s.edits[e.key]={type:"通"}}else{if(t==="开窗"!=e.j<0)throw Error(e.j<0?"请在隔墙点一下开门":"请在外墙点一下开窗");if(e.len<.92)throw Error("这段墙太短了");if(t==="开门")for(let o of Cs(i))o.type==="门"&&(s.edits[o.key]={type:"门",at:(o.at-o.left)/o.len});s.edits[e.key]={type:e.j<0?"窗":"门",low:e.j<0,at:gn((n[e.a]-e.left)/e.len,0,1)}}return _o(s),s}function Ic(i,e,t){let n=s=>vh(s.c-e[s.b],Un(0,s.left-e[s.a],e[s.a]-s.right));return i.filter(s=>t==="开窗"?s.j<0:t==="拖墙"||s.j>=0).sort((s,r)=>n(s)-n(r))[0]}function gr(i){let e=_o(i),t=[],n=[],s=[],r=[],o=[],a=i.rooms;for(let h of e){let u=h.at-h.w/2,d=h.at+h.w/2;h.parts=h.type==="通"?[]:h.type==="墙"?[[h.left,h.right]]:[[h.left,u],[d,h.right]];let m=h.type==="窗"?[[h.left,h.right]]:h.parts;for(let[x,g]of m)t.push(Ac(...h.point((x+g)/2),h.a?h.thickness:g-x,h.a?g-x:h.thickness));if(h.type==="门"){let x=h.slider?Un(0,(h.w-.9)/2):.025;h.clearWidth=h.w-2*x;for(let g of[-1,1])x&&t.push(Ac(...h.point(h.at+g*(h.w-x)/2),h.a?h.thickness:x,h.a?x:h.thickness))}}for(let h=0;h<a.length;h++){let u=_h(a,h,e);n.push(...u.items),o.push(...u.rugs),s.push(...u.routes),r.push(u.hub)}let c=t.slice();for(let h of n)t.push(h.box);let l=([h,u],d=.18)=>a.some(m=>h>=m[0]&&h<=m[2]&&u>=m[1]&&u<=m[3])&&!t.some(m=>h>m[0]-d&&h<m[2]+d&&u>m[1]-d&&u<m[3]+d),f=Un(0,a.findIndex(h=>h[4]==="客厅"));return{preset:i.preset,walls:e,rooms:a,items:n,rugs:o,clear:l,routes:s,spaces:r,barriers:t,wallsOnly:c,start:r[f],bounds:xo(a)}}function bh(i,e,t,n){let[s,r]=e,o=Math.ceil(vh(t,n)/.06);for(let a=0;a<o;a++)i.clear([s+t/o,r])&&(s+=t/o),i.clear([s,r+n/o])&&(r+=n/o);return[s,r]}function Sh(i){let e=1;for(let[n,s,r,o,a]of i.rooms){let c=Xn(r-n,o-s),l=Un(r-n,o-s);a==="浴室"&&(e=Un(e,1.7/c)),a==="卧室"&&l<3&&(e=Un(e,2.4/c))}if(e<=1.001)return i;let t=n=>Math.round(n*e*1e3)/1e3;return{...i,rooms:i.rooms.map(n=>[...n.slice(0,4).map(t),n[4]])}}var Dc=(i,e,t=-.265)=>[...i,Math.atan2(i[0]-e[0],i[1]-e[1]),t,tt.eye];function Lc(i){let e=i.items.find(n=>n.kind==="sofa");if(!e)return[...i.start,0,-.18,tt.eye];let t=i.rooms[e.i];for(let[n,s]of[[-1.48,2.75],[1.48,2.75],[-.91,2.43],[.91,2.43],[0,2.3]]){let r=Wt(e,n,s);if(t[0]<r[0]&&t[2]>r[0]&&t[1]<r[1]&&t[3]>r[1]&&i.clear(r,.258))return Dc(r,Wt(e,0,.33),-.302)}return Dc(i.start,[e.a,e.b],-.265)}var Wh=0,fl=1,Xh=2;var dl=1,qh=2,jn=3,pi=0,Ht=1,en=2,Mi=0,as=1,Zr=2,pl=3,ml=4,Yh=5,ki=100,Zh=101,Jh=102,jh=103,$h=104,Kh=200,Qh=201,eu=202,tu=203,Go=204,Wo=205,nu=206,iu=207,su=208,ru=209,ou=210,au=211,cu=212,lu=213,hu=214,va=0,ya=1,Ma=2,cs=3,ba=4,Sa=5,wa=6,Ta=7,gl=0,uu=1,fu=2,bi=0,du=1,pu=2,mu=3,gu=4,xu=5,_u=6,vu=7;var xl=300,gs=301,xs=302,Ea=303,Aa=304,Jr=306,mi=1e3,Oi=1001,Xo=1002,cn=1003,yu=1004;var jr=1005;var Rt=1006,Ca=1007;var $n=1008;var ln=1009,_l=1010,vl=1011,er=1012,Ra=1013,En=1014,An=1015,Kn=1016,Pa=1017,Ia=1018,tr=1020,yl=35902,Ml=35899,bl=1021,Sl=1022,hn=1023,qs=1026,nr=1027,wl=1028,Da=1029,Tl=1030,La=1031;var Ua=1033,$r=33776,Kr=33777,Qr=33778,eo=33779,Na=35840,Fa=35841,Oa=35842,Ba=35843,ka=36196,za=37492,Va=37496,Ha=37808,Ga=37809,Wa=37810,Xa=37811,qa=37812,Ya=37813,Za=37814,Ja=37815,ja=37816,$a=37817,Ka=37818,Qa=37819,ec=37820,tc=37821,nc=36492,ic=36494,sc=36495,rc=36283,oc=36284,ac=36285,cc=36286;var Er=2300,qo=2301,Ho=2302,al=2400,cl=2401,ll=2402;var Mu=3200,bu=3201;var El=0,Su=1,Si="",Yt="srgb",ls="srgb-linear",Ar="linear",ht="srgb";var os=7680;var hl=519,wu=512,Tu=513,Eu=514,to=515,Au=516,Cu=517,Ru=518,Pu=519,Yo=35044;var Al="300 es",Bn=2e3,Cr=2001;var gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uc=Math.PI/180,Zo=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function id(i,e){return(i%e+e)%e}function Nc(i,e,t){return(1-t)*i+t*e}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==u||l!==d||f!==m){let g=1-a,p=c*u+l*d+f*m+h*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),T=Math.atan2(S,p*y);g=Math.sin(g*T)/S,a=Math.sin(a*T)/S}let v=a*y;if(c=c*g+u*v,l=l*g+d*v,f=f*g+m*v,h=h*g+x*v,g===1-a){let S=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=S,l*=S,f*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+f*h+c*d-l*u,e[t+1]=c*m+f*u+l*h-a*d,e[t+2]=l*m+f*d+a*u-c*h,e[t+3]=f*m-a*h-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),h=a(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"YZX":this._x=u*f*h+l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h-u*d*m;break;case"XZY":this._x=u*f*h-l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*f,this.y=n+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new V,wh=new xi,Ye=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],_=s[4],v=s[7],S=s[2],T=s[5],R=s[8];return r[0]=o*x+a*y+c*S,r[3]=o*g+a*_+c*T,r[6]=o*p+a*v+c*R,r[1]=l*x+f*y+h*S,r[4]=l*g+f*_+h*T,r[7]=l*p+f*v+h*R,r[2]=u*x+d*y+m*S,r[5]=u*g+d*_+m*T,r[8]=u*p+d*v+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,m=t*h+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-f*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(f*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Oc.makeScale(e,t)),this}rotate(e){return this.premultiply(Oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new Ye;function Cl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElement(i)}function Iu(){let i=Rr("canvas");return i.style.display="block",i}var Th={};function Ys(i){i in Th||(Th[i]=!0,console.warn(i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Eh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sd(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:e,whitePoint:n,transfer:Ar,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var st=sd();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=Rr("canvas")),Rs.width=e.width,Rs.height=e.height;let s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rd=0,Zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bc(s[o].image)):r.push(Bc(s[o]))}else r=Bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var od=0,kc=new V,Vt=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Rt,o=$n,a=hn,c=ln,l=i.DEFAULT_ANISOTROPY,f=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Bi(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=xl;Vt.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,S=(p+1)/2,T=(f+u)/4,R=(h+x)/4,L=(m+g)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=R/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=L/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=L/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(u-f)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Vt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pr=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Js=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),Mo.subVectors(this.max,xr),Ps.subVectors(e.a,xr),Is.subVectors(e.b,xr),Ds.subVectors(e.c,xr),Ii.subVectors(Is,Ps),Di.subVectors(Ds,Is),ns.subVectors(Ps,Ds);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-ns.z,ns.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,ns.z,0,-ns.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-ns.y,ns.x,0];return!zc(t,Ps,Is,Ds,Mo)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,Ps,Is,Ds,Mo))?!1:(bo.crossVectors(Ii,Di),t=[bo.x,bo.y,bo.z],zc(t,Ps,Is,Ds,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new V,new V,new V,new V,new V,new V,new V,new V],Nn=new V,yo=new Zn,Ps=new V,Is=new V,Ds=new V,Ii=new V,Di=new V,ns=new V,xr=new V,Mo=new V,bo=new V,is=new V;function zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),f=n.dot(is);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var ad=new Zn,_r=new V,Vc=new V,_i=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ad.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(Vc)),this.expandByPoint(_r.copy(e.center).sub(Vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ci=new V,Hc=new V,So=new V,Li=new V,Gc=new V,wo=new V,Wc=new V,$o=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hc.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(So),a=Li.dot(this.direction),c=-Li.dot(So),l=Li.lengthSq(),f=Math.abs(1-o*o),h,u,d,m;if(f>0)if(h=o*c-a,u=o*a-c,m=r*f,h>=0)if(u>=-m)if(u<=m){let x=1/f;h*=x,u*=x,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hc).addScaledVector(So,u),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){Gc.subVectors(t,e),wo.subVectors(n,e),Wc.crossVectors(Gc,wo);let o=this.direction.dot(Wc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);let c=a*this.direction.dot(wo.crossVectors(Li,wo));if(c<0)return null;let l=a*this.direction.dot(Gc.cross(Li));if(l<0||c+l>o)return null;let f=-a*Li.dot(Wc);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,o,a,c,l,f,h,u,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,h,u,d,m,x,g)}set(e,t,n,s,r,o,a,c,l,f,h,u,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=o*f,d=o*h,m=a*f,x=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*f,d=c*h,m=l*f,x=l*h;t[0]=u+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-m,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*f,d=c*h,m=l*f,x=l*h;t[0]=u-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*f,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*f,d=o*h,m=a*f,x=a*h;t[0]=c*f,t[4]=m*l-d,t[8]=u*l+x,t[1]=c*h,t[5]=x*l+u,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*f,t[4]=x-u*h,t[8]=m*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=d*h+m,t[10]=u-x*h}else if(e.order==="XZY"){let u=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=u*h+x,t[5]=o*f,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*f,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cd,e,ld)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ui.crossVectors(n,xn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ui.crossVectors(n,xn)),Ui.normalize(),To.crossVectors(xn,Ui),s[0]=Ui.x,s[4]=To.x,s[8]=xn.x,s[1]=Ui.y,s[5]=To.y,s[9]=xn.y,s[2]=Ui.z,s[6]=To.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],S=n[15],T=s[0],R=s[4],L=s[8],M=s[12],b=s[1],E=s[5],D=s[9],F=s[13],B=s[2],q=s[6],z=s[10],J=s[14],U=s[3],G=s[7],K=s[11],ie=s[15];return r[0]=o*T+a*b+c*B+l*U,r[4]=o*R+a*E+c*q+l*G,r[8]=o*L+a*D+c*z+l*K,r[12]=o*M+a*F+c*J+l*ie,r[1]=f*T+h*b+u*B+d*U,r[5]=f*R+h*E+u*q+d*G,r[9]=f*L+h*D+u*z+d*K,r[13]=f*M+h*F+u*J+d*ie,r[2]=m*T+x*b+g*B+p*U,r[6]=m*R+x*E+g*q+p*G,r[10]=m*L+x*D+g*z+p*K,r[14]=m*M+x*F+g*J+p*ie,r[3]=y*T+_*b+v*B+S*U,r[7]=y*R+_*E+v*q+S*G,r[11]=y*L+_*D+v*z+S*K,r[15]=y*M+_*F+v*J+S*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],u=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*u+n*l*u+s*a*d-n*c*d)+x*(+t*c*d-t*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+g*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*f-n*l*f)+p*(-s*a*f-t*c*h+t*a*u+s*o*h-n*o*u+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],u=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=h*g*l-x*u*l+x*c*d-a*g*d-h*c*p+a*u*p,_=m*u*l-f*g*l-m*c*d+o*g*d+f*c*p-o*u*p,v=f*x*l-m*h*l+m*a*d-o*x*d-f*a*p+o*h*p,S=m*h*c-f*x*c-m*a*u+o*x*u+f*a*g-o*h*g,T=t*y+n*_+s*v+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=y*R,e[1]=(x*u*r-h*g*r-x*s*d+n*g*d+h*s*p-n*u*p)*R,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*R,e[3]=(h*c*r-a*u*r-h*s*l+n*u*l+a*s*d-n*c*d)*R,e[4]=_*R,e[5]=(f*g*r-m*u*r+m*s*d-t*g*d-f*s*p+t*u*p)*R,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*R,e[7]=(o*u*r-f*c*r+f*s*l-t*u*l-o*s*d+t*c*d)*R,e[8]=v*R,e[9]=(m*h*r-f*x*r-m*n*d+t*x*d+f*n*p-t*h*p)*R,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*R,e[11]=(f*a*r-o*h*r-f*n*l+t*h*l+o*n*d-t*a*d)*R,e[12]=S*R,e[13]=(f*x*s-m*h*s+m*n*u-t*x*u-f*n*g+t*h*g)*R,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*R,e[15]=(o*h*s-f*a*s+f*n*c-t*h*c-o*n*u+t*a*u)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,m=r*h,x=o*f,g=o*h,p=a*h,y=c*l,_=c*f,v=c*h,S=n.x,T=n.y,R=n.z;return s[0]=(1-(x+p))*S,s[1]=(d+v)*S,s[2]=(m-_)*S,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(u+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+_)*R,s[9]=(g-y)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let l=1/r,f=1/o,h=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=f,Fn.elements[5]*=f,Fn.elements[6]*=f,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Bn,c=!1){let l=this.elements,f=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Bn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Cr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bn,c=!1){let l=this.elements,f=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Bn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Cr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new V,Fn=new at,cd=new V(0,0,0),ld=new V(1,1,1),Ui=new V,To=new V,xn=new V,Ch=new at,Rh=new xi,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hd=0,Ph=new V,Us=new xi,li=new at,Eo=new V,vr=new V,ud=new V,fd=new xi,Ih=new V(1,0,0),Dh=new V(0,1,0),Lh=new V(0,0,1),Uh={type:"added"},dd={type:"removed"},Ns={type:"childadded",child:null},Xc={type:"childremoved",child:null},Kt=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Jn,n=new xi,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ye}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(vr,Eo,this.up):li.lookAt(Eo,vr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(li),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dd),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new V(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new V,hi=new V,qc=new V,ui=new V,Fs=new V,Os=new V,Nh=new V,Yc=new V,Zc=new V,Jc=new V,jc=new ut,$c=new ut,Kc=new ut,fi=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),hi.subVectors(n,t),qc.subVectors(e,t);let o=On.dot(On),a=On.dot(hi),c=On.dot(qc),l=hi.dot(hi),f=hi.dot(qc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(l*c-a*f)*u,m=(o*f-a*c)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return jc.setScalar(0),$c.setScalar(0),Kc.setScalar(0),jc.fromBufferAttribute(e,t),$c.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),hi.subVectors(e,t),On.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),On.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fs.subVectors(s,n),Os.subVectors(r,n),Yc.subVectors(e,n);let c=Fs.dot(Yc),l=Os.dot(Yc);if(c<=0&&l<=0)return t.copy(n);Zc.subVectors(e,s);let f=Fs.dot(Zc),h=Os.dot(Zc);if(f>=0&&h<=f)return t.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Fs,o);Jc.subVectors(e,r);let d=Fs.dot(Jc),m=Os.dot(Jc);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Os,a);let g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return Nh.subVectors(r,s),a=(h-f)/(h-f+(d-m)),t.copy(s).addScaledVector(Nh,a);let p=1/(g+x+u);return o=x*p,a=u*p,t.copy(n).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=id(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qc(o,r,e+1/3),this.g=Qc(o,r,e),this.b=Qc(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return st.workingToColorSpace(qt.copy(this),e),Math.round(Ke(qt.r*255,0,255))*65536+Math.round(Ke(qt.g*255,0,255))*256+Math.round(Ke(qt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Yt){st.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Ao);let n=Nc(Ni.h,Ao.h,t),s=Nc(Ni.s,Ao.s,t),r=Nc(Ni.l,Ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new et;et.NAMES=Lu;var pd=0,vi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=as,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Wo,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dr=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new V,Co=new Ne,md=0,an=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:md++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yo&&(e.usage=this.usage),e}};var Lr=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ur=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},gd=0,wn=new at,el=new Kt,Bs=new V,_n=new Zn,yr=new Zn,Ot=new V,Ut=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cl(e)?Ur:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(_n.min,yr.min),_n.expandByPoint(Ot),Ot.addVectors(_n.max,yr.max),_n.expandByPoint(Ot)):(_n.expandByPoint(yr.min),_n.expandByPoint(yr.max))}_n.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Ot.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(e,l),Ot.add(Bs)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new V,c[L]=new V;let l=new V,f=new V,h=new V,u=new Ne,d=new Ne,m=new Ne,x=new V,g=new V;function p(L,M,b){l.fromBufferAttribute(n,L),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),f.sub(l),h.sub(l),d.sub(u),m.sub(u);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(E),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(E),a[L].add(x),a[M].add(x),a[b].add(x),c[L].add(g),c[M].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,M=y.length;L<M;++L){let b=y[L],E=b.start,D=b.count;for(let F=E,B=E+D;F<B;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new V,v=new V,S=new V,T=new V;function R(L){S.fromBufferAttribute(s,L),T.copy(S);let M=a[L];_.copy(M),_.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(T,M);let E=v.dot(c[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,E)}for(let L=0,M=y.length;L<M;++L){let b=y[L],E=b.start,D=b.count;for(let F=E,B=E+D;F<B;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,f=new V,h=new V;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*f;for(let p=0;p<f;p++)u[m++]=l[d++]}return new an(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fh=new at,ss=new $o,Ro=new _i,Oh=new V,Po=new V,Io=new V,Do=new V,tl=new V,Lo=new V,Bh=new V,Uo=new V,At=class extends Kt{constructor(e=new Ut,t=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(tl.fromBufferAttribute(h,e),o?Lo.addScaledVector(tl,f):Lo.addScaledVector(tl.sub(t),f))}t.add(Lo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(Ro.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ro,Oh)===null||ss.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Fh.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Fh),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let T=a.getX(v),R=a.getX(v+1),L=a.getX(v+2);s=No(this,p,e,n,l,f,h,T,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=No(this,o,e,n,l,f,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let T=v,R=v+1,L=v+2;s=No(this,p,e,n,l,f,h,T,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;s=No(this,o,e,n,l,f,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function xd(i,e,t,n,s,r,o,a){let c;if(e.side===Ht?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===pi,a),c===null)return null;Uo.copy(a),Uo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Uo);return l<t.near||l>t.far?null:{distance:l,point:Uo.clone(),object:i}}function No(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Po),i.getVertexPosition(c,Io),i.getVertexPosition(l,Do);let f=xd(i,e,t,n,Po,Io,Do,Bh);if(f){let h=new V;fi.getBarycoord(Bh,Po,Io,Do,h),s&&(f.uv=fi.getInterpolatedAttribute(s,a,c,l,h,new Ne)),r&&(f.uv1=fi.getInterpolatedAttribute(r,a,c,l,h,new Ne)),o&&(f.normal=fi.getInterpolatedAttribute(o,a,c,l,h,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};fi.getNormal(Po,Io,Do,u.normal),f.face=u,f.barycoord=h}return f}var kn=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(h,2));function m(x,g,p,y,_,v,S,T,R,L,M){let b=v/R,E=S/L,D=v/2,F=S/2,B=T/2,q=R+1,z=L+1,J=0,U=0,G=new V;for(let K=0;K<z;K++){let ie=K*E-F;for(let Z=0;Z<q;Z++){let ce=Z*b-D;G[x]=ce*y,G[g]=ie*_,G[p]=B,l.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[p]=T>0?1:-1,f.push(G.x,G.y,G.z),h.push(Z/R),h.push(1-K/L),J+=1}}for(let K=0;K<L;K++)for(let ie=0;ie<R;ie++){let Z=u+ie+q*K,ce=u+ie+q*(K+1),P=u+(ie+1)+q*(K+1),k=u+(ie+1)+q*K;c.push(Z,ce,k),c.push(ce,P,k),U+=6}a.addGroup(d,U,M),d+=U,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let s in n)e[s]=n[s]}return e}function _d(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Uu={clone:_s,merge:Jt},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=_d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new V,kh=new Ne,zh=new Ne,Bt=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,kh,zh),t.subVectors(zh,kh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ks=-90,zs=1,Ko=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(ks,zs,e,t);s.layers=this.layers,this.add(s);let r=new Bt(ks,zs,e,t);r.layers=this.layers,this.add(r);let o=new Bt(ks,zs,e,t);o.layers=this.layers,this.add(o);let a=new Bt(ks,zs,e,t);a.layers=this.layers,this.add(a);let c=new Bt(ks,zs,e,t);c.layers=this.layers,this.add(c);let l=new Bt(ks,zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fr=class extends Vt{constructor(e=[],t=gs,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qo=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new kn(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Mi});r.uniforms.tEquirect.value=t;let o=new At(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=Rt),new Ko(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Md={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var hs=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yo,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new V,Or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$s=class extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vs,Mr=new V,Hs=new V,Gs=new V,Ws=new Ne,br=new Ne,Nu=new at,Fo=new V,Sr=new V,Oo=new V,Vh=new Ne,nl=new Ne,Hh=new Ne,Br=class extends Kt{constructor(e=new $s){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ea(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new Or(n,3,0,!1)),Vs.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new Ne(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Nu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Bo(Fo.set(-.5,-.5,0),Gs,o,Hs,s,r),Bo(Sr.set(.5,-.5,0),Gs,o,Hs,s,r),Bo(Oo.set(.5,.5,0),Gs,o,Hs,s,r),Vh.set(0,0),nl.set(1,0),Hh.set(1,1);let a=e.ray.intersectTriangle(Fo,Sr,Oo,!1,Mr);if(a===null&&(Bo(Sr.set(-.5,.5,0),Gs,o,Hs,s,r),nl.set(0,1),a=e.ray.intersectTriangle(Fo,Oo,Sr,!1,Mr),a===null))return;let c=e.ray.origin.distanceTo(Mr);c<e.near||c>e.far||t.push({distance:c,point:Mr.clone(),uv:fi.getInterpolation(Mr,Fo,Sr,Oo,Vh,nl,Hh,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Bo(i,e,t,n,s,r){Ws.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(br.x=r*Ws.x-s*Ws.y,br.y=s*Ws.x+r*Ws.y):br.copy(Ws),i.copy(e),i.x+=br.x,i.y+=br.y,i.applyMatrix4(Nu)}var us=class extends Vt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=cn,f=cn,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var il=new V,bd=new V,Sd=new Ye,qn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=il.subVectors(n,t).cross(bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sd.getNormalMatrix(e),s=this.coplanarPoint(il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new _i,wd=new Ne(.5,.5),ko=new V,fs=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],_=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-o,d-f,p-m,S-y).normalize(),s[1].setComponents(l+o,d+f,p+m,S+y).normalize(),s[2].setComponents(l+a,d+h,p+x,S+_).normalize(),s[3].setComponents(l-a,d-h,p-x,S-_).normalize(),n)s[4].setComponents(c,u,g,v).normalize(),s[5].setComponents(l-c,d-u,p-g,S-v).normalize();else if(s[4].setComponents(l-c,d-u,p-g,S-v).normalize(),t===Bn)s[5].setComponents(l+c,d+u,p+g,S+v).normalize();else if(t===Cr)s[5].setComponents(c,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=wd.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ds=class extends Vt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yi=class extends Vt{constructor(e,t,n=En,s,r,o,a=cn,c=cn,l,f=qs,h=1){if(f!==qs&&f!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kr=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var zr=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(d,2));function y(){let v=new V,S=new V,T=0,R=(t-e)/n;for(let L=0;L<=r;L++){let M=[],b=L/r,E=b*(t-e)+e;for(let D=0;D<=s;D++){let F=D/s,B=F*c+a,q=Math.sin(B),z=Math.cos(B);S.x=E*q,S.y=-b*n+g,S.z=E*z,h.push(S.x,S.y,S.z),v.set(q,R,z).normalize(),u.push(v.x,v.y,v.z),d.push(F,1-b),M.push(m++)}x.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let b=x[M][L],E=x[M+1][L],D=x[M+1][L+1],F=x[M][L+1];(e>0||M!==0)&&(f.push(b,E,F),T+=3),(t>0||M!==r-1)&&(f.push(E,D,F),T+=3)}l.addGroup(p,T,0),p+=T}function _(v){let S=m,T=new Ne,R=new V,L=0,M=v===!0?e:t,b=v===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),m++;let E=m;for(let D=0;D<=s;D++){let B=D/s*c+a,q=Math.cos(B),z=Math.sin(B);R.x=M*z,R.y=g*b,R.z=M*q,h.push(R.x,R.y,R.z),u.push(0,b,0),T.x=q*.5+.5,T.y=z*.5*b+.5,d.push(T.x,T.y),m++}for(let D=0;D<s;D++){let F=S+D,B=E+D;v===!0?f.push(B,B+1,F):f.push(B+1,B,F),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],u=n[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ne:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,c=new at;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ke(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends Tn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ta=class extends Vr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var zo=new V,sl=new Pl,rl=new Pl,ol=new Pl,Ks=class extends Tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(zo.subVectors(s[0],s[1]).add(s[0]),l=zo);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),sl.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,m,x,g),rl.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,m,x,g),ol.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),rl.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),ol.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(sl.calc(c),rl.calc(c),ol.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Td(i,e){let t=1-i;return t*t*e}function Ed(i,e){return 2*(1-i)*i*e}function Ad(i,e){return i*i*e}function wr(i,e,t,n){return Td(i,e)+Ed(i,t)+Ad(i,n)}function Cd(i,e){let t=1-i;return t*t*t*e}function Rd(i,e){let t=1-i;return 3*t*t*i*e}function Pd(i,e){return 3*(1-i)*i*i*e}function Id(i,e){return i*i*i*e}function Tr(i,e,t,n,s){return Cd(i,e)+Rd(i,t)+Pd(i,n)+Id(i,s)}var na=class extends Tn{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(e,s.x,r.x,o.x,a.x),Tr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ia=class extends Tn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(e,s.x,r.x,o.x,a.x),Tr(e,s.y,r.y,o.y,a.y),Tr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends Tn{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends Tn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Tn{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(e,s.x,r.x,o.x),wr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends Tn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(e,s.x,r.x,o.x),wr(e,s.y,r.y,o.y),wr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Gh(a,c.x,l.x,f.x,h.x),Gh(a,c.y,l.y,f.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},Dd=Object.freeze({__proto__:null,ArcCurve:ta,CatmullRomCurve3:Ks,CubicBezierCurve:na,CubicBezierCurve3:ia,EllipseCurve:Vr,LineCurve:sa,LineCurve3:ra,QuadraticBezierCurve:oa,QuadraticBezierCurve3:Hr,SplineCurve:aa});var Gr=class i extends Ut{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/t,h=new V,u=new Ne,d=new V,m=new V,x=new V,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){let _=n+y*f*s,v=Math.sin(_),S=Math.cos(_);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*v,h.y=e[T].y,h.z=e[T].x*S,o.push(h.x,h.y,h.z),u.x=y/t,u.y=T/(e.length-1),a.push(u.x,u.y);let R=c[3*T+0]*v,L=c[3*T+1],M=c[3*T+0]*S;l.push(R,L,M)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,S=v,T=v+e.length,R=v+e.length+1,L=v+1;r.push(S,T,L),r.push(R,L,T)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Qt=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,h=e/a,u=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let y=p*u-o;for(let _=0;_<l;_++){let v=_*h-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let _=y+l*p,v=y+l*(p+1),S=y+1+l*(p+1),T=y+1+l*p;d.push(_,v,T),d.push(v,S,T)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ps=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new V,u=new V,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let T=S/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),g.push(T+v,1-_),y.push(l++)}f.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=f[p][y+1],v=f[p][y],S=f[p+1][y],T=f[p+1][y+1];(p!==0||o>0)&&d.push(_,v,T),(p!==n-1||c<Math.PI)&&d.push(v,S,T)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wr=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new V,h=new V,u=new V;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xr=class i extends Ut{constructor(e=new Hr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new Ne,f=new V,h=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),y(),p()}function g(_){f=e.getPointAt(_/t,f);let v=o.normals[_],S=o.binormals[_];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,L=Math.sin(R),M=-Math.cos(R);c.x=M*v.x+L*S.x,c.y=M*v.y+L*S.y,c.z=M*v.z+L*S.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let S=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),R=(s+1)*_+v,L=(s+1)*(_-1)+v;m.push(S,T,L),m.push(T,R,L)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)l.x=_/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Dd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var qr=class extends vi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Qs=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},la=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cl:r=e,a=2*t-n;break;case ll:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cl:o=e,c=2*n-t;break;case ll:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let S=0;S!==a;++S)r[S]=p*o[f+S]+y*o[l+S]+_*o[c+S]+v*o[h+S];return r}},ha=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(s-t),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},ua=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case qo:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ld(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[u+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=qo;var zi=class extends vn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Er;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="color";var da=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="number";var pa=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let f=l+a;l!==f;l+=4)xi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yr=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends vn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Er;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="vector";var ga=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fu=new ga,xa=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _a=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Il="\\[\\]\\.:\\/",Ud=new RegExp("["+Il+"]","g"),Dl="[^"+Il+"]",Nd="[^"+Il.replace("\\.","")+"]",Fd=/((?:WC+[\/:])*)/.source.replace("WC",Dl),Od=/(WCOD+)?/.source.replace("WCOD",Nd),Bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),zd=new RegExp("^"+Fd+Od+Bd+kd+"$"),Vd=["material","materials","bones","map"],ul=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ud,"")}static parseTrackName(e){let t=zd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=ul;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);function Ll(i,e,t,n){let s=Hd(n);switch(t){case bl:return i*e;case wl:return i*e/s.components*s.byteLength;case Da:return i*e/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case La:return i*e*2/s.components*s.byteLength;case Sl:return i*e*3/s.components*s.byteLength;case hn:return i*e*4/s.components*s.byteLength;case Ua:return i*e*4/s.components*s.byteLength;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:case Ba:return Math.max(i,16)*Math.max(e,8)/4;case Na:case Oa:return Math.max(i,8)*Math.max(e,8)/2;case ka:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rc:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ac:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hd(i){switch(i){case ln:case _l:return{byteLength:1,components:1};case er:case vl:case Kn:return{byteLength:2,components:1};case Pa:case Ia:return{byteLength:2,components:4};case En:case Ra:case An:return{byteLength:4,components:1};case yl:case Ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function af(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wd(i){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let f=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){let m=h[u],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,h[u]=x)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];i.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pp=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#endif`,Op=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Gp=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Wp=`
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,c0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,f0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,x0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:Jd,alphatest_pars_fragment:jd,aomap_fragment:$d,aomap_pars_fragment:Kd,batching_pars_vertex:Qd,batching_vertex:ep,begin_vertex:tp,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:op,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:cp,clipping_planes_vertex:lp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:fp,color_vertex:dp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:xp,displacementmap_vertex:_p,emissivemap_fragment:vp,emissivemap_pars_fragment:yp,colorspace_fragment:Mp,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:wp,envmap_pars_fragment:Tp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Op,envmap_vertex:Ap,fog_vertex:Cp,fog_pars_vertex:Rp,fog_fragment:Pp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Up,lights_lambert_pars_fragment:Np,lights_pars_begin:Fp,lights_toon_fragment:Bp,lights_toon_pars_fragment:kp,lights_phong_fragment:zp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Jp,logdepthbuf_vertex:jp,map_fragment:$p,map_pars_fragment:Kp,map_particle_fragment:Qp,map_particle_pars_fragment:em,metalnessmap_fragment:tm,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:om,morphtarget_vertex:am,normal_fragment_begin:cm,normal_fragment_maps:lm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:xm,opaque_fragment:_m,packing:vm,premultiplied_alpha_fragment:ym,project_vertex:Mm,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Am,shadowmap_vertex:Cm,shadowmask_pars_fragment:Rm,skinbase_vertex:Pm,skinning_pars_vertex:Im,skinning_vertex:Dm,skinnormal_vertex:Lm,specularmap_fragment:Um,specularmap_pars_fragment:Nm,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:Bm,transmission_pars_fragment:km,uv_pars_fragment:zm,uv_pars_vertex:Vm,uv_vertex:Hm,worldpos_vertex:Gm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Jm,depth_vert:jm,depth_frag:$m,distanceRGBA_vert:Km,distanceRGBA_frag:Qm,equirect_vert:e0,equirect_frag:t0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:o0,meshlambert_frag:a0,meshmatcap_vert:c0,meshmatcap_frag:l0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:f0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:x0,points_vert:_0,points_frag:v0,shadow_vert:y0,shadow_frag:M0,sprite_vert:b0,sprite_frag:S0},Ce={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Qn={basic:{uniforms:Jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new et(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Jt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Jt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new et(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Jt([Ce.points,Ce.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Jt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Jt([Ce.common,Ce.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Jt([Ce.sprite,Ce.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Jt([Ce.common,Ce.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Jt([Ce.lights,Ce.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Qn.physical={uniforms:Jt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var lc={r:0,b:0,g:0},vs=new Jn,w0=new at;function T0(i,e,t,n,s,r,o){let a=new et(0),c=r===!0?0:1,l,f,h=null,u=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,S=m(_);S===null?p(a,c):S&&S.isColor&&(p(S,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===Jr)?(f===void 0&&(f=new At(new kn(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:_s(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),vs.copy(v.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(vs)),f.material.toneMapped=st.getTransfer(S.colorSpace)!==ht,(h!==S||u!==S.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new At(new Qt(2,2),new Pt({name:"BackgroundMaterial",uniforms:_s(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=st.getTransfer(S.colorSpace)!==ht,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(lc,Rl(i)),n.buffers.color.setClear(lc.r,lc.g,lc.b,v,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g,dispose:y}}function E0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,E,D,F,B){let q=!1,z=h(F,D,E);r!==z&&(r=z,l(r.object)),q=d(b,F,D,B),q&&m(b,F,D,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(b,E,D,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function h(b,E,D){let F=D.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let q=B[E.id];q===void 0&&(q={},B[E.id]=q);let z=q[F];return z===void 0&&(z=u(c()),q[F]=z),z}function u(b){let E=[],D=[],F=[];for(let B=0;B<t;B++)E[B]=0,D[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,E,D,F){let B=r.attributes,q=E.attributes,z=0,J=D.getAttributes();for(let U in J)if(J[U].location>=0){let K=B[U],ie=q[U];if(ie===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),K===void 0||K.attribute!==ie||ie&&K.data!==ie.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function m(b,E,D,F){let B={},q=E.attributes,z=0,J=D.getAttributes();for(let U in J)if(J[U].location>=0){let K=q[U];K===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(K=b.instanceColor));let ie={};ie.attribute=K,K&&K.data&&(ie.data=K.data),B[U]=ie,z++}r.attributes=B,r.attributesNum=z,r.index=F}function x(){let b=r.newAttributes;for(let E=0,D=b.length;E<D;E++)b[E]=0}function g(b){p(b,0)}function p(b,E){let D=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;D[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),B[b]!==E&&(i.vertexAttribDivisor(b,E),B[b]=E)}function y(){let b=r.newAttributes,E=r.enabledAttributes;for(let D=0,F=E.length;D<F;D++)E[D]!==b[D]&&(i.disableVertexAttribArray(D),E[D]=0)}function _(b,E,D,F,B,q,z){z===!0?i.vertexAttribIPointer(b,E,D,B,q):i.vertexAttribPointer(b,E,D,F,B,q)}function v(b,E,D,F){x();let B=F.attributes,q=D.getAttributes(),z=E.defaultAttributeValues;for(let J in q){let U=q[J];if(U.location>=0){let G=B[J];if(G===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),G!==void 0){let K=G.normalized,ie=G.itemSize,Z=e.get(G);if(Z===void 0)continue;let ce=Z.buffer,P=Z.type,k=Z.bytesPerElement,I=P===i.INT||P===i.UNSIGNED_INT||G.gpuType===Ra;if(G.isInterleavedBufferAttribute){let O=G.data,X=O.stride,Q=G.offset;if(O.isInstancedInterleavedBuffer){for(let ee=0;ee<U.locationSize;ee++)p(U.location+ee,O.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ee=0;ee<U.locationSize;ee++)g(U.location+ee);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let ee=0;ee<U.locationSize;ee++)_(U.location+ee,ie/U.locationSize,P,K,X*k,(Q+ie/U.locationSize*ee)*k,I)}else{if(G.isInstancedBufferAttribute){for(let O=0;O<U.locationSize;O++)p(U.location+O,G.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let O=0;O<U.locationSize;O++)g(U.location+O);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let O=0;O<U.locationSize;O++)_(U.location+O,ie/U.locationSize,P,K,ie*k,ie/U.locationSize*O*k,I)}}else if(z!==void 0){let K=z[J];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(U.location,K);break;case 3:i.vertexAttrib3fv(U.location,K);break;case 4:i.vertexAttrib4fv(U.location,K);break;default:i.vertexAttrib1fv(U.location,K)}}}}y()}function S(){L();for(let b in n){let E=n[b];for(let D in E){let F=E[D];for(let B in F)f(F[B].object),delete F[B];delete E[D]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let D in E){let F=E[D];for(let B in F)f(F[B].object),delete F[B];delete E[D]}delete n[b.id]}function R(b){for(let E in n){let D=n[E];if(D[b.id]===void 0)continue;let F=D[b.id];for(let B in F)f(F[B].object),delete F[B];delete D[b.id]}}function L(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function A0(i,e,t){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),t.update(f,n,h))}function a(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];t.update(d,n,1)}function c(l,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let m=0;for(let x=0;x<h;x++)m+=f[x]*u[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function C0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==An&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:S,maxSamples:T}}function R0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new qn,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{let y=r?0:n,_=y*4,v=p.clippingState||null;c.value=v,v=f(m,u,_,d);for(let S=0;S!==_;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,u,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function P0(i){let e=new WeakMap;function t(o,a){return a===Ea?o.mapping=gs:a===Aa&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ea||a===Aa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qo(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var sr=4,Ou=[.125,.215,.35,.446,.526,.582],bs=20,Ul=new Hi,Bu=new et,Nl=null,Fl=0,Ol=0,Bl=!1,Ms=(1+Math.sqrt(5))/2,ir=1/Ms,ku=[new V(-Ms,ir,0),new V(Ms,ir,0),new V(-ir,0,Ms),new V(ir,0,Ms),new V(0,Ms,-ir),new V(0,Ms,ir),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],I0=new V,fc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=I0}=r;Nl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nl,Fl,Ol),this._renderer.xr.enabled=Bl,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Kn,format:hn,colorSpace:ls,depthBuffer:!1},s=zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(r)),this._blurMaterial=L0(r,e,t)}return s}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Ul)}_sceneToCubeUV(e,t,n,s,r){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Bu),h.toneMapping=bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Dr({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new At(new kn,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(Bu),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[_]));let S=this._cubeSize;hc(s,v*S,_>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===gs||e.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;hc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ul)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ku[(s-r-1)%ku.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new At(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bs-1),x=r/m,g=isFinite(r)?1+Math.floor(f*x):bs;g>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bs}`);let p=[],y=0;for(let R=0;R<bs;++R){let L=R/x,M=Math.exp(-L*L/2);p.push(M),R===0?y+=M:R<g&&(y+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;let v=this._sizeLods[s],S=3*v*(s>_-sr?s-_+sr:0),T=4*(this._cubeSize-v);hc(t,S,T,3*v,2*v),c.setRenderTarget(t),c.render(h,Ul)}};function D0(i){let e=[],t=[],n=[],s=i,r=i-sr+1+Ou.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-sr?c=Ou[o-i+sr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,L=T>2?0:-1,M=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(M,x*m*T),_.set(u,g*m*T);let b=[T,T,T,T,T,T];v.set(b,p*m*T)}let S=new Ut;S.setAttribute("position",new an(y,x)),S.setAttribute("uv",new an(_,g)),S.setAttribute("faceIndex",new an(v,p)),e.push(S),s>sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zu(i,e,t){let n=new Zt(i,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function L0(i,e,t){let n=new Float32Array(bs),s=new V(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Vu(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Hu(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Zl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function U0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ea||c===Aa,f=c===gs||c===xs;if(l||f){let h=e.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new fc(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new fc(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function N0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function F0(i,e,t,n){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(h){let u=h.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(h){let u=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let S=y[_+0],T=y[_+1],R=y[_+2];u.push(S,T,T,R,R,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let S=_+0,T=_+1,R=_+2;u.push(S,T,T,R,R,S)}}else return;let g=new(Cl(u)?Ur:Lr)(u,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function O0(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*o,m),t.update(d,n,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(u,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function B0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k0(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==h){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*S*4*h),R=new Pr(T,v,S,h);R.type=An,R.needsUpdate=!0;let L=_*4;for(let b=0;b<h;b++){let E=g[b],D=p[b],F=y[b],B=v*S*4*b;for(let q=0;q<E.count;q++){let z=q*L;d===!0&&(s.fromBufferAttribute(E,q),T[B+z+0]=s.x,T[B+z+1]=s.y,T[B+z+2]=s.z,T[B+z+3]=0),m===!0&&(s.fromBufferAttribute(D,q),T[B+z+4]=s.x,T[B+z+5]=s.y,T[B+z+6]=s.z,T[B+z+7]=0),x===!0&&(s.fromBufferAttribute(F,q),T[B+z+8]=s.x,T[B+z+9]=s.y,T[B+z+10]=s.z,T[B+z+11]=F.itemSize===4?s.w:1)}}u={count:h,texture:R,size:new Ne(v,S)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function z0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var cf=new Vt,Gu=new yi(1,1),lf=new Pr,hf=new Js,uf=new Fr,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pc(i,e){let t=Xu[e];t===void 0&&(t=new Int32Array(e),Xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function V0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function X0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),Ft(t,n)}}function q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),Ft(t,n)}}function Y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),Ft(t,n)}}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function K0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gu.compareFunction=to,r=Gu):r=cf,t.setTexture2D(e||r,s)}function ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hf,s)}function sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||uf,s)}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lf,s)}function og(i){switch(i){case 5126:return V0;case 35664:return H0;case 35665:return G0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return j0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return Q0;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function ag(i,e){i.uniform1fv(this.addr,e)}function cg(i,e){let t=or(e,this.size,2);i.uniform2fv(this.addr,t)}function lg(i,e){let t=or(e,this.size,3);i.uniform3fv(this.addr,t)}function hg(i,e){let t=or(e,this.size,4);i.uniform4fv(this.addr,t)}function ug(i,e){let t=or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fg(i,e){let t=or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dg(i,e){let t=or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pg(i,e){i.uniform1iv(this.addr,e)}function mg(i,e){i.uniform2iv(this.addr,e)}function gg(i,e){i.uniform3iv(this.addr,e)}function xg(i,e){i.uniform4iv(this.addr,e)}function _g(i,e){i.uniform1uiv(this.addr,e)}function vg(i,e){i.uniform2uiv(this.addr,e)}function yg(i,e){i.uniform3uiv(this.addr,e)}function Mg(i,e){i.uniform4uiv(this.addr,e)}function bg(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cf,r[o])}function Sg(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hf,r[o])}function wg(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||uf,r[o])}function Tg(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lf,r[o])}function Eg(i){switch(i){case 5126:return ag;case 35664:return cg;case 35665:return lg;case 35666:return hg;case 35674:return ug;case 35675:return fg;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}var zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=og(t.type)}},Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eg(t.type)}},Hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Ju(i,e){i.seq.push(e),i.map[e.id]=e}function Ag(i,e,t){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),o=kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ju(t,l===void 0?new zl(a,i,e):new Vl(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Hl(a),Ju(t,h)),t=h}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ag(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cg=37297,Rg=0;function Pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $u=new Ye;function Ig(i){st._getMatrix($u,st.workingColorSpace,i);let e=`mat3( ${$u.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Ar:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ku(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(e),a)}else return r}function Dg(i,e){let t=Ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lg(i,e){let t;switch(e){case du:t="Linear";break;case pu:t="Reinhard";break;case mu:t="Cineon";break;case gu:t="ACESFilmic";break;case _u:t="AgX";break;case vu:t="Neutral";break;case xu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new V;function Ug(){st.getLuminanceCoefficients(uc);let i=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function Fg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Og(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function no(i){return i!==""}function Qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(i){return i.replace(Bg,zg)}var kg=new Map;function zg(i,e){let t=$e[e];if(t===void 0){let n=kg.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gl(t)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace(Vg,Hg)}function Hg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Wg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xs&&(e="ENVMAP_MODE_REFRACTION"),e}function qg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gl:e="ENVMAP_BLENDING_MULTIPLY";break;case uu:e="ENVMAP_BLENDING_MIX";break;case fu:e="ENVMAP_BLENDING_ADD";break}return e}function Yg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Zg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Gg(t),l=Wg(t),f=Xg(t),h=qg(t),u=Yg(t),d=Ng(t),m=Fg(r),x=s.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),p.length>0&&(p+=`
`)):(g=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?$e.tonemapping_pars_fragment:"",t.toneMapping!==bi?Lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Dg("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=Gl(o),o=Qu(o,t),o=ef(o,t),a=Gl(a),a=Qu(a,t),a=ef(a,t),o=tf(o),a=tf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,S=ju(s,s.VERTEX_SHADER,_),T=ju(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(T)||"",q=D.trim(),z=F.trim(),J=B.trim(),U=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,T);else{let K=Ku(s,S,"vertex"),ie=Ku(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+q+`
`+K+`
`+ie)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(z===""||J==="")&&(G=!1);G&&(E.diagnostics={runnable:U,programLog:q,vertexShader:{log:z,prefix:g},fragmentShader:{log:J,prefix:p}})}s.deleteShader(S),s.deleteShader(T),L=new rr(s,x),M=Og(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Cg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var Jg=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xl(e),t.set(e,n)),n}},Xl=class{constructor(e){this.id=Jg++,this.code=e,this.usedTimes=0}};function jg(i,e,t,n,s,r,o){let a=new Ir,c=new Wl,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,E,D,F){let B=D.fog,q=F.geometry,z=M.isMeshStandardMaterial?D.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),U=J&&J.mapping===Jr?J.image.height:null,G=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let K=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ie=K!==void 0?K.length:0,Z=0;q.morphAttributes.position!==void 0&&(Z=1),q.morphAttributes.normal!==void 0&&(Z=2),q.morphAttributes.color!==void 0&&(Z=3);let ce,P,k,I;if(G){let rt=Qn[G];ce=rt.vertexShader,P=rt.fragmentShader}else ce=M.vertexShader,P=M.fragmentShader,c.update(M),k=c.getVertexShaderID(M),I=c.getFragmentShaderID(M);let O=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),Q=F.isInstancedMesh===!0,ee=F.isBatchedMesh===!0,W=!!M.map,oe=!!M.matcap,A=!!J,Me=!!M.aoMap,be=!!M.lightMap,Ee=!!M.bumpMap,Te=!!M.normalMap,de=!!M.displacementMap,me=!!M.emissiveMap,Ae=!!M.metalnessMap,We=!!M.roughnessMap,qe=M.anisotropy>0,N=M.clearcoat>0,w=M.dispersion>0,j=M.iridescence>0,re=M.sheen>0,pe=M.transmission>0,se=qe&&!!M.anisotropyMap,De=N&&!!M.clearcoatMap,he=N&&!!M.clearcoatNormalMap,ve=N&&!!M.clearcoatRoughnessMap,we=j&&!!M.iridescenceMap,le=j&&!!M.iridescenceThicknessMap,fe=re&&!!M.sheenColorMap,Be=re&&!!M.sheenRoughnessMap,Ie=!!M.specularMap,_e=!!M.specularColorMap,Ve=!!M.specularIntensityMap,H=pe&&!!M.transmissionMap,xe=pe&&!!M.thicknessMap,Se=!!M.gradientMap,Re=!!M.alphaMap,ge=M.alphaTest>0,ue=!!M.alphaHash,Le=!!M.extensions,Xe=bi;M.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let ft={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:ce,fragmentShader:P,defines:M.defines,customVertexShaderID:k,customFragmentShaderID:I,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ee,batchingColor:ee&&F._colorsTexture!==null,instancing:Q,instancingColor:Q&&F.instanceColor!==null,instancingMorph:Q&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ls,alphaToCoverage:!!M.alphaToCoverage,map:W,matcap:oe,envMap:A,envMapMode:A&&J.mapping,envMapCubeUVHeight:U,aoMap:Me,lightMap:be,bumpMap:Ee,normalMap:Te,displacementMap:u&&de,emissiveMap:me,normalMapObjectSpace:Te&&M.normalMapType===Su,normalMapTangentSpace:Te&&M.normalMapType===El,metalnessMap:Ae,roughnessMap:We,anisotropy:qe,anisotropyMap:se,clearcoat:N,clearcoatMap:De,clearcoatNormalMap:he,clearcoatRoughnessMap:ve,dispersion:w,iridescence:j,iridescenceMap:we,iridescenceThicknessMap:le,sheen:re,sheenColorMap:fe,sheenRoughnessMap:Be,specularMap:Ie,specularColorMap:_e,specularIntensityMap:Ve,transmission:pe,transmissionMap:H,thicknessMap:xe,gradientMap:Se,opaque:M.transparent===!1&&M.blending===as&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:ge,alphaHash:ue,combine:M.combine,mapUv:W&&x(M.map.channel),aoMapUv:Me&&x(M.aoMap.channel),lightMapUv:be&&x(M.lightMap.channel),bumpMapUv:Ee&&x(M.bumpMap.channel),normalMapUv:Te&&x(M.normalMap.channel),displacementMapUv:de&&x(M.displacementMap.channel),emissiveMapUv:me&&x(M.emissiveMap.channel),metalnessMapUv:Ae&&x(M.metalnessMap.channel),roughnessMapUv:We&&x(M.roughnessMap.channel),anisotropyMapUv:se&&x(M.anisotropyMap.channel),clearcoatMapUv:De&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(M.sheenRoughnessMap.channel),specularMapUv:Ie&&x(M.specularMap.channel),specularColorMapUv:_e&&x(M.specularColorMap.channel),specularIntensityMapUv:Ve&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:xe&&x(M.thicknessMap.channel),alphaMapUv:Re&&x(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Te||qe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(W||Re),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:W&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===ht,decodeVideoTextureEmissive:me&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===en,flipSided:M.side===Ht,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)b.push(E),b.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=m[M.type],E;if(b){let D=Qn[b];E=Uu.clone(D.uniforms)}else E=M.uniforms;return E}function S(M,b){let E;for(let D=0,F=f.length;D<F;D++){let B=f[D];if(B.cacheKey===b){E=B,++E.usedTimes;break}}return E===void 0&&(E=new Zg(i,b,M,r),f.push(E)),E}function T(M){if(--M.usedTimes===0){let b=f.indexOf(M);f[b]=f[f.length-1],f.pop(),M.destroy()}}function R(M){c.remove(M)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:T,releaseShaderCache:R,programs:f,dispose:L}}function $g(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,u,d,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,u,d,m,x,g){let p=o(h,u,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,u,d,m,x,g){let p=o(h,u,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||Kg),n.length>1&&n.sort(u||sf),s.length>1&&s.sort(u||sf)}function f(){for(let h=e,u=i.length;h<u;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function Qg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rf,i.set(n,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new et};break;case"SpotLight":t={position:new V,direction:new V,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function tx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nx=0;function ix(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sx(i){let e=new ex,t=tx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new at,o=new at;function a(l){let f=0,h=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,S=0,T=0,R=0;l.sort(ix);for(let M=0,b=l.length;M<b;M++){let E=l[M],D=E.color,F=E.intensity,B=E.distance,q=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=D.r*F,h+=D.g*F,u+=D.b*F;else if(E.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(E.sh.coefficients[z],F);R++}else if(E.isDirectionalLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let J=E.shadow,U=t.get(E);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=E.shadow.matrix,y++}n.directional[d]=z,d++}else if(E.isSpotLight){let z=e.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(D).multiplyScalar(F),z.distance=B,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[x]=z;let J=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,J.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=J.matrix,E.castShadow){let U=t.get(E);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=q,v++}x++}else if(E.isRectAreaLight){let z=e.get(E);z.color.copy(D).multiplyScalar(F),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=z,g++}else if(E.isPointLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let J=E.shadow,U=t.get(E);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,U.shadowCameraNear=J.camera.near,U.shadowCameraFar=J.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=E.shadow.matrix,_++}n.point[m]=z,m++}else if(E.isHemisphereLight){let z=e.get(E);z.skyColor.copy(E.color).multiplyScalar(F),z.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[p]=z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==_||L.numSpotShadows!==v||L.numSpotMaps!==S||L.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,L.directionalLength=d,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=_,L.numSpotShadows=v,L.numSpotMaps=S,L.numLightProbes=R,n.version=nx++)}function c(l,f){let h=0,u=0,d=0,m=0,x=0,g=f.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function of(i){let e=new sx(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function rx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new of(i),e.set(s,[a])):r>=o.length?(a=new of(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cx(i,e,t){let n=new fs,s=new Ne,r=new Ne,o=new ut,a=new Qs({depthPacking:bu}),c=new ca,l={},f=t.maxTextureSize,h={[pi]:Ht,[Ht]:pi,[en]:en},u=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:ox,fragmentShader:ax}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ut;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let p=this.type;this.render=function(T,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Mi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==jn&&this.type===jn,B=p===jn&&this.type!==jn;for(let q=0,z=T.length;q<z;q++){let J=T[q],U=J.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();if(s.multiply(G),r.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/G.y),s.y=r.y*G.y,U.mapSize.y=r.y)),U.map===null||F===!0||B===!0){let ie=this.type!==jn?{minFilter:cn,magFilter:cn}:{};U.map!==null&&U.map.dispose(),U.map=new Zt(s.x,s.y,ie),U.map.texture.name=J.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let K=U.getViewportCount();for(let ie=0;ie<K;ie++){let Z=U.getViewport(ie);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(o),U.updateMatrices(J,ie),n=U.getFrustum(),v(R,L,U.camera,J,this.type)}U.isPointLightShadow!==!0&&this.type===jn&&y(U,L),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,E)};function y(T,R){let L=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Zt(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,L,u,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,L,d,x,null)}function _(T,R,L,M){let b=null,E=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)b=E;else if(b=L.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=b.uuid,F=R.uuid,B=l[D];B===void 0&&(B={},l[D]=B);let q=B[F];q===void 0&&(q=b.clone(),B[F]=q,R.addEventListener("dispose",S)),b=q}if(b.visible=R.visible,b.wireframe=R.wireframe,M===jn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=L}return b}function v(T,R,L,M,b){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let F=e.update(T),B=T.material;if(Array.isArray(B)){let q=F.groups;for(let z=0,J=q.length;z<J;z++){let U=q[z],G=B[U.materialIndex];if(G&&G.visible){let K=_(T,G,M,b);T.onBeforeShadow(i,T,R,L,F,K,U),i.renderBufferDirect(L,null,F,K,T,U),T.onAfterShadow(i,T,R,L,F,K,U)}}}else if(B.visible){let q=_(T,B,M,b);T.onBeforeShadow(i,T,R,L,F,q,null),i.renderBufferDirect(L,null,F,q,T,null),T.onAfterShadow(i,T,R,L,F,q,null)}}let D=T.children;for(let F=0,B=D.length;F<B;F++)v(D[F],R,L,M,b)}function S(T){T.target.removeEventListener("dispose",S);for(let L in l){let M=l[L],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var lx={[va]:ya,[Ma]:wa,[ba]:Ta,[cs]:Sa,[ya]:va,[wa]:Ma,[Ta]:ba,[Sa]:cs};function hx(i,e){function t(){let H=!1,xe=new ut,Se=null,Re=new ut(0,0,0,0);return{setMask:function(ge){Se!==ge&&!H&&(i.colorMask(ge,ge,ge,ge),Se=ge)},setLocked:function(ge){H=ge},setClear:function(ge,ue,Le,Xe,ft){ft===!0&&(ge*=Xe,ue*=Xe,Le*=Xe),xe.set(ge,ue,Le,Xe),Re.equals(xe)===!1&&(i.clearColor(ge,ue,Le,Xe),Re.copy(xe))},reset:function(){H=!1,Se=null,Re.set(-1,0,0,0)}}}function n(){let H=!1,xe=!1,Se=null,Re=null,ge=null;return{setReversed:function(ue){if(xe!==ue){let Le=e.get("EXT_clip_control");ue?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),xe=ue;let Xe=ge;ge=null,this.setClear(Xe)}},getReversed:function(){return xe},setTest:function(ue){ue?O(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(ue){Se!==ue&&!H&&(i.depthMask(ue),Se=ue)},setFunc:function(ue){if(xe&&(ue=lx[ue]),Re!==ue){switch(ue){case va:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ue}},setLocked:function(ue){H=ue},setClear:function(ue){ge!==ue&&(xe&&(ue=1-ue),i.clearDepth(ue),ge=ue)},reset:function(){H=!1,Se=null,Re=null,ge=null,xe=!1}}}function s(){let H=!1,xe=null,Se=null,Re=null,ge=null,ue=null,Le=null,Xe=null,ft=null;return{setTest:function(rt){H||(rt?O(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(rt){xe!==rt&&!H&&(i.stencilMask(rt),xe=rt)},setFunc:function(rt,ri,Gn){(Se!==rt||Re!==ri||ge!==Gn)&&(i.stencilFunc(rt,ri,Gn),Se=rt,Re=ri,ge=Gn)},setOp:function(rt,ri,Gn){(ue!==rt||Le!==ri||Xe!==Gn)&&(i.stencilOp(rt,ri,Gn),ue=rt,Le=ri,Xe=Gn)},setLocked:function(rt){H=rt},setClear:function(rt){ft!==rt&&(i.clearStencil(rt),ft=rt)},reset:function(){H=!1,xe=null,Se=null,Re=null,ge=null,ue=null,Le=null,Xe=null,ft=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,S=null,T=null,R=new et(0,0,0),L=0,M=!1,b=null,E=null,D=null,F=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=J>=1):U.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=J>=2);let G=null,K={},ie=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),ce=new ut().fromArray(ie),P=new ut().fromArray(Z);function k(H,xe,Se,Re){let ge=new Uint8Array(4),ue=i.createTexture();i.bindTexture(H,ue),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Se;Le++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(xe+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ue}let I={};I[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(cs),Ee(!1),Te(fl),O(i.CULL_FACE),Me(Mi);function O(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function X(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function Q(H,xe){return h[H]!==xe?(i.bindFramebuffer(H,xe),h[H]=xe,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xe),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ee(H,xe){let Se=d,Re=!1;if(H){Se=u.get(xe),Se===void 0&&(Se=[],u.set(xe,Se));let ge=H.textures;if(Se.length!==ge.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Le=ge.length;ue<Le;ue++)Se[ue]=i.COLOR_ATTACHMENT0+ue;Se.length=ge.length,Re=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Re=!0);Re&&i.drawBuffers(Se)}function W(H){return m!==H?(i.useProgram(H),m=H,!0):!1}let oe={[ki]:i.FUNC_ADD,[Zh]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};oe[jh]=i.MIN,oe[$h]=i.MAX;let A={[Kh]:i.ZERO,[Qh]:i.ONE,[eu]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(H,xe,Se,Re,ge,ue,Le,Xe,ft,rt){if(H===Mi){x===!0&&(X(i.BLEND),x=!1);return}if(x===!1&&(O(i.BLEND),x=!0),H!==Yh){if(H!==g||rt!==M){if((p!==ki||v!==ki)&&(i.blendEquation(i.FUNC_ADD),p=ki,v=ki),rt)switch(H){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,_=null,S=null,T=null,R.set(0,0,0),L=0,g=H,M=rt}return}ge=ge||xe,ue=ue||Se,Le=Le||Re,(xe!==p||ge!==v)&&(i.blendEquationSeparate(oe[xe],oe[ge]),p=xe,v=ge),(Se!==y||Re!==_||ue!==S||Le!==T)&&(i.blendFuncSeparate(A[Se],A[Re],A[ue],A[Le]),y=Se,_=Re,S=ue,T=Le),(Xe.equals(R)===!1||ft!==L)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ft),R.copy(Xe),L=ft),g=H,M=!1}function be(H,xe){H.side===en?X(i.CULL_FACE):O(i.CULL_FACE);let Se=H.side===Ht;xe&&(Se=!Se),Ee(Se),H.blending===as&&H.transparent===!1?Me(Mi):Me(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Re=H.stencilWrite;a.setTest(Re),Re&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),me(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function Te(H){H!==Wh?(O(i.CULL_FACE),H!==E&&(H===fl?i.cullFace(i.BACK):H===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),E=H}function de(H){H!==D&&(z&&i.lineWidth(H),D=H)}function me(H,xe,Se){H?(O(i.POLYGON_OFFSET_FILL),(F!==xe||B!==Se)&&(i.polygonOffset(xe,Se),F=xe,B=Se)):X(i.POLYGON_OFFSET_FILL)}function Ae(H){H?O(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function We(H){H===void 0&&(H=i.TEXTURE0+q-1),G!==H&&(i.activeTexture(H),G=H)}function qe(H,xe,Se){Se===void 0&&(G===null?Se=i.TEXTURE0+q-1:Se=G);let Re=K[Se];Re===void 0&&(Re={type:void 0,texture:void 0},K[Se]=Re),(Re.type!==H||Re.texture!==xe)&&(G!==Se&&(i.activeTexture(Se),G=Se),i.bindTexture(H,xe||I[H]),Re.type=H,Re.texture=xe)}function N(){let H=K[G];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(H){ce.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ce.copy(H))}function Be(H){P.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),P.copy(H))}function Ie(H,xe){let Se=l.get(xe);Se===void 0&&(Se=new WeakMap,l.set(xe,Se));let Re=Se.get(H);Re===void 0&&(Re=i.getUniformBlockIndex(xe,H.name),Se.set(H,Re))}function _e(H,xe){let Re=l.get(xe).get(H);c.get(xe)!==Re&&(i.uniformBlockBinding(xe,Re,H.__bindingPointIndex),c.set(xe,Re))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},G=null,K={},h={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,S=null,T=null,R=new et(0,0,0),L=0,M=!1,b=null,E=null,D=null,F=null,B=null,ce.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:X,bindFramebuffer:Q,drawBuffers:ee,useProgram:W,setBlending:Me,setMaterial:be,setFlipSided:Ee,setCullFace:Te,setLineWidth:de,setPolygonOffset:me,setScissorTest:Ae,activeTexture:We,bindTexture:qe,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:j,texImage2D:we,texImage3D:le,updateUBOMapping:Ie,uniformBlockBinding:_e,texStorage2D:he,texStorage3D:ve,texSubImage2D:re,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:De,scissor:fe,viewport:Be,reset:Ve}}function ux(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,w){return d?new OffscreenCanvas(N,w):Rr("canvas")}function x(N,w,j){let re=1,pe=qe(N);if((pe.width>j||pe.height>j)&&(re=j/Math.max(pe.width,pe.height)),re<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let se=Math.floor(re*pe.width),De=Math.floor(re*pe.height);h===void 0&&(h=m(se,De));let he=w?m(se,De):h;return he.width=se,he.height=De,he.getContext("2d").drawImage(N,0,0,se,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+se+"x"+De+")."),he}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,w,j,re,pe=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=w;if(w===i.RED&&(j===i.FLOAT&&(se=i.R32F),j===i.HALF_FLOAT&&(se=i.R16F),j===i.UNSIGNED_BYTE&&(se=i.R8)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.R8UI),j===i.UNSIGNED_SHORT&&(se=i.R16UI),j===i.UNSIGNED_INT&&(se=i.R32UI),j===i.BYTE&&(se=i.R8I),j===i.SHORT&&(se=i.R16I),j===i.INT&&(se=i.R32I)),w===i.RG&&(j===i.FLOAT&&(se=i.RG32F),j===i.HALF_FLOAT&&(se=i.RG16F),j===i.UNSIGNED_BYTE&&(se=i.RG8)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RG8UI),j===i.UNSIGNED_SHORT&&(se=i.RG16UI),j===i.UNSIGNED_INT&&(se=i.RG32UI),j===i.BYTE&&(se=i.RG8I),j===i.SHORT&&(se=i.RG16I),j===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RGB8UI),j===i.UNSIGNED_SHORT&&(se=i.RGB16UI),j===i.UNSIGNED_INT&&(se=i.RGB32UI),j===i.BYTE&&(se=i.RGB8I),j===i.SHORT&&(se=i.RGB16I),j===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),j===i.UNSIGNED_INT&&(se=i.RGBA32UI),j===i.BYTE&&(se=i.RGBA8I),j===i.SHORT&&(se=i.RGBA16I),j===i.INT&&(se=i.RGBA32I)),w===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){let De=pe?Ar:st.getTransfer(re);j===i.FLOAT&&(se=i.RGBA32F),j===i.HALF_FLOAT&&(se=i.RGBA16F),j===i.UNSIGNED_BYTE&&(se=De===ht?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(N,w){let j;return N?w===null||w===En||w===tr?j=i.DEPTH24_STENCIL8:w===An?j=i.DEPTH32F_STENCIL8:w===er&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===En||w===tr?j=i.DEPTH_COMPONENT24:w===An?j=i.DEPTH_COMPONENT32F:w===er&&(j=i.DEPTH_COMPONENT16),j}function S(N,w){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==cn&&N.minFilter!==Rt?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function T(N){let w=N.target;w.removeEventListener("dispose",T),L(w),w.isVideoTexture&&f.delete(w)}function R(N){let w=N.target;w.removeEventListener("dispose",R),b(w)}function L(N){let w=n.get(N);if(w.__webglInit===void 0)return;let j=N.source,re=u.get(j);if(re){let pe=re[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&M(N),Object.keys(re).length===0&&u.delete(j)}n.remove(N)}function M(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let j=N.source,re=u.get(j);delete re[w.__cacheKey],o.memory.textures--}function b(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let pe=0;pe<w.__webglFramebuffer[re].length;pe++)i.deleteFramebuffer(w.__webglFramebuffer[re][pe]);else i.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)i.deleteFramebuffer(w.__webglFramebuffer[re]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let j=N.textures;for(let re=0,pe=j.length;re<pe;re++){let se=n.get(j[re]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(j[re])}n.remove(N)}let E=0;function D(){E=0}function F(){let N=E;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),E+=1,N}function B(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function q(N,w){let j=n.get(N);if(N.isVideoTexture&&Ae(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let re=N.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(j,N,w);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function z(N,w){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){I(j,N,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function J(N,w){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){I(j,N,w);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function U(N,w){let j=n.get(N);if(N.version>0&&j.__version!==N.version){O(j,N,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let G={[mi]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},K={[cn]:i.NEAREST,[yu]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},ie={[wu]:i.NEVER,[Pu]:i.ALWAYS,[Tu]:i.LESS,[to]:i.LEQUAL,[Eu]:i.EQUAL,[Ru]:i.GEQUAL,[Au]:i.GREATER,[Cu]:i.NOTEQUAL};function Z(N,w){if(w.type===An&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Rt||w.magFilter===Ca||w.magFilter===jr||w.magFilter===$n||w.minFilter===Rt||w.minFilter===Ca||w.minFilter===jr||w.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,G[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,G[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,G[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,K[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ie[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==jr&&w.minFilter!==$n||w.type===An&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ce(N,w){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",T));let re=w.source,pe=u.get(re);pe===void 0&&(pe={},u.set(re,pe));let se=B(w);if(se!==N.__cacheKey){pe[se]===void 0&&(pe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),pe[se].usedTimes++;let De=pe[N.__cacheKey];De!==void 0&&(pe[N.__cacheKey].usedTimes--,De.usedTimes===0&&M(w)),N.__cacheKey=se,N.__webglTexture=pe[se].texture}return j}function P(N,w,j){return Math.floor(Math.floor(N/j)/w)}function k(N,w,j,re){let se=N.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,j,re,w.data);else{se.sort((le,fe)=>le.start-fe.start);let De=0;for(let le=1;le<se.length;le++){let fe=se[De],Be=se[le],Ie=fe.start+fe.count,_e=P(Be.start,w.width,4),Ve=P(fe.start,w.width,4);Be.start<=Ie+1&&_e===Ve&&P(Be.start+Be.count-1,w.width,4)===_e?fe.count=Math.max(fe.count,Be.start+Be.count-fe.start):(++De,se[De]=Be)}se.length=De+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let le=0,fe=se.length;le<fe;le++){let Be=se[le],Ie=Math.floor(Be.start/4),_e=Math.ceil(Be.count/4),Ve=Ie%w.width,H=Math.floor(Ie/w.width),xe=_e,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Ve,H,xe,Se,j,re,w.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function I(N,w,j){let re=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=i.TEXTURE_3D);let pe=ce(N,w),se=w.source;t.bindTexture(re,N.__webglTexture,i.TEXTURE0+j);let De=n.get(se);if(se.version!==De.__version||pe===!0){t.activeTexture(i.TEXTURE0+j);let he=st.getPrimaries(st.workingColorSpace),ve=w.colorSpace===Si?null:st.getPrimaries(w.colorSpace),we=w.colorSpace===Si||he===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let le=x(w.image,!1,s.maxTextureSize);le=We(w,le);let fe=r.convert(w.format,w.colorSpace),Be=r.convert(w.type),Ie=_(w.internalFormat,fe,Be,w.colorSpace,w.isVideoTexture);Z(re,w);let _e,Ve=w.mipmaps,H=w.isVideoTexture!==!0,xe=De.__version===void 0||pe===!0,Se=se.dataReady,Re=S(w,le);if(w.isDepthTexture)Ie=v(w.format===nr,w.type),xe&&(H?t.texStorage2D(i.TEXTURE_2D,1,Ie,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Ie,le.width,le.height,0,fe,Be,null));else if(w.isDataTexture)if(Ve.length>0){H&&xe&&t.texStorage2D(i.TEXTURE_2D,Re,Ie,Ve[0].width,Ve[0].height);for(let ge=0,ue=Ve.length;ge<ue;ge++)_e=Ve[ge],H?Se&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,_e.width,_e.height,fe,Be,_e.data):t.texImage2D(i.TEXTURE_2D,ge,Ie,_e.width,_e.height,0,fe,Be,_e.data);w.generateMipmaps=!1}else H?(xe&&t.texStorage2D(i.TEXTURE_2D,Re,Ie,le.width,le.height),Se&&k(w,le,fe,Be)):t.texImage2D(i.TEXTURE_2D,0,Ie,le.width,le.height,0,fe,Be,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ie,Ve[0].width,Ve[0].height,le.depth);for(let ge=0,ue=Ve.length;ge<ue;ge++)if(_e=Ve[ge],w.format!==hn)if(fe!==null)if(H){if(Se)if(w.layerUpdates.size>0){let Le=Ll(_e.width,_e.height,w.format,w.type);for(let Xe of w.layerUpdates){let ft=_e.data.subarray(Xe*Le/_e.data.BYTES_PER_ELEMENT,(Xe+1)*Le/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Xe,_e.width,_e.height,1,fe,ft)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,_e.width,_e.height,le.depth,fe,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Ie,_e.width,_e.height,le.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,_e.width,_e.height,le.depth,fe,Be,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Ie,_e.width,_e.height,le.depth,0,fe,Be,_e.data)}else{H&&xe&&t.texStorage2D(i.TEXTURE_2D,Re,Ie,Ve[0].width,Ve[0].height);for(let ge=0,ue=Ve.length;ge<ue;ge++)_e=Ve[ge],w.format!==hn?fe!==null?H?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,_e.width,_e.height,fe,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Se&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,_e.width,_e.height,fe,Be,_e.data):t.texImage2D(i.TEXTURE_2D,ge,Ie,_e.width,_e.height,0,fe,Be,_e.data)}else if(w.isDataArrayTexture)if(H){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ie,le.width,le.height,le.depth),Se)if(w.layerUpdates.size>0){let ge=Ll(le.width,le.height,w.format,w.type);for(let ue of w.layerUpdates){let Le=le.data.subarray(ue*ge/le.data.BYTES_PER_ELEMENT,(ue+1)*ge/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,le.width,le.height,1,fe,Be,Le)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,fe,Be,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,le.width,le.height,le.depth,0,fe,Be,le.data);else if(w.isData3DTexture)H?(xe&&t.texStorage3D(i.TEXTURE_3D,Re,Ie,le.width,le.height,le.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,fe,Be,le.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,le.width,le.height,le.depth,0,fe,Be,le.data);else if(w.isFramebufferTexture){if(xe)if(H)t.texStorage2D(i.TEXTURE_2D,Re,Ie,le.width,le.height);else{let ge=le.width,ue=le.height;for(let Le=0;Le<Re;Le++)t.texImage2D(i.TEXTURE_2D,Le,Ie,ge,ue,0,fe,Be,null),ge>>=1,ue>>=1}}else if(Ve.length>0){if(H&&xe){let ge=qe(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ie,ge.width,ge.height)}for(let ge=0,ue=Ve.length;ge<ue;ge++)_e=Ve[ge],H?Se&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,fe,Be,_e):t.texImage2D(i.TEXTURE_2D,ge,Ie,fe,Be,_e);w.generateMipmaps=!1}else if(H){if(xe){let ge=qe(le);t.texStorage2D(i.TEXTURE_2D,Re,Ie,ge.width,ge.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Be,le)}else t.texImage2D(i.TEXTURE_2D,0,Ie,fe,Be,le);g(w)&&p(re),De.__version=se.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function O(N,w,j){if(w.image.length!==6)return;let re=ce(N,w),pe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+j);let se=n.get(pe);if(pe.version!==se.__version||re===!0){t.activeTexture(i.TEXTURE0+j);let De=st.getPrimaries(st.workingColorSpace),he=w.colorSpace===Si?null:st.getPrimaries(w.colorSpace),ve=w.colorSpace===Si||De===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let we=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,fe=[];for(let ue=0;ue<6;ue++)!we&&!le?fe[ue]=x(w.image[ue],!0,s.maxCubemapSize):fe[ue]=le?w.image[ue].image:w.image[ue],fe[ue]=We(w,fe[ue]);let Be=fe[0],Ie=r.convert(w.format,w.colorSpace),_e=r.convert(w.type),Ve=_(w.internalFormat,Ie,_e,w.colorSpace),H=w.isVideoTexture!==!0,xe=se.__version===void 0||re===!0,Se=pe.dataReady,Re=S(w,Be);Z(i.TEXTURE_CUBE_MAP,w);let ge;if(we){H&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ve,Be.width,Be.height);for(let ue=0;ue<6;ue++){ge=fe[ue].mipmaps;for(let Le=0;Le<ge.length;Le++){let Xe=ge[Le];w.format!==hn?Ie!==null?H?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,0,0,Xe.width,Xe.height,Ie,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,Ve,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,0,0,Xe.width,Xe.height,Ie,_e,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,Ve,Xe.width,Xe.height,0,Ie,_e,Xe.data)}}}else{if(ge=w.mipmaps,H&&xe){ge.length>0&&Re++;let ue=qe(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ve,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(le){H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,fe[ue].width,fe[ue].height,Ie,_e,fe[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ve,fe[ue].width,fe[ue].height,0,Ie,_e,fe[ue].data);for(let Le=0;Le<ge.length;Le++){let ft=ge[Le].image[ue].image;H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,0,0,ft.width,ft.height,Ie,_e,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,Ve,ft.width,ft.height,0,Ie,_e,ft.data)}}else{H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ie,_e,fe[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ve,Ie,_e,fe[ue]);for(let Le=0;Le<ge.length;Le++){let Xe=ge[Le];H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,0,0,Ie,_e,Xe.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,Ve,Ie,_e,Xe.image[ue])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),se.__version=pe.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function X(N,w,j,re,pe,se){let De=r.convert(j.format,j.colorSpace),he=r.convert(j.type),ve=_(j.internalFormat,De,he,j.colorSpace),we=n.get(w),le=n.get(j);if(le.__renderTarget=w,!we.__hasExternalTextures){let fe=Math.max(1,w.width>>se),Be=Math.max(1,w.height>>se);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,se,ve,fe,Be,w.depth,0,De,he,null):t.texImage2D(pe,se,ve,fe,Be,0,De,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,pe,le.__webglTexture,0,de(w)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,pe,le.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(N,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let re=w.depthTexture,pe=re&&re.isDepthTexture?re.type:null,se=v(w.stencilBuffer,pe),De=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=de(w);me(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,se,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,N)}else{let re=w.textures;for(let pe=0;pe<re.length;pe++){let se=re[pe],De=r.convert(se.format,se.colorSpace),he=r.convert(se.type),ve=_(se.internalFormat,De,he,se.colorSpace),we=de(w);j&&me(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ve,w.width,w.height):me(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ve,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ve,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(w.depthTexture);re.__renderTarget=w,(!re.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let pe=re.__webglTexture,se=de(w);if(w.depthTexture.format===qs)me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(w.depthTexture.format===nr)me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function W(N){let w=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let re=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){let pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",pe)};re.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=re}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let re=N.texture.mipmaps;re&&re.length>0?ee(w.__webglFramebuffer[0],N):ee(w.__webglFramebuffer,N)}else if(j){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=i.createRenderbuffer(),Q(w.__webglDepthbuffer[re],N,!1);else{let pe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}else{let re=N.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Q(w.__webglDepthbuffer,N,!1);else{let pe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(N,w,j){let re=n.get(N);w!==void 0&&X(re.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&W(N)}function A(N){let w=N.texture,j=n.get(N),re=n.get(w);N.addEventListener("dispose",R);let pe=N.textures,se=N.isWebGLCubeRenderTarget===!0,De=pe.length>1;if(De||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=w.version,o.memory.textures++),se){j.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[he]=[];for(let ve=0;ve<w.mipmaps.length;ve++)j.__webglFramebuffer[he][ve]=i.createFramebuffer()}else j.__webglFramebuffer[he]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)j.__webglFramebuffer[he]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(De)for(let he=0,ve=pe.length;he<ve;he++){let we=n.get(pe[he]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&me(N)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let he=0;he<pe.length;he++){let ve=pe[he];j.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[he]);let we=r.convert(ve.format,ve.colorSpace),le=r.convert(ve.type),fe=_(ve.internalFormat,we,le,ve.colorSpace,N.isXRRenderTarget===!0),Be=de(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,fe,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,j.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Z(i.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)X(j.__webglFramebuffer[he][ve],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve);else X(j.__webglFramebuffer[he],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let he=0,ve=pe.length;he<ve;he++){let we=pe[he],le=n.get(we),fe=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(fe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,le.__webglTexture),Z(fe,we),X(j.__webglFramebuffer,N,we,i.COLOR_ATTACHMENT0+he,fe,0),g(we)&&p(fe)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(he=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,re.__webglTexture),Z(he,w),w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)X(j.__webglFramebuffer[ve],N,w,i.COLOR_ATTACHMENT0,he,ve);else X(j.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,he,0);g(w)&&p(he),t.unbindTexture()}N.depthBuffer&&W(N)}function Me(N){let w=N.textures;for(let j=0,re=w.length;j<re;j++){let pe=w[j];if(g(pe)){let se=y(N),De=n.get(pe).__webglTexture;t.bindTexture(se,De),p(se),t.unbindTexture()}}}let be=[],Ee=[];function Te(N){if(N.samples>0){if(me(N)===!1){let w=N.textures,j=N.width,re=N.height,pe=i.COLOR_BUFFER_BIT,se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(N),he=w.length>1;if(he)for(let we=0;we<w.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let ve=N.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let we=0;we<w.length;we++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[we]);let le=n.get(w[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,j,re,0,0,j,re,pe,i.NEAREST),c===!0&&(be.length=0,Ee.length=0,be.push(i.COLOR_ATTACHMENT0+we),N.depthBuffer&&N.resolveDepthBuffer===!1&&(be.push(se),Ee.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let we=0;we<w.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,De.__webglColorRenderbuffer[we]);let le=n.get(w[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function de(N){return Math.min(s.maxSamples,N.samples)}function me(N){let w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ae(N){let w=o.render.frame;f.get(N)!==w&&(f.set(N,w),N.update())}function We(N,w){let j=N.colorSpace,re=N.format,pe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==ls&&j!==Si&&(st.getTransfer(j)===ht?(re!==hn||pe!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),w}function qe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=U,this.rebindTextures=oe,this.setupRenderTarget=A,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=X,this.useMultisampledRTT=me}function fx(i,e){function t(n,s=Si){let r,o=st.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ml)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===vl)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===bl)return i.ALPHA;if(n===Sl)return i.RGB;if(n===hn)return i.RGBA;if(n===qs)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===Tl)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===$r||n===Kr||n===Qr||n===eo)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Fa||n===Oa||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===za||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===za)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===ja||n===$a||n===Ka||n===Qa||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ha)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===oc||n===ac||n===cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:dx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yl=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new ql,p={},y=t.getContextAttributes(),_=null,v=null,S=[],T=[],R=new Ne,L=null,M=new Bt;M.viewport=new ut;let b=new Bt;b.viewport=new ut;let E=[M,b],D=new _a,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let O=S[I];return O===void 0&&(O=new js,S[I]=O),O.getTargetRaySpace()},this.getControllerGrip=function(I){let O=S[I];return O===void 0&&(O=new js,S[I]=O),O.getGripSpace()},this.getHand=function(I){let O=S[I];return O===void 0&&(O=new js,S[I]=O),O.getHandSpace()};function q(I){let O=T.indexOf(I.inputSource);if(O===-1)return;let X=S[O];X!==void 0&&(X.update(I.inputSource,I.frame,l||o),X.dispatchEvent({type:I.type,data:I.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let I=0;I<S.length;I++){let O=T[I];O!==null&&(T[I]=null,S[I].disconnect(O))}F=null,B=null,g.reset();for(let I in p)delete p[I];e.setRenderTarget(_),d=null,u=null,h=null,s=null,v=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,Q=null,ee=null;y.depth&&(ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=y.stencil?nr:qs,Q=y.stencil?tr:En);let W={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(W),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Zt(u.textureWidth,u.textureHeight,{format:hn,type:ln,depthTexture:new yi(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let X={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Zt(d.framebufferWidth,d.framebufferHeight,{format:hn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(I){for(let O=0;O<I.removed.length;O++){let X=I.removed[O],Q=T.indexOf(X);Q>=0&&(T[Q]=null,S[Q].disconnect(X))}for(let O=0;O<I.added.length;O++){let X=I.added[O],Q=T.indexOf(X);if(Q===-1){for(let W=0;W<S.length;W++)if(W>=T.length){T.push(X),Q=W;break}else if(T[W]===null){T[W]=X,Q=W;break}if(Q===-1)break}let ee=S[Q];ee&&ee.connect(X)}}let U=new V,G=new V;function K(I,O,X){U.setFromMatrixPosition(O.matrixWorld),G.setFromMatrixPosition(X.matrixWorld);let Q=U.distanceTo(G),ee=O.projectionMatrix.elements,W=X.projectionMatrix.elements,oe=ee[14]/(ee[10]-1),A=ee[14]/(ee[10]+1),Me=(ee[9]+1)/ee[5],be=(ee[9]-1)/ee[5],Ee=(ee[8]-1)/ee[0],Te=(W[8]+1)/W[0],de=oe*Ee,me=oe*Te,Ae=Q/(-Ee+Te),We=Ae*-Ee;if(O.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(We),I.translateZ(Ae),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),ee[10]===-1)I.projectionMatrix.copy(O.projectionMatrix),I.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let qe=oe+Ae,N=A+Ae,w=de-We,j=me+(Q-We),re=Me*A/N*qe,pe=be*A/N*qe;I.projectionMatrix.makePerspective(w,j,re,pe,qe,N),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function ie(I,O){O===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(O.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let O=I.near,X=I.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(X=g.depthFar)),D.near=b.near=M.near=O,D.far=b.far=M.far=X,(F!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,B=D.far),D.layers.mask=I.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let Q=I.parent,ee=D.cameras;ie(D,Q);for(let W=0;W<ee.length;W++)ie(ee[W],Q);ee.length===2?K(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),Z(I,D,Q)};function Z(I,O,X){X===null?I.matrix.copy(O.matrixWorld):(I.matrix.copy(X.matrixWorld),I.matrix.invert(),I.matrix.multiply(O.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(O.projectionMatrix),I.projectionMatrixInverse.copy(O.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Zo*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(I){c=I,u!==null&&(u.fixedFoveation=I),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=I)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(I){return p[I]};let ce=null;function P(I,O){if(f=O.getViewerPose(l||o),m=O,f!==null){let X=f.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Q=!1;X.length!==D.cameras.length&&(D.cameras.length=0,Q=!0);for(let A=0;A<X.length;A++){let Me=X[A],be=null;if(d!==null)be=d.getViewport(Me);else{let Te=h.getViewSubImage(u,Me);be=Te.viewport,A===0&&(e.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(v))}let Ee=E[A];Ee===void 0&&(Ee=new Bt,Ee.layers.enable(A),Ee.viewport=new ut,E[A]=Ee),Ee.matrix.fromArray(Me.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Me.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(be.x,be.y,be.width,be.height),A===0&&(D.matrix.copy(Ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Q===!0&&D.cameras.push(Ee)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let A=h.getDepthInformation(X[0]);A&&A.isValid&&A.texture&&g.init(A,s.renderState)}if(ee&&ee.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let A=0;A<X.length;A++){let Me=X[A].camera;if(Me){let be=p[Me];be||(be=new kr,p[Me]=be);let Ee=h.getCameraImage(Me);be.sourceTexture=Ee}}}}for(let X=0;X<S.length;X++){let Q=T[X],ee=S[X];Q!==null&&ee!==void 0&&ee.update(Q,O,l||o)}ce&&ce(I,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),m=null}let k=new af;k.setAnimationLoop(P),this.setAnimationLoop=function(I){ce=I},this.dispose=function(){}}},ys=new Jn,mx=new at;function gx(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Rl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ht&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ht&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,ys.copy(v),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),g.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(ys)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(m(y),v=f(y),s[y.id]=v,y.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(y,S);let T=e.render.frame;r[y.id]!==T&&(u(y),r[y.id]=T)}function f(y){let _=h();y.__bindingPointIndex=_;let v=i.createBuffer(),S=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,R=v.length;T<R;T++){let L=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,b=L.length;M<b;M++){let E=L[M];if(d(E,T,M,S)===!0){let D=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],B=0;for(let q=0;q<F.length;q++){let z=F[q],J=x(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+B,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,S){let T=y.value,R=_+"_"+v;if(S[R]===void 0)return typeof T=="number"||typeof T=="boolean"?S[R]=T:S[R]=T.clone(),!0;{let L=S[R];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return S[R]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(y){let _=y.uniforms,v=0,S=16;for(let R=0,L=_.length;R<L;R++){let M=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,E=M.length;b<E;b++){let D=M[b],F=Array.isArray(D.value)?D.value:[D.value];for(let B=0,q=F.length;B<q;B++){let z=F[B],J=x(z),U=v%S,G=U%J.boundary,K=U+G;v+=G,K!==0&&S-K<J.storage&&(v+=S-K),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=J.storage}}}let T=v%S;return T>0&&(v+=S-T),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var dc=class{constructor(e={}){let{canvas:t=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=Yt;let T=0,R=0,L=null,M=-1,b=null,E=new ut,D=new ut,F=null,B=new et(0),q=0,z=t.width,J=t.height,U=1,G=null,K=null,ie=new ut(0,0,z,J),Z=new ut(0,0,z,J),ce=!1,P=new fs,k=!1,I=!1,O=new at,X=new V,Q=new ut,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function oe(){return L===null?U:1}let A=n;function Me(C,Y){return t.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),A===null){let Y="webgl2";if(A=Me(Y,C),A===null)throw Me(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let be,Ee,Te,de,me,Ae,We,qe,N,w,j,re,pe,se,De,he,ve,we,le,fe,Be,Ie,_e,Ve;function H(){be=new N0(A),be.init(),Ie=new fx(A,be),Ee=new C0(A,be,e,Ie),Te=new hx(A,be),Ee.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),de=new B0(A),me=new $g,Ae=new ux(A,be,Te,me,Ee,Ie,de),We=new P0(v),qe=new U0(v),N=new Wd(A),_e=new E0(A,N),w=new F0(A,N,de,_e),j=new z0(A,w,N,de),le=new k0(A,Ee,Ae),he=new R0(me),re=new jg(v,We,qe,be,Ee,_e,he),pe=new gx(v,me),se=new Qg,De=new rx(be),we=new T0(v,We,qe,Te,j,d,c),ve=new cx(v,j,Ee),Ve=new xx(A,de,Ee,Te),fe=new A0(A,be,de),Be=new O0(A,be,de),de.programs=re.programs,v.capabilities=Ee,v.extensions=be,v.properties=me,v.renderLists=se,v.shadowMap=ve,v.state=Te,v.info=de}H();let xe=new Yl(v,A);this.xr=xe,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(z,J,!1))},this.getSize=function(C){return C.set(z,J)},this.setSize=function(C,Y,te=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,J=Y,t.width=Math.floor(C*U),t.height=Math.floor(Y*U),te===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(z*U,J*U).floor()},this.setDrawingBufferSize=function(C,Y,te){z=C,J=Y,U=te,t.width=Math.floor(C*te),t.height=Math.floor(Y*te),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,Y,te,ne){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,Y,te,ne),Te.viewport(E.copy(ie).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(Z)},this.setScissor=function(C,Y,te,ne){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,Y,te,ne),Te.scissor(D.copy(Z).multiplyScalar(U).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){Te.setScissorTest(ce=C)},this.setOpaqueSort=function(C){G=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,te=!0){let ne=0;if(C){let $=!1;if(L!==null){let ye=L.texture.format;$=ye===Ua||ye===La||ye===Da}if($){let ye=L.texture.type,Pe=ye===ln||ye===En||ye===er||ye===tr||ye===Pa||ye===Ia,Fe=we.getClearColor(),Ue=we.getClearAlpha(),He=Fe.r,Ge=Fe.g,ke=Fe.b;Pe?(m[0]=He,m[1]=Ge,m[2]=ke,m[3]=Ue,A.clearBufferuiv(A.COLOR,0,m)):(x[0]=He,x[1]=Ge,x[2]=ke,x[3]=Ue,A.clearBufferiv(A.COLOR,0,x))}else ne|=A.COLOR_BUFFER_BIT}Y&&(ne|=A.DEPTH_BUFFER_BIT),te&&(ne|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),we.dispose(),se.dispose(),De.dispose(),me.dispose(),We.dispose(),qe.dispose(),j.dispose(),_e.dispose(),Ve.dispose(),re.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Gn),xe.removeEventListener("sessionend",rh),Qi.stop()};function Se(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=de.autoReset,Y=ve.enabled,te=ve.autoUpdate,ne=ve.needsUpdate,$=ve.type;H(),de.autoReset=C,ve.enabled=Y,ve.autoUpdate=te,ve.needsUpdate=ne,ve.type=$}function ge(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){let Y=C.target;Y.removeEventListener("dispose",ue),Le(Y)}function Le(C){Xe(C),me.remove(C)}function Xe(C){let Y=me.get(C).programs;Y!==void 0&&(Y.forEach(function(te){re.releaseProgram(te)}),C.isShaderMaterial&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,te,ne,$,ye){Y===null&&(Y=ee);let Pe=$.isMesh&&$.matrixWorld.determinant()<0,Fe=jf(C,Y,te,ne,$);Te.setMaterial(ne,Pe);let Ue=te.index,He=1;if(ne.wireframe===!0){if(Ue=w.getWireframeAttribute(te),Ue===void 0)return;He=2}let Ge=te.drawRange,ke=te.attributes.position,Qe=Ge.start*He,dt=(Ge.start+Ge.count)*He;ye!==null&&(Qe=Math.max(Qe,ye.start*He),dt=Math.min(dt,(ye.start+ye.count)*He)),Ue!==null?(Qe=Math.max(Qe,0),dt=Math.min(dt,Ue.count)):ke!=null&&(Qe=Math.max(Qe,0),dt=Math.min(dt,ke.count));let Et=dt-Qe;if(Et<0||Et===1/0)return;_e.setup($,ne,Fe,te,Ue);let vt,gt=fe;if(Ue!==null&&(vt=N.get(Ue),gt=Be,gt.setIndex(vt)),$.isMesh)ne.wireframe===!0?(Te.setLineWidth(ne.wireframeLinewidth*oe()),gt.setMode(A.LINES)):gt.setMode(A.TRIANGLES);else if($.isLine){let ze=ne.linewidth;ze===void 0&&(ze=1),Te.setLineWidth(ze*oe()),$.isLineSegments?gt.setMode(A.LINES):$.isLineLoop?gt.setMode(A.LINE_LOOP):gt.setMode(A.LINE_STRIP)}else $.isPoints?gt.setMode(A.POINTS):$.isSprite&&gt.setMode(A.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))gt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ze=$._multiDrawStarts,St=$._multiDrawCounts,ot=$._multiDrawCount,pn=Ue?N.get(Ue).bytesPerElement:1,As=me.get(ne).currentProgram.getUniforms();for(let mn=0;mn<ot;mn++)As.setValue(A,"_gl_DrawID",mn),gt.render(ze[mn]/pn,St[mn])}else if($.isInstancedMesh)gt.renderInstances(Qe,Et,$.count);else if(te.isInstancedBufferGeometry){let ze=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,St=Math.min(te.instanceCount,ze);gt.renderInstances(Qe,Et,St)}else gt.render(Qe,Et)};function ft(C,Y,te){C.transparent===!0&&C.side===en&&C.forceSinglePass===!1?(C.side=Ht,C.needsUpdate=!0,fo(C,Y,te),C.side=pi,C.needsUpdate=!0,fo(C,Y,te),C.side=en):fo(C,Y,te)}this.compile=function(C,Y,te=null){te===null&&(te=C),p=De.get(te),p.init(Y),_.push(p),te.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),C!==te&&C.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let ne=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ye=$.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let Fe=ye[Pe];ft(Fe,te,$),ne.add(Fe)}else ft(ye,te,$),ne.add(ye)}),p=_.pop(),ne},this.compileAsync=function(C,Y,te=null){let ne=this.compile(C,Y,te);return new Promise($=>{function ye(){if(ne.forEach(function(Pe){me.get(Pe).currentProgram.isReady()&&ne.delete(Pe)}),ne.size===0){$(C);return}setTimeout(ye,10)}be.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let rt=null;function ri(C){rt&&rt(C)}function Gn(){Qi.stop()}function rh(){Qi.start()}let Qi=new af;Qi.setAnimationLoop(ri),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(C){rt=C,xe.setAnimationLoop(C),C===null?Qi.stop():Qi.start()},xe.addEventListener("sessionstart",Gn),xe.addEventListener("sessionend",rh),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(Y),Y=xe.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,Y,L),p=De.get(C,_.length),p.init(Y),_.push(p),O.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),P.setFromProjectionMatrix(O,Bn,Y.reversedDepth),I=this.localClippingEnabled,k=he.init(this.clippingPlanes,I),g=se.get(C,y.length),g.init(),y.push(g),xe.enabled===!0&&xe.isPresenting===!0){let ye=v.xr.getDepthSensingMesh();ye!==null&&Sc(ye,Y,-1/0,v.sortObjects)}Sc(C,Y,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(G,K),W=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,W&&we.addToRenderList(g,C),this.info.render.frame++,k===!0&&he.beginShadows();let te=p.state.shadowsArray;ve.render(te,C,Y),k===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=g.opaque,$=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let ye=Y.cameras;if($.length>0)for(let Pe=0,Fe=ye.length;Pe<Fe;Pe++){let Ue=ye[Pe];ah(ne,$,C,Ue)}W&&we.render(C);for(let Pe=0,Fe=ye.length;Pe<Fe;Pe++){let Ue=ye[Pe];oh(g,C,Ue,Ue.viewport)}}else $.length>0&&ah(ne,$,C,Y),W&&we.render(C),oh(g,C,Y);L!==null&&R===0&&(Ae.updateMultisampleRenderTarget(L),Ae.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(v,C,Y),_e.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],k===!0&&he.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Sc(C,Y,te,ne){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||P.intersectsSprite(C)){ne&&Q.setFromMatrixPosition(C.matrixWorld).applyMatrix4(O);let Pe=j.update(C),Fe=C.material;Fe.visible&&g.push(C,Pe,Fe,te,Q.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||P.intersectsObject(C))){let Pe=j.update(C),Fe=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Q.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Q.copy(Pe.boundingSphere.center)),Q.applyMatrix4(C.matrixWorld).applyMatrix4(O)),Array.isArray(Fe)){let Ue=Pe.groups;for(let He=0,Ge=Ue.length;He<Ge;He++){let ke=Ue[He],Qe=Fe[ke.materialIndex];Qe&&Qe.visible&&g.push(C,Pe,Qe,te,Q.z,ke)}}else Fe.visible&&g.push(C,Pe,Fe,te,Q.z,null)}}let ye=C.children;for(let Pe=0,Fe=ye.length;Pe<Fe;Pe++)Sc(ye[Pe],Y,te,ne)}function oh(C,Y,te,ne){let $=C.opaque,ye=C.transmissive,Pe=C.transparent;p.setupLightsView(te),k===!0&&he.setGlobalState(v.clippingPlanes,te),ne&&Te.viewport(E.copy(ne)),$.length>0&&uo($,Y,te),ye.length>0&&uo(ye,Y,te),Pe.length>0&&uo(Pe,Y,te),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ah(C,Y,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Zt(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Kn:ln,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ne.id],Pe=ne.viewport||E;ye.setSize(Pe.z*v.transmissionResolutionScale,Pe.w*v.transmissionResolutionScale);let Fe=v.getRenderTarget(),Ue=v.getActiveCubeFace(),He=v.getActiveMipmapLevel();v.setRenderTarget(ye),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),W&&we.render(te);let Ge=v.toneMapping;v.toneMapping=bi;let ke=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),k===!0&&he.setGlobalState(v.clippingPlanes,ne),uo(C,te,ne),Ae.updateMultisampleRenderTarget(ye),Ae.updateRenderTargetMipmap(ye),be.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let dt=0,Et=Y.length;dt<Et;dt++){let vt=Y[dt],gt=vt.object,ze=vt.geometry,St=vt.material,ot=vt.group;if(St.side===en&&gt.layers.test(ne.layers)){let pn=St.side;St.side=Ht,St.needsUpdate=!0,ch(gt,te,ne,ze,St,ot),St.side=pn,St.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ae.updateMultisampleRenderTarget(ye),Ae.updateRenderTargetMipmap(ye))}v.setRenderTarget(Fe,Ue,He),v.setClearColor(B,q),ke!==void 0&&(ne.viewport=ke),v.toneMapping=Ge}function uo(C,Y,te){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,ye=C.length;$<ye;$++){let Pe=C[$],Fe=Pe.object,Ue=Pe.geometry,He=Pe.group,Ge=Pe.material;Ge.allowOverride===!0&&ne!==null&&(Ge=ne),Fe.layers.test(te.layers)&&ch(Fe,Y,te,Ue,Ge,He)}}function ch(C,Y,te,ne,$,ye){C.onBeforeRender(v,Y,te,ne,$,ye),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(v,Y,te,ne,C,ye),$.transparent===!0&&$.side===en&&$.forceSinglePass===!1?($.side=Ht,$.needsUpdate=!0,v.renderBufferDirect(te,Y,ne,$,C,ye),$.side=pi,$.needsUpdate=!0,v.renderBufferDirect(te,Y,ne,$,C,ye),$.side=en):v.renderBufferDirect(te,Y,ne,$,C,ye),C.onAfterRender(v,Y,te,ne,$,ye)}function fo(C,Y,te){Y.isScene!==!0&&(Y=ee);let ne=me.get(C),$=p.state.lights,ye=p.state.shadowsArray,Pe=$.state.version,Fe=re.getParameters(C,$.state,ye,Y,te),Ue=re.getProgramCacheKey(Fe),He=ne.programs;ne.environment=C.isMeshStandardMaterial?Y.environment:null,ne.fog=Y.fog,ne.envMap=(C.isMeshStandardMaterial?qe:We).get(C.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",ue),He=new Map,ne.programs=He);let Ge=He.get(Ue);if(Ge!==void 0){if(ne.currentProgram===Ge&&ne.lightsStateVersion===Pe)return hh(C,Fe),Ge}else Fe.uniforms=re.getUniforms(C),C.onBeforeCompile(Fe,v),Ge=re.acquireProgram(Fe,Ue),He.set(Ue,Ge),ne.uniforms=Fe.uniforms;let ke=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=he.uniform),hh(C,Fe),ne.needsLights=Kf(C),ne.lightsStateVersion=Pe,ne.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.directionalShadowMap.value=$.state.directionalShadowMap,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotShadowMap.value=$.state.spotShadowMap,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMap.value=$.state.pointShadowMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),ne.currentProgram=Ge,ne.uniformsList=null,Ge}function lh(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=rr.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function hh(C,Y){let te=me.get(C);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function jf(C,Y,te,ne,$){Y.isScene!==!0&&(Y=ee),Ae.resetTextureUnits();let ye=Y.fog,Pe=ne.isMeshStandardMaterial?Y.environment:null,Fe=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ls,Ue=(ne.isMeshStandardMaterial?qe:We).get(ne.envMap||Pe),He=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ge=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),ke=!!te.morphAttributes.position,Qe=!!te.morphAttributes.normal,dt=!!te.morphAttributes.color,Et=bi;ne.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Et=v.toneMapping);let vt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,gt=vt!==void 0?vt.length:0,ze=me.get(ne),St=p.state.lights;if(k===!0&&(I===!0||C!==b)){let jt=C===b&&ne.id===M;he.setState(ne,C,jt)}let ot=!1;ne.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==St.state.version||ze.outputColorSpace!==Fe||$.isBatchedMesh&&ze.batching===!1||!$.isBatchedMesh&&ze.batching===!0||$.isBatchedMesh&&ze.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ze.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ze.instancing===!1||!$.isInstancedMesh&&ze.instancing===!0||$.isSkinnedMesh&&ze.skinning===!1||!$.isSkinnedMesh&&ze.skinning===!0||$.isInstancedMesh&&ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ze.instancingMorph===!1&&$.morphTexture!==null||ze.envMap!==Ue||ne.fog===!0&&ze.fog!==ye||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==he.numPlanes||ze.numIntersection!==he.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==Ge||ze.morphTargets!==ke||ze.morphNormals!==Qe||ze.morphColors!==dt||ze.toneMapping!==Et||ze.morphTargetsCount!==gt)&&(ot=!0):(ot=!0,ze.__version=ne.version);let pn=ze.currentProgram;ot===!0&&(pn=fo(ne,Y,$));let As=!1,mn=!1,pr=!1,wt=pn.getUniforms(),Mn=ze.uniforms;if(Te.useProgram(pn.program)&&(As=!0,mn=!0,pr=!0),ne.id!==M&&(M=ne.id,mn=!0),As||b!==C){Te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),wt.setValue(A,"projectionMatrix",C.projectionMatrix),wt.setValue(A,"viewMatrix",C.matrixWorldInverse);let rn=wt.map.cameraPosition;rn!==void 0&&rn.setValue(A,X.setFromMatrixPosition(C.matrixWorld)),Ee.logarithmicDepthBuffer&&wt.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&wt.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,mn=!0,pr=!0)}if($.isSkinnedMesh){wt.setOptional(A,$,"bindMatrix"),wt.setOptional(A,$,"bindMatrixInverse");let jt=$.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),wt.setValue(A,"boneTexture",jt.boneTexture,Ae))}$.isBatchedMesh&&(wt.setOptional(A,$,"batchingTexture"),wt.setValue(A,"batchingTexture",$._matricesTexture,Ae),wt.setOptional(A,$,"batchingIdTexture"),wt.setValue(A,"batchingIdTexture",$._indirectTexture,Ae),wt.setOptional(A,$,"batchingColorTexture"),$._colorsTexture!==null&&wt.setValue(A,"batchingColorTexture",$._colorsTexture,Ae));let bn=te.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&le.update($,te,pn),(mn||ze.receiveShadow!==$.receiveShadow)&&(ze.receiveShadow=$.receiveShadow,wt.setValue(A,"receiveShadow",$.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Mn.envMap.value=Ue,Mn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Y.environment!==null&&(Mn.envMapIntensity.value=Y.environmentIntensity),mn&&(wt.setValue(A,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&$f(Mn,pr),ye&&ne.fog===!0&&pe.refreshFogUniforms(Mn,ye),pe.refreshMaterialUniforms(Mn,ne,U,J,p.state.transmissionRenderTarget[C.id]),rr.upload(A,lh(ze),Mn,Ae)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(rr.upload(A,lh(ze),Mn,Ae),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&wt.setValue(A,"center",$.center),wt.setValue(A,"modelViewMatrix",$.modelViewMatrix),wt.setValue(A,"normalMatrix",$.normalMatrix),wt.setValue(A,"modelMatrix",$.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let jt=ne.uniformsGroups;for(let rn=0,wc=jt.length;rn<wc;rn++){let es=jt[rn];Ve.update(es,pn),Ve.bind(es,pn)}}return pn}function $f(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Kf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,Y,te){let ne=me.get(C);ne.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),me.get(C.texture).__webglTexture=Y,me.get(C.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:te,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let te=me.get(C);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0};let Qf=A.createFramebuffer();this.setRenderTarget=function(C,Y=0,te=0){L=C,T=Y,R=te;let ne=!0,$=null,ye=!1,Pe=!1;if(C){let Ue=me.get(C);if(Ue.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(A.FRAMEBUFFER,null),ne=!1;else if(Ue.__webglFramebuffer===void 0)Ae.setupRenderTarget(C);else if(Ue.__hasExternalTextures)Ae.rebindTextures(C,me.get(C.texture).__webglTexture,me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ke=C.depthTexture;if(Ue.__boundDepthTexture!==ke){if(ke!==null&&me.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Pe=!0);let Ge=me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[Y])?$=Ge[Y][te]:$=Ge[Y],ye=!0):C.samples>0&&Ae.useMultisampledRTT(C)===!1?$=me.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?$=Ge[te]:$=Ge,E.copy(C.viewport),D.copy(C.scissor),F=C.scissorTest}else E.copy(ie).multiplyScalar(U).floor(),D.copy(Z).multiplyScalar(U).floor(),F=ce;if(te!==0&&($=Qf),Te.bindFramebuffer(A.FRAMEBUFFER,$)&&ne&&Te.drawBuffers(C,$),Te.viewport(E),Te.scissor(D),Te.setScissorTest(F),ye){let Ue=me.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ue.__webglTexture,te)}else if(Pe){let Ue=Y;for(let He=0;He<C.textures.length;He++){let Ge=me.get(C.textures[He]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+He,Ge.__webglTexture,te,Ue)}}else if(C!==null&&te!==0){let Ue=me.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ue.__webglTexture,te)}M=-1},this.readRenderTargetPixels=function(C,Y,te,ne,$,ye,Pe,Fe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){Te.bindFramebuffer(A.FRAMEBUFFER,Ue);try{let He=C.textures[Fe],Ge=He.format,ke=He.type;if(!Ee.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ne&&te>=0&&te<=C.height-$&&(C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Fe),A.readPixels(Y,te,ne,$,Ie.convert(Ge),Ie.convert(ke),ye))}finally{let He=L!==null?me.get(L).__webglFramebuffer:null;Te.bindFramebuffer(A.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,Y,te,ne,$,ye,Pe,Fe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue)if(Y>=0&&Y<=C.width-ne&&te>=0&&te<=C.height-$){Te.bindFramebuffer(A.FRAMEBUFFER,Ue);let He=C.textures[Fe],Ge=He.format,ke=He.type;if(!Ee.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Qe),A.bufferData(A.PIXEL_PACK_BUFFER,ye.byteLength,A.STREAM_READ),C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Fe),A.readPixels(Y,te,ne,$,Ie.convert(Ge),Ie.convert(ke),0);let dt=L!==null?me.get(L).__webglFramebuffer:null;Te.bindFramebuffer(A.FRAMEBUFFER,dt);let Et=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Du(A,Et,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Qe),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ye),A.deleteBuffer(Qe),A.deleteSync(Et),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,te=0){let ne=Math.pow(2,-te),$=Math.floor(C.image.width*ne),ye=Math.floor(C.image.height*ne),Pe=Y!==null?Y.x:0,Fe=Y!==null?Y.y:0;Ae.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,te,0,0,Pe,Fe,$,ye),Te.unbindTexture()};let ed=A.createFramebuffer(),td=A.createFramebuffer();this.copyTextureToTexture=function(C,Y,te=null,ne=null,$=0,ye=null){ye===null&&($!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=$,$=0):ye=0);let Pe,Fe,Ue,He,Ge,ke,Qe,dt,Et,vt=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(te!==null)Pe=te.max.x-te.min.x,Fe=te.max.y-te.min.y,Ue=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,Ge=te.min.y,ke=te.isBox3?te.min.z:0;else{let bn=Math.pow(2,-$);Pe=Math.floor(vt.width*bn),Fe=Math.floor(vt.height*bn),C.isDataArrayTexture?Ue=vt.depth:C.isData3DTexture?Ue=Math.floor(vt.depth*bn):Ue=1,He=0,Ge=0,ke=0}ne!==null?(Qe=ne.x,dt=ne.y,Et=ne.z):(Qe=0,dt=0,Et=0);let gt=Ie.convert(Y.format),ze=Ie.convert(Y.type),St;Y.isData3DTexture?(Ae.setTexture3D(Y,0),St=A.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ae.setTexture2DArray(Y,0),St=A.TEXTURE_2D_ARRAY):(Ae.setTexture2D(Y,0),St=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,Y.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,Y.unpackAlignment);let ot=A.getParameter(A.UNPACK_ROW_LENGTH),pn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),As=A.getParameter(A.UNPACK_SKIP_PIXELS),mn=A.getParameter(A.UNPACK_SKIP_ROWS),pr=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,vt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,vt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,He),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ge),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ke);let wt=C.isDataArrayTexture||C.isData3DTexture,Mn=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let bn=me.get(C),jt=me.get(Y),rn=me.get(bn.__renderTarget),wc=me.get(jt.__renderTarget);Te.bindFramebuffer(A.READ_FRAMEBUFFER,rn.__webglFramebuffer),Te.bindFramebuffer(A.DRAW_FRAMEBUFFER,wc.__webglFramebuffer);for(let es=0;es<Ue;es++)wt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,me.get(C).__webglTexture,$,ke+es),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,me.get(Y).__webglTexture,ye,Et+es)),A.blitFramebuffer(He,Ge,Pe,Fe,Qe,dt,Pe,Fe,A.DEPTH_BUFFER_BIT,A.NEAREST);Te.bindFramebuffer(A.READ_FRAMEBUFFER,null),Te.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||me.has(C)){let bn=me.get(C),jt=me.get(Y);Te.bindFramebuffer(A.READ_FRAMEBUFFER,ed),Te.bindFramebuffer(A.DRAW_FRAMEBUFFER,td);for(let rn=0;rn<Ue;rn++)wt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,bn.__webglTexture,$,ke+rn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,bn.__webglTexture,$),Mn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,jt.__webglTexture,ye,Et+rn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,jt.__webglTexture,ye),$!==0?A.blitFramebuffer(He,Ge,Pe,Fe,Qe,dt,Pe,Fe,A.COLOR_BUFFER_BIT,A.NEAREST):Mn?A.copyTexSubImage3D(St,ye,Qe,dt,Et+rn,He,Ge,Pe,Fe):A.copyTexSubImage2D(St,ye,Qe,dt,He,Ge,Pe,Fe);Te.bindFramebuffer(A.READ_FRAMEBUFFER,null),Te.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Mn?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(St,ye,Qe,dt,Et,Pe,Fe,Ue,gt,ze,vt.data):Y.isCompressedArrayTexture?A.compressedTexSubImage3D(St,ye,Qe,dt,Et,Pe,Fe,Ue,gt,vt.data):A.texSubImage3D(St,ye,Qe,dt,Et,Pe,Fe,Ue,gt,ze,vt):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ye,Qe,dt,Pe,Fe,gt,ze,vt.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ye,Qe,dt,vt.width,vt.height,gt,vt.data):A.texSubImage2D(A.TEXTURE_2D,ye,Qe,dt,Pe,Fe,gt,ze,vt);A.pixelStorei(A.UNPACK_ROW_LENGTH,ot),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,As),A.pixelStorei(A.UNPACK_SKIP_ROWS,mn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,pr),ye===0&&Y.generateMipmaps&&A.generateMipmap(St),Te.unbindTexture()},this.initRenderTarget=function(C){me.get(C).__webglFramebuffer===void 0&&Ae.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ae.setTextureCube(C,0):C.isData3DTexture?Ae.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ae.setTexture2DArray(C,0):Ae.setTexture2D(C,0),Te.unbindTexture()},this.resetState=function(){T=0,R=0,L=null,Te.reset(),_e.reset()}}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var ff={base:["e1c9a9","b7875b","865335",.71],cap:["bb9e80","967353","684330",.73],plaster:["f6e9d5","ede6d5","eed3b8",.91],trim:["fff7e6","ebcf9e","e0ad75",.64],parquet:["bc925f","dab084","a9623d",.63],deck:["bf9065","af764e","83563f",.68],oak:["b37f52","c89b67","996344",.55],wood:["754c37","936333","573127",.59],window:["997251","8b592f","7f5537",.48],cupboard:["9da389","e7dbbe","697669",.56],brass:["c99648","7b6244","ce9038",.32,.93],marble:["f2eadb","ddd0b9","dfb99b",.39],tile:["efdec4","d7ccba","cfb9a1",.46],iron:["594b3d","47453d","403934",.41,.65],linen:["f4e3c6","a4ae89","a65336",.93],pillow:["fff5e6","eee4cf","ffe2bb",.89],accent:["ba6e50","536b49","929368",.87],throw:["869478","ba7c40","923530",.97],rug:["e7d5b3","c7ac86","ad7c57",.96],opal:["fff7d3","ffedc3","ffcc87",.31],shade:["f8e7b9","efe4c9","ffc379",.81],china:["fff9eb","e5e3dc","ecd2b3",.28],mirror:["a5b2ab","a9b3a7","baa087",.15,.75],clay:["b96d46","7d523b","bd6945",.82],earth:["563724","463225","48332a",.94],leaf:["52653e","526a3b","2d4e41",.65],duvet:["f7e7cb","bec5a6","d6b296",.93],piping:["dfd0b8","aa9772","eed1a7",.88],thread:["a8815c","726753","6f382b",.93],tassel:["e4ceaa","d1b988","c0814a",.97],bark:["71523b","5f4735","5b422e",.83],stem:["596330","515132","595237",.79],sage:["627848","738251","5a7464",.73],vein:["99a869","abae73","8e9664",.89],limestone:["d9c1a1","d6ccb2","7e614d",.78],blush:["c45643","edcca1","c43e2e",.85],petal:["fff0cd","fffcea","f4cdad",.88],honey:["eaab52","b86e3c","cd7c38",.81],pollen:["b86815","904617","d29548",.93],paper:["f9edda","fcf7e6","e9dfcc",.76],sageBook:["696f4a","7b623b","913932",.75],tobacco:["844027","9e6e44","803929",.72],coal:["3c3531","282722","3a3135",.46,.158],coffee:["4a2212","301c11","47220c",.2],tea:["995529","85823a","7e3031",.26],rose:["dbac93","9a855b","aa5c4c",.81],tray:["9f6b3f","ce9c6f","914e2c",.67],ribs:["e4d0b0","d6a873","865542",.68],paperShade:["ffe4bc","ffedc9","ffa350",.87],enamel:["e6dcc4","d8cab4","d4d1bb",.36],steel:["babbb8","b8b1a1","b7a994",.32,.88],backsplash:["efdeca","c1b392","a2a68e",.3],linenTile:["d9c8b2","807d6f","ccc4ab",.35],terracotta:["a55234","7c5538","ad5a39",.71],water:["426663","567974","586e71",.22],photo:["ffffff","ffffff","ffffff",.55],note:["ffffff","ffffff","ffffff",.74],printA:["ffffff","ffffff","ffffff",.78],printB:["ffffff","ffffff","ffffff",.78],poster:["ffffff","ffffff","ffffff",.78],wax:["f2e3c4","ebdaba","e9bb84",.8],glow:["fff2ca","ffedcd","ffc865",.41],glass:["bbc4bd","bcc6c7","9ca9ac",.18,.37],felt:["ddd0bf","675f4e","7f3027",.94],velvet:["7c8e64","805d43","55372b",.95],cushion:["e2ceb6","99a483","e9b088",.97],groove:["956348","64462e","3e2d26",.72],fluted:["a56d47","9e7143","754732",.58],bookBlue:["4d5e63","5b5a4d","434942",.68],goldEdge:["ecc778","836c42","eda34b",.24,.91],floorCloth:["e9d7b7","cfb994","7b392b",.95],weaving:["b78858","ae7b45","b97948",.85],teaTowel:["eee6d6","baae94","d0af91",.91],rice:["f9eacc","f9f2d5","ffcd83",.78],weft:["a97e54","bd956a","a56232",.94],bamboo:["dc9753","b88a4e","755649",.81],bulb:["ecc07d","f8d89a","fff0b6",.52],wire:["56391e","7e6338","612f19",.62,.16],olive:["899240","8b9052","75703a",.75]},Gi=Object.keys(ff),cr=i=>{let e=Gi.indexOf(i);if(e<0)throw Error("未知饰面 "+i);return e};function df(){let i=new Float32Array(Gi.length*4*4);for(let[t,n]of Gi.entries()){let s=ff[n];for(let r=0;r<3;r++){let o=new et("#"+s[r]);i.set([o.r,o.g,o.b,1],4*(r*Gi.length+t))}i.set([s[3],s[4]||0,0,0],4*(3*Gi.length+t))}let e=new us(i,Gi.length,4,hn,An);return e.needsUpdate=!0,e}var pf=Object.fromEntries(Gi.map((i,e)=>["M_"+i,e]));var Zy=180/Math.PI;var io=new V;function Cn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;io.copy(e),io[n]=0,io.normalize();let l=.5*o/(o+a),f=1-io.angleTo(i)/c;return Math.sign(io[t])===1?f*l:a/(o+a)+l+l*(1-f)}var mc=class i extends kn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,f=new V(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new V,g=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=f.x*Math.sign(c.x)+l.x*r,h[p+1]=f.y*Math.sign(c.y)+l.y*r,h[p+2]=f.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[y+0]=Cn(x,l,"z","y",r,n),d[y+1]=1-Cn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-Cn(x,l,"z","y",r,n),d[y+1]=1-Cn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-Cn(x,l,"x","z",r,e),d[y+1]=Cn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-Cn(x,l,"x","z",r,e),d[y+1]=1-Cn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-Cn(x,l,"x","y",r,e),d[y+1]=1-Cn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=Cn(x,l,"x","y",r,e),d[y+1]=1-Cn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:nt,sin:Oe,cos:lt,sqrt:Qy,abs:Wi,min:_x,max:mf,pow:so}=Math,Gt=nt*2,gc=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),un=(i,e,t)=>i+(e-i)*t;function Pn(i,e,t){let n=gc((t-i)/(e-i));return n*n*(3-2*n)}function Xi(i=27){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var Rn=(i,e,t)=>new V(i,e,t),vx=Rn(0,1,0),Jl=new Map;function lr(i,e){return Jl.has(i)||Jl.set(i,e()),Jl.get(i)}function bt(i,e=0,t=0,n=0,s=0){let r=new Lt;return r.position.set(e,t,n),r.rotation.y=s,i.add(r),r}function ei(i,e,t,n=0,s=0,r=0,o=0,a=null){let c=new Kt;return c.geometry=t,c.userData={material:e,uv:a},c.position.set(n,s,r),c.rotation.y=o,i.add(c),c}function yx(i,e,t,n){let s=n>.025?3:1,r=s*2+1,o=new mc(i,e,t,s,n),a=new kn(1,1,1,r,r,r);for(let c of["position","normal","uv"]){let l=a.attributes[c],f=o.attributes[c];for(let h=0;h<a.index.count;h++)l.copyAt(a.index.getX(h),f,h)}return a}function ae(i,e,t,n,s,r,o,a,c=0,l=0){let f=c>0?lr([r,o,a,c].join("/"),()=>yx(r,o,a,c)):lr("b",()=>new kn(1,1,1)),h=ei(i,e,f,t,n,s,l,"box");return c||h.scale.set(r,o,a),h}function ti(i,e,t,n,s,r,o=r,a=r,c=16){let l=lr("s"+c,()=>new ps(1,c,Math.max(6,c>>1))),f=ei(i,e,l,t,n,s,0,[Gt*r,nt*o]);return f.scale.set(r,o,a),f}function it(i,e,t,n,s,r,o,a=r,c=32){let l=a/r,f=lr("c"+c+" "+l,()=>new zr(l,1,1,c)),h=ei(i,e,f,t,n,s,0,[Gt*r,o]);return h.scale.set(r,o,r),h}function fn(i,e,t,n,s=.01,r=s,o=12){let a=Rn(...n).sub(Rn(...t)),c=it(i,e,...t,s,a.length(),r,o);return c.position.addScaledVector(a,.5),c.quaternion.setFromUnitVectors(vx,a.normalize()),c}function In(i,e,t,n,s,r,o=.01,a=40){let c=ei(i,e,lr("t"+[o/r,a],()=>new Wr(1,o/r,7,a)),t,n,s,0,[Gt*r,Gt*o]);return c.scale.setScalar(r),c.rotation.x=nt/2,c}function tn(i,e,t,n=.01,s=16,r=!1,o=6){let a=new Ks(t.map(c=>Rn(...c)),r);return ei(i,e,new Xr(a,s,n,o,r),0,0,0,0,[a.getLength(),Gt*n])}function ni(i,e,t,n,s,r,o=36){let a=new Gr(r.map(c=>new Ne(...c)),o);return ei(i,e,a,t,n,s,0,[Gt*Math.max(...r.map(c=>c[0])),Math.max(...r.map(c=>c[1]))])}function Mx(i,e,t,n=!1){let s=[],r=[],o=[];for(let c=0;c<=e;c++)for(let l=0;l<=i;l++){let f=l/i,h=c/e;if(s.push(...t(f,h,l,c)),r.push(f,h),l*c){let u=c*(i+1)+l,d=u-i-1;n?o.push(d-1,u,d,d-1,u-1,u):o.push(d-1,d,u,d-1,u,u-1)}}let a=new Ut;return a.setIndex(o),a.setAttribute("position",new ct(s,3)),a.setAttribute("uv",new ct(r,2)),a.computeVertexNormals(),a}function nn(i,e,t,n,s,r=[1,1],o=!1){return ei(i,e,Mx(t,n,s,o),0,0,0,0,r)}function ro(i,e,t,n,s,r,o,a=0){let c=ei(i,e,lr("flat",()=>new Qt(1,1)),t,n,s,a,[1,1]);return c.scale.set(r,o,1),c}function hr(i,e,t=!1){let n=new Ut,s=[],r=[],o=[],a=[],c=[],l=[];n.userData.faces=[];let f=new at,h=new Ye,u=Rn(),d=Rn();i.updateMatrixWorld(!0);let m=i.matrixWorld.clone().invert();if(i.traverse(x=>{if(!x.geometry)return;let{geometry:g,userData:{material:p,uv:y}}=x;f.multiplyMatrices(m,x.matrixWorld),h.getNormalMatrix(f);let _=s.length/3,v=g.attributes,S=e(p),T=y==="box";if(t&&T){g.boundingBox||g.computeBoundingBox();let b=g.boundingBox,E=i.matrixWorld.clone().multiply(f);for(let D=0;D<6;D++){let F=D>>1,B=(F+1)%3,q=(F+2)%3,z=b.min.clone().setComponent(F,(D%2?b.min:b.max).getComponent(F)),J=z.clone().setComponent(B,b.max.getComponent(B)).applyMatrix4(E),U=z.clone().setComponent(q,b.max.getComponent(q)).applyMatrix4(E);z.applyMatrix4(E),J.sub(z),U.sub(z);let G=Rn().setComponent(F,D%2?-1:1).transformDirection(E),K=g.attributes.position.count/6;n.userData.faces.push({start:z,a:J,d:U,normal:G,first:_+D*K,count:K})}}if(t&&g.type==="CylinderGeometry"){let b=i.matrixWorld.clone().multiply(f);for(let E of g.groups){if(E.materialIndex===0)continue;let D=E.materialIndex===1,F=D?g.parameters.radiusTop:g.parameters.radiusBottom,B=D?.5:-.5,q=g.index.array.subarray(E.start,E.start+E.count),z=Math.min(...q),J=Math.max(...q)-z+1,U=Rn(-F,B,-F).applyMatrix4(b),G=Rn(F,B,-F).applyMatrix4(b).sub(U),K=Rn(-F,B,F).applyMatrix4(b).sub(U),ie=Rn(0,D?1:-1,0).transformDirection(b);n.userData.faces.push({start:U,a:G,d:K,normal:ie,first:_+z,count:J})}}let R=x.scale.x,L=x.scale.y,M=x.scale.z;for(let b=0;b<v.position.count;b++){if(u.fromBufferAttribute(v.position,b),d.fromBufferAttribute(v.normal,b),y==="top")o.push(u.x*R,u.z*M);else if(T){let E=Wi(d.x),D=Wi(d.y),F=Wi(d.z);D>=E&&D>=F?o.push(u.x*R,u.z*M):E>=F?o.push(u.z*M,u.y*L):o.push(u.x*R,u.y*L)}else o.push(v.uv.getX(b)*(y?.[0]??1),v.uv.getY(b)*(y?.[1]??1));u.applyMatrix4(f),d.applyNormalMatrix(h),s.push(u.x,u.y,u.z),r.push(d.x,d.y,d.z),a.push(S),l.push(v.sewn?.getX(b)??0)}if(g.index)for(let b of g.index.array)c.push(_+b);else for(let b=0;b<v.position.count;b++)c.push(_+b)}),!c.length)throw Error("空图层 "+i.name);n.setIndex(c);for(let[x,g,p]of[["position",s,3],["normal",r,3],["uv",o,2],["finish",a,1]])n.setAttribute(x,new ct(g,p));return n.setAttribute("sewn",new ct(l,1)),n.computeBoundingBox(),n}function gf(i=768,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function zn(i,e,t,n,s,r,o=0){i.fillStyle=r,i.beginPath(),i.ellipse(e,t,n,s,o,0,Gt),i.fill()}function xf(i,e,t,n,s,r,o,a){i.save(),i.translate(e,t),i.rotate(s),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(-.093*n,-.38*n,.097*n,-n*.72,0,-n),i.lineWidth=n*.008,i.strokeStyle=o,i.stroke();for(let c=0;c<r;c++){let l=(c+1)/(r+1),f=c%2===0?-1:1,h=(1-l*.34)*n*.126,u=-Oe(l*Gt)*.026*n;zn(i,u+f*h*.649,-n*l-h*.7,h*.39,h,o,f*.76)}if(a){for(let c=0;c<6;c++){let l=c*Gt/6;zn(i,.062*n*Oe(l),-n+.062*n*lt(l),.048*n,.072*n,a,-l)}zn(i,0,-n,.031*n,.031*n,"#8a492b")}i.restore()}function bx(i,e=0){let t=i.getContext("2d"),n=Xi(77),[s,r,o,a,c,l]=[["#f9ead2","#d7dbcf","#739294","#cfa36c","#566449","#da7142"],["#f9ebd0","#eddbb7","#abc4ad","#d19759","#506c57","#c54525"],["#fae4bf","#354456","#63747a","#c89467","#344c43","#ffdb94"]][e],f=i.width,h=i.height;t.fillStyle=r,t.fillRect(0,0,f,h),zn(t,f*.636,h*.314,h*.119,h*.119,l),t.fillStyle=o,t.fillRect(0,h*.525,f,h*.48);for(let u=0;u<120;u++)t.globalAlpha=n()*.4,t.fillStyle=s,t.fillRect(f*n(),h*(.526+.46*n()),f*n()*.108,h*.003);t.globalAlpha=1;for(let u=0;u<3;u++)t.beginPath(),t.moveTo(0,h*(.35+u*.13)),t.bezierCurveTo(.56*f,.42*h+u*h*.164,.56*f,h*(.614+u*.214),f,h*(.46+u*.192)),t.lineTo(f,h*(.55+u*.27)),t.lineTo(0,h),t.closePath(),t.fillStyle=[c,a,u===2?c:s][u],t.fill();for(let u=0;u<5;u++){let d=f*(.17+u*.071),m=h*(.494+.032*n()),x=h*(.056+n()*.045);t.fillStyle=s,t.fillRect(d,m,x,x*.916),t.fillStyle="#a95738",t.beginPath(),t.moveTo(d-3,m),t.lineTo(d+x*.56,m-x*.49),t.lineTo(d+x+3,m),t.fill(),t.fillStyle=c,t.fillRect(d+x*.421,m+x*.32,x*.208,x*.6)}for(let u=0;u<4;u++)zn(t,f*(.097+u*.065),h*(.47+.022*u),f*.024,h*(.118+n()*.089),"#3e5441",.039);for(let u=0;u<135;u++)zn(t,n()*f,h*(.818+n()*.19),n()*f*.013+1,h*.009,u%3?s:l);return i}function _f(){let i=gf(1536,640),e=i.getContext("2d");for(let t=0;t<3;t++){if(e.save(),e.translate(t*512,0),e.beginPath(),e.rect(0,0,512,640),e.clip(),e.fillStyle=["#e7caa9","#f9e8cb","#e4c8a4"][t],e.fillRect(0,0,512,640),t===0)zn(e,217,198,157,157,"#b9623b"),zn(e,53,582,271,309,"#3d5947",-.31),zn(e,489,346,221,198,"#df9d6f",.3),xf(e,324,590,388,-.145,8,"#f9e6c2");else if(t===1){zn(e,361,208,155,171,"#e4cfad");for(let n=0;n<3;n++)xf(e,241,441,238+83*n,[-.58,.128,.46][n],6,"#586445",n===0?"#d69253":"#bb5d3a");zn(e,237,486,118,129,"#344c44"),e.fillStyle="#344c44",e.fillRect(188,341,101,119),e.fillStyle="#e6d0ae",e.fillRect(0,577,512,63)}else e.drawImage(bx(gf(512,640)),0,0);e.restore()}return i}function vf(i=52,e=1024){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),s=Xi(i);n.fillStyle="white",n.fillRect(0,0,e,e),n.fillStyle=n.strokeStyle="#111";function r(a,c,l,f,h){let u=a+lt(f)*l,d=c+Oe(f)*l;if(n.lineWidth=Math.max(.85,h*h*.38),n.beginPath(),n.moveTo(a,c),n.quadraticCurveTo((a+u)/2+l*(s()-.5)*.245,(c+d)/2+l*(s()-.5)*.24,u,d),n.stroke(),h<4)for(let m=0;m<5;m++){let x=s(),g=f+1.05*(m%2?-1:1)+s()*.62,p=a*(1-x)+u*x,y=c*(1-x)+d*x;n.save(),n.translate(p,y),n.rotate(g);let _=6+s()*9,v=17+s()*32;n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(_,-v*.55,0,-v),n.quadraticCurveTo(-_*1.24,-v*.53,0,0),n.fill(),n.restore()}if(h>0){for(let m of[-1,1])r(u,d,l*(.62+s()*.31),f+m*(.28+s()*.57),h-1);h%2===0&&r(u,d,l*.63,f-.07,h-1)}}r(-65,e*.26,e*.231,-.2,5),r(e*1.06,e*.92,e*.276,-2.2,5),r(e*1.11,e*.01,e*.236,2.93,4),r(e*.21,e*1.12,e*.182,-1.72,4);let o=new ds(t);return o.wrapS=o.wrapT=mi,o.flipY=!1,o}function wi(i,e,t,n,s,r,o,a,c=0,l=-.21,f=0,h=0){let u=bt(i,t,n,s,c);u.rotation.order="YXZ",u.rotation.x=l,u.rotation.z=f;let d=112,m=[],x=[],g=[],p=[],y=new Ut,_=(M,b,E,D)=>{let F=m.length/3;return m.push(M,b,E),x.push(M+r*.5,b+o*.5),g.push(1+D),F},v=[],S=a*.49;for(let M=13;M>=1;M--)v.push(-S*Oe(M*nt/28));v.push(-.005,-.00355,-.0019,0,.0019,.00355,.005);for(let M=1;M<=13;M++)v.push(S*Oe(M*nt/28));let T=_(0,0,-S,-S),R;for(let M of v){let b=m.length/3,E=so(mf(0,1-(M/S)**2),.386),D=.00305*Math.exp(-((M/.0034)**2));for(let F=0;F<d;F++){let B=Gt*F/d,q=lt(B),z=Oe(B),J=5.4,U=so(Wi(q)**J+Wi(z)**J,-1/J),G=q*U,K=z*U,ie=r*.508*G,Z=o*.512*K,ce=Math.sign(G)*so(Wi(G),J-1)/r,P=Math.sign(K)*so(Wi(K),J-1)/o,k=1/Math.hypot(ce,P),O=(.0027*Oe(B*3+h*.79)+.0018*Oe(B*5+h))*E*E,Q=(Oe(8*B+h*.54)+.48*Oe(13*B+h*2))*Pn(.39,.86,E)*(1-Pn(.87,.991,E)),ee=M*(1+.038*Q);_(ie*E+ce*k*D,Z*E+P*k*D,ee+O,M)}for(let F=0;F<d;F++){let B=(F+1)%d;R===void 0?p.push(T,b+B,b+F):p.push(R+F,R+B,b+B,R+F,b+B,b+F)}R=b}let L=_(0,0,S,S);for(let M=0;M<d;M++)p.push(L,R+M,R+(M+1)%d);y.setIndex(p);for(let[M,b,E]of[["position",m,3],["uv",x,2],["sewn",g,1]])y.setAttribute(M,new ct(b,E));return y.computeVertexNormals(),ei(u,e,y,0,0,0),u}function Ss(i,e,t,n,s,r,o="sageBook",a=0,c=.041){let l=bt(i,e,t,n,a);ae(l,"paper",0,c*.52,0,s-.008,c-.007,r-.008,.004);for(let f of[.003,c-.003])ae(l,o,0,f,0,s,.005,r,.0024);ae(l,o,-s*.5+.004,c/2,0,.009,c,r,.003),ae(l,"goldEdge",0,c+.001,-r*.25,s*.54,.001,r*.019),ae(l,"piping",0,c+.001,0,s*.382,.001,r*.286);for(let f=0;f<3;f++)ae(l,o,0,c+.002,r*(f-1)*.049,s*(f===0?.288:.21),.001,.004);return l}function jl(i,e,t,n,s=6,r=44){let o=Xi(r),a=e;for(let c=0;c<s;c++){let l=.022+.026*o(),f=.129+o()*.111,h=["sageBook","bookBlue","paper","tobacco","piping","honey"][(c+r)%6],u=bt(i,a+l/2,t,n+.018*o());ae(u,h,0,f/2,0,l,f,.142,.004),ae(u,"paper",0,f,-.005,l*.7,.003,.119,.001);for(let d of[.19,.74,.81])ae(u,d===.74?"goldEdge":"paper",0,f*d,.071,l*.77,.003,.001);a+=l+.003}}function $l(i,e,t,n,s=0,r="china",o="coffee",a=1){let c=bt(i,e,t,n,s);return c.scale.setScalar(a),ni(c,r,0,0,0,[[.002,0],[.033,0],[.036,.005],[.044,.031],[.045,.075],[.044,.084],[.041,.084],[.041,.078],[.038,.012],[.002,.01]],24),tn(c,r,[[.041,.065,0],[.067,.067,0],[.078,.053,0],[.07,.028,0],[.043,.021,0]],.0062,13),it(c,o,0,.069,0,.04,.002,.04,32),In(c,"goldEdge",0,.084,0,.043,.0012,32),o==="coffee"&&tn(c,"enamel",[[.012,.07051,-.018],[.024,.07051,.006],[.006,.07051,.022],[-.011,.07051,.005],[-.005,.07051,-.009],[.008,.07051,-.002]],.0017,24,!1,4),c}function xc(i,e,t,n,s="china",r=.126){let o=bt(i,e,t,n);return o.scale.setScalar(r/.126),ni(o,s,0,0,0,[[.002,0],[.069,.002],[.085,.006],[.126,.022],[.126,.028],[.121,.029],[.085,.012],[.078,.009],[0,.009]],36),In(o,"goldEdge",0,.028,0,.121,.0014),o}function _c(i,e,t,n,s,r,o="printA",a="wood",c=0,l=.051){let f=bt(i,e,t,n,c);ae(f,"paper",0,0,0,s,r,.034,.005);for(let h of[-1,1])ae(f,a,h*(s/2-.011),0,.012,.024,r,.044,.004),ae(f,a,0,h*(r/2-.011),.012,s-.04,.023,.044,.004);return ro(f,o,0,0,.0181,s-2*l,r-2*l),f}function ur(i,e,t,n,s,r,o="trim",a=.025,c=.018){let l=bt(i,e,t,n);for(let f of[-1,1])ae(l,o,f*(s/2-a*.5),0,0,a,r,c,.0049),ae(l,o,0,f*(r/2-a*.5),0,s-a*1.9,a,c,.0049);return l}function Kl(i,e,t,n,s=.16,r="enamel",o=.05){it(i,r,e,t+s/2,n,o,s,o,24),it(i,"oak",e,t+s+.011,n,o+.003,.025,o,24),ae(i,"paper",e,t+s*.6,n+o*.972,o*1.44,s*.37,.006,.002);for(let a=0;a<2;a++)ae(i,"tobacco",e,t+s*(.63-.081*a),n+o*.972+.003,o*(a?.55:.88),.003,.001)}var dn=tt.ceiling,{abs:vc,max:Sx,min:qi}=Math,yn=[-1,1],bf=i=>[(i[0]+i[2])/2,(i[1]+i[3])/2],yf=(i,e)=>i.j>=0||e===(i.n?-1:1)*(i.a?-1:1);function wx(i,e){let t=new Lt,n=i.thickness,s=i.at-i.left,r=i.w,o=i.sill,a=i.head,c=(m,x,g,p,y,_=n,v=0)=>ae(t,m,x,g,v,p,y,_);function l(m,x,g,p){if(x-m<1e-6)return;let y=(m+x)*.5,_=x-m;if(c("plaster",y,(p+g)/2,_,p-g),p===dn||g===0){let v=c("cap",y,p+.002,_,.004,n+.002);v.userData.cut=[g,p]}if(!g)for(let v of yn)yf(i,v)&&(c("trim",y,tt.skirt*.5,_,tt.skirt,.016,v*(n/2+.008)),c("oak",y,.006,_,.012,.005,v*(n/2+.018)))}let f=i.j<0&&!i.a?-n*.5:0,h=i.len+(i.j<0&&!i.a?n*.5:0);i.j<0&&c("base",(f+h)/2,-.105,h-f,.21,n+.001);for(let[m,x]of i.parts){let g=m===i.left?f:m-i.left,p=x===i.right?h:x-i.left;if(l(g,p,0,dn),p-g>1.35)for(let y of yn){if(!yf(i,y))continue;let _=y===(i.n?-1:1)*(i.a?-1:1)?i.i:i.j;if(_<0)continue;let v=e.rooms[_][4],S=i.point(i.left),T=e.items.find(E=>E.i===_&&["bed","sofa","seat","desk"].includes(E.kind)&&ts[E.turn][i.b]===y*(i.a?-1:1)&&vc([E.a,E.b][i.b]-i.c)<E.d*.5+.22&&[E.a,E.b][i.a]-i.left>g+.5&&[E.a,E.b][i.a]-i.left<p-.5),R=v==="客厅";if(e.items.some(E=>E.i===_&&E.kind==="tv"&&vc([E.a,E.b][i.b]-i.c)<.49&&E.box[i.a]<p+i.left&&E.box[i.a+2]>g+i.left)||!T&&!(R&&p-g>1.66))continue;let L=T?[T.a,T.b][i.a]-S[i.a]:(g+p)/2,M=qi(2.73,qi(L-g,p-L)*2-.17);if(M<.8)continue;let b=bt(t,L,0,y*n*.5,y<0?nt:0);if(T?.kind==="bed"){let E=qi(M,T.w+1.07);ae(b,"wood",0,.592,.012,E,1.184,.024);for(let D=0;D<Math.floor(E/.048);D++)ae(b,"oak",-.5*E+.025+.048*D,.629,.024,.035,1.112,.014);if(ae(b,"glow",0,1.18,.029,E-.02,.007,.009),T.guest)_c(b,0,1.697,.024,.876,.549,"poster","oak",0,.027);else for(let D of yn)_c(b,D*.224,1.697,.024,.423,.62,D===1?"printA":"printB","wood",0,.026)}else ur(b,0,1.432,.009,M,1.641,"trim",.019,.016),(T||M>1.24)&&_c(b,0,1.59,.028,qi(M*.65,1.165),.749,T?.kind==="desk"?"printB":"poster","wood",0,.041)}}if(i.type==="墙")return t;if(l(s-r/2,s+r/2,a,dn),i.type==="门"&&!i.slider){for(let v of yn)c("oak",s+v*(r/2+.027),a/2,.054,a,n+.024),c("wood",s+v*(r/2+.002),a/2,.008,a,n+.026);c("oak",s,a+.031,r+.108,.062,n+.023),c("brass",s,.003,r,.006,.034);let m=s>i.len/2?-1:1,x=s+m*(r/2-.05),g=m>0?i.len-x:x,p=0;if(g>r+.045)for(let v of yn){let S=v===(i.n?-1:1)*(i.a?-1:1)?i.i:i.j,T=i.left+qi(x,x+m*r),R=T+r;if(!e.items.some(M=>M.i===S&&M.box[i.a]<R+.03&&M.box[i.a+2]>T-.03&&qi(vc(M.box[i.b]-i.c),vc(M.box[i.b+2]-i.c))<.245)){p=v;break}}let y=bt(t,x,0,p*(n*.5+.043),m<0?nt:0);p&&c("brass",s+m*.383,a+.073,r*2,.02,.023,p*(n/2+.038));let _=Math.max(1,Math.ceil(r/Math.max(g,.16)));for(let v=0;v<_;v++){let S=ae(y,"wood",r/(2*_),a/2,(v-(_-1)/2)*.092/_,r/_,a,Math.min(.043,.086/_));S.userData.datum="door"}if(p)for(let v of yn)ur(y,r*.5,1.48,v*.024,r-.168,.911,"oak",.018,.009),ur(y,r*.5,.486,v*.024,r-.168,.642,"oak",.018,.009);for(let v of yn){let S=ae(y,"brass",.024,tt.handle,v*(_>1?.049:.024),.026,.135,.008,.003);S.userData.datum="handle",ae(y,"iron",.024,tt.handle,v*(_>1?.054:.029),.014,.111,.002)}return t}o&&(l(s-r/2,s+r/2,0,o),c("marble",s,o-.014,r+.053,.028,n+.04));for(let m of yn)c("window",s+m*(r/2-.019),(o+a)/2,.038,a-o,.093);if(c("window",s,a-.023,r,.046,.105),i.slider){let m=(r-i.clearWidth)/2;for(let x of yn)c("wood",s+x*(r/2-m),a/2,.032,a,.085),c("brass",s+x*(r/2-m+.036),tt.handle,.021,.214,.112),m>.65&&c("window",s+x*(r-m)/2,a/2,.021,a,.072);c("wood",s,.009,r,.018,.153)}else{let m=Math.ceil(r/.987);for(let x=1;x<m;x++)c("window",s+r*(x/m-.5),(o+a)/2,.03,a-o,.049);c("window",s,a-.325,r,.028,.053)}let u=(i.n?-1:1)*(i.a?-1:1);if(["卧室","客厅","套房","书房"].includes(e.rooms[i.i][4])&&r>1.25){let m=qi(.31,r*.145),x=n/2-.023;c("trim",s,a+.041,r+.105,.086,.102,u*(n/2-.033)),c("brass",s,a-.014,r-.025,.017,.014,u*(n/2-.024));for(let g of yn){let p=o+.011;nn(t,"linen",32,22,(y,_)=>{let v=y*nt*9+.16*Oe(8*_+y*4),S=.83+.17*_+.03*Oe(_*6+g);return[s+g*(r*.5-.036-m*y*S),a-.015-_*(a-.015-p)+.011*lt(v)*_,u*(x+.019*Oe(v)+.006*lt(v*2)+.005*Oe(_*9+y))]},[m,a-p],g*u>0)}}if(r>=1.2&&!i.slider){c("oak",s,a-.056,r-.03,.046,.08,-u*.053);for(let m of yn)c("weaving",s+m*r*.317,a-.215,.005,.326,.005,-u*.061)}if(r>=1.2&&!i.slider)for(let m=0;m<(i.wide?5:4);m++){let x=c("oak",s,a-.11-.067*m,r-.079,.008,.064,-u*.063);x.rotation.x=u*.21}return t}function Tx(i,e){let t=wx(i,e),n=hr(t,cr),s=0;return t.traverse(r=>{if(!r.geometry)return;let o=r.geometry.attributes.position.count;if(r.userData.cut){let[a,c]=r.userData.cut;for(let l=0;l<o;l++)n.attributes.uv.setXY(s+l,a,c)}s+=o}),n}function Mf(i,e,t=[]){let n=new Lt,[s,r,o,a,c]=i,l=o-s,f=a-r;if(!e)ae(n,"base",0,-.119,0,l,.19,f),ae(n,c==="阳台"?"deck":["浴室","厨房"].includes(c)?"tile":"parquet",0,-.016,0,l,.032,f);else{let h=function(u,d){let m=d===0?l:f,g=u*((d===0?f:l)/2-.24),p=[[-m/2+.245,m/2-.245]];for(let{box:y}of t){let _=[s+l/2,r+f/2],v=g+_[1-d];if(y[1-d]>v||y[3-d]<v)continue;let S=y[d]-_[d]-.07,T=y[d+2]-_[d]+.07;p=p.flatMap(([R,L])=>[[R,qi(L,S)],[Sx(R,T),L]]).filter(([R,L])=>L-R>.012)}for(let[y,_]of p){let v=(y+_)*.5;ae(n,"glow",d?g:v,dn-.043,d?v:g,d?.008:_-y,.012,d?_-y:.008)}};ae(n,"plaster",0,dn+.04,0,l+.01,.08,f+.01);for(let u of yn)ae(n,"trim",0,dn-.044,u*(f/2-.148),l,.088,.176),ae(n,"trim",u*(l/2-.148),dn-.044,0,.176,.088,f-.486),h(u,0),h(u,1);for(let u of t){let d=bt(n,u.a-s-l/2,0,u.b-r-f/2,u.turn*nt/2);ae(d,"plaster",0,(u.h+dn)*.5,-.013,u.w+.014,dn-u.h,u.d+.05),ae(d,"trim",0,u.h+.015,.314,u.w+.018,.03,.024),ae(d,"glow",0,dn-.058,.343,u.w-.018,.009,.006)}c!=="过道"&&(it(n,"brass",0,dn-.026,0,.079,.052),it(n,"brass",0,dn-.144,0,.009,.233),ti(n,"shade",0,dn-.265,0,.221,.112,.221,32))}return hr(n,cr)}function Ex(i){let e=new Lt;ae(e,i.style===2?"felt":i.style===1?"rug":"floorCloth",0,.008,0,i.w,.016,i.d,.008);for(let t of yn)for(let n of[.059,.08])ae(e,"thread",0,.0164,t*(i.d/2-n),i.w-2*n,7e-4,.005),ae(e,"thread",t*(i.w/2-n),.0164,0,.005,7e-4,i.d-2*n);return hr(e,cr)}function yc(i){let e=[];for(let t of i.items){let n=(s,r,o,a)=>{let[c,l]=Wt(t,s,o);e.push([c,r,l,a,t.i])};t.kind==="night"&&n(-.055,.732,-.035,.117),t.kind==="sink"&&n(0,Sn.mirror,-.083,.144),t.kind==="lamp"&&n(0,1.41,0,.235),t.kind==="desk"&&n(t.w*.293,1.098,-.143,.071),t.kind==="kitchenette"&&t.upper&&n(0,1.451,.008,.119)}for(let[t,n]of i.rooms.entries())if(n[4]!=="阳台"){let[s,r]=bf(n);e.push([s,dn-.281,r,.63,t])}return e}function Sf(i){let e=[];for(let[t,n]of i.rooms.entries()){let[s,r]=bf(n);e.push({kind:"floor",key:"floor"+n,x:s,z:r,create:()=>Mf(n,!1)});let o=i.items.filter(a=>a.i===t&&a.kind==="wardrobe");n[4]!=="阳台"&&e.push({kind:"roof",key:"roof"+n+o.map(a=>[a.a,a.b,a.w,a.turn]),x:s,z:r,create:()=>Mf(n,!0,o)})}for(let t of i.rugs)e.push({kind:"rug",key:"rug"+[t.w,t.d,t.a,t.b,t.turn,t.style],x:t.a,z:t.b,turn:t.turn,create:()=>Ex(t)});for(let t of i.walls)if(t.type!=="通"){let[n,s]=t.point(t.left),r=i.items.filter(o=>(o.i===t.i||o.i===t.j)&&["bed","sofa","seat","desk"].includes(o.kind)).map(o=>[o.kind,o.turn,o.a,o.b,o.guest]);e.push({kind:"wall",key:"wall"+[t.a,t.c,t.n,t.left,t.right,t.type,t.at,t.w,t.sill,t.thickness,t.slider,...r],x:n,z:s,turn:t.a?-1:0,s:t,create:()=>Tx(t,i)})}for(let t of i.items)e.push({kind:"item",key:"item"+[t.kind,t.index,t.a,t.b,t.turn,t.left,t.upper,t.guest],x:t.a,z:t.b,turn:t.turn,t});return e}function Ax(i,e,t,n,s,r,o,a,c,l,f=6){let h=bt(i,e,t,n,s);h.rotation.order="YXZ",h.rotation.x=a,h.rotation.z=c;function u(d,m){let x=Math.pow(Math.max(0,Oe(nt*m)),.69),g=2*d-1;return[o*g*x*(1-.28*(m-.5)),r*(.19*Oe(m*nt)-.204*m*m)+o*(.24*Math.abs(g)+.087*Oe(4.3*m)*g)*x,r*m]}nn(h,l,f>=6?4:2,f,u,[o*2,r],!0),f>6&&tn(h,"vein",Array.from({length:6},(d,m)=>{let x=u(.5,m*.182);return x[1]+=.001,x}),.0017,9,!1,4)}function Mc(i,e,t,n,s=1,r="china"){let o=bt(i,e,t,n);return o.scale.setScalar(s),ni(o,r,0,0,0,[[.008,0],[.055,0],[.069,.012],[.081,.082],[.086,.135],[.079,.181],[.063,.212],[.04,.227],[.035,.252],[.037,.27],[.033,.272],[.029,.256],[.026,.228]],36),In(o,"brass",0,.269,0,.035,.0024),o}function bc(i,e,t,n,s=1,r=18,o="blush",a="china",c=10){let l=Mc(i,e,t,n,s,a),f=Xi(r);for(let h=0;h<c;h++){let u=h*2.391,d=f()*.147+.033,m=[Oe(u)*d,.472+f()*.237,d*lt(u)],x=[Oe(u)*.014,.232,lt(u)*.014];fn(l,"stem",x,m,.0033,.0019,5);for(let _=0;_<2;_++)Ax(l,m[0]*.42,.338+.057*_,m[2]*.445,u+1.74*_,.087+f()*.085,.029,-.526,f()-.5,_?"leaf":"sage",4);let g=bt(l,...m,u);g.rotation.order="YXZ",g.rotation.x=.22+f()*.92;let p=.028+f()*.026,y=h%3===1?"petal":h%4?o:"honey";for(let _=0;_<7;_++){let v=_/7*Gt,S=bt(g,0,0,0,v);nn(S,y,3,4,(T,R)=>[(2*T-1)*p*.47*Oe(R*nt*.884),p*(.36*R*R+.31*Math.pow((T-.5)*2,2)*R+.113*Oe(7*T)),R*p],[.04,.055],!0)}ti(g,"pollen",0,.006,0,p*.268,p*.191,p*.268,8)}}var{abs:oo,min:ii,max:ao,pow:Ql}=Math,sn=[-1,1];function mt(i,e="surface"){return i.userData.datum=e,i}function fr(i,e,t,n,s=.025){for(let r of sn)for(let o of sn){let a=r*(e/2-.054),c=o*(t/2-.052);it(i,"wood",a,n/2,c,s*.7,n,s,12),it(i,"brass",a,.014,c,s*.75,.028,s*.73,12)}}function Cx(i){return(e,t)=>{let n=e*2-1,s=n*(i*.5+.173),r=-.56+t*1.76+.012*lt(n*5+t*3),o=ao(0,oo(s)-i*.5+.144),a=ao(0,r-.854),c=u=>.125*(1-lt(ii(u/.125,nt/2)))+ao(0,u-.125*nt/2),l=Ql(oo(n),4),f=Oe(31*t+6*n+1.5*Oe(16*t))+Oe(18*t+17*n)*.63,h=.557+.016*lt(6*n)*Oe(4*t)+.0035*Oe(n*47+6*t)+f*(.006+.008*l)+.014*Oe(n*15+t*3)*Math.exp(-t*6)-Math.hypot(c(o),c(a));return[Math.sign(s)*(ii(oo(s),i*.5-.144)+.125*Oe(ii(o/.125,nt/2)))+.008*f*l,h,ii(r,.854)+.125*Oe(ii(a/.125,nt/2))+.007*Oe(17*n)*t]}}function Rx(i,e,t,n){fr(i,e-.1,t-.12,.145,.036),ae(i,"wood",0,.174,0,e-.066,.137,t-.08,.045),ae(i,"linen",0,.252,0,e,.147,t,.057),mt(ae(i,"pillow",0,n-.11,0,e,.22,t,.079)),mt(ae(i,"wood",0,.76,-.968,e,.58,.064,.03),"headboard");for(let o=0;o<6;o++){let a=e/6;ae(i,"felt",a*(o-2.5),.731,-.928,a-.002,.616,.115,.055)}let s=Cx(e);nn(i,"duvet",48,46,s,[e+.36,1.75],!0),nn(i,"pillow",52,8,(o,a)=>{let[c,l,f]=s(o,.071+.074*a+.009*Oe(9*o));return[c,l+.012+.012*Oe(a*nt),f]},[e+.36,.16],!0);let r=(o,a)=>{let[c,l,f]=s(o,.533+.246*a+.018*Oe(4*o)+.022*o);return[c+.008*Oe(o*39)*a,l+.027+.008*lt(13*a+o*6)+.003*Oe(69*o),f]};nn(i,"throw",46,18,r,[e+.36,.43],!0);for(let o of[.025,.053,.949,.978])tn(i,"velvet",Array.from({length:43},(a,c)=>r(c/42,o)),.003,46);for(let o of e>1.25?sn:[0]){let a=o*e*.234;wi(i,"pillow",a,.682,-.675,ii(.72,e*.44),.416,.22,.022*o,-.7,o*.055,o+6),wi(i,"cushion",a*.91,.669,-.477,ii(.556,e*.36),.318,.155,-.042*o,-.33,-o*.071,o+4)}wi(i,"velvet",.013,.645,-.329,.514,.17,.14,.035,-.2,.013,6)}function Px(i,e,t,n){fr(i,e,t,.143,.024),ae(i,"wood",0,.284,-.015,e-.014,.34,t-.042,.018);for(let r of[.201,.365]){ae(i,"oak",0,r,.171,e-.03,.155,.022,.006);for(let o=-11;o<=11;o++)ae(i,"fluted",o*.0174,r,.184,.008,.139,.005,.002);ae(i,"brass",0,r,.193,.072,.012,.013,.004)}mt(ae(i,"marble",0,n-.017,0,e,.034,t,.012));let s=bt(i,-.055,n,-.035);ni(s,"brass",0,0,0,[[0,0],[.098,0],[.098,.01],[.078,.02],[.047,.032],[.018,.063],[.013,.139],[.041,.151],[.055,.177],[0,.18]],28),mt(ti(s,"opal",0,Sn.tableLamp-.108,0,.108,.108,.108,24),"bulb"),Ss(i,.135,n,.053,.117,.194,"sageBook",-.043,.019),Ss(i,.129,n+.019,.056,.109,.178,"paper",.116,.016)}function Ix(i,e,t,n){fr(i,e,t,.29,.034),ae(i,"wood",0,.281,0,e-.04,.057,t-.04,.013),mt(ae(i,"cushion",0,n-.067,0,e,.134,t,.055))}function Dx(i,e,t,n){ae(i,"wood",0,.043,0,e-.045,.086,t-.07),ae(i,"cupboard",0,(n+.033)/2,-.019,e-.026,n-.117,t-.038,.007),mt(ae(i,"oak",0,n-.0205,0,e,.041,t-.008,.004));for(let r of sn)ae(i,"oak",r*(e/2-.006),n*.51,-.02,.012,n*.96,t-.046,.002);let s=Math.round(e/.45);for(let r=0;r<s;r++){let o=e*((r+.5)/s-.5);ae(i,"cupboard",o,(n+.054)/2,.271,e/s-.006,n-.161,.023,.005),ur(i,o,1.402,.286,e/s-.086,1.82,"cupboard",.014,.009),ae(i,"brass",o+(r%2?-.31:.31)*e/s,1.014,.293,.009,.278,.014,.003)}}function Lx(i,e,t,n){let s=e>2?3:2,r=(e-.36)/s;fr(i,e-.16,t-.14,.122,.037),ae(i,"linen",0,.197,-.008,e-.046,.201,t-.073,.071),mt(ae(i,"linen",0,.478,-t/2+.105,e-.086,.604,.21,.095),"back");for(let o of sn){ae(i,"linen",o*(e/2-.094),.379,0,.188,.522,t,.09);let a=Array.from({length:21},(c,l)=>[o*(e/2-.094)+.083*lt(l*nt/20),.528+.094*Oe(l*nt/20),t/2-.032]);tn(i,"piping",a,.003,20)}for(let o=0;o<s;o++){let a=(o-(s-1)/2)*r;mt(ae(i,"linen",a,n-.084,.063,r-.009,.168,t-.201,.078)),wi(i,"pillow",a,.564,-.19,r-.006,.361,.208,0,-.226,(o-1)*.024,o+2)}for(let o of sn)wi(i,o===1?"throw":"cushion",o*(e/2-.403),.566,.023,.35,.313,.185,-o*.32,-.34,o*.165,o+5);s===3&&wi(i,"accent",-.132,.518,-.004,.45,.219,.187,-.038,-.224,.064,7),nn(i,"throw",24,34,(o,a)=>{let c=a*.78,l=ao(0,c-(t/2-.099)),f=ii(l/.086,nt/2);return[-e/2+.222+o*.348+.008*Oe(a*8+o*14),n+.014-.086*(1-lt(f))-ao(0,l-.135)+.008*lt(24*o+a*4),ii(c,t/2-.099)+Oe(f)*.086+.012*Oe(o*18+a*4)]},[.35,.78],!0)}function Ux(i,e,t,n){it(i,"wood",0,.094,0,.277,.188,.284,36),In(i,"brass",0,.079,0,.277,.005),ae(i,"accent",0,.235,0,e,.204,t,.099),mt(ae(i,"accent",0,n-.064,.055,e-.179,.128,t-.11,.062));let s=(r,o)=>{let a=(r-.5)*3.84,c=Gt*o,l=.687+.115*lt(a),f=.327+.06*Math.sign(Oe(c))*Ql(oo(Oe(c)),.62);return[f*Oe(a),.23+(l-.23)*(.5+.5*Math.sign(lt(c))*Ql(oo(lt(c)),.45)),-f*lt(a)]};nn(i,"accent",48,22,s,[1.33,1.09],!0),tn(i,"tobacco",Array.from({length:48},(r,o)=>s(o/47,.079)),.004,52);for(let r of[0,1]){let[o,a,c]=s(r,0);ae(i,"accent",o*.982,(a+.223)/2,c,.121,a-.223,.126,.048)}wi(i,"felt",0,.534,-.091,.389,.26,.165,.012,-.31,.095,4)}function Nx(i,e,t,n){let s=e===t;for(let r of s?[0]:sn){let o=r*.3,a=s?.233:.128;it(i,"wood",o,.17,0,a,.34,a,36);for(let c=0;c<32;c++)it(i,"fluted",o+a*Oe(c*nt/16),.176,a*lt(c*nt/16),.011,.327,.011,7);In(i,"brass",o,.033,0,a+.007,.008)}mt(s?it(i,"marble",0,n-.023,0,e/2,.046,e/2,72):ae(i,"marble",0,n-.025,0,e,.05,t,.024)),Ss(i,-.166,n,.02,.193,.244,"bookBlue",-.164,.027),Ss(i,-.163,n+.027,.025,.165,.217,"paper",.031,.019),xc(i,.169,n,.097,"enamel",.09),$l(i,.166,n+.011,.084,-.32),bc(i,.12,n,-.116,.53,8,"petal","clay",6)}function Fx(i,e,t,n){fr(i,e,t,.168,.028),mt(ae(i,"oak",0,.299,0,e,.322,t,.014));for(let r=-1;r<=1;r++)ae(i,"wood",e*r/3,.292,.203,e/3-.014,.217,.013,.005);let s=Sn.screen[e<1.65?1:0];mt(ae(i,"iron",0,Sn.tvCenter,-.183,s,s*9/16,.049,.011),"tv"),ro(i,"photo",0,Sn.tvCenter,-.156,s-.021,s*9/16-.024),ae(i,"iron",0,Sn.tvCenter,-.193,.36,.139,.034),it(i,"bulb",0,Sn.tvCenter-s*9/32+.006,-.154,.002,.002).rotation.x=nt/2,Ss(i,-e*.336,n,.006,.219,.244,"paper",-.134),Mc(i,e*.354,n,0,.728,"enamel")}function Ox(i,e,t,n){for(let r of sn)for(let o of sn)fn(i,"wood",[r*(e/2-.065),.003,o*(t/2-.055)],[r*(e/2-.114),n-.041,o*(t/2-.103)],.027,.041,12);ae(i,"wood",0,n-.086,0,e-.16,.1,t-.16,.014),mt(ae(i,"oak",0,n-.025,0,e,.05,t,.024)),ae(i,"floorCloth",0,n+.003,0,e-.03,.005,.204,.002);let s=e>1;for(let r of sn)for(let o of s?[-.34,.34]:[0]){let a=r*(t/2-.18);it(i,"weaving",o,n+.003,a,.153,.004,.153,32),xc(i,o,n+.007,a,"china",.124),xc(i,o,n+.022,a,"enamel",.085),ae(i,"teaTowel",o,n+.051,a,.062,.011,.155,.005,.16*r),fn(i,"brass",[o+.14,n+.015,a-.095],[o+.14,n+.015,a+.089],.004)}bc(i,0,n+.006,0,.638,23,"blush","china",9),$l(i,e*.32,n+.006,0,0,"china","tea")}function Bx(i,e,t,n){for(let s of sn){for(let r of[-.17,.176])fn(i,"wood",[s*.177,.002,r],[s*.154,.409,r*.89],.014,.023,10);tn(i,"wood",[[s*.154,.28,-.145],[s*.148,.46,-.151],[s*.15,.806,-.179]],.015,14)}ae(i,"oak",0,.396,0,e,.043,t,.02),mt(ae(i,"cushion",0,n-.019,.022,e-.047,.038,t-.063,.017));for(let s of[.695,.815])tn(i,"oak",[[-.198,s,-.094],[-.148,s,-.177],[0,s,-.209],[.148,s,-.177],[.198,s,-.094]],.017,22);for(let s=-8;s<=8;s++){let r=s*.122;fn(i,"weaving",[.225*Oe(r),.697,-.204*lt(r)],[.225*Oe(r),.813,-.204*lt(r)],.005,.005,6)}}function kx(i,e,t,n,s){ae(i,"wood",0,.065,-.019,e-.086,.13,t-.083),ae(i,"oak",0,.458,-.017,e-.016,.765,t-.043,.008);let r=Math.round(e/.48),o=e/r;for(let c=0;c<r;c++){let l=o*(c-(r-1)/2);for(let[f,h]of[[.361,.5],[.724,.198]])ae(i,"cupboard",l,f,.268,o-.016,h,.025,.006),ae(i,"brass",l,f+h*.29,.289,o*.32,.014,.018,.003)}mt(ae(i,"marble",0,n-.023,0,e,.046,t,.008));let a=-e*.265;if(ae(i,"steel",a,n+.004,.026,.395,.009,.354,.004),ae(i,"iron",a,n+.009,.026,.352,.006,.317,.003),tn(i,"brass",[[a,n,-.19],[a,n+.267,-.19],[a,n+.302,-.126],[a,n+.278,.016],[a,n+.218,.028]],.012,18),e>1){ae(i,"coal",-a,n+.009,0,.48,.018,.428,.008);for(let c of sn)In(i,"steel",-a+.107*c,n+.02,.017*c,.094,.0027)}if(s.upper){mt(ae(i,"oak",0,Sn.upperBottom+.42,-.125,e,.84,Sn.upperDepth,.009),"upper");for(let c=0;c<r;c++){let l=o*(c-(r-1)/2);ae(i,"oak",l,1.907,.041,o-.011,.823,.017,.005),ae(i,"brass",l+o*.37,1.608,.048,.012,.126,.004,.002)}ae(i,"glow",0,1.48,.027,e-.042,.008,.018),ae(i,"backsplash",0,1.178,-.293,e,.593,.014)}if(e>1.45)for(let c of[-1,0,1])Kl(i,c*.115,n,-.183,.128+.023*c,"enamel",.045)}function zx(i,e,t,n){mt(ae(i,"enamel",0,n/2,-.04,e,n,t-.08,.044));for(let[s,r]of[[.322,.618],[1.224,1.15]])ae(i,"china",0,s,.27,e-.007,r,.096,.04),ae(i,"steel",-.183,s<1?.543:.735,.3275,.218,.021,.025,.008);ae(i,"steel",0,1.665,.318,.142,.018,.003);for(let s of sn){let r=bt(i,s*.127,1.274+s*.062,.32);r.rotation.z=s*.109,ae(r,"paper",0,0,0,.148,.179,.006),ro(r,s>0?"printB":"printA",0,.009,.004,.132,.129),ti(r,"brass",0,.086,.009,.017,.017,.007,10)}}function Vx(i,e,t,n){mt(ae(i,"china",0,n/2,-.015,e,n,t-.03,.02));for(let[s,r,o]of[["steel",.214,.274],["iron",.187,.281],["coal",.16,.288]])it(i,s,0,.386,o,r,.024,r,36).rotation.x=nt/2;ae(i,"enamel",0,.741,.274,e-.02,.137,.011),ae(i,"coal",.134,.734,.283,.194,.076,.011),it(i,"steel",-.107,.731,.286,.039,.023).rotation.x=nt/2}function Hx(i,e,t,n,s){s.fullTank?(ae(i,"china",0,.421,-.244,e,.758,.192,.048),ae(i,"enamel",0,.806,-.246,e,.035,.187,.015),it(i,"steel",0,.826,-.247,.029,.006)):(ae(i,"china",0,.218,-.225,e-.044,.436,.212,.057),ae(i,"china",0,.521,-.235,e,.305,.21,.051),ae(i,"enamel",0,.672,-.236,e,.029,.208,.014),it(i,"steel",0,.69,-.239,.028,.008));let r=bt(i,0,0,.093),o=(a,c)=>{let l=ni(r,a,0,0,0,c,36);return l.scale.z=.247/.19,l};o("china",[[0,0],[.118,0],[.124,.011],[.107,.14],[.12,.22],[.17,.28],[.181,.349],[.181,.373],[.146,.376],[.114,.253],[0,.221]]),mt(o("enamel",[[.174,.372],[.189,.383],[.19,.396],[.183,n],[.147,n],[.137,.402],[.138,.389],[.15,.378],[.174,.372]]))}function Gx(i,e,t,n){ae(i,"wood",0,.477,-.019,e-.022,.57,t-.044,.01);for(let a of sn)ae(i,"oak",a*e*.24,.477,.212,e*.47,.556,.022,.008),ae(i,"brass",a*.038,.594,.23,.019,.15,.021,.005);mt(ae(i,"marble",0,n-.029,0,e,.058,t,.014));let s=bt(i,0,n,.036);ni(s,"china",0,0,0,[[.012,0],[.118,0],[.16,.028],[.18,.115],[.173,.123],[.161,.111],[.14,.04],[.012,.022]],36),it(s,"steel",0,.025,0,.019,.005),tn(i,"brass",[[0,n,-.18],[0,n+.235,-.18],[0,n+.264,-.08],[0,n+.199,-.03]],.012,18),e>.56&&Kl(i,-e*.354,n,.075,.115,"enamel",.032),e>.72&&bc(i,.34,n,.024,.44,16,"petal","clay",5);let r=ii(.346,e*.454),o=Sn.mirror;In(i,"glow",0,o,-.213,r,.017,54).rotation.x=0,In(i,"brass",0,o,-.195,r-.013,.009,54).rotation.x=0,mt(it(i,"mirror",0,o,-.196,r-.021,.012,r-.021,64),"mirror").rotation.x=nt/2}function wf(i,e,t,n,s){let r=s.kind==="handshower",o=-t*.5+.046,a=r?0:-.048;if(!r){ae(i,"marble",0,.019,0,e,.038,t,.009),ae(i,"iron",0,.039,-.289,.27,.003,.035);let l=s.left?1:-1,f=l*(e/2-.018);for(let h of[-.428,.428])ae(i,"brass",f,n/2,h,.017,n,.018);for(let h of[.042,n-.009])mt(ae(i,"brass",f,h,0,.022,.018,t));ae(i,"brass",f-l*.024,1.053,.148,.024,.016,.299,.007),fn(i,"teaTowel",[f-l*.024,1.058,.045],[f-l*.024,1.058,.255],.017);for(let[h,u]of[[-1,.29],[1,.4]])nn(i,"teaTowel",18,12,(d,m)=>[f-l*(.024+h*(.016+.005*m*Oe(d*8.6+h)+.003*m*Oe(d*17))),1.062-u*m+.006*lt(d*5)*m,.045+.21*d+.006*Oe(m*2.6+h)],[.21,u])}mt(it(i,"steel",a,(n+.53)/2,o,.013,n-.53));let c=r?.014:.296;fn(i,"brass",[a,n-.019,o],[a,n-.019,o+c],.012),it(i,"brass",a,n-.044,o+c,r?.036:.124,.021),it(i,"iron",a,n-.058,o+c,r?.032:.114,.008),fn(i,"brass",[a-.091,1.057,o],[a+.091,1.057,o],.023),tn(i,"steel",[[a-.067,1.05,o],[a-.072,.84,o+.012],[a-.058,.65,o+.023],[a-.02,.556,o+.028],[a+.026,.572,o+.028],[a+.06,.69,o+.025],[a+.071,.93,o+.021],[a+.068,1.37,o+.017]],.0062,52,!1,9),ae(i,"brass",a+.068,1.479,o+.017,.031,.235,.032,.009)}function Wx(i,e,t,n){ae(i,"oak",0,.18,0,e,.36,t,.009);let s=Math.round(e/.6);for(let r=0;r<s;r++){let o=e*((r+.5)/s-.5);ae(i,"wood",o,.185,t/2-.005,e/s-.017,.262,.009),ae(i,"brass",o,.206,t/2-.003,.121,.012,.006)}for(let r=-1;r<=1;r++)mt(ae(i,"linen",r*e/3,.39,0,e/3-.012,.12,t,.05)),wi(i,r===0?"cushion":"throw",r*e*.322,.634,-.144,.484,.387,.193,r*.12,-.253,r*.139,r+2)}function Xx(i,e,t,n){fr(i,e,t,n-.042,.031),mt(ae(i,"oak",0,n-.022,0,e,.044,t,.011)),ae(i,"cupboard",e*.255,n-.108,0,e*.381,.123,t-.07,.012),Ss(i,.041,n,.074,.219,.273,"paper",-.076,.013),jl(i,-e/2+.079,n,-.172,4),it(i,"brass",e*.293,n+.013,-.143,.08,.026),it(i,"brass",e*.293,n+.162,-.143,.009,.324),it(i,"shade",e*.293,n+.34,-.143,.095,.154,.058,22)}function qx(i,e,t,n){for(let s=0;s<=4;s++)mt(ae(i,"oak",0,.065+(n-.095)*s/4,0,e-.076,.06,t,.007));for(let s of sn)ae(i,"wood",s*(e*.5-.019),n/2,0,.038,n,t);for(let s of[1,2,3])jl(i,-.482,.095+(n-.095)*s/4,-.038,9,s+5);Mc(i,.291,.095+(n-.095)*3/4,.029,.713,"enamel")}function Yx(i,e,t,n){it(i,"wood",0,.029,0,.187,.058,.198,36),it(i,"brass",0,.682,0,.018,1.346,.012,16),ti(i,"opal",0,1.396,0,.079),mt(it(i,"shade",0,n-.145,0,e/2,.29,.169,40)),In(i,"brass",0,1.291,0,.239,.001)}function Zx(i){ni(i,"limestone",0,0,0,[[0,0],[.141,0],[.149,.014],[.173,.312],[.168,.326],[.151,.326],[.148,.295],[0,.295]],32),it(i,"earth",0,.295,0,.148,.015);for(let e=0;e<19;e++){let t=e*2.4,n=.388+.032*e,s=.15+.043*lt(e*7),r=bt(i,0,0,0,t);fn(r,"bark",[0,.285,0],[s*.47,n,0],.006,.002,6),nn(r,e%3?"leaf":"sage",9,4,(o,a)=>[s*.47+o*.157,n+.088*Oe(o*2.5)+.021*a-.018*Oe(nt*a),.082*(a-.5)*Oe(nt*o)],[.175,.09])}fn(i,"stem",[0,.31,0],[0,1.108,0],.013,.006,8),mt(ti(i,"leaf",0,1.104,0,.011,.076,.009,12))}var Jx={bed:Rx,night:Px,bench:Ix,wardrobe:Dx,sofa:Lx,chair:Ux,tea:Nx,tv:Fx,dine:Ox,diningChair:Bx,kitchenette:kx,fridge:zx,washer:Vx,wc:Hx,sink:Gx,shower:wf,handshower:wf,seat:Wx,desk:Xx,shelf:qx,lamp:Yx,plant:Zx};function jx(i){let e=new Lt,[t,n,s]=oi[i.kind][i.index];return Jx[i.kind](e,t,n,s,i),e}function Tf(){let i=new Map;return e=>{let t=[e.kind,e.index,e.upper,e.left].join("/");return i.has(t)||i.set(t,hr(jx(e),cr)),i.get(t)}}function Ef(i,e){let t=i.extensions.has("EXT_color_buffer_float"),n=new Zt(1,1,{type:t?Kn:ln,minFilter:Rt,magFilter:Rt,depthTexture:new yi(1,1,En)}),s=new Zt(1,1,{minFilter:Rt,magFilter:Rt,depthBuffer:!1}),r=new hs,o=new Hi(-1,1,1,-1,.01,2);o.position.z=1;let a=new Ne,c=new at,l=new at,f=new Pt({depthTest:!1,depthWrite:!1,uniforms:{image:{value:n.texture},depth:{value:n.depthTexture},pixel:{value:a},inv:{value:l},proj:{value:c},aa:e.aa,inside:e.indoors,exposure:e.exposure,noise:e.filmGrain},vertexShader:`
  varying vec2 tc;
  void main(){ tc=uv;gl_Position=vec4(position.xy,0.,1.); }
 `,fragmentShader:`
  varying vec2 tc;
  uniform sampler2D image,depth;
  uniform vec2 pixel;
  uniform mat4 inv,proj;
  uniform float aa,inside,exposure,noise;
  vec3 positionAt(vec2 uv){
   float d=texture2D(depth,uv).x;
   vec4 p=inv*vec4(uv*2.-1.,d*2.-1.,1.);
   return p.xyz/p.w;
  }
  vec3 mapACES(vec3 c){
   vec3 x=max(vec3(0.),c);
   return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
  }
  float visibility(vec3 p){
   vec2 delta=1./pixel;
   vec3 a=positionAt(tc+vec2(delta.x,0.))-p,b=p-positionAt(tc-vec2(delta.x,0.));
   vec3 c=positionAt(tc+vec2(0.,delta.y))-p,d=p-positionAt(tc-vec2(0.,delta.y));
   vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   vec2 metre=.5*vec2(proj[0][0],proj[1][1])/max(.012,-p.z);
   float grazing=clamp(.18+dot(n,normalize(-p))*1.74,.16,1.);
   float sum=0.;
   // Two sets of paired opposing horizon samples, at 2–10 cm and 10–43 cm.
   float phase=.785398*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   float spacing=.84+.31*fract(dot(gl_FragCoord.xy,vec2(.7549,.56984)));
   vec2 dir=vec2(cos(phase),sin(phase));
   for(int i=0;i<8;i++){
    float occ=0.;
    for(int j=0;j<3;j++){
     float r=spacing*(j==0?.022:j==1?.074:.213);
     vec2 uv=tc+dir*max(metre*r,delta*1.52);
     vec3 v=positionAt(uv)-p;
     float dist=length(v),limit=r*2.71;
     float cosine=max(0.,(dot(n,v)-.0021-.0024*dist)/max(.0004,dist)-.033);
     float h=cosine*(1.-smoothstep(r*.73,limit,dist));
     occ=max(occ,h*(j==2?.492:1.));
    }
    sum+=occ;
    dir=mat2(.707107,-.707107,.707107,.707107)*dir;
   }
   return max(.4,1.-.14*sum*grazing);
  }
  void main(){
   vec3 v=texture2D(image,tc).rgb;
   vec3 p=positionAt(tc);
   float ao=1.;
   if(-p.z<160.)ao=visibility(p);
   vec3 c=mapACES(v*exposure*mix(vec3(1.),vec3(ao),vec3(.92,1.,1.02)));
   if(-p.z>160.)c=mapACES(v*.941+.036);
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
   c+=grain*noise*.006;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }
 `}),h=new At(new Qt(2,2),f);r.add(h);let u=new Pt({depthTest:!1,depthWrite:!1,uniforms:{image:{value:s.texture},pixel:{value:a}},vertexShader:f.vertexShader,fragmentShader:`
   varying vec2 tc;
   uniform sampler2D image;
   uniform vec2 pixel;
   float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
   void main(){
    vec2 d=1./pixel;
    vec3 m=texture2D(image,tc).rgb;
    vec3 a=texture2D(image,tc+vec2(d.x,0.)).rgb;
    vec3 b=texture2D(image,tc-vec2(d.x,0.)).rgb;
    vec3 c=texture2D(image,tc+vec2(0.,d.y)).rgb;
    vec3 e=texture2D(image,tc-vec2(0.,d.y)).rgb;
    float range=max(max(lum(a),lum(b)),max(lum(c),lum(e)))-min(min(lum(a),lum(b)),min(lum(c),lum(e)));
    float edge=abs(lum(m)-.25*(lum(a)+lum(b)+lum(c)+lum(e)));
    float f=smoothstep(.043,.229,max(range*.65,edge));
    vec3 value=mix(m,.25*(a+b+c+e),f*.416);
    gl_FragColor=vec4(value,1.);
    #include <colorspace_fragment>
   }`});return(d,m)=>{i.getDrawingBufferSize(a);let x=!!e.aa.value;x&&a.x*a.y<=52e4&&a.multiplyScalar(2);let g=x&&a.x*a.y<84e5?4:0;n.samples!==g&&(n.samples=g,n.dispose()),(n.width!==a.x||n.height!==a.y)&&n.setSize(a.x,a.y),c.copy(m.projectionMatrix),l.copy(m.projectionMatrixInverse),i.setRenderTarget(n),i.render(d,m),h.material=f,x&&((s.width!==a.x||s.height!==a.y)&&s.setSize(a.x,a.y),i.setRenderTarget(s),i.render(r,o),h.material=u),i.setRenderTarget(null),i.render(r,o)}}var si=[-.77,.675,-1];function eh(i,e=!1){let[t,n,s,r]=i,o=s-t,a=r-n,c=e?Math.max(.31,o/53,a/53):.235,l=Math.ceil(o/c),f=Math.ceil(a/c),h=e?7:10;return{x:t,z:n,w:o,d:a,nx:l,nz:f,ny:h,sx:o/l,sz:a/f,sy:tt.ceiling/h}}var Ti=(...i)=>new V(...i),$x=Ti(0,1,0),co=`
 vec2 panoramaUV(vec3 d){
  vec2 azimuth=normalize(d.xz+vec2(1.e-8));
  float a=acos(clamp(dot(azimuth,normalize(vec2(.736,.677))),-.999999,.999999));
  return vec2(.028+.944*a/3.141593,.504+.444*asin(clamp(d.y,-.9999,.9999)));
 }
`;function Af(i,e){let t=new Hi,n=new Qs({side:en}),s=Math.min(i.capabilities.maxTextureSize,innerWidth<700?2048:3072),r=new Zt(s,s);r.depthTexture=new yi(s,s,En),r.depthTexture.minFilter=r.depthTexture.magFilter=Rt,r.depthTexture.compareFunction=to,e.sunDir.value.set(...si).normalize(),e.depthSun.value=r.depthTexture;function o(y,_){let[v,S,T,R]=_.bounds,L=Math.hypot(T-v,R-S)*.54+1,M=Ti((v+T)/2,1.22,(S+R)/2);Object.assign(t,{left:-L,right:L,bottom:-L,top:L,near:.05,far:L*4}),t.position.copy(M).addScaledVector(e.sunDir.value,L*2),t.lookAt(M),t.updateProjectionMatrix(),t.updateMatrixWorld(),e.sunMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),y.overrideMaterial=n,i.setRenderTarget(r),i.render(y,t),i.setRenderTarget(null),y.overrideMaterial=null}let a=i.extensions.has("EXT_color_buffer_float"),c=()=>new Zt(2,2,{type:a?Kn:ln,minFilter:$n,magFilter:Rt,generateMipmaps:!0}),l=c(),f=c(),h=new Bt;f.samples=Math.min(4,i.capabilities.maxSamples);let u=Ti(),d=Ti(),m=Ti(),x=Ti();function g(y,_,v,S,T,R,L,M=!1){let b=_.aspect,E=Math.floor(L*Math.min(1,b)),D=Math.floor(L/Math.max(1,b));if((E!==v.width||D!==v.height)&&v.setSize(E,D),h.copy(_),h.position.sub(T).reflect(R).add(T),h.up.set(0,1,0).applyQuaternion(_.quaternion).reflect(R),_.getWorldDirection(u).reflect(R),h.lookAt(d.copy(h.position).add(u)),h.updateMatrixWorld(),M){let F=T.clone().project(h),B=h.projectionMatrix.elements,q=Math.max(.2,h.position.distanceTo(T)-.36),z=Math.max(1,Math.min(7,q/(Math.max(B[0],B[5])*.61)));B[0]*=z,B[5]*=z,B[8]=(B[8]+F.x)*z,B[9]=(B[9]+F.y)*z,h.projectionMatrixInverse.copy(h.projectionMatrix).invert()}S.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),e.clipPlane.value.set(R.x,R.y,R.z,-R.dot(T)-.002),i.setRenderTarget(v),i.render(y,h),i.setRenderTarget(null)}function p(y,_,v){let S=e.indoors.value&&e.reflections.value;if(e.showMirror.value=0,!S)return;e.specMap.value=null,e.mirrorMap.value=null,e.planePass.value=1;let T=Math.min(832,Math.max(360,Math.round(Math.max(i.domElement.width,i.domElement.height)*.373)));g(y,_,l,e.floorMatrix.value,x,$x,T);let R=1/0,L,M=new fs().setFromProjectionMatrix(new at().multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));for(let b of v.items)if(b.kind==="sink"){let[E,D]=Wt(b,0,-.188),F=Ti(E,1.45,D),B=F.distanceTo(_.position);if(B>5||B>=R||!M.intersectsSphere(new _i(F,.37)))continue;let[q,z]=ts[b.turn];if((_.position.x-E)*q+(_.position.z-D)*z<=0)continue;R=B,L=F,m.set(q,0,z)}if(L)g(y,_,f,e.mirrorMatrix.value,L,m,Math.round(Math.min(1220,Math.max(720,T*1.5))),!0),e.showMirror.value=1;else{let b=null,E=.06;for(let D of v.walls){if(D.type!=="窗")continue;let[F,B]=D.point(D.at),q=Ti(F,(D.sill+D.head)*.5,B),z=D.n?-1:1,J=Ti(D.a?z:0,0,D.a?0:z),U=q.clone().sub(_.position);if(U.dot(J)>-.05||!M.intersectsSphere(new _i(q,D.w*.57+.61)))continue;let G=U.length(),K=U.normalize().dot(e.gaze.value),ie=Math.max(0,K)*D.w*Math.max(.01,-J.dot(e.gaze.value))/(1+G*G);ie>E&&(E=ie,b=q,m.copy(J))}b&&(g(y,_,f,e.mirrorMatrix.value,b,m,Math.max(304,Math.round(T*.69))),e.windowPlane.value.set(m.x,m.y,m.z,-m.dot(b)),e.showMirror.value=-1)}e.specMap.value=l.texture,e.mirrorMap.value=f.texture,e.clipPlane.value.set(0,0,0,1),e.planePass.value=0}return{sunlight:o,reflect:p}}function Cf(i){let e=new Pt({uniforms:i,vertexShader:"varying vec3 P; void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:`
   ${co}
   varying vec3 P;
   uniform vec4 bounds;
   uniform vec3 styles;
   uniform sampler2D foliage,limeMap,dayMap,nightMap;
   uniform float panorama;
   uniform vec4 pad[24];
   uniform int rooms;
   float signedBox(vec2 p,vec4 b){
    vec2 q=abs(p-(b.xy+b.zw)*.5)-(b.zw-b.xy)*.5;
    return min(max(q.x,q.y),0.)+length(max(q,0.));
   }
   void main(){
    vec2 q=P.xz;
    float n=styles.z;
    float nearEdge=100.,shade=0.;
    for(int i=0;i<24;i++){
     if(i>=rooms)break;
     vec4 r=pad[i];
     nearEdge=min(nearEdge,signedBox(q,r));
     // The house blocks the same sun that enters its rooms: one shadow, tight
     // at the plinth and softer with distance.
     for(int k=0;k<7;k++){
      float t=(float(k)+.5)/7.;
      shade=max(shade,(1.-t*.42)*(1.-smoothstep(-.04-.34*t,.05+.62*t,signedBox(q-vec2(1.52,1.97)*t,r))));
     }
    }
    float baseAO=exp(-max(0.,nearEdge)*9.);
    float penumbra=shade*smoothstep(-.02,.05,nearEdge);
    float leaf=textureLod(foliage,q*.031+.22,4.7).r;
    // Broad, defocused window light across the plaster table.
    float pane=dot(q,vec2(.79,-.61)),rail=dot(q,vec2(.61,.79));
    float light=.785+.062*smoothstep(-.35,.35,sin(pane*.86+.4))*smoothstep(-.5,.4,sin(rail*.47))+.05*(leaf-.67);
    vec3 base=mix(vec3(.80,.715,.572),vec3(.113,.108,.145),n);
    vec3 color=base*(light-.31*penumbra-.2*baseAO+.078*(texture2D(limeMap,q*.16).r-.5));
    if(panorama>0.){
     vec3 ray=normalize(P-cameraPosition);
     vec2 uv=panoramaUV(ray);
     vec3 garden=mix(texture2D(dayMap,uv).rgb,texture2D(nightMap,uv).rgb,n);
     color=mix(color,.823*garden+.031,panorama);
    }
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`}),t=new At(new Qt(400,400),e);return t.rotation.x=-Math.PI/2,t.position.y=-.218,t}function th(i,e=!1){return new Pt({uniforms:{...i,windowPane:{value:+e}},side:en,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 P,N; void main(){P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:`
   varying vec3 P,N;
   ${co}
   uniform float reflections,planePass,windowPane,showMirror;
   uniform sampler2D skyMap,mirrorMap;
   uniform vec4 windowPlane;
   uniform mat4 mirrorMatrix;
   void main(){
    if(planePass>.5)discard;
    vec3 v=normalize(cameraPosition-P),n=normalize(N);
    vec3 d=reflect(-v,n);
    vec2 uv=panoramaUV(d);
    float edge=pow(1.-abs(dot(n,v)),5.);
    vec3 light=textureLod(skyMap,uv,1.7).rgb;
    if(windowPane>.5){
     float reflectance=.043+.385*edge;
     if(showMirror<-.5&&abs(dot(windowPlane,vec4(P,1.)))<.015){
      vec4 pr=mirrorMatrix*vec4(P,1.);
      vec2 xy=pr.xy/pr.w*.5+.5;
      light=textureLod(mirrorMap,clamp(xy,0.,1.),.68).rgb;
      reflectance+=.064;
     }
     gl_FragColor=vec4(light*.78+vec3(.022,.034,.031),reflectance*reflections);
    }else gl_FragColor=vec4(mix(vec3(.108,.164,.157),light,.34*reflections),.132+edge*.622*reflections);
    #include <colorspace_fragment>
   }`})}function Rf(i){let e=new At(new ps(140,44,22),new Pt({side:Ht,depthWrite:!1,uniforms:{day:i.dayMap,night:i.nightMap,styles:i.styles},vertexShader:`
   varying vec3 direction;
   void main(){
    direction=position;
    gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
   }`,fragmentShader:`
   ${co}
   uniform sampler2D day,night;
   uniform vec3 styles;
   varying vec3 direction;
   void main(){
    vec3 d=normalize(direction);
    vec2 uv=panoramaUV(d);
    vec3 c=mix(texture2D(day,uv).rgb,texture2D(night,uv).rgb,styles.z);
    gl_FragColor=vec4(c,1.);
   }`}));return e.frustumCulled=!1,e.renderOrder=50,e}var{min:Dn,max:xt,floor:Ji,ceil:ws,sqrt:Kx,round:Zi,abs:Pf}=Math,Yi=i=>Dn(255,Zi(255*Kx(xt(0,i))));function If(i,e,t=[]){let n=eh(e),{nx:s,nz:r,ny:o}=n,a=s*r*o;if(i.width!==s*13||i.height!==r*o)throw Error("光照和户型的尺寸未对齐");let c=document.createElement("canvas");c.width=i.width,c.height=i.height;let l=c.getContext("2d");l.drawImage(i,0,0);let f=l.getImageData(0,0,c.width,c.height).data,h=new Uint8Array(4*a*12);for(let u=0;u<12;u++)for(let d=0;d<o*r;d++)for(let m=0;m<s;m++){let x=(u*a+d*s+m)*4,g=(d*13*s+u*s+m)*4,p=(d*13*s+12*s+m)*4;h[x]=f[g],h[x+1]=f[g+1],h[x+2]=f[g+2],h[x+3]=f[p+(u<6?1:0)]}return Qx(h,n,t),e_(h,n,t),{spec:n,data:h,faces:6}}function Qx(i,{x:e,z:t,nx:n,nz:s,ny:r,sx:o,sz:a},c){let l=n*s,f=l*r,h=new Float32Array(f),u=new Int8Array(l).fill(-1);for(let d=0;d<s;d++)for(let m=0;m<n;m++){let x=e+(m+.5)*o,g=t+(d+.5)*a;u[m+d*n]=c.findIndex(p=>p[0]<=x&&x<=p[2]&&p[1]<=g&&g<=p[3])}for(let d=0;d<f;d++){let m=0;for(let g=6;g<12;g++)m+=(i[(g*f+d)*4+1]/255)**2;let x=xt(0,Dn(1,(m/6-.26)/.24));h[d]=x*x*(3-2*x)}for(let d=0;d<3;d++){let m=[];for(let g=l;g<f;g++){let p=h[g],y=g%l;if(p>.98||u[y]<0)continue;let _=[];for(let[v,S]of[[1,y%n<n-1],[-1,y%n>0],[n,y<l-n],[-n,y>=n]])S&&u[y+v]===u[y]&&h[g+v]>.05&&_.push(g+v);g<f-l&&h[g+l]>.05&&_.push(g+l),_.length&&m.push([g,p,_])}let x=m.map(([g,p,y])=>{let _=y.reduce((S,T)=>S+h[T],0),v=new Uint8Array(48);for(let S=0;S<12;S++)for(let T=0;T<4;T++){let R=0;for(let L of y)R+=h[L]*i[(S*f+L)*4+T];v[S*4+T]=Zi(p*i[(S*f+g)*4+T]+(1-p)*R/_)}return[g,v,xt(p,.9*Dn(1,_/y.length))]});for(let[g,p,y]of x){for(let _=0;_<12;_++)for(let v=0;v<4;v++)i[(_*f+g)*4+v]=p[_*4+v];h[g]=y}}}function e_(i,{x:e,z:t,nx:n,nz:s,ny:r,sx:o,sz:a},c){let l=n*s,f=l*r,h=new Int8Array(l);for(let m=0;m<s;m++)for(let x=0;x<n;x++){let g=e+(x+.5)*o,p=t+(m+.5)*a;h[x+m*n]=c.findIndex(y=>y[0]<=g&&g<=y[2]&&y[1]<=p&&p<=y[3])}let u=new Float32Array(f),d=new Float32Array(f);for(let m=6;m<12;m++){for(let x=0;x<f;x++)u[x]=(i[(m*f+x)*4+2]/255)**2;for(let x=0;x<2;x++)for(let g of[1,n,l]){for(let p=0;p<f;p++){let y=p%l,_=v=>g===l?p+v>=0&&p+v<f:y+v>=0&&y+v<l&&h[y+v]===h[y]&&(g>1||Math.floor(y/n)===Math.floor((y+v)/n));d[p]=.5*u[p]+.25*u[_(g)?p+g:p]+.25*u[_(-g)?p-g:p]}u.set(d)}for(let x=0;x<f;x++)i[(m*f+x)*4+2]=Yi(u[x])}}function Df(i){let e=eh(i.bounds,!0),{x:t,z:n,nx:s,nz:r,ny:o,sx:a,sz:c,sy:l}=e,f=s*r,h=f*o,u=[1,-1,s,-s,f,-f],d=new Uint8Array(h),m=new Float32Array(h),x=new Float32Array(f),g=new Float32Array(h),p=new Float32Array(h),y=new Float32Array(h),_=new Uint8Array(h*8),v=new Float32Array(h),S=M=>xt(0,Dn(s-1,Ji((M-t)/a))),T=M=>xt(0,Dn(r-1,Ji((M-n)/c))),R=M=>xt(0,Dn(o-1,Ji(M/l)));for(let M=0;M<r;M++)for(let b=0;b<s;b++){let E=t+a*(.5+b),D=n+c*(.5+M),F;for(let J of i.rooms)if(J[0]<=E&&E<J[2]&&J[1]<=D&&D<J[3]){F=J;break}let B=M*s+b,q=!F,z=(b===s-1?1:0)|(b===0?2:0)|(M===r-1?4:0)|(M===0?8:0);x[B]=F&&["厨房","浴室"].includes(F[4])?.45:1;for(let J=0;J<o;J++){let U=B+f*J;d[U]=q?63:z|(J===0?32:0)|(J===o-1?16:0),F?.[4]==="阳台"&&(g[U]=.66)}}for(let M of i.walls){if(M.type==="通")continue;let b=M.n?-1:1,E=M.a?c:a,D=M.a?n:t,F=M.a?r:s,B=M.a?1:s,q=M.a?s:1,z=M.a?0:2,J=Zi((M.c-(M.a?t:n))/(M.a?a:c));for(let U=xt(0,ws((M.left-D)/E-.5));U<F;U++){let G=D+E*(U+.5);if(G>=M.right)break;let K=Pf(G-M.at)<M.w*.5,ie=J-(b<0?1:0);for(let Z=0;Z<o;Z++){let ce=(Z+.5)*l,P=q*U+Z*f,k=K&&ce<M.head&&ce>M.sill;if(!(k&&M.type==="门"&&Pf(G-M.at)<M.clearWidth*.5)&&(J>0&&(d[P+(J-1)*B]|=1<<z),J<(M.a?s:r)&&(d[P+J*B]|=2<<z),k&&(M.type==="窗"||M.slider))){let I=P+ie*B;g[I]=xt(g[I],.39+.095*ce),M.j<0&&si[M.a?0:2]*b<0&&(y[I]=1)}}}}for(let M of i.items){let[b,E,D,F]=M.box,B=M.kind==="sofa"?.69:M.kind==="bed"?.58:M.h;if(!["shower","handshower","lamp","plant"].includes(M.kind))for(let q=T(E+.04);q<=T(F-.04);q++)for(let z=S(b+.04);z<=S(D-.04);z++)for(let J=0;J<o&&(J+.5)*l<B;J++)m[z+s*q+f*J]=M.kind==="dine"||M.kind==="desk"?.19:.72}for(let[M,b,E,D]of yc(i)){let F=S(M)+T(E)*s+R(b)*f;p[F]+=D*3.8}for(let M=o-1;M>=0;M--)for(let b=0;b<r;b++)for(let E=0;E<s;E++){let D=E+b*s+M*f,F=d[D];if(F===63)continue;let B=(F&2?0:y[D-1]*.316)+(F&8?0:y[D-s]*.408)+(F&16?0:y[D+f]*.276);y[D]=xt(y[D],B*(1-m[D]))}let L=[new Float32Array(h),new Float32Array(h)];for(let M=0;M<3;M++)for(let b=0;b<2;b++){let E=b?-1:1;for(let D=b?h-1:0;D>=0&&D<h;D+=E){let F=d[D];if(F===63)continue;let B=0,q=0,z=0,J=0;for(let G=0;G<6;G++){if(F&1<<G)continue;let K=D+u[G],ie=g[K];B+=ie,z++,J=xt(J,ie),q+=p[K]}let U=1-.71*m[D];g[D]=xt(g[D],(.575*J+.231*B/xt(1,z))*U),p[D]=xt(p[D],q*U/5.13)}}for(let M=0;M<h;M++){let b=M<f;v[M]=(.31*g[M]+.023*p[M]+(b?.382:.083)*y[M])*(b?x[M]:1)}for(let M=0;M<8;M++){let b=M===0?v:L[M-1&1],E=L[M&1];for(let D=0;D<h;D++){let F=d[D];if(F===63)continue;let B=0;for(let q=0;q<6;q++)B+=F&1<<q?b[D]*.66:b[D+u[q]];E[D]=v[D]+B*(1-m[D]*.51)*.134}}for(let M=0;M<h;M++){if(d[M]===63)continue;let b=M*4,E=b+h*4,D=Ji(M/f),F=x[M%f]*(1-D/(2*o)),B=L[1][M];_[b]=Yi(B*.55),_[b+1]=Yi(B*(.524-.117*F)),_[b+2]=Yi(B*(.51-.215*F)),_[b+3]=255,_[E]=Yi(g[M]),_[E+1]=Yi(1-.56*m[M]),_[E+2]=Yi(p[M]/4),_[E+3]=Yi(y[M])}return{spec:e,data:_,faces:1}}function Lf(i){let[e,t,n,s]=i.bounds,r=Dn(33,496/xt(n-e,s-t)),o=ws((n-e)*r),a=ws((s-t)*r),c=new Uint8Array(4*o*a);function l(h,u,d=1){let[m,x,g,p]=h,y=u===2?.138:u===0?.42:.62,_=xt(0,Ji((m-e-y)*r)),v=Dn(o,ws((g-e+y)*r)),S=xt(0,Ji((x-t-y)*r)),T=Dn(a,ws((p-t+y)*r));for(let R=S;R<T;R++)for(let L=_;L<v;L++){let M=(L+o*R)*4,b=e+(L+.5)/r,E=t+(R+.5)/r,D=xt(m-b,b-g,0),F=xt(x-E,E-p,0),B=D*D+F*F;if(u===2){c[M+1]=xt(c[M+1],Zi(255/(1+398*B)));continue}u===0?c[M]=xt(c[M],Zi(255/(1+109*B))):(c[M+1]=xt(c[M+1],Zi(255*d/(1+224*B))),c[M+2]=xt(c[M+2],Zi(255*d/(1+18*B))))}}function f(h,u,d,m,x){let g=m+d+.14,p=-si[0]/Math.hypot(si[0],si[2]),y=-si[2]/Math.hypot(si[0],si[2]);for(let _=xt(0,Ji((u-t-d-.14)*r));_<Dn(a,ws((u-t+g)*r));_++)for(let v=xt(0,Ji((h-e-d-.14)*r));v<Dn(o,ws((h-e+g)*r));v++){let S=(v+o*_)*4,T=e+(v+.5)/r-h,R=t+(_+.5)/r-u,L=Dn(m,xt(0,T*p+R*y)),M=xt(0,Math.hypot(T-p*L,R-y*L)-d),b=.023+L*.146;c[S+3]=xt(c[S+3],Zi(255*x*(1-.68*L/m)/(1+M*M/(b*b))))}}for(let h of i.wallsOnly)l(h,0);for(let h of i.items){let u=h.kind==="lamp"||h.kind==="plant"?.13:h.kind==="shower"?.02:.051;if(h.kind!=="handshower"){if(h.kind==="lamp"&&(f(h.a,h.b,.172,.122,.826),f(h.a,h.b,.013,.923,.626)),h.kind==="chair"&&f(h.a,h.b,.296,.321,.853),h.kind==="tea")for(let d of h.index?[0]:[-.3,.3])f(...Wt(h,d,0),h.index?.238:.139,.227,.86);if(h.kind==="plant"&&f(h.a,h.b,.128,.218,.884),["dine","diningChair","bed","sofa","bench","night"].includes(h.kind)){let d=h.kind==="sofa"?.13:.053;for(let m of[-1,1])for(let x of[-1,1]){let[g,p]=Wt(h,(h.w/2-d)*m,(h.d/2-d)*x);l([g-.022,p-.022,g+.022,p+.022],2,.99)}}l(h.box.map((d,m)=>d+(m<2?u:-u)),1,["dine","diningChair","chair","desk"].includes(h.kind)?.52:1)}}return{data:c,w:o,d:a}}var Uf=`attribute float finish,sewn;
uniform float cutY;
varying vec3 P,N,objectP;
varying vec2 st;
varying float thread;
flat varying int id;
void main(){
 id=int(finish+.5);
 objectP=position;
 P=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 thread=sewn;st=uv;
 if(id==M_cap){
  if(cutY<uv.x-.001)P.y=-2.;
  else P.y-=max(0.,uv.y-cutY);
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}
`;var Nf=`precision highp sampler3D;
precision highp sampler2DShadow;
uniform sampler3D irradiance;
uniform sampler2DShadow depthSun;
uniform sampler2D paletteMap,occlusion,oakMap,flaxMap,boucleMap,limeMap,calciteMap,grainMap;
uniform sampler2D foliage,artMap,specMap,mirrorMap,skyMap;
uniform vec3 sunDir,voxel,styles;
uniform vec4 bounds,clipPlane;
uniform mat4 sunMatrix,floorMatrix,mirrorMatrix;
uniform float cutY,faces,indirect,practical,reflections,exposure,indoors,planePass,showMirror;
uniform float mist,aa,arrival,category,torch,unlit,filmGrain;
uniform vec3 gaze;
uniform vec4 lamps[12];
uniform int emitterCount,rooms;
uniform vec4 pad[24];
varying vec3 P,N,objectP;
varying vec2 st;
varying float thread;
flat varying int id;
const vec3 tungsten=vec3(1.,.518,.211);
const vec3 daylight=vec3(.845,.97,1.15);
const vec3 beam=vec3(1.,.842,.618);
const float PI=3.14159265;
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
vec3 paint(int k){return texelFetch(paletteMap,ivec2(id,k),0).rgb;}
vec3 film(vec3 a){
 a=max(a,vec3(0.));
 return clamp((a*(2.51*a+.03))/(a*(2.43*a+.59)+.14),0.,1.);
}
vec2 field(vec3 p){return (p.xz-bounds.xy)/bounds.zw;}
vec4 probe(vec3 uvw,float k){
 vec4 a=texture(irradiance,vec3(uvw.xy,(uvw.z+k)/faces*.5));
 return a*a;
}
void irradianceAt(vec3 normal,out vec3 bounce,out vec4 direct){
 vec3 q=vec3(field(P),P.y/2.75);
 vec3 u=clamp(q+normal.xzy*voxel*.78,voxel*.501,1.-voxel*.501);
 if(faces>1.5){
  vec3 weights=normal*normal;
  vec3 k=vec3(1.,3.,5.)-step(vec3(0.),normal);
  bounce=2.*(probe(u,k.x).rgb*weights.x+probe(u,k.y).rgb*weights.y+probe(u,k.z).rgb*weights.z);
  direct=probe(u,k.x+6.)*weights.x+probe(u,k.y+6.)*weights.y+probe(u,k.z+6.)*weights.z;
 }else{
  bounce=probe(u,0.).rgb*2.;
  direct=probe(u,1.);
  direct.r*=.146+.222*sat(normal.y+.42);
  bounce*=vec3(.581,.52,.437);
  direct.b*=2.07;
  direct.g*=.921;
 }
}
float solar(vec3 gn){
 if(dot(gn,sunDir)<-.03)return 0.;
 vec3 c=(sunMatrix*vec4(P+gn*.005+sunDir*.003,1.)).xyz;
 vec2 sp=1./vec2(textureSize(depthSun,0));
 float k=texture(depthSun,c);
 float focus=k*2.,weight=2.;
 vec2 v=vec2(.914,.407);
 for(int j=0;j<15;j++){
  float r=sqrt(float(j)+.47);
  vec2 d=v*r*sp*(j<7?1.14:2.05);
  float w=j<7?1.:.72;
  focus+=texture(depthSun,c+vec3(d,0.))*w;
  weight+=w;
  v=mat2(-.73737,-.67549,.67549,-.73737)*v;
 }
 vec2 land=P.xz-sunDir.xz*P.y/sunDir.y;
 float leaves=textureLod(foliage,land*.134+.304,2.21).r;
 float broad=textureLod(foliage,land*.083-.214,3.54).r;
 return mix(k,focus/weight,.71+.29*aa)*(.31+.46*leaves+.23*broad);
}
vec3 tangentNormal(vec3 n,vec2 q,vec2 slope){
 vec3 p0=dFdx(P),p1=dFdy(P);
 vec2 u0=dFdx(q),u1=dFdy(q);
 vec3 a=cross(p1,n),b=cross(n,p0);
 vec3 t=a*u0.x+b*u1.x,v=a*u0.y+b*u1.y;
 float inv=inversesqrt(max(1e-13,max(dot(t,t),dot(v,v))));
 return normalize(n+inv*(slope.x*t+slope.y*v));
}
vec3 timber(inout vec3 base,inout float rough){
 bool chevron=styles.y<.5&&id==M_parquet;
 vec2 q=chevron?mat2(.707107,-.707107,.707107,.707107)*P.xz/.129:P.xz/vec2(1.54,.181);
 vec2 dx=dFdx(q),dy=dFdy(q);
 if(!chevron)q.x+=hash(vec2(1.,floor(q.y)));
 vec2 cell=floor(q);
 float k=mod(cell.x-cell.y,12.);
 bool hor=k<6.;
 float i=hor?k:11.-k;
 vec2 anchor=chevron?cell-(hor?vec2(i,0.):vec2(0.,i)):cell;
 float seed=hash(anchor*1.739);
 vec2 f=fract(q);
 vec2 uv=chevron?vec2(i+(hor?f.x:f.y),hor?f.y:f.x):f;
 vec2 size=chevron?vec2(6.,1.):vec2(1.);
 vec2 unit=chevron?vec2(.129):vec2(1.54,.181);
 vec2 coord=uv*unit;
 vec2 scale=unit/vec2(1.47,.42);
 bool rot=chevron&&!hor;
 vec3 wood=textureGrad(oakMap,uv*scale+vec2(seed,seed*.573),scale*(rot?dx.yx:dx),scale*(rot?dy.yx:dy)).rgb;
 vec2 edge=min(uv,size-uv)*unit;
 float d=min(edge.x,edge.y);
 float pixel=max(.00022,length(fwidth(P.xz))*.33);
 float line=(1.-smoothstep(.00021,.00103+pixel,d))*min(1.,.0024/pixel);
 vec2 slope=sign(uv-.5*size)*(1.-smoothstep(vec2(.00016),vec2(.0026+pixel),edge))*.177*min(1.,.0043/pixel);
 vec2 fine=(wood.gb-.5)*.76+slope;
 if(rot)fine=fine.yx;
 if(chevron)fine=mat2(.707107,.707107,-.707107,.707107)*fine;
 rough=clamp(.462+.105*(seed-.5)+.32*(wood.r-.5)+line*.29,.34,.89);
 base*=mix(.823,1.142,seed)*max(.44,1.+(wood.r-.5)*1.29)*(1.-line*.351);
 return normalize(vec3(fine.x,1.,fine.y));
}
vec3 material(inout vec3 base,vec3 n,inout float rough){
 vec3 t=vec3(.5);
 vec2 q=st;
 float strength=.53,contrast=.8;
 if((id==M_parquet||id==M_deck)&&n.y>.93)return timber(base,rough);
 if(id==M_wood||id==M_oak||id==M_fluted||id==M_tray||id==M_window||id==M_tobacco){
  q=(id==M_wood||id==M_window?st.yx:st)/vec2(1.204,.437);
  t=texture2D(oakMap,q).rgb;strength=.86;contrast=1.76;
 }else if(id==M_plaster||id==M_trim||id==M_cupboard){
  t=texture2D(limeMap,q*.78).rgb;strength=.49;contrast=.51;
  rough=id==M_plaster?.91:rough;
 }else if(id==M_tile||id==M_linenTile||id==M_marble||id==M_backsplash||id==M_limestone){
  t=texture2D(calciteMap,q*.71).rgb;strength=.71;contrast=1.21;
  if(id==M_tile||id==M_backsplash){
   vec2 cell=q*(id==M_tile?vec2(2.):vec2(5.,12.));
   vec2 f=fract(cell)-.5,e=.5-abs(f);
   float seam=1.-smoothstep(.001,.006+length(fwidth(q))*.47,min(e.x,e.y));
   base*=1.-.213*seam;
   t.gb+=sign(f)*(1.-smoothstep(vec2(.0),vec2(.009),e))*.113;
  }
 }else if(id==M_printA||id==M_printB||id==M_poster){
  base=texture2D(artMap,vec2((st.x+float(id-M_printA))/3.,st.y)).rgb;
 }else if(id==M_linen||id==M_pillow||id==M_felt||id==M_duvet||id==M_piping||id==M_accent||id==M_cushion||id==M_throw||id==M_velvet||id==M_shade||id==M_rug||id==M_floorCloth||id==M_teaTowel){
  bool plush=id==M_rug||id==M_floorCloth||id==M_linen||id==M_cushion;
  t=plush?texture2D(boucleMap,q/.41).rgb:texture2D(flaxMap,q/.32).rgb;
  strength=plush?1.34:.98;contrast=plush?.62:.46;
  t.r+=(texture2D(grainMap,q*.514).r-.5)*.14;
  if(id==M_rug||id==M_floorCloth){
   vec2 v=abs(fract(q*3.72)-.5);
   float edge=abs(v.x+v.y-.39);
   base*=.97-.076*(1.-smoothstep(.005,.042+fwidth(q.x),edge));
  }
  if(id==M_throw){
   vec2 band=abs(fract(q*6.)-.5);
   base=mix(base,vec3(.75,.642,.369),.18*(1.-smoothstep(.012,.076+fwidth(q.x),min(band.x,band.y))));
  }
  if(thread>.5){
   float welt=abs(thread-1.);
   base*=1.-.273*(1.-smoothstep(.001,.004+fwidth(thread),welt));
  }
 }else{
  t=texture2D(grainMap,q*1.77).rgb;contrast=.38;strength=.27;
  if(id==M_brass||id==M_steel){contrast=.05;strength=0.;t.r=mix(.5,t.r,.3);}
 }
 rough=clamp(rough+.297*(t.r-.5),.08,1.);
 base*=max(.4,1.+contrast*(t.r-.5));
 return tangentNormal(n,q,strength*(t.gb-.5));
}
float ggx(vec3 n,vec3 v,vec3 l,float rough){
 vec3 halfVector=normalize(l+v);
 float ndh=sat(dot(n,halfVector)),ndv=sat(dot(n,v)),ndl=sat(dot(n,l));
 float a=max(.02,rough*rough),k=.5*a,d=ndh*ndh*(a*a-1.)+1.;
 return min(5.,a*a*ndl/(4.*PI*d*d*(ndv*(1.-k)+k)*(ndl*(1.-k)+k)+.00001));
}
vec3 sky(vec3 d){
 return textureLod(skyMap,panoramaUV(d),3.2).rgb;
}
vec4 projected(sampler2D tex,mat4 m,vec3 p,float lod){
 vec4 q=m*vec4(p,1.);
 vec2 uv=q.xy/q.w*.5+.5;
 float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
 return vec4(textureLod(tex,uv,lod).rgb,smoothstep(.0,.04,edge)*step(.0,q.w));
}
void main(){
 if(id!=M_cap&&P.y>cutY+.00001)discard;
 if(category==2.&&id==M_plaster&&N.y<-.99&&P.y>.5)discard;
 if(dot(clipPlane,vec4(P,1.))<0.)discard;
 vec3 gn=normalize(N)*(gl_FrontFacing?1.:-1.);
 vec3 v=normalize(cameraPosition-P);
 vec3 base=paint(0)*styles.x+paint(1)*styles.y+mix(paint(0),paint(2),.464)*styles.z;
 if(category==3.){
  if(id==M_throw||id==M_velvet)base=mix(base,vec3(.368,.169,.082),.71);
  if(id==M_felt)base=mix(base,vec3(.21,.261,.176),.55);
 }
 if(id==M_accent)base=mix(base,vec3(.305,.154,.087),.356);
 if(id==M_velvet||id==M_throw)base*=vec3(.85,.974,.893);
 vec2 info=texelFetch(paletteMap,ivec2(id,3),0).xy;
 float rough=info.x,metal=info.y;
 vec3 n=material(base,gn,rough);
 vec3 bounce;
 vec4 direct;
 irradianceAt(gn,bounce,direct);
 float night=styles.z;
 float day=(1.-.958*night)*(1.-.13*styles.y);
 vec4 ao=texture2D(occlusion,field(P));
 float ground=1.-smoothstep(.0,.273,P.y);
 float wall=texture2D(occlusion,field(P+gn*.168)).r;
 float under=1.-smoothstep(.01,.156,P.y);
 float contact=1.-ground*(.31*ao.r+.14*ao.b)-under*.324*ao.g;
 if(category==1.||category==3.||category==4.)contact=1.-ground*.21*ao.b-under*.19*ao.g;
 if(category==2.)contact=1.-ground*.19-.044*wall;
 if(id==M_trim)contact=mix(contact,.84,.68);
 if(id==M_parquet||id==M_rug||id==M_floorCloth||id==M_tile)contact*=1.-ao.a*.384;
 if(id==M_parquet||id==M_rug||id==M_floorCloth)contact*=1.-.29*ao.g;
 float roomAO=mix(category==2.?.7:.53,1.,sqrt(sat(direct.g)));
 float cavity=max(.24,contact)*roomAO;
 float NoL=max(dot(n,sunDir),0.);
 float sun=solar(gn);
 vec3 raw=beam*sun*day*2.37;
 vec3 ambient=(.071+.052*max(0.,gn.y))*mix(vec3(1.,.981,.956),vec3(.60,.60,.72),night);
 vec3 window=day*(daylight*direct.r*2.03+indirect*bounce*1.13);
 vec3 light=ambient+window;
 vec3 local=vec3(0.);
 float accents=.18+.82*night;
 float lampEnergy=direct.b*4.;
 vec3 lamplight=mix(tungsten,vec3(1.,.615,.345),night);
 local+=lamplight*lampEnergy*(.7+night*(gn.y<-.5?.1:.92))*accents;
 float nearSpec=0.;
 for(int j=0;j<12;j++){
  if(j>=emitterCount)break;
  vec3 delta=lamps[j].xyz-P;
  float r=dot(delta,delta);
  if(r>1.04)continue;
  vec3 l=normalize(delta);
  float power=lamps[j].w;
  if(power<0.){
   if(id==M_plaster&&abs(gn.y)<.1&&dot(delta,gn)>.016&&dot(delta,gn)<.29){
    vec3 q=delta-gn*dot(delta,gn);
    float rim=abs(length(q)+power);
    local+=tungsten*1.41*exp(-rim*15.2);
   }
   power=.144;
  }
  float e=power*(1.-smoothstep(.16,1.04,r))/(.04+r);
  float incidence=max(.0,dot(l,n));
  local+=tungsten*e*.48*incidence*(lamps[j].w>.4?accents:.82);
  if(rough<.69)nearSpec+=ggx(n,v,l,rough)*e;
 }
 if(id==M_plaster){
  float reach=1.;
  if(gn.y<-.5)for(int i=0;i<24;i++){
   if(i>=rooms)break;
   vec4 r=pad[i];
   vec2 d=min(P.xz-r.xy,r.zw-P.xz);
   if(min(d.x,d.y)>0.)reach=.2+.8*exp(-2.1*max(0.,min(d.x,d.y)-.34));
  }
  local+=lamplight*exp(-abs(2.694-P.y)*(gn.y<-.5?8.2:3.4))*(.078+.40*night)*reach*indoors;
  float a=1.-.21*rough;
  NoL*=a+.129*max(0.,dot(v-gn*dot(gn,v),sunDir-gn*dot(gn,sunDir)));
 }
 if(id==M_plaster&&abs(gn.y)<.15&&P.y>.7&&P.y<2.21){
  for(int i=0;i<12;i++){
   if(i>=emitterCount)break;
   if(abs(lamps[i].w-.117)>.001)continue;
   vec3 v1=lamps[i].xyz-P;
   if(dot(gn,v1)>.04&&dot(gn,v1)<.34)
    local+=tungsten*.198*exp((P.y>1.18?-3.68:11.)*(P.y-1.18))*(1.-smoothstep(.31,1.614,length(v1.xz)));
  }
 }
 vec3 radiance=(light+practical*local)*cavity+raw*NoL;
 if(category==4.&&id==M_marble&&gn.y>.8){
  vec2 p=objectP.xz;
  float vase=max(0.,distance(p,vec2(.12,-.116))-.036);
  float saucer=max(0.,distance(p,vec2(.169,.097))-.073);
  vec2 q=mat2(.987,.163,-.163,.987)*(p-vec2(-.166,.02));
  float book=length(max(abs(q)-vec2(.096,.121),0.));
  float near=min(book,min(vase,saucer));
  radiance*=.803*(1.-.596*exp(-near*58.));
  vec2 axis=vec2(.574,.819);
  vec2 shadow=p-vec2(.12,-.116);
  float len=clamp(dot(shadow,axis),0.,.13);
  radiance*=1.-.232*exp(-420.*dot(shadow-axis*len,shadow-axis*len))*day;
 }
 if(torch>.5){
  vec3 r=cameraPosition-P;
  radiance+=beam*smoothstep(.831,.96,dot(normalize(-r),gaze))*sat(dot(n,normalize(r)))*2.06/(.85+dot(r,r));
 }
 float facing=sat(dot(n,v)),edge=pow(1.-facing,5.);
 vec3 F=mix(vec3(.038),base,metal);
 vec3 fresnel=F+(max(vec3(1.-rough),F)-F)*edge;
 vec3 mirrorDir=reflect(-v,n);
 vec3 env=sky(mirrorDir)*(.26+.37*day)+radiance*.21;
 if(metal>.5){
  float glow=dot(env,vec3(.2126,.7152,.0722));
  env=mix(env,vec3(1.,.965,.915)*glow*(.72+.5*smoothstep(-.7,.8,mirrorDir.y)),.86);
 }
 if(planePass<.5&&reflections>.5&&indoors>.5){
  if((id==M_parquet||id==M_tile||id==M_deck)&&gn.y>.95){
   vec4 reflected=projected(specMap,floorMatrix,P+vec3(n.x,0.,n.z)*.117,rough*5.15);
   env=mix(env,reflected.rgb*1.62,reflected.a);
  }else if(id==M_mirror&&showMirror>.5){
   vec4 reflected=projected(mirrorMap,mirrorMatrix,P,.368);
   env=mix(env,reflected.rgb,reflected.a);
  }
 }
 vec3 spec=env*fresnel*(.988-.764*rough)*(.54+.46*cavity);
 spec+=F*(ggx(n,v,sunDir,rough)*raw+practical*tungsten*nearSpec*.32);
 if(rough>.78)spec+=base*pow(1.-facing,3.)*.065*cavity*day;
 vec3 color=base*radiance*(1.-metal)+spec*reflections;
 if((category==1.||category==3.)&&indoors<.5&&P.y>.15){
  float wallEdge=1.-smoothstep(.13,.44,min(min(P.x-bounds.x,P.z-bounds.y),min(bounds.x+bounds.z-P.x,bounds.y+bounds.w-P.z)));
  color=max(color,base*wallEdge*(.196+.052*gn.y)*(1.-.69*night));
 }
 if(id==M_mirror&&indoors<.5)env=mix(vec3(.205,.158,.112),vec3(.47,.425,.36),smoothstep(-.75,.35,mirrorDir.y))*(.34+.66*day);
 if(id==M_mirror)color=mix(.19*base,env,.92*reflections);
 if(id==M_photo)color=texture2D(artMap,vec2((st.x+2.)/3.,st.y*.54+.22)).rgb*.413+env*.052*reflections;
 if(id==M_shade||id==M_opal||id==M_glow||id==M_bulb){
  float intensity=id==M_opal?3.7:id==M_glow?2.16:id==M_shade?1.02:1.46;
  if(id==M_shade&&P.y>1.245&&P.y<1.612){
   float y=clamp((P.y-1.29)/.29,0.,1.);
   float transmission=.202+1.25*exp(-pow(abs(y-.436)*3.48,2.));
   float ribs=.936+.064*sin(atan(objectP.x,objectP.z)*40.);
   color*=.43;
   color+=mix(tungsten,vec3(1.,.744,.442),.3*facing)*transmission*ribs*practical;
   color+=max(dot(gn,sunDir),0.)*day*.136*beam;
  }else color+=tungsten*practical*intensity*(.77+.23*facing);
 }
 if(id==M_cap)color=vec3(.447,.39,.313)*(1.-.72*night);
 if(id==M_base)color=vec3(.417,.364,.28)*(.592+.37*gn.y)*(1.-.72*night);
 if(category==2.&&indoors<.98){
  bool outward=gn.x<-.91&&P.x<bounds.x||gn.z<-.91&&P.z<bounds.y||gn.x>.91&&P.x>bounds.x+bounds.z||gn.z>.91&&P.z>bounds.y+bounds.w;
  if(outward)color=max(color,base*(.289+.161*max(dot(gn,sunDir),0.))*(1.-.7*night));
 }
 color=mix(base*.411,color,arrival);
 if(unlit>.5)color=base*.443;
 color+=mist*day*indoors*daylight*.0031*max(0.,distance(P,cameraPosition)-1.);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}
`;var{PI:Ts,cos:Ei,sin:Vn,max:Ff,min:nh,abs:ji}=Math,lo=(...i)=>new V(...i),Ze=i=>({value:i}),Of=i=>(i.minFilter=i.magFilter=Rt,i.generateMipmaps=!1,i.needsUpdate=!0,i);function Bf(i){let e=new ds(i);return e.colorSpace=Yt,e.anisotropy=4,e}function i_(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,.79],[.19,.45],[.34,.234],[.62,.065],[1,0]])t.addColorStop(n,"rgba(255,186,97,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new $s({map:Bf(i),blending:Zr,transparent:!0,depthWrite:!1})}async function kf(i,e){let t=new dc({canvas:i,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});t.info.autoReset=!1,t.debug.onShaderError=(de,me,Ae,We)=>{let qe=[de.getProgramInfoLog(me),de.getShaderInfoLog(Ae),de.getShaderInfoLog(We)].join(`
`);throw Error("材质渲染失败。"+qe)};let n=new hs,s=new Bt(38,1,.034,228),r=Tf(),o=["day","night","oak","flax","boucle","lime","grain","calcite"],a={paletteMap:Ze(df()),artMap:Ze(Bf(_f())),foliage:Ze(vf()),skyMap:Ze(null),pad:Ze(Array.from({length:24},()=>new ut)),rooms:Ze(0),cutY:Ze(12),category:Ze(0),styles:Ze(lo(1,0,0)),arrival:Ze(1),exposure:Ze(1.17),depthSun:Ze(null),sunMatrix:Ze(new at),sunDir:Ze(lo()),gaze:Ze(lo()),floorMatrix:Ze(new at),mirrorMatrix:Ze(new at),clipPlane:Ze(new ut(0,0,0,1)),specMap:Ze(null),mirrorMap:Ze(null),windowPlane:Ze(new ut),showMirror:Ze(0),planePass:Ze(0),lamps:Ze(Array.from({length:12},()=>new ut)),emitterCount:Ze(0),indirect:Ze(1),practical:Ze(1),reflections:Ze(1),mist:Ze(1),aa:Ze(1),panorama:Ze(0),indoors:Ze(0),torch:Ze(0),unlit:Ze(0),filmGrain:Ze(0),bounds:Ze(new ut),voxel:Ze(lo()),faces:Ze(1),irradiance:Ze(null),occlusion:Ze(null)},c=0,l=[],f=(de,me)=>new Promise((Ae,We)=>{let qe=new Image;qe.onload=()=>{me(qe),e(11+Math.floor(48*++c/(o.length+9)),"准备窗景、木纹和日光"),Ae()},qe.onerror=()=>We(Error("载入室内材质或日光失败，请重新加载")),qe.src="./"+de+".webp"});await Promise.all([...o.map(de=>f("maps/"+de,me=>{let Ae=new Vt(me);de==="day"||de==="night"?(Ae.colorSpace=Yt,Ae.wrapS=mi):(Ae.wrapS=Ae.wrapT=mi,Ae.anisotropy=4),Ae.needsUpdate=!0,a[de+"Map"]=Ze(Ae)})),...Array.from({length:9},(de,me)=>f("probes/"+me,Ae=>{l[me]=Ae}))]);let h=Ef(t,a),u=Af(t,a),d=Cf(a),m=th(a),x=new Qt(.854,1.996),g=new Qt,p=new Lt,y=th(a,!0),_=i_(),v=new Lt,S=new Lt,T=new et(15854041),R=Rf(a);n.add(d,v,S,R,p);let L=(de,me=12)=>new Pt({defines:pf,vertexShader:Uf,fragmentShader:co+Nf,side:en,uniforms:{...a,category:Ze(de),cutY:Ze(me)}}),M=L(0),b=L(1),E=L(3),D=L(4),F=new Map,B=[],q,z=.638,J=.692,U=1,G=0,K=0,ie={probeMs:0,contactMs:0,transport:"",drawMs:0},Z={bouncedLight:!0,reflections:!0,haze:!0,accentLights:!0,aa:!0,nativeResolution:!1,flashlight:!1,grain:!1,cameraMotion:!0},ce=null,P=0,k=!1;function I(de){n.remove(de.o),de.kind!=="item"&&de.o.geometry.dispose(),de.kind==="wall"&&de.o.material.dispose()}function O(de){let[me,Ae,We,qe]=de.bounds,N=performance.now(),w=de.preset!==void 0,{spec:j,data:re,faces:pe}=w?If(l[de.preset],de.bounds,de.rooms):Df(de),{nx:se,ny:De,nz:he}=j;a.irradiance.value?.dispose(),a.irradiance.value=Of(new Js(re,se,he,De*pe*2)),a.faces.value=pe,a.voxel.value.set(1/se,1/he,1/De),a.bounds.value.set(me,Ae,We-me,qe-Ae);let ve=performance.now();ie.probeMs=ve-N,ie.transport=w?"baked":"dynamic",ie.cells=se*De*he;let we=Lf(de);a.occlusion.value?.dispose(),a.occlusion.value=Of(new us(we.data,we.w,we.d)),ie.contactMs=performance.now()-ve,v.clear(),S.clear(),p.clear();for(let fe of de.walls)if(fe.type==="窗"){let[Be,Ie]=fe.point(fe.at),_e=new At(g,y);_e.position.set(Be,(fe.sill+fe.head)*.5,Ie),_e.rotation.y=fe.a?Ts/2:0,_e.scale.set(fe.w-.033,fe.head-fe.sill-.026,1),p.add(_e)}let le=yc(de);a.emitterCount.value=nh(le.length,a.lamps.value.length);for(let[fe,[Be,Ie,_e,Ve]]of le.entries()){if(fe<a.lamps.value.length&&a.lamps.value[fe].set(Be,Ie,_e,Ve===.144?-nh(.346,de.items.find(xe=>xe.kind==="sink"&&xe.i===le[fe][4]).w*.454):Ve),Ve>=.4||Ve===.144)continue;let H=new Br(_);H.position.set(Be,Ie,_e),H.scale.setScalar(Ve===.235?1.02:.798),v.add(H)}for(let fe of de.items)if(fe.kind==="shower"){let[Be,Ie]=Wt(fe,fe.left?.432:-.432,0),_e=new At(x,m);_e.position.set(Be,1.041,Ie),_e.rotation.y=(fe.turn+1)*Ts/2,S.add(_e)}}function X(de,me=!1){let Ae=performance.now();q=de,a.rooms.value=de.rooms.length;for(let[N,w]of de.rooms.entries())a.pad.value[N].set(w[0]-.11,w[1]-.11,w[2]+.11,w[3]+.11);O(de);for(let N of B)I(N);B.length=0;let We=new Map(F);F.clear();for(let N of Sf(de)){let{kind:w,key:j,t:re,x:pe,z:se,turn:De=0}=N,he=We.get(j);if(he)We.delete(j),he.keep=me,he.s=N.s,he.t=re;else{let ve=w==="item"?r(re):N.create(),we=w==="wall"?L(2):re?.kind==="tea"?D:re?.guest?E:re?b:M,le=new At(ve,we);le.rotation.y=De*Ts/2,le.name=re?.kind||w,le.userData.module=!!re,le.position.set(pe,0,se),n.add(le),he={...N,o:le,keep:!1}}if(he.s){let ve=he.s,we=de.items.find(le=>["sink","kitchenette","tv","wardrobe"].includes(le.kind)&&(le.i===ve.i||le.i===ve.j)&&[le.a,le.b][ve.a]>ve.left&&[le.a,le.b][ve.a]<ve.right&&ji([le.a,le.b][ve.b]-ve.c)<le.d*.5+.18&&ji(ts[le.turn][ve.b])===1);ve.backing=we?.kind==="tv"?1.593:we?.kind==="wardrobe"&&ve.j<0?0:we?tt.cut:0}he.o.visible=!0,he.o.scale.setScalar(1),he.o.position.y=0,F.set(j,he)}for(let N of We.values())me&&(N.kind==="item"||N.kind==="wall"&&N.s.j>=0)?(N.o.visible=!1,B.push(N)):I(N);let qe=n.background;n.background=null,p.visible=R.visible=d.visible=v.visible=S.visible=!1,u.sunlight(n,de),n.background=qe,ie.buildMs=performance.now()-Ae}function Q(de){G=de,K=de===2?1:0,a.styles.value.set(+(G===0),+(G===1),K)}function ee(de,me,Ae){let We=s.position.y>tt.ceiling-.019,qe=We?0:1;a.indoors.value=qe,a.panorama.value=qe?1:Pn(.534,.827,de),a.skyMap.value=K>.5?a.nightMap.value:a.dayMap.value,n.background=T,R.visible=!!qe,d.visible=We,a.indirect.value=+Z.bouncedLight,a.reflections.value=+Z.reflections,a.mist.value=+Z.haze,a.aa.value=+Z.aa,a.torch.value=+Z.flashlight,a.practical.value=+Z.accentLights,a.filmGrain.value=+(Z.grain&&!k),a.exposure.value=1.14*2**((ce??.138*qe+.037*K)+P),a.unlit.value=+Ae,v.visible=Z.accentLights&&me>.51&&!Ae,_.opacity=.378+.226*K,p.visible=!!qe&&Z.reflections,S.visible=me>.51,s.getWorldDirection(a.gaze.value)}function W(de,me){let Ae=(de.a?Vn(z):Ei(z))*(de.n?1:-1),We;if(de.backing)We=de.backing;else if(de.j<0)We=un(tt.cut,.089,Pn(.025,.3,Ae));else{let qe=de.a?ji(Vn(z)):ji(Ei(z));We=un(1.42,1.09,Pn(.22,.81,qe))}return un(We,tt.ceiling+.021,Pn(.473,.799,me))}let oe=()=>.034+.45*gc((s.position.y-tt.ceiling)/4)*Ff(0,s.position.y-tt.ceiling);function A({eye:de,fly:me,viewport:Ae,offset:We=[0,0],fit:qe=1}){let[N,w,j,re]=q.bounds,pe=(N+j)*.5,se=(w+re)*.5,De=s.aspect,he=j-N,ve=re-w,le=Ff((he*ji(Ei(z))+ve*ji(Vn(z)))/De,(ve*ji(Ei(z))+he*ji(Vn(z)))*Vn(J)+2.39*Ei(J))*1.113*qe/U/(2*Math.tan(10*Ts/180)),fe=de||[...q.start,0,-.12],Be=(De<1?71:54)+(fe[5]||0),Ie=1-(1-me)**1.78;s.fov=un(20,Be,me*me),s.position.set(un(pe+Vn(z)*le*Ei(J),fe[0],Ie),un(.91+le*Vn(J),fe[4]??tt.eye,Ie)+Vn(me*Ts)*1.42,un(se+Ei(z)*le*Ei(J),fe[1],Ie)),s.rotation.order="YXZ",s.near=oe(),me>0&&me<1?s.lookAt(un(pe,fe[0]-Vn(fe[2])*2.42,Ie),un(.91,(fe[4]??tt.eye)+Math.tan(fe[3])*2.42,Ie),un(se,fe[1]-Ei(fe[2])*2.42,Ie)):s.rotation.set(me?fe[3]:-J,me?fe[2]:z,0,"YXZ"),s.updateProjectionMatrix(),s.updateMatrixWorld();let _e=s.projectionMatrix.elements;if(Ae&&me<.36){let[Ve,H,xe,Se]=Ae,Re=new Zn;for(let Le of q.rooms)for(let Xe of[Le[0]-.13,Le[2]+.13])for(let ft of[Le[1]-.13,Le[3]+.13])for(let rt of[-.23,2.39])Re.expandByPoint(lo(Xe,rt,ft).project(s));let ge=.967*U*nh((xe-Ve)/(Re.max.x-Re.min.x),(Se-H)/(Re.max.y-Re.min.y)),ue=1-Pn(0,.36,me);_e[0]*=un(1,ge,ue),_e[5]*=un(1,ge,ue),_e[8]=ue*(ge*(Re.min.x+Re.max.x)-(Ve+xe))*.5,_e[9]=ue*(ge*(Re.min.y+Re.max.y)+(H+Se))*.5}_e[8]+=We[0],_e[9]+=We[1],s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}let Me=new qr;function be({age:de=1,inside:me=!1,eye:Ae,edit:We=!1,viewport:qe,offset:N,fit:w,fly:j=me?1:0,flat:re=!1,gray:pe=!1,poseOverride:se}={}){let De=performance.now();if(q){if(t.info.reset(),A({eye:Ae,fly:j,viewport:qe,offset:N,fit:w}),se){let{at:he,look:ve,fov:we}=se;s.position.set(...he),s.lookAt(...ve),s.fov=we,s.near=oe(),s.updateProjectionMatrix(),s.updateMatrixWorld(),N&&(s.projectionMatrix.elements[8]+=N[0],s.projectionMatrix.elements[9]+=N[1],s.projectionMatrixInverse.copy(s.projectionMatrix).invert())}ee(j,de,re),a.arrival.value=We?1:Pn(.09,.526,de);for(let he of B){let ve=1-Pn(0,.346,de);he.o.visible=ve>.009,he.kind==="wall"?he.o.material.uniforms.cutY.value=W(he.s,j)*ve:he.o.scale.setScalar(ve)}for(let he of F.values()){let{o:ve,kind:we}=he,le=we==="wall",fe=he.keep||We&&(we==="floor"||he.s?.j<0)?1:Pn(we==="item"?We?.12:.145:0,we==="item"?.548:.316,de);ve.visible=fe>.001,le&&(ve.material.uniforms.cutY.value=W(he.s,a.indoors.value?1:j)*fe),we==="item"&&(ve.scale.setScalar(fe+.042*Vn(Ts*fe)*fe),ve.position.y=.134*Vn(fe*Ts)*(1-fe)),we==="roof"&&(ve.visible=!!a.indoors.value),(we==="floor"||we==="rug")&&(ve.position.y=-.19*(1-fe))}if(de>=.57&&B.length){for(let he of B)I(he);B.length=0}Z.reflections&&a.indoors.value&&(v.visible=!1,u.reflect(n,s,q),v.visible=Z.accentLights&&de>.51&&!re),pe&&(n.overrideMaterial=Me),h(n,s),n.overrideMaterial=null,ie.drawMs=performance.now()-De}}function Ee(de,me,Ae){s.aspect=de/me,t.setPixelRatio(Ae),t.setSize(de,me,!1)}function Te(de){r(de)}return{build:X,theme:Q,draw:be,resize:Ee,renderer:t,camera:s,scene:n,stats:ie,opts:Z,prepare:Te,setFixed(de){ce=de},setBias(de){P=de},freeze(de){k=de},blend(de){K=gc(de),a.styles.value.set(1-K,0,K)},orbit(de,me,Ae){z=de,J=me,U=Ae},get house(){return q}}}var s_={过道:"#efe7da",卧室:"#ecd1aa",客厅:"#f7e5c7",浴室:"#c5dedd",厨房:"#d7ddc8",套房:"#f7cd88",阳台:"#d7e2bd",书房:"#edd8c8",餐厅:"#f6e5c9"};function ih(i,e,{tiny:t=!1,ghost:n,eye:s,frame:r,ink:o=!1}={}){let a=i.getContext("2d"),c=i.width,l=i.height,[f,h,u,d]=r||xo(e.rooms),m=Math.min(c/(u-f),l/(d-h))*(t?.86:.74),x=_=>c/2+(_-(f+u)/2)*m,g=_=>l/2+(_-(h+d)/2)*m,p=([_,v])=>[x(_),g(v)];if(a.clearRect(0,0,c,l),!t&&!o){a.fillStyle="#e7d7c5";for(let _=0;_<c;_+=22)for(let v=0;v<l;v+=22)a.fillRect(_,v,2,2)}for(let _ of e.rooms)a.fillStyle=o?"white":s_[_[4]],a.fillRect(...p(_),m*(_[2]-_[0]),m*(_[3]-_[1])),!t&&!o&&(a.font="bold "+Math.min(24,m*(_[2]-_[0])*.36)+"px sans-serif",a.fillStyle="#70503d",a.textBaseline="middle",a.textAlign="center",a.fillText(_[4],...p(Mh(_))));function y(_,v,S,T){a.strokeStyle=S,a.lineWidth=T,a.beginPath(),a.moveTo(...p(_)),a.lineTo(...p(v)),a.stroke()}for(let _ of e.walls){let v=o?"#191919":"#574237",S=Math.max(4,m*_.thickness);for(let[T,R]of _.parts)y(_.point(T),_.point(R),v,S);if(_.type==="窗")for(let T of[-1,1]){let R=[_.at-_.w/2,_.at+_.w/2].map(L=>{let M=_.point(L);return M[_.b]+=.055*T,M});y(...R,o?"#777":"#65929a",Math.max(1,S*.22))}if(_.type==="门"){let T=_.point(_.at-_.w/2),R=[...T];R[_.b]-=_.w,y(T,R,o?"#555":"#a17c57",2),a.beginPath(),a.arc(...p(T),_.w*m,_.a?Math.PI*.5:-Math.PI*.5,_.a?Math.PI:0),a.stroke()}}if(n){let[_,v]=n;a.fillStyle="rgba(183,94,49,.23)",a.fillRect(...p(_),(v[0]-_[0])*m,(v[1]-_[1])*m)}return s&&(a.save(),a.translate(...p(s)),a.rotate(-s[2]),a.fillStyle="#c34e27",a.beginPath(),a.moveTo(0,-20),a.lineTo(12,12),a.lineTo(-12,12),a.fill(),a.restore()),{pos:p,scale:m,point(_){let v=i.getBoundingClientRect();return[((_.clientX-v.left)*c/v.width-x(0))/m,((_.clientY-v.top)*l/v.height-g(0))/m]}}}var{min:Je,max:je,abs:kt,round:sh}=Math;function zf(i,e,t,n,s){let r=n?t:e,o=n?e:t,a=n?e:1,c=n?1:e,l=[];for(let h=0;h<o;h++){let u=new Uint8Array(r),d=Je(7,h)*c,m=Je(7,o-h-1)*c;for(let _=0,v=h*c;_<r;_++,v+=a){let S=i[v];if((s?S:255-S)<55)continue;let R=s?S-i[v-d]:i[v-d]-S,L=s?S-i[v+m]:i[v+m]-S,M=.68*Je(R,L)+.32*je(R,L);if(M<38||je(R,L)<54)continue;let b=(h>0&&kt(i[v-c]-S)<48?1:0)+(h+1<o&&kt(i[v+c]-S)<48?1:0);u[_]=Je(255,M*(b===2?1.44:b===1?1:.39))}let x=0,g=-1,p=0,y=0;for(let _=0;_<r+4;_++)if(u[_]>=32)p||(x=_),g=_,p++,y+=u[_];else if(p&&_-g>3){let v=g-x+1;v>=13&&p>v*.65&&y>900&&l.push({c:h,l:x,r:g,q:y/v}),p=y=0}}let f=[];for(let h of l.sort((u,d)=>d.q*(d.r-d.l)-u.q*(u.r-u.l))){let u,d=7;for(let x of f){let g=kt(h.c-x.c);g<d&&Je(x.r,h.r)+3>=je(x.l,h.l)&&(d=g,u=x)}u||(u={c:h.c,l:h.l,r:h.r,mass:0,weight:0,peak:0},f.push(u));let m=h.q*(h.r-h.l+1);u.c=(u.mass*u.c+h.c*m)/(m+u.mass),u.mass+=m,u.peak=je(h.q,u.peak),u.l=Je(u.l,h.l),u.r=je(u.r,h.r)}return f.map(h=>({...h,c:sh(h.c),len:h.r-h.l+1,weight:Math.sqrt(h.mass*(h.r-h.l+1))/14}))}function r_(i,e,t,n=!1){let s=[zf(i,e,t,!0,n),zf(i,e,t,!1,n)];for(let[r,o]of s.entries())for(let a of o)a.hits=s[1-r].filter(c=>c.c>=a.l-7&&c.c<=a.r+7&&a.c>=c.l-7&&a.c<=c.r+7&&c.weight>27);return s}function o_(i,e,t){let s=Math.floor(e/4),r=Math.floor(t/4),o=s*r,a=[],c=new Map;for(let x=0;x<r;x++)for(let g=0;g<s;g++){let p=[0,0,0],y=0;for(let S=x*4;S<(x+1)*4;S++)for(let T=g*4;T<(g+1)*4;T++){let R=(S*e+T)*4;if(!(i[R]+i[R+1]+i[R+2]<310)){for(let L=0;L<3;L++)p[L]+=i[R+L];y++}}let _=p.map(S=>y?sh(S/y):0);a.push(_);let v=_.map(S=>sh(S/10)).join(",");c.set(v,(c.get(v)||0)+1)}let l=(x,g)=>je(kt(x[0]-g[0]),kt(x[1]-g[1]),kt(x[2]-g[2])),f=[];for(let[x,g]of Array.from(c).sort((p,y)=>y[1]-p[1])){let p=x.split(",").map(y=>y*10);if(g<15||f.length>15)break;p[0]&&f.every(y=>l(y,p)>14)&&f.push(p)}let h=new Int16Array(o).fill(-1);for(let x=0;x<o;x++){let g=16;for(let p=0;p<f.length;p++){let y=l(a[x],f[p]);y<g&&(h[x]=p,g=y)}}let u=new Uint8Array(o),d=[];for(let x=0;x<o;x++){if(u[x]||h[x]<0)continue;let g=[x],p=h[x];u[x]=1;let y=s,_=r,v=0,S=0,T=0;for(let b=0;b<g.length;b++){let E=g[b],D=E%s,F=Math.floor(E/s);y=Je(y,D),v=je(v,D),_=Je(_,F),S=je(S,F),(!D||!F||D===s-1||F===r-1)&&T++;for(let B of[E-1,E+1,E-s,E+s])kt(B%s-D)>1||u[B]||h[B]!==p||(g.push(B),u[B]=1)}let R=g.length*4*4,L=g.length/((v-y+1)*(S-_+1));if(R<530||T>6||Je(v-y,S-_)<4||L<.19)continue;let M=[y*4,_*4,(v+1)*4,(S+1)*4];d.push({box:M,fill:L,area:R,key:p,rgb:f[p],stack:g})}let m=new Int16Array(o).fill(-1);return d.forEach((x,g)=>{for(let p of x.stack)m[p]=g}),{components:d,at:(x,g)=>m[Math.floor(g/4)*s+Math.floor(x/4)]??-1}}function a_(i,e){let t=i.map(o=>{let a=[];for(let c of o.sort((l,f)=>f.weight-l.weight)){if(c.weight<22||c.len<16||!e&&c.hits.length<2&&c.weight/c.len<.85&&c.len>120)continue;let l=a.find(f=>kt(f.c-c.c)<9);l||(l={c:c.c,w:0,parts:[],n:0,peak:0},a.push(l)),l.w+=c.weight,l.n+=c.hits.length,l.parts.push(c),l.peak=je(l.peak,c.weight/c.len)}return a.filter(c=>c.n&&c.w>34||e&&c.w>45)}),n=(o,a)=>o.parts.some(c=>a.c>=c.l-11&&a.c<=c.r+11)&&a.parts.some(c=>o.c>=c.l-11&&o.c<=c.r+11),s=[];for(let[o,a]of t.entries())for(let c of a){if(c.used)continue;let l=[[],[]],f=[[o,c]];c.used=!0;for(let h=0;h<f.length;h++){let[u,d]=f[h];l[u].push(d);for(let m of t[1-u])!m.used&&n(d,m)&&(m.used=!0,f.push([1-u,m]))}s.push({group:l,total:f.reduce((h,[,u])=>h+u.w,0)})}let r=s.sort((o,a)=>a.total-o.total)[0]?.group;return r?t.map((o,a)=>o.filter(c=>r[a].includes(c)||r[1-a].some(l=>n(c,l))||e&&c.w>50||c.w>=95&&c.n>=1)):[[],[]]}function Vf(i,e){let t=[];for(let n of i.sort((s,r)=>r.w-s.w)){let s=t.find(r=>kt(r.c-n.c)<e);s?(s.parts.push(...n.parts),s.w+=n.w):t.push({...n,parts:n.parts.slice()})}return t.sort((n,s)=>n.c-s.c)}function $i(i,e,t){let n=i.parts.filter(o=>o.color||o.hits.length||o.weight>146||o.weight/o.len>1.7).map(o=>[je(e,o.l-4),Je(t,o.r+4)]).sort((o,a)=>o[0]-a[0]),s=0,r=e;for(let[o,a]of n)a>o&&(s+=je(0,a-je(r,o)),r=je(r,a));return s/je(1,t-e)}function c_(i,e,t,n){let s=i.map((a,c)=>{let l=a.map(f=>({...f,parts:f.parts.slice()}));if(t)for(let f of e.components){let h=f.box;if(!(f.fill<.31||f.area<1120))for(let u of[h[c],h[c+2]]){let d=h[1-c],m=h[3-c],x=m-d;if(x<29||!a.length)continue;let g=a.find(y=>kt(y.c-u)<10),p=x*.94*f.fill;(g||a.some(y=>y.parts.some(_=>Je(_.r,m)-je(_.l,d)>x*.15)))&&l.push({c:g?.c??u,w:p,peak:.5,n:0,parts:[{l:d,r:m,c:u,color:!0}]})}}return Vf(l,9)}),r=s.map(a=>a.length?a[a.length-1].c-a[0].c:0),o=je(...r);return s.map(a=>{let c=a.filter(u=>u.w>o*.167&&u.peak>.55||u.w>o*.24||u.n>=2&&u.w>=o*.13),l=c.sort((u,d)=>u.c-d.c),f=l.filter((u,d)=>(d===0||d===l.length-1)&&u.w>o*.28),h=je(15,o*n);for(let u of f)u.w+=o;return Vf(c,h)})}function l_(i,e,t,n){let s=o_(i,e,t),r=n[0]<116&&n[e-1]<116&&n[e*(t-1)]<116,o=r_(n,e,t,r);return{raw:a_(o,r),palette:s,dark:r}}var _t=(i,e)=>i[e+2]-i[e],Ct=i=>_t(i,0)*_t(i,1);function h_(i,e,t,n){if(i.some(P=>P.length<2||P.length>13))return;let[s,r]=i.map(P=>P.map(k=>k.c)),o=s.length-1,a=r.length-1,c=s[o]-s[0],l=r[a]-r[0],f=je(c,l);if(f<84||Je(c,l)<f*.27)return;let h=i.flatMap((P,k)=>[P[0],P[P.length-1]].map(I=>$i(I,i[1-k][0].c,i[1-k][i[1-k].length-1].c))),u=i.map(P=>je(...P.flatMap(k=>k.parts.filter(I=>!I.color).map(I=>I.weight/I.len))));if(Je(...u)<1.08&&!t||Je(...h)<.16||h.reduce((P,k)=>P+k)<1.54)return;let d=[],m=[],x=P=>{let k=new Map,I=0,O=0;for(let Q=P[0]+4;Q<P[2]-2;Q+=4)for(let ee=P[1]+4;ee<P[3]-2;ee+=4){let W=e.at(Q,ee);I++,!(W<0)&&(k.set(W,(k.get(W)||0)+1),O++)}let X=[...k].sort((Q,ee)=>ee[1]-Q[1])[0]||[-1,0];return{zone:X[0],fraction:X[1]/je(I,1),mass:O/je(1,I)}};for(let P=0;P<a;P++)for(let k=0;k<o;k++){let I=[s[k],r[P],s[k+1],r[P+1]],O={v:I,i:k,j:P,...x(I),id:m.length},X=[$i(i[0][k],I[1]+3,I[3]-3),$i(i[1][P],I[0]+3,I[2]-3),$i(i[0][k+1],I[1]+3,I[3]-3),$i(i[1][P+1],I[0]+3,I[2]-3)];O.edges=X;let Q=[k===0,P===0,k===o-1,P===a-1],ee=X.filter((oe,A)=>Q[A]&&oe<.15).length,W=X.reduce((oe,A,Me)=>oe+(Q[Me]&&A>.26?1:0),0);O.out=ee>=2&&O.mass<.26||ee>0&&!W&&O.mass<.09&&X.filter(oe=>oe>.23).length<=1,!n&&!t&&ee>=2&&X.filter(oe=>oe>.22).length<=2&&(O.out=!0),m.push(O)}for(let P=0;P<je(o,a);P++){let k=!1;for(let I of m)!I.out&&(I.mass<.16||!n&&!t)&&[I.i?m[I.id-1]:null,I.j?m[I.id-o]:null,I.i<o-1?m[I.id+1]:null,I.j<a-1?m[I.id+o]:null].filter((Q,ee)=>(Q?.out||!Q)&&I.edges[ee]<.14).length>=2&&(I.out=!0,k=!0);if(!k)break}let g=(P,k,I)=>{if(P.out||k.out)return 1;let O=P.edges[I+2];if(n&&P.zone>=0&&P.zone===k.zone&&Je(P.fraction,k.fraction)>.34){let X=i[I][(I===0?P.i:P.j)+1],Q=P.v[1-I],ee=P.v[3-I];if(!X.parts.some(W=>!W.color&&W.weight/W.len>1.32&&Je(W.r,ee)-je(W.l,Q)>(ee-Q)*.41))return 0}if(n&&P.zone!==k.zone&&Je(P.fraction,k.fraction)>.39){let X=e.components[P.zone]?.rgb,Q=e.components[k.zone]?.rgb;if(X&&Q&&je(...X.map((ee,W)=>kt(ee-Q[W])))>=17)return je(O,.79)}return O},p=m.filter(P=>!P.out);if(p.length<2)return;for(let P of p)P.right=P.i<o-1?g(P,m[P.id+1],0):1,P.down=P.j<a-1?g(P,m[P.id+o],1):1;let y=n?.32:.36,_=P=>P&&!P.out&&!P.used;for(let P of p)if(_(P)){let k=null,I=o-P.i;for(let O=P.j;O<a;O++){let X=0;for(;X<I;){let ee=O*o+P.i+X,W=m[ee];if(!_(W)||X>0&&m[ee-1].right>=y||O>P.j&&m[ee-o].down>=y)break;X++}if(!X)break;I=X;let Q=[P.v[0],P.v[1],s[P.i+X],r[O+1]];(!k||Ct(Q)>Ct(k.v))&&(k={v:Q,n:X,j:O})}for(let O=P.j;O<=k.j;O++)for(let X=P.i;X<P.i+k.n;X++)m[O*o+X].used=!0;d.push({...k,...x(k.v)})}for(let P=0;P<d.length;P++)for(let k=P+1;k<d.length;k++){let I=d[P],O=d[k];for(let X of[0,1]){let Q=1-X;if(I.v[X]!==O.v[X]||I.v[X+2]!==O.v[X+2]||I.v[Q+2]!==O.v[Q])continue;let ee=i[Q].find(A=>A.c===O.v[Q]),W=$i({parts:ee.parts.filter(A=>!A.color)},O.v[X],O.v[X+2]),oe=I.zone===O.zone||e.components[I.zone]?.key===e.components[O.zone]?.key;if(!(W>.28||n&&!oe&&Je(I.fraction,O.fraction)>.29)){I.v[Q+2]=O.v[Q+2],Object.assign(I,x(I.v)),d.splice(k--,1);break}}}if(d.length<2||d.length>16)return;let v=p.reduce((P,k)=>P+Ct(k.v),0)/(c*l),S=p.reduce((P,k)=>P+(_t(k.v,0)-4)*(_t(k.v,1)-4),0)/(c*l);if(v<.45||!p.some(P=>P.i===0)||!p.some(P=>P.j===0)||!p.some(P=>P.j===a-1)||!p.some(P=>P.i===o-1))return;let T=Je(...d.map(({v:P})=>Je(_t(P,0),_t(P,1)))),R=je(1.13/T,Je(17,8.3+Math.sqrt(d.length)*1.46)/f),L=d.map(({v:P})=>P.map((k,I)=>Dt((k-(I%2?r[0]:s[0]))*R))),M=P=>{let k=d[L.indexOf(P)],I=e.components[k.zone]?.rgb,O=(P[0]+P[2])*.5,X=Ct(P);return I&&I[1]>I[0]&&I[1]>I[2]+12&&(X*=.6),I&&I[0]>I[2]+24&&k.fraction>.31&&(X*=.82),Je(_t(P,0),_t(P,1))<1.95&&(X*=.56),O>c*R*.31&&O<c*R*.69&&(X*=1.12),X},b=L.slice().sort((P,k)=>M(k)-M(P)),E=!1,D=0;for(let P of b){let k=L.indexOf(P),I=e.components[d[k].zone]?.rgb,O=Je(_t(P,0),_t(P,1)),X=je(_t(P,0),_t(P,1)),Q=I&&I[2]-I[0]>9&&I[1]>I[0]&&I[1]>=I[2]-12,ee="卧室",W=I&&d[k].fraction>.27&&I[0]-I[2]>14&&d.some((oe,A)=>oe.zone!==d[k].zone&&oe.fraction>.27&&e.components[oe.zone]?.key===e.components[d[k].zone].key&&Ct(L[A])>4);P===b[0]?ee="客厅":W&&O>1.62&&X/O<2.4?ee="卧室":O<2.3&&X>O*2.45?ee=P[0]===0||P[1]===0||P[2]===Dt(c*R)||P[3]===Dt(l*R)?"阳台":"过道":(Q&&Ct(P)<16||Ct(P)<7.4)&&D<2?(ee="浴室",D++):!E&&Ct(P)<10&&O>=1.72?(ee="厨房",E=!0):O<1.86||Ct(P)<6?ee="过道":b.indexOf(P)>=4&&Ct(P)<9.5&&(ee="书房"),P.push(ee)}for(let[P,k]of L.entries()){let I=d[P],O=e.components[I.zone]?.rgb;!O||k[4]==="客厅"||I.fraction<.24||(O[1]>=O[0]&&O[0]>=O[2]+10&&_t(k,0)>_t(k,1)*1.25&&Ct(k)>10&&(k[4]="阳台"),O[2]-O[0]>=10&&O[1]>O[0]&&Ct(k)<14&&(k[4]="浴室"),O[2]>=O[0]&&O[1]>O[0]+10&&Ct(k)<14&&(k[4]="浴室"),k[4]==="卧室"&&_t(k,0)>_t(k,1)*2.7&&(k[4]="过道"),k[4]==="书房"&&_t(k,1)>2.35&&_t(k,0)>2.35&&O[0]>=O[2]+10&&(k[4]="卧室"))}let F={name:"我的户型",rooms:L,edits:{}},B=0,q=0,z=0,J=0,U;try{U=Cs(F)}catch(P){if(P.message.startsWith("新房间请紧挨"))return;throw P}for(let P of U){let k=d[P.i].v,I=P.left/R+(P.a?r[0]:s[0]),O=P.right/R+(P.a?r[0]:s[0]),X=i[P.b].find(be=>be.c===k[P.b+2*P.n]),Q=$i(X,I+2,O-2);if(P.j<0){z+=Q*P.len,J+=P.len,Q<.96&&P.len>1.32?F.edits[P.key]={type:"窗"}:P.len<3.4&&(F.edits[P.key]={type:"墙"});continue}let ee=d[P.j],W=d[P.i],oe=n&&ee.zone>=0&&W.zone>=0&&W.zone!==ee.zone&&Je(W.fraction,ee.fraction)>.33,A=n&&ee.zone>=0&&W.zone===ee.zone&&Je(ee.fraction,W.fraction)>.32&&!X.parts.some(be=>!be.color&&be.weight/be.len>1.32&&Je(be.r,O)-je(be.l,I)>(O-I)*.41),Me=(1-Q)*(O-I)*R;if(((Q<.26||Q<.55&&Me>1.85)&&!oe||A)&&P.len>=.95){F.edits[P.key]={type:"通"},q++;let be=Ct(L[P.i])<Ct(L[P.j])?P.i:P.j;L[be][4]!=="客厅"&&(L[be][4]=Ct(L[be])>7.5?"餐厅":"过道")}else Q>.31&&B++}if(!B||z/J<.33)return;for(let P of e.components){let[k,I,O,X]=P.box;if(I<r[a]-4||I>r[a]+10||P.fill<.51||O-k<c*.23||O-k>c*.88||k<s[0]-5||O>s[o]+5||X-I>l*.32||X-I<l*.1||je(...P.rgb)-Je(...P.rgb)<12)continue;let Q=[Dt((k-s[0])*R),Dt(l*R),Dt((O-s[0])*R),Dt((X-r[0])*R),"阳台"];if(!(Je(_t(Q,0),_t(Q,1))<1.1)&&L.some(ee=>ee[3]===Q[1]&&Je(ee[2],Q[2])-je(ee[0],Q[0])>1.15)){L.push(Q);break}}for(let P of U){if(P.j<0)continue;let k=L[P.i],I=L[P.j];k[4]==="阳台"&&I[4]==="阳台"&&P.len>1.2&&(F.edits[P.key]={type:"通"},q++)}let G=L.filter(P=>P[4]==="卧室").sort((P,k)=>Ct(k)-Ct(P)),K=L.filter(P=>P[4]==="浴室");if(K.length>2&&!L.some(P=>P[4]==="厨房")){let P=K.sort((k,I)=>I[0]-k[0])[0];P[4]="厨房"}if(!L.some(P=>P[4]==="浴室")){let P=G.slice().reverse().find(k=>Ct(k)<14&&Je(_t(k,0),_t(k,1))>1.32);P&&G.length>1&&(P[4]="浴室")}if(!L.some(P=>P[4]==="厨房")){let P=G.slice().reverse().find(k=>k[4]==="卧室"&&Ct(k)<11.2);P&&G.length>=4&&(P[4]="厨房")}for(let P of G.slice(3))P[4]==="卧室"&&(P[4]="书房");let ie=L.length-q,Z=L.filter(P=>Je(_t(P,0),_t(P,1))<1.9&&je(_t(P,0),_t(P,1))>5).length,ce=z/J*.55+Je(1,B/4)*.3+Je(1,ie/4)*.2-(ie<2||ie>12?.55:0)-(S<.45||S>.92?.21:0)-je(0,L.length-8)*.028-je(0,Z-1)*.105;return{p:F,rating:ce,box:[s[0],r[0],s[o],r[a]],full:v,vertices:B,useful:S,paint:n}}function Hf(i,e,t,n){let{raw:s,palette:r,dark:o}=l_(i,e,t,n);if(s.some(u=>u.length<2))return[];let c=s.map((u,d)=>{let m=s[1-d].map(y=>y.c),x=Je(...m),g=je(...m),p=u.map(y=>y.c);return[Je(...p),je(...p)].map(y=>je(...u.filter(_=>kt(_.c-y)<18).map(_=>$i(_,x,g))))}).flat();if(Je(...c)<.175&&c.filter(u=>u>.56).length===3)return[];let l=[];for(let u of[!1,!0])for(let d of[.081,.112,.145]){let m=c_(s,r,u,d),x=h_(m,r,o,u);x&&l.push(x)}let f=je(...l.map(u=>Ct(u.box))),h=r.components.filter(u=>u.area>1700&&je(...u.rgb)-Je(...u.rgb)>16).length;for(let u of l){u.rating+=Ct(u.box)/f*.85+(u.paint?o?.04:h>=2?-.058:-.1:0);let m=s.map(x=>x.filter(g=>g.w>130&&g.peak>1.3)).reduce((x,g,p)=>x+g.filter(y=>!u.p.rooms.some(_=>{let v=(y.c-u.box[p])/_t(u.box,p)*je(...u.p.rooms.map(S=>S[p+2]));return Je(kt(_[p]-v),kt(_[p+2]-v))<.52})).length,0);u.rating-=m*.055,u.p.rooms.length>12&&(u.rating-=.42),u.p.rooms.length>9&&u.paint&&(u.rating-=.08),u.p.rooms.length<7&&s[0].length>=9&&s[1].length>=9&&(u.rating-=.12)}return l.sort((u,d)=>d.rating-u.rating)}function Gf(i,e,t){let n=[[],[]];for(let l=Math.floor(t*.15);l<t*.84;l++){let f=0,h=e-1;for(;f<e&&i[l*e+f]<165;)f++;for(;h>=0&&i[l*e+h]<165;)h--;h-f>e*.35&&(n[0].push(f),n[1].push(e-h))}let s=l=>{let f=l.length,h=l.reduce((m,x)=>m+x,0)/f,u=l.reduce((m,x,g)=>m+(x-h)*(g-(f-1)*.5),0)*12/(f*(f*f-1)),d=l.map((m,x)=>kt(m-h-u*(x-(f-1)*.5))).sort((m,x)=>m-x);return{d:u,avg:h,err:d[Math.floor(f*.85)]}};if(n[0].length<t*.55)return{};let[r,o]=n.map(s),a=i.slice(0,e).reduce((l,f)=>l+kt(f-i[0]),0)/e;if(Je(r.avg,o.avg)<9||a<4)return{};if(Je(r.err,o.err)<3&&je(r.err,o.err)>e*.026&&je(r.avg,o.avg)>e*.21)return{torn:!0};let c=r.err<o.err?-r.d:o.d;return kt(c)>.034&&kt(c)<.23&&Je(r.err,o.err)<3?{angle:c}:{}}function u_(i,e,t){let n=e+1,s=new Float32Array(n*(t+1));for(let r=0;r<t;r++){let o=0;for(let a=0;a<e;a++)o+=i[r*e+a],s[(r+1)*n+a+1]=o+s[r*n+a+1]}return function(o,a,c){let l=0,f=(h,u,d,m)=>{let x=Math.max(o+h,0),g=Math.max(a+u,0),p=Math.min(e,o+d+1),y=Math.min(t,a+m+1);return p<=x||y<=g?0:(s[y*n+p]+s[g*n+x]-s[y*n+x]-s[g*n+p])/((y-g)*(p-x))};c[l++]=1,c[l++]=i[a*e+o],c[l++]=f(-2,-2,2,2),c[l++]=f(-9,-9,9,9);for(let h of[0,1]){let u=(d,m,x,g)=>h?f(m,d,g,x):f(d,m,x,g);c[l++]=u(-12,0,12,0),c[l++]=u(-9,-1,9,1),c[l++]=Math.min(u(-17,-2,-5,2),u(5,-2,17,2)),c[l++]=Math.min(u(-10,-3,10,-1),u(-10,1,10,3)),c[l++]=Math.max(u(-10,-4,10,-2),u(-10,2,10,4)),c[l++]=Math.min(u(-30,-1,-11,1),u(11,-1,30,1))}return c}}function Wf(i,e,t,n){let s=new Float32Array(16),r=u_(i,e,t),o=new Uint8Array(e*t);for(let a=0,c=0;a<t;a++)for(let l=0;l<e;l++,c++){r(l,a,s);let f=-1/0;for(let h=0;h<4;h++){let u=0;for(let d=0;d<16;d++)u+=s[d]*n[h*16+d];u>f&&(f=u,o[c]=h)}}return o}var{min:zt,max:Tt,round:Hn,abs:Es}=Math,Ln="没看清完整的户型。换张正面图，或在画板上涂房间",f_=(i,e)=>i.reduce((t,n,s)=>t+Number(e(n,s)),0);function Xf(i,e,t,n){let s=n?e:i,r=n?i:e,o=(c,l)=>t[n?c*i+l:l*i+c]||0,a=[];for(let c=1;c<r-1;c++){let l=0,f=0,h=0,u=0,d=0;for(let m=0;m<=s+2;m++)m<s&&o(m,c)?(l||(f=m),h=m,l++):l&&m-h>=3&&(h-f>=13&&l>.73*(h-f)&&(u+=l,d=Tt(d,h-f)),l=0);if(u>=18&&d>=14){let m=a[a.length-1];(!m||c>m.end+2)&&(m={sum:0,weight:0,peak:0,begin:c},a.push(m)),m.sum+=u*c,m.weight+=u,m.end=c,m.peak=Tt(m.peak,u)}}return a.filter(c=>c.end-c.begin<15&&(c.weight>50||c.peak>45)).map(c=>({...c,c:Hn(c.sum/c.weight)}))}function d_(i,e,t,n,s,r){let o=[Xf(i,e,t,!0),Xf(i,e,t,!1)],a=(U,G)=>{let K=o[1-G],ie=[];for(let Z of U){let ce=K.filter(I=>{for(let O=-5;O<=5;O++)if(t[G?Z.c*i+I.c+O:(I.c+O)*i+Z.c])return!0;return!1}),P=Z.weight+ce.length*52;if(Z.peak<26&&Z.weight<117||!ce.length&&Z.peak<75||P<112)continue;let k=ie[ie.length-1];if(k&&Z.c-k.c<32)if(P>k.score)ie.pop();else continue;ie.push({...Z,score:P})}return ie},c=o.map(a);if(c.some(U=>U.length<2||U.length>12))throw Error(Ln);let[l,f]=c.map(U=>U.map(G=>G.c)),h=l[0],u=f[0],d=l[l.length-1],m=f[f.length-1],x=Tt(d-h,m-u);if(x<116||zt(d-h,m-u)<x*.29||c.some(U=>!U.some(G=>G.weight>x*.68)))throw Error(Ln);let g=(U,G,K)=>U?Hn(G)*i+Hn(K):Hn(K)*i+Hn(G);function p(U,G,K,ie){let Z=[];for(let ce=Hn(K);ce<=Hn(ie);ce++){let P=0,k=0;for(let I=-2;I<=2;I++){let O=g(U,ce,G+I);t[O]&&P++,r&&r[O]>1&&k++}Z.push(P>=2?1:P?.36:k?.12:0)}return Z}let y=(...U)=>{let G=p(...U);return G.reduce((K,ie)=>K+ie,0)/G.length},_=[[h,u],[h,m],[d,u],[d,m]].map(([U,G])=>Tt(y(0,G,U-9,U+9),y(1,U,G-9,G+9)));if(f_(_,U=>U>.14)<3)throw Error(Ln);let v=[y(0,u,h,d),y(0,m,h,d),y(1,h,u,m),y(1,d,u,m)];if(_.some(U=>U<.07)&&zt(...v)<.35||zt(...v)<.09||v.reduce((U,G)=>U+G)<1.28)throw Error(Ln);let S=[],T=l.length-1;for(let U=0;U<f.length-1;U++)for(let G=0;G<T;G++){let K=[l[G],f[U],l[G+1],f[U+1]],ie={v:K,group:S.length};S.push(ie);let Z=(ce,P)=>{if(!ce)return;let k=K[P]+3,I=K[P+2]-3,O=K[1-P],X=o[1-P].filter(W=>Es(W.c-O)<28&&W.peak>=26&&!c[1-P].some(oe=>Es(oe.c-W.c)<Es(O-W.c)));if(Tt(y(P,O,k,I),...X.map(W=>y(P,W.c,k,I)))>.25||I-k<48&&y(P,O,k-15,k-3)>.65&&y(P,O,I+3,I+15)>.65)return;let ee=ie.group;for(let W of S)W.group===ee&&(W.group=ce.group)};G&&Z(S[S.length-2],1),U&&Z(S[S.length-1-T],0)}for(let U of[...S]){let[G,K,ie,Z]=U.v;if(G!==h&&ie!==d||K!==u&&Z!==m)continue;let ce=G===h?G:ie,P=K===u?K:Z;if(y(0,P,G+4,ie-4)<.06&&y(1,ce,K+4,Z-4)<.06){if(y(0,P===K?Z:K,G+3,ie-3)<.28||y(1,ce===G?ie:G,K+3,Z-3)<.28)throw Error(Ln);S.splice(S.indexOf(U),1)}}if(!S.length)throw Error(Ln);for(let U of[0,1])for(let G=0;G<S.length;G++){let K=S[G];for(let ie=G+1;ie<S.length;ie++){let Z=S[ie];K.group===Z.group&&K.v[1-U]===Z.v[1-U]&&K.v[3-U]===Z.v[3-U]&&K.v[U+2]===Z.v[U]&&(K.v[U+2]=Z.v[U+2],S.splice(ie--,1))}}let R=zt(...S.map(({v:U})=>zt(U[2]-U[0],U[3]-U[1]))),L=Tt(.027,1.15/R,zt(.056,(7+Math.sqrt(S.length)*1.22)/x)),M=S.map(({v:U})=>U.map((G,K)=>Dt((G-(K%2?u:h))*L)));if(!M.some(U=>zt(U[2]-U[0],U[3]-U[1])>2.08))throw Error(Ln);let b=U=>(U[2]-U[0])*(U[3]-U[1]),E=Tt(...M.map(b)),D=S[M.findIndex(U=>b(U)===E)].group,F=!1;for(let U of M){let G=U[2]-U[0],K=U[3]-U[1],ie=b(U)===E?"客厅":S[M.indexOf(U)].group===D?"餐厅":zt(G,K)<1.65&&Tt(G,K)>3?"阳台":b(U)<7.3||b(U)<9&&M.length<=3?"浴室":b(U)<9&&!F?"厨房":"卧室";if(ie!=="客厅"&&ie!=="餐厅"&&ie!=="阳台"){let[Z,ce,P,k]=S[M.indexOf(U)].v,I=new Map;for(let X=ce+5;X<k-5;X+=2)for(let Q=Z+5;Q<P-5;Q+=2){let ee=(X*i+Q)*4,W=s[ee],oe=s[ee+1],A=s[ee+2];if(Tt(W,oe,A)-zt(W,oe,A)<7||zt(W,oe,A)<125)continue;let Me=(W>>3)*1024+(oe>>3)*32+(A>>3);I.set(Me,(I.get(Me)||0)+1)}let O=Array.from(I).sort((X,Q)=>Q[1]-X[1])[0];if(O&&O[1]>(P-Z)*(k-ce)*.025){let[X]=O,Q=X>>10,ee=X>>5&31,W=X&31;W>Q&&W>=ee&&b(U)<14&&(ie="浴室"),ee>Q&&ee>W&&b(U)<15&&(ie=W>Q||b(U)<6?"浴室":"厨房")}}ie==="厨房"&&(F=!0),U.push(ie)}let B=(U,G)=>n[i*G+U]<216;function q(U,G){let K=0;for(let ie=G+2;ie<u;ie++)for(let Z=U-4;Z<=U+4;Z++)if(B(Z,ie)){K++;break}return K>(u-G)*.52}let z=-2;if(u>30&&_[0]>.2&&_[2]>.2)e:for(let U=Tt(2,u-78);U<=u-30;U++){let G=h;for(let K=h;K<=d+1;K++)if(!(K<=d&&B(K,U))){if(K-G>Tt(58,(d-h)*.22)&&q(G,U)&&q(K-1,U)){let ie=Dt((G-h<7?0:G-h)*L),Z=Dt(((d-K<7?d:K)-h)*L);if((u-U)*L>2.4||(u-U)*L<1.1||Z-ie<1.55)continue;z=M.length,M.push([ie,-Dt((u-U)*L),Z,0,"阳台"]),S.push({group:-1});break e}G=K+1}}if(z<0&&e-m>27){let U=[];for(let G=h;G<=d;G++){let K=m;for(let ie=m+1;ie<zt(e,m+74)&&t[ie*i+G];ie++)K=ie;K-m>26&&(!U.length||G-U[U.length-1][0]>9)&&U.push([G,K])}if(U.length===2){let[[G,K],[ie,Z]]=U,ce=Dt((zt(K,Z)-m)*L);if(Es(K-Z)<9&&ce>=1.05&&ce<2.4&&(ie-G)*L>2.4&&y(0,zt(K,Z)-2,G,ie)>.12){z=M.length;let P=k=>{let I=l.find(O=>Es(O-k)<7);return Dt(((I??k)-h)*L)};M.push([P(G),Dt((m-u)*L),P(ie),Dt((m-u)*L+ce),"阳台"]),S.push({group:-1})}}}let J={name:"我的户型",rooms:M,edits:{}};for(let U of Cs(J)){if(U.i===z){U.len>1.1&&(J.edits[U.key]={type:"窗"});continue}let G=U.c/L+(U.a?h:u),K=U.left/L+(U.a?u:h),ie=U.right/L+(U.a?u:h);if(U.j>=0&&S[U.i].group===S[U.j].group){J.edits[U.key]={type:"通"};continue}let Z=p(U.a,G,K,ie),ce=0,P=.5,k=!1;for(let I=0;I<Z.length;I++){if(Z[I]>.5)continue;let O=I;for(;I<Z.length&&Z[I]<.51;)I++;let X=I-O;if(X<Tt(8,.49/L)||X<=ce)continue;let Q=0,ee=0,W=0;for(let oe=O;oe<I;oe++){let A=-12;for(let Me=-4;Me<=4;Me++)t[g(U.a,K+oe,G+Me)]&&(Me-A>=2&&A>-10&&Q++,A=Me);for(let Me=4;Me<zt(X,26);Me++)if(t[g(U.a,K+oe,G+Me)]||t[g(U.a,K+oe,G-Me)]){ee++;break}r?.[g(U.a,K+oe,G)]===(U.j<0?3:2)&&W++}X>Z.length*.91&&W<X*.4||(ce=X+(ee>X*.38||Q>X*.3?3:0),P=(O+I)*.5/Z.length,k=Q>X*.28)}U.j===z&&U.len>1?J.edits[U.key]={type:"门",at:P}:ce&&U.len>=.95?J.edits[U.key]={type:U.j<0?"窗":"门",at:P,double:k}:U.j<0&&(J.edits[U.key]={type:"墙"})}return _o(J),J}async function qf(i,e,t,n,s){let r=new Uint8Array(e*t),o=new Uint32Array(256),a=0;for(let y=0;y<r.length;y++){let[_,v,S]=[i[4*y],i[4*y+1],i[4*y+2]];r[y]=77*_+150*v+29*S>>8,o[r[y]]++,Tt(_,v,S)-zt(_,v,S)>26&&a++}let c=0,l=0;for(let y=0,_=0;y<256;y++)_+=o[y],_<r.length*.016&&(l=y),_<r.length*.83&&(c=y);if(c-l<53)throw Error(Ln);let f=Gf(r,e,t);if(f.torn)throw Error(Ln);if(f.angle&&s)return s(null,f.angle);let h=gn(l+(c-l)*.33,74,175),u=r.map(y=>+(y<h));if(u[0]&&u[e-1]&&u[e*(t-1)]){let y=[0],_=r[0];for(u[0]=0;y.length;){let v=y.pop();for(let S of[v-1,v+1,v-e,v+e])u[S]&&Es(r[S]-_)<23&&(u[S]=0,y.push(S))}}let d=a>r.length*.046||c<227||l>103,m,x="几何",g=(y,_)=>{try{return d_(e,t,y,r,i,_)}catch(v){if([Ln,"新房间请紧挨小屋画，留出一扇门的宽度","房间太窄了，稍微拉宽一点","请一次画一套小屋，最多二十四间"].includes(v.message))return null;throw v}};if((!d||!n)&&(m=g(u)),!m&&n){let y=await n(),_=Float32Array.from(r,(T,R)=>!u[R]&&T<h?0:gn((c-T)/(c-l),0,1)),v=Wf(_,e,t,y),S=u.map((T,R)=>+(v[R]===1&&_[R]>.34||T&&_[R]>.74));m=g(S,v),x="增强"}let p=Hf(i,e,t,r)[0];if(p){let[y,_,v,S]=p.box;if(s&&(v-y)*(S-_)<e*t*.29&&zt(v-y,S-_)>64){let L=await s(p.box);if(L)return L}let T=m&&Tt(...m.rooms.map(L=>L[2])),R=m&&Tt(...m.rooms.map(L=>L[3]));(!m||m.rooms.length>8||Es(Math.log(T/R*(S-_)/(v-y)))>.38)&&(m=p.p,x=p.paint?"色块":"墙线")}if(!m)throw Error(Ln);return{p:Sh(m),mode:x}}async function Yf(i,e){let t=new Image,n=URL.createObjectURL(i);try{await new Promise((l,f)=>{t.onload=l,t.onerror=()=>f(Error("打不开这张图，请换一张清楚的图片")),t.src=n});let s=document.createElement("canvas"),r=420/Tt(t.width,t.height),o=s.width=Tt(1,Hn(t.width*r)),a=s.height=Tt(1,Hn(t.height*r)),c=s.getContext("2d");return c.fillStyle="white",c.fillRect(0,0,o,a),c.imageSmoothingQuality="high",c.drawImage(t,0,0,o,a),await qf(c.getImageData(0,0,o,a).data,o,a,e,async(l,f)=>{if(f)c.fillRect(0,0,o,a),c.translate(o/2,a/2),c.rotate(-Math.atan(f)),c.drawImage(t,-o/2,-a/2,o,a);else{let[h,u,d,m]=l,x=Tt(d-h,m-u)*.16,g=Tt(0,h-x),p=Tt(0,u-x),y=zt(o,d+x)-g,_=zt(a,m+x)-p;s.width=Hn(420*y/Tt(y,_)),s.height=Hn(420*_/Tt(y,_)),c.imageSmoothingQuality="high",c.fillStyle="white",c.fillRect(0,0,s.width,s.height),c.drawImage(t,g/r,p/r,y/r,_/r,0,0,s.width,s.height)}try{let h=c.getImageData(0,0,s.width,s.height),u=await qf(h.data,s.width,s.height,e);return u.mode=(f?"校正":"裁剪")+"·"+u.mode,u}catch(h){if(h.message!==Ln||f)throw h;return null}})}finally{URL.revokeObjectURL(n)}}var Mt=i=>document.getElementById(i),Ai=Mt("stage"),dr=Mt("drawing"),Ki=Mt("editor"),ho=Mt("library"),Zf=Mt("hud"),Ci=(i,e)=>Mt(i).addEventListener("click",e),Jf;function Ri(i){Mt("notice").textContent=i,Mt("notice").hidden=!1,clearTimeout(Jf),Jf=setTimeout(()=>Mt("notice").hidden=!0,3400)}async function p_(){let i=window.loading;if(!Ai.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"}))throw Error("当前设备暂时不支持立体画面");i.step(9,"整理户型"),await i.paint();let e=await kf(Ai,i.step);i.step(60,"摆放沙发和餐桌"),await i.paint();let t=gr(Pi(0)),n=new Set;for(let W of t.items){let oe=W.kind+W.index;n.has(oe)||(e.prepare(W),n.add(oe),n.size%3===1&&(i.step(60+Math.floor(n.size/t.items.length*19),"铺床与摆放家具"),await i.paint()))}let s=0,r=0,o,a=!1,c=0,l,f,h,u,d,m=!1,x=0,g=0,p=!1,y=!0,_=.638,v=.692,S=1,T=[],R=new Set,L=new Map,M={拖墙:"按住墙，往旁边拖",涂房:"在空白处紧贴外墙拉一间，或在屋里划分",擦墙:"划过两间卧室中间的墙，试试打通",开门:"点一下隔墙，换个地方开门",开窗:"点一下外墙，装上落地窗"};function b(W){u=ih(dr,f,{eye:m?d:null,...W}),Mt("undo").disabled=!T.length,Mt("title").textContent=l.name}function E(){Zf.classList.toggle("dim",m||x===2),Zf.classList.toggle("editing",!Ki.hidden),Mt("walk").textContent=m?"看全屋":"走进去",Mt("edit").classList.toggle("active",!Ki.hidden),Mt("start").textContent=m?"拖动画面看四周 · 推动圆盘走动":"拖入一张户型图，或选一套直接改",Mt("stick").hidden=!m,y=!0}function D(W){Ki.hidden=!W,ho.hidden=!0,b(),E()}function F(W,oe=!1,A=!0){let Me=gr(W);A&&l&&(T.push(l),T.length>30&&T.shift()),oe||(m=!1,c=0,_=.638,v=.692,S=1),(!oe||!d||!Me.clear(d))&&(d=Lc(Me)),l=W,f=Me,p=oe,g=oe&&q&&h==="拖墙"?.6:.04,e.build(Me,oe),b(),E(),I()}function B(W){h=W,Mt("hint").textContent=M[W];for(let oe of Mt("tools").children)oe.classList.toggle("active",oe.textContent===W)}for(let W of Object.keys(M)){let oe=document.createElement("button");oe.textContent=W,oe.addEventListener("click",()=>B(W)),Mt("tools").append(oe)}B("擦墙"),go.forEach(([W],oe)=>{let A=document.createElement("button"),Me=document.createElement("canvas");Me.width=225,Me.height=148,ih(Me,oe===0?t:gr(Pi(oe)),{tiny:!0}),A.append(Me,document.createTextNode(W)),Mt("plans").append(A),A.addEventListener("click",()=>{F(Pi(oe)),D(!0),B(oe===7?"涂房":"擦墙")})}),Ci("choose",()=>{Ki.hidden=!0,ho.hidden=!ho.hidden,E()}),Ci("hide",()=>ho.hidden=!0),Ci("edit",()=>D(Ki.hidden)),Ci("fold",()=>D(!1)),Ci("undo",()=>{T.length&&F(T.pop(),!0,!1)}),Ci("walk",()=>{m=!m,R.clear(),D(!1)}),Array.from(Mt("styles").children).forEach((W,oe)=>{W.classList.toggle("active",oe===0),W.addEventListener("click",()=>{Mt("styles").children[x].classList.remove("active"),W.classList.add("active"),e.theme(x=oe),E()})});let q;dr.addEventListener("pointerdown",W=>{let oe=u.point(W),A=h==="涂房"?oe:Ic(f.walls,oe,h);if(!A){Ri("先涂一间新房，再来改隔墙");return}if(!Array.isArray(A)&&h!=="擦墙"&&Math.hypot(A.c-oe[A.b],Math.max(0,A.left-oe[A.a],oe[A.a]-A.right))*u.scale>52){Ri(M[h]);return}dr.setPointerCapture(W.pointerId),q={id:W.pointerId,start:oe,s:A,before:l,plot:u,frame:f.bounds}});function z(W,oe){let A=q,Me=0;if(!A||W.pointerId!==A.id)return;let be=A.plot.point(W);if(!oe&&h!=="拖墙"){h==="涂房"&&b({ghost:[A.start,be]});return}try{let Ee=A.s;if(h==="擦墙"){let de=[(be[0]+A.start[0])/2,(be[1]+A.start[1])/2];if(Ee=Ic(f.walls,de,h),Math.hypot(Ee.c-de[Ee.b],Math.max(0,Ee.left-de[Ee.a],de[Ee.a]-Ee.right))*u.scale>64)throw Error("请划过两间房中间的墙")}if(h==="拖墙"&&A.last===Math.round(be[Ee.b]*10)){oe&&l!==A.before&&(T.push(A.before),b());return}let Te=vo(A.before,Ee,h,be);h==="拖墙"&&(A.last=Math.round(be[Ee.b]*10)),oe?(T.push(A.before),T.length>30&&T.shift(),F(Te,!0,!1),h==="擦墙"&&Ri(Te.rooms.some(de=>de[4]==="套房")?"阳光套房，打通了":"隔墙打通了")):(F(Te,!0,!1),b({frame:A.frame}))}catch(Ee){oe&&(l!==A.before&&F(A.before,!0,!1),Ri(Ee.message),b())}finally{oe&&(q=null)}}dr.addEventListener("pointermove",W=>z(W,!1)),dr.addEventListener("pointerup",W=>z(W,!0)),dr.addEventListener("pointercancel",()=>{q&&F(q.before,!0,!1),q=null});let J=0,U=0,G=Mt("stick");function K(W){let oe=G.getBoundingClientRect(),A=W.clientX-oe.left-oe.width/2,Me=W.clientY-oe.top-oe.height/2,be=Math.max(34,Math.hypot(A,Me));J=A/be,U=Me/be,G.firstChild.style.transform="translate("+J*32+"px,"+U*32+"px)"}G.addEventListener("pointerdown",W=>{G.setPointerCapture(W.pointerId),K(W)}),G.addEventListener("pointermove",W=>{G.hasPointerCapture(W.pointerId)&&K(W)});function ie(){R.clear(),L.clear(),J=U=0,G.firstChild.style.transform=""}G.addEventListener("lostpointercapture",ie),addEventListener("blur",ie),addEventListener("keydown",W=>R.add(W.key.toLowerCase())),addEventListener("keyup",W=>R.delete(W.key.toLowerCase())),Ai.addEventListener("pointerdown",W=>{ho.hidden=!0,Ai.setPointerCapture(W.pointerId),L.set(W.pointerId,W)}),Ai.addEventListener("pointermove",W=>{let oe=L.get(W.pointerId);if(!oe)return;let A=W.clientX-oe.clientX,Me=W.clientY-oe.clientY;if(m)d[2]-=A*.005,d[3]=gn(d[3]-Me*.005,-1.13,.91),b();else if(L.size===2){let be=Array.from(L.values()).find(Te=>Te.pointerId!==W.pointerId),Ee=Te=>Math.hypot(Te.clientX-be.clientX,Te.clientY-be.clientY);S=gn(S*Ee(W)/Math.max(1,Ee(oe)),.54,3.6)}else _-=A*.006,v=gn(v+Me*.005,.27,1.565);L.set(W.pointerId,W),y=!0}),Ai.addEventListener("lostpointercapture",W=>L.delete(W.pointerId)),Ai.addEventListener("wheel",W=>{S=gn(S*Math.exp(-W.deltaY*.001),.54,3.6),y=!0});function Z(W){let oe=(Ae,We)=>Number(R.has(Ae)||R.has(We)),A=J+oe("d","arrowright")-oe("a","arrowleft"),Me=U+oe("s","arrowdown")-oe("w","arrowup");if(!A&&!Me)return;let be=Math.sin(d[2]),Ee=Math.cos(d[2]),Te=W*2.1/Math.max(1,Math.hypot(A,Me)),[de,me]=bh(f,d,(A*Ee+Me*be)*Te,(Me*Ee-A*be)*Te);d[0]=de,d[1]=me,y=!0,Ki.hidden||b()}let ce=0;{let W=Mt("file");async function oe(A){if(!A)return;let Me=++ce,be=performance.now();try{if(A.size>30*1024*1024||!/^image\/(jpeg|png|webp|avif|bmp)$/i.test(A.type))throw Error("请选择三十兆以内的清晰户型图片");Ri("正在本机读图…");let Ee=await Yf(A,async()=>(await import("./part-JBGORQZB.js")).default);if(Me!==ce)return;F(Ee.p),D(!0),B("拖墙");let Te=Math.round(performance.now()-be);Ri("已按户型图生成初稿，可点「改格局」2 秒拖墙微调 · "+Te+" 毫秒")}catch(Ee){if(Me!==ce)return;D(!0),B("涂房"),Ri(Ee.message&&/^[\u4e00-\u9fff]/.test(Ee.message)?Ee.message:"没能读图，换张图或试试手涂")}}Ci("import",()=>{try{W.click()}catch(A){Ri("这里暂时选不了图片，请挑一套户型改"),console.warn(A)}}),W.addEventListener("change",()=>{oe(W.files[0]),W.value=""}),addEventListener("dragover",A=>A.preventDefault()),addEventListener("drop",A=>{A.preventDefault(),oe(A.dataTransfer.files[0])}),Ci("gallery",()=>{window.location.href="./gallery.html"}),Ci("save",async()=>{try{I(!0);let A=Ai.toDataURL("image/png");y=!0;{let Me=document.createElement("a");Me.download="杏窗小筑.png",Me.href=A,Me.click()}}catch(A){Ri("没有保存，请检查相册权限后重试"),console.warn(A)}})}let P=2.5;function k(){e.resize(innerWidth,innerHeight,Math.min(P,devicePixelRatio,Math.sqrt(36e5/(innerWidth*innerHeight)))),y=!0}addEventListener("resize",k),k();function I(W=!1){let oe=!W&&!Ki.hidden,A=innerWidth<=800||innerHeight<=626,Me=Ki.getBoundingClientRect(),be=oe&&A&&innerHeight>530,Ee=oe&&!be?Me.right+6:6,Te=A?Mt("actions").getBoundingClientRect().bottom+4:84,de=be?Me.top-6:Mt("bottom").getBoundingClientRect().top-5,me=W?[-1,-1,1,1]:[Ee*2/innerWidth-1,Te*2/innerHeight-1,1-12/innerWidth,de*2/innerHeight-1];e.orbit(_,v,S),e.draw({inside:m,eye:d,age:g,edit:p,viewport:me,fly:c*c*(3-2*c),fit:S}),y=!1}F(Pi(0)),D(!1),e.theme(0),i.step(83,"让阳光照进来"),await i.paint(),e.prepare({kind:"seat",index:0}),e.prepare({kind:"tea",index:1}),e.draw({inside:!0,eye:d}),i.step(91,"看一眼窗外"),await i.paint(),F(vo(Pi(0),f.walls.find(W=>W.i===0&&W.j===1),"擦墙"),!0,!1),e.draw({inside:!0,eye:d}),await i.paint(),F(Pi(0),!1,!1),g=1,I(),i.step(98,"准备第一眼"),await i.paint(),g=a?1:0,await i.ready();let O=performance.now(),X=[],Q=O;function ee(W){let oe=W-Q,A=gn(oe*.001,0,.06);Q=W,document.hidden||(m&&c===1&&!a&&Z(A),c!==+m&&(c=gn(c+(m?1:-1)*A/1.02,0,1),y=!0),y||g<.62?(g+=A,I(),P>1.75&&devicePixelRatio>1.75&&W-O>2e3&&(oe>250?X.length=0:(X.push(oe),X.length>45&&X.shift(),X.length===45&&X.reduce((Me,be)=>Me+be)>1080&&(P=1.75,k())))):X.length=0),requestAnimationFrame(ee)}document.addEventListener("visibilitychange",()=>{ie(),y=!0}),Ai.addEventListener("webglcontextlost",W=>{W.preventDefault(),ie(),i.fail("画面暂停，请重新载入")}),requestAnimationFrame(ee)}p_().catch(i=>window.loading.fail(i));

/* Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
