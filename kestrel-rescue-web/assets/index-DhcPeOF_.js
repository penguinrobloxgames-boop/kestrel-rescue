(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Lo="187",Ch=0,cl=1,Ph=2,Ps=1,Lh=2,Rs=3,Ti=0,Je=1,rn=2,Qi=0,Ls=1,Ga=2,hl=3,ul=4,Ih=5,Ki=100,Dh=101,Nh=102,Uh=103,Fh=104,Oh=200,zh=201,Bh=202,kh=203,bc=204,Ec=205,Gh=206,Hh=207,Vh=208,Wh=209,Xh=210,qh=211,Yh=212,$h=213,Zh=214,Ha=0,Va=1,Wa=2,ks=3,Xa=4,qa=5,Ya=6,$a=7,Tc=0,Kh=1,Jh=2,$n=0,Ac=1,Rc=2,Cc=3,Io=4,Pc=5,Lc=6,Ic=7,Dc=300,ss=301,Gs=302,jr=303,ta=304,ci=1e3,En=1001,Za=1002,He=1003,Qh=1004,Ks=1005,Le=1006,ea=1007,fn=1008,cn=1009,Nc=1010,Uc=1011,Hs=1012,Do=1013,Nn=1014,_n=1015,An=1016,No=1017,Uo=1018,rs=1020,Fc=35902,Oc=35899,zc=1021,Bc=1022,an=1023,hi=1026,ai=1027,Xr=1028,Fo=1029,Ai=1030,Oo=1031,zo=1033,Rr=33776,Cr=33777,Pr=33778,Lr=33779,Ka=35840,Ja=35841,Qa=35842,ja=35843,to=36196,eo=37492,no=37496,io=37488,so=37489,Nr=37490,ro=37491,ao=37808,oo=37809,lo=37810,co=37811,ho=37812,uo=37813,fo=37814,po=37815,mo=37816,go=37817,xo=37818,vo=37819,_o=37820,Mo=37821,yo=36492,So=36494,wo=36495,bo=36283,Eo=36284,Ur=36285,To=36286,jh=3200,Ao=0,tu=1,ri="",De="srgb",Fr="srgb-linear",Or="linear",me="srgb",na=7680,eu=519,nu=512,iu=513,su=514,kc=515,ru=516,au=517,Gc=518,Hc=519,Vc=35044,Ro=35048,dl="300 es",Tn=2e3,Vs=2001;function ou(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lu(){const s=zr("canvas");return s.style.display="block",s}const fl={};function Br(...s){const t="THREE."+s.shift();console.log(t,...s)}function Wc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Wc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ce(...s){s=Wc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ji(...s){const t=s.join(" ");t in fl||(fl[t]=!0,zt(...s))}function cu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const hu={[Ha]:Ha,[Wa]:Ya,[Xa]:Xa,[ks]:qa,[Va]:Va,[Ya]:Wa,[$a]:$a,[qa]:ks};class Ci{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pl=1234567;const Is=Math.PI/180,as=180/Math.PI;function ui(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[s&255]+$e[s>>8&255]+$e[s>>16&255]+$e[s>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Yt(s,t,e){return Math.max(t,Math.min(e,s))}function Bo(s,t){return(s%t+t)%t}function uu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function du(s,t,e){return s!==t?(e-s)/(t-s):0}function Ds(s,t,e){return(1-e)*s+e*t}function fu(s,t,e,n){return Ds(s,t,1-Math.exp(-e*n))}function pu(s,t=1){return t-Math.abs(Bo(s,t*2)-t)}function mu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function gu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function xu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function vu(s,t){return s+Math.random()*(t-s)}function _u(s){return s*(.5-Math.random())}function Mu(s){s!==void 0&&(pl=s);let t=pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yu(s){return s*Is}function Su(s){return s*as}function wu(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function bu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Eu(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*u,o*c);break;case"YXY":s.set(l*u,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*u,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ko(s,t){if(t.constructor===Float32Array)return s;const e=qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Go(s,t){if(t.constructor===Float32Array)return s;const e=qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const be={DEG2RAD:Is,RAD2DEG:as,generateUUID:ui,clamp:Yt,euclideanModulo:Bo,mapLinear:uu,inverseLerp:du,lerp:Ds,damp:fu,pingpong:pu,smoothstep:mu,smootherstep:gu,randInt:xu,randFloat:vu,randFloatSpread:_u,seededRandom:Mu,degToRad:yu,radToDeg:Su,isPowerOfTwo:wu,ceilPowerOfTwo:bu,floorPowerOfTwo:Xc,setQuaternionFromProperEuler:Eu,normalize:Go,denormalize:ko},Ko=class Ko{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ko.prototype.isVector2=!0;let yt=Ko;class on{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*x;m<0&&(f=-f,u=-u,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+x*o;const _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),u=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Jo=class Jo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jo.prototype.isVector3=!0;let R=Jo;const ia=new R,ml=new on,Qo=class Qo{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],x=i[0],m=i[3],g=i[6],_=i[1],S=i[4],M=i[7],T=i[2],w=i[5],v=i[8];return r[0]=a*x+o*_+l*T,r[3]=a*m+o*S+l*w,r[6]=a*g+o*M+l*v,r[1]=c*x+h*_+d*T,r[4]=c*m+h*S+d*w,r[7]=c*g+h*M+d*v,r[2]=f*x+u*_+p*T,r[5]=f*m+u*S+p*w,r[8]=f*g+u*M+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,p=e*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sa.makeScale(t,e)),this}rotate(t){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qo.prototype.isMatrix3=!0;let Gt=Qo;const sa=new Gt,gl=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tu(){const s={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?Or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fr]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:gl,fromXYZ:xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:me,toXYZ:gl,fromXYZ:xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),s}const ee=Tu();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Li;class Au{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=zr("canvas")),Li.width=t.width,Li.height=t.height;const i=Li.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ru=0;class Ho{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ra(i[a].image)):r.push(ra(i[a]))}else r=ra(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ra(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Au.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}let Cu=0;const aa=new R;class Qe extends Ci{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=En,i=En,r=Le,a=fn,o=an,l=cn,c=Qe.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=ui(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ci:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ci:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Dc;Qe.DEFAULT_ANISOTROPY=1;const jo=class jo{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(u+1)/2,T=(g+1)/2,w=(h+f)/4,v=(d+x)/4,y=(p+m)/4;return S>M&&S>T?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=v/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=w/i,r=y/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=y/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jo.prototype.isVector4=!0;let oe=jo;class Pu extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ho(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Pu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qc extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lu extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Wr=class Wr{constructor(t,e,n,i,r,a,o,l,c,h,d,f,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,f,u,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,d,f,u,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),a=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,u=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f+x*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f-x*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,u=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-x*d}else if(t.order==="XZY"){const f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Iu,t,Du)}lookAt(t,e,n){const i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Qn.crossVectors(n,hn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Qn.crossVectors(n,hn)),Qn.normalize(),Js.crossVectors(hn,Qn),i[0]=Qn.x,i[4]=Js.x,i[8]=hn.x,i[1]=Qn.y,i[5]=Js.y,i[9]=hn.y,i[2]=Qn.z,i[6]=Js.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],S=n[7],M=n[11],T=n[15],w=i[0],v=i[4],y=i[8],C=i[12],A=i[1],I=i[5],P=i[9],U=i[13],D=i[2],z=i[6],B=i[10],k=i[14],et=i[3],W=i[7],q=i[11],$=i[15];return r[0]=a*w+o*A+l*D+c*et,r[4]=a*v+o*I+l*z+c*W,r[8]=a*y+o*P+l*B+c*q,r[12]=a*C+o*U+l*k+c*$,r[1]=h*w+d*A+f*D+u*et,r[5]=h*v+d*I+f*z+u*W,r[9]=h*y+d*P+f*B+u*q,r[13]=h*C+d*U+f*k+u*$,r[2]=p*w+x*A+m*D+g*et,r[6]=p*v+x*I+m*z+g*W,r[10]=p*y+x*P+m*B+g*q,r[14]=p*C+x*U+m*k+g*$,r[3]=_*w+S*A+M*D+T*et,r[7]=_*v+S*I+M*z+T*W,r[11]=_*y+S*P+M*B+T*q,r[15]=_*C+S*U+M*k+T*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*u-c*f,S=o*u-c*d,M=o*f-l*d,T=a*u-c*h,w=a*f-l*h,v=a*d-o*h;return e*(x*_-m*S+g*M)-n*(p*_-m*T+g*w)+i*(p*S-x*T+g*v)-r*(p*M-x*w+m*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-n*a,S=e*l-i*a,M=e*c-r*a,T=n*l-i*o,w=n*c-r*o,v=i*c-r*l,y=h*x-d*p,C=h*m-f*p,A=h*g-u*p,I=d*m-f*x,P=d*g-u*x,U=f*g-u*m,D=_*U-S*P+M*I+T*A-w*C+v*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/D;return t[0]=(o*U-l*P+c*I)*z,t[1]=(i*P-n*U-r*I)*z,t[2]=(x*v-m*w+g*T)*z,t[3]=(f*w-d*v-u*T)*z,t[4]=(l*A-a*U-c*C)*z,t[5]=(e*U-i*A+r*C)*z,t[6]=(m*M-p*v-g*S)*z,t[7]=(h*v-f*M+u*S)*z,t[8]=(a*P-o*A+c*y)*z,t[9]=(n*A-e*P-r*y)*z,t[10]=(p*w-x*M+g*_)*z,t[11]=(d*M-h*w-u*_)*z,t[12]=(o*C-a*I-l*y)*z,t[13]=(e*I-n*C+i*y)*z,t[14]=(x*S-p*T-m*_)*z,t[15]=(h*T-d*S+f*_)*z,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,p=r*d,x=a*h,m=a*d,g=o*d,_=l*c,S=l*h,M=l*d,T=n.x,w=n.y,v=n.z;return i[0]=(1-(x+g))*T,i[1]=(u+M)*T,i[2]=(p-S)*T,i[3]=0,i[4]=(u-M)*w,i[5]=(1-(f+g))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(p+S)*v,i[9]=(m-_)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ii.set(i[0],i[1],i[2]).length();const o=Ii.set(i[4],i[5],i[6]).length(),l=Ii.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Sn.copy(this);const c=1/a,h=1/o,d=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Tn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i);let p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Tn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Tn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i);let p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Tn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Wr.prototype.isMatrix4=!0;let Zt=Wr;const Ii=new R,Sn=new Zt,Iu=new R(0,0,0),Du=new R(1,1,1),Qn=new R,Js=new R,hn=new R,vl=new Zt,_l=new on;class Mn{constructor(t=0,e=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Yc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nu=0;const Ml=new R,Di=new on,On=new Zt,Qs=new R,ps=new R,Uu=new R,Fu=new on,yl=new R(1,0,0),Sl=new R(0,1,0),wl=new R(0,0,1),bl={type:"added"},Ou={type:"removed"},Ni={type:"childadded",child:null},oa={type:"childremoved",child:null};class Ne extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new R,e=new Mn,n=new on,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Gt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(yl,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return Ml.copy(t).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yl,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ps,Qs,this.up):On.lookAt(Qs,ps,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(On),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ou),oa.child=t,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bl),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Fu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ne.DEFAULT_UP=new R(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qt extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zu={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},js={h:0,s:0,l:0};function ca(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Bo(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ca(a,r,t+1/3),this.g=ca(a,r,t),this.b=ca(a,r,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const n=$c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ee.workingToColorSpace(Ze.copy(this),t),Math.round(Yt(Ze.r*255,0,255))*65536+Math.round(Yt(Ze.g*255,0,255))*256+Math.round(Yt(Ze.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ze.copy(this),e);const n=Ze.r,i=Ze.g,r=Ze.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=De){ee.workingToColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,i=Ze.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(js);const n=Ds(jn.h,js.h,e),i=Ds(jn.s,js.s,e),r=Ds(jn.l,js.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Nt;Nt.NAMES=$c;class Vo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new Vo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zc extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const wn=new R,zn=new R,ha=new R,Bn=new R,Ui=new R,Fi=new R,El=new R,ua=new R,da=new R,fa=new R,pa=new oe,ma=new oe,ga=new oe;class xn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){wn.subVectors(i,e),zn.subVectors(n,e),ha.subVectors(t,e);const a=wn.dot(wn),o=wn.dot(zn),l=wn.dot(ha),c=zn.dot(zn),h=zn.dot(ha),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(t,e),ma.fromBufferAttribute(t,n),ga.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(pa,r.x),a.addScaledVector(ma,r.y),a.addScaledVector(ga,r.z),a}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),zn.subVectors(t,e),wn.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),wn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ui.subVectors(i,n),Fi.subVectors(r,n),ua.subVectors(t,n);const l=Ui.dot(ua),c=Fi.dot(ua);if(l<=0&&c<=0)return e.copy(n);da.subVectors(t,i);const h=Ui.dot(da),d=Fi.dot(da);if(h>=0&&d<=h)return e.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ui,a);fa.subVectors(t,r);const u=Ui.dot(fa),p=Fi.dot(fa);if(p>=0&&u<=p)return e.copy(r);const x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Fi,o);const m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return El.subVectors(r,i),o=(d-h)/(d-h+(u-p)),e.copy(i).addScaledVector(El,o);const g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Ui,a).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class di{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),er.subVectors(this.max,ms),Oi.subVectors(t.a,ms),zi.subVectors(t.b,ms),Bi.subVectors(t.c,ms),ti.subVectors(zi,Oi),ei.subVectors(Bi,zi),gi.subVectors(Oi,Bi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-gi.z,gi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,gi.z,0,-gi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-gi.y,gi.x,0];return!xa(e,Oi,zi,Bi,er)||(e=[1,0,0,0,1,0,0,0,1],!xa(e,Oi,zi,Bi,er))?!1:(nr.crossVectors(ti,ei),e=[nr.x,nr.y,nr.z],xa(e,Oi,zi,Bi,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const kn=[new R,new R,new R,new R,new R,new R,new R,new R],bn=new R,tr=new di,Oi=new R,zi=new R,Bi=new R,ti=new R,ei=new R,gi=new R,ms=new R,er=new R,nr=new R,xi=new R;function xa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){xi.fromArray(s,r);const o=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Pe=new R,ir=new yt;let Bu=0;class Ue extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?qr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ko(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Go(t,this.array)}}class Kc extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jc extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}const ku=new di,gs=new R,va=new R;class hs{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ku.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(gs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(va)),this.expandByPoint(gs.copy(t.center).sub(va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Gu=0;const pn=new Zt,_a=new Ne,ki=new R,un=new di,xs=new di,ke=new R;class Ee extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?Jc:Kc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return _a.lookAt(t),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(un.min,xs.min),un.expandByPoint(ke),ke.addVectors(un.max,xs.max),un.expandByPoint(ke)):(un.expandByPoint(xs.min),un.expandByPoint(xs.max))}un.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(t,c),ke.add(ki)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new R,l[C]=new R;const h=new R,d=new R,f=new R,u=new yt,p=new yt,x=new yt,m=new R,g=new R;function _(C,A,I){c[C]=c[A]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),d.sub(h),f.sub(h),p.sub(u),x.sub(u);const P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(P),o[C].add(m),o[A].add(m),o[I].add(m),l[C].add(g),l[A].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,A=S.length;C<A;++C){const I=S[C],P=I.start,U=I.count;for(let D=P,z=P+U;D<z;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new R,T=new R,w=new R,v=new R;function y(C){w.fromBufferAttribute(i,C),v.copy(w);const A=o[C];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),T.crossVectors(v,A);const P=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,A=n.count;C<A;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let f=0,u=t.count;f<u;f+=3){const p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new Ue(f,h,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Tl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Tl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Tl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ui()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const en=new R;class kr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?qr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new kr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ko(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Go(t,this.data.array)}}const Ma=new R,Vu=new R,Wu=new Gt;class si{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ma.subVectors(n,e).cross(Vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Ma),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wu.getNormalMatrix(t),i=this.coplanarPoint(Ma).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Xu=0;class Pi extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Ls,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ec,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Qc extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gi;const vs=new R,Hi=new R,Vi=new R,Wi=new yt,_s=new yt,jc=new Zt,sr=new R,Ms=new R,rr=new R,Al=new yt,ya=new yt,Rl=new yt;class qu extends Ne{constructor(t=new Qc){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hu(e,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new kr(n,3,0,!1)),Gi.setAttribute("uv",new kr(n,2,3,!1))}this.geometry=Gi,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),jc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Vi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;ar(sr.set(-.5,-.5,0),Vi,a,Hi,i,r),ar(Ms.set(.5,-.5,0),Vi,a,Hi,i,r),ar(rr.set(.5,.5,0),Vi,a,Hi,i,r),Al.set(0,0),ya.set(1,0),Rl.set(1,1);let o=t.ray.intersectTriangle(sr,Ms,rr,!1,vs);if(o===null&&(ar(Ms.set(-.5,.5,0),Vi,a,Hi,i,r),ya.set(0,1),o=t.ray.intersectTriangle(sr,rr,Ms,!1,vs),o===null))return;const l=t.ray.origin.distanceTo(vs);l<t.near||l>t.far||e.push({distance:l,point:vs.clone(),uv:xn.getInterpolation(vs,sr,Ms,rr,Al,ya,Rl,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function ar(s,t,e,n,i,r){Wi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(_s.x=r*Wi.x-i*Wi.y,_s.y=i*Wi.x+r*Wi.y):_s.copy(Wi),s.copy(t),s.x+=_s.x,s.y+=_s.y,s.applyMatrix4(jc)}const Gn=new R,Sa=new R,or=new R,lr=new R;class Yu{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Sa.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),lr.copy(this.origin).sub(Sa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(or),o=lr.dot(this.direction),l=-lr.dot(or),c=lr.lengthSq(),h=Math.abs(1-a*a);let d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=r*h,d>=0)if(f>=-p)if(f<=p){const x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Sa).addScaledVector(or,f),u}intersectSphere(t,e){if(t.radius<0)return null;Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,S=n.z-a.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(h);let v,y,C,A,I,P,U,D,z,B,k,et;if(M>=T&&M>=w?(C=l,P=d,z=p,et=g,l>=0?(v=c,y=h,A=f,I=u,U=x,D=m,B=_,k=S):(v=h,y=c,A=u,I=f,U=m,D=x,B=S,k=_)):T>=w?(C=c,P=f,z=x,et=_,c>=0?(v=h,y=l,A=u,I=d,U=m,D=p,B=S,k=g):(v=l,y=h,A=d,I=u,U=p,D=m,B=g,k=S)):(C=h,P=u,z=m,et=S,h>=0?(v=l,y=c,A=d,I=f,U=p,D=x,B=g,k=_):(v=c,y=l,A=f,I=d,U=x,D=p,B=_,k=g)),C===0)return null;const W=v/C,q=y/C,$=1/C,ht=A-W*P,St=I-q*P,Y=U-W*z,ut=D-q*z,vt=B-W*et,bt=k-q*et,gt=vt*ut-bt*Y,Ot=ht*bt-St*vt,_e=Y*St-ut*ht;if(i){if(gt<0||Ot<0||_e<0)return null}else if((gt<0||Ot<0||_e<0)&&(gt>0||Ot>0||_e>0))return null;const Dt=gt+Ot+_e;if(Dt===0)return null;const Qt=$*(gt*P+Ot*z+_e*et);return(Dt>0?Qt<0:Qt>0)?null:this.at(Qt/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class es extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cl=new Zt,vi=new Yu,cr=new hs,Pl=new R,hr=new R,ur=new R,dr=new R,wa=new R,fr=new R,Ll=new R,pr=new R;class xt extends Ne{constructor(t=new Ee,e=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(wa.fromBufferAttribute(d,t),a?fr.addScaledVector(wa,h):fr.addScaledVector(wa.sub(e),h))}e.add(fr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(cr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(cr,Pl)===null||vi.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Cl.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,T=S;M<T;M+=3){const w=o.getX(M),v=o.getX(M+1),y=o.getX(M+2);i=mr(this,g,t,n,c,h,d,w,v,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){const _=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);i=mr(this,a,t,n,c,h,d,_,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,T=S;M<T;M+=3){const w=M,v=M+1,y=M+2;i=mr(this,g,t,n,c,h,d,w,v,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){const _=m,S=m+1,M=m+2;i=mr(this,a,t,n,c,h,d,_,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function $u(s,t,e,n,i,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ti,o),l===null)return null;pr.copy(o),pr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(pr);return c<e.near||c>e.far?null:{distance:c,point:pr.clone(),object:s}}function mr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,hr),s.getVertexPosition(l,ur),s.getVertexPosition(c,dr);const h=$u(s,t,e,n,hr,ur,dr,Ll);if(h){const d=new R;xn.getBarycoord(Ll,hr,ur,dr,d),i&&(h.uv=xn.getInterpolatedAttribute(i,o,l,c,d,new yt)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,d,new yt)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new R,materialIndex:0};xn.getNormal(hr,ur,dr,f.normal),h.face=f,h.barycoord=d}return h}class li extends Qe{constructor(t=null,e=1,n=1,i,r,a,o,l,c=He,h=He,d,f){super(null,a,o,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns extends Ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xi=new Zt,Il=new Zt,gr=[],Dl=new di,Zu=new Zt,ys=new xt,Ss=new hs;class bi extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),Dl.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(Dl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),Ss.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xi),Il.multiplyMatrices(n,Xi),ys.matrixWorld=Il,ys.raycast(t,gr);for(let a=0,o=gr.length;a<o;a++){const l=gr[a];l.instanceId=r,l.object=this,e.push(l)}gr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(i*this.count),i,this.count,Xr,_n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _i=new hs,Ku=new yt(.5,.5),xr=new R;class os{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,a=new si){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],S=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-a,u-h,g-p,T-_).normalize(),i[1].setComponents(c+a,u+h,g+p,T+_).normalize(),i[2].setComponents(c+o,u+d,g+x,T+S).normalize(),i[3].setComponents(c-o,u-d,g-x,T-S).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,u-f,g-m,T-M).normalize();else if(i[4].setComponents(c-l,u-f,g-m,T-M).normalize(),e===Tn)i[5].setComponents(c+l,u+f,g+m,T+M).normalize();else if(e===Vs)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){_i.center.set(0,0,0);const e=Ku.distanceTo(t.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(xr.x=i.normal.x>0?t.max.x:t.min.x,xr.y=i.normal.y>0?t.max.y:t.min.y,xr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Nl=new Zt;class Wo{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];Nl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new os),n[i].setFromProjectionMatrix(Nl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new os),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Wo().copy(this)}}class th extends Qe{constructor(t=[],e=ss,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xs extends Qe{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ls extends Qe{constructor(t,e,n=Nn,i,r,a,o=He,l=He,c,h=hi,d=1){if(h!==hi&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class eh extends ls{constructor(t,e=Nn,n=ss,i,r,a=He,o=He,l,c=hi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class nh extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class we extends Ee{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function p(x,m,g,_,S,M,T,w,v,y,C){const A=M/v,I=T/y,P=M/2,U=T/2,D=w/2,z=v+1,B=y+1;let k=0,et=0;const W=new R;for(let q=0;q<B;q++){const $=q*I-U;for(let ht=0;ht<z;ht++){const St=ht*A-P;W[x]=St*_,W[m]=$*S,W[g]=D,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(ht/v),d.push(1-q/y),k+=1}}for(let q=0;q<y;q++)for(let $=0;$<v;$++){const ht=f+$+z*q,St=f+$+z*(q+1),Y=f+($+1)+z*(q+1),ut=f+($+1)+z*q;l.push(ht,St,ut),l.push(St,Y,ut),et+=6}o.addGroup(u,et,C),u+=et,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class oi extends Ee{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new R,h=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class te extends Ee{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],u=[];let p=0;const x=[],m=n/2;let g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(u,2));function _(){const M=new R,T=new R;let w=0;const v=(e-t)/n;for(let y=0;y<=r;y++){const C=[],A=y/r,I=A*(e-t)+t;for(let P=0;P<=i;P++){const U=P/i,D=U*l+o,z=Math.sin(D),B=Math.cos(D);T.x=I*z,T.y=-A*n+m,T.z=I*B,d.push(T.x,T.y,T.z),M.set(z,v,B).normalize(),f.push(M.x,M.y,M.z),u.push(U,1-A),C.push(p++)}x.push(C)}for(let y=0;y<i;y++)for(let C=0;C<r;C++){const A=x[C][y],I=x[C+1][y],P=x[C+1][y+1],U=x[C][y+1];(t>0||C!==0)&&(h.push(A,I,U),w+=3),(e>0||C!==r-1)&&(h.push(I,P,U),w+=3)}c.addGroup(g,w,0),g+=w}function S(M){const T=p,w=new yt,v=new R;let y=0;const C=M===!0?t:e,A=M===!0?1:-1;for(let P=1;P<=i;P++)d.push(0,m*A,0),f.push(0,A,0),u.push(.5,.5),p++;const I=p;for(let P=0;P<=i;P++){const D=P/i*l+o,z=Math.cos(D),B=Math.sin(D);v.x=C*B,v.y=m*A,v.z=C*z,d.push(v.x,v.y,v.z),f.push(0,A,0),w.x=z*.5+.5,w.y=B*.5*A+.5,u.push(w.x,w.y),p++}for(let P=0;P<i;P++){const U=T+P,D=I+P;M===!0?h.push(D,D+1,U):h.push(D+1,D,U),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xo extends te{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qo extends Ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const S=new R,M=new R,T=new R;for(let w=0;w<e.length;w+=3)u(e[w+0],S),u(e[w+1],M),u(e[w+2],T),l(S,M,T,_)}function l(_,S,M,T){const w=T+1,v=[];for(let y=0;y<=w;y++){v[y]=[];const C=_.clone().lerp(M,y/w),A=S.clone().lerp(M,y/w),I=w-y;for(let P=0;P<=I;P++)P===0&&y===w?v[y][P]=C:v[y][P]=C.clone().lerp(A,P/I)}for(let y=0;y<w;y++)for(let C=0;C<2*(w-y)-1;C++){const A=Math.floor(C/2);C%2===0?(f(v[y][A+1]),f(v[y+1][A]),f(v[y][A])):(f(v[y][A+1]),f(v[y+1][A+1]),f(v[y+1][A]))}}function c(_){const S=new R;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(_),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){const _=new R;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];const M=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(M,1-T)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){const S=a[_+0],M=a[_+2],T=a[_+4],w=Math.max(S,M,T),v=Math.min(S,M,T);w>.9&&v<.1&&(S<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function u(_,S){const M=_*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){const _=new R,S=new R,M=new R,T=new R,w=new yt,v=new yt,y=new yt;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),w.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),T.copy(_).add(S).add(M).divideScalar(3);const I=m(T);x(w,A+0,_,I),x(v,A+2,S,I),x(y,A+4,M,I)}}function x(_,S,M,T){T<0&&_.x===1&&(a[S]=_.x-1),M.x===0&&M.z===0&&(a[S]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.vertices,t.indices,t.radius,t.detail)}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,u=(a-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new yt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,i=[],r=[],a=[],o=new R,l=new Zt;for(let u=0;u<=t;u++){const p=u/t;i[u]=this.getTangentAt(p,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Yt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Yt(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class ih extends Kn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ju extends ih{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Yo(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,i(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Ul=new R,Fl=new R,ba=new Yo,Ea=new Yo,Ta=new Yo;class sh extends Kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Fl.subVectors(i[0],i[1]).add(i[0]),c=Fl);const d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ul.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ul),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),ba.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,x,m),Ea.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,x,m),Ta.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ea.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Ta.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(ba.calc(l),Ea.calc(l),Ta.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ol(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Qu(s,t){const e=1-s;return e*e*t}function ju(s,t){return 2*(1-s)*s*t}function td(s,t){return s*s*t}function Us(s,t,e,n){return Qu(s,t)+ju(s,e)+td(s,n)}function ed(s,t){const e=1-s;return e*e*e*t}function nd(s,t){const e=1-s;return 3*e*e*s*t}function id(s,t){return 3*(1-s)*s*s*t}function sd(s,t){return s*s*s*t}function Fs(s,t,e,n,i){return ed(s,t)+nd(s,e)+id(s,n)+sd(s,i)}class rd extends Kn{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,i.x,r.x,a.x,o.x),Fs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ad extends Kn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,i.x,r.x,a.x,o.x),Fs(t,i.y,r.y,a.y,o.y),Fs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class od extends Kn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ld extends Kn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cd extends Kn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Us(t,i.x,r.x,a.x),Us(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends Kn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Us(t,i.x,r.x,a.x),Us(t,i.y,r.y,a.y),Us(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hd extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Ol(o,l.x,c.x,h.x,d.x),Ol(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new yt().fromArray(i))}return this}}var ud=Object.freeze({__proto__:null,ArcCurve:Ju,CatmullRomCurve3:sh,CubicBezierCurve:rd,CubicBezierCurve3:ad,EllipseCurve:ih,LineCurve:od,LineCurve3:ld,QuadraticBezierCurve:cd,QuadraticBezierCurve3:rh,SplineCurve:hd});class Yr extends qo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yr(t.radius,t.detail)}}class $r extends Ee{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Yt(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new R,f=new yt,u=new R,p=new R,x=new R;let m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let _=0;_<=e;_++){const S=n+_*h*i,M=Math.sin(S),T=Math.cos(S);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*T,a.push(d.x,d.y,d.z),f.x=_/e,f.y=w/(t.length-1),o.push(f.x,f.y);const v=l[3*w+0]*M,y=l[3*w+1],C=l[3*w+0]*T;c.push(v,y,C)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){const M=S+_*t.length,T=M,w=M+t.length,v=M+t.length+1,y=M+1;r.push(T,w,y),r.push(v,y,w)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.points,t.segments,t.phiStart,t.phiLength)}}class vn extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const _=g*f-a;for(let S=0;S<c;S++){const M=S*d-r;p.push(M,-_,0),x.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const S=_+c*g,M=_+c*(g+1),T=_+1+c*(g+1),w=_+1+c*g;u.push(S,M,w),u.push(M,T,w)}this.setIndex(u),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ke extends Ee{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new R,f=new R,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const _=[],S=g/n,M=a+S*o,T=t*Math.cos(M),w=Math.sqrt(t*t-T*T);let v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){const C=y/e,A=i+C*r;d.x=-w*Math.cos(A),d.y=T,d.z=w*Math.sin(A),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(C+v,1-S),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const S=h[g][_+1],M=h[g][_],T=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&u.push(S,M,w),(g!==n-1||l<Math.PI)&&u.push(M,T,w)}this.setIndex(u),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ri extends Ee{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],f=new R,u=new R,p=new R;for(let x=0;x<=n;x++){const m=a+x/n*o;for(let g=0;g<=i;g++){const _=g/i*r;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){const g=(i+1)*x+m-1,_=(i+1)*(x-1)+m-1,S=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class $o extends Ee{constructor(t=new rh(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,c=new yt;let h=new R;const d=[],f=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(u,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),_(),g()}function m(S){h=t.getPointAt(S/e,h);const M=a.normals[S],T=a.binormals[S];for(let w=0;w<=i;w++){const v=w/i*Math.PI*2,y=Math.sin(v),C=-Math.cos(v);l.x=C*M.x+y*T.x,l.y=C*M.y+y*T.y,l.z=C*M.z+y*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=i;M++){const T=(i+1)*(S-1)+(M-1),w=(i+1)*S+(M-1),v=(i+1)*S+M,y=(i+1)*(S-1)+M;p.push(T,w,y),p.push(w,v,y)}}function _(){for(let S=0;S<=e;S++)for(let M=0;M<=i;M++)c.x=S/e,c.y=M/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $o(new ud[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function cs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(zl(i))i.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(zl(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function nn(s){const t={};for(let e=0;e<s.length;e++){const n=cs(s[e]);for(const i in n)t[i]=n[i]}return t}function zl(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function dd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ah(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const fd={clone:cs,merge:nn};var pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new R().fromArray(i.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class gd extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ft extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vr extends Ft{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class xd extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vd extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class oh extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const Aa=new Zt,Bl=new R,kl=new R;class lh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Bl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bl),kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Aa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Vs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const _r=new R,Mr=new on,Rn=new R;class ch extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_r,Mr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_r,Mr,Rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(_r,Mr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_r,Mr,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ni=new R,Gl=new yt,Hl=new yt;class gn extends ch{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Gl,Hl),e.subVectors(Hl,Gl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Is*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class _d extends lh{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=as*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Md extends oh{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _d}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class hh extends ch{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class yd extends lh{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sd extends oh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new yd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class wd extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const qi=-90,Yi=1;class Gr extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new gn(qi,Yi,t,e);i.layers=this.layers,this.add(i);const r=new gn(qi,Yi,t,e);r.layers=this.layers,this.add(r);const a=new gn(qi,Yi,t,e);a.layers=this.layers,this.add(a);const o=new gn(qi,Yi,t,e);o.layers=this.layers,this.add(o);const l=new gn(qi,Yi,t,e);l.layers=this.layers,this.add(l);const c=new gn(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class bd extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Vl(s,t,e,n){const i=Ed(n);switch(e){case zc:return s*t;case Xr:return s*t/i.components*i.byteLength;case Fo:return s*t/i.components*i.byteLength;case Ai:return s*t*2/i.components*i.byteLength;case Oo:return s*t*2/i.components*i.byteLength;case Bc:return s*t*3/i.components*i.byteLength;case an:return s*t*4/i.components*i.byteLength;case zo:return s*t*4/i.components*i.byteLength;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:case ja:return Math.max(s,16)*Math.max(t,8)/4;case Ka:case Qa:return Math.max(s,8)*Math.max(t,8)/2;case to:case eo:case io:case so:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case no:case Nr:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case lo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case co:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ho:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case uo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case fo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case po:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case mo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case go:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case vo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case yo:case So:case wo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bo:case Eo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ur:case To:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ed(s){switch(s){case cn:case Nc:return{byteLength:1,components:1};case Hs:case Uc:case An:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case Nn:case Do:case _n:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lo}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lo);function uh(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Td(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){const p=d[f],x=d[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){const x=d[u];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,_f=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ef=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tf=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,dp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,$p=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zp=`#define PHONG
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
}`,Kp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Jp=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,jp=`#define TOON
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
}`,t0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,e0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,r0=`uniform float rotation;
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
}`,a0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Ad,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Pd,alphatest_fragment:Ld,alphatest_pars_fragment:Id,aomap_fragment:Dd,aomap_pars_fragment:Nd,batching_pars_vertex:Ud,batching_vertex:Fd,begin_vertex:Od,beginnormal_vertex:zd,bsdfs:Bd,iridescence_fragment:kd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:$d,color_vertex:Zd,common:Kd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:jd,emissivemap_fragment:tf,emissivemap_pars_fragment:ef,colorspace_fragment:nf,colorspace_pars_fragment:sf,envmap_fragment:rf,envmap_common_pars_fragment:af,envmap_pars_fragment:of,envmap_pars_vertex:lf,envmap_physical_pars_fragment:_f,envmap_vertex:cf,fog_vertex:hf,fog_pars_vertex:uf,fog_fragment:df,fog_pars_fragment:ff,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:xf,lights_pars_begin:vf,lights_toon_fragment:Mf,lights_toon_pars_fragment:yf,lights_phong_fragment:Sf,lights_phong_pars_fragment:wf,lights_physical_fragment:bf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Tf,lights_fragment_maps:Af,lights_fragment_end:Rf,lightprobes_pars_fragment:Cf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:Lf,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Df,map_fragment:Nf,map_pars_fragment:Uf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Bf,morphinstance_vertex:kf,morphcolor_vertex:Gf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:$f,normal_vertex:Zf,normalmap_pars_fragment:Kf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:tp,opaque_fragment:ep,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:ap,roughnessmap_fragment:op,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:dp,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:xp,specularmap_pars_fragment:vp,tonemapping_fragment:_p,tonemapping_pars_fragment:Mp,transmission_fragment:yp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:bp,uv_vertex:Ep,worldpos_vertex:Tp,background_vert:Ap,background_frag:Rp,backgroundCube_vert:Cp,backgroundCube_frag:Pp,cube_vert:Lp,cube_frag:Ip,depth_vert:Dp,depth_frag:Np,distance_vert:Up,distance_frag:Fp,equirect_vert:Op,equirect_frag:zp,linedashed_vert:Bp,linedashed_frag:kp,meshbasic_vert:Gp,meshbasic_frag:Hp,meshlambert_vert:Vp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:$p,meshphong_vert:Zp,meshphong_frag:Kp,meshphysical_vert:Jp,meshphysical_frag:Qp,meshtoon_vert:jp,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:a0},_t={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},In={basic:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:nn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:nn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:nn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:nn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:nn([_t.points,_t.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:nn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:nn([_t.common,_t.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:nn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:nn([_t.sprite,_t.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:nn([_t.common,_t.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:nn([_t.lights,_t.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};In.physical={uniforms:nn([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const yr={r:0,b:0,g:0},o0=new Zt,dh=new Gt;dh.set(-1,0,0,0,1,0,0,0,1);function l0(s,t,e,n,i,r){const a=new Nt(0);let o=i===!0?0:1,l,c,h=null,d=0,f=null;function u(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const M=_.backgroundBlurriness>0;S=t.get(S,M)}return S}function p(_){let S=!1;const M=u(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,S){const M=u(S);M&&M.isCubeTexture?(c===void 0&&(c=new xt(new we(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:cs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(o0.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dh),c.material.toneMapped=ee.getTransfer(M.colorSpace)!==me,(h!==M||d!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xt(new vn(2,2),new Un({name:"BackgroundMaterial",uniforms:cs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ee.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(yr,ah(s)),e.buffers.color.setClear(yr.r,yr.g,yr.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:x,dispose:g}}function c0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(I,P,U,D,z){let B=!1;const k=d(I,D,U,P);r!==k&&(r=k,c(r.object)),B=u(I,D,U,z),B&&p(I,D,U,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(I,P,U,D),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,P,U,D){const z=D.wireframe===!0;let B=n[P.id];B===void 0&&(B={},n[P.id]=B);const k=I.isInstancedMesh===!0?I.id:0;let et=B[k];et===void 0&&(et={},B[k]=et);let W=et[U.id];W===void 0&&(W={},et[U.id]=W);let q=W[z];return q===void 0&&(q=f(l()),W[z]=q),q}function f(I){const P=[],U=[],D=[];for(let z=0;z<e;z++)P[z]=0,U[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:D,object:I,attributes:{},index:null}}function u(I,P,U,D){const z=r.attributes,B=P.attributes;let k=0;const et=U.getAttributes();for(const W in et)if(et[W].location>=0){const $=z[W];let ht=B[W];if(ht===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),$===void 0||$.attribute!==ht||ht&&$.data!==ht.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function p(I,P,U,D){const z={},B=P.attributes;let k=0;const et=U.getAttributes();for(const W in et)if(et[W].location>=0){let $=B[W];$===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&($=I.instanceColor));const ht={};ht.attribute=$,$&&$.data&&(ht.data=$.data),z[W]=ht,k++}r.attributes=z,r.attributesNum=k,r.index=D}function x(){const I=r.newAttributes;for(let P=0,U=I.length;P<U;P++)I[P]=0}function m(I){g(I,0)}function g(I,P){const U=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;U[I]=1,D[I]===0&&(s.enableVertexAttribArray(I),D[I]=1),z[I]!==P&&(s.vertexAttribDivisor(I,P),z[I]=P)}function _(){const I=r.newAttributes,P=r.enabledAttributes;for(let U=0,D=P.length;U<D;U++)P[U]!==I[U]&&(s.disableVertexAttribArray(U),P[U]=0)}function S(I,P,U,D,z,B,k){k===!0?s.vertexAttribIPointer(I,P,U,z,B):s.vertexAttribPointer(I,P,U,D,z,B)}function M(I,P,U,D){x();const z=D.attributes,B=U.getAttributes(),k=P.defaultAttributeValues;for(const et in B){const W=B[et];if(W.location>=0){let q=z[et];if(q===void 0&&(et==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),et==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){const $=q.normalized,ht=q.itemSize,St=t.get(q);if(St===void 0)continue;const Y=St.buffer,ut=St.type,vt=St.bytesPerElement,bt=ut===s.INT||ut===s.UNSIGNED_INT||q.gpuType===Do;if(q.isInterleavedBufferAttribute){const gt=q.data,Ot=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,_e=q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Dt=0;Dt<W.locationSize;Dt++)g(W.location+Dt,gt.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)m(W.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Dt=0;Dt<W.locationSize;Dt++)S(W.location+Dt,ht/W.locationSize,ut,$,Ot*vt,(_e+ht/W.locationSize*Dt)*vt,bt)}else{if(q.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)g(W.location+gt,q.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let gt=0;gt<W.locationSize;gt++)m(W.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let gt=0;gt<W.locationSize;gt++)S(W.location+gt,ht/W.locationSize,ut,$,ht*vt,ht/W.locationSize*gt*vt,bt)}}else if(k!==void 0){const $=k[et];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(W.location,$);break;case 3:s.vertexAttrib3fv(W.location,$);break;case 4:s.vertexAttrib4fv(W.location,$);break;default:s.vertexAttrib1fv(W.location,$)}}}}_()}function T(){C();for(const I in n){const P=n[I];for(const U in P){const D=P[U];for(const z in D){const B=D[z];for(const k in B)h(B[k].object),delete B[k];delete D[z]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;const P=n[I.id];for(const U in P){const D=P[U];for(const z in D){const B=D[z];for(const k in B)h(B[k].object),delete B[k];delete D[z]}}delete n[I.id]}function v(I){for(const P in n){const U=n[P];for(const D in U){const z=U[D];if(z[I.id]===void 0)continue;const B=z[I.id];for(const k in B)h(B[k].object),delete B[k];delete z[I.id]}}}function y(I){for(const P in n){const U=n[P],D=I.isInstancedMesh===!0?I.id:0,z=U[D];if(z!==void 0){for(const B in z){const k=z[B];for(const et in k)h(k[et].object),delete k[et];delete z[B]}delete U[D],Object.keys(U).length===0&&delete n[P]}}}function C(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function h0(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function u0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==an&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const y=v===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==cn&&v!==_n&&!y&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:w}}function d0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new si,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,S=_*4;let M=g.clippingState||null;l.value=M,M=h(p,f,S,u);for(let T=0;T!==S;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=u+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=u;S!==x;++S,M+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class Zr extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new th(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new we(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Qi});r.uniforms.tEquirect.value=e;const a=new xt(i,r),o=e.minFilter;return e.minFilter===fn&&(e.minFilter=Le),new Gr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Wl=256,f0=3,p0=20,fh=256,ph=16,m0=3,g0=new R,x0=new Nt;class Ws{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new xt(new we(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=g0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(x0));const m=new Gr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wl,Xc(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Gs?this._setSize(t.image.length===0?Wl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Xl(t,!1,!1),n=Math.log2(t)-f0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ss||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ql()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v0(),this._integrationMaterial=_0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ph);for(let a=0;a<=n;a++){const o=Ws.lodToRoughness(a,n);if(a>n-m0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(fh*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M0());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function Xl(s,t,e){return new Zr(s,{minFilter:fn,generateMipmaps:t,type:An,colorSpace:Fr,depthBuffer:e})}function qs(s,t,e){return new Un({name:s,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Je,blending:Qi,depthTest:!1,depthWrite:!1})}function v0(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _0(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ph}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M0(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ql(){return qs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yl(){return qs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function y0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===jr||u===ta)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Zr(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,p=u===jr||u===ta,x=u===ss||u===Gs;if(p||x){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ws(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Ws(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===jr?f.mapping=ss:u===ta&&(f.mapping=Gs),f}function l(f){let u=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&u++;return u===p}function c(f){const u=f.target;u.removeEventListener("dispose",c);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function S0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ji("WebGLRenderer: "+n+" extension not supported."),i}}}function w0(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?Jc:Kc,M=new S(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){const v=x.array;g=x.version;for(let y=0,C=0;y<_;y+=3){const A=v[y+0],I=v[y+1],P=v[y+2];T[C++]=A,T[C++]=I,T[C++]=I,T[C++]=P,T[C++]=P,T[C++]=A}}else{g=m.version;for(let v=0,y=0;v<_;v+=3){const C=v+0,A=v+1,I=v+2;T[y++]=C,T[y++]=A,T[y++]=A,T[y++]=I,T[y++]=I,T[y++]=C}}M.version=g;const w=r.get(p);w&&t.remove(w),r.set(p,M)}function f(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(const p in i){const x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function b0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ce("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function T0(s,t,e){const n=new WeakMap,i=new oe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();const u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let S=0;u===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*T*4*d),v=new qc(w,M,T,d);v.type=_n,v.needsUpdate=!0;const y=S*4;for(let A=0;A<d;A++){const I=m[A],P=g[A],U=_[A],D=M*T*4*A;for(let z=0;z<I.count;z++){const B=z*y;u===!0&&(i.fromBufferAttribute(I,z),w[D+B+0]=i.x,w[D+B+1]=i.y,w[D+B+2]=i.z,w[D+B+3]=0),p===!0&&(i.fromBufferAttribute(P,z),w[D+B+4]=i.x,w[D+B+5]=i.y,w[D+B+6]=i.z,w[D+B+7]=0),x===!0&&(i.fromBufferAttribute(U,z),w[D+B+8]=i.x,w[D+B+9]=i.y,w[D+B+10]=i.z,w[D+B+11]=U.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new yt(M,T)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];const p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function A0(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const R0={[Ac]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function C0(s,t,e,n,i,r){const a=new Dn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ee;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));const d=new gd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new xt(h,d),u=new hh(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,_=null,S=[],M=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let v=0;v<S.length;v++){const y=S[v];y.setSize&&y.setSize(T,w)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;const w=a.width,v=a.height;S.length>0&&o===null&&(o=new Dn(w,v,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(w,v,{type:An,depthBuffer:!1,stencilBuffer:!1}));const y=i===!0&&S.some(C=>C.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new ls(w,v),r===!0&&(c.format=ai,c.type=rs)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let C=0;C<S.length;C++){const A=S[C];A.setSize&&A.setSize(w,v),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===$n&&S.length===0)return!1;if(_=w,w!==null){const v=w.width,y=w.height;(a.width!==v||a.height!==y)&&this.setSize(v,y)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=g,m=!0;let v=a,y=o;for(let C=0;C<S.length;C++){const A=S[C];A.enabled!==!1&&(A.render(T,y,v,w),A.needsSwap!==!1&&(v=y,y=y===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,d.defines={},ee.getTransfer(p)===me&&(d.defines.SRGB_TRANSFER="");const C=R0[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(_),T.render(f,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const mh=new Qe,gh=new ls(1,1),xh=new eh(1),vh=new qc,_h=new Lu,Mh=new th,$l=[],Zl=[],Kl=new Float32Array(16),Jl=new Float32Array(9),Ql=new Float32Array(4);function us(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=$l[i];if(r===void 0&&(r=new Float32Array(i),$l[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Fe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Kr(s,t){let e=Zl[t];e===void 0&&(e=new Int32Array(t),Zl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function P0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function I0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function N0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Ql.set(n),s.uniformMatrix2fv(this.addr,!1,Ql),Oe(e,n)}}function U0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Jl.set(n),s.uniformMatrix3fv(this.addr,!1,Jl),Oe(e,n)}}function F0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Kl.set(n),s.uniformMatrix4fv(this.addr,!1,Kl),Oe(e,n)}}function O0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function G0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function H0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function V0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function W0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function Jr(s){return s.version===0&&(s.compareFunction=Hc,s.needsUpdate=!0),s}function X0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Jr(gh):r=mh,e.setTexture2D(t||r,i)}function q0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||_h,i)}function Y0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Jr(xh):r=Mh,e.setTextureCube(t||r,i)}function $0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||vh,i)}function Z0(s){switch(s){case 5126:return P0;case 35664:return L0;case 35665:return I0;case 35666:return D0;case 35674:return N0;case 35675:return U0;case 35676:return F0;case 5124:case 35670:return O0;case 35667:case 35671:return z0;case 35668:case 35672:return B0;case 35669:case 35673:return k0;case 5125:return G0;case 36294:return H0;case 36295:return V0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return $0}}function K0(s,t){s.uniform1fv(this.addr,t)}function J0(s,t){const e=us(t,this.size,2);s.uniform2fv(this.addr,e)}function Q0(s,t){const e=us(t,this.size,3);s.uniform3fv(this.addr,e)}function j0(s,t){const e=us(t,this.size,4);s.uniform4fv(this.addr,e)}function tm(s,t){const e=us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function em(s,t){const e=us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function nm(s,t){const e=us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function im(s,t){s.uniform1iv(this.addr,t)}function sm(s,t){s.uniform2iv(this.addr,t)}function rm(s,t){s.uniform3iv(this.addr,t)}function am(s,t){s.uniform4iv(this.addr,t)}function om(s,t){s.uniform1uiv(this.addr,t)}function lm(s,t){s.uniform2uiv(this.addr,t)}function cm(s,t){s.uniform3uiv(this.addr,t)}function hm(s,t){s.uniform4uiv(this.addr,t)}function um(s,t,e){const n=this.cache,i=t.length,r=Kr(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Jr(gh):a=mh;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function dm(s,t,e){const n=this.cache,i=t.length,r=Kr(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||_h,r[a])}function fm(s,t,e){const n=this.cache,i=t.length,r=Kr(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Jr(xh):a=Mh;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function pm(s,t,e){const n=this.cache,i=t.length,r=Kr(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||vh,r[a])}function mm(s){switch(s){case 5126:return K0;case 35664:return J0;case 35665:return Q0;case 35666:return j0;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}class gm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z0(e.type)}}class xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mm(e.type)}}class vm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function jl(s,t){s.seq.push(t),s.map[t.id]=t}function _m(s,t,e){const n=s.name,i=n.length;for(Ra.lastIndex=0;;){const r=Ra.exec(n),a=Ra.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){jl(e,c===void 0?new gm(o,s,t):new xm(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new vm(o),jl(e,d)),e=d}}}class Ir{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_m(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function tc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Mm=37297;let ym=0;function Sm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ec=new Gt;function wm(s){ee._getMatrix(ec,ee.workingColorSpace,s);const t=`mat3( ${ec.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case Or:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sm(s.getShaderSource(t),o)}else return r}function bm(s,t){const e=wm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Em={[Ac]:"Linear",[Rc]:"Reinhard",[Cc]:"Cineon",[Io]:"ACESFilmic",[Lc]:"AgX",[Ic]:"Neutral",[Pc]:"Custom"};function Tm(s,t){const e=Em[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sr=new R;function Am(){ee.getLuminanceCoefficients(Sr);const s=Sr.x.toFixed(4),t=Sr.y.toFixed(4),e=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Cm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Cs(s){return s!==""}function ic(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Co(s){return s.replace(Lm,Im)}function Im(s,t){const e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Co(e)}const Dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(s){return s.replace(Dm,Nm)}function Nm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ac(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Um={[Ps]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function Fm(s){return Um[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Om={[Gs]:"ENVMAP_MODE_REFRACTION"};function zm(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Om[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Bm={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[Kh]:"ENVMAP_BLENDING_MIX",[Jh]:"ENVMAP_BLENDING_ADD"};function km(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bm[s.combine]||"ENVMAP_BLENDING_NONE"}function Gm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Fm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zm(e),d=km(e),f=Rm(e),u=Cm(r),p=i.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Cs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Cs).join(`
`),m.length>0&&(m+=`
`)):(x=[ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),m=[ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Xt.tonemapping_pars_fragment:"",e.toneMapping!==$n?Tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,bm("linearToOutputTexel",e.outputColorSpace),Am(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),a=Co(a),a=ic(a,e),a=sc(a,e),o=Co(o),o=ic(o,e),o=sc(o,e),a=rc(a),o=rc(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+x+a,S=g+m+o,M=tc(i,i.VERTEX_SHADER,_),T=tc(i,i.FRAGMENT_SHADER,S);i.attachShader(p,M),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(A){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(M)||"",U=i.getShaderInfoLog(T)||"",D=I.trim(),z=P.trim(),B=U.trim();let k=!0,et=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,T);else{const W=nc(i,M,"vertex"),q=nc(i,T,"fragment");ce("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+W+`
`+q)}else D!==""?zt("WebGLProgram: Program Info Log:",D):(z===""||B==="")&&(et=!1);et&&(A.diagnostics={runnable:k,programLog:D,vertexShader:{log:z,prefix:x},fragmentShader:{log:B,prefix:m}})}i.deleteShader(M),i.deleteShader(T),v=new Ir(i,p),y=Pm(i,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,Mm)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ym++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}let Hm=0;class Vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wm(t),e.set(t,n)),n}}class Wm{constructor(t){this.id=Hm++,this.code=t,this.usedTimes=0}}function Xm(s){return s===Ai||s===Nr||s===Ur}function qm(s,t,e,n,i,r){const a=new Yc,o=new Vm,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,C,A,I,P){const U=A.fog,D=I.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||z,B),et=f[v.type];let W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&zt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));const q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=q!==void 0?q.length:0;let ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let St,Y,ut,vt;if(et){const ft=In[et];St=ft.vertexShader,Y=ft.fragmentShader}else{St=v.vertexShader,Y=v.fragmentShader;const ft=o.getVertexShaderStage(v),tt=o.getFragmentShaderStage(v);o.update(v,ft,tt),ut=ft.id,vt=tt.id}const bt=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),Ot=I.isInstancedMesh===!0,_e=I.isBatchedMesh===!0,Dt=!!v.map,Qt=!!v.matcap,ne=!!k,Wt=ne&&k.isPMREMTexture===!0,pe=!!v.aoMap,ge=!!v.lightMap,Ie=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,je=!!v.displacementMap,Te=!!v.emissiveMap,Ve=!!v.metalnessMap,We=!!v.roughnessMap,Ae=v.anisotropy>0,O=v.clearcoat>0,ze=v.diffuseRoughness>0,fe=v.dispersion>0,le=v.retroreflectivity>0,dt=v.iridescence>0,Me=v.sheen>0,Ct=v.transmission>0,Ut=Ae&&!!v.anisotropyMap,L=O&&!!v.clearcoatMap,b=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,nt=ze&&!!v.diffuseRoughnessMap,J=dt&&!!v.iridescenceMap,st=dt&&!!v.iridescenceThicknessMap,ot=Me&&!!v.sheenColorMap,Z=Me&&!!v.sheenRoughnessMap,Q=!!v.specularMap,it=!!v.specularColorMap,N=!!v.specularIntensityMap,j=Ct&&!!v.transmissionMap,K=Ct&&!!v.thicknessMap,lt=!!v.gradientMap,at=!!v.alphaMap,ct=v.alphaTest>0,At=!!v.alphaHash,Bt=!!v.extensions;let rt=$n;v.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(rt=s.toneMapping);const Pt=Wt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Vt={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:St,fragmentShader:Y,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:_e,batchingColor:_e&&I._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&I.instanceColor!==null,instancingMorph:Ot&&I.morphTexture!==null,outputColorSpace:bt===null?s.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:Qt,envMap:ne,envMapMode:ne&&k.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Pt.length-1:null,envMapSize:Wt?Pt[0].width:null,aoMap:pe,lightMap:ge,bumpMap:Ie,normalMap:he,displacementMap:je,emissiveMap:Te,normalMapObjectSpace:he&&v.normalMapType===tu,normalMapTangentSpace:he&&v.normalMapType===Ao,packedNormalMap:he&&v.normalMapType===Ao&&Xm(v.normalMap.format),metalnessMap:Ve,roughnessMap:We,anisotropy:Ae,anisotropyMap:Ut,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:ze,diffuseRoughnessMap:nt,dispersion:fe,retroreflection:le,iridescence:dt,iridescenceMap:J,iridescenceThicknessMap:st,sheen:Me,sheenColorMap:ot,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:it,specularIntensityMap:N,transmission:Ct,transmissionMap:j,thicknessMap:K,gradientMap:lt,opaque:v.transparent===!1&&v.blending===Ls&&v.alphaToCoverage===!1,alphaMap:at,alphaTest:ct,alphaHash:At,combine:v.combine,mapUv:Dt&&u(v.map.channel),aoMapUv:pe&&u(v.aoMap.channel),lightMapUv:ge&&u(v.lightMap.channel),bumpMapUv:Ie&&u(v.bumpMap.channel),normalMapUv:he&&u(v.normalMap.channel),displacementMapUv:je&&u(v.displacementMap.channel),emissiveMapUv:Te&&u(v.emissiveMap.channel),metalnessMapUv:Ve&&u(v.metalnessMap.channel),roughnessMapUv:We&&u(v.roughnessMap.channel),anisotropyMapUv:Ut&&u(v.anisotropyMap.channel),clearcoatMapUv:L&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:st&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(v.sheenRoughnessMap.channel),specularMapUv:Q&&u(v.specularMap.channel),specularColorMapUv:it&&u(v.specularColorMap.channel),specularIntensityMapUv:N&&u(v.specularIntensityMap.channel),transmissionMapUv:j&&u(v.transmissionMap.channel),thicknessMapUv:K&&u(v.thicknessMap.channel),alphaMapUv:at&&u(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(he||Ae),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Dt||at),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ht,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:P.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===me,decodeVideoTextureEmissive:Te&&v.emissiveMap.isVideoTexture===!0&&ee.getTransfer(v.emissiveMap.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===rn,flipSided:v.side===Je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Bt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&v.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function x(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(y,v),g(y,v),y.push(s.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const y=f[v.type];let C;if(y){const A=In[y];C=fd.clone(A.uniforms)}else C=v.uniforms;return C}function S(v,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Gm(s,y,v,i),c.push(C),h.set(y,C)),C}function M(v){if(--v.usedTimes===0){const y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function Ym(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function $m(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function oc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,x,m,g){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,u,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);const S=o(f,u,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):e.push(S)}function c(f,u,p,x,m,g){const _=o(f,u,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||$m),n.length>1&&n.sort(u||oc),i.length>1&&i.sort(u||oc)}function d(){for(let f=t,u=s.length;f<u;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Zm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new lc,s.set(n,[a])):i>=r.length?(a=new lc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Km(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Nt};break;case"SpotLight":e={position:new R,direction:new R,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function Jm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Qm=0;function jm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function tg(s){const t=new Km,e=Jm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new Zt,a=new Zt;function o(c){let h=0,d=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,_=0,S=0,M=0,T=0,w=0,v=0,y=0,C=0,A=0;c.sort(jm);for(let P=0,U=c.length;P<U;P++){const D=c[P],z=D.color,B=D.intensity,k=D.distance;let et=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ai?et=D.shadow.map.texture:et=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*B,d+=z.g*B,f+=z.b*B;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],B);A++}else if(D.isSunLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,$=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=et;const ht=q.getViewportCount();for(let St=0;St<ht;St++)n.sunShadowMatrix[x+St]=q.getMatrix(St),n.sunShadowCascade[x+St]=q._cascadeData[St];x+=ht,p++}n.sun[u]=W,u++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,$=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=W,m++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(B),W.distance=k,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[_]=W;const q=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,q.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=q.matrix,D.castShadow){const $=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=et,v++}_++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(z).multiplyScalar(B),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=W,S++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const q=D.shadow,$=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=W,g++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(B),W.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[M]=W,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const I=n.hash;(I.sunLength!==u||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==y||I.numLightProbes!==A)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,I.sunLength=u,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=y,I.numLightProbes=A,n.version=Qm++)}function l(c,h){let d=0,f=0,u=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){const M=c[_];if(M.isSunLight){const T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),f++}else if(M.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function cc(s){const t=new tg(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new cc(s),t.set(i,[o])):r>=a.length?(o=new cc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sg=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],rg=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],hc=new Zt,ws=new R,Ca=new R;function ag(s,t,e){let n=new os;const i=new yt,r=new yt,a=new oe,o=new xd,l=new vd,c={},h=e.maxTextureSize,d={[Ti]:Je,[Je]:Ti,[rn]:rn},f=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ng,fragmentShader:ig}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new Ee;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let g=this.type;this.render=function(w,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Lh&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);const C=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Qi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=g!==this.type;U&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=w.length;D<z;D++){const B=w[D],k=B.shadow;if(k===void 0){zt("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const et=k.getFrameExtents();i.multiply(et),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/et.x),i.x=r.x*et.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/et.y),i.y=r.y*et.y,k.mapSize.y=r.y));const W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Rs){if(B.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Dn(i.x,i.y,{format:Ai,type:An,minFilter:Le,magFilter:Le,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new ls(i.x,i.y,_n),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=hi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He}else B.isPointLight?(k.map=new Zr(i.x),k.map.depthTexture=new eh(i.x,Nn)):(k.map=new Dn(i.x,i.y),k.map.depthTexture=new ls(i.x,i.y,Nn)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=hi,this.type===Ps?(k.map.depthTexture.compareFunction=W?Gc:kc,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,y);const $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let ht=0;ht<q;ht++){const St=k.getCamera(ht);if(B.isPointLight){const Y=k.camera,ut=k.matrix,vt=B.distance||Y.far;vt!==Y.far&&(Y.far=vt,Y.updateProjectionMatrix()),ws.setFromMatrixPosition(B.matrixWorld),Y.position.copy(ws),Ca.copy(Y.position),Ca.add(sg[ht]),Y.up.copy(rg[ht]),Y.lookAt(Ca),Y.updateMatrixWorld(),ut.makeTranslation(-ws.x,-ws.y,-ws.z),hc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(hc,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ht),s.clear();else{ht===0&&(s.setRenderTarget(k.map),s.clear());const Y=k.getViewport(ht);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(a)}n=k.getFrustum(ht),M(v,y,St,B,$,this.type)}k.isPointLightShadow!==!0&&this.type===Rs&&_(k,y),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,A,I)};function _(w,v){const y=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Dn(i.x,i.y,{format:Ai,type:An}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,y,f,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,y,u,x,null)}function S(w,v,y,C){let A=null;const I=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=y.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const P=A.uuid,U=v.uuid;let D=c[P];D===void 0&&(D={},c[P]=D);let z=D[U];z===void 0&&(z=A.clone(),D[U]=z,v.addEventListener("dispose",T)),A=z}if(A.visible=v.visible,A.wireframe=v.wireframe,C===Rs?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:d[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const P=s.properties.get(A);P.light=y}return A}function M(w,v,y,C,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Rs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const D=t.update(w),z=w.material;if(Array.isArray(z)){const B=D.groups;for(let k=0,et=B.length;k<et;k++){const W=B[k],q=z[W.materialIndex];if(q&&q.visible){const $=S(w,q,C,I);w.onBeforeShadow(s,w,v,y,D,$,W),s.renderBufferDirect(y,null,D,$,w,W),w.onAfterShadow(s,w,v,y,D,$,W)}}}else if(z.visible){const B=S(w,z,C,I);w.onBeforeShadow(s,w,v,y,D,B,null),s.renderBufferDirect(y,null,D,B,w,null),w.onAfterShadow(s,w,v,y,D,B,null)}}const U=w.children;for(let D=0,z=U.length;D<z;D++)M(U[D],v,y,C,A,I)}function T(w){w.target.removeEventListener("dispose",T);for(const y in c){const C=c[y],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function og(s,t){function e(){let N=!1;const j=new oe;let K=null;const lt=new oe(0,0,0,0);return{setMask:function(at){K!==at&&!N&&(s.colorMask(at,at,at,at),K=at)},setLocked:function(at){N=at},setClear:function(at,ct,At,Bt,rt){rt===!0&&(at*=Bt,ct*=Bt,At*=Bt),j.set(at,ct,At,Bt),lt.equals(j)===!1&&(s.clearColor(at,ct,At,Bt),lt.copy(j))},reset:function(){N=!1,K=null,lt.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,K=null,lt=null,at=null;return{setReversed:function(ct){if(j!==ct){const At=t.get("EXT_clip_control");ct?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),j=ct;const Bt=at;at=null,this.setClear(Bt)}},getReversed:function(){return j},setTest:function(ct){ct?gt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(ct){K!==ct&&!N&&(s.depthMask(ct),K=ct)},setFunc:function(ct){if(j&&(ct=hu[ct]),lt!==ct){switch(ct){case Ha:s.depthFunc(s.NEVER);break;case Va:s.depthFunc(s.ALWAYS);break;case Wa:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case Xa:s.depthFunc(s.EQUAL);break;case qa:s.depthFunc(s.GEQUAL);break;case Ya:s.depthFunc(s.GREATER);break;case $a:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=ct}},setLocked:function(ct){N=ct},setClear:function(ct){at!==ct&&(at=ct,j&&(ct=1-ct),s.clearDepth(ct))},reset:function(){N=!1,K=null,lt=null,at=null,j=!1}}}function i(){let N=!1,j=null,K=null,lt=null,at=null,ct=null,At=null,Bt=null,rt=null;return{setTest:function(Pt){N||(Pt?gt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Pt){j!==Pt&&!N&&(s.stencilMask(Pt),j=Pt)},setFunc:function(Pt,Vt,ft){(K!==Pt||lt!==Vt||at!==ft)&&(s.stencilFunc(Pt,Vt,ft),K=Pt,lt=Vt,at=ft)},setOp:function(Pt,Vt,ft){(ct!==Pt||At!==Vt||Bt!==ft)&&(s.stencilOp(Pt,Vt,ft),ct=Pt,At=Vt,Bt=ft)},setLocked:function(Pt){N=Pt},setClear:function(Pt){rt!==Pt&&(s.clearStencil(Pt),rt=Pt)},reset:function(){N=!1,j=null,K=null,lt=null,at=null,ct=null,At=null,Bt=null,rt=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},d={},f={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,S=null,M=null,T=null,w=null,v=null,y=new Nt(0,0,0),C=0,A=!1,I=null,P=null,U=null,D=null,z=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,et=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=et>=2);let q=null,$={};const ht=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),Y=new oe().fromArray(ht),ut=new oe().fromArray(St);function vt(N,j,K,lt){const at=new Uint8Array(4),ct=s.createTexture();s.bindTexture(N,ct),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<K;At++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(j+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return ct}const bt={};bt[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),bt[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),bt[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),a.setFunc(ks),Ie(!1),he(cl),gt(s.CULL_FACE),pe(Qi);function gt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Ot(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function _e(N,j){return f[N]!==j?(s.bindFramebuffer(N,j),f[N]=j,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=j),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Dt(N,j){let K=p,lt=!1;if(N){K=u.get(j),K===void 0&&(K=[],u.set(j,K));const at=N.textures;if(K.length!==at.length||K[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,At=at.length;ct<At;ct++)K[ct]=s.COLOR_ATTACHMENT0+ct;K.length=at.length,lt=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,lt=!0);lt&&s.drawBuffers(K)}function Qt(N){return x!==N?(s.useProgram(N),x=N,!0):!1}const ne={[Ki]:s.FUNC_ADD,[Dh]:s.FUNC_SUBTRACT,[Nh]:s.FUNC_REVERSE_SUBTRACT};ne[Uh]=s.MIN,ne[Fh]=s.MAX;const Wt={[Oh]:s.ZERO,[zh]:s.ONE,[Bh]:s.SRC_COLOR,[bc]:s.SRC_ALPHA,[Xh]:s.SRC_ALPHA_SATURATE,[Vh]:s.DST_COLOR,[Gh]:s.DST_ALPHA,[kh]:s.ONE_MINUS_SRC_COLOR,[Ec]:s.ONE_MINUS_SRC_ALPHA,[Wh]:s.ONE_MINUS_DST_COLOR,[Hh]:s.ONE_MINUS_DST_ALPHA,[qh]:s.CONSTANT_COLOR,[Yh]:s.ONE_MINUS_CONSTANT_COLOR,[$h]:s.CONSTANT_ALPHA,[Zh]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(N,j,K,lt,at,ct,At,Bt,rt,Pt){if(N===Qi){m===!0&&(Ot(s.BLEND),m=!1);return}if(m===!1&&(gt(s.BLEND),m=!0),N!==Ih){if(N!==g||Pt!==A){if((_!==Ki||T!==Ki)&&(s.blendEquation(s.FUNC_ADD),_=Ki,T=Ki),Pt)switch(N){case Ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ga:s.blendFunc(s.ONE,s.ONE);break;case hl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ul:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ce("WebGLState: Invalid blending: ",N);break}else switch(N){case Ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ga:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hl:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",N);break}S=null,M=null,w=null,v=null,y.set(0,0,0),C=0,g=N,A=Pt}return}at=at||j,ct=ct||K,At=At||lt,(j!==_||at!==T)&&(s.blendEquationSeparate(ne[j],ne[at]),_=j,T=at),(K!==S||lt!==M||ct!==w||At!==v)&&(s.blendFuncSeparate(Wt[K],Wt[lt],Wt[ct],Wt[At]),S=K,M=lt,w=ct,v=At),(Bt.equals(y)===!1||rt!==C)&&(s.blendColor(Bt.r,Bt.g,Bt.b,rt),y.copy(Bt),C=rt),g=N,A=!1}function ge(N,j){N.side===rn?Ot(s.CULL_FACE):gt(s.CULL_FACE);let K=N.side===Je;j&&(K=!K),Ie(K),N.blending===Ls&&N.transparent===!1?pe(Qi):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const lt=N.stencilWrite;o.setTest(lt),lt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function he(N){N!==Ch?(gt(s.CULL_FACE),N!==P&&(N===cl?s.cullFace(s.BACK):N===Ph?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),P=N}function je(N){N!==U&&(k&&s.lineWidth(N),U=N)}function Te(N,j,K){N?(gt(s.POLYGON_OFFSET_FILL),(D!==j||z!==K)&&(D=j,z=K,a.getReversed()&&(j=-j,K=-K),s.polygonOffset(j,K))):Ot(s.POLYGON_OFFSET_FILL)}function Ve(N){N?gt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function We(N){N===void 0&&(N=s.TEXTURE0+B-1),q!==N&&(s.activeTexture(N),q=N)}function Ae(N,j,K){K===void 0&&(q===null?K=s.TEXTURE0+B-1:K=q);let lt=$[K];lt===void 0&&(lt={type:void 0,texture:void 0},$[K]=lt),(lt.type!==N||lt.texture!==j)&&(q!==K&&(s.activeTexture(K),q=K),s.bindTexture(N,j||bt[N]),lt.type=N,lt.texture=j)}function O(){const N=$[q];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ze(){try{s.compressedTexImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function fe(){try{s.compressedTexImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function le(){try{s.texSubImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function dt(){try{s.texSubImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function Me(){try{s.compressedTexSubImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function Ct(){try{s.compressedTexSubImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function Ut(){try{s.texStorage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function L(){try{s.texStorage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function b(){try{s.texImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function G(){try{s.texImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function nt(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function J(N,j){d[N]!==j&&(s.pixelStorei(N,j),d[N]=j)}function st(N){Y.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function ot(N){ut.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ut.copy(N))}function Z(N,j){let K=c.get(j);K===void 0&&(K=new WeakMap,c.set(j,K));let lt=K.get(N);lt===void 0&&(lt=s.getUniformBlockIndex(j,N.name),s.uniformBlockBinding(j,lt,lt),K.set(N,lt))}function Q(N,j,K){const at=c.get(j).get(N);l[at]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,at,K),l[at]=K)}function it(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,$={},f={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,S=null,M=null,T=null,w=null,v=null,y=new Nt(0,0,0),C=0,A=!1,I=null,P=null,U=null,D=null,z=null,Y.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Ot,bindFramebuffer:_e,drawBuffers:Dt,useProgram:Qt,setBlending:pe,setMaterial:ge,setFlipSided:Ie,setCullFace:he,setLineWidth:je,setPolygonOffset:Te,setScissorTest:Ve,activeTexture:We,bindTexture:Ae,unbindTexture:O,compressedTexImage2D:ze,compressedTexImage3D:fe,texImage2D:b,texImage3D:G,pixelStorei:J,getParameter:nt,updateUBOMapping:Z,uniformBlockBinding:Q,texStorage2D:Ut,texStorage3D:L,texSubImage2D:le,texSubImage3D:dt,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ct,scissor:st,viewport:ot,reset:it}}function lg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,d=new Set;let f;const u=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return m?new OffscreenCanvas(L,b):zr("canvas")}function _(L,b,G){let nt=1;const J=Ut(L);if((J.width>G||J.height>G)&&(nt=G/Math.max(J.width,J.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const st=Math.floor(nt*J.width),ot=Math.floor(nt*J.height);f===void 0&&(f=g(st,ot));const Z=b?g(st,ot):f;return Z.width=st,Z.height=ot,Z.getContext("2d").drawImage(L,0,0,st,ot),zt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+st+"x"+ot+")."),Z}else return"data"in L&&zt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function S(L){return L.generateMipmaps}function M(L){s.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(L,b,G,nt,J,st=!1){if(L!==null){if(s[L]!==void 0)return s[L];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ot;nt&&(ot=t.get("EXT_texture_norm16"),ot||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8),G===s.UNSIGNED_SHORT&&ot&&(Z=ot.R16_EXT),G===s.SHORT&&ot&&(Z=ot.R16_SNORM_EXT)),b===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),b===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8),G===s.UNSIGNED_SHORT&&ot&&(Z=ot.RG16_EXT),G===s.SHORT&&ot&&(Z=ot.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),b===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),b===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),b===s.RGB&&(G===s.UNSIGNED_SHORT&&ot&&(Z=ot.RGB16_EXT),G===s.SHORT&&ot&&(Z=ot.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),b===s.RGBA){const Q=st?Or:ee.getTransfer(J);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=Q===me?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&ot&&(Z=ot.RGBA16_EXT),G===s.SHORT&&ot&&(Z=ot.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(L,b){let G;return L?b===null||b===Nn||b===rs?G=s.DEPTH24_STENCIL8:b===_n?G=s.DEPTH32F_STENCIL8:b===Hs&&(G=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Nn||b===rs?G=s.DEPTH_COMPONENT24:b===_n?G=s.DEPTH_COMPONENT32F:b===Hs&&(G=s.DEPTH_COMPONENT16),G}function y(L,b){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==He&&L.minFilter!==Le?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function C(L){const b=new WeakRef(L);n.get(L).__ref=b,p.add(b),x.register(L,b,b)}function A(L){const b=n.get(L).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function I(L){U(L.target)}function P(L){D(L.target)}function U(L){L.removeEventListener("dispose",I),A(L),B(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function D(L){L.removeEventListener("dispose",P),A(L),et(L)}function z(){for(const L of p){const b=L.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):U(b))}p.clear(),d.clear()}function B(L){const b=n.get(L);if(b.__webglInit===void 0)return;const G=L.source,nt=u.get(G);if(nt){const J=nt[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(L),Object.keys(nt).length===0&&u.delete(G)}n.remove(L)}function k(L){const b=n.get(L);s.deleteTexture(b.__webglTexture);const G=L.source,nt=u.get(G);delete nt[b.__cacheKey],a.memory.textures--}function et(L){const b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();const G=L.depthTexture;if(G&&G.renderTarget===L&&U(G),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let st=0;st<b.__webglFramebuffer[J].length;st++)s.deleteFramebuffer(b.__webglFramebuffer[J][st]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const nt=L.textures;for(let J=0,st=nt.length;J<st;J++){const ot=n.get(nt[J]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(nt[J])}n.remove(L)}let W=0;function q(){W=0}function $(){return W}function ht(L){W=L}function St(){const L=W;return L>=i.maxTextures&&zt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,L}function Y(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ut(L,b){const G=n.get(L);if(L.isVideoTexture&&Me(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const nt=L.image;if(nt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(G,L,b);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+b)}function vt(L,b){const G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ge(G,L,b);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+b)}function bt(L,b){const G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ge(G,L,b);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+b)}function gt(L,b){const G=n.get(L);if(L.version>0&&G.__version!==L.version){Ie(G,L,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+b)}const Ot={[ci]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[Za]:s.MIRRORED_REPEAT},_e={[He]:s.NEAREST,[Qh]:s.NEAREST_MIPMAP_NEAREST,[Ks]:s.NEAREST_MIPMAP_LINEAR,[Le]:s.LINEAR,[ea]:s.LINEAR_MIPMAP_NEAREST,[fn]:s.LINEAR_MIPMAP_LINEAR},Dt={[nu]:s.NEVER,[Hc]:s.ALWAYS,[iu]:s.LESS,[kc]:s.LEQUAL,[su]:s.EQUAL,[Gc]:s.GEQUAL,[ru]:s.GREATER,[au]:s.NOTEQUAL};function Qt(L,b){if(b.type===_n&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Le||b.magFilter===ea||b.magFilter===Ks||b.magFilter===fn||b.minFilter===Le||b.minFilter===ea||b.minFilter===Ks||b.minFilter===fn)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Ot[b.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Ot[b.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Ot[b.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,_e[b.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,_e[b.minFilter]),b.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===He||b.minFilter!==Ks&&b.minFilter!==fn||b.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ne(L,b){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",I),C(b));const nt=b.source;let J=u.get(nt);J===void 0&&(J={},u.set(nt,J));const st=Y(b);if(st!==L.__cacheKey){J[st]===void 0&&(J[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),J[st].usedTimes++;const ot=J[L.__cacheKey];ot!==void 0&&(J[L.__cacheKey].usedTimes--,ot.usedTimes===0&&k(b)),L.__cacheKey=st,L.__webglTexture=J[st].texture}return G}function Wt(L,b,G){return Math.floor(Math.floor(L/G)/b)}function pe(L,b,G,nt){const st=L.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,G,nt,b.data);else{st.sort((N,j)=>N.start-j.start);let ot=0;for(let N=1;N<st.length;N++){const j=st[ot],K=st[N],lt=j.start+j.count,at=Wt(K.start,b.width,4),ct=Wt(j.start,b.width,4);K.start<=lt+1&&at===ct&&Wt(K.start+K.count-1,b.width,4)===at?j.count=Math.max(j.count,K.start+K.count-j.start):(++ot,st[ot]=K)}st.length=ot+1;const Z=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),it=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let N=0,j=st.length;N<j;N++){const K=st[N],lt=Math.floor(K.start/4),at=Math.ceil(K.count/4),ct=lt%b.width,At=Math.floor(lt/b.width),Bt=at,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,At),e.texSubImage2D(s.TEXTURE_2D,0,ct,At,Bt,rt,G,nt,b.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,it)}}function ge(L,b,G){let nt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=s.TEXTURE_3D);const J=ne(L,b),st=b.source;e.bindTexture(nt,L.__webglTexture,s.TEXTURE0+G);const ot=n.get(st);if(st.version!==ot.__version||J===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const rt=ee.getPrimaries(ee.workingColorSpace),Pt=b.colorSpace===ri?null:ee.getPrimaries(b.colorSpace),Vt=b.colorSpace===ri||rt===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=_(b.image,!1,i.maxTextureSize);Q=Ct(b,Q);const it=r.convert(b.format,b.colorSpace),N=r.convert(b.type);let j=w(b.internalFormat,it,N,b.normalized,b.colorSpace,b.isVideoTexture);Qt(nt,b);let K;const lt=b.mipmaps,at=b.isVideoTexture!==!0,ct=ot.__version===void 0||J===!0,At=st.dataReady,Bt=y(b,Q);if(b.isDepthTexture)j=v(b.format===ai,b.type),ct&&(at?e.texStorage2D(s.TEXTURE_2D,1,j,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,it,N,null));else if(b.isDataTexture)if(lt.length>0){at&&ct&&e.texStorage2D(s.TEXTURE_2D,Bt,j,lt[0].width,lt[0].height);for(let rt=0,Pt=lt.length;rt<Pt;rt++)K=lt[rt],at?At&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,it,N,K.data):e.texImage2D(s.TEXTURE_2D,rt,j,K.width,K.height,0,it,N,K.data);b.generateMipmaps=!1}else at?(ct&&e.texStorage2D(s.TEXTURE_2D,Bt,j,Q.width,Q.height),At&&pe(b,Q,it,N)):e.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,it,N,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,j,lt[0].width,lt[0].height,Q.depth);for(let rt=0,Pt=lt.length;rt<Pt;rt++)if(K=lt[rt],b.format!==an)if(it!==null)if(at){if(At)if(b.layerUpdates.size>0){const Vt=Vl(K.width,K.height,b.format,b.type);for(const ft of b.layerUpdates){const tt=K.data.subarray(ft*Vt/K.data.BYTES_PER_ELEMENT,(ft+1)*Vt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,ft,K.width,K.height,1,it,tt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,it,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,j,K.width,K.height,Q.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,it,N,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,j,K.width,K.height,Q.depth,0,it,N,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{at&&ct&&e.texStorage2D(s.TEXTURE_2D,Bt,j,lt[0].width,lt[0].height);for(let rt=0,Pt=lt.length;rt<Pt;rt++)K=lt[rt],b.format!==an?it!==null?at?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,it,K.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,j,K.width,K.height,0,K.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?At&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,it,N,K.data):e.texImage2D(s.TEXTURE_2D,rt,j,K.width,K.height,0,it,N,K.data)}else if(b.isDataArrayTexture)if(at){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,j,Q.width,Q.height,Q.depth),At)if(b.layerUpdates.size>0){const rt=Vl(Q.width,Q.height,b.format,b.type);for(const Pt of b.layerUpdates){const Vt=Q.data.subarray(Pt*rt/Q.data.BYTES_PER_ELEMENT,(Pt+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pt,Q.width,Q.height,1,it,N,Vt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,it,N,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,it,N,Q.data);else if(b.isData3DTexture)at?(ct&&e.texStorage3D(s.TEXTURE_3D,Bt,j,Q.width,Q.height,Q.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,it,N,Q.data)):e.texImage3D(s.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,it,N,Q.data);else if(b.isFramebufferTexture){if(ct)if(at)e.texStorage2D(s.TEXTURE_2D,Bt,j,Q.width,Q.height);else{let rt=Q.width,Pt=Q.height;for(let Vt=0;Vt<Bt;Vt++)e.texImage2D(s.TEXTURE_2D,Vt,j,rt,Pt,0,it,N,null),rt>>=1,Pt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),Q.parentNode!==rt){rt.appendChild(Q),d.add(b),rt.onpaint=Pt=>{const Vt=Pt.changedElements;for(const ft of d)Vt.includes(ft.image)&&(ft.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{const Vt=s.RGBA,ft=s.RGBA,tt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Vt,ft,tt,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(at&&ct){const rt=Ut(lt[0]);e.texStorage2D(s.TEXTURE_2D,Bt,j,rt.width,rt.height)}for(let rt=0,Pt=lt.length;rt<Pt;rt++)K=lt[rt],at?At&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,it,N,K):e.texImage2D(s.TEXTURE_2D,rt,j,it,N,K);b.generateMipmaps=!1}else if(at){if(ct){const rt=Ut(Q);e.texStorage2D(s.TEXTURE_2D,Bt,j,rt.width,rt.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it,N,Q)}else e.texImage2D(s.TEXTURE_2D,0,j,it,N,Q);S(b)&&b.mipmapsAutoUpdate===!0&&M(nt),ot.__version=st.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Ie(L,b,G){if(b.image.length!==6)return;const nt=ne(L,b),J=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);const st=n.get(J);if(J.version!==st.__version||nt===!0){e.activeTexture(s.TEXTURE0+G);const ot=ee.getPrimaries(ee.workingColorSpace),Z=b.colorSpace===ri?null:ee.getPrimaries(b.colorSpace),Q=b.colorSpace===ri||ot===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const it=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,j=[];for(let ft=0;ft<6;ft++)!it&&!N?j[ft]=_(b.image[ft],!0,i.maxCubemapSize):j[ft]=N?b.image[ft].image:b.image[ft],j[ft]=Ct(b,j[ft]);const K=j[0],lt=r.convert(b.format,b.colorSpace),at=r.convert(b.type);let ct=w(b.internalFormat,lt,at,b.normalized,b.colorSpace);const At=b.isVideoTexture!==!0,Bt=st.__version===void 0||nt===!0,rt=J.dataReady;let Pt=y(b,K);Qt(s.TEXTURE_CUBE_MAP,b);let Vt;if(b.isDepthTexture){if(ct=v(b.format===ai,b.type),Bt)if(At)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ct,K.width,K.height);else for(let ft=0;ft<6;ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ct,K.width,K.height,0,lt,at,null)}else if(it){At&&Bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ct,K.width,K.height);for(let ft=0;ft<6;ft++){Vt=j[ft].mipmaps;for(let tt=0;tt<Vt.length;tt++){const Lt=Vt[tt];b.format!==an?lt!==null?At?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,tt,0,0,Lt.width,Lt.height,lt,Lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,tt,ct,Lt.width,Lt.height,0,Lt.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,tt,0,0,Lt.width,Lt.height,lt,at,Lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,tt,ct,Lt.width,Lt.height,0,lt,at,Lt.data)}}}else{if(Vt=b.mipmaps,At&&Bt){Vt.length>0&&Pt++;const ft=Ut(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ct,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(N){At?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,j[ft].width,j[ft].height,lt,at,j[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ct,j[ft].width,j[ft].height,0,lt,at,j[ft].data);for(let tt=0;tt<Vt.length;tt++){const kt=Vt[tt].image[ft].image;At?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,tt+1,0,0,kt.width,kt.height,lt,at,kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,tt+1,ct,kt.width,kt.height,0,lt,at,kt.data)}}else{At?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,lt,at,j[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ct,lt,at,j[ft]);for(let tt=0;tt<Vt.length;tt++){const Lt=Vt[tt];At?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,tt+1,0,0,lt,at,Lt.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,tt+1,ct,lt,at,Lt.image[ft])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),st.__version=J.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function he(L,b,G,nt,J,st){const ot=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),Q=w(G.internalFormat,ot,Z,G.normalized,G.colorSpace),it=n.get(b),N=n.get(G);if(N.__renderTarget=b,!it.__hasExternalTextures){const j=Math.max(1,b.width>>st),K=Math.max(1,b.height>>st);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,st,Q,j,K,b.depth,0,ot,Z,null):e.texImage2D(J,st,Q,j,K,0,ot,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),dt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,J,N.__webglTexture,0,le(b)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,J,N.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function je(L,b,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),b.depthBuffer){const nt=b.depthTexture,J=nt&&nt.isDepthTexture?nt.type:null,st=v(b.stencilBuffer,J),ot=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;dt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(b),st,b.width,b.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(b),st,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,st,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,L)}else{const nt=b.textures;for(let J=0;J<nt.length;J++){const st=nt[J],ot=r.convert(st.format,st.colorSpace),Z=r.convert(st.type),Q=w(st.internalFormat,ot,Z,st.normalized,st.colorSpace);dt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(b),Q,b.width,b.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(b),Q,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Q,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(L,b,G){const nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=n.get(b.depthTexture);J.__renderTarget=b;const st=nt?b.depthTexture.image[0]:b.depthTexture.image;(!J.__webglTexture||st.width!==b.width||st.height!==b.height)&&(st.width=b.width,st.height=b.height,b.depthTexture.needsUpdate=!0),nt?gt(b.depthTexture,0):ut(b.depthTexture,0);const ot=J.__webglTexture,Z=le(b),Q=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,it=b.depthTexture.format===ai?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===hi)dt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,ot,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,ot,0);else if(b.depthTexture.format===ai)dt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,ot,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(L){const b=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const nt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){const J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",J)};nt.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=nt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Te(b.__webglFramebuffer[nt],L,nt);else L.texture.mipmaps.length>0?Te(b.__webglFramebuffer[0],L,0):Te(b.__webglFramebuffer,L,0);else if(G){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=s.createRenderbuffer(),je(b.__webglDepthbuffer[nt],L,!1);else{const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,st)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),je(b.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function We(L,b,G){const nt=n.get(L);b!==void 0&&he(nt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ve(L)}function Ae(L){const b=L.texture,G=n.get(L),nt=n.get(b);L.addEventListener("dispose",P),C(L);const J=L.textures,st=L.isWebGLCubeRenderTarget===!0,ot=J.length>1;if(ot||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=b.version,a.memory.textures++),st){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[Z][Q]=s.createFramebuffer()}else G.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)G.__webglFramebuffer[Z]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ot)for(let Z=0,Q=J.length;Z<Q;Z++){const it=n.get(J[Z]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&dt(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<J.length;Z++){const Q=J[Z];G.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);const it=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),j=w(Q.internalFormat,it,N,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),K=le(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,j,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),je(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)he(G.__webglFramebuffer[Z][Q],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else he(G.__webglFramebuffer[Z],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(b)?M(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let Z=0,Q=J.length;Z<Q;Z++){const it=J[Z],N=n.get(it);let j=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,N.__webglTexture),Qt(j,it),he(G.__webglFramebuffer,L,it,s.COLOR_ATTACHMENT0+Z,j,0),S(it)&&M(j)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),Qt(Z,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)he(G.__webglFramebuffer[Q],L,b,s.COLOR_ATTACHMENT0,Z,Q);else he(G.__webglFramebuffer,L,b,s.COLOR_ATTACHMENT0,Z,0);S(b)?M(Z):b.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ve(L)}function O(L){const b=L.textures;for(let G=0,nt=b.length;G<nt;G++){const J=b[G];if(S(J)&&J.mipmapsAutoUpdate===!0){const st=T(L),ot=n.get(J).__webglTexture;e.bindTexture(st,ot),M(st),e.unbindTexture()}}}const ze=[];function fe(L){if(L.samples>0){if(dt(L)===!1){const b=L.textures,G=L.width,nt=L.height;let J=s.COLOR_BUFFER_BIT;const st=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=n.get(L),Z=b.length>1;if(Z)for(let it=0;it<b.length;it++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let it=0;it<b.length;it++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[it]);const N=n.get(b[it]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,G,nt,0,0,G,nt,J,s.NEAREST),l===!0&&(ze.length=0,ze.push(s.COLOR_ATTACHMENT0+it),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ze.push(st),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let it=0;it<b.length;it++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,ot.__webglColorRenderbuffer[it]);const N=n.get(b[it]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const b=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function le(L){return Math.min(i.maxSamples,L.samples)}function dt(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Me(L){const b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Ct(L,b){const G=L.colorSpace,nt=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Fr&&G!==ri&&(ee.getTransfer(G)===me?(nt!==an||J!==cn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",G)),b}function Ut(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=q,this.getTextureUnits=$,this.setTextureUnits=ht,this.setTexture2D=ut,this.setTexture2DArray=vt,this.setTexture3D=bt,this.setTextureCube=gt,this.rebindTextures=We,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=dt,this.dispose=z}function cg(s,t){function e(n,i=ri){let r;const a=ee.getTransfer(i);if(n===cn)return s.UNSIGNED_BYTE;if(n===No)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return s.BYTE;if(n===Uc)return s.SHORT;if(n===Hs)return s.UNSIGNED_SHORT;if(n===Do)return s.INT;if(n===Nn)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===An)return s.HALF_FLOAT;if(n===zc)return s.ALPHA;if(n===Bc)return s.RGB;if(n===an)return s.RGBA;if(n===hi)return s.DEPTH_COMPONENT;if(n===ai)return s.DEPTH_STENCIL;if(n===Xr)return s.RED;if(n===Fo)return s.RED_INTEGER;if(n===Ai)return s.RG;if(n===Oo)return s.RG_INTEGER;if(n===zo)return s.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Lr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Ja||n===Qa||n===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===Nr||n===ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===to||n===eo)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===no)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===io)return r.COMPRESSED_R11_EAC;if(n===so)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===Mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ao)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===po)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===go)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===So||n===wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yo)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bo||n===Eo||n===Ur||n===To)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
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

}`;class dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new nh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:hg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fg extends Ci{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null;const x=typeof XRWebGLBinding<"u",m=new dg,g={},_=e.getContextAttributes();let S=null,M=null;const T=[],w=[],v=new yt;let y=null,C=null;const A=new gn;A.viewport=new oe;const I=new gn;I.viewport=new oe;const P=[A,I],U=new bd;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ut=T[Y];return ut===void 0&&(ut=new la,T[Y]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Y){let ut=T[Y];return ut===void 0&&(ut=new la,T[Y]=ut),ut.getGripSpace()},this.getHand=function(Y){let ut=T[Y];return ut===void 0&&(ut=new la,T[Y]=ut),ut.getHandSpace()};function B(Y){const ut=w.indexOf(Y.inputSource);if(ut===-1)return;const vt=T[ut];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,c||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",et);for(let Y=0;Y<T.length;Y++){const ut=w[Y];ut!==null&&(w[Y]=null,T[Y].disconnect(ut))}D=null,z=null,m.reset();for(const Y in g)delete g[Y];if(t.setRenderTarget(S),u=null,f=null,d=null,i=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),C!==null){const Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",k),i.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,bt=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?ai:hi,bt=_.stencil?rs:Nn);const Ot={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ot),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Dn(f.textureWidth,f.textureHeight,{format:an,type:cn,depthTexture:new ls(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Dn(u.framebufferWidth,u.framebufferHeight,{format:an,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Y){for(let ut=0;ut<Y.removed.length;ut++){const vt=Y.removed[ut],bt=w.indexOf(vt);bt>=0&&(w[bt]=null,T[bt].disconnect(vt))}for(let ut=0;ut<Y.added.length;ut++){const vt=Y.added[ut];let bt=w.indexOf(vt);if(bt===-1){for(let Ot=0;Ot<T.length;Ot++)if(Ot>=w.length){w.push(vt),bt=Ot;break}else if(w[Ot]===null){w[Ot]=vt,bt=Ot;break}if(bt===-1)break}const gt=T[bt];gt&&gt.connect(vt)}}function W(Y,ut){ut===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ut.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ut=Y.near,vt=Y.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),U.near=I.near=A.near=ut,U.far=I.far=A.far=vt,(D!==U.near||z!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,z=U.far),U.layers.mask=Y.layers.mask|6,A.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;const bt=Y.parent,gt=U.cameras;W(U,bt);for(let Ot=0;Ot<gt.length;Ot++)W(gt[Ot],bt);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,U,bt)};function q(Y,ut,vt){vt===null?Y.matrix.copy(ut.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ut.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ut.projectionMatrix),Y.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=as*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return g[Y]};let $=null;function ht(Y,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){const vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let bt=!1;vt.length!==U.cameras.length&&(U.cameras.length=0,bt=!0);for(let Dt=0;Dt<vt.length;Dt++){const Qt=vt[Dt];let ne=null;if(u!==null)ne=u.getViewport(Qt);else{const pe=d.getViewSubImage(f,Qt);ne=pe.viewport,Dt===0&&(t.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(M))}let Wt=P[Dt];Wt===void 0&&(Wt=new gn,Wt.layers.enable(Dt),Wt.viewport=new oe,P[Dt]=Wt),Wt.matrix.fromArray(Qt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Qt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ne.x,ne.y,ne.width,ne.height),Dt===0&&(U.matrix.copy(Wt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),bt===!0&&U.cameras.push(Wt)}const gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Dt=d.getDepthInformation(vt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,i.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Dt=0;Dt<vt.length;Dt++){const Qt=vt[Dt].camera;if(Qt){let ne=g[Qt];ne||(ne=new nh,g[Qt]=ne);const Wt=d.getCameraImage(Qt);ne.sourceTexture=Wt}}}}for(let vt=0;vt<T.length;vt++){const bt=w[vt],gt=T[vt];bt!==null&&gt!==void 0&&gt.update(bt,ut,c||a)}$&&$(Y,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}const St=new uh;St.setAnimationLoop(ht),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}}const pg=new Zt,yh=new Gt;yh.set(-1,0,0,0,1,0,0,0,1);function mg(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ah(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=t.get(g),S=_.envMap,M=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gg(s,t,e,n){let i={},r={};function a(_,S){const M=S.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,S){let M=i[_.id];M===void 0&&(p(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",m));const T=S.program;n.updateUBOMapping(_,T);const w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){const S=s.createBuffer(),M=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(_){const S=i[_.id],M=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,v=M.length;w<v;w++){const y=M[w];if(Array.isArray(y))for(let C=0,A=y.length;C<A;C++)h(y[C],w,C,T);else h(y,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,S,M,T){if(f(_,S,M,T)===!0){const w=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let C=0;C<v.length;C++){const A=v[C],I=x(A,!0);d(A,_.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function d(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function f(_,S,M,T){const w=_.value,v=S+"_"+M;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);const y=T[v];let C=!1;for(let A=0;A<w.length;A++)u(w[A],y,A)===!0&&(C=!0);return C}return u(w,T,v)}function u(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{const T=S[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){const S=_.uniforms;let M=0;const T=16;for(let v=0,y=S.length;v<y;v++){const C=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,I=C.length;A<I;A++){const P=C[A],U=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(S[v])||Array.isArray(P.value);let z=M;for(let k=0,et=U.length;k<et;k++){const W=U[k],q=x(W,D),$=M%T,ht=$%q.boundary,St=$+ht;M+=ht,St!==0&&T-St<q.storage&&(M+=T-St),k===0&&(z=M),M+=q.storage}const B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((M-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}const w=M%T;return w>0&&(M+=T-w),_.__size=M,_.__cache={},this}function x(_,S){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const S=_.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(const _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:g}}const xg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cn=null;function vg(){return Cn===null&&(Cn=new li(xg,16,16,Ai,An),Cn.name="DFG_LUT",Cn.minFilter=Le,Cn.magFilter=Le,Cn.wrapS=En,Cn.wrapT=En,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}class _g{constructor(t={}){const{canvas:e=lu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=u,m=new Set([zo,Oo,Fo]),g=new Set([cn,Nn,Hs,rs,No,Uo]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,w=null;const v=[],y=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,P=null,U=null,D=null,z=null;this._outputColorSpace=De;let B=0,k=0,et=null,W=-1,q=null;const $=new oe,ht=new oe;let St=null;const Y=new Nt(0);let ut=0,vt=e.width,bt=e.height,gt=1,Ot=null,_e=null;const Dt=new oe(0,0,vt,bt),Qt=new oe(0,0,vt,bt);let ne=!1;const Wt=new os,pe=new Wo;let ge=!1,Ie=!1;const he=new Zt,je=new R,Te=new oe,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function Ae(){return et===null?gt:1}let O=n;function ze(E,F){return e.getContext(E,F)}let fe,le,dt,Me,Ct,Ut,L,b,G,nt,J,st,ot,Z,Q,it,N,j,K,lt,at,ct,At;try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lo}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),O===null){const F="webgl2";if(O=ze(F,E),O===null)throw ze(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(E){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),ce("WebGLRenderer: "+E.message),E}function Bt(){fe=new S0(O),fe.init(),at=new cg(O,fe),le=new u0(O,fe,t,at),dt=new og(O,fe),le.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),U=O.createFramebuffer(),D=O.createFramebuffer(),z=O.createFramebuffer(),Me=new E0(O),Ct=new Ym,Ut=new lg(O,fe,dt,Ct,le,at,Me),L=new y0(A),b=new Td(O),ct=new c0(O,b),G=new w0(O,b,Me,ct),nt=new A0(O,G,b,ct,Me),j=new T0(O,le,Ut),Q=new d0(Ct),J=new qm(A,L,fe,le,ct,Q),st=new mg(A,Ct),ot=new Zm,Z=new eg(fe),N=new l0(A,L,dt,nt,p,l),it=new ag(A,nt,le),At=new gg(O,Me,le,dt),K=new h0(O,fe,Me),lt=new b0(O,fe,Me),Me.programs=J.programs,A.capabilities=le,A.extensions=fe,A.properties=Ct,A.renderLists=ot,A.shadowMap=it,A.state=dt,A.info=Me}x!==cn&&(C=new C0(x,e.width,e.height,o,i,r));const rt=new fg(A,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(E){E!==void 0&&(gt=E,this.setSize(vt,bt,!1))},this.getSize=function(E){return E.set(vt,bt)},this.setSize=function(E,F,X=!0){if(rt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=E,bt=F,e.width=Math.floor(E*gt),e.height=Math.floor(F*gt),X===!0&&(e.style.width=E+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(vt*gt,bt*gt).floor()},this.setDrawingBufferSize=function(E,F,X){vt=E,bt=F,gt=X,e.width=Math.floor(E*X),e.height=Math.floor(F*X),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===cn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(Dt)},this.setViewport=function(E,F,X,H){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,F,X,H),dt.viewport($.copy(Dt).multiplyScalar(Ae()).round())},this.getScissor=function(E){return E.copy(Qt)},this.setScissor=function(E,F,X,H){E.isVector4?Qt.set(E.x,E.y,E.z,E.w):Qt.set(E,F,X,H),dt.scissor(ht.copy(Qt).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){dt.setScissorTest(ne=E)},this.setOpaqueSort=function(E){Ot=E},this.setTransparentSort=function(E){_e=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,X=!0){let H=0;if(E){let V=!1;if(et!==null){const mt=et.texture.format;V=m.has(mt)}if(V){const mt=et.texture.type,wt=g.has(mt),pt=N.getClearColor(),Mt=N.getClearAlpha(),Rt=pt.r,Ht=pt.g,Kt=pt.b;wt?(_[0]=Rt,_[1]=Ht,_[2]=Kt,_[3]=Mt,O.clearBufferuiv(O.COLOR,0,_)):(S[0]=Rt,S[1]=Ht,S[2]=Kt,S[3]=Mt,O.clearBufferiv(O.COLOR,0,S))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),N.dispose(),ot.dispose(),Z.dispose(),Ut.dispose(),Ct.dispose(),L.dispose(),nt.dispose(),G.dispose(),ct.dispose(),At.dispose(),J.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",ds),rt.removeEventListener("sessionend",tl),fi.stop()};function Pt(E){E.preventDefault(),Br("WebGLRenderer: Context Lost."),I=!0}function Vt(){Br("WebGLRenderer: Context Restored."),I=!1;const E=Me.autoReset,F=it.enabled,X=it.autoUpdate,H=it.needsUpdate,V=it.type;Bt(),Me.autoReset=E,it.enabled=F,it.autoUpdate=X,it.needsUpdate=H,it.type=V}function ft(E){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function tt(E){const F=E.target;F.removeEventListener("dispose",tt),Lt(F)}function Lt(E){kt(E),Ct.remove(E)}function kt(E){const F=Ct.get(E).programs;F!==void 0&&(F.forEach(function(X){J.releaseProgram(X)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,H,V,mt){F===null&&(F=Ve);const wt=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=Th(E,F,X,H,V);dt.setMaterial(H,wt);let Mt=X.index,Rt=1;if(H.wireframe===!0){if(Mt=G.getWireframeAttribute(X),Mt===void 0)return;Rt=2}const Ht=X.drawRange,Kt=X.attributes.position;let Et=Ht.start*Rt,Jt=(Ht.start+Ht.count)*Rt;mt!==null&&(Et=Math.max(Et,mt.start*Rt),Jt=Math.min(Jt,(mt.start+mt.count)*Rt)),Mt!==null?(Et=Math.max(Et,0),Jt=Math.min(Jt,Mt.count)):Kt!=null&&(Et=Math.max(Et,0),Jt=Math.min(Jt,Kt.count));const Ce=Jt-Et;if(Ce<0||Ce===1/0)return;ct.setup(V,H,pt,X,Mt);let ye,xe=K;if(Mt!==null&&(ye=b.get(Mt),xe=lt,xe.setIndex(ye)),V.isMesh)H.wireframe===!0?(dt.setLineWidth(H.wireframeLinewidth*Ae()),xe.setMode(O.LINES)):xe.setMode(O.TRIANGLES);else if(V.isLine){let qe=H.linewidth;qe===void 0&&(qe=1),dt.setLineWidth(qe*Ae()),V.isLineSegments?xe.setMode(O.LINES):V.isLineLoop?xe.setMode(O.LINE_LOOP):xe.setMode(O.LINE_STRIP)}else V.isPoints?xe.setMode(O.POINTS):V.isSprite&&xe.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))xe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qe=V._multiDrawStarts,Tt=V._multiDrawCounts,tn=V._multiDrawCount,ue=Mt?b.get(Mt).bytesPerElement:1,pi=Ct.get(H).currentProgram.getUniforms();for(let Ye=0;Ye<tn;Ye++)pi.setValue(O,"_gl_DrawID",Ye),xe.render(qe[Ye]/ue,Tt[Ye])}else if(V.isInstancedMesh)xe.renderInstances(Et,Ce,V.count);else if(X.isInstancedBufferGeometry){const qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,qe);xe.renderInstances(Et,Ce,Tt)}else xe.render(Et,Ce)};function jt(E,F,X,H){P!==null&&E.isNodeMaterial&&P.setObject(H,E),ge===!0&&Q.setState(E,X,!1),E.transparent===!0&&E.side===rn&&E.forceSinglePass===!1?(E.side=Je,E.needsUpdate=!0,fs(E,F,H),E.side=Ti,E.needsUpdate=!0,fs(E,F,H),E.side=rn):fs(E,F,H)}this.compile=function(E,F,X=null){X===null&&(X=E),P!==null&&P.renderStart(E,F,X),w=Z.get(X),w.init(F),y.push(w),X.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),E!==X&&E.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Ie=this.localClippingEnabled,ge=Q.init(this.clippingPlanes,Ie),ge===!0&&Q.setGlobalState(this.clippingPlanes,F),P!==null&&it.render(w.state.shadowsArray,X,F);const H=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const mt=V.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){const pt=mt[wt];jt(pt,X,F,V),H.add(pt)}else jt(mt,X,F,V),H.add(mt)}),w=y.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(E,F,X=null){const H=this.compile(E,F,X);return new Promise(V=>{function mt(){if(H.forEach(function(wt){const Mt=Ct.get(wt).currentProgram;(Mt===void 0||Mt.isReady())&&H.delete(wt)}),H.size===0){V(E);return}setTimeout(mt,10)}fe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ie=null;function se(E){ie&&ie(E)}function ds(){fi.stop()}function tl(){fi.start()}const fi=new uh;fi.setAnimationLoop(se),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(E){ie=E,rt.setAnimationLoop(E),E===null?fi.stop():fi.start()},rt.addEventListener("sessionstart",ds),rt.addEventListener("sessionend",tl),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(E,F);const X=rt.enabled===!0&&rt.isPresenting===!0,H=C!==null&&(et===null||X)&&C.begin(A,et);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,F,et),w=Z.get(E,y.length),w.init(F),w.state.textureUnits=Ut.getTextureUnits(),y.push(w),he.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?pe.setFromArrayCamera(F):Wt.setFromProjectionMatrix(he,Tn,F.reversedDepth),Ie=this.localClippingEnabled,ge=Q.init(this.clippingPlanes,Ie),T=ot.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const wt=A.xr.getDepthSensingMesh();wt!==null&&Qr(wt,F,-1/0,A.sortObjects)}Qr(E,F,0,A.sortObjects),T.finish(),P!==null&&P.updateLights(w.state.lightsArray),A.sortObjects===!0&&T.sort(Ot,_e),We=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,We&&N.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ge===!0&&Q.beginShadows();const V=w.state.shadowsArray;if(it.render(V,E,F),ge===!0&&Q.endShadows(),(H&&C.hasRenderPass())===!1){const wt=T.opaque,pt=T.transmissive;if(w.setupLights(),F.isArrayCamera){const Mt=F.cameras;if(pt.length>0)for(let Rt=0,Ht=Mt.length;Rt<Ht;Rt++){const Kt=Mt[Rt];nl(wt,pt,E,Kt)}We&&N.render(E);for(let Rt=0,Ht=Mt.length;Rt<Ht;Rt++){const Kt=Mt[Rt];el(T,E,Kt,Kt.viewport)}}else pt.length>0&&nl(wt,pt,E,F),We&&N.render(E),el(T,E,F)}et!==null&&k===0&&(Ut.updateMultisampleRenderTarget(et),Ut.updateRenderTargetMipmap(et)),H&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,F),ct.resetDefaultState(),W=-1,q=null,y.pop(),y.length>0?(w=y[y.length-1],Ut.setTextureUnits(w.state.textureUnits),ge===!0&&Q.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,P!==null&&P.renderEnd()};function Qr(E,F,X,H){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const wt=F.isArrayCamera?pe:Wt;if(!E.frustumCulled||E.intersectsFrustum(wt)){H&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(he);const pt=nt.update(E),Mt=E.material;Mt.visible&&T.push(E,pt,Mt,X,Te.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){const wt=F.isArrayCamera?pe:Wt;if(!E.frustumCulled||E.intersectsFrustum(wt)){const pt=nt.update(E),Mt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Te.copy(pt.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(he)),Array.isArray(Mt)){const Rt=pt.groups;for(let Ht=0,Kt=Rt.length;Ht<Kt;Ht++){const Et=Rt[Ht],Jt=Mt[Et.materialIndex];Jt&&Jt.visible&&T.push(E,pt,Jt,X,Te.z,Et,F)}}else Mt.visible&&T.push(E,pt,Mt,X,Te.z,null,F)}}}const mt=E.children;for(let wt=0,pt=mt.length;wt<pt;wt++)Qr(mt[wt],F,X,H)}function el(E,F,X,H){const{opaque:V,transmissive:mt,transparent:wt}=E;w.setupLightsView(X),ge===!0&&Q.setGlobalState(A.clippingPlanes,X),H&&dt.viewport($.copy(H)),V.length>0&&$s(V,F,X),mt.length>0&&$s(mt,F,X),wt.length>0&&$s(wt,F,X),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function nl(E,F,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){const Et=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Dn(1,1,{generateMipmaps:!0,type:Et?An:cn,minFilter:fn,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}const mt=w.state.transmissionRenderTarget[H.id],wt=H.viewport||$;mt.setSize(wt.z*A.transmissionResolutionScale,wt.w*A.transmissionResolutionScale);const pt=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Rt=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor(Y),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),We&&N.render(X);const Ht=A.toneMapping;A.toneMapping=$n;const Kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),ge===!0&&Q.setGlobalState(A.clippingPlanes,H),$s(E,X,H),Ut.updateMultisampleRenderTarget(mt),Ut.updateRenderTargetMipmap(mt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Jt=0,Ce=F.length;Jt<Ce;Jt++){const ye=F[Jt],{object:xe,geometry:qe,material:Tt,group:tn}=ye;if(Tt.side===rn&&xe.layers.test(H.layers)){const ue=Tt.side;Tt.side=Je,Tt.needsUpdate=!0,il(xe,X,H,qe,Tt,tn),Tt.side=ue,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(Ut.updateMultisampleRenderTarget(mt),Ut.updateRenderTargetMipmap(mt))}A.setRenderTarget(pt,Mt,Rt),A.setClearColor(Y,ut),Kt!==void 0&&(H.viewport=Kt),A.toneMapping=Ht}function $s(E,F,X){const H=F.isScene===!0?F.overrideMaterial:null;for(let V=0,mt=E.length;V<mt;V++){const wt=E[V],{object:pt,geometry:Mt,group:Rt}=wt;let Ht=wt.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),pt.layers.test(X.layers)&&il(pt,F,X,Mt,Ht,Rt)}}function il(E,F,X,H,V,mt){P!==null&&V.isNodeMaterial&&P.setObject(E,V),E.onBeforeRender(A,F,X,H,V,mt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,F,X,H,E,mt),V.transparent===!0&&V.side===rn&&V.forceSinglePass===!1?(V.side=Je,V.needsUpdate=!0,A.renderBufferDirect(X,F,H,V,E,mt),V.side=Ti,V.needsUpdate=!0,A.renderBufferDirect(X,F,H,V,E,mt),V.side=rn):A.renderBufferDirect(X,F,H,V,E,mt),E.onAfterRender(A,F,X,H,V,mt)}function sl(E){let F=0;for(const X of E)X.texture!==null&&F++;return F}function fs(E,F,X){F.isScene!==!0&&(F=Ve);const H=Ct.get(E),V=w.state.lights,mt=w.state.shadowsArray,wt=V.state.version,pt=J.getParameters(E,V.state,mt,F,X,w.state.lightProbeGridArray),Mt=J.getProgramCacheKey(pt);let Rt=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;const Ht=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=L.get(E.envMap||H.environment,Ht),H.envMapRotation=H.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Rt===void 0&&(E.addEventListener("dispose",tt),Rt=new Map,H.programs=Rt,H.programVariants=new Map);let Kt=Rt.get(Mt);if(Kt!==void 0){if(H.currentProgram===Kt&&H.lightsStateVersion===wt)return al(E,pt),Kt}else pt.uniforms=J.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,X,pt),E.onBeforeCompile(pt,A),Kt=J.acquireProgram(pt,Mt),Rt.set(Mt,Kt),H.uniforms=pt.uniforms;const Et=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=Q.uniform),al(E,pt),H.needsLights=Rh(E),H.lightsStateVersion=wt,H.needsLights&&(Et.ambientLightColor.value=V.state.ambient,Et.lightProbe.value=V.state.probe,Et.sunLights.value=V.state.sun,Et.sunLightShadows.value=V.state.sunShadow,Et.directionalLights.value=V.state.directional,Et.directionalLightShadows.value=V.state.directionalShadow,Et.spotLights.value=V.state.spot,Et.spotLightShadows.value=V.state.spotShadow,Et.rectAreaLights.value=V.state.rectArea,Et.ltc_1.value=V.state.rectAreaLTC1,Et.ltc_2.value=V.state.rectAreaLTC2,Et.pointLights.value=V.state.point,Et.pointLightShadows.value=V.state.pointShadow,Et.hemisphereLights.value=V.state.hemi,Et.sunShadowMatrix.value=V.state.sunShadowMatrix,Et.sunShadowCascade.value=V.state.sunShadowCascade,Et.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Et.spotLightMatrix.value=V.state.spotLightMatrix,Et.spotLightMap.value=V.state.spotLightMap,Et.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=sl(w.state.lightProbeGridArray),H.currentProgram=Kt,H.uniformsList=null,Kt}function Eh(E,F,X,H,V){const mt=Ct.get(E),wt=mt.currentProgram.id+","+H+","+V;let pt=mt.programVariants.get(wt);return pt===void 0?(pt=fs(E,F,X),mt.programVariants.set(wt,pt)):(mt.currentProgram=pt,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=V),pt}function rl(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function al(E,F){const X=Ct.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Th(E,F,X,H,V){F.isScene!==!0&&(F=Ve),Ut.resetTextureUnits();const mt=F.fog,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,pt=et===null?A.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ee.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Rt=L.get(H.envMap||wt,Mt),Ht=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Kt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Et=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,Ce=!!X.morphAttributes.color;let ye=$n;H.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ye=A.toneMapping);const xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,qe=xe!==void 0?xe.length:0,Tt=Ct.get(H),tn=w.state.lights;if(ge===!0&&(Ie===!0||E!==q)){const Re=E===q&&H.id===W;Q.setState(H,E,Re)}let ue=!1,pi=!1;H.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==tn.state.version||V.isBatchedMesh&&Tt.batching===!1||!V.isBatchedMesh&&Tt.batching===!0||V.isBatchedMesh&&Tt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Tt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Tt.instancing===!1||!V.isInstancedMesh&&Tt.instancing===!0||V.isSkinnedMesh&&Tt.skinning===!1||!V.isSkinnedMesh&&Tt.skinning===!0||V.isInstancedMesh&&Tt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Tt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Tt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Tt.instancingMorph===!1&&V.morphTexture!==null||Tt.envMap!==Rt||H.fog===!0&&Tt.fog!==mt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Q.numPlanes||Tt.numIntersection!==Q.numIntersection)||Tt.vertexAlphas!==Ht||Tt.vertexTangents!==Kt||Tt.morphTargets!==Et||Tt.morphNormals!==Jt||Tt.morphColors!==Ce||Tt.morphTargetsCount!==qe||Tt.numLightProbeGrids!==sl(w.state.lightProbeGridArray)?ue=!0:(Tt.outputColorSpace!==pt||Tt.toneMapping!==ye)&&(pi=!0):(ue=!0,Tt.__version=H.version);let Ye=Tt.currentProgram;(ue===!0||pi===!0)&&(Ye=pi===!0?Eh(H,F,V,pt,ye):fs(H,F,V),P&&H.isNodeMaterial&&P.onUpdateProgram(H,Ye,Tt));let Zs=!1,Jn=!1,mi=!1;const re=Ye.getUniforms(),Xe=Tt.uniforms;if(dt.useProgram(Ye.program)&&(Zs=!0,Jn=!0,mi=!0),H.id!==W&&(W=H.id,Jn=!0),Zs||q!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),re.setValue(O,"projectionMatrix",E.projectionMatrix),re.setValue(O,"viewMatrix",E.matrixWorldInverse);const Be=re.map.cameraPosition;Be!==void 0&&Be.setValue(O,je.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&re.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&re.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Jn=!0,mi=!0)}if(Tt.needsLights&&(tn.state.sunShadowMap.length>0&&re.setValue(O,"sunShadowMap",tn.state.sunShadowMap,Ut),tn.state.directionalShadowMap.length>0&&re.setValue(O,"directionalShadowMap",tn.state.directionalShadowMap,Ut),tn.state.spotShadowMap.length>0&&re.setValue(O,"spotShadowMap",tn.state.spotShadowMap,Ut),tn.state.pointShadowMap.length>0&&re.setValue(O,"pointShadowMap",tn.state.pointShadowMap,Ut)),V.isSkinnedMesh){re.setOptional(O,V,"bindMatrix"),re.setOptional(O,V,"bindMatrixInverse");const Re=V.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),re.setValue(O,"boneTexture",Re.boneTexture,Ut))}V.isBatchedMesh&&(re.setOptional(O,V,"batchingTexture"),re.setValue(O,"batchingTexture",V._matricesTexture,Ut),re.setOptional(O,V,"batchingIdTexture"),re.setValue(O,"batchingIdTexture",V._indirectTexture,Ut),re.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&re.setValue(O,"batchingColorTexture",V._colorsTexture,Ut));const yn=X.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&j.update(V,X,Ye),(Jn||Tt.receiveShadow!==V.receiveShadow)&&(Tt.receiveShadow=V.receiveShadow,re.setValue(O,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Xe.envMapIntensity.value=F.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=vg()),Jn){if(re.setValue(O,"toneMappingExposure",A.toneMappingExposure),Tt.needsLights&&Ah(Xe,mi),mt&&H.fog===!0&&st.refreshFogUniforms(Xe,mt),st.refreshMaterialUniforms(Xe,H,gt,bt,w.state.transmissionRenderTarget[E.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){const Re=M;let Be=0;for(const Fn of w.state.lightProbeGridArray)Fn.texture!==null&&(Re.textures[Be]=Fn.texture,Re.min[Be]=Fn.boundingBox.min,Re.max[Be]=Fn.boundingBox.max,Re.resolution[Be]=Fn.resolution,Be++);for(const Fn in Re)Re[Fn].length=Be;Xe.probesSH.value=Re.textures,Xe.probesMin.value=Re.min,Xe.probesMax.value=Re.max,Xe.probesResolution.value=Re.resolution}Ir.upload(O,rl(Tt),Xe,Ut)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ir.upload(O,rl(Tt),Xe,Ut),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&re.setValue(O,"center",V.center),re.setValue(O,"modelViewMatrix",V.modelViewMatrix),re.setValue(O,"normalMatrix",V.normalMatrix),re.setValue(O,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const Re=H.uniformsGroups;for(let Be=0,Fn=Re.length;Be<Fn;Be++){const ll=Re[Be];At.update(ll,Ye),At.bind(ll,Ye)}}return Ye}function Ah(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Rh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(E,F,X){const H=Ct.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ct.get(E.texture).__webglTexture=F,Ct.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const X=Ct.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,X=0){et=E,B=F,k=X;let H=null,V=!1,mt=!1;if(E){const pt=Ct.get(E);if(pt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(O.FRAMEBUFFER,pt.__webglFramebuffer),$.copy(E.viewport),ht.copy(E.scissor),St=E.scissorTest,dt.viewport($),dt.scissor(ht),dt.setScissorTest(St),W=-1;return}else if(pt.__webglFramebuffer===void 0)Ut.setupRenderTarget(E);else if(pt.__hasExternalTextures)Ut.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ht=E.depthTexture;if(pt.__boundDepthTexture!==Ht){if(Ht!==null&&Ct.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(E)}}const Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);const Rt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Rt[F])?H=Rt[F][X]:H=Rt[F],V=!0):E.samples>0&&Ut.useMultisampledRTT(E)===!1?H=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Rt)?H=Rt[X]:H=Rt,$.copy(E.viewport),ht.copy(E.scissor),St=E.scissorTest}else $.copy(Dt).multiplyScalar(gt).floor(),ht.copy(Qt).multiplyScalar(gt).floor(),St=ne;if(X!==0&&(H=U),dt.bindFramebuffer(O.FRAMEBUFFER,H)&&dt.drawBuffers(E,H),dt.viewport($),dt.scissor(ht),dt.setScissorTest(St),V){const pt=Ct.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,X)}else if(mt){const pt=F;for(let Mt=0;Mt<E.textures.length;Mt++){const Rt=Ct.get(E.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,Rt.__webglTexture,X,pt)}}else if(E!==null&&X!==0){const pt=Ct.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pt.__webglTexture,X)}W=-1};function ol(E){const F=Ct.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=le.textureFormatReadable(E.format),F.__typeReadable=le.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,X,H,V,mt,wt,pt=0){if(!(E&&E.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){dt.bindFramebuffer(O.FRAMEBUFFER,Mt);try{const Rt=E.textures[pt],Ht=Rt.format,Kt=Rt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pt);const Et=ol(Rt);if(Et.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-H&&X>=0&&X<=E.height-V&&O.readPixels(F,X,H,V,at.convert(Ht),at.convert(Kt),mt)}finally{const Rt=et!==null?Ct.get(et).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,H,V,mt,wt,pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(F>=0&&F<=E.width-H&&X>=0&&X<=E.height-V){dt.bindFramebuffer(O.FRAMEBUFFER,Mt);const Rt=E.textures[pt],Ht=Rt.format,Kt=Rt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pt);const Et=ol(Rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Jt),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(F,X,H,V,at.convert(Ht),at.convert(Kt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ce=et!==null?Ct.get(et).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,Ce);const ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await cu(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Jt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Jt),O.deleteSync(ye),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,X=0){const H=Math.pow(2,-X),V=Math.floor(E.image.width*H),mt=Math.floor(E.image.height*H),wt=F!==null?F.x:0,pt=F!==null?F.y:0;Ut.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,wt,pt,V,mt),dt.unbindTexture()},this.copyTextureToTexture=function(E,F,X=null,H=null,V=0,mt=0){let wt,pt,Mt,Rt,Ht,Kt,Et,Jt,Ce;const ye=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(X!==null)wt=X.max.x-X.min.x,pt=X.max.y-X.min.y,Mt=X.isBox3?X.max.z-X.min.z:1,Rt=X.min.x,Ht=X.min.y,Kt=X.isBox3?X.min.z:0;else{const re=Math.pow(2,-V);wt=Math.floor(ye.width*re),pt=Math.floor(ye.height*re),E.isDataArrayTexture?Mt=ye.depth:E.isData3DTexture?Mt=Math.floor(ye.depth*re):Mt=1,Rt=0,Ht=0,Kt=0}H!==null?(Et=H.x,Jt=H.y,Ce=H.z):(Et=0,Jt=0,Ce=0);const xe=at.convert(F.format),qe=at.convert(F.type);let Tt;F.isData3DTexture?(Ut.setTexture3D(F,0),Tt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ut.setTexture2DArray(F,0),Tt=O.TEXTURE_2D_ARRAY):(Ut.setTexture2D(F,0),Tt=O.TEXTURE_2D),dt.activeTexture(O.TEXTURE0),dt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),dt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),dt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const tn=dt.getParameter(O.UNPACK_ROW_LENGTH),ue=dt.getParameter(O.UNPACK_IMAGE_HEIGHT),pi=dt.getParameter(O.UNPACK_SKIP_PIXELS),Ye=dt.getParameter(O.UNPACK_SKIP_ROWS),Zs=dt.getParameter(O.UNPACK_SKIP_IMAGES);dt.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Rt),dt.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,Kt);const Jn=E.isDataArrayTexture||E.isData3DTexture,mi=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const re=Ct.get(E),Xe=Ct.get(F),yn=Ct.get(re.__renderTarget),Re=Ct.get(Xe.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,yn.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Be=0;Be<Mt;Be++)Jn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,V,Kt+Be),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(F).__webglTexture,mt,Ce+Be)),O.blitFramebuffer(Rt,Ht,Rt+wt,Ht+pt,Et,Jt,Et+wt,Jt+pt,O.DEPTH_BUFFER_BIT,O.NEAREST);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Ct.has(E)){const re=Ct.get(E),Xe=Ct.get(F);dt.bindFramebuffer(O.READ_FRAMEBUFFER,D),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let yn=0;yn<Mt;yn++)Jn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,V,Kt+yn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,V),mi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,mt,Ce+yn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xe.__webglTexture,mt),V!==0?O.blitFramebuffer(Rt,Ht,Rt+wt,Ht+pt,Et,Jt,Et+wt,Jt+pt,O.COLOR_BUFFER_BIT,O.NEAREST):mi?O.copyTexSubImage3D(Tt,mt,Et,Jt,Ce+yn,Rt,Ht,wt,pt):O.copyTexSubImage2D(Tt,mt,Et,Jt,Rt,Ht,wt,pt);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else mi?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Tt,mt,Et,Jt,Ce,wt,pt,Mt,xe,qe,ye.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Tt,mt,Et,Jt,Ce,wt,pt,Mt,xe,ye.data):O.texSubImage3D(Tt,mt,Et,Jt,Ce,wt,pt,Mt,xe,qe,ye):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,Et,Jt,wt,pt,xe,qe,ye.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,Et,Jt,ye.width,ye.height,xe,ye.data):O.texSubImage2D(O.TEXTURE_2D,mt,Et,Jt,wt,pt,xe,qe,ye);dt.pixelStorei(O.UNPACK_ROW_LENGTH,tn),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,pi),dt.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,Zs),mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Tt),dt.unbindTexture()},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&Ut.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ut.setTextureCube(E,0):E.isData3DTexture?Ut.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ut.setTexture2DArray(E,0):Ut.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){B=0,k=0,et=null,dt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}async function Mg(s){const t=new DecompressionStream("deflate"),e=new Blob([s]).stream().pipeThrough(t);return new Uint8Array(await new Response(e).arrayBuffer())}async function Pa(s){const t=new Uint8Array(s),e=new DataView(s);let n=8,i=0,r=0,a=8,o=0;const l=[];let c=0;for(;n<t.length;){const _=e.getUint32(n),S=String.fromCharCode(t[n+4],t[n+5],t[n+6],t[n+7]);if(S==="IHDR")i=e.getUint32(n+8),r=e.getUint32(n+12),a=t[n+16],o=t[n+17];else if(S==="IDAT")l.push(t.subarray(n+8,n+8+_)),c+=_;else if(S==="IEND")break;n+=12+_}const h=new Uint8Array(c);let d=0;for(const _ of l)h.set(_,d),d+=_.length;const f=await Mg(h),u=o===2?3:o===6?4:o===4?2:1,p=Math.max(1,a/8*u),x=Math.ceil(i*u*a/8),m=new Uint8Array(x*r);let g=new Uint8Array(x);for(let _=0;_<r;_++){const S=f[_*(x+1)],M=_*(x+1)+1,T=m.subarray(_*x,(_+1)*x);for(let w=0;w<x;w++){const v=f[M+w],y=w>=p?T[w-p]:0,C=g[w],A=w>=p?g[w-p]:0;let I;switch(S){case 0:I=v;break;case 1:I=v+y;break;case 2:I=v+C;break;case 3:I=v+(y+C>>1);break;default:{const P=y+C-A,U=Math.abs(P-y),D=Math.abs(P-C),z=Math.abs(P-A);I=v+(U<=D&&U<=z?y:D<=z?C:A)}}T[w]=I&255}g=T}if(a===16){const _=new Uint16Array(i*r*u);for(let S=0;S<_.length;S++)_[S]=m[S*2]<<8|m[S*2+1];return{width:i,height:r,channels:u,bitDepth:a,data:_}}return{width:i,height:r,channels:u,bitDepth:a,data:m}}async function yg(s,t){const e=await fetch(s);if(!e.ok)throw new Error(`Could not load ${s} (${e.status})`);const n=Number(e.headers.get("content-length"))||0;if(!e.body||!e.body.getReader){const c=await e.arrayBuffer();return t&&t(c.byteLength,c.byteLength),c}const i=e.body.getReader(),r=[];let a=0;for(;;){const{done:c,value:h}=await i.read();if(c)break;r.push(h),a+=h.length,t&&t(a,n)}const o=new Uint8Array(a);let l=0;for(const c of r)o.set(c,l),l+=c.length;return o.buffer}class Sg{async load(t,e){const n=["world.json","height.png","ao.png","flow.png"],i=[3e3,11e5,42e4,4e5],r=[0,0,0,0],a=()=>e&&e(r.reduce((p,x)=>p+x,0)/i.reduce((p,x)=>p+x,0)),o=await Promise.all(n.map((p,x)=>yg(t+p,(m,g)=>{r[x]=m,g&&(i[x]=g),a()})));this.meta=JSON.parse(new TextDecoder().decode(o[0]));const[l,c,h]=await Promise.all([Pa(o[1]),Pa(o[2]),Pa(o[3])]),d=this.meta;this.N=d.N,this.cell=d.cell,this.size=d.size,this.half=d.size/2;const f=this.N;this.heights=new Float32Array(f*f);const u=(d.hMax-d.hMin)/65535;for(let p=0;p<f*f;p++)this.heights[p]=d.hMin+l.data[p]*u;return this.ao=c.data,this.flow=h.data,this.boxes=[],this.cylinders=[],this.treeGrid=null,this}terrainHeight(t,e){const n=this.N;let i=(t+this.half)/this.cell,r=(e+this.half)/this.cell;i<0?i=0:i>n-1.0001&&(i=n-1.0001),r<0?r=0:r>n-1.0001&&(r=n-1.0001);const a=i|0,o=r|0,l=i-a,c=r-o,h=this.heights,d=o*n+a,f=h[d],u=h[d+1],p=h[d+n],x=h[d+n+1];return l+c<=1?f+(u-f)*l+(p-f)*c:x+(p-x)*(1-l)+(u-x)*(1-c)}terrainNormal(t,e,n){const i=this.cell*.5,r=(this.terrainHeight(t+i,e)-this.terrainHeight(t-i,e))/(2*i),a=(this.terrainHeight(t,e+i)-this.terrainHeight(t,e-i))/(2*i),o=Math.hypot(r,1,a);return n.set(-r/o,1/o,-a/o),n}addBox(t){return t.c=Math.cos(t.rot||0),t.s=Math.sin(t.rot||0),t.bottom=t.bottom??-1e9,this.boxes.push(t),t}addCylinder(t){return this.cylinders.push(t),t}surface(t,e,n=1e9){let i=this.terrainHeight(t,e),r="ground",a=null;for(let o=0;o<this.boxes.length;o++){const l=this.boxes[o];if(l.top<=i||l.top>n+.6)continue;const c=t-l.x,h=e-l.z;Math.abs(c*l.c+h*l.s)<=l.hw&&Math.abs(-c*l.s+h*l.c)<=l.hd&&(i=l.top,r=l.kind,a=l)}return{h:i,kind:r,obj:a}}solidAt(t,e,n){if(e<this.terrainHeight(t,n))return"terrain";for(const i of this.boxes){if(e>i.top||e<i.bottom)continue;const r=t-i.x,a=n-i.z;if(Math.abs(r*i.c+a*i.s)<=i.hw&&Math.abs(-r*i.s+a*i.c)<=i.hd)return i.kind}for(const i of this.cylinders)if(!(e<i.y0||e>i.y1)&&(t-i.x)**2+(n-i.z)**2<i.r*i.r)return i.kind;return null}setTrees(t){this.trees=t;const e=40,n=new Map;for(let i=0;i<t.length;i+=7){const r=Math.floor(t[i]/e)*4096+Math.floor(t[i+2]/e);let a=n.get(r);a||n.set(r,a=[]),a.push(i)}this.treeGrid=n,this.treeCell=e}forTreesNear(t,e,n,i){if(!this.treeGrid)return;const r=this.treeCell,a=this.trees,o=Math.floor((t-n)/r),l=Math.floor((t+n)/r),c=Math.floor((e-n)/r),h=Math.floor((e+n)/r);for(let d=o;d<=l;d++)for(let f=c;f<=h;f++){const u=this.treeGrid.get(d*4096+f);if(u)for(const p of u){const x=a[p]-t,m=a[p+2]-e;if(x*x+m*m>n*n)continue;const g=a[p+3];i(a[p],a[p+1],a[p+2],g,a[p+5]===0?g*.22:g*.38)}}}}const qn={uFogColor:{value:new Nt(.62,.72,.85)},uFogSunColor:{value:new Nt(1,.85,.6)},uFogSunDir:{value:new R(.3,.5,.2).normalize()},uFogDensity:{value:11e-5},uFogFalloff:{value:.0011},uFogHaze:{value:2e-5}},Zo=`
uniform vec3 uFogColor;
uniform vec3 uFogSunColor;
uniform vec3 uFogSunDir;
uniform float uFogDensity;
uniform float uFogFalloff;
uniform float uFogHaze;
vec3 applyFog(vec3 col, vec3 ray, vec3 camPos) {
  float dist = length(ray);
  vec3 rd = ray / max(dist, 1e-3);
  float b = uFogFalloff;
  float camH = max(camPos.y, -10.0);
  float ry = rd.y;
  float amount;
  if (abs(ry) < 1e-4) amount = uFogDensity * exp(-b * camH) * dist;
  else amount = uFogDensity / b * exp(-b * camH) * (1.0 - exp(-dist * ry * b)) / ry;
  amount += uFogHaze * dist;
  float f = 1.0 - exp(-max(amount, 0.0));
  float sunAmt = pow(max(dot(rd, uFogSunDir), 0.0), 8.0);
  vec3 fc = mix(uFogColor, uFogSunColor, sunAmt * 0.75);
  return mix(col, fc, f);
}
`;function Ei(s,t=null,e=""){const n=s.onBeforeCompile;return s.fog=!0,s.userData.fogPatched=!0,s.onBeforeCompile=(i,r)=>{n&&n!==Pi.prototype.onBeforeCompile&&n(i,r),Object.assign(i.uniforms,qn),i.vertexShader=i.vertexShader.replace("#include <fog_pars_vertex>","varying vec3 vFogRay;").replace("#include <fog_vertex>","vFogRay = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz;"),i.fragmentShader=i.fragmentShader.replace("#include <fog_pars_fragment>",`varying vec3 vFogRay;
`+Zo).replace("#include <fog_fragment>","gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vFogRay, cameraPosition);"),t&&t(i,r)},s.customProgramCacheKey=()=>"fog|"+e,s.needsUpdate=!0,s}function wg(s){s.fog=new Vo(16777215,1e-4)}function La(s){s.traverse(t=>{if(!t.material)return;const e=Array.isArray(t.material)?t.material:[t.material];for(const n of e)n.userData.fogPatched||n.isShaderMaterial||(n.userData.fogPatched=!0,Ei(n))})}const Hn=64;class bg{constructor(t,e,n){this.world=t,this.quality=n;const i=t.N;this.group=new qt,this.group.name="terrain",this.chunksPerSide=(i-1)/Hn,this.heightTex=new li(t.heights,i,i,Xr,_n),this.heightTex.minFilter=this.heightTex.magFilter=He,this.heightTex.generateMipmaps=!1,this.heightTex.needsUpdate=!0;const r=(o,l,c=i)=>{const h=new li(o,c,c,an,cn);return h.wrapS=h.wrapT=En,h.minFilter=fn,h.magFilter=Le,h.generateMipmaps=!0,h.anisotropy=n.anisotropy,l&&(h.colorSpace=De),h.needsUpdate=!0,h};this.normalTex=r(e.nrm,!1),this.colorTex=r(e.col,!0),this.splatTex=r(e.spl,!1),this.detailTex=new li(e.detail,512,512,an),this.detailTex.wrapS=this.detailTex.wrapT=ci,this.detailTex.minFilter=fn,this.detailTex.magFilter=Le,this.detailTex.generateMipmaps=!0,this.detailTex.anisotropy=n.anisotropy,this.detailTex.needsUpdate=!0,this.uniforms={hTex:{value:this.heightTex},nTex:{value:this.normalTex},cTex:{value:this.colorTex},sTex:{value:this.splatTex},dTex:{value:this.detailTex},uCell:{value:t.cell},uHalf:{value:t.size/2},uN:{value:i},uSkirt:{value:20},uDetail:{value:n.terrainDetail?1:0},uTime:{value:0}},this.material=this.makeMaterial(),this.geoms=[];for(let o=0;o<4;o++)this.geoms.push(this.makeGrid(Hn>>o,t.cell*(1<<o),[8,18,45,110][o]));this.chunks=[];const a=t.heights;for(let o=0;o<this.chunksPerSide;o++)for(let l=0;l<this.chunksPerSide;l++){let c=1e9,h=-1e9;for(let x=o*Hn;x<=(o+1)*Hn;x++)for(let m=l*Hn;m<=(l+1)*Hn;m++){const g=a[x*i+m];g<c&&(c=g),g>h&&(h=g)}const d=-t.size/2+l*Hn*t.cell,f=-t.size/2+o*Hn*t.cell,u=Hn*t.cell,p=this.geoms.map((x,m)=>{const g=new xt(x,this.material);return g.position.set(d,0,f),g.frustumCulled=!1,g.matrixAutoUpdate=!1,g.updateMatrix(),g.receiveShadow=!0,g.visible=!1,g.userData.lod=m,this.group.add(g),g});this.chunks.push({meshes:p,lod:-1,box:new di(new R(d,c-60,f),new R(d+u,h+2,f+u)),cx:d+u/2,cz:f+u/2,deep:h<-40})}this._frustum=new os,this._m=new Zt}makeGrid(t,e,n){const i=(t+1)*(t+1),r=4*t+4,a=new Float32Array((i+r)*3);let o=0;for(let u=0;u<=t;u++)for(let p=0;p<=t;p++)a[o++]=p*e,a[o++]=0,a[o++]=u*e;const l=[],c=(u,p)=>p*(t+1)+u;for(let u=0;u<t;u++)for(let p=0;p<t;p++){const x=c(p,u),m=c(p+1,u),g=c(p,u+1),_=c(p+1,u+1);l.push(x,g,m,m,g,_)}const h=[];for(let u=0;u<t;u++)h.push(c(u,0));for(let u=0;u<t;u++)h.push(c(t,u));for(let u=t;u>0;u--)h.push(c(u,t));for(let u=t;u>0;u--)h.push(c(0,u));const d=i;for(let u=0;u<h.length;u++){const p=h[u];a[(d+u)*3]=a[p*3],a[(d+u)*3+1]=n,a[(d+u)*3+2]=a[p*3+2]}for(let u=0;u<h.length;u++){const p=h[u],x=h[(u+1)%h.length],m=d+u,g=d+(u+1)%h.length;l.push(p,x,m,x,g,m,p,m,x,x,m,g)}const f=new Ee;return f.setAttribute("position",new Ue(a.subarray(0,(i+h.length)*3),3)),f.setIndex(l),f.boundingSphere=new hs(new R,1e6),f}makeMaterial(){const t=new Ft({roughness:.92,metalness:0,envMapIntensity:.9}),e=this.uniforms;return Ei(t,n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
          uniform highp sampler2D hTex;
          uniform float uCell; uniform float uHalf; uniform float uN; uniform float uSkirt;
          varying vec3 vW;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",`
          vec4 wp0 = modelMatrix * vec4(position.x, 0.0, position.z, 1.0);
          ivec2 tc = ivec2(clamp(floor((wp0.xz + uHalf) / uCell + 0.5), vec2(0.0), vec2(uN - 1.0)));
          float hh = texelFetch(hTex, tc, 0).r;
          vec3 transformed = vec3(position.x, hh - position.y, position.z);
          vW = vec3(wp0.x, transformed.y, wp0.z);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
          uniform sampler2D nTex; uniform sampler2D cTex; uniform sampler2D sTex; uniform sampler2D dTex;
          uniform float uHalf; uniform float uN; uniform float uCell; uniform float uDetail;
          varying vec3 vW;
          float gSunVis = 1.0;
          float gAO = 1.0;`).replace("#include <map_fragment>",`
          float span = uCell * (uN - 1.0);
          vec2 tuv = (vW.xz + uHalf) / span * ((uN - 1.0) / uN) + 0.5 / uN;
          vec4 nS = texture2D(nTex, tuv);
          vec4 cS = texture2D(cTex, tuv);
          vec4 sS = texture2D(sTex, tuv);
          vec3 wN = normalize(nS.xyz * 2.0 - 1.0);
          gSunVis = nS.a;
          gAO = cS.a;
          float camDist = length(vW - cameraPosition);
          float dFade = (1.0 - smoothstep(60.0, 380.0, camDist)) * uDetail;
          vec3 albedo = cS.rgb;
          // detail texturing, two scales to hide tiling
          vec4 d1 = texture2D(dTex, vW.xz / 19.0);
          vec4 d2 = texture2D(dTex, vW.xz / 4.3 + 0.37);
          vec4 d3 = texture2D(dTex, vW.xz / 71.0 + 0.61);
          float wsum = max(sS.r + sS.g + sS.b + sS.a, 0.001);
          vec4 w = sS / wsum;
          float dv = dot(w, d1 * 0.55 + d2 * 0.45) - 0.5;
          float dm = dot(w, d3) - 0.5;
          albedo *= 1.0 + dm * 0.35 * (1.0 - smoothstep(1500.0, 5000.0, camDist)) + dv * (0.16 + 0.22 * w.r + 0.1 * w.b) * (0.25 + 0.75 * dFade);
          // wet sand band at the waterline, dark seabed
          float wl = 1.0 - smoothstep(0.0, 1.4, vW.y);
          albedo *= 1.0 - 0.28 * wl * w.b;
          if (vW.y < 0.0) albedo *= mix(vec3(0.62, 0.78, 0.8), vec3(0.25, 0.4, 0.45), smoothstep(0.0, 14.0, -vW.y));
          diffuseColor.rgb = albedo;
          // bump from detail luminance
          vec3 dpdx = dFdx(vW), dpdy = dFdy(vW);
          float hgt = dv * (0.6 + 0.6 * w.r);
          float dhx = dFdx(hgt), dhy = dFdy(hgt);
          vec3 r1 = cross(dpdy, wN), r2 = cross(wN, dpdx);
          float det = dot(dpdx, r1);
          vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
          vec3 bumpN = normalize(abs(det) * wN - grad * 0.55 * dFade);
          wN = normalize(mix(wN, bumpN, dFade));
        `).replace("#include <roughnessmap_fragment>",`
          float roughnessFactor = roughness;
          roughnessFactor = clamp(dot(w, vec4(0.82, 0.94, 0.88, 0.55)) - wl * w.b * 0.35, 0.3, 1.0);`).replace("#include <normal_fragment_maps>",`
          normal = normalize((viewMatrix * vec4(wN, 0.0)).xyz);`).replace("#include <lights_fragment_begin>",Xt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= gSunVis;")).replace("#include <aomap_fragment>",`
          float aoF = mix(1.0, gAO, 0.85);
          reflectedLight.indirectDiffuse *= aoF;
          reflectedLight.indirectSpecular *= aoF * aoF;`)},"terrain"),t}update(t){const e=this.quality;this._m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(this._m);const n=t.position.x,i=t.position.y,r=t.position.z,a=520*e.terrainLod,o=1250*e.terrainLod,l=2600*e.terrainLod,c=Math.max(0,i-300)*.5;let h=0;for(const d of this.chunks){const f=this._frustum.intersectsBox(d.box)&&!(d.deep&&i>1);let u=-1;if(f){const p=Math.max(Math.abs(n-d.cx)-224,0),x=Math.max(Math.abs(r-d.cz)-224,0),m=Math.hypot(p,x)+c;u=m<a?0:m<o?1:m<l?2:3,h++}u!==d.lod&&(d.lod>=0&&(d.meshes[d.lod].visible=!1),u>=0&&(d.meshes[u].visible=!0),d.lod=u)}this.drawn=h}}const Sh=[[.86,.5,62,.42],[.6,.8,37,.26],[.98,-.2,21,.14],[.2,.98,12.5,.07]],Eg=9.81;function Tg(s,t,e){let n=0;for(const[i,r,a,o]of Sh){const l=2*Math.PI/a,c=Math.sqrt(Eg*l),h=Math.hypot(i,r);n+=o*Math.sin(l*(i/h*s+r/h*t)-c*e)}return n}const Ag=`
uniform float uTime;
uniform float uWaves;
uniform vec4 uWave[4];
varying vec3 vW;
varying vec3 vN;
varying float vCrest;
varying vec3 vFogRay;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec3 p = wp.xyz;
  vec3 n = vec3(0.0, 1.0, 0.0);
  float crest = 0.0;
  float camD = length(p.xz - cameraPosition.xz);
  float fade = uWaves * (1.0 - smoothstep(110.0, 240.0, camD));
  if (fade > 0.0) {
    vec3 disp = vec3(0.0);
    vec3 nn = vec3(0.0, 1.0, 0.0);
    for (int i = 0; i < 4; i++) {
      vec2 d = normalize(uWave[i].xy);
      float L = uWave[i].z;
      float A = uWave[i].w * fade;
      float k = 6.2831853 / L;
      float w = sqrt(9.81 * k);
      float Q = 0.55 / (k * A * 4.0 + 1e-4);
      Q = min(Q, 1.0);
      float th = k * dot(d, p.xz) - w * uTime;
      float c = cos(th), s = sin(th);
      disp.xz += Q * A * d * c;
      disp.y += A * s;
      nn.xz -= d * k * A * c;
      nn.y -= Q * k * A * s;
      crest += s * A;
    }
    p += disp;
    n = normalize(nn);
  }
  vW = p;
  vN = n;
  vCrest = crest;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vFogRay = p - cameraPosition;
  gl_Position = projectionMatrix * mv;
}`,Rg=`
uniform float uTime;
uniform samplerCube uEnv;
uniform sampler2D uNormal;
uniform sampler2D uWater;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyAmb;
uniform vec4 uHeli;
uniform float uHalf;
uniform float uSpan;
uniform vec4 uHole;
uniform sampler2D uFoam;
varying vec3 vW;
varying vec3 vN;
varying float vCrest;
varying vec3 vFogRay;
${Zo}
float foamNoise(vec2 p) { return texture2D(uFoam, p).r * 0.55 + texture2D(uFoam, p * 2.7 + 0.31).b * 0.45; }
void main() {
  if (uHole.w > 0.5 && abs(vW.x - uHole.x) < uHole.z && abs(vW.z - uHole.y) < uHole.z) discard;
  vec2 tuv = (vW.xz + uHalf) / uSpan;
  vec4 wt = texture2D(uWater, clamp(tuv, 0.0, 1.0));
  bool inside = all(greaterThan(tuv, vec2(0.0))) && all(lessThan(tuv, vec2(1.0)));
  float depth = inside ? wt.r * 40.0 : 40.0;
  float land = inside ? wt.g : 0.0;
  float camDist = length(vFogRay);
  vec3 V = -vFogRay / camDist;

  // detail normals (two scrolling layers + a broad swell layer)
  float detail = 1.0 - smoothstep(60.0, 2600.0, camDist) * 0.75;
  vec3 a = texture2D(uNormal, vW.xz / 21.0 + uTime * vec2(0.021, 0.013)).xyz * 2.0 - 1.0;
  vec3 b = texture2D(uNormal, vW.xz / 7.7 + uTime * vec2(-0.034, 0.027)).xyz * 2.0 - 1.0;
  vec3 c = texture2D(uNormal, vW.xz / 160.0 + uTime * vec2(0.004, -0.003)).xyz * 2.0 - 1.0;
  vec2 slope = (a.xy * 0.55 + b.xy * 0.35) * detail + c.xy * 0.35;
  vec3 n = normalize(vN + vec3(slope.x, 0.0, slope.y) * 0.55);

  // rotor downwash: radial ripples and a noisy ring of spray foam moving outwards
  float foam = 0.0;
  float dwS = uHeli.w;
  if (dwS > 0.001) {
    vec2 rv = vW.xz - uHeli.xy;
    float r = length(rv);
    vec2 rd = rv / max(r, 0.01);
    float env = dwS * exp(-r / (10.0 + uHeli.z * 0.6));
    float rip = sin(r * 1.4 - uTime * 9.0) * 0.6 + sin(r * 2.9 - uTime * 14.0 + 1.3) * 0.4;
    n = normalize(n + vec3(rd.x, 0.0, rd.y) * rip * env * 0.1);
    float R0 = 3.0 + uHeli.z * 0.35;
    float ring = exp(-pow((r - R0) / (3.5 + uHeli.z * 0.25), 2.0));
    float fn = foamNoise(vW.xz / 7.0 - rd * uTime * 0.35);
    foam += dwS * ring * smoothstep(0.45, 0.75, fn) * 0.7;
  }
  float NdV = max(dot(n, V), 0.0);
  float F = 0.02 + 0.98 * pow(1.0 - NdV, 5.0);
  vec3 R = reflect(-V, n);
  R.y = abs(R.y);
  vec3 refl = textureCube(uEnv, R).rgb;

  // water body colour (absorption + in-scatter)
  vec3 deep = vec3(0.004, 0.022, 0.04);
  vec3 shallow = vec3(0.03, 0.16, 0.15);
  vec3 body = mix(shallow, deep, smoothstep(0.5, 22.0, depth)) * (uSkyAmb * 1.6 + uSunColor * max(uSunDir.y, 0.0) * 0.35);
  float sss = max(vCrest, 0.0) * pow(max(dot(V, -uSunDir) * 0.5 + 0.5, 0.0), 3.0);
  body += vec3(0.02, 0.12, 0.1) * sss * uSunColor;

  // sun glitter
  vec3 H = normalize(uSunDir + V);
  float NdH = max(dot(n, H), 0.0);
  float spec = pow(NdH, 1400.0) * 90.0 + pow(NdH, 180.0) * 2.0;
  spec *= smoothstep(-0.02, 0.06, uSunDir.y);

  // surf: a narrow, broken band along the shore
  float surf = smoothstep(0.55, 1.0, land) * (1.0 - smoothstep(0.15, 1.6, depth));
  float sn = foamNoise(vW.xz / 13.0 + vec2(uTime * 0.015, 0.0));
  float band = 0.5 + 0.5 * sin(depth * 3.2 - uTime * 1.1 + sn * 5.0);
  foam += surf * smoothstep(0.5, 0.9, sn * 0.65 + band * 0.45) * 0.85;
  foam += smoothstep(0.75, 1.0, vCrest * 1.5) * 0.1 * smoothstep(0.6, 0.85, foamNoise(vW.xz / 23.0 + uTime * 0.01));
  foam = clamp(foam, 0.0, 1.0);

  vec3 col = mix(body, refl, F) + uSunColor * spec;
  vec3 foamCol = uSkyAmb * 3.2 + uSunColor * max(uSunDir.y, 0.05) * 0.9;
  col = mix(col, foamCol, foam * 0.85);

  float alpha = clamp(1.0 - exp(-depth * 0.32), 0.0, 1.0);
  alpha = max(alpha, F);
  alpha = max(alpha, foam);
  alpha = mix(alpha, 1.0, smoothstep(300.0, 1200.0, camDist));
  col = applyFog(col, vFogRay, cameraPosition);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class Cg{constructor(t,e,n,i,r,a){this.world=t;const o=new li(e,256,256,an);o.wrapS=o.wrapT=ci,o.minFilter=fn,o.magFilter=Le,o.generateMipmaps=!0,o.anisotropy=r.anisotropy,o.needsUpdate=!0;const l=t.N,c=new li(n,l,l,an);c.minFilter=Le,c.magFilter=Le,c.needsUpdate=!0,this.uniforms=Object.assign({uTime:{value:0},uWaves:{value:1},uWave:{value:Sh.map(_=>new oe(_[0],_[1],_[2],_[3]))},uEnv:{value:i},uNormal:{value:o},uWater:{value:c},uSunDir:{value:new R(0,1,0)},uSunColor:{value:new Nt(1,1,1)},uSkyAmb:{value:new Nt(.1,.12,.15)},uHeli:{value:new oe(0,0,100,0)},uHalf:{value:t.size/2+t.cell/2},uSpan:{value:t.size+t.cell},uHole:{value:new oe(0,0,0,0)},uFoam:{value:a}},qn);const h=_=>{const S=Object.assign({},this.uniforms);return S.uHole=_?this.uniforms.uHole:{value:new oe(0,0,0,0)},S.uWaves=_?{value:0}:this.uniforms.uWaves,new Un({uniforms:S,vertexShader:Ag,fragmentShader:Rg,transparent:!0,depthWrite:!0})};this.cellNear=r.oceanCell;const d=Math.round(520/this.cellNear),f=new vn(d*this.cellNear,d*this.cellNear,d,d);f.rotateX(-Math.PI/2),this.near=new xt(f,h(!1)),this.near.frustumCulled=!1,this.near.renderOrder=10,this.nearHalf=d*this.cellNear/2;const u=96,p=[],x=[],m=_=>Math.sign(_)*(Math.pow(Math.abs(_),2.6)*38e3+Math.abs(_)*200);for(let _=0;_<=u;_++)for(let S=0;S<=u;S++)p.push(m(S/u*2-1),0,m(_/u*2-1));for(let _=0;_<u;_++)for(let S=0;S<u;S++){const M=_*(u+1)+S,T=M+1,w=M+u+1,v=w+1;x.push(M,w,T,T,w,v)}const g=new Ee;g.setAttribute("position",new $t(p,3)),g.setIndex(x),this.far=new xt(g,h(!0)),this.far.frustumCulled=!1,this.far.renderOrder=9,this.group=new qt,this.group.add(this.near,this.far)}update(t,e,n,i){const r=this.uniforms;r.uTime.value+=e;const a=this.cellNear*2,o=Math.round(t.position.x/a)*a,l=Math.round(t.position.z/a)*a;this.near.position.set(o,0,l),this.near.visible=t.position.y<900,this.far.position.set(t.position.x,-.02,t.position.z),r.uHole.value.set(o,l,this.nearHalf-this.cellNear*2,this.near.visible?1:0),r.uSunDir.value.copy(n.uniforms.sunDir.value),r.uSunColor.value.copy(n.sun.color).multiplyScalar(n.sun.intensity*.6);const c=qn.uFogColor.value;r.uSkyAmb.value.setRGB(c.r*.35,c.g*.35,c.b*.35),i&&r.uHeli.value.copy(i)}heightAt(t,e){return Tg(t,e,this.uniforms.uTime.value)}}function sn(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ee;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let f=0;f<s.length;++f){const u=s[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=uc(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][f]);const p=uc(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function uc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ue(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){const x=h.getComponent(f,p);o.setComponent(f+d,p,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function Ys(s){let t=s>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Pg=.5*(Math.sqrt(3)-1),bs=(3-Math.sqrt(3))/6,$i=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]);function Lg(s=1){const t=Ys(s),e=new Uint8Array(256);for(let a=0;a<256;a++)e[a]=a;for(let a=255;a>0;a--){const o=t()*(a+1)|0,l=e[a];e[a]=e[o],e[o]=l}const n=new Uint8Array(512),i=new Uint8Array(512);for(let a=0;a<512;a++)n[a]=e[a&255],i[a]=n[a]&7;function r(a,o){const l=(a+o)*Pg,c=Math.floor(a+l),h=Math.floor(o+l),d=(c+h)*bs,f=a-(c-d),u=o-(h-d);let p,x;f>u?(p=1,x=0):(p=0,x=1);const m=f-p+bs,g=u-x+bs,_=f-1+2*bs,S=u-1+2*bs,M=c&255,T=h&255;let w=0,v=.5-f*f-u*u;if(v>0){const A=i[M+n[T]]*2;v*=v,w+=v*v*($i[A]*f+$i[A+1]*u)}let y=.5-m*m-g*g;if(y>0){const A=i[M+p+n[T+x]]*2;y*=y,w+=y*y*($i[A]*m+$i[A+1]*g)}let C=.5-_*_-S*S;if(C>0){const A=i[M+1+n[T+1]]*2;C*=C,w+=C*C*($i[A]*_+$i[A+1]*S)}return 70*w}return r}const Xn=(s,t,e)=>new Nt().setRGB(s,t,e,De);function Hr(s,t){const e=s.attributes.position,n=new Float32Array(e.count*3),i=new Nt;for(let r=0;r<e.count;r++)t(e.getX(r),e.getY(r),e.getZ(r),i,r),n[r*3]=i.r,n[r*3+1]=i.g,n[r*3+2]=i.b;return s.setAttribute("color",new Ue(n,3)),s}function dc(s){const t=Ys(s?11:12),e=[];if(s){const r=new te(.012,.03,.4,6,1,!0);r.translate(0,.2,0),Hr(r,(a,o,l,c)=>c.copy(Xn(.32,.24,.17)).multiplyScalar(.7+o)),e.push(r.toNonIndexed())}if(!s){const r=new Xo(.21,.92,6,1,!0);r.translate(0,.55,0);const a=r.attributes.position;for(let o=0;o<a.count;o++)a.getY(o)<.2&&a.setY(o,.13+Math.sin(o*2.3)*.02);return r.computeVertexNormals(),Hr(r,(o,l,c,h)=>h.copy(Xn(.14,.21,.11)).multiplyScalar(.65+l*.5)),e.push(r.toNonIndexed()),Po(e)}const n=7,i=11;for(let r=0;r<n;r++){const a=r/(n-1),o=.12+a*.74,l=.23*Math.pow(1-a,.85)+.035,c=.22*(1-a)+.1,h=[],d=[],f=[],u=.85+t()*.3,p=[0,o+c,0],x=[],m=t()*Math.PI;for(let M=0;M<i;M++){const T=m+M/i*Math.PI*2,w=l*(M%2?.78:1)*(.9+t()*.2);x.push([Math.cos(T)*w,o-(M%2?0:.035)*(1-a)-t()*.02,Math.sin(T)*w])}const g=Xn(.2,.29,.15),_=Xn(.11,.18,.09);Xn(.06,.1,.05);for(let M=0;M<i;M++){const T=x[M],w=x[(M+1)%i];for(const v of[p,w,T]){h.push(...v);const y=Math.hypot(v[0],v[2])||1,C=new R(v[0]/y*.75,.65,v[2]/y*.75).normalize();v===p&&C.set(0,1,0),d.push(C.x,C.y,C.z);const A=(v===p?_:g).clone().multiplyScalar(u*(.75+.35*a));f.push(A.r,A.g,A.b)}}const S=new Ee;S.setAttribute("position",new $t(h,3)),S.setAttribute("normal",new $t(d,3)),S.setAttribute("color",new $t(f,3)),e.push(S)}return Po(e)}function fc(s){const t=Ys(s?21:22),e=[];if(s){const r=new te(.025,.045,.5,6,1,!0);r.translate(0,.25,0),Hr(r,(a,o,l,c)=>c.copy(Xn(.3,.25,.19)).multiplyScalar(.6+o)),e.push(r.toNonIndexed())}const n=s?[[0,.64,0,.31],[.16,.52,.07,.23],[-.14,.55,-.08,.24]]:[[0,.62,0,.33]],i=new R;for(const[r,a,o,l]of n){const c=new Yr(l,s?1:0),h=c.attributes.position;for(let u=0;u<h.count;u++){i.fromBufferAttribute(h,u);const p=1+.18*Math.sin(i.x*31+i.y*17)*Math.cos(i.z*23)+.08*t();i.multiplyScalar(p),h.setXYZ(u,i.x+r,i.y*.85+a,i.z+o)}c.computeVertexNormals();const d=c.attributes.normal;for(let u=0;u<h.count;u++)i.set(h.getX(u)-r,(h.getY(u)-a)/.85+.15,h.getZ(u)-o).normalize(),d.setXYZ(u,i.x,i.y,i.z);const f=.85+t()*.3;Hr(c,(u,p,x,m)=>{const g=(p-a)/l,_=.85+.3*Math.abs(Math.sin(u*47+x*31+p*13));m.copy(Xn(.17,.25,.11)).lerp(Xn(.07,.12,.05),Math.max(0,-g)*.8).multiplyScalar(f*_*(.8+.25*g))}),e.push(c.toNonIndexed())}return Po(e)}function Po(s){for(const e of s){e.attributes.normal||e.computeVertexNormals();for(const n of Object.keys(e.attributes))["position","normal","color"].includes(n)||e.deleteAttribute(n)}const t=sn(s,!1);return t.computeBoundingSphere(),t}class Ig{constructor(t,e,n,i,r){this.world=t,this.trees=e,this.quality=r,this.group=new qt,this.uniforms={uCam:{value:new R},uNearR:{value:r.nearTrees},uFarR:{value:7e3},uTime:{value:0},uWind:{value:new R(1,0,0)},uHeli:{value:new oe(0,-1e3,0,0)},nTex:{value:i.normalTex},uHalf:{value:t.size/2},uSpan:{value:t.size}},this.geo={c:[dc(!0),dc(!1)],b:[fc(!0),fc(!1)]},this.matNear=this.makeMaterial(!0),this.matFar=this.makeMaterial(!1);const a=3,o=t.size/a,l=[];for(let x=0;x<a*a*2;x++)l.push([]);for(let x=0;x<e.length;x+=7){const m=Math.min(a-1,Math.max(0,Math.floor((e[x]+t.size/2)/o))),g=Math.min(a-1,Math.max(0,Math.floor((e[x+2]+t.size/2)/o)));l[(g*a+m)*2+e[x+5]].push(x)}const c=new Zt,h=new on,d=new R,f=new R,u=new R(0,1,0),p=new Nt;this.compose=(x,m)=>{const g=e[x+3];return h.setFromAxisAngle(u,e[x+4]),d.set(g*(e[x+5]?1:.95),g,g*(e[x+5]?1:.95)),f.set(e[x],e[x+1]-.3,e[x+2]),m.compose(f,h,d)},this.tint=(x,m)=>{const g=e[x+6];return m.setRGB(.82+g*.36,.86+g*.28,.8+(1-g)*.3)};for(let x=0;x<l.length;x++){const m=l[x];if(!m.length)continue;const g=x%2,_=new bi(g?this.geo.b[1]:this.geo.c[1],this.matFar,m.length);m.forEach((S,M)=>{_.setMatrixAt(M,this.compose(S,c)),_.setColorAt(M,this.tint(S,p))}),_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),this.group.add(_)}if(this.nearMax=7e3,this.near=[0,1].map(x=>{const m=new bi(x?this.geo.b[0]:this.geo.c[0],this.matNear,this.nearMax);return m.instanceMatrix.setUsage(Ro),m.setColorAt(0,p.setRGB(1,1,1)),m.instanceColor.setUsage(Ro),m.count=0,m.frustumCulled=!1,this.group.add(m),m}),this.lastUpdate=new R(1e9,0,0),n&&n.length){const x=new Yr(1,1),m=x.attributes.position,g=new R;for(let T=0;T<m.count;T++){g.fromBufferAttribute(m,T);const w=1+.22*Math.sin(g.x*5.1+g.z*2.3)+.15*Math.cos(g.y*6.7+g.x*3.1);m.setXYZ(T,g.x*w*1.15,g.y*w*.7,g.z*w)}x.computeVertexNormals();const _=new Ft({color:Xn(.42,.4,.37),roughness:.92,flatShading:!0});Ei(_,null,"rock");const S=n.length/5,M=new bi(x,_,S);for(let T=0;T<S;T++){const w=T*5;h.setFromEuler(new Mn(Math.sin(w)*.3,n[w+4],Math.cos(w)*.3)),d.setScalar(n[w+3]),M.setMatrixAt(T,c.compose(f.set(n[w],n[w+1],n[w+2]),h,d));const v=.75+(Math.sin(w*12.9898)*43758.5453%1+1)%1*.4;M.setColorAt(T,p.setRGB(v,v*.97,v*.93))}M.computeBoundingSphere(),M.castShadow=!1,M.receiveShadow=!0,this.group.add(M),this.rocks=M}}makeMaterial(t){const e=new Ft({vertexColors:!0,roughness:.88,metalness:0,envMapIntensity:.8}),n=this.uniforms;return Ei(e,i=>{Object.assign(i.uniforms,n),i.defines=i.defines||{},t&&(i.defines.TREE_NEAR=""),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
          uniform vec3 uCam; uniform float uNearR; uniform float uFarR; uniform float uTime;
          uniform vec3 uWind; uniform vec4 uHeli; uniform sampler2D nTex; uniform float uHalf; uniform float uSpan;
          varying float vSunVis;`).replace("#include <project_vertex>",`
          vec4 iw = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float cd = distance(iw.xz, uCam.xz);
          #ifdef TREE_NEAR
            bool hideT = cd > uNearR;
          #else
            bool hideT = cd <= uNearR || cd > uFarR;
            // thin out the far forest: the ground colour already reads as canopy
            float hsh = fract(sin(dot(iw.xz, vec2(12.9898, 78.233))) * 43758.5453);
            hideT = hideT || (hsh < smoothstep(2200.0, 5200.0, cd) * 0.6);
          #endif
          vec4 wpos = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
          float hy = transformed.y;
          float ph = iw.x * 0.071 + iw.z * 0.053;
          float sway = (sin(uTime * 1.4 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.4) * uWind.y + uWind.y * 0.6;
          wpos.xz += uWind.xz * sway * hy * hy * 0.9;
          vec2 dh = iw.xz - uHeli.xz;
          float dl = length(dh);
          float push = uHeli.w * exp(-dl / 14.0) * (1.0 - smoothstep(0.0, 60.0, uHeli.y - iw.y));
          wpos.xz += (dh / max(dl, 0.5)) * push * hy * hy * (2.4 + 0.6 * sin(uTime * 9.0 + ph));
          if (hideT) wpos = vec4(iw.xyz, 1.0);
          vec4 mvPosition = viewMatrix * wpos;
          gl_Position = projectionMatrix * mvPosition;
          vec2 tuv = (iw.xz + uHalf) / uSpan;
          vSunVis = texture2D(nTex, tuv).a;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vSunVis;`).replace("#include <lights_fragment_begin>",Xt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= vSunVis;"))},t?"treeNear":"treeFar"),e}update(t,e,n,i){const r=this.uniforms;if(r.uTime.value+=e,r.uCam.value.copy(t.position),n){const a=Math.hypot(n.x,n.z);r.uWind.value.set(a>.01?n.x/a:1,Math.min(1.2,a/12),a>.01?n.z/a:0)}if(i&&r.uHeli.value.copy(i),r.uNearR.value=this.quality.nearTrees,t.position.distanceToSquared(this.lastUpdate)>324){this.lastUpdate.copy(t.position);const a=this.quality.nearTrees+45,o=[0,0],l=new Zt,c=new Nt,h=this.trees,d=t.position.x,f=t.position.z,u=this.world.treeGrid,p=this.world.treeCell,x=Math.floor((d-a)/p),m=Math.floor((d+a)/p),g=Math.floor((f-a)/p),_=Math.floor((f+a)/p);for(let S=x;S<=m;S++)for(let M=g;M<=_;M++){const T=u.get(S*4096+M);if(T)for(const w of T){const v=h[w]-d,y=h[w+2]-f;if(v*v+y*y>a*a)continue;const C=h[w+5],A=this.near[C],I=o[C];I>=this.nearMax||(A.setMatrixAt(I,this.compose(w,l)),A.setColorAt(I,this.tint(w,c)),o[C]=I+1)}}for(let S=0;S<2;S++){const M=this.near[S];M.count=o[S],M.instanceMatrix.needsUpdate=!0,M.instanceColor.needsUpdate=!0,M.instanceMatrix.clearUpdateRanges(),M.instanceMatrix.addUpdateRange(0,o[S]*16),M.instanceColor.clearUpdateRanges(),M.instanceColor.addUpdateRange(0,o[S]*3)}}}}function Dg(s,t){const e=Ys(s.seed*977+13),{town:n,hospital:i,base:r}=s,a=t(n.x+20,n.z)-t(n.x-20,n.z),o=t(n.x,n.z+20)-t(n.x,n.z-20),l=Math.atan2(o,a)+Math.PI/2,c=Math.cos(l),h=Math.sin(l),d=(y,C)=>[n.x+y*c-C*h,n.z+y*h+C*c],f=400,u=[],p=64;for(let y=-f;y<=f;y+=p){const C=Math.sqrt(Math.max(0,f*f-y*y));if(C<60)continue;const[A,I]=d(-C,y),[P,U]=d(C,y);u.push({x0:A,z0:I,x1:P,z1:U,w:7})}for(let y=-f+40;y<=f;y+=p*1.6){const C=Math.sqrt(Math.max(0,f*f-y*y));if(C<60)continue;const[A,I]=d(y,-C),[P,U]=d(y,C);u.push({x0:A,z0:I,x1:P,z1:U,w:6})}const x=[];{const C=(r.x+n.x)/2,A=(r.z+n.z)/2-140;for(let I=0;I<=24;I++){const P=I/24,U=(1-P)*(1-P)*r.x+2*(1-P)*P*C+P*P*n.x,D=(1-P)*(1-P)*r.z+2*(1-P)*P*A+P*P*n.z;x.push([U,D])}}const m=[...u.map(y=>[y.x0,y.z0,y.x1,y.z1,y.w])];for(let y=0;y<x.length-1;y++)m.push([x[y][0],x[y][1],x[y+1][0],x[y+1][1],7]);const g=(y,C,A)=>{const I=A[2]-A[0],P=A[3]-A[1],U=I*I+P*P;let D=U>0?((y-A[0])*I+(C-A[1])*P)/U:0;return D=Math.max(0,Math.min(1,D)),Math.hypot(y-(A[0]+I*D),C-(A[1]+P*D))},_=(y,C)=>{let A=1e9;for(const I of m)A=Math.min(A,g(y,C,I)-I[4]/2);return A},S=[],M=Math.cos(i.rot),T=Math.sin(i.rot),w=(y,C,A)=>{const I=y-i.x,P=C-i.z;return Math.abs(I*M+P*T)<34+A&&Math.abs(-I*T+P*M)<24+A},v=(y,C,A)=>{const I=t(y,C);let P=0;for(const[U,D]of[[A,0],[-A,0],[0,A],[0,-A]])P=Math.max(P,Math.abs(t(y+U,C+D)-I));return P<A*.32};for(const y of u){const C=y.x1-y.x0,A=y.z1-y.z0,I=Math.hypot(C,A),P=C/I,U=A/I,D=-U,z=P;for(let B=10;B<I-10;B+=15+e()*6)for(const k of[-1,1]){if(e()<.12)continue;const q=Math.hypot(y.x0+P*B-n.x,y.z0+U*B-n.z)<170&&e()<.55?e()<.5?"block4":"block3":e()<.7?"house2":"house1",$=q.startsWith("block")?[14+e()*5,12+e()*4]:[8+e()*3,9+e()*3],ht=y.w/2+4+$[1]/2+e()*3,St=y.x0+P*B+D*ht*k,Y=y.z0+U*B+z*ht*k,ut=t(St,Y);if(ut<3.5||w(St,Y,14)||_(St,Y)<Math.max($[0],$[1])/2+1.5||!v(St,Y,Math.max($[0],$[1])/2)||S.some(bt=>Math.hypot(bt.x-St,bt.z-Y)<(Math.max(bt.w,bt.d)+Math.max($[0],$[1]))*.55))continue;const vt=Math.atan2(U,P);S.push({x:St,z:Y,rot:vt,w:$[0],d:$[1],type:q,c:e()*6|0,r:e()*3|0,h:ut})}}return{streets:u,road:x,segs:m,buildings:S,angle:l}}function Ng(s,t){const e=s.map(i=>i.z),n=s.map(i=>i[t]);return i=>{let r=0;for(;r<e.length-2&&i>e[r+1];)r++;const a=Math.min(1,Math.max(0,(i-e[r])/(e[r+1]-e[r]))),o=n[Math.max(0,r-1)],l=n[r],c=n[r+1],h=n[Math.min(n.length-1,r+2)],d=(c-o)*.5*.85,f=(h-l)*.5*.85,u=a*a,p=u*a;return(2*p-3*u+1)*l+(p-2*u+a)*d+(-2*p+3*u)*c+(p-u)*f}}function Ug(s,t,e){const n=Math.sin(t),i=Math.cos(t),a=2/(i>=0?s.nt:s.nb),o=s.w*Math.sign(n)*Math.pow(Math.abs(n),a),l=i>=0?s.yc+(s.top-s.yc)*Math.pow(Math.abs(i),a):s.yc-(s.yc-s.bot)*Math.pow(Math.abs(i),a);return e.x=o,e.y=l,e}function Fg(s){const t=["w","top","bot","yc","nt","nb"],e={};for(const n of t)e[n]=Ng(s,n);return n=>({z:n,w:Math.max(0,e.w(n)),top:e.top(n),bot:e.bot(n),yc:e.yc(n),nt:Math.max(1.6,e.nt(n)),nb:Math.max(1.6,e.nb(n))})}function Ji(s,t={}){const e=Fg(s),n=s[0].z,i=s[s.length-1].z,r=t.around||96,[a,o]=t.zRange||[n,i],[l,c]=t.thetaRange||[0,Math.PI*2],h=!t.thetaRange,d=[],f=t.rings||160;for(let P=0;P<=f;P++){const U=P/f;let D;if(t.zRange)D=a+(o-a)*U;else{const z=.5-.5*Math.cos(U*Math.PI);D=n+(i-n)*(U*.45+z*.55)}d.push(D)}const u=h?r:Math.max(4,Math.round(r*(c-l)/(Math.PI*2))),p=h?r+1:u+1,x=d.length,m=new Float32Array(x*p*3),g=new Float32Array(x*p*2),_={x:0,y:0};for(let P=0;P<x;P++){const U=d[P],D=e(U);for(let z=0;z<p;z++){const B=l+(c-l)*(z/(p-1));Ug(D,B,_);const k=P*p+z;m[k*3]=_.x,m[k*3+1]=_.y,m[k*3+2]=U,g[k*2]=(U-n)/(i-n),g[k*2+1]=B/(Math.PI*2)}}const S=new Float32Array(x*p*3),M=new R,T=new R,w=new R,v=(P,U,D)=>{const z=(P*p+U)*3;return D.set(m[z],m[z+1],m[z+2])},y=new R,C=new R;for(let P=0;P<x;P++)for(let U=0;U<p;U++){const D=Math.max(0,P-1),z=Math.min(x-1,P+1);let B=U-1,k=U+1;h?(B<0&&(B=p-2),k>p-1&&(k=1)):(B=Math.max(0,B),k=Math.min(p-1,k)),v(z,U,y),v(D,U,C),M.subVectors(y,C),v(P,k,y),v(P,B,C),T.subVectors(y,C),w.crossVectors(M,T),w.lengthSq()<1e-12&&w.set(0,0,P<x/2?-1:1),w.normalize();const et=(P*p+U)*3;S[et]=w.x,S[et+1]=w.y,S[et+2]=w.z}if(t.offset)for(let P=0;P<m.length;P+=3)m[P]+=S[P]*t.offset,m[P+1]+=S[P+1]*t.offset,m[P+2]+=S[P+2]*t.offset;const A=[];for(let P=0;P<x-1;P++)for(let U=0;U<p-1;U++){const D=P*p+U,z=D+1,B=D+p,k=B+1;A.push(D,B,z,z,B,k)}const I=new Ee;return I.setAttribute("position",new Ue(m,3)),I.setAttribute("normal",new Ue(S,3)),I.setAttribute("uv",new Ue(g,2)),I.setIndex(A),I.computeBoundingSphere(),I}function ii({span:s,rootChord:t,tipChord:e,sweep:n=0,thickness:i=.12,twist:r=0,sections:a=16,chordPts:o=14,tipRound:l=.08,dihedral:c=0}){const h=[];for(let v=0;v<=o;v++)h.push(.5-.5*Math.cos(v/o*Math.PI));const d=v=>5*i*(.2969*Math.sqrt(v)-.126*v-.3516*v*v+.2843*v*v*v-.1036*v*v*v*v),f=[];for(let v=o;v>=0;v--)f.push([h[v],d(h[v])]);for(let v=1;v<=o;v++)f.push([h[v],-d(h[v])]);const u=f.length,p=[],x=[],m=[];for(let v=0;v<=a;v++){const y=v/a;let C=t+(e-t)*y,A=n*y,I=1;if(l>0&&y>1-l){const P=(y-(1-l))/l,U=Math.sqrt(Math.max(0,1-P*P)),D=C*(.25+.75*U);A+=(C-D)*.7,C=D,I=.3+.7*U}m.push({x:y*s,chord:C,le:A,tw:r*y,thick:I,y:c*y*s})}for(const v of m){const y=Math.cos(v.tw),C=Math.sin(v.tw);for(let A=0;A<u;A++){const[I,P]=f[A],U=(I-.25)*v.chord,D=P*v.chord*v.thick,z=D*y-U*C,B=U*y+D*C;p.push(v.x,z+v.y,v.le+.25*v.chord+B),x.push(I,v.x/s)}}const g=[];for(let v=0;v<m.length-1;v++)for(let y=0;y<u-1;y++){const C=v*u+y,A=C+1,I=C+u,P=I+1;g.push(C,I,A,A,I,P)}const _=p.length/3;p.push(0,0,m[0].le+.5*m[0].chord),x.push(.5,0);for(let v=0;v<u-1;v++)g.push(_,v,v+1);const S=(m.length-1)*u,M=p.length/3,T=m[m.length-1];p.push(T.x,T.y,T.le+.5*T.chord),x.push(.5,1);for(let v=0;v<u-1;v++)g.push(M,S+v+1,S+v);const w=new Ee;return w.setAttribute("position",new $t(p,3)),w.setAttribute("uv",new $t(x,2)),w.setIndex(g),w.computeVertexNormals(),w}function Es(s,t,e=48,n=10){const i=new sh(s.map(r=>new R(...r)),!1,"centripetal");return new $o(i,e,t,n,!1)}function Se(s,t,e,n,i=3){const r=new we(s,t,e,i*2,i*2,i*2),a=r.attributes.position,o=s/2-n,l=t/2-n,c=e/2-n,h=new R,d=new R;for(let f=0;f<a.count;f++){h.fromBufferAttribute(a,f),d.set(Math.max(-o,Math.min(o,h.x)),Math.max(-l,Math.min(l,h.y)),Math.max(-c,Math.min(c,h.z)));const u=h.clone().sub(d);u.lengthSq()>1e-10&&h.copy(d).add(u.normalize().multiplyScalar(n)),a.setXYZ(f,h.x,h.y,h.z)}return r.computeVertexNormals(),r}const pc=s=>new Nt(s),Ia=new Map;function Dr(s,t,e=14,n=1){const i=s+e+n;if(Ia.has(i))return Ia.get(i);const r=t.map(([o,l])=>new yt(Math.max(o,1e-4),l)),a=new $r(r,e);return n!==1&&a.scale(1,1,n),a.computeVertexNormals(),Ia.set(i,a),a}function Ts(s,t,e,n=12){const r=[];for(let a=0;a<=6;a++){const o=a/6*Math.PI/2;r.push([Math.sin(o)*e,-s-Math.cos(o)*e*.7])}r.push([(t+e)/2,-s*.6],[t*.98,-s*.25]);for(let a=0;a<=6;a++){const o=a/6*Math.PI/2;r.push([Math.cos(o)*t,Math.sin(o)*t*.6])}return Dr(`limb${s}_${t}_${e}`,r,n)}const mc={hiker:{top:"#c8372d",bottom:"#2f3b4f",skin:"#d9a77f",boots:"#4a3526",hair:"#3b2a1e",pack:"#2f6b3c"},climber:{top:"#f2a516",bottom:"#3a3f44",skin:"#c68b62",boots:"#2a2a2a",hair:"#1e1a17",helmet:"#e4e4e4"},skier:{top:"#2b62c8",bottom:"#1e2329",skin:"#e3b591",boots:"#1d1d1f",hair:"#7a5232",helmet:"#c41e2b"},sailor:{top:"#ff6a00",bottom:"#28303b",skin:"#a8714f",boots:"#222",hair:"#191512"},swimmer:{top:"#ff6a00",bottom:"#1b3c63",skin:"#e0ae88",boots:"#e0ae88",hair:"#a7772e"},rescuer:{top:"#c9311f",bottom:"#2d3238",skin:"#c99272",boots:"#1b1b1b",hair:"#222",helmet:"#f3f3f0",visor:"#15191d",harness:"#e8c21a"},pilot:{top:"#3b4636",bottom:"#3b4636",skin:"#d39d78",boots:"#1d1d1d",hair:"#222",helmet:"#eceeed",visor:"#121619"}};class Os{constructor(t="hiker"){const e=mc[t]||mc.hiker;this.kind=t;const n=(x,m=.85)=>new Ft({color:pc(x),roughness:m}),i={top:n(e.top,.78),bottom:n(e.bottom),skin:n(e.skin,.65),boots:n(e.boots,.7),hair:n(e.hair,.9)};this.materials=i;const r=new qt;this.root=r;const a=new qt;a.position.y=.95,r.add(a),this.hips=a;const o=(x,m)=>{const g=new xt(x,m);return g.castShadow=!0,g},l=o(Dr("pelvis",[[0,-.09],[.12,-.07],[.165,0],[.155,.08],[0,.1]],16,.68),i.bottom);a.add(l);const c=new qt;c.position.y=.06,a.add(c),this.torso=c;const h=o(Dr("chest",[[0,0],[.15,0],[.145,.12],[.175,.28],[.19,.36],[.16,.42],[.06,.46],[0,.465]],18,.62),i.top);if(c.add(h),t==="hiker"){const x=o(new we(.28,.4,.16,2,2,2),n(e.pack));gc(x.geometry,.05),x.position.set(0,.22,.18),c.add(x)}if(t==="sailor"||t==="swimmer"){const x=o(Dr("vest",[[.12,.1],[.2,.14],[.22,.3],[.19,.4],[.08,.44]],16,.75),n("#ff7a00",.6));c.add(x)}if(t==="rescuer"){const x=o(new Ri(.165,.018,6,20),n(e.harness,.6));x.rotation.x=Math.PI/2,x.scale.set(1,.68,1),x.position.y=.04,c.add(x);const m=o(new Ri(.2,.014,6,20,Math.PI),n(e.harness,.6));m.position.set(0,.22,0),m.rotation.y=Math.PI/2,m.scale.set(.62,1,1),c.add(m)}const d=o(Ts(.08,.05,.055,10),i.skin);d.position.y=.5,d.rotation.x=Math.PI,c.add(d);const f=new qt;f.position.y=.58,c.add(f),this.head=f;const u=o(new Ke(.105,20,14),i.skin);u.scale.set(.92,1.1,1),u.position.y=.06,f.add(u);const p=o(new Ke(.022,8,6),i.skin);if(p.position.set(0,.05,-.1),f.add(p),e.helmet){const x=o(new Ke(.128,20,12,0,Math.PI*2,0,Math.PI*.58),n(e.helmet,.35));if(x.position.y=.075,x.scale.set(.95,1.05,1.06),f.add(x),e.visor){const m=o(new Ke(.132,18,8,Math.PI*.7,Math.PI*.6,Math.PI*.32,Math.PI*.2),new Ft({color:pc(e.visor),roughness:.1,metalness:.4}));m.position.y=.075,f.add(m)}}else{const x=o(new Ke(.11,18,10,0,Math.PI*2,0,Math.PI*.55),i.hair);x.position.set(0,.075,.012),x.scale.set(.96,1.1,1.05),f.add(x)}this.arms=[];for(const x of[-1,1]){const m=new qt;m.position.set(.2*x,.4,0),c.add(m),m.add(o(Ts(.29,.056,.045),i.top));const g=new qt;g.position.y=-.29,m.add(g),g.add(o(Ts(.26,.045,.034),i.top));const _=o(new Ke(.042,10,8),t==="rescuer"||t==="pilot"?i.boots:i.skin);_.scale.set(.8,1.2,.6),_.position.y=-.31,g.add(_),this.arms.push({sh:m,el:g,side:x})}this.legs=[];for(const x of[-1,1]){const m=new qt;m.position.set(.092*x,-.02,0),a.add(m),m.add(o(Ts(.43,.085,.058),i.bottom));const g=new qt;g.position.y=-.43,m.add(g),g.add(o(Ts(.41,.058,.042),i.bottom));const _=o(new we(.1,.09,.26,2,2,2),i.boots);gc(_.geometry,.035),_.position.set(0,-.45,-.06),g.add(_),this.legs.push({hip:m,knee:g,side:x})}this.t=Math.random()*10,this.pose="stand",this.setPose("stand")}setPose(t){this.pose=t,this.update(0)}update(t){this.t+=t;const e=this.t,[n,i]=this.arms,[r,a]=this.legs;switch((()=>{this.hips.rotation.set(0,0,0),this.hips.position.set(0,.95,0),this.torso.rotation.set(0,0,0),this.head.rotation.set(0,0,0);for(const l of this.arms)l.sh.rotation.set(0,0,.12*l.side),l.el.rotation.set(.15,0,0);for(const l of this.legs)l.hip.rotation.set(0,0,0),l.knee.rotation.set(0,0,0)})(),this.pose){case"wave":{const l=Math.sin(e*6.5);n.sh.rotation.z=-2.5-l*.35,i.sh.rotation.z=2.5-l*.35,n.el.rotation.x=.2,i.el.rotation.x=.2,this.head.rotation.x=-.35;break}case"waveOne":{i.sh.rotation.z=2.6+Math.sin(e*6)*.3,this.head.rotation.x=-.3;break}case"sit":{for(const l of this.legs)l.hip.rotation.x=1.45,l.knee.rotation.x=-1.4;this.hips.position.y=.5;for(const l of this.arms)l.sh.rotation.x=.55,l.el.rotation.x=.9,l.sh.rotation.z=.15*l.side;break}case"pilot":{for(const l of this.legs)l.hip.rotation.x=1.25,l.knee.rotation.x=-1.05,l.hip.rotation.z=-.08*l.side;this.hips.position.y=0,i.sh.rotation.x=.5,i.el.rotation.x=1,n.sh.rotation.x=.2,n.el.rotation.x=1.25,n.sh.rotation.z=-.25;break}case"lying":{this.hips.position.y=.12,this.hips.rotation.x=-Math.PI/2,a.hip.rotation.x=.8,a.knee.rotation.x=-1.3;const l=Math.max(0,Math.sin(e*.9));i.sh.rotation.x=.4+l*1.6,i.el.rotation.x=.4,this.head.rotation.x=.4;break}case"hang":{n.sh.rotation.z=-2.75,i.sh.rotation.z=2.75,n.el.rotation.x=.35,i.el.rotation.x=.35;for(const l of this.legs)l.hip.rotation.x=.35,l.knee.rotation.x=-.5;this.head.rotation.x=-.15;break}case"carried":{n.sh.rotation.z=-.4,i.sh.rotation.z=.4,n.sh.rotation.x=.9,i.sh.rotation.x=.9;for(const l of this.legs)l.hip.rotation.x=.5,l.knee.rotation.x=-.7;this.head.rotation.x=.25;break}case"swim":{this.hips.position.y=.95;const l=Math.sin(e*2.6);n.sh.rotation.z=-1.35+l*.25,i.sh.rotation.z=1.35-l*.25,n.sh.rotation.y=l*.4,i.sh.rotation.y=-l*.4;for(const c of this.legs)c.hip.rotation.x=Math.sin(e*2.6+c.side)*.35,c.knee.rotation.x=-.4;break}case"swimWave":{i.sh.rotation.z=2.7+Math.sin(e*6)*.3,n.sh.rotation.z=-1.3+Math.sin(e*2.6)*.3;for(const l of this.legs)l.hip.rotation.x=Math.sin(e*2.6+l.side)*.35,l.knee.rotation.x=-.4;break}case"walk":{const l=Math.sin(e*6.5);r.hip.rotation.x=l*.5,a.hip.rotation.x=-l*.5,r.knee.rotation.x=-Math.max(0,-l)*.8,a.knee.rotation.x=-Math.max(0,l)*.8,n.sh.rotation.x=-l*.4,i.sh.rotation.x=l*.4,this.hips.position.y=.95+Math.abs(l)*.03;break}case"kneel":{r.hip.rotation.x=1.5,r.knee.rotation.x=-1.5,a.hip.rotation.x=-.1,a.knee.rotation.x=-1.55,this.hips.position.y=.52,this.torso.rotation.x=.45,n.sh.rotation.x=1,i.sh.rotation.x=1.1,n.el.rotation.x=.6,i.el.rotation.x=.5;break}case"crouchDoor":{r.hip.rotation.x=1.6,r.knee.rotation.x=-1.6,a.hip.rotation.x=1,a.knee.rotation.x=-1.8,this.hips.position.y=.45,this.torso.rotation.x=.3,i.sh.rotation.x=1.2,i.sh.rotation.z=.2,i.el.rotation.x=.6,n.sh.rotation.x=1.7,n.el.rotation.x=.2,this.head.rotation.x=.5;break}default:n.sh.rotation.z=-.12-Math.sin(e*1.1)*.03,i.sh.rotation.z=.12+Math.sin(e*1.1)*.03}}}function gc(s,t){const e=s.attributes.position;s.computeBoundingBox();const n=s.boundingBox,i=new R().subVectors(n.max,n.min).multiplyScalar(.5),r=new R,a=new R;for(let o=0;o<e.count;o++){r.fromBufferAttribute(e,o),a.set(Math.max(-i.x+t,Math.min(i.x-t,r.x)),Math.max(-i.y+t,Math.min(i.y-t,r.y)),Math.max(-i.z+t,Math.min(i.z-t,r.z)));const l=r.clone().sub(a);l.lengthSq()>1e-8&&r.copy(a).add(l.normalize().multiplyScalar(t)),e.setXYZ(o,r.x,r.y,r.z)}s.computeVertexNormals()}function Da(s){s.root.updateMatrixWorld(!0);const t=new Map;s.root.traverse(n=>{if(!n.isMesh)return;const i=n.geometry.clone().applyMatrix4(n.matrixWorld);for(const c of Object.keys(i.attributes))c!=="position"&&c!=="normal"&&i.deleteAttribute(c);const r=i.index?i.toNonIndexed():i,a=n.material.color,o=new Float32Array(r.attributes.position.count*3);for(let c=0;c<o.length;c+=3)o[c]=a.r,o[c+1]=a.g,o[c+2]=a.b;r.setAttribute("color",new Ue(o,3));const l=n.material.roughness<.3?"gloss":"matte";t.has(l)||t.set(l,[]),t.get(l).push(r)});const e=new qt;for(const[n,i]of t){const r=sn(i,!1),a=new Ft({vertexColors:!0,roughness:n==="gloss"?.2:.8,metalness:n==="gloss"?.2:0}),o=new xt(r,a);o.castShadow=!0,e.add(o)}return e}const Si=[{z:-4.56,w:0,top:-.3,bot:-.42,yc:-.36,nt:2,nb:2},{z:-4.5,w:.24,top:-.15,bot:-.6,yc:-.38,nt:2,nb:2.2},{z:-4.33,w:.42,top:-0,bot:-.75,yc:-.39,nt:2.1,nb:2.4},{z:-4.08,w:.57,top:.16,bot:-.87,yc:-.39,nt:2.2,nb:2.6},{z:-3.68,w:.69,top:.38,bot:-.95,yc:-.37,nt:2.3,nb:2.8},{z:-3.18,w:.77,top:.57,bot:-1,yc:-.34,nt:2.5,nb:3},{z:-2.6,w:.81,top:.69,bot:-1.02,yc:-.31,nt:2.7,nb:3.2},{z:-1.8,w:.83,top:.735,bot:-1.03,yc:-.3,nt:2.9,nb:3.3},{z:-.6,w:.84,top:.745,bot:-1.03,yc:-.3,nt:3,nb:3.4},{z:.6,w:.83,top:.735,bot:-1.01,yc:-.28,nt:3,nb:3.3},{z:1.3,w:.77,top:.7,bot:-.88,yc:-.2,nt:2.8,nb:3},{z:1.95,w:.62,top:.64,bot:-.55,yc:-.02,nt:2.6,nb:2.6},{z:2.55,w:.44,top:.56,bot:-.18,yc:.18,nt:2.3,nb:2.3},{z:3.2,w:.32,top:.5,bot:.02,yc:.26,nt:2.1,nb:2.1},{z:4.2,w:.27,top:.47,bot:.08,yc:.28,nt:2,nb:2},{z:5.6,w:.22,top:.43,bot:.14,yc:.29,nt:2,nb:2},{z:6.8,w:.18,top:.41,bot:.18,yc:.3,nt:2,nb:2},{z:7.3,w:.15,top:.4,bot:.2,yc:.3,nt:2,nb:2},{z:7.42,w:0,top:.31,bot:.29,yc:.3,nt:2,nb:2}],Vr=[{z:-1.34,w:0,top:.72,bot:.6,yc:.7,nt:2,nb:2},{z:-1.2,w:.34,top:.9,bot:.6,yc:.74,nt:2.2,nb:2},{z:-.95,w:.52,top:1.04,bot:.6,yc:.76,nt:2.5,nb:2},{z:-.4,w:.6,top:1.14,bot:.6,yc:.78,nt:2.8,nb:2},{z:.6,w:.62,top:1.18,bot:.6,yc:.78,nt:3,nb:2},{z:1.6,w:.58,top:1.14,bot:.6,yc:.78,nt:2.8,nb:2},{z:2.3,w:.46,top:1.02,bot:.56,yc:.74,nt:2.4,nb:2},{z:2.8,w:.3,top:.86,bot:.52,yc:.68,nt:2.2,nb:2},{z:2.95,w:0,top:.72,bot:.6,yc:.66,nt:2,nb:2}],ln=Si[0].z,zs=Si[Si.length-1].z,xc=Vr[0].z,Og=Vr[Vr.length-1].z,de={hub:new R(0,1.62,.05),rotorR:5.5,tailHub:new R(-.34,1.17,7.1),tailR:.98,hoist:new R(1.43,.4,-.62),pilotEye:new R(.41,.4,-2.3),door:{z0:-1.3,z1:.4,t0:.5,t1:2.25,slide:1.62},probes:[[0,-.36,-4.56],[0,.4,7.45],[0,1.75,7.6],[0,1.18,.6],[.84,-.3,-1],[-.84,-.3,-1],[0,-1.04,-1]]},zg=[[[-2.72,.04],[-2.72,.62],[-2.78,1.12],[-3.05,1.42],[-3.6,1.42],[-3.98,1.3],[-4.2,.95],[-4.27,.04]],[[-3.78,1.84],[-3.2,1.82],[-3.2,2.3],[-3.6,2.42],[-3.97,2.15]],[[-2.6,.6],[-1.53,.6],[-1.53,1.5],[-2.55,1.5],[-2.62,1.2]],[[-1.16,.63],[0,.63],[0,1.3],[-1.16,1.3]],[[.62,.67],[1.1,.67],[1.1,1.17],[.62,1.17]],[[-2.66,.07],[-2.08,.07],[-2.08,.38],[-2.66,.5]]];function Yn(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Bg(s){const t=s/2,e=M=>(M-ln)/(zs-ln)*s,n=M=>M/(Math.PI*2)*t,i=Yn(s,t),r=Yn(s,t),a=Yn(s,t),o=Yn(s/2,t/2),l=i.getContext("2d"),c=r.getContext("2d"),h=a.getContext("2d"),d=o.getContext("2d"),f=[M=>M,M=>Math.PI*2-M],u=(M,T,w,v=1)=>{M.beginPath(),T.forEach(([y,C],A)=>{const I=e(y)*v,P=n(w(C))*v;A?M.lineTo(I,P):M.moveTo(I,P)}),M.closePath()},p="#c3161d",x="#eff0ec",m="#f2be00",g="#2a2d31";l.fillStyle=x,l.fillRect(0,0,s,t),c.fillStyle="rgb(128,82,0)",c.fillRect(0,0,s,t),h.fillStyle="#fff",h.fillRect(0,0,s,t),d.fillStyle="#000",d.fillRect(0,0,s/2,t/2);const _=[[ln,1.95],[-4.2,1.74],[-3.4,1.66],[1.1,1.62],[1.7,1.25],[2.3,.7],[2.85,.22],[3.15,0],[zs,0]];for(const M of f){l.fillStyle=p,u(l,[..._,[zs,Math.PI],[ln,Math.PI]],M),l.fill();const T=(y,C,A)=>{l.beginPath(),_.forEach(([I,P],U)=>{const D=e(I),z=n(M(P+y));U?l.lineTo(D,z):l.moveTo(D,z)}),l.strokeStyle=C,l.lineWidth=A,l.stroke()};T(-.045,m,s*.0045),T(-.075,g,s*.0016),l.fillStyle=g,u(l,[[ln,2.78],[2,2.72],[2.4,2.9],[2.4,Math.PI],[ln,Math.PI]],M),l.fill(),c.fillStyle="rgb(128,130,0)",u(c,[[ln,2.78],[2,2.72],[2.4,2.9],[2.4,Math.PI],[ln,Math.PI]],M),c.fill(),l.fillStyle="#16181b",u(l,[[ln,0],[-4.18,0],[-4.22,.6],[-4.32,1.05],[-4.5,1.25]],M),l.fill(),c.fillStyle="rgb(128,215,0)",u(c,[[ln,0],[-4.18,0],[-4.22,.6],[-4.32,1.05],[-4.5,1.25]],M),c.fill();for(const y of zg)l.lineJoin=h.lineJoin=d.lineJoin="round",l.fillStyle="#0d1115",l.strokeStyle="#111316",l.lineWidth=s*.012,u(l,y,M),l.fill(),l.stroke(),h.fillStyle="#000",h.strokeStyle="#000",h.lineWidth=s*.007,u(h,y,M),h.fill(),h.stroke(),d.fillStyle="#fff",d.strokeStyle="#fff",d.lineWidth=s*.012,u(d,y,M,.5),d.fill(),d.stroke(),c.strokeStyle="rgb(70,60,0)",c.lineWidth=s*.012,c.lineJoin="round",u(c,y,M),c.stroke();const w=y=>{l.strokeStyle="rgba(20,22,25,0.85)",l.lineWidth=s*.0012,u(l,y,M),l.stroke(),c.strokeStyle="rgb(30,82,0)",c.lineWidth=s*.0016,u(c,y,M),c.stroke()};w([[-2.7,.5],[-1.4,.5],[-1.4,2.08],[-2.36,2.08],[-2.76,1.3]]),w([[-1.3,.5],[.4,.5],[.4,2.25],[-1.3,2.25]]),w([[.55,1.75],[1.35,1.7],[1.25,2.4],[.55,2.45]]),l.fillStyle="#1a1c1f",l.fillRect(e(-1.55),n(M(1.62))-t*.006,s*.012,t*.012),l.fillRect(e(.26),n(M(1.62))-t*.006,s*.012,t*.012),l.strokeStyle="#3a3d42",l.lineWidth=s*.002,l.beginPath(),l.moveTo(e(-1.3),n(M(2.32))),l.lineTo(e(1.5),n(M(2.32))),l.stroke();for(const y of[-2.78,-1.36,.46,1.28,2.52,3.08,4.6,6.2])if(l.strokeStyle="rgba(0,0,0,0.16)",l.lineWidth=s*8e-4,l.beginPath(),l.moveTo(e(y),0),l.lineTo(e(y),t),l.stroke(),c.strokeStyle="rgb(55,82,0)",c.lineWidth=s*.0012,c.beginPath(),c.moveTo(e(y),0),c.lineTo(e(y),t),c.stroke(),y>2.4){c.fillStyle="rgb(210,82,0)";for(let C=0;C<t;C+=t*.012)c.fillRect(e(y)+s*.0025,C,s*.0011,s*.0011)}const v=l.createLinearGradient(e(2.6),0,e(5.2),0);v.addColorStop(0,"rgba(30,25,20,0.35)"),v.addColorStop(1,"rgba(30,25,20,0)"),l.fillStyle=v,u(l,[[2.6,.15],[5.2,.05],[5.2,.6],[2.6,.85]],M),l.fill()}const S=(M,T,w,v,y,C,A,I=800)=>{const P=e(T),U=e(w),D=n(A===0?v:Math.PI*2-v),z=n(y);l.save(),l.translate((P+U)/2,D),A===0?l.scale(-1,1):l.scale(1,-1),l.font=`${I} ${z}px "Barlow Condensed", "Arial Narrow", "Helvetica Neue", Arial, sans-serif`,l.textAlign="center",l.textBaseline="middle";const B=l.measureText(M).width,k=Math.min(1,(U-P)/B);l.scale(k,1),l.fillStyle=C,l.fillText(M,0,z*.04),l.restore()};for(const M of[0,1])S("RESCUE",3.25,6.1,Math.PI/2+.05,1.05,"#ffffff",M),S("KR-01",.62,1.52,1.42,.2,"#1b1d20",M,700),S("KESTREL ISLAND",-1.2,.1,1.9,.17,"#ffffff",M,600);for(const M of f){const T=e(-.55),w=n(M(1.98)),v=t*.032;l.fillStyle="#ffffff",l.beginPath(),l.arc(T,w,v,0,Math.PI*2),l.fill(),l.fillStyle=p,l.fillRect(T-v*.62,w-v*.2,v*1.24,v*.4),l.fillRect(T-v*.2,w-v*.62,v*.4,v*1.24)}return{col:i,orm:r,mask:a,glass:o}}function kg(s){const t=s/2,e=l=>(l-xc)/(Og-xc)*s,n=l=>l/(Math.PI*2)*t,i=Yn(s,t),r=Yn(s,t),a=i.getContext("2d"),o=r.getContext("2d");a.fillStyle="#eff0ec",a.fillRect(0,0,s,t),o.fillStyle="rgb(128,90,0)",o.fillRect(0,0,s,t);for(const l of[c=>c,c=>Math.PI*2-c]){for(const[h,d]of[[-.85,-.25],[.15,.75]]){const f=n(l(.95)),u=n(l(1.45));a.fillStyle="#1e2023",a.fillRect(e(h),Math.min(f,u),e(d)-e(h),Math.abs(u-f));for(let p=e(h)+3;p<e(d);p+=s*.006)a.fillStyle="#4a4e53",a.fillRect(p,Math.min(f,u),s*.0022,Math.abs(u-f)),o.fillStyle="rgb(200,140,120)",o.fillRect(p,Math.min(f,u),s*.0022,Math.abs(u-f))}for(const h of[-.95,0,1.05,2])a.strokeStyle="rgba(0,0,0,0.25)",a.lineWidth=2,a.beginPath(),a.moveTo(e(h),0),a.lineTo(e(h),t),a.stroke(),o.strokeStyle="rgb(40,90,0)",o.lineWidth=3,o.beginPath(),o.moveTo(e(h),0),o.lineTo(e(h),t),o.stroke();const c=a.createLinearGradient(e(1.9),0,e(2.95),0);c.addColorStop(0,"rgba(25,22,20,0)"),c.addColorStop(1,"rgba(25,22,20,0.6)"),a.fillStyle=c,a.fillRect(e(1.9),n(l(.7))-t*.08,e(2.95)-e(1.9),t*.16)}return a.fillStyle="#5c6066",a.fillRect(e(-.6),0,e(1.6)-e(-.6),n(.12)),a.fillRect(e(-.6),t-n(.12),e(1.6)-e(-.6),n(.12)),o.fillStyle="rgb(140,230,0)",o.fillRect(e(-.6),0,e(1.6)-e(-.6),n(.12)),o.fillRect(e(-.6),t-n(.12),e(1.6)-e(-.6),n(.12)),{col:i,orm:r}}function Mi(s,t,e){const n=new Xs(s);return n.flipY=!1,n.anisotropy=e,n.wrapS=En,n.wrapT=ci,t&&(n.colorSpace=De),n}function vc(s,t,e){const n=Yn(s,s),i=n.getContext("2d"),r=s/2;for(let o=r;o>r*t;o-=1){const l=o/r;let c=Math.min(.45,.07/Math.pow(l,.85)),h=[48,51,55];e&&l>.93&&(h=[210,175,30],c=.16),l>.995&&(c*=(1-l)/.005),i.strokeStyle=`rgba(${h[0]},${h[1]},${h[2]},${c})`,i.lineWidth=1.5,i.beginPath(),i.arc(r,r,o,0,Math.PI*2),i.stroke()}i.globalCompositeOperation="source-atop";for(let o=0;o<26;o++){const l=Math.random()*Math.PI*2;i.fillStyle=`rgba(20,22,25,${.05+Math.random()*.08})`,i.beginPath(),i.moveTo(r,r),i.arc(r,r,r,l,l+.05+Math.random()*.1),i.closePath(),i.fill()}const a=new Xs(n);return a.colorSpace=De,a}function Gg(){const s=Yn(64,64),t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Xs(s)}const Pn=s=>new Nt(s);class Wn{constructor(t,{parked:e=!1}={}){this.root=new qt,this.root.name="helicopter",this.parked=e;const n=t.anisotropy||4,i=t.livery||2048,r=Wn.livery||(Wn.livery=Bg(i)),a=Wn.cowlTex||(Wn.cowlTex=kg(Math.min(2048,i/2))),o=Mi(r.col,!0,n),l=Mi(r.orm,!1,n),c=Mi(r.mask,!1,n),h=Mi(r.glass,!1,n);this.doorU={value:new oe(0,0,0,0)};const d=de.door,f=tt=>(tt-ln)/(zs-ln);this.doorRect=[f(d.z0),f(d.z1),d.t0/(Math.PI*2),d.t1/(Math.PI*2)];const u=tt=>{tt.uniforms.uDoor=this.doorU,tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uDoor;`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
          if (vAlphaMapUv.x > uDoor.x && vAlphaMapUv.x < uDoor.y && vAlphaMapUv.y > uDoor.z && vAlphaMapUv.y < uDoor.w) diffuseColor.a = 0.0;`)},p=new vr({map:o,roughnessMap:l,metalnessMap:l,bumpMap:l,bumpScale:1.2,alphaMap:c,alphaTest:.5,roughness:1,metalness:1,clearcoat:.75,clearcoatRoughness:.09,envMapIntensity:1});Ei(p,e?null:u,e?"paintP":"paintDoor");const x=new vr({map:o,roughnessMap:l,metalnessMap:l,bumpMap:l,bumpScale:1.2,alphaMap:c,alphaTest:.5,roughness:1,metalness:1,clearcoat:.75,clearcoatRoughness:.09});Ei(x,null,"paintP");const m=new vr({map:Mi(a.col,!0,n),roughnessMap:Mi(a.orm,!1,n),metalnessMap:null,bumpMap:Mi(a.orm,!1,n),bumpScale:1,roughness:1,metalness:0,clearcoat:.6,clearcoatRoughness:.12});this.glassMat=new Ft({color:Pn("#0c1318"),roughness:.03,metalness:0,transparent:!0,opacity:.62,alphaMap:h,envMapIntensity:2.4,depthWrite:!1,side:rn});const g=new Ft({color:Pn("#3a3c3f"),roughness:.95,side:Je,alphaMap:c,alphaTest:.5,envMapIntensity:.12});Ei(g,e?null:u,e?"shellP":"shellDoor");const _=new Ft({color:Pn("#7d8287"),roughness:.38,metalness:.85}),S=new Ft({color:Pn("#2c2f33"),roughness:.55,metalness:.6}),M=new Ft({color:Pn("#131416"),roughness:.6,metalness:.1}),T=new Ft({color:Pn("#3a3430"),roughness:.45,metalness:.9}),w=new vr({vertexColors:!0,roughness:.32,clearcoat:.75,clearcoatRoughness:.1}),v=new Ft({vertexColors:!0,roughness:.42,metalness:.2,transparent:!0}),y=new Ft({color:Pn("#2e3033"),roughness:.95,envMapIntensity:.15}),C=new Ft({color:Pn("#25272a"),roughness:.85,envMapIntensity:.12});this.mats={paint:p,doorPaint:x,cowlPaint:m,metal:_,darkMetal:S,black:M,exhaust:T,finPaint:w,bladeMat:v,fabric:y,panelMat:C};const A=(tt,Lt,kt=this.root,jt=!0)=>{const ie=new xt(tt,Lt);return ie.castShadow=jt,ie.receiveShadow=!0,kt.add(ie),ie},I=Ji(Si,{around:t.livery>=2048?112:80,rings:t.livery>=2048?190:120});this.fuselage=A(I,p),A(Ji(Si,{around:72,rings:80,offset:-.012}),this.glassMat,this.root,!1).renderOrder=15,this.shell=A(Ji(Si,{around:72,rings:70,offset:-.03}),g,this.root,!1),this.cowl=A(Ji(Vr,{around:72,rings:90}),m);const P=Ji(Si,{zRange:[d.z0,d.z1],thetaRange:[d.t0,d.t1],around:112,rings:26,offset:.022});this.door=A(P,x),this.doorOpen=0;const U=(tt,Lt)=>{const kt=Pn(Lt),jt=tt.attributes.position.count,ie=new Float32Array(jt*3);for(let se=0;se<jt;se++)ie[se*3]=kt.r,ie[se*3+1]=kt.g,ie[se*3+2]=kt.b;return tt.setAttribute("color",new Ue(ie,3)),tt},D=ii({span:1.42,rootChord:1.08,tipChord:.6,sweep:.6,thickness:.13,tipRound:.12,sections:12});D.rotateZ(Math.PI/2),D.translate(0,.36,6.38);const z=ii({span:.58,rootChord:.7,tipChord:.44,sweep:.28,thickness:.12,tipRound:.15,sections:8});z.rotateZ(-Math.PI/2),z.translate(0,.24,6.62);const B=ii({span:1.32,rootChord:.56,tipChord:.44,sweep:.06,thickness:.12,tipRound:0,sections:6});B.translate(.1,.3,5.06);const k=B.clone();k.scale(-1,1,1),(tt=>{const Lt=tt.index.array;for(let kt=0;kt<Lt.length;kt+=3){const jt=Lt[kt];Lt[kt]=Lt[kt+1],Lt[kt+1]=jt}return tt.computeVertexNormals(),tt})(k);const W=ii({span:.62,rootChord:.5,tipChord:.4,sweep:.12,thickness:.1,tipRound:.15,sections:6});W.rotateZ(Math.PI/2),W.translate(1.43,.04,5.05);const q=W.clone();q.translate(-2.86,0,0),A(sn([U(D.toNonIndexed(),"#c3161d"),U(z.toNonIndexed(),"#c3161d"),U(B.toNonIndexed(),"#c3161d"),U(k.toNonIndexed(),"#c3161d"),U(W.toNonIndexed(),"#eff0ec"),U(q.toNonIndexed(),"#eff0ec")]),w);const $=[],ht=[],St=[];for(const tt of[-1,1]){$.push(Es([[1.02*tt,-1.53,1.75],[1.02*tt,-1.535,0],[1.02*tt,-1.53,-2.05],[1.02*tt,-1.46,-2.52],[1.02*tt,-1.28,-2.78]],.038,64,12));for(const se of[-1.45,.85])$.push(Es([[.42*tt,-.98,se],[.82*tt,-1.08,se],[1*tt,-1.32,se],[1.02*tt,-1.5,se]],.045,20,10));const Lt=Se(.34,.03,.2,.01);Lt.translate(1*tt,-1.34,-.5),ht.push(Lt);const kt=Es([[1.02*tt,-1.5,-.5],[1*tt,-1.34,-.5]],.015,4,6);$.push(kt);const jt=new te(.11,.13,.42,18,1,!0);jt.rotateX(Math.PI/2-.25),jt.rotateY(.35*tt),jt.translate(.38*tt,.93,2.55),$.push(jt);const ie=new te(.008,.012,.32,6);ie.rotateX(Math.PI/2),ie.translate(.18*tt,-.05,-4.45),$.push(ie)}const Y=new te(.17,.27,.32,24);Y.translate(de.hub.x,1.24,de.hub.z),ht.push(Y);const ut=new te(.075,.075,.4,16);ut.translate(de.hub.x,1.45,de.hub.z),$.push(ut);const vt=Es([[.62,.7,-.62],[1,.76,-.62],[1.38,.74,-.62]],.055,12,10);ht.push(vt);const bt=new te(.15,.15,.6,20);bt.rotateX(Math.PI/2),bt.translate(de.hoist.x,.64,de.hoist.z);const gt=Se(.34,.2,.68,.08);gt.translate(de.hoist.x,.72,de.hoist.z),this.hoistParts=[bt,gt];const Ot=new te(.06,.06,.08,12);Ot.rotateZ(Math.PI/2),Ot.translate(de.hoist.x,.5,de.hoist.z),ht.push(Ot);const _e=new te(.13,.11,.22,18);_e.rotateX(-Math.PI/2+.6),_e.translate(.3,-1.06,-3.25),ht.push(_e);const Dt=new te(.06,.08,.12,12);Dt.translate(-.28,-1,-3.5),ht.push(Dt);const Qt=new Ke(.19,24,16);Qt.translate(-.28,-1.2,-3.5),ht.push(Qt);const ne=Se(.03,.42,.16,.01);ne.rotateX(-.55),ne.translate(0,.86,-2.62),St.push(ne);const Wt=Se(.03,.36,.14,.01);Wt.rotateX(.5),Wt.translate(0,-1.12,-3.9),St.push(Wt);for(const[tt,Lt,kt,jt,ie]of[[0,.46,3.9,.22,-.3],[0,-1.04,-.2,.2,.3],[.2,.74,-1.5,.16,-.4]]){const se=Se(.02,jt,.1,.008);se.rotateX(ie),se.translate(tt,Lt+(Lt>0?jt/2:-jt/2),kt),St.push(se)}const pe=new te(.11,.13,.24,16);pe.rotateZ(Math.PI/2),pe.translate(-.17,de.tailHub.y,de.tailHub.z),ht.push(pe);const ge=Se(.13,.09,3.55,.04);ge.translate(0,.47,4.75),St.push(ge),$.push(Es([[0,-.32,6.98],[0,-.42,7.25],[0,-.36,7.5]],.025,10,8)),A(sn($.map(tt=>tt.index?tt.toNonIndexed():tt).map(Ln)),_),A(sn(ht.map(tt=>tt.index?tt.toNonIndexed():tt).map(Ln)),S),A(sn(St.map(tt=>tt.index?tt.toNonIndexed():tt).map(Ln)),M),A(sn([bt,gt].map(tt=>tt.toNonIndexed()).map(Ln)),m.clone()),this.searchLens=A(new oi(.1,18),new es({color:16774365,toneMapped:!1}),this.root,!1);{const tt=new R(0,-Math.sin(.6),-Math.cos(.6));this.searchLens.position.set(.3,-1.06,-3.25).addScaledVector(tt,.112),this.searchLens.lookAt(this.searchLens.position.clone().add(tt))}const Ie=A(new oi(.08,16),new Ft({color:658706,roughness:.05,metalness:.5}),this.root,!1);Ie.position.set(-.28,-1.22,-3.69),Ie.rotation.y=Math.PI,this.interior=new qt,this.root.add(this.interior);const he=Se(1.3,.5,.34,.04);he.translate(0,-.37,-3.52);const je=Se(1.12,.36,.7,.05);je.translate(0,-.72,-3.62);const Te=Se(1.34,.06,.5,.025);Te.translate(0,-.1,-3.45);const Ve=Se(1.3,.05,.06,.02);Ve.translate(0,-.12,-3.2);const We=Se(.28,.32,.95,.04);We.translate(0,-.72,-3);const Ae=new we(1.5,.04,4.4);Ae.translate(0,-.88,-1.15),A(sn([he,je,Te,Ve,We].map(tt=>tt.toNonIndexed()).map(Ln)),C,this.interior,!1),A(Ae,y,this.interior,!1);const O=[];for(const tt of[-1,1]){const Lt=Se(.46,.1,.48,.04);Lt.translate(.41*tt,-.7,-2.28);const kt=Se(.46,.66,.1,.04);kt.rotateX(-.18),kt.translate(.41*tt,-.34,-1.98);const jt=Se(.3,.18,.1,.04);jt.translate(.41*tt,.05,-1.92),O.push(Lt,kt,jt)}const ze=Se(.58,.1,1.95,.04);ze.translate(-.36,-.66,-.3);const fe=Se(1.4,.1,.45,.04);fe.translate(0,-.55,.95);const le=Se(1.4,.6,.1,.04);le.translate(0,-.2,1.18);const dt=Se(.5,.9,.5,.04);dt.translate(-.5,-.42,-1.55),A(sn([...O,ze,fe,le,dt].map(tt=>tt.toNonIndexed()).map(Ln)),y,this.interior,!1),this.screenCanvas=Yn(512,256),this.screenTex=new Xs(this.screenCanvas),this.screenTex.colorSpace=De;const Me=new es({map:this.screenTex,toneMapped:!1});for(const[tt,Lt]of[[-.44,0],[-.17,.5],[.17,0],[.44,.5]]){const kt=new vn(.24,.2),jt=kt.attributes.uv;for(let se=0;se<jt.count;se++)jt.setX(se,Lt+jt.getX(se)*.5);const ie=A(kt,Me,this.interior,!1);ie.position.set(tt,-.32,-3.345),ie.rotation.x=-.12}this.cyclic=new qt,this.cyclic.position.set(.41,-.86,-2.78);const Ct=new xt(new te(.014,.02,.55,8),M);Ct.position.y=.27;const Ut=new xt(Se(.05,.12,.05,.02),M);Ut.position.y=.58,this.cyclic.add(Ct,Ut),this.interior.add(this.cyclic),this.collective=new qt,this.collective.position.set(.13,-.72,-1.98);const L=new xt(new te(.018,.018,.62,8),M);L.rotation.x=Math.PI/2,L.position.z=-.31,this.collective.add(L),this.interior.add(this.collective);const b=new Os("pilot");b.setPose("pilot"),this.pilotR=Da(b),this.pilotR.position.set(.41,-.66,-2.25),this.pilotR.rotation.y=0;const G=new Os("pilot");if(G.setPose("pilot"),this.pilotL=Da(G),this.pilotL.position.set(-.41,-.66,-2.25),this.interior.add(this.pilotR,this.pilotL),e)this.interior.remove(this.pilotR,this.pilotL);else{const tt=new Os("pilot");tt.setPose("crouchDoor"),this.operator=Da(tt),this.operator.position.set(.42,-.88,-.55),this.operator.rotation.y=-Math.PI/2,this.interior.add(this.operator)}this.rotor=new qt,this.rotor.position.copy(de.hub),this.root.add(this.rotor),this.rotorSpin=new qt,this.rotor.add(this.rotorSpin);const nt=ii({span:4.8,rootChord:.33,tipChord:.31,thickness:.115,twist:-.12,sections:18,chordPts:12,tipRound:0}),J=ii({span:.4,rootChord:.31,tipChord:.2,sweep:.08,thickness:.1,twist:-.012,sections:6,chordPts:12,tipRound:.3});J.translate(4.8,0,0);const st=new Zt().makeRotationX(-.12);J.applyMatrix4(new Zt().makeTranslation(-4.8,0,0)).applyMatrix4(st).applyMatrix4(new Zt().makeTranslation(4.8,0,0));const ot=(tt,Lt)=>{const kt=Pn(Lt),jt=tt.attributes.position.count,ie=new Float32Array(jt*3);for(let se=0;se<jt;se++)ie[se*3]=kt.r,ie[se*3+1]=kt.g,ie[se*3+2]=kt.b;return tt.setAttribute("color",new Ue(ie,3)),tt},Z=Se(.36,.09,.2,.03);Z.translate(.18,0,.08);const Q=sn([ot(nt.toNonIndexed(),"#2d3034"),ot(J.toNonIndexed(),"#e3b400"),ot(Z.toNonIndexed(),"#4a4e53")].map(Ln));Q.translate(.42,0,0),this.blades=[];for(let tt=0;tt<4;tt++){const Lt=new qt;Lt.rotation.y=tt/4*Math.PI*2;const kt=new qt;Lt.add(kt);const jt=new qt;kt.add(jt);const ie=new xt(Q,v);ie.castShadow=!0,jt.add(ie),this.rotorSpin.add(Lt),this.blades.push({az:Lt,flap:kt,pitch:jt,mesh:ie})}const it=[],N=new te(.2,.22,.2,24);it.push(N);const j=new Ke(.12,16,8,0,Math.PI*2,0,Math.PI/2);j.translate(0,.1,0),it.push(j);for(let tt=0;tt<4;tt++){const Lt=Se(.42,.07,.16,.03);Lt.translate(.32,0,0),Lt.rotateY(tt/4*Math.PI*2),it.push(Lt);const kt=new te(.014,.014,.3,6);kt.translate(.3,-.18,-.12),kt.rotateY(tt/4*Math.PI*2),it.push(kt)}const K=new te(.27,.27,.05,24);K.translate(0,-.33,0),it.push(K);const lt=new te(.22,.22,.05,24);lt.translate(0,-.27,0),it.push(lt);const at=new xt(sn(it.map(tt=>tt.index?tt.toNonIndexed():tt).map(Ln)),_);at.castShadow=!0,this.rotorSpin.add(at),this.discMat=new Ft({map:vc(512,.07,!0),transparent:!0,depthWrite:!1,side:rn,roughness:.6,opacity:0}),this.disc=new xt(new oi(de.rotorR+.04,96),this.discMat),this.disc.rotation.x=-Math.PI/2,this.disc.position.y=.06,this.disc.renderOrder=16,this.rotor.add(this.disc),this.tail=new qt,this.tail.position.copy(de.tailHub),this.root.add(this.tail),this.tailSpin=new qt,this.tail.add(this.tailSpin);const ct=ii({span:.82,rootChord:.19,tipChord:.17,thickness:.12,sections:6,chordPts:8,tipRound:.12});ct.translate(.14,0,-.09);const At=ot(ct.toNonIndexed(),"#2d3034"),Bt=[];for(let tt=0;tt<2;tt++){const Lt=At.clone();Lt.rotateX(.12),Lt.rotateZ(Math.PI/2+tt*Math.PI),Bt.push(Ln(Lt))}const rt=new te(.07,.07,.16,12);rt.rotateZ(Math.PI/2),this.tailBlades=new xt(sn([...Bt,ot(Ln(rt.toNonIndexed()),"#7d8287")]),v),this.tailBlades.rotation.y=Math.PI/2,this.tailBlades.castShadow=!0;const Pt=new qt;Pt.add(this.tailBlades),this.tailSpin.add(Pt),this.tailDiscMat=new Ft({map:vc(256,.1,!1),transparent:!0,depthWrite:!1,side:rn,opacity:0}),this.tailDisc=new xt(new oi(de.tailR,48),this.tailDiscMat),this.tailDisc.rotation.y=Math.PI/2,this.tailDisc.position.x=-.02,this.tailDisc.renderOrder=16,this.tail.add(this.tailDisc);const Vt=Wn.glowTex||(Wn.glowTex=Gg()),ft=(tt,Lt,kt,jt,ie)=>{const se=new qu(new Qc({map:Vt,color:jt,blending:Ga,depthWrite:!1,transparent:!0,toneMapped:!1}));se.position.set(tt,Lt,kt),se.scale.setScalar(ie),se.userData.size=ie,this.root.add(se);const ds=new xt(new Ke(.035,8,6),new es({color:jt,toneMapped:!1}));return ds.position.set(tt,Lt,kt),this.root.add(ds),se};this.lights={beaconTop:ft(0,1.18,1.5,16722458,.9),beaconBot:ft(0,-1.06,.4,16722458,.9),navL:ft(-1.44,.3,5.3,16719904,.5),navR:ft(1.44,.3,5.3,2162528,.5),tail:ft(0,.4,7.48,16777215,.45),strobeL:ft(-1.44,.62,5.25,16777215,1.4),strobeR:ft(1.44,.62,5.25,16777215,1.4)},this.search=new Md(16773596,0,260,.22,.45,1.2),this.search.position.set(.3,-1.1,-3.3),this.search.target.position.set(.3,-12,-16),this.root.add(this.search,this.search.target),this.root.traverse(tt=>{tt.isMesh&&(tt.frustumCulled=!1)}),e&&(this.door.visible=!0,this.setRotor(.6,0,0,0,0,0),this.setTailRotor(0,0))}setRotor(t,e,n,i,r,a){this.rotorSpin.rotation.y=t;const o=-.02+n*.24,l=(1-Math.min(1,e*1.4))*-.045;for(const h of this.blades)h.flap.rotation.z=i+l,h.pitch.rotation.x=o;this.rotor.rotation.set(-r,0,-a);const c=be.smoothstep(e,.35,.8);this.discMat.opacity=c*.95,this.disc.visible=c>.01,this.mats.bladeMat.opacity=1-c*.72,this.mats.bladeMat.depthWrite=c<.3;for(const h of this.blades)h.mesh.castShadow=c<.5}setTailRotor(t,e){this.tailSpin.rotation.x=t;const n=be.smoothstep(e,.2,.6);this.tailDiscMat.opacity=n*.9,this.tailBlades.visible=n<.85}setDoor(t){this.doorOpen=t;const e=de.door;this.door.position.z=e.slide*t;const n=e.z0+Math.min(e.z1-e.z0,e.slide*t),i=r=>(r-ln)/(zs-ln);t>.001?this.doorU.value.set(i(e.z0)-.002,i(n),this.doorRect[2]+.002,this.doorRect[3]-.002):this.doorU.value.set(0,0,0,0),this.operator&&(this.operator.visible=t>.2)}setControls(t,e,n,i){this.cyclic.rotation.set(-e*.22,0,-t*.2),this.collective.rotation.x=n*.35}setCockpitMode(t){this.pilotR.visible=!t,this.glassMat.opacity=t?.12:.62,this.glassMat.envMapIntensity=t?.6:2.4}updateLights(t,e,n){const i=Math.sin(t*7.5)>.6?1:.06,r=t%1.3<.06?1:0,a=e?1.6:.8,o=this.lights;o.beaconTop.scale.setScalar(o.beaconTop.userData.size*i*a),o.beaconBot.scale.setScalar(o.beaconBot.userData.size*(Math.sin(t*7.5+1.6)>.6?1:.06)*a),o.strobeL.scale.setScalar(o.strobeL.userData.size*r*a),o.strobeR.scale.setScalar(o.strobeR.userData.size*r*a);for(const l of["navL","navR","tail"])o[l].scale.setScalar(o[l].userData.size*a);this.search.intensity=n?900:0,this.searchLens.material.color.setScalar(n?4:.25)}drawScreens(t){const e=this.screenCanvas.getContext("2d"),n=512,i=256;e.fillStyle="#05070a",e.fillRect(0,0,n,i),e.save(),e.beginPath(),e.rect(6,6,244,244),e.clip(),e.translate(128,128),e.rotate(-t.roll);const r=t.pitch*260;e.fillStyle="#2f6fd1",e.fillRect(-300,-300+r,600,300),e.fillStyle="#7a4a1e",e.fillRect(-300,r,600,300),e.strokeStyle="#fff",e.lineWidth=2,e.beginPath(),e.moveTo(-300,r),e.lineTo(300,r),e.stroke(),e.font="12px sans-serif",e.fillStyle="#fff",e.textAlign="center";for(let a=-30;a<=30;a+=10){if(!a)continue;const o=r-a*(Math.PI/180)*260;e.beginPath(),e.moveTo(-26,o),e.lineTo(26,o),e.stroke(),e.fillText(String(Math.abs(a)),40,o+4)}e.restore(),e.strokeStyle="#ffd400",e.lineWidth=4,e.beginPath(),e.moveTo(78,128),e.lineTo(112,128),e.lineTo(120,136),e.moveTo(178,128),e.lineTo(144,128),e.lineTo(136,136),e.stroke(),e.fillStyle="rgba(0,0,0,0.55)",e.fillRect(8,110,46,36),e.fillRect(202,110,46,36),e.fillStyle="#fff",e.font="bold 20px sans-serif",e.textAlign="center",e.fillText(String(Math.round(t.ias)),31,136),e.fillText(String(Math.round(t.alt/10)*10),225,136),e.font="bold 15px sans-serif",e.fillText(String(Math.round(t.hdg)).padStart(3,"0")+"°",128,26),e.save(),e.translate(256,0),e.fillStyle="#0b1016",e.fillRect(6,6,244,244),e.strokeStyle="#3b8bd8",e.lineWidth=2,e.beginPath(),e.arc(128,150,80,0,Math.PI*2),e.stroke(),e.save(),e.translate(128,150),e.rotate(-t.hdg*Math.PI/180),e.fillStyle="#fff",e.font="bold 14px sans-serif",e.textAlign="center",["N","E","S","W"].forEach((a,o)=>{e.save(),e.rotate(o*Math.PI/2),e.fillText(a,0,-86),e.restore()}),e.restore(),t.target&&(e.save(),e.translate(128,150),e.rotate((t.target.brg-t.hdg)*Math.PI/180),e.fillStyle="#ff38d8",e.beginPath(),e.moveTo(0,-78),e.lineTo(8,-62),e.lineTo(-8,-62),e.closePath(),e.fill(),e.restore()),e.fillStyle="#fff",e.beginPath(),e.moveTo(128,138),e.lineTo(136,160),e.lineTo(120,160),e.closePath(),e.fill(),e.font="bold 15px sans-serif",e.textAlign="left",e.fillStyle=t.tq>100?"#ffb020":"#45d483",e.fillText(`TQ ${Math.round(t.tq)}%`,14,30),e.fillStyle=t.nr<95?"#ff4040":"#45d483",e.fillText(`NR ${Math.round(t.nr)}%`,14,52),e.fillStyle="#fff",e.textAlign="right",t.target&&e.fillText(`${(t.target.dist/1852).toFixed(1)} NM`,242,30),e.restore(),this.screenTex.needsUpdate=!0}}function Ln(s){for(const t of Object.keys(s.attributes))["position","normal","color"].includes(t)||s.deleteAttribute(t);return s.attributes.normal||s.computeVertexNormals(),s}const Ge=s=>new Nt(s);function ns(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function is(s,t=!0,e=!0,n=4){const i=new Xs(s);return t&&(i.colorSpace=De),e&&(i.wrapS=i.wrapT=ci),i.anisotropy=n,i}function Na(s="house"){const t=ns(256,128),e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,256,128);for(let i=0;i<900;i++)e.fillStyle=`rgba(0,0,0,${Math.random()*.04})`,e.fillRect(Math.random()*256,Math.random()*128,2,2);const n=(i,r,a,o)=>{e.fillStyle="#d9d9d4",e.fillRect(i-3,r-3,a+6,o+8);const l=e.createLinearGradient(i,r,i+a,r+o);l.addColorStop(0,"#2b3a46"),l.addColorStop(.5,"#43596a"),l.addColorStop(1,"#1d2730"),e.fillStyle=l,e.fillRect(i,r,a,o),e.fillStyle="#e8e8e2",e.fillRect(i+a/2-1.5,r,3,o),e.fillRect(i,r+o*.4,a,3),s==="house"&&(e.fillStyle="#3f5a3a",e.fillRect(i-12,r-2,9,o+4),e.fillRect(i+a+3,r-2,9,o+4))};if(s==="glass"){e.fillStyle="#e9ecee",e.fillRect(0,0,256,128);const i=e.createLinearGradient(0,30,0,100);i.addColorStop(0,"#2d4b63"),i.addColorStop(1,"#5d7f99"),e.fillStyle=i,e.fillRect(0,34,256,62),e.fillStyle="#cfd5d9";for(let r=0;r<256;r+=32)e.fillRect(r,34,3,62)}else n(40,36,46,62),n(170,36,46,62);return e.fillStyle="rgba(0,0,0,0.12)",e.fillRect(0,124,256,4),is(t)}function Hg(){const s=ns(128,128),t=s.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,128,128);for(let e=0;e<8;e++)for(let n=0;n<8;n++){const i=e%2*8;t.fillStyle=`rgba(0,0,0,${.05+Math.random()*.12})`,t.fillRect(n*16+i,e*16,15,14),t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(n*16+i,e*16+14,16,2)}return is(s)}function wr(s,t,e,n=4){const i=new we(s,t+n,e);i.translate(0,(t+n)/2-n,0);const r=i.attributes.position,a=i.attributes.normal,o=i.attributes.uv;for(let l=0;l<r.count;l++){const c=Math.abs(a.getX(l)),h=Math.abs(a.getZ(l)),d=c>.5?r.getZ(l):r.getX(l);c>.5||h>.5?o.setXY(l,d/6,r.getY(l)/3):o.setXY(l,.02,.02)}return i}function _c(s,t,e,n=.5){const i=s/2+n,r=t/2+n,a=[[-i,0,-r],[i,0,-r],[0,e,-r],[-i,0,r],[i,0,r],[0,e,r]],o=[[0,2,1],[3,4,5],[0,3,5],[0,5,2],[1,2,5],[1,5,4]],l=[],c=[];for(const d of o)for(const f of d)l.push(...a[f]),c.push((a[f][2]+r)/3,(a[f][1]+Math.abs(a[f][0]))/2.2);const h=new Ee;return h.setAttribute("position",new $t(l,3)),h.setAttribute("uv",new $t(c,2)),h.computeVertexNormals(),h}function Mc(s){const t=ns(512,512),e=t.getContext("2d");e.fillStyle=s==="hospital"?"#3d4a42":"#5a5d60",e.fillRect(0,0,512,512);for(let n=0;n<2500;n++)e.fillStyle=`rgba(255,255,255,${Math.random()*.04})`,e.fillRect(Math.random()*512,Math.random()*512,3,3);return e.strokeStyle=s==="hospital"?"#ffffff":"#f0c400",e.lineWidth=16,e.beginPath(),e.arc(256,256,200,0,Math.PI*2),e.stroke(),s==="hospital"&&(e.fillStyle="#d8232a",e.fillRect(196,120,120,272),e.fillRect(120,196,272,120)),e.fillStyle="#ffffff",e.font="bold 240px Arial, Helvetica, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("H",256,262),e.strokeStyle="#ffffff",e.lineWidth=8,e.strokeRect(8,8,496,496),is(t,!0,!1)}class Vg{constructor(t,e,n){this.world=t,this.group=new qt,this.animated=[],this.windsocks=[],this.boats=[],this.turbines=[],this.pads=[];const i=t.meta,r=(l,c)=>t.terrainHeight(l,c),a=Dg(i,(l,c)=>t.terrainHeight(l,c));this.plan=a,this.ocean=n;const o=e.anisotropy;this.mats={wall:new Ft({map:Na("house"),roughness:.9}),block:new Ft({map:Na("block"),roughness:.85}),glass:new Ft({map:Na("glass"),roughness:.4,metalness:.2}),roof:new Ft({map:Hg(),roughness:.8}),flat:new Ft({color:Ge("#7b7d7c"),roughness:.95}),concrete:new Ft({color:Ge("#a9a8a2"),roughness:.95}),metal:new Ft({color:Ge("#9aa1a6"),roughness:.45,metalness:.7}),white:new Ft({color:Ge("#efefea"),roughness:.6}),red:new Ft({color:Ge("#b81d22"),roughness:.55}),asphalt:new Ft({color:Ge("#4a4b4d"),roughness:.95,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),dark:new Ft({color:Ge("#25282b"),roughness:.8}),wood:new Ft({color:Ge("#6e5a44"),roughness:.9})};for(const l of Object.values(this.mats))l.map&&(l.map.anisotropy=o);this.buildTown(a,r),this.buildRoads(a,r),this.buildHospital(i.hospital),this.buildBase(i.base,e),i.lighthouse&&this.buildLighthouse(i.lighthouse),this.buildTurbines(i.turbines),this.buildHarbour(i,r),this.group.traverse(l=>{l.isMesh&&(l.receiveShadow=!0)})}buildTown(t,e){const n={house1:{w:10,h:3.3,d:9,roof:2.6,mat:this.mats.wall},house2:{w:10,h:6.2,d:10,roof:3,mat:this.mats.wall},block3:{w:16,h:9.6,d:14,roof:0,mat:this.mats.block},block4:{w:16,h:12.8,d:14,roof:0,mat:this.mats.block}},i=["#f1ece1","#e9dcc0","#f3e6b4","#cfdde3","#ecc8b4","#d8d8d0"].map(Ge),r=["#a4482e","#5b5f63","#7d3328"].map(Ge),a=new Zt,o=new on,l=new R,c=new R;for(const[h,d]of Object.entries(n)){const f=t.buildings.filter(x=>x.type===h);if(!f.length)continue;const u=new bi(wr(d.w,d.h,d.d),d.mat,f.length);let p=null;if(d.roof)p=new bi(_c(d.w,d.d,d.roof),this.mats.roof,f.length);else{const x=sn([(()=>{const m=new we(d.w+.4,.8,d.d+.4);return m.translate(0,d.h+.1,0),m})(),(()=>{const m=new we(3,2.2,3);return m.translate(d.w*.2,d.h+1.4,0),m})(),(()=>{const m=new we(1.6,1.2,2.4);return m.translate(-d.w*.25,d.h+.9,d.d*.2),m})()].map(m=>(m.deleteAttribute("uv"),m)));p=new bi(x,this.mats.flat,f.length)}f.forEach((x,m)=>{const g=Math.min(e(x.x-x.w/2,x.z),e(x.x+x.w/2,x.z),e(x.x,x.z-x.d/2),e(x.x,x.z+x.d/2),x.h);o.setFromAxisAngle(new R(0,1,0),-x.rot),l.set(x.w/d.w,1,x.d/d.d),c.set(x.x,g,x.z),a.compose(c,o,l),u.setMatrixAt(m,a),u.setColorAt(m,i[x.c%i.length]),d.roof?(a.compose(c.clone().setY(g+d.h),o,l),p.setMatrixAt(m,a),p.setColorAt(m,r[x.r%r.length])):p.setMatrixAt(m,a),this.world.addBox({x:x.x,z:x.z,rot:x.rot,hw:x.w/2+.3,hd:x.d/2+.3,top:g+d.h+(d.roof?d.roof*.8:1),kind:"building"})}),u.castShadow=!0,p.castShadow=!0,u.computeBoundingSphere(),p.computeBoundingSphere(),this.group.add(u,p)}}buildRoads(t,e){const n=[],i=(r,a,o,l,c)=>{const h=Math.hypot(o-r,l-a),d=Math.max(1,Math.ceil(h/6)),f=(o-r)/h,p=-((l-a)/h)*c/2,x=f*c/2,m=[];for(let M=0;M<=d;M++){const T=M/d,w=r+(o-r)*T,v=a+(l-a)*T;for(const y of[-1,1]){const C=w+p*y,A=v+x*y;m.push(C,Math.max(e(C,A),e(w,v))+.14,A)}}const g=[];for(let M=0;M<d;M++){const T=M*2;g.push(T,T+1,T+2,T+1,T+3,T+2)}const _=new Ee;if(_.setAttribute("position",new $t(m,3)),_.setIndex(g),_.computeVertexNormals(),_.attributes.normal.getY(0)<0){const M=_.index.array;for(let T=0;T<M.length;T+=3){const w=M[T];M[T]=M[T+1],M[T+1]=w}_.computeVertexNormals()}n.push(_)};for(const r of t.segs)e((r[0]+r[2])/2,(r[1]+r[3])/2)<1||i(r[0],r[1],r[2],r[3],r[4]);if(n.length){const r=new xt(sn(n),this.mats.asphalt);r.receiveShadow=!0,this.group.add(r)}}buildHospital(t){const e=new qt;e.position.set(t.x,t.h,t.z),e.rotation.y=-t.rot;const n=54,i=34,r=18,a=new xt(wr(n,r,i,6),this.mats.glass);a.castShadow=!0,e.add(a);const o=new xt(new we(n+.6,1,i+.6),this.mats.white);o.position.y=r+.2,e.add(o);const l=new xt(new we(n,.4,i),this.mats.flat);l.position.y=r+.3,e.add(l);const c=r+3.2,h=new xt(new we(24,.6,24),this.mats.concrete);h.position.set(-n/2+15,c-.3,0),e.add(h);const d=new xt(new vn(23.4,23.4),new Ft({map:Mc("hospital"),roughness:.85}));d.rotation.x=-Math.PI/2,d.position.set(-n/2+15,c+.02,0),e.add(d);for(const[y,C]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const A=new xt(new we(.6,3,.6),this.mats.metal);A.position.set(-n/2+15+y*10,r+1.6,C*10),e.add(A)}const f=new xt(new Ri(16.6,.12,4,4),this.mats.metal);f.rotation.x=Math.PI/2,f.rotation.z=Math.PI/4,f.position.set(-n/2+15,c-.1,0),f.scale.set(1,1,1),e.add(f);const u=new Ke(.16,8,6),p=new es({color:5635959,toneMapped:!1});for(let y=0;y<16;y++){const C=y/16*Math.PI*2,A=new xt(u,p);A.position.set(-n/2+15+Math.cos(C)*10.6,c+.12,Math.sin(C)*10.6),e.add(A)}const x=new xt(new we(4,4,6),this.mats.white);x.position.set(-n/2+30,r+2.3,8),e.add(x);for(const[y,C]of[[10,-8],[16,6],[20,-6]]){const A=new xt(Se(4,2,3,.2),this.mats.metal);A.position.set(y,r+1.4,C),e.add(A)}const m=ns(512,128),g=m.getContext("2d");g.fillStyle="#ffffff",g.fillRect(0,0,512,128),g.fillStyle="#c8102e",g.fillRect(28,24,80,80),g.fillStyle="#ffffff",g.fillRect(56,36,24,56),g.fillRect(40,52,56,24),g.fillStyle="#1c2a36",g.font="bold 54px Arial, Helvetica, sans-serif",g.textBaseline="middle",g.fillText("HOSPITAL",132,66);const _=new xt(new vn(16,4),new Ft({map:is(m,!0,!1),roughness:.5,emissive:1118481}));_.position.set(4,r-2.5,i/2+.06),e.add(_);const S=_.clone();S.rotation.y=Math.PI,S.position.z=-i/2-.06,e.add(S);const M=new xt(new we(14,.5,6),this.mats.white);M.position.set(4,4.2,i/2+3),e.add(M),e.traverse(y=>{y.isMesh&&(y.castShadow=!0)}),this.group.add(e);const w=new R(-n/2+15,c,0).clone().applyEuler(new Mn(0,-t.rot,0)).add(new R(t.x,t.h,t.z));this.addWindsock(new R(-n/2+15+11,c,11).applyEuler(new Mn(0,-t.rot,0)).add(new R(t.x,t.h,t.z))),this.world.addBox({x:t.x,z:t.z,rot:t.rot,hw:n/2,hd:i/2,top:t.h+r+.7,kind:"building"});const v=this.world.addBox({x:w.x,z:w.z,rot:t.rot,hw:12,hd:12,top:t.h+c,kind:"pad",name:"hospital"});this.hospitalPad={pos:w,radius:8.5,name:"hospital",box:v},this.pads.push(this.hospitalPad)}buildBase(t,e){const n=new qt;n.position.set(t.x,t.h,t.z);const i=this.world.terrainHeight(t.x+40,t.z)-this.world.terrainHeight(t.x-40,t.z),r=this.world.terrainHeight(t.x,t.z+40)-this.world.terrainHeight(t.x,t.z-40),a=Math.atan2(-i,-r);n.rotation.y=a,this.baseRot=a;const o=new xt(new we(110,3,80),this.mats.concrete);o.position.y=-1.42,n.add(o);const l=Mc("base"),c=new Ft({map:l,roughness:.9}),h=[new R(-24,.1,12),new R(14,.1,12)];for(const B of h){const k=new xt(new vn(24,24),c);k.rotation.x=-Math.PI/2,k.position.copy(B),n.add(k)}const d=new xt(new vn(.4,40),new Ft({color:15253504,roughness:.8}));d.rotation.x=-Math.PI/2,d.position.set(-24,.11,-12),n.add(d);const f=new qt;f.position.set(-10,0,-26);const u=new te(15,15,30,32,1,!0,-Math.PI/2,Math.PI);u.rotateX(Math.PI/2),u.scale(1,.72,1);const p=new xt(u,new Ft({color:Ge("#8c9499"),roughness:.5,metalness:.6,side:rn}));p.position.y=1.5,f.add(p);const x=new xt(new oi(15,32,0,Math.PI),this.mats.white);x.scale.set(1,.72,1),x.position.set(0,1.5,-15),f.add(x);const m=new xt(new we(30.5,1.6,30.5),this.mats.white);m.position.y=.75,f.add(m);const g=new xt(new oi(14.6,32,0,Math.PI),new Ft({color:1382170,roughness:1}));g.scale.set(1,.7,1),g.position.set(0,1.5,14.2),f.add(g);const _=ns(512,96),S=_.getContext("2d");S.fillStyle="#c3161d",S.fillRect(0,0,512,96),S.fillStyle="#fff",S.font="bold 50px Arial, Helvetica, sans-serif",S.textAlign="center",S.textBaseline="middle",S.fillText("KESTREL AIR RESCUE",256,50);const M=new xt(new vn(16,3),new Ft({map:is(_,!0,!1),roughness:.6}));M.position.set(0,10.4,15.1),f.add(M),n.add(f);const T=new xt(wr(14,6.4,10,3),this.mats.block);T.position.set(30,0,-26),n.add(T);const w=new xt(new we(14.4,.6,10.4),this.mats.flat);w.position.set(30,6.6,-26),n.add(w);const v=new xt(Se(4,3,4,.3),this.mats.glass);v.position.set(33,8.4,-26),n.add(v);const y=new xt(new te(2,2,8,20),this.mats.white);y.rotation.z=Math.PI/2,y.position.set(44,2.2,10),n.add(y),n.traverse(B=>{B.isMesh&&(B.castShadow=!0)}),this.group.add(n),n.updateMatrixWorld(!0);const C=new Wn(e,{parked:!0}),A=h[1].clone().applyMatrix4(n.matrixWorld);C.root.position.set(A.x,A.y+1.55,A.z),C.root.rotation.y=a+Math.PI*.85,C.root.traverse(B=>{B.isMesh&&(B.castShadow=!0)}),this.group.add(C.root),this.parked=C;const I=h[0].clone().applyMatrix4(n.matrixWorld);this.startPad={pos:new R(I.x,t.h+.1,I.z),heading:Math.PI-a,name:"base",radius:9},this.pads.push(this.startPad);const P=(B,k)=>new R(B,0,k).applyMatrix4(n.matrixWorld),U=P(0,0);this.world.addBox({x:U.x,z:U.z,rot:-a,hw:55,hd:40,top:t.h+.08,kind:"apron"});const D=P(-10,-26);this.world.addBox({x:D.x,z:D.z,rot:-a,hw:15.5,hd:15.5,top:t.h+12.3,kind:"building"});const z=P(30,-26);this.world.addBox({x:z.x,z:z.z,rot:-a,hw:7.2,hd:5.2,top:t.h+10,kind:"building"}),this.world.addBox({x:A.x,z:A.z,rot:0,hw:5.5,hd:5.5,top:t.h+3.4,bottom:t.h,kind:"helicopter"}),this.addWindsock(P(-46,30).setY(t.h))}addWindsock(t){const e=new qt;e.position.copy(t);const n=new xt(new te(.06,.09,6,8),this.mats.metal);n.position.y=3,e.add(n);const i=ns(128,16),r=i.getContext("2d");for(let d=0;d<5;d++)r.fillStyle=d%2?"#ffffff":"#ff5a10",r.fillRect(d*25.6,0,25.6,16);const a=new te(.25,.42,2.6,16,6,!0);a.rotateZ(Math.PI/2),a.translate(1.3,0,0);const o=a.attributes.uv,l=a.attributes.position;for(let d=0;d<o.count;d++)o.setXY(d,1-l.getX(d)/2.6,o.getX(d));const c=new xt(a,new Ft({map:is(i,!0,!1),side:rn,roughness:.8})),h=new qt;h.position.y=5.8,h.add(c),e.add(h),e.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),this.group.add(e),this.windsocks.push({pivot:h,sock:c,phase:Math.random()*6}),this.world.addCylinder({x:t.x,z:t.z,r:.3,y0:t.y-1,y1:t.y+6.2,kind:"pole"})}buildLighthouse(t){const e=new qt;e.position.set(t.x,t.h-.5,t.z);const n=[[3.6,0],[3.4,1.5],[2.6,20],[2.4,21]].map(([x,m])=>new yt(x,m)),i=new $r(n,32),r=i.attributes.position,a=new Float32Array(r.count*3),o=Ge("#b51f24"),l=Ge("#efefea");for(let x=0;x<r.count;x++){const m=Math.floor(r.getY(x)/4.2)%2?o:l;a[x*3]=m.r,a[x*3+1]=m.g,a[x*3+2]=m.b}i.setAttribute("color",new Ue(a,3)),e.add(new xt(i,new Ft({vertexColors:!0,roughness:.6})));const c=new xt(new te(3.3,3.3,.4,32),this.mats.dark);c.position.y=21.2,e.add(c);const h=new xt(new Ri(3.25,.05,4,40),this.mats.dark);h.rotation.x=Math.PI/2,h.position.y=22.3,e.add(h);const d=new xt(new te(1.8,1.8,2.6,16),new Ft({color:16774872,emissive:16771496,emissiveIntensity:.6,roughness:.1,metalness:.2}));d.position.y=22.7,e.add(d);const f=new xt(new Ke(2.1,20,10,0,Math.PI*2,0,Math.PI/2),this.mats.red);f.position.y=24,e.add(f);const u=new xt(wr(9,3.4,7,2),this.mats.wall);u.position.set(8,0,2),e.add(u);const p=new xt(_c(9,7,2.4),this.mats.roof);p.material=this.mats.roof.clone(),p.material.color=Ge("#5b5f63"),p.position.set(8,3.4,2),e.add(p),e.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),this.group.add(e),this.world.addCylinder({x:t.x,z:t.z,r:3.8,y0:t.h-5,y1:t.h+26,kind:"lighthouse"}),this.world.addBox({x:t.x+8,z:t.z+2,rot:0,hw:4.8,hd:3.8,top:t.h+5.5,kind:"building"})}buildTurbines(t){const e=ii({span:36,rootChord:3,tipChord:.9,sweep:1.2,thickness:.16,twist:-.25,sections:14,chordPts:8,tipRound:.06});e.translate(1.6,0,-1);const n=[];for(let h=0;h<3;h++){const d=e.clone();d.rotateZ(h/3*Math.PI*2),n.push(d.toNonIndexed())}const i=new Ke(1.8,16,12);i.scale(1,1,1.4);for(const h of n)h.deleteAttribute("uv");const r=i.toNonIndexed();r.deleteAttribute("uv");const a=sn([...n,r]);a.rotateY(Math.PI/2);const o=new te(1.3,2.2,72,24);o.translate(0,36,0);const l=Se(3.6,3.6,10,.8),c=new Ft({color:Ge("#eceeed"),roughness:.45});for(const h of t){const d=new qt;d.position.set(h.x,h.h-1,h.z);const f=new xt(o,c);d.add(f);const u=new qt;u.position.y=73,d.add(u);const p=new xt(l,c);p.position.z=2,u.add(p);const x=new qt;x.position.z=-3.6,u.add(x);const m=new xt(a,c);m.rotation.y=-Math.PI/2,x.add(m);const g=new xt(new Ke(.35,8,6),new es({color:16719904,toneMapped:!1}));g.position.set(0,2,4),u.add(g),d.traverse(S=>{S.isMesh&&(S.castShadow=!0)}),this.group.add(d);const _={group:d,yaw:u,rotor:x,lamp:g,hub:new R(h.x,h.h-1+73,h.z),angle:Math.random()*6};this.turbines.push(_),this.world.addCylinder({x:h.x,z:h.z,r:2.6,y0:h.h-5,y1:h.h+75,kind:"wind turbine"})}}buildHarbour(t,e){const n=t.town;let i=null;for(let c=0;c<32;c++){const h=c/32*Math.PI*2;for(let d=50;d<800;d+=10){const f=n.x+Math.cos(h)*d,u=n.z+Math.sin(h)*d;if(e(f,u)<-.5){(!i||d<i.r)&&(i={x:f,z:u,ang:h,r:d});break}}}if(!i)return;this.harbour=i;const r=new qt;r.position.set(i.x,0,i.z),r.rotation.y=-i.ang+Math.PI/2;const a=new xt(new we(5,1.2,70),this.mats.concrete);a.position.set(0,1.2,25),r.add(a);for(let c=0;c<9;c++){const h=new xt(new te(.3,.3,8,8),this.mats.wood);h.position.set(c%2?2.4:-2.4,-2.5,c*8-6),r.add(h)}r.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),this.group.add(r),r.updateMatrixWorld(!0);const o=Ys(5);for(let c=0;c<6;c++){const h=c%2?1:-1,f=new R(h*(7+o()*2),0,8+c*9).applyMatrix4(r.matrixWorld);if(e(f.x,f.z)>-1.2)continue;const u=wh(o()<.5?"fishing":"yacht",o);u.position.copy(f),u.rotation.y=r.rotation.y+(o()-.5)*.3,this.group.add(u),this.boats.push({obj:u,base:f.clone(),phase:o()*6,yaw:u.rotation.y})}const l=new R(0,0,25).applyMatrix4(r.matrixWorld);this.world.addBox({x:l.x,z:l.z,rot:r.rotation.y*-1,hw:2.5,hd:35,top:1.8,bottom:-3,kind:"pier"})}update(t,e,n,i){const r=Math.hypot(n.x,n.z),a=Math.atan2(n.x,n.z);for(const o of this.windsocks){o.pivot.rotation.set(0,a-Math.PI/2,0);const l=Math.max(0,1-r/9)*1.2;o.sock.rotation.z=-l+Math.sin(e*3+o.phase)*.06*Math.min(1,r/4)}for(const o of this.turbines)o.yaw.rotation.y=a+Math.PI,o.angle+=t*(.4+r*.09),o.rotor.rotation.z=o.angle,o.lamp.visible=e%2<1;for(const o of this.boats){const l=i(o.base.x,o.base.z);o.obj.position.y=l-.15,o.obj.rotation.set(Math.sin(e*.9+o.phase)*.04,o.yaw,Math.sin(e*.7+o.phase)*.05)}}}function wh(s="fishing",t=Math.random,e){const n=new qt,i=s==="fishing"?11:9,r=Ji([{z:-i/2,w:0,top:1.4,bot:.4,yc:1.1,nt:2,nb:2},{z:-i/2+1.2,w:1.3,top:1.35,bot:-.6,yc:.9,nt:2,nb:2},{z:-i/4,w:2,top:1.3,bot:-.95,yc:.85,nt:2.4,nb:2.2},{z:i/4,w:2.1,top:1.3,bot:-.9,yc:.85,nt:2.6,nb:2.4},{z:i/2,w:1.8,top:1.3,bot:-.2,yc:.9,nt:3,nb:3},{z:i/2+.02,w:0,top:1,bot:.9,yc:.95,nt:2,nb:2}],{around:40,rings:40}),a=["#1f4e79","#b0262a","#2f6b3c","#f1f1ea","#e0a020"],o=e||a[Math.floor(t()*a.length)],l=new Ft({color:Ge(o),roughness:.55,side:rn}),c=new xt(r,l);n.add(c);const h=new xt(new we(3.6,.15,i-1.6),new Ft({color:Ge("#8a7a62"),roughness:.9}));h.position.set(0,1.15,.4),n.add(h);const d=new Ft({color:Ge("#f2f2ee"),roughness:.6});if(s==="fishing"){const f=new xt(Se(2.6,2.2,3,.2),d);f.position.set(0,2.3,-1.2),n.add(f);const u=new xt(new we(2.4,.6,3.05),new Ft({color:1713712,roughness:.1}));u.position.set(0,2.8,-1.2),n.add(u);const p=new xt(new te(.08,.1,6,8),d);p.position.set(0,4,1.5),n.add(p);const x=new xt(new te(.06,.06,4,6),d);x.rotation.x=1,x.position.set(0,4.2,3),n.add(x)}else{const f=new xt(Se(2.2,.9,3,.3),d);f.position.set(0,1.6,-.3),n.add(f);const u=new xt(new te(.07,.09,12,8),d);u.position.set(0,7,-1.5),n.add(u)}return n.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),n}const Wg=[5804542996261093e-21,13562911419845635e-21,30265902468824876e-21],Xg=[18399918514433978e-2,27798023919660528e-2,40790479543861094e-2],Ua={morning:{label:"Morning",elev:16,azim:118,turbidity:3,rayleigh:1.5,exposure:.68,cloud:.36},midday:{label:"Midday",elev:52,azim:200,turbidity:2.4,rayleigh:1.2,exposure:.56,cloud:.42},sunset:{label:"Golden hour",elev:7,azim:252,turbidity:4,rayleigh:2.2,exposure:.8,cloud:.4}},qg=`
uniform vec3 sunDir;
uniform float rayleigh;
uniform float turbidity;
uniform float mieCoefficient;
varying vec3 vDir;
varying vec3 vBetaR;
varying vec3 vBetaM;
varying float vSunE;
varying float vSunfade;
const float e = 2.718281828459045;
const vec3 totalRayleigh = vec3(5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5);
const vec3 MieConst = vec3(1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14);
const float cutoffAngle = 1.6110731556870734;
const float steepness = 1.5;
const float EE = 1000.0;
float sunIntensity(float zenithAngleCos) {
  zenithAngleCos = clamp(zenithAngleCos, -1.0, 1.0);
  return EE * max(0.0, 1.0 - pow(e, -((cutoffAngle - acos(zenithAngleCos)) / steepness)));
}
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
  vSunE = sunIntensity(sunDir.y);
  vSunfade = 1.0 - clamp(1.0 - exp(sunDir.y * 450000.0 / 450000.0), 0.0, 1.0);
  float rc = rayleigh - (1.0 - vSunfade);
  vBetaR = totalRayleigh * rc;
  vBetaM = 0.434 * (0.2 * turbidity) * 10E-18 * MieConst * mieCoefficient;
}`,Yg=`
uniform vec3 sunDir;
uniform float mieDirectionalG;
uniform float skyScale;
uniform sampler2D cloudTex;
uniform float cloudCover;
uniform float cloudTime;
uniform vec2 cloudWind;
uniform float envMode;
uniform vec3 groundColor;
uniform vec3 sunLightColor;
uniform vec3 uFogColor;
varying vec3 vDir;
varying vec3 vBetaR;
varying vec3 vBetaM;
varying float vSunE;
varying float vSunfade;
const float pi = 3.141592653589793;
const float rayleighZenithLength = 8.4E3;
const float mieZenithLength = 1.25E3;
const float sunAngularDiameterCos = 0.99995;
float rayleighPhase(float c) { return 0.05968310365946075 * (1.0 + c * c); }
float hgPhase(float c, float g) {
  float g2 = g * g;
  return 0.07957747154594767 * (1.0 - g2) / pow(1.0 - 2.0 * g * c + g2, 1.5);
}
vec3 skyRadiance(vec3 dir, out vec3 Fex) {
  float zen = acos(max(0.0, dir.y));
  float inv = 1.0 / (cos(zen) + 0.15 * pow(93.885 - zen * 180.0 / pi, -1.253));
  float sR = rayleighZenithLength * inv;
  float sM = mieZenithLength * inv;
  Fex = exp(-(vBetaR * sR + vBetaM * sM));
  float cosT = dot(dir, sunDir);
  vec3 bR = vBetaR * rayleighPhase(cosT * 0.5 + 0.5);
  vec3 bM = vBetaM * hgPhase(cosT, mieDirectionalG);
  vec3 Lin = pow(vSunE * ((bR + bM) / (vBetaR + vBetaM)) * (1.0 - Fex), vec3(1.5));
  Lin *= mix(vec3(1.0), pow(vSunE * ((bR + bM) / (vBetaR + vBetaM)) * Fex, vec3(0.5)), clamp(pow(1.0 - sunDir.y, 5.0), 0.0, 1.0));
  vec3 L0 = vec3(0.1) * Fex;
  return (Lin + L0) * 0.04 + vec3(0.0, 0.0003, 0.00075);
}
void main() {
  vec3 dir = normalize(vDir);
  vec3 d2 = dir;
  d2.y = max(d2.y, 0.0);
  d2 = normalize(d2 + vec3(0.0, 0.0001, 0.0));
  vec3 Fex;
  vec3 col = skyRadiance(d2, Fex);
  float cosT = dot(dir, sunDir);
  if (envMode < 0.5) {
    float disc = smoothstep(sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosT);
    col += disc * min(vSunE * Fex, vec3(80.0)) * 19.0;
  }
  // cloud layer at ~2.4 km
  if (dir.y > 0.0) {
    float camH = cameraPosition.y;
    float t = (2400.0 - camH) / max(dir.y, 0.02);
    vec2 p = cameraPosition.xz + dir.xz * t;
    vec2 uv = p / 14000.0 + cloudWind * cloudTime;
    float base = texture2D(cloudTex, uv).r;
    float bill = texture2D(cloudTex, uv * 2.3 + 0.17).g;
    float fine = texture2D(cloudTex, uv * 6.1 - cloudWind * cloudTime * 2.0).b;
    float dens = base * 0.62 + bill * 0.28 + fine * 0.14;
    float cov = 1.0 - cloudCover;
    float c = smoothstep(cov * 0.86, cov * 0.86 + 0.22, dens);
    // light: sample towards the sun for self-shadowing
    vec2 uvS = uv + normalize(sunDir.xz + 1e-4) * 0.012;
    float densS = texture2D(cloudTex, uvS).r * 0.62 + texture2D(cloudTex, uvS * 2.3 + 0.17).g * 0.28 + fine * 0.14;
    float shade = 1.0 - 0.65 * smoothstep(cov * 0.86, cov * 0.86 + 0.3, densS);
    vec3 amb = col * 1.6 + vec3(0.02, 0.022, 0.026);
    vec3 lit = sunLightColor * (0.55 + 0.45 * shade) * 0.55;
    float silver = pow(max(cosT, 0.0), 8.0) * (1.0 - c) * 2.0;
    vec3 cc = amb * (0.65 + 0.35 * (1.0 - c)) + lit * shade + sunLightColor * silver * 0.4;
    float fade = exp(-t / 42000.0) * smoothstep(0.0, 0.08, dir.y);
    col = mix(col, cc, c * fade * 0.96);
  }
  if (dir.y < 0.0) {
    vec3 below = envMode > 0.5 ? groundColor : uFogColor;
    col = mix(col, below, smoothstep(0.0, envMode > 0.5 ? 0.06 : 0.02, -dir.y));
  }
  gl_FragColor = vec4(col * skyScale, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class $g{constructor(t,e){this.renderer=t,this.uniforms={sunDir:{value:new R(0,1,0)},rayleigh:{value:1.5},turbidity:{value:3},mieCoefficient:{value:.005},mieDirectionalG:{value:.82},skyScale:{value:1},cloudTex:{value:e},cloudCover:{value:.4},cloudTime:{value:0},cloudWind:{value:new yt(.002,6e-4)},envMode:{value:0},groundColor:{value:new Nt(.05,.06,.05)},sunLightColor:{value:new Nt(1,1,1)},uFogColor:qn.uFogColor};const n=new Un({uniforms:this.uniforms,vertexShader:qg,fragmentShader:Yg,side:Je,depthWrite:!1,depthTest:!0});this.mesh=new xt(new Ke(1e3,48,24),n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this.sun=new Sd(16777215,3),this.sun.castShadow=!0,this.sunColor=new Nt,this.envScene=new Zc,this.envMesh=new xt(this.mesh.geometry,n),this.envMesh.frustumCulled=!1,this.envScene.add(this.envMesh),this.cubeRT=new Zr(128,{type:An,generateMipmaps:!0,minFilter:fn}),this.cubeCam=new Gr(1,5e3,this.cubeRT),this.pmrem=new Ws(t),this.envMap=null}setPreset(t){this.preset=t;const e=be.degToRad(t.elev),n=be.degToRad(t.azim),i=new R(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e));this.uniforms.sunDir.value.copy(i),this.uniforms.turbidity.value=t.turbidity,this.uniforms.rayleigh.value=t.rayleigh,this.uniforms.cloudCover.value=t.cloud,this.renderer.toneMappingExposure=t.exposure;const r=this.transmittance(i),a=this.sunIntensity(i.y),o=Math.max(r[0],r[1],r[2]);this.sunColor.setRGB(r[0]/o,r[1]/o,r[2]/o),this.uniforms.sunLightColor.value.copy(this.sunColor).multiplyScalar(Math.min(1.4,a/600)*1),this.sun.color.copy(this.sunColor);const l=this.transmittance(new R(0,1,0)),c=g=>.2126*g[0]+.7152*g[1]+.0722*g[2],h=Math.min(1,c(r)/c(l));this.sun.intensity=4.2*(.35+.65*h)*be.smoothstep(i.y,0,.07);const d=new R(-i.x,0,-i.z).normalize(),f=new R(i.x,0,i.z).normalize(),u=new R(-i.z,0,i.x).normalize(),p=this.radiance(new R(d.x,.04,d.z).normalize(),i),x=this.radiance(new R(u.x,.04,u.z).normalize(),i),m=this.radiance(new R(f.x,.04,f.z).normalize(),i);qn.uFogColor.value.setRGB((p[0]+x[0])/2,(p[1]+x[1])/2,(p[2]+x[2])/2),qn.uFogSunColor.value.setRGB(m[0],m[1],m[2]),qn.uFogSunDir.value.copy(i),this.uniforms.groundColor.value.setRGB(.035,.045,.04).multiplyScalar(.6+i.y),this.updateEnvironment()}sunIntensity(t){return t=Math.max(-1,Math.min(1,t)),1e3*Math.max(0,1-Math.exp(-((1.6110731556870734-Math.acos(t))/1.5)))}betas(){const t=this.preset,e=1-Math.min(1,Math.max(0,1-Math.exp(this.uniforms.sunDir.value.y))),n=t.rayleigh-(1-e),i=Wg.map(a=>a*n),r=Xg.map(a=>.434*(.2*t.turbidity)*1e-17*a*this.uniforms.mieCoefficient.value);return{bR:i,bM:r}}transmittance(t){const{bR:e,bM:n}=this.betas(),i=Math.acos(Math.max(0,t.y)),r=1/(Math.cos(i)+.15*Math.pow(93.885-i*180/Math.PI,-1.253));return[0,1,2].map(a=>Math.exp(-(e[a]*8400*r+n[a]*1250*r)))}radiance(t,e){const{bR:n,bM:i}=this.betas(),r=Math.acos(Math.max(0,t.y)),a=1/(Math.cos(r)+.15*Math.pow(93.885-r*180/Math.PI,-1.253)),o=this.sunIntensity(e.y),l=t.dot(e),c=.05968310365946075*(1+Math.pow(l*.5+.5,2)),h=this.uniforms.mieDirectionalG.value,d=.07957747154594767*(1-h*h)/Math.pow(1-2*h*l+h*h,1.5),f=Math.min(1,Math.max(0,Math.pow(1-e.y,5))),u=[];for(let p=0;p<3;p++){const x=Math.exp(-(n[p]*8400*a+i[p]*1250*a)),m=(n[p]*c+i[p]*d)/(n[p]+i[p]);let g=Math.pow(o*m*(1-x),1.5);g*=1+(Math.pow(o*m*x,.5)-1)*f,u.push(((g+.1*x)*.04+[0,3e-4,75e-5][p])*this.uniforms.skyScale.value)}return u}updateEnvironment(){const t=this.uniforms;t.envMode.value=1,this.envMesh.position.set(0,0,0),this.cubeCam.position.set(0,200,0),this.cubeCam.update(this.renderer,this.envScene),t.envMode.value=0,this.envMap&&this.envMap.dispose(),this.envMap=this.pmrem.fromCubemap(this.cubeRT.texture).texture}update(t,e){this.mesh.position.copy(t.position);const n=t.far*.9/1e3;this.mesh.scale.setScalar(n),this.uniforms.cloudTime.value+=e}}const br=9.81,dn=()=>new R;class Zg{constructor(){this.emptyMass=2780,this.extraMass=0,this.I=new R(6200,7600,2500),this.R=5.5,this.A=Math.PI*this.R*this.R,this.sigma=4*.32/(Math.PI*this.R),this.a=5.7,this.Cd0=.0095,this.omega0=41,this.Irotor=2150,this.thMin=be.degToRad(.5),this.thMax=be.degToRad(15.5),this.hub=new R(0,1.62,.05),this.maxTiltPitch=be.degToRad(10),this.maxTiltRoll=be.degToRad(8),this.Khub=42e3,this.tailPos=new R(-.34,1.17,7.1),this.trTrim=1550,this.trK=150,this.Pmcp=64e4,this.Pmax=79e4,this.contacts=[[1.02,-1.55,-2.15],[1.02,-1.55,1.62],[-1.02,-1.55,-2.15],[-1.02,-1.55,1.62],[1.02,-1.55,-.3],[-1.02,-1.55,-.3]].map(t=>new R(...t)),this.tailContact=new R(0,-.42,7.3),this.reset(new R(0,10,0),0),this._v=[dn(),dn(),dn(),dn(),dn(),dn(),dn(),dn()],this._q=new on,this._qi=new on}get mass(){return this.emptyMass+this.extraMass}reset(t,e,n=!0){this.pos=t.clone(),this.vel=dn(),this.q=new on().setFromAxisAngle(new R(0,1,0),-e),this.w=dn(),this.omega=this.omega0,this.lambdaI=.05,this.engineP=3e5,this.tilt=new yt(0,0),this.controls={col:n?.05:.5,cx:0,cy:0,ped:0},this.thrust=0,this.power=0,this.torquePct=0,this.Ttail=0,this.onGround=n,this.contactCount=0,this.groundSpeed=0,this.maxImpact=0,this.impactPoint=null,this.vrs=0,this.etl=0,this.groundEffect=0,this.hubAGL=10,this.ropeForce=dn(),this.ropePoint=dn(),this.coning=.04,this.accel=dn(),this.lastImpactV=0,this.engineOn=!0,this.Qmain=0}step(t,e){const n=this._v,i=this.mass,r=this.controls,a=this.q,o=this._qi.copy(a).invert(),l=e.air(this.pos),c=l.rho,h=n[0].copy(this.vel).sub(l.wind),d=n[1].copy(h).applyQuaternion(o),f=this.w,u=-d.z,p=.0021,x=r.cy*this.maxTiltPitch-p*u+.04*f.x,m=r.cx*this.maxTiltRoll-p*d.x+.04*f.z,g=1-Math.exp(-t/.055);this.tilt.x+=(x-this.tilt.x)*g,this.tilt.y+=(m-this.tilt.y)*g;const _=Math.sin(this.tilt.x),S=Math.cos(this.tilt.x),M=Math.sin(this.tilt.y),T=Math.cos(this.tilt.y),w=n[2].set(M*S,T*S,-_).normalize(),v=Math.max(1,this.omega*this.R),y=n[3].copy(f).cross(this.hub).add(d),C=y.dot(w),A=n[4].copy(y).addScaledVector(w,-C),I=A.length()/v,P=C/v,U=n[5].copy(this.hub).applyQuaternion(a).add(this.pos),D=e.surface(U.x,U.z,U.y-.5),z=e.water?e.water(U.x,U.z):-1e9,B=Math.max(D.h,z),k=Math.max(.3,U.y-B);this.hubAGL=k;const et=Math.min(.4,Math.pow(this.R/(4*k),2)),W=1-et;this.groundEffect=et;const q=this.thMin+(this.thMax-this.thMin)*r.col,$=this.sigma*this.a/2,ht=q*(1/3+I*I/2);let St=P+this.lambdaI,Y=0;for(let J=0;J<6;J++){Y=$*(ht-St/2);const st=Math.sqrt(I*I+St*St)+1e-5,ot=St-P-W*Y/(2*st),Z=-$/2,Q=1-W*(Z*st-Y*(St/st))/(2*st*st);let it=ot/(Math.abs(Q)>1e-4?Q:1e-4);if(it=Math.max(-.04,Math.min(.04,it)),St-=it,Math.abs(it)<1e-6)break}Y=Math.max(-.003,$*(ht-St/2));const ut=Math.max(-.25,Math.min(.3,St-P));this.lambdaI=ut;let vt=Y*c*this.A*v*v;const bt=Math.sqrt(Math.max(1,i*br)/(2*c*this.A)),gt=-C/bt,Ot=1-be.smoothstep(A.length(),6,13),_e=Math.max(0,1-Math.abs(gt-.85)/.55)*Ot;this.vrs=this.vrs+(_e-this.vrs)*Math.min(1,t*3),this.vrs>.02&&(this.vrsPhase=(this.vrsPhase||0)+t*(5+Math.random()*6),vt*=1-.34*this.vrs+.1*this.vrs*Math.sin(this.vrsPhase)),this.etl=be.smoothstep(A.length(),6,14),this.thrust=vt,this.coning+=(vt/(i*br)*.04-this.coning)*Math.min(1,t*6);const Dt=vt*(P+ut)*v,Qt=this.sigma*this.Cd0/8*c*this.A*v*v*v*(1+4.65*I*I),ne=this.tailPos,Wt=n[6].copy(f).cross(ne).add(d),pe=this.omega/this.omega0;let ge=this.trTrim*pe*pe*(1-r.ped*1.6)-this.trK*Wt.x;ge=Math.max(-2600,Math.min(4300,ge)),this.Ttail=ge;const Ie=Math.pow(Math.abs(ge),1.5)/Math.sqrt(2*c*3)+9e3*pe,he=Dt+Qt+Ie+14e3;this.power=he,this.torquePct=he/this.Pmcp*100;const je=Math.pow(c/1.225,.85),Te=this.engineOn?this.Pmax*je:0,Ve=he+2.6*(this.omega0-this.omega)*this.Irotor*this.omega0,We=Math.max(0,Math.min(Te,Ve));this.engineP+=(We-this.engineP)*(1-Math.exp(-t/.32)),this.omega+=(this.engineP-he)/(this.Irotor*Math.max(5,this.omega))*t,this.omega=Math.max(0,Math.min(this.omega0*1.12,this.omega)),this.Qmain=(Dt+Qt)/Math.max(5,this.omega);const Ae=n[7].copy(w).multiplyScalar(vt),O=new R().copy(this.hub).cross(Ae);O.x+=-_*this.Khub*pe*pe,O.z+=-M*S*this.Khub*pe*pe;const ze=Math.max(.3,vt/(i*br));O.x-=19e3*ze*f.x,O.z-=8500*ze*f.z,O.y-=this.Qmain;const fe=new R(ge,0,0);Ae.add(fe),O.add(new R().copy(ne).cross(fe));const le=d.length();Ae.x-=.5*c*le*8.5*d.x,Ae.y-=.5*c*le*11*d.y,Ae.z-=.5*c*le*1.9*d.z;const dt=(J,st,ot)=>{const Z=new R().copy(f).cross(J).add(d),Q=Z.dot(st),it=-.5*c*ot*1.1*Z.length()*Q,N=new R().copy(st).multiplyScalar(it);Ae.add(N),O.add(new R().copy(J).cross(N))};dt(new R(0,.95,6.9),new R(1,0,0),1.35),dt(new R(0,.3,5.3),new R(0,1,0),1.5),O.y-=2200*f.y*(1+le*.05);const Me=Ae.applyQuaternion(a);if(Me.y-=i*br,this.ropeForce.lengthSq()>0){Me.add(this.ropeForce);const J=n[0].copy(this.ropePoint).applyQuaternion(a),st=new R().copy(J).cross(this.ropeForce).applyQuaternion(o);O.add(st)}let Ct=0;this.maxImpact=0;const Ut=this.contacts;for(let J=0;J<=Ut.length;J++){const st=J<Ut.length?Ut[J]:this.tailContact,ot=n[0].copy(st).applyQuaternion(a),Z=n[4].copy(ot).add(this.pos),Q=e.surface(Z.x,Z.z,Z.y+.5),it=Q.h-Z.y;if(it<=0)continue;Ct++;const N=n[5].copy(f).applyQuaternion(a),j=n[6].copy(N).cross(ot).add(this.vel),K=Q.n||n[3].set(0,1,0),lt=j.dot(K);-lt>this.maxImpact&&(this.maxImpact=-lt,this.impactPoint=J);let at=14e4*Math.min(it,.4)-14e3*lt;at<0&&(at=0);const ct=new R().copy(K).multiplyScalar(at),At=new R().copy(j).addScaledVector(K,-lt),Bt=At.length();if(Bt>1e-4){const rt=Math.min(.75*at,26e3*Bt);ct.addScaledVector(At,-rt/Bt)}Me.add(ct),O.add(new R().copy(ot).cross(ct).applyQuaternion(o))}this.contactCount=Ct,this.onGround=Ct>=2,this.accel.copy(Me).divideScalar(i),this.vel.addScaledVector(this.accel,t),this.pos.addScaledVector(this.vel,t);const L=this.I,b=n[1].set(L.x*f.x,L.y*f.y,L.z*f.z),G=n[2].copy(f).cross(b);f.x+=(O.x-G.x)/L.x*t,f.y+=(O.y-G.y)/L.y*t,f.z+=(O.z-G.z)/L.z*t;const nt=this._q.set(f.x*t*.5,f.y*t*.5,f.z*t*.5,0);nt.premultiply(a),a.x+=nt.x,a.y+=nt.y,a.z+=nt.z,a.w+=nt.w,a.normalize()}attitude(t={}){const e=this._v[0].set(0,0,-1).applyQuaternion(this.q),n=this._v[1].set(1,0,0).applyQuaternion(this.q);t.pitch=Math.asin(Math.max(-1,Math.min(1,e.y))),t.roll=Math.asin(Math.max(-1,Math.min(1,-n.y))),t.heading=Math.atan2(e.x,-e.z);const i=this._v[2].set(0,1,0).applyQuaternion(this.q);return t.upY=i.y,t}collectiveFor(t,e){const n=Math.max(1,this.omega*this.R),i=t/(e*this.A*n*n),r=Math.sqrt(Math.max(1e-5,i/2))*(1-this.groundEffect)*(1-.45*this.etl),a=this.sigma*this.a/2;return(3*(i/a+r/2)-this.thMin)/(this.thMax-this.thMin)}}const ae=(s,t,e)=>s<t?t:s>e?e:s,mn=(s,t=1.6)=>Math.sign(s)*Math.pow(Math.abs(s),t),Kg=s=>{for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s};class Jg{constructor(t){this.fm=t,this.mode="easy",this.att={},this.reset()}reset(t=.05){this.lever=t,this.iPitch=0,this.iRoll=0,this.iYaw=0,this.iVz=0,this.iVf=0,this.iVr=0,this.holdHdg=null,this.holdAlt=null,this.holdPos=null,this.trim={x:-.13,y:-.08},this.vzCmd=0}setMode(t){t!==this.mode&&(this.mode=t,this.lever=this.fm.controls.col,this.holdHdg=null,this.holdAlt=null,this.holdPos=null)}trimNow(t){this.mode==="realistic"&&(this.trim.x=ae(this.fm.controls.cx,-.6,.6),this.trim.y=ae(this.fm.controls.cy,-.6,.6))}update(t,e,n){const i=this.fm,r=i.controls,a=i.attitude(this.att),o=i.w,l=i.mass,c=9.81,h=a.heading,d=Math.sin(h),f=Math.cos(h),u=i.vel.x*d-i.vel.z*f,p=i.vel.x*f+i.vel.z*d,x=i.vel.y,m=-o.z,g=Math.hypot(u,p),_=ae((1-i.Qmain/(7.1*Math.max(200,i.trTrim*(i.omega/i.omega0)**2)))/1.6,-1,1);if(this.mode==="realistic"){t.lever!=null?this.lever=t.lever:this.lever=ae(this.lever+t.col*.5*e,0,1),r.col=this.lever,r.cy=ae(this.trim.y+mn(t.cy,1.35)*.85+.22*o.x,-1,1),r.cx=ae(this.trim.x+mn(t.cx,1.35)*.85-.25*m,-1,1),r.ped=ae(mn(t.ped,1.3)+.35*o.y+.25*_,-1,1);return}let S,M,T;const w=i.onGround,v=Math.abs(t.cx)<.04&&Math.abs(t.cy)<.04;if(this.mode==="easy"){this.fast=this.fast?u>14:u>19;const I=this.fast;let P=t.cy>0?mn(t.cy)*52:mn(t.cy)*12,U=I?0:mn(t.cx)*13;if(v&&g<2.5&&!w){this.holdPos||(this.holdPos=i.pos.clone());const St=this.holdPos.x-i.pos.x,Y=this.holdPos.z-i.pos.z,ut=St*d-Y*f,vt=St*f+Y*d;P=ae(ut*.45,-2.5,2.5),U=ae(vt*.45,-2.5,2.5)}else this.holdPos=null;const D=ae((106-i.torquePct)/12,.15,1),z=ae(.7*(P-u),-1.8,2.6*D),B=I?ae(-.25*p,-.8,.8):ae(.9*(U-p),-2.8,2.8);this.iVf=ae(this.iVf+(P-u)*e*.02,-.12,.12),I?this.iVr*=1-e*.5:this.iVr=ae(this.iVr+(U-p)*e*.025,-.12,.12);const k=.5*n*1.9*u*Math.abs(u)/l;S=-Math.atan2(z+k,c)-this.iVf,M=Math.atan2(B,c)+this.iVr,I&&(M+=mn(t.cx,1.3)*be.degToRad(32)),S=ae(S,-.3,.16),M=ae(M,-.55,.55),T=-mn(t.ped,1.4)*.85,I&&(T+=-c*Math.tan(M)/Math.max(15,g));let et=t.col>0?t.col*6*ae((104-i.torquePct)/10+.3,.2,1):t.col*6.5;const W=i.hubAGL-3.15;Math.abs(t.col)<.04?(this.holdAlt==null&&!w&&(this.holdAlt=i.pos.y),this.holdAlt!=null&&(et=ae((this.holdAlt-i.pos.y)*.8,-2,2))):this.holdAlt=null,et<0&&(et=Math.max(et,-(.35+Math.max(0,W)*.45))),w&&t.col<=.04&&(et=-1,this.holdAlt=null),this.vzCmd=et;const q=Math.max(.5,a.upY),$=i.collectiveFor(l*(c+ae(1.4*(et-x),-4,5))/q,n);this.iVz=ae(this.iVz+(et-x)*e*.05,-.15,.15);let ht=$+.03*(et-x)+this.iVz;!w&&W>4&&(ht=Math.max(ht,i.collectiveFor(l*c*.18,n))),w&&t.col<=.04&&(ht=Math.min(ht,this.lever-e*.4),this.iVz=0),this.lever=ae(ht,0,1),r.col=this.lever,w&&t.col<=.04&&(S=a.pitch,M=a.roll)}else S=-mn(t.cy,1.3)*be.degToRad(24),M=mn(t.cx,1.3)*be.degToRad(30),v&&g<6&&!w&&(S+=ae(u*.018,-.1,.1),M+=ae(-p*.02,-.1,.1)),T=-mn(t.ped,1.4)*.8,g>18&&(T+=-c*Math.tan(a.roll)/g*.9),t.lever!=null?this.lever=t.lever:this.lever=ae(this.lever+t.col*.45*e,0,1),r.col=this.lever,w&&(S=a.pitch,M=a.roll);const y=a.pitch-S,C=M-a.roll;w?(this.iPitch*=.98,this.iRoll*=.98):(this.iPitch=ae(this.iPitch+y*e*.8,-.35,.35),this.iRoll=ae(this.iRoll+C*e*.8,-.35,.35)),r.cy=ae(2.6*y+.85*o.x+this.iPitch,-1,1),r.cx=ae(2.4*C-.6*m+this.iRoll,-1,1),w&&r.col<.25&&(r.cy*=.3,r.cx*=.3),Math.abs(t.ped)<.04&&!w&&g<16?(this.holdHdg==null&&(this.holdHdg=h),T=ae(-1.2*Kg(this.holdHdg-h),-.5,.5)):this.holdHdg=null;const A=o.y-T;w||(this.iYaw=ae(this.iYaw+A*e*.6,-.4,.4)),r.ped=ae(_+1.1*A+this.iYaw,-1,1),w&&(r.ped=ae(_+mn(t.ped)*.5,-1,1))}}const Qg=9.81;class jg{constructor(t){this.scene=t,this.maxLen=82,this.L=.6,this.speed=0,this.loadPos=new R,this.loadVel=new R,this.attachW=new R,this.tension=0,this.slack=!0,this.state="stowed",this.grounded=!1,this.inWater=!1,this.victim=null,this.target=null,this.secure=0,this.events=[],this.angle=0,this.maxImpact=0,this.rescuer=new Os("rescuer"),this.rescuer.setPose("hang"),t.add(this.rescuer.root),this.rescuer.root.visible=!1;const e=28;this.N=e;const n=new te(.011,.011,1,5,1,!0);n.translate(0,.5,0),this.cable=new bi(n,new Ft({color:9212310,metalness:.8,roughness:.35}),e),this.cable.frustumCulled=!1,this.cable.castShadow=!0,t.add(this.cable);const i=new qt,r=new Ft({color:14201370,metalness:.6,roughness:.4}),a=new xt(new te(.06,.08,.22,12),r),o=new xt(new Ri(.06,.014,6,14,Math.PI*1.4),new Ft({color:7830400,metalness:.9,roughness:.3}));o.position.y=-.16,o.rotation.z=Math.PI*.3,i.add(a,o),i.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),this.hook=i,t.add(i),this._m=new Zt,this._q=new on,this._v=new R,this.pts=Array.from({length:e+1},()=>new R)}get loadMass(){return 95+(this.victim?82:0)}reset(t){this.L=.6,this.speed=0,this.state="stowed",this.loadPos.copy(t),this.loadVel.set(0,0,0),this.victim=null,this.target=null,this.secure=0,this.grounded=!1,this.inWater=!1,this.tension=0,this.rescuer.root.visible=!1,this.events.length=0}step(t,e,n,i,r){this.attachW.copy(de.hoist).applyQuaternion(e.q).add(e.pos);const a=this.attachW,o=this.victim?1.25:1.6;let l=n*o;if(n<0&&this.L<4&&(l*=Math.max(.25,this.L/4)),this.speed+=(l-this.speed)*Math.min(1,t*3),this.L,this.L=Math.max(.6,Math.min(this.maxLen,this.L+this.speed*t)),this.L<=.6&&this.speed<0&&(this.speed=0),this.state==="stowed")if(this.L>.65)this.state="out",this.loadPos.copy(a).add(new R(0,-.6,0)),this.loadVel.copy(e.vel),this.rescuer.root.visible=!0,this.events.push({type:"deploy"});else{this.loadPos.copy(a),this.loadVel.copy(e.vel),e.ropeForce.set(0,0,0),this.tension=0;return}const c=this.loadMass,h=this.loadPos,d=this.loadVel,f=this._v.set(0,-c*Qg,0),u=i.air(h),p=new R().copy(d).sub(u.wind),x=new R().copy(de.hub).applyQuaternion(e.q).add(e.pos),m=h.x-x.x,g=h.z-x.z,_=x.y-h.y,S=Math.hypot(m,g);if(_>0&&_<60){const P=e.lambdaI*e.omega*e.R,U=e.R+_*.25,D=Math.max(0,1-S/U)*Math.exp(-_/40),z=2*Math.max(0,P)*D;p.y+=z;const B=performance.now()*.001;p.x+=Math.sin(B*3.1+_)*z*.15,p.z+=Math.cos(B*2.7+_*.7)*z*.15}const M=this.victim?1.4:.85;f.addScaledVector(p,-.5*u.rho*M*p.length());const T=new R().subVectors(h,a),w=T.length();let v=0;if(w>this.L){const P=T.divideScalar(w),U=new R().subVectors(d,e.vel);v=42e3*(w-this.L)+2200*Math.max(-2,U.dot(P)),v=Math.max(0,Math.min(v,25e3)),f.addScaledVector(P,-v),e.ropeForce.copy(P).multiplyScalar(v),this.slack=!1}else e.ropeForce.set(0,0,0),this.slack=!0;e.ropePoint.copy(de.hoist),this.tension=this.tension+(v-this.tension)*Math.min(1,t*10);const y=i.world.surface(h.x,h.z,h.y+.5),C=i.oceanHeight(h.x,h.z);this.grounded=!1,this.inWater=!1,d.addScaledVector(f,t/c),h.addScaledVector(d,t);const A=y.h;if(h.y<A){const P=-d.y;P>this.maxImpact&&(this.maxImpact=P),P>6.5&&this.events.push({type:"impact",speed:P}),h.y=A,d.y<0&&(d.y=0);const U=Math.exp(-t*9);d.x*=U,d.z*=U,this.grounded=!0}else if(C>A&&h.y<C+.25){const P=C+.25-h.y;d.y+=Math.min(P*14,20)*t,d.multiplyScalar(Math.exp(-t*2.2)),this.inWater=!0,this.grounded=P>.05&&this.slack}const I=i.world.solidAt(h.x,h.y+.6,h.z);if(I&&I!=="terrain"&&d.length()>4&&this.events.push({type:"impact",speed:d.length(),what:I}),this.angle=Math.acos(Math.min(1,Math.max(-1,(a.y-h.y)/Math.max(.01,a.distanceTo(h))))),!this.victim&&r)if((this.grounded||this.inWater)&&this.slack){let P=null,U=1e9;for(const z of r){if(z.state!=="waiting")continue;const B=Math.hypot(z.pos.x-h.x,z.pos.z-h.z);B<U&&(U=B,P=z)}const D=this.inWater?12:9;if(P&&U<D)if(this.target=P,U>1.1){const z=(this.inWater?1:1.3)*t;h.x+=(P.pos.x-h.x)/U*z,h.z+=(P.pos.z-h.z)/U*z,a.distanceTo(h)>this.L-.5&&(this.L=Math.min(this.maxLen,a.distanceTo(h)+.8)),this.secure=Math.max(0,this.secure-t*.1),this.activity=this.inWater?"swim":"walk"}else this.secure=Math.min(1,this.secure+t/7),this.activity=this.inWater?"swimWave":"kneel",this.secure>=1&&(this.victim=P,P.state="attached",this.events.push({type:"secured",victim:P}),this.target=null,this.secure=0);else this.target=null,this.activity=this.inWater?"swim":"stand"}else this.target&&this.secure>0&&(this.secure=Math.max(0,this.secure-t*.4)),this.target&&!this.slack&&this.tension>2200&&this.events.push({type:"dragged"}),this.activity="hang";else this.activity=this.grounded?"stand":"hang";this.L<=.65&&a.distanceTo(h)<1.3&&(this.state="stowed",this.rescuer.root.visible=!1,e.ropeForce.set(0,0,0),this.events.push({type:"stowed",victim:this.victim}),this.victim=null)}updateVisual(t,e,n){const i=this.state!=="stowed";if(this.cable.visible=i,this.hook.visible=i,!i)return;const r=this.attachW,a=this.loadPos,o=new R().copy(a).add(new R(0,1.85,0)),l=this.grounded||this.inWater?new R().copy(a).add(new R(0,1.3,0)):o;r.distanceTo(l);const c=Math.max(0,this.L-r.distanceTo(a))*.45;for(let x=0;x<=this.N;x++){const m=x/this.N;this.pts[x].lerpVectors(r,l,m),this.pts[x].y-=c*4*m*(1-m)}const h=new R(0,1,0);for(let x=0;x<this.N;x++){const m=this.pts[x],g=this.pts[x+1],_=new R().subVectors(g,m),S=_.length();this._q.setFromUnitVectors(h,_.divideScalar(Math.max(S,1e-5))),this._m.compose(m,this._q,new R(1,S,1)),this.cable.setMatrixAt(x,this._m)}this.cable.instanceMatrix.needsUpdate=!0,this.hook.position.copy(l);const d=this.rescuer;let u=-Math.atan2(new R(0,0,-1).applyQuaternion(e.q).x,-new R(0,0,-1).applyQuaternion(e.q).z)+Math.PI;this.target&&(this.activity==="walk"||this.activity==="swim"||this.activity==="kneel"||this.activity==="swimWave")&&(u=Math.atan2(-(this.target.pos.x-a.x),-(this.target.pos.z-a.z))),d.root.rotation.set(0,u,0);const p=this.activity||"hang";if(d.pose!==p&&d.setPose(p),d.update(t),d.root.position.copy(a),this.inWater&&(d.root.position.y=a.y-1.25),!this.grounded&&!this.inWater){const x=new R().subVectors(r,a).normalize(),m=new on().setFromUnitVectors(h,x);d.root.quaternion.premultiply(m),d.root.position.copy(a).add(new R(0,-.05,0))}if(this.victim){const x=this.victim;x.person.pose!=="carried"&&x.person.setPose("carried"),x.person.update(t);const m=new R(0,0,-.32).applyQuaternion(d.root.quaternion);x.person.root.position.copy(d.root.position).add(m).add(new R(0,-.08,0)),x.person.root.quaternion.copy(d.root.quaternion).multiply(new on().setFromAxisAngle(h,Math.PI))}}}const Fa=["chase","cockpit","hoist","orbit"],tx={chase:"Chase view",cockpit:"Cockpit",hoist:"Hoist view",orbit:"Orbit view"};class ex{constructor(t,e){this.cam=t,this.world=e,this.mode="chase",this.yaw=0,this.pitch=.22,this.dist=19,this.lookYaw=0,this.lookPitch=0,this.idle=0,this.smoothPos=new R,this.smoothTarget=new R,this.heading=0,this.shake=0,this.t=0,this.initialized=!1}label(){return tx[this.mode]}next(){return this.mode=Fa[(Fa.indexOf(this.mode)+1)%Fa.length],this.lookYaw=0,this.lookPitch=this.mode==="cockpit"?-.2:0,this.mode==="orbit"&&(this.dist=Math.max(this.dist,22)),this.initialized=!1,this.mode}update(t,e,n,i,r){const a=this.cam;this.t+=t;const o=e.q,l=new R(0,0,-1).applyQuaternion(o);let h=Math.atan2(l.x,-l.z)-this.heading;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;Math.abs(n.dx)+Math.abs(n.dy)>0?this.idle=0:this.idle+=t,n.zoom&&(this.dist=be.clamp(this.dist*(1+n.zoom*.08),7,90));const f=r*(this.mode==="cockpit"?.006:.012),u=new R(Math.sin(this.t*61)*f,Math.sin(this.t*53+1)*f,0);if(this.mode==="chase"||this.mode==="orbit"){const p=Math.hypot(e.vel.x,e.vel.z);this.heading+=h*Math.min(1,t*(this.mode==="orbit"?0:1.6+p*.02)),this.yaw-=n.dx*.006,this.pitch=be.clamp(this.pitch+n.dy*.005,-.35,1.35),this.mode==="chase"&&this.idle>2.5&&(this.yaw*=Math.exp(-t*.8),this.pitch+=(.2-this.pitch)*(1-Math.exp(-t*.6)));const x=(this.mode==="orbit"?0:this.heading)+this.yaw,m=new R().copy(e.pos).add(new R(0,1.4,0)),g=i&&i.state!=="stowed"&&this.mode==="chase";g&&m.lerp(i.loadPos,Math.min(.45,i.L/60)),this.hoistBlend=(this.hoistBlend||0)+((g?1:0)-(this.hoistBlend||0))*Math.min(1,t*1.5);const _=this.dist+(this.mode==="chase"?Math.min(10,p*.08)+this.hoistBlend*8:0),S=this.pitch+(this.mode==="chase"?this.hoistBlend*.3:0),M=new R(-Math.sin(x)*Math.cos(S)*_,Math.sin(S)*_,Math.cos(x)*Math.cos(S)*_),T=new R().copy(m).add(M);this.initialized||(this.smoothPos.copy(T),this.smoothTarget.copy(m),this.initialized=!0);const w=1-Math.exp(-t*7);this.smoothPos.lerp(T,w),this.smoothTarget.lerp(m,1-Math.exp(-t*14));const v=this.world.surface(this.smoothPos.x,this.smoothPos.z,this.smoothPos.y+2).h,y=Math.max(v,.4)+1.2;this.smoothPos.y<y&&(this.smoothPos.y=y),a.position.copy(this.smoothPos).add(u),a.up.set(0,1,0),a.lookAt(this.smoothTarget),a.fov+=((this.mode==="chase"?55+Math.min(12,p*.12):52)-a.fov)*Math.min(1,t*2)}else if(this.mode==="cockpit"){this.lookYaw=be.clamp(this.lookYaw-n.dx*.005,-2.6,2.6),this.lookPitch=be.clamp(this.lookPitch-n.dy*.004,-1.2,.9),this.idle>4&&(this.lookYaw*=Math.exp(-t*1.2),this.lookPitch+=(-.2-this.lookPitch)*(1-Math.exp(-t*1.2)));const p=new R().copy(de.pilotEye).add(u);p.x+=Math.max(0,Math.sin(this.lookYaw)*-.12),a.position.copy(p).applyQuaternion(o).add(e.pos);const x=new on().setFromEuler(new Mn(this.lookPitch,this.lookYaw,0,"YXZ"));a.quaternion.copy(o).multiply(x),a.fov+=(76-a.fov)*Math.min(1,t*4)}else if(this.mode==="hoist"){const p=new R(de.hoist.x+.55,de.hoist.y+.55,de.hoist.z+.9).applyQuaternion(o).add(e.pos);a.position.copy(p).add(u);const x=i&&i.state!=="stowed"?i.loadPos.clone().lerp(p,.15):new R(de.hoist.x+9,-18,de.hoist.z-8).applyQuaternion(o).add(e.pos);this.lookYaw=be.clamp(this.lookYaw-n.dx*.004,-1,1),this.lookPitch=be.clamp(this.lookPitch-n.dy*.004,-.6,.6),a.up.set(0,1,0),a.lookAt(x),a.rotateY(this.lookYaw),a.rotateX(this.lookPitch),a.fov+=(60-a.fov)*Math.min(1,t*4)}a.updateProjectionMatrix(),a.updateMatrixWorld()}}const yi=(s,t,e)=>s<t?t:s>e?e:s,Er=(s,t=.08)=>Math.abs(s)<t?0:(s-Math.sign(s)*t)/(1-t);class nx{constructor(t){this.canvas=t,this.keys=new Set,this.actions=[],this.look={dx:0,dy:0,zoom:0},this.sticks={l:{x:0,y:0,id:null},r:{x:0,y:0,id:null}},this.touchWinch=0,this.gp=null,this.usedGamepad=!1,this.lever=null,this._bind()}_bind(){addEventListener("keydown",r=>{if(r.target&&(r.target.tagName==="INPUT"||r.target.tagName==="SELECT"))return;const a=r.key.toLowerCase();this.keys.has(a)||(a==="c"&&this.actions.push("camera"),a==="m"&&this.actions.push("map"),(a==="p"||a==="escape")&&this.actions.push("pause"),a==="t"&&this.actions.push("trim"),a==="l"&&this.actions.push("light"),a==="h"&&this.actions.push("help")),this.keys.add(a),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(a)&&r.preventDefault()}),addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear());let t=null;this.canvas.addEventListener("pointerdown",r=>{r.pointerType==="mouse"&&(t={x:r.clientX,y:r.clientY},this.canvas.setPointerCapture(r.pointerId))}),this.canvas.addEventListener("pointermove",r=>{t&&r.pointerType==="mouse"&&(this.look.dx+=r.clientX-t.x,this.look.dy+=r.clientY-t.y,t.x=r.clientX,t.y=r.clientY)}),this.canvas.addEventListener("pointerup",()=>{t=null}),this.canvas.addEventListener("wheel",r=>{this.look.zoom+=Math.sign(r.deltaY),r.preventDefault()},{passive:!1});const e=new Map;let n=null;this.canvas.addEventListener("touchstart",r=>{for(const a of r.changedTouches)e.set(a.identifier,{x:a.clientX,y:a.clientY});if(e.size===2){const[a,o]=[...e.values()];n=Math.hypot(a.x-o.x,a.y-o.y)}r.preventDefault()},{passive:!1}),this.canvas.addEventListener("touchmove",r=>{for(const a of r.changedTouches){const o=e.get(a.identifier);o&&(e.size===1&&(this.look.dx+=a.clientX-o.x,this.look.dy+=a.clientY-o.y),o.x=a.clientX,o.y=a.clientY)}if(e.size===2&&n){const[a,o]=[...e.values()],l=Math.hypot(a.x-o.x,a.y-o.y);this.look.zoom+=(n-l)/40,n=l}r.preventDefault()},{passive:!1});const i=r=>{for(const a of r.changedTouches)e.delete(a.identifier);e.size<2&&(n=null)};this.canvas.addEventListener("touchend",i),this.canvas.addEventListener("touchcancel",i)}bindStick(t,e){const n=t.querySelector(".base"),i=t.querySelector(".knob"),r=this.sticks[e],a=52;let o=null;const l=(h,d)=>{const f=h-o.x,u=d-o.y,p=Math.hypot(f,u),x=p>a?a/p:1;r.x=f*x/a,r.y=-u*x/a,i.style.transform=`translate(${f*x}px, ${u*x}px)`};t.addEventListener("pointerdown",h=>{if(r.id!==null)return;r.id=h.pointerId,t.setPointerCapture(h.pointerId),t.classList.add("active");const d=t.getBoundingClientRect(),f=n.getBoundingClientRect(),u=yi(h.clientX-d.left-f.width/2,0,d.width-f.width),p=yi(h.clientY-d.top-f.height/2,0,d.height-f.height-20);n.style.position="absolute",n.style.left=u+"px",n.style.top=p+"px";const x=n.getBoundingClientRect();o={x:x.left+x.width/2,y:x.top+x.height/2},l(h.clientX,h.clientY),h.preventDefault()}),t.addEventListener("pointermove",h=>{h.pointerId===r.id&&(l(h.clientX,h.clientY),h.preventDefault())});const c=h=>{h.pointerId===r.id&&(r.id=null,r.x=0,r.y=0,i.style.transform="",t.classList.remove("active"),n.style.position="",n.style.left="",n.style.top="")};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c)}bindHold(t,e){const n=r=>{this.touchWinch=e,t.classList.add("on"),r.preventDefault()},i=()=>{this.touchWinch===e&&(this.touchWinch=0),t.classList.remove("on")};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("pointerleave",i)}poll(){const t=this.keys,e=(f,u)=>(t.has(f)?1:0)-(t.has(u)?1:0);let n=e("d","a")+this.sticks.r.x,i=e("w","s")+this.sticks.r.y,r=e("e","q")+e("arrowright","arrowleft")+this.sticks.l.x,a=e("arrowup","arrowdown")+e("r","f")+this.sticks.l.y,o=e("z","x")+e("pagedown","pageup")+this.touchWinch,l=null;const c=navigator.getGamepads?navigator.getGamepads():[];for(const f of c){if(!f||!f.connected)continue;const u=f.axes,p=T=>f.buttons[T]?f.buttons[T].value||(f.buttons[T].pressed?1:0):0,x=Er(u[0]||0),m=Er(u[1]||0),g=Er(u[2]||0),_=Er(u[3]||0);Math.abs(x)+Math.abs(m)+Math.abs(g)+Math.abs(_)+p(6)+p(7)>.05&&(this.usedGamepad=!0),n+=g,i+=-_,r+=x,a+=-m+p(7)-p(6),o+=p(0)-p(1);const S=this.gpPrev||[],M=T=>f.buttons[T]&&f.buttons[T].pressed&&!S[T];M(3)&&this.actions.push("camera"),M(2)&&this.actions.push("light"),M(4)&&this.actions.push("trim"),M(9)&&this.actions.push("pause"),M(8)&&this.actions.push("map"),this.gpPrev=f.buttons.map(T=>T.pressed);break}const h={...this.look};this.look.dx=0,this.look.dy=0,this.look.zoom=0;const d=this.actions.splice(0);return{cx:yi(n,-1,1),cy:yi(i,-1,1),ped:yi(r,-1,1),col:yi(a,-1,1),lever:l,winch:yi(o,-1,1),look:h,actions:d}}}class ix{constructor(){this.ctx=null,this.volume=.8,this.ready=!1}start(){if(this.ctx){this.ctx.resume&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}const e=new t({latencyHint:"interactive"});this.ctx=e;const n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=n.getChannelData(0);let r=0;for(let _=0;_<i.length;_++){const S=Math.random()*2-1;r=.97*r+.03*S,i[_]=S*.6+r*2.2}const a=()=>{const _=e.createBufferSource();return _.buffer=n,_.loop=!0,_.start(),_},o=24,l=new Float32Array(o),c=new Float32Array(o);for(let _=1;_<o;_++)l[_]=Math.exp(-_*.09);this.pulseWave=e.createPeriodicWave(l,c),this.master=e.createGain(),this.master.gain.value=this.volume;const h=e.createDynamicsCompressor();h.threshold.value=-14,h.ratio.value=4,this.tone=e.createBiquadFilter(),this.tone.type="lowpass",this.tone.frequency.value=9e3,this.tone.connect(this.master),this.master.connect(h).connect(e.destination),this.slapGain=e.createGain(),this.slapGain.gain.value=0;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=520,d.Q.value=.7,a().connect(d).connect(this.slapGain).connect(this.tone),this.bladeOsc=e.createOscillator(),this.bladeOsc.setPeriodicWave(this.pulseWave),this.bladeOsc.frequency.value=26,this.slapDepth=e.createGain(),this.slapDepth.gain.value=0,this.bladeOsc.connect(this.slapDepth).connect(this.slapGain.gain),this.bladeOsc.start(),this.thumpOsc=e.createOscillator(),this.thumpOsc.setPeriodicWave(this.pulseWave),this.thumpOsc.frequency.value=26;const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=160,this.thumpGain=e.createGain(),this.thumpGain.gain.value=0,this.thumpOsc.connect(f).connect(this.thumpGain).connect(this.tone),this.thumpOsc.start(),this.turb=[e.createOscillator(),e.createOscillator(),e.createOscillator()],this.turbGain=e.createGain(),this.turbGain.gain.value=0,this.turb.forEach((_,S)=>{_.type="sine",_.frequency.value=[3900,5600,1320][S];const M=e.createGain();M.gain.value=[.5,.25,.35][S],_.connect(M).connect(this.turbGain),_.start()}),this.turbGain.connect(this.tone),this.hissGain=e.createGain(),this.hissGain.gain.value=0;const u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=2600,u.Q.value=.6,a().connect(u).connect(this.hissGain).connect(this.tone),this.tailOsc=e.createOscillator(),this.tailOsc.setPeriodicWave(this.pulseWave),this.tailOsc.frequency.value=70;const p=e.createBiquadFilter();p.type="bandpass",p.frequency.value=340,p.Q.value=.9,this.tailGain=e.createGain(),this.tailGain.gain.value=0,this.tailOsc.connect(p).connect(this.tailGain).connect(this.tone),this.tailOsc.start(),this.windLP=e.createBiquadFilter(),this.windLP.type="lowpass",this.windLP.frequency.value=400,this.windGain=e.createGain(),this.windGain.gain.value=0,a().connect(this.windLP).connect(this.windGain).connect(this.master);const x=e.createBiquadFilter();x.type="highpass",x.frequency.value=1300,this.sprayGain=e.createGain(),this.sprayGain.gain.value=0,a().connect(x).connect(this.sprayGain).connect(this.master),this.winchOsc=e.createOscillator(),this.winchOsc.type="sawtooth",this.winchOsc.frequency.value=120;const m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=800,this.winchGain=e.createGain(),this.winchGain.gain.value=0,this.winchOsc.connect(m).connect(this.winchGain).connect(this.master),this.winchOsc.start(),this.warnOsc=e.createOscillator(),this.warnOsc.type="square",this.warnOsc.frequency.value=760;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=2400,this.warnGain=e.createGain(),this.warnGain.gain.value=0,this.warnOsc.connect(g).connect(this.warnGain).connect(this.master),this.warnOsc.start(),this.noise=a,this.ready=!0}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}update(t){if(!this.ready)return;const e=this.ctx.currentTime,n=(d,f,u=.06)=>d.setTargetAtTime(f,e,u),i=Math.max(0,t.nr),r=t.inside?1:Math.max(.85,Math.min(1.15,1/(1-(t.approach||0)/343))),a=t.inside?1:Math.max(.07,Math.min(1,22/Math.max(1,t.dist))),o=i*41/(2*Math.PI)*4*r;n(this.bladeOsc.frequency,Math.max(1,o),.03),n(this.thumpOsc.frequency,Math.max(1,o),.03);const l=Math.min(1.6,.35+t.load*.55+t.vrs*.9+(t.slap||0));n(this.slapDepth.gain,i*l*.5*a*(t.inside?.7:1)),n(this.thumpGain.gain,i*(.5+t.load*.4)*a*(t.inside?1.3:.9));const c=.55+.45*Math.min(1.2,t.tq);this.turb.forEach((d,f)=>n(d.frequency,[3900,5600,1320][f]*(.25+.75*i)*(.94+.06*c)*r,.15)),n(this.turbGain.gain,Math.min(1,i*1.2)*(t.inside?.045:.03)*a*c),n(this.hissGain.gain,Math.min(1,i*1.2)*(.1+.25*t.tq)*a*(t.inside?.6:1)),n(this.tailOsc.frequency,Math.max(1,i*41*5.3/(2*Math.PI)*2*r),.03),n(this.tailGain.gain,i*.35*(t.inside?.25:a*.9)),n(this.windLP.frequency,300+t.airspeed*22),n(this.windGain.gain,Math.min(.5,(t.airspeed/70)**2)*(t.inside?.35:.8)),n(this.sprayGain.gain,Math.min(.5,t.spray*.45)*(t.inside?.4:a)),n(this.winchGain.gain,t.winch?t.inside?.05:.035:0,.05),n(this.winchOsc.frequency,95+Math.abs(t.winch)*70),n(this.tone.frequency,t.inside?2200:9e3,.2);let h=0;t.warn==="rotor"?(h=.07,n(this.warnOsc.frequency,610)):t.warn&&(h=Math.sin(e*2*Math.PI*2.5)>0?.05:0,n(this.warnOsc.frequency,1180)),n(this.warnGain.gain,h,.015)}chime(t="good"){if(!this.ready)return;const e=this.ctx,n=e.currentTime;(t==="good"?[660,880,1320]:t==="bad"?[440,330,220]:[880]).forEach((r,a)=>{const o=e.createOscillator();o.type="sine",o.frequency.value=r;const l=e.createGain();l.gain.value=0,l.gain.setValueAtTime(0,n+a*.12),l.gain.linearRampToValueAtTime(.12,n+a*.12+.02),l.gain.exponentialRampToValueAtTime(.001,n+a*.12+.5),o.connect(l).connect(this.master),o.start(n+a*.12),o.stop(n+a*.12+.6)})}crash(){if(!this.ready)return;const t=this.ctx,e=t.currentTime,n=this.noise(),i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=900;const r=t.createGain();r.gain.value=.9,r.gain.exponentialRampToValueAtTime(.001,e+2.5),n.connect(i).connect(r).connect(this.master),setTimeout(()=>{try{n.stop()}catch{}},2600)}}const ve=s=>document.getElementById(s),sx=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;class rx{constructor(t){this.world=t,this.el={hud:ve("hud"),ias:ve("h-ias"),vs:ve("h-vs"),alt:ve("h-alt"),ra:ve("h-ra"),tq:ve("h-tq"),nr:ve("h-nr"),col:ve("h-col"),gtq:ve("g-tq"),gnr:ve("g-nr"),gcol:ve("g-col"),mission:ve("mission"),mTitle:ve("m-title"),mText:ve("m-text"),mTime:ve("m-time"),mDist:ve("m-dist"),mCond:ve("m-cond"),hoist:ve("hoist"),hsLen:ve("hs-len"),hsState:ve("hs-state"),hsBar:ve("hs-bar"),warn:ve("warn"),toast:ve("toast"),map:ve("minimap"),hdg:ve("hdg"),fps:ve("fps-meter"),marker:ve("marker"),colInd:document.querySelector(".col-ind i")},this.hdgCtx=this.el.hdg.getContext("2d"),this.mapCtx=this.el.map.getContext("2d"),this.mapBg=this.drawMapBackground(),this.acc=0,this.toastTimer=0,this.warnKey="",this._v=new R}drawMapBackground(){const e=document.createElement("canvas");e.width=e.height=300;const n=e.getContext("2d"),i=n.createImageData(300,300),r=this.world;for(let a=0;a<300;a++)for(let o=0;o<300;o++){const l=-r.half+o/299*r.size,c=-r.half+a/299*r.size,h=r.terrainHeight(l,c),d=r.terrainHeight(l+20,c)-h,f=r.terrainHeight(l,c+20)-h,u=Math.max(.35,Math.min(1.25,.85-d*.03-f*.025));let p,x,m;if(h<0){const S=Math.min(1,-h/60);p=20+30*(1-S),x=52+50*(1-S),m=80+50*(1-S)}else if(h>950)p=x=m=215;else{const S=Math.min(1,h/900);p=70+70*S,x=105+30*S,m=60+40*S}const g=(a*300+o)*4,_=h<0?1:u;i.data[g]=p*_,i.data[g+1]=x*_,i.data[g+2]=m*_,i.data[g+3]=235}return n.putImageData(i,0,0),e}toast(t,e="",n=3){this.el.toast.innerHTML="";const i=document.createElement("div");if(i.textContent=t,this.el.toast.appendChild(i),e){const r=document.createElement("small");r.textContent=e,this.el.toast.appendChild(r)}this.el.toast.classList.add("show"),this.toastTimer=n}setVisible(t){this.el.hud.classList.toggle("hidden",!t)}update(t,e,n){if(this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.el.toast.classList.remove("show")),this.updateMarker(e,n),this.acc+=t,this.acc<1/15)return;this.acc=0;const i=this.el;i.ias.textContent=Math.round(e.ias),i.vs.textContent=(e.vs>0?"+":"")+Math.round(e.vs/10)*10,i.alt.textContent=Math.round(e.alt),i.ra.textContent=e.ra>2500?"----":Math.round(e.ra),i.tq.textContent=Math.round(e.tq),i.nr.textContent=Math.round(e.nr),i.col.textContent=Math.round(e.col*100),i.gtq.style.width=Math.min(100,e.tq/1.2)+"%",i.gtq.style.background=e.tq>100?"#ffb020":"#45d483",i.gnr.style.width=Math.min(100,(e.nr-80)/30*100)+"%",i.gnr.style.background=e.nr<95||e.nr>106?"#e2232a":"#45d483",i.gcol.style.width=e.col*100+"%",i.colInd&&(i.colInd.style.height=e.col*100+"%"),this.drawHeading(e);const r=e.mission;r?(i.mission.classList.remove("hidden"),i.mTitle.textContent=r.stage==="deliver"?"Fly to the hospital":r.title,i.mText.textContent=r.stage==="deliver"?"Land on the rooftop helipad (red cross). Keep it smooth, your patient is on board.":r.text,i.mTime.textContent=sx(r.t),i.mDist.textContent=e.targetDist!=null?e.targetDist>1e3?(e.targetDist/1e3).toFixed(1)+" km":Math.round(e.targetDist)+" m":"",i.mCond.textContent=`Casualty ${Math.round(r.condition)}%`+(r.total>1?` · ${r.aboard}/${r.total} aboard`:""),i.mCond.classList.toggle("bad",r.condition<40)):i.mission.classList.add("hidden");const a=e.hoist;a&&(a.state!=="stowed"||e.hoistHint)?(i.hoist.classList.remove("hidden"),i.hsLen.textContent=`${a.L.toFixed(1)} m`,i.hsState.textContent=e.hoistText||"",i.hsBar.style.width=Math.round((a.secure||0)*100)+"%"):i.hoist.classList.add("hidden");const o=e.warnings.map(l=>l.t).join("|");if(o!==this.warnKey){this.warnKey=o,i.warn.innerHTML="";for(const l of e.warnings){const c=document.createElement("div");c.textContent=l.t,l.red&&(c.className="red"),i.warn.appendChild(c)}}i.map.classList.contains("hidden")||this.drawMap(e),i.fps.classList.contains("hidden")||(i.fps.textContent=`${Math.round(e.fps)} fps · ${e.res.toFixed(2)}x`)}drawHeading(t){const e=this.hdgCtx,n=520,i=56;e.clearRect(0,0,n,i),e.fillStyle="rgba(9,13,19,0.55)",e.beginPath(),e.roundRect?e.roundRect(0,0,n,40,9):e.rect(0,0,n,40),e.fill();const r=4.2;e.save(),e.beginPath(),e.rect(4,0,n-8,i),e.clip(),e.strokeStyle="rgba(255,255,255,0.8)",e.fillStyle="#fff",e.font='600 15px "Barlow Condensed", Arial, sans-serif',e.textAlign="center";const a=t.hdg;for(let o=Math.floor((a-65)/5)*5;o<=a+65;o+=5){const l=n/2+(o-a)*r,c=(o%360+360)%360,h=c%30===0;if(e.lineWidth=h?2:1,e.beginPath(),e.moveTo(l,40),e.lineTo(l,h?26:33),e.stroke(),h){const d={0:"N",90:"E",180:"S",270:"W"}[c]||String(c/10);e.fillText(d,l,21)}}if(t.targetBrg!=null){let o=t.targetBrg-a;for(;o>180;)o-=360;for(;o<-180;)o+=360;const l=Math.max(12,Math.min(n-12,n/2+o*r));e.fillStyle="#ff38d8",e.beginPath(),e.moveTo(l,40),e.lineTo(l-7,50),e.lineTo(l+7,50),e.closePath(),e.fill()}if(t.windDir!=null&&t.windSpd>.5){let o=t.windDir-a;for(;o>180;)o-=360;for(;o<-180;)o+=360;const l=Math.max(10,Math.min(n-10,n/2+o*r));e.fillStyle="#7fd3ff",e.fillRect(l-1.5,2,3,6)}e.restore(),e.fillStyle="#ffd400",e.beginPath(),e.moveTo(n/2,40),e.lineTo(n/2-8,52),e.lineTo(n/2+8,52),e.closePath(),e.fill(),e.fillStyle="#fff",e.font='700 14px "Barlow Condensed", Arial, sans-serif',e.fillText(String(Math.round((a%360+360)%360)).padStart(3,"0")+"°",n/2,12)}drawMap(t){const e=this.mapCtx,n=300,i=this.world;e.clearRect(0,0,n,n),e.drawImage(this.mapBg,0,0);const r=(c,h)=>[(c+i.half)/i.size*n,(h+i.half)/i.size*n],a=(c,h,d,f)=>{if(!c)return;const[u,p]=r(c.x,c.z);e.fillStyle=h,e.strokeStyle="#000",e.lineWidth=1.5,e.beginPath(),e.arc(u,p,d,0,Math.PI*2),e.fill(),e.stroke(),f&&(e.fillStyle="#fff",e.font="600 12px Arial, sans-serif",e.fillText(f,u+d+3,p+4))};a(t.hospital,"#e2232a",5,"H"),a(t.base,"#ffd400",4,""),t.target&&a(t.target,"#ff38d8",5,"");const[o,l]=r(t.pos.x,t.pos.z);e.save(),e.translate(o,l),e.rotate(t.hdg*Math.PI/180),e.fillStyle="#fff",e.strokeStyle="#000",e.beginPath(),e.moveTo(0,-8),e.lineTo(6,7),e.lineTo(0,4),e.lineTo(-6,7),e.closePath(),e.fill(),e.stroke(),e.restore()}updateMarker(t,e){const n=this.el.marker;if(!t.target){n.classList.add("hidden");return}const i=this._v.set(t.target.x,t.target.y+3,t.target.z).project(e),r=i.z>1;let a=(i.x*.5+.5)*innerWidth,o=(-i.y*.5+.5)*innerHeight,l=!1;r&&(a=innerWidth-a,o=innerHeight-o,l=!0);const c=60;(a<c||a>innerWidth-c||o<c||o>innerHeight-c)&&(l=!0),a=Math.max(c,Math.min(innerWidth-c,a)),o=Math.max(c,Math.min(innerHeight-c,o)),r&&(o=innerHeight-c),n.classList.remove("hidden"),n.classList.toggle("edge",l),n.style.transform=`translate(${a}px, ${o}px) translate(-50%, -50%)`;const h=t.targetDist,d=h>1e3?(h/1e3).toFixed(1)+" km":Math.round(h)+" m";n.lastChild.textContent!==d&&(n.lastChild.textContent=d)}}const Tr={hiker:{title:"Injured hiker",spot:"hiker",count:1,kind:"hiker",pose:"lying",text:s=>`A walker has fallen on the mountain trail and can't put weight on their leg. ${s}.`,decay:.1},climber:{title:"Stranded climber",spot:"climber",count:1,kind:"climber",pose:"wave",text:s=>`A climber is stuck on a ledge on a steep face. Watch your rotor clearance. ${s}.`,decay:.08},snow:{title:"Skier down",spot:"snow",count:1,kind:"skier",pose:"lying",text:s=>`A ski tourer has been caught by a small slide near the summit snowfield. ${s}.`,decay:.14},boat:{title:"Fishing boat sinking",spot:"boat",count:2,kind:"sailor",pose:"swimWave",water:!0,text:s=>`Mayday from a fishing boat taking on water. Two crew are in the sea in life jackets. ${s}.`,decay:.15},swimmer:{title:"Swimmer in difficulty",spot:"swimmer",count:1,kind:"swimmer",pose:"swimWave",water:!0,text:s=>`A swimmer has been swept out by the current off the beach. ${s}.`,decay:.2}},ax=s=>["north","north-east","east","south-east","south","south-west","west","north-west"][Math.round((s%360+360)%360/45)%8];class ox{constructor(t,e,n,i,r){this.scene=t,this.world=e,this.structures=n,this.particles=i,this.ocean=r,this.active=null,this.victims=[],this.props=[],this.history=[],this.lastType=null,this.flarePos=null}clear(){for(const t of this.victims)this.scene.remove(t.person.root);for(const t of this.props)this.scene.remove(t.obj||t);this.victims=[],this.props=[],this.active=null,this.flarePos=null,this.world.boxes=this.world.boxes.filter(t=>!t.temp)}start(t,e=null){this.clear();const n=Object.keys(Tr).filter(x=>(this.world.meta.spots[Tr[x].spot]||[]).length);let i=e;if(!i||!Tr[i]){const x=n.filter(m=>m!==this.lastType);i=x[Math.floor(Math.random()*x.length)]}this.lastType=i;const r=Tr[i],a=this.world.meta.spots[r.spot],o=a.map(x=>({s:x,d:Math.hypot(x.x-t.x,x.z-t.z)})).filter(x=>x.d>900),l=(o.length?o:a.map(x=>({s:x,d:0})))[Math.floor(Math.random()*Math.max(1,o.length||a.length))].s,c=new R(l.x,0,l.z),h=this.world;for(let x=0;x<r.count;x++){const m=new Os(r.kind),g=r.water?new R((Math.random()-.5)*16,0,(Math.random()-.5)*16):new R,_=c.clone().add(g);_.y=r.water?0:h.terrainHeight(_.x,_.z),m.setPose(r.pose),m.root.position.copy(_),m.root.rotation.y=Math.random()*6.28,this.scene.add(m.root),this.victims.push({person:m,pos:_,state:"waiting",water:!!r.water})}if(i==="boat"){const x=wh("fishing",Math.random,"#b0262a");x.position.set(c.x+14,-.9,c.z-6),x.rotation.set(.12,Math.random()*6,.32),this.scene.add(x),this.props.push({obj:x,sink:!0,base:x.position.clone()})}if(i==="climber"){const x=new xt(new te(2.6,2,1.4,9),new Ft({color:7827818,roughness:.95,flatShading:!0}));x.position.copy(this.victims[0].pos).add(new R(0,-.55,0)),x.castShadow=!0,x.receiveShadow=!0,this.scene.add(x),this.props.push(x),this.world.addBox({x:x.position.x,z:x.position.z,rot:0,hw:2,hd:2,top:x.position.y+.7,bottom:x.position.y-1,kind:"ledge",temp:!0}),this.victims[0].pos.y=x.position.y+.7,this.victims[0].person.root.position.y=this.victims[0].pos.y}const d=c.clone().add(new R(6,0,5));d.y=r.water?.2:h.terrainHeight(d.x,d.z)+.2,this.flarePos=d;const f=c.distanceTo(new R(t.x,0,t.z)),u=Math.atan2(c.x-t.x,-(c.z-t.z))*180/Math.PI,p=`${(f/1e3).toFixed(1)} km to the ${ax(u)}`;return this.active={name:i,title:r.title,text:r.text(p),center:c,t:0,condition:100,decay:r.decay,stage:"enroute",rescued:0,total:r.count,aboard:0,maxG:1,hardest:0,dragged:0,score:0,water:!!r.water},this.active}get target(){const t=this.active;return t?t.stage==="deliver"?this.structures.hospitalPad.pos:t.center:null}update(t,e){const n=this.active;for(const a of this.victims)if(a.state==="waiting"){if(a.water){const l=this.ocean.heightAt(a.pos.x,a.pos.z);a.person.root.position.set(a.pos.x,l-1.25,a.pos.z),a.pos.x+=t*.15,a.pos.z+=t*.05}if(a.person.update(t),a.person.root.position.distanceTo(e.heliPos)<150){const l=Math.atan2(-(e.heliPos.x-a.pos.x),-(e.heliPos.z-a.pos.z));a.person.root.rotation.y+=(l-a.person.root.rotation.y)*Math.min(1,t*.8)}}for(const a of this.props)a.sink&&(a.obj.position.y=Math.max(-3.5,a.base.y-(n?n.t:0)*.004)+this.ocean.heightAt(a.base.x,a.base.z)*.6);if(this.flarePos&&n&&n.stage!=="deliver"&&this.particles.rate("flare",14,t,()=>{this.particles.emit("smoke",this.flarePos,new R(0,1.2,0),.6)}),!n)return;n.t+=t;const i=Math.max(0,e.gLoad-1.6)*3+(e.loadSwing>.9?1:0),r=n.stage==="deliver"?.35:1;return n.condition=Math.max(0,n.condition-t*n.decay*r-i*t),n.maxG=Math.max(n.maxG,e.gLoad),n.condition<=0&&n.stage!=="done"?{type:"fail",reason:"The casualty did not survive the wait. Faster next time."}:null}onSecured(){this.active&&(this.active.stage="hoisting")}onAboard(t){const e=this.active;return!e||!t?null:(t.state="aboard",this.scene.remove(t.person.root),e.aboard++,e.aboard>=e.total?(e.stage="deliver",this.flarePos=null,{type:"allAboard"}):(e.stage="enroute",{type:"oneAboard",left:e.total-e.aboard}))}onLandedAtPad(t,e){const n=this.active;if(!n||n.stage!=="deliver"||t!=="hospital")return null;n.stage="done";const i=Math.max(0,900-n.t*2.5),r=n.condition*6,a=Math.max(0,300-e*120);return n.score=Math.round(i+r+a),n.stars=n.condition>75&&n.t<360?3:n.condition>45?2:1,this.history.push({name:n.name,score:n.score,t:n.t,cond:n.condition}),{type:"complete",mission:n}}}const Vn={spray:{color:[.86,.9,.95],size:[1.2,7.5],life:1.7,drag:1.3,grav:-2.2,wind:.6,alpha:.45},dust:{color:[.62,.55,.44],size:[1,8],life:2.4,drag:1.1,grav:-.4,wind:.8,alpha:.32},grass:{color:[.42,.46,.33],size:[.8,5],life:1.6,drag:1.4,grav:-.6,wind:.8,alpha:.16},snow:{color:[.95,.97,1],size:[1,7],life:2.2,drag:1.2,grav:-.8,wind:.8,alpha:.55},smoke:{color:[1,.42,.08],size:[.6,7],life:7.5,drag:.6,grav:.9,wind:1,alpha:.65},dark:{color:[.12,.11,.1],size:[2,16],life:9,drag:.5,grav:2.5,wind:1,alpha:.7},splash:{color:[.9,.94,.98],size:[.3,2.5],life:1.1,drag:.4,grav:-9,wind:.2,alpha:.7}},wi=Object.keys(Vn),lx=`
attribute vec3 aStart;
attribute vec3 aVel;
attribute vec4 aInfo; // birth, life, type, seed
uniform float uTime;
uniform vec3 uWind;
uniform vec4 uParams[${wi.length}]; // drag, grav, wind, alpha
uniform vec4 uSize[${wi.length}]; // s0, s1
uniform vec3 uColor[${wi.length}];
varying vec2 vUv;
varying float vAlpha;
varying vec3 vCol;
varying vec3 vFogRay;
varying float vSeed;
void main() {
  float age = uTime - aInfo.x;
  int ty = int(aInfo.z + 0.5);
  vec4 P = uParams[ty];
  float t = age / aInfo.y;
  if (t < 0.0 || t > 1.0) { gl_Position = vec4(0.0, 0.0, -2.0, 1.0); return; }
  float k = P.x;
  vec3 pos = aStart + aVel * (1.0 - exp(-k * age)) / k + vec3(0.0, 0.5 * P.y * age * age, 0.0) + uWind * P.z * age;
  float size = mix(uSize[ty].x, uSize[ty].y, 1.0 - pow(1.0 - t, 2.2)) * (0.8 + aInfo.w * 0.4);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  float rot = aInfo.w * 6.28 + age * (aInfo.w - 0.5);
  vec2 c = position.xy;
  vec2 rc = vec2(c.x * cos(rot) - c.y * sin(rot), c.x * sin(rot) + c.y * cos(rot));
  vec3 wp = pos + (right * rc.x + up * rc.y) * size;
  vUv = position.xy + 0.5;
  vAlpha = P.w * smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.55, 1.0, t));
  vCol = uColor[ty];
  vSeed = aInfo.w;
  vFogRay = wp - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,cx=`
uniform vec3 uLight;
uniform vec3 uAmb;
varying vec2 vUv;
varying float vAlpha;
varying vec3 vCol;
varying vec3 vFogRay;
varying float vSeed;
${Zo}
void main() {
  vec2 p = vUv - 0.5;
  float r = length(p) * 2.0;
  float puff = 0.75 + 0.25 * sin(p.x * 11.0 + vSeed * 30.0) * sin(p.y * 13.0 - vSeed * 17.0);
  float a = (1.0 - smoothstep(0.35, 1.0, r)) * vAlpha * puff;
  if (a < 0.003) discard;
  vec3 col = vCol * (uAmb + uLight * (0.55 + 0.45 * (0.5 - p.y)));
  col = applyFog(col, vFogRay, cameraPosition);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class hx{constructor(t=1800){this.max=t;const e=new vn(1,1),n=new wd;n.index=e.index,n.setAttribute("position",e.attributes.position),this.aStart=new Ns(new Float32Array(t*3),3),this.aVel=new Ns(new Float32Array(t*3),3),this.aInfo=new Ns(new Float32Array(t*4).fill(-1e3),4);for(const r of[this.aStart,this.aVel,this.aInfo])r.setUsage(Ro);n.setAttribute("aStart",this.aStart),n.setAttribute("aVel",this.aVel),n.setAttribute("aInfo",this.aInfo),n.instanceCount=t,this.uniforms=Object.assign({uTime:{value:0},uWind:{value:new R},uParams:{value:wi.map(r=>new oe(Vn[r].drag,Vn[r].grav,Vn[r].wind,Vn[r].alpha))},uSize:{value:wi.map(r=>new oe(Vn[r].size[0],Vn[r].size[1],0,0))},uColor:{value:wi.map(r=>new Nt(...Vn[r].color))},uLight:{value:new Nt(1,1,1)},uAmb:{value:new Nt(.3,.3,.3)}},qn);const i=new Un({uniforms:this.uniforms,vertexShader:lx,fragmentShader:cx,transparent:!0,depthWrite:!1});this.mesh=new xt(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.cursor=0,this.time=0,this.dirtyFrom=-1,this.dirtyTo=-1,this.acc={}}emit(t,e,n,i=0){const r=this.cursor;this.cursor=(this.cursor+1)%this.max,this.aStart.array.set([e.x,e.y,e.z],r*3),this.aVel.array.set([n.x+(Math.random()-.5)*i,n.y+(Math.random()-.5)*i,n.z+(Math.random()-.5)*i],r*3);const a=Vn[t];this.aInfo.array.set([this.time,a.life*(.75+Math.random()*.5),wi.indexOf(t),Math.random()],r*4),this.dirtyFrom<0?(this.dirtyFrom=r,this.dirtyTo=r):r<this.dirtyFrom?(this.dirtyFrom=0,this.dirtyTo=this.max-1):this.dirtyTo=Math.max(this.dirtyTo,r)}rate(t,e,n,i){for(this.acc[t]=(this.acc[t]||0)+e*n;this.acc[t]>=1;)this.acc[t]-=1,i()}update(t,e,n){if(this.time+=t,this.uniforms.uTime.value=this.time,e&&this.uniforms.uWind.value.copy(e),n){this.uniforms.uLight.value.copy(n.sun.color).multiplyScalar(n.sun.intensity*.32);const i=qn.uFogColor.value;this.uniforms.uAmb.value.setRGB(i.r*.9,i.g*.9,i.b*.9)}if(this.dirtyFrom>=0){for(const[i,r]of[[this.aStart,3],[this.aVel,3],[this.aInfo,4]])i.clearUpdateRanges(),i.addUpdateRange(this.dirtyFrom*r,(this.dirtyTo-this.dirtyFrom+1)*r),i.needsUpdate=!0;this.dirtyFrom=-1}}}const Oa={low:{name:"low",pixelRatio:1,shadowMap:1024,anisotropy:2,terrainLod:.6,terrainDetail:!1,trees:24e3,nearTrees:170,oceanCell:4,far:18e3,livery:1024,shadowRange:34},medium:{name:"medium",pixelRatio:1.5,shadowMap:1024,anisotropy:4,terrainLod:.8,terrainDetail:!0,trees:42e3,nearTrees:230,oceanCell:3,far:22e3,livery:2048,shadowRange:40},high:{name:"high",pixelRatio:2,shadowMap:2048,anisotropy:8,terrainLod:1,terrainDetail:!0,trees:62e3,nearTrees:300,oceanCell:2.5,far:26e3,livery:2048,shadowRange:46},ultra:{name:"ultra",pixelRatio:3,shadowMap:4096,anisotropy:16,terrainLod:1.35,terrainDetail:!0,trees:85e3,nearTrees:420,oceanCell:2,far:3e4,livery:4096,shadowRange:56}},Bs=()=>matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;function yc(s){if(s&&s!=="auto"&&Oa[s])return{...Oa[s],auto:!1};const t=Bs(),e=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||4;let i;return t?i=e>=4&&n>=6?"high":"medium":i=n>=8?"ultra":"high",{...Oa[i],auto:!0}}class ux{constructor(t,e){this.renderer=t,this.setPreset(e),this.samples=[],this.cooldown=0}setPreset(t){this.preset=t,this.max=Math.min(window.devicePixelRatio||1,t.pixelRatio),this.scale=this.max,this.min=Math.max(.6,Math.min(1,this.max*.5)),this.ceiling=this.max,this.apply()}apply(){this.renderer.setPixelRatio(this.scale)}update(t){if(this.samples.push(t),this.samples.length<45)return;const e=this.samples.slice().sort((r,a)=>r-a),n=e[e.length>>1],i=e[Math.floor(e.length*.9)];if(this.samples.length=0,this.cooldown>0){this.cooldown--;return}if(n>1/50||i>1/34){const r=Math.max(this.min,this.scale*(n>.027777777777777776?.8:.9));r<this.scale-.01&&(this.ceiling=this.scale,this.scale=r,this.apply(),this.cooldown=2)}else if(n<1/58&&i<1/50&&this.scale<this.max){const r=Math.min(this.max,this.scale*1.08,this.ceiling+1e-4);r>this.scale+.01?(this.scale=r,this.apply(),this.cooldown=3):this.ceiling=Math.min(this.max,this.ceiling+.05)}}}const It=s=>document.getElementById(s),Ar=1.94384,za=3.28084,Zi=1/240,Sc={assist:Bs()?"easy":"standard",time:"morning",wind:"breezy",quality:"auto",volume:.8,fps:!1};function dx(){try{return{...Sc,...JSON.parse(localStorage.getItem("kestrel.settings")||"{}")}}catch{return{...Sc}}}function Ba(s){try{localStorage.setItem("kestrel.settings",JSON.stringify(s))}catch{}}function fx(){try{return JSON.parse(localStorage.getItem("kestrel.stats")||'{"rescues":0,"best":0}')}catch{return{rescues:0,best:0}}}function px(s){try{localStorage.setItem("kestrel.stats",JSON.stringify(s))}catch{}}const ka={calm:{speed:.8,gust:.4},breezy:{speed:6,gust:2.2},gusty:{speed:11,gust:5}},wc={easy:"The stick sets your speed and climb rate. Let go and the helicopter holds its hover in place. Best for touch screens.",standard:"The stick tilts the helicopter and it levels itself when you let go. Power (collective) is yours to manage.",realistic:"Direct controls with only basic damping, like the real thing. Tap Trim to hold the cyclic where it is."};class mx{constructor(){this.settings=dx(),this.stats=fx(),this.state="loading",this.paused=!1,this.mode="free",this.time=0,this.acc=0,this.searchOn=!1,this.fpsAvg=60}progress(t,e){It("load-bar").style.width=Math.round(t*100)+"%",e&&(It("load-text").textContent=e)}async init(){const t=It("gl");let e;try{e=new _g({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(c){throw this.progress(0,"This device could not start WebGL 2. Try a recent Safari, Chrome, Edge or Firefox."),c}this.renderer=e,e.outputColorSpace=De,e.toneMapping=Io,e.shadowMap.enabled=!0,e.shadowMap.type=Ps,e.setSize(innerWidth,innerHeight),this.preset=yc(this.settings.quality),this.dyn=new ux(e,this.preset);const n=new Zc;this.scene=n,wg(n),this.camera=new gn(55,innerWidth/innerHeight,.25,this.preset.far),this.progress(.02,"Loading terrain");const i=await new Sg().load("world/",c=>this.progress(.02+c*.25,"Loading terrain"));this.world=i,this.timePreset=Ua[this.settings.time]||Ua.morning;const r=this.sunDirFor(this.timePreset);this.worker=new Worker(new URL(""+new URL("worldWorker-DB6wKAuZ.js",import.meta.url).href,import.meta.url),{type:"module"});const a=await new Promise((c,h)=>{this.worker.onmessage=d=>{const f=d.data;f.type==="progress"?this.progress(.28+f.p*.5,f.label):f.type==="done"?c(f):f.type==="error"&&h(new Error(f.message))},this.worker.postMessage({type:"bake",heights:i.heights,ao:i.ao,flow:i.flow,meta:i.meta,sunDir:r,treeTarget:this.preset.trees})});this.progress(.8,"Building the island"),await As(),i.setTrees(a.trees);const o=new li(a.clouds,256,256,an);o.wrapS=o.wrapT=ci,o.minFilter=fn,o.magFilter=Le,o.generateMipmaps=!0,o.needsUpdate=!0,this.sky=new $g(e,o),this.sky.setPreset(this.timePreset),n.add(this.sky.mesh,this.sky.sun,this.sky.sun.target),n.environment=this.sky.envMap,n.environmentIntensity=1.5,this.setupShadows(),this.terrain=new bg(i,a,this.preset),n.add(this.terrain.group),this.ocean=new Cg(i,a.waterN,a.wat,this.sky.cubeRT.texture,this.preset,o),n.add(this.ocean.group),this.progress(.84,"Growing forests"),await As(),this.veg=new Ig(i,a.trees,a.rocks,this.terrain,this.preset),n.add(this.veg.group),this.progress(.88,"Building the town"),await As(),this.structures=new Vg(i,this.preset,this.ocean),n.add(this.structures.group),this.progress(.92,"Preparing the helicopter"),await As(),this.heli=new Wn(this.preset),n.add(this.heli.root),this.fm=new Zg,this.assist=new Jg(this.fm),this.hoist=new jg(n),this.particles=new hx(1800),n.add(this.particles.mesh),this.missions=new ox(n,i,this.structures,this.particles,this.ocean),this.rig=new ex(this.camera,i),this.input=new nx(t),this.audio=new ix,this.audio.volume=this.settings.volume,this.hud=new rx(i),this.noise=Lg(99),this.windSetting=ka[this.settings.wind]||ka.breezy,this.windDir=be.degToRad(250),this.wind=new R,La(n),this.placeOnPad(this.structures.startPad),this.progress(.96,"Compiling shaders"),await As();try{this.camera.position.set(this.fm.pos.x+20,this.fm.pos.y+8,this.fm.pos.z+20),this.camera.lookAt(this.fm.pos),e.compileAsync?await e.compileAsync(n,this.camera):e.compile(n,this.camera)}catch{}this.progress(1,"Ready"),this.bindUI(),this.showMenu(),this.last=performance.now(),e.setAnimationLoop(c=>this.loop(c)),addEventListener("resize",()=>this.onResize()),this.onResize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="flying"&&this.setPaused(!0)});const l=new URLSearchParams(location.search).get("autostart");l&&this.startFlight(l==="shift"?"shift":"free"),window.__ready=!0}sunDirFor(t){const e=be.degToRad(t.elev),n=be.degToRad(t.azim);return[Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)]}setupShadows(){const t=this.sky.sun;t.castShadow=!0,t.shadow.mapSize.set(this.preset.shadowMap,this.preset.shadowMap);const e=this.preset.shadowRange,n=t.shadow.camera;n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=1,n.far=900,n.updateProjectionMatrix(),t.shadow.bias=-4e-4,t.shadow.normalBias=.04,t.shadow.map?.dispose(),t.shadow.map=null}async setTimeOfDay(t){const e=Ua[t];if(!e)return;this.timePreset=e,this.sky.setPreset(e),this.scene.environment=this.sky.envMap;const n=await new Promise(r=>{this.worker.onmessage=a=>{a.data.type==="shadow"&&r(a.data.vis)},this.worker.postMessage({type:"shadow",heights:this.world.heights,N:this.world.N,cell:this.world.cell,sunDir:this.sunDirFor(e)})}),i=this.terrain.normalTex.image.data;for(let r=0;r<n.length;r++)i[r*4+3]=n[r];this.terrain.normalTex.needsUpdate=!0}applyQuality(){this.preset=yc(this.settings.quality),this.dyn.setPreset(this.preset),this.terrain.quality=this.preset,this.terrain.uniforms.uDetail.value=this.preset.terrainDetail?1:0,this.veg.quality=this.preset,this.veg.lastUpdate.set(1e9,0,0),this.setupShadows(),this.camera.far=this.preset.far,this.camera.updateProjectionMatrix()}placeOnPad(t){const e=this.fm;e.reset(new R(t.pos.x,t.pos.y+1.56,t.pos.z),t.heading??0,!0),e.extraMass=0,this.assist.reset(.05),this.assist.setMode(this.settings.assist),this.assist.lever=.05,this.hoist.reset(e.pos),this.crashed=!1,this.landedTimer=0,this.lastTouchdown=0,this.doorOpen=0,this.rotorAngle=0,this.tailAngle=0}bindUI(){const t=this.settings;It("btn-shift").onclick=()=>this.startFlight("shift"),It("btn-free").onclick=()=>this.startFlight("free"),It("btn-settings").onclick=()=>this.openSheet("settings"),It("btn-help").onclick=()=>this.openSheet("help"),It("settings-close").onclick=()=>this.closeSheet("settings"),It("help-close").onclick=()=>this.closeSheet("help"),It("p-resume").onclick=()=>this.setPaused(!1),It("p-restart").onclick=()=>{this.setPaused(!1),this.startFlight(this.mode,!0)},It("p-settings").onclick=()=>this.openSheet("settings"),It("p-help").onclick=()=>this.openSheet("help"),It("p-exit").onclick=()=>{this.setPaused(!1),this.showMenu()},It("r-next").onclick=()=>this.nextCall(),It("r-retry").onclick=()=>{It("result").classList.add("hidden"),this.startFlight(this.mode,!0)},It("r-menu").onclick=()=>{It("result").classList.add("hidden"),this.showMenu()},It("b-cam").onclick=()=>this.action("camera"),It("b-map").onclick=()=>this.action("map"),It("b-pause").onclick=()=>this.action("pause"),It("t-trim").onclick=()=>this.action("trim"),this.input.bindStick(It("stick-l"),"l"),this.input.bindStick(It("stick-r"),"r"),this.input.bindHold(It("t-down"),1),this.input.bindHold(It("t-up"),-1);for(const a of document.querySelectorAll(".seg")){const o=a.dataset.key,l=()=>{for(const c of a.children)c.classList.toggle("on",c.dataset.v===this.settings[o])};l();for(const c of a.children)c.onclick=()=>{this.settings[o]=c.dataset.v,Ba(this.settings),l(),o==="assist"&&(this.assist.setMode(c.dataset.v),It("assist-hint").textContent=wc[c.dataset.v],this.updateTouchLabels()),o==="time"&&this.setTimeOfDay(c.dataset.v),o==="wind"&&(this.windSetting=ka[c.dataset.v]),o==="quality"&&this.applyQuality()}}It("assist-hint").textContent=wc[t.assist];const e=It("vol");e.value=t.volume,e.oninput=()=>{this.settings.volume=Number(e.value),this.audio.setVolume(this.settings.volume),Ba(this.settings)};const n=It("fps");n.checked=!!t.fps,It("fps-meter").classList.toggle("hidden",!t.fps),n.onchange=()=>{this.settings.fps=n.checked,It("fps-meter").classList.toggle("hidden",!n.checked),Ba(this.settings)},this.updateTouchLabels();const i=It("rotate"),r=()=>i.classList.toggle("need",Bs()&&innerHeight>innerWidth&&this.state==="flying");addEventListener("resize",r),this.checkRot=r}updateTouchLabels(){const t=document.querySelector("#stick-l span");t&&(t.textContent=this.settings.assist==="easy"?"Climb · Turn":"Collective · Pedals"),It("t-trim").classList.toggle("hidden",this.settings.assist!=="realistic")}openSheet(t){It(t).classList.remove("hidden")}closeSheet(t){It(t).classList.add("hidden")}showMenu(){this.state="menu",this.mode="menu",this.missions.clear(),this.placeOnPad(this.structures.startPad),this.fm.omega=this.fm.omega0*.98,It("menu").classList.remove("hidden"),It("loader").classList.add("hidden"),It("pause").classList.add("hidden"),It("result").classList.add("hidden"),this.hud.setVisible(!1),It("touch").classList.add("hidden"),this.audio.suspend(),this.menuT=0,It("menu-stats").textContent=this.stats.rescues?`Rescues flown: ${this.stats.rescues} · Best score: ${this.stats.best}`:"Best in landscape, with sound on.",this.checkRot&&this.checkRot()}startFlight(t,e=!1){if(this.mode=t,this.state="flying",this.paused=!1,It("menu").classList.add("hidden"),It("result").classList.add("hidden"),It("pause").classList.add("hidden"),this.hud.setVisible(!0),It("touch").classList.toggle("hidden",!Bs()),this.audio.start(),this.audio.resume(),Bs()){const n=document.documentElement;try{const i=n.requestFullscreen&&n.requestFullscreen({navigationUI:"hide"});i&&i.catch&&i.catch(()=>{})}catch{}try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch{}}if(!e||!this.missions.active||t!=="shift"?this.placeOnPad(this.structures.startPad):this.placeOnPad(this.structures.startPad),this.missions.clear(),this.rig.initialized=!1,t==="shift"){const n=this.missions.start(this.fm.pos);La(this.scene),this.hud.toast(`Rescue call: ${n.title}`,"Lift off and follow the marker.",5),this.audio.chime("call")}else this.hud.toast("Free flight","Practise hovering and winching anywhere on the island.",4);this.checkRot&&this.checkRot()}nextCall(){It("result").classList.add("hidden"),this.state="flying",this.mode="shift",this.hoist.reset(this.fm.pos),this.fm.extraMass=0;const t=this.missions.start(this.fm.pos);La(this.scene),this.hud.toast(`Rescue call: ${t.title}`,"Lift off and follow the marker.",5),this.audio.chime("call"),this.audio.resume()}setPaused(t){this.state==="flying"&&(this.paused=t,It("pause").classList.toggle("hidden",!t),t?this.audio.suspend():this.audio.resume())}action(t){if(t==="pause"){this.state==="flying"&&this.setPaused(!this.paused);return}this.state!=="flying"||this.paused||(t==="camera"&&(this.rig.next(),this.heli.setCockpitMode(this.rig.mode==="cockpit"),this.hud.toast(this.rig.label(),"",1.2)),t==="map"&&It("minimap").classList.toggle("hidden"),t==="trim"&&(this.assist.trimNow(),this.hud.toast("Trim set","",1)),t==="light"&&(this.searchOn=!this.searchOn,this.hud.toast(this.searchOn?"Searchlight on":"Searchlight off","",1)),t==="help"&&this.openSheet("help"))}air(t){const e=this.time,n=this.windSetting,i=this.noise,r=i(e*.12,t.x*.002)*.7+i(e*.45+10,t.z*.003)*.3,a=this.world.terrainHeight(t.x,t.z),o=Math.max(0,t.y-Math.max(0,a)),l=Math.min(1.25,.55+.18*Math.log(1+o/3)),c=Math.max(0,(n.speed+r*n.gust)*l),h=this.windDir+i(e*.03,3.3)*.25,d=Math.sin(h)*c,f=-Math.cos(h)*c,u=20,p=(this.world.terrainHeight(t.x+u,t.z)-this.world.terrainHeight(t.x-u,t.z))/(2*u),x=(this.world.terrainHeight(t.x,t.z+u)-this.world.terrainHeight(t.x,t.z-u))/(2*u),m=(d*p+f*x)*Math.exp(-o/120)*.8,g=n.gust*.25*i(e*1.7,t.y*.05)*Math.exp(-o/200);return this._wind=this._wind||new R,this._wind.set(d,m+g,f),{wind:this._wind,rho:1.225*Math.exp(-t.y/8500)}}surfaceAt(t,e,n){const i=this.world.surface(t,e,n);return i.kind==="ground"&&(this._n=this._n||new R,i.n=this.world.terrainNormal(t,e,this._n)),i}simulate(t,e){const n=this.fm,i={air:o=>this.air(o),surface:(o,l,c)=>this.surfaceAt(o,l,c),water:(o,l)=>this.ocean.heightAt(o,l),world:this.world,oceanHeight:(o,l)=>this.ocean.heightAt(o,l)};this.acc+=t;let r=0;const a=this.air(n.pos).rho;for(;this.acc>=Zi&&r<10;){this.acc-=Zi,r++,this.assist.update(e,Zi,a);const o=n.onGround&&this.hoist.state==="stowed"?0:e.winch;n.step(Zi,i),this.hoist.step(Zi,n,o,i,this.missions.victims),this.time+=Zi}r>=10&&(this.acc=0)}debugRun(t,e={}){const n={cx:0,cy:0,ped:0,col:0,lever:null,winch:0,look:{dx:0,dy:0,zoom:0},actions:[],...e},i=Math.round(t/(1/30));for(let r=0;r<i&&this.state==="flying";r++)this.simulate(1/30,n),this.rules(1/30),this.missionUpdate(1/30),this.hoist.updateVisual(1/30,this.fm);return{pos:this.fm.pos.toArray().map(r=>+r.toFixed(1)),vel:+this.fm.vel.length().toFixed(1),state:this.state,agl:+(this.fm.hubAGL-3.17).toFixed(1)}}rules(t){const e=this.fm,n=this.world,i=e.q,r=e.attitude({});if(e.maxImpact>.05&&(this.lastTouchdown=Math.max(this.lastTouchdown*(e.onGround?1:0),e.maxImpact)),e.maxImpact>4.3)return this.crash("Hard landing. Touch down below 2 m/s.");if(e.maxImpact>2.6&&!this.hardWarned&&(this.hardWarned=!0,this.hud.toast("Hard landing","That was firm. Gentle on the collective.",2.5),this.missions.active&&(this.missions.active.condition-=8)),e.onGround||(this.hardWarned=!1),e.contactCount>0&&(Math.abs(r.roll)>.6||Math.abs(r.pitch)>.6))return this.crash("Dynamic rollover. Keep the skids level near the ground.");const a=new R().copy(de.hub).applyQuaternion(i).add(e.pos),o=new R(0,1,0).applyQuaternion(i),l=new R(1,0,0).applyQuaternion(i),c=new R(0,0,-1).applyQuaternion(i);if(e.omega>e.omega0*.2){for(let p=0;p<12;p++){const x=p/12*Math.PI*2,m=new R().copy(a).addScaledVector(l,Math.cos(x)*5.4).addScaledVector(c,Math.sin(x)*5.4),g=n.solidAt(m.x,m.y,m.z);if(g)return this.crash(`Main rotor strike (${g==="terrain"?"terrain":g}). Mind your rotor clearance.`)}let u=!1;if(n.forTreesNear(a.x,a.z,9,(p,x,m,g,_)=>{if(u)return;const S=Math.hypot(p-a.x,m-a.z),M=x+g*.97;a.y<M-.3&&a.y>x+g*.25&&S<5.4+_*.55&&(u=!0)}),u)return this.crash("Main rotor struck a tree. Hover higher over forests.");for(const p of this.structures.turbines)if(a.distanceTo(p.hub)<42){const m=new R(Math.sin(p.yaw.rotation.y),0,Math.cos(p.yaw.rotation.y));if(Math.abs(new R().subVectors(a,p.hub).dot(m))<6)return this.crash("Flew into a wind turbine.")}}const h=new R().copy(de.tailHub).applyQuaternion(i).add(e.pos);for(const u of[[0,1],[0,-1],[1,0],[-1,0]]){const p=h.clone().addScaledVector(o,u[0]*.95).addScaledVector(c,u[1]*.95);if(n.solidAt(p.x,p.y,p.z))return this.crash("Tail rotor strike. Watch the tail when you turn near obstacles.")}for(const u of de.probes){const p=new R(...u).applyQuaternion(i).add(e.pos),x=n.solidAt(p.x,p.y,p.z);if(x&&x!=="apron"&&x!=="pad"&&Math.hypot(e.vel.x,e.vel.y,e.vel.z)>3)return this.crash(`Collision with ${x==="terrain"?"the ground":x}.`)}const d=this.ocean.heightAt(e.pos.x,e.pos.z);if(e.pos.y-1.4<d&&n.terrainHeight(e.pos.x,e.pos.z)<d-.5)return this.crash("Ditched in the sea.");if(e.omega<e.omega0*.6&&!e.onGround)return this.crash("Rotor RPM decayed and the rotor stalled. Watch the NR gauge.");const f=e.vel.length();if(e.onGround&&f<.6&&e.controls.col<.42?this.landedTimer+=t:this.landedTimer=0,this.landedTimer>1.2&&!this.landedHandled){this.landedHandled=!0;const u=this.structures.pads.find(p=>Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z)<p.radius&&Math.abs(p.pos.y-(e.pos.y-1.55))<2.5);if(u){const p=this.missions.onLandedAtPad(u.name,this.lastTouchdown);if(p&&p.type==="complete")return this.complete(p.mission);u.name==="hospital"&&!this.missions.active&&this.hud.toast("Hospital helipad","",2)}}e.onGround||(this.landedHandled=!1);for(const u of this.hoist.events.splice(0)){if(u.type==="deploy"&&this.hud.toast("Rescuer going down","Hold a steady hover.",2),u.type==="secured"&&(this.missions.onSecured(),this.hud.toast("Casualty secured","Winch them up.",3),this.audio.chime("good")),u.type==="impact")return this.fail(`The rescuer was injured hitting ${u.what||"the ground"} at ${u.speed.toFixed(0)} m/s. Lower more slowly and hold the hover.`);if(u.type==="dragged"&&(!this.dragCool||this.dragCool<=0)&&(this.hud.toast("Rescuer is being dragged","Hold your position over them.",2),this.dragCool=3,this.missions.active&&(this.missions.active.condition-=3)),u.type==="stowed"&&u.victim){const p=this.missions.onAboard(u.victim);e.extraMass+=82,p&&p.type==="allAboard"?(this.hud.toast("Patient on board","Fly to the hospital rooftop pad.",4),this.audio.chime("good")):p&&this.hud.toast("One aboard",`${p.left} more in the water. Go back down.`,3)}}return this.dragCool>0&&(this.dragCool-=t),this.hoist.state!=="stowed"&&this.hoist.L>1.5&&Math.hypot(e.vel.x,e.vel.z)*Ar>60?this.fail("You flew too fast with someone on the hoist and they swung into danger."):null}crash(t){if(!this.crashed){this.crashed=!0,this.audio.crash();for(let e=0;e<40;e++)this.particles.emit("dark",this.fm.pos,new R((Math.random()-.5)*6,Math.random()*5,(Math.random()-.5)*6),2);this.state="crashed",setTimeout(()=>this.showResult("Crashed",t,null,!1),1600)}}fail(t){this.state==="flying"&&(this.state="result",this.audio.chime("bad"),this.showResult("Rescue failed",t,null,!1))}complete(t){this.state="result",this.audio.chime("good"),this.stats.rescues=(this.stats.rescues||0)+1,this.stats.best=Math.max(this.stats.best||0,t.score),px(this.stats);const e="★".repeat(t.stars)+"☆".repeat(3-t.stars);this.showResult(`Patient delivered ${e}`,`${t.title} handed over to the hospital team.`,[["Time",`${Math.floor(t.t/60)}:${String(Math.floor(t.t%60)).padStart(2,"0")}`],["Casualty condition",`${Math.round(t.condition)}%`],["Touchdown",`${this.lastTouchdown.toFixed(1)} m/s`],["Score",String(t.score)]],!0)}showResult(t,e,n,i){It("r-title").textContent=t,It("r-text").textContent=e;const r=It("r-stats");if(r.innerHTML="",n)for(const[a,o]of n){const l=document.createElement("div"),c=document.createElement("b");c.textContent=o;const h=document.createElement("span");h.textContent=a,l.append(c,h),r.appendChild(l)}It("r-next").classList.toggle("hidden",!(i&&this.mode==="shift")),It("r-retry").textContent=i?"Restart at base":"Try again",It("result").classList.remove("hidden"),this.state==="crashed"&&(this.state="result")}warnings(t){const e=this.fm,n=[];let i=null;e.omega/e.omega0*100<95&&!e.onGround&&(n.push({t:"LOW ROTOR RPM",red:!0}),i="rotor"),e.torquePct>110?(n.push({t:"OVER TORQUE",red:!0}),i=i||"beep"):e.torquePct>100&&n.push({t:"TORQUE LIMIT"}),e.vrs>.35&&(n.push({t:"VORTEX RING · ADD SPEED",red:!0}),i=i||"beep");const a=e.hubAGL-3.2;return!e.onGround&&e.vel.y<-1&&a>0&&a/-e.vel.y<3.5&&Math.hypot(e.vel.x,e.vel.z)>5&&(n.push({t:"PULL UP",red:!0}),i=i||"beep"),Math.abs(t.roll)>.8&&n.push({t:"BANK ANGLE"}),this.ias>150&&(n.push({t:"VNE · SLOW DOWN",red:!0}),i=i||"beep"),this.hoist.state!=="stowed"&&this.hoist.L>1.5&&Math.hypot(e.vel.x,e.vel.z)*Ar>30&&n.push({t:"LOAD ON HOIST · SLOW DOWN"}),this.hoist.angle>.8&&this.hoist.state!=="stowed"&&n.push({t:"LOAD SWINGING"}),{list:n,tone:i}}loop(t){const e=Math.min(.1,(t-this.last)/1e3);this.last=t;const n=Math.min(e,1/20);this.fpsAvg=this.fpsAvg*.95+1/Math.max(e,.001)*.05,(this.state==="flying"||this.state==="menu")&&this.dyn.update(e);const i=this.input.poll();for(const a of i.actions)this.action(a);const r=this.fm;this.state==="flying"&&!this.paused?(this.simulate(n,i),this.rules(n),this.missionUpdate(n)):this.state==="menu"&&(r.controls.col=.05,this.time+=n),this.updateVisuals(n,i),this.renderer.render(this.scene,this.camera)}missionUpdate(t){const e=this.fm,n=e.accel,i=Math.hypot(n.x,n.y+9.81,n.z)/9.81,r=this.missions.update(t,{heliPos:e.pos,gLoad:i,loadSwing:this.hoist.angle});r&&r.type==="fail"&&this.fail(r.reason)}updateVisuals(t,e){const n=this.fm,i=this.heli,r=this.time;i.root.position.copy(n.pos),i.root.quaternion.copy(n.q);const a=n.omega/n.omega0;this.crashed||(this.rotorAngle+=n.omega*t,this.tailAngle+=n.omega*5.3*t),i.setRotor(this.rotorAngle,this.crashed?0:a,n.controls.col,n.coning,n.tilt.x,n.tilt.y),i.setTailRotor(this.tailAngle,this.crashed?0:a),i.setControls(n.controls.cx,n.controls.cy,n.controls.col,n.controls.ped);const o=this.hoist.state!=="stowed"||this.state==="flying"&&e.winch>0&&!n.onGround||this.hoist.L<.7&&this.missions.active&&this.missions.active.stage==="enroute"&&n.hubAGL<80&&this.targetDist<250;this.doorOpen=be.clamp(this.doorOpen+(o?t:-t)/1.4,0,1),i.setDoor(be.smoothstep(this.doorOpen,0,1));const l=this.timePreset.elev<8;i.updateLights(r,l,this.searchOn);let c=e.look;if(this.state==="menu"){this.menuT+=t,c={dx:0,dy:0,zoom:0};const q=this.menuT*.12+.7,$=n.pos.clone().add(new R(0,.6,0)),ht=$.clone().add(new R(Math.sin(q)*15.5,3.2+Math.sin(this.menuT*.2)*1.2,Math.cos(q)*15.5));this.camera.position.copy(ht),this.camera.lookAt($.clone().add(new R(-Math.cos(q)*3,0,Math.sin(q)*3))),this.camera.fov=42,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}else{const q=(.25+n.vrs*2+(this.ias>140?1:0)+Math.min(1,n.maxImpact))*a;this.rig.update(t,n,c,this.hoist,this.crashed?0:q)}const h=this.camera,d=this.air(h.position).wind.clone();this.wind.copy(this.air(n.pos).wind),this.sky.update(h,t);const f=new R().copy(de.hub).applyQuaternion(n.q).add(n.pos),u=this.world.terrainHeight(f.x,f.z),p=this.ocean.heightAt(f.x,f.z),x=p>u,m=Math.max(u,p,this.world.surface(f.x,f.z,f.y-1).h),g=f.y-m,_=this.crashed?0:Math.max(0,Math.min(1.4,n.thrust/(n.mass*9.81)))*Math.max(0,1-g/34)*a;if(this.ocean.update(h,t,this.sky,new oe(f.x,f.z,g,x?_:0)),this.veg.update(h,t,d,new oe(f.x,f.y,f.z,_*1.2)),this.terrain.update(h),this.structures.update(t,r,this.wind,(q,$)=>this.ocean.heightAt(q,$)),this.hoist.updateVisual(t,n),_>.03&&this.state!=="menu"){const q=x?"spray":u>980?"snow":u<4||this.world.surface(f.x,f.z,f.y).kind!=="ground"?"dust":"grass",$=(x?110:q==="grass"?30:70)*_;this.particles.rate("wash",$,t,()=>{const ht=Math.random()*Math.PI*2,St=3+Math.random()*7+g*.25,Y=new R(f.x+Math.cos(ht)*St,m+.4,f.z+Math.sin(ht)*St),ut=(7+Math.random()*8)*Math.min(1.2,_+.3);this.particles.emit(q,Y,new R(Math.cos(ht)*ut,1+Math.random()*3,Math.sin(ht)*ut),1.5)})}this.hoist.inWater&&this.hoist.loadVel.length()>1.2&&this.particles.rate("splash",30,t,()=>this.particles.emit("splash",this.hoist.loadPos,new R(0,3,0),3)),this.particles.update(t,d,this.sky);const S=this.sky.sun,M=this.sky.uniforms.sunDir.value,T=this.rig.mode==="cockpit"?n.pos.clone():n.pos.clone().lerp(h.position,.25),w=2*this.preset.shadowRange/this.preset.shadowMap,v=new Zt().lookAt(new R,M.clone().negate(),new R(0,1,0)),y=v.clone().invert(),C=T.clone().applyMatrix4(y);C.x=Math.round(C.x/w)*w,C.y=Math.round(C.y/w)*w,C.applyMatrix4(v),S.target.position.copy(C),S.position.copy(C).addScaledVector(M,400),S.target.updateMatrixWorld();const A=n.attitude({}),I=new R().copy(n.vel).sub(this.wind);this.ias=Math.hypot(I.x,I.z)*Ar*Math.sqrt(this.air(n.pos).rho/1.225);const P=this.missions.target;let U=null,D=null;P&&(U=Math.hypot(P.x-n.pos.x,P.z-n.pos.z),D=Math.atan2(P.x-n.pos.x,-(P.z-n.pos.z))*180/Math.PI),this.targetDist=U??1e9;const z=this.state==="flying"?this.warnings(A):{list:[],tone:null},B=this.rig.mode==="cockpit"&&this.state!=="menu",k=new R().subVectors(h.position,n.pos),et=k.length(),W=et>.1?-n.vel.dot(k)/et*-1:0;if(this.audio.update({nr:this.crashed?0:a,tq:Math.max(0,n.torquePct/100),load:Math.max(0,n.thrust/(n.mass*9.81)-.6),airspeed:this.ias/Ar,inside:B,dist:Math.max(4,et),approach:W,spray:_*(x?1:.6),winch:Math.abs(this.hoist.speed)>.1?this.hoist.speed:0,warn:z.tone,vrs:n.vrs,slap:Math.max(0,-n.vel.y/8)*.5+Math.abs(A.roll)*.4}),this.state==="flying"||this.state==="result"||this.state==="crashed"){const q=this.hoist;let $="";q.state==="stowed"?$=this.missions.active&&this.missions.active.stage==="enroute"&&this.targetDist<120?"Hover over the casualty, then hold the down arrow to lower the rescuer.":"":q.victim?$="Casualty on the hook. Winch up and keep the hover steady.":q.target&&q.secure>0?$="Securing the casualty… hold the hover.":q.target?$=q.inWater?"Rescuer swimming to the casualty.":"Rescuer walking to the casualty.":q.grounded||q.inWater?$="Rescuer down. Move closer to the casualty.":$=q.speed>.05?"Lowering…":q.speed<-.05?"Raising…":"Rescuer on the hook.",h.fov&&h.updateProjectionMatrix(),this.hud.update(t,{ias:this.ias<12?0:this.ias,vs:n.vel.y*196.85,alt:n.pos.y*za,ra:Math.max(0,(n.hubAGL-3.17)*za),tq:n.torquePct,nr:a*100,col:n.controls.col,hdg:(A.heading*180/Math.PI+360)%360,mission:this.missions.active,targetDist:U,targetBrg:D,target:P?{x:P.x,y:P.y??this.world.terrainHeight(P.x,P.z),z:P.z}:null,hoist:q,hoistText:$,hoistHint:!!$,warnings:z.list,windDir:(Math.atan2(this.wind.x,-this.wind.z)*180/Math.PI+180+360)%360,windSpd:Math.hypot(this.wind.x,this.wind.z),pos:n.pos,hospital:this.structures.hospitalPad.pos,base:this.structures.startPad.pos,fps:this.fpsAvg,res:this.dyn.scale},h),this.rig.mode==="cockpit"&&(this.screenT=(this.screenT||0)+t)>.1&&(this.screenT=0,i.drawScreens({pitch:A.pitch,roll:A.roll,ias:this.ias,alt:n.pos.y*za,hdg:(A.heading*180/Math.PI+360)%360,tq:n.torquePct,nr:a*100,target:D!=null?{brg:D,dist:U}:null}))}}onResize(){const t=innerWidth,e=innerHeight;this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}}const As=()=>new Promise(s=>requestAnimationFrame(()=>s())),bh=new mx;window.__game=bh;bh.init().catch(s=>{console.error(s);const t=It("load-text");t&&(t.textContent="Something went wrong while loading: "+(s&&s.message?s.message:s))});try{"serviceWorker"in navigator&&location.protocol==="https:"&&window.self===window.top&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}
