(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Zl="180",Jl=0,Ya=1,$l=2,el=1,Ql=2,In=3,Fn=0,Gt=1,qt=2,ei=0,Gi=1,vo=2,Ka=3,ja=4,eu=5,pi=100,tu=101,nu=102,iu=103,ru=104,su=200,ou=201,au=202,cu=203,_o=204,xo=205,lu=206,uu=207,hu=208,fu=209,du=210,pu=211,mu=212,gu=213,vu=214,Mo=0,yo=1,So=2,Yi=3,bo=4,Eo=5,wo=6,To=7,tl=0,_u=1,xu=2,ti=0,Mu=1,yu=2,Su=3,bu=4,Eu=5,wu=6,Tu=7,nl=300,Ki=301,ji=302,Ao=303,Ro=304,bs=306,Er=1e3,_i=1001,xs=1002,rn=1003,Au=1004,Fr=1005,Yt=1006,Cs=1007,Qn=1008,zn=1009,il=1010,rl=1011,wr=1012,da=1013,ri=1014,vn=1015,Lr=1016,pa=1017,ma=1018,Tr=1020,sl=35902,ol=35899,al=1021,cl=1022,hn=1023,Ar=1026,Rr=1027,ga=1028,va=1029,ll=1030,_a=1031,xa=1033,ps=33776,ms=33777,gs=33778,vs=33779,Co=35840,Po=35841,Do=35842,Lo=35843,Uo=36196,Io=37492,No=37496,Oo=37808,Fo=37809,zo=37810,Bo=37811,ko=37812,Ho=37813,Vo=37814,Go=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,Ko=37820,jo=37821,Zo=36492,Jo=36494,$o=36495,Qo=36283,ea=36284,ta=36285,na=36286,Ru=3200,Cu=3201,Pu=0,Du=1,Jn="",Vt="srgb",Zi="srgb-linear",Ms="linear",ft="srgb",Si=7680,Za=519,Lu=512,Uu=513,Iu=514,Ma=515,Nu=516,Ou=517,Fu=518,zu=519,ia=35044,Ja="300 es",wn=2e3,ys=2001;class er{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ps=Math.PI/180,ra=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Bu(i,e){return(i%e+e)%e}function Ds(i,e,t){return(1-t)*i+t*e}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ur{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const E=Math.sqrt(_),w=Math.atan2(E,p*y);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const x=a*y;if(c=c*m+f*x,l=l*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($a.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($a.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ls.copy(this).projectOnVector(e),this.sub(Ls)}reflect(e){return this.sub(Ls.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ls=new I,$a=new Ur;class Xe{constructor(e,t,n,r,s,o,a,c,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],y=r[1],_=r[4],x=r[7],E=r[2],w=r[5],A=r[8];return s[0]=o*v+a*y+c*E,s[3]=o*m+a*_+c*w,s[6]=o*p+a*x+c*A,s[1]=l*v+h*y+u*E,s[4]=l*m+h*_+u*w,s[7]=l*p+h*x+u*A,s[2]=f*v+d*y+g*E,s[5]=f*m+d*_+g*w,s[8]=f*p+d*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Us.makeScale(e,t)),this}rotate(e){return this.premultiply(Us.makeRotation(-e)),this}translate(e,t){return this.premultiply(Us.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Us=new Xe;function ul(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cr(i){return document.createElement(i)}function ku(){const i=Cr("canvas");return i.style.display="block",i}const Qa={};function Pr(i){i in Qa||(Qa[i]=!0,console.warn(i))}function Hu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const ec=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vu(){const i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Jn?Ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:e,whitePoint:n,transfer:Ms,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}const st=Vu();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bi;class Gu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bi===void 0&&(bi=Cr("canvas")),bi.width=e.width,bi.height=e.height;const r=bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=On(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wu=0;class ya{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Is(r[o].image)):s.push(Is(r[o]))}else s=Is(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Is(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xu=0;const Ns=new I;class It extends er{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=_i,r=_i,s=Yt,o=Qn,a=hn,c=zn,l=It.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ni(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ns).x}get height(){return this.source.getSize(Ns).y}get depth(){return this.source.getSize(Ns).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Er:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Er:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=nl;It.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,r=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(d+1)/2,E=(p+1)/2,w=(h+f)/4,A=(u+v)/4,C=(g+m)/4;return _>x&&_>E?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=w/n,s=A/n):x>E?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=w/r,s=C/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=A/s,r=C/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qu extends er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new It(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class hl extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yu extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(s,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),Br.subVectors(this.max,ar),Ei.subVectors(e.a,ar),wi.subVectors(e.b,ar),Ti.subVectors(e.c,ar),Wn.subVectors(wi,Ei),Xn.subVectors(Ti,wi),ai.subVectors(Ei,Ti);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return!Os(t,Ei,wi,Ti,Br)||(t=[1,0,0,0,1,0,0,0,1],!Os(t,Ei,wi,Ti,Br))?!1:(kr.crossVectors(Wn,Xn),t=[kr.x,kr.y,kr.z],Os(t,Ei,wi,Ti,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Cn=[new I,new I,new I,new I,new I,new I,new I,new I],pn=new I,zr=new Mi,Ei=new I,wi=new I,Ti=new I,Wn=new I,Xn=new I,ai=new I,ar=new I,Br=new I,kr=new I,ci=new I;function Os(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ci.fromArray(i,s);const a=r.x*Math.abs(ci.x)+r.y*Math.abs(ci.y)+r.z*Math.abs(ci.z),c=e.dot(ci),l=t.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ku=new Mi,cr=new I,Fs=new I;class tr{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ku.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);const t=cr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(cr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Fs)),this.expandByPoint(cr.copy(e.center).sub(Fs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Pn=new I,zs=new I,Hr=new I,qn=new I,Bs=new I,Vr=new I,ks=new I;class fl{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zs.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(zs);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Hr),a=qn.dot(this.direction),c=-qn.dot(Hr),l=qn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(zs).addScaledVector(Hr,f),d}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);const n=Pn.dot(this.direction),r=Pn.dot(Pn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,r,s){Bs.subVectors(t,e),Vr.subVectors(n,e),ks.crossVectors(Bs,Vr);let o=this.direction.dot(ks),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,e);const c=a*this.direction.dot(Vr.crossVectors(qn,Vr));if(c<0)return null;const l=a*this.direction.dot(Bs.cross(qn));if(l<0||c+l>o)return null;const h=-a*qn.dot(ks);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,r,s,o,a,c,l,h,u,f,d,g,v,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,f,d,g,v,m)}set(e,t,n,r,s,o,a,c,l,h,u,f,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ai.setFromMatrixColumn(e,0).length(),s=1/Ai.setFromMatrixColumn(e,1).length(),o=1/Ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ju,e,Zu)}lookAt(e,t,n){const r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Yn.crossVectors(n,$t),Yn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Yn.crossVectors(n,$t)),Yn.normalize(),Gr.crossVectors($t,Yn),r[0]=Yn.x,r[4]=Gr.x,r[8]=$t.x,r[1]=Yn.y,r[5]=Gr.y,r[9]=$t.y,r[2]=Yn.z,r[6]=Gr.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],_=n[7],x=n[11],E=n[15],w=r[0],A=r[4],C=r[8],S=r[12],M=r[1],R=r[5],L=r[9],U=r[13],O=r[2],W=r[6],B=r[10],$=r[14],G=r[3],K=r[7],te=r[11],re=r[15];return s[0]=o*w+a*M+c*O+l*G,s[4]=o*A+a*R+c*W+l*K,s[8]=o*C+a*L+c*B+l*te,s[12]=o*S+a*U+c*$+l*re,s[1]=h*w+u*M+f*O+d*G,s[5]=h*A+u*R+f*W+d*K,s[9]=h*C+u*L+f*B+d*te,s[13]=h*S+u*U+f*$+d*re,s[2]=g*w+v*M+m*O+p*G,s[6]=g*A+v*R+m*W+p*K,s[10]=g*C+v*L+m*B+p*te,s[14]=g*S+v*U+m*$+p*re,s[3]=y*w+_*M+x*O+E*G,s[7]=y*A+_*R+x*W+E*K,s[11]=y*C+_*L+x*B+E*te,s[15]=y*S+_*U+x*$+E*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+m*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*l-v*f*l+v*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,x=h*v*l-g*u*l+g*a*d-o*v*d-h*a*p+o*u*p,E=g*u*c-h*v*c-g*a*f+o*v*f+h*a*m-o*u*m,w=t*y+n*_+r*x+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=y*A,e[1]=(v*f*s-u*m*s-v*r*d+n*m*d+u*r*p-n*f*p)*A,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*A,e[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*A,e[4]=_*A,e[5]=(h*m*s-g*f*s+g*r*d-t*m*d-h*r*p+t*f*p)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*A,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*A,e[8]=x*A,e[9]=(g*u*s-h*v*s-g*n*d+t*v*d+h*n*p-t*u*p)*A,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*A,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=E*A,e[13]=(h*v*r-g*u*r+g*n*f-t*v*f-h*n*m+t*u*m)*A,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*A,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,v=o*h,m=o*u,p=a*u,y=c*l,_=c*h,x=c*u,E=n.x,w=n.y,A=n.z;return r[0]=(1-(v+p))*E,r[1]=(d+x)*E,r[2]=(g-_)*E,r[3]=0,r[4]=(d-x)*w,r[5]=(1-(f+p))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(g+_)*A,r[9]=(m-y)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ai.set(r[0],r[1],r[2]).length();const o=Ai.set(r[4],r[5],r[6]).length(),a=Ai.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],mn.copy(this);const l=1/s,h=1/o,u=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=wn,c=!1){const l=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===wn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ys)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=wn,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===wn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===ys)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ai=new I,mn=new ct,ju=new I(0,0,0),Zu=new I(1,1,1),Yn=new I,Gr=new I,$t=new I,nc=new ct,ic=new Ur;class kn{constructor(e=0,t=0,n=0,r=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ic.setFromEuler(this),this.setFromQuaternion(ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class dl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ju=0;const rc=new I,Ri=new Ur,Dn=new ct,Wr=new I,lr=new I,$u=new I,Qu=new Ur,sc=new I(1,0,0),oc=new I(0,1,0),ac=new I(0,0,1),cc={type:"added"},eh={type:"removed"},Ci={type:"childadded",child:null},Hs={type:"childremoved",child:null};class zt extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new I,t=new kn,n=new Ur,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new Xe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(oc,e)}rotateZ(e){return this.rotateOnAxis(ac,e)}translateOnAxis(e,t){return rc.copy(e).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(oc,e)}translateZ(e){return this.translateOnAxis(ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(lr,Wr,this.up):Dn.lookAt(Wr,lr,this.up),this.quaternion.setFromRotationMatrix(Dn),r&&(Dn.extractRotation(r.matrixWorld),Ri.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cc),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eh),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cc),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,$u),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}zt.DEFAULT_UP=new I(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new I,Ln=new I,Vs=new I,Un=new I,Pi=new I,Di=new I,lc=new I,Gs=new I,Ws=new I,Xs=new I,qs=new pt,Ys=new pt,Ks=new pt;class un{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gn.subVectors(e,t),r.cross(gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){gn.subVectors(r,t),Ln.subVectors(n,t),Vs.subVectors(e,t);const o=gn.dot(gn),a=gn.dot(Ln),c=gn.dot(Vs),l=Ln.dot(Ln),h=Ln.dot(Vs),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return qs.setScalar(0),Ys.setScalar(0),Ks.setScalar(0),qs.fromBufferAttribute(e,t),Ys.fromBufferAttribute(e,n),Ks.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(qs,s.x),o.addScaledVector(Ys,s.y),o.addScaledVector(Ks,s.z),o}static isFrontFacing(e,t,n,r){return gn.subVectors(n,t),Ln.subVectors(e,t),gn.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),gn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return un.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Pi.subVectors(r,n),Di.subVectors(s,n),Gs.subVectors(e,n);const c=Pi.dot(Gs),l=Di.dot(Gs);if(c<=0&&l<=0)return t.copy(n);Ws.subVectors(e,r);const h=Pi.dot(Ws),u=Di.dot(Ws);if(h>=0&&u<=h)return t.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Pi,o);Xs.subVectors(e,s);const d=Pi.dot(Xs),g=Di.dot(Xs);if(g>=0&&d<=g)return t.copy(s);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Di,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return lc.subVectors(s,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(lc,a);const p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Pi,o).addScaledVector(Di,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function js(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=Bu(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=js(o,s,e+1/3),this.g=js(o,s,e),this.b=js(o,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=pl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return st.workingToColorSpace(Ft.copy(this),e),Math.round(Qe(Ft.r*255,0,255))*65536+Math.round(Qe(Ft.g*255,0,255))*256+Math.round(Qe(Ft.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Ft.copy(this),t);const n=Ft.r,r=Ft.g,s=Ft.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Vt){st.workingToColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,r=Ft.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Xr);const n=Ds(Kn.h,Xr.h,t),r=Ds(Kn.s,Xr.s,t),s=Ds(Kn.l,Xr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new nt;nt.NAMES=pl;let th=0;class nr extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Gi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=xo,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xi extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new I,qr=new Me;let nh=0;class jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ia&&(e.usage=this.usage),e}}class ml extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class gl extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class it extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ih=0;const cn=new ct,Zs=new zt,Li=new I,Qt=new Mi,ur=new Mi,Lt=new I;class Tt extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ul(e)?gl:ml)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Zs.lookAt(e),Zs.updateMatrix(),this.applyMatrix4(Zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(Qt.min,ur.min),Qt.expandByPoint(Lt),Lt.addVectors(Qt.max,ur.max),Qt.expandByPoint(Lt)):(Qt.expandByPoint(ur.min),Qt.expandByPoint(ur.max))}Qt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Lt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Lt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Lt.fromBufferAttribute(a,l),c&&(Li.fromBufferAttribute(e,l),Lt.add(Li)),r=Math.max(r,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,u=new I,f=new Me,d=new Me,g=new Me,v=new I,m=new I;function p(C,S,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(v),a[S].add(v),a[M].add(v),c[C].add(m),c[S].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){const M=y[C],R=M.start,L=M.count;for(let U=R,O=R+L;U<O;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new I,x=new I,E=new I,w=new I;function A(C){E.fromBufferAttribute(r,C),w.copy(E);const S=a[C];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(w,S);const R=x.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,R)}for(let C=0,S=y.length;C<S;++C){const M=y[C],R=M.start,L=M.count;for(let U=R,O=R+L;U<O;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new jt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uc=new ct,li=new fl,Yr=new tr,hc=new I,Kr=new I,jr=new I,Zr=new I,Js=new I,Jr=new I,fc=new I,$r=new I;class bt extends zt{constructor(e=new Tt,t=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Jr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(Js.fromBufferAttribute(u,e),o?Jr.addScaledVector(Js,h):Jr.addScaledVector(Js.sub(t),h))}t.add(Jr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),li.copy(e.ray).recast(e.near),!(Yr.containsPoint(li.origin)===!1&&(li.intersectSphere(Yr,hc)===null||li.origin.distanceToSquared(hc)>(e.far-e.near)**2))&&(uc.copy(s).invert(),li.copy(e.ray).applyMatrix4(uc),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,E=_;x<E;x+=3){const w=a.getX(x),A=a.getX(x+1),C=a.getX(x+2);r=Qr(this,p,e,n,l,h,u,w,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);r=Qr(this,o,e,n,l,h,u,y,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,E=_;x<E;x+=3){const w=x,A=x+1,C=x+2;r=Qr(this,p,e,n,l,h,u,w,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=m,_=m+1,x=m+2;r=Qr(this,o,e,n,l,h,u,y,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function rh(i,e,t,n,r,s,o,a){let c;if(e.side===Gt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Fn,a),c===null)return null;$r.copy(a),$r.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo($r);return l<t.near||l>t.far?null:{distance:l,point:$r.clone(),object:i}}function Qr(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Kr),i.getVertexPosition(c,jr),i.getVertexPosition(l,Zr);const h=rh(i,e,t,n,Kr,jr,Zr,fc);if(h){const u=new I;un.getBarycoord(fc,Kr,jr,Zr,u),r&&(h.uv=un.getInterpolatedAttribute(r,a,c,l,u,new Me)),s&&(h.uv1=un.getInterpolatedAttribute(s,a,c,l,u,new Me)),o&&(h.normal=un.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};un.getNormal(Kr,jr,Zr,f.normal),h.face=f,h.barycoord=u}return h}class An extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function g(v,m,p,y,_,x,E,w,A,C,S){const M=x/A,R=E/C,L=x/2,U=E/2,O=w/2,W=A+1,B=C+1;let $=0,G=0;const K=new I;for(let te=0;te<B;te++){const re=te*R-U;for(let Ee=0;Ee<W;Ee++){const Ue=Ee*M-L;K[v]=Ue*y,K[m]=re*_,K[p]=O,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(Ee/A),u.push(1-te/C),$+=1}}for(let te=0;te<C;te++)for(let re=0;re<A;re++){const Ee=f+re+W*te,Ue=f+re+W*(te+1),He=f+(re+1)+W*(te+1),Fe=f+(re+1)+W*te;c.push(Ee,Ue,Fe),c.push(Ue,He,Fe),G+=6}a.addGroup(d,G,S),d+=G,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=Ji(i[t]);for(const r in n)e[r]=n[r]}return e}function sh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const oh={clone:Ji,merge:Ht};var ah=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ch=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nt extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ah,this.fragmentShader=ch,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=sh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _l extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new I,dc=new Me,pc=new Me;class en extends _l{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,dc,pc),t.subVectors(pc,dc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ui=-90,Ii=1;class lh extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new en(Ui,Ii,e,t);r.layers=this.layers,this.add(r);const s=new en(Ui,Ii,e,t);s.layers=this.layers,this.add(s);const o=new en(Ui,Ii,e,t);o.layers=this.layers,this.add(o);const a=new en(Ui,Ii,e,t);a.layers=this.layers,this.add(a);const c=new en(Ui,Ii,e,t);c.layers=this.layers,this.add(c);const l=new en(Ui,Ii,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xl extends It{constructor(e=[],t=Ki,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uh extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new An(5,5,5),s=new Nt({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:ei});s.uniforms.tEquirect.value=t;const o=new bt(r,s),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Yt),new lh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class nn extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hh={type:"move"};class $s{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hh)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class fh extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ml{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ia,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kt=new I;class $i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yl extends nr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ni;const hr=new I,Oi=new I,Fi=new I,zi=new Me,fr=new Me,Sl=new ct,es=new I,dr=new I,ts=new I,mc=new Me,Qs=new Me,gc=new Me;class dh extends zt{constructor(e=new yl){if(super(),this.isSprite=!0,this.type="Sprite",Ni===void 0){Ni=new Tt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ml(t,5);Ni.setIndex([0,1,2,0,2,3]),Ni.setAttribute("position",new $i(n,3,0,!1)),Ni.setAttribute("uv",new $i(n,2,3,!1))}this.geometry=Ni,this.material=e,this.center=new Me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Sl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Fi.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;ns(es.set(-.5,-.5,0),Fi,o,Oi,r,s),ns(dr.set(.5,-.5,0),Fi,o,Oi,r,s),ns(ts.set(.5,.5,0),Fi,o,Oi,r,s),mc.set(0,0),Qs.set(1,0),gc.set(1,1);let a=e.ray.intersectTriangle(es,dr,ts,!1,hr);if(a===null&&(ns(dr.set(-.5,.5,0),Fi,o,Oi,r,s),Qs.set(0,1),a=e.ray.intersectTriangle(es,ts,dr,!1,hr),a===null))return;const c=e.ray.origin.distanceTo(hr);c<e.near||c>e.far||t.push({distance:c,point:hr.clone(),uv:un.getInterpolation(hr,es,dr,ts,mc,Qs,gc,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ns(i,e,t,n,r,s){zi.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(fr.x=s*zi.x-r*zi.y,fr.y=r*zi.x+s*zi.y):fr.copy(zi),i.copy(e),i.x+=fr.x,i.y+=fr.y,i.applyMatrix4(Sl)}class bl extends It{constructor(e=null,t=1,n=1,r,s,o,a,c,l=rn,h=rn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vc extends jt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bi=new ct,_c=new ct,is=[],xc=new Mi,ph=new ct,pr=new bt,mr=new tr;class mh extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ph)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),xc.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(xc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),mr.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Bi),_c.multiplyMatrices(n,Bi),pr.matrixWorld=_c,pr.raycast(e,is);for(let o=0,a=is.length;o<a;o++){const c=is[o];c.instanceId=s,c.object=this,t.push(c)}is.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new bl(new Float32Array(r*this.count),r,this.count,ga,vn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const eo=new I,gh=new I,vh=new Xe;class Zn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=eo.subVectors(n,t).cross(gh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(eo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||vh.getNormalMatrix(e),r=this.coplanarPoint(eo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new tr,_h=new Me(.5,.5),rs=new I;class Sa{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,s=new Zn,o=new Zn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],_=s[13],x=s[14],E=s[15];if(r[0].setComponents(l-o,d-h,p-g,E-y).normalize(),r[1].setComponents(l+o,d+h,p+g,E+y).normalize(),r[2].setComponents(l+a,d+u,p+v,E+_).normalize(),r[3].setComponents(l-a,d-u,p-v,E-_).normalize(),n)r[4].setComponents(c,f,m,x).normalize(),r[5].setComponents(l-c,d-f,p-m,E-x).normalize();else if(r[4].setComponents(l-c,d-f,p-m,E-x).normalize(),t===wn)r[5].setComponents(l+c,d+f,p+m,E+x).normalize();else if(t===ys)r[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);const t=_h.distanceTo(e.center);return ui.radius=.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(rs.x=r.normal.x>0?e.max.x:e.min.x,rs.y=r.normal.y>0?e.max.y:e.min.y,rs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xh extends nr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Mc=new ct,sa=new fl,ss=new tr,os=new I;class Mh extends zt{constructor(e=new Tt,t=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(r),ss.radius+=s,e.ray.intersectsSphere(ss)===!1)return;Mc.copy(r).invert(),sa.copy(e.ray).applyMatrix4(Mc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);os.fromBufferAttribute(u,m),yc(os,m,c,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)os.fromBufferAttribute(u,g),yc(os,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function yc(i,e,t,n,r,s,o){const a=sa.distanceSqToPoint(i);if(a<t){const c=new I;sa.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ba extends It{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ea extends It{constructor(e,t,n=ri,r,s,o,a=rn,c=rn,l,h=Ar,u=1){if(h!==Ar&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class El extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wa extends Tt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new I,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ta extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function y(){const x=new I,E=new I;let w=0;const A=(t-e)/n;for(let C=0;C<=s;C++){const S=[],M=C/s,R=M*(t-e)+e;for(let L=0;L<=r;L++){const U=L/r,O=U*c+a,W=Math.sin(O),B=Math.cos(O);E.x=R*W,E.y=-M*n+m,E.z=R*B,u.push(E.x,E.y,E.z),x.set(W,A,B).normalize(),f.push(x.x,x.y,x.z),d.push(U,1-M),S.push(g++)}v.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){const M=v[S][C],R=v[S+1][C],L=v[S+1][C+1],U=v[S][C+1];(e>0||S!==0)&&(h.push(M,R,U),w+=3),(t>0||S!==s-1)&&(h.push(R,L,U),w+=3)}l.addGroup(p,w,0),p+=w}function _(x){const E=g,w=new Me,A=new I;let C=0;const S=x===!0?e:t,M=x===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const R=g;for(let L=0;L<=r;L++){const O=L/r*c+a,W=Math.cos(O),B=Math.sin(O);A.x=S*B,A.y=m*M,A.z=S*W,u.push(A.x,A.y,A.z),f.push(0,M,0),w.x=W*.5+.5,w.y=B*.5*M+.5,d.push(w.x,w.y),g++}for(let L=0;L<r;L++){const U=E+L,O=R+L;x===!0?h.push(O,O+1,U):h.push(O+1,O,U),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Aa extends Tt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new I,x=new I,E=new I;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],x),d(t[w+2],E),c(_,x,E,y)}function c(y,_,x,E){const w=E+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const S=y.clone().lerp(x,C/w),M=_.clone().lerp(x,C/w),R=w-C;for(let L=0;L<=R;L++)L===0&&C===w?A[C][L]=S:A[C][L]=S.clone().lerp(M,L/R)}for(let C=0;C<w;C++)for(let S=0;S<2*(w-C)-1;S++){const M=Math.floor(S/2);S%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function l(y){const _=new I;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(y),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function h(){const y=new I;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const x=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(x,1-E)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],E=o[y+4],w=Math.max(_,x,E),A=Math.min(_,x,E);w>.9&&A<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){const y=new I,_=new I,x=new I,E=new I,w=new Me,A=new Me,C=new Me;for(let S=0,M=0;S<s.length;S+=9,M+=6){y.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),w.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(y).add(_).add(x).divideScalar(3);const R=m(E);v(w,M+0,y,R),v(A,M+2,_,R),v(C,M+4,x,R)}}function v(y,_,x,E){E<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.vertices,e.indices,e.radius,e.details)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Me:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,r=[],s=[],o=[],a=new I,c=new ct;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qe(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Qe(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class wl extends Hn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yh extends wl{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ra(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const as=new I,to=new Ra,no=new Ra,io=new Ra;class Tl extends Hn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(as.subVectors(r[0],r[1]).add(r[0]),l=as);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(as.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=as),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),to.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,m),no.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,m),io.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(to.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),no.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),io.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(to.calc(c),no.calc(c),io.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sc(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Sh(i,e){const t=1-i;return t*t*e}function bh(i,e){return 2*(1-i)*i*e}function Eh(i,e){return i*i*e}function xr(i,e,t,n){return Sh(i,e)+bh(i,t)+Eh(i,n)}function wh(i,e){const t=1-i;return t*t*t*e}function Th(i,e){const t=1-i;return 3*t*t*i*e}function Ah(i,e){return 3*(1-i)*i*i*e}function Rh(i,e){return i*i*i*e}function Mr(i,e,t,n,r){return wh(i,e)+Th(i,t)+Ah(i,n)+Rh(i,r)}class Ch extends Hn{constructor(e=new Me,t=new Me,n=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Me){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Mr(e,r.x,s.x,o.x,a.x),Mr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ph extends Hn{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Mr(e,r.x,s.x,o.x,a.x),Mr(e,r.y,s.y,o.y,a.y),Mr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dh extends Hn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lh extends Hn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uh extends Hn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(xr(e,r.x,s.x,o.x),xr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Al extends Hn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(xr(e,r.x,s.x,o.x),xr(e,r.y,s.y,o.y),xr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ih extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Sc(a,c.x,l.x,h.x,u.x),Sc(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Me().fromArray(r))}return this}}var Nh=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:Tl,CubicBezierCurve:Ch,CubicBezierCurve3:Ph,EllipseCurve:wl,LineCurve:Dh,LineCurve3:Lh,QuadraticBezierCurve:Uh,QuadraticBezierCurve3:Al,SplineCurve:Ih});class Ca extends Aa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ca(e.radius,e.detail)}}class Pa extends Tt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Qe(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/t,u=new I,f=new Me,d=new I,g=new I,v=new I;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=t;y++){const _=n+y*h*r,x=Math.sin(_),E=Math.cos(_);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*E,o.push(u.x,u.y,u.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);const A=c[3*w+0]*x,C=c[3*w+1],S=c[3*w+0]*E;l.push(A,C,S)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){const x=_+y*e.length,E=x,w=x+e.length,A=x+e.length+1,C=x+1;s.push(E,w,C),s.push(A,C,w)}this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.points,e.segments,e.phiStart,e.phiLength)}}class Kt extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*f-o;for(let _=0;_<l;_++){const x=_*u-s;g.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const _=y+l*p,x=y+l*(p+1),E=y+1+l*(p+1),w=y+1+l*p;d.push(_,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Es extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const w=E/t;u.x=-e*Math.cos(r+w*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(r+w*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+x,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const _=h[p][y+1],x=h[p][y],E=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(_,x,w),(p!==n-1||c<Math.PI)&&d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Da extends Tt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const v=g/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,y=(r+1)*d+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class La extends Tt{constructor(e=new Al(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new Me;let h=new I;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function v(){for(let _=0;_<t;_++)m(_);m(s===!1?t:0),y(),p()}function m(_){h=e.getPointAt(_/t,h);const x=o.normals[_],E=o.binormals[_];for(let w=0;w<=r;w++){const A=w/r*Math.PI*2,C=Math.sin(A),S=-Math.cos(A);c.x=S*x.x+C*E.x,c.y=S*x.y+C*E.y,c.z=S*x.z+C*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=r;x++){const E=(r+1)*(_-1)+(x-1),w=(r+1)*_+(x-1),A=(r+1)*_+x,C=(r+1)*(_-1)+x;g.push(E,w,C),g.push(w,A,C)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=r;x++)l.x=_/t,l.y=x/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new La(new Nh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Rl extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Oh extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ro={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Fh{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const zh=new Fh;class Ua{constructor(e){this.manager=e!==void 0?e:zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";const ki=new WeakMap;class Bh extends Ua{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ro.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=ki.get(o);u===void 0&&(u=[],ki.set(o,u)),u.push({onLoad:t,onError:r})}return o}const a=Cr("img");function c(){h(),t&&t(this);const u=ki.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ki.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),ro.remove(`image:${e}`);const f=ki.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}ki.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ro.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class kh extends Ua{constructor(e){super(e)}load(e,t,n,r){const s=new It,o=new Bh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Ia extends _l{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hh extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function bc(i,e,t,n){const r=Vh(n);switch(t){case al:return i*e;case ga:return i*e/r.components*r.byteLength;case va:return i*e/r.components*r.byteLength;case ll:return i*e*2/r.components*r.byteLength;case _a:return i*e*2/r.components*r.byteLength;case cl:return i*e*3/r.components*r.byteLength;case hn:return i*e*4/r.components*r.byteLength;case xa:return i*e*4/r.components*r.byteLength;case ps:case ms:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gs:case vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:case Lo:return Math.max(i,16)*Math.max(e,8)/4;case Co:case Do:return Math.max(i,8)*Math.max(e,8)/2;case Uo:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zo:case Jo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case ea:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ta:case na:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vh(i){switch(i){case zn:case il:return{byteLength:1,components:1};case wr:case rl:case Lr:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case ri:case da:case vn:return{byteLength:4,components:1};case sl:case ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Cl(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Gh(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xh=`#ifdef USE_ALPHAHASH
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
#endif`,qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zh=`#ifdef USE_AOMAP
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
#endif`,Jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$h=`#ifdef USE_BATCHING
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
#endif`,Qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pf=`#define PI 3.141592653589793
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
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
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
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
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
#endif`,Gf=`struct PhysicalMaterial {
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
}`,Wf=`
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ed=`#if defined( USE_POINTS_UV )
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
#endif`,td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`#ifdef USE_MORPHTARGETS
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
#endif`,ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dd=`#ifdef USE_NORMALMAP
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
#endif`,pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,md=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cd=`float getShadowMask() {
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
}`,Pd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ud=`#ifdef USE_SKINNING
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
#endif`,Id=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Od=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,Bd=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xd=`uniform sampler2D t2D;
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
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zd=`#include <common>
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
}`,Jd=`#if DEPTH_PACKING == 3200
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
}`,$d=`#define DISTANCE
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
}`,Qd=`#define DISTANCE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,ip=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,sp=`uniform vec3 diffuse;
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
}`,op=`#define LAMBERT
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
}`,ap=`#define LAMBERT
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
}`,cp=`#define MATCAP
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
}`,lp=`#define MATCAP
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
}`,up=`#define NORMAL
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
}`,hp=`#define NORMAL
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
}`,fp=`#define PHONG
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
}`,dp=`#define PHONG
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
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
}`,gp=`#define TOON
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
}`,vp=`#define TOON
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
}`,_p=`uniform float size;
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
}`,xp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,yp=`uniform vec3 color;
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
}`,Sp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Wh,alphahash_pars_fragment:Xh,alphamap_fragment:qh,alphamap_pars_fragment:Yh,alphatest_fragment:Kh,alphatest_pars_fragment:jh,aomap_fragment:Zh,aomap_pars_fragment:Jh,batching_pars_vertex:$h,batching_vertex:Qh,begin_vertex:ef,beginnormal_vertex:tf,bsdfs:nf,iridescence_fragment:rf,bumpmap_pars_fragment:sf,clipping_planes_fragment:of,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:cf,clipping_planes_vertex:lf,color_fragment:uf,color_pars_fragment:hf,color_pars_vertex:ff,color_vertex:df,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:vf,displacementmap_vertex:_f,emissivemap_fragment:xf,emissivemap_pars_fragment:Mf,colorspace_fragment:yf,colorspace_pars_fragment:Sf,envmap_fragment:bf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:wf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Ff,envmap_vertex:Af,fog_vertex:Rf,fog_pars_vertex:Cf,fog_fragment:Pf,fog_pars_fragment:Df,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:Uf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Nf,lights_pars_begin:Of,lights_toon_fragment:zf,lights_toon_pars_fragment:Bf,lights_phong_fragment:kf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:qf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:Zf,map_fragment:Jf,map_pars_fragment:$f,map_particle_fragment:Qf,map_particle_pars_fragment:ed,metalnessmap_fragment:td,metalnessmap_pars_fragment:nd,morphinstance_vertex:id,morphcolor_vertex:rd,morphnormal_vertex:sd,morphtarget_pars_vertex:od,morphtarget_vertex:ad,normal_fragment_begin:cd,normal_fragment_maps:ld,normal_pars_fragment:ud,normal_pars_vertex:hd,normal_vertex:fd,normalmap_pars_fragment:dd,clearcoat_normal_fragment_begin:pd,clearcoat_normal_fragment_maps:md,clearcoat_pars_fragment:gd,iridescence_pars_fragment:vd,opaque_fragment:_d,packing:xd,premultiplied_alpha_fragment:Md,project_vertex:yd,dithering_fragment:Sd,dithering_pars_fragment:bd,roughnessmap_fragment:Ed,roughnessmap_pars_fragment:wd,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:Ad,shadowmap_vertex:Rd,shadowmask_pars_fragment:Cd,skinbase_vertex:Pd,skinning_pars_vertex:Dd,skinning_vertex:Ld,skinnormal_vertex:Ud,specularmap_fragment:Id,specularmap_pars_fragment:Nd,tonemapping_fragment:Od,tonemapping_pars_fragment:Fd,transmission_fragment:zd,transmission_pars_fragment:Bd,uv_pars_fragment:kd,uv_pars_vertex:Hd,uv_vertex:Vd,worldpos_vertex:Gd,background_vert:Wd,background_frag:Xd,backgroundCube_vert:qd,backgroundCube_frag:Yd,cube_vert:Kd,cube_frag:jd,depth_vert:Zd,depth_frag:Jd,distanceRGBA_vert:$d,distanceRGBA_frag:Qd,equirect_vert:ep,equirect_frag:tp,linedashed_vert:np,linedashed_frag:ip,meshbasic_vert:rp,meshbasic_frag:sp,meshlambert_vert:op,meshlambert_frag:ap,meshmatcap_vert:cp,meshmatcap_frag:lp,meshnormal_vert:up,meshnormal_frag:hp,meshphong_vert:fp,meshphong_frag:dp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:vp,points_vert:_p,points_frag:xp,shadow_vert:Mp,shadow_frag:yp,sprite_vert:Sp,sprite_frag:bp},fe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},yn={basic:{uniforms:Ht([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Ht([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Ht([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Ht([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Ht([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Ht([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Ht([fe.points,fe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Ht([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Ht([fe.common,fe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Ht([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Ht([fe.sprite,fe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Ht([fe.common,fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Ht([fe.lights,fe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};yn.physical={uniforms:Ht([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const cs={r:0,b:0,g:0},hi=new kn,Ep=new ct;function wp(i,e,t,n,r,s,o){const a=new nt(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const E=g(_);E===null?p(a,c):E&&E.isColor&&(p(E,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===bs)?(h===void 0&&(h=new bt(new An(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Ji(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),hi.copy(x.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(hi)),h.material.toneMapped=st.getTransfer(E.colorSpace)!==ft,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new bt(new Kt(2,2),new Nt({name:"BackgroundMaterial",uniforms:Ji(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(E.colorSpace)!==ft,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(cs,vl(i)),n.buffers.color.setClear(cs.r,cs.g,cs.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:m,dispose:y}}function Tp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(M,R,L,U,O){let W=!1;const B=u(U,L,R);s!==B&&(s=B,l(s.object)),W=d(M,U,L,O),W&&g(M,U,L,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(M,R,L,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,L){const U=L.wireframe===!0;let O=n[M.id];O===void 0&&(O={},n[M.id]=O);let W=O[R.id];W===void 0&&(W={},O[R.id]=W);let B=W[U];return B===void 0&&(B=f(c()),W[U]=B),B}function f(M){const R=[],L=[],U=[];for(let O=0;O<t;O++)R[O]=0,L[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,R,L,U){const O=s.attributes,W=R.attributes;let B=0;const $=L.getAttributes();for(const G in $)if($[G].location>=0){const te=O[G];let re=W[G];if(re===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),te===void 0||te.attribute!==re||re&&te.data!==re.data)return!0;B++}return s.attributesNum!==B||s.index!==U}function g(M,R,L,U){const O={},W=R.attributes;let B=0;const $=L.getAttributes();for(const G in $)if($[G].location>=0){let te=W[G];te===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));const re={};re.attribute=te,te&&te.data&&(re.data=te.data),O[G]=re,B++}s.attributes=O,s.attributesNum=B,s.index=U}function v(){const M=s.newAttributes;for(let R=0,L=M.length;R<L;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){const L=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;L[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),O[M]!==R&&(i.vertexAttribDivisor(M,R),O[M]=R)}function y(){const M=s.newAttributes,R=s.enabledAttributes;for(let L=0,U=R.length;L<U;L++)R[L]!==M[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function _(M,R,L,U,O,W,B){B===!0?i.vertexAttribIPointer(M,R,L,O,W):i.vertexAttribPointer(M,R,L,U,O,W)}function x(M,R,L,U){v();const O=U.attributes,W=L.getAttributes(),B=R.defaultAttributeValues;for(const $ in W){const G=W[$];if(G.location>=0){let K=O[$];if(K===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){const te=K.normalized,re=K.itemSize,Ee=e.get(K);if(Ee===void 0)continue;const Ue=Ee.buffer,He=Ee.type,Fe=Ee.bytesPerElement,q=He===i.INT||He===i.UNSIGNED_INT||K.gpuType===da;if(K.isInterleavedBufferAttribute){const ee=K.data,H=ee.stride,Z=K.offset;if(ee.isInstancedInterleavedBuffer){for(let J=0;J<G.locationSize;J++)p(G.location+J,ee.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let J=0;J<G.locationSize;J++)m(G.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let J=0;J<G.locationSize;J++)_(G.location+J,re/G.locationSize,He,te,H*Fe,(Z+re/G.locationSize*J)*Fe,q)}else{if(K.isInstancedBufferAttribute){for(let ee=0;ee<G.locationSize;ee++)p(G.location+ee,K.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ee=0;ee<G.locationSize;ee++)m(G.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let ee=0;ee<G.locationSize;ee++)_(G.location+ee,re/G.locationSize,He,te,re*Fe,re/G.locationSize*ee*Fe,q)}}else if(B!==void 0){const te=B[$];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(G.location,te);break;case 3:i.vertexAttrib3fv(G.location,te);break;case 4:i.vertexAttrib4fv(G.location,te);break;default:i.vertexAttrib1fv(G.location,te)}}}}y()}function E(){C();for(const M in n){const R=n[M];for(const L in R){const U=R[L];for(const O in U)h(U[O].object),delete U[O];delete R[L]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const L in R){const U=R[L];for(const O in U)h(U[O].object),delete U[O];delete R[L]}delete n[M.id]}function A(M){for(const R in n){const L=n[R];if(L[M.id]===void 0)continue;const U=L[M.id];for(const O in U)h(U[O].object),delete U[O];delete L[M.id]}}function C(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Ap(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function Cp(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Zn,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{const y=s?0:n,_=y*4;let x=p.clippingState||null;c.value=x,x=h(g,f,_,d);for(let E=0;E!==_;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Pp(i){let e=new WeakMap;function t(o,a){return a===Ao?o.mapping=Ki:a===Ro&&(o.mapping=ji),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ao||a===Ro)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new uh(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Vi=4,Ec=[.125,.215,.35,.446,.526,.582],mi=20,so=new Ia,wc=new nt;let oo=null,ao=0,co=0,lo=!1;const di=(1+Math.sqrt(5))/2,Hi=1/di,Tc=[new I(-di,Hi,0),new I(di,Hi,0),new I(-Hi,0,di),new I(Hi,0,di),new I(0,di,-Hi),new I(0,di,Hi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Dp=new I;class Ac{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Dp}=s;oo=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oo,ao,co),this._renderer.xr.enabled=lo,e.scissorTest=!1,ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oo=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Lr,format:hn,colorSpace:Zi,depthBuffer:!1},r=Rc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lp(s)),this._blurMaterial=Up(s,e,t)}return r}_compileMaterial(e){const t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,so)}_sceneToCubeUV(e,t,n,r,s){const c=new en(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(wc),u.toneMapping=ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new Xi({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new bt(new An,v);let p=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(wc),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));const E=this._cubeSize;ls(r,x*E,_>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ki||e.mapping===ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new bt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;ls(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,so)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Tc[(r-s-1)%Tc.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new bt(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*mi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):mi;m>mi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);const p=[];let y=0;for(let A=0;A<mi;++A){const C=A/v,S=Math.exp(-C*C/2);p.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;const x=this._sizeLods[r],E=3*x*(r>_-Vi?r-_+Vi:0),w=4*(this._cubeSize-x);ls(t,E,w,3*x,2*x),c.setRenderTarget(t),c.render(u,so)}}function Lp(i){const e=[],t=[],n=[];let r=i;const s=i-Vi+1+Ec.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Vi?c=Ec[o-i+Vi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,C=w>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(S,v*g*w),_.set(f,m*g*w);const M=[w,w,w,w,w,w];x.set(M,p*g*w)}const E=new Tt;E.setAttribute("position",new jt(y,v)),E.setAttribute("uv",new jt(_,m)),E.setAttribute("faceIndex",new jt(x,p)),e.push(E),r>Vi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rc(i,e,t){const n=new Bn(i,e,t);return n.texture.mapping=bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ls(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Up(i,e,t){const n=new Float32Array(mi),r=new I(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Na(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Cc(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Na(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Pc(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Na(){return`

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
	`}function Ip(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ao||c===Ro,h=c===Ki||c===ji;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ac(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Ac(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Np(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Op(i,e,t,n){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const E=y[_+0],w=y[_+1],A=y[_+2];f.push(E,w,w,A,A,E)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const E=_+0,w=_+1,A=_+2;f.push(E,w,w,A,A,E)}}else return;const m=new(ul(f)?gl:ml)(f,1);m.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Fp(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Bp(i,e,t){const n=new WeakMap,r=new pt;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let d=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",d)};f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let E=a.attributes.position.count*x,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*w*4*u),C=new hl(A,E,w,u);C.type=vn,C.needsUpdate=!0;const S=x*4;for(let M=0;M<u;M++){const R=p[M],L=y[M],U=_[M],O=E*w*4*M;for(let W=0;W<R.count;W++){const B=W*S;g===!0&&(r.fromBufferAttribute(R,W),A[O+B+0]=r.x,A[O+B+1]=r.y,A[O+B+2]=r.z,A[O+B+3]=0),v===!0&&(r.fromBufferAttribute(L,W),A[O+B+4]=r.x,A[O+B+5]=r.y,A[O+B+6]=r.z,A[O+B+7]=0),m===!0&&(r.fromBufferAttribute(U,W),A[O+B+8]=r.x,A[O+B+9]=r.y,A[O+B+10]=r.z,A[O+B+11]=U.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new Me(E,w)},n.set(a,f),a.addEventListener("dispose",d)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function kp(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Pl=new It,Dc=new Ea(1,1),Dl=new hl,Ll=new Yu,Ul=new xl,Lc=[],Uc=[],Ic=new Float32Array(16),Nc=new Float32Array(9),Oc=new Float32Array(4);function ir(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Lc[r];if(s===void 0&&(s=new Float32Array(r),Lc[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ws(i,e){let t=Uc[e];t===void 0&&(t=new Int32Array(e),Uc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Wp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function Xp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),Ct(t,n)}}function qp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Nc.set(n),i.uniformMatrix3fv(this.addr,!1,Nc),Ct(t,n)}}function Yp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Ic.set(n),i.uniformMatrix4fv(this.addr,!1,Ic),Ct(t,n)}}function Kp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function Zp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function Jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function $p(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function e0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function t0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function n0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Dc.compareFunction=Ma,s=Dc):s=Pl,t.setTexture2D(e||s,r)}function i0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ll,r)}function r0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ul,r)}function s0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Dl,r)}function o0(i){switch(i){case 5126:return Hp;case 35664:return Vp;case 35665:return Gp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return Kp;case 35667:case 35671:return jp;case 35668:case 35672:return Zp;case 35669:case 35673:return Jp;case 5125:return $p;case 36294:return Qp;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return s0}}function a0(i,e){i.uniform1fv(this.addr,e)}function c0(i,e){const t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function l0(i,e){const t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function u0(i,e){const t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function h0(i,e){const t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function f0(i,e){const t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d0(i,e){const t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function p0(i,e){i.uniform1iv(this.addr,e)}function m0(i,e){i.uniform2iv(this.addr,e)}function g0(i,e){i.uniform3iv(this.addr,e)}function v0(i,e){i.uniform4iv(this.addr,e)}function _0(i,e){i.uniform1uiv(this.addr,e)}function x0(i,e){i.uniform2uiv(this.addr,e)}function M0(i,e){i.uniform3uiv(this.addr,e)}function y0(i,e){i.uniform4uiv(this.addr,e)}function S0(i,e,t){const n=this.cache,r=e.length,s=ws(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Pl,s[o])}function b0(i,e,t){const n=this.cache,r=e.length,s=ws(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ll,s[o])}function E0(i,e,t){const n=this.cache,r=e.length,s=ws(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ul,s[o])}function w0(i,e,t){const n=this.cache,r=e.length,s=ws(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Dl,s[o])}function T0(i){switch(i){case 5126:return a0;case 35664:return c0;case 35665:return l0;case 35666:return u0;case 35674:return h0;case 35675:return f0;case 35676:return d0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return v0;case 5125:return _0;case 36294:return x0;case 36295:return M0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return w0}}class A0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o0(t.type)}}class R0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T0(t.type)}}class C0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function Fc(i,e){i.seq.push(e),i.map[e.id]=e}function P0(i,e,t){const n=i.name,r=n.length;for(uo.lastIndex=0;;){const s=uo.exec(n),o=uo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Fc(t,l===void 0?new A0(a,i,e):new R0(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new C0(a),Fc(t,u)),t=u}}}class _s{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);P0(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function zc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const D0=37297;let L0=0;function U0(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Bc=new Xe;function I0(i){st._getMatrix(Bc,st.workingColorSpace,i);const e=`mat3( ${Bc.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Ms:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+U0(i.getShaderSource(e),a)}else return s}function N0(i,e){const t=I0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O0(i,e){let t;switch(e){case Mu:t="Linear";break;case yu:t="Reinhard";break;case Su:t="Cineon";break;case bu:t="ACESFilmic";break;case wu:t="AgX";break;case Tu:t="Neutral";break;case Eu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const us=new I;function F0(){st.getLuminanceCoefficients(us);const i=us.x.toFixed(4),e=us.y.toFixed(4),t=us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function B0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _r(i){return i!==""}function Hc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function oa(i){return i.replace(H0,G0)}const V0=new Map;function G0(i,e){let t=Ze[e];if(t===void 0){const n=V0.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oa(t)}const W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(i){return i.replace(W0,X0)}function X0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function q0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===el?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function Y0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:e="ENVMAP_TYPE_CUBE";break;case bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ji&&(e="ENVMAP_MODE_REFRACTION"),e}function j0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tl:e="ENVMAP_BLENDING_MULTIPLY";break;case _u:e="ENVMAP_BLENDING_MIX";break;case xu:e="ENVMAP_BLENDING_ADD";break}return e}function Z0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function J0(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=q0(t),l=Y0(t),h=K0(t),u=j0(t),f=Z0(t),d=z0(t),g=B0(s),v=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(m=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ti?O0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,N0("linearToOutputTexel",t.outputColorSpace),F0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=oa(o),o=Hc(o,t),o=Vc(o,t),a=oa(a),a=Hc(a,t),a=Vc(a,t),o=Gc(o),a=Gc(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+m+o,x=y+p+a,E=zc(r,r.VERTEX_SHADER,_),w=zc(r,r.FRAGMENT_SHADER,x);r.attachShader(v,E),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",U=r.getShaderInfoLog(E)||"",O=r.getShaderInfoLog(w)||"",W=L.trim(),B=U.trim(),$=O.trim();let G=!0,K=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,w);else{const te=kc(r,E,"vertex"),re=kc(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+te+`
`+re)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(B===""||$==="")&&(K=!1);K&&(R.diagnostics={runnable:G,programLog:W,vertexShader:{log:B,prefix:m},fragmentShader:{log:$,prefix:p}})}r.deleteShader(E),r.deleteShader(w),C=new _s(r,v),S=k0(r,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,D0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}let $0=0;class Q0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new em(e),t.set(e,n)),n}}class em{constructor(e){this.id=$0++,this.code=e,this.usedTimes=0}}function tm(i,e,t,n,r,s,o){const a=new dl,c=new Q0,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,L,U){const O=L.fog,W=U.geometry,B=S.isMeshStandardMaterial?L.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),G=$&&$.mapping===bs?$.image.height:null,K=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=te!==void 0?te.length:0;let Ee=0;W.morphAttributes.position!==void 0&&(Ee=1),W.morphAttributes.normal!==void 0&&(Ee=2),W.morphAttributes.color!==void 0&&(Ee=3);let Ue,He,Fe,q;if(K){const ot=yn[K];Ue=ot.vertexShader,He=ot.fragmentShader}else Ue=S.vertexShader,He=S.fragmentShader,c.update(S),Fe=c.getVertexShaderID(S),q=c.getFragmentShaderID(S);const ee=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),Z=U.isInstancedMesh===!0,J=U.isBatchedMesh===!0,me=!!S.map,Ie=!!S.matcap,D=!!$,$e=!!S.aoMap,De=!!S.lightMap,Te=!!S.bumpMap,ae=!!S.normalMap,Ye=!!S.displacementMap,_e=!!S.emissiveMap,Ne=!!S.metalnessMap,lt=!!S.roughnessMap,vt=S.anisotropy>0,P=S.clearcoat>0,b=S.dispersion>0,V=S.iridescence>0,Q=S.sheen>0,ie=S.transmission>0,j=vt&&!!S.anisotropyMap,Pe=P&&!!S.clearcoatMap,ue=P&&!!S.clearcoatNormalMap,Ae=P&&!!S.clearcoatRoughnessMap,Re=V&&!!S.iridescenceMap,ce=V&&!!S.iridescenceThicknessMap,ve=Q&&!!S.sheenColorMap,Be=Q&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,pe=!!S.specularColorMap,Ke=!!S.specularIntensityMap,N=ie&&!!S.transmissionMap,le=ie&&!!S.thicknessMap,he=!!S.gradientMap,ye=!!S.alphaMap,se=S.alphaTest>0,ne=!!S.alphaHash,we=!!S.extensions;let Ge=ti;S.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ge=i.toneMapping);const _t={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:Ue,fragmentShader:He,defines:S.defines,customVertexShaderID:Fe,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:J,batchingColor:J&&U._colorsTexture!==null,instancing:Z,instancingColor:Z&&U.instanceColor!==null,instancingMorph:Z&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Zi,alphaToCoverage:!!S.alphaToCoverage,map:me,matcap:Ie,envMap:D,envMapMode:D&&$.mapping,envMapCubeUVHeight:G,aoMap:$e,lightMap:De,bumpMap:Te,normalMap:ae,displacementMap:f&&Ye,emissiveMap:_e,normalMapObjectSpace:ae&&S.normalMapType===Du,normalMapTangentSpace:ae&&S.normalMapType===Pu,metalnessMap:Ne,roughnessMap:lt,anisotropy:vt,anisotropyMap:j,clearcoat:P,clearcoatMap:Pe,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ae,dispersion:b,iridescence:V,iridescenceMap:Re,iridescenceThicknessMap:ce,sheen:Q,sheenColorMap:ve,sheenRoughnessMap:Be,specularMap:Ce,specularColorMap:pe,specularIntensityMap:Ke,transmission:ie,transmissionMap:N,thicknessMap:le,gradientMap:he,opaque:S.transparent===!1&&S.blending===Gi&&S.alphaToCoverage===!1,alphaMap:ye,alphaTest:se,alphaHash:ne,combine:S.combine,mapUv:me&&v(S.map.channel),aoMapUv:$e&&v(S.aoMap.channel),lightMapUv:De&&v(S.lightMap.channel),bumpMapUv:Te&&v(S.bumpMap.channel),normalMapUv:ae&&v(S.normalMap.channel),displacementMapUv:Ye&&v(S.displacementMap.channel),emissiveMapUv:_e&&v(S.emissiveMap.channel),metalnessMapUv:Ne&&v(S.metalnessMap.channel),roughnessMapUv:lt&&v(S.roughnessMap.channel),anisotropyMapUv:j&&v(S.anisotropyMap.channel),clearcoatMapUv:Pe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&v(S.sheenRoughnessMap.channel),specularMapUv:Ce&&v(S.specularMap.channel),specularColorMapUv:pe&&v(S.specularColorMap.channel),specularIntensityMapUv:Ke&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:le&&v(S.thicknessMap.channel),alphaMapUv:ye&&v(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ae||vt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(me||ye),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ee,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:me&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:_e&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qt,flipSided:S.side===Gt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:we&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&S.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let R;if(M){const L=yn[M];R=oh.clone(L.uniforms)}else R=S.uniforms;return R}function E(S,M){let R;for(let L=0,U=h.length;L<U;L++){const O=h[L];if(O.cacheKey===M){R=O,++R.usedTimes;break}}return R===void 0&&(R=new J0(i,M,S,s),h.push(R)),R}function w(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:C}}function nm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function im(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||im),n.length>1&&n.sort(f||Xc),r.length>1&&r.sort(f||Xc)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function rm(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new qc,i.set(n,[o])):r>=s.length?(o=new qc,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new nt};break;case"SpotLight":t={position:new I,direction:new I,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function om(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let am=0;function cm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lm(i){const e=new sm,t=om(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const r=new I,s=new ct,o=new ct;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,_=0,x=0,E=0,w=0,A=0;l.sort(cm);for(let S=0,M=l.length;S<M;S++){const R=l[S],L=R.color,U=R.intensity,O=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],U);A++}else if(R.isDirectionalLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const $=R.shadow,G=t.get(R);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=B,d++}else if(R.isSpotLight){const B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(L).multiplyScalar(U),B.distance=O,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[v]=B;const $=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,$.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=$.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=W,x++}v++}else if(R.isRectAreaLight){const B=e.get(R);B.color.copy(L).multiplyScalar(U),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=B,m++}else if(R.isPointLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const $=R.shadow,G=t.get(R);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=B,g++}else if(R.isHemisphereLight){const B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(U),B.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=A,n.version=am++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Yc(i){const e=new lm(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function um(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Yc(i),e.set(r,[a])):s>=o.length?(a=new Yc(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fm=`uniform sampler2D shadow_pass;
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
}`;function dm(i,e,t){let n=new Sa;const r=new Me,s=new Me,o=new pt,a=new Rl({depthPacking:Cu}),c=new Oh,l={},h=t.maxTextureSize,u={[Fn]:Gt,[Gt]:Fn,[qt]:qt},f=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:hm,fragmentShader:fm}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Tt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new bt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let p=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ei),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==In&&this.type===In,O=p===In&&this.type!==In;for(let W=0,B=w.length;W<B;W++){const $=w[W],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const K=G.getFrameExtents();if(r.multiply(K),s.copy(G.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,G.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,G.mapSize.y=s.y)),G.map===null||U===!0||O===!0){const re=this.type!==In?{minFilter:rn,magFilter:rn}:{};G.map!==null&&G.map.dispose(),G.map=new Bn(r.x,r.y,re),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const te=G.getViewportCount();for(let re=0;re<te;re++){const Ee=G.getViewport(re);o.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),L.viewport(o),G.updateMatrices($,re),n=G.getFrustum(),x(A,C,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===In&&y(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,R)};function y(w,A){const C=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Bn(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,C,d,v,null)}function _(w,A,C,S){let M=null;const R=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=M.uuid,U=A.uuid;let O=l[L];O===void 0&&(O={},l[L]=O);let W=O[U];W===void 0&&(W=M.clone(),O[U]=W,A.addEventListener("dispose",E)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,S===In?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=i.properties.get(M);L.light=C}return M}function x(w,A,C,S,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===In)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const U=e.update(w),O=w.material;if(Array.isArray(O)){const W=U.groups;for(let B=0,$=W.length;B<$;B++){const G=W[B],K=O[G.materialIndex];if(K&&K.visible){const te=_(w,K,S,M);w.onBeforeShadow(i,w,A,C,U,te,G),i.renderBufferDirect(C,null,U,te,w,G),w.onAfterShadow(i,w,A,C,U,te,G)}}}else if(O.visible){const W=_(w,O,S,M);w.onBeforeShadow(i,w,A,C,U,W,null),i.renderBufferDirect(C,null,U,W,w,null),w.onAfterShadow(i,w,A,C,U,W,null)}}const L=w.children;for(let U=0,O=L.length;U<O;U++)x(L[U],A,C,S,M)}function E(w){w.target.removeEventListener("dispose",E);for(const C in l){const S=l[C],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const pm={[Mo]:yo,[So]:wo,[bo]:To,[Yi]:Eo,[yo]:Mo,[wo]:So,[To]:bo,[Eo]:Yi};function mm(i,e){function t(){let N=!1;const le=new pt;let he=null;const ye=new pt(0,0,0,0);return{setMask:function(se){he!==se&&!N&&(i.colorMask(se,se,se,se),he=se)},setLocked:function(se){N=se},setClear:function(se,ne,we,Ge,_t){_t===!0&&(se*=Ge,ne*=Ge,we*=Ge),le.set(se,ne,we,Ge),ye.equals(le)===!1&&(i.clearColor(se,ne,we,Ge),ye.copy(le))},reset:function(){N=!1,he=null,ye.set(-1,0,0,0)}}}function n(){let N=!1,le=!1,he=null,ye=null,se=null;return{setReversed:function(ne){if(le!==ne){const we=e.get("EXT_clip_control");ne?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),le=ne;const Ge=se;se=null,this.setClear(Ge)}},getReversed:function(){return le},setTest:function(ne){ne?ee(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(ne){he!==ne&&!N&&(i.depthMask(ne),he=ne)},setFunc:function(ne){if(le&&(ne=pm[ne]),ye!==ne){switch(ne){case Mo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=ne}},setLocked:function(ne){N=ne},setClear:function(ne){se!==ne&&(le&&(ne=1-ne),i.clearDepth(ne),se=ne)},reset:function(){N=!1,he=null,ye=null,se=null,le=!1}}}function r(){let N=!1,le=null,he=null,ye=null,se=null,ne=null,we=null,Ge=null,_t=null;return{setTest:function(ot){N||(ot?ee(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(ot){le!==ot&&!N&&(i.stencilMask(ot),le=ot)},setFunc:function(ot,Rn,Mn){(he!==ot||ye!==Rn||se!==Mn)&&(i.stencilFunc(ot,Rn,Mn),he=ot,ye=Rn,se=Mn)},setOp:function(ot,Rn,Mn){(ne!==ot||we!==Rn||Ge!==Mn)&&(i.stencilOp(ot,Rn,Mn),ne=ot,we=Rn,Ge=Mn)},setLocked:function(ot){N=ot},setClear:function(ot){_t!==ot&&(i.clearStencil(ot),_t=ot)},reset:function(){N=!1,le=null,he=null,ye=null,se=null,ne=null,we=null,Ge=null,_t=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,E=null,w=null,A=new nt(0,0,0),C=0,S=!1,M=null,R=null,L=null,U=null,O=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=$>=2);let K=null,te={};const re=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Ue=new pt().fromArray(re),He=new pt().fromArray(Ee);function Fe(N,le,he,ye){const se=new Uint8Array(4),ne=i.createTexture();i.bindTexture(N,ne),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<he;we++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(le+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return ne}const q={};q[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Yi),Te(!1),ae(Ya),ee(i.CULL_FACE),$e(ei);function ee(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function H(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Z(N,le){return u[N]!==le?(i.bindFramebuffer(N,le),u[N]=le,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function J(N,le){let he=d,ye=!1;if(N){he=f.get(le),he===void 0&&(he=[],f.set(le,he));const se=N.textures;if(he.length!==se.length||he[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,we=se.length;ne<we;ne++)he[ne]=i.COLOR_ATTACHMENT0+ne;he.length=se.length,ye=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,ye=!0);ye&&i.drawBuffers(he)}function me(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Ie={[pi]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};Ie[iu]=i.MIN,Ie[ru]=i.MAX;const D={[su]:i.ZERO,[ou]:i.ONE,[au]:i.SRC_COLOR,[_o]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(N,le,he,ye,se,ne,we,Ge,_t,ot){if(N===ei){v===!0&&(H(i.BLEND),v=!1);return}if(v===!1&&(ee(i.BLEND),v=!0),N!==eu){if(N!==m||ot!==S){if((p!==pi||x!==pi)&&(i.blendEquation(i.FUNC_ADD),p=pi,x=pi),ot)switch(N){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFunc(i.ONE,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ja:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ka:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ja:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,E=null,w=null,A.set(0,0,0),C=0,m=N,S=ot}return}se=se||le,ne=ne||he,we=we||ye,(le!==p||se!==x)&&(i.blendEquationSeparate(Ie[le],Ie[se]),p=le,x=se),(he!==y||ye!==_||ne!==E||we!==w)&&(i.blendFuncSeparate(D[he],D[ye],D[ne],D[we]),y=he,_=ye,E=ne,w=we),(Ge.equals(A)===!1||_t!==C)&&(i.blendColor(Ge.r,Ge.g,Ge.b,_t),A.copy(Ge),C=_t),m=N,S=!1}function De(N,le){N.side===qt?H(i.CULL_FACE):ee(i.CULL_FACE);let he=N.side===Gt;le&&(he=!he),Te(he),N.blending===Gi&&N.transparent===!1?$e(ei):$e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const ye=N.stencilWrite;a.setTest(ye),ye&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),_e(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function ae(N){N!==Jl?(ee(i.CULL_FACE),N!==R&&(N===Ya?i.cullFace(i.BACK):N===$l?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),R=N}function Ye(N){N!==L&&(B&&i.lineWidth(N),L=N)}function _e(N,le,he){N?(ee(i.POLYGON_OFFSET_FILL),(U!==le||O!==he)&&(i.polygonOffset(le,he),U=le,O=he)):H(i.POLYGON_OFFSET_FILL)}function Ne(N){N?ee(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function lt(N){N===void 0&&(N=i.TEXTURE0+W-1),K!==N&&(i.activeTexture(N),K=N)}function vt(N,le,he){he===void 0&&(K===null?he=i.TEXTURE0+W-1:he=K);let ye=te[he];ye===void 0&&(ye={type:void 0,texture:void 0},te[he]=ye),(ye.type!==N||ye.texture!==le)&&(K!==he&&(i.activeTexture(he),K=he),i.bindTexture(N,le||q[N]),ye.type=N,ye.texture=le)}function P(){const N=te[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(N){Ue.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ue.copy(N))}function Be(N){He.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),He.copy(N))}function Ce(N,le){let he=l.get(le);he===void 0&&(he=new WeakMap,l.set(le,he));let ye=he.get(N);ye===void 0&&(ye=i.getUniformBlockIndex(le,N.name),he.set(N,ye))}function pe(N,le){const ye=l.get(le).get(N);c.get(le)!==ye&&(i.uniformBlockBinding(le,ye,N.__bindingPointIndex),c.set(le,ye))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,te={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,E=null,w=null,A=new nt(0,0,0),C=0,S=!1,M=null,R=null,L=null,U=null,O=null,Ue.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:H,bindFramebuffer:Z,drawBuffers:J,useProgram:me,setBlending:$e,setMaterial:De,setFlipSided:Te,setCullFace:ae,setLineWidth:Ye,setPolygonOffset:_e,setScissorTest:Ne,activeTexture:lt,bindTexture:vt,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Re,texImage3D:ce,updateUBOMapping:Ce,uniformBlockBinding:pe,texStorage2D:ue,texStorage3D:Ae,texSubImage2D:Q,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:Pe,scissor:ve,viewport:Be,reset:Ke}}function gm(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return d?new OffscreenCanvas(P,b):Cr("canvas")}function v(P,b,V){let Q=1;const ie=vt(P);if((ie.width>V||ie.height>V)&&(Q=V/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(Q*ie.width),Pe=Math.floor(Q*ie.height);u===void 0&&(u=g(j,Pe));const ue=b?g(j,Pe):u;return ue.width=j,ue.height=Pe,ue.getContext("2d").drawImage(P,0,0,j,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Pe+")."),ue}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,b,V,Q,ie=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=b;if(b===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),b===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){const Pe=ie?Ms:st.getTransfer(Q);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Pe===ft?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(P,b){let V;return P?b===null||b===ri||b===Tr?V=i.DEPTH24_STENCIL8:b===vn?V=i.DEPTH32F_STENCIL8:b===wr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ri||b===Tr?V=i.DEPTH_COMPONENT24:b===vn?V=i.DEPTH_COMPONENT32F:b===wr&&(V=i.DEPTH_COMPONENT16),V}function E(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==Yt?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function w(P){const b=P.target;b.removeEventListener("dispose",w),C(b),b.isVideoTexture&&h.delete(b)}function A(P){const b=P.target;b.removeEventListener("dispose",A),M(b)}function C(P){const b=n.get(P);if(b.__webglInit===void 0)return;const V=P.source,Q=f.get(V);if(Q){const ie=Q[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(P),Object.keys(Q).length===0&&f.delete(V)}n.remove(P)}function S(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const V=P.source,Q=f.get(V);delete Q[b.__cacheKey],o.memory.textures--}function M(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ie=0;ie<b.__webglFramebuffer[Q].length;ie++)i.deleteFramebuffer(b.__webglFramebuffer[Q][ie]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=P.textures;for(let Q=0,ie=V.length;Q<ie;Q++){const j=n.get(V[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(P)}let R=0;function L(){R=0}function U(){const P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function O(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function W(P,b){const V=n.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,P,b);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function B(P,b){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){q(V,P,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function $(P,b){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){q(V,P,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function G(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){ee(V,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const K={[Er]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[xs]:i.MIRRORED_REPEAT},te={[rn]:i.NEAREST,[Au]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Cs]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},re={[Lu]:i.NEVER,[zu]:i.ALWAYS,[Uu]:i.LESS,[Ma]:i.LEQUAL,[Iu]:i.EQUAL,[Fu]:i.GEQUAL,[Nu]:i.GREATER,[Ou]:i.NOTEQUAL};function Ee(P,b){if(b.type===vn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Yt||b.magFilter===Cs||b.magFilter===Fr||b.magFilter===Qn||b.minFilter===Yt||b.minFilter===Cs||b.minFilter===Fr||b.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,te[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,te[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==Fr&&b.minFilter!==Qn||b.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ue(P,b){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",w));const Q=b.source;let ie=f.get(Q);ie===void 0&&(ie={},f.set(Q,ie));const j=O(b);if(j!==P.__cacheKey){ie[j]===void 0&&(ie[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[j].usedTimes++;const Pe=ie[P.__cacheKey];Pe!==void 0&&(ie[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(b)),P.__cacheKey=j,P.__webglTexture=ie[j].texture}return V}function He(P,b,V){return Math.floor(Math.floor(P/V)/b)}function Fe(P,b,V,Q){const j=P.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,Q,b.data);else{j.sort((ce,ve)=>ce.start-ve.start);let Pe=0;for(let ce=1;ce<j.length;ce++){const ve=j[Pe],Be=j[ce],Ce=ve.start+ve.count,pe=He(Be.start,b.width,4),Ke=He(ve.start,b.width,4);Be.start<=Ce+1&&pe===Ke&&He(Be.start+Be.count-1,b.width,4)===pe?ve.count=Math.max(ve.count,Be.start+Be.count-ve.start):(++Pe,j[Pe]=Be)}j.length=Pe+1;const ue=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ce=0,ve=j.length;ce<ve;ce++){const Be=j[ce],Ce=Math.floor(Be.start/4),pe=Math.ceil(Be.count/4),Ke=Ce%b.width,N=Math.floor(Ce/b.width),le=pe,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ke,N,le,he,V,Q,b.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function q(P,b,V){let Q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=i.TEXTURE_3D);const ie=Ue(P,b),j=b.source;t.bindTexture(Q,P.__webglTexture,i.TEXTURE0+V);const Pe=n.get(j);if(j.version!==Pe.__version||ie===!0){t.activeTexture(i.TEXTURE0+V);const ue=st.getPrimaries(st.workingColorSpace),Ae=b.colorSpace===Jn?null:st.getPrimaries(b.colorSpace),Re=b.colorSpace===Jn||ue===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ce=v(b.image,!1,r.maxTextureSize);ce=lt(b,ce);const ve=s.convert(b.format,b.colorSpace),Be=s.convert(b.type);let Ce=_(b.internalFormat,ve,Be,b.colorSpace,b.isVideoTexture);Ee(Q,b);let pe;const Ke=b.mipmaps,N=b.isVideoTexture!==!0,le=Pe.__version===void 0||ie===!0,he=j.dataReady,ye=E(b,ce);if(b.isDepthTexture)Ce=x(b.format===Rr,b.type),le&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ce,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ce.width,ce.height,0,ve,Be,null));else if(b.isDataTexture)if(Ke.length>0){N&&le&&t.texStorage2D(i.TEXTURE_2D,ye,Ce,Ke[0].width,Ke[0].height);for(let se=0,ne=Ke.length;se<ne;se++)pe=Ke[se],N?he&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,pe.width,pe.height,ve,Be,pe.data):t.texImage2D(i.TEXTURE_2D,se,Ce,pe.width,pe.height,0,ve,Be,pe.data);b.generateMipmaps=!1}else N?(le&&t.texStorage2D(i.TEXTURE_2D,ye,Ce,ce.width,ce.height),he&&Fe(b,ce,ve,Be)):t.texImage2D(i.TEXTURE_2D,0,Ce,ce.width,ce.height,0,ve,Be,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ce,Ke[0].width,Ke[0].height,ce.depth);for(let se=0,ne=Ke.length;se<ne;se++)if(pe=Ke[se],b.format!==hn)if(ve!==null)if(N){if(he)if(b.layerUpdates.size>0){const we=bc(pe.width,pe.height,b.format,b.type);for(const Ge of b.layerUpdates){const _t=pe.data.subarray(Ge*we/pe.data.BYTES_PER_ELEMENT,(Ge+1)*we/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ge,pe.width,pe.height,1,ve,_t)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,pe.width,pe.height,ce.depth,ve,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ce,pe.width,pe.height,ce.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,pe.width,pe.height,ce.depth,ve,Be,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ce,pe.width,pe.height,ce.depth,0,ve,Be,pe.data)}else{N&&le&&t.texStorage2D(i.TEXTURE_2D,ye,Ce,Ke[0].width,Ke[0].height);for(let se=0,ne=Ke.length;se<ne;se++)pe=Ke[se],b.format!==hn?ve!==null?N?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,pe.width,pe.height,ve,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?he&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,pe.width,pe.height,ve,Be,pe.data):t.texImage2D(i.TEXTURE_2D,se,Ce,pe.width,pe.height,0,ve,Be,pe.data)}else if(b.isDataArrayTexture)if(N){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ce,ce.width,ce.height,ce.depth),he)if(b.layerUpdates.size>0){const se=bc(ce.width,ce.height,b.format,b.type);for(const ne of b.layerUpdates){const we=ce.data.subarray(ne*se/ce.data.BYTES_PER_ELEMENT,(ne+1)*se/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,ve,Be,we)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ve,Be,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ce.width,ce.height,ce.depth,0,ve,Be,ce.data);else if(b.isData3DTexture)N?(le&&t.texStorage3D(i.TEXTURE_3D,ye,Ce,ce.width,ce.height,ce.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ve,Be,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ce.width,ce.height,ce.depth,0,ve,Be,ce.data);else if(b.isFramebufferTexture){if(le)if(N)t.texStorage2D(i.TEXTURE_2D,ye,Ce,ce.width,ce.height);else{let se=ce.width,ne=ce.height;for(let we=0;we<ye;we++)t.texImage2D(i.TEXTURE_2D,we,Ce,se,ne,0,ve,Be,null),se>>=1,ne>>=1}}else if(Ke.length>0){if(N&&le){const se=vt(Ke[0]);t.texStorage2D(i.TEXTURE_2D,ye,Ce,se.width,se.height)}for(let se=0,ne=Ke.length;se<ne;se++)pe=Ke[se],N?he&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ve,Be,pe):t.texImage2D(i.TEXTURE_2D,se,Ce,ve,Be,pe);b.generateMipmaps=!1}else if(N){if(le){const se=vt(ce);t.texStorage2D(i.TEXTURE_2D,ye,Ce,se.width,se.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Be,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ce,ve,Be,ce);m(b)&&p(Q),Pe.__version=j.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ee(P,b,V){if(b.image.length!==6)return;const Q=Ue(P,b),ie=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const j=n.get(ie);if(ie.version!==j.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);const Pe=st.getPrimaries(st.workingColorSpace),ue=b.colorSpace===Jn?null:st.getPrimaries(b.colorSpace),Ae=b.colorSpace===Jn||Pe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Re=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!Re&&!ce?ve[ne]=v(b.image[ne],!0,r.maxCubemapSize):ve[ne]=ce?b.image[ne].image:b.image[ne],ve[ne]=lt(b,ve[ne]);const Be=ve[0],Ce=s.convert(b.format,b.colorSpace),pe=s.convert(b.type),Ke=_(b.internalFormat,Ce,pe,b.colorSpace),N=b.isVideoTexture!==!0,le=j.__version===void 0||Q===!0,he=ie.dataReady;let ye=E(b,Be);Ee(i.TEXTURE_CUBE_MAP,b);let se;if(Re){N&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ke,Be.width,Be.height);for(let ne=0;ne<6;ne++){se=ve[ne].mipmaps;for(let we=0;we<se.length;we++){const Ge=se[we];b.format!==hn?Ce!==null?N?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,Ge.width,Ge.height,Ce,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,Ke,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,Ge.width,Ge.height,Ce,pe,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,Ke,Ge.width,Ge.height,0,Ce,pe,Ge.data)}}}else{if(se=b.mipmaps,N&&le){se.length>0&&ye++;const ne=vt(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ke,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,Ce,pe,ve[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ke,ve[ne].width,ve[ne].height,0,Ce,pe,ve[ne].data);for(let we=0;we<se.length;we++){const _t=se[we].image[ne].image;N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,_t.width,_t.height,Ce,pe,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,Ke,_t.width,_t.height,0,Ce,pe,_t.data)}}else{N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ce,pe,ve[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ke,Ce,pe,ve[ne]);for(let we=0;we<se.length;we++){const Ge=se[we];N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,Ce,pe,Ge.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,Ke,Ce,pe,Ge.image[ne])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=ie.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function H(P,b,V,Q,ie,j){const Pe=s.convert(V.format,V.colorSpace),ue=s.convert(V.type),Ae=_(V.internalFormat,Pe,ue,V.colorSpace),Re=n.get(b),ce=n.get(V);if(ce.__renderTarget=b,!Re.__hasExternalTextures){const ve=Math.max(1,b.width>>j),Be=Math.max(1,b.height>>j);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Ae,ve,Be,b.depth,0,Pe,ue,null):t.texImage2D(ie,j,Ae,ve,Be,0,Pe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ie,ce.__webglTexture,0,Ye(b)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ie,ce.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(P,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const Q=b.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,j=x(b.stencilBuffer,ie),Pe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Ye(b);_e(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,j,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,P)}else{const Q=b.textures;for(let ie=0;ie<Q.length;ie++){const j=Q[ie],Pe=s.convert(j.format,j.colorSpace),ue=s.convert(j.type),Ae=_(j.internalFormat,Pe,ue,j.colorSpace),Re=Ye(b);V&&_e(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ae,b.width,b.height):_e(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const ie=Q.__webglTexture,j=Ye(b);if(b.depthTexture.format===Ar)_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(b.depthTexture.format===Rr)_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function me(P){const b=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=Q}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Q=P.texture.mipmaps;Q&&Q.length>0?J(b.__webglFramebuffer[0],P):J(b.__webglFramebuffer,P)}else if(V){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=i.createRenderbuffer(),Z(b.__webglDepthbuffer[Q],P,!1);else{const ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,j)}}else{const Q=P.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Z(b.__webglDepthbuffer,P,!1);else{const ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(P,b,V){const Q=n.get(P);b!==void 0&&H(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&me(P)}function D(P){const b=P.texture,V=n.get(P),Q=n.get(b);P.addEventListener("dispose",A);const ie=P.textures,j=P.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=b.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ue]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)V.__webglFramebuffer[ue][Ae]=i.createFramebuffer()}else V.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)V.__webglFramebuffer[ue]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ue=0,Ae=ie.length;ue<Ae;ue++){const Re=n.get(ie[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&_e(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ue=0;ue<ie.length;ue++){const Ae=ie[ue];V.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ue]);const Re=s.convert(Ae.format,Ae.colorSpace),ce=s.convert(Ae.type),ve=_(Ae.internalFormat,Re,ce,Ae.colorSpace,P.isXRRenderTarget===!0),Be=Ye(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,ve,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,V.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)H(V.__webglFramebuffer[ue][Ae],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae);else H(V.__webglFramebuffer[ue],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ue=0,Ae=ie.length;ue<Ae;ue++){const Re=ie[ue],ce=n.get(Re);let ve=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ce.__webglTexture),Ee(ve,Re),H(V.__webglFramebuffer,P,Re,i.COLOR_ATTACHMENT0+ue,ve,0),m(Re)&&p(ve)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),Ee(ue,b),b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)H(V.__webglFramebuffer[Ae],P,b,i.COLOR_ATTACHMENT0,ue,Ae);else H(V.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,ue,0);m(b)&&p(ue),t.unbindTexture()}P.depthBuffer&&me(P)}function $e(P){const b=P.textures;for(let V=0,Q=b.length;V<Q;V++){const ie=b[V];if(m(ie)){const j=y(P),Pe=n.get(ie).__webglTexture;t.bindTexture(j,Pe),p(j),t.unbindTexture()}}}const De=[],Te=[];function ae(P){if(P.samples>0){if(_e(P)===!1){const b=P.textures,V=P.width,Q=P.height;let ie=i.COLOR_BUFFER_BIT;const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(P),ue=b.length>1;if(ue)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ae=P.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ce=n.get(b[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,ie,i.NEAREST),c===!0&&(De.length=0,Te.length=0,De.push(i.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.resolveDepthBuffer===!1&&(De.push(j),Te.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ce=n.get(b[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ye(P){return Math.min(r.maxSamples,P.samples)}function _e(P){const b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(P){const b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function lt(P,b){const V=P.colorSpace,Q=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Zi&&V!==Jn&&(st.getTransfer(V)===ft?(Q!==hn||ie!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Ie,this.setupRenderTarget=D,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=H,this.useMultisampledRTT=_e}function vm(i,e){function t(n,r=Jn){let s;const o=st.getTransfer(r);if(n===zn)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ol)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===il)return i.BYTE;if(n===rl)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Lr)return i.HALF_FLOAT;if(n===al)return i.ALPHA;if(n===cl)return i.RGB;if(n===hn)return i.RGBA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===ga)return i.RED;if(n===va)return i.RED_INTEGER;if(n===ll)return i.RG;if(n===_a)return i.RG_INTEGER;if(n===xa)return i.RGBA_INTEGER;if(n===ps||n===ms||n===gs||n===vs)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ps)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ms)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ps)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ms)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Po||n===Do||n===Lo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Co)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Io||n===No)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Uo||n===Io)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===No)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oo||n===Fo||n===zo||n===Bo||n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===jo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Oo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ko)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===Jo||n===$o)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zo)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===ea||n===ta||n===na)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ea)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===na)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const _m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xm=`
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

}`;class Mm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new El(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Nt({vertexShader:_m,fragmentShader:xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ym extends er{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Mm,p={},y=t.getContextAttributes();let _=null,x=null;const E=[],w=[],A=new Me;let C=null;const S=new en;S.viewport=new pt;const M=new en;M.viewport=new pt;const R=[S,M],L=new Hh;let U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=E[q];return ee===void 0&&(ee=new $s,E[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=E[q];return ee===void 0&&(ee=new $s,E[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=E[q];return ee===void 0&&(ee=new $s,E[q]=ee),ee.getHandSpace()};function W(q){const ee=w.indexOf(q.inputSource);if(ee===-1)return;const H=E[ee];H!==void 0&&(H.update(q.inputSource,q.frame,l||o),H.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",$);for(let q=0;q<E.length;q++){const ee=w[q];ee!==null&&(w[q]=null,E[q].disconnect(ee))}U=null,O=null,m.reset();for(const q in p)delete p[q];e.setRenderTarget(_),d=null,f=null,u=null,r=null,x=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",B),r.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,Z=null,J=null;y.depth&&(J=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=y.stencil?Rr:Ar,Z=y.stencil?Tr:ri);const me={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(me),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Bn(f.textureWidth,f.textureHeight,{format:hn,type:zn,depthTexture:new Ea(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const H={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Bn(d.framebufferWidth,d.framebufferHeight,{format:hn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Fe.setContext(r),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(q){for(let ee=0;ee<q.removed.length;ee++){const H=q.removed[ee],Z=w.indexOf(H);Z>=0&&(w[Z]=null,E[Z].disconnect(H))}for(let ee=0;ee<q.added.length;ee++){const H=q.added[ee];let Z=w.indexOf(H);if(Z===-1){for(let me=0;me<E.length;me++)if(me>=w.length){w.push(H),Z=me;break}else if(w[me]===null){w[me]=H,Z=me;break}if(Z===-1)break}const J=E[Z];J&&J.connect(H)}}const G=new I,K=new I;function te(q,ee,H){G.setFromMatrixPosition(ee.matrixWorld),K.setFromMatrixPosition(H.matrixWorld);const Z=G.distanceTo(K),J=ee.projectionMatrix.elements,me=H.projectionMatrix.elements,Ie=J[14]/(J[10]-1),D=J[14]/(J[10]+1),$e=(J[9]+1)/J[5],De=(J[9]-1)/J[5],Te=(J[8]-1)/J[0],ae=(me[8]+1)/me[0],Ye=Ie*Te,_e=Ie*ae,Ne=Z/(-Te+ae),lt=Ne*-Te;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(lt),q.translateZ(Ne),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),J[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const vt=Ie+Ne,P=D+Ne,b=Ye-lt,V=_e+(Z-lt),Q=$e*D/P*vt,ie=De*D/P*vt;q.projectionMatrix.makePerspective(b,V,Q,ie,vt,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function re(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ee=q.near,H=q.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(H=m.depthFar)),L.near=M.near=S.near=ee,L.far=M.far=S.far=H,(U!==L.near||O!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,O=L.far),L.layers.mask=q.layers.mask|6,S.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;const Z=q.parent,J=L.cameras;re(L,Z);for(let me=0;me<J.length;me++)re(J[me],Z);J.length===2?te(L,S,M):L.projectionMatrix.copy(S.projectionMatrix),Ee(q,L,Z)};function Ee(q,ee,H){H===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(H.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ra*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(q){return p[q]};let Ue=null;function He(q,ee){if(h=ee.getViewerPose(l||o),g=ee,h!==null){const H=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Z=!1;H.length!==L.cameras.length&&(L.cameras.length=0,Z=!0);for(let D=0;D<H.length;D++){const $e=H[D];let De=null;if(d!==null)De=d.getViewport($e);else{const ae=u.getViewSubImage(f,$e);De=ae.viewport,D===0&&(e.setRenderTargetTextures(x,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(x))}let Te=R[D];Te===void 0&&(Te=new en,Te.layers.enable(D),Te.viewport=new pt,R[D]=Te),Te.matrix.fromArray($e.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray($e.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(De.x,De.y,De.width,De.height),D===0&&(L.matrix.copy(Te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Z===!0&&L.cameras.push(Te)}const J=r.enabledFeatures;if(J&&J.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(H[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(J&&J.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<H.length;D++){const $e=H[D].camera;if($e){let De=p[$e];De||(De=new El,p[$e]=De);const Te=u.getCameraImage($e);De.sourceTexture=Te}}}}for(let H=0;H<E.length;H++){const Z=w[H],J=E[H];Z!==null&&J!==void 0&&J.update(Z,ee,l||o)}Ue&&Ue(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Fe=new Cl;Fe.setAnimationLoop(He),this.setAnimationLoop=function(q){Ue=q},this.dispose=function(){}}}const fi=new kn,Sm=new ct;function bm(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,fi.copy(x),fi.x*=-1,fi.y*=-1,fi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(fi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Em(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=r[y.id];x===void 0&&(g(y),x=h(y),r[y.id]=x,y.addEventListener("dispose",m));const E=_.program;n.updateUBOMapping(y,E);const w=e.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function h(y){const _=u();y.__bindingPointIndex=_;const x=i.createBuffer(),E=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=r[y.id],x=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=x.length;w<A;w++){const C=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,M=C.length;S<M;S++){const R=C[S];if(d(R,w,S,E)===!0){const L=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let O=0;for(let W=0;W<U.length;W++){const B=U[W],$=v(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,L+O,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,E){const w=y.value,A=_+"_"+x;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{const C=E[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){const _=y.uniforms;let x=0;const E=16;for(let A=0,C=_.length;A<C;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,R=S.length;M<R;M++){const L=S[M],U=Array.isArray(L.value)?L.value:[L.value];for(let O=0,W=U.length;O<W;O++){const B=U[O],$=v(B),G=x%E,K=G%$.boundary,te=G+K;x+=K,te!==0&&E-te<$.storage&&(x+=E-te),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=$.storage}}}const w=x%E;return w>0&&(x+=E-w),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class wm{constructor(e={}){const{canvas:t=ku(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let E=!1;this._outputColorSpace=Vt;let w=0,A=0,C=null,S=-1,M=null;const R=new pt,L=new pt;let U=null;const O=new nt(0);let W=0,B=t.width,$=t.height,G=1,K=null,te=null;const re=new pt(0,0,B,$),Ee=new pt(0,0,B,$);let Ue=!1;const He=new Sa;let Fe=!1,q=!1;const ee=new ct,H=new I,Z=new pt,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Ie(){return C===null?G:1}let D=n;function $e(T,F){return t.getContext(T,F)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zl}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",se,!1),D===null){const F="webgl2";if(D=$e(F,T),D===null)throw $e(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let De,Te,ae,Ye,_e,Ne,lt,vt,P,b,V,Q,ie,j,Pe,ue,Ae,Re,ce,ve,Be,Ce,pe,Ke;function N(){De=new Np(D),De.init(),Ce=new vm(D,De),Te=new Rp(D,De,e,Ce),ae=new mm(D,De),Te.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),Ye=new zp(D),_e=new nm,Ne=new gm(D,De,ae,_e,Te,Ce,Ye),lt=new Pp(x),vt=new Ip(x),P=new Gh(D),pe=new Tp(D,P),b=new Op(D,P,Ye,pe),V=new kp(D,b,P,Ye),ce=new Bp(D,Te,Ne),ue=new Cp(_e),Q=new tm(x,lt,vt,De,Te,pe,ue),ie=new bm(x,_e),j=new rm,Pe=new um(De),Re=new wp(x,lt,vt,ae,V,d,c),Ae=new dm(x,V,Te),Ke=new Em(D,Ye,Te,ae),ve=new Ap(D,De,Ye),Be=new Fp(D,De,Ye),Ye.programs=Q.programs,x.capabilities=Te,x.extensions=De,x.properties=_e,x.renderLists=j,x.shadowMap=Ae,x.state=ae,x.info=Ye}N();const le=new ym(x,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=De.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=De.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(B,$,!1))},this.getSize=function(T){return T.set(B,$)},this.setSize=function(T,F,X=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,$=F,t.width=Math.floor(T*G),t.height=Math.floor(F*G),X===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(B*G,$*G).floor()},this.setDrawingBufferSize=function(T,F,X){B=T,$=F,G=X,t.width=Math.floor(T*X),t.height=Math.floor(F*X),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(re)},this.setViewport=function(T,F,X,Y){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,F,X,Y),ae.viewport(R.copy(re).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Ee)},this.setScissor=function(T,F,X,Y){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,F,X,Y),ae.scissor(L.copy(Ee).multiplyScalar(G).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){ae.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){te=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,X=!0){let Y=0;if(T){let z=!1;if(C!==null){const oe=C.texture.format;z=oe===xa||oe===_a||oe===va}if(z){const oe=C.texture.type,ge=oe===zn||oe===ri||oe===wr||oe===Tr||oe===pa||oe===ma,be=Re.getClearColor(),xe=Re.getClearAlpha(),ze=be.r,ke=be.g,Le=be.b;ge?(g[0]=ze,g[1]=ke,g[2]=Le,g[3]=xe,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=ze,v[1]=ke,v[2]=Le,v[3]=xe,D.clearBufferiv(D.COLOR,0,v))}else Y|=D.COLOR_BUFFER_BIT}F&&(Y|=D.DEPTH_BUFFER_BIT),X&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Re.dispose(),j.dispose(),Pe.dispose(),_e.dispose(),lt.dispose(),vt.dispose(),V.dispose(),pe.dispose(),Ke.dispose(),Q.dispose(),le.dispose(),le.removeEventListener("sessionstart",Mn),le.removeEventListener("sessionend",Ha),si.stop()};function he(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=Ye.autoReset,F=Ae.enabled,X=Ae.autoUpdate,Y=Ae.needsUpdate,z=Ae.type;N(),Ye.autoReset=T,Ae.enabled=F,Ae.autoUpdate=X,Ae.needsUpdate=Y,Ae.type=z}function se(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){const F=T.target;F.removeEventListener("dispose",ne),we(F)}function we(T){Ge(T),_e.remove(T)}function Ge(T){const F=_e.get(T).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,Y,z,oe){F===null&&(F=J);const ge=z.isMesh&&z.matrixWorld.determinant()<0,be=Wl(T,F,X,Y,z);ae.setMaterial(Y,ge);let xe=X.index,ze=1;if(Y.wireframe===!0){if(xe=b.getWireframeAttribute(X),xe===void 0)return;ze=2}const ke=X.drawRange,Le=X.attributes.position;let tt=ke.start*ze,ht=(ke.start+ke.count)*ze;oe!==null&&(tt=Math.max(tt,oe.start*ze),ht=Math.min(ht,(oe.start+oe.count)*ze)),xe!==null?(tt=Math.max(tt,0),ht=Math.min(ht,xe.count)):Le!=null&&(tt=Math.max(tt,0),ht=Math.min(ht,Le.count));const St=ht-tt;if(St<0||St===1/0)return;pe.setup(z,Y,be,X,xe);let xt,gt=ve;if(xe!==null&&(xt=P.get(xe),gt=Be,gt.setIndex(xt)),z.isMesh)Y.wireframe===!0?(ae.setLineWidth(Y.wireframeLinewidth*Ie()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(z.isLine){let Oe=Y.linewidth;Oe===void 0&&(Oe=1),ae.setLineWidth(Oe*Ie()),z.isLineSegments?gt.setMode(D.LINES):z.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else z.isPoints?gt.setMode(D.POINTS):z.isSprite&&gt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))gt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Oe=z._multiDrawStarts,Mt=z._multiDrawCounts,rt=z._multiDrawCount,Zt=xe?P.get(xe).bytesPerElement:1,yi=_e.get(Y).currentProgram.getUniforms();for(let Jt=0;Jt<rt;Jt++)yi.setValue(D,"_gl_DrawID",Jt),gt.render(Oe[Jt]/Zt,Mt[Jt])}else if(z.isInstancedMesh)gt.renderInstances(tt,St,z.count);else if(X.isInstancedBufferGeometry){const Oe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Mt=Math.min(X.instanceCount,Oe);gt.renderInstances(tt,St,Mt)}else gt.render(tt,St)};function _t(T,F,X){T.transparent===!0&&T.side===qt&&T.forceSinglePass===!1?(T.side=Gt,T.needsUpdate=!0,Or(T,F,X),T.side=Fn,T.needsUpdate=!0,Or(T,F,X),T.side=qt):Or(T,F,X)}this.compile=function(T,F,X=null){X===null&&(X=T),p=Pe.get(X),p.init(F),_.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const Y=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const oe=z.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){const be=oe[ge];_t(be,X,z),Y.add(be)}else _t(oe,X,z),Y.add(oe)}),p=_.pop(),Y},this.compileAsync=function(T,F,X=null){const Y=this.compile(T,F,X);return new Promise(z=>{function oe(){if(Y.forEach(function(ge){_e.get(ge).currentProgram.isReady()&&Y.delete(ge)}),Y.size===0){z(T);return}setTimeout(oe,10)}De.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ot=null;function Rn(T){ot&&ot(T)}function Mn(){si.stop()}function Ha(){si.start()}const si=new Cl;si.setAnimationLoop(Rn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(T){ot=T,le.setAnimationLoop(T),T===null?si.stop():si.start()},le.addEventListener("sessionstart",Mn),le.addEventListener("sessionend",Ha),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,F,C),p=Pe.get(T,_.length),p.init(F),_.push(p),ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),He.setFromProjectionMatrix(ee,wn,F.reversedDepth),q=this.localClippingEnabled,Fe=ue.init(this.clippingPlanes,q),m=j.get(T,y.length),m.init(),y.push(m),le.enabled===!0&&le.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&As(oe,F,-1/0,x.sortObjects)}As(T,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,te),me=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,me&&Re.addToRenderList(m,T),this.info.render.frame++,Fe===!0&&ue.beginShadows();const X=p.state.shadowsArray;Ae.render(X,T,F),Fe===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,z=m.transmissive;if(p.setupLights(),F.isArrayCamera){const oe=F.cameras;if(z.length>0)for(let ge=0,be=oe.length;ge<be;ge++){const xe=oe[ge];Ga(Y,z,T,xe)}me&&Re.render(T);for(let ge=0,be=oe.length;ge<be;ge++){const xe=oe[ge];Va(m,T,xe,xe.viewport)}}else z.length>0&&Ga(Y,z,T,F),me&&Re.render(T),Va(m,T,F);C!==null&&A===0&&(Ne.updateMultisampleRenderTarget(C),Ne.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,F),pe.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],Fe===!0&&ue.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function As(T,F,X,Y){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||He.intersectsSprite(T)){Y&&Z.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);const ge=V.update(T),be=T.material;be.visible&&m.push(T,ge,be,X,Z.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||He.intersectsObject(T))){const ge=V.update(T),be=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Z.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Z.copy(ge.boundingSphere.center)),Z.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(be)){const xe=ge.groups;for(let ze=0,ke=xe.length;ze<ke;ze++){const Le=xe[ze],tt=be[Le.materialIndex];tt&&tt.visible&&m.push(T,ge,tt,X,Z.z,Le)}}else be.visible&&m.push(T,ge,be,X,Z.z,null)}}const oe=T.children;for(let ge=0,be=oe.length;ge<be;ge++)As(oe[ge],F,X,Y)}function Va(T,F,X,Y){const z=T.opaque,oe=T.transmissive,ge=T.transparent;p.setupLightsView(X),Fe===!0&&ue.setGlobalState(x.clippingPlanes,X),Y&&ae.viewport(R.copy(Y)),z.length>0&&Nr(z,F,X),oe.length>0&&Nr(oe,F,X),ge.length>0&&Nr(ge,F,X),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Ga(T,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Bn(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?Lr:zn,minFilter:Qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const oe=p.state.transmissionRenderTarget[Y.id],ge=Y.viewport||R;oe.setSize(ge.z*x.transmissionResolutionScale,ge.w*x.transmissionResolutionScale);const be=x.getRenderTarget(),xe=x.getActiveCubeFace(),ze=x.getActiveMipmapLevel();x.setRenderTarget(oe),x.getClearColor(O),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),me&&Re.render(X);const ke=x.toneMapping;x.toneMapping=ti;const Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Fe===!0&&ue.setGlobalState(x.clippingPlanes,Y),Nr(T,X,Y),Ne.updateMultisampleRenderTarget(oe),Ne.updateRenderTargetMipmap(oe),De.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ht=0,St=F.length;ht<St;ht++){const xt=F[ht],gt=xt.object,Oe=xt.geometry,Mt=xt.material,rt=xt.group;if(Mt.side===qt&&gt.layers.test(Y.layers)){const Zt=Mt.side;Mt.side=Gt,Mt.needsUpdate=!0,Wa(gt,X,Y,Oe,Mt,rt),Mt.side=Zt,Mt.needsUpdate=!0,tt=!0}}tt===!0&&(Ne.updateMultisampleRenderTarget(oe),Ne.updateRenderTargetMipmap(oe))}x.setRenderTarget(be,xe,ze),x.setClearColor(O,W),Le!==void 0&&(Y.viewport=Le),x.toneMapping=ke}function Nr(T,F,X){const Y=F.isScene===!0?F.overrideMaterial:null;for(let z=0,oe=T.length;z<oe;z++){const ge=T[z],be=ge.object,xe=ge.geometry,ze=ge.group;let ke=ge.material;ke.allowOverride===!0&&Y!==null&&(ke=Y),be.layers.test(X.layers)&&Wa(be,F,X,xe,ke,ze)}}function Wa(T,F,X,Y,z,oe){T.onBeforeRender(x,F,X,Y,z,oe),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(x,F,X,Y,T,oe),z.transparent===!0&&z.side===qt&&z.forceSinglePass===!1?(z.side=Gt,z.needsUpdate=!0,x.renderBufferDirect(X,F,Y,z,T,oe),z.side=Fn,z.needsUpdate=!0,x.renderBufferDirect(X,F,Y,z,T,oe),z.side=qt):x.renderBufferDirect(X,F,Y,z,T,oe),T.onAfterRender(x,F,X,Y,z,oe)}function Or(T,F,X){F.isScene!==!0&&(F=J);const Y=_e.get(T),z=p.state.lights,oe=p.state.shadowsArray,ge=z.state.version,be=Q.getParameters(T,z.state,oe,F,X),xe=Q.getProgramCacheKey(be);let ze=Y.programs;Y.environment=T.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(T.isMeshStandardMaterial?vt:lt).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",ne),ze=new Map,Y.programs=ze);let ke=ze.get(xe);if(ke!==void 0){if(Y.currentProgram===ke&&Y.lightsStateVersion===ge)return qa(T,be),ke}else be.uniforms=Q.getUniforms(T),T.onBeforeCompile(be,x),ke=Q.acquireProgram(be,xe),ze.set(xe,ke),Y.uniforms=be.uniforms;const Le=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=ue.uniform),qa(T,be),Y.needsLights=ql(T),Y.lightsStateVersion=ge,Y.needsLights&&(Le.ambientLightColor.value=z.state.ambient,Le.lightProbe.value=z.state.probe,Le.directionalLights.value=z.state.directional,Le.directionalLightShadows.value=z.state.directionalShadow,Le.spotLights.value=z.state.spot,Le.spotLightShadows.value=z.state.spotShadow,Le.rectAreaLights.value=z.state.rectArea,Le.ltc_1.value=z.state.rectAreaLTC1,Le.ltc_2.value=z.state.rectAreaLTC2,Le.pointLights.value=z.state.point,Le.pointLightShadows.value=z.state.pointShadow,Le.hemisphereLights.value=z.state.hemi,Le.directionalShadowMap.value=z.state.directionalShadowMap,Le.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Le.spotShadowMap.value=z.state.spotShadowMap,Le.spotLightMatrix.value=z.state.spotLightMatrix,Le.spotLightMap.value=z.state.spotLightMap,Le.pointShadowMap.value=z.state.pointShadowMap,Le.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=ke,Y.uniformsList=null,ke}function Xa(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=_s.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function qa(T,F){const X=_e.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Wl(T,F,X,Y,z){F.isScene!==!0&&(F=J),Ne.resetTextureUnits();const oe=F.fog,ge=Y.isMeshStandardMaterial?F.environment:null,be=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Zi,xe=(Y.isMeshStandardMaterial?vt:lt).get(Y.envMap||ge),ze=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ke=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Le=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,ht=!!X.morphAttributes.color;let St=ti;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(St=x.toneMapping);const xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=xt!==void 0?xt.length:0,Oe=_e.get(Y),Mt=p.state.lights;if(Fe===!0&&(q===!0||T!==M)){const Bt=T===M&&Y.id===S;ue.setState(Y,T,Bt)}let rt=!1;Y.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Mt.state.version||Oe.outputColorSpace!==be||z.isBatchedMesh&&Oe.batching===!1||!z.isBatchedMesh&&Oe.batching===!0||z.isBatchedMesh&&Oe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Oe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Oe.instancing===!1||!z.isInstancedMesh&&Oe.instancing===!0||z.isSkinnedMesh&&Oe.skinning===!1||!z.isSkinnedMesh&&Oe.skinning===!0||z.isInstancedMesh&&Oe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Oe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Oe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Oe.instancingMorph===!1&&z.morphTexture!==null||Oe.envMap!==xe||Y.fog===!0&&Oe.fog!==oe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ue.numPlanes||Oe.numIntersection!==ue.numIntersection)||Oe.vertexAlphas!==ze||Oe.vertexTangents!==ke||Oe.morphTargets!==Le||Oe.morphNormals!==tt||Oe.morphColors!==ht||Oe.toneMapping!==St||Oe.morphTargetsCount!==gt)&&(rt=!0):(rt=!0,Oe.__version=Y.version);let Zt=Oe.currentProgram;rt===!0&&(Zt=Or(Y,F,z));let yi=!1,Jt=!1,or=!1;const yt=Zt.getUniforms(),on=Oe.uniforms;if(ae.useProgram(Zt.program)&&(yi=!0,Jt=!0,or=!0),Y.id!==S&&(S=Y.id,Jt=!0),yi||M!==T){ae.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(D,"projectionMatrix",T.projectionMatrix),yt.setValue(D,"viewMatrix",T.matrixWorldInverse);const Xt=yt.map.cameraPosition;Xt!==void 0&&Xt.setValue(D,H.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&yt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&yt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Jt=!0,or=!0)}if(z.isSkinnedMesh){yt.setOptional(D,z,"bindMatrix"),yt.setOptional(D,z,"bindMatrixInverse");const Bt=z.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),yt.setValue(D,"boneTexture",Bt.boneTexture,Ne))}z.isBatchedMesh&&(yt.setOptional(D,z,"batchingTexture"),yt.setValue(D,"batchingTexture",z._matricesTexture,Ne),yt.setOptional(D,z,"batchingIdTexture"),yt.setValue(D,"batchingIdTexture",z._indirectTexture,Ne),yt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&yt.setValue(D,"batchingColorTexture",z._colorsTexture,Ne));const an=X.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&ce.update(z,X,Zt),(Jt||Oe.receiveShadow!==z.receiveShadow)&&(Oe.receiveShadow=z.receiveShadow,yt.setValue(D,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(on.envMap.value=xe,on.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(on.envMapIntensity.value=F.environmentIntensity),Jt&&(yt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Oe.needsLights&&Xl(on,or),oe&&Y.fog===!0&&ie.refreshFogUniforms(on,oe),ie.refreshMaterialUniforms(on,Y,G,$,p.state.transmissionRenderTarget[T.id]),_s.upload(D,Xa(Oe),on,Ne)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_s.upload(D,Xa(Oe),on,Ne),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&yt.setValue(D,"center",z.center),yt.setValue(D,"modelViewMatrix",z.modelViewMatrix),yt.setValue(D,"normalMatrix",z.normalMatrix),yt.setValue(D,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Bt=Y.uniformsGroups;for(let Xt=0,Rs=Bt.length;Xt<Rs;Xt++){const oi=Bt[Xt];Ke.update(oi,Zt),Ke.bind(oi,Zt)}}return Zt}function Xl(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function ql(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,X){const Y=_e.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),_e.get(T.texture).__webglTexture=F,_e.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const X=_e.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const Yl=D.createFramebuffer();this.setRenderTarget=function(T,F=0,X=0){C=T,w=F,A=X;let Y=!0,z=null,oe=!1,ge=!1;if(T){const xe=_e.get(T);if(xe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(xe.__webglFramebuffer===void 0)Ne.setupRenderTarget(T);else if(xe.__hasExternalTextures)Ne.rebindTextures(T,_e.get(T.texture).__webglTexture,_e.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Le=T.depthTexture;if(xe.__boundDepthTexture!==Le){if(Le!==null&&_e.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(T)}}const ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ge=!0);const ke=_e.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?z=ke[F][X]:z=ke[F],oe=!0):T.samples>0&&Ne.useMultisampledRTT(T)===!1?z=_e.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?z=ke[X]:z=ke,R.copy(T.viewport),L.copy(T.scissor),U=T.scissorTest}else R.copy(re).multiplyScalar(G).floor(),L.copy(Ee).multiplyScalar(G).floor(),U=Ue;if(X!==0&&(z=Yl),ae.bindFramebuffer(D.FRAMEBUFFER,z)&&Y&&ae.drawBuffers(T,z),ae.viewport(R),ae.scissor(L),ae.setScissorTest(U),oe){const xe=_e.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,X)}else if(ge){const xe=F;for(let ze=0;ze<T.textures.length;ze++){const ke=_e.get(T.textures[ze]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ze,ke.__webglTexture,X,xe)}}else if(T!==null&&X!==0){const xe=_e.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xe.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(T,F,X,Y,z,oe,ge,be=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe){ae.bindFramebuffer(D.FRAMEBUFFER,xe);try{const ze=T.textures[be],ke=ze.format,Le=ze.type;if(!Te.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Y&&X>=0&&X<=T.height-z&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+be),D.readPixels(F,X,Y,z,Ce.convert(ke),Ce.convert(Le),oe))}finally{const ze=C!==null?_e.get(C).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,Y,z,oe,ge,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe)if(F>=0&&F<=T.width-Y&&X>=0&&X<=T.height-z){ae.bindFramebuffer(D.FRAMEBUFFER,xe);const ze=T.textures[be],ke=ze.format,Le=ze.type;if(!Te.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+be),D.readPixels(F,X,Y,z,Ce.convert(ke),Ce.convert(Le),0);const ht=C!==null?_e.get(C).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,ht);const St=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hu(D,St,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.deleteBuffer(tt),D.deleteSync(St),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,X=0){const Y=Math.pow(2,-X),z=Math.floor(T.image.width*Y),oe=Math.floor(T.image.height*Y),ge=F!==null?F.x:0,be=F!==null?F.y:0;Ne.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,ge,be,z,oe),ae.unbindTexture()};const Kl=D.createFramebuffer(),jl=D.createFramebuffer();this.copyTextureToTexture=function(T,F,X=null,Y=null,z=0,oe=null){oe===null&&(z!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=z,z=0):oe=0);let ge,be,xe,ze,ke,Le,tt,ht,St;const xt=T.isCompressedTexture?T.mipmaps[oe]:T.image;if(X!==null)ge=X.max.x-X.min.x,be=X.max.y-X.min.y,xe=X.isBox3?X.max.z-X.min.z:1,ze=X.min.x,ke=X.min.y,Le=X.isBox3?X.min.z:0;else{const an=Math.pow(2,-z);ge=Math.floor(xt.width*an),be=Math.floor(xt.height*an),T.isDataArrayTexture?xe=xt.depth:T.isData3DTexture?xe=Math.floor(xt.depth*an):xe=1,ze=0,ke=0,Le=0}Y!==null?(tt=Y.x,ht=Y.y,St=Y.z):(tt=0,ht=0,St=0);const gt=Ce.convert(F.format),Oe=Ce.convert(F.type);let Mt;F.isData3DTexture?(Ne.setTexture3D(F,0),Mt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ne.setTexture2DArray(F,0),Mt=D.TEXTURE_2D_ARRAY):(Ne.setTexture2D(F,0),Mt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const rt=D.getParameter(D.UNPACK_ROW_LENGTH),Zt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),yi=D.getParameter(D.UNPACK_SKIP_PIXELS),Jt=D.getParameter(D.UNPACK_SKIP_ROWS),or=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Le);const yt=T.isDataArrayTexture||T.isData3DTexture,on=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const an=_e.get(T),Bt=_e.get(F),Xt=_e.get(an.__renderTarget),Rs=_e.get(Bt.__renderTarget);ae.bindFramebuffer(D.READ_FRAMEBUFFER,Xt.__webglFramebuffer),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rs.__webglFramebuffer);for(let oi=0;oi<xe;oi++)yt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.get(T).__webglTexture,z,Le+oi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.get(F).__webglTexture,oe,St+oi)),D.blitFramebuffer(ze,ke,ge,be,tt,ht,ge,be,D.DEPTH_BUFFER_BIT,D.NEAREST);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||_e.has(T)){const an=_e.get(T),Bt=_e.get(F);ae.bindFramebuffer(D.READ_FRAMEBUFFER,Kl),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,jl);for(let Xt=0;Xt<xe;Xt++)yt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,an.__webglTexture,z,Le+Xt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,an.__webglTexture,z),on?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.__webglTexture,oe,St+Xt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bt.__webglTexture,oe),z!==0?D.blitFramebuffer(ze,ke,ge,be,tt,ht,ge,be,D.COLOR_BUFFER_BIT,D.NEAREST):on?D.copyTexSubImage3D(Mt,oe,tt,ht,St+Xt,ze,ke,ge,be):D.copyTexSubImage2D(Mt,oe,tt,ht,ze,ke,ge,be);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else on?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Mt,oe,tt,ht,St,ge,be,xe,gt,Oe,xt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Mt,oe,tt,ht,St,ge,be,xe,gt,xt.data):D.texSubImage3D(Mt,oe,tt,ht,St,ge,be,xe,gt,Oe,xt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,tt,ht,ge,be,gt,Oe,xt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,tt,ht,xt.width,xt.height,gt,xt.data):D.texSubImage2D(D.TEXTURE_2D,oe,tt,ht,ge,be,gt,Oe,xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Zt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,yi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Jt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,or),oe===0&&F.generateMipmaps&&D.generateMipmap(Mt),ae.unbindTexture()},this.initRenderTarget=function(T){_e.get(T).__webglFramebuffer===void 0&&Ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ne.setTextureCube(T,0):T.isData3DTexture?Ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ne.setTexture2DArray(T,0):Ne.setTexture2D(T,0),ae.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,ae.reset(),pe.reset()}}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const gr=new I;function ln(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;gr.copy(e),gr[n]=0,gr.normalize();const l=.5*o/(o+a),h=1-gr.angleTo(i)/c;return Math.sign(gr[t])===1?h*l:a/(o+a)+l+l*(1-h)}class Oa extends An{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new I,l=new I,h=new I(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new I,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[y+0]=ln(v,l,"z","y",s,n),d[y+1]=1-ln(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),d[y+0]=1-ln(v,l,"z","y",s,n),d[y+1]=1-ln(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),d[y+0]=1-ln(v,l,"x","z",s,e),d[y+1]=ln(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),d[y+0]=1-ln(v,l,"x","z",s,e),d[y+1]=1-ln(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),d[y+0]=1-ln(v,l,"x","y",s,e),d[y+1]=1-ln(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),d[y+0]=ln(v,l,"x","y",s,e),d[y+1]=1-ln(v,l,"y","x",s,t);break}}static fromJSON(e){return new Oa(e.width,e.height,e.depth,e.segments,e.radius)}}const{PI:Se,sin:de,cos:We,abs:xi,max:Tm,pow:hs}=Math,Pt=Se*2,Ut=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),at=(i,e,t)=>i+(e-i)*t;function qe(i,e,t){const n=Ut((t-i)/(e-i));return n*n*(3-2*n)}function Vn(i=27){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}const et=(i,e,t)=>new I(i,e,t),Am=et(0,1,0),ho=new Map;function Qi(i,e){return ho.has(i)||ho.set(i,e()),ho.get(i)}function je(i,e=0,t=0,n=0,r=0){const s=new nn;return s.position.set(e,t,n),s.rotation.y=r,i.add(s),s}function Gn(i,e,t,n=0,r=0,s=0,o=0,a=null){const c=new zt;return c.geometry=t,c.userData={material:e,uv:a},c.position.set(n,r,s),c.rotation.y=o,i.add(c),c}function Rm(i,e,t,n){const r=n>.025?3:1,s=r*2+1,o=new Oa(i,e,t,r,n),a=new An(1,1,1,s,s,s);for(const c of["position","normal","uv"]){const l=a.attributes[c],h=o.attributes[c];for(let u=0;u<a.index.count;u++)l.copyAt(a.index.getX(u),h,u)}return a}function k(i,e,t,n,r,s,o,a,c=0,l=0){const h=c>0?Qi([s,o,a,c].join("/"),()=>Rm(s,o,a,c)):Qi("b",()=>new An(1,1,1)),u=Gn(i,e,h,t,n,r,l,"box");return c||u.scale.set(s,o,a),u}function sn(i,e,t,n,r,s,o=s,a=s,c=16){const l=Qi("s"+c,()=>new Es(1,c,Math.max(6,c>>1))),h=Gn(i,e,l,t,n,r,0,[Pt*s,Se*o]);return h.scale.set(s,o,a),h}function Ve(i,e,t,n,r,s,o,a=s,c=32){const l=a/s,h=Qi("c"+c+" "+l,()=>new Ta(l,1,1,c)),u=Gn(i,e,h,t,n,r,0,[Pt*s,o]);return u.scale.set(s,o,s),u}function Je(i,e,t,n,r=.01,s=r,o=12){const a=et(...n).sub(et(...t)),c=Ve(i,e,...t,r,a.length(),s,o);return c.position.addScaledVector(a,.5),c.quaternion.setFromUnitVectors(Am,a.normalize()),c}function wt(i,e,t,n,r,s,o=.01,a=40){const c=Gn(i,e,Qi("t"+[o/s,a],()=>new Da(1,o/s,7,a)),t,n,r,0,[Pt*s,Pt*o]);return c.scale.setScalar(s),c.rotation.x=Se/2,c}function Dt(i,e,t,n=.01,r=16,s=!1,o=6){const a=new Tl(t.map(c=>et(...c)),s);return Gn(i,e,new La(a,r,n,o,s),0,0,0,0,[a.getLength(),Pt*n])}function xn(i,e,t,n,r,s,o=36){const a=new Pa(s.map(c=>new Me(...c)),o);return Gn(i,e,a,t,n,r,0,[Pt*Math.max(...s.map(c=>c[0])),Math.max(...s.map(c=>c[1]))])}function Cm(i,e,t,n=!1){const r=[],s=[],o=[];for(let c=0;c<=e;c++)for(let l=0;l<=i;l++){const h=l/i,u=c/e;if(r.push(...t(h,u,l,c)),s.push(h,u),l*c){const f=c*(i+1)+l,d=f-i-1;n?o.push(d-1,f,d,d-1,f-1,f):o.push(d-1,d,f,d-1,f,f-1)}}const a=new Tt;return a.setIndex(o),a.setAttribute("position",new it(r,3)),a.setAttribute("uv",new it(s,2)),a.computeVertexNormals(),a}function Tn(i,e,t,n,r,s=[1,1],o=!1){return Gn(i,e,Cm(t,n,r,o),0,0,0,0,s)}function Dr(i,e,t,n,r,s,o,a=0){const c=Gn(i,e,Qi("flat",()=>new Kt(1,1)),t,n,r,a,[1,1]);return c.scale.set(s,o,1),c}function Il(i,e,t=!1){const n=new Tt,r=[],s=[],o=[],a=[],c=[],l=[];n.userData.faces=[];const h=new ct,u=new Xe,f=et(),d=et();i.updateMatrixWorld(!0);const g=i.matrixWorld.clone().invert();if(i.traverse(v=>{if(!v.geometry)return;const{geometry:m,userData:{material:p,uv:y}}=v;h.multiplyMatrices(g,v.matrixWorld),u.getNormalMatrix(h);const _=r.length/3,x=m.attributes,E=e(p),w=y==="box";if(t&&w){m.boundingBox||m.computeBoundingBox();const M=m.boundingBox,R=i.matrixWorld.clone().multiply(h);for(let L=0;L<6;L++){const U=L>>1,O=(U+1)%3,W=(U+2)%3,B=M.min.clone().setComponent(U,(L%2?M.min:M.max).getComponent(U)),$=B.clone().setComponent(O,M.max.getComponent(O)).applyMatrix4(R),G=B.clone().setComponent(W,M.max.getComponent(W)).applyMatrix4(R);B.applyMatrix4(R),$.sub(B),G.sub(B);const K=et().setComponent(U,L%2?-1:1).transformDirection(R),te=m.attributes.position.count/6;n.userData.faces.push({start:B,a:$,d:G,normal:K,first:_+L*te,count:te})}}if(t&&m.type==="CylinderGeometry"){const M=i.matrixWorld.clone().multiply(h);for(const R of m.groups){if(R.materialIndex===0)continue;const L=R.materialIndex===1,U=L?m.parameters.radiusTop:m.parameters.radiusBottom,O=L?.5:-.5,W=m.index.array.subarray(R.start,R.start+R.count),B=Math.min(...W),$=Math.max(...W)-B+1,G=et(-U,O,-U).applyMatrix4(M),K=et(U,O,-U).applyMatrix4(M).sub(G),te=et(-U,O,U).applyMatrix4(M).sub(G),re=et(0,L?1:-1,0).transformDirection(M);n.userData.faces.push({start:G,a:K,d:te,normal:re,first:_+B,count:$})}}const A=v.scale.x,C=v.scale.y,S=v.scale.z;for(let M=0;M<x.position.count;M++){if(f.fromBufferAttribute(x.position,M),d.fromBufferAttribute(x.normal,M),y==="top")o.push(f.x*A,f.z*S);else if(w){const R=xi(d.x),L=xi(d.y),U=xi(d.z);L>=R&&L>=U?o.push(f.x*A,f.z*S):R>=U?o.push(f.z*S,f.y*C):o.push(f.x*A,f.y*C)}else o.push(x.uv.getX(M)*(y?.[0]??1),x.uv.getY(M)*(y?.[1]??1));f.applyMatrix4(h),d.applyNormalMatrix(u),r.push(f.x,f.y,f.z),s.push(d.x,d.y,d.z),a.push(E),l.push(x.sewn?.getX(M)??0)}if(m.index)for(const M of m.index.array)c.push(_+M);else for(let M=0;M<x.position.count;M++)c.push(_+M)}),!c.length)throw Error("空图层 "+i.name);n.setIndex(c);for(const[v,m,p]of[["position",r,3],["normal",s,3],["uv",o,2],["finish",a,1]])n.setAttribute(v,new it(m,p));return n.setAttribute("sewn",new it(l,1)),n.computeBoundingBox(),n}class Pm{constructor(e){this.plan=e,this.w=e.building_width_m,this.d=e.building_depth_m,this.h=e.ceiling_height_m,this.rooms=Object.fromEntries(e.rooms.map(t=>[t.role,{...t,x:t.origin_m[0],z:t.origin_m[1],w:t.width_m,d:t.depth_m}])),this.holes=Object.fromEntries(e.openings.map(t=>[t.name,t])),this.layers=[],this.obstacles=[],this.lamps=[]}layer(e,t,n=0,r=0,s=0,o=0,a=0){const c=new nn;return c.position.set(n,r,s),c.rotation.y=o,c.name=e,c.userData={kind:t,delay:a},this.layers.push(c),c}block(e,t,n,r,s="furniture"){this.obstacles.push([e-n/2,t-r/2,e+n/2,t+r/2,s])}}const Nl={base:["e1c9a9","b7875b","865335",.71],cap:["bb9e80","967353","684330",.73],plaster:["f6e9d5","ede6d5","eed3b8",.91],trim:["fff7e6","ebcf9e","e0ad75",.64],parquet:["bc925f","dab084","a9623d",.63],deck:["bf9065","af764e","83563f",.68],oak:["b37f52","c89b67","996344",.55],wood:["754c37","936333","573127",.59],window:["997251","8b592f","7f5537",.48],cupboard:["9da389","e7dbbe","697669",.56],brass:["c99648","7b6244","ce9038",.32,.93],marble:["f2eadb","ddd0b9","dfb99b",.39],tile:["efdec4","d7ccba","cfb9a1",.46],iron:["594b3d","47453d","403934",.41,.65],linen:["f4e3c6","a4ae89","a65336",.93],pillow:["fff5e6","eee4cf","ffe2bb",.89],accent:["ba6e50","536b49","929368",.87],throw:["869478","ba7c40","923530",.97],rug:["e7d5b3","c7ac86","ad7c57",.96],opal:["fff7d3","ffedc3","ffcc87",.31],shade:["f8e7b9","efe4c9","ffc379",.81],china:["fff9eb","e5e3dc","ecd2b3",.28],mirror:["a5b2ab","a9b3a7","baa087",.15,.75],clay:["b96d46","7d523b","bd6945",.82],earth:["563724","463225","48332a",.94],leaf:["52653e","526a3b","2d4e41",.65],duvet:["f7e7cb","bec5a6","d6b296",.93],piping:["dfd0b8","aa9772","eed1a7",.88],thread:["a8815c","726753","6f382b",.93],tassel:["e4ceaa","d1b988","c0814a",.97],bark:["71523b","5f4735","5b422e",.83],stem:["596330","515132","595237",.79],sage:["627848","738251","5a7464",.73],vein:["99a869","abae73","8e9664",.89],limestone:["d9c1a1","d6ccb2","7e614d",.78],blush:["c45643","edcca1","c43e2e",.85],petal:["fff0cd","fffcea","f4cdad",.88],honey:["eaab52","b86e3c","cd7c38",.81],pollen:["b86815","904617","d29548",.93],paper:["f9edda","fcf7e6","e9dfcc",.76],sageBook:["696f4a","7b623b","913932",.75],tobacco:["844027","9e6e44","803929",.72],coal:["3c3531","282722","3a3135",.46,.158],coffee:["4a2212","301c11","47220c",.2],tea:["995529","85823a","7e3031",.26],rose:["dbac93","9a855b","aa5c4c",.81],tray:["9f6b3f","ce9c6f","914e2c",.67],ribs:["e4d0b0","d6a873","865542",.68],paperShade:["ffe4bc","ffedc9","ffa350",.87],enamel:["e6dcc4","d8cab4","d4d1bb",.36],steel:["babbb8","b8b1a1","b7a994",.32,.88],backsplash:["efdeca","c1b392","a2a68e",.3],linenTile:["d9c8b2","807d6f","ccc4ab",.35],terracotta:["a55234","7c5538","ad5a39",.71],water:["426663","567974","586e71",.22],photo:["ffffff","ffffff","ffffff",.55],note:["ffffff","ffffff","ffffff",.74],printA:["ffffff","ffffff","ffffff",.78],printB:["ffffff","ffffff","ffffff",.78],poster:["ffffff","ffffff","ffffff",.78],wax:["f2e3c4","ebdaba","e9bb84",.8],glow:["fff2ca","ffedcd","ffc865",.41],glass:["bbc4bd","bcc6c7","9ca9ac",.18,.37],felt:["ddd0bf","675f4e","7f3027",.94],velvet:["7c8e64","805d43","55372b",.95],cushion:["e2ceb6","99a483","e9b088",.97],groove:["956348","64462e","3e2d26",.72],fluted:["a56d47","9e7143","754732",.58],bookBlue:["4d5e63","5b5a4d","434942",.68],goldEdge:["ecc778","836c42","eda34b",.24,.91],floorCloth:["e9d7b7","cfb994","7b392b",.95],weaving:["b78858","ae7b45","b97948",.85],teaTowel:["eee6d6","baae94","d0af91",.91],rice:["f9eacc","f9f2d5","ffcd83",.78],weft:["a97e54","bd956a","a56232",.94],bamboo:["dc9753","b88a4e","755649",.81],bulb:["ecc07d","f8d89a","fff0b6",.52],wire:["56391e","7e6338","612f19",.62,.16],olive:["899240","8b9052","75703a",.75]},gi=Object.keys(Nl),Ol=i=>{const e=gi.indexOf(i);if(e<0)throw Error("未知饰面 "+i);return e};function Dm(){const i=new Float32Array(gi.length*4*4);for(let[t,n]of gi.entries()){const r=Nl[n];for(let s=0;s<3;s++){const o=new nt("#"+r[s]);i.set([o.r,o.g,o.b,1],4*(s*gi.length+t))}i.set([r[3],r[4]||0,0,0],4*(3*gi.length+t))}const e=new bl(i,gi.length,4,hn,vn);return e.needsUpdate=!0,e}const Lm=Object.fromEntries(gi.map((i,e)=>["M_"+i,e])),Um=`attribute float finish,sewn;
varying float clothEdge;
attribute vec4 rad;
attribute vec4 vis;
varying vec2 vUv;
varying vec3 P,N;
varying vec4 lighting;
varying vec4 vLights;
flat varying int id;
void main() {
  P=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(mat3(modelMatrix)*normal);
  vUv=uv;
  id=int(finish+.5);
  clothEdge=sewn;
  lighting=rad;
  vLights=vis;
  if(vis.w>.5){
    vec4 b=rad*255.;
    lighting.xy=vec2((b.w-128.)*256.+b.z,b.y*256.+b.x)/vec2(32767.,65535.);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}
`,Im=`precision highp sampler2DShadow;
uniform sampler2D paletteMap,oakMap,flaxMap,boucleMap,calciteMap,limeMap,grainMap;
uniform sampler2D bounceMap,lampsMap,leavesMap;
uniform sampler2DShadow shadowTex;
uniform sampler2D keepsake,priorPicture,noteCard,printsMap;
uniform mat4 sunMatrix;
uniform vec3 sunDir,styles;
uniform float progress,develop,bed,ambientLamp,opened,bounceScale,reflections,exposure,arrival,inside;
uniform vec4 lamps[LIGHTS];
uniform vec4 opening;
uniform vec4 bedroomWindow,sideWindow,sectionFill;
uniform vec2 floorSize,bathEdges;
varying vec3 N,P;
varying vec2 vUv;
varying vec4 lighting,vLights;
flat varying int id;
varying float clothEdge;

const vec3 sunTint=vec3(1.,.874,.711);
const vec3 lampTint=vec3(1.,.531,.196);
const vec3 skyTint=vec3(.95,1.01,1.104);
const float PI=3.14159265;
float sat(float a){return clamp(a,0.,1.);}
float hash21(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
vec3 paint(int k){return texelFetch(paletteMap,ivec2(id,k),0).rgb;}
vec3 film(vec3 v) {
  v=max(v,vec3(0.));
  return clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);
}
float shadow(vec3 n,vec3 p){
  vec3 uv=(sunMatrix*vec4(p+n*.0065+sunDir*.004,1.)).xyz;
  vec2 d=vec2(.00056,.000231);
  float f=texture(shadowTex,uv)*2.;
  f+=texture(shadowTex,uv+vec3(d,0.));
  f+=texture(shadowTex,uv-vec3(d,0.));
  f+=texture(shadowTex,uv+vec3(d.y,-d.x,0.));
  f+=texture(shadowTex,uv-vec3(d.y,-d.x,0.));
  f+=texture(shadowTex,uv+vec3(d.x*1.8,0.,0.));
  f+=texture(shadowTex,uv-vec3(d.x*1.8,0.,0.));
  f+=texture(shadowTex,uv+vec3(0.,d.x*1.8,0.));
  f+=texture(shadowTex,uv-vec3(0.,d.x*1.8,0.));
  return f*.1;
}
float curtain(vec3 p,vec4 bounds){
  float t=(p.z-.201)/(-sunDir.z);
  vec2 q=p.xy+t*sunDir.xy;
  float w=bounds.y;
  if(t<0.||abs(q.x-bounds.x)>w+.1||q.y>bounds.w||q.y<bounds.z)return 1.;


  float gap=max(0.,(w-.167)*opened-.029);
  float curtainAmt=smoothstep(0.,.106,gap-abs(q.x-bounds.x));
  float slat=1.-styles.y*smoothstep(2.106,2.17,q.y)*mix(.74,.934,smoothstep(.06,.22,fract(q.y*31.)));
  return curtainAmt*slat;
}
float romanBlind(vec3 p){
  float t=(floorSize.x-.217-p.x)/sunDir.x;
  vec3 at=p+t*sunDir;
  if(t<0.||abs(at.z-sideWindow.x)>sideWindow.y+.113||at.y<sideWindow.z-.064||at.y>sideWindow.w+.14)return 1.;
  float edge=mix(sideWindow.z-.05,sideWindow.w-.03,opened);
  return smoothstep(0.,.069,edge-at.y);
}

float unaffected(){
  float bath=(1.-smoothstep(bathEdges.x-.06,bathEdges.x+.06,P.x))*smoothstep(bathEdges.y-.06,bathEdges.y+.06,P.z);
  return max(1.-smoothstep(-.03,.09,P.z),bath);
}
float sunMask(vec3 n){
  if(dot(n,sunDir)<-.07)return 0.;
  float localShade=curtain(P,opening)*curtain(P,bedroomWindow)*romanBlind(P);
  float value=shadow(n,P)*mix(localShade,1.,unaffected());


  float t=max(0.,P.z/(-sunDir.z));
  vec2 q=P.xy+t*sunDir.xy;
  float openingSide=max(1.-smoothstep(opening.y+.11,opening.y+.51,abs(q.x-opening.x)),
                        1.-smoothstep(bedroomWindow.y+.11,bedroomWindow.y+.51,abs(q.x-bedroomWindow.x)));
  float exposed=sectionFill.x*(1.-unaffected());
  float diffuse=.146*opened*openingSide*smoothstep(-.17,.27,P.z)*(1.-smoothstep(2.03,2.94,q.y));
  value=mix(value,diffuse,exposed);
  value*=.78+.22*textureLod(leavesMap,(P.xz-P.y*sunDir.xz/sunDir.y)*.12+.37,2.38).r;
  return mix(.038,value,arrival);
}
float span(float x,float w){return 1.-smoothstep(w,w+max(fwidth(x),.00016),abs(x));}
vec3 oak(vec2 p,vec2 gx,vec2 gy){
  return textureGrad(oakMap,p,gx,gy).rgb;
}
vec3 timber(inout vec3 base,vec2 p){
  vec2 q=p;
  if(id==M_parquet){
    q=mat2(.7071068,-.7071068,.7071068,.7071068)*p/.117;
    vec2 cell=floor(q);
    float k=mod(cell.x-cell.y,12.);
    bool hor=k<6.;
    float col=hor?k:11.-k;
    vec2 at=cell-(hor?vec2(col,0.):vec2(0.,col));
    vec2 f=fract(q);
    vec2 st=hor?vec2(col+f.x,f.y):vec2(col+f.y,f.x);
    float seed=hash21(at*.961);
    float edge=min(min(st.x,6.-st.x),min(st.y,1.-st.y));
    float seam=1.-smoothstep(.004,.011+fwidth(q.x)*.42,edge);
    vec2 dx=dFdx(q), dy=dFdy(q);
    vec2 tile=vec2(.095,.195);
    vec3 wood=oak(st*tile+vec2(seed,seed*.628),tile*(hor?dx:dx.yx),tile*(hor?dy:dy.yx));
    vec2 pl=p/vec2(1.78,.172);
    float row=floor(pl.y);
    vec2 pDx=dFdx(pl),pDy=dFdy(pl);
    pl.x+=hash21(vec2(6.,row));
    float h=hash21(floor(pl));
    vec2 frame=abs(fract(pl)-.5);
    float gap=smoothstep(.489-max(.001,abs(pDy.y)+abs(pDx.y))*.23,.5,frame.y);
    gap=max(gap,smoothstep(.498-abs(pDx.x)*.39,.5,frame.x));
    vec3 cedar=oak(fract(pl)*vec2(.91,.271)+h,pDx*vec2(.91,.271),pDy*vec2(.91,.271));
    float battens=mix(.826,1.037,h)*mix(1.,.683,gap);
    base*=mix(mix(.799,1.142,seed)*mix(1.,.715,seam),battens,styles.y);
    return mix(wood,cedar,styles.y);
  }
  vec2 size=id==M_deck?vec2(2.1,.119):vec2(1.73,.183);
  q=p/size;
  vec2 dx=dFdx(q),dy=dFdy(q);
  q.x+=hash21(vec2(8.,floor(q.y)));
  float r=hash21(floor(q));
  vec2 f=abs(fract(q)-.5);
  float seam=smoothstep(.492-max(.001,abs(dy.y)+abs(dx.y))*.25,.5,f.y);
  seam=max(seam,smoothstep(.499-abs(dx.x)*.35,.5,f.x));
  base*=mix(.88,1.057,r)*mix(1.,id==M_deck?.47:.678,seam);
  return oak(fract(q)*vec2(.98,.271)+r,dx*vec2(.98,.271),dy*vec2(.98,.271));
}
vec3 microSurface(inout vec3 base,inout float rough){
  vec3 swatch=vec3(.5);
  float contrast=.85, strength=.34;
  if(id==M_photo||id==M_note||id==M_printA||id==M_printB||id==M_poster) {
    if(id==M_photo){
      vec3 printColour=texture2D(keepsake,vUv).rgb;
      float image=smoothstep(.02,.791,develop*1.138-.282*(1.-vUv.y));
      base=mix(texture2D(priorPicture,vUv).rgb,printColour,image);
    }
    else if(id==M_note)base=texture2D(noteCard,vUv).rgb;
    else base=texture2D(printsMap,vec2((vUv.x+float(id-M_printA))/3.,vUv.y)).rgb;
    swatch=texture2D(limeMap,vUv*2.).rgb;
    strength=.23;contrast=.68;
  }else if(id==M_parquet||id==M_deck) {
    swatch=timber(base,P.xz);
    contrast=1.659;strength=1.56;
  }else if(id==M_oak||id==M_bamboo||id==M_wood||id==M_window||id==M_base||id==M_cap||id==M_tray||id==M_fluted||id==M_bark||id==M_groove){
    vec2 grain=(id==M_wood||id==M_window?vUv.yx:vUv);
    swatch=texture2D(oakMap,grain/vec2(1.251,.531)).rgb;
    contrast=1.948;strength=1.46;
  }else if(id==M_rug||id==M_linen||id==M_accent||id==M_throw||id==M_pillow||id==M_shade||id==M_duvet||id==M_cushion||id==M_felt||id==M_velvet||id==M_floorCloth||id==M_weaving||id==M_teaTowel){
    vec2 q=(id==M_rug||id==M_floorCloth)?P.xz:vUv;
    bool thick=id==M_linen||id==M_rug||id==M_accent||id==M_floorCloth||id==M_cushion;
    swatch=thick?texture2D(boucleMap,q/.486).rgb:texture2D(flaxMap,q/.384).rgb;
    contrast=1.73;strength=1.69;
    if(id==M_accent||id==M_floorCloth||id==M_rug){
      vec3 nap=texture2D(boucleMap,q/1.341).rgb;
      swatch+=vec3((nap.r-.5)*.543,(nap.gb-.5)*.26);
      float fleck=texture2D(grainMap,q*.93).r;
      base*=.826+.348*fleck;
      rough=.955;
    }
    if(id==M_weaving){
      vec2 f=fract(vUv*vec2(127.,83.));
      base*=.78+.29*smoothstep(.0,.142,min(f.x,f.y));
    }
    if(id==M_floorCloth||id==M_rug){
      vec2 h=id==M_floorCloth?vec2(floorSize.x-2.001,floorSize.y-2.2):vec2(1.443,1.8);
      vec2 k=(P.xz-h);
      vec2 u=fract((k+.124)*4.03)-.5;
      vec2 t=abs(u);
      float crossline=1.-smoothstep(.004,.033,abs(t.x+t.y-.351));
      float rosette=1.-smoothstep(.02,.065,length(u));
      float printMask=1.-smoothstep(.016,.063,abs(t.x+t.y-.33));
      float dots=1.-smoothstep(.0,.021,length(u));
      base*=.972-.105*crossline-.104*rosette;
      base=mix(base,vec3(.264,.147,.066),styles.y*.49*printMask);
      base=mix(base,vec3(.891,.589,.21),styles.z*(.342*printMask+.22*dots));
    }
    if(id==M_throw||id==M_velvet){
      vec2 u=abs(fract(q*6.2)-.5);
      vec2 bands=1.-smoothstep(vec2(.045),vec2(.086)+fwidth(q)*2.,u);
      base=mix(base,vec3(.79,.66,.398),(.22+.38*styles.z)*sat(bands.x+bands.y));
      base*=1.-.145*styles.y*step(.57,fract(q.y*16.));
    }
    if((id==M_cushion&&(clothEdge>.5||abs(N.y)<.18))||id==M_teaTowel){
      base*=1.-.38*step(.71,fract(q.x*16.));
    }
    if(id==M_duvet){
      float a=abs(fract((q.y+q.x)*3.)-.5),b=abs(fract((q.y-q.x)*3.)-.5);
      base*=1.-(1.-smoothstep(.0,.021+fwidth(q.x),min(a,b)))*(.087+styles.z*.2);
    }
  }else if(id==M_marble||id==M_tile||id==M_limestone||id==M_linenTile||id==M_backsplash){
    vec2 q=vUv;
    swatch=texture2D(calciteMap,q/1.38).rgb;
    contrast=1.65;strength=1.45;
    if(id==M_linenTile||id==M_backsplash){
      vec2 cells=q*(id==M_linenTile?vec2(3.,2.):vec2(7.,14.));
      cells.x+=mod(floor(cells.y),2.)*.5;
      vec2 f=abs(fract(cells)-.5);
      float border=max(f.x,f.y);
      base*=.913+.13*hash21(floor(cells));
      base=mix(base,vec3(.342,.295,.247),smoothstep(.472,.498,border)*.66);
      swatch.gb+=smoothstep(.421,.472,f)*sign(fract(cells)-.5)*.072;
      rough+=.05*hash21(floor(cells));
    }
    if(id==M_tile){
      vec2 u=abs(fract(q*3.)-.5);
      float edge=max(u.x,u.y);
      base*=1.-.41*smoothstep(.486,.501+fwidth(q.x)*.53,edge);
    }
  }else if(id==M_plaster||id==M_trim||id==M_cupboard){
    swatch=texture2D(limeMap,vUv*.944).rgb;
    contrast=id==M_plaster?(P.y>2.75?.146:.68):.57;
    strength=id==M_plaster?.62:.439;
  }else if(id==M_enamel||id==M_mirror||id==M_steel){
    swatch=texture2D(grainMap,vUv*vec2(1.3,5.62)).rgb;
    strength=.21;contrast=.263;
  }else if(id==M_leaf||id==M_sage||id==M_olive){
    swatch=texture2D(limeMap,vUv*8.).rgb;
    strength=1.19;contrast=2.04;rough=.859;
  }else if(id==M_brass||id==M_china||id==M_clay||id==M_iron){
    swatch=texture2D(grainMap,vUv*3.).rgb;strength=.68;
  }
  base*=max(.38,1.+(swatch.r-.5)*contrast);
  rough=clamp(rough+(swatch.r-.5)*.299,.1,1.);
  return vec3((swatch.gb-.5)*strength,1.);
}
vec3 surfaceNormal(vec3 n,vec3 tex){
  vec3 dp0=dFdx(P),dp1=dFdy(P);
  vec2 du0=dFdx(vUv),du1=dFdy(vUv);
  vec3 t=cross(dp1,n),b=cross(n,dp0);
  vec3 a=t*du0.x+b*du1.x;
  vec3 d=t*du0.y+b*du1.y;
  float v=inversesqrt(max(1e-16,max(dot(a,a),dot(d,d))));
  return normalize(n+v*(a*tex.x+d*tex.y));
}
float ggx(vec3 n,vec3 view,vec3 l,float r){
  vec3 H=normalize(l+view);
  float a=max(.034,r*r),a2=a*a;
  float cosH=max(dot(n,H),0.);
  float ndl=max(dot(n,l),0.);
  float ndv=max(dot(n,view),.034);
  float q=cosH*cosH*(a2-1.)+1.;
  float k=(r+1.)*(r+1.)*.125;
  return min(11.,a2/(4.*q*q*(ndv*(1.-k)+k)*(ndl*(1.-k)+k)))*ndl;
}
vec3 env(vec3 d,float rough){
  vec3 c=mix(vec3(.13,.093,.071),vec3(.68,.622,.495),d.y*.5+.5);
  if(d.z<-.01){
    vec2 plane=P.xy-P.z/d.z*d.xy;
    vec2 diff=abs(plane-vec2(opening.x,1.28))-vec2(opening.y,1.24);
    float fade=.028+2.5*rough*rough;
    float window=1.-smoothstep(-fade,fade,max(diff.x,diff.y));
    c+=vec3(2.25,2.37,2.52)*window*(.4+.6*mix(opened,1.,unaffected()));
  }
  return c;
}
void main(){
  if(progress<1.188&&(id==M_parquet||id==M_tile||id==M_deck)&&P.y<.011){
    vec2 q=mat2(.7071068,-.7071068,.7071068,.7071068)*P.xz/.117;
    vec2 cell=floor(q);
    float index=mod(cell.x-cell.y,12.);
    vec2 end=cell-(index<6.?vec2(index,0.):vec2(0.,11.-index));
    float when=.479+.026*(end.x+end.y)*.079+.024*(end.y-end.x)*.079+.033*hash21(end);
    if(id==M_tile)when=.609+.017*(floor(P.x*3.)+floor(P.z*3.)-10.);
    if(id==M_deck)when=.672+.02*floor((P.z+1.42)/.119);
    if(progress<when)discard;
  }
  vec3 gn=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 view=normalize(cameraPosition-P);
  vec3 albedo=paint(0)*styles.x+paint(1)*styles.y+paint(2)*styles.z;
  vec4 info=texelFetch(paletteMap,ivec2(id,3),0);
  float rough=info.x,metal=info.y;
  vec3 plainDye=albedo;
  vec3 pattern=microSurface(albedo,rough);
  vec3 n=surfaceNormal(gn,pattern);
  vec4 lum=lighting;
  vec3 lights=vLights.xyz;
  if(vLights.w>.5){
    lum=texture2D(bounceMap,lighting.xy);
    lights=texture2D(lampsMap,lighting.xy).rgb;
  }
  lum*=lum;lights*=lights;
  float occ=lights.x;
  vec3 bounce=lum.rgb*2.*bounceScale;
  vec3 sky=2.25*lum.a*skyTint;
  float night=styles.z;
  float day=(1.-.994*night)*(1.-.446*styles.y);
  float localOpen=mix(opened,1.,unaffected());
  float curtainLight=mix(.194,1.,localOpen);
  float ao=mix(1.,smoothstep(.0,1.,occ),arrival);
  vec3 natural=(bounce*.903+sky*.876)*curtainLight;
  vec3 fill=(.04+.104*ao)*mix(vec3(.995,.964,.93),vec3(.924,.941,1.016),inside)*mix(.486,1.,localOpen);
  vec3 indirect=(natural+fill)*mix(vec3(1.),vec3(.87,.964,1.076),styles.y);
  vec3 light=mix(indirect,vec3(.048,.071,.133)*(.38+.62*ao)+natural*vec3(.025,.044,.086),night);
  float shadowing=sunMask(gn);
  float cosSun=max(dot(n,sunDir),0.);
  vec3 solar=day*2.68*sunTint*shadowing;
  light+=cosSun*solar;
  if(night>.003){
    vec2 nearWindow=vec2(max(0.,abs(P.x-opening.x)-opening.y),P.y-2.266);
    light+=lampTint*ambientLamp*night*.272/(.656+dot(nearWindow,nearWindow)+P.z*P.z);
  }
  float practical=5.*(lights.y*bed+lights.z*ambientLamp);
  float lightingStrength=mix(.638,1.121,night);
  light+=lampTint*practical*lightingStrength;
  light*=mix(.226,1.,pow(ao,.758));
  if(night>.003){
    vec3 source=vec3(floorSize.x-2.06,.628,floorSize.y-2.18)-P;
    light+=night*ambientLamp*lampTint*.131*max(0.,dot(n,normalize(source)))/(.047+dot(source,source));
  }


  vec4 distanceToEdge=vec4(P.z,floorSize.y-P.z,P.x,floorSize.x-P.x);
  vec4 outward=vec4(-gn.z,gn.z,-gn.x,gn.x);
  vec4 atEdge=1.-smoothstep(vec4(.17),vec4(.46),distanceToEdge);
  float revealed=sat(dot(sectionFill,atEdge*smoothstep(vec4(.03),vec4(.8),outward)));
  vec3 tableLight=mix(vec3(.44,.391,.333),vec3(.117,.109,.124),night)*(.87+.13*gn.y);
  light=mix(light,max(light,tableLight),revealed);
  if(id==M_piping)light=max(light,vec3(.163,.132,.101)*mix(1.,.31,night));
  if(clothEdge>.5){
    float distanceToWelt=abs(clothEdge-1.);
    float pixel=max(.00045,.56*fwidth(clothEdge));
    float cord=1.-smoothstep(.0048-pixel,.0048+pixel,distanceToWelt);
    cord*=min(1.,.0072/pixel);
    vec3 braid=plainDye*vec3(.60,.57,.52);
    if(id==M_throw||id==M_accent||id==M_velvet)braid=mix(plainDye,vec3(.792,.597,.339),.57);
    if(id==M_cushion)braid=plainDye*vec3(.57,.48,.42);
    albedo=mix(albedo,braid,cord);

    float welt=1.-smoothstep(.004,.048,distanceToWelt);
    vec3 under=mix(vec3(.121,.105,.088)*(.45+.55*localOpen),vec3(.032,.028,.031),night);
    under+=ambientLamp*vec3(.049,.032,.018);
    light=sqrt(light*light+under*under*(.19+.81*welt));
  }
  vec3 f0=mix(vec3(.039),albedo,metal);
  float facing=max(0.,dot(n,view));
  vec3 fresnel=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-sat(facing),5.);
  vec3 spec=env(reflect(-view,n),rough)*fresnel*(.652+.348*ao)*(1.-rough*.79)*mix(.878,.23,night);
  spec+=f0*ggx(n,view,sunDir,rough)*solar;
  if(rough<.72) for(int i=0;i<LIGHTS;i++){
    vec3 l=lamps[i].xyz-P;
    spec+=f0*lampTint*ggx(n,view,normalize(l),rough)*mix(ambientLamp,bed,lamps[i].w)*.31/(.22+dot(l,l));
  }
  if(rough>.78)spec+=albedo*pow(1.-sat(facing),3.)*.088*ao*day;
  if(id==M_steel||id==M_china||id==M_enamel)spec+=vec3(1.,.934,.856)*pow(1.-sat(facing),4.)*mix(.32,.089,night);
  vec3 c=(1.-metal)*albedo*light+reflections*spec;
  if(id==M_note||id==M_photo||id==M_printA||id==M_printB||id==M_poster)c+=albedo*mix(.263,.09,night);
  if(id==M_glass)c=vec3(.031,.029,.029)+env(reflect(-view,n),.29)*.041*(1.-night*.58);
  if(id==M_rice)c+=ambientLamp*vec3(1.414,1.141,.653)*(.72+.28*facing);
  if(id==M_weft)c+=ambientLamp*vec3(.47,.312,.111);
  if(id==M_bulb)c+=ambientLamp*vec3(6.8,2.819,.473);
  if(id==M_glow||id==M_paperShade)c+=ambientLamp*mix(vec3(1.497,.849,.373),vec3(3.294,1.672,.433),night);
  if(id==M_glow&&P.y<.78&&night<.17)discard;
  if(id==M_glow&&P.y<.78)c*=night;
  if(id==M_opal)c+=bed*mix(vec3(2.41,1.241,.484),vec3(4.5,2.31,.74),night);
  if(id==M_shade)c+=ambientLamp*mix(vec3(.911,.567,.227),vec3(1.83,.823,.218),night)*(.766+.21*facing);

  if(id==M_plaster&&abs(gn.y)<.12&&P.y>.16){
    float ends=1.-smoothstep(.1,.19,min(abs(P.z),abs(floorSize.y-P.z)));
    float side=1.-smoothstep(.1,.19,min(abs(P.x),abs(floorSize.x-P.x)));
    float cutEnd=ends*side*sectionFill.x;
    c=mix(c,min(c,vec3(.57,.492,.382)*(1.-.7*night)),cutEnd*.87);
  }
  if(id==M_base||id==M_cap)c=albedo*(.652+.253*gn.y)*(1.-.65*night);

  if(progress<1.61){
    float settled=smoothstep(1.125,1.61,progress);
    vec3 unfurnished=albedo*mix(vec3(.55,.51,.43),vec3(.19,.152,.145),night)*(.79+.21*gn.y);

    if(id==M_deck)unfurnished=mix(unfurnished,vec3(.467,.376,.249)*(1.-night*.74),.72);
    if(id==M_window)unfurnished*=.32;
    c=mix(unfurnished,c,settled);
  }
  gl_FragColor=vec4(film(c*exposure),1.);
  #include <colorspace_fragment>
}
`;function Nm(i){const e=r=>{const s=i.holes[r];return new pt(s.center_m[0],s.width_m/2,0,i.h)},t={paletteMap:{value:Dm()},styles:{value:et(1,0,0)},bed:{value:1},ambientLamp:{value:1},opened:{value:1},opening:{value:e("阳台推拉门")},bedroomWindow:{value:e("卧室窗")},floorSize:{value:new Me(i.w,i.d)},bathEdges:{value:new Me(i.rooms.bath.w,i.rooms.bath.z)},sectionFill:{value:new pt},sideWindow:{value:new pt(i.holes.客厅窗.center_m[1],i.holes.客厅窗.width_m*.5,i.holes.客厅窗.sill_m,i.holes.客厅窗.sill_m+i.holes.客厅窗.height_m)},lamps:{value:i.lamps.map(r=>new pt(...r.slice(0,3),r[3]==="bed"?1:0))},progress:{value:1},develop:{value:1},bounceScale:{value:1},reflections:{value:1},exposure:{value:1.16},arrival:{value:1},inside:{value:0}},n=new Nt({uniforms:t,defines:{...Lm,LIGHTS:i.lamps.length},side:qt,vertexShader:Um,fragmentShader:Im});return{u:t,common:n}}function Om(i){const{w:e,d:t,rooms:n}=i,r=n.terrace,s=n.bath,o=i.layer("桦木底托","base");k(o,"base",e/2,-.167,t/2,e+.24,.242,t+.24,.022),k(o,"base",r.x+r.w/2,-.167,r.z/2-.05,r.w+.21,.242,r.d-.08,.018),k(o,"oak",e/2,-.265,t/2,e+.198,.027,t+.2,.007),k(o,"oak",r.x+r.w/2,-.265,r.z/2-.05,r.w+.196,.027,r.d-.08,.007);const a=(l,h,u,f,d,g,v)=>{const m=i.layer(l,"floor",u,0,f,0,v);k(m,h,d/2,-.025,g/2,d,.05,g)};a("卧室地板","parquet",0,0,n.bedroom.w,n.bedroom.d,.02),a("洗手间石材","tile",0,s.z,s.w,s.d,.09),a("门廊","parquet",s.w,s.z,n.entry.w,s.d,.13),a("客餐厅地板","parquet",n.living.x,0,n.living.w,t,.18),a("露台木板","deck",r.x,r.z,r.w,r.d,.26);const c=i.layer("天花","roof");k(c,"plaster",e/2,i.h+.065,t/2,e+.2,.13,t+.2);for(const l of[-1,1])k(c,"trim",e/2,i.h-.045,t/2+l*(t/2-.222),e-.24,.09,.2),k(c,"glow",e/2,i.h-.043,t/2+l*(t/2-.325),e-.65,.011,.009),k(c,"trim",e/2+l*(e/2-.222),i.h-.045,t/2,.2,.09,t-.65),k(c,"glow",e/2+l*(e/2-.325),i.h-.043,t/2,.009,.011,t-.65);for(const[l,h]of i.plan.walls.entries())Fm(i,h,l);zm(i)}function Fm(i,e,t){const[n,r]=e.from_m,s=e.bearing_deg===0,o=Math.hypot(e.to_m[0]-n,e.to_m[1]-r),a=i.plan.openings.filter(x=>x.wall===e.id),c=s?0:-Se/2,l=e.thickness_m,h=i.h,u=t<4,f=t===0||t===3?1:-1,d=u?s?-l/2:l/2:t===5?.06:.12,g=o+(u?s?l/2:-l/2:t===6||t===4?.06:-.12),v=i.layer(e.id,"wall",n,0,r,c,[.04,.32,.14,.38,.24,.28,.25][t]);v.userData.wall=t;const m=v,p=(x,E)=>s?[n+x,r+E]:[n-E,r+x];function y(x,E,w,A,C=v){if(E-x<.001||A-w<.001)return;const S=(x+E)*.5,M=E-x;k(C,"plaster",S,(w+A)/2,0,M,A-w,l),A===h&&k(C,"cap",S,h+.009,0,M,.018,l+.001);for(const R of u?[f]:[-1,1])w===0&&(k(C,"trim",S,.036,(l/2+.009)*R,M,.072,.018),k(C,"trim",S,.076,(l/2+.016)*R,M,.008,.02,.004)),A===h&&(k(C,"trim",S,h-.041,(l/2+.038)*R,M,.084,.078),k(C,"trim",S,h-.105,(l/2+.025)*R,M,.045,.044,.009));w<1.6&&i.block(...p(S,0),s?M:l,s?l:M,"wall")}if(e.id===i.plan.fixtures.洗手台.wall){const x=i.plan.fixtures.洗手台,E=x.center_m[0]+x.width_m*.5+.037-n,w=i.layer("镜台隔墙","wall",n,0,r,c,m.userData.delay);w.userData.wall=t,w.userData.minHeight=2.302/h,y(d,E,0,h,w),y(E,g,0,h);return}let _=d;for(const x of a){const E=s?x.from_m[0]-n:x.from_m[1]-r,w=x.width_m,A=E+w,C=x.sill_m,S=C+x.height_m;y(_,E,0,h),y(E,A,S,h),C&&y(E,A,0,C);const M=je(m,E,0,0);if(t===0){Je(M,"brass",[-.213,h-.149,.249],[w+.213,h-.149,.249],.018);for(let L of[-.21,w+.21])sn(M,"brass",L,h-.149,.249,.039),Je(M,"brass",[L,h-.149,.109],[L,h-.149,.246],.016)}const R=x.type==="door"?"wood":"trim";for(const L of[0,w]){k(M,R,L+(L?.03:-.03),(S+C)/2,0,.06,S-C,l+.014,.004);for(const U of[-1,1])k(M,R,L+(L?.026:-.026),(C+S)/2,U*(l/2+.019),.08,S-C+.066,.03,.006)}if(k(M,R,w/2,S+.041,0,w+.14,.082,l+.038,.006),x.type==="window"){k(M,"marble",w/2,C,f*.035,w+.16,.055,l+.138,.011),x.name==="客厅窗"&&(k(M,"trim",w/2,S+.101,.194,w+.216,.061,.179,.009),k(M,"brass",w/2,S+.082,.282,w+.204,.009,.005));const L=(C+S)/2;for(let U=1;U<=3;U++)k(M,"window",w*U/4,L,0,U===2?.048:.021,S-C,.045,.004);for(let U=0;U<2;U++)k(M,"window",w/2,S-(S-C)*(.24+U*.51),0,w,.027,.05,.004);for(let U of[0,w])k(M,"window",U,L,0,.045,S-C,.06)}else if(x.type==="slider"){const L=w/3;for(let[U,O]of[[0,-.064],[.09,0],[2*L,.058]]){for(let W of[U,U+L])k(M,"window",W,S/2,O,.053,S,.045,.006);for(let W of[.07,.63,S-.53,S-.07])k(M,"window",U+L/2,W,O,L,.046,.04,.005);k(M,"window",U+L/2,S/2,O,.021,S,.026)}k(M,"brass",L+.032,1,.058,.028,.29,.047,.011),k(M,"oak",w/2,.012,0,w,.024,.23,.006),i.block(...p(E+L*.55,0),L*1.1,.14,"glass"),i.block(...p(A-L/2,0),L,.14,"glass")}else{const L=t===1,U=je(M,L?0:.026,0,0,L?0:-Se/2),O=w;k(U,"wood",O/2,S*.5,0,O,S,.048,.009);for(let W of[-1,1]){for(let B of[.49,1.51])k(U,"oak",O/2,B,.027*W,O-.21,B<1?.62:1.02,.017,.008);k(U,"brass",O-.075,1,.06*W,.046,.115,.06,.01),Je(U,"brass",[O-.075,1,.085*W],[O-.21,1,.085*W],.014)}L?i.block(...p(E+w/2,0),w,.1,"door"):i.block(...p(E+.03,O/2),O,.052,"door")}_=A}y(_,g,0,h)}function zm(i){const{x:e,z:t,w:n,d:r}=i.rooms.terrace,s=i.layer("露台栏杆","rail",e,0,t,0,.31),o=(a,c,l,h)=>{const u=Math.ceil(Math.hypot(l-a,h-c)/.127);for(let f=0;f<=u;f++){const d=f/u,g=f%6===0?.021:.01;Je(s,"iron",[a+(l-a)*d,0,c+(h-c)*d],[a+(l-a)*d,1.045,c+(h-c)*d],g,g,8)}for(const f of[.09,.92,1.04])Je(s,f>1?"oak":"iron",[a,f,c],[l,f,h],f>1?.034:.014);i.block(e+(a+l)/2,t+(c+h)/2,Math.abs(l-a)+.045,Math.abs(c-h)+.045,"rail")};o(0,.025,n,.025),o(0,.025,0,r),o(n,.025,n,r)}function ii(i,e,t,n,r,s,o,a,c=0,l=-.21,h=0,u=0){const f=je(i,t,n,r,c);f.rotation.order="YXZ",f.rotation.x=l,f.rotation.z=h;const d=112,g=[],v=[],m=[],p=[],y=new Tt,_=(S,M,R,L)=>{const U=g.length/3;return g.push(S,M,R),v.push(S+s*.5,M+o*.5),m.push(1+L),U},x=[],E=a*.49;for(let S=13;S>=1;S--)x.push(-E*de(S*Se/28));x.push(-.005,-.00355,-.0019,0,.0019,.00355,.005);for(let S=1;S<=13;S++)x.push(E*de(S*Se/28));const w=_(0,0,-E,-E);let A;for(const S of x){const M=g.length/3,R=hs(Tm(0,1-(S/E)**2),.386),L=.00305*Math.exp(-((S/.0034)**2));for(let U=0;U<d;U++){const O=Pt*U/d,W=We(O),B=de(O),$=5.4,G=hs(xi(W)**$+xi(B)**$,-1/$),K=W*G,te=B*G,re=s*.508*K,Ee=o*.512*te,Ue=Math.sign(K)*hs(xi(K),$-1)/s,He=Math.sign(te)*hs(xi(te),$-1)/o,Fe=1/Math.hypot(Ue,He),ee=(.0027*de(O*3+u*.79)+.0018*de(O*5+u))*R*R,Z=(de(8*O+u*.54)+.48*de(13*O+u*2))*qe(.39,.86,R)*(1-qe(.87,.991,R)),J=S*(1+.038*Z);_(re*R+Ue*Fe*L,Ee*R+He*Fe*L,J+ee,S)}for(let U=0;U<d;U++){const O=(U+1)%d;A===void 0?p.push(w,M+O,M+U):p.push(A+U,A+O,M+O,A+U,M+O,M+U)}A=M}const C=_(0,0,E,E);for(let S=0;S<d;S++)p.push(C,A+S,A+(S+1)%d);y.setIndex(p);for(const[S,M,R]of[["position",g,3],["uv",v,2],["sewn",m,1]])y.setAttribute(S,new it(M,R));return y.computeVertexNormals(),Gn(f,e,y,0,0,0),f}function Fl(i,e,t,n="rug"){k(i,n,0,.014,0,e,.028,t,.014);for(const r of[-1,1]){for(const s of[.072,.089,.129])k(i,s===.089?"piping":"thread",0,.029,r*(t/2-s),e-2*s,.0013,s===.072?.012:.005),k(i,s===.089?"piping":"thread",r*(e/2-s),.029,0,s===.072?.012:.005,.0013,t-2*s);for(let s=0;s<83;s++){const o=t*((s+.5)/83-.5);Je(i,"tassel",[r*e/2,.016,o],[r*(e/2+.043+.012*de(s*9)),.004,o+.007*We(s*2)],.005,.0035,4)}}}function Bm(i,e,t,n,r,s,o,a,c=56){Tn(i,e,c*2,4,(l,h,u)=>{const f=Pt*l,d=at(s,o,h)+(u%2?.001:-.011);return[t+d*We(f),n+(h-.5)*a,r+d*de(f)]},[Pt*s,a],!0)}function Fa(i,e,t,n,r=!0){if(xn(i,e,0,0,0,[[.01,0],[.71,.006],[.751,.045],[.75,.116],[.795,.14],[.959,.858],[1,.883],[1,.974],[.98,1],[.908,1],[.892,.772]].map(([o,a])=>[o*t,a*n]),30),Ve(i,"earth",0,n*.891,0,t*.897,n*.097,t*.909,26),r){wt(i,"piping",0,n*.768,0,t*.945,.009),wt(i,"oak",0,.041,0,t*.767,.008);for(let o=0;o<14;o++){const a=Pt*o/14;Je(i,e,[.772*t*We(a),.158*n,.772*t*de(a)],[.949*t*We(a),.813*n,.949*t*de(a)],.005,.007,5)}}}function Ts(i,e,t,n,r,s,o,a,c,l,h=6){const u=je(i,e,t,n,r);u.rotation.order="YXZ",u.rotation.x=a,u.rotation.z=c;function f(d,g){const v=Math.pow(Math.max(0,de(Se*g)),.69),m=2*d-1;return[o*m*v*(1-.28*(g-.5)),s*(.19*de(g*Se)-.204*g*g)+o*(.24*Math.abs(m)+.087*de(4.3*g)*m)*v,s*g]}Tn(u,l,h>=6?4:2,h,f,[o*2,s],!0),h>6&&Dt(u,"vein",Array.from({length:6},(d,g)=>{const v=f(.5,g*.182);return v[1]+=.001,v}),.0017,9,!1,4)}function za(i,e,t,n,r=1,s=6,o="clay"){const a=je(i,e,t,n);a.scale.setScalar(r),Fa(a,o,.212,.354,!0);const c=Vn(s);for(let l=0;l<3;l++){const h=2.16*l+.7,u=1.165-.186*l,f=et(0,.316,0),d=et(.171*de(h),.326+u,.18*We(h)),g=d.clone().lerp(f,.531).add(et(.047*de(h+2),0,.041*We(h+1)));Dt(a,"stem",[f.toArray(),g.toArray(),d.toArray()],.011,9,!1,6);for(let v=0;v<9;v++){const m=(v+3)/12,p=m<.5?f.clone().lerp(g,2*m):g.clone().lerp(d,m*2-1),y=h+2.409*v+c()*.37,_=.184+.16*c(),x=p.clone().add(et(.098*de(y),.038+.069*m,.098*We(y)));Je(a,"stem",p.toArray(),x.toArray(),.004,.0024,5),Ts(a,...x.toArray(),y,_,_*(.287+.064*c()),.44-1.26*m+.3*c(),c()*.61-.305,v%4===0?"olive":l%2===0?"leaf":"sage",9)}}}function km(i,e,t,n,r=1,s=3){const o=je(i,e,t,n);o.scale.setScalar(r),Fa(o,"limestone",.23,.375,!0);const a=Vn(s);Dt(o,"bark",[[0,.308,0],[.06,.63,.008],[-.038,.927,.074],[.04,1.458,.04]],.023,13);for(let c=0;c<16;c++){const l=2.41*c,h=je(o,0,.684+c*.048,.023,l),u=.12+a()*.261,f=.38+a()*.316,d=[0,0,0],g=[.018,f*.588,u*.395],v=[.062*a(),f,u];Je(h,"bark",d,g,.009,.005,6),Je(h,"stem",g,v,.005,.002,6);for(let m=0;m<4;m++){const p=.28+m*.179,y=et(...g).lerp(et(...v),p),_=m%2?1:-1;let x=y.clone().add(et((.098+.081*a())*_,.125+a()*.115,.039));Je(h,"stem",y.toArray(),x.toArray(),.004,.0014,5);for(let E=0;E<7;E++){const w=y.clone().lerp(x,.23+.126*E);Ts(h,...w.toArray(),_*Se/2+(E%2?-1:1)*1.17,.073+a()*.079,.019,-.427+a()*.553,a()-.5,E%2?"olive":c%4?"sage":"leaf",3)}}}}function Ir(i,e,t,n,r=1,s="china"){const o=je(i,e,t,n);return o.scale.setScalar(r),xn(o,s,0,0,0,[[.008,0],[.055,0],[.069,.012],[.081,.082],[.086,.135],[.079,.181],[.063,.212],[.04,.227],[.035,.252],[.037,.27],[.033,.272],[.029,.256],[.026,.228]],36),wt(o,"brass",0,.269,0,.035,.0024),o}function rr(i,e,t,n,r=1,s=18,o="blush",a="china",c=10){const l=Ir(i,e,t,n,r,a),h=Vn(s);for(let u=0;u<c;u++){const f=u*2.391,d=h()*.147+.033,g=[de(f)*d,.472+h()*.237,d*We(f)],v=[de(f)*.014,.232,We(f)*.014];Je(l,"stem",v,g,.0033,.0019,5);for(let _=0;_<2;_++)Ts(l,g[0]*.42,.338+.057*_,g[2]*.445,f+1.74*_,.087+h()*.085,.029,-.526,h()-.5,_?"leaf":"sage",4);const m=je(l,...g,f);m.rotation.order="YXZ",m.rotation.x=.22+h()*.92;const p=.028+h()*.026,y=u%3===1?"petal":u%4?o:"honey";for(let _=0;_<7;_++){const x=_/7*Pt,E=je(m,0,0,0,x);Tn(E,y,3,4,(w,A)=>[(2*w-1)*p*.47*de(A*Se*.884),p*(.36*A*A+.31*Math.pow((w-.5)*2,2)*A+.113*de(7*w)),A*p],[.04,.055],!0)}sn(m,"pollen",0,.006,0,p*.268,p*.191,p*.268,8)}}function zl(i,e,t,n,r=1,s=22){const o=je(i,e,t,n);o.scale.setScalar(r),Fa(o,"clay",.12,.186,!1);const a=Vn(s);for(let c=0;c<9;c++){const l=je(o,0,0,0,c*2.34),h=.151+a()*.26,u=c%3?.16+a()*.27:-.114;Dt(l,"stem",[[0,.153,0],[.021,.267,.089],[.04,.21,.16],[.011,.172-u,h]],.0027,10);for(let f=0;f<7;f++){let d=f/6;Ts(l,.017,.225-u*d*d+.04*de(d*Se),h*d,1.26*(f%2?1:-1),.075+a()*.063,.036,.681*d-.12,a()*.55,c%3?"sage":"olive",4)}}}function fn(i,e,t,n,r,s,o="sageBook",a=0,c=.041){const l=je(i,e,t,n,a);k(l,"paper",0,c*.52,0,r-.008,c-.007,s-.008,.004);for(const h of[.003,c-.003])k(l,o,0,h,0,r,.005,s,.0024);k(l,o,-r*.5+.004,c/2,0,.009,c,s,.003),k(l,"goldEdge",0,c+.001,-s*.25,r*.54,.001,s*.019),k(l,"piping",0,c+.001,0,r*.382,.001,s*.286);for(let h=0;h<3;h++)k(l,o,0,c+.002,s*(h-1)*.049,r*(h===0?.288:.21),.001,.004);return l}function qi(i,e,t,n,r=6,s=44){const o=Vn(s);let a=e;for(let c=0;c<r;c++){const l=.022+.026*o(),h=.129+o()*.111,u=["sageBook","bookBlue","paper","tobacco","piping","honey"][(c+s)%6],f=je(i,a+l/2,t,n+.018*o());k(f,u,0,h/2,0,l,h,.142,.004),k(f,"paper",0,h,-.005,l*.7,.003,.119,.001);for(let d of[.19,.74,.81])k(f,d===.74?"goldEdge":"paper",0,h*d,.071,l*.77,.003,.001);a+=l+.003}}function Ba(i,e,t,n,r=0,s="china",o="coffee",a=1){const c=je(i,e,t,n,r);return c.scale.setScalar(a),xn(c,s,0,0,0,[[.002,0],[.033,0],[.036,.005],[.044,.031],[.045,.075],[.044,.084],[.041,.084],[.041,.078],[.038,.012],[.002,.01]],24),Dt(c,s,[[.041,.065,0],[.067,.067,0],[.078,.053,0],[.07,.028,0],[.043,.021,0]],.0062,13),Ve(c,o,0,.069,0,.04,.002,.04,32),wt(c,"goldEdge",0,.084,0,.043,.0012,32),o==="coffee"&&Dt(c,"enamel",[[.012,.07051,-.018],[.024,.07051,.006],[.006,.07051,.022],[-.011,.07051,.005],[-.005,.07051,-.009],[.008,.07051,-.002]],.0017,24,!1,4),c}function Ss(i,e,t,n,r="china",s=.126){const o=je(i,e,t,n);return o.scale.setScalar(s/.126),xn(o,r,0,0,0,[[.002,0],[.069,.002],[.085,.006],[.126,.022],[.126,.028],[.121,.029],[.085,.012],[.078,.009],[0,.009]],36),wt(o,"goldEdge",0,.028,0,.121,.0014),o}function aa(i,e,t,n,r,s,o="printA",a="wood",c=0,l=.051){const h=je(i,e,t,n,c);k(h,"paper",0,0,0,r,s,.034,.005);for(let u of[-1,1])k(h,a,u*(r/2-.011),0,.012,.024,s,.044,.004),k(h,a,0,u*(s/2-.011),.012,r-.04,.023,.044,.004);return Dr(h,o,0,0,.0181,r-2*l,s-2*l),h}function bn(i,e,t,n,r,s,o="trim",a=.025,c=.018){const l=je(i,e,t,n);for(let h of[-1,1])k(l,o,h*(r/2-a*.5),0,0,a,s,c,.0049),k(l,o,0,h*(s/2-a*.5),0,r-a*1.9,a,c,.0049);return l}function Bl(i,e,t,n,r,s,o="cupboard",a=1,c=0){const l=je(i,e,t,n);k(l,o,0,0,0,r,s,.034,.005),bn(l,0,0,.022,r-.094,s-.101,o,.022,.014);const h=(r/2-.043)*a;Ve(l,"brass",h,c,.053,.013,.037,.013,12).rotation.x=Se/2,sn(l,"goldEdge",h,c,.07,.022,.022,.015,12)}function ka(i,e,t,n,r=.16,s="enamel",o=.05){Ve(i,s,e,t+r/2,n,o,r,o,24),Ve(i,"oak",e,t+r+.011,n,o+.003,.025,o,24),k(i,"paper",e,t+r*.6,n+o*.972,o*1.44,r*.37,.006,.002);for(let a=0;a<2;a++)k(i,"tobacco",e,t+r*(.63-.081*a),n+o*.972+.003,o*(a?.55:.88),.003,.001)}function kl(i,e,t,n,r,s,o="shade"){const a=je(i,e,t,n);Bm(a,o,0,0,0,r,r*.602,s,48);for(let c of[-1,1])wt(a,"brass",0,c*s*.5,0,r*(c===-1?1:.602)-.003,.006);return Ve(a,"paperShade",0,-s*.48,0,r*.95,.011,r*.95,48),sn(a,"glow",0,-s*.487,0,r*.15,.04,r*.15,16),a}function Hm(i,e,t,n,r=0){const s=je(i,e,t,n,r);k(s,"oak",0,.487,0,.717,.031,.065,.012);for(let c of[-1,1])sn(s,"goldEdge",.308*c,.485,.046,.012);const o=je(s,-.026,.014,.037);o.rotation.z=-.053,k(o,"paper",0,0,0,.66,.804,.019,.005),Dr(o,"photo",0,.052,.0106,.575,.57);for(let c of[-1,1])Dt(s,"brass",[[c*.309,.483,.053],[c*.268,.453,.054],[c*.249,.419,.051]],.0034,9),k(s,"brass",c*.245,.398,.061,.056,.057,.026,.006),wt(s,"brass",c*.245,.434,.061,.019,.0034,18).rotation.x=0;const a=je(s,.216,-.429,.077);return a.rotation.z=.102,k(a,"paper",0,0,0,.472,.312,.006,.002),Dr(a,"note",0,0,.0036,.469,.308),k(a,"honey",.008,.145,.006,.153,.039,.004).rotation.z=-.058,s}const Vm=Object.freeze({bed:[[1.8,2,.5],[1.5,2,.5],[1.2,2,.5]],night:[[.45,.4,.48]],bench:[[1.25,.42,.43]],wardrobe:[[1.8,.6,2.46],[1.2,.6,2.46],[.9,.6,2.46]],sofa:[[2.15,.9,.42],[1.65,.88,.42]],chair:[[.78,.78,.41]],tea:[[1.1,.6,.38],[.85,.85,.38]],tv:[[1.8,.42,.46],[1.48,.42,.46]],dine:[[1.4,.8,.75],[.9,.9,.75]],diningChair:[[.44,.46,.45]],kitchenette:[[2.4,.6,.88],[1.8,.6,.88],[1.5,.6,.88],[1.2,.6,.88],[.9,.6,.88]],fridge:[[.72,.68,1.82]],washer:[[.6,.6,.85]],wc:[[.38,.68,.41]],sink:[[.9,.5,.82],[.6,.5,.82],[.45,.5,.82]],shower:[[.9,.9,2.05]],handshower:[[.22,.1,2.05]],seat:[[3.6,.68,.45],[2.4,.68,.45],[1.8,.68,.45]],desk:[[1.2,.6,.75],[.9,.6,.75]],shelf:[[1.2,.36,1.36]],lamp:[[.48,.48,1.58]],plant:[[.58,.58,1.18]]}),Nn=Object.freeze({headboard:1.05,tableLamp:.36,back:.78,tvCenter:1.1,screen:[1.45,1.23],upperDepth:.35,upperBottom:1.48,mirror:1.45}),{abs:yr,min:En,max:Sr,pow:ca}=Math,Wt=[-1,1];function mt(i,e="surface"){return i.userData.datum=e,i}function sr(i,e,t,n,r=.025){for(const s of Wt)for(const o of Wt){const a=s*(e/2-.054),c=o*(t/2-.052);Ve(i,"wood",a,n/2,c,r*.7,n,r,12),Ve(i,"brass",a,.014,c,r*.75,.028,r*.73,12)}}function Gm(i){return(e,t)=>{const n=e*2-1,r=n*(i*.5+.173),s=-.56+t*1.76+.012*We(n*5+t*3),o=Sr(0,yr(r)-i*.5+.144),a=Sr(0,s-.854),c=f=>.125*(1-We(En(f/.125,Se/2)))+Sr(0,f-.125*Se/2),l=ca(yr(n),4),h=de(31*t+6*n+1.5*de(16*t))+de(18*t+17*n)*.63,u=.557+.016*We(6*n)*de(4*t)+.0035*de(n*47+6*t)+h*(.006+.008*l)+.014*de(n*15+t*3)*Math.exp(-t*6)-Math.hypot(c(o),c(a));return[Math.sign(r)*(En(yr(r),i*.5-.144)+.125*de(En(o/.125,Se/2)))+.008*h*l,u,En(s,.854)+.125*de(En(a/.125,Se/2))+.007*de(17*n)*t]}}function Wm(i,e,t,n){sr(i,e-.1,t-.12,.145,.036),k(i,"wood",0,.174,0,e-.066,.137,t-.08,.045),k(i,"linen",0,.252,0,e,.147,t,.057),mt(k(i,"pillow",0,n-.11,0,e,.22,t,.079)),mt(k(i,"wood",0,.76,-.968,e,.58,.064,.03),"headboard");for(let o=0;o<6;o++){const a=e/6;k(i,"felt",a*(o-2.5),.731,-.928,a-.002,.616,.115,.055)}const r=Gm(e);Tn(i,"duvet",48,46,r,[e+.36,1.75],!0),Tn(i,"pillow",52,8,(o,a)=>{const[c,l,h]=r(o,.071+.074*a+.009*de(9*o));return[c,l+.012+.012*de(a*Se),h]},[e+.36,.16],!0);const s=(o,a)=>{const[c,l,h]=r(o,.533+.246*a+.018*de(4*o)+.022*o);return[c+.008*de(o*39)*a,l+.027+.008*We(13*a+o*6)+.003*de(69*o),h]};Tn(i,"throw",46,18,s,[e+.36,.43],!0);for(const o of[.025,.053,.949,.978])Dt(i,"velvet",Array.from({length:43},(a,c)=>s(c/42,o)),.003,46);for(const o of e>1.25?Wt:[0]){const a=o*e*.234;ii(i,"pillow",a,.682,-.675,En(.72,e*.44),.416,.22,.022*o,-.7,o*.055,o+6),ii(i,"cushion",a*.91,.669,-.477,En(.556,e*.36),.318,.155,-.042*o,-.33,-o*.071,o+4)}ii(i,"velvet",.013,.645,-.329,.514,.17,.14,.035,-.2,.013,6)}function Xm(i,e,t,n){sr(i,e,t,.143,.024),k(i,"wood",0,.284,-.015,e-.014,.34,t-.042,.018);for(const s of[.201,.365]){k(i,"oak",0,s,.171,e-.03,.155,.022,.006);for(let o=-11;o<=11;o++)k(i,"fluted",o*.0174,s,.184,.008,.139,.005,.002);k(i,"brass",0,s,.193,.072,.012,.013,.004)}mt(k(i,"marble",0,n-.017,0,e,.034,t,.012));const r=je(i,-.055,n,-.035);xn(r,"brass",0,0,0,[[0,0],[.098,0],[.098,.01],[.078,.02],[.047,.032],[.018,.063],[.013,.139],[.041,.151],[.055,.177],[0,.18]],28),mt(sn(r,"opal",0,Nn.tableLamp-.108,0,.108,.108,.108,24),"bulb"),fn(i,.135,n,.053,.117,.194,"sageBook",-.043,.019),fn(i,.129,n+.019,.056,.109,.178,"paper",.116,.016)}function qm(i,e,t,n){sr(i,e,t,.29,.034),k(i,"wood",0,.281,0,e-.04,.057,t-.04,.013),mt(k(i,"cushion",0,n-.067,0,e,.134,t,.055))}function Ym(i,e,t,n){k(i,"wood",0,.043,0,e-.045,.086,t-.07),k(i,"cupboard",0,(n+.033)/2,-.019,e-.026,n-.117,t-.038,.007),mt(k(i,"oak",0,n-.0205,0,e,.041,t-.008,.004));for(const s of Wt)k(i,"oak",s*(e/2-.006),n*.51,-.02,.012,n*.96,t-.046,.002);const r=Math.round(e/.45);for(let s=0;s<r;s++){const o=e*((s+.5)/r-.5);k(i,"cupboard",o,(n+.054)/2,.271,e/r-.006,n-.161,.023,.005),bn(i,o,1.402,.286,e/r-.086,1.82,"cupboard",.014,.009),k(i,"brass",o+(s%2?-.31:.31)*e/r,1.014,.293,.009,.278,.014,.003)}}function Km(i,e,t,n){const r=e>2?3:2,s=(e-.36)/r;sr(i,e-.16,t-.14,.122,.037),k(i,"linen",0,.197,-.008,e-.046,.201,t-.073,.071),mt(k(i,"linen",0,.478,-t/2+.105,e-.086,.604,.21,.095),"back");for(const o of Wt){k(i,"linen",o*(e/2-.094),.379,0,.188,.522,t,.09);const a=Array.from({length:21},(c,l)=>[o*(e/2-.094)+.083*We(l*Se/20),.528+.094*de(l*Se/20),t/2-.032]);Dt(i,"piping",a,.003,20)}for(let o=0;o<r;o++){const a=(o-(r-1)/2)*s;mt(k(i,"linen",a,n-.084,.063,s-.009,.168,t-.201,.078)),ii(i,"pillow",a,.564,-.19,s-.006,.361,.208,0,-.226,(o-1)*.024,o+2)}for(const o of Wt)ii(i,o===1?"throw":"cushion",o*(e/2-.403),.566,.023,.35,.313,.185,-o*.32,-.34,o*.165,o+5);r===3&&ii(i,"accent",-.132,.518,-.004,.45,.219,.187,-.038,-.224,.064,7),Tn(i,"throw",24,34,(o,a)=>{const c=a*.78,l=Sr(0,c-(t/2-.099)),h=En(l/.086,Se/2);return[-e/2+.222+o*.348+.008*de(a*8+o*14),n+.014-.086*(1-We(h))-Sr(0,l-.135)+.008*We(24*o+a*4),En(c,t/2-.099)+de(h)*.086+.012*de(o*18+a*4)]},[.35,.78],!0)}function jm(i,e,t,n){Ve(i,"wood",0,.094,0,.277,.188,.284,36),wt(i,"brass",0,.079,0,.277,.005),k(i,"accent",0,.235,0,e,.204,t,.099),mt(k(i,"accent",0,n-.064,.055,e-.179,.128,t-.11,.062));const r=(s,o)=>{const a=(s-.5)*3.84,c=Pt*o,l=.687+.115*We(a),h=.327+.06*Math.sign(de(c))*ca(yr(de(c)),.62);return[h*de(a),.23+(l-.23)*(.5+.5*Math.sign(We(c))*ca(yr(We(c)),.45)),-h*We(a)]};Tn(i,"accent",48,22,r,[1.33,1.09],!0),Dt(i,"tobacco",Array.from({length:48},(s,o)=>r(o/47,.079)),.004,52);for(const s of[0,1]){const[o,a,c]=r(s,0);k(i,"accent",o*.982,(a+.223)/2,c,.121,a-.223,.126,.048)}ii(i,"felt",0,.534,-.091,.389,.26,.165,.012,-.31,.095,4)}function Zm(i,e,t,n){const r=e===t;for(const s of r?[0]:Wt){const o=s*.3,a=r?.233:.128;Ve(i,"wood",o,.17,0,a,.34,a,36);for(let c=0;c<32;c++)Ve(i,"fluted",o+a*de(c*Se/16),.176,a*We(c*Se/16),.011,.327,.011,7);wt(i,"brass",o,.033,0,a+.007,.008)}mt(r?Ve(i,"marble",0,n-.023,0,e/2,.046,e/2,72):k(i,"marble",0,n-.025,0,e,.05,t,.024)),fn(i,-.166,n,.02,.193,.244,"bookBlue",-.164,.027),fn(i,-.163,n+.027,.025,.165,.217,"paper",.031,.019),Ss(i,.169,n,.097,"enamel",.09),Ba(i,.166,n+.011,.084,-.32),rr(i,.12,n,-.116,.53,8,"petal","clay",6)}function Jm(i,e,t,n){sr(i,e,t,.168,.028),mt(k(i,"oak",0,.299,0,e,.322,t,.014));for(let s=-1;s<=1;s++)k(i,"wood",e*s/3,.292,.203,e/3-.014,.217,.013,.005);const r=Nn.screen[e<1.65?1:0];mt(k(i,"iron",0,Nn.tvCenter,-.183,r,r*9/16,.049,.011),"tv"),Dr(i,"photo",0,Nn.tvCenter,-.156,r-.021,r*9/16-.024),k(i,"iron",0,Nn.tvCenter,-.193,.36,.139,.034),Ve(i,"bulb",0,Nn.tvCenter-r*9/32+.006,-.154,.002,.002).rotation.x=Se/2,fn(i,-e*.336,n,.006,.219,.244,"paper",-.134),Ir(i,e*.354,n,0,.728,"enamel")}function $m(i,e,t,n){for(const s of Wt)for(const o of Wt)Je(i,"wood",[s*(e/2-.065),.003,o*(t/2-.055)],[s*(e/2-.114),n-.041,o*(t/2-.103)],.027,.041,12);k(i,"wood",0,n-.086,0,e-.16,.1,t-.16,.014),mt(k(i,"oak",0,n-.025,0,e,.05,t,.024)),k(i,"floorCloth",0,n+.003,0,e-.03,.005,.204,.002);const r=e>1;for(const s of Wt)for(const o of r?[-.34,.34]:[0]){const a=s*(t/2-.18);Ve(i,"weaving",o,n+.003,a,.153,.004,.153,32),Ss(i,o,n+.007,a,"china",.124),Ss(i,o,n+.022,a,"enamel",.085),k(i,"teaTowel",o,n+.051,a,.062,.011,.155,.005,.16*s),Je(i,"brass",[o+.14,n+.015,a-.095],[o+.14,n+.015,a+.089],.004)}rr(i,0,n+.006,0,.638,23,"blush","china",9),Ba(i,e*.32,n+.006,0,0,"china","tea")}function Qm(i,e,t,n){for(const r of Wt){for(const s of[-.17,.176])Je(i,"wood",[r*.177,.002,s],[r*.154,.409,s*.89],.014,.023,10);Dt(i,"wood",[[r*.154,.28,-.145],[r*.148,.46,-.151],[r*.15,.806,-.179]],.015,14)}k(i,"oak",0,.396,0,e,.043,t,.02),mt(k(i,"cushion",0,n-.019,.022,e-.047,.038,t-.063,.017));for(const r of[.695,.815])Dt(i,"oak",[[-.198,r,-.094],[-.148,r,-.177],[0,r,-.209],[.148,r,-.177],[.198,r,-.094]],.017,22);for(let r=-8;r<=8;r++){const s=r*.122;Je(i,"weaving",[.225*de(s),.697,-.204*We(s)],[.225*de(s),.813,-.204*We(s)],.005,.005,6)}}function eg(i,e,t,n,r){k(i,"wood",0,.065,-.019,e-.086,.13,t-.083),k(i,"oak",0,.458,-.017,e-.016,.765,t-.043,.008);const s=Math.round(e/.48),o=e/s;for(let c=0;c<s;c++){const l=o*(c-(s-1)/2);for(const[h,u]of[[.361,.5],[.724,.198]])k(i,"cupboard",l,h,.268,o-.016,u,.025,.006),k(i,"brass",l,h+u*.29,.289,o*.32,.014,.018,.003)}mt(k(i,"marble",0,n-.023,0,e,.046,t,.008));const a=-e*.265;if(k(i,"steel",a,n+.004,.026,.395,.009,.354,.004),k(i,"iron",a,n+.009,.026,.352,.006,.317,.003),Dt(i,"brass",[[a,n,-.19],[a,n+.267,-.19],[a,n+.302,-.126],[a,n+.278,.016],[a,n+.218,.028]],.012,18),e>1){k(i,"coal",-a,n+.009,0,.48,.018,.428,.008);for(const c of Wt)wt(i,"steel",-a+.107*c,n+.02,.017*c,.094,.0027)}if(r.upper){mt(k(i,"oak",0,Nn.upperBottom+.42,-.125,e,.84,Nn.upperDepth,.009),"upper");for(let c=0;c<s;c++){const l=o*(c-(s-1)/2);k(i,"oak",l,1.907,.041,o-.011,.823,.017,.005),k(i,"brass",l+o*.37,1.608,.048,.012,.126,.004,.002)}k(i,"glow",0,1.48,.027,e-.042,.008,.018),k(i,"backsplash",0,1.178,-.293,e,.593,.014)}if(e>1.45)for(const c of[-1,0,1])ka(i,c*.115,n,-.183,.128+.023*c,"enamel",.045)}function tg(i,e,t,n){mt(k(i,"enamel",0,n/2,-.04,e,n,t-.08,.044));for(const[r,s]of[[.322,.618],[1.224,1.15]])k(i,"china",0,r,.27,e-.007,s,.096,.04),k(i,"steel",-.183,r<1?.543:.735,.3275,.218,.021,.025,.008);k(i,"steel",0,1.665,.318,.142,.018,.003);for(let r of Wt){const s=je(i,r*.127,1.274+r*.062,.32);s.rotation.z=r*.109,k(s,"paper",0,0,0,.148,.179,.006),Dr(s,r>0?"printB":"printA",0,.009,.004,.132,.129),sn(s,"brass",0,.086,.009,.017,.017,.007,10)}}function ng(i,e,t,n){mt(k(i,"china",0,n/2,-.015,e,n,t-.03,.02));for(const[r,s,o]of[["steel",.214,.274],["iron",.187,.281],["coal",.16,.288]])Ve(i,r,0,.386,o,s,.024,s,36).rotation.x=Se/2;k(i,"enamel",0,.741,.274,e-.02,.137,.011),k(i,"coal",.134,.734,.283,.194,.076,.011),Ve(i,"steel",-.107,.731,.286,.039,.023).rotation.x=Se/2}function ig(i,e,t,n,r){r.fullTank?(k(i,"china",0,.421,-.244,e,.758,.192,.048),k(i,"enamel",0,.806,-.246,e,.035,.187,.015),Ve(i,"steel",0,.826,-.247,.029,.006)):(k(i,"china",0,.218,-.225,e-.044,.436,.212,.057),k(i,"china",0,.521,-.235,e,.305,.21,.051),k(i,"enamel",0,.672,-.236,e,.029,.208,.014),Ve(i,"steel",0,.69,-.239,.028,.008));const s=je(i,0,0,.093),o=(a,c)=>{const l=xn(s,a,0,0,0,c,36);return l.scale.z=.247/.19,l};o("china",[[0,0],[.118,0],[.124,.011],[.107,.14],[.12,.22],[.17,.28],[.181,.349],[.181,.373],[.146,.376],[.114,.253],[0,.221]]),mt(o("enamel",[[.174,.372],[.189,.383],[.19,.396],[.183,n],[.147,n],[.137,.402],[.138,.389],[.15,.378],[.174,.372]]))}function rg(i,e,t,n){k(i,"wood",0,.477,-.019,e-.022,.57,t-.044,.01);for(const a of Wt)k(i,"oak",a*e*.24,.477,.212,e*.47,.556,.022,.008),k(i,"brass",a*.038,.594,.23,.019,.15,.021,.005);mt(k(i,"marble",0,n-.029,0,e,.058,t,.014));const r=je(i,0,n,.036);xn(r,"china",0,0,0,[[.012,0],[.118,0],[.16,.028],[.18,.115],[.173,.123],[.161,.111],[.14,.04],[.012,.022]],36),Ve(r,"steel",0,.025,0,.019,.005),Dt(i,"brass",[[0,n,-.18],[0,n+.235,-.18],[0,n+.264,-.08],[0,n+.199,-.03]],.012,18),e>.56&&ka(i,-e*.354,n,.075,.115,"enamel",.032),e>.72&&rr(i,.34,n,.024,.44,16,"petal","clay",5);const s=En(.346,e*.454),o=Nn.mirror;wt(i,"glow",0,o,-.213,s,.017,54).rotation.x=0,wt(i,"brass",0,o,-.195,s-.013,.009,54).rotation.x=0,mt(Ve(i,"mirror",0,o,-.196,s-.021,.012,s-.021,64),"mirror").rotation.x=Se/2}function Kc(i,e,t,n,r){const s=r.kind==="handshower",o=-t*.5+.046,a=s?0:-.048;if(!s){k(i,"marble",0,.019,0,e,.038,t,.009),k(i,"iron",0,.039,-.289,.27,.003,.035);const l=r.left?1:-1,h=l*(e/2-.018);for(const u of[-.428,.428])k(i,"brass",h,n/2,u,.017,n,.018);for(const u of[.042,n-.009])mt(k(i,"brass",h,u,0,.022,.018,t));k(i,"brass",h-l*.024,1.053,.148,.024,.016,.299,.007),Je(i,"teaTowel",[h-l*.024,1.058,.045],[h-l*.024,1.058,.255],.017);for(const[u,f]of[[-1,.29],[1,.4]])Tn(i,"teaTowel",18,12,(d,g)=>[h-l*(.024+u*(.016+.005*g*de(d*8.6+u)+.003*g*de(d*17))),1.062-f*g+.006*We(d*5)*g,.045+.21*d+.006*de(g*2.6+u)],[.21,f])}mt(Ve(i,"steel",a,(n+.53)/2,o,.013,n-.53));const c=s?.014:.296;Je(i,"brass",[a,n-.019,o],[a,n-.019,o+c],.012),Ve(i,"brass",a,n-.044,o+c,s?.036:.124,.021),Ve(i,"iron",a,n-.058,o+c,s?.032:.114,.008),Je(i,"brass",[a-.091,1.057,o],[a+.091,1.057,o],.023),Dt(i,"steel",[[a-.067,1.05,o],[a-.072,.84,o+.012],[a-.058,.65,o+.023],[a-.02,.556,o+.028],[a+.026,.572,o+.028],[a+.06,.69,o+.025],[a+.071,.93,o+.021],[a+.068,1.37,o+.017]],.0062,52,!1,9),k(i,"brass",a+.068,1.479,o+.017,.031,.235,.032,.009)}function sg(i,e,t,n){k(i,"oak",0,.18,0,e,.36,t,.009);const r=Math.round(e/.6);for(let s=0;s<r;s++){const o=e*((s+.5)/r-.5);k(i,"wood",o,.185,t/2-.005,e/r-.017,.262,.009),k(i,"brass",o,.206,t/2-.003,.121,.012,.006)}for(let s=-1;s<=1;s++)mt(k(i,"linen",s*e/3,.39,0,e/3-.012,.12,t,.05)),ii(i,s===0?"cushion":"throw",s*e*.322,.634,-.144,.484,.387,.193,s*.12,-.253,s*.139,s+2)}function og(i,e,t,n){sr(i,e,t,n-.042,.031),mt(k(i,"oak",0,n-.022,0,e,.044,t,.011)),k(i,"cupboard",e*.255,n-.108,0,e*.381,.123,t-.07,.012),fn(i,.041,n,.074,.219,.273,"paper",-.076,.013),qi(i,-e/2+.079,n,-.172,4),Ve(i,"brass",e*.293,n+.013,-.143,.08,.026),Ve(i,"brass",e*.293,n+.162,-.143,.009,.324),Ve(i,"shade",e*.293,n+.34,-.143,.095,.154,.058,22)}function ag(i,e,t,n){for(let r=0;r<=4;r++)mt(k(i,"oak",0,.065+(n-.095)*r/4,0,e-.076,.06,t,.007));for(const r of Wt)k(i,"wood",r*(e*.5-.019),n/2,0,.038,n,t);for(const r of[1,2,3])qi(i,-.482,.095+(n-.095)*r/4,-.038,9,r+5);Ir(i,.291,.095+(n-.095)*3/4,.029,.713,"enamel")}function cg(i,e,t,n){Ve(i,"wood",0,.029,0,.187,.058,.198,36),Ve(i,"brass",0,.682,0,.018,1.346,.012,16),sn(i,"opal",0,1.396,0,.079),mt(Ve(i,"shade",0,n-.145,0,e/2,.29,.169,40)),wt(i,"brass",0,1.291,0,.239,.001)}function lg(i){xn(i,"limestone",0,0,0,[[0,0],[.141,0],[.149,.014],[.173,.312],[.168,.326],[.151,.326],[.148,.295],[0,.295]],32),Ve(i,"earth",0,.295,0,.148,.015);for(let e=0;e<19;e++){const t=e*2.4,n=.388+.032*e,r=.15+.043*We(e*7),s=je(i,0,0,0,t);Je(s,"bark",[0,.285,0],[r*.47,n,0],.006,.002,6),Tn(s,e%3?"leaf":"sage",9,4,(o,a)=>[r*.47+o*.157,n+.088*de(o*2.5)+.021*a-.018*de(Se*a),.082*(a-.5)*de(Se*o)],[.175,.09])}Je(i,"stem",[0,.31,0],[0,1.108,0],.013,.006,8),mt(sn(i,"leaf",0,1.104,0,.011,.076,.009,12))}const ug={bed:Wm,night:Xm,bench:qm,wardrobe:Ym,sofa:Km,chair:jm,tea:Zm,tv:Jm,dine:$m,diningChair:Qm,kitchenette:eg,fridge:tg,washer:ng,wc:ig,sink:rg,shower:Kc,handshower:Kc,seat:sg,desk:og,shelf:ag,lamp:cg,plant:lg};function _n(i){const e=new nn,[t,n,r]=Vm[i.kind][i.index];return ug[i.kind](e,t,n,r,i),e}function hg(i){const{w:e,d:t}=i.rooms.bedroom,n=t/2,r=i.layer("卧室线脚","wall",.126,0,0,Se/2,.17);r.userData.wall=2,r.userData.panel=!0;for(let d=-1;d<=1;d++){const g=-n+d*(t*.297);bn(r,g,1.708,0,t*.283,1.687,"trim",.025,.026),bn(r,g,1.708,.003,t*.283-.095,1.595,"trim",.016,.016),bn(r,g,.453,0,t*.283,.486,"trim",.018,.027)}k(r,"trim",-n,.783,.01,t-.19,.041,.045,.009),i.layer("亚麻双人床","piece",1.2,0,n,Se/2,.031).add(_n({kind:"bed",index:0})),i.block(1.2,n,2,1.8);const o=i.layer("卧室羊毛毯","piece",1.443,0,n,0,-.122);Fl(o,2.23,2.369);for(let d of[-1,1])i.layer("黄铜床头灯"+d,"piece",.354,0,n+d*1.196,Se/2,d<0?.148:.192).add(_n({kind:"night",index:0})),i.lamps.push([.319,.732,n+d*1.196+.055,"bed",.204]),i.block(.354,n+d*1.196,.4,.45);const a=i.layer("床头双联画","piece",.164,0,n,Se/2,.265);a.userData.attachment=2;for(let d of[-1,1])aa(a,.367*d,1.897,0,.646,.869,d===1?"printA":"printB","wood",0,.043);const c=i.layer("衣橱","piece",e-.373,0,(t-.87)/2,-Se/2,.024);c.add(_n({kind:"wardrobe",index:1})),i.block(c.position.x,c.position.z,.6,1.2);const l=i.layer("卧室绿植","piece",e-.981,0,.457,0,.319);za(l,0,0,0,.693,46,"enamel"),i.block(e-.981,.457,.296,.29);const h=i.holes.卧室门,u=i.layer("照片与纪念日","piece",e+.089,0,Math.min(1.557,h.from_m[1]-.597),Se/2,.392);Hm(u,0,1.748,0),i.memory=[u.position.x+.08,1.657,u.position.z];const f=je(u,-.493,1.131,0);k(f,"china",0,0,0,.102,.102,.026,.01),k(f,"brass",0,0,.02,.029,.058,.011,.004)}function fg(i,e,t){const n=i.layer("玄关收纳","piece",e,0,t,Se,.168);for(let s of[-1,1])for(let o of[-1,1])Ve(n,"wood",s*.739,.104,.154*o,.023,.199,.03,12);k(n,"wood",0,.444,0,1.651,.553,.41,.024),k(n,"marble",0,.742,0,1.687,.049,.45,.018);for(let s=0;s<4;s++)Bl(n,1.641*((s+.5)/4-.5),.44,.206,.396,.513,"oak",s%2?-1:1,.113);const r=je(n,-.243,.771,-.037,.044);fn(r,0,0,0,.255,.302,"sageBook",-.11,.043),fn(r,.012,.044,.017,.232,.269,"piping",.052,.036),Ir(r,.027,.081,.013,.835,"china"),wt(n,"brass",-.542,.788,.058,.041,.005,20),Je(n,"brass",[-.573,.79,.085],[-.611,.79,.024],.007),k(n,"brass",-.609,.789,.034,.031,.013,.013,.003),qi(n,.066,.773,-.032,5),fn(n,.495,.77,.012,.238,.313,"piping",.099),rr(n,.499,.812,.018,.732,47,"petal","clay",7),Ss(n,-.521,.773,.061,"china",.09),i.block(e,t,1.691,.431)}function dg(i){const{w:e,d:t,rooms:n}=i,r=e-2.19,s=t-.641,o=i.layer("起居室护墙","wall",r,0,t-.127,Se,.315);o.userData.wall=1,o.userData.panel=!0;for(let g=-1;g<=1;g++){const v=bn(o,g*1.18,1.62,0,1.098,1.842,"trim",.029,.027);bn(v,0,0,.013,1.01,1.754,"trim",.012,.014),bn(o,g*1.18,.418,0,1.098,.404,"trim",.025,.027)}k(o,"trim",0,.666,.013,3.468,.046,.045,.008),aa(o,0,1.817,.048,1.335,.914,"poster","wood",0,.084);for(let g of[-1,1])Ve(o,"brass",g*1.213,1.711,.042,.084,.054,.084,28).rotation.x=Se/2,Je(o,"brass",[g*1.213,1.711,.063],[g*1.213,1.711,.201],.013),Ve(o,"brass",g*1.213,1.741,.201,.016,.078),sn(o,"glow",g*1.213,1.854,.201,.091,.119,.091,16),i.lamps.push([r-g*1.213,1.861,t-.324,"main",.169]);const a=i.layer("西窗护墙","wall",e-.127,0,3.94,-Se/2,.358);a.userData.wall=3,a.userData.panel=!0,aa(a,0,1.794,.022,.646,.894,"printB","brass",0,.062),bn(a,0,1.756,0,1.254,1.567,"trim",.022,.023),bn(a,0,1.756,.003,1.151,1.472,"trim",.012,.015),i.layer("云朵沙发","piece",r,0,s,Se,.15).add(_n({kind:"sofa",index:0})),i.block(r,s,2.15,.9),Fl(i.layer("客厅织毯","piece",r+.189,0,t-2.2,0,-.095),2.737,2.641,"floorCloth"),i.layer("大理石茶几","piece",r,0,t-2.19,0,.245).add(_n({kind:"tea",index:0})),i.block(r,t-2.19,1.1,.6),i.layer("阅读椅","piece",e-.92,0,1.594,Math.atan2(r-(e-.92),t-2.19-1.594),.187).add(_n({kind:"chair",index:0})),i.block(e-.92,1.594,.78,.78);const u=i.layer("沙发落地灯","piece",r-1.659,0,t-.632,0,.277);xn(u,"brass",0,0,0,[[0,0],[.187,0],[.204,.018],[.203,.036],[.116,.055],[.063,.088],[.023,.103],[.017,1.232],[.039,1.247],[.025,1.37],[.003,1.431]],32),kl(u,0,1.479,0,.282,.328),i.lamps.push([u.position.x,1.41,u.position.z,"main",.758]),i.block(u.position.x,u.position.z,.315,.315);const f=i.layer("客厅琴叶榕","piece",e-.526,0,t-.561,0,.342);za(f,0,0,0,1.216,24,"limestone"),i.block(e-.526,t-.561,.55,.55);const d=i.layer("窗边书架","piece",e-.293,0,3.855,-Se/2,.136);for(let g=0;g<3;g++)k(d,"oak",0,.111+.314*g,0,1.393,.042,.334,.011);for(let g of[-1,1])k(d,"oak",g*.681,.402,0,.034,.737,.337,.009);qi(d,-.513,.133,.056,8,18),qi(d,.103,.133,.046,11,4),qi(d,-.58,.446,.059,6,49),fn(d,.127,.447,.043,.264,.185,"sageBook",0),fn(d,.105,.49,.065,.211,.153,"piping",-.151),Ir(d,.439,.446,.017,.729,"clay"),fn(d,-.298,.761,.013,.214,.243,"tobacco",.032),zl(d,.416,.765,.069,.622),i.block(e-.293,3.855,.357,1.395),fg(i,n.living.x+1.231,t-.383)}function pg(i){const{x:e,z:t,w:n,d:r}=i.rooms.terrace,s=i.layer("阳台花园","piece",e,0,t,0,-.014);km(s,.405,0,.498,1.039,17),zl(s,.879,0,.295,1.23,24),za(s,n-.331,0,.355,.651,41,"clay"),i.block(e+.44,t+.498,.381,.392);const o=je(s,n-.96,0,.683);Ve(o,"marble",0,.728,0,.325,.036,.325,48),wt(o,"iron",0,.712,0,.323,.007),Ve(o,"iron",0,.362,0,.027,.706,.024,18);for(let a=0;a<3;a++){const c=a*Pt/3;Je(o,"iron",[.232*We(c),.018,.232*de(c)],[0,.244,0],.014,.01)}Ba(o,.102,.747,.057,.82,"china","tea",1.133),rr(o,-.097,.747,.028,.81,58,"blush","enamel",7),i.block(e+n-.96,t+.683,.595,.595);for(const[a,c,l]of[[n-1.51,.59,-1.69],[n-.896,.215,Se]]){const h=je(s,a,0,c,l);for(let u of[-1,1])Je(h,"iron",[.136*u,.016,-.139],[.136*u,.783,.151],.01),Je(h,"iron",[.136*u,.016,.14],[.136*u,.44,-.139],.01);for(let u=0;u<4;u++)k(h,"oak",0,.438,-.127+u*.084,.341,.027,.076,.008);for(let u=0;u<2;u++)k(h,"oak",0,.661+u*.079,.152,.337,.06,.028,.009);i.block(e+a,t+c,.346,.346)}}function mg(i,e,t,n){const r=je(i,e,t,n,-.42);xn(r,"enamel",0,0,0,[[0,0],[.088,0],[.103,.021],[.109,.075],[.102,.107],[.079,.124],[.072,.13],[.028,.148],[0,.148]],32),wt(r,"iron",0,.124,0,.08,.005),sn(r,"wood",0,.159,0,.026,.016,.022,12),Dt(r,"iron",[[-.095,.094,0],[-.085,.209,0],[0,.233,0],[.083,.209,0],[.096,.094,0]],.009,18),Je(r,"enamel",[-.08,.065,.016],[-.163,.154,.016],.038,.023,17),Je(r,"steel",[-.162,.153,.016],[-.168,.161,.016],.024,.023,15)}function gg(i){const{x:e}=i.rooms.living,t=i.layer("橱柜与灶台","piece",e+.09,0,.142,0,-.011);je(t,.36,0,.34).add(_n({kind:"fridge",index:0}));const r=je(t,1.35,0,.3),s=_n({kind:"kitchenette",index:3,upper:!0}),o=i.layer("厨房壁柜与挂架","piece",e+1.44,0,.442,0,-.011);o.userData.attachment=0;for(const f of[...s.children])f.position.y>=1.15&&o.add(f);r.add(s),mg(r,.27,.902,.044),i.block(e+.45,.482,.72,.68),i.block(e+1.44,.442,1.2,.6),i.lamps.push([e+1.44,1.426,.451,"main",.17]);const a=e+1.73,c=2.246;i.layer("四人餐桌","piece",a,0,c,Se/2,.116).add(_n({kind:"dine",index:0})),i.block(a,c,.8,1.4);for(const f of[-1,1])for(const d of[-1,1]){const g=a+f*.668,v=c+d*.34;i.layer("曲木餐椅"+f+"·"+d,"piece",g,0,v,-f*Se/2,.176+.041*f+.025*d).add(_n({kind:"diningChair",index:0})),i.block(g,v,.46,.44)}const h=i.layer("餐厅吊灯","light",a,0,c,0,.395),u=a-(i.rooms.bedroom.w+i.plan.partition_thickness_m*.5);k(h,"cap",-u*.5,i.h-.031,0,u+.056,.053,.078,.012),k(h,"brass",-u*.5,i.h-.059,0,u,.007,.016,.002),Ve(h,"brass",0,i.h-.065,0,.077,.043,.08),Ve(h,"iron",0,(i.h+2.158)/2,0,.006,i.h-2.158),Ve(h,"brass",0,2.248,0,.037,.113,.027),kl(h,0,2.103,0,.224,.222),i.lamps.push([a,1.986,c,"main",.691])}function vg(i){k(i,"wood",0,.456,0,.89,.604,.463,.016);for(const n of[-1,1])Bl(i,n*.217,.456,.215,.423,.528,"oak",-n,.103);k(i,"marble",0,.79,0,.9,.06,.5,.012);const e=je(i,0,.82,.049);e.name="洗手盆",xn(e,"china",0,0,0,[[0,0],[.11,0],[.158,.041],[.178,.108],[.178,.131],[.168,.132],[.151,.074],[.123,.031],[.029,.021],[0,.021]],48),wt(e,"goldEdge",0,.131,0,.172,.003),Ve(e,"steel",0,.024,0,.026,.006);const t=je(i,0,.82,-.192);t.name="盥洗龙头",Dt(t,"brass",[[0,0,0],[0,.238,0],[0,.263,.061],[0,.259,.141],[0,.212,.175]],.013,18,!1,10),Ve(t,"brass",0,.094,0,.022,.18),Je(t,"brass",[0,.126,.003],[.066,.18,.003],.008),ka(i,.328,.819,.07,.144,"enamel",.041),rr(i,-.322,.82,.066,.439,24,"petal","clay",6)}function _g(i){const{x:e,z:t,w:n,d:r}=i.rooms.bath,s=i.plan.fixtures.洗手台,o=i.plan.fixtures.淋浴盘,[a,c]=s.center_m,l=i.layer("浴室盥洗台","piece",a,0,c,0,.139),h=je(l);vg(h),i.block(a,c,s.width_m,s.depth_m);const u=c-s.depth_m*.5,f=t+i.plan.partition_thickness_m*.5,d=i.layer("镜台石板与圆镜","piece",a,0,u,0,.193);k(d,"linenTile",0,1.121,(f-u)*.5-.001,s.width_m+.019,2.238,u-f+.003),k(d,"brass",0,2.243,(f-u)*.5,s.width_m+.021,.014,u-f+.007,.004),wt(d,"glow",0,1.45,.031,.416,.032,54).rotation.x=0,wt(d,"brass",0,1.45,.058,.401,.0154,54).rotation.x=0,Ve(d,"mirror",0,1.45,.05,.391,.015,.391,56).rotation.x=Se/2,i.mirror=[a,1.45,u+.059],i.lamps.push([a,1.45,u+.14,"main",.216]);const g=i.layer("淋浴房","piece",e,0,t,0,.232),v=o.depth_m,m=o.center_m[1]-t-v/2,p=o.center_m[0]+o.width_m/2;k(g,"marble",o.center_m[0],.043,m+.5*v,o.width_m,.084,v,.016),k(g,"iron",.621,.087,r-.712,.299,.003,.05);for(let E=0;E<8;E++)k(g,"steel",.502+E*.034,.09,r-.712,.012,.002,.046);k(g,"iron",p,.094,m+.5*v,.029,.049,v,.006);for(let E of[m+.115,m+v-.116])k(g,"brass",p,.135,E,.037,.074,.057,.005),k(g,"iron",p,.148,E,.009,.056,.049,.003);const y=i.layer("北墙淋浴柱","piece",e,0,t+r-.12,0,.232);y.userData.attachment=1;const _=je(y,o.center_m[0]+.032,0,-.11,Se/2);for(const E of[.924,2.113])Je(_,"brass",[-.111,E,0],[0,E,0],.014),Je(_,"brass",[-.111,E,0],[-.099,E,0],.044);Je(_,"brass",[0,.66,0],[0,2.206,0],.017),Je(_,"brass",[0,2.206,0],[.231,2.206,-.094],.016),Je(_,"brass",[0,1,-.168],[0,1,.079],.026),Ve(_,"brass",.238,2.152,-.099,.114,.048,.088,32),Ve(_,"coal",.238,2.128,-.099,.111,.005,.111,32);for(let E=0;E<12;E++)Ve(_,"brass",.238+We(E*Pt/12)*.083,2.124,-.099+.079*de(E*Pt/12),.006,.006,.006,6);Dt(_,"steel",[[.012,1,-.071],[.043,.457,-.193],[.07,.464,-.222],[.034,1.462,-.217]],.009,23),Je(_,"brass",[.017,1.421,-.223],[.062,1.671,-.223],.019,.031),Je(_,"brass",[-.11,1.479,-.223],[.027,1.479,-.223],.011),Je(_,"brass",[-.111,1.479,-.223],[-.101,1.479,-.223],.037),Je(_,"brass",[.024,1.461,-.223],[.03,1.497,-.223],.028,.031),i.block(p,t+m+v*.5,.027,v,"glass"),k(g,"teaTowel",1.385,.013,.517,.529,.026,.728,.012),i.screen=[p,t+m,v],je(g,n-.706,0,r-.47,Se).add(_n({kind:"wc",index:0,fullTank:!0})),i.block(n-.706,t+r-.47,.38,.68)}function xg(i){hg(i),gg(i),dg(i),pg(i),_g(i)}const Hl=.494,Vl=.642,vi=(i,e)=>i+Math.atan2(de(e-i),We(e-i));function la(i){return{angle:Hl,elevation:Vl,zoom:1,panX:0,panZ:0,x:i.rooms.living.x+.676,z:i.d-1.139,y:1.62,yaw:-.724,pitch:-.174,plan:0,walk:0,build:3,style:0,styles:[1,0,0],open:1,bed:1,main:1,elapsed:0,focus:0,aim:[i.w/2,.898,i.d/2-.24],dolly:1,steps:0,odometer:0,noteAge:20,photoAge:20,walkFov:1,headBob:0,renderClean:!1,overlaySpace:0}}function Gl(i,e,t,n=.186){for(const[r,s,o,a]of i.obstacles)if((e-Ut(e,r,o))**2+(t-Ut(t,s,a))**2<n**2)return!1;return e>n&&e<i.w-n&&t<i.d-n&&t>=(e>i.rooms.terrace.x?i.rooms.terrace.z+n:-.001)}function jc(i,e,t,n){const r=e.x,s=e.z,o=i.holes.阳台推拉门,a=(h,u)=>e.open<.49&&Math.abs(u-.211)<.205&&Math.abs(h-o.center_m[0])<o.width_m*.54?!1:Gl(i,h,u),c=Math.max(1,Math.ceil(Math.hypot(t,n)/.045));for(let h=0;h<c;h++){const u=o.center_m[0]+o.width_m/60,f=o.width_m*.15-.196;let d=t/c;if(e.open>.76&&e.z*n<0&&Math.abs(e.z)<.81&&Math.abs(t)<Math.abs(n)*.68){const g=Ut(e.x,u-f,u+f)-e.x;Math.abs(g)<.211&&(d+=Ut(g,-Math.abs(n/c)*.72,Math.abs(n/c)*.72))}a(e.x+d,e.z)&&(e.x+=d),a(e.x,e.z+n/c)&&(e.z+=n/c)}const l=Math.hypot(e.x-r,e.z-s);return e.odometer+=l,e.steps=Math.floor((e.odometer+.347)/.61),l}function Mg(i,e,t){const n=t.aspect,r=n>1.15,s=qe(.16,1.588,e.build),o=1-(1-e.plan)*s,a=e.walk,c=Ut((.862-n)/.313),l=e.angle+.283*c;e.sectionAngle=l;const h=at(l,vi(l,0),o),u=at(h,vi(h,e.yaw),a),f=at(e.elevation,Math.min(1.504,e.elevation+.21),c),d=at(f,Se/2-4e-5,o),g=at(d,-e.pitch,a)+.172*de(a*Se),v=We(u),m=de(u),p=i.d+1.06,y=i.w*Math.abs(v)+p*Math.abs(m),_=(p*Math.abs(v)+i.w*Math.abs(m))*de(f)+i.h*We(f),x=Math.max(y/n/(r?.889:.943),_/(r?.85:.78)),E=Math.max(i.plan.image_size_px[1],i.plan.image_size_px[0]/n)/i.plan.pixels_per_m,w=r?.916-.143*e.overlaySpace:.957,A=at(at(.286,.106,o),(r?1.076:1.401)*e.walkFov,a),C=1+(r?.113:.006)*e.overlaySpace,S=e.overlaySpace*o,[M,R]=i.plan.image_size_px.map(Z=>Z/i.plan.pixels_per_m),L=Math.max(M/(n*.944),R/Math.max(.343,e.paperWindow?.height||.93)),U=at(at(x*C/e.dolly,E/w,o),L,S)/e.zoom,O=1.946,W=at(U*.5/Math.tan(A*.5),O,a),B=et(i.w*.5,.898,i.d*.5-.24).lerp(et(...e.aim),e.focus);B.lerp(et(i.w*.5,0,i.d/2-i.rooms.terrace.d*.35),o),B.x+=e.panX+c*.25*(1-o),B.z+=e.panZ-c*.18*(1-o),B.y-=.216*e.overlaySpace*(r?1:2.065),B.z-=e.overlaySpace*(r?.158:.267)*o;const $=R*.5-i.plan.image_origin_px[1]/i.plan.pixels_per_m;B.z=at(B.z,$+(.5-(e.paperWindow?.middle??.5))*L+e.panZ,S);const G=et(e.x,e.y+e.headBob,e.z),K=G.clone().sub(et(de(e.yaw)*We(e.pitch),-de(e.pitch),We(e.yaw)*We(e.pitch)).multiplyScalar(O));B.lerp(K,a),t.position.set(B.x+m*We(g)*W,B.y+de(g)*W,B.z+v*We(g)*W);const te=.796*qe(.328,.939,a);t.position.x=at(t.position.x,G.x,te),t.position.z=at(t.position.z,G.z,te),t.position.y+=1.34*de(Se*a*a)**2;const re=t.position.y-B.y,Ee=Math.max(.52,Math.hypot(t.position.x-B.x,t.position.z-B.z)),Ue=at(g,Math.atan2(re,Ee),qe(.133,.632,a));t.rotation.set(-Ue,u,0,"YXZ"),t.fov=A*180/Se,t.near=Math.max(.025,W-15),t.far=Math.max(165,W+115),t.updateProjectionMatrix(),t.updateMatrixWorld();const He=(1-qe(.01,.44,a))*(1-qe(.06,.78,e.plan))*(1-e.focus),Fe=(1-qe(.87,1.15,n))*qe(.105,.42,e.build)*He,q=r&&e.paperWindow?e.overlaySpace*qe(.22,.88,e.build)*He:0;if(Fe>0||q>0){let Te=function(Ye,_e,Ne=i.h+.024){for(const lt of[-.294,Ne])me.set(Ye,lt,_e).applyMatrix4(J),Ie=Math.min(Ie,me.x),D=Math.max(D,me.x),$e=Math.max($e,me.y),De=Math.min(De,me.y)};var H=Te;const{terrace:Z}=i.rooms,J=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),me=et();let Ie=1/0,D=-1/0,$e=-1/0,De=1/0;Te(-.11,-.11),Te(-.11,i.d+.11),Te(i.w+.11,i.d+.11),Te(i.w+.11,-.11),Te(i.w+.11,Z.z-.11,1.12),Te(Z.x-.11,Z.z-.11,1.12);const ae=t.projectionMatrix.elements;if(Fe>0){const Ye=at(1,Math.min(1,1.862*e.zoom/(D-Ie)),Fe);ae[0]*=Ye,ae[5]*=Ye,ae[8]+=Fe*Ye*(Ie+D)*.5}if(q>0){const Ye=e.paperWindow.height+.014,_e=Ut(Ye*2*e.zoom/($e-De),.71,1),Ne=Ut(_e*(De+$e)*.5-(1-2*e.paperWindow.middle),-.2,.2),lt=at(1,_e,q);ae[0]*=lt,ae[5]*=lt,ae[9]+=Ne*q}t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}const ee=e.editor;if(ee&&i.board&&e.walk>.999){const Z=i.board.clone().applyMatrix4(t.projectionMatrix.clone().multiply(t.matrixWorldInverse));if(Z.min.z>-.99){const{top:J,bottom:me}=ee,Ie=Math.min(1.78/(Z.max.x-Z.min.x),(me-J)/(Z.max.y-Z.min.y)),D=t.projectionMatrix.elements;D[0]*=Ie,D[5]*=Ie,D[8]=(Z.max.x+Z.min.x)*.5*Ie,D[9]=(Z.max.y+Z.min.y)*.5*Ie-(1-(J+me)*.5),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}}return o}function dn(i,e){const t=qe(.755,.899,e.walk),n=e.sectionAngle??e.angle,r=We(n),s=de(n);if(i===4)return 1;if(i===6)return at(.344+.656*qe(.05,.59,-r),1,t);if(i===5)return at(qe(.01,.44,-s),1,t);const o=[-r,r,-s,s][i];return at(1-qe(i<2?-.484:-.278,-.016,o),1,t)}function Zc(i,e=.082){return i<.7?qe(0,.7,i)*(1+e):1+e*(1-qe(.7,1,i))}function yg(i,e,t){const n=e.build;for(const r of t){const{kind:s,delay:o,wall:a,origin:c,attachment:l}=r.userData;let h=1,u=1,f=!0;if(r.position.copy(c),s==="wall"){const d=Math.max(r.userData.minHeight||0,dn(a,e));u=Zc(Ut((n-.153-o)/.507),.023)*d,f=u>.012}else if(s==="base")u=qe(.258,.658,n),r.position.y=-.046*(1-u);else if(s==="rail")u=qe(.482,.928,n);else if(s==="floor")f=n>.547;else if(s==="roof")f=e.walk>.88;else{const d=Ut((n-.794-o*1.742)/.468),g=o<.14;h=Zc(d,g?.012:.035),u=h,r.userData.pivot&&r.position.addScaledVector(r.userData.pivot,1-h),r.position.y=c.y+(g?.481:.83)*de(d*Se)*(1-d)}if(r.scale.set(h,u,h),l!==void 0){const d=l===2?"x":"z",g=[.12,i.d-.12,.12,i.w-.12][l],v=dn(l,e),m=l===0?.888:l===2?1.295:.093,p=Ut((v*i.h-m)/(i.h-m)),y=qe(0,.61,p);r.position[d]=at(g,r.position[d],y),r.position.y+=m*(1-p),r.scale.y*=p,r.scale.z*=y,f=f&&p>.001}r.visible=f&&u>1e-4&&h>1e-4}}async function ua(i,e){const t=await e.bytes(i);return e.signal.throwIfAborted(),new Uint8Array(t)}async function ha(i,e,{tile:t=!1,colour:n=!1}={}){const r=await ua(i,e),s=await createImageBitmap(new Blob([r]),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=new It(s);return o.flipY=!1,o.needsUpdate=!0,n&&(o.colorSpace=Vt),t?(o.wrapS=o.wrapT=Er,o.anisotropy=4):(o.minFilter=Yt,o.generateMipmaps=!1),o}async function Sg(i,e,t){const n="./light/",r=JSON.parse(new TextDecoder().decode(await ua(n+"layout.json",t)));if(e.sha256!==r.sha256)throw Error("光照文件与户型图版本不符，请重新导出。");const s=["oak","flax","boucle","calcite","lime","grain"],o={};let a=0;function c(){t.step(66+20*++a/9,"铺好木纹和织物",a+" / 9")}return await Promise.all([...s.map(async l=>{o[l+"Map"]={value:await ha("./maps/"+l+".webp",t,{tile:!0})},c()}),...["bounce","lamps"].map(async l=>{o[l+"Map"]={value:await ha(n+l+".png",t)},c()}),(async()=>{const l=await ua(n+"vertices.bin.gz",t),h=l[0]===31&&l[1]===139?new Uint8Array(await new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):l;if(h.length!==8*r.vertices)throw Error("饰面采样未完整读取。");let u=0,f=0;for(let d of i){if(d.userData.skipBake)continue;const g=r.layers[f++],v=d.geometry;if(!g||g.name!==d.name||g.count!==v.attributes.position.count)throw Error("光照模型已变化，请重新测光。"+d.name);const m=new Ml(h.subarray(u,u+g.count*8),8);v.setAttribute("rad",new $i(m,4,0,!0)),v.setAttribute("vis",new $i(m,4,4,!0)),u+=g.count*8}if(u!==h.length)throw Error("光照样本数量未对齐。");c()})()]),o}function bg(i,e,t,n=3072){const r=et(.247,.483,-1).normalize(),s=new Bn(n,n);s.depthTexture=new Ea(n,n,ri),s.depthTexture.minFilter=s.depthTexture.magFilter=Yt,s.depthTexture.compareFunction=Ma;const o=6.9,a=new Ia(-o,o,o,-o,.1,39),c=et(t.w*.5,1.31,t.d*.5-.46);a.position.copy(c).addScaledVector(r,17),a.lookAt(c),a.updateMatrixWorld();const l=new Rl({side:qt}),u=new ct().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),f=e.children.filter(d=>d.userData.noShadow&&d.visible);for(let d of f)d.visible=!1;e.overrideMaterial=l,i.setRenderTarget(s),i.render(e,a),i.setRenderTarget(null),e.overrideMaterial=null;for(let d of f)d.visible=!0;return l.dispose(),{shadowTex:{value:s.depthTexture},sunMatrix:{value:u},sunDir:{value:r}}}function Eg(i=52,e=1024){const t=document.createElement("canvas");t.width=t.height=e;const n=t.getContext("2d"),r=Vn(i);n.fillStyle="white",n.fillRect(0,0,e,e),n.fillStyle=n.strokeStyle="#111";function s(a,c,l,h,u){const f=a+We(h)*l,d=c+de(h)*l;if(n.lineWidth=Math.max(.85,u*u*.38),n.beginPath(),n.moveTo(a,c),n.quadraticCurveTo((a+f)/2+l*(r()-.5)*.245,(c+d)/2+l*(r()-.5)*.24,f,d),n.stroke(),u<4)for(let g=0;g<5;g++){const v=r(),m=h+1.05*(g%2?-1:1)+r()*.62,p=a*(1-v)+f*v,y=c*(1-v)+d*v;n.save(),n.translate(p,y),n.rotate(m);const _=6+r()*9,x=17+r()*32;n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(_,-x*.55,0,-x),n.quadraticCurveTo(-_*1.24,-x*.53,0,0),n.fill(),n.restore()}if(u>0){for(let g of[-1,1])s(f,d,l*(.62+r()*.31),h+g*(.28+r()*.57),u-1);u%2===0&&s(f,d,l*.63,h-.07,u-1)}}s(-65,e*.26,e*.231,-.2,5),s(e*1.06,e*.92,e*.276,-2.2,5),s(e*1.11,e*.01,e*.236,2.93,4),s(e*.21,e*1.12,e*.182,-1.72,4);const o=new ba(t);return o.wrapS=o.wrapT=Er,o.flipY=!1,o}function wg(i,e,t){const n=e.rooms.terrace,r=new Nt({uniforms:{...t,terrace:{value:new pt(n.x,n.z,n.w,n.d)},form:{value:0},paperRatio:{value:0}},vertexShader:`varying vec3 P;
      void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`
    varying vec3 P;
    uniform vec2 floorSize;
    uniform vec4 terrace;
    uniform vec3 styles;
    uniform sampler2D leavesMap,limeMap;
    uniform float form,paperRatio,inside;
    float boxDist(vec2 p,vec2 w){
      vec2 d=abs(p)-w;
      return length(max(d,0.))+min(max(d.x,d.y),0.);
    }
    float block(vec2 p){
      float body=boxDist(p-floorSize*.5,floorSize*.5+.102);
      float garden=boxDist(p-terrace.xy-terrace.zw*.5,terrace.zw*.5+.102);
      return min(body,garden);
    }
    float strip(float x,float edge,float size){return 1.-smoothstep(edge-size,edge+size,abs(x));}
    void main(){
      if(inside>.675)discard;
      vec2 p=P.xz-floorSize*.5;
      float night=styles.z;
      float d=block(P.xz);
      float shade=0.;
      for(int i=0;i<9;i++){
        float k=float(i)/8.;
        float ds=block(P.xz-vec2(1.478,-2.53)*k*form);
        shade+=1.-smoothstep(-.035-.18*k,.08+.27*k,ds);
      }
      float spread=1.-exp(-shade*.63);
      float r=dot(normalize(p+vec2(.001,.001)),normalize(vec2(-1.,2.)));
      vec2 q=p*vec2(.053,.062)+vec2(.527,.511);
      float plant=textureLod(leavesMap,q,2.04+.32*r).r*.651+textureLod(leavesMap,q,3.85).r*.349;
      float fibre=texture2D(limeMap,P.xz*.41).r-.5;
      vec2 a=mat2(.46,.888,-.888,.46)*p;
      float stripe=strip(a.y+5.98,.098,.22)+strip(a.y+6.29,.27,.68)+strip(a.y-6.28,.18,.39);
      stripe+=strip(mod(a.x+2.73,4.64)-2.32,.076,.34)*.66;
      float pools=1.-.089*stripe-.118*(1.-plant);
      vec3 colour=vec3(.896,.812,.694)*styles.x+vec3(.768,.772,.691)*styles.y+vec3(.118,.103,.117)*styles.z;
      colour*=.981+.058*a.x/5.+fibre*.439;
      colour*=pools;
      colour*=1.-.105*smoothstep(3.,11.,length(p));
      colour*=1.-.283*spread*form;
      colour*=1.-form*(.217*exp(-max(d,0.)*2.27)+.53*exp(-max(0.,d)*13.8));
      float sheet=boxDist(p+vec2(-.022,.464),vec2(5.65,4.7));
      colour*=1.-paperRatio*(.119*exp(-max(0.,sheet)*9.)+.047*exp(-max(0.,sheet)*2.7));
      gl_FragColor=vec4(colour,1.);
      #include <colorspace_fragment>
    }`}),s=new bt(new Kt(210,210),r);return s.rotation.x=-Se/2,s.position.y=-.291,s.userData.noShadow=!0,i.add(s),r.uniforms}function Tg(i,e,t){const n=[],r=e.h-.167,s={...t,foldTime:{value:0},billow:{value:0},drop:{value:1},wallRise:{value:1}};for(let a of["阳台推拉门","卧室窗"]){const c=e.holes[a],l=c.width_m;for(let h of[-1,1]){const u=new Nt({uniforms:{...s,side:{value:h},span:{value:l},top:{value:r}},side:qt,vertexShader:`
          varying vec3 P;
          varying vec2 v;
          varying float pleat,fullness;
          uniform float span,top,side,foldTime,billow,opened,drop,wallRise;
          void main(){
            v=uv;
            float height=top*drop*wallRise;
            float base=(1.-uv.y);
            float n=span>2.?9.:6.;
            float air=sin(uv.y*3.14)*.012;
            float move=clamp(opened-billow*base*.097,0.,1.);
            float sway=(.033*sin(foldTime*1.34+side+uv.x*4.3)*pow(base,2.)+.055*billow*sin(uv.y*3.1415))*move;
            float run=mix(span*.5+.197,span*.083+.247,move);
            run-=.093*move*sin(3.14159265*uv.y)*.95;
            float phase=uv.x*n*6.2832+side*.28+.531*sin(uv.x*18.+base*2.02);
            phase+=base*(.72*sin(uv.x*14.6+base*1.63)+1.41*billow+.123*sin(foldTime*.96+side));
            float waves=sin(phase)+.209*sin(phase*2.+.5)+.17*cos(.46*phase);
            float depth=(.057+.026*base)*waves;
            float spread=base*base*move*.089;
            float x=-side*(uv.x*(run+spread)-.176+sway);
            float y=top*wallRise-height+uv.y*height+.012+base*(.005*sin(phase)+.004*cos(uv.x*13.));
            float z=depth+base*.037+air*move+pow(base,9.)*(.034+.047*cos(phase*.31));
            float pack=smoothstep(.34,.66,wallRise);
            z*=pack;
            x=mix(side*.094,x,pack);
            P=(modelMatrix*vec4(x,y,z,1.)).xyz;
            pleat=waves;fullness=move;
            gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
          }`,fragmentShader:`
          varying vec3 P;
          varying vec2 v;
          varying float pleat,fullness;
          uniform sampler2D flaxMap;
          uniform vec3 styles;
          uniform float opened,ambientLamp,exposure;
          void main(){
            vec3 N=normalize(cross(dFdx(P),dFdy(P)));
            float tex=texture2D(flaxMap,v*vec2(4.71,7.23)).r;
            vec3 fabric=styles.x*vec3(.806,.65,.471)+styles.y*vec3(.808,.835,.705)+styles.z*vec3(.246,.285,.223);
            float vertical=smoothstep(0.,.18,v.y)*(1.-smoothstep(.79,1.,v.y));
            float transmitted=.231+.549*vertical;
            transmitted*=.62+.38*smoothstep(0.,.16,v.x);
            transmitted*=1.-.52*fullness;
            float rim=mix(.921,1.,smoothstep(.002,.007,abs(v.y-.034)));
            rim*=mix(.87,1.,smoothstep(.027,.034,v.y));
            rim*=mix(.852,1.,smoothstep(.027,.033,1.-v.y));
            rim*=mix(.842,1.,smoothstep(.013,.018,1.-v.x));
            float occlusion=.663+.335*smoothstep(-.94,.178,pleat);
            float value=(.667+pleat*.265+.229*dot(N,normalize(vec3(-.52,.6,.79))))*occlusion;
            value*=.53+.47*smoothstep(.0,.101,v.y);
            value*=.71+.29*smoothstep(.007,.044,1.-v.y);
            vec3 c=fabric*value*(.29+transmitted*1.35)*(1.-styles.z*.77);
            c+=fabric*ambientLamp*vec3(.114,.079,.04)*(.48+.52*vertical)*max(value,.24);
            c*=rim*(.742+.516*tex)*exposure;
            c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
            gl_FragColor=vec4(c,1.);
            #include <colorspace_fragment>
          }`}),f=new bt(new Kt(1,1,144,28),u);f.name=a+"垂帘",f.position.set(c.center_m[0]+h*l/2,0,.249),f.frustumCulled=!1,f.userData.noShadow=!0,n.push(f),i.add(f)}}const o=Ag(i,e,t);return a=>{s.foldTime.value=a.elapsed,s.billow.value=a.billowing||0,s.wallRise.value=dn(0,a)*qe(.04,.28,dn(0,a)),s.drop.value=qe(.851,1.335,a.build)*(1-a.plan),o(a,s.drop.value);for(const c of n)c.visible=s.drop.value>.002&&s.wallRise.value>.34}}function Ag(i,e,t){const n=e.holes.客厅窗,r=n.sill_m+n.height_m+.108,s=r-n.sill_m+.05,o=new Nt({side:qt,uniforms:{...t,shadeTop:{value:r},shadeHeight:{value:s},shadeWidth:{value:n.width_m+.178}},vertexShader:`
      varying vec2 st;
      varying float fold,pleat;
      uniform float shadeWidth,shadeHeight,shadeTop,opened;
      void main(){
        st=uv;
        float drop=mix(shadeHeight,.138,opened);
        float a=(1.-uv.y)*5.;
        float t=fract(a);
        float crest=smoothstep(.68,1.,t);
        float wave=sin(a*6.283185-.4);
        float lip=pow(.5+.5*cos(a*6.283185+.42),4.);
        float sag=sin(uv.x*3.141593);
        float seam=sin(uv.x*29.4+.45*wave);
        float roll=.02*wave+.027*lip+.006*seam*sag;
        fold=wave;pleat=lip;
        float y=shadeTop-(1.-uv.y)*drop-.024*sag*(1.-uv.y)-.022*lip*(1.-opened);
        float z=roll+.007*crest;
        gl_Position=projectionMatrix*modelViewMatrix*vec4((uv.x-.5)*shadeWidth,y,z,1.);
      }`,fragmentShader:`
      varying vec2 st;
      varying float fold,pleat;
      uniform sampler2D flaxMap;
      uniform vec3 styles;
      uniform float ambientLamp,exposure,opened;
      void main(){
        vec3 cloth=styles.x*vec3(.829,.7,.549)+styles.y*vec3(.749,.653,.487)+styles.z*vec3(.297,.334,.258);
        vec2 tex=st*vec2(5.93,5.38);
        float weave=texture2D(flaxMap,tex).r;
        float edge=min(st.x,1.-st.x);
        float border=.76+.24*smoothstep(.017,.021,edge);
        float hem=(.67+.33*smoothstep(.01,.027,st.y))*(.76+.24*smoothstep(0.,.006,abs(.032-st.y)));
        float transmission=smoothstep(.0,.093,edge)*smoothstep(.02,.112,st.y)*(1.-smoothstep(.82,1.,st.y));
        float tape=1.-.087*(1.-smoothstep(.004,.009,abs(abs(.5-st.x)-.357)));
        float backlit=(.27+.592*transmission)*(1.-.843*styles.z)*(1.-.67*opened);
        vec3 c=cloth*(backlit+vec3(.193,.123,.076)*ambientLamp)*(.94+.085*fold-.224*pleat);
        c*=border*hem*tape*(.706+.585*weave)*exposure;
        c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),a=new bt(new Kt(1,1,50,100),o);return a.name="客厅西窗 · 叠帘",a.position.set(e.w-.241,0,n.center_m[1]),a.rotation.y=-Se/2,a.frustumCulled=!1,i.add(a),(c,l)=>{const h=dn(3,c)*qe(.04,.28,dn(3,c));a.scale.y=h*l,a.position.y=r*h*(1-l),a.visible=a.scale.y>.001}}async function Rg(i,e,t,n){const[r,s]=await Promise.all(["day","night"].map(d=>ha("./maps/"+d+".webp",n,{colour:!0})));for(const d of[r,s])d.wrapS=xs,d.minFilter=Qn,d.generateMipmaps=!0,d.needsUpdate=!0;const o=new Nt({side:Gt,depthWrite:!1,uniforms:{...t,dayPlate:{value:r},nightPlate:{value:s},fade:{value:1}},vertexShader:`varying vec3 D;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        D=world.xyz-vec3(4.7,1.41,2.37);
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      varying vec3 D;
      uniform sampler2D dayPlate,nightPlate;
      uniform vec3 styles;
      uniform float fade;
      void main(){
        vec3 ray=normalize(D);
        vec2 coord=vec2(.326+atan(ray.x,-ray.z)/3.14159265,.516-asin(ray.y)*1.012);
        float bottom=smoothstep(.911,1.16,coord.y);
        vec3 day=texture2D(dayPlate,coord,1.17).rgb;
        vec3 dusk=texture2D(nightPlate,coord,.65).rgb;
        vec3 sunny=day*vec3(1.068,1.054,1.014)+vec3(.044,.046,.05);
        vec3 fresh=day*vec3(.93,1.06,1.12)+vec3(.065,.09,.093);
        vec3 night=dusk*1.16+vec3(.012,.019,.034);
        vec3 c=sunny*styles.x+fresh*styles.y+night*styles.z;
        c=mix(c,mix(vec3(.328,.334,.188),vec3(.018,.031,.041),styles.z),bottom);
        c=mix(mix(vec3(.85,.759,.654),vec3(.12,.093,.104),styles.z),c,fade);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),a=new bt(new Es(39,56,32),o);a.position.set(e.w/2,1.44,e.d/2),a.userData.noShadow=!0,a.renderOrder=-20,i.add(a);const c=Vn(698),l=new nn,h=new Ca(1,1),u=new mh(h,new Nt({uniforms:t,vertexShader:`
      varying vec3 worldPosition,norm;
      void main(){
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        worldPosition=p.xyz;
        norm=mat3(instanceMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D leavesMap,grainMap;
      uniform vec3 styles;
      varying vec3 worldPosition,norm;
      void main(){
        vec3 n=normalize(norm);
        vec2 q=worldPosition.xz*.21+worldPosition.y*vec2(.061,.143);
        float mask=texture2D(leavesMap,q*.46).r;
        float v=texture2D(grainMap,q*2.).r;
        float sun=max(dot(n,normalize(vec3(.48,1.,-.328))),0.);
        float a=.21+.48*sun+v*.44;
        vec3 leaf=mix(vec3(.201,.245,.115),vec3(.498,.565,.212),a)+.067*mask;
        leaf*=.72+.41*a;
        vec3 night=vec3(.006,.011,.019)+vec3(.024,.051,.072)*a;
        gl_FragColor=vec4(mix(leaf,night,styles.z),1.);
        #include <colorspace_fragment>
      }`}),270);let f=0;for(let d=0;d<15;d++){const g=d/15*Pt,v=e.w/2+de(g)*(10+c()*3),m=e.d/2+We(g)*(8.7+c()*2);for(let p=0;p<18;p++){const y=1.03+c()*1.82,_=new ct().makeScale(y,y*(.773+c()*.339),y);_.setPosition(v+(c()-.5)*5,-7.5+c()*2.96,m+(c()-.5)*4.79),u.setMatrixAt(f++,_)}}return l.add(u),i.add(l),d=>{o.uniforms.fade.value=qe(.684,.971,d.walk),a.visible=d.walk>.675,l.visible=d.walk>.84}}function Cg(i,e){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),r=n.createRadialGradient(64,64,0,64,64,64);for(let[a,c]of[[0,.97],[.12,.59],[.24,.3],[.5,.081],[1,0]])r.addColorStop(a,"rgba(255,255,255,"+c+")");n.fillStyle=r,n.fillRect(0,0,128,128);const s=new ba(t),o=e.lamps.map(([a,c,l,h,u])=>{const f=new dh(new yl({map:s,color:"#ffbc53",transparent:!0,depthWrite:!1,blending:vo}));return f.scale.setScalar(u>.6?1.77:u>.29?1.325:1.242),f.userData={origin:et(a,c,l),role:h,power:u,mount:l<.44?0:l>e.d-.4?1:-1},f.renderOrder=5,i.add(f),f});return(a,c)=>{const l=qe(1.34,1.86,a.build)*(1-a.plan);for(let h of o){const{origin:u,role:f,power:d,mount:g}=h.userData,v=(f==="bed"?a.bed:a.main)*l*(g<0?1:qe(.51,1,dn(g,a)));h.visible=v>.003;const m=c.position.distanceTo(u);h.position.copy(u).lerp(c.position,Math.min(.26,(d>.6?.42:.204)/m)),h.material.opacity=(.135+.291*a.styles[2])*v*qe(.28,1.216,m)}}}function Pg(i,e,t){const[n,r,s]=e.screen,o=new Nt({uniforms:t,vertexShader:`varying vec2 st;varying vec3 normalW,P;
    void main(){st=uv;normalW=normalize(mat3(modelMatrix)*normal);P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`
      uniform vec3 styles;
      varying vec2 st; varying vec3 normalW,P;
      void main(){
        vec3 d=normalize(cameraPosition-P);
        float grazing=pow(1.-abs(dot(normalW,d)),2.4);
        float reflection=smoothstep(.881,.937,sin(st.x*7.+st.y*2.14+d.z*5.));
        float trim=1.-smoothstep(.003,.009,min(min(st.x,1.-st.x),1.-st.y));
        vec3 c=mix(vec3(.382,.583,.567),vec3(.328,.401,.451),styles.z);
        gl_FragColor=vec4(mix(c,vec3(.064,.119,.118),trim),.153+.219*grazing+.127*reflection+.61*trim);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:qt}),a=new nn,c=new bt(new Kt(s,2.05),o);return c.position.set(n,1.025,r+s/2),c.rotation.y=Se/2,a.add(c),i.add(a),l=>{const h=qe(1.205,1.665,l.build)*(1-l.plan),u=1;a.visible=h>.001,a.scale.y=h*u,a.position.y=.104*(1-h*u)}}function br(i=768,e=i){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function fs(i){const e=new ba(i);return e.colorSpace=Vt,e.anisotropy=4,e}function tn(i,e,t,n,r,s,o=0){i.fillStyle=s,i.beginPath(),i.ellipse(e,t,n,r,o,0,Pt),i.fill()}function Jc(i,e,t,n,r,s,o,a){i.save(),i.translate(e,t),i.rotate(r),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(-.093*n,-.38*n,.097*n,-n*.72,0,-n),i.lineWidth=n*.008,i.strokeStyle=o,i.stroke();for(let c=0;c<s;c++){const l=(c+1)/(s+1),h=c%2===0?-1:1,u=(1-l*.34)*n*.126,f=-de(l*Pt)*.026*n;tn(i,f+h*u*.649,-n*l-u*.7,u*.39,u,o,h*.76)}if(a){for(let c=0;c<6;c++){const l=c*Pt/6;tn(i,.062*n*de(l),-n+.062*n*We(l),.048*n,.072*n,a,-l)}tn(i,0,-n,.031*n,.031*n,"#8a492b")}i.restore()}function fa(i,e=0){const t=i.getContext("2d"),n=Vn(77),[r,s,o,a,c,l]=[["#f9ead2","#d7dbcf","#739294","#cfa36c","#566449","#da7142"],["#f9ebd0","#eddbb7","#abc4ad","#d19759","#506c57","#c54525"],["#fae4bf","#354456","#63747a","#c89467","#344c43","#ffdb94"]][e],h=i.width,u=i.height;t.fillStyle=s,t.fillRect(0,0,h,u),tn(t,h*.636,u*.314,u*.119,u*.119,l),t.fillStyle=o,t.fillRect(0,u*.525,h,u*.48);for(let f=0;f<120;f++)t.globalAlpha=n()*.4,t.fillStyle=r,t.fillRect(h*n(),u*(.526+.46*n()),h*n()*.108,u*.003);t.globalAlpha=1;for(let f=0;f<3;f++)t.beginPath(),t.moveTo(0,u*(.35+f*.13)),t.bezierCurveTo(.56*h,.42*u+f*u*.164,.56*h,u*(.614+f*.214),h,u*(.46+f*.192)),t.lineTo(h,u*(.55+f*.27)),t.lineTo(0,u),t.closePath(),t.fillStyle=[c,a,f===2?c:r][f],t.fill();for(let f=0;f<5;f++){const d=h*(.17+f*.071),g=u*(.494+.032*n()),v=u*(.056+n()*.045);t.fillStyle=r,t.fillRect(d,g,v,v*.916),t.fillStyle="#a95738",t.beginPath(),t.moveTo(d-3,g),t.lineTo(d+v*.56,g-v*.49),t.lineTo(d+v+3,g),t.fill(),t.fillStyle=c,t.fillRect(d+v*.421,g+v*.32,v*.208,v*.6)}for(let f=0;f<4;f++)tn(t,h*(.097+f*.065),u*(.47+.022*f),h*.024,u*(.118+n()*.089),"#3e5441",.039);for(let f=0;f<135;f++)tn(t,n()*h,u*(.818+n()*.19),n()*h*.013+1,u*.009,f%3?r:l);return i}function Dg(){const i=br(1536,640),e=i.getContext("2d");for(let t=0;t<3;t++){if(e.save(),e.translate(t*512,0),e.beginPath(),e.rect(0,0,512,640),e.clip(),e.fillStyle=["#e7caa9","#f9e8cb","#e4c8a4"][t],e.fillRect(0,0,512,640),t===0)tn(e,217,198,157,157,"#b9623b"),tn(e,53,582,271,309,"#3d5947",-.31),tn(e,489,346,221,198,"#df9d6f",.3),Jc(e,324,590,388,-.145,8,"#f9e6c2");else if(t===1){tn(e,361,208,155,171,"#e4cfad");for(let n=0;n<3;n++)Jc(e,241,441,238+83*n,[-.58,.128,.46][n],6,"#586445",n===0?"#d69253":"#bb5d3a");tn(e,237,486,118,129,"#344c44"),e.fillStyle="#344c44",e.fillRect(188,341,101,119),e.fillStyle="#e6d0ae",e.fillRect(0,577,512,63)}else e.drawImage(fa(br(512,640)),0,0);e.restore()}return i}function fo(i,e){const t=i.getContext("2d"),n=i.width,r=i.height;t.fillStyle="#fff0c3",t.fillRect(0,0,n,r);for(let l=0;l<3;l++)t.fillStyle="#ebd9ac",t.fillRect(56,174+l*104,n-113,2);const s=Array.from(e.trim());t.fillStyle="#482514",t.textAlign="center",t.textBaseline="middle";const o=[];t.font='650 63px "Kaiti SC","STKaiti","Noto Serif CJK SC","Songti SC",serif';const a=l=>t.measureText(l).width,c=s.join("");if(a(c)<=n-128)o.push(c);else{const h=Array.from(c.matchAll(/[，。！、,]/g)).map(u=>u.index+1).find(u=>u>1&&u<c.length-1&&a(c.slice(0,u))<=n-128&&a(c.slice(u))<=n-128);if(h)o.push(c.slice(0,h),c.slice(h));else{const u=Math.min(3,Math.ceil(a(c)/(n-128)));for(let f=0;f<u;f++)o.push(s.slice(Math.round(s.length*f/u),Math.round(s.length*(f+1)/u)).join(""))}}for(const[l,h]of o.slice(0,3).entries())t.fillText(h,n/2,r*.512+108*(l-(o.length-1)*.5),n-96);tn(t,n-76,r-66,14,22,"#d47555",-.59),tn(t,n-60,r-66,14,22,"#d47555",.59)}function Lg(i,e){const t=i.width,n=i.getContext("2d"),r=Math.min(e.width,e.height);n.drawImage(e,(e.width-r)/2,(e.height-r)/2,r,r,0,0,t,t)}function Ug(i,e){const t=br(1024),n=br(1024),r=br(768,500),s=Dg();fa(t),n.getContext("2d").drawImage(t,0,0),fo(r,"搬进来的第一天");const o=fs(s),a=fs(t),c=fs(n),l=fs(r);Object.assign(i,{keepsake:{value:a},priorPicture:{value:c},noteCard:{value:l},printsMap:{value:o}});let h;const u={photo:!1,note:"搬进来的第一天",saved:!1,error:""};async function f(){return h||new Promise((_,x)=>{const E=indexedDB.open(e,1);E.onupgradeneeded=()=>E.result.createObjectStore("walls"),E.onerror=()=>x(E.error),E.onsuccess=()=>{h=E.result,_(h)}})}async function d(_,x){try{const E=await f();await new Promise((w,A)=>{const C=E.transaction("walls","readwrite");C.oncomplete=w,C.onabort=()=>A(C.error);const S=C.objectStore("walls");x===null?S.delete(_):S.put(x,_)}),u.saved=!0,u.error=""}catch{u.saved=!1,u.error="浏览器未能保存，刷新后可能丢失。"}}async function g(_){const x=await f();return new Promise((E,w)=>{const A=x.transaction("walls").objectStore("walls").get(_);A.onerror=()=>w(A.error),A.onsuccess=()=>E(A.result)})}async function v(_,x=!0){if(n.getContext("2d").drawImage(t,0,0),c.needsUpdate=!0,!_)fa(t),u.photo=!1,x&&await d("photo",null);else{const E=await createImageBitmap(_,{imageOrientation:"from-image"});if(Lg(t,E),E.close(),u.photo=!0,x){const w=await new Promise(A=>t.toBlob(A,"image/jpeg",.94));if(!w)throw Error("未能处理这张照片。");await d("photo",w)}}a.needsUpdate=!0}async function m(_,x=!0){u.note=Array.from(_.trim().replace(/[\r\n]+/g," ")).slice(0,27).join("")||"搬进来的第一天",fo(r,u.note),l.needsUpdate=!0,x&&await d("note",u.note)}async function p(){try{const[_,x]=await Promise.all([g("photo"),g("note")]);_&&await v(_,!1),x&&await m(x,!1),u.saved=!0}catch{u.error="未能读取本机存档，本次仍可布置。"}}function y(_){fo(r,_.trim().replace(/[\r\n]+/g," ")),l.needsUpdate=!0}return{state:u,restore:p,installImage:v,installNote:m,draft:y,photo:t}}function Ig(i,e,t){const n=[],r=new Xi({color:"#e3d3bd"}),s=new Xi({color:"#b99d7c"}),o=new Xi({color:"#966e4c"});for(const[u,f]of e.plan.walls.entries()){const[d,g]=f.from_m,v=f.bearing_deg===0,m=v?0:1,p=f.thickness_m,y=new nn;y.position.set(d,0,g),y.rotation.y=v?0:-Math.PI/2;const _=u<4?.124:u===5?.476:.26,x=f.to_m[m]-f.from_m[m],E=u<4;let w=E?v?-p/2:p/2:u===5?.06:.102;const A=x+(E?v?.1:-.1:u===5?-.1:.061),C=(M,R,L,U,O,W)=>{const B=new bt(new An(R-M,U,O),W);B.position.set((M+R)/2,L,0),y.add(B)},S=(M,R)=>{R-M<.001||(C(M,R,_/2,_,p,r),C(M,R,_+.007,.014,p+.003,s))};for(let M of e.plan.openings.filter(R=>R.wall===f.id&&R.sill_m===0)){const R=M.from_m[m]-f.from_m[m],L=R+M.width_m;S(w,R),C(R,L,.014,.028,p,o),w=L}S(w,A),i.add(y),n.push(y)}const a=new nn,c=e.rooms.living.x+.723,l=e.rooms.terrace.x+.211,h=(u,f,d,g)=>{const v=new bt(new An(l-c,f,d),g);v.position.set((c+l)/2,u,.081),a.add(v)};return h(.191,.382,.06,r),h(.393,.023,.074,s),h(.012,.024,.067,o),a.position.y=.89,i.add(a),u=>{const f=qe(.264,.764,u.build)*(1-u.plan),d=u.styles[2],g=u.sectionAngle??u.angle,v=at(qe(.014,.638,We(g)),1,qe(.68,.899,u.walk)),m=qe(.14,.55,1-dn(0,u))*qe(1.051,1.313,u.build)*(1-u.plan);a.visible=m>.002,a.scale.y=m,r.color.set("#e3d3bd").lerp(new nt("#664b3d"),d),s.color.set("#b99d7c").lerp(new nt("#75503b"),d);for(let p=0;p<n.length;p++){const y=dn(p,u);p<4&&t.sectionFill.value.setComponent(p,p===0?1-v:1-y);const _=n[p],x=p===5?.17:.05;_.visible=y<x+.02&&f>.001,_.scale.y=f*(1-qe(x,x+.02,y))}}}const Ng=["draw","on","off","step-a","step-b","block","pin"];function Og(i){let e,t,n,r=!1;const s=new Map;let o;const a=async()=>{e||(e=new AudioContext,t=e.createGain(),t.gain.value=.851,t.connect(e.destination),n=e.createMediaStreamDestination(),t.connect(n),o=Promise.all(Ng.map(async h=>{const u=await fetch("./sound/"+h+".mp3");if(!u.ok)throw Error("音效加载失败");s.set(h,await e.decodeAudioData(await u.arrayBuffer()))}))),await e.resume(),await o};function c(h,u=.52,f=1){if(!r||!s.has(h))return;const d=e.createBufferSource(),g=e.createGain();d.buffer=s.get(h),d.playbackRate.value=f,g.gain.value=u,d.connect(g),g.connect(t),d.start()}async function l(){if(r)return r=!1,t.gain.value=0,!1;try{await a(),t.gain.value=.851,r=!0,c("on",.375)}catch(h){i("音效暂时不可用"),console.error(h)}return r}return{play:c,toggle:l,get enabled(){return r}}}function Fg(i,e,t){const r=i.rooms.terrace.z,s=Math.ceil(i.w/.112),o=Math.ceil((i.d-r)/.112),a=([v,m])=>Math.round(v/.112)+Math.round((m-r)/.112)*s,c=v=>[v%s*.112,Math.floor(v/s)*.112+r],l=new Int32Array(s*o).fill(-1),h=[a(e)],u=a(t);l[h[0]]=h[0];const f=(v,m)=>{const p=Math.ceil(Math.hypot(m[0]-v[0],m[1]-v[1])/.044);for(let y=1;y<=p;y++)if(!Gl(i,at(v[0],m[0],y/p),at(v[1],m[1],y/p),.19))return!1;return!0};for(let v=0;v<h.length&&l[u]<0;v++){const m=h[v];for(let p of[m+1,m-1,m+s,m-s,m+s+1,m+s-1,m-s+1,m-s-1])l[p]===-1&&f(c(m),c(p))&&(l[p]=m,h.push(p))}if(l[u]===-1)return[];const d=[t];for(let v=u;v!==h[0];v=l[v])d.push(c(v));d.push(e);const g=[];for(let v=d.length-1;v>0;){let m=0;for(;m<v-1&&!f(d[v],d[m]);)m++;g.push(d[m]),v=m}return g}function zg(i,e,t){let n="home",r=[];const s=new Map,o=new Set,a=[0,0],c=[];la(i);function l(_,x,E=.7,w=0){s.set(_,{from:e[_],end:x,start:e.elapsed+w,length:E})}function h(..._){for(let x of _)s.delete(x)}function u(){o.clear(),a.fill(0),r=[],e.headBob=0}function f(_){u(),e.build<1.86&&(e.build=1.87);const x=e.walk>.4&&_==="plan",E=e.plan>.4&&_==="walk",w=n===_;if(n=_,!(_==="walk"&&w&&e.walk>.98)){l("walk",+(_==="walk"),x?.85:1.283,E?.51:0),l("plan",+(_==="plan"),.864,x?.563:0),l("walkFov",1,1);for(let[A,C]of Object.entries({zoom:1,panX:0,panZ:0,focus:0,dolly:1}))l(A,C,.647);(_==="home"||_==="plan")&&(l("angle",vi(e.angle,Hl),1.031),l("elevation",Vl,.828))}}function d(_=!1,x=!1){const[E,,w]=i.memory,A=E+1.208,C=w-.326,S=Math.atan2(A-E,C-w);if(x){h("plan","walk","pitch","yaw","walkFov"),n="walk",Object.assign(e,{walk:1,plan:0,build:3,x:A,z:C,yaw:S,pitch:.091,walkFov:1,photoAge:10});return}if(e.walk>.971&&Math.hypot(e.x-A,e.z-C)<.13){e.photoAge=_?0:10,l("pitch",.091,.262),l("yaw",vi(e.yaw,S),.262);return}e.walk<.5?(Object.assign(e,{x:A,z:C,yaw:S,pitch:.091}),f("walk")):(u(),f("walk"),e.z<.45&&e.open<.6&&g("open",1),r=Fg(i,[e.x,e.z],[A,C]),r.length||(l("yaw",vi(e.yaw,Math.atan2(e.x-E,e.z-w)),.68),l("pitch",.034,.68))),e.photoAge=_?-1.04:10}function g(_,x){if(_==="restart"){u();const{styles:E,style:w,open:A,bed:C,main:S,elapsed:M,overlaySpace:R}=e;Object.assign(e,la(i),{styles:E,style:w,open:A,bed:C,main:S,elapsed:M,overlaySpace:R,build:0}),delete e.styleFrom;for(let L=0;L<3;L++)e.styles[L]=+(L===e.style);s.clear(),n="home",t.play("pin",.329)}else if(_==="home"||_==="walk"||_==="plan")f(_);else if(["bed","main","open"].includes(_)){const E=x===void 0?1-Math.round(s.get(_)?.end??e[_]):Number(x);_==="open"&&E===0&&e.walk>.7&&Math.abs(e.z-.221)<.32&&Math.abs(e.x-i.holes.阳台推拉门.center_m[0])<1.59&&(e.z>=.2?e.z=.612:e.z=-.219),l(_,E,_==="open"?1.25:.318),t.play(_==="open"?"draw":E?"on":"off",_==="open"?.53:.314,_==="open"&&!E?.904:1)}else if(_==="style"){const E=x===void 0?(e.style+1)%3:Number(x);E>=0&&E<3&&E!==e.style&&(e.style=E,e.styleStart=e.elapsed,e.styleFrom=[...e.styles],E===2&&!e.main&&l("main",1,.71,.093),t.play("pin",.301,.836+E*.094))}else _==="memory"?(t.play("pin",.665),d(!0)):_==="wall"?d(!1,x):_==="notePosted"&&t.play("pin",.486)}function v(_){const x=e.build,E=e.open;e.elapsed+=_,e.build+=_,e.photoAge+=_,e.noteAge+=_;for(let[C,S]of s){const M=(e.elapsed-S.start)/S.length;M<0||(e[C]=at(S.from,S.end,qe(0,1,M)),M>=1&&s.delete(C))}for(let C of[.453,.671,.842,1.248,1.412,1.589])x<C&&e.build>=C&&t.play("block",.268-.07*C,.823+C*.283);if(e.styleFrom){const C=qe(0,.797,e.elapsed-e.styleStart);for(let S=0;S<3;S++)e.styles[S]=at(e.styleFrom[S],+(S===e.style),C);C===1&&delete e.styleFrom}e.billowing=_>0?(e.open-E)/_:0;let w=0;const A=e.steps;if(e.walk>.977){const C=(R,L)=>Number(o.has(R)||o.has(L)),S=C("KeyD","ArrowRight")-C("KeyA","ArrowLeft")+a[0],M=C("KeyS","ArrowDown")-C("KeyW","ArrowUp")+a[1];if(Math.abs(S)+Math.abs(M)>.008){r=[],e.photoAge=10;const R=1.521*_/Math.max(1,Math.hypot(S,M));w=jc(i,e,(S*We(e.yaw)+M*de(e.yaw))*R,(M*We(e.yaw)-S*de(e.yaw))*R)}else if(r.length){const[R,,L]=i.memory,[U,O]=r[0],W=U-e.x,B=O-e.z,$=Math.hypot(W,B),G=Math.min(1,_*2.02/Math.max(.001,$));(e.z>.49||e.open>.56||e.z<-.43)&&(w=jc(i,e,W*G,B*G));const K=Math.atan2(e.x-R,e.z-L);e.yaw=at(e.yaw,vi(e.yaw,K),1-Math.exp(-_*5.36)),e.pitch=at(e.pitch,.091,1-Math.exp(-_*6.9)),$<.051&&(r.shift(),r.length||l("yaw",vi(e.yaw,K),.208))}}e.headBob=at(e.headBob,w>0?.017*de(e.odometer*Se/.61):0,1-Math.exp(-_*18)),e.steps!==A&&t.play(e.steps%2?"step-a":"step-b",.43,e.steps%2?.973:1.068)}function m(_,x){r=[],n==="walk"?(h("yaw","pitch"),e.yaw-=_*.0041,e.pitch=Ut(e.pitch-x*.0041,-1.267,1.166)):n==="plan"?(h("panX","panZ"),e.panX=Ut(e.panX-_*.0145/e.zoom,-4.41,4.41),e.panZ=Ut(e.panZ-x*.0145/e.zoom,-3.74,3.74)):(h("angle","elevation"),e.angle-=_*.0054,e.elevation=Ut(e.elevation+x*.0044,.243,1.508))}function p(_){h("zoom","walkFov"),n==="walk"?e.walkFov=Ut(e.walkFov/_,.553,1.106):e.zoom=Ut(e.zoom*_,.686,n==="plan"?3.336:2.17)}function y(_){u(),s.clear(),e.plan=+(_==="plan"),e.walk=+(_==="walk"),e.build=3,n=_}return{keys:o,stick:a,action:g,step:v,tween:l,cancel:h,drag:m,zoom:p,jump:y,stopWalk:u,events:c,get view(){return n},get guiding(){return r.length>0},get animating(){return s.size>0},target:_=>s.get(_)?.end??e[_]}}const Bg={cube:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5M3 7l9 5v10M7.5 4.5l9 5"/>',door:'<path d="M3 21H1.5m16.5 0h4.5M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M5 3l9 2v17l-9-1Zm6 9v1"/>',plan:'<path d="M3 20V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-17v6m0 4v8m-8-9h5m7-2h6"/>',silent:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 .4 5 5.2M21 9.4l-5 5.2"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3Zm12.4-.6a5 5 0 0 1 0 7.2M18 5.5a8.7 8.7 0 0 1 0 13"/>',capture:'<path d="M3 7h4l1.7-3h6.6L17 7h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4.2"/>',replay:'<path d="M3.5 9a8.7 8.7 0 1 1 .6 7m-.6-7V3.7M3.5 9H9"/><path d="m10.6 9.1 4.7 3.2-4.7 3.2z" stroke-width="1.3"/>',curtain:'<path d="M2 3.7h20M4 4v16l4-1-1.1-5.4C11.7 10.3 11.8 6.4 12 4c.2 2.4.3 6.3 5.1 9.6L16 19l4 1V4M4 13.5h3m10 0h3M6.5 10.5A12 12 0 0 0 8.7 4m6.6 0c.2 2.7 1.1 4.7 2.2 6.5M10 20.5h4"/>',drawn:'<path d="M2 3.7h20M4 4v16l4 1 4-1 4 1 4-1V4M12 4v16M8 5l-.5 12M16 5l.5 12"/>',bedside:'<path d="M4.2 13 8 4h8l3.8 9zM10 13v3.2l-2.1 3a.8.8 0 0 0 .7 1.2h6.8a.8.8 0 0 0 .7-1.2l-2.1-3V13m3 0v3.2M9.3 7.2 8 10.6"/>',pendant:'<path d="M9 2h6m-3 0v5m-7.6 8.5a7.6 7.6 0 0 1 15.2 0H4.4ZM10 16a2 2 0 0 0 4 0M4.2 19.2l-1.6 1.2m17.2-1.2 1.6 1.2M12 20.5V22"/>',photo:'<g transform="rotate(-8 12 12)"><rect x="4" y="3" width="16" height="18" rx="1.2"/><path d="M4 16.4h16M5 14l4-3.6 3.2 2.5 3.1-2.7 4.6 4.2"/><circle cx="14.8" cy="7.1" r="1.2"/></g>',note:'<path d="M6.3 4H4a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h11.2L21 15V5a1 1 0 0 0-1-1h-2.3M15 21v-5a1 1 0 0 1 1-1h5M9 2h6v4H9zM7 10h9m-9 3.5h5"/>',lock:'<rect x="4.5" y="10" width="15" height="11" rx="2.1"/><path d="M7.2 10V7a4.8 4.8 0 1 1 9.6 0v3m-4.8 5v2"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',joy:'<path stroke-width=".55" d="m10.4 3 1.6-1.5L13.6 3M10.4 21l1.6 1.5 1.6-1.5M3 10.4 1.5 12 3 13.6M21 10.4l1.5 1.6-1.5 1.6"/>'};function po(i){return i==="brand"?'<svg viewBox="0 0 44 54"><path d="M4 48V21a18 18 0 1 1 36 0v27ZM1.6 51h40.8M8 45V21a14 14 0 1 1 28 0v24ZM8 26h28M22 7v38"/><circle cx="29.3" cy="18.3" r="3.5" fill="currentColor" stroke="none"/><path d="M22 42c-2-7.5-5.7-10-11-10 .2 6.2 5.7 9.6 11 10Zm1 1c.5-4.2 3.4-9.1 10-10.4C33 37 29 42 23 43Z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true">'+Bg[i]+"</svg>"}const ut=i=>document.querySelector(i),vr=i=>'[data-do="'+i+'"]',kg=["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"],mo=(i,e)=>i.setAttribute("aria-pressed",String(e));function Hg({h:i,s:e,canvas:t,camera:n,play:r,audio:s,memory:o,save:a,display:c,changeHud:l,refresh:h}){const u=ut("#ui"),f=ut("#keepsake"),d=ut("#file"),g=ut("#note"),v=ut("#walkTools"),m=ut("#map"),p=m.getContext("2d"),y=ut("#stick"),_=ut("#stick span"),x=[...document.querySelectorAll("nav button")],E=[...document.querySelectorAll("[data-style]")],w=["open","bed","main"].map(H=>ut(vr(H))),A=ut("#guide"),C=()=>matchMedia("(pointer:coarse),(max-width:820px)").matches,S=()=>({home:C()?"拖动旋转 · 双指缩放":"拖动旋转 · 滚轮缩放",walk:C()?"左手移动 · 右手环顾":"按方向键移动 · 拖动环顾",plan:C()?"拖动图纸 · 双指缩放":"拖动图纸 · 滚轮缩放"});for(let H of document.querySelectorAll("[data-icon]"))H.innerHTML=po(H.dataset.icon);ut("#area").textContent=i.plan.total_area_m2.toFixed(2)+" 平方米 · 一室一厅";let M="",R="",L="",U=0;function O(){const H=Object.values(i.rooms).find(ae=>e.x>=ae.x&&e.z>=ae.z&&e.x<=ae.x+ae.w&&e.z<=ae.z+ae.d);m.setAttribute("aria-label",H?"所在位置，"+H.name:"所在位置");const Z=i.rooms.terrace,J=Math.min(292/i.w,199/(i.d+Z.d)),me=15,Ie=17-Z.z*J,D=(ae,Ye)=>[me+ae*J,Ie+Ye*J];function $e(ae,Ye,_e,Ne){p.lineWidth=_e,p.strokeStyle=Ne,p.beginPath(),p.moveTo(...D(...ae)),p.lineTo(...D(...Ye)),p.stroke()}p.clearRect(0,0,m.width,m.height),p.fillStyle="#f1e5d1",p.fillRect(...D(0,0),i.w*J,i.d*J),p.fillStyle="#e0e3ce",p.fillRect(...D(Z.x,Z.z),Z.w*J,Z.d*J);for(let[ae,Ye,_e,Ne,lt]of i.obstacles)lt==="furniture"&&(p.fillStyle="#c9b598",p.fillRect(...D(ae,Ye),(_e-ae)*J,(Ne-Ye)*J));for(let ae of i.plan.walls)$e(ae.from_m,ae.to_m,5,"#766351");for(let ae of i.plan.openings)$e(ae.from_m,ae.to_m,6,ae.sill_m?"#abc7c8":"#f1e5d1");const[De,Te]=D(e.x,e.z);p.save(),p.translate(De,Te),p.rotate(-e.yaw),p.beginPath(),p.moveTo(0,0),p.arc(0,0,41,-Se/2-.564,-Se/2+.564),p.closePath(),p.fillStyle="#b35c304f",p.fill(),p.beginPath(),p.arc(0,0,8,0,2*Se),p.fillStyle="#ad4d27",p.fill(),p.lineWidth=3,p.strokeStyle="#fff",p.stroke(),p.restore();for(let[ae,,Ye,_e]of i.lamps){if(e[_e]<.07)continue;const[Ne,lt]=D(ae,Ye),vt=p.createRadialGradient(Ne,lt,0,Ne,lt,15);vt.addColorStop(0,"#fffcc3"),vt.addColorStop(.35,"#fdaf39ed"),vt.addColorStop(1,"#d4770600"),p.fillStyle=vt,p.fillRect(Ne-16,lt-16,32,32)}}const W=[];for(let[H,,Z,J]of i.lamps){const me=document.createElement("b");me.className="lampMark",ut("#planMarks").append(me),W.push({x:H,z:Z,el:me,role:J})}for(let H of i.plan.openings.filter(Z=>["卧室窗","阳台推拉门","客厅窗"].includes(Z.name))){const Z=document.createElement("b"),J=H.name==="客厅窗";Z.className="pleatMark",ut("#planMarks").append(Z),W.push({x:H.center_m[0]-(J?.083:0),z:J?H.center_m[1]:.083,el:Z,role:"open",width:H.width_m,side:J})}function B(){const H=(Z,J)=>et(Z,0,J).project(n);for(let{x:Z,z:J,el:me,role:Ie,width:D,side:$e}of W){const De=H(Z,J);if(me.style.left=(De.x+1)*50+"%",me.style.top=(1-De.y)*50+"%",Ie==="open"){const Te=H(Z+D,J);me.style.width=Math.abs(Te.x-De.x)*50+"%",me.style.setProperty("--shut",50-e.open*40+"%"),$e&&(me.style.transform="translate(-50%,-50%) rotate(90deg)",me.style.opacity=String(1-.88*e.open))}else me.style.opacity=String(e[Ie])}}function $(){if(u.hidden)return;if(r.view!==M){M=r.view,u.dataset.view=M;for(let J of x)mo(J,J.dataset.do===M);A.textContent=S()[M],U=e.elapsed+(M==="home"?6.5:4.1)}u.classList.toggle("inTransit",e.walk>.037&&e.walk<.989);const H=[e.style,e.styles[2]>.52,e.walk>.73,r.target("open")>.5,r.target("bed")>.5,r.target("main")>.5,o.state.photo,s.enabled,r.view,f.open].join();if(H!==R){R=H,u.classList.toggle("night",e.styles[2]>.52),u.classList.toggle("indoor",e.walk>.73),v.hidden=f.open||!(e.walk>.73&&r.view==="walk");const J=ut(vr("audio")),me=s.enabled?"关闭声音":"打开声音";J.setAttribute("aria-label",me),J.title=me,J.firstElementChild.innerHTML=po(s.enabled?"sound":"silent");for(let Ie of E)mo(Ie,+Ie.dataset.style===e.style);for(let Ie of w){const D=Ie.dataset.do,$e=r.target(D)>.5;mo(Ie,$e),D==="open"?(Ie.title=$e?"合上窗帘":"拉开窗帘",Ie.firstElementChild.innerHTML=po($e?"curtain":"drawn")):Ie.title=($e?"关闭":"打开")+Ie.textContent,Ie.setAttribute("aria-label",Ie.title)}ut(vr("photo")).classList.toggle("saved",o.state.photo)}if(e.plan>.957&&B(),ut("#planMarks").hidden=e.plan<=.957,!v.hidden){const J=[e.x,e.z,e.yaw,e.bed,e.main].join();L!==J&&(O(),L=J)}const Z=e.elapsed<U&&!f.open&&e.build>1.9?1:0;A.style.opacity!==String(Z)&&(A.style.opacity=String(Z))}const G=matchMedia("(max-width:820px),(max-aspect-ratio:4/5)"),K=window.visualViewport;function te(){if(!f.open||!G.matches){e.editor=null;return}const H=K?.offsetTop||0,Z=K?.height||innerHeight,J=Math.max(0,innerHeight-H-Z);f.classList.toggle("compact",Z<600),f.style.setProperty("--covered",J+"px"),f.style.setProperty("--visible",Z+"px");const me=H+Math.max(18,parseFloat(getComputedStyle(f).getPropertyValue("--safe-top"))||0),Ie=f.getBoundingClientRect().top-24;e.editor={top:2*me/innerHeight,bottom:2*Math.max(me+16,Ie)/innerHeight}}new ResizeObserver(te).observe(f),window.addEventListener("resize",te),K?.addEventListener("resize",te),K?.addEventListener("scroll",te);function re(H){r.stopWalk(),r.action("wall",G.matches);const Z=H==="photo";if(ut("#dialogName").textContent=Z?"挂一张照片":"写一张纪念日纸条",ut("#pickPhoto").hidden=!Z,ut("#writeNote").hidden=Z,ut("#message").textContent=o.state.error,Z){const J=ut("#preview");J.getContext("2d").drawImage(o.photo,0,0,J.width,J.height),ut(vr("remove")).hidden=!o.state.photo,ut(vr("choose")).textContent=o.state.photo?"换一张照片":"选一张照片"}else g.value=o.state.note,ut("#count").textContent=g.value.length+" / 27";f.showModal(),te(),$(),Z||(g.focus({preventScroll:!0}),g.select())}function Ee(){f.close(),r.action(ut("#pickPhoto").hidden?"notePosted":"memory"),o.state.error&&c(o.state.error),$()}d.addEventListener("change",async()=>{const H=d.files[0];if(H){ut("#message").textContent="正在整理照片…";try{await o.installImage(H),Ee()}catch{ut("#message").textContent="照片没有打开，请换一张常用格式的图片。"}finally{d.value=""}}}),g.oninput=()=>{ut("#count").textContent=g.value.length+" / 27",o.draft(g.value)},f.addEventListener("close",()=>{e.editor=null,o.draft(o.state.note),$()}),f.addEventListener("click",H=>{const Z=f.getBoundingClientRect();H.target===f&&(H.clientX<Z.left||H.clientX>Z.right||H.clientY<Z.top||H.clientY>Z.bottom)&&f.close()}),u.addEventListener("click",async H=>{const Z=H.target.closest("button[data-do]");if(!Z)return;const J=Z.dataset.do;if(J==="audio"){await s.toggle(),$();return}if(J==="save"){await a();return}if(J==="photo"||J==="note"){re(J);return}if(J==="choose"){d.click();return}if(J==="remove"){await o.installImage(null),Ee();return}if(J==="close"){f.close();return}if(J==="post"){if(!g.value.trim()){ut("#message").textContent="先写下想记住的话吧。",g.focus();return}await o.installNote(g.value),Ee();return}r.action(J,Z.dataset.style),$()});const Ue=new Map;let He=null;const Fe=()=>{const[H,Z]=Array.from(Ue.values());return Math.hypot(H.x-Z.x,H.y-Z.y)};t.onpointerdown=H=>{t.setPointerCapture(H.pointerId),Ue.set(H.pointerId,{x:H.clientX,y:H.clientY}),He=Ue.size===1?{x:H.clientX,y:H.clientY,at:e.elapsed}:null,U=0},t.onpointermove=H=>{const Z=Ue.get(H.pointerId);if(!Z)return;const J=Ue.size===2?Fe():0;if(Ue.set(H.pointerId,{x:H.clientX,y:H.clientY}),Ue.size>1)J>1&&r.zoom(Fe()/J);else{const me=H.pointerType==="touch"?1.28:1;r.drag((H.clientX-Z.x)*me,(H.clientY-Z.y)*me)}};const q=H=>Ue.delete(H.pointerId);t.onpointercancel=t.onlostpointercapture=q,t.onpointerup=H=>{if(q(H),He&&e.walk>.969&&Math.hypot(H.clientX-He.x,H.clientY-He.y)<5&&e.elapsed-He.at<.42){const Z=et(...i.memory);if(Z.distanceTo(n.position)<2.5){const J=Z.clone().project(n),me=(J.x+1)*innerWidth/2-H.clientX,Ie=(1-J.y)*innerHeight/2-H.clientY;J.z<1&&Math.abs(me)<innerHeight*.233&&Math.abs(Ie)<innerHeight*.31&&re(Ie<-.113*innerHeight?"note":"photo")}}He=null},t.onwheel=H=>{H.preventDefault(),r.zoom(Math.exp(-H.deltaY*.00114)),U=0};const ee=H=>{const Z=y.getBoundingClientRect(),J=H.clientX-Z.left-Z.width/2,me=H.clientY-Z.top-Z.height/2,Ie=Z.width*.321,D=Math.max(Ie,Math.hypot(J,me));r.stick[0]=J/D,r.stick[1]=me/D,_.style.transform="translate("+J*Ie/D+"px,"+me*Ie/D+"px)"};return y.onpointerdown=H=>{y.setPointerCapture(H.pointerId),U=0,ee(H)},y.onpointermove=H=>{y.hasPointerCapture(H.pointerId)&&ee(H)},y.onpointercancel=y.onlostpointercapture=y.onpointerup=()=>{_.style.transform="",r.stick.fill(0)},addEventListener("keydown",H=>{f.open||H.altKey||H.ctrlKey||H.metaKey||(kg.includes(H.code)?(H.preventDefault(),r.keys.add(H.code),U=0):H.repeat||(H.code==="KeyP"&&a(),H.code==="Escape"&&r.action("home")))}),addEventListener("keyup",H=>r.keys.delete(H.code)),addEventListener("blur",()=>r.stopWalk()),$(),{sync:$,showEditor:re}}function Vg(i,e){const t=Il(i,Ol),n=i.matrixWorld,{position:r,normal:s}=t.attributes,o=new Uint8Array(4*r.count),a=new Uint8Array(4*r.count),c=et(),l=et(),h=new Map;for(let u=0;u<r.count;u++){c.fromBufferAttribute(r,u).applyMatrix4(n),l.fromBufferAttribute(s,u).transformDirection(n);let f=Math.round(c.x*5)+128*(Math.round(c.z*5)+128*Math.round(c.y*5)),d=h.get(f);if(!d){let p=1/0;for(let y=0;y<e.length;y++){const[_,x,E]=e[y],w=(_-c.x)**2+(x-c.y)**2+(E-c.z)**2;w<p&&(d=e[y][3],p=w)}h.set(f,d)}const g=d[l.x>=0?0:1],v=d[l.y>=0?2:3],m=d[l.z>=0?4:5];for(let p=0;p<7;p++){const y=Math.sqrt((g[p]*l.x)**2+(v[p]*l.y)**2+(m[p]*l.z)**2);p<4?o[u*4+p]=y:a[u*4+p-4]=p===4?Math.max(y,214):y}}return t.setAttribute("rad",new jt(o,4,!0)),t.setAttribute("vis",new jt(a,4,!0)),t}function $c(i,e,t,n,r,s){const o=je(i,e,t,n);sn(o,"rice",0,0,0,r,s,r,38);for(let a=-9;a<=9;a++){const c=a*.101;wt(o,"weft",0,s*c,0,Math.sqrt(1-c*c)*r,.0037,48)}for(let a of[-1,1])Ve(o,"wood",0,s*.964*a,0,r*.27,.036,r*.27,26)}async function Gg(i,e,t,n,r){const s=JSON.parse(new TextDecoder().decode(await r.bytes("./light/probes.json"))),o=[];function a(y,_,x,E){const w=new nn;return w.position.set(_,x,E),w.userData.style=y,o.push(w),w}const c=e.holes.阳台推拉门;for(let y of[c,e.holes.卧室窗]){const _=y.width_m,[x,E]=y.center_m,w=a(1,x,e.h-.237,E+.165);w.userData.shutter=!0;for(let M=0;M<13;M++){const R=-.032*M;k(w,"bamboo",0,R,0,_+.157,.029,.013,.004)}Je(w,"wood",[-_/2-.096,-.418,0],[_/2+.096,-.418,0],.019);for(let M of[-.36,0,.36])k(w,"groove",_*M,-.205,.012,.012,.425,.008);const A=a(2,x,e.h-.27,E+.399);A.userData.shutter=!0;const C=M=>[(M-.5)*(_+.112),-.18*de(Se*M)-.121*Math.abs(de(2*Se*M)),.027*de(M*4.15)],S=y===c?19:13;Dt(A,"wire",Array.from({length:S},(M,R)=>C(R/(S-1))),.0044,S*3,!1,4);for(let M=0;M<S;M++){const[R,L,U]=C(M/(S-1)),O=.069+.032*de(M*3.74);Je(A,"brass",[R,L,U],[R,L-O,U],.005,.007,5),sn(A,"bulb",R,L-O-.021,U,.024,.034,.024,10)}}const l=e.rooms.living.x+1.73,h=a(1,l,2.103,2.246);$c(h,0,0,0,.271,.224);const u=a(1,e.w-3.849,1.472,e.d-.632);$c(u,0,0,0,.34,.361);const f=a(1,.169,.773,e.rooms.bedroom.d/2);f.userData.side=!0;for(let y=-12;y<=12;y++)k(f,"bamboo",0,.947,y*.129,.019,1.808,.022);const d=[];for(let y of o){const _=new bt(Vg(y,s),n);_.position.copy(y.position),_.userData={...y.userData,base:y.position.y,noShadow:!0},i.add(_),d.push(_)}const g=Vn(311),v=[];for(let y=0;y<380;y++)v.push(g()*25-7,g()*13-5,-2.6-g()*10);const m=new Tt;m.setAttribute("position",new it(v,3));const p=new Mh(m,new Nt({uniforms:{time:{value:0},fade:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;void main(){
      vec3 p=position;
      p.y=mod(p.y-time*.413,13.)-5.;p.x+=.248*sin(time*.757+position.z);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_PointSize=clamp(24./-eye.z,1.,5.);gl_Position=projectionMatrix*eye;
    }`,fragmentShader:`uniform float fade;void main(){
       gl_FragColor=vec4(.98,.99,1.,fade*.712*(1.-smoothstep(.16,.5,length(gl_PointCoord-.5))));
    }`}));return i.add(p),y=>{const _=qe(1.179,1.726,y.build)*(1-y.plan);for(let x of d){const E=y.styles[x.userData.style],w=x.userData.shutter?dn(0,y):x.userData.side?dn(2,y):1,A=_*w*qe(.04,.938,E);x.position.y=x.userData.base*w,x.visible=A>.002,x.userData.shutter||x.userData.side?x.scale.set(1,A,1):x.scale.setScalar(A)}p.visible=y.walk>.84&&y.styles[2]>.021,p.material.uniforms.time.value=y.elapsed,p.material.uniforms.fade.value=y.styles[2]}}function Wg(i,e,t,n){const r=new nn;e.add(r);const s=new en,o=new Zn,a=new pt,c=new pt,l=new Sa,h=new ct,u=et(),f=et(),d=et(),g=[];function v(R,L,U,O,W=648){const B=new Bn(W,Math.round(W*.63),{depthBuffer:!0,minFilter:Yt,magFilter:Yt}),$=new ct,G={...n,reflection:{value:B.texture},surfaceMatrix:{value:$},amount:{value:1},typeGlass:{value:O}},K=new Nt({uniforms:G,transparent:!0,depthWrite:!1,side:Fn,vertexShader:`
        varying vec3 W,n;
        varying vec4 q;
        varying vec2 st;
        uniform mat4 surfaceMatrix;
        void main(){
          W=(modelMatrix*vec4(position,1.)).xyz;
          q=surfaceMatrix*vec4(W,1.);
          st=uv;n=normalize(mat3(modelMatrix)*normal);
          gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
        }
      `,fragmentShader:`
        uniform sampler2D reflection;
        uniform float amount,typeGlass,ambientLamp;
        uniform vec3 styles;
        varying vec3 W,n;
        varying vec4 q;
        varying vec2 st;
        void main(){
          vec3 V=normalize(cameraPosition-W);
          vec2 coord=q.xy/max(q.w,.0001)*.5+.5;
          vec3 reflected=texture2D(reflection,clamp(coord,.001,.999)).rgb;
          float f=pow(1.-max(0.,dot(V,n)),3.);
          vec2 edge=min(st,1.-st);
          float border=1.-smoothstep(.0,.011,min(edge.x,edge.y));
          float strip=smoothstep(.83,.98,sin((st.x+st.y*.19+V.x*.56)*5.4));
          vec3 tint=vec3(.775,.842,.839);
          float strength=.084+.084*styles.z+.143*f;
          vec3 c=reflected*tint+vec3(.045,.054,.061)*(1.-styles.z*.782);
          if(typeGlass>1.5){
            c=reflected*vec3(.844,.861,.829)+.04;
            strength=.976;
          }else if(typeGlass>.5){
            c+=vec3(.114,.221,.184)+strip*.084;
            strength=.239+f*.137+.18*border;
          }else{
            c+=vec3(.071,.084,.097)*strip;
            strength+=.018*strip+border*.103;
          }
          gl_FragColor=vec4(c,amount*strength);
          #include <colorspace_fragment>
        }`}),te={point:et(...R),normal:et(...L),wall:U,target:B,reflect:$,mat:K,kind:O,panes:[]};return g.push(te),(re,Ee,Ue,He,Fe=0)=>{const q=new bt(re,K);q.position.set(Ee,Ue,He),q.rotation.y=Fe,q.renderOrder=3,q.updateMatrixWorld(),te.panes.push(q),r.add(q)}}const m=v([0,0,.069],[0,0,1],0,0),p=t.holes.卧室窗,y=t.holes.阳台推拉门;m(new Kt(p.width_m-.047,p.height_m-.072),p.center_m[0],p.sill_m+p.height_m/2,.003);const _=y.width_m/3;for(let R of[-1,1]){const L=R<0?.087:0;m(new Kt(_+L-.041,y.height_m-.151),y.center_m[0]+_*R+L*.5,y.height_m/2,R<0?.005:.057)}const x=v([t.w-.018,0,0],[-1,0,0],3,0),E=t.holes.客厅窗;x(new Kt(E.width_m-.064,E.height_m-.06),t.w-.011,E.sill_m+E.height_m*.5,E.center_m[1],-Se/2);const[w,A,C]=t.screen;return v(t.mirror,[0,0,1],-1,2,600)(new wa(.386,52),...t.mirror),v([w+.009,0,0],[1,0,0],-1,1,368)(new Kt(C-.018,2.033),w,1.025,A+C/2,Se/2),(R,L)=>{r.visible=!1;const U=qe(1.271,1.87,R.build)*(1-R.plan)*n.reflections.value;if(U<.012)return;l.setFromProjectionMatrix(h.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));const O=i.getRenderTarget();for(const W of g){const{point:B,normal:$,target:G,mat:K,panes:te,kind:re,wall:Ee}=W,Ue=$.dot(f.subVectors(L.position,B)),He=Ee<0?1:dn(Ee,R),Fe=R.walk<.78||R.x<t.rooms.bath.w+1.44&&R.z>t.rooms.bath.z-.47,q=Ue>.035&&He>.922&&(re===0||Fe)&&te.some(H=>l.intersectsObject(H));for(let H of te)H.visible=q,re===1&&(H.scale.y=1,H.position.y=1.025);if(!q)continue;K.uniforms.amount.value=U*He,s.position.copy(L.position).addScaledVector($,-2*Ue),s.up.copy(d.set(0,1,0).applyQuaternion(L.quaternion).reflect($)),L.getWorldDirection(u),s.lookAt(u.reflect($).add(s.position)),s.updateMatrixWorld(),s.projectionMatrix.copy(L.projectionMatrix),W.reflect.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),o.setFromNormalAndCoplanarPoint($,B).applyMatrix4(s.matrixWorldInverse),a.set(o.normal.x,o.normal.y,o.normal.z,o.constant),c.set(Math.sign(a.x),Math.sign(a.y),1,1).applyMatrix4(L.projectionMatrixInverse),a.multiplyScalar(2/a.dot(c));const ee=s.projectionMatrix.elements;ee[2]=a.x,ee[6]=a.y,ee[10]=a.z+1,ee[14]=a.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),i.setRenderTarget(G),i.render(e,s)}i.setRenderTarget(O),r.visible=!0}}const $n=i=>document.querySelector(i),At=$n("#trial").loading;delete $n("#trial").loading;const go=$n("#toast");let Qc;function ds(i){go.textContent=i,go.classList.add("visible"),clearTimeout(Qc),Qc=setTimeout(()=>go.classList.remove("visible"),2420)}async function Xg(){await At.check("webgl2"),At.step(6,"正在读户型图"),await At.paint();const i=$n("#room"),e=new wm({canvas:i,antialias:!0,alpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});e.debug.onShaderError=(K,te,re,Ee)=>{const Ue=K.getProgramInfoLog(te)+" "+K.getShaderInfoLog(re)+" "+K.getShaderInfoLog(Ee);throw Error("当前设备无法绘制这组材质。"+Ue)};const t=JSON.parse($n("#takeoff").textContent),n=new Pm(t),r=new fh;r.background=new nt("#f2e8d8");const s=new en,o=la(n),a=$n("#ui");o.overlaySpace=a.hidden?0:1;let c=1.16;const l=Og(ds),h=zg(n,o,l);function u(K=innerWidth,te=innerHeight,re=Math.min(devicePixelRatio,2.25,Math.sqrt(268e4/(K*te)))){e.setPixelRatio(re),e.setSize(K,te,!1),s.aspect=K/te;const Ee=$n("nav").getBoundingClientRect().bottom+13,Ue=$n("#toolbar").getBoundingClientRect().top-13;o.paperWindow={height:(Ue-Ee)/innerHeight,middle:(Ue+Ee)*.5/innerHeight}}u(),window.addEventListener("resize",()=>{u()});const f=await new kh().loadAsync(t.image).catch(()=>{throw Error("户型图未能载入，请检查网络。")});f.colorSpace=Vt,f.anisotropy=8;const[d,g]=t.image_size_px.map(K=>K/t.pixels_per_m),v=new bt(new Kt(d,g),new Xi({map:f,transparent:!0}));v.rotation.x=-Math.PI/2,v.position.set(d/2-t.image_origin_px[0]/t.pixels_per_m,-.003,g/2-t.image_origin_px[1]/t.pixels_per_m),v.userData.noShadow=!0,r.add(v),At.step(20,"量好墙和门窗了"),await At.paint(),Om(n),At.step(35,"正在安放家具"),await At.paint(),xg(n);const{common:m,u:p}=Nm(n),y=[];for(const[K,te]of n.layers.entries()){const re=new bt(Il(te,Ol),m);re.position.copy(te.position),re.quaternion.copy(te.quaternion),re.name=te.name,te.name==="照片与纪念日"&&(re.updateMatrixWorld(),n.board=re.geometry.boundingBox.clone().applyMatrix4(re.matrixWorld)),re.userData={...te.userData,origin:te.position.clone()};const Ee=re.geometry.boundingBox.getCenter(et()).applyQuaternion(re.quaternion);Ee.y=0,re.userData.pivot=Ee,y.push(re),r.add(re),K%5===0&&(At.step(40+K/n.layers.length*24,"正在布置房间",K+1+" / "+n.layers.length),await At.paint(),At.signal.throwIfAborted())}n.layers.length=0,Object.assign(p,await Sg(y,t,At)),Object.assign(p,bg(e,r,n,Math.min(e.capabilities.maxTextureSize,3072))),p.leavesMap={value:Eg()};const _=Ug(p,"apricot-window-1");await _.restore();const x=wg(r,n,p),E=await Rg(r,n,p,At),w=Pg(r,n,p),A=Cg(r,n),C=Tg(r,n,p),S=Ig(r,n,p),M=Wg(e,r,n,p),R=await Gg(r,n,p,m,At);At.step(89,"让阳光照进来"),await At.paint(),new Ia;function L(){if(Mg(n,o,s),v.material.opacity=Math.max(o.plan,1-qe(.632,.997,o.build)),v.visible=v.material.opacity>1e-4,p.styles.value.fromArray(o.styles),p.opened.value=o.open,p.bed.value=o.bed,p.ambientLamp.value=o.main*at(.4,1,o.styles[2]),p.exposure.value=c,p.arrival.value=qe(.947,1.617,o.build),p.inside.value=o.walk,x.form.value=qe(.31,.89,o.build)*(1-o.plan),x.paperRatio.value=v.material.opacity,C(o),w(o),A(o,s),E(o),S(o),R(o),p.progress.value=o.build,p.develop.value=qe(0,.447,Math.max(0,o.photoAge)),yg(n,o,y),o.build<.16)for(const K of y)K.visible=!1;if(o.walk>.7)for(const K of y)K.userData.kind==="roof"&&(K.visible=s.position.y<n.h-.025);if(o.plan>1e-4)for(const K of y)o.plan>=.9999?K.visible=!1:(K.scale.y*=1-o.plan,K.position.y*=1-o.plan);M(o,s),e.render(r,s),B.sync()}function U(){const K=s.position,te=Object.values(n.rooms).find(re=>o.x>=re.x&&o.z>=re.z&&o.x<=re.x+re.w&&o.z<=re.z+re.d);return{...e.info.render,renderWidth:i.width,renderHeight:i.height,dpr:e.getPixelRatio(),pose:{x:K.x,y:K.y,z:K.z,yaw:s.rotation.y,pitch:s.rotation.x},room:te?.name||"",footstepCount:o.steps,grounded:!0,drawCalls:e.info.render.calls,geometries:e.info.memory.geometries}}async function O({download:K=!0,copyPose:te=!1}={}){const re=o.overlaySpace,Ee=i.width,Ue=i.height,He=e.getPixelRatio();let Fe;try{if(o.overlaySpace=0,u(3840,2160,1),L(),Fe=await new Promise(q=>i.toBlob(q,"image/png")),!Fe)throw Error("当前设备未能保存照片");if(K){const q=document.createElement("a");q.download=t.name+" · "+["奶油法式","日系原木","暖灯冬夜"][o.style]+".png",q.href=URL.createObjectURL(Fe),q.click(),setTimeout(()=>URL.revokeObjectURL(q.href),3e4),ds("小屋照片已生成，只保存在本机")}}catch(q){ds("照片未能保存，请重试。"),console.error(q)}finally{o.overlaySpace=re,u(Ee/He,Ue/He,He),L()}return Fe?.size}function W(K){h.step(K),L()}const B=Hg({h:n,s:o,canvas:i,camera:s,play:h,audio:l,memory:_,save:O,display:ds});await e.compileAsync(r,s),At.step(98,"准备第一眼"),o.build=0,L(),At.signal.throwIfAborted(),await At.ready();let $=performance.now();function G(K){const te=Ut((K-$)/1e3,0,.08);$=K,W(te),requestAnimationFrame(G)}requestAnimationFrame(G)}Xg().catch(i=>{console.error(i),At.fail(i)});
