(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tc="172",nf=0,Oc=1,sf=2,Pu=1,af=2,mi=3,Ei=0,un=1,yt=2,Si=0,hs=1,Mt=2,Bc=3,zc=4,rf=5,os=100,of=101,lf=102,cf=103,hf=104,uf=200,df=201,ff=202,pf=203,rl=204,ol=205,mf=206,gf=207,_f=208,xf=209,vf=210,yf=211,bf=212,Mf=213,Sf=214,ll=0,cl=1,hl=2,qs=3,ul=4,dl=5,fl=6,pl=7,Iu=0,Tf=1,wf=2,zi=0,Lu=1,ku=2,Du=3,nc=4,Ef=5,Nu=6,Uu=7,Vc="attached",Af="detached",Fu=300,Ks=301,js=302,ml=303,gl=304,$r=306,Kn=1e3,Oi=1001,Vr=1002,dn=1003,Ou=1004,Ca=1005,wn=1006,Dr=1007,yi=1008,Ai=1009,Bu=1010,zu=1011,za=1012,ic=1013,ds=1014,Gn=1015,Ti=1016,sc=1017,ac=1018,Ys=1020,Vu=35902,Hu=1021,Gu=1022,Ln=1023,Wu=1024,Xu=1025,Hs=1026,$s=1027,rc=1028,oc=1029,qu=1030,lc=1031,cc=1033,Nr=33776,Ur=33777,Fr=33778,Or=33779,_l=35840,xl=35841,vl=35842,yl=35843,bl=36196,Ml=37492,Sl=37496,Tl=37808,wl=37809,El=37810,Al=37811,Cl=37812,Rl=37813,Pl=37814,Il=37815,Ll=37816,kl=37817,Dl=37818,Nl=37819,Ul=37820,Fl=37821,Br=36492,Ol=36494,Bl=36495,Ku=36283,zl=36284,Vl=36285,Hl=36286,Cf=2200,Rf=2201,Pf=2202,Va=2300,Ha=2301,uo=2302,Os=2400,Bs=2401,Hr=2402,hc=2500,If=2501,Lf=0,ju=1,Gl=2,kf=3200,Df=3201,Yu=0,Nf=1,Fi="",Ft="srgb",pn="srgb-linear",Gr="linear",xt="srgb",vs=7680,Hc=519,Uf=512,Ff=513,Of=514,$u=515,Bf=516,zf=517,Vf=518,Hf=519,Wl=35044,Xl=35048,Gc="300 es",bi=2e3,Wr=2001;class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wc=1234567;const Pa=Math.PI/180,Zs=180/Math.PI;function Wn(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[a&255]+en[a>>8&255]+en[a>>16&255]+en[a>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function et(a,e,t){return Math.max(e,Math.min(t,a))}function uc(a,e){return(a%e+e)%e}function Gf(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function Wf(a,e,t){return a!==e?(t-a)/(e-a):0}function Ia(a,e,t){return(1-t)*a+t*e}function Xf(a,e,t,n){return Ia(a,e,1-Math.exp(-t*n))}function qf(a,e=1){return e-Math.abs(uc(a,e*2)-e)}function Kf(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function jf(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function Yf(a,e){return a+Math.floor(Math.random()*(e-a+1))}function $f(a,e){return a+Math.random()*(e-a)}function Zf(a){return a*(.5-Math.random())}function Jf(a){a!==void 0&&(Wc=a);let e=Wc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qf(a){return a*Pa}function ep(a){return a*Zs}function tp(a){return(a&a-1)===0&&a!==0}function np(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function ip(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function sp(a,e,t,n,i){const s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),d=r((e-n)/2),f=s((n-e)/2),g=r((n-e)/2);switch(i){case"XYX":a.set(o*h,l*u,l*d,o*c);break;case"YZY":a.set(l*d,o*h,l*u,o*c);break;case"ZXZ":a.set(l*u,l*d,o*h,o*c);break;case"XZX":a.set(o*h,l*g,l*f,o*c);break;case"YXY":a.set(l*f,o*h,l*g,o*c);break;case"ZYZ":a.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function vt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const Xr={DEG2RAD:Pa,RAD2DEG:Zs,generateUUID:Wn,clamp:et,euclideanModulo:uc,mapLinear:Gf,inverseLerp:Wf,lerp:Ia,damp:Xf,pingpong:qf,smoothstep:Kf,smootherstep:jf,randInt:Yf,randFloat:$f,randFloatSpread:Zf,seededRandom:Jf,degToRad:Qf,radToDeg:ep,isPowerOfTwo:tp,ceilPowerOfTwo:np,floorPowerOfTwo:ip,setQuaternionFromProperEuler:sp,normalize:vt,denormalize:Vn};class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,n,i,s,r,o,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,l,c)}set(e,t,n,i,s,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],p=i[3],m=i[6],v=i[1],y=i[4],x=i[7],T=i[2],E=i[5],A=i[8];return s[0]=r*_+o*v+l*T,s[3]=r*p+o*y+l*E,s[6]=r*m+o*x+l*A,s[1]=c*_+h*v+u*T,s[4]=c*p+h*y+u*E,s[7]=c*m+h*x+u*A,s[2]=d*_+f*v+g*T,s[5]=d*p+f*y+g*E,s[8]=d*m+f*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,d=o*l-h*s,f=c*s-r*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*r)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fo.makeScale(e,t)),this}rotate(e){return this.premultiply(fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fo=new Ze;function Zu(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Ga(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function ap(){const a=Ga("canvas");return a.style.display="block",a}const Xc={};function Us(a){a in Xc||(Xc[a]=!0,console.warn(a))}function rp(a,e,t){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function op(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lp(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const qc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){const a={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===xt&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xt&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?Gr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[pn]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:qc,fromXYZ:Kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:qc,fromXYZ:Kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),a}const at=cp();function wi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Gs(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let ys;class hp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ys===void 0&&(ys=Ga("canvas")),ys.width=e.width,ys.height=e.height;const n=ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ga("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=wi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let up=0;class Ju{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(po(i[r].image)):s.push(po(i[r]))}else s=po(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function po(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?hp.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dp=0;class Wt extends gs{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=Oi,i=Oi,s=wn,r=yi,o=Ln,l=Ai,c=Wt.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Wn(),this.name="",this.source=new Ju(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Fu;Wt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,i=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,T=(m+1)/2,E=(h+d)/4,A=(u+_)/4,R=(g+p)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=E/n,s=A/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=E/i,s=R/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=A/s,i=R/s),this.set(n,i,s,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fp extends gs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Wt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Ju(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends fp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Qu extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pp extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],_=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let p=1-o;const m=l*d+c*f+h*g+u*_,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const T=Math.sqrt(y),E=Math.atan2(T,m*v);p=Math.sin(p*E)/T,o=Math.sin(o*E)/T}const x=o*v;if(l=l*p+d*x,c=c*p+f*x,h=h*p+g*x,u=u*p+_*x,p===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,r=this._w;let o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-s*i),u=2*(s*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mo.copy(this).projectOnVector(e),this.sub(mo)}reflect(e){return this.sub(mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mo=new I,jc=new qn;class vn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Un):Un.fromBufferAttribute(s,r),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}const i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),er.subVectors(this.max,ma),bs.subVectors(e.a,ma),Ms.subVectors(e.b,ma),Ss.subVectors(e.c,ma),Pi.subVectors(Ms,bs),Ii.subVectors(Ss,Ms),$i.subVectors(bs,Ss);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];return!go(t,bs,Ms,Ss,er)||(t=[1,0,0,0,1,0,0,0,1],!go(t,bs,Ms,Ss,er))?!1:(tr.crossVectors(Pi,Ii),t=[tr.x,tr.y,tr.z],go(t,bs,Ms,Ss,er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const oi=[new I,new I,new I,new I,new I,new I,new I,new I],Un=new I,Qa=new vn,bs=new I,Ms=new I,Ss=new I,Pi=new I,Ii=new I,$i=new I,ma=new I,er=new I,tr=new I,Zi=new I;function go(a,e,t,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){Zi.fromArray(a,s);const o=i.x*Math.abs(Zi.x)+i.y*Math.abs(Zi.y)+i.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const mp=new vn,ga=new I,_o=new I;class ii{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):mp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);const t=ga.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ga,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(_o)),this.expandByPoint(ga.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const li=new I,xo=new I,nr=new I,Li=new I,vo=new I,ir=new I,yo=new I;class Zr{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){xo.copy(e).add(t).multiplyScalar(.5),nr.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(xo);const s=e.distanceTo(t)*.5,r=-this.direction.dot(nr),o=Li.dot(this.direction),l=-Li.dot(nr),c=Li.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xo).addScaledVector(nr,d),f}intersectSphere(e,t){li.subVectors(e.center,this.origin);const n=li.dot(this.direction),i=li.dot(li)-n*n,s=e.radius*e.radius;if(i>s)return null;const r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,i,s){vo.subVectors(t,e),ir.subVectors(n,e),yo.crossVectors(vo,ir);let r=this.direction.dot(yo),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Li.subVectors(this.origin,e);const l=o*this.direction.dot(ir.crossVectors(Li,ir));if(l<0)return null;const c=o*this.direction.dot(vo.cross(Li));if(c<0||l+c>r)return null;const h=-o*Li.dot(yo);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,i,s,r,o,l,c,h,u,d,f,g,_,p){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,l,c,h,u,d,f,g,_,p)}set(e,t,n,i,s,r,o,l,c,h,u,d,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ts.setFromMatrixColumn(e,0).length(),s=1/Ts.setFromMatrixColumn(e,1).length(),r=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=r*h,f=r*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-r*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*h,t[9]=_-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=r*l,f=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gp,e,_p)}lookAt(e,t,n){const i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ki.crossVectors(n,Sn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ki.crossVectors(n,Sn)),ki.normalize(),sr.crossVectors(Sn,ki),i[0]=ki.x,i[4]=sr.x,i[8]=Sn.x,i[1]=ki.y,i[5]=sr.y,i[9]=Sn.y,i[2]=ki.z,i[6]=sr.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],y=n[7],x=n[11],T=n[15],E=i[0],A=i[4],R=i[8],M=i[12],b=i[1],P=i[5],F=i[9],L=i[13],N=i[2],V=i[6],H=i[10],z=i[14],D=i[3],Y=i[7],te=i[11],xe=i[15];return s[0]=r*E+o*b+l*N+c*D,s[4]=r*A+o*P+l*V+c*Y,s[8]=r*R+o*F+l*H+c*te,s[12]=r*M+o*L+l*z+c*xe,s[1]=h*E+u*b+d*N+f*D,s[5]=h*A+u*P+d*V+f*Y,s[9]=h*R+u*F+d*H+f*te,s[13]=h*M+u*L+d*z+f*xe,s[2]=g*E+_*b+p*N+m*D,s[6]=g*A+_*P+p*V+m*Y,s[10]=g*R+_*F+p*H+m*te,s[14]=g*M+_*L+p*z+m*xe,s[3]=v*E+y*b+x*N+T*D,s[7]=v*A+y*P+x*V+T*Y,s[11]=v*R+y*F+x*H+T*te,s[15]=v*M+y*L+x*z+T*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+_*(+t*l*f-t*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+p*(+t*c*u-t*o*f-s*r*u+n*r*f+s*o*h-n*c*h)+m*(-i*o*h-t*l*u+t*o*d+i*r*u-n*r*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=u*p*c-_*d*c+_*l*f-o*p*f-u*l*m+o*d*m,y=g*d*c-h*p*c-g*l*f+r*p*f+h*l*m-r*d*m,x=h*_*c-g*u*c+g*o*f-r*_*f-h*o*m+r*u*m,T=g*u*l-h*_*l-g*o*d+r*_*d+h*o*p-r*u*p,E=t*v+n*y+i*x+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=v*A,e[1]=(_*d*s-u*p*s-_*i*f+n*p*f+u*i*m-n*d*m)*A,e[2]=(o*p*s-_*l*s+_*i*c-n*p*c-o*i*m+n*l*m)*A,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*A,e[4]=y*A,e[5]=(h*p*s-g*d*s+g*i*f-t*p*f-h*i*m+t*d*m)*A,e[6]=(g*l*s-r*p*s-g*i*c+t*p*c+r*i*m-t*l*m)*A,e[7]=(r*d*s-h*l*s+h*i*c-t*d*c-r*i*f+t*l*f)*A,e[8]=x*A,e[9]=(g*u*s-h*_*s-g*n*f+t*_*f+h*n*m-t*u*m)*A,e[10]=(r*_*s-g*o*s+g*n*c-t*_*c-r*n*m+t*o*m)*A,e[11]=(h*o*s-r*u*s-h*n*c+t*u*c+r*n*f-t*o*f)*A,e[12]=T*A,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*p+t*u*p)*A,e[14]=(g*o*i-r*_*i-g*n*l+t*_*l+r*n*p-t*o*p)*A,e[15]=(r*u*i-h*o*i+h*n*l-t*u*l-r*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,u=o+o,d=s*c,f=s*h,g=s*u,_=r*h,p=r*u,m=o*u,v=l*c,y=l*h,x=l*u,T=n.x,E=n.y,A=n.z;return i[0]=(1-(_+m))*T,i[1]=(f+x)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(f-x)*E,i[5]=(1-(d+m))*E,i[6]=(p+v)*E,i[7]=0,i[8]=(g+y)*A,i[9]=(p-v)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Ts.set(i[0],i[1],i[2]).length();const r=Ts.set(i[4],i[5],i[6]).length(),o=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Fn.copy(this);const c=1/s,h=1/r,u=1/o;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=bi){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===bi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===Wr)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=bi){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(r-s),d=(t+e)*c,f=(n+i)*h;let g,_;if(o===bi)g=(r+s)*u,_=-2*u;else if(o===Wr)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ts=new I,Fn=new Xe,gp=new I(0,0,0),_p=new I(1,1,1),ki=new I,sr=new I,Sn=new I,Yc=new Xe,$c=new qn;class ni{constructor(e=0,t=0,n=0,i=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class ed{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xp=0;const Zc=new I,ws=new qn,ci=new Xe,ar=new I,_a=new I,vp=new I,yp=new qn,Jc=new I(1,0,0),Qc=new I(0,1,0),eh=new I(0,0,1),th={type:"added"},bp={type:"removed"},Es={type:"childadded",child:null},bo={type:"childremoved",child:null};class At extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new I,t=new ni,n=new qn,i=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ze}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Qc,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Qc,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ar.copy(e):ar.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(_a,ar,this.up):ci.lookAt(ar,_a,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),ws.setFromRotationMatrix(ci),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}At.DEFAULT_UP=new I(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new I,hi=new I,Mo=new I,ui=new I,As=new I,Cs=new I,nh=new I,So=new I,To=new I,wo=new I,Eo=new dt,Ao=new dt,Co=new dt;class Hn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),On.subVectors(e,t),i.cross(On);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){On.subVectors(i,t),hi.subVectors(n,t),Mo.subVectors(e,t);const r=On.dot(On),o=On.dot(hi),l=On.dot(Mo),c=hi.dot(hi),h=hi.dot(Mo),u=r*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,i,s,r,o,l){return this.getBarycoord(e,t,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ui.x),l.addScaledVector(r,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,n,i,s,r){return Eo.setScalar(0),Ao.setScalar(0),Co.setScalar(0),Eo.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,n),Co.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Eo,s.x),r.addScaledVector(Ao,s.y),r.addScaledVector(Co,s.z),r}static isFrontFacing(e,t,n,i){return On.subVectors(n,t),hi.subVectors(e,t),On.cross(hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),On.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Hn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let r,o;As.subVectors(i,n),Cs.subVectors(s,n),So.subVectors(e,n);const l=As.dot(So),c=Cs.dot(So);if(l<=0&&c<=0)return t.copy(n);To.subVectors(e,i);const h=As.dot(To),u=Cs.dot(To);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(As,r);wo.subVectors(e,s);const f=As.dot(wo),g=Cs.dot(wo);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Cs,o);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return nh.subVectors(s,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(nh,o);const m=1/(p+_+d);return r=_*m,o=d*m,t.copy(n).addScaledVector(As,r).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Ro(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=uc(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ro(r,s,e+1/3),this.g=Ro(r,s,e),this.b=Ro(r,s,e-1/3)}return at.toWorkingColorSpace(this,i),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return at.fromWorkingColorSpace(tn.copy(this),e),Math.round(et(tn.r*255,0,255))*65536+Math.round(et(tn.g*255,0,255))*256+Math.round(et(tn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(tn.copy(this),t);const n=tn.r,i=tn.g,s=tn.b,r=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ft){at.fromWorkingColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,i=tn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(rr);const n=Ia(Di.h,rr.h,t),i=Ia(Di.s,rr.s,t),s=Ia(Di.l,rr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new oe;oe.NAMES=td;let Mp=0;class ti extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=hs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qe extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zt=new I,or=new ye;class Pt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wl&&(e.usage=this.usage),e}}class nd extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class id extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Sp=0;const Pn=new Xe,Po=new At,Rs=new I,Tn=new vn,xa=new vn,jt=new I;class Lt extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zu(e)?id:nd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Tn.min,xa.min),Tn.expandByPoint(jt),jt.addVectors(Tn.max,xa.max),Tn.expandByPoint(jt)):(Tn.expandByPoint(xa.min),Tn.expandByPoint(xa.max))}Tn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)jt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(jt));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jt.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),jt.add(Rs)),i=Math.max(i,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;const c=new I,h=new I,u=new I,d=new ye,f=new ye,g=new ye,_=new I,p=new I;function m(R,M,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[R].add(_),o[M].add(_),o[b].add(_),l[R].add(p),l[M].add(p),l[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,M=v.length;R<M;++R){const b=v[R],P=b.start,F=b.count;for(let L=P,N=P+F;L<N;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new I,x=new I,T=new I,E=new I;function A(R){T.fromBufferAttribute(i,R),E.copy(T);const M=o[R];y.copy(M),y.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(E,M);const P=x.dot(l[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,M=v.length;R<M;++R){const b=v[R],P=b.start,F=b.count;for(let L=P,N=P+F;L<N;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,s=new I,r=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,p),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ih=new Xe,Ji=new Zr,lr=new ii,sh=new I,cr=new I,hr=new I,ur=new I,Io=new I,dr=new I,ah=new I,fr=new I;class ee extends At{constructor(e=new Lt,t=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){dr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Io.fromBufferAttribute(u,e),r?dr.addScaledVector(Io,h):dr.addScaledVector(Io.sub(t),h))}t.add(dr)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),!(lr.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(lr,sh)===null||Ji.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(ih.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let i;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){const E=o.getX(x),A=o.getX(x+1),R=o.getX(x+2);i=pr(this,m,e,n,c,h,u,E,A,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const v=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);i=pr(this,r,e,n,c,h,u,v,y,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){const E=x,A=x+1,R=x+2;i=pr(this,m,e,n,c,h,u,E,A,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const v=p,y=p+1,x=p+2;i=pr(this,r,e,n,c,h,u,v,y,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Tp(a,e,t,n,i,s,r,o){let l;if(e.side===un?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Ei,o),l===null)return null;fr.copy(o),fr.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(fr);return c<t.near||c>t.far?null:{distance:c,point:fr.clone(),object:a}}function pr(a,e,t,n,i,s,r,o,l,c){a.getVertexPosition(o,cr),a.getVertexPosition(l,hr),a.getVertexPosition(c,ur);const h=Tp(a,e,t,n,cr,hr,ur,ah);if(h){const u=new I;Hn.getBarycoord(ah,cr,hr,ur,u),i&&(h.uv=Hn.getInterpolatedAttribute(i,o,l,c,u,new ye)),s&&(h.uv1=Hn.getInterpolatedAttribute(s,o,l,c,u,new ye)),r&&(h.normal=Hn.getInterpolatedAttribute(r,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};Hn.getNormal(cr,hr,ur,d.normal),h.face=d,h.barycoord=u}return h}class An extends Lt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function g(_,p,m,v,y,x,T,E,A,R,M){const b=x/A,P=T/R,F=x/2,L=T/2,N=E/2,V=A+1,H=R+1;let z=0,D=0;const Y=new I;for(let te=0;te<H;te++){const xe=te*P-L;for(let Ie=0;Ie<V;Ie++){const Be=Ie*b-F;Y[_]=Be*v,Y[p]=xe*y,Y[m]=N,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[m]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Ie/A),u.push(1-te/R),z+=1}}for(let te=0;te<R;te++)for(let xe=0;xe<A;xe++){const Ie=d+xe+V*te,Be=d+xe+V*(te+1),j=d+(xe+1)+V*(te+1),ne=d+(xe+1)+V*te;l.push(Ie,Be,ne),l.push(Be,j,ne),D+=6}o.addGroup(f,D,M),f+=D,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Js(a){const e={};for(const t in a){e[t]={};for(const n in a[t]){const i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(a){const e={};for(let t=0;t<a.length;t++){const n=Js(a[t]);for(const i in n)e[i]=n[i]}return e}function wp(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function sd(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Wa={clone:Js,merge:cn};var Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ad extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new I,rh=new ye,oh=new ye;class hn extends ad{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,rh,oh),t.subVectors(oh,rh)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ps=-90,Is=1;class Cp extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new hn(Ps,Is,e,t);i.layers=this.layers,this.add(i);const s=new hn(Ps,Is,e,t);s.layers=this.layers,this.add(s);const r=new hn(Ps,Is,e,t);r.layers=this.layers,this.add(r);const o=new hn(Ps,Is,e,t);o.layers=this.layers,this.add(o);const l=new hn(Ps,Is,e,t);l.layers=this.layers,this.add(l);const c=new hn(Ps,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rd extends Wt{constructor(e,t,n,i,s,r,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ks,super(e,t,n,i,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rp extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new rd(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new An(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Si});s.uniforms.tEquirect.value=t;const r=new ee(i,s),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=wn),new Cp(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class dc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(e),this.density=t}clone(){return new dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pp extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ip{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wl,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new I;class fc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const lh=new I,ch=new dt,hh=new dt,Lp=new I,uh=new Xe,mr=new I,Lo=new ii,dh=new Xe,ko=new Zr;class kp extends ee{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vc,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mr),this.boundingBox.expandByPoint(mr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mr),this.boundingSphere.expandByPoint(mr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(i),e.ray.intersectsSphere(Lo)!==!1&&(dh.copy(i).invert(),ko.copy(e.ray).applyMatrix4(dh),!(this.boundingBox!==null&&ko.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ko)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Af?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;ch.fromBufferAttribute(i.attributes.skinIndex,e),hh.fromBufferAttribute(i.attributes.skinWeight,e),lh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=hh.getComponent(s);if(r!==0){const o=ch.getComponent(s);uh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Lp.copy(lh).applyMatrix4(uh),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class od extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ld extends Wt{constructor(e=null,t=1,n=1,i,s,r,o,l,c=dn,h=dn,u,d){super(null,r,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fh=new Xe,Dp=new Xe;class pc{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const o=e[s]?e[s].matrixWorld:Dp;fh.multiplyMatrices(o,t[s]),fh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new pc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ld(t,e,e,Ln,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new od),this.bones.push(r),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const r=t[i];e.bones.push(r.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class ql extends Pt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ls=new Xe,ph=new Xe,gr=[],mh=new vn,Np=new Xe,va=new ee,ya=new ii;class cd extends ee{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Np)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),mh.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(mh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),ya.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ls),ph.multiplyMatrices(n,Ls),va.matrixWorld=ph,va.raycast(e,gr);for(let r=0,o=gr.length;r<o;r++){const l=gr[r];l.instanceId=s,l.object=this,t.push(l)}gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ld(new Float32Array(i*this.count),i,this.count,rc,Gn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Do=new I,Up=new I,Fp=new Ze;class ss{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Do.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Do),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Fp.getNormalMatrix(e),i=this.coplanarPoint(Do).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new ii,_r=new I;class mc{constructor(e=new ss,t=new ss,n=new ss,i=new ss,s=new ss,r=new ss){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi){const n=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],p=i[11],m=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,p-f,x-m).normalize(),n[1].setComponents(l+s,d+c,p+f,x+m).normalize(),n[2].setComponents(l+r,d+h,p+g,x+v).normalize(),n[3].setComponents(l-r,d-h,p-g,x-v).normalize(),n[4].setComponents(l-o,d-u,p-_,x-y).normalize(),t===bi)n[5].setComponents(l+o,d+u,p+_,x+y).normalize();else if(t===Wr)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(_r.x=i.normal.x>0?e.max.x:e.min.x,_r.y=i.normal.y>0?e.max.y:e.min.y,_r.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hd extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qr=new I,Kr=new I,gh=new Xe,ba=new Zr,xr=new ii,No=new I,_h=new I;class gc extends At{constructor(e=new Lt,t=new hd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)qr.fromBufferAttribute(t,i-1),Kr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=qr.distanceTo(Kr);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(i),xr.radius+=s,e.ray.intersectsSphere(xr)===!1)return;gh.copy(i).invert(),ba.copy(e.ray).applyMatrix4(gh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=h.getX(_),v=h.getX(_+1),y=vr(this,e,ba,l,m,v);y&&t.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(f),m=vr(this,e,ba,l,_,p);m&&t.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=vr(this,e,ba,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){const _=vr(this,e,ba,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function vr(a,e,t,n,i,s){const r=a.geometry.attributes.position;if(qr.fromBufferAttribute(r,i),Kr.fromBufferAttribute(r,s),t.distanceSqToSegment(qr,Kr,No,_h)>n)return;No.applyMatrix4(a.matrixWorld);const l=e.ray.origin.distanceTo(No);if(!(l<e.near||l>e.far))return{distance:l,point:_h.clone().applyMatrix4(a.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:a}}const xh=new I,vh=new I;class Op extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)xh.fromBufferAttribute(t,i),vh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xh.distanceTo(vh);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bp extends gc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class oa extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const yh=new Xe,Kl=new Zr,yr=new ii,br=new I;class ja extends At{constructor(e=new Lt,t=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(i),yr.radius+=s,e.ray.intersectsSphere(yr)===!1)return;yh.copy(i).invert(),Kl.copy(e.ray).applyMatrix4(yh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,_=f;g<_;g++){const p=c.getX(g);br.fromBufferAttribute(u,p),bh(br,p,l,i,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,_=f;g<_;g++)br.fromBufferAttribute(u,g),bh(br,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function bh(a,e,t,n,i,s,r){const o=Kl.distanceSqToPoint(a);if(o<t){const l=new I;Kl.closestPointToPoint(a,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Ve extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Jr extends Wt{constructor(e,t,n,i,s,r,o,l,c){super(e,t,n,i,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ud extends Wt{constructor(e,t,n,i,s,r,o,l,c,h=Hs){if(h!==Hs&&h!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=ds),n===void 0&&h===$s&&(n=Ys),super(null,i,s,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),o=this.getPoint(s),l=t||(r.isVector2?new ye:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new I,i=[],s=[],r=[],o=new I,l=new Xe;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new I)}s[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(et(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(et(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class dd extends Ci{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class zp extends dd{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function _c(){let a=0,e=0,t=0,n=0;function i(s,r,o,l){a=s,e=o,t=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){i(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,u){let d=(r-s)/c-(o-s)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,i(r,o,d,f)},calc:function(s){const r=s*s,o=r*s;return a+e*s+t*r+n*o}}}const Mr=new I,Uo=new _c,Fo=new _c,Oo=new _c;class Vp extends Ci{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Mr.subVectors(i[0],i[1]).add(i[0]),c=Mr);const u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Mr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Mr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Uo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),Fo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),Oo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Uo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Oo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Uo.calc(l),Fo.calc(l),Oo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mh(a,e,t,n,i){const s=(n-e)*.5,r=(i-t)*.5,o=a*a,l=a*o;return(2*t-2*n+s+r)*l+(-3*t+3*n-2*s-r)*o+s*a+t}function Hp(a,e){const t=1-a;return t*t*e}function Gp(a,e){return 2*(1-a)*a*e}function Wp(a,e){return a*a*e}function La(a,e,t,n){return Hp(a,e)+Gp(a,t)+Wp(a,n)}function Xp(a,e){const t=1-a;return t*t*t*e}function qp(a,e){const t=1-a;return 3*t*t*a*e}function Kp(a,e){return 3*(1-a)*a*a*e}function jp(a,e){return a*a*a*e}function ka(a,e,t,n,i){return Xp(a,e)+qp(a,t)+Kp(a,n)+jp(a,i)}class Yp extends Ci{constructor(e=new ye,t=new ye,n=new ye,i=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ye){const n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(ka(e,i.x,s.x,r.x,o.x),ka(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $p extends Ci{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(ka(e,i.x,s.x,r.x,o.x),ka(e,i.y,s.y,r.y,o.y),ka(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zp extends Ci{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jp extends Ci{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qp extends Ci{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(La(e,i.x,s.x,r.x),La(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xc extends Ci{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(La(e,i.x,s.x,r.x),La(e,i.y,s.y,r.y),La(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class em extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Mh(o,l.x,c.x,h.x,u.x),Mh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ye().fromArray(i))}return this}}var tm=Object.freeze({__proto__:null,ArcCurve:zp,CatmullRomCurve3:Vp,CubicBezierCurve:Yp,CubicBezierCurve3:$p,EllipseCurve:dd,LineCurve:Zp,LineCurve3:Jp,QuadraticBezierCurve:Qp,QuadraticBezierCurve3:xc,SplineCurve:em});class Qr extends Lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],r=[],o=[],l=[],c=new I,h=new ye;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class it extends Lt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],p=n/2;let m=0;v(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function v(){const x=new I,T=new I;let E=0;const A=(t-e)/n;for(let R=0;R<=s;R++){const M=[],b=R/s,P=b*(t-e)+e;for(let F=0;F<=i;F++){const L=F/i,N=L*l+o,V=Math.sin(N),H=Math.cos(N);T.x=P*V,T.y=-b*n+p,T.z=P*H,u.push(T.x,T.y,T.z),x.set(V,A,H).normalize(),d.push(x.x,x.y,x.z),f.push(L,1-b),M.push(g++)}_.push(M)}for(let R=0;R<i;R++)for(let M=0;M<s;M++){const b=_[M][R],P=_[M+1][R],F=_[M+1][R+1],L=_[M][R+1];(e>0||M!==0)&&(h.push(b,P,L),E+=3),(t>0||M!==s-1)&&(h.push(P,F,L),E+=3)}c.addGroup(m,E,0),m+=E}function y(x){const T=g,E=new ye,A=new I;let R=0;const M=x===!0?e:t,b=x===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),g++;const P=g;for(let F=0;F<=i;F++){const N=F/i*l+o,V=Math.cos(N),H=Math.sin(N);A.x=M*H,A.y=p*b,A.z=M*V,u.push(A.x,A.y,A.z),d.push(0,b,0),E.x=V*.5+.5,E.y=H*.5*b+.5,f.push(E.x,E.y),g++}for(let F=0;F<i;F++){const L=T+F,N=P+F;x===!0?h.push(N,N+1,L):h.push(N+1,N,L),R+=3}c.addGroup(m,R,x===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new it(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vt extends it{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Vt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ya extends Lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],r=[];o(i),c(n),h(),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(s.slice(),3)),this.setAttribute("uv",new ht(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new I,x=new I,T=new I;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],x),f(t[E+2],T),l(y,x,T,v)}function l(v,y,x,T){const E=T+1,A=[];for(let R=0;R<=E;R++){A[R]=[];const M=v.clone().lerp(x,R/E),b=y.clone().lerp(x,R/E),P=E-R;for(let F=0;F<=P;F++)F===0&&R===E?A[R][F]=M:A[R][F]=M.clone().lerp(b,F/P)}for(let R=0;R<E;R++)for(let M=0;M<2*(E-R)-1;M++){const b=Math.floor(M/2);M%2===0?(d(A[R][b+1]),d(A[R+1][b]),d(A[R][b])):(d(A[R][b+1]),d(A[R+1][b+1]),d(A[R+1][b]))}}function c(v){const y=new I;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(v),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){const v=new I;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const x=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;r.push(x,1-T)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const y=r[v+0],x=r[v+2],T=r[v+4],E=Math.max(y,x,T),A=Math.min(y,x,T);E>.9&&A<.1&&(y<.2&&(r[v+0]+=1),x<.2&&(r[v+2]+=1),T<.2&&(r[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const v=new I,y=new I,x=new I,T=new I,E=new ye,A=new ye,R=new ye;for(let M=0,b=0;M<s.length;M+=9,b+=6){v.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),x.set(s[M+6],s[M+7],s[M+8]),E.set(r[b+0],r[b+1]),A.set(r[b+2],r[b+3]),R.set(r[b+4],r[b+5]),T.copy(v).add(y).add(x).divideScalar(3);const P=p(T);_(E,b+0,v,P),_(A,b+2,y,P),_(R,b+4,x,P)}}function _(v,y,x,T){T<0&&v.x===1&&(r[y]=v.x-1),x.x===0&&x.z===0&&(r[y]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.vertices,e.indices,e.radius,e.details)}}class Qs extends Ya{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qs(e.radius,e.detail)}}class fs extends Ya{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fs(e.radius,e.detail)}}class jn extends Ya{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jn(e.radius,e.detail)}}class Wi extends Lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const v=m*d-r;for(let y=0;y<c;y++){const x=y*u-s;g.push(x,-v,0),_.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const y=v+c*m,x=v+c*(m+1),T=v+1+c*(m+1),E=v+1+c*m;f.push(y,x,E),f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xi extends Lt{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new I,g=new ye;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){const m=s+p/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const p=_*(n+1);for(let m=0;m<n;m++){const v=m+p,y=v,x=v+n+1,T=v+n+2,E=v+1;o.push(y,x,E),o.push(x,T,E)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Et extends Lt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const v=[],y=m/n;let x=0;m===0&&r===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const E=T/t;u.x=-e*Math.cos(i+E*s)*Math.sin(r+y*o),u.y=e*Math.cos(r+y*o),u.z=e*Math.sin(i+E*s)*Math.sin(r+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(E+x,1-y),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=h[m][v+1],x=h[m][v],T=h[m+1][v],E=h[m+1][v+1];(m!==0||r>0)&&f.push(y,x,E),(m!==n-1||l<Math.PI)&&f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class En extends Lt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,v=(i+1)*f+g;r.push(_,p,v),r.push(p,m,v)}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vc extends Lt{constructor(e=new xc(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new I,l=new I,c=new ye;let h=new I;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function _(){for(let y=0;y<t;y++)p(y);p(s===!1?t:0),v(),m()}function p(y){h=e.getPointAt(y/t,h);const x=r.normals[y],T=r.binormals[y];for(let E=0;E<=i;E++){const A=E/i*Math.PI*2,R=Math.sin(A),M=-Math.cos(A);l.x=M*x.x+R*T.x,l.y=M*x.y+R*T.y,l.z=M*x.z+R*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){const T=(i+1)*(y-1)+(x-1),E=(i+1)*y+(x-1),A=(i+1)*y+x,R=(i+1)*(y-1)+x;g.push(T,E,R),g.push(E,A,R)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)c.x=y/t,c.y=x/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vc(new tm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class nm extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Re extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class si extends Re{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class im extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sm extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Sr(a,e,t){return!a||!t&&a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function am(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function rm(a){function e(i,s){return a[i]-a[s]}const t=a.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Sh(a,e,t){const n=a.length,i=new a.constructor(n);for(let s=0,r=0;r!==n;++s){const o=t[s]*e;for(let l=0;l!==e;++l)i[r++]=a[o+l]}return i}function fd(a,e,t,n){let i=1,s=a[0];for(;s!==void 0&&s[n]===void 0;)s=a[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push.apply(t,r)),s=a[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=a[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=a[i++];while(s!==void 0)}class $a{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class om extends $a{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Os,endingEnd:Os}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Bs:s=e,o=2*t-n;break;case Hr:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bs:r=e,l=2*n-t;break;case Hr:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*_+.5*g,x=f*p-f*_;for(let T=0;T!==o;++T)s[T]=m*r[h+T]+v*r[c+T]+y*r[l+T]+x*r[u+T];return s}}class pd extends $a{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=r[c+d]*u+r[l+d]*h;return s}}class lm extends $a{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ai{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new om(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);const o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&am(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===uo,s=e.length-1;let r=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const u=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Ha;class la extends ai{constructor(e,t,n){super(e,t,n)}}la.prototype.ValueTypeName="bool";la.prototype.ValueBufferType=Array;la.prototype.DefaultInterpolation=Va;la.prototype.InterpolantFactoryMethodLinear=void 0;la.prototype.InterpolantFactoryMethodSmooth=void 0;class md extends ai{}md.prototype.ValueTypeName="color";class ea extends ai{}ea.prototype.ValueTypeName="number";class cm extends $a{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(s,0,r,c-o,r,c,l);return s}}class ta extends ai{InterpolantFactoryMethodLinear(e){return new cm(this.times,this.values,this.getValueSize(),e)}}ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;class ca extends ai{constructor(e,t,n){super(e,t,n)}}ca.prototype.ValueTypeName="string";ca.prototype.ValueBufferType=Array;ca.prototype.DefaultInterpolation=Va;ca.prototype.InterpolantFactoryMethodLinear=void 0;ca.prototype.InterpolantFactoryMethodSmooth=void 0;class na extends ai{}na.prototype.ValueTypeName="vector";class jl{constructor(e="",t=-1,n=[],i=hc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(um(n[r]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=n.length;s!==r;++s)t.push(ai.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,r=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=rm(l);l=Sh(l,1,h),c=Sh(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new ea(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const r=[];for(const o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const p=[],m=[];fd(f,p,m,g),p.length!==0&&_.push(new u(d,p,m))}},i=[],s=e.name||"default",r=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const p=[],m=[];for(let v=0;v!==d[g].morphTargets.length;++v){const y=d[g];p.push(y.time),m.push(y.morphTarget===_?1:0)}i.push(new ea(".morphTargetInfluence["+_+"]",p,m))}l=f.length*r}else{const f=".bones["+t[u].name+"]";n(na,f+".position",d,"pos",i),n(ta,f+".quaternion",d,"rot",i),n(na,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function hm(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ea;case"vector":case"vector2":case"vector3":case"vector4":return na;case"color":return md;case"quaternion":return ta;case"bool":case"boolean":return la;case"string":return ca}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function um(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=hm(a.type);if(a.times===void 0){const t=[],n=[];fd(a.keys,t,n,"value"),a.times=t,a.values=n}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}const Bi={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class dm{constructor(e,t,n){const i=this;let s=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const fm=new dm;class ha{constructor(e){this.manager=e!==void 0?e:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ha.DEFAULT_MATERIAL_NAME="__DEFAULT";const di={};class pm extends Error{constructor(e,t){super(e),this.response=t}}class gd extends ha{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Bi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(di[e]!==void 0){di[e].push({onLoad:t,onProgress:n,onError:i});return}di[e]=[],di[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=di[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const p=new ReadableStream({start(m){v();function v(){u.read().then(({done:y,value:x})=>{if(y)m.close();else{_+=x.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let E=0,A=h.length;E<A;E++){const R=h[E];R.onProgress&&R.onProgress(T)}m.enqueue(x),v()}},y=>{m.error(y)})}}});return new Response(p)}else throw new pm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Bi.add(e,c);const h=di[e];delete di[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=di[e];if(h===void 0)throw this.manager.itemError(e),c;delete di[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class mm extends ha{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=Bi.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const o=Ga("img");function l(){h(),Bi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class gm extends ha{constructor(e){super(e)}load(e,t,n,i){const s=new Wt,r=new mm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class eo extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class _m extends eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Bo=new Xe,Th=new I,wh=new I;class yc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mc,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),Bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class xm extends yc{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class vm extends eo{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new xm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Eh=new Xe,Ma=new I,zo=new I;class ym extends yc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ma.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ma),zo.copy(n.position),zo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zo),n.updateMatrixWorld(),i.makeTranslation(-Ma.x,-Ma.y,-Ma.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh)}}class ua extends eo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class to extends ad{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bm extends yc{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _d extends eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new bm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Da{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Mm extends ha{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=Bi.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Bi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Bi.add(e,l),s.manager.itemStart(e)}}class Sm extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class xd{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ah(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ah();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ah(){return performance.now()}class Tm{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,r;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==i;++o)n[s+o]=n[o];r=t}else{r+=t;const o=t/r;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,r=i;s!==r;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){qn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const r=this._workIndex*s;qn.multiplyQuaternionsFlat(e,r,e,t,e,n),qn.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,s){const r=1-i;for(let o=0;o!==s;++o){const l=t+o;e[l]=e[l]*r+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let r=0;r!==s;++r){const o=t+r;e[o]=e[o]+e[n+r]*i}}}const bc="\\[\\]\\.:\\/",wm=new RegExp("["+bc+"]","g"),Mc="[^"+bc+"]",Em="[^"+bc.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Mc),Cm=/(WCOD+)?/.source.replace("WCOD",Em),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),Im=new RegExp("^"+Am+Cm+Rm+Pm+"$"),Lm=["material","materials","bones","map"];class km{constructor(e,t,n){const i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){const t=Im.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Lm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const o=s[r];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=km;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Dm{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,r=s.length,o=new Array(r),l={endingStart:Os,endingEnd:Os};for(let c=0;c!==r;++c){const h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Rf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,r=s/i,o=i/s;e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case If:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulateAdditive(o);break;case hc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const r=n===Pf;if(e===0)return s===-1?i:r&&(s&1)===1?t-i:i;if(n===Cf){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(r&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Bs,i.endingEnd=Bs):(e?i.endingStart=this.zeroSlopeAtStart?Bs:Os:i.endingStart=Hr,t?i.endingEnd=this.zeroSlopeAtEnd?Bs:Os:i.endingEnd=Hr)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,l=r.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}}const Nm=new Float32Array(1);class Um extends gs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,r=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,r[u]=g;else{if(g=r[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;g=new Tm(mt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),r[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{const o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,r=this._actionsByClip,o=r[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete r[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let r=i[t];r===void 0&&(r={},i[t]=r),r[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,o=r[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete r[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new pd(new Float32Array(2),new Float32Array(2),1,Nm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let r=typeof e=="string"?jl.findByName(i,e):e;const o=r!==null?r.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=hc),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new Dm(this,r,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?jl.findByName(n,e):e,r=s?s.uuid:e,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,r);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const r=s.knownActions;for(let o=0,l=r.length;o!==l;++o){const c=r[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const o=n[r].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const r in s){const o=s[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Ch(a,e,t,n){const i=Fm(n);switch(t){case Hu:return a*e;case Wu:return a*e;case Xu:return a*e*2;case rc:return a*e/i.components*i.byteLength;case oc:return a*e/i.components*i.byteLength;case qu:return a*e*2/i.components*i.byteLength;case lc:return a*e*2/i.components*i.byteLength;case Gu:return a*e*3/i.components*i.byteLength;case Ln:return a*e*4/i.components*i.byteLength;case cc:return a*e*4/i.components*i.byteLength;case Nr:case Ur:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Or:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case xl:case yl:return Math.max(a,16)*Math.max(e,8)/4;case _l:case vl:return Math.max(a,8)*Math.max(e,8)/2;case bl:case Ml:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Sl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Br:case Ol:case Bl:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Ku:case zl:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Vl:case Hl:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fm(a){switch(a){case Ai:case Bu:return{byteLength:1,components:1};case za:case zu:case Ti:return{byteLength:2,components:1};case sc:case ac:return{byteLength:2,components:4};case ds:case ic:case Gn:return{byteLength:4,components:1};case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vd(){let a=null,e=!1,t=null,n=null;function i(s,r){t(s,r),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function Om(a){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(a.bindBuffer(c,o),u.length===0)a.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];a.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(a.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:r}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,F0=`struct PhysicalMaterial {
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
}`,O0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qg=`#define DISTANCE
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
}`,Kg=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,a_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,__=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Bm,alphahash_pars_fragment:zm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Gm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Km,batching_vertex:jm,begin_vertex:Ym,beginnormal_vertex:$m,bsdfs:Zm,iridescence_fragment:Jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:e0,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:i0,color_fragment:s0,color_pars_fragment:a0,color_pars_vertex:r0,color_vertex:o0,common:l0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:_0,envmap_common_pars_fragment:x0,envmap_pars_fragment:v0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:I0,envmap_vertex:b0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:T0,fog_pars_fragment:w0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:A0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:R0,lights_pars_begin:P0,lights_toon_fragment:L0,lights_toon_pars_fragment:k0,lights_phong_fragment:D0,lights_phong_pars_fragment:N0,lights_physical_fragment:U0,lights_physical_pars_fragment:F0,lights_fragment_begin:O0,lights_fragment_maps:B0,lights_fragment_end:z0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:W0,map_fragment:X0,map_pars_fragment:q0,map_particle_fragment:K0,map_particle_pars_fragment:j0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:$0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:Q0,morphtarget_pars_vertex:eg,morphtarget_vertex:tg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:ag,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:_g,roughnessmap_fragment:xg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:bg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:Tg,skinning_pars_vertex:wg,skinning_vertex:Eg,skinnormal_vertex:Ag,specularmap_fragment:Cg,specularmap_pars_fragment:Rg,tonemapping_fragment:Pg,tonemapping_pars_fragment:Ig,transmission_fragment:Lg,transmission_pars_fragment:kg,uv_pars_fragment:Dg,uv_pars_vertex:Ng,uv_vertex:Ug,worldpos_vertex:Fg,background_vert:Og,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:Vg,cube_vert:Hg,cube_frag:Gg,depth_vert:Wg,depth_frag:Xg,distanceRGBA_vert:qg,distanceRGBA_frag:Kg,equirect_vert:jg,equirect_frag:Yg,linedashed_vert:$g,linedashed_frag:Zg,meshbasic_vert:Jg,meshbasic_frag:Qg,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:a_,meshphong_vert:r_,meshphong_frag:o_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:__},ue={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Jn={basic:{uniforms:cn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:cn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new oe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:cn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:cn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:cn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new oe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:cn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:cn([ue.points,ue.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:cn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:cn([ue.common,ue.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:cn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:cn([ue.sprite,ue.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:cn([ue.common,ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:cn([ue.lights,ue.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Jn.physical={uniforms:cn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Tr={r:0,b:0,g:0},es=new ni,x_=new Xe;function v_(a,e,t,n,i,s,r){const o=new oe(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1;const T=g(y);T===null?m(o,l):T&&T.isColor&&(m(T,1),x=!0);const E=a.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function p(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===$r)?(h===void 0&&(h=new ee(new An(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Js(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),es.copy(x.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(es)),h.material.toneMapped=at.getTransfer(T.colorSpace)!==xt,(u!==T||d!==T.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=a.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ee(new Wi(2,2),new sn({name:"BackgroundMaterial",uniforms:Js(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=at.getTransfer(T.colorSpace)!==xt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=a.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Tr,sd(a)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,x,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:_,addToRenderList:p,dispose:v}}function y_(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function o(b,P,F,L,N){let V=!1;const H=u(L,F,P);s!==H&&(s=H,c(s.object)),V=f(b,L,F,N),V&&g(b,L,F,N),N!==null&&e.update(N,a.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,x(b,P,F,L),N!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return a.createVertexArray()}function c(b){return a.bindVertexArray(b)}function h(b){return a.deleteVertexArray(b)}function u(b,P,F){const L=F.wireframe===!0;let N=n[b.id];N===void 0&&(N={},n[b.id]=N);let V=N[P.id];V===void 0&&(V={},N[P.id]=V);let H=V[L];return H===void 0&&(H=d(l()),V[L]=H),H}function d(b){const P=[],F=[],L=[];for(let N=0;N<t;N++)P[N]=0,F[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,P,F,L){const N=s.attributes,V=P.attributes;let H=0;const z=F.getAttributes();for(const D in z)if(z[D].location>=0){const te=N[D];let xe=V[D];if(xe===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor)),te===void 0||te.attribute!==xe||xe&&te.data!==xe.data)return!0;H++}return s.attributesNum!==H||s.index!==L}function g(b,P,F,L){const N={},V=P.attributes;let H=0;const z=F.getAttributes();for(const D in z)if(z[D].location>=0){let te=V[D];te===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));const xe={};xe.attribute=te,te&&te.data&&(xe.data=te.data),N[D]=xe,H++}s.attributes=N,s.attributesNum=H,s.index=L}function _(){const b=s.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function p(b){m(b,0)}function m(b,P){const F=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;F[b]=1,L[b]===0&&(a.enableVertexAttribArray(b),L[b]=1),N[b]!==P&&(a.vertexAttribDivisor(b,P),N[b]=P)}function v(){const b=s.newAttributes,P=s.enabledAttributes;for(let F=0,L=P.length;F<L;F++)P[F]!==b[F]&&(a.disableVertexAttribArray(F),P[F]=0)}function y(b,P,F,L,N,V,H){H===!0?a.vertexAttribIPointer(b,P,F,N,V):a.vertexAttribPointer(b,P,F,L,N,V)}function x(b,P,F,L){_();const N=L.attributes,V=F.getAttributes(),H=P.defaultAttributeValues;for(const z in V){const D=V[z];if(D.location>=0){let Y=N[z];if(Y===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){const te=Y.normalized,xe=Y.itemSize,Ie=e.get(Y);if(Ie===void 0)continue;const Be=Ie.buffer,j=Ie.type,ne=Ie.bytesPerElement,ve=j===a.INT||j===a.UNSIGNED_INT||Y.gpuType===ic;if(Y.isInterleavedBufferAttribute){const re=Y.data,Ee=re.stride,Ae=Y.offset;if(re.isInstancedInterleavedBuffer){for(let De=0;De<D.locationSize;De++)m(D.location+De,re.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let De=0;De<D.locationSize;De++)p(D.location+De);a.bindBuffer(a.ARRAY_BUFFER,Be);for(let De=0;De<D.locationSize;De++)y(D.location+De,xe/D.locationSize,j,te,Ee*ne,(Ae+xe/D.locationSize*De)*ne,ve)}else{if(Y.isInstancedBufferAttribute){for(let re=0;re<D.locationSize;re++)m(D.location+re,Y.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let re=0;re<D.locationSize;re++)p(D.location+re);a.bindBuffer(a.ARRAY_BUFFER,Be);for(let re=0;re<D.locationSize;re++)y(D.location+re,xe/D.locationSize,j,te,xe*ne,xe/D.locationSize*re*ne,ve)}}else if(H!==void 0){const te=H[z];if(te!==void 0)switch(te.length){case 2:a.vertexAttrib2fv(D.location,te);break;case 3:a.vertexAttrib3fv(D.location,te);break;case 4:a.vertexAttrib4fv(D.location,te);break;default:a.vertexAttrib1fv(D.location,te)}}}}v()}function T(){R();for(const b in n){const P=n[b];for(const F in P){const L=P[F];for(const N in L)h(L[N].object),delete L[N];delete P[F]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const F in P){const L=P[F];for(const N in L)h(L[N].object),delete L[N];delete P[F]}delete n[b.id]}function A(b){for(const P in n){const F=n[P];if(F[b.id]===void 0)continue;const L=F[b.id];for(const N in L)h(L[N].object),delete L[N];delete F[b.id]}}function R(){M(),r=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function b_(a,e,t){let n;function i(c){n=c}function s(c,h){a.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(a.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function M_(a,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Ln&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ai&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Gn&&!R)}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=a.getParameter(a.MAX_TEXTURE_SIZE),p=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),m=a.getParameter(a.MAX_VERTEX_ATTRIBS),v=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),y=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function S_(a){const e=this;let t=null,n=0,i=!1,s=!1;const r=new ss,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=a.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const v=s?0:n,y=v*4;let x=m.clippingState||null;l.value=x,x=h(g,d,y,f);for(let T=0;T!==y;++T)x[T]=t[T];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=f;y!==_;++y,x+=4)r.copy(u[y]).applyMatrix4(v,o),r.normal.toArray(p,x),p[x+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function T_(a){let e=new WeakMap;function t(r,o){return o===ml?r.mapping=Ks:o===gl&&(r.mapping=js),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===ml||o===gl)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Rp(l.height);return c.fromEquirectangularTexture(a,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const zs=4,Rh=[.125,.215,.35,.446,.526,.582],ls=20,Vo=new to,Ph=new oe;let Ho=null,Go=0,Wo=0,Xo=!1;const as=(1+Math.sqrt(5))/2,ks=1/as,Ih=[new I(-as,ks,0),new I(as,ks,0),new I(-ks,0,as),new I(ks,0,as),new I(0,as,-ks),new I(0,as,ks),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Lh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ho,Go,Wo),this._renderer.xr.enabled=Xo,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ks||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Ti,format:Ln,colorSpace:pn,depthBuffer:!1},i=kh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w_(s)),this._blurMaterial=E_(s,e,t)}return i}_compileMaterial(e){const t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,Vo)}_sceneToCubeUV(e,t,n,i){const o=new hn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ph),h.toneMapping=zi,h.autoClear=!1;const f=new Qe({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new ee(new An,f);let _=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,_=!0):(f.color.copy(Ph),_=!0);for(let m=0;m<6;m++){const v=m%3;v===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):v===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const y=this._cubeSize;wr(i,v*y,m>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ks||e.mapping===js;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new ee(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;wr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Vo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ih[(i-s-1)%Ih.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ee(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ls-1),_=s/g,p=isFinite(s)?1+Math.floor(h*_):ls;p>ls&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ls}`);const m=[];let v=0;for(let A=0;A<ls;++A){const R=A/_,M=Math.exp(-R*R/2);m.push(M),A===0?v+=M:A<p&&(v+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[i],T=3*x*(i>y-zs?i-y+zs:0),E=4*(this._cubeSize-x);wr(t,T,E,3*x,2*x),l.setRenderTarget(t),l.render(u,Vo)}}function w_(a){const e=[],t=[],n=[];let i=a;const s=a-zs+1+Rh.length;for(let r=0;r<s;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>a-zs?l=Rh[r-a+zs-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*f),y=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,R=E>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(M,_*g*E),y.set(d,p*g*E);const b=[E,E,E,E,E,E];x.set(b,m*g*E)}const T=new Lt;T.setAttribute("position",new Pt(v,_)),T.setAttribute("uv",new Pt(y,p)),T.setAttribute("faceIndex",new Pt(x,m)),e.push(T),i>zs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function kh(a,e,t){const n=new Xn(a,e,t);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function E_(a,e,t){const n=new Float32Array(ls),i=new I(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Dh(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Nh(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function A_(a){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ml||l===gl,h=l===Ks||l===js;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Lh(a)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Lh(a)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function C_(a){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function R_(a,e,t,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],a.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let y=0,x=v.length;y<x;y+=3){const T=v[y+0],E=v[y+1],A=v[y+2];d.push(T,E,E,A,A,T)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const T=y+0,E=y+1,A=y+2;d.push(T,E,E,A,A,T)}}else return;const p=new(Zu(d)?id:nd)(d,1);p.version=_;const m=s.get(u);m&&e.remove(m),s.set(u,p)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function P_(a,e,t){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,f){a.drawElements(n,f,s,d*r),t.update(f,n,1)}function c(d,f,g){g!==0&&(a.drawElementsInstanced(n,f,s,d*r,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*_[v];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function I_(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function L_(a,e,t){const n=new WeakMap,i=new dt;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let T=o.attributes.position.count*x,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*E*4*u),R=new Qu(A,T,E,u);R.type=Gn,R.needsUpdate=!0;const M=x*4;for(let P=0;P<u;P++){const F=m[P],L=v[P],N=y[P],V=T*E*4*P;for(let H=0;H<F.count;H++){const z=H*M;g===!0&&(i.fromBufferAttribute(F,H),A[V+z+0]=i.x,A[V+z+1]=i.y,A[V+z+2]=i.z,A[V+z+3]=0),_===!0&&(i.fromBufferAttribute(L,H),A[V+z+4]=i.x,A[V+z+5]=i.y,A[V+z+6]=i.z,A[V+z+7]=0),p===!0&&(i.fromBufferAttribute(N,H),A[V+z+8]=i.x,A[V+z+9]=i.y,A[V+z+10]=i.z,A[V+z+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new ye(T,E)},n.set(o,d),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",_),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function k_(a,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const yd=new Wt,Uh=new ud(1,1),bd=new Qu,Md=new pp,Sd=new rd,Fh=[],Oh=[],Bh=new Float32Array(16),zh=new Float32Array(9),Vh=new Float32Array(4);function da(a,e,t){const n=a[0];if(n<=0||n>0)return a;const i=e*t;let s=Fh[i];if(s===void 0&&(s=new Float32Array(i),Fh[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function qt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Kt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function no(a,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function D_(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function N_(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;a.uniform2fv(this.addr,e),Kt(t,e)}}function U_(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;a.uniform3fv(this.addr,e),Kt(t,e)}}function F_(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;a.uniform4fv(this.addr,e),Kt(t,e)}}function O_(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;Vh.set(n),a.uniformMatrix2fv(this.addr,!1,Vh),Kt(t,n)}}function B_(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;zh.set(n),a.uniformMatrix3fv(this.addr,!1,zh),Kt(t,n)}}function z_(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;Bh.set(n),a.uniformMatrix4fv(this.addr,!1,Bh),Kt(t,n)}}function V_(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function H_(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;a.uniform2iv(this.addr,e),Kt(t,e)}}function G_(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;a.uniform3iv(this.addr,e),Kt(t,e)}}function W_(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;a.uniform4iv(this.addr,e),Kt(t,e)}}function X_(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function q_(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;a.uniform2uiv(this.addr,e),Kt(t,e)}}function K_(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;a.uniform3uiv(this.addr,e),Kt(t,e)}}function j_(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;a.uniform4uiv(this.addr,e),Kt(t,e)}}function Y_(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(Uh.compareFunction=$u,s=Uh):s=yd,t.setTexture2D(e||s,i)}function $_(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Md,i)}function Z_(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Sd,i)}function J_(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||bd,i)}function Q_(a){switch(a){case 5126:return D_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return V_;case 35667:case 35671:return H_;case 35668:case 35672:return G_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return K_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}function ex(a,e){a.uniform1fv(this.addr,e)}function tx(a,e){const t=da(e,this.size,2);a.uniform2fv(this.addr,t)}function nx(a,e){const t=da(e,this.size,3);a.uniform3fv(this.addr,t)}function ix(a,e){const t=da(e,this.size,4);a.uniform4fv(this.addr,t)}function sx(a,e){const t=da(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function ax(a,e){const t=da(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function rx(a,e){const t=da(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function ox(a,e){a.uniform1iv(this.addr,e)}function lx(a,e){a.uniform2iv(this.addr,e)}function cx(a,e){a.uniform3iv(this.addr,e)}function hx(a,e){a.uniform4iv(this.addr,e)}function ux(a,e){a.uniform1uiv(this.addr,e)}function dx(a,e){a.uniform2uiv(this.addr,e)}function fx(a,e){a.uniform3uiv(this.addr,e)}function px(a,e){a.uniform4uiv(this.addr,e)}function mx(a,e,t){const n=this.cache,i=e.length,s=no(t,i);qt(n,s)||(a.uniform1iv(this.addr,s),Kt(n,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||yd,s[r])}function gx(a,e,t){const n=this.cache,i=e.length,s=no(t,i);qt(n,s)||(a.uniform1iv(this.addr,s),Kt(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Md,s[r])}function _x(a,e,t){const n=this.cache,i=e.length,s=no(t,i);qt(n,s)||(a.uniform1iv(this.addr,s),Kt(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Sd,s[r])}function xx(a,e,t){const n=this.cache,i=e.length,s=no(t,i);qt(n,s)||(a.uniform1iv(this.addr,s),Kt(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||bd,s[r])}function vx(a){switch(a){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return ax;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return xx}}class yx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q_(t.type)}}class bx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vx(t.type)}}class Mx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Hh(a,e){a.seq.push(e),a.map[e.id]=e}function Sx(a,e,t){const n=a.name,i=n.length;for(qo.lastIndex=0;;){const s=qo.exec(n),r=qo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Hh(t,c===void 0?new yx(o,a,e):new bx(o,a,e));break}else{let u=t.map[o];u===void 0&&(u=new Mx(o),Hh(t,u)),t=u}}}class zr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Sx(s,r,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Gh(a,e,t){const n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}const Tx=37297;let wx=0;function Ex(a,e){const t=a.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Wh=new Ze;function Ax(a){at._getMatrix(Wh,at.workingColorSpace,a);const e=`mat3( ${Wh.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(a)){case Gr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Xh(a,e,t){const n=a.getShaderParameter(e,a.COMPILE_STATUS),i=a.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Ex(a.getShaderSource(e),r)}else return i}function Cx(a,e){const t=Ax(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rx(a,e){let t;switch(e){case Lu:t="Linear";break;case ku:t="Reinhard";break;case Du:t="Cineon";break;case nc:t="ACESFilmic";break;case Nu:t="AgX";break;case Uu:t="Neutral";break;case Ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Er=new I;function Px(){at.getLuminanceCoefficients(Er);const a=Er.x.toFixed(4),e=Er.y.toFixed(4),t=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Lx(a){const e=[];for(const t in a){const n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kx(a,e){const t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=a.getActiveAttrib(e,i),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function Ra(a){return a!==""}function qh(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kh(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(a){return a.replace(Dx,Ux)}const Nx=new Map;function Ux(a,e){let t=Je[e];if(t===void 0){const n=Nx.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yl(t)}const Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(a){return a.replace(Fx,Ox)}function Ox(a,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Yh(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Bx(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Pu?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===af?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function zx(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Ks:case js:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vx(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function Hx(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Iu:e="ENVMAP_BLENDING_MULTIPLY";break;case Tf:e="ENVMAP_BLENDING_MIX";break;case wf:e="ENVMAP_BLENDING_ADD";break}return e}function Gx(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Wx(a,e,t,n){const i=a.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Bx(t),c=zx(t),h=Vx(t),u=Hx(t),d=Gx(t),f=Ix(t),g=Lx(s),_=i.createProgram();let p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(p=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Je.tonemapping_pars_fragment:"",t.toneMapping!==zi?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Cx("linearToOutputTexel",t.outputColorSpace),Px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),r=Yl(r),r=qh(r,t),r=Kh(r,t),o=Yl(o),o=qh(o,t),o=Kh(o,t),r=jh(r),o=jh(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=v+p+r,x=v+m+o,T=Gh(i,i.VERTEX_SHADER,y),E=Gh(i,i.FRAGMENT_SHADER,x);i.attachShader(_,T),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(P){if(a.debug.checkShaderErrors){const F=i.getProgramInfoLog(_).trim(),L=i.getShaderInfoLog(T).trim(),N=i.getShaderInfoLog(E).trim();let V=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,_,T,E);else{const z=Xh(i,T,"vertex"),D=Xh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+z+`
`+D)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||N==="")&&(H=!1);H&&(P.diagnostics={runnable:V,programLog:F,vertexShader:{log:L,prefix:p},fragmentShader:{log:N,prefix:m}})}i.deleteShader(T),i.deleteShader(E),R=new zr(i,_),M=kx(i,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,Tx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let Xx=0;class qx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Kx(e),t.set(e,n)),n}}class Kx{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}}function jx(a,e,t,n,i,s,r){const o=new ed,l=new qx,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,b,P,F,L){const N=F.fog,V=L.geometry,H=M.isMeshStandardMaterial?F.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),D=z&&z.mapping===$r?z.image.height:null,Y=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xe=te!==void 0?te.length:0;let Ie=0;V.morphAttributes.position!==void 0&&(Ie=1),V.morphAttributes.normal!==void 0&&(Ie=2),V.morphAttributes.color!==void 0&&(Ie=3);let Be,j,ne,ve;if(Y){const ut=Jn[Y];Be=ut.vertexShader,j=ut.fragmentShader}else Be=M.vertexShader,j=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),ve=l.getFragmentShaderID(M);const re=a.getRenderTarget(),Ee=a.state.buffers.depth.getReversed(),Ae=L.isInstancedMesh===!0,De=L.isBatchedMesh===!0,st=!!M.map,je=!!M.matcap,Ke=!!z,k=!!M.aoMap,kt=!!M.lightMap,Ne=!!M.bumpMap,Ue=!!M.normalMap,me=!!M.displacementMap,qe=!!M.emissiveMap,de=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,G=M.clearcoat>0,$=M.dispersion>0,Q=M.iridescence>0,q=M.sheen>0,Se=M.transmission>0,ce=S&&!!M.anisotropyMap,he=G&&!!M.clearcoatMap,Ye=G&&!!M.clearcoatNormalMap,ie=G&&!!M.clearcoatRoughnessMap,_e=Q&&!!M.iridescenceMap,Ce=Q&&!!M.iridescenceThicknessMap,Le=q&&!!M.sheenColorMap,Me=q&&!!M.sheenRoughnessMap,tt=!!M.specularMap,Oe=!!M.specularColorMap,$e=!!M.specularIntensityMap,U=Se&&!!M.transmissionMap,le=Se&&!!M.thicknessMap,K=!!M.gradientMap,J=!!M.alphaMap,fe=M.alphaTest>0,pe=!!M.alphaHash,Ge=!!M.extensions;let Tt=zi;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Tt=a.toneMapping);const Ht={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:Be,fragmentShader:j,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:De,batchingColor:De&&L._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&L.instanceColor!==null,instancingMorph:Ae&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?a.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:pn,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:je,envMap:Ke,envMapMode:Ke&&z.mapping,envMapCubeUVHeight:D,aoMap:k,lightMap:kt,bumpMap:Ne,normalMap:Ue,displacementMap:d&&me,emissiveMap:qe,normalMapObjectSpace:Ue&&M.normalMapType===Nf,normalMapTangentSpace:Ue&&M.normalMapType===Yu,metalnessMap:de,roughnessMap:C,anisotropy:S,anisotropyMap:ce,clearcoat:G,clearcoatMap:he,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ie,dispersion:$,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:Ce,sheen:q,sheenColorMap:Le,sheenRoughnessMap:Me,specularMap:tt,specularColorMap:Oe,specularIntensityMap:$e,transmission:Se,transmissionMap:U,thicknessMap:le,gradientMap:K,opaque:M.transparent===!1&&M.blending===hs&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:fe,alphaHash:pe,combine:M.combine,mapUv:st&&_(M.map.channel),aoMapUv:k&&_(M.aoMap.channel),lightMapUv:kt&&_(M.lightMap.channel),bumpMapUv:Ne&&_(M.bumpMap.channel),normalMapUv:Ue&&_(M.normalMap.channel),displacementMapUv:me&&_(M.displacementMap.channel),emissiveMapUv:qe&&_(M.emissiveMap.channel),metalnessMapUv:de&&_(M.metalnessMap.channel),roughnessMapUv:C&&_(M.roughnessMap.channel),anisotropyMapUv:ce&&_(M.anisotropyMap.channel),clearcoatMapUv:he&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(M.sheenRoughnessMap.channel),specularMapUv:tt&&_(M.specularMap.channel),specularColorMapUv:Oe&&_(M.specularColorMap.channel),specularIntensityMapUv:$e&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:le&&_(M.thicknessMap.channel),alphaMapUv:J&&_(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ue||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(st||J),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:a.shadowMap.enabled&&P.length>0,shadowMapType:a.shadowMap.type,toneMapping:Tt,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===xt,decodeVideoTextureEmissive:qe&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yt,flipSided:M.side===un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function m(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(a.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const b=g[M.type];let P;if(b){const F=Jn[b];P=Wa.clone(F.uniforms)}else P=M.uniforms;return P}function T(M,b){let P;for(let F=0,L=h.length;F<L;F++){const N=h[F];if(N.cacheKey===b){P=N,++P.usedTimes;break}}return P===void 0&&(P=new Wx(a,b,M,s),h.push(P)),P}function E(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:R}}function Yx(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function $x(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function $h(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Zh(){const a=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(u,d,f,g,_,p){let m=a[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},a[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function o(u,d,f,g,_,p){const m=r(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,g,_,p){const m=r(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||$x),n.length>1&&n.sort(d||$h),i.length>1&&i.sort(d||$h)}function h(){for(let u=e,d=a.length;u<d;u++){const f=a[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Zx(){let a=new WeakMap;function e(n,i){const s=a.get(n);let r;return s===void 0?(r=new Zh,a.set(n,[r])):i>=s.length?(r=new Zh,s.push(r)):r=s[i],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function Jx(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new oe};break;case"SpotLight":t={position:new I,direction:new I,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new I,halfWidth:new I,halfHeight:new I};break}return a[e.id]=t,t}}}function Qx(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let ev=0;function tv(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function nv(a){const e=new Jx,t=Qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,s=new Xe,r=new Xe;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,v=0,y=0,x=0,T=0,E=0,A=0;c.sort(tv);for(let M=0,b=c.length;M<b;M++){const P=c[M],F=P.color,L=P.intensity,N=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*L,u+=F.g*L,d+=F.b*L;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],L);A++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const z=P.shadow,D=t.get(P);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=H,f++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(F).multiplyScalar(L),H.distance=N,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;const z=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,z.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=z.matrix,P.castShadow){const D=t.get(P);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=V,x++}_++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(F).multiplyScalar(L),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=H,p++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const z=P.shadow,D=t.get(P);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,D.shadowCameraNear=z.camera.near,D.shadowCameraFar=z.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=H,g++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(L),H.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[m]=H,m++}}p>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=A,n.version=ev++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const y=c[m];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),r.identity(),s.copy(y.matrixWorld),s.premultiply(p),r.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function Jh(a){const e=new nv(a),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function iv(a){let e=new WeakMap;function t(i,s=0){const r=e.get(i);let o;return r===void 0?(o=new Jh(a),e.set(i,[o])):s>=r.length?(o=new Jh(a),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`;function rv(a,e,t){let n=new mc;const i=new ye,s=new ye,r=new dt,o=new im({depthPacking:Df}),l=new sm,c={},h=t.maxTextureSize,u={[Ei]:un,[un]:Ei,[yt]:yt},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:sv,fragmentShader:av}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ee(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let m=this.type;this.render=function(E,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const M=a.getRenderTarget(),b=a.getActiveCubeFace(),P=a.getActiveMipmapLevel(),F=a.state;F.setBlending(Si),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const L=m!==mi&&this.type===mi,N=m===mi&&this.type!==mi;for(let V=0,H=E.length;V<H;V++){const z=E[V],D=z.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const Y=D.getFrameExtents();if(i.multiply(Y),s.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Y.x),i.x=s.x*Y.x,D.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Y.y),i.y=s.y*Y.y,D.mapSize.y=s.y)),D.map===null||L===!0||N===!0){const xe=this.type!==mi?{minFilter:dn,magFilter:dn}:{};D.map!==null&&D.map.dispose(),D.map=new Xn(i.x,i.y,xe),D.map.texture.name=z.name+".shadowMap",D.camera.updateProjectionMatrix()}a.setRenderTarget(D.map),a.clear();const te=D.getViewportCount();for(let xe=0;xe<te;xe++){const Ie=D.getViewport(xe);r.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),F.viewport(r),D.updateMatrices(z,xe),n=D.getFrustum(),x(A,R,D.camera,z,this.type)}D.isPointLightShadow!==!0&&this.type===mi&&v(D,R),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,a.setRenderTarget(M,b,P)};function v(E,A){const R=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,a.setRenderTarget(E.mapPass),a.clear(),a.renderBufferDirect(A,null,R,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,a.setRenderTarget(E.map),a.clear(),a.renderBufferDirect(A,null,R,f,_,null)}function y(E,A,R,M){let b=null;const P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?l:o,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const F=b.uuid,L=A.uuid;let N=c[F];N===void 0&&(N={},c[F]=N);let V=N[L];V===void 0&&(V=b.clone(),N[L]=V,A.addEventListener("dispose",T)),b=V}if(b.visible=A.visible,b.wireframe=A.wireframe,M===mi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=a.properties.get(b);F.light=R}return b}function x(E,A,R,M,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===mi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const L=e.update(E),N=E.material;if(Array.isArray(N)){const V=L.groups;for(let H=0,z=V.length;H<z;H++){const D=V[H],Y=N[D.materialIndex];if(Y&&Y.visible){const te=y(E,Y,M,b);E.onBeforeShadow(a,E,A,R,L,te,D),a.renderBufferDirect(R,null,L,te,E,D),E.onAfterShadow(a,E,A,R,L,te,D)}}}else if(N.visible){const V=y(E,N,M,b);E.onBeforeShadow(a,E,A,R,L,V,null),a.renderBufferDirect(R,null,L,V,E,null),E.onAfterShadow(a,E,A,R,L,V,null)}}const F=E.children;for(let L=0,N=F.length;L<N;L++)x(F[L],A,R,M,b)}function T(E){E.target.removeEventListener("dispose",T);for(const R in c){const M=c[R],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const ov={[ll]:cl,[hl]:fl,[ul]:pl,[qs]:dl,[cl]:ll,[fl]:hl,[pl]:ul,[dl]:qs};function lv(a,e){function t(){let U=!1;const le=new dt;let K=null;const J=new dt(0,0,0,0);return{setMask:function(fe){K!==fe&&!U&&(a.colorMask(fe,fe,fe,fe),K=fe)},setLocked:function(fe){U=fe},setClear:function(fe,pe,Ge,Tt,Ht){Ht===!0&&(fe*=Tt,pe*=Tt,Ge*=Tt),le.set(fe,pe,Ge,Tt),J.equals(le)===!1&&(a.clearColor(fe,pe,Ge,Tt),J.copy(le))},reset:function(){U=!1,K=null,J.set(-1,0,0,0)}}}function n(){let U=!1,le=!1,K=null,J=null,fe=null;return{setReversed:function(pe){if(le!==pe){const Ge=e.get("EXT_clip_control");le?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const Tt=fe;fe=null,this.setClear(Tt)}le=pe},getReversed:function(){return le},setTest:function(pe){pe?re(a.DEPTH_TEST):Ee(a.DEPTH_TEST)},setMask:function(pe){K!==pe&&!U&&(a.depthMask(pe),K=pe)},setFunc:function(pe){if(le&&(pe=ov[pe]),J!==pe){switch(pe){case ll:a.depthFunc(a.NEVER);break;case cl:a.depthFunc(a.ALWAYS);break;case hl:a.depthFunc(a.LESS);break;case qs:a.depthFunc(a.LEQUAL);break;case ul:a.depthFunc(a.EQUAL);break;case dl:a.depthFunc(a.GEQUAL);break;case fl:a.depthFunc(a.GREATER);break;case pl:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}J=pe}},setLocked:function(pe){U=pe},setClear:function(pe){fe!==pe&&(le&&(pe=1-pe),a.clearDepth(pe),fe=pe)},reset:function(){U=!1,K=null,J=null,fe=null,le=!1}}}function i(){let U=!1,le=null,K=null,J=null,fe=null,pe=null,Ge=null,Tt=null,Ht=null;return{setTest:function(ut){U||(ut?re(a.STENCIL_TEST):Ee(a.STENCIL_TEST))},setMask:function(ut){le!==ut&&!U&&(a.stencilMask(ut),le=ut)},setFunc:function(ut,yn,bn){(K!==ut||J!==yn||fe!==bn)&&(a.stencilFunc(ut,yn,bn),K=ut,J=yn,fe=bn)},setOp:function(ut,yn,bn){(pe!==ut||Ge!==yn||Tt!==bn)&&(a.stencilOp(ut,yn,bn),pe=ut,Ge=yn,Tt=bn)},setLocked:function(ut){U=ut},setClear:function(ut){Ht!==ut&&(a.clearStencil(ut),Ht=ut)},reset:function(){U=!1,le=null,K=null,J=null,fe=null,pe=null,Ge=null,Tt=null,Ht=null}}}const s=new t,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,v=null,y=null,x=null,T=null,E=null,A=new oe(0,0,0),R=0,M=!1,b=null,P=null,F=null,L=null,N=null;const V=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,z=0;const D=a.getParameter(a.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),H=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),H=z>=2);let Y=null,te={};const xe=a.getParameter(a.SCISSOR_BOX),Ie=a.getParameter(a.VIEWPORT),Be=new dt().fromArray(xe),j=new dt().fromArray(Ie);function ne(U,le,K,J){const fe=new Uint8Array(4),pe=a.createTexture();a.bindTexture(U,pe),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ge=0;Ge<K;Ge++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(le,0,a.RGBA,1,1,J,0,a.RGBA,a.UNSIGNED_BYTE,fe):a.texImage2D(le+Ge,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,fe);return pe}const ve={};ve[a.TEXTURE_2D]=ne(a.TEXTURE_2D,a.TEXTURE_2D,1),ve[a.TEXTURE_CUBE_MAP]=ne(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[a.TEXTURE_2D_ARRAY]=ne(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ve[a.TEXTURE_3D]=ne(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),re(a.DEPTH_TEST),r.setFunc(qs),Ne(!1),Ue(Oc),re(a.CULL_FACE),k(Si);function re(U){h[U]!==!0&&(a.enable(U),h[U]=!0)}function Ee(U){h[U]!==!1&&(a.disable(U),h[U]=!1)}function Ae(U,le){return u[U]!==le?(a.bindFramebuffer(U,le),u[U]=le,U===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=le),U===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=le),!0):!1}function De(U,le){let K=f,J=!1;if(U){K=d.get(le),K===void 0&&(K=[],d.set(le,K));const fe=U.textures;if(K.length!==fe.length||K[0]!==a.COLOR_ATTACHMENT0){for(let pe=0,Ge=fe.length;pe<Ge;pe++)K[pe]=a.COLOR_ATTACHMENT0+pe;K.length=fe.length,J=!0}}else K[0]!==a.BACK&&(K[0]=a.BACK,J=!0);J&&a.drawBuffers(K)}function st(U){return g!==U?(a.useProgram(U),g=U,!0):!1}const je={[os]:a.FUNC_ADD,[of]:a.FUNC_SUBTRACT,[lf]:a.FUNC_REVERSE_SUBTRACT};je[cf]=a.MIN,je[hf]=a.MAX;const Ke={[uf]:a.ZERO,[df]:a.ONE,[ff]:a.SRC_COLOR,[rl]:a.SRC_ALPHA,[vf]:a.SRC_ALPHA_SATURATE,[_f]:a.DST_COLOR,[mf]:a.DST_ALPHA,[pf]:a.ONE_MINUS_SRC_COLOR,[ol]:a.ONE_MINUS_SRC_ALPHA,[xf]:a.ONE_MINUS_DST_COLOR,[gf]:a.ONE_MINUS_DST_ALPHA,[yf]:a.CONSTANT_COLOR,[bf]:a.ONE_MINUS_CONSTANT_COLOR,[Mf]:a.CONSTANT_ALPHA,[Sf]:a.ONE_MINUS_CONSTANT_ALPHA};function k(U,le,K,J,fe,pe,Ge,Tt,Ht,ut){if(U===Si){_===!0&&(Ee(a.BLEND),_=!1);return}if(_===!1&&(re(a.BLEND),_=!0),U!==rf){if(U!==p||ut!==M){if((m!==os||x!==os)&&(a.blendEquation(a.FUNC_ADD),m=os,x=os),ut)switch(U){case hs:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Mt:a.blendFunc(a.ONE,a.ONE);break;case Bc:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case zc:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case hs:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Mt:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Bc:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case zc:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,T=null,E=null,A.set(0,0,0),R=0,p=U,M=ut}return}fe=fe||le,pe=pe||K,Ge=Ge||J,(le!==m||fe!==x)&&(a.blendEquationSeparate(je[le],je[fe]),m=le,x=fe),(K!==v||J!==y||pe!==T||Ge!==E)&&(a.blendFuncSeparate(Ke[K],Ke[J],Ke[pe],Ke[Ge]),v=K,y=J,T=pe,E=Ge),(Tt.equals(A)===!1||Ht!==R)&&(a.blendColor(Tt.r,Tt.g,Tt.b,Ht),A.copy(Tt),R=Ht),p=U,M=!1}function kt(U,le){U.side===yt?Ee(a.CULL_FACE):re(a.CULL_FACE);let K=U.side===un;le&&(K=!K),Ne(K),U.blending===hs&&U.transparent===!1?k(Si):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),qe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?re(a.SAMPLE_ALPHA_TO_COVERAGE):Ee(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(U){b!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),b=U)}function Ue(U){U!==nf?(re(a.CULL_FACE),U!==P&&(U===Oc?a.cullFace(a.BACK):U===sf?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Ee(a.CULL_FACE),P=U}function me(U){U!==F&&(H&&a.lineWidth(U),F=U)}function qe(U,le,K){U?(re(a.POLYGON_OFFSET_FILL),(L!==le||N!==K)&&(a.polygonOffset(le,K),L=le,N=K)):Ee(a.POLYGON_OFFSET_FILL)}function de(U){U?re(a.SCISSOR_TEST):Ee(a.SCISSOR_TEST)}function C(U){U===void 0&&(U=a.TEXTURE0+V-1),Y!==U&&(a.activeTexture(U),Y=U)}function S(U,le,K){K===void 0&&(Y===null?K=a.TEXTURE0+V-1:K=Y);let J=te[K];J===void 0&&(J={type:void 0,texture:void 0},te[K]=J),(J.type!==U||J.texture!==le)&&(Y!==K&&(a.activeTexture(K),Y=K),a.bindTexture(U,le||ve[U]),J.type=U,J.texture=le)}function G(){const U=te[Y];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{a.compressedTexImage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{a.compressedTexImage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{a.texSubImage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{a.texSubImage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ye(){try{a.texStorage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{a.texStorage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{a.texImage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{a.texImage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(U){Be.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),Be.copy(U))}function Me(U){j.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function tt(U,le){let K=c.get(le);K===void 0&&(K=new WeakMap,c.set(le,K));let J=K.get(U);J===void 0&&(J=a.getUniformBlockIndex(le,U.name),K.set(U,J))}function Oe(U,le){const J=c.get(le).get(U);l.get(le)!==J&&(a.uniformBlockBinding(le,J,U.__bindingPointIndex),l.set(le,J))}function $e(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},Y=null,te={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,v=null,y=null,x=null,T=null,E=null,A=new oe(0,0,0),R=0,M=!1,b=null,P=null,F=null,L=null,N=null,Be.set(0,0,a.canvas.width,a.canvas.height),j.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:re,disable:Ee,bindFramebuffer:Ae,drawBuffers:De,useProgram:st,setBlending:k,setMaterial:kt,setFlipSided:Ne,setCullFace:Ue,setLineWidth:me,setPolygonOffset:qe,setScissorTest:de,activeTexture:C,bindTexture:S,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:_e,texImage3D:Ce,updateUBOMapping:tt,uniformBlockBinding:Oe,texStorage2D:Ye,texStorage3D:ie,texSubImage2D:q,texSubImage3D:Se,compressedTexSubImage2D:ce,compressedTexSubImage3D:he,scissor:Le,viewport:Me,reset:$e}}function cv(a,e,t,n,i,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Ga("canvas")}function _(C,S,G){let $=1;const Q=de(C);if((Q.width>G||Q.height>G)&&($=G/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor($*Q.width),Se=Math.floor($*Q.height);u===void 0&&(u=g(q,Se));const ce=S?g(q,Se):u;return ce.width=q,ce.height=Se,ce.getContext("2d").drawImage(C,0,0,q,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Se+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function p(C){return C.generateMipmaps}function m(C){a.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?a.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function y(C,S,G,$,Q=!1){if(C!==null){if(a[C]!==void 0)return a[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=S;if(S===a.RED&&(G===a.FLOAT&&(q=a.R32F),G===a.HALF_FLOAT&&(q=a.R16F),G===a.UNSIGNED_BYTE&&(q=a.R8)),S===a.RED_INTEGER&&(G===a.UNSIGNED_BYTE&&(q=a.R8UI),G===a.UNSIGNED_SHORT&&(q=a.R16UI),G===a.UNSIGNED_INT&&(q=a.R32UI),G===a.BYTE&&(q=a.R8I),G===a.SHORT&&(q=a.R16I),G===a.INT&&(q=a.R32I)),S===a.RG&&(G===a.FLOAT&&(q=a.RG32F),G===a.HALF_FLOAT&&(q=a.RG16F),G===a.UNSIGNED_BYTE&&(q=a.RG8)),S===a.RG_INTEGER&&(G===a.UNSIGNED_BYTE&&(q=a.RG8UI),G===a.UNSIGNED_SHORT&&(q=a.RG16UI),G===a.UNSIGNED_INT&&(q=a.RG32UI),G===a.BYTE&&(q=a.RG8I),G===a.SHORT&&(q=a.RG16I),G===a.INT&&(q=a.RG32I)),S===a.RGB_INTEGER&&(G===a.UNSIGNED_BYTE&&(q=a.RGB8UI),G===a.UNSIGNED_SHORT&&(q=a.RGB16UI),G===a.UNSIGNED_INT&&(q=a.RGB32UI),G===a.BYTE&&(q=a.RGB8I),G===a.SHORT&&(q=a.RGB16I),G===a.INT&&(q=a.RGB32I)),S===a.RGBA_INTEGER&&(G===a.UNSIGNED_BYTE&&(q=a.RGBA8UI),G===a.UNSIGNED_SHORT&&(q=a.RGBA16UI),G===a.UNSIGNED_INT&&(q=a.RGBA32UI),G===a.BYTE&&(q=a.RGBA8I),G===a.SHORT&&(q=a.RGBA16I),G===a.INT&&(q=a.RGBA32I)),S===a.RGB&&G===a.UNSIGNED_INT_5_9_9_9_REV&&(q=a.RGB9_E5),S===a.RGBA){const Se=Q?Gr:at.getTransfer($);G===a.FLOAT&&(q=a.RGBA32F),G===a.HALF_FLOAT&&(q=a.RGBA16F),G===a.UNSIGNED_BYTE&&(q=Se===xt?a.SRGB8_ALPHA8:a.RGBA8),G===a.UNSIGNED_SHORT_4_4_4_4&&(q=a.RGBA4),G===a.UNSIGNED_SHORT_5_5_5_1&&(q=a.RGB5_A1)}return(q===a.R16F||q===a.R32F||q===a.RG16F||q===a.RG32F||q===a.RGBA16F||q===a.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(C,S){let G;return C?S===null||S===ds||S===Ys?G=a.DEPTH24_STENCIL8:S===Gn?G=a.DEPTH32F_STENCIL8:S===za&&(G=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ds||S===Ys?G=a.DEPTH_COMPONENT24:S===Gn?G=a.DEPTH_COMPONENT32F:S===za&&(G=a.DEPTH_COMPONENT16),G}function T(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==dn&&C.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){const S=C.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function A(C){const S=C.target;S.removeEventListener("dispose",A),b(S)}function R(C){const S=n.get(C);if(S.__webglInit===void 0)return;const G=C.source,$=d.get(G);if($){const Q=$[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(C),Object.keys($).length===0&&d.delete(G)}n.remove(C)}function M(C){const S=n.get(C);a.deleteTexture(S.__webglTexture);const G=C.source,$=d.get(G);delete $[S.__cacheKey],r.memory.textures--}function b(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let Q=0;Q<S.__webglFramebuffer[$].length;Q++)a.deleteFramebuffer(S.__webglFramebuffer[$][Q]);else a.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)a.deleteFramebuffer(S.__webglFramebuffer[$]);else a.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&a.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&a.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&a.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=C.textures;for(let $=0,Q=G.length;$<Q;$++){const q=n.get(G[$]);q.__webglTexture&&(a.deleteTexture(q.__webglTexture),r.memory.textures--),n.remove(G[$])}n.remove(C)}let P=0;function F(){P=0}function L(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function N(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function V(C,S){const G=n.get(C);if(C.isVideoTexture&&me(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,C,S);return}}t.bindTexture(a.TEXTURE_2D,G.__webglTexture,a.TEXTURE0+S)}function H(C,S){const G=n.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,S);return}t.bindTexture(a.TEXTURE_2D_ARRAY,G.__webglTexture,a.TEXTURE0+S)}function z(C,S){const G=n.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,S);return}t.bindTexture(a.TEXTURE_3D,G.__webglTexture,a.TEXTURE0+S)}function D(C,S){const G=n.get(C);if(C.version>0&&G.__version!==C.version){ne(G,C,S);return}t.bindTexture(a.TEXTURE_CUBE_MAP,G.__webglTexture,a.TEXTURE0+S)}const Y={[Kn]:a.REPEAT,[Oi]:a.CLAMP_TO_EDGE,[Vr]:a.MIRRORED_REPEAT},te={[dn]:a.NEAREST,[Ou]:a.NEAREST_MIPMAP_NEAREST,[Ca]:a.NEAREST_MIPMAP_LINEAR,[wn]:a.LINEAR,[Dr]:a.LINEAR_MIPMAP_NEAREST,[yi]:a.LINEAR_MIPMAP_LINEAR},xe={[Uf]:a.NEVER,[Hf]:a.ALWAYS,[Ff]:a.LESS,[$u]:a.LEQUAL,[Of]:a.EQUAL,[Vf]:a.GEQUAL,[Bf]:a.GREATER,[zf]:a.NOTEQUAL};function Ie(C,S){if(S.type===Gn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===wn||S.magFilter===Dr||S.magFilter===Ca||S.magFilter===yi||S.minFilter===wn||S.minFilter===Dr||S.minFilter===Ca||S.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(C,a.TEXTURE_WRAP_S,Y[S.wrapS]),a.texParameteri(C,a.TEXTURE_WRAP_T,Y[S.wrapT]),(C===a.TEXTURE_3D||C===a.TEXTURE_2D_ARRAY)&&a.texParameteri(C,a.TEXTURE_WRAP_R,Y[S.wrapR]),a.texParameteri(C,a.TEXTURE_MAG_FILTER,te[S.magFilter]),a.texParameteri(C,a.TEXTURE_MIN_FILTER,te[S.minFilter]),S.compareFunction&&(a.texParameteri(C,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(C,a.TEXTURE_COMPARE_FUNC,xe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dn||S.minFilter!==Ca&&S.minFilter!==yi||S.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");a.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Be(C,S){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));const $=S.source;let Q=d.get($);Q===void 0&&(Q={},d.set($,Q));const q=N(S);if(q!==C.__cacheKey){Q[q]===void 0&&(Q[q]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,G=!0),Q[q].usedTimes++;const Se=Q[C.__cacheKey];Se!==void 0&&(Q[C.__cacheKey].usedTimes--,Se.usedTimes===0&&M(S)),C.__cacheKey=q,C.__webglTexture=Q[q].texture}return G}function j(C,S,G){let $=a.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=a.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=a.TEXTURE_3D);const Q=Be(C,S),q=S.source;t.bindTexture($,C.__webglTexture,a.TEXTURE0+G);const Se=n.get(q);if(q.version!==Se.__version||Q===!0){t.activeTexture(a.TEXTURE0+G);const ce=at.getPrimaries(at.workingColorSpace),he=S.colorSpace===Fi?null:at.getPrimaries(S.colorSpace),Ye=S.colorSpace===Fi||ce===he?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ie=_(S.image,!1,i.maxTextureSize);ie=qe(S,ie);const _e=s.convert(S.format,S.colorSpace),Ce=s.convert(S.type);let Le=y(S.internalFormat,_e,Ce,S.colorSpace,S.isVideoTexture);Ie($,S);let Me;const tt=S.mipmaps,Oe=S.isVideoTexture!==!0,$e=Se.__version===void 0||Q===!0,U=q.dataReady,le=T(S,ie);if(S.isDepthTexture)Le=x(S.format===$s,S.type),$e&&(Oe?t.texStorage2D(a.TEXTURE_2D,1,Le,ie.width,ie.height):t.texImage2D(a.TEXTURE_2D,0,Le,ie.width,ie.height,0,_e,Ce,null));else if(S.isDataTexture)if(tt.length>0){Oe&&$e&&t.texStorage2D(a.TEXTURE_2D,le,Le,tt[0].width,tt[0].height);for(let K=0,J=tt.length;K<J;K++)Me=tt[K],Oe?U&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,Me.width,Me.height,_e,Ce,Me.data):t.texImage2D(a.TEXTURE_2D,K,Le,Me.width,Me.height,0,_e,Ce,Me.data);S.generateMipmaps=!1}else Oe?($e&&t.texStorage2D(a.TEXTURE_2D,le,Le,ie.width,ie.height),U&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ie.width,ie.height,_e,Ce,ie.data)):t.texImage2D(a.TEXTURE_2D,0,Le,ie.width,ie.height,0,_e,Ce,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Oe&&$e&&t.texStorage3D(a.TEXTURE_2D_ARRAY,le,Le,tt[0].width,tt[0].height,ie.depth);for(let K=0,J=tt.length;K<J;K++)if(Me=tt[K],S.format!==Ln)if(_e!==null)if(Oe){if(U)if(S.layerUpdates.size>0){const fe=Ch(Me.width,Me.height,S.format,S.type);for(const pe of S.layerUpdates){const Ge=Me.data.subarray(pe*fe/Me.data.BYTES_PER_ELEMENT,(pe+1)*fe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,pe,Me.width,Me.height,1,_e,Ge)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,0,Me.width,Me.height,ie.depth,_e,Me.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,K,Le,Me.width,Me.height,ie.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?U&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,0,Me.width,Me.height,ie.depth,_e,Ce,Me.data):t.texImage3D(a.TEXTURE_2D_ARRAY,K,Le,Me.width,Me.height,ie.depth,0,_e,Ce,Me.data)}else{Oe&&$e&&t.texStorage2D(a.TEXTURE_2D,le,Le,tt[0].width,tt[0].height);for(let K=0,J=tt.length;K<J;K++)Me=tt[K],S.format!==Ln?_e!==null?Oe?U&&t.compressedTexSubImage2D(a.TEXTURE_2D,K,0,0,Me.width,Me.height,_e,Me.data):t.compressedTexImage2D(a.TEXTURE_2D,K,Le,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?U&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,Me.width,Me.height,_e,Ce,Me.data):t.texImage2D(a.TEXTURE_2D,K,Le,Me.width,Me.height,0,_e,Ce,Me.data)}else if(S.isDataArrayTexture)if(Oe){if($e&&t.texStorage3D(a.TEXTURE_2D_ARRAY,le,Le,ie.width,ie.height,ie.depth),U)if(S.layerUpdates.size>0){const K=Ch(ie.width,ie.height,S.format,S.type);for(const J of S.layerUpdates){const fe=ie.data.subarray(J*K/ie.data.BYTES_PER_ELEMENT,(J+1)*K/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,_e,Ce,fe)}S.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,_e,Ce,ie.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Le,ie.width,ie.height,ie.depth,0,_e,Ce,ie.data);else if(S.isData3DTexture)Oe?($e&&t.texStorage3D(a.TEXTURE_3D,le,Le,ie.width,ie.height,ie.depth),U&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,_e,Ce,ie.data)):t.texImage3D(a.TEXTURE_3D,0,Le,ie.width,ie.height,ie.depth,0,_e,Ce,ie.data);else if(S.isFramebufferTexture){if($e)if(Oe)t.texStorage2D(a.TEXTURE_2D,le,Le,ie.width,ie.height);else{let K=ie.width,J=ie.height;for(let fe=0;fe<le;fe++)t.texImage2D(a.TEXTURE_2D,fe,Le,K,J,0,_e,Ce,null),K>>=1,J>>=1}}else if(tt.length>0){if(Oe&&$e){const K=de(tt[0]);t.texStorage2D(a.TEXTURE_2D,le,Le,K.width,K.height)}for(let K=0,J=tt.length;K<J;K++)Me=tt[K],Oe?U&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,_e,Ce,Me):t.texImage2D(a.TEXTURE_2D,K,Le,_e,Ce,Me);S.generateMipmaps=!1}else if(Oe){if($e){const K=de(ie);t.texStorage2D(a.TEXTURE_2D,le,Le,K.width,K.height)}U&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,_e,Ce,ie)}else t.texImage2D(a.TEXTURE_2D,0,Le,_e,Ce,ie);p(S)&&m($),Se.__version=q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ne(C,S,G){if(S.image.length!==6)return;const $=Be(C,S),Q=S.source;t.bindTexture(a.TEXTURE_CUBE_MAP,C.__webglTexture,a.TEXTURE0+G);const q=n.get(Q);if(Q.version!==q.__version||$===!0){t.activeTexture(a.TEXTURE0+G);const Se=at.getPrimaries(at.workingColorSpace),ce=S.colorSpace===Fi?null:at.getPrimaries(S.colorSpace),he=S.colorSpace===Fi||Se===ce?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Ye=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let J=0;J<6;J++)!Ye&&!ie?_e[J]=_(S.image[J],!0,i.maxCubemapSize):_e[J]=ie?S.image[J].image:S.image[J],_e[J]=qe(S,_e[J]);const Ce=_e[0],Le=s.convert(S.format,S.colorSpace),Me=s.convert(S.type),tt=y(S.internalFormat,Le,Me,S.colorSpace),Oe=S.isVideoTexture!==!0,$e=q.__version===void 0||$===!0,U=Q.dataReady;let le=T(S,Ce);Ie(a.TEXTURE_CUBE_MAP,S);let K;if(Ye){Oe&&$e&&t.texStorage2D(a.TEXTURE_CUBE_MAP,le,tt,Ce.width,Ce.height);for(let J=0;J<6;J++){K=_e[J].mipmaps;for(let fe=0;fe<K.length;fe++){const pe=K[fe];S.format!==Ln?Le!==null?Oe?U&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,pe.width,pe.height,Le,pe.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,tt,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,pe.width,pe.height,Le,Me,pe.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,tt,pe.width,pe.height,0,Le,Me,pe.data)}}}else{if(K=S.mipmaps,Oe&&$e){K.length>0&&le++;const J=de(_e[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,le,tt,J.width,J.height)}for(let J=0;J<6;J++)if(ie){Oe?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_e[J].width,_e[J].height,Le,Me,_e[J].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,tt,_e[J].width,_e[J].height,0,Le,Me,_e[J].data);for(let fe=0;fe<K.length;fe++){const Ge=K[fe].image[J].image;Oe?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,Ge.width,Ge.height,Le,Me,Ge.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,tt,Ge.width,Ge.height,0,Le,Me,Ge.data)}}else{Oe?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Le,Me,_e[J]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,tt,Le,Me,_e[J]);for(let fe=0;fe<K.length;fe++){const pe=K[fe];Oe?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,Le,Me,pe.image[J]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,tt,Le,Me,pe.image[J])}}}p(S)&&m(a.TEXTURE_CUBE_MAP),q.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ve(C,S,G,$,Q,q){const Se=s.convert(G.format,G.colorSpace),ce=s.convert(G.type),he=y(G.internalFormat,Se,ce,G.colorSpace),Ye=n.get(S),ie=n.get(G);if(ie.__renderTarget=S,!Ye.__hasExternalTextures){const _e=Math.max(1,S.width>>q),Ce=Math.max(1,S.height>>q);Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,he,_e,Ce,S.depth,0,Se,ce,null):t.texImage2D(Q,q,he,_e,Ce,0,Se,ce,null)}t.bindFramebuffer(a.FRAMEBUFFER,C),Ue(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,$,Q,ie.__webglTexture,0,Ne(S)):(Q===a.TEXTURE_2D||Q>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,$,Q,ie.__webglTexture,q),t.bindFramebuffer(a.FRAMEBUFFER,null)}function re(C,S,G){if(a.bindRenderbuffer(a.RENDERBUFFER,C),S.depthBuffer){const $=S.depthTexture,Q=$&&$.isDepthTexture?$.type:null,q=x(S.stencilBuffer,Q),Se=S.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ce=Ne(S);Ue(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ce,q,S.width,S.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,ce,q,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,q,S.width,S.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Se,a.RENDERBUFFER,C)}else{const $=S.textures;for(let Q=0;Q<$.length;Q++){const q=$[Q],Se=s.convert(q.format,q.colorSpace),ce=s.convert(q.type),he=y(q.internalFormat,Se,ce,q.colorSpace),Ye=Ne(S);G&&Ue(S)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ye,he,S.width,S.height):Ue(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ye,he,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,he,S.width,S.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ee(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const Q=$.__webglTexture,q=Ne(S);if(S.depthTexture.format===Hs)Ue(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0,q):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0);else if(S.depthTexture.format===$s)Ue(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0,q):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ae(C){const S=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=$}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ee(S.__webglFramebuffer,C)}else if(G){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=a.createRenderbuffer(),re(S.__webglDepthbuffer[$],C,!1);else{const Q=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[$];a.bindRenderbuffer(a.RENDERBUFFER,q),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,q)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=a.createRenderbuffer(),re(S.__webglDepthbuffer,C,!1);else{const $=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Q),a.framebufferRenderbuffer(a.FRAMEBUFFER,$,a.RENDERBUFFER,Q)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function De(C,S,G){const $=n.get(C);S!==void 0&&ve($.__webglFramebuffer,C,C.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),G!==void 0&&Ae(C)}function st(C){const S=C.texture,G=n.get(C),$=n.get(S);C.addEventListener("dispose",A);const Q=C.textures,q=C.isWebGLCubeRenderTarget===!0,Se=Q.length>1;if(Se||($.__webglTexture===void 0&&($.__webglTexture=a.createTexture()),$.__version=S.version,r.memory.textures++),q){G.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ce]=[];for(let he=0;he<S.mipmaps.length;he++)G.__webglFramebuffer[ce][he]=a.createFramebuffer()}else G.__webglFramebuffer[ce]=a.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)G.__webglFramebuffer[ce]=a.createFramebuffer()}else G.__webglFramebuffer=a.createFramebuffer();if(Se)for(let ce=0,he=Q.length;ce<he;ce++){const Ye=n.get(Q[ce]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=a.createTexture(),r.memory.textures++)}if(C.samples>0&&Ue(C)===!1){G.__webglMultisampledFramebuffer=a.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const he=Q[ce];G.__webglColorRenderbuffer[ce]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,G.__webglColorRenderbuffer[ce]);const Ye=s.convert(he.format,he.colorSpace),ie=s.convert(he.type),_e=y(he.internalFormat,Ye,ie,he.colorSpace,C.isXRRenderTarget===!0),Ce=Ne(C);a.renderbufferStorageMultisample(a.RENDERBUFFER,Ce,_e,C.width,C.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.RENDERBUFFER,G.__webglColorRenderbuffer[ce])}a.bindRenderbuffer(a.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=a.createRenderbuffer(),re(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(q){t.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture),Ie(a.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let he=0;he<S.mipmaps.length;he++)ve(G.__webglFramebuffer[ce][he],C,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else ve(G.__webglFramebuffer[ce],C,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(S)&&m(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ce=0,he=Q.length;ce<he;ce++){const Ye=Q[ce],ie=n.get(Ye);t.bindTexture(a.TEXTURE_2D,ie.__webglTexture),Ie(a.TEXTURE_2D,Ye),ve(G.__webglFramebuffer,C,Ye,a.COLOR_ATTACHMENT0+ce,a.TEXTURE_2D,0),p(Ye)&&m(a.TEXTURE_2D)}t.unbindTexture()}else{let ce=a.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(ce,$.__webglTexture),Ie(ce,S),S.mipmaps&&S.mipmaps.length>0)for(let he=0;he<S.mipmaps.length;he++)ve(G.__webglFramebuffer[he],C,S,a.COLOR_ATTACHMENT0,ce,he);else ve(G.__webglFramebuffer,C,S,a.COLOR_ATTACHMENT0,ce,0);p(S)&&m(ce),t.unbindTexture()}C.depthBuffer&&Ae(C)}function je(C){const S=C.textures;for(let G=0,$=S.length;G<$;G++){const Q=S[G];if(p(Q)){const q=v(C),Se=n.get(Q).__webglTexture;t.bindTexture(q,Se),m(q),t.unbindTexture()}}}const Ke=[],k=[];function kt(C){if(C.samples>0){if(Ue(C)===!1){const S=C.textures,G=C.width,$=C.height;let Q=a.COLOR_BUFFER_BIT;const q=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Se=n.get(C),ce=S.length>1;if(ce)for(let he=0;he<S.length;he++)t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+he,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+he,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let he=0;he<S.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=a.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=a.STENCIL_BUFFER_BIT)),ce){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Se.__webglColorRenderbuffer[he]);const Ye=n.get(S[he]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Ye,0)}a.blitFramebuffer(0,0,G,$,0,0,G,$,Q,a.NEAREST),l===!0&&(Ke.length=0,k.length=0,Ke.push(a.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ke.push(q),k.push(q),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,k)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ce)for(let he=0;he<S.length;he++){t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+he,a.RENDERBUFFER,Se.__webglColorRenderbuffer[he]);const Ye=n.get(S[he]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+he,a.TEXTURE_2D,Ye,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[S])}}}function Ne(C){return Math.min(i.maxSamples,C.samples)}function Ue(C){const S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function me(C){const S=r.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function qe(C,S){const G=C.colorSpace,$=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==pn&&G!==Fi&&(at.getTransfer(G)===xt?($!==Ln||Q!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function de(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=z,this.setTextureCube=D,this.rebindTextures=De,this.setupRenderTarget=st,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ue}function hv(a,e){function t(n,i=Fi){let s;const r=at.getTransfer(i);if(n===Ai)return a.UNSIGNED_BYTE;if(n===sc)return a.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return a.BYTE;if(n===zu)return a.SHORT;if(n===za)return a.UNSIGNED_SHORT;if(n===ic)return a.INT;if(n===ds)return a.UNSIGNED_INT;if(n===Gn)return a.FLOAT;if(n===Ti)return a.HALF_FLOAT;if(n===Hu)return a.ALPHA;if(n===Gu)return a.RGB;if(n===Ln)return a.RGBA;if(n===Wu)return a.LUMINANCE;if(n===Xu)return a.LUMINANCE_ALPHA;if(n===Hs)return a.DEPTH_COMPONENT;if(n===$s)return a.DEPTH_STENCIL;if(n===rc)return a.RED;if(n===oc)return a.RED_INTEGER;if(n===qu)return a.RG;if(n===lc)return a.RG_INTEGER;if(n===cc)return a.RGBA_INTEGER;if(n===Nr||n===Ur||n===Fr||n===Or)if(r===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Nr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Nr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===xl||n===vl||n===yl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Ml||n===Sl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bl||n===Ml)return r===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===wl||n===El||n===Al||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===kl||n===Dl||n===Nl||n===Ul||n===Fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Tl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===Ol||n===Bl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Br)return r===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===zl||n===Vl||n===Hl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Br)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}const uv={type:"move"};class Ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`;class pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Wt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new sn({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mv extends gs{constructor(e,t){super();const n=this;let i=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new pv,p=t.getContextAttributes();let m=null,v=null;const y=[],x=[],T=new ye;let E=null;const A=new hn;A.viewport=new dt;const R=new hn;R.viewport=new dt;const M=[A,R],b=new Sm;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=y[j];return ne===void 0&&(ne=new Ko,y[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=y[j];return ne===void 0&&(ne=new Ko,y[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=y[j];return ne===void 0&&(ne=new Ko,y[j]=ne),ne.getHandSpace()};function L(j){const ne=x.indexOf(j.inputSource);if(ne===-1)return;const ve=y[ne];ve!==void 0&&(ve.update(j.inputSource,j.frame,c||r),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",V);for(let j=0;j<y.length;j++){const ne=x[j];ne!==null&&(x[j]=null,y[j].disconnect(ne))}P=null,F=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,v=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",N),i.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ve=null,re=null,Ee=null;p.depth&&(Ee=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=p.stencil?$s:Hs,re=p.stencil?Ys:ds);const Ae={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ae),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Xn(d.textureWidth,d.textureHeight,{format:Ln,type:Ai,depthTexture:new ud(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Xn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(j){for(let ne=0;ne<j.removed.length;ne++){const ve=j.removed[ne],re=x.indexOf(ve);re>=0&&(x[re]=null,y[re].disconnect(ve))}for(let ne=0;ne<j.added.length;ne++){const ve=j.added[ne];let re=x.indexOf(ve);if(re===-1){for(let Ae=0;Ae<y.length;Ae++)if(Ae>=x.length){x.push(ve),re=Ae;break}else if(x[Ae]===null){x[Ae]=ve,re=Ae;break}if(re===-1)break}const Ee=y[re];Ee&&Ee.connect(ve)}}const H=new I,z=new I;function D(j,ne,ve){H.setFromMatrixPosition(ne.matrixWorld),z.setFromMatrixPosition(ve.matrixWorld);const re=H.distanceTo(z),Ee=ne.projectionMatrix.elements,Ae=ve.projectionMatrix.elements,De=Ee[14]/(Ee[10]-1),st=Ee[14]/(Ee[10]+1),je=(Ee[9]+1)/Ee[5],Ke=(Ee[9]-1)/Ee[5],k=(Ee[8]-1)/Ee[0],kt=(Ae[8]+1)/Ae[0],Ne=De*k,Ue=De*kt,me=re/(-k+kt),qe=me*-k;if(ne.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(qe),j.translateZ(me),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ee[10]===-1)j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const de=De+me,C=st+me,S=Ne-qe,G=Ue+(re-qe),$=je*st/C*de,Q=Ke*st/C*de;j.projectionMatrix.makePerspective(S,G,$,Q,de,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Y(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ne=j.near,ve=j.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),b.near=R.near=A.near=ne,b.far=R.far=A.far=ve,(P!==b.near||F!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,F=b.far),A.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,b.layers.mask=A.layers.mask|R.layers.mask;const re=j.parent,Ee=b.cameras;Y(b,re);for(let Ae=0;Ae<Ee.length;Ae++)Y(Ee[Ae],re);Ee.length===2?D(b,A,R):b.projectionMatrix.copy(A.projectionMatrix),te(j,b,re)};function te(j,ne,ve){ve===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Zs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let xe=null;function Ie(j,ne){if(h=ne.getViewerPose(c||r),g=ne,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let re=!1;ve.length!==b.cameras.length&&(b.cameras.length=0,re=!0);for(let Ae=0;Ae<ve.length;Ae++){const De=ve[Ae];let st=null;if(f!==null)st=f.getViewport(De);else{const Ke=u.getViewSubImage(d,De);st=Ke.viewport,Ae===0&&(e.setRenderTargetTextures(v,Ke.colorTexture,d.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(v))}let je=M[Ae];je===void 0&&(je=new hn,je.layers.enable(Ae),je.viewport=new dt,M[Ae]=je),je.matrix.fromArray(De.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(De.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(st.x,st.y,st.width,st.height),Ae===0&&(b.matrix.copy(je.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),re===!0&&b.cameras.push(je)}const Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){const Ae=u.getDepthInformation(ve[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,i.renderState)}}for(let ve=0;ve<y.length;ve++){const re=x[ve],Ee=y[ve];re!==null&&Ee!==void 0&&Ee.update(re,ne,c||r)}xe&&xe(j,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Be=new vd;Be.setAnimationLoop(Ie),this.setAnimationLoop=function(j){xe=j},this.dispose=function(){}}}const ts=new ni,gv=new Xe;function _v(a,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,sd(a)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,x=v.envMapRotation;y&&(p.envMap.value=y,ts.copy(x),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),p.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(ts)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xv(a,e,t,n){let i={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(g(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",p));const T=y.program;n.updateUBOMapping(v,T);const E=e.render.frame;s[v.id]!==E&&(d(v),s[v.id]=E)}function h(v){const y=u();v.__bindingPointIndex=y;const x=a.createBuffer(),T=v.__size,E=v.usage;return a.bindBuffer(a.UNIFORM_BUFFER,x),a.bufferData(a.UNIFORM_BUFFER,T,E),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=i[v.id],x=v.uniforms,T=v.__cache;a.bindBuffer(a.UNIFORM_BUFFER,y);for(let E=0,A=x.length;E<A;E++){const R=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,b=R.length;M<b;M++){const P=R[M];if(f(P,E,M,T)===!0){const F=P.__offset,L=Array.isArray(P.value)?P.value:[P.value];let N=0;for(let V=0;V<L.length;V++){const H=L[V],z=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,a.bufferSubData(a.UNIFORM_BUFFER,F+N,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,F,P.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(v,y,x,T){const E=v.value,A=y+"_"+x;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{const R=T[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(v){const y=v.uniforms;let x=0;const T=16;for(let A=0,R=y.length;A<R;A++){const M=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,P=M.length;b<P;b++){const F=M[b],L=Array.isArray(F.value)?F.value:[F.value];for(let N=0,V=L.length;N<V;N++){const H=L[N],z=_(H),D=x%T,Y=D%z.boundary,te=D+Y;x+=Y,te!==0&&T-te<z.storage&&(x+=T-te),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=z.storage}}}const E=x%T;return E>0&&(x+=T-E),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){const y=v.target;y.removeEventListener("dispose",p);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),a.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(const v in i)a.deleteBuffer(i[v]);r=[],i={},s={}}return{bind:l,update:c,dispose:m}}class vv{constructor(e={}){const{canvas:t=ap(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=zi,this.toneMappingExposure=1;const x=this;let T=!1,E=0,A=0,R=null,M=-1,b=null;const P=new dt,F=new dt;let L=null;const N=new oe(0);let V=0,H=t.width,z=t.height,D=1,Y=null,te=null;const xe=new dt(0,0,H,z),Ie=new dt(0,0,H,z);let Be=!1;const j=new mc;let ne=!1,ve=!1;this.transmissionResolutionScale=1;const re=new Xe,Ee=new Xe,Ae=new I,De=new dt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function Ke(){return R===null?D:1}let k=n;function kt(w,O){return t.getContext(w,O)}try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tc}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",pe,!1),k===null){const O="webgl2";if(k=kt(O,w),k===null)throw kt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ne,Ue,me,qe,de,C,S,G,$,Q,q,Se,ce,he,Ye,ie,_e,Ce,Le,Me,tt,Oe,$e,U;function le(){Ne=new C_(k),Ne.init(),Oe=new hv(k,Ne),Ue=new M_(k,Ne,e,Oe),me=new lv(k,Ne),Ue.reverseDepthBuffer&&d&&me.buffers.depth.setReversed(!0),qe=new I_(k),de=new Yx,C=new cv(k,Ne,me,de,Ue,Oe,qe),S=new T_(x),G=new A_(x),$=new Om(k),$e=new y_(k,$),Q=new R_(k,$,qe,$e),q=new k_(k,Q,$,qe),Le=new L_(k,Ue,C),ie=new S_(de),Se=new jx(x,S,G,Ne,Ue,$e,ie),ce=new _v(x,de),he=new Zx,Ye=new iv(Ne),Ce=new v_(x,S,G,me,q,f,l),_e=new rv(x,q,Ue),U=new xv(k,qe,Ue,me),Me=new b_(k,Ne,qe),tt=new P_(k,Ne,qe),qe.programs=Se.programs,x.capabilities=Ue,x.extensions=Ne,x.properties=de,x.renderLists=he,x.shadowMap=_e,x.state=me,x.info=qe}le();const K=new mv(x,k);this.xr=K,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=Ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(H,z,!1))},this.getSize=function(w){return w.set(H,z)},this.setSize=function(w,O,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,z=O,t.width=Math.floor(w*D),t.height=Math.floor(O*D),W===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(H*D,z*D).floor()},this.setDrawingBufferSize=function(w,O,W){H=w,z=O,D=W,t.width=Math.floor(w*W),t.height=Math.floor(O*W),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(xe)},this.setViewport=function(w,O,W,X){w.isVector4?xe.set(w.x,w.y,w.z,w.w):xe.set(w,O,W,X),me.viewport(P.copy(xe).multiplyScalar(D).round())},this.getScissor=function(w){return w.copy(Ie)},this.setScissor=function(w,O,W,X){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,O,W,X),me.scissor(F.copy(Ie).multiplyScalar(D).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(w){me.setScissorTest(Be=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){te=w},this.getClearColor=function(w){return w.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(w=!0,O=!0,W=!0){let X=0;if(w){let B=!1;if(R!==null){const se=R.texture.format;B=se===cc||se===lc||se===oc}if(B){const se=R.texture.type,ge=se===Ai||se===ds||se===za||se===Ys||se===sc||se===ac,Te=Ce.getClearColor(),we=Ce.getClearAlpha(),ze=Te.r,We=Te.g,Pe=Te.b;ge?(g[0]=ze,g[1]=We,g[2]=Pe,g[3]=we,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=ze,_[1]=We,_[2]=Pe,_[3]=we,k.clearBufferiv(k.COLOR,0,_))}else X|=k.COLOR_BUFFER_BIT}O&&(X|=k.DEPTH_BUFFER_BIT),W&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ce.dispose(),he.dispose(),Ye.dispose(),de.dispose(),S.dispose(),G.dispose(),q.dispose(),$e.dispose(),U.dispose(),Se.dispose(),K.dispose(),K.removeEventListener("sessionstart",be),K.removeEventListener("sessionend",Z),Fe.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=qe.autoReset,O=_e.enabled,W=_e.autoUpdate,X=_e.needsUpdate,B=_e.type;le(),qe.autoReset=w,_e.enabled=O,_e.autoUpdate=W,_e.needsUpdate=X,_e.type=B}function pe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ge(w){const O=w.target;O.removeEventListener("dispose",Ge),Tt(O)}function Tt(w){Ht(w),de.remove(w)}function Ht(w){const O=de.get(w).programs;O!==void 0&&(O.forEach(function(W){Se.releaseProgram(W)}),w.isShaderMaterial&&Se.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,W,X,B,se){O===null&&(O=st);const ge=B.isMesh&&B.matrixWorld.determinant()<0,Te=$d(w,O,W,X,B);me.setMaterial(X,ge);let we=W.index,ze=1;if(X.wireframe===!0){if(we=Q.getWireframeAttribute(W),we===void 0)return;ze=2}const We=W.drawRange,Pe=W.attributes.position;let ot=We.start*ze,ft=(We.start+We.count)*ze;se!==null&&(ot=Math.max(ot,se.start*ze),ft=Math.min(ft,(se.start+se.count)*ze)),we!==null?(ot=Math.max(ot,0),ft=Math.min(ft,we.count)):Pe!=null&&(ot=Math.max(ot,0),ft=Math.min(ft,Pe.count));const Bt=ft-ot;if(Bt<0||Bt===1/0)return;$e.setup(B,X,Te,W,we);let Nt,ct=Me;if(we!==null&&(Nt=$.get(we),ct=tt,ct.setIndex(Nt)),B.isMesh)X.wireframe===!0?(me.setLineWidth(X.wireframeLinewidth*Ke()),ct.setMode(k.LINES)):ct.setMode(k.TRIANGLES);else if(B.isLine){let ke=X.linewidth;ke===void 0&&(ke=1),me.setLineWidth(ke*Ke()),B.isLineSegments?ct.setMode(k.LINES):B.isLineLoop?ct.setMode(k.LINE_LOOP):ct.setMode(k.LINE_STRIP)}else B.isPoints?ct.setMode(k.POINTS):B.isSprite&&ct.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ct.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))ct.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ke=B._multiDrawStarts,Zt=B._multiDrawCounts,pt=B._multiDrawCount,Nn=we?$.get(we).bytesPerElement:1,xs=de.get(X).currentProgram.getUniforms();for(let Mn=0;Mn<pt;Mn++)xs.setValue(k,"_gl_DrawID",Mn),ct.render(ke[Mn]/Nn,Zt[Mn])}else if(B.isInstancedMesh)ct.renderInstances(ot,Bt,B.count);else if(W.isInstancedBufferGeometry){const ke=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Zt=Math.min(W.instanceCount,ke);ct.renderInstances(ot,Bt,Zt)}else ct.render(ot,Bt)};function ut(w,O,W){w.transparent===!0&&w.side===yt&&w.forceSinglePass===!1?(w.side=un,w.needsUpdate=!0,ji(w,O,W),w.side=Ei,w.needsUpdate=!0,ji(w,O,W),w.side=yt):ji(w,O,W)}this.compile=function(w,O,W=null){W===null&&(W=w),m=Ye.get(W),m.init(O),y.push(m),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),w!==W&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const X=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const se=B.material;if(se)if(Array.isArray(se))for(let ge=0;ge<se.length;ge++){const Te=se[ge];ut(Te,W,B),X.add(Te)}else ut(se,W,B),X.add(se)}),y.pop(),m=null,X},this.compileAsync=function(w,O,W=null){const X=this.compile(w,O,W);return new Promise(B=>{function se(){if(X.forEach(function(ge){de.get(ge).currentProgram.isReady()&&X.delete(ge)}),X.size===0){B(w);return}setTimeout(se,10)}Ne.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let yn=null;function bn(w){yn&&yn(w)}function be(){Fe.stop()}function Z(){Fe.start()}const Fe=new vd;Fe.setAnimationLoop(bn),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(w){yn=w,K.setAnimationLoop(w),w===null?Fe.stop():Fe.start()},K.addEventListener("sessionstart",be),K.addEventListener("sessionend",Z),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,O,R),m=Ye.get(w,y.length),m.init(O),y.push(m),Ee.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(Ee),ve=this.localClippingEnabled,ne=ie.init(this.clippingPlanes,ve),p=he.get(w,v.length),p.init(),v.push(p),K.enabled===!0&&K.isPresenting===!0){const se=x.xr.getDepthSensingMesh();se!==null&&lt(se,O,-1/0,x.sortObjects)}lt(w,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Y,te),je=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,je&&Ce.addToRenderList(p,w),this.info.render.frame++,ne===!0&&ie.beginShadows();const W=m.state.shadowsArray;_e.render(W,w,O),ne===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,B=p.transmissive;if(m.setupLights(),O.isArrayCamera){const se=O.cameras;if(B.length>0)for(let ge=0,Te=se.length;ge<Te;ge++){const we=se[ge];Dt(X,B,w,we)}je&&Ce.render(w);for(let ge=0,Te=se.length;ge<Te;ge++){const we=se[ge];_t(p,w,we,we.viewport)}}else B.length>0&&Dt(X,B,w,O),je&&Ce.render(w),_t(p,w,O);R!==null&&A===0&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,O),$e.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],ne===!0&&ie.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function lt(w,O,W,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){X&&De.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ee);const ge=q.update(w),Te=w.material;Te.visible&&p.push(w,ge,Te,W,De.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){const ge=q.update(w),Te=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),De.copy(w.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),De.copy(ge.boundingSphere.center)),De.applyMatrix4(w.matrixWorld).applyMatrix4(Ee)),Array.isArray(Te)){const we=ge.groups;for(let ze=0,We=we.length;ze<We;ze++){const Pe=we[ze],ot=Te[Pe.materialIndex];ot&&ot.visible&&p.push(w,ge,ot,W,De.z,Pe)}}else Te.visible&&p.push(w,ge,Te,W,De.z,null)}}const se=w.children;for(let ge=0,Te=se.length;ge<Te;ge++)lt(se[ge],O,W,X)}function _t(w,O,W,X){const B=w.opaque,se=w.transmissive,ge=w.transparent;m.setupLightsView(W),ne===!0&&ie.setGlobalState(x.clippingPlanes,W),X&&me.viewport(P.copy(X)),B.length>0&&Qt(B,O,W),se.length>0&&Qt(se,O,W),ge.length>0&&Qt(ge,O,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Dt(w,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Xn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Ti:Ai,minFilter:yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const se=m.state.transmissionRenderTarget[X.id],ge=X.viewport||P;se.setSize(ge.z*x.transmissionResolutionScale,ge.w*x.transmissionResolutionScale);const Te=x.getRenderTarget();x.setRenderTarget(se),x.getClearColor(N),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),je&&Ce.render(W);const we=x.toneMapping;x.toneMapping=zi;const ze=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),ne===!0&&ie.setGlobalState(x.clippingPlanes,X),Qt(w,W,X),C.updateMultisampleRenderTarget(se),C.updateRenderTargetMipmap(se),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Pe=0,ot=O.length;Pe<ot;Pe++){const ft=O[Pe],Bt=ft.object,Nt=ft.geometry,ct=ft.material,ke=ft.group;if(ct.side===yt&&Bt.layers.test(X.layers)){const Zt=ct.side;ct.side=un,ct.needsUpdate=!0,ri(Bt,W,X,Nt,ct,ke),ct.side=Zt,ct.needsUpdate=!0,We=!0}}We===!0&&(C.updateMultisampleRenderTarget(se),C.updateRenderTargetMipmap(se))}x.setRenderTarget(Te),x.setClearColor(N,V),ze!==void 0&&(X.viewport=ze),x.toneMapping=we}function Qt(w,O,W){const X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,se=w.length;B<se;B++){const ge=w[B],Te=ge.object,we=ge.geometry,ze=X===null?ge.material:X,We=ge.group;Te.layers.test(W.layers)&&ri(Te,O,W,we,ze,We)}}function ri(w,O,W,X,B,se){w.onBeforeRender(x,O,W,X,B,se),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(x,O,W,X,w,se),B.transparent===!0&&B.side===yt&&B.forceSinglePass===!1?(B.side=un,B.needsUpdate=!0,x.renderBufferDirect(W,O,X,B,w,se),B.side=Ei,B.needsUpdate=!0,x.renderBufferDirect(W,O,X,B,w,se),B.side=yt):x.renderBufferDirect(W,O,X,B,w,se),w.onAfterRender(x,O,W,X,B,se)}function ji(w,O,W){O.isScene!==!0&&(O=st);const X=de.get(w),B=m.state.lights,se=m.state.shadowsArray,ge=B.state.version,Te=Se.getParameters(w,B.state,se,O,W),we=Se.getProgramCacheKey(Te);let ze=X.programs;X.environment=w.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(w.isMeshStandardMaterial?G:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",Ge),ze=new Map,X.programs=ze);let We=ze.get(we);if(We!==void 0){if(X.currentProgram===We&&X.lightsStateVersion===ge)return Ja(w,Te),We}else Te.uniforms=Se.getUniforms(w),w.onBeforeCompile(Te,x),We=Se.acquireProgram(Te,we),ze.set(we,We),X.uniforms=Te.uniforms;const Pe=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=ie.uniform),Ja(w,Te),X.needsLights=Jd(w),X.lightsStateVersion=ge,X.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=We,X.uniformsList=null,We}function $n(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=zr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Ja(w,O){const W=de.get(w);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function $d(w,O,W,X,B){O.isScene!==!0&&(O=st),C.resetTextureUnits();const se=O.fog,ge=X.isMeshStandardMaterial?O.environment:null,Te=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:pn,we=(X.isMeshStandardMaterial?G:S).get(X.envMap||ge),ze=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,We=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,ft=!!W.morphAttributes.color;let Bt=zi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Bt=x.toneMapping);const Nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ct=Nt!==void 0?Nt.length:0,ke=de.get(X),Zt=m.state.lights;if(ne===!0&&(ve===!0||w!==b)){const on=w===b&&X.id===M;ie.setState(X,w,on)}let pt=!1;X.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Zt.state.version||ke.outputColorSpace!==Te||B.isBatchedMesh&&ke.batching===!1||!B.isBatchedMesh&&ke.batching===!0||B.isBatchedMesh&&ke.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ke.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ke.instancing===!1||!B.isInstancedMesh&&ke.instancing===!0||B.isSkinnedMesh&&ke.skinning===!1||!B.isSkinnedMesh&&ke.skinning===!0||B.isInstancedMesh&&ke.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ke.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ke.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ke.instancingMorph===!1&&B.morphTexture!==null||ke.envMap!==we||X.fog===!0&&ke.fog!==se||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ie.numPlanes||ke.numIntersection!==ie.numIntersection)||ke.vertexAlphas!==ze||ke.vertexTangents!==We||ke.morphTargets!==Pe||ke.morphNormals!==ot||ke.morphColors!==ft||ke.toneMapping!==Bt||ke.morphTargetsCount!==ct)&&(pt=!0):(pt=!0,ke.__version=X.version);let Nn=ke.currentProgram;pt===!0&&(Nn=ji(X,O,B));let xs=!1,Mn=!1,pa=!1;const Ct=Nn.getUniforms(),Cn=ke.uniforms;if(me.useProgram(Nn.program)&&(xs=!0,Mn=!0,pa=!0),X.id!==M&&(M=X.id,Mn=!0),xs||b!==w){me.buffers.depth.getReversed()?(re.copy(w.projectionMatrix),op(re),lp(re),Ct.setValue(k,"projectionMatrix",re)):Ct.setValue(k,"projectionMatrix",w.projectionMatrix),Ct.setValue(k,"viewMatrix",w.matrixWorldInverse);const mn=Ct.map.cameraPosition;mn!==void 0&&mn.setValue(k,Ae.setFromMatrixPosition(w.matrixWorld)),Ue.logarithmicDepthBuffer&&Ct.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ct.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Mn=!0,pa=!0)}if(B.isSkinnedMesh){Ct.setOptional(k,B,"bindMatrix"),Ct.setOptional(k,B,"bindMatrixInverse");const on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ct.setValue(k,"boneTexture",on.boneTexture,C))}B.isBatchedMesh&&(Ct.setOptional(k,B,"batchingTexture"),Ct.setValue(k,"batchingTexture",B._matricesTexture,C),Ct.setOptional(k,B,"batchingIdTexture"),Ct.setValue(k,"batchingIdTexture",B._indirectTexture,C),Ct.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&Ct.setValue(k,"batchingColorTexture",B._colorsTexture,C));const Rn=W.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Le.update(B,W,Nn),(Mn||ke.receiveShadow!==B.receiveShadow)&&(ke.receiveShadow=B.receiveShadow,Ct.setValue(k,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Cn.envMap.value=we,Cn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Cn.envMapIntensity.value=O.environmentIntensity),Mn&&(Ct.setValue(k,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&Zd(Cn,pa),se&&X.fog===!0&&ce.refreshFogUniforms(Cn,se),ce.refreshMaterialUniforms(Cn,X,D,z,m.state.transmissionRenderTarget[w.id]),zr.upload(k,$n(ke),Cn,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(zr.upload(k,$n(ke),Cn,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ct.setValue(k,"center",B.center),Ct.setValue(k,"modelViewMatrix",B.modelViewMatrix),Ct.setValue(k,"normalMatrix",B.normalMatrix),Ct.setValue(k,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const on=X.uniformsGroups;for(let mn=0,ho=on.length;mn<ho;mn++){const Yi=on[mn];U.update(Yi,Nn),U.bind(Yi,Nn)}}return Nn}function Zd(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Jd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,O,W){de.get(w.texture).__webglTexture=O,de.get(w.depthTexture).__webglTexture=W;const X=de.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const W=de.get(w);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const Qd=k.createFramebuffer();this.setRenderTarget=function(w,O=0,W=0){R=w,E=O,A=W;let X=!0,B=null,se=!1,ge=!1;if(w){const we=de.get(w);if(we.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(we.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(we.__hasExternalTextures)C.rebindTextures(w,de.get(w.texture).__webglTexture,de.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Pe=w.depthTexture;if(we.__boundDepthTexture!==Pe){if(Pe!==null&&de.has(Pe)&&(w.width!==Pe.image.width||w.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ge=!0);const We=de.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[O])?B=We[O][W]:B=We[O],se=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?B=de.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?B=We[W]:B=We,P.copy(w.viewport),F.copy(w.scissor),L=w.scissorTest}else P.copy(xe).multiplyScalar(D).floor(),F.copy(Ie).multiplyScalar(D).floor(),L=Be;if(W!==0&&(B=Qd),me.bindFramebuffer(k.FRAMEBUFFER,B)&&X&&me.drawBuffers(w,B),me.viewport(P),me.scissor(F),me.setScissorTest(L),se){const we=de.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,W)}else if(ge){const we=de.get(w.texture),ze=O;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,we.__webglTexture,W,ze)}else if(w!==null&&W!==0){const we=de.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,we.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(w,O,W,X,B,se,ge){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=de.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){me.bindFramebuffer(k.FRAMEBUFFER,Te);try{const we=w.texture,ze=we.format,We=we.type;if(!Ue.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&W>=0&&W<=w.height-B&&k.readPixels(O,W,X,B,Oe.convert(ze),Oe.convert(We),se)}finally{const we=R!==null?de.get(R).__webglFramebuffer:null;me.bindFramebuffer(k.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,O,W,X,B,se,ge){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=de.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){const we=w.texture,ze=we.format,We=we.type;if(!Ue.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-X&&W>=0&&W<=w.height-B){me.bindFramebuffer(k.FRAMEBUFFER,Te);const Pe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Pe),k.bufferData(k.PIXEL_PACK_BUFFER,se.byteLength,k.STREAM_READ),k.readPixels(O,W,X,B,Oe.convert(ze),Oe.convert(We),0);const ot=R!==null?de.get(R).__webglFramebuffer:null;me.bindFramebuffer(k.FRAMEBUFFER,ot);const ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await rp(k,ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Pe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,se),k.deleteBuffer(Pe),k.deleteSync(ft),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,W=0){w.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-W),B=Math.floor(w.image.width*X),se=Math.floor(w.image.height*X),ge=O!==null?O.x:0,Te=O!==null?O.y:0;C.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,ge,Te,B,se),me.unbindTexture()};const ef=k.createFramebuffer(),tf=k.createFramebuffer();this.copyTextureToTexture=function(w,O,W=null,X=null,B=0,se=null){w.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],O=arguments[2],se=arguments[3]||0,W=null),se===null&&(B!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=B,B=0):se=0);let ge,Te,we,ze,We,Pe,ot,ft,Bt;const Nt=w.isCompressedTexture?w.mipmaps[se]:w.image;if(W!==null)ge=W.max.x-W.min.x,Te=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,We=W.min.y,Pe=W.isBox3?W.min.z:0;else{const Rn=Math.pow(2,-B);ge=Math.floor(Nt.width*Rn),Te=Math.floor(Nt.height*Rn),w.isDataArrayTexture?we=Nt.depth:w.isData3DTexture?we=Math.floor(Nt.depth*Rn):we=1,ze=0,We=0,Pe=0}X!==null?(ot=X.x,ft=X.y,Bt=X.z):(ot=0,ft=0,Bt=0);const ct=Oe.convert(O.format),ke=Oe.convert(O.type);let Zt;O.isData3DTexture?(C.setTexture3D(O,0),Zt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Zt=k.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Zt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);const pt=k.getParameter(k.UNPACK_ROW_LENGTH),Nn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),xs=k.getParameter(k.UNPACK_SKIP_PIXELS),Mn=k.getParameter(k.UNPACK_SKIP_ROWS),pa=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ze),k.pixelStorei(k.UNPACK_SKIP_ROWS,We),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Pe);const Ct=w.isDataArrayTexture||w.isData3DTexture,Cn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const Rn=de.get(w),on=de.get(O),mn=de.get(Rn.__renderTarget),ho=de.get(on.__renderTarget);me.bindFramebuffer(k.READ_FRAMEBUFFER,mn.__webglFramebuffer),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,ho.__webglFramebuffer);for(let Yi=0;Yi<we;Yi++)Ct&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.get(w).__webglTexture,B,Pe+Yi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.get(O).__webglTexture,se,Bt+Yi)),k.blitFramebuffer(ze,We,ge,Te,ot,ft,ge,Te,k.DEPTH_BUFFER_BIT,k.NEAREST);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||de.has(w)){const Rn=de.get(w),on=de.get(O);me.bindFramebuffer(k.READ_FRAMEBUFFER,ef),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,tf);for(let mn=0;mn<we;mn++)Ct?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,B,Pe+mn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,B),Cn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,on.__webglTexture,se,Bt+mn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,on.__webglTexture,se),B!==0?k.blitFramebuffer(ze,We,ge,Te,ot,ft,ge,Te,k.COLOR_BUFFER_BIT,k.NEAREST):Cn?k.copyTexSubImage3D(Zt,se,ot,ft,Bt+mn,ze,We,ge,Te):k.copyTexSubImage2D(Zt,se,ot,ft,ze,We,ge,Te);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Cn?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Zt,se,ot,ft,Bt,ge,Te,we,ct,ke,Nt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Zt,se,ot,ft,Bt,ge,Te,we,ct,Nt.data):k.texSubImage3D(Zt,se,ot,ft,Bt,ge,Te,we,ct,ke,Nt):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,se,ot,ft,ge,Te,ct,ke,Nt.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,se,ot,ft,Nt.width,Nt.height,ct,Nt.data):k.texSubImage2D(k.TEXTURE_2D,se,ot,ft,ge,Te,ct,ke,Nt);k.pixelStorei(k.UNPACK_ROW_LENGTH,pt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,xs),k.pixelStorei(k.UNPACK_SKIP_ROWS,Mn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,pa),se===0&&O.generateMipmaps&&k.generateMipmap(Zt),me.unbindTexture()},this.copyTextureToTexture3D=function(w,O,W=null,X=null,B=0){return w.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],O=arguments[3],B=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,W,X,B)},this.initRenderTarget=function(w){de.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,me.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const Td="korbahce_settings_v1",Sa={masterVolume:.75,musicVolume:.6,sfxVolume:.8,graphicsQuality:"high",mouseSensitivity:1},yv=["low","medium","high"];let vi=null;function Ar(a,e,t,n){const i=Number(a);return Number.isFinite(i)?Math.min(t,Math.max(e,i)):n}function wd(a){const e=a&&typeof a=="object"?a:{},t=yv.includes(e.graphicsQuality)?e.graphicsQuality:Sa.graphicsQuality;return{masterVolume:Ar(e.masterVolume,0,1,Sa.masterVolume),musicVolume:Ar(e.musicVolume,0,1,Sa.musicVolume),sfxVolume:Ar(e.sfxVolume,0,1,Sa.sfxVolume),graphicsQuality:t,mouseSensitivity:Ar(e.mouseSensitivity,.2,3,Sa.mouseSensitivity)}}function Tc(){let a=null;try{const e=localStorage.getItem(Td);e&&(a=JSON.parse(e))}catch{a=null}return vi=wd(a),{...vi}}function bv(a){vi||Tc(),vi=wd({...vi,...a||{}});try{localStorage.setItem(Td,JSON.stringify(vi))}catch{}return{...vi}}function Qh(){return vi||Tc(),{...vi}}const ei=4,ps=24,wc=6,eu=100,$t={camp:{x:0,z:78},spawn:{x:3.5,z:87.5},courtyardGate:{x:0,z:62},summit:{x:0,z:-108}},Xa=[{id:"chime_harbor",index:0,name:"Kıyı Çanı",region:"Batık Fener Koyu",x:-86,z:48,color:5227511,trialType:"mirrors",trialHint:"3 Kıyı Ateş Aynasını Kor Oku (Sol Tık) ile yak",lore:"Kıyının çanı, sis içinde denizcilere yol gösterirdi."},{id:"chime_terrace",index:1,name:"Teras Çanı",region:"Altın Su Kemeri & Şelale",x:88,z:42,color:16758605,trialType:"roots",trialHint:"3 Bozulmuş Buz Kökünü Güneş Halkası (Sağ Tık / Q) ile kır",lore:"Suyu ve toprağı uyandıran eski bir ezgi taşır."},{id:"chime_hollow",index:2,name:"Koru Çanı",region:"Fosforlu Kristal Korusu",x:84,z:-44,color:8505220,trialType:"crystals",trialHint:"3 Tını Kristalini vurup rezonansa sok",lore:"Kristaller bu çanın sesini ormanın derinliklerine taşır."},{id:"chime_ruin",index:3,name:"Gözlemevi Çanı",region:"Gökyüzü Gözlemevi",x:-84,z:-46,color:13538264,trialType:"guardians",trialHint:"Gözlemevi Buz Muhafızlarını yenerek mührü kır",lore:"Yıldızların altında verilen muhafız sözünü hatırlatır."}],Ec=[{id:"idris",name:"Ocak Ustası İdris",role:"Başlangıç Ocağı Ustası",x:-3.2,z:76.5,color:16758635,lines:["Hoş geldin evlat. Soğuk CAN değerini düşürmüş; Kor Ateşi yanında dinlen veya Can Küresi al.","Sol tıkla Kor Oku at, sağ tık veya Q ile Güneş Halkası kullan.","Kış Hanı adayı buzla mühürledi. Altı Kadim Yadigâr yolculuğunda sana güç verecek."],litLines:["Korun hep sıcak kalsın, evlat."]},{id:"poyraz",name:"Kaptan Poyraz",role:"Batık Kalyon Gözcüsü",x:-78,z:53,color:5227511,targetChime:"chime_harbor",lines:["Kıyıdaki ateş aynalarını Kor Oku ile yak. Batık kalyonda eski bir pusula saklı."],litLines:["Kıyı Çanı yine denizcilere yol gösteriyor."]},{id:"defne",name:"Bahçıvan Defne",role:"Su Kemeri Koruyucusu",x:79,z:47,color:16758605,targetChime:"chime_terrace",lines:["Buz köklerini Güneş Halkası ile kır.","Şelalenin arkasındaki gizli oyukta bir yadigâr saklı."],litLines:["Sular yeniden özgür akıyor."]},{id:"suna",name:"Orman Ruhu Suna",role:"Ulu Ağaç Bekçisi",x:75,z:-38,color:8505220,targetChime:"chime_hollow",lines:["Tını kristallerini vurarak korunun ezgisini uyandır.","Ulu ağacın kovuğunu araştır."],litLines:["Koru yine şarkı söylüyor."]},{id:"demir",name:"Mühürdar Demir",role:"Gözlemevi Âlimi",x:-75,z:-40,color:13538264,targetChime:"chime_ruin",lines:["Buz muhafızlarını yen; çanın mührü çözülsün.","Dört çan Kış Hanı ve Büyük Fener yolunu açar."],litLines:["Yıldızlar yolunu aydınlatsın."]}],Ac=[[-6,82,"Köy ocağı"],[8,76,"Köy meydanı"],[-12,70,"Köy evleri"],[13,58,"Köy terası"],[-5,55,"Asma köprü"],[6,44,"Köprünün kuzeyi"],[-64,55,"Kıyı iskelesi"],[-78,62,"İskele ucu"],[-96,48,"Batık kalyon"],[-108,58,"Kalyon kıçı"],[-92,30,"Deniz feneri"],[-74,33,"Koy kayalıkları"],[65,52,"Su kemeri girişi"],[80,32,"Su kemeri"],[100,42,"Şelale göleti"],[109,30,"Şelale arkası"],[62,-25,"Kristal koru girişi"],[83,-52,"Kristal koru"],[98,-62,"Ulu ağaç kovuğu"],[70,-65,"Ulu ağaç kökleri"],[-67,-36,"Gözlemevi yolu"],[-97,-49,"Gözlemevi balkonu"],[-24,-80,"Zirve eteği"],[6,-98,"Zirve yolu"]].map(([a,e,t],n)=>({id:`shard_${String(n+1).padStart(2,"0")}`,x:a,z:e,hint:t})),Ws=[{id:"relic_compass",name:"Kaptan'ın Yıldız Pusulası",region:"Batık Kalyon",x:-102,z:54,perkText:"Yakındaki Kor Kristallerini mini haritada gösterir; hareket hızı +%10.",lore:"Yıldızların ve korların yönünü gösteren pusula."},{id:"relic_waterfall",name:"Şelale Gözyaşı",region:"Şelale Arkası Gizli Mağara",x:102,z:34,perkText:"Ateş başı ve Can Küresi iyileşmesi +%35.",lore:"Suyun içinde korunan sıcak bir damla."},{id:"relic_hammer",name:"İdris'in Kor Çekici",region:"Çınar Köyü Terası",x:14,z:52,perkText:"Güneş Halkası ile kalkan kırmak 18 CAN iyileştirir.",lore:"Ustanın ocağında dövülmüş kadim çekiç."},{id:"relic_feather",name:"Zümrüt Anka Tüyü",region:"Ulu Ana Ağaç Kovuğu",x:96,z:-54,perkText:"Atılma bekleme süresi -%25; mesafesi artar.",lore:"Ankanın yeniden doğuşundan kalan bir tüy."},{id:"relic_lens",name:"Gözlemevi Güneş Merceği",region:"Gözlemevi Balkonu",x:-96,z:-56,perkText:"Kor Oku hızını ve kritik şansını %25 artırır.",lore:"Güneş ışığını tek bir noktada toplar."},{id:"relic_crown",name:"İlk Muhafız Mührü",region:"Zirve Eteği Sunağı",x:-24,z:-76,perkText:"Alınan hasar -%20.",lore:"İlk muhafızın koruyucu mührü."}],Ed=[{shards:4,threshold:4,name:"+20 Maks CAN"},{shards:8,threshold:8,name:"+%25 Kor Oku Hasarı"},{shards:12,threshold:12,name:"+25 Maks Enerji & Hızlı Dolum"},{shards:16,threshold:16,name:"+%30 Güneş Halkası Çapı & Hasarı"},{shards:20,threshold:20,name:"+30 Maks CAN"},{shards:24,threshold:24,name:"Üçlü Şafak Oku"}];function Yn(a){const e=(a.collectedShards||[]).length,t=a.collectedRelics||[],n=i=>t.includes(i);return{maxHealth:100+(e>=4?20:0)+(e>=20?30:0),maxEnergy:100+(e>=12?25:0),energyRegen:e>=12?18:12,boltDamage:20*(e>=8?1.25:1),boltSpeedMul:n("relic_lens")?1.25:1,novaDamage:40*(e>=16?1.3:1),novaRadius:8*(e>=16?1.3:1),dashCooldown:n("relic_feather")?1.5:2,dashSpeedMul:n("relic_feather")?1.3:1,moveSpeedMul:n("relic_compass")?1.1:1,tripleShot:e>=24,damageReduction:n("relic_crown")?.2:0,healMul:n("relic_waterfall")?1.35:1,hammerHealOnBreak:n("relic_hammer")?18:0,critChance:n("relic_lens")?.25:0,showShardsOnMap:n("relic_compass"),unlockedTierCount:Ed.filter(i=>e>=i.threshold).length}}function qa(){return{version:2,savedAt:0,health:65,maxHealth:100,energy:100,maxEnergy:100,tutorial:{completed:!1,skipped:!1,healed:!1,targetsHit:0,gateBroken:!1,dashed:!1},litChimes:[],unlockedTrials:[],collectedShards:[],collectedRelics:[],talkedNpcs:[],boss:{active:!1,defeated:!1,phase:1},beacon:{unlocked:!1,completed:!1},player:{...$t.spawn,yaw:0},checkpoint:{...$t.spawn,yaw:0},time:{playTime:0},stats:{enemiesDefeated:0,deaths:0,boltsFired:0,novasCast:0,dashesUsed:0}}}const Ad="korbahce_save_v2";function Mv(a){try{const e={...a,version:2,savedAt:Date.now()};return localStorage.setItem(Ad,JSON.stringify(e)),a.savedAt=e.savedAt,!0}catch{return!1}}function Cc(){try{const a=JSON.parse(localStorage.getItem(Ad));if(!a||a.version!==2)return null;const e=qa();for(const t of["tutorial","boss","beacon","player","checkpoint","time","stats"])a[t]={...e[t],...a[t]||{}};for(const t of["litChimes","unlockedTrials","collectedShards","collectedRelics","talkedNpcs"])Array.isArray(a[t])||(a[t]=[]);return{...e,...a}}catch{return null}}function Cd(){return Cc()!==null}function Sv(a){const e=Math.max(0,Math.floor(a||0)),t=Math.floor(e/3600),n=String(Math.floor(e%3600/60)).padStart(2,"0"),i=String(e%60).padStart(2,"0");return t?`${t}:${n}:${i}`:`${n}:${i}`}function Rc(){const a=Cc();if(!a)return{exists:!1,text:"Kayıt bulunamadı"};const e=Sv(a.time.playTime);return{exists:!0,chimes:a.litChimes.length,totalChimes:ei,shards:a.collectedShards.length,totalShards:ps,relics:a.collectedRelics.length,health:a.health,playTime:a.time.playTime,playTimeText:e,savedAt:a.savedAt,completed:a.beacon.completed,text:`${a.litChimes.length}/${ei} çan · ${a.collectedShards.length}/${ps} Kor Kristali · ${e}`}}const jo={cool:[146.83,174.61,196,220,261.63,293.66,349.23,392,440,523.25],warming:[146.83,164.81,196,220,246.94,293.66,329.63,392,440,493.88],warm:[146.83,164.81,185,220,246.94,293.66,329.63,369.99,440,493.88,587.33]},tu=[293.66,369.99,440,587.33];function fi(a,e,t){return Math.max(e,Math.min(t,a))}class Tv{constructor(){this.ctx=null,this._initialized=!1,this.settings={masterVolume:.8,musicVolume:.65,sfxVolume:.8},this.mood={litCount:0,inClimax:!1,isPlaying:!1},this._arpTimer=.8,this._bellTimer=3.2,this._climaxTimer=0,this._climaxStep=0,this._arpIndex=0,this._elapsed=0,this._masterGain=null,this._musicGain=null,this._sfxGain=null,this._musicSpaceSend=null,this._sfxSpaceSend=null,this._noiseBuffer=null,this._padFilter=null,this._padGain=null,this._padColorOsc=null,this._padWarmthGain=null}_ready(){return!!(this._initialized&&this.ctx&&this.ctx.state==="running")}unlock(){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx||(this.ctx=new e,this._buildGraph()),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this._applyGains(!0),this._updatePadMood())}_buildGraph(){const e=this.ctx,t=e.currentTime,n=e.createDynamicsCompressor();n.threshold.setValueAtTime(-14,t),n.knee.setValueAtTime(18,t),n.ratio.setValueAtTime(4,t),n.attack.setValueAtTime(.01,t),n.release.setValueAtTime(.18,t),n.connect(e.destination),this._masterGain=e.createGain(),this._masterGain.gain.setValueAtTime(this.settings.masterVolume,t),this._masterGain.connect(n),this._musicGain=e.createGain(),this._musicGain.gain.setValueAtTime(this.settings.musicVolume,t),this._musicGain.connect(this._masterGain),this._sfxGain=e.createGain(),this._sfxGain.gain.setValueAtTime(this.settings.sfxVolume,t),this._sfxGain.connect(this._masterGain),this._musicSpaceSend=this._createSpaceBus(this._musicGain,.38,.54,.34,2100,.36),this._sfxSpaceSend=this._createSpaceBus(this._sfxGain,.19,.29,.22,2600,.24),this._noiseBuffer=this._createNoiseBuffer(2),this._buildAmbientPad(),this._initialized=!0}_createSpaceBus(e,t,n,i,s,r){const o=this.ctx,l=o.createGain();l.gain.value=1;const c=o.createDelay(1),h=o.createDelay(1);c.delayTime.value=t,h.delayTime.value=n;const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=s;const d=o.createGain();d.gain.value=i;const f=o.createGain();return f.gain.value=r,l.connect(c),c.connect(u),u.connect(h),h.connect(d),d.connect(c),c.connect(f),h.connect(f),f.connect(e),l}_createNoiseBuffer(e){const t=this.ctx,n=Math.floor(t.sampleRate*e),i=t.createBuffer(1,n,t.sampleRate),s=i.getChannelData(0);let r=0,o=0,l=0;for(let c=0;c<n;c++){const h=Math.random()*2-1;r=.997*r+h*.029,o=.985*o+h*.032,l=.95*l+h*.048,s[c]=(r+o+l+h*.35)*.65}return i}_buildAmbientPad(){const e=this.ctx,t=e.currentTime;this._padFilter=e.createBiquadFilter(),this._padFilter.type="lowpass",this._padFilter.frequency.setValueAtTime(380,t),this._padFilter.Q.setValueAtTime(.9,t),this._padGain=e.createGain(),this._padGain.gain.setValueAtTime(.11,t),this._padFilter.connect(this._padGain),this._padGain.connect(this._musicGain),this._padGain.connect(this._musicSpaceSend);const n=[{freq:73.42,type:"sine",detune:-4,gain:.44},{freq:146.83,type:"triangle",detune:5,gain:.24},{freq:220,type:"sine",detune:-6,gain:.18}];for(const i of n){const s=e.createOscillator(),r=e.createGain();s.type=i.type,s.frequency.setValueAtTime(i.freq,t),s.detune.setValueAtTime(i.detune,t),r.gain.setValueAtTime(i.gain,t),s.connect(r),r.connect(this._padFilter),s.start(t)}this._padColorOsc=e.createOscillator(),this._padColorOsc.type="triangle",this._padColorOsc.frequency.setValueAtTime(174.61,t),this._padWarmthGain=e.createGain(),this._padWarmthGain.gain.setValueAtTime(.08,t),this._padColorOsc.connect(this._padWarmthGain),this._padWarmthGain.connect(this._padFilter),this._padColorOsc.start(t)}applySettings(e={}){e&&(e.masterVolume!==void 0&&(this.settings.masterVolume=fi(Number(e.masterVolume)||0,0,1)),e.musicVolume!==void 0&&(this.settings.musicVolume=fi(Number(e.musicVolume)||0,0,1)),e.sfxVolume!==void 0&&(this.settings.sfxVolume=fi(Number(e.sfxVolume)||0,0,1)),this._applyGains(!1))}_applyGains(e=!1){if(!this._initialized||!this.ctx)return;const t=this.ctx.currentTime,n=.04;e?(this._masterGain.gain.setValueAtTime(this.settings.masterVolume,t),this._musicGain.gain.setValueAtTime(this.settings.musicVolume,t),this._sfxGain.gain.setValueAtTime(this.settings.sfxVolume,t)):(this._masterGain.gain.setTargetAtTime(this.settings.masterVolume,t,n),this._musicGain.gain.setTargetAtTime(this.settings.musicVolume,t,n),this._sfxGain.gain.setTargetAtTime(this.settings.sfxVolume,t,n))}setMood(e=0,t=!1,n=!1){this.mood.litCount=fi(Math.floor(Number(e)||0),0,4),this.mood.inClimax=!!t,this.mood.isPlaying=!!n,this._updatePadMood()}_updatePadMood(){if(!this._initialized||!this.ctx||!this._padFilter)return;const e=this.ctx.currentTime,{litCount:t,inClimax:n,isPlaying:i}=this.mood;let s=360+t*195;n&&(s+=340),i||(s*=.62);let r=.095+t*.015;n&&(r+=.03),i||(r*=.72);let o=174.61,l=.07;t>=3?(o=185,l=.16):t>=1&&(o=196,l=.11),n&&(o=220,l=.18),this._padFilter.frequency.setTargetAtTime(s,e,.85),this._padGain.gain.setTargetAtTime(r,e,.65),this._padColorOsc.frequency.setTargetAtTime(o,e,1.1),this._padWarmthGain.gain.setTargetAtTime(l,e,.9)}_getCurrentScale(){return this.mood.litCount>=3?jo.warm:this.mood.litCount>=1?jo.warming:jo.cool}update(e=0){if(!this._ready())return;const t=fi(Number(e)||0,0,.1);if(!(t<=0)){if(this._elapsed+=t,this._padFilter){const{litCount:n,inClimax:i,isPlaying:s}=this.mood,r=(360+n*195+(i?340:0))*(s?1:.62),o=Math.sin(this._elapsed*(i?1.5:.42))*(i?120:55);this._padFilter.frequency.setTargetAtTime(Math.max(180,r+o),this.ctx.currentTime,.2)}if(this._arpTimer-=t,this._arpTimer<=0)if(this._playAmbientArpNote(),this.mood.inClimax&&this.mood.isPlaying)this._arpTimer=.32+Math.random()*.16;else if(this.mood.isPlaying){const n=Math.max(.55,1.25-this.mood.litCount*.14);this._arpTimer=n+Math.random()*.65}else this._arpTimer=1.65+Math.random()*.9;if(this._bellTimer-=t,this._bellTimer<=0){this._playAmbientChimeNote();const n=this.mood.isPlaying?5.2-this.mood.litCount*.55:7;this._bellTimer=Math.max(2.4,n)+Math.random()*3.4}this.mood.inClimax&&this.mood.isPlaying?(this._climaxTimer-=t,this._climaxTimer<=0&&(this._playClimaxPulse(this._climaxStep),this._climaxStep=(this._climaxStep+1)%8,this._climaxTimer=.26)):(this._climaxTimer=0,this._climaxStep=0)}}_playAmbientArpNote(){const e=this.ctx,t=e.currentTime,n=this._getCurrentScale(),i=[-2,-1,1,1,2,3],s=i[Math.floor(Math.random()*i.length)];this._arpIndex=fi(this._arpIndex+s,1,n.length-1);const r=n[this._arpIndex]*(Math.random()<.22?2:1),o=e.createOscillator(),l=e.createOscillator(),c=e.createBiquadFilter(),h=e.createGain();o.type="triangle",o.frequency.setValueAtTime(r,t),l.type="sine",l.frequency.setValueAtTime(r*2,t);const u=e.createGain();u.gain.setValueAtTime(.18+this.mood.litCount*.04,t),c.type="lowpass",c.frequency.setValueAtTime(1100+this.mood.litCount*280,t),c.frequency.exponentialRampToValueAtTime(340,t+1.8);const d=(this.mood.isPlaying?.075:.048)*(this.mood.inClimax?1.15:1);h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(d,t+.025),h.gain.exponentialRampToValueAtTime(1e-4,t+2.1),o.connect(c),l.connect(u),u.connect(c),c.connect(h),h.connect(this._musicGain),h.connect(this._musicSpaceSend),o.start(t),l.start(t),o.stop(t+2.2),l.stop(t+2.2)}_playAmbientChimeNote(){const e=this.ctx,t=e.currentTime,n=this._getCurrentScale(),i=n.slice(Math.max(0,n.length-5)),s=i[Math.floor(Math.random()*i.length)]*2,r=[{mult:1,gain:.036,dur:3.1},{mult:2.756,gain:.011,dur:1.6}];for(const o of r){const l=e.createOscillator(),c=e.createGain();l.type="sine",l.frequency.setValueAtTime(s*o.mult,t);const h=o.gain*(this.mood.isPlaying?1:.65);c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(h,t+.018),c.gain.exponentialRampToValueAtTime(1e-4,t+o.dur),l.connect(c),c.connect(this._musicSpaceSend),l.start(t),l.stop(t+o.dur+.08)}}_playClimaxPulse(e){const t=this.ctx,n=t.currentTime;if(e===0||e===4||e===6){const i=e===0?1:.68,s=t.createOscillator(),r=t.createGain();s.type="sine";const o=e===6?110:96;s.frequency.setValueAtTime(o,n),s.frequency.exponentialRampToValueAtTime(48,n+.16),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.16*i,n+.01),r.gain.exponentialRampToValueAtTime(1e-4,n+.24),s.connect(r),r.connect(this._musicGain),s.start(n),s.stop(n+.26)}if(e%2===1&&this._noiseBuffer){const i=t.createBufferSource();i.buffer=this._noiseBuffer;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(e===3||e===7?3200:2100,n),s.Q.setValueAtTime(4.5,n);const r=t.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.032,n+.005),r.gain.exponentialRampToValueAtTime(1e-4,n+.085),i.connect(s),s.connect(r),r.connect(this._musicGain),i.start(n,Math.random()*1.2,.1)}}playFootstep(e="snow"){if(!this._ready()||!this._noiseBuffer)return;const t=this.ctx,n=t.currentTime,i=String(e||"snow").toLowerCase(),s=.9+Math.random()*.22,r=t.createBufferSource();r.buffer=this._noiseBuffer;const o=t.createBiquadFilter(),l=t.createGain();let c=.095,h=.12;i.includes("stone")||i.includes("taş")||i.includes("rock")?(o.type="bandpass",o.frequency.setValueAtTime(1450*s,n),o.Q.setValueAtTime(2.6,n),c=.065,h=.13):i.includes("wood")||i.includes("ahşap")||i.includes("bridge")?(o.type="bandpass",o.frequency.setValueAtTime(440*s,n),o.Q.setValueAtTime(2.2,n),c=.08,h=.16):i.includes("grass")||i.includes("çim")||i.includes("garden")?(o.type="highpass",o.frequency.setValueAtTime(1600*s,n),c=.1,h=.085):i.includes("ember")||i.includes("kor")||i.includes("warm")?(o.type="bandpass",o.frequency.setValueAtTime(980*s,n),o.Q.setValueAtTime(1.4,n),c=.11,h=.125):(o.type="bandpass",o.frequency.setValueAtTime(860*s,n),o.Q.setValueAtTime(1.1,n),c=.125,h=.135),l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(h,n+.012),l.gain.exponentialRampToValueAtTime(1e-4,n+c),r.connect(o),o.connect(l),l.connect(this._sfxGain),r.start(n,Math.random()*1.4,c+.02);const u=t.createOscillator(),d=t.createGain();u.type="sine",u.frequency.setValueAtTime(115*s,n),u.frequency.exponentialRampToValueAtTime(52,n+.06),d.gain.setValueAtTime(.055,n),d.gain.exponentialRampToValueAtTime(1e-4,n+.07),u.connect(d),d.connect(this._sfxGain),u.start(n),u.stop(n+.08)}playChimeLit(e=0){if(!this._ready())return;const t=this.ctx,n=t.currentTime,i=fi(Math.floor(Number(e)||0),0,tu.length-1),s=tu[i],r=[{ratio:1,gain:.24,dur:3.4},{ratio:2,gain:.12,dur:2.4},{ratio:2.756,gain:.075,dur:1.85},{ratio:4.07,gain:.04,dur:1.2}];for(const c of r){const h=t.createOscillator(),u=t.createGain();h.type="sine",h.frequency.setValueAtTime(s*c.ratio,n),u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(c.gain,n+.014),u.gain.exponentialRampToValueAtTime(1e-4,n+c.dur),h.connect(u),u.connect(this._sfxGain),u.connect(this._sfxSpaceSend),h.start(n),h.stop(n+c.dur+.08)}const o=t.createOscillator(),l=t.createGain();if(o.type="triangle",o.frequency.setValueAtTime(s*1.5,n+.12),l.gain.setValueAtTime(1e-4,n+.12),l.gain.linearRampToValueAtTime(.11,n+.18),l.gain.exponentialRampToValueAtTime(1e-4,n+2.4),o.connect(l),l.connect(this._sfxSpaceSend),o.start(n+.12),o.stop(n+2.5),this._noiseBuffer){const c=t.createBufferSource();c.buffer=this._noiseBuffer;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(320,n),h.frequency.exponentialRampToValueAtTime(1600,n+.45),h.Q.setValueAtTime(1.4,n);const u=t.createGain();u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(.15,n+.08),u.gain.exponentialRampToValueAtTime(1e-4,n+.85),c.connect(h),h.connect(u),u.connect(this._sfxGain),c.start(n,0,.9)}}playShardPickup(){if(!this._ready())return;const e=this.ctx,t=e.currentTime;[659.25,880,1174.66].forEach((i,s)=>{const r=t+s*.065,o=e.createOscillator(),l=e.createGain();o.type=s===2?"sine":"triangle",o.frequency.setValueAtTime(i,r),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.14-s*.02,r+.01),l.gain.exponentialRampToValueAtTime(1e-4,r+.65),o.connect(l),l.connect(this._sfxGain),l.connect(this._sfxSpaceSend),o.start(r),o.stop(r+.7)})}playSparkPulse(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(165,t),n.frequency.exponentialRampToValueAtTime(46,t+.34),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.32,t+.015),i.gain.exponentialRampToValueAtTime(1e-4,t+.42),n.connect(i),i.connect(this._sfxGain),n.start(t),n.stop(t+.46);const s=e.createOscillator(),r=e.createGain();if(s.type="triangle",s.frequency.setValueAtTime(440,t),s.frequency.exponentialRampToValueAtTime(880,t+.14),s.frequency.exponentialRampToValueAtTime(587.33,t+.55),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.16,t+.02),r.gain.exponentialRampToValueAtTime(1e-4,t+.65),s.connect(r),r.connect(this._sfxGain),r.connect(this._sfxSpaceSend),s.start(t),s.stop(t+.7),this._noiseBuffer){const o=e.createBufferSource();o.buffer=this._noiseBuffer;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(420,t),l.frequency.exponentialRampToValueAtTime(2200,t+.16),l.frequency.exponentialRampToValueAtTime(380,t+.55),l.Q.setValueAtTime(1.2,t);const c=e.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(.24,t+.03),c.gain.exponentialRampToValueAtTime(1e-4,t+.58),o.connect(l),l.connect(c),c.connect(this._sfxGain),o.start(t,.2,.62)}}playWispHit(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(980,t),n.frequency.exponentialRampToValueAtTime(340,t+.16);const s=e.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1400,t),s.Q.setValueAtTime(3.2,t),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.18,t+.008),i.gain.exponentialRampToValueAtTime(1e-4,t+.2),n.connect(s),s.connect(i),i.connect(this._sfxGain),i.connect(this._sfxSpaceSend),n.start(t),n.stop(t+.22)}playWispDisperse(){if(!this._ready())return;const e=this.ctx,t=e.currentTime;if([587.33,739.99,880].forEach((i,s)=>{const r=t+s*.045,o=e.createOscillator(),l=e.createGain();o.type="sine",o.frequency.setValueAtTime(i,r),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.11,r+.02),l.gain.exponentialRampToValueAtTime(1e-4,r+.85),o.connect(l),l.connect(this._sfxGain),l.connect(this._sfxSpaceSend),o.start(r),o.stop(r+.9)}),this._noiseBuffer){const i=e.createBufferSource();i.buffer=this._noiseBuffer;const s=e.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(2400,t);const r=e.createGain();r.gain.setValueAtTime(.14,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.35),i.connect(s),s.connect(r),r.connect(this._sfxGain),i.start(t,.4,.38)}}playPlayerHurt(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=[155.56,146.83];for(const i of n){const s=e.createOscillator(),r=e.createGain();s.type="sawtooth",s.frequency.setValueAtTime(i,t),s.frequency.exponentialRampToValueAtTime(i*.62,t+.28);const o=e.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(920,t),o.frequency.exponentialRampToValueAtTime(220,t+.28),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.14,t+.01),r.gain.exponentialRampToValueAtTime(1e-4,t+.32),s.connect(o),o.connect(r),r.connect(this._sfxGain),s.start(t),s.stop(t+.35)}if(this._noiseBuffer){const i=e.createBufferSource();i.buffer=this._noiseBuffer;const s=e.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(2e3,t);const r=e.createGain();r.gain.setValueAtTime(.16,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.22),i.connect(s),s.connect(r),r.connect(this._sfxGain),i.start(t,.1,.25)}}playDialogue(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=[293.66,329.63,392,440],i=n[Math.floor(Math.random()*n.length)],s=e.createOscillator(),r=e.createGain();s.type="sine",s.frequency.setValueAtTime(i,t),s.frequency.exponentialRampToValueAtTime(i*1.06,t+.09),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.11,t+.015),r.gain.exponentialRampToValueAtTime(1e-4,t+.18),s.connect(r),r.connect(this._sfxGain),r.connect(this._sfxSpaceSend),s.start(t),s.stop(t+.2)}playUiClick(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(1120,t),n.frequency.exponentialRampToValueAtTime(620,t+.04),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.09,t+.004),i.gain.exponentialRampToValueAtTime(1e-4,t+.055),n.connect(i),i.connect(this._sfxGain),n.start(t),n.stop(t+.065)}playVictory(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=[293.66,369.99,440,493.88,587.33,739.99,880];n.forEach((i,s)=>{const r=t+s*.13,o=s===n.length-1,l=o?3.2:1.5,c=e.createOscillator(),h=e.createOscillator(),u=e.createGain();c.type="triangle",c.frequency.setValueAtTime(i,r),h.type="sine",h.frequency.setValueAtTime(i*2,r);const d=e.createGain();d.gain.setValueAtTime(.22,r),u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(o?.2:.14,r+.025),u.gain.exponentialRampToValueAtTime(1e-4,r+l),c.connect(u),h.connect(d),d.connect(u),u.connect(this._sfxGain),u.connect(this._sfxSpaceSend),c.start(r),h.start(r),c.stop(r+l+.08),h.stop(r+l+.08)})}playDefeat(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=[440,349.23,329.63,293.66,220];n.forEach((i,s)=>{const r=t+s*.26,l=s===n.length-1?2.4:1.1,c=e.createOscillator(),h=e.createGain();c.type="sine",c.frequency.setValueAtTime(i,r),h.gain.setValueAtTime(1e-4,r),h.gain.linearRampToValueAtTime(.14,r+.03),h.gain.exponentialRampToValueAtTime(1e-4,r+l),c.connect(h),h.connect(this._sfxGain),h.connect(this._sfxSpaceSend),c.start(r),c.stop(r+l+.08)})}playJump(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(190,t),n.frequency.exponentialRampToValueAtTime(380,t+.14),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.11,t+.015),i.gain.exponentialRampToValueAtTime(1e-4,t+.16),n.connect(i),i.connect(this._sfxGain),n.start(t),n.stop(t+.18)}playBeaconChargeTick(e=0){if(!this._ready())return;const t=this.ctx,n=t.currentTime,i=Number(e)||0,s=fi(i>1?i/100:i,0,1),r=293.66*Math.pow(2,s),o=t.createOscillator(),l=t.createGain();o.type="sine",o.frequency.setValueAtTime(r,n),l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.11+s*.05,n+.012),l.gain.exponentialRampToValueAtTime(1e-4,n+.36),o.connect(l),l.connect(this._sfxGain),l.connect(this._sfxSpaceSend),o.start(n),o.stop(n+.4)}playEmberBolt(e=0){if(!this._ready())return;const t=this.ctx,n=t.currentTime,i=fi(Math.floor(Number(e)||0),0,2),s=i>=2,r=.96+Math.random()*.08,o=t.createOscillator(),l=t.createGain();o.type=s?"sawtooth":"triangle";const c=(s?560:480+i*75)*r,h=(s?115:175+i*20)*r,u=s?.28:.17;o.frequency.setValueAtTime(c,n),o.frequency.exponentialRampToValueAtTime(h,n+u);const d=t.createBiquadFilter();if(d.type="lowpass",d.frequency.setValueAtTime(s?2600:1900,n),d.frequency.exponentialRampToValueAtTime(420,n+u),l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(s?.22:.14,n+.01),l.gain.exponentialRampToValueAtTime(1e-4,n+u),o.connect(d),d.connect(l),l.connect(this._sfxGain),s&&l.connect(this._sfxSpaceSend),o.start(n),o.stop(n+u+.03),s){const f=t.createOscillator(),g=t.createGain();f.type="sine",f.frequency.setValueAtTime(160,n),f.frequency.exponentialRampToValueAtTime(52,n+.24),g.gain.setValueAtTime(1e-4,n),g.gain.linearRampToValueAtTime(.28,n+.012),g.gain.exponentialRampToValueAtTime(1e-4,n+.27),f.connect(g),g.connect(this._sfxGain),f.start(n),f.stop(n+.3);const _=t.createOscillator(),p=t.createGain();_.type="sine",_.frequency.setValueAtTime(880*r,n),_.frequency.exponentialRampToValueAtTime(1320*r,n+.14),p.gain.setValueAtTime(1e-4,n),p.gain.linearRampToValueAtTime(.09,n+.01),p.gain.exponentialRampToValueAtTime(1e-4,n+.22),_.connect(p),p.connect(this._sfxSpaceSend),_.start(n),_.stop(n+.24)}if(this._noiseBuffer){const f=t.createBufferSource();f.buffer=this._noiseBuffer;const g=t.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime((s?1100:1600)*r,n),g.frequency.exponentialRampToValueAtTime(s?2600:750,n+u),g.Q.setValueAtTime(s?1.3:2.1,n);const _=t.createGain();_.gain.setValueAtTime(1e-4,n),_.gain.linearRampToValueAtTime(s?.22:.12,n+.012),_.gain.exponentialRampToValueAtTime(1e-4,n+u),f.connect(g),g.connect(_),_.connect(this._sfxGain),f.start(n,Math.random()*1.1,u+.03)}}playSolarNova(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=e.createOscillator(),i=e.createGain();if(n.type="sine",n.frequency.setValueAtTime(195,t),n.frequency.exponentialRampToValueAtTime(42,t+.48),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.36,t+.014),i.gain.exponentialRampToValueAtTime(1e-4,t+.56),n.connect(i),i.connect(this._sfxGain),n.start(t),n.stop(t+.6),[293.66,440,587.33,739.99].forEach((r,o)=>{const l=t+o*.024,c=e.createOscillator(),h=e.createGain();c.type=o%2===0?"triangle":"sine",c.frequency.setValueAtTime(r*.92,l),c.frequency.exponentialRampToValueAtTime(r*1.08,l+.16),c.frequency.exponentialRampToValueAtTime(r,l+.72),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(.11-o*.015,l+.02),h.gain.exponentialRampToValueAtTime(1e-4,l+.82),c.connect(h),h.connect(this._sfxGain),h.connect(this._sfxSpaceSend),c.start(l),c.stop(l+.88)}),this._noiseBuffer){const r=e.createBufferSource();r.buffer=this._noiseBuffer;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(340,t),o.frequency.exponentialRampToValueAtTime(2800,t+.14),o.frequency.exponentialRampToValueAtTime(310,t+.7),o.Q.setValueAtTime(.95,t);const l=e.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.28,t+.025),l.gain.exponentialRampToValueAtTime(1e-4,t+.74),r.connect(o),o.connect(l),l.connect(this._sfxGain),l.connect(this._sfxSpaceSend),r.start(t,.15,.78)}}playDash(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=.94+Math.random()*.12;if(this._noiseBuffer){const r=e.createBufferSource();r.buffer=this._noiseBuffer;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(280*n,t),o.frequency.exponentialRampToValueAtTime(1950*n,t+.09),o.frequency.exponentialRampToValueAtTime(480*n,t+.26),o.Q.setValueAtTime(1.5,t);const l=e.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.22,t+.025),l.gain.exponentialRampToValueAtTime(1e-4,t+.27),r.connect(o),o.connect(l),l.connect(this._sfxGain),r.start(t,Math.random()*1.1,.3)}const i=e.createOscillator(),s=e.createGain();i.type="sine",i.frequency.setValueAtTime(210*n,t),i.frequency.exponentialRampToValueAtTime(490*n,t+.11),i.frequency.exponentialRampToValueAtTime(170*n,t+.22),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.1,t+.018),s.gain.exponentialRampToValueAtTime(1e-4,t+.23),i.connect(s),s.connect(this._sfxGain),i.start(t),i.stop(t+.25)}playShieldBlock(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=.96+Math.random()*.08,i=[{freq:1580*n,type:"triangle",gain:.16,dur:.22},{freq:2490*n,type:"sine",gain:.11,dur:.18},{freq:3420*n,type:"sine",gain:.06,dur:.12}];for(const s of i){const r=e.createOscillator(),o=e.createGain();r.type=s.type,r.frequency.setValueAtTime(s.freq,t),r.frequency.exponentialRampToValueAtTime(s.freq*.94,t+s.dur),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(s.gain,t+.005),o.gain.exponentialRampToValueAtTime(1e-4,t+s.dur),r.connect(o),o.connect(this._sfxGain),o.connect(this._sfxSpaceSend),r.start(t),r.stop(t+s.dur+.03)}if(this._noiseBuffer){const s=e.createBufferSource();s.buffer=this._noiseBuffer;const r=e.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(3200,t);const o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.15,t+.004),o.gain.exponentialRampToValueAtTime(1e-4,t+.075),s.connect(r),r.connect(o),o.connect(this._sfxGain),s.start(t,.3,.09)}}playShieldBreak(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=e.createOscillator(),i=e.createGain();if(n.type="triangle",n.frequency.setValueAtTime(240,t),n.frequency.exponentialRampToValueAtTime(64,t+.22),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.24,t+.008),i.gain.exponentialRampToValueAtTime(1e-4,t+.25),n.connect(i),i.connect(this._sfxGain),n.start(t),n.stop(t+.28),[2950,2320,3680,1890,3180].forEach((r,o)=>{const l=t+o*.032,c=e.createOscillator(),h=e.createGain();c.type="sine",c.frequency.setValueAtTime(r,l),c.frequency.exponentialRampToValueAtTime(r*.78,l+.24),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(.11-o*.012,l+.005),h.gain.exponentialRampToValueAtTime(1e-4,l+.28),c.connect(h),h.connect(this._sfxGain),h.connect(this._sfxSpaceSend),c.start(l),c.stop(l+.31)}),this._noiseBuffer)for(let r=0;r<2;r++){const o=t+r*.055,l=e.createBufferSource();l.buffer=this._noiseBuffer;const c=e.createBiquadFilter();c.type="highpass",c.frequency.setValueAtTime(r===0?2200:3600,o);const h=e.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(r===0?.26:.16,o+.008),h.gain.exponentialRampToValueAtTime(1e-4,o+.22),l.connect(c),c.connect(h),h.connect(this._sfxGain),h.connect(this._sfxSpaceSend),l.start(o,.25+r*.4,.26)}}playEnemyTelegraph(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=e.createOscillator(),i=e.createOscillator(),s=e.createBiquadFilter(),r=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(660,t),n.frequency.exponentialRampToValueAtTime(1180,t+.13),i.type="sine",i.frequency.setValueAtTime(990,t),i.frequency.exponentialRampToValueAtTime(1760,t+.13),s.type="bandpass",s.frequency.setValueAtTime(1350,t),s.Q.setValueAtTime(2.4,t),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.15,t+.012),r.gain.exponentialRampToValueAtTime(1e-4,t+.18),n.connect(s),i.connect(s),s.connect(r),r.connect(this._sfxGain),n.start(t),i.start(t),n.stop(t+.2),i.stop(t+.2)}playHeal(){if(!this._ready())return;const e=this.ctx,t=e.currentTime;[587.33,739.99,880,1174.66].forEach((i,s)=>{const r=t+s*.07,o=e.createOscillator(),l=e.createGain();o.type=s%2===0?"sine":"triangle",o.frequency.setValueAtTime(i,r),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.12-s*.012,r+.018),l.gain.exponentialRampToValueAtTime(1e-4,r+.72),o.connect(l),l.connect(this._sfxGain),l.connect(this._sfxSpaceSend),o.start(r),o.stop(r+.76)})}playRelicPickup(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(146.83,t),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.2,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+1.9),n.connect(i),i.connect(this._sfxGain),i.connect(this._sfxSpaceSend),n.start(t),n.stop(t+1.96);const s=[293.66,440,587.33,659.25,739.99,880];s.forEach((r,o)=>{const l=t+o*.09,c=o===s.length-1,h=c?2.1:1.05,u=e.createOscillator(),d=e.createOscillator(),f=e.createGain(),g=e.createGain();u.type="triangle",u.frequency.setValueAtTime(r,l),d.type="sine",d.frequency.setValueAtTime(r*2,l),f.gain.setValueAtTime(.24,l),g.gain.setValueAtTime(1e-4,l),g.gain.linearRampToValueAtTime(c?.18:.13,l+.02),g.gain.exponentialRampToValueAtTime(1e-4,l+h),u.connect(g),d.connect(f),f.connect(g),g.connect(this._sfxGain),g.connect(this._sfxSpaceSend),u.start(l),d.start(l),u.stop(l+h+.06),d.stop(l+h+.06)})}playBossRoar(){if(!this._ready())return;const e=this.ctx,t=e.currentTime,n=[{start:118,end:46,detune:-9,gain:.22},{start:124,end:49,detune:11,gain:.18},{start:73.42,end:36.7,detune:0,gain:.24}];for(const s of n){const r=e.createOscillator(),o=e.createBiquadFilter(),l=e.createGain();r.type=s.detune===0?"sine":"sawtooth",r.frequency.setValueAtTime(s.start,t),r.frequency.exponentialRampToValueAtTime(s.end,t+1.45),r.detune.setValueAtTime(s.detune,t),o.type="lowpass",o.frequency.setValueAtTime(680,t),o.frequency.exponentialRampToValueAtTime(190,t+1.45),o.Q.setValueAtTime(2.6,t),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s.gain,t+.12),l.gain.exponentialRampToValueAtTime(1e-4,t+1.65),r.connect(o),o.connect(l),l.connect(this._sfxGain),l.connect(this._sfxSpaceSend),r.start(t),r.stop(t+1.72)}const i=[{freq:146.83,gain:.16,dur:2.1},{freq:211,gain:.1,dur:1.75},{freq:311.13,gain:.07,dur:1.4}];for(const s of i){const r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(s.freq,t),r.frequency.exponentialRampToValueAtTime(s.freq*.96,t+s.dur),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(s.gain,t+.03),o.gain.exponentialRampToValueAtTime(1e-4,t+s.dur),r.connect(o),o.connect(this._sfxSpaceSend),r.start(t),r.stop(t+s.dur+.06)}if(this._noiseBuffer){const s=e.createBufferSource();s.buffer=this._noiseBuffer;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(520,t),r.frequency.exponentialRampToValueAtTime(180,t+1.45),r.Q.setValueAtTime(1.4,t);const o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.24,t+.16),o.gain.exponentialRampToValueAtTime(1e-4,t+1.55),s.connect(r),r.connect(o),o.connect(this._sfxGain),o.connect(this._sfxSpaceSend),s.start(t,.1,1.6)}}}const Ot=0,io=152,Rd={camp:{x:0,z:78,h:3.2},village:{x:0,z:55,h:3.2},harbor:{x:-86,z:48,h:2.2},terrace:{x:88,z:42,h:6.5},hollow:{x:84,z:-44,h:8},ruin:{x:-84,z:-46,h:9.5},summit:{x:0,z:-108,h:18.5},cave:{x:102,z:34,h:6.2},lighthouse:{x:-104,z:34,h:10},pond:{x:117,z:34,h:-1.8},npc:{poyraz:{x:-78,z:53},defne:{x:79,z:47},suna:{x:75,z:-38},demir:{x:-75,z:-40}}},Pd=a=>Math.max(0,Math.min(1,a));function zn(a,e,t){const n=Pd((t-a)/(e-a));return n*n*(3-2*n)}function Yo(a,e,t,n,i){return a+(i-a)*(1-zn(t,n,e))}function nu(a,e){return Math.sin(a*.062+Math.sin(e*.083))*.56+Math.cos(e*.095-a*.043)*.3+Math.sin(a*.24+e*.19)*.14}const wv=[["village",14,21],["harbor",14,27],["terrace",15,29],["hollow",19,33],["ruin",16,32],["summit",26,43],["lighthouse",4,10],["pond",7,13],["cave",5,9]];function Id(a,e){const t=Math.hypot(a,e),n=zn(129,153,t+nu(a,e)*4);let i=(3.4+nu(a,e)*2.4+Math.max(0,-e)*.027)*(1-n)-4*n;for(const[f,g,_]of wv){const p=Rd[f];i=Yo(i,Math.hypot(a-p.x,e-p.z),g,_,p.h)}const s=Math.max(Math.abs(a)-15,Math.abs(e-78)-16);i=Yo(i,s,0,7,3.2);const r=Math.abs(e-35),o=Math.min(Math.abs(a-54),Math.abs(a+54)),l=-1.2+1.45*(1-zn(3,9,o)),c=(1-zn(4.5,12,r))*(1-zn(65,74,Math.abs(a)));i+=(l-i)*c;const h=(1-zn(4.2,7.5,Math.abs(a)))*zn(18,22,e)*(1-zn(48,52,e));i+=(Math.min(i,3.12)-i)*h;const u=(1-zn(8,17,Math.abs(a)))*(1-zn(-62,-53,e))*zn(-90,-84,e),d=5.8+(18.5-5.8)*Pd((-62-e)/22);return i+=(d-i)*u,i=Yo(i,Math.hypot(a+106,e-59),9,19,-.9),i}function wt(a,e){const t=Id(a,e);return Math.abs(a)<=4.2&&e>=22&&e<=48?3.3:a>=-118&&a<=-88&&Math.abs(e-48)<=2.2?2.2:Math.abs(a+102)<=2.3&&Math.abs(e-54)<=6?1.15:t}function Ld(a,e){const n=(wt(a-.25,e)-wt(a+.25,e))/.5,i=(wt(a,e-.25)-wt(a,e+.25))/(2*.25),s=Math.hypot(n,1,i);return{x:n/s,y:1/s,z:i/s}}function iu(a,e){if(Math.abs(a)<=4.2&&e>=22&&e<=48||a>=-118&&a<=-88&&Math.abs(e-48)<=2.2||Math.abs(a+102)<=2.3&&Math.abs(e-54)<=6)return"wood";const t=wt(a,e);return t<=Ot?"water":t<.95?"sand":Math.hypot(a,e+108)<=26||Math.abs(a)<9&&e<=-62&&e>=-84||Math.hypot(a+84,e+46)<16||Math.hypot(a-88,e-42)<12||Math.abs(a)<=15&&Math.abs(e-78)<=16?"stone":e<-83&&t>10?"snow":Ld(a,e).y<.76?"stone":"grass"}function su(a,e){return Math.hypot(a,e)<148}const Ev={camp:{id:"camp",name:"Uyanış Ocağı",baseColor:10328440},village:{id:"village",name:"Çınar Köyü",baseColor:9610589},harbor:{id:"harbor",name:"Batık Fener Koyu",baseColor:10399633},terrace:{id:"terrace",name:"Altın Su Kemeri & Şelale",baseColor:12165469},hollow:{id:"hollow",name:"Fosforlu Kristal Korusu",baseColor:3767653},ruin:{id:"ruin",name:"Gökyüzü Gözlemevi",baseColor:9804190},summit:{id:"summit",name:"Kış Tahtı Zirvesi",baseColor:12900063},valley:{id:"valley",name:"Gümüş Dere Vadisi",baseColor:5538635}},Av=[["camp",23],["village",18],["harbor",35],["terrace",40],["hollow",42],["ruin",40],["summit",46]];function Pc(a,e){let t="valley",n=1;for(const[i,s]of Av){const r=Rd[i],o=Math.hypot(a-r.x,e-r.z)/s;o<n&&(n=o,t=i)}return e<-62&&Math.abs(a)<17&&(t="summit"),{...Ev[t]}}function au(a,e){if(e===Lf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(e===Gl||e===ju){let t=a.getIndex();if(t===null){const r=[],o=a.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);a.setIndex(r),t=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}const n=t.count-2,i=[];if(e===Gl)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=a.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),a}class Cv extends ha{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kv(t)}),this.register(function(t){return new Dv(t)}),this.register(function(t){return new Gv(t)}),this.register(function(t){return new Wv(t)}),this.register(function(t){return new Xv(t)}),this.register(function(t){return new Uv(t)}),this.register(function(t){return new Fv(t)}),this.register(function(t){return new Ov(t)}),this.register(function(t){return new Bv(t)}),this.register(function(t){return new Lv(t)}),this.register(function(t){return new zv(t)}),this.register(function(t){return new Nv(t)}),this.register(function(t){return new Hv(t)}),this.register(function(t){return new Vv(t)}),this.register(function(t){return new Pv(t)}),this.register(function(t){return new qv(t)}),this.register(function(t){return new Kv(t)})}load(e,t,n,i){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Da.extractUrlBase(e);r=Da.resolveURL(c,this.path)}else r=Da.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new gd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const r={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===kd){try{r[nt.KHR_BINARY_GLTF]=new jv(e)}catch(u){i&&i(u);return}s=JSON.parse(r[nt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new oy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:r[u]=new Iv;break;case nt.KHR_DRACO_MESH_COMPRESSION:r[u]=new Yv(s,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:r[u]=new $v;break;case nt.KHR_MESH_QUANTIZATION:r[u]=new Zv;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function Rv(){let a={};return{get:function(e){return a[e]},add:function(e,t){a[e]=t},remove:function(e){delete a[e]},removeAll:function(){a={}}}}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Pv{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],pn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new _d(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ua(h),c.distance=u;break;case"spot":c=new vm(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,_i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Iv{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qe}extendParams(e,t,n){const i=[];e.color=new oe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],pn),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ft))}return Promise.all(i)}}class Lv{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class kv{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(o,o)}return Promise.all(s)}}class Dv{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Nv{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class Uv{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new oe(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],pn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Ft)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class Fv{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class Ov{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new oe().setRGB(o[0],o[1],o[2],pn),Promise.all(s)}}class Bv{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class zv{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new oe().setRGB(o[0],o[1],o[2],pn),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Ft)),Promise.all(s)}}class Vv{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class Hv{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class Gv{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class Wv{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=i.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Xv{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=i.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class qv{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Kv{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==In.TRIANGLES&&c.mode!==In.TRIANGLE_STRIP&&c.mode!==In.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Xe,p=new I,m=new qn,v=new I(1,1,1),y=new cd(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,_.compose(p,m,v));for(const x in l)if(x==="_COLOR_0"){const T=l[x];y.instanceColor=new ql(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);At.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const kd="glTF",Ta=12,ru={JSON:1313821514,BIN:5130562};class jv{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ta,s=new DataView(e,Ta);let r=0;for(;r<i;){const o=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===ru.JSON){const c=new Uint8Array(e,Ta+r,o);this.content=n.decode(c)}else if(l===ru.BIN){const c=Ta+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Yv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const u=$l[h]||h.toLowerCase();o[u]=r[h]}for(const h in e.attributes){const u=$l[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Xs[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}u(f)},o,c,pn,d)})})}}class $v{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Zv{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class Dd extends $a{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,p=-2*f+3*d,m=f-d,v=1-p,y=m-d+u;for(let x=0;x!==o;x++){const T=r[_+x+o],E=r[_+x+l]*h,A=r[g+x+o],R=r[g+x]*h;s[x]=v*T+y*E+p*A+m*R}return s}}const Jv=new qn;class Qv extends Dd{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Jv.fromArray(s).normalize().toArray(s),s}}const In={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ou={9728:dn,9729:wn,9984:Ou,9985:Dr,9986:Ca,9987:yi},lu={33071:Oi,33648:Vr,10497:Kn},$o={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$l={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ey={CUBICSPLINE:void 0,LINEAR:Ha,STEP:Va},Zo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ty(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new Re({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),a.DefaultMaterial}function ns(a,e,t){for(const n in t.extensions)a[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(a,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(a.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ny(a,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(a);const r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):a.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):a.attributes.normal;o.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):a.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(a.morphAttributes.position=h),i&&(a.morphAttributes.normal=u),s&&(a.morphAttributes.color=d),a.morphTargetsRelative=!0,a})}function iy(a,e){if(a.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)a.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(a.morphTargetInfluences.length===t.length){a.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)a.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sy(a){let e;const t=a.extensions&&a.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jo(t.attributes):e=a.indices+":"+Jo(a.attributes)+":"+a.mode,a.targets!==void 0)for(let n=0,i=a.targets.length;n<i;n++)e+=":"+Jo(a.targets[n]);return e}function Jo(a){let e="";const t=Object.keys(a).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+a[t[n]]+";";return e}function Zl(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ay(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const ry=new Xe;class oy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new gm(this.options.manager):this.textureLoader=new Mm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return ns(s,o,i),_i(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,r){n.load(Da.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=$o[i.type],o=Xs[i.componentType],l=i.normalized===!0,c=new o(i.count*r);return Promise.resolve(new Pt(c,r,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){const o=r[0],l=$o[i.type],c=Xs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,p;if(f&&f!==u){const m=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let y=t.cache.get(v);y||(_=new c(o,m*f,i.count*f/h),y=new Ip(_,f/h),t.cache.add(v,y)),p=new fc(y,l,d%f/h,g)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),p=new Pt(_,l,g);if(i.sparse!==void 0){const m=$o.SCALAR,v=Xs[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,T=new v(r[1],y,i.sparse.count*m),E=new c(r[2],x,i.sparse.count*l);o!==null&&(p=new Pt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,R=T.length;A<R;A++){const M=T[A];if(p.setX(M,E[A*l]),l>=2&&p.setY(M,E[A*l+1]),l>=3&&p.setZ(M,E[A*l+2]),l>=4&&p.setW(M,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let o=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,r=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(s.samplers||{})[r.sampler]||{};return h.magFilter=ou[d.magFilter]||wn,h.minFilter=ou[d.minFilter]||yi,h.wrapS=lu[d.wrapS]||Kn,h.wrapT=lu[d.wrapT]||Kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==dn&&h.minFilter!==wn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=i.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:r.mimeType});return l=o.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const p=new Wt(_);p.needsUpdate=!0,d(p)}),t.load(Da.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),_i(u,r),u.userData.mimeType=r.mimeType||ay(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[nt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(r);r=s.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new oa,ti.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new hd,ti.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Re}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let r;const o={},l=s.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){const u=i[nt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new oe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],pn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ft)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=yt);const h=s.alphaMode||Zo.OPAQUE;if(h===Zo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Zo.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Qe&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ye(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==Qe&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Qe){const u=s.emissiveFactor;o.emissive=new oe().setRGB(u[0],u[1],u[2],pn)}return s.emissiveTexture!==void 0&&r!==Qe&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ft)),Promise.all(c).then(function(){const u=new r(o);return s.name&&(u.name=s.name),_i(u,s),t.associations.set(u,{materials:e}),s.extensions&&ns(i,u,s),u})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return cu(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=sy(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=cu(new Lt,c,t),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?ty(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],p=r[f];let m;const v=c[f];if(p.mode===In.TRIANGLES||p.mode===In.TRIANGLE_STRIP||p.mode===In.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new kp(_,v):new ee(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===In.TRIANGLE_STRIP?m.geometry=au(m.geometry,ju):p.mode===In.TRIANGLE_FAN&&(m.geometry=au(m.geometry,Gl));else if(p.mode===In.LINES)m=new Op(_,v);else if(p.mode===In.LINE_STRIP)m=new gc(_,v);else if(p.mode===In.LINE_LOOP)m=new Bp(_,v);else if(p.mode===In.POINTS)m=new ja(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&iy(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),_i(m,s),p.extensions&&ns(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&ns(i,u[0],s),u[0];const d=new Ve;s.extensions&&ns(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(Xr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new to(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),r=i,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){o.push(u);const d=new Xe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new pc(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(r.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(_))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let v=0,y=d.length;v<y;v++){const x=d[v],T=f[v],E=g[v],A=_[v],R=p[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const M=n._createAnimationTracks(x,T,E,A,R);if(M)for(let b=0;b<M.length;b++)m.push(M[b])}return new jl(s,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)r.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ry)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new od:c.length>1?h=new Ve:c.length===1?h=c[0]:h=new At,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=r),_i(h,s),s.extensions&&ns(n,h,s),s.matrix!==void 0){const u=new Xe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Ve;n.name&&(s.name=i.createUniqueName(n.name)),_i(s,n),n.extensions&&ns(t,s,n);const r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(i.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof ti||d instanceof Wt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const r=[],o=e.name?e.name:e.uuid,l=[];Ui[s.path]===Ui.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ui[s.path]){case Ui.weights:c=ea;break;case Ui.rotation:c=ta;break;case Ui.position:case Ui.scale:c=na;break;default:switch(n.itemSize){case 1:c=ea;break;case 2:case 3:default:c=na;break}break}const h=i.interpolation!==void 0?ey[i.interpolation]:Ha,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+Ui[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Zl(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ta?Qv:Dd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ly(a,e,t){const n=e.attributes,i=new vn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=Zl(Xs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=Zl(Xs[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}a.boundingBox=i;const r=new ii;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=r}function cu(a,e,t){const n=e.attributes,i=[];function s(r,o){return t.getDependency("accessor",r).then(function(l){a.setAttribute(o,l)})}for(const r in n){const o=$l[r]||r.toLowerCase();o in a.attributes||i.push(s(n[r],o))}if(e.indices!==void 0&&!a.index){const r=t.getDependency("accessor",e.indices).then(function(o){a.setIndex(o)});i.push(r)}return at.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),_i(a,e),ly(a,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ny(a,e.targets,t):a})}const hu=["player","npc","wisp","chime","great_beacon","pine_tree","cypress_tree","rock_cluster","ruined_arch","windmill","boat","lantern_post","ember_shard","pergola","cottage","lighthouse","shipwreck","aqueduct","mother_tree","crystal_cluster","relic_chest","enemy_stalker","enemy_archer","enemy_golem","enemy_totem","boss_winter_lord"];function cy(a){const e=[];a.traverse(t=>{(t.isPointLight||t.isSpotLight)&&e.push(t),t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)});for(const t of e)t.removeFromParent()}async function hy(){const a=new Cv,e={};await Promise.all(hu.map(async n=>{try{const i=await a.loadAsync(`./models/${n}.glb`),s=i.scene;s.userData.animations=i.animations||[],cy(s),e[n]=s}catch(i){console.warn(`[modelLoader] "${n}.glb" yüklenemedi, null döndürülüyor.`,i),e[n]=null}}));const t={};for(const n of hu)t[n]=e[n]??null;return t}function so(a){let e=a>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function kn(a,e=0,t=255){return a<e?e:a>t?t:a}function fn(a,e,t){return a+(e-a)*t}function qi(a){const e=document.createElement("canvas");return e.width=a,e.height=a,e}function Cr(a,e,t){let n=Math.imul(a,374761393)+Math.imul(e,668265263)+Math.imul(t,2246822519)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function Rr(a,e){return(a%e+e)%e}function Ic(a,e,t,n,i){const s=a*t,r=e*n,o=Math.floor(s),l=Math.floor(r),c=s-o,h=r-l,u=c*c*(3-2*c),d=h*h*(3-2*h),f=Rr(o,t),g=Rr(o+1,t),_=Rr(l,n),p=Rr(l+1,n),m=Cr(f,_,i),v=Cr(g,_,i),y=Cr(f,p,i),x=Cr(g,p,i);return fn(fn(m,v,u),fn(y,x,u),d)}function an(a,e,t,n,i,s){let r=0,o=.5,l=0,c=t,h=n;for(let u=0;u<i;u++)r+=Ic(a,e,c,h,s+u*17)*o,l+=o,o*=.5,c*=2,h*=2;return r/l}function _s(a,e){const t=a.width,n=a.getContext("2d"),i=n.createImageData(t,t),s=i.data;let r=0;for(let o=0;o<t;o++){const l=o/t;for(let c=0;c<t;c++){const h=c/t,u=e(h,l,c,o);s[r++]=kn(u[0]),s[r++]=kn(u[1]),s[r++]=kn(u[2]),s[r++]=255}}n.putImageData(i,0,0)}function Nd(a,e){for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)e(t*a,n*a)}function uy(a,e){const t=a.width,n=a.getContext("2d"),i=n.getImageData(0,0,t,t),s=i.data;for(let r=0;r<t;r++)for(let o=0;o<t;o++){const l=e(o/t,r/t),c=(r*t+o)*4;s[c]=kn(s[c]*l),s[c+1]=kn(s[c+1]*l),s[c+2]=kn(s[c+2]*l)}n.putImageData(i,0,0)}function Ki(a){const e=new Jr(a);return e.wrapS=Kn,e.wrapT=Kn,e.colorSpace=Ft,e.anisotropy=8,e.needsUpdate=!0,e}function dy(){const e=qi(512),t=so(1001);_s(e,(i,s)=>{const r=an(i,s,4,4,4,11),o=an(i,s,32,32,2,23),l=kn(r*1.2+(o-.5)*.35,0,1);return[fn(56,124,l),fn(102,170,l),fn(38,72,l)]});const n=e.getContext("2d");n.lineCap="round";for(let i=0;i<2600;i++){const s=t()*512,r=t()*512,o=5+t()*9,l=-Math.PI/2+(t()-.5)*.9,c=t()>.5;n.strokeStyle=c?`rgba(${150+t()*40|0},${195+t()*30|0},${80+t()*30|0},0.35)`:`rgba(${30+t()*20|0},${70+t()*30|0},${25+t()*15|0},0.35)`,n.lineWidth=1+t()*1.2,Nd(512,(h,u)=>{n.beginPath(),n.moveTo(s+h,r+u),n.lineTo(s+h+Math.cos(l)*o,r+u+Math.sin(l)*o),n.stroke()})}return Ki(e)}function fy(){const e=qi(256),t=e.getContext("2d"),n=so(2002);t.fillStyle="#4a4742",t.fillRect(0,0,256,256);const i=4,s=256/i;for(let r=0;r<i;r++){const o=[];let l=0;for(;l<216;){const u=50+n()*60;o.push(u),l+=u}const c=256/(l+0);let h=0;for(let u=0;u<o.length;u++){const d=o[u]*c,f=128+(n()-.5)*44,g=(n()-.5)*14,_=r*s;t.fillStyle=`rgb(${kn(f+g)|0},${kn(f)|0},${kn(f-g)|0})`,t.fillRect(h+2,_+2,d-4,s-4),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(h+2,_+2,d-4,3),t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(h+2,_+s-6,d-4,4),h+=d}}return uy(e,(r,o)=>.82+.36*an(r,o,8,8,4,31)),Ki(e)}function py(){const e=qi(256),t=so(3003);_s(e,(i,s)=>{const r=an(i,s,4,4,4,41),o=an(i,s,40,40,2,43),l=kn(r*1.1+(o-.5)*.3,0,1);return[fn(122,172,l),fn(94,140,l),fn(60,98,l)]});const n=e.getContext("2d");for(let i=0;i<220;i++){const s=t()*256,r=t()*256,o=1+t()*3.2,l=o*(.6+t()*.5),h=t()>.45?80+t()*30:170+t()*40;n.fillStyle=`rgba(${h|0},${h*.88|0},${h*.7|0},0.7)`,Nd(256,(u,d)=>{n.beginPath(),n.ellipse(s+u,r+d,o,l,t()*Math.PI,0,Math.PI*2),n.fill()})}return Ki(e)}function my(){const e=qi(256),t=4,n=so(4004),i=[];for(let s=0;s<t;s++)i.push(.85+n()*.3);return _s(e,(s,r)=>{const o=Math.min(t-1,Math.floor(s*t)),l=s*t-Math.floor(s*t),c=an(s,r,2,3,3,51),h=.5+.5*Math.sin((c*5+s*36)*Math.PI*2),u=an(s,r,6,64,2,53);let d=.78+.22*h+(u-.5)*.25;d*=i[o];let f=1;l<.035||l>.965?f=.45:(l<.07||l>.93)&&(f=.8);const g=Ic(s,r,3,5,57)>.93?.8:1,_=d*f*g;return[150*_,104*_,62*_]}),Ki(e)}function gy(){const e=qi(256);return _s(e,(t,n)=>{const i=an(t,n,3,2,2,61)*.06,s=an(t+i,n,10,3,4,63),r=1-Math.abs(2*s-1),o=Math.pow(r,1.6),l=an(t,n,24,48,2,67),c=kn(o*.85+(l-.5)*.3,0,1);return[fn(44,122,c),fn(32,90,c),fn(24,62,c)]}),Ki(e)}function _y(){const e=qi(256);return _s(e,(t,n)=>{const i=an(t,n,5,5,5,71),s=.5+.5*Math.sin((n*6+i*2.2)*Math.PI*2),r=an(t,n,9,9,3,73),o=1-Math.pow(1-Math.abs(2*r-1),5)*.55,c=(.7+i*.5+(s-.5)*.14)*o;return[118*c,110*c,100*c]}),Ki(e)}function xy(){const e=qi(256);return _s(e,(t,n)=>{const i=an(t,n,4,4,3,81),s=an(t+i*.08,n-i*.08,7,7,3,83),r=Math.pow(1-Math.abs(2*s-1),6),o=an(t,n,2,2,2,85),l=fn(24,44,o)+r*120,c=fn(104,130,o)+r*105,h=fn(146,168,o)+r*70;return[l,c,h]}),Ki(e)}function vy(){const a=qi(256);return _s(a,(e,t)=>{const n=an(e,t,5,5,4,124),i=Ic(e,t,80,80,125),s=Math.pow(i,12)*28,r=190+n*55+s;return[r-7,r,Math.min(255,r+10)]}),Ki(a)}function yy(){return{grass:dy(),stone:fy(),path:py(),wood:my(),bark:gy(),rock:_y(),water:xy(),snow:vy()}}const Ut={camp:{x:0,z:78},chime_harbor:{x:-86,z:48},poyraz:{x:-78,z:53},chime_terrace:{x:88,z:42},defne:{x:79,z:47},chime_hollow:{x:84,z:-44},suna:{x:75,z:-38},chime_ruin:{x:-84,z:-46},demir:{x:-75,z:-40},summit:{x:0,z:-108},beacon:{x:0,z:-118}},uu=[{id:"chime_harbor",name:"Batık Fener Koyu Çanı",...Ut.chime_harbor},{id:"chime_terrace",name:"Altın Su Kemeri Çanı",...Ut.chime_terrace},{id:"chime_hollow",name:"Kristal Korusu Çanı",...Ut.chime_hollow},{id:"chime_ruin",name:"Gökyüzü Gözlemevi Çanı",...Ut.chime_ruin}],Pr=[{id:"idris",name:"Ocak Ustası İdris",x:-3.2,z:76.5,color:16758635},{id:"poyraz",name:"Poyraz",...Ut.poyraz,color:8251647,lookAt:Ut.chime_harbor},{id:"defne",name:"Defne",...Ut.defne,color:16754377,lookAt:Ut.chime_terrace},{id:"suna",name:"Suna",...Ut.suna,color:7797714,lookAt:Ut.chime_hollow},{id:"demir",name:"Demir",...Ut.demir,color:12953855,lookAt:Ut.chime_ruin}],Qo=[[-10,76],[12,69],[-25,55],[28,61],[-45,51],[-77,62],[-103,48],[-102,54],[-52,22],[53,25],[6,53],[0,23],[68,50],[98,45],[102,34],[117,48],[55,-19],[79,-26],[104,-53],[72,-63],[-58,-23],[-96,-37],[-81,-63],[5,-77]].map(([a,e],t)=>({id:"shard_"+String(t+1).padStart(2,"0"),x:a,z:e})),el=[["relic_compass",-102,54],["relic_waterfall",102,34],["relic_hammer",14,52],["relic_feather",96,-54],["relic_lens",-96,-56],["relic_crown",-24,-76]].map(([a,e,t])=>({id:a,x:e,z:t})),tl=[];function Lc(a=20260719){let e=a>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function rn(a,e){const t=wt(a,e);return Number.isFinite(t)?t:0}function ao(a,e){var i,s,r,o;const t=(a==null?void 0:a.x)??((i=a==null?void 0:a.pos)==null?void 0:i.x)??((s=a==null?void 0:a.position)==null?void 0:s.x)??e.x,n=(a==null?void 0:a.z)??((r=a==null?void 0:a.pos)==null?void 0:r.z)??((o=a==null?void 0:a.position)==null?void 0:o.z)??e.z;return{x:t,z:n}}function Ri(a,e,t=null){if(!a||typeof a!="object")return null;let n=null;for(const l of e)if(a[l]){n=a[l].scene||a[l];break}if(!n||typeof n.clone!="function")return null;const i=new Ve,s=n.clone(!0),r=[];s.traverse(l=>{(l.isPointLight||l.isSpotLight)&&r.push(l),l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0)});for(const l of r)l.removeFromParent();const o=new vn().setFromObject(s);if(!o.isEmpty()){const l=new I,c=new I;o.getSize(l),o.getCenter(c);let h=1;t&&l.y>.001&&(h=t/l.y,s.scale.multiplyScalar(h)),s.position.set(-c.x*h,-o.min.y*h,-c.z*h)}return i.add(s),i}function by(a){const e=a.stone||a.rock||null,t=a.wood||a.planks||null,n=a.bark||a.wood||null,i=a.plaster||a.stucco||null;return{stone:new Re({color:e?13817304:9343641,roughness:.88,metalness:.04,...e?{map:e}:{}}),stoneDark:new Re({color:e?10659758:6975609,roughness:.9,metalness:.05,...e?{map:e}:{}}),stoneWarm:new Re({color:e?15261648:11116174,roughness:.84,metalness:.03,...e?{map:e}:{}}),pathSlab:new Re({color:16777215,roughness:.86,metalness:.02,...e?{bumpMap:e,bumpScale:.06}:{}}),moss:new Re({color:5734474,roughness:.94,metalness:0}),wood:new Re({color:t?15455418:9134656,roughness:.85,metalness:.02,...t?{map:t}:{}}),woodDark:new Re({color:t?12757132:7031602,roughness:.88,metalness:.02,...t?{map:t}:{}}),woodWeathered:new Re({color:t?15063496:10258546,roughness:.88,metalness:.02,...t?{map:t}:{}}),campWood:new Re({color:9134656,roughness:.84,metalness:.02,...t?{bumpMap:t,bumpScale:.05}:{}}),campWoodDeep:new Re({color:7359793,roughness:.87,metalness:.02,...t?{bumpMap:t,bumpScale:.05}:{}}),bark:new Re({color:n?15785672:8084288,roughness:.92,metalness:0,...n?{map:n}:{}}),plaster:new Re({color:15392975,roughness:.85,metalness:.02,...i?{map:i}:{}}),terracotta:new Re({color:11687486,roughness:.78,metalness:.04}),sail:new Re({color:16182488,roughness:.85,metalness:0,side:yt}),bronze:new Re({color:12751691,roughness:.4,metalness:.56}),gold:new Re({color:15581794,roughness:.32,metalness:.62}),iron:new Re({color:4738391,roughness:.58,metalness:.38}),rope:new Re({color:12756601,roughness:.95,metalness:0}),soil:new Re({color:5717805,roughness:.98,metalness:0}),lanternGlass:new Re({color:16771243,emissive:16756285,emissiveIntensity:2.6,roughness:.2,metalness:0}),lanternHalo:new Qe({color:16761444,transparent:!0,opacity:.28,blending:Mt,depthWrite:!1}),lanternHaloSoft:new Qe({color:16754240,transparent:!0,opacity:.14,blending:Mt,depthWrite:!1}),pineLeafA:new Re({color:3038788,roughness:.88}),pineLeafB:new Re({color:3829836,roughness:.86}),cypressLeaf:new Re({color:2708543,roughness:.9}),bushA:new Re({color:3894844,roughness:.9}),bushB:new Re({color:5078338,roughness:.9}),ivy:new Re({color:3498549,roughness:.88}),reed:new Re({color:6061377,roughness:.9}),cattail:new Re({color:6043169,roughness:.95}),lilyPad:new Re({color:4158782,roughness:.75}),flowers:[new Re({color:14235738,roughness:.7}),new Re({color:16023456,roughness:.7}),new Re({color:16171843,roughness:.7}),new Re({color:10450152,roughness:.7}),new Re({color:16773332,roughness:.7})]}}function My(a,e,t,n,i,s){const{x:r,z:o}=ao(e,Ut.chime_harbor),l=Number.isFinite(e.y)?e.y:rn(r,o),c=e.id||"chime",h=e.name||e.title||e.label||c,u=new Ve;u.name=`chime_${c}`,u.position.set(r,l,o);const d=Math.atan2(t.x-r,t.z-o),f=new Ve;f.rotation.y=d,u.add(f);const g=Ri(n,[c,"chime","chime_shrine","shrine","bell_shrine"],4.3);let _=null;if(g)f.add(g);else{const z=new ee(new it(2.35,2.65,.36,8),i.stone);z.position.y=.18,z.castShadow=!0,z.receiveShadow=!0,f.add(z);const D=new ee(new it(1.75,1.98,.3,8),i.stoneWarm);D.position.y=.5,D.castShadow=!0,D.receiveShadow=!0,f.add(D);const Y=new it(.14,.18,2.9,8),te=new An(.42,.14,.42);for(let Ae=0;Ae<4;Ae++){const De=Ae*Math.PI/2+Math.PI/4,st=Math.cos(De)*1.15,je=Math.sin(De)*1.15,Ke=new ee(Y,i.stoneWarm);Ke.position.set(st,2.05,je),Ke.castShadow=!0,Ke.receiveShadow=!0,f.add(Ke);const k=new ee(te,i.stone);k.position.set(st,3.52,je),k.castShadow=!0,f.add(k)}const xe=new ee(new it(1.48,1.52,.2,8),i.woodDark);xe.position.y=3.62,xe.castShadow=!0,f.add(xe);const Ie=new ee(new Vt(2.05,.95,8),i.terracotta);Ie.position.y=4.18,Ie.castShadow=!0,Ie.receiveShadow=!0,f.add(Ie);const Be=new ee(new jn(.24,0),i.gold);Be.position.y=4.82,Be.castShadow=!0,f.add(Be);const j=new ee(new it(.42,.58,.9,8),i.stoneDark);j.position.y=1.08,j.castShadow=!0,j.receiveShadow=!0,f.add(j);const ne=new ee(new it(.62,.34,.36,10),i.bronze);ne.position.y=1.62,ne.castShadow=!0,f.add(ne);const ve=i.bronze.clone();_=new ee(new it(.26,.44,.72,12,1,!0),ve),_.material.side=yt,_.position.y=2.95,_.castShadow=!0,f.add(_);const re=new ee(new Et(.26,10,8,0,Math.PI*2,0,Math.PI*.5),i.gold);re.position.y=3.31,f.add(re);const Ee=new it(.028,.028,.65,6);for(let Ae=0;Ae<4;Ae++){const De=Ae*Math.PI/2,st=new ee(Ee,i.gold);st.position.set(Math.cos(De)*.25,2.48,Math.sin(De)*.25),f.add(st)}}const p=new Qe({color:16757560,transparent:!0,opacity:.92}),m=new ee(new Vt(.36,1.05,8),p);m.position.set(0,2.18,0),p.color.multiplyScalar(1.7);const v=new ee(new Vt(.19,.68,7),new Qe({color:16774072}));v.position.y=-.1,m.add(v),m.visible=!1,u.add(m);const y=new ua(16758861,0,20,1.5);y.position.set(r,l+2.8,o),y.castShadow=!1,a.add(y);const x=new Qe({color:7575733,transparent:!0,opacity:.28,side:yt,blending:Mt,depthWrite:!1}),T=new ee(new Xi(2.55,3.05,32),x);T.rotation.x=-Math.PI/2,T.position.y=.12,u.add(T);const E=new I(0,3.8,0),A=new I(t.x-r,t.y+5.7-l,t.z-o),R=new I((E.x+A.x)*.5,Math.max(E.y,A.y)+13.5,(E.z+A.z)*.5),M=new xc(E,R,A),b=new vc(M,40,.22,8,!1),P=new Qe({color:16765806,transparent:!0,opacity:.44,blending:Mt,depthWrite:!1,side:yt});P.color.multiplyScalar(2.1);const F=new ee(b,P);F.visible=!1,u.add(F),s.push({x:r,z:o,radius:1.55,yMin:l,yMax:l+4.4});const L=new Ve,N=new Re({color:9226479,emissive:2855365,emissiveIntensity:1.1,roughness:.25,transparent:!0,opacity:.72}),V=new ee(new En(2.15,.16,8,48),N);V.rotation.x=Math.PI/2,V.position.y=.9,L.add(V);for(let z=0;z<12;z++){const D=z*Math.PI/6,Y=new ee(new En(.22,.055,6,12),N);Y.position.set(Math.cos(D)*2.15,1.14,Math.sin(D)*2.15),Y.rotation.y=-D,L.add(Y)}u.add(L);const H={id:c,name:h,group:u,flameMesh:m,light:y,ringMesh:T,beamMesh:F,x:r,y:l,z:o,lit:!1,trialUnlocked:!1,setTrialUnlocked(z){H.trialUnlocked=!!z,L.visible=!H.trialUnlocked&&!H.lit},setLit(z){H.lit=!!z,L.visible=!H.trialUnlocked&&!H.lit,m.visible=H.lit,F.visible=H.lit,y.intensity=H.lit?3.8:0,H.lit?(x.color.setHex(16764771),x.opacity=.85,_&&(_.material.emissive.setHex(16751658),_.material.emissiveIntensity=.65)):(x.color.setHex(7575733),x.opacity=.28,_&&(_.material.emissive.setHex(0),_.material.emissiveIntensity=0))}};return H}function Sy(a,e,t,n,i,s){const r=e.x,o=e.z,l=rn(r,o),c=new Ve;c.name="greatBeacon",c.position.set(r,l,o);const h=Ri(n,["greatBeacon","great_beacon","beacon","lighthouse"],6.6);if(h)c.add(h);else{const M=new ee(new it(5.6,6.1,.42,16),i.stone);M.position.y=.21,M.receiveShadow=!0,M.castShadow=!0,c.add(M);const b=new ee(new it(3.4,3.8,.4,12),i.stoneWarm);b.position.y=.6,b.receiveShadow=!0,b.castShadow=!0,c.add(b);const P=new ee(new it(1.35,1.85,3.1,10),i.stoneWarm);P.position.y=2.3,P.castShadow=!0,P.receiveShadow=!0,c.add(P);const F=new ee(new it(1.48,1.48,.26,12),i.gold);F.position.y=3.88,F.castShadow=!0,c.add(F);const L=new it(.12,.16,1.9,6);for(let H=0;H<6;H++){const z=H*Math.PI*2/6,D=new ee(L,i.stoneDark);D.position.set(Math.cos(z)*1.12,4.78,Math.sin(z)*1.12),D.rotation.z=Math.cos(z)*.16,D.rotation.x=-Math.sin(z)*.16,D.castShadow=!0,c.add(D)}const N=new ee(new En(1.18,.15,8,24),i.bronze);N.rotation.x=Math.PI/2,N.position.y=5.65,N.castShadow=!0,c.add(N);const V=new ee(new En(.88,.08,8,24),i.gold);V.rotation.x=Math.PI/2,V.position.y=6.5,c.add(V)}const u=new Re({color:16766330,emissive:16754483,emissiveIntensity:.5,roughness:.15,metalness:.2}),d=new ee(new jn(.74,1),u);d.position.set(0,5.7,0),c.add(d);const f=new Qe({color:16769162,transparent:!0,opacity:.34,blending:Mt,depthWrite:!1,side:yt}),g=new ee(new it(.55,1.1,48,12,1,!0),f);g.position.set(0,29.5,0),g.visible=!1,c.add(g);const _=new ua(16763750,0,26,1.35);_.position.set(r,l+5.8,o),_.castShadow=!1,a.add(_);const p=new Qe({color:6211327,transparent:!0,opacity:.35,side:yt,blending:Mt,depthWrite:!1}),m=new ee(new Et(4.5,32,20,0,Math.PI*2,0,Math.PI*.58),p);m.position.y=.2,c.add(m);const v=[],y=new An(.72,2.35,.42),x=new jn(.28,0);for(let M=0;M<4;M++){const b=t[M],P=b?Math.atan2(b.z-o,b.x-r):M*Math.PI/2+Math.PI/4,F=4.65,L=Math.cos(P)*F,N=Math.sin(P)*F,V=new Ve;V.position.set(L,.35,N),V.rotation.y=-P+Math.PI/2;const H=new ee(y,i.stoneDark);H.position.y=1.18,H.castShadow=!0,H.receiveShadow=!0,V.add(H);const z=new Re({color:5008258,emissive:2113626,emissiveIntensity:.3,roughness:.25,metalness:.25}),D=new ee(x,z);D.scale.set(.75,1.55,.45),D.position.set(0,1.52,.24),V.add(D),c.add(V),v.push(D),s.push({x:r+L,z:o+N,radius:.52,yMin:l,yMax:l+2.8})}s.push({x:r,z:o,radius:1.85,yMin:l,yMax:l+7});let T=0,E=0,A=!1;function R(){if(A){m.visible=!1,g.visible=!0,f.opacity=.42,d.scale.setScalar(1.65),u.color.setHex(16774604),u.emissive.setHex(16763213),u.emissiveIntensity=4.2,_.color.setHex(16766589),_.intensity=12,_.distance=75;for(const F of v)F.material.color.setHex(16769412),F.material.emissive.setHex(16758578),F.material.emissiveIntensity=2.6;return}const M=Math.max(0,Math.min(4,Math.floor(T))),b=Math.max(0,Math.min(1,E)),P=M/4;m.visible=M<4,m.visible&&(p.opacity=Math.max(.06,.36-M*.085));for(let F=0;F<v.length;F++){const L=v[F];F<M?(L.material.color.setHex(16766835),L.material.emissive.setHex(16756014),L.material.emissiveIntensity=1.8+b*1.1):(L.material.color.setHex(5008258),L.material.emissive.setHex(2113626),L.material.emissiveIntensity=.25)}d.scale.setScalar(.85+P*.25+b*.55),u.color.setHex(b>.6?16771494:16766330),u.emissive.setHex(16754483),u.emissiveIntensity=.45+P*.9+b*3.1,_.color.setHex(16763750),_.intensity=b*(1.8*P+7.5),_.distance=24+P*14+b*28,g.visible=b>.8,f.opacity=Math.max(0,(b-.8)/.2)*.3}return R(),{group:c,coreMesh:d,beamMesh:g,ignited:!1,progress:0,light:_,barrierMesh:m,runeMeshes:v,x:r,y:l,z:o,setUnlockedCount(M){T=Number.isFinite(M)?M:0,R()},setUnlocked(M){this.setUnlockedCount(M?4:0)},setCharge(M){E=Number.isFinite(M)?Math.max(0,Math.min(1,M)):0,this.progress=E,R()},setIgnited(M){A=!!M,this.ignited=A,R()}}}function Ty(a,e,t,n,i){const s=e.x,r=e.z,o=rn(s,r),l=new Ve;l.name="campfire",l.position.set(s,o,r);const c=Ri(t,["campfire","camp_fire","firepit"],1.4);if(c)l.add(c);else{const L=new ee(new it(.75,.85,.14,12),new Re({color:3808274,emissive:15093012,emissiveIntensity:1.25,roughness:.95}));L.position.y=.07,l.add(L);const N=new Qs(.24,0);for(let D=0;D<11;D++){const Y=D/11*Math.PI*2,te=new ee(N,D%2===0?n.stone:n.stoneDark);te.position.set(Math.cos(Y)*.98,.14,Math.sin(Y)*.98),te.scale.set(1.15,.72,.95),te.rotation.set(D*.4,Y,D*.3),te.castShadow=!0,te.receiveShadow=!0,l.add(te)}const V=new it(.09,.11,1.38,8);for(let D=0;D<6;D++){const Y=D/6*Math.PI*2+.25,te=new ee(V,D%2===0?n.campWood:n.campWoodDeep);te.position.set(Math.cos(Y)*.22,.28,Math.sin(Y)*.22),te.rotation.z=Math.cos(Y)*1.15,te.rotation.x=Math.sin(Y)*1.15,te.castShadow=!0,te.receiveShadow=!0,l.add(te)}const H=new it(.24,.26,2.2,8),z=[{dx:-2.45,dz:1.15,rot:.55},{dx:2.3,dz:1.4,rot:-.62}];for(const D of z){const Y=new ee(H,n.campWood),te=rn(s+D.dx,r+D.dz)-o;Y.position.set(D.dx,te+.22,D.dz),Y.rotation.z=Math.PI/2,Y.rotation.y=D.rot,Y.castShadow=!0,Y.receiveShadow=!0,l.add(Y)}}const h=new Ve;h.position.set(0,.24,0);const u=new ee(new Et(.82,12,10),new Qe({color:16747051,transparent:!0,opacity:.22,blending:Mt,depthWrite:!1}));u.scale.set(1,1.18,1),u.position.y=.52,h.add(u);const d=new Qe({color:16739871,transparent:!0,opacity:.72,depthWrite:!1}),f=new ee(new Et(.42,10,8),d);f.scale.set(1.05,.85,1.05),f.position.y=.26,h.add(f);const g=new ee(new Vt(.46,1.24,11),d);g.position.y=.78,h.add(g);const _=new Vt(.24,.86,8),p=new Qe({color:16749099,transparent:!0,opacity:.74,depthWrite:!1});for(let L=0;L<3;L++){const N=L/3*Math.PI*2+.35,V=new ee(_,p);V.position.set(Math.cos(N)*.2,.52+L%2*.08,Math.sin(N)*.2),V.rotation.z=-Math.cos(N)*.22,V.rotation.x=Math.sin(N)*.22,h.add(V)}const m=new ee(new Vt(.32,.98,10),new Qe({color:16758845,transparent:!0,opacity:.86,depthWrite:!1}));m.position.y=.62,h.add(m);const v=new Ve;v.position.y=.22;const y=new Qe({color:16773549,transparent:!0,opacity:.94}),x=new ee(new Et(.22,9,8),y);x.scale.set(1,.9,1),v.add(x);const T=new ee(new Vt(.2,.64,9),y);T.position.y=.28,v.add(T),h.add(v),l.add(h);const E=new ua(16749629,3.6,22,1.45);E.position.set(s,o+1.45,r),E.castShadow=!1,a.add(E);const A=2.85,R=-2.15,M=rn(s+A,r+R)-o,b=new Ve;b.position.set(A,M,R);const P=new ee(new it(.09,.12,2.45,7),n.campWoodDeep);P.position.y=1.22,P.castShadow=!0,P.receiveShadow=!0,b.add(P);const F=[{target:Ut.summit,h:2.15},{target:Ut.chime_harbor,h:1.85},{target:Ut.chime_terrace,h:1.56}];for(const L of F){const N=Math.atan2(L.target.x-(s+A),L.target.z-(r+R)),V=new Ve;V.position.y=L.h,V.rotation.y=N;const H=new ee(new An(.12,.22,.88),n.campWood);H.position.z=.34,H.castShadow=!0,H.receiveShadow=!0,V.add(H);const z=new ee(new Vt(.14,.24,4),n.campWood);z.rotation.x=Math.PI/2,z.position.z=.88,V.add(z),b.add(V)}return l.add(b),i.push({x:s,z:r,radius:1.05,yMin:o,yMax:o+1.4}),i.push({x:s+A,z:r+R,radius:.28,yMin:o+M,yMax:o+M+2.5}),{group:l,light:E,flameMesh:h,innerFlame:v,x:s,y:o,z:r}}function wy(a,e,t){const n=Array.isArray(a.npcs)&&a.npcs.length>0?a.npcs:Pr,i=[];for(let s=0;s<n.length;s++){const r=Pr.find(m=>{var v;return m.id===((v=n[s])==null?void 0:v.id)})||Pr[s]||Pr[0],o=n[s]||r,{x:l,z:c}=ao(o,r),h=Number.isFinite(o.y)?o.y:rn(l,c),u=o.id||r.id||`npc_${s+1}`,d=o.color||r.color||9233151,f=new Ve;f.name=`npc_${u}`,f.position.set(l,h,c);const g=o.lookAt||r.lookAt||Ut.camp;f.rotation.y=Math.atan2(g.x-l,g.z-c);const _=Ri(e,[u,`npc_${u}`,"npc","spirit","keeper"],2.1);if(_)f.add(_);else{const m=new Re({color:d,emissive:d,emissiveIntensity:.45,transparent:!0,opacity:.82,roughness:.35}),v=new ee(new Vt(.54,1.55,10,1,!0),m);v.position.y=1.02,v.material.side=yt,f.add(v);const y=new ee(new it(.24,.38,.85,10),new Re({color:15661311,emissive:d,emissiveIntensity:.65,transparent:!0,opacity:.9,roughness:.25}));y.position.y=1.25,f.add(y);const x=new ee(new Et(.24,12,10),new Re({color:16777215,emissive:d,emissiveIntensity:.95,roughness:.2}));x.position.y=1.88,f.add(x);const T=new ee(new Vt(.32,.45,9),m);T.position.set(0,2.02,-.05),T.rotation.x=-.25,f.add(T);const E=new ee(new En(.46,.032,6,20),new Qe({color:d,transparent:!0,opacity:.72,blending:Mt,depthWrite:!1}));E.position.set(0,1.88,-.18),f.add(E);const A=new ee(new jn(.14,0),t.lanternGlass);A.position.set(.36,1.32,.32),f.add(A)}const p=new ee(new Xi(.42,.78,20),new Qe({color:d,transparent:!0,opacity:.32,side:yt,blending:Mt,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.08,f.add(p),i.push({id:u,group:f,x:l,y:h,z:c,bobOffset:s*2.15})}return i}function Ey(a,e,t,n){const i=Array.isArray(e.shards)&&e.shards.length>0?e.shards:Qo,s=new jn(.36,0),r=new En(.52,.028,6,20),o=[];for(let l=0;l<i.length;l++){const c=Qo[l]||Qo[0],h=i[l]||c,{x:u,z:d}=ao(h,c),f=h.id||c.id||`shard_${String(l+1).padStart(2,"0")}`,g=rn(u,d),_=n+.92,p=Number.isFinite(h.y)?h.y:Math.max(g,_)+1.15,m=new Re({color:16765286,emissive:16747546,emissiveIntensity:1.9,roughness:.18,metalness:.35}),v=new ee(s,m);v.name=`shard_${f}`,v.scale.set(.85,1.38,.85),v.position.set(u,p,d);const y=Ri(t,["shard","ember_shard","crystal"],.95);if(y)v.material.transparent=!0,v.material.opacity=0,y.position.y=-.45,y.traverse(T=>{if(!T.isMesh)return;const E=A=>{const R=A.clone();return R.emissive&&(R.emissive.setHex(16751648),R.emissiveIntensity=1.65),R};T.material=Array.isArray(T.material)?T.material.map(E):E(T.material)}),v.add(y);else{const T=new ee(r,new Qe({color:16762460,transparent:!0,opacity:.58,blending:Mt,depthWrite:!1}));T.rotation.x=Math.PI/2.4,v.add(T)}const x=Vi(16754232,.72,.22);v.add(x),a.add(v),o.push({id:f,mesh:v,group:v,x:u,y:p,z:d,baseY:p,collected:!1})}return o}function Ay(a,e,t,n){const i=Array.isArray(e.wisps)&&e.wisps.length>0?e.wisps:tl,s=new fs(.42,1),r=new Vt(.58,1.35,9,1,!0),o=new En(.62,.04,6,18),l=new Et(.068,6,6),c=new Qe({color:12777215}),h=[];for(let u=0;u<i.length;u++){const d=tl[u]||tl[0],f=i[u]||d,g=f.id||d.id||`wisp_${u+1}`,_=f.homeX??f.x??d.homeX,p=f.homeZ??f.z??d.homeZ,m=f.radius??d.radius??4.8,v=f.speed??d.speed??.85,y=f.angle??u*Math.PI*2/i.length,x=_+Math.cos(y)*m,T=p+Math.sin(y)*m,E=Math.max(rn(x,T),n+.45)+1.35,A=new Ve;A.name=`wisp_${g}`,A.position.set(x,E,T);const R=new Re({color:1979210,emissive:7070975,emissiveIntensity:1.25,roughness:.35,metalness:.18}),M=new ee(s,R);A.add(M);const b=Ri(t,["wisp","shadow_wisp","mist_shadow"],1.4);if(b)b.position.y=-.7,A.add(b);else{const P=new Qe({color:1979210,transparent:!0,opacity:.68,side:yt,depthWrite:!1}),F=new ee(r,P);F.position.y=-.35,F.rotation.x=Math.PI,A.add(F);const L=new ee(o,new Qe({color:7070975,transparent:!0,opacity:.42,blending:Mt,depthWrite:!1}));L.rotation.x=Math.PI/2,A.add(L);const N=new ee(l,c);N.position.set(-.14,.08,.36),A.add(N);const V=new ee(l,c);V.position.set(.14,.08,.36),A.add(V)}A.add(Vi(7070975,.85,.18)),a.add(A),h.push({id:g,group:A,coreMesh:M,homeX:_,homeZ:p,x,y:E,z:T,radius:m,speed:v,angle:y,state:"patrol",stunTimer:0,respawnTimer:0,isClimax:!!f.isClimax})}return h}function Cy(a){const e=new Ve,t=new ee(new it(.06,.09,2.75,7),a.iron);t.position.y=1.375,t.castShadow=!0,e.add(t);const n=new ee(new An(.08,.08,.65),a.iron);n.position.set(0,2.68,.28),n.castShadow=!0,e.add(n);const i=new ee(new it(.02,.02,.24,5),a.iron);i.position.set(0,2.54,.54),e.add(i);const s=new ee(new Vt(.22,.16,6),a.iron);s.position.set(0,2.38,.54),e.add(s);const r=new ee(new it(.14,.11,.3,6),a.lanternGlass);r.position.set(0,2.18,.54),e.add(r);const o=new ee(new Et(.55,10,8),a.lanternHalo);o.position.set(0,2.18,.54),e.add(o);const l=new ee(new Et(.92,10,8),a.lanternHaloSoft);return l.position.set(0,2.18,.54),e.add(l),e}function Vi(a,e,t=.25){return new ee(new Et(e,12,8),new Qe({color:a,transparent:!0,opacity:t,depthWrite:!1,blending:Mt}))}function St(a,e,t,n,i,s){const r=new ee(e,t);return r.position.set(n,i,s),r.castShadow=!t.transparent,r.receiveShadow=!0,a.add(r),r}function rt(a,e,t,n,i,s,r,o){return St(a,new An(s,r,o),e,t,n,i)}function Rt(a,e,t,n,i,s,r,o,l=12){return St(a,new it(s,r,o,l),e,t,n,i)}function It(a,e,t,n=rn(e,t)){const i=new Ve;return i.position.set(e,n,t),a.add(i),i}function Dn(a,e,t,n,i){const s=Ri(e,[t],n);return s?a.add(s):i(a),s}function Xt(a,e,t,n,i=4,s){const r=rn(e,t),o={x:e,z:t,radius:n,yMin:r,yMax:r+i,enabled:!0};return s&&(o.id=s),a.push(o),o}function cs(a,e,t,n,i){const s=new I(...t),r=new I(...n),o=r.clone().sub(s),l=s.clone().add(r).multiplyScalar(.5),c=Rt(a,e,l.x,l.y,l.z,i,i,o.length(),8);return c.quaternion.setFromUnitVectors(new I(0,1,0),o.normalize()),c}function Ry(a,e,t){const n=It(a,0,78,3.2);function i(l,c,h,u){rt(n,e.stone,l,.45,c,h,.9,u),rt(n,e.woodDark,l,1.25,c,h,.16,u);const d=Math.max(h,u),f=Math.ceil(d/1.15);for(let g=0;g<f;g++){const _=(g+.5)/f*d-d/2,p=l+(h>u?_:0),m=c+(u>h?_:0);rt(n,e.wood,p,1.12,m,.24,.8,.24),Xt(t,p,78+m,.63,1.6)}}i(-15,0,.7,32),i(15,0,.7,32),i(0,16,30,.7),i(-9.2,-16,11.6,.7),i(9.2,-16,11.6,.7);const s=[-1,1].map(l=>{const c=new Ve;c.position.set(l*3.4,0,-16),n.add(c);for(let h=0;h<7;h++)rt(c,e.wood,-l*(h+.5)*3.4/7,1.18,0,.45,2.35,.22);for(const h of[.55,1.75])rt(c,e.woodDark,-l*1.7,h,0,3.4,.22,.34);return{hinge:c,side:l}}),r=Xt(t,0,62,3.4,2.5,"courtyard_gate"),o=l=>{for(const{hinge:c,side:h}of s)c.rotation.y=-h*(l?Math.PI*.5:0);r.enabled=!l};o(!1);for(const l of[-9,9]){Rt(n,e.woodDark,l,1.15,5,.16,.22,2.3);const c=Rt(n,e.wood,l,1.6,5,.65,.65,.2);c.rotation.x=Math.PI/2;const h=Rt(n,e.terracotta,l,1.6,5.12,.2,.2,.035);h.rotation.x=Math.PI/2,Xt(t,l,83,.45,2.5)}return o}function Py(a,e,t,n){for(const[o,l,c]of[[-11,54,.2],[9,51,-.2],[-19,59,.6],[19,59,-.6]]){const h=It(a,o,l);h.rotation.y=c,Dn(h,e,"cottage",6.4,u=>{rt(u,t.stone,0,.35,0,7,.7,5.6),rt(u,t.plaster,0,2.05,0,6.6,3.4,5.2);const d=St(u,new it(0,4.9,2.9,4,1),t.terracotta,0,4.6,0);d.rotation.y=Math.PI/4,d.scale.z=.78,rt(u,t.woodDark,0,1.25,2.64,1.25,2.5,.12),rt(u,t.stoneWarm,2.1,4.7,-1.2,.85,2.8,.85)});for(const u of[-2.1,2.1])rt(h,t.lanternGlass,u,2,2.68,.82,1,.14),rt(h,t.woodDark,u,2,2.77,.11,1,.05);Xt(n,o,l,3.1,6.5)}const i=It(a,-8,59);Rt(i,t.stone,0,.45,0,1.4,1.5,.9),Rt(i,t.stoneDark,0,.94,0,.95,.95,.06);for(const o of[-1,1])rt(i,t.woodDark,o*1.2,1.5,0,.2,2.8,.2);rt(i,t.wood,0,2.8,0,3,.2,.3),Xt(n,-8,59,1.4);const s=It(a,24,53);Dn(s,e,"windmill",9,o=>{Rt(o,t.plaster,0,3.1,0,1.5,2.3,6.2),St(o,new Vt(2.2,2.5,10),t.terracotta,0,7.4,0)});const r=new Ve;r.position.set(0,6,2.35),s.add(r);for(let o=0;o<4;o++){const l=new Ve;l.rotation.z=o*Math.PI/2,r.add(l),rt(l,t.woodDark,0,1.75,0,.18,3.5,.18),rt(l,t.sail,.38,2.25,0,.85,2.1,.08)}return Xt(n,24,53,2.2,9),r}function Iy(a,e,t){const n=It(a,0,35,0);n.name="silver-creek-suspension-bridge";for(let i=0;i<26;i++)rt(n,e.woodWeathered,0,3.13,-12.5+i,8.4,.34,.96);for(const i of[-1,1]){const s=i*4.05;for(const r of[-12,-6,0,6,12])rt(n,e.woodDark,s,4.55,r,.24,2.6,.24),cs(n,e.rope,[s,4.45,r],[s,3.32,r],.045);for(let r=0;r<13;r++){const o=-13+r*2,l=c=>4.5+1.6*(c/13)**2;cs(n,e.rope,[s,l(o),o],[s,l(o+2),o+2],.075),cs(n,e.rope,[s,l(o),o],[s,3.35,o],.045),cs(n,e.rope,[s,3.9,o],[s,3.9,o+2],.055),Xt(t,s,35+o,.2,1.5)}for(const r of[-12,12])rt(n,e.woodDark,s,4.75,r,.48,3.3,.48)}}function Ly(a,e,t,n){const i=It(a,-103,48,0);for(let u=0;u<30;u++)rt(i,t.woodWeathered,-14.5+u,2.04,0,.97,.32,4.4);for(const u of[-1,1])for(let d=0;d<8;d++)Rt(i,t.woodDark,-14+d*4,.25,u*1.8,.2,.26,3.9);const s=It(a,-104,34);Dn(s,e,"lighthouse",15,u=>{Rt(u,t.stoneWarm,0,5.6,0,1.7,2.7,11.2);for(const d of[3,7.5])Rt(u,t.terracotta,0,d,0,2.35,2.5,1.2);Rt(u,t.stoneDark,0,11.3,0,2.6,2.6,.55),Rt(u,t.lanternGlass,0,12.6,0,1.7,1.7,2.2),St(u,new Vt(2.5,2.1,10),t.terracotta,0,14.5,0)});const r=Vi(16765834,2.5,.23);r.position.y=12.5,s.add(r),Xt(n,-104,34,2.8,15);const o=It(a,-102,54,.1),l=Dn(o,e,"shipwreck",4.2,u=>{const d=rt(u,t.woodDark,0,.15,0,5.8,1.5,12.8);d.rotation.z=.35;for(const g of[-1,1]){const _=rt(u,t.woodWeathered,g*2.7,1.15,0,.36,1.5,12.8);_.rotation.z=.28}const f=Rt(u,t.woodDark,2.2,1.65,-1,.16,.24,6.5);f.rotation.z=-.85});l&&(l.rotation.z=.24);for(let u=0;u<12;u++)rt(o,t.woodWeathered,0,.88,-5.5+u,4.6,.34,.96);const c=It(a,-119,55,.25),h=It(a,-112,65,.25);h.rotation.y=.8;for(const u of[c,h]){Dn(u,e,"boat",2.8,f=>{St(f,new Et(1,14,9,0,Math.PI*2,Math.PI/2,Math.PI/2),t.woodWeathered,0,.2,0).scale.set(1.4,.7,3),rt(f,t.wood,0,.16,0,2.5,.2,.5)}),rt(u,t.lanternGlass,0,1.1,1.8,.32,.45,.32);const d=Vi(16759381,.75);d.position.set(0,1.1,1.8),u.add(d)}return c}function Jl(a,e,t,n,i,s,r,o){const l=s/2,c=r-l;for(const u of[-1,1])Rt(a,e.stoneWarm,t+u*l,n+c/2,i,.42,.52,c);const h=St(a,new En(l,.42,8,24,Math.PI),e.stoneWarm,t,n+c,i);h.scale.z=o}function ky(a,e,t,n){for(let _=0;_<5;_++){const p=66+_*8,m=It(a,p,27);Dn(m,e,"aqueduct",12,v=>{Jl(v,t,0,0,0,6.5,5.8,2),rt(v,t.stone,0,6,0,8,.7,1.6),Jl(v,t,0,6.3,0,5.5,4.8,1.5),rt(v,t.stoneWarm,0,11.4,0,8,.9,2)});for(const v of[-3.25,3.25])Xt(n,p+v,27,.6,12)}const i=It(a,91,54);Dn(i,e,"pergola",4.8,_=>{for(const p of[-2.7,2.7])for(const m of[-2.7,2.7])rt(_,t.woodDark,p,2.1,m,.3,4.2,.3);for(let p=0;p<7;p++)rt(_,t.wood,0,4.3,-3+p,6.2,.24,.22)});const s=It(a,102,34,6.2);s.name="hidden-waterfall-cave";for(const _ of[-4.7,4.7])St(s,new Qs(1,0),t.stoneDark,1.6,2.5,_).scale.set(5.8,3.6,2.1),Xt(n,103.6,34+_,1.65,6);St(s,new Qs(1,0),t.stone,1.2,5.2,0).scale.set(6.6,1.85,5.8);const o=new Jr(document.createElement("canvas")),l=o.image;l.width=128,l.height=256;const c=l.getContext("2d");c.fillStyle="#4fa8bb",c.fillRect(0,0,128,256);const h=Lc(774);for(let _=0;_<170;_++)c.fillStyle=_%3===0?"rgba(255,255,255,0.8)":"rgba(185,241,255,0.45)",c.fillRect(h()*128,h()*256,1+h()*5,15+h()*85);o.wrapS=o.wrapT=Kn,o.colorSpace=Ft,o.repeat.set(2,1.6),o.needsUpdate=!0;const u=St(a,new Wi(9,12.2,6,12),new Re({map:o,color:12710911,emissive:4034984,emissiveIntensity:.65,transparent:!0,opacity:.74,side:yt,depthWrite:!1,roughness:.18}),109,6.1,34);u.rotation.y=Math.PI/2,u.name="waterfall";const d=new Qe({color:14942207,transparent:!0,opacity:.32,depthWrite:!1,blending:Mt}),f=[];for(let _=0;_<14;_++){const p=St(a,new Et(.65,8,6),d,110+h()*2,.2,30+h()*8);p.scale.set(1.8,.48,1.1),f.push(p)}const g=t.lilyPad;for(let _=0;_<16;_++){const p=h()*Math.PI*2,m=3+h()*4,v=117+Math.cos(p)*m,y=34+Math.sin(p)*m,x=Rt(a,g,v,.09,y,.52,.5,.06,10);x.rotation.y=p,_%3===0&&St(a,new fs(.17,0),t.flowers[1],v,.22,y)}return{waterfall:u,waterfallTex:o,foam:f}}function Dy(a,e,t,n){const i=It(a,96,-54);Dn(i,e,"mother_tree",17,l=>{Rt(l,t.bark,0,8.2,0,.9,2.1,8.1);for(const c of[-1,1])Rt(l,t.bark,c*2.05,2.25,0,.65,1.05,4.5,9),cs(l,t.bark,[c*2.05,.8,-1.4],[c*4.1,.15,-3.1],.64),cs(l,t.bark,[c*2.05,.8,1.4],[c*4.1,.15,3.1],.64);for(let c=0;c<9;c++){const h=c*Math.PI*2/9;cs(l,t.bark,[0,7,0],[Math.cos(h)*4.5,12,Math.sin(h)*4.5],.48),St(l,new fs(3.65,1),t.pineLeafB,Math.cos(h)*3.7,13.2,Math.sin(h)*3.7).scale.set(1.1,.8,1.1)}St(l,new fs(4.3,1),t.pineLeafA,0,12.7,0)}),Xt(n,94,-54,.95,17),Xt(n,98,-54,.95,17);const s=new Re({color:7536612,emissive:580277,emissiveIntensity:2.4,roughness:.18,metalness:.32}),r=new Re({color:6881226,emissive:1626030,emissiveIntensity:1.2,roughness:.5}),o=Lc(321);for(let l=0;l<17;l++){const c=l*Math.PI*2/17,h=7+o()*8,u=96+Math.cos(c)*h,d=-54+Math.sin(c)*h;if(Math.hypot(u-84,d+44)<4)continue;const f=It(a,u,d),g=2.3+o()*3,_=Dn(f,e,"crystal_cluster",g,m=>{for(let v=0;v<4;v++){const y=St(m,new it(0,.58,g*(v===0?1:.63),6),s,Math.cos(v*2)*.75,g*.3,Math.sin(v*2)*.75);y.rotation.z=(v-1.5)*.18}});_&&_.traverse(m=>{if(!m.isMesh)return;const v=y=>{const x=y.clone();return x.emissive&&(x.emissive.setHex(578730),x.emissiveIntensity=1.6),x};m.material=Array.isArray(m.material)?m.material.map(v):v(m.material)});const p=Vi(2424019,1.8,.18);p.position.y=1.5,f.add(p),Xt(n,u,d,.8,g)}for(let l=0;l<20;l++){const c=o()*Math.PI*2,h=12+o()*15,u=88+Math.cos(c)*h,d=-44+Math.sin(c)*h,f=It(a,u,d),g=1.2+o()*2.1;Rt(f,t.stoneWarm,0,g/2,0,.19,.3,g),St(f,new Et(g*.54,10,7,0,Math.PI*2,0,Math.PI/2),r,0,g,0);const _=Vi(2686927,g*.75,.13);_.position.y=g,f.add(_)}}function Ny(a,e,t,n){const i=It(a,-90,-53);Rt(i,t.stone,0,-.09,0,8,8.3,.22,32);for(let l=0;l<8;l++){const c=l*Math.PI/4,h=Math.cos(c)*6.4,u=Math.sin(c)*6.4;Rt(i,t.stoneWarm,h,2.45,u,.43,.56,4.9),Rt(i,t.stone,h,4.9,u,.7,.7,.3),Xt(n,-90+h,-53+u,.65,5.1)}const s=It(a,-97,-46);Dn(s,e,"ruined_arch",7,l=>Jl(l,t,0,0,0,6,7,1.5));const r=new Ve;r.position.set(0,8,0),i.add(r),Rt(i,t.bronze,0,2,0,.65,1.35,4);const o=[];for(let l=0;l<3;l++){const c=St(r,new En(3.1+l*.55,.13,10,64),t.bronze,0,0,0);c.rotation.set(l===1?Math.PI/2:0,l===2?Math.PI/2:0,0);for(let h=0;h<12;h++){const u=h*Math.PI/6,d=St(c,new An(.18,.56,.15),t.gold,Math.cos(u)*(3.1+l*.55),Math.sin(u)*(3.1+l*.55),0);d.rotation.z=u-Math.PI/2}o.push(c)}for(let l=0;l<8;l++){if(l===3||l===4)continue;const c=-106-l*2.2,h=-57;rt(a,t.stone,c,rn(c,h)+.35,h,2.1,.7,3.6)}return Xt(n,-90,-53,1.4,4),o}function Uy(a,e,t){const n=It(a,0,-108,18.5),i=St(n,new Qr(26,96),e.stoneWarm,0,.018,0);i.rotation.x=-Math.PI/2;for(const s of[9,16,24.7]){const r=St(n,new Xi(s-.15,s+.15,96),e.stoneDark,0,.035,0);r.rotation.x=-Math.PI/2}for(let s=0;s<16;s++){const r=s*Math.PI*2/16,o=Math.cos(r)*24,l=Math.sin(r)*24;l>20&&Math.abs(o)<10||(Rt(n,e.stoneDark,o,1.4,l,.5,.8,2.8,6),St(n,new jn(.36),e.lanternGlass,o,3,l),Xt(t,o,l-108,.82,3.5))}for(let s=-62;s>=-84;s-=2.5)for(const r of[-8.8,8.8])rt(a,e.stone,r,rn(r,s)+.2,s,.7,.4,2.4)}function Fy(a,e,t,n){return(Array.isArray(e.relics)?e.relics:el).map((s,r)=>{const{x:o,z:l}=ao(s,el[r%el.length]),c=Number.isFinite(s.y)?s.y:rn(o,l),h=It(a,o,l,c),u=s.id||"relic_"+(r+1);h.name=u;const d=new Ve;d.position.set(0,.72,-.42),h.add(d);const f=Ri(t,["relic_chest"],1.1),g=new Ve;h.add(g),rt(g,n.woodDark,0,.38,0,1.55,.76,.91);for(const v of[-.63,.63])rt(g,n.gold,v,.38,0,.13,.78,.95);rt(d,n.wood,0,.16,.42,1.65,.34,.95);for(const v of[-.63,.63])rt(d,n.gold,v,.17,.42,.14,.36,.98);rt(d,n.gold,0,.05,.92,.25,.32,.1),f&&h.add(f);const _=Vi(16764772,1.15,.23);_.position.y=.62,h.add(_);const p=St(h,new Xi(.9,1.25,32),new Qe({color:16761943,transparent:!0,opacity:.55,side:yt,depthWrite:!1,blending:Mt}),0,.055,0);p.rotation.x=-Math.PI/2;const m={id:u,group:h,x:o,y:c,z:l,opened:!1,setOpened(v){m.opened=!!v,f&&(f.visible=!m.opened),g.visible=!f||m.opened,d.visible=!f||m.opened,d.rotation.x=m.opened?-1.25:0,_.visible=!m.opened,p.visible=!m.opened}};return m.setOpened(!!s.opened),m})}function Oy(a,e,t,n,i){const s=Lc(551987),r=[13933376,13195056,15251542].map(f=>new Re({color:f,roughness:.85})),o=new fs(1,1),l=new Vt(1.8,4.5,7),c=new it(.18,.35,3.2,8),h=new Qs(1,0);function u(f,g){return Math.abs(f)<14&&g>-90&&g<95||i.some(_=>Math.hypot(f-_.x,g-_.z)<_.radius)||Math.abs(g-35)<13&&Math.abs(f)<75}let d=0;for(let f=0;f<900&&d<105;f++){const g=s()*Math.PI*2,_=18+Math.sqrt(s())*115,p=Math.cos(g)*_,m=Math.sin(g)*_,v=rn(p,m);if(v<1.1||u(p,m)||n.some(E=>Math.hypot(p-E.x,m-E.z)<E.radius+2.4))continue;const y=It(a,p,m,v),x=5+s()*4;if(p>47&&m>3){Rt(y,t.bark,0,x*.27,0,.22,.44,x*.54);for(let E=0;E<4;E++)St(y,o,r[(f+E)%3],Math.cos(E*2)*1.2,x*.68+.6*(E%2),Math.sin(E*2)*1.3).scale.set(1.8,2.1,1.8)}else{const E=f%3===0?"cypress_tree":"pine_tree";Dn(y,e,E,x,A=>{St(A,c,t.bark,0,1.6,0),St(A,l,t.pineLeafA,0,3.8,0).scale.set(1,x/6,1)})}Xt(n,p,m,.45,x),d++}for(let f=0;f<65;f++){const g=s()*Math.PI*2,_=30+Math.sqrt(s())*111,p=Math.cos(g)*_,m=Math.sin(g)*_,v=rn(p,m);if(v<.4||u(p,m)||n.some(T=>Math.hypot(p-T.x,m-T.z)<T.radius+1.3))continue;const y=It(a,p,m,v),x=.8+s()*1.9;Dn(y,e,"rock_cluster",x,T=>{St(T,h,t.stoneDark,0,x*.35,0).scale.set(x*.75,x*.65,x*.57)}),Xt(n,p,m,x*.63,x)}for(const[f,g]of[[-5,60],[5,60],[-6,50],[6,50],[-21,57],[21,57],[-71,48],[-94,46],[75,41],[96,48],[77,-47],[-76,-50],[-10,-73],[10,-73]]){const _=It(a,f,g),p=Ri(e,["lantern_post"],2.9);if(_.add(p||Cy(t)),p){const m=Vi(16760153,.75,.23);m.position.y=2.2,_.add(m)}Xt(n,f,g,.25,2.9)}}function By(a,e={},t={},n={}){const i=by(n),s=[],r={...Ut.beacon,y:rn(Ut.beacon.x,Ut.beacon.z)},o=Array.isArray(t.chimes)&&t.chimes.length?t.chimes.slice(0,4):uu,l=uu.map((T,E)=>{const A=o.find(M=>M.id===T.id)||o[E]||T,R=My(a,{...T,...A},r,e,i,s);return a.add(R.group),R.setTrialUnlocked(!!A.trialUnlocked),R.setLit(!!A.lit),R}),c=Sy(a,Ut.beacon,l,e,i,s);a.add(c.group);const h=Ty(a,Ut.camp,e,i,s);a.add(h.group);const u=wy(t,e,i);for(const T of u)a.add(T.group);const d=Ey(a,t,e,Ot),f=Fy(a,t,e,i),g=Ay(a,t,e,Ot),_=Ry(a,i,s),p=Py(a,e,i,s);Iy(a,i,s);const m=Ly(a,e,i,s),v=ky(a,e,i,s);Dy(a,e,i,s);const y=Ny(a,e,i,s);Uy(a,i,s);const x=[{x:0,z:78,radius:24},{x:0,z:55,radius:30},{x:-104,z:48,radius:27},{x:88,z:42,radius:31},{x:96,z:-54,radius:26},{x:-90,z:-53,radius:21},{x:0,z:-108,radius:30},...[...l,...u,...d,...f].map(T=>({x:T.x,z:T.z,radius:3.5}))];return Oy(a,e,i,s,x),{colliders:s,chimes:l,greatBeacon:c,campfire:h,npcs:u,shards:d,relics:f,wisps:g,setCourtyardGateOpen:_,windmillBlades:p,boat:m,astrolabeRings:y,...v}}function xi(a){return a<0?0:a>1?1:a}function gi(a,e,t){return a+(e-a)*t}function rs(a,e,t){const n=xi((t-a)/(e-a));return n*n*(3-2*n)}function kc(a){let e=a>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function zy(a,e,t,n,i,s){const r=i-t,o=s-n,l=r*r+o*o||1,c=xi(((a-t)*r+(e-n)*o)/l),h=t+r*c,u=n+o*c;return Math.hypot(a-h,e-u)}function wa(a){return a?a.isObject3D?a:a.group||a.root||a.mesh||a.object||a.object3D||a.model||null:null}function Vy(a="#ffffff",e="rgba(255, 225, 160, 0.55)"){const n=document.createElement("canvas");n.width=64,n.height=64;const i=n.getContext("2d"),s=i.createRadialGradient(64*.5,64*.5,0,64*.5,64*.5,64*.5);s.addColorStop(0,a),s.addColorStop(.32,e),s.addColorStop(.7,"rgba(255, 200, 130, 0.14)"),s.addColorStop(1,"rgba(255, 200, 130, 0.0)"),i.fillStyle=s,i.fillRect(0,0,64,64);const r=new Jr(n);return r.colorSpace=Ft,r.needsUpdate=!0,r}function Hy(a){try{const e=a&&a.image;if(!e||!e.width||!e.height)return null;const t=Math.min(e.width,256),n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d");i.drawImage(e,0,0,t,t);const s=i.getImageData(0,0,t,t),r=s.data;for(let l=0;l<r.length;l+=4){const c=(.299*r[l]+.587*r[l+1]+.114*r[l+2])/255,h=Math.round(gi(218,255,xi((c-.15)/.6)));r[l]=h,r[l+1]=h,r[l+2]=h,r[l+3]=255}i.putImageData(s,0,0);const o=new Jr(n);return o.wrapS=Kn,o.wrapT=Kn,o.repeat.set(24,24),o.colorSpace=Ft,o.anisotropy=4,o.needsUpdate=!0,o}catch{return null}}function Gy(a){const e=new Wi(360,360,220,220);e.rotateX(-Math.PI/2);const t=e.attributes.position;for(let v=0;v<t.count;v++){const y=t.getX(v),x=t.getZ(v);t.setY(v,Id(y,x))}e.computeVertexNormals();const n=e.attributes.normal,i=new Float32Array(t.count*3),s=new oe(14338717),r=new oe(11052428),o=new oe(4750200),l=new oe(9014930),c=new oe(12967143),h=new oe(11772295),u=new oe,d=new oe,f=[[0,62,0,48],[0,22,0,-62],[0,55,-86,48],[0,55,88,42],[0,-14,-84,-46],[0,-14,84,-44],[-54,35,-84,-46],[54,35,84,-44]];for(let v=0;v<t.count;v++){const y=t.getX(v),x=t.getY(v),T=t.getZ(v),E=n.getY(v);if(d.setHex(Pc(y,T).baseColor),u.copy(d),x<1.15&&(u.copy(o).lerp(r,rs(-2.5,0,x)),u.lerp(s,rs(0,.6,x)),u.lerp(d,rs(.65,1.15,x))),x>.45){let R=1/0;for(const[M,b,P,F]of f)R=Math.min(R,zy(y,T,M,b,P,F));u.lerp(h,(1-rs(1.3,3.3,R))*.6),u.lerp(l,1-rs(.58,.88,E)),T<-78&&x>8&&u.lerp(c,rs(8,17,x)*.84),(Math.hypot(y,T+108)<=26||Math.abs(y)<9&&T<=-62&&T>=-84)&&u.lerp(l,.85)}const A=.94+.07*Math.sin(y*.31+T*.27)+.04*Math.cos(T*.69-y*.22);i[v*3]=u.r*A,i[v*3+1]=u.g*A,i[v*3+2]=u.b*A}e.setAttribute("color",new Pt(i,3));const g=Hy(a.grass);g&&g.repeat.set(55,55);const _=a.grass.clone();_.repeat.set(48,48);const p=new Re({vertexColors:!0,map:g,bumpMap:_,bumpScale:.15,roughness:.94}),m=new ee(e,p);return m.name="island-terrain",m.receiveShadow=!0,m}function Wy(a){const e=new Wi(520,520,84,84);e.rotateX(-Math.PI/2);const t=e.attributes.position,n=new Float32Array(t.count*2),i=new Float32Array(t.count*3),s=new oe(7509445),r=new oe(10420191),o=new oe;for(let u=0;u<t.count;u++){n[u*2]=t.getX(u),n[u*2+1]=t.getZ(u);const d=Math.hypot(t.getX(u),t.getZ(u));o.copy(s).lerp(r,1-rs(142,185,d)),i[u*3]=o.r,i[u*3+1]=o.g,i[u*3+2]=o.b}e.setAttribute("color",new Pt(i,3));let l=null;a&&a.water&&(l=a.water.clone(),l.repeat.set(64,64),l.needsUpdate=!0);const c=new Re({color:new oe(3835038),vertexColors:!0,emissive:new oe(1058614),emissiveIntensity:.26,map:l||null,roughness:.16,metalness:.22,transparent:!0,opacity:.82}),h=new ee(e,c);return h.name="island-water",h.position.y=Ot,h.receiveShadow=!0,h.userData.baseXZ=n,h.userData.waterTex=l,h}function Xy(){const a=new Et(340,32,24),e=new sn({side:un,depthWrite:!1,fog:!1,uniforms:{uWarmth:{value:0},uSunDir:{value:new I(.55,.35,-.75).normalize()},uTime:{value:0},uClimax:{value:0}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uWarmth;
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform float uClimax;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, -0.2, 1.0);
        float up = clamp(dir.y, 0.0, 1.0);

        // Soğuk arduvaz-mavi alacakaranlık paleti (uWarmth = 0)
        vec3 coldZenith  = vec3(0.10, 0.16, 0.26);
        vec3 coldMid     = vec3(0.24, 0.35, 0.47);
        vec3 coldHorizon = vec3(0.45, 0.57, 0.66);

        // Sıcak altın bahar şafağı paleti (uWarmth = 1)
        vec3 warmZenith  = vec3(0.24, 0.50, 0.78);
        vec3 warmMid     = vec3(0.84, 0.64, 0.50);
        vec3 warmHorizon = vec3(1.00, 0.85, 0.62);

        vec3 zenith  = mix(coldZenith,  warmZenith,  uWarmth);
        vec3 midCol  = mix(coldMid,     warmMid,     uWarmth);
        vec3 horizon = mix(coldHorizon, warmHorizon, uWarmth);

        // Dikey gökyüzü geçişi
        float tMid = smoothstep(0.0, 0.32, up);
        float tTop = smoothstep(0.22, 0.85, up);
        vec3 sky = mix(horizon, midCol, tMid);
        sky = mix(sky, zenith, tTop);

        // Ufuk altı yumuşak kararma (okyanus arkası)
        float below = smoothstep(0.0, -0.18, h);
        sky = mix(sky, horizon * 0.55, below);

        // Güneş diski ve atmosferik hale
        vec3 sDir = normalize(uSunDir);
        float sunDot = max(dot(dir, sDir), 0.0);
        float sunHalo = pow(sunDot, 6.0) * (0.28 + 0.42 * uWarmth);
        float sunCore = pow(sunDot, 96.0) * (0.35 + 0.95 * uWarmth);
        float sunDisc = smoothstep(0.9972, 0.9992, sunDot) * (0.4 + 0.8 * uWarmth);

        vec3 haloColor = mix(vec3(0.68, 0.78, 0.88), vec3(1.00, 0.78, 0.46), uWarmth);
        vec3 coreColor = mix(vec3(0.85, 0.92, 0.98), vec3(1.00, 0.95, 0.78), uWarmth);
        sky += haloColor * sunHalo + coreColor * (sunCore + sunDisc);

        // İnce, yavaş süzülen yüksek bulut şeritleri
        if (up > 0.03) {
          vec2 uv = dir.xz / (up + 0.22);
          float drift = uTime * 0.014;
          float c1 = sin(uv.x * 1.4 + drift) * cos(uv.y * 1.1 - drift * 0.7);
          float c2 = sin(uv.x * 2.9 - uv.y * 2.1 + drift * 1.3) * 0.5;
          float cloud = smoothstep(0.25, 0.88, (c1 + c2) * 0.5 + 0.45);
          cloud *= smoothstep(0.03, 0.22, up) * (1.0 - smoothstep(0.62, 0.95, up));
          vec3 cloudCol = mix(vec3(0.50, 0.60, 0.70), vec3(1.00, 0.89, 0.74), uWarmth);
          sky = mix(sky, cloudCol, cloud * 0.28);
        }

        // Alacakaranlık yıldızları (şafak söktükçe kaybolur)
        float starVis = (1.0 - smoothstep(0.05, 0.65, uWarmth)) * smoothstep(0.16, 0.55, up);
        if (starVis > 0.01) {
          vec2 sg = floor(dir.xz / (up + 0.15) * 42.0);
          float rnd = hash21(sg);
          float twinkle = 0.6 + 0.4 * sin(uTime * 2.4 + rnd * 40.0);
          float star = step(0.993, rnd) * twinkle * starVis;
          sky += vec3(0.82, 0.90, 1.0) * star * 0.75;
        }

        // Son Tutuşturma (climax) sırasında ufukta nabız atan kor kızıllığı
        if (uClimax > 0.01) {
          float pulse = 0.5 + 0.5 * sin(uTime * 3.4);
          float rim = (1.0 - smoothstep(0.0, 0.42, up)) * uClimax;
          sky += vec3(0.42, 0.16, 0.08) * rim * (0.35 + 0.35 * pulse);
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `}),t=new ee(a,e);return t.name="sky-dome",t.frustumCulled=!1,t}function qy(a){const t=kc(9001),n=new Float32Array(330),i=[];for(let l=0;l<110;l++){let c=0,h=0,u=1;for(let f=0;f<10;f++){const g=t()*Math.PI*2,_=6+Math.sqrt(t())*(io-14);if(c=Math.cos(g)*_,h=Math.sin(g)*_,u=wt(c,h),u>Ot+.6)break}const d=Math.max(u,Ot+.5)+.7+t()*2.8;n[l*3]=c,n[l*3+1]=d,n[l*3+2]=h,i.push({bx:c,by:d,bz:h,radius:1.4+t()*2.8,speed:.3+t()*.55,bobSpeed:.9+t()*1.1,phase:t()*Math.PI*2})}const s=new Lt;s.setAttribute("position",new Pt(n,3));const r=new oa({color:14677372,size:.55,map:a,transparent:!0,opacity:.85,depthWrite:!1,blending:Mt,sizeAttenuation:!0}),o=new ja(s,r);return o.name="fireflies",o.frustumCulled=!1,o.userData={meta:i,baseSize:.55},o}function Ky(a,e){const n=kc(9002),i=new Float32Array(288),s=new Float32Array(288),r=[],o=e&&(e.points||e.WORLD_POINTS)||{},l=o.camp||{x:0,z:78},c=o.summit||{x:0,z:-108},h=wt(l.x,l.z)+.4,u=wt(c.x,c.z)+1.2,d=new oe(16745523),f=new oe(16766059),g=new oe;for(let v=0;v<96;v++){const y=v>=48,x=y?c.x:l.x,T=y?c.z:l.z,E=y?u:h,A=y?5.2:2.1,R=n(),M=y?12+n()*8:5+n()*4.5,b=n()*Math.PI*2,P=n()*A;i[v*3]=x+Math.cos(b)*P,i[v*3+1]=E+R*M,i[v*3+2]=T+Math.sin(b)*P,g.copy(d).lerp(f,n()),s[v*3]=g.r,s[v*3+1]=g.g,s[v*3+2]=g.b,r.push({isSummit:y,ox:x,oy:E,oz:T,spread:A,angle:b,dist:P,life:R,speed:.12+n()*.16,maxHeight:M,swirl:(n()-.5)*1.4,phase:n()*Math.PI*2})}const _=new Lt;_.setAttribute("position",new Pt(i,3)),_.setAttribute("color",new Pt(s,3));const p=new oa({size:.42,map:a,vertexColors:!0,transparent:!0,opacity:.82,depthWrite:!1,blending:Mt,sizeAttenuation:!0}),m=new ja(_,p);return m.name="ember-particles",m.frustumCulled=!1,m.userData={meta:r,baseSize:.42},m}function jy(a,e){const n=kc(9003),i=new Float32Array(450),s=new Float32Array(450),r=[],l=(e&&(e.points||e.WORLD_POINTS)||{}).summit||{x:0,z:-108},c=[new oe(16769156),new oe(16755036),new oe(16743782),new oe(16763284)];for(let f=0;f<150;f++){const g=f<82.5;let _,p;if(g){const T=n()*Math.PI*2,E=2+Math.sqrt(n())*22;_=l.x+Math.cos(T)*E,p=l.z+Math.sin(T)*E}else{const T=n()*Math.PI*2,E=4+Math.sqrt(n())*(io-10);_=Math.cos(T)*E,p=Math.sin(T)*E}const m=Math.max(wt(_,p),Ot)+.5,v=18+n()*24,y=n();i[f*3]=_,i[f*3+1]=m+y*v,i[f*3+2]=p;const x=c[Math.floor(n()*c.length)];s[f*3]=x.r,s[f*3+1]=x.g,s[f*3+2]=x.b,r.push({bx:_,bz:p,baseY:m,heightSpan:v,progress:y,riseSpeed:.065+n()*.085,swayAmp:.8+n()*2.2,swayFreq:.7+n()*1.1,phase:n()*Math.PI*2})}const h=new Lt;h.setAttribute("position",new Pt(i,3)),h.setAttribute("color",new Pt(s,3));const u=new oa({size:.62,map:a,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Mt,sizeAttenuation:!0}),d=new ja(h,u);return d.name="petal-particles",d.visible=!1,d.frustumCulled=!1,d.userData={meta:r,baseSize:.62},d}function Yy(a,e,t={},n={}){const i=yy(),s=Vy(),r=Gy(i);a.add(r);const o=Wy(i);a.add(o);const l=Xy();a.add(l);const c=new _m(10271961,5661800,.86);c.position.set(0,60,0),a.add(c);const h=new _d(12770546,1.06);h.position.set(42,32,-38),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.camera.near=6,h.shadow.camera.far=420;const u=160;h.shadow.camera.left=-u,h.shadow.camera.right=u,h.shadow.camera.top=u,h.shadow.camera.bottom=-u,h.shadow.bias=-5e-4,h.shadow.normalBias=.04,a.add(h),a.add(h.target);const d=new dc(7770794,.006);a.fog=d,a.background=d.color.clone();const f=qy(s),g=Ky(s,n),_=jy(s,n);a.add(f,g,_);const p=By(a,t,n,i),m=new ua(16755268,0,20,2);m.name="combatFlashLight",a.add(m);let v=0,y=0,x=0;function T(Ke,k,kt,Ne=16755268,Ue=6,me=.35){m.position.set(Ke,k,kt),m.color.setHex(Ne),y=Math.max(0,me),v=y,x=Math.max(0,Ue),m.intensity=y>0?x:0}function E(Ke){e.compile(a,Ke)}let A=1,R=.006,M=0,b=0,P=0,F=!1,L=2048;const N=new oe(12244718),V=new oe(16764059),H=new oe(16770739),z=new oe,D=new oe(10206168),Y=new oe(14675966),te=new oe(5596264),xe=new oe(8746584),Ie=new oe(7770794),Be=new oe(12233125),j=new oe(15454893),ne=new oe,ve=new oe(3107973),re=new oe(4957624),Ee=new oe(794670),Ae=new oe(2900536),De=new I;function st(Ke){const k=Ke==="low"||Ke==="medium"||Ke==="high"?Ke:"high",kt=typeof window<"u"&&window.devicePixelRatio?window.devicePixelRatio:1;let Ne=2,Ue=!0,me=2048,qe=1;k==="low"?(Ne=1,Ue=!1,me=512,A=1.15,qe=.85):k==="medium"?(Ne=1.5,Ue=!0,me=1024,A=1,qe=1):(Ne=2,Ue=!0,me=2048,A=.92,qe=1.08),e&&(e.setPixelRatio(Math.min(kt,Ne)),e.shadowMap&&(e.shadowMap.enabled=Ue,e.shadowMap.needsUpdate=!0)),h.castShadow=Ue,me!==L&&(L=me,h.shadow.mapSize.set(me,me),h.shadow.map&&(h.shadow.map.dispose(),h.shadow.map=null)),d.density=R*A,f.material.size=f.userData.baseSize*qe,g.material.size=g.userData.baseSize*qe,_.material.size=_.userData.baseSize*qe}function je(Ke,k,kt,Ne,Ue){let me=0,qe=!1,de=!1,C=P,S=.016;if(typeof Ke=="number"&&typeof k=="number"&&typeof kt=="number"&&(Ne===void 0||typeof Ne=="object")){S=Math.min(Math.max(Ke,0),.1),C=k,me=kt;const be=p.greatBeacon;if(be){const Z=typeof be.progress=="number"?be.progress:0;de=!!(be.ignited||be.completed||Z>=.999),qe=!!(!de&&(be.climaxActive||be.active||Z>0&&Z<.999))}}else me=typeof Ke=="number"?Ke:0,qe=!!k,de=!!kt,S=typeof Ue=="number"?Math.min(Math.max(Ue,0),.1):.016,C=typeof Ne=="number"?Ne:P+S;P=C,v=Math.max(0,v-S),m.intensity=y>0?x*(v/y):0,p.waterfallTex.offset.y=C*.8%1;for(let be=0;be<p.foam.length;be++){const Z=p.foam[be];Z.position.y=.15+.45*(.5+.5*Math.sin(C*4.2+be)),Z.scale.y=.4+.18*Math.sin(C*5+be)}for(let be=0;be<p.astrolabeRings.length;be++){const Z=p.astrolabeRings[be];be===0&&(Z.rotation.y=C*.1),be===1&&(Z.rotation.z=C*.08),be===2&&(Z.rotation.x=C*.13)}me=xi(me);const $=de?1:xi(me*.88+(qe?.1:0)),Q=qe&&!de?1:0;if(!F)M=$,b=Q,F=!0;else{const be=1-Math.exp(-2.2*Math.max(S,.001));M+=($-M)*be,b+=(Q-b)*(1-Math.exp(-3*Math.max(S,.001)))}const q=M,Se=b>.005?.5+.5*Math.sin(C*3.4):0,ce=1+b*(.9+.35*Math.sin(C*2.3)),he=l.material.uniforms;he.uWarmth.value=q,he.uTime.value=C,he.uClimax.value=b;const Ye=gi(-.85,.45,q),ie=gi(.38,.68,q),_e=195;h.position.set(Math.cos(Ye)*Math.cos(ie)*_e,Math.sin(ie)*_e,Math.sin(Ye)*Math.cos(ie)*_e),De.copy(h.position).normalize(),he.uSunDir.value.copy(De),q<.5?z.copy(N).lerp(V,q*2):z.copy(V).lerp(H,(q-.5)*2),h.color.copy(z),h.intensity=gi(1.06,1.86,q)+(de?.28:0)+b*(.26*Se),c.color.copy(D).lerp(Y,q),c.groundColor.copy(te).lerp(xe,q),c.intensity=gi(.86,1.16,q)+(de?.14:0),q<.5?ne.copy(Ie).lerp(Be,q*2):ne.copy(Be).lerp(j,(q-.5)*2),d.color.copy(ne),a.background&&a.background.isColor&&a.background.copy(ne),R=gi(.006,.0028,q)+b*.0014*Se,d.density=R*A,e&&typeof e.toneMappingExposure=="number"&&(e.toneMappingExposure=gi(1.04,1.14,q)+(de?.05:0));const Ce=o.material;Ce.color.copy(ve).lerp(re,q),Ce.emissive.copy(Ee).lerp(Ae,q),Ce.emissiveIntensity=gi(.22,.36,q);const Le=o.userData.waterTex;Le&&(Le.offset.x=(Le.offset.x+S*.018*ce)%1,Le.offset.y=(Le.offset.y+S*.012*ce)%1);const Me=o.geometry.attributes.position,tt=o.userData.baseXZ;if(tt){const be=1.25*(1+b*.35);for(let Z=0;Z<Me.count;Z++){const Fe=tt[Z*2],lt=tt[Z*2+1],Dt=Math.hypot(Fe,lt)<io?.045:.13,Qt=Math.sin(Fe*.09+C*be)*.6+Math.cos(lt*.08-C*(be*.82))*.4;Me.setY(Z,Qt*Dt)}Me.needsUpdate=!0}o.position.y=Ot+Math.sin(C*.9)*.03;const Oe=p.windmillBlades;if(Oe){const be=S*(.95*ce);if(Array.isArray(Oe))for(let Z=0;Z<Oe.length;Z++){const Fe=wa(Oe[Z]);Fe&&(Fe.rotation.z-=be)}else{const Z=wa(Oe);Z&&(Z.rotation.z-=be)}}const $e=wa(p.boat);$e&&($e.userData._baseY===void 0&&($e.userData._baseY=$e.position.y,$e.userData._baseRotX=$e.rotation.x,$e.userData._baseRotZ=$e.rotation.z),$e.position.y=$e.userData._baseY+Math.sin(C*1.45)*.12,$e.rotation.z=$e.userData._baseRotZ+Math.sin(C*1.15+.6)*.048*ce,$e.rotation.x=$e.userData._baseRotX+Math.cos(C*.92)*.032);const U=p.chimes;if(Array.isArray(U))for(let be=0;be<U.length;be++){const Z=U[be];if(!Z)continue;const Fe=be*1.7,lt=!!(Z.lit||Z.isLit||Z.active||Z.userData&&Z.userData.lit),_t=Z.flame||Z.flameMesh||Z.fire;if(_t&&_t.visible){const $n=.88+.16*Math.sin(C*9.5+Fe)+.08*Math.sin(C*17.3+Fe*2);_t.scale.set(.94+.08*Math.cos(C*11+Fe),$n,.94+.08*Math.sin(C*12+Fe)),_t.rotation.y=C*1.2+Fe}const Dt=Z.ring||Z.ringMesh||Z.groundRing||Z.auraRing;if(Dt&&Dt.visible){const $n=1+Math.sin(C*2.4+Fe)*(lt?.055:.03);if(Dt.scale.set($n,$n,$n),Dt.material&&typeof Dt.material.opacity=="number"){Dt.userData._baseOpacity===void 0&&(Dt.userData._baseOpacity=Dt.material.opacity||.55);const Ja=lt?Math.max(Dt.userData._baseOpacity,.55):Dt.userData._baseOpacity*.65;Dt.material.opacity=xi(Ja*(.78+.22*Math.sin(C*2.8+Fe)))}}const Qt=Z.beamMesh||Z.beam||Z.pillar;if(Qt&&Qt.visible){const $n=.85+.15*Math.sin(C*3.1+Fe);Qt.material&&typeof Qt.material.opacity=="number"&&(Qt.userData._baseOpacity===void 0&&(Qt.userData._baseOpacity=Qt.material.opacity||.35),Qt.material.opacity=xi(Qt.userData._baseOpacity*$n))}const ri=Z.light||Z.pointLight;ri&&lt&&(ri.userData._baseIntensity===void 0&&(ri.userData._baseIntensity=ri.intensity||2.4),ri.intensity=ri.userData._baseIntensity*(.9+.12*Math.sin(C*7.8+Fe)+.06*Math.cos(C*14.2+Fe)));const ji=Z.bell||Z.chimeMesh;ji&&(ji.rotation.z=Math.sin(C*1.9+Fe)*.04*ce)}const le=p.greatBeacon;if(le){const be=le.flame||le.flameMesh||le.core;if(be&&be.visible){const lt=de?1.25:1+b*.22*Se,_t=(.92+.14*Math.sin(C*8.4))*lt;be.scale.set(lt*.98,_t,lt*.98),be.rotation.y+=S*(de?1.4:.7)}const Z=le.beamMesh||le.beam||le.pillar;if(Z&&Z.visible){const lt=.86+.14*Math.sin(C*3.6);Z.scale.x=.94+.08*Math.sin(C*2.5),Z.scale.z=Z.scale.x,Z.material&&typeof Z.material.opacity=="number"&&(Z.userData._baseOpacity===void 0&&(Z.userData._baseOpacity=Z.material.opacity||.45),Z.material.opacity=xi(Z.userData._baseOpacity*lt*(de?1.2:1)))}const Fe=le.ring||le.ringMesh||le.groundRing||le.sealRing;if(Fe&&Fe.visible){const lt=1+Math.sin(C*(qe?4.2:2.1))*.045;Fe.scale.set(lt,lt,lt)}}const K=p.campfire;if(K){const be=K.flame||K.flameMesh||K.fire;if(be){const lt=Math.sin(C*11.4),_t=Math.cos(C*18.7);be.scale.set(.92+.1*_t,.88+.2*lt+.08*_t,.92-.08*lt),be.rotation.y=C*1.6}const Z=K.innerFlame||K.core;if(Z){const lt=.9+.18*Math.sin(C*15.2+1.1);Z.scale.set(.95,lt,.95)}const Fe=K.light||K.pointLight;Fe&&(Fe.userData._baseIntensity===void 0&&(Fe.userData._baseIntensity=Fe.intensity||2.8),Fe.intensity=Fe.userData._baseIntensity*(.88+.14*Math.sin(C*10.5)+.07*Math.sin(C*19.3)))}const J=p.shards;if(Array.isArray(J))for(let be=0;be<J.length;be++){const Z=wa(J[be]);if(!Z||!Z.visible||Z.scale.x<.35)continue;Z.userData._baseY===void 0&&(Z.userData._baseY=Z.position.y);const Fe=be*1.13;Z.rotation.y+=S*1.45,Z.position.y=Z.userData._baseY+Math.sin(C*2.2+Fe)*.2}const fe=p.npcs;if(Array.isArray(fe))for(let be=0;be<fe.length;be++){const Z=wa(fe[be]);if(!Z)continue;Z.userData._baseY===void 0&&(Z.userData._baseY=Z.position.y);const Fe=be*2.1;Z.rotation.z=Math.sin(C*1.55+Fe)*.035,Z.position.y=Z.userData._baseY+Math.sin(C*2.1+Fe)*.03}const pe=f.geometry.attributes.position,Ge=f.userData.meta;for(let be=0;be<Ge.length;be++){const Z=Ge[be],Fe=C*Z.speed+Z.phase;pe.setXYZ(be,Z.bx+Math.cos(Fe)*Z.radius,Z.by+Math.sin(C*Z.bobSpeed+Z.phase)*.55,Z.bz+Math.sin(Fe*.85)*Z.radius)}pe.needsUpdate=!0,f.material.opacity=gi(.88,.52,q)*(.82+.18*Math.sin(C*2.6));const Tt=g.geometry.attributes.position,Ht=g.userData.meta,ut=1+q*.6+b*.9+(de?.8:0);for(let be=0;be<Ht.length;be++){const Z=Ht[be],Fe=Z.isSummit?Z.speed*ut:Z.speed;Z.life=(Z.life+S*Fe)%1;const lt=Z.life*Z.maxHeight*(Z.isSummit?.85+.45*q:1),_t=Z.angle+Z.life*Z.swirl*3.5+Math.sin(C+Z.phase)*.25,Dt=Z.dist*(1-Z.life*.35)+Math.sin(C*1.8+Z.phase)*.25*ce;Tt.setXYZ(be,Z.ox+Math.cos(_t)*Dt,Z.oy+lt,Z.oz+Math.sin(_t)*Dt)}Tt.needsUpdate=!0,g.material.opacity=xi(.74+.22*q+.15*Se);const yn=de?.94:qe?.58:q>.82?(q-.82)*1.8:0,bn=_.material;if(bn.opacity+=(yn-bn.opacity)*(1-Math.exp(-2.8*Math.max(S,.001))),_.visible=bn.opacity>.015,_.visible){const be=_.geometry.attributes.position,Z=_.userData.meta,Fe=de?1.35:.95+b*.4;for(let lt=0;lt<Z.length;lt++){const _t=Z[lt];_t.progress=(_t.progress+S*_t.riseSpeed*Fe)%1;const Dt=C*_t.swayFreq+_t.phase;be.setXYZ(lt,_t.bx+Math.sin(Dt)*_t.swayAmp,_t.baseY+_t.progress*_t.heightSpan,_t.bz+Math.cos(Dt*.85)*_t.swayAmp)}be.needsUpdate=!0}}return je(0,!1,!1,0,.016),{colliders:p.colliders,chimes:p.chimes,greatBeacon:p.greatBeacon,campfire:p.campfire,npcs:p.npcs,shards:p.shards,wisps:p.wisps,relics:p.relics,setCourtyardGateOpen:p.setCourtyardGateOpen,flashCombatLight:T,precompile:E,env:{hemiLight:c,sunLight:h,fog:d,skyDome:l,waterMesh:o,windmillBlades:p.windmillBlades,boat:p.boat,waterfall:p.waterfall,astrolabeRings:p.astrolabeRings,combatFlashLight:m,emberParticles:g,fireflies:f,petalParticles:_},applyGraphicsQuality:st,updateAtmosphere:je}}const Ud={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class fa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $y=new to(-1,1,1,-1,0,1);class Zy extends Lt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const Jy=new Zy;class Dc{constructor(e){this._mesh=new ee(Jy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$y)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Qy extends fa{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wa.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Dc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class du extends fa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class eb extends fa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class tb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ti}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qy(Ud),this.copyPass.material.blending=Si,this.clock=new xd}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}du!==void 0&&(r instanceof du?n=!0:r instanceof eb&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class nb extends fa{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new oe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const ib={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ia extends fa{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new oe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Xn(s,r,{type:Ti}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Xn(s,r,{type:Ti});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Xn(s,r,{type:Ti});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const o=ib;this.highPassUniforms=Wa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ye(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ud;this.copyUniforms=Wa.clone(h.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Mt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new oe,this.oldClearAlpha=1,this.basic=new Qe,this.fsQuad=new Dc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ye(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ia.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ia.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new sn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ia.BlurDirectionX=new ye(1,0);ia.BlurDirectionY=new ye(0,1);const sb={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ab extends fa{constructor(){super();const e=sb;this.uniforms=Wa.clone(e.uniforms),this.material=new nm({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Dc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ku?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Du?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function rb(a,e,t){const n=a.getSize(new ye);let i=n.x,s=n.y,r="high",o=a.getPixelRatio();const l=new tb(a),c=new nb(e,t),h=new ia(n,.42,.65,.72),u=new ab;l.addPass(c),l.addPass(h),l.addPass(u);function d(){o=a.getPixelRatio();const g=o*(r==="medium"?.75:1);l.setPixelRatio(g),l.setSize(i,s)}function f(g){r=g==="low"||g==="medium"?g:"high",r!=="low"&&(h.strength=r==="medium"?.3:.42,h.radius=r==="medium"?.5:.65,h.threshold=r==="medium"?.78:.72,d())}return f("high"),{render(g){if(r==="low"){a.render(e,t);return}o!==a.getPixelRatio()&&d(),l.render(g)},setQuality:f,setSize(g,_){i=Math.max(1,g),s=Math.max(1,_),r!=="low"&&d()},dispose(){h.dispose(),u.dispose(),c.dispose(),l.dispose()}}}function ob(a){const e=new Map,t=new Map,n=a.clone();return Fd(a,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,r=e.get(i),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Fd(a,e,t){t(a,e);for(let n=0;n<a.children.length;n++)Fd(a.children[n],e.children[n],t)}const fu=5.2,lb=9,cb=40,hb=12,ub=26,db=9,fb=.45,Ea=6.8,pu=1.6,mu=1.1,Na=Math.PI*2,jr=72,pb=["KeyW","ArrowUp"],mb=["KeyS","ArrowDown"],gb=["KeyA","ArrowLeft"],_b=["KeyD","ArrowRight"],xb=["ShiftLeft","ShiftRight"];function Ds(a,e,t){return Math.min(t,Math.max(e,a))}function vb(a){return a?{x:a.x||0,y:a.y===void 0?1:a.y,z:a.z||0}:{x:0,y:1,z:0}}function gu(a,e,t){let n=(e-a)%Na;return n>Math.PI&&(n-=Na),n<-Math.PI&&(n+=Na),a+n*t}function yb(){const a=new Lt,e=new Float32Array((jr+1)*2*3),t=[];for(let i=0;i<jr;i++){const s=i*2;t.push(s,s+1,s+2,s+1,s+3,s+2)}const n=new Pt(e,3);return n.setUsage(Xl),a.setAttribute("position",n),a.setIndex(t),a}function _u(a,e,t,n,i,s){const r=a.attributes.position.array,o=Math.max(.1,n),l=Math.max(.05,n-i);for(let c=0;c<=jr;c++){const h=c/jr*Na,u=Math.cos(h),d=Math.sin(h),f=e+u*l,g=t+d*l,_=e+u*o,p=t+d*o,m=c*6;r[m]=f,r[m+1]=Math.max(wt(f,g),Ot)+s,r[m+2]=g,r[m+3]=_,r[m+4]=Math.max(wt(_,p),Ot)+s,r[m+5]=p}a.attributes.position.needsUpdate=!0}function bb(a){a.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n.dispose&&n.dispose())})}class Mb{constructor({scene:e,camera:t,domElement:n,models:i={},settings:s={}}){this.scene=e,this.camera=t,this.dom=n,this.models=i||{},this.position=new I($t.spawn.x,0,$t.spawn.z),this.position.y=Math.max(wt(this.position.x,this.position.z),Ot),this.velocity=new I,this.extraVel=new I,this.vy=0,this.grounded=!0,this.yaw=0,this.pitch=.32,this.facing=Math.PI,this.sensitivity=s.mouseSensitivity||1,this.keys=new Set,this.jumpQueued=!1,this.dragging=!1,this.inputEnabled=!1,this.cameraControl=!0,this.onLockChange=null,this.speed=0,this.isMoving=!1,this.isRunning=!1,this.inDeepWater=!1,this.deepWaterWarning=!1,this.deepTime=0,this.travelled=0,this.stepDistance=0,this.walkPhase=0,this.lean=0,this.time=0,this.camTarget=new I,this.camDist=Ea,this.baseFov=t.fov||60,this._tmpA=new I,this._tmpB=new I,this.pulses=[],this.dashTime=0,this.invulnerableTime=0,this.dashDirection=new I,this.recoil=0,this.cameraShake=0,this.dashRing=new ee(new Xi(.45,.7,24),new Qe({color:16752957,transparent:!0,opacity:0,side:yt,depthWrite:!1})),this.dashRing.rotation.x=-Math.PI/2,this.scene.add(this.dashRing),this.mixer=null,this.actions={},this.currentAction=null,this.root=new Ve,this.root.name="player",this.scene.add(this.root),this._buildAvatar(),this._syncRoot(),this.snapCamera(),this._bindEvents()}_buildAvatar(){this.visual=new Ve,this.root.add(this.visual);const e=this.models&&this.models.player,t=e&&(e.scene||e);let n=!1;if(t&&t.isObject3D)try{const i=ob(t),s=new vn().setFromObject(i),r=new I;if(s.getSize(r),r.y>.001){const o=1.75/r.y;i.scale.multiplyScalar(o);const l=new vn().setFromObject(i);i.position.y-=l.min.y,i.position.x-=(l.min.x+l.max.x)/2,i.position.z-=(l.min.z+l.max.z)/2,i.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1)}),this.visual.add(i),this.modelInstance=i,n=!0;const c=e.animations||t.animations||[];if(c.length){this.mixer=new Um(i);const h=g=>c.find(_=>g.test(_.name)),u=h(/idle|stand|bekle/i)||c[0],d=h(/walk|yürü/i),f=h(/run|sprint|koş/i)||d;u&&(this.actions.idle=this.mixer.clipAction(u)),d&&(this.actions.walk=this.mixer.clipAction(d)),f&&(this.actions.run=this.mixer.clipAction(f)),this._playAction("idle")}}}catch{n=!1}n||this._buildProceduralAvatar(),this._buildLantern(n)}_buildProceduralAvatar(){const e=(u,d={})=>new Re({color:u,roughness:.8,metalness:.05,...d}),t=e(3108723),n=e(9190186,{side:yt}),i=e(15779744),s=e(3811874),r=e(16751932,{emissive:5908992,emissiveIntensity:.4}),o=e(5978723),l=new Qe({color:1709072}),c=(u,d,f,g,_,p=this.visual)=>{const m=new ee(u,d);return m.position.set(f,g,_),m.castShadow=!0,m.receiveShadow=!0,p.add(m),m};this.legL=new Ve,this.legR=new Ve,this.legL.position.set(-.14,.8,0),this.legR.position.set(.14,.8,0),this.visual.add(this.legL,this.legR);for(const u of[this.legL,this.legR])c(new it(.1,.09,.55,10),e(2767434),0,-.28,0,u),c(new An(.2,.18,.32),s,0,-.68,.05,u);c(new it(.22,.29,.72,12),t,0,1.15,0);const h=c(new it(.3,.52,.95,14,1,!0),n,0,1,-.08);h.scale.z=.8,this.cloak=h,c(new En(.22,.07,8,16),r,0,1.55,0).rotation.x=Math.PI/2,c(new Et(.22,16,12),i,0,1.76,0),c(new Et(.03,6,6),l,-.08,1.78,.2),c(new Et(.03,6,6),l,.08,1.78,.2),c(new it(.34,.34,.05,16),o,0,1.92,0),c(new Vt(.22,.4,14),o,0,2.14,0),this.armL=new Ve,this.armR=new Ve,this.armL.position.set(-.34,1.42,0),this.armR.position.set(.34,1.42,0),this.visual.add(this.armL,this.armR);for(const u of[this.armL,this.armR])c(new it(.07,.06,.6,8),t,0,-.3,0,u),c(new Et(.07,8,8),i,0,-.62,0,u)}_findLanternSocket(e){if(!e)return null;this.root.updateMatrixWorld(!0);const t=new Xe().copy(this.visual.matrixWorld).invert(),n=new Xe,i=new vn,s=new I,r=new I;let o=null,l=-1/0,c=null;return e.traverse(h=>{if(!h.isMesh||!h.geometry||(h.geometry.boundingBox||h.geometry.computeBoundingBox(),!h.geometry.boundingBox||h.geometry.boundingBox.isEmpty()))return;n.multiplyMatrices(t,h.matrixWorld),i.copy(h.geometry.boundingBox).applyMatrix4(n),i.getSize(s),i.getCenter(r);const u=Math.max(s.x,s.y,s.z),d=Math.hypot(r.x,r.z),f=Array.isArray(h.material)?h.material:[h.material];let g="",_=!1,p=!1;for(const x of f){if(!x)continue;x.name&&(g+=" "+x.name);const T=x.emissive,E=x.emissiveIntensity!==void 0?x.emissiveIntensity:1;T&&(T.r*.3+T.g*.59+T.b*.11)*E>.12&&T.r>=T.b*.95&&(_=!0);const A=x.color;A&&A.r>.8&&A.g>.5&&A.b<.45&&(x.transparent||x.opacity<.98||_||u<.45&&d>.24&&r.y>1.05)&&(p=!0)}const m=`${h.name||""} ${h.parent&&h.parent.name||""} ${g}`,v=/lantern|fener|flame|glow|bulb|glass|ember|orb/i.test(m);if(/staff|asa|cane|pole/i.test(m)&&!c&&i.max.y>.9&&(c=new I(r.x,Math.max(r.y,i.max.y-.14),r.z)),(v||_||p)&&u<.75&&r.y>.65){let x=0;v&&(x+=100),_&&(x+=80),p&&(x+=25),d>.2&&(x+=45),u<.04&&(x-=50),x+=r.y*20,x>l&&(l=x,o=r.clone())}}),o||c}_buildLantern(e){this.usedModel=!!e;const t=new Ve;if(!e){const r=new ee(new it(.09,.09,.24,8),new Re({color:3877920,roughness:.6,metalness:.4}));t.add(r)}const n=new ee(new Et(e?.045:.08,12,10),new Qe({color:16765565,transparent:!0,opacity:e?.85:.95,depthWrite:!e,blending:e?Mt:hs})),i=new ee(new Et(e?.11:.16,12,10),new Qe({color:16755008,transparent:!0,opacity:e?.14:.18,depthWrite:!1,blending:Mt})),s=new ua(16758110,2.4,16,1.6);if(t.add(n,i,s),this.lantern=t,this.lanternLight=s,this.lanternGlow=n,this.lanternHalo=i,!e&&this.armR)t.position.set(0,-.78,.1),this.armR.add(t);else{const r=this._findLanternSocket(this.modelInstance);r?t.position.copy(r):t.position.set(.28,1.48,.38),this.visual.add(t)}}_playAction(e){const t=this.actions[e];!t||t===this.currentAction||(t.reset().fadeIn(.2).play(),this.currentAction&&this.currentAction.fadeOut(.2),this.currentAction=t)}_syncRoot(){this.root.position.copy(this.position),this.visual.rotation.y=this.facing}_bindEvents(){this._onKeyDown=e=>{if(e.repeat){this.inputEnabled&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault();return}this.keys.add(e.code),this.inputEnabled&&(e.code==="Space"?(this.jumpQueued=!0,e.preventDefault()):["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault())},this._onKeyUp=e=>this.keys.delete(e.code),this._onBlur=()=>{this.keys.clear(),this.dragging=!1},this._onMouseDown=e=>{this.inputEnabled&&(e.button!==0&&e.button!==2||this.isPointerLocked||(this.dragging=!0,this.requestPointerLock()))},this._onMouseUp=()=>{this.dragging=!1},this._onMouseMove=e=>{if(!this.inputEnabled||!this.cameraControl||!this.isPointerLocked&&!this.dragging)return;const t=this.sensitivity;this.yaw-=(e.movementX||0)*.0024*t,this.pitch=Ds(this.pitch+(e.movementY||0)*.002*t,-.12,1.2)},this._onContext=e=>e.preventDefault(),this._onLockChange=()=>{this.isPointerLocked||(this.dragging=!1),typeof this.onLockChange=="function"&&this.onLockChange(this.isPointerLocked)},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",this._onBlur),window.addEventListener("mouseup",this._onMouseUp),window.addEventListener("mousemove",this._onMouseMove),this.dom.addEventListener("mousedown",this._onMouseDown),this.dom.addEventListener("contextmenu",this._onContext),document.addEventListener("pointerlockchange",this._onLockChange)}get isPointerLocked(){return document.pointerLockElement===this.dom}requestPointerLock(){if(this.dom.requestPointerLock)try{const e=this.dom.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitPointerLock(){this.isPointerLocked&&document.exitPointerLock&&document.exitPointerLock()}_anyKey(e){for(const t of e)if(this.keys.has(t))return!0;return!1}setSettings(e){e&&Number.isFinite(e.mouseSensitivity)&&(this.sensitivity=e.mouseSensitivity)}setCameraControl(e){this.cameraControl=!!e}setVisible(e){this.root.visible=!!e}setPosition(e,t,n=this.yaw){this.position.set(e,Math.max(wt(e,t),Ot-mu),t),this.velocity.set(0,0,0),this.extraVel.set(0,0,0),this.vy=0,this.grounded=!0,this.yaw=n,this.facing=gu(n+Math.PI,n+Math.PI,1),this.deepTime=0,this.inDeepWater=!1,this.deepWaterWarning=!1,this._syncRoot(),this.snapCamera()}getPosition(){return this.position}getYaw(){return this.yaw}getForward(e=new I){return e.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}knockback(e,t,n=8){const i=Math.hypot(e,t)||1;this.extraVel.x+=e/i*n,this.extraVel.z+=t/i*n}snapCamera(){this.camTarget.set(this.position.x,this.position.y+pu,this.position.z),this.camDist=Ea,this._placeCamera(0,!0)}getAimRay(){this.camera.updateMatrixWorld(),this.root.updateMatrixWorld(!0);const e=this.lantern.getWorldPosition(new I),t=this.camera.getWorldDirection(new I).multiplyScalar(1e3).add(this.camera.position);return{origin:e,direction:t.sub(e).normalize()}}triggerDash(e={},t){let n=this.velocity.x,i=this.velocity.z;return Math.hypot(n,i)<.1&&(n=-Math.sin(this.yaw),i=-Math.cos(this.yaw)),this.dashDirection.set(n,0,i).normalize(),this.dashSpeed=23*(e.dashSpeedMul||1),this.dashTime=.24,this.invulnerableTime=.38,t&&typeof t.playDash=="function"&&t.playDash(),!0}isInvulnerable(){return this.invulnerableTime>0}playAttackRecoil(e=!1){this.recoil=e?.45:.22}addCameraShake(e){this.cameraShake=Math.max(this.cameraShake,e||0)}triggerSparkPulse(e=11){const t=this.position.x,n=this.position.z,i=this.position.y,s=(f,g)=>{const _=yb(),p=new ee(_,new Qe({color:f,transparent:!0,opacity:g,depthWrite:!1,blending:Mt,side:yt}));return p.frustumCulled=!1,p.renderOrder=5,this.scene.add(p),p},r=s(16765562,.95),o=s(16773828,.7),l=44,c=new Float32Array(l*3),h=[];for(let f=0;f<l;f++){const g=f/l*Na+Math.random()*.3;h.push({c:Math.cos(g),s:Math.sin(g),sp:.7+Math.random()*.3,vy:1+Math.random()*3}),c[f*3]=t,c[f*3+1]=i+.6,c[f*3+2]=n}const u=new Lt;u.setAttribute("position",new Pt(c,3));const d=new ja(u,new oa({color:16767370,size:.4,transparent:!0,opacity:1,depthWrite:!1,blending:Mt}));d.frustumCulled=!1,this.scene.add(d),this.pulses.push({cx:t,cz:n,baseY:i,radius:e,life:0,duration:.95,ring:r,ring2:o,points:d,dirs:h})}_updatePulses(e){for(let t=this.pulses.length-1;t>=0;t--){const n=this.pulses[t];n.life+=e;const i=Ds(n.life/n.duration,0,1),s=1-Math.pow(1-i,3);_u(n.ring.geometry,n.cx,n.cz,n.radius*s,.9+.8*(1-i),.22),n.ring.material.opacity=Math.pow(1-i,1.3)*.95;const r=Ds((n.life-.12)/n.duration,0,1),o=1-Math.pow(1-r,3);_u(n.ring2.geometry,n.cx,n.cz,n.radius*.85*o,.5,.28),n.ring2.material.opacity=Math.pow(1-r,1.3)*.7;const l=n.points.geometry.attributes.position.array;for(let c=0;c<n.dirs.length;c++){const h=n.dirs[c],u=n.radius*.9*s*h.sp;l[c*3]=n.cx+h.c*u,l[c*3+2]=n.cz+h.s*u,l[c*3+1]=Math.max(wt(l[c*3],l[c*3+2]),Ot)+.5+h.vy*i*(1-i)*2.5}n.points.geometry.attributes.position.needsUpdate=!0,n.points.material.opacity=Math.pow(1-i,1.5),n.life>=n.duration&&(this.scene.remove(n.ring,n.ring2,n.points),n.ring.geometry.dispose(),n.ring.material.dispose(),n.ring2.geometry.dispose(),n.ring2.material.dispose(),n.points.geometry.dispose(),n.points.material.dispose(),this.pulses.splice(t,1))}}update(e,t,n,i,s){e=Math.min(e,.05),this.time+=e,this.invulnerableTime=Math.max(0,this.invulnerableTime-e),this.recoil=Math.max(0,this.recoil-e),this.cameraShake=Math.max(0,this.cameraShake-e*2),this.dashRing.position.set(this.position.x,Math.max(wt(this.position.x,this.position.z),Ot)+.12,this.position.z),this.dashRing.material.opacity=this.dashTime>0?.55:0,this.inputEnabled=!!t;const r=(z,...D)=>{if(s&&typeof s[z]=="function")try{s[z](...D)}catch{}},o=this.position.x,l=this.position.z;let c=0,h=0;this.inputEnabled?(this._anyKey(pb)&&(h+=1),this._anyKey(mb)&&(h-=1),this._anyKey(_b)&&(c+=1),this._anyKey(gb)&&(c-=1)):this.jumpQueued=!1;const u=c!==0||h!==0,d=this.inputEnabled&&this._anyKey(xb)&&u,f=wt(this.position.x,this.position.z),g=Ot-f,_=g>.9,p=g>.25;this.inDeepWater=_,_?this.deepTime+=e:this.deepTime=Math.max(0,this.deepTime-e*2),this.deepWaterWarning=_;const v=(d?lb:fu)*(_?.45:p?.75:1)*(i?Yn(i).moveSpeedMul:1);let y=0,x=0;if(u){const z=Math.sin(this.yaw),D=Math.cos(this.yaw),Y=-z,te=-D,xe=D,Ie=-z;let Be=Y*h+xe*c,j=te*h+Ie*c;const ne=Math.hypot(Be,j)||1;Be/=ne,j/=ne,y=Be*v,x=j*v}const T=(this.grounded?cb:hb)*e;this.velocity.x+=Ds(y-this.velocity.x,-T,T),this.velocity.z+=Ds(x-this.velocity.z,-T,T);const E=vb(Ld(this.position.x,this.position.z));if(this.grounded&&E.y<.62){const z=Math.hypot(E.x,E.z)||1,D=-E.x/z,Y=-E.z/z,te=this.velocity.x*D+this.velocity.z*Y;te>0&&(this.velocity.x-=D*te,this.velocity.z-=Y*te)}const A=Math.exp(-6*e);this.extraVel.x*=A,this.extraVel.z*=A;const R=Math.min(e,this.dashTime);this.dashTime=Math.max(0,this.dashTime-e);let M=this.position.x+(this.velocity.x+this.extraVel.x)*(e-R)+this.dashDirection.x*(this.dashSpeed||0)*R,b=this.position.z+(this.velocity.z+this.extraVel.z)*(e-R)+this.dashDirection.z*(this.dashSpeed||0)*R;if(this.deepTime>2.5){const z=this.position.x,D=this.position.z,Y=Math.hypot(z,D)||1;M-=z/Y*3*e,b-=D/Y*3*e}const P=(z,D)=>typeof su=="function"?su(z,D):Math.hypot(z,D)<io;P(M,b)||(P(M,this.position.z)?(b=this.position.z,this.velocity.z=0):P(this.position.x,b)?(M=this.position.x,this.velocity.x=0):(M=this.position.x,b=this.position.z,this.velocity.x=0,this.velocity.z=0));const F=n&&n.colliders||[];for(let z=0;z<2;z++)for(let D=0;D<F.length;D++){const Y=F[D];if(!Y||Y.enabled===!1)continue;const te=Y.x!==void 0?Y.x:Y.position?Y.position.x:void 0,xe=Y.z!==void 0?Y.z:Y.position?Y.position.z:void 0,Ie=Y.radius!==void 0?Y.radius:Y.r;if(te===void 0||xe===void 0||!Ie)continue;const Be=M-te,j=b-xe,ne=Ie+fb,ve=Be*Be+j*j;if(ve<ne*ne){const re=Math.sqrt(ve)||1e-4;M=te+Be/re*ne,b=xe+j/re*ne;const Ee=(this.velocity.x*Be+this.velocity.z*j)/re;Ee<0&&(this.velocity.x-=Be/re*Ee,this.velocity.z-=j/re*Ee)}}P(M,b)||(M=this.position.x,b=this.position.z),this.position.x=M,this.position.z=b;const L=wt(M,b),N=Math.max(L,Ot-mu);if(this.jumpQueued&&(this.grounded&&!_&&(this.vy=db,this.grounded=!1,r("playJump")),this.jumpQueued=!1),this.grounded){const z=N-this.position.y;z>0?this.position.y=N:z>-.7?this.position.y=N:(this.grounded=!1,this.vy=0)}if(!this.grounded&&(this.vy-=ub*e,this.position.y+=this.vy*e,this.position.y<=N&&this.vy<=0)){const z=-this.vy;this.position.y=N,this.vy=0,this.grounded=!0,z>6&&r("playFootstep",iu(M,b),1)}const V=Math.hypot(this.position.x-o,this.position.z-l);if(this.speed=e>0?V/e:0,this.isMoving=this.speed>.6&&u,this.isRunning=this.isMoving&&d,this.travelled+=V,i&&i.flags&&!i.flags.moved&&this.travelled>4&&(i.flags.moved=!0),this.isMoving&&this.grounded){this.stepDistance+=V;const z=this.isRunning?2.9:2.1;if(this.stepDistance>=z){this.stepDistance=0;const D=_||p?"water":iu(M,b);r("playFootstep",D,this.isRunning?1:.65)}}else this.isMoving||(this.stepDistance=Math.min(this.stepDistance,1.2));if(Math.hypot(this.velocity.x,this.velocity.z)>.5){const z=Math.atan2(this.velocity.x,this.velocity.z);this.facing=gu(this.facing,z,1-Math.exp(-14*e))}this._animate(e,i),this._syncRoot(),this._updatePulses(e),this.cameraControl&&this._updateCamera(e)}_animate(e,t){const n=this.isMoving&&this.grounded,i=this.isRunning?12:8.5;n&&(this.walkPhase+=e*i*(this.speed>0?Math.min(1.4,this.speed/fu):1));const s=n?this.isRunning?.9:.6:0,r=Math.sin(this.walkPhase)*s,o=n?this.isRunning?.22:.08:0;if(this.lean+=(o-this.lean)*(1-Math.exp(-10*e)),this.legL){const u=!this.grounded;this.legL.rotation.x=u?-.5:r,this.legR.rotation.x=u?.4:-r,this.armL.rotation.x=u?-.9:-r*.9,this.armR.rotation.x=(u?-.5:.15+r*.35)-(this.recoil>0?Math.sin(this.recoil*12)*.8:0),this.cloak&&(this.cloak.rotation.x=-this.lean*.6-(n?Math.abs(r)*.08:0))}const l=n?Math.abs(Math.sin(this.walkPhase))*(this.isRunning?.09:.05):Math.sin(this.time*1.8)*.012;if(this.visual.position.y=l,this.visual.rotation.x=this.lean,this.mixer){const u=n?this.isRunning&&this.actions.run?"run":this.actions.walk?"walk":"idle":"idle";this._playAction(u),this.mixer.update(e)}const c=t?Ds((t.health??eu)/(t.maxHealth||eu),0,1):1,h=.92+.08*Math.sin(this.time*13)+.04*Math.sin(this.time*31);this.lanternLight.intensity=(.8+1.8*c)*h,this.lanternGlow.material.color.setHSL(.09,.9,.45+.2*c),this.lanternHalo.material.opacity=(this.usedModel?.06+.1*c:.09+.14*c)*h}_updateCamera(e){const t=1-Math.exp(-14*e);this.camTarget.x+=(this.position.x-this.camTarget.x)*t,this.camTarget.y+=(this.position.y+pu-this.camTarget.y)*(1-Math.exp(-8*e)),this.camTarget.z+=(this.position.z-this.camTarget.z)*t,this._placeCamera(e,!1);const n=this.baseFov+(this.isRunning?6:0);Math.abs(this.camera.fov-n)>.01&&(this.camera.fov+=(n-this.camera.fov)*(1-Math.exp(-6*e)),this.camera.updateProjectionMatrix())}_placeCamera(e,t){const n=Math.cos(this.pitch),i=Math.sin(this.yaw)*n,s=Math.sin(this.pitch),r=Math.cos(this.yaw)*n,o=this.camTarget;let l=Ea;const c=10;for(let f=1;f<=c;f++){const g=Ea*f/c,_=o.x+i*g,p=o.y+s*g,m=o.z+r*g,v=Math.max(wt(_,m),Ot-.2);if(p<v+.45){l=Math.max(1.8,Ea*(f-1)/c);break}}t?this.camDist=l:this.camDist+=(l-this.camDist)*(1-Math.exp(-(l<this.camDist?18:4)*e));const h=o.x+i*this.camDist;let u=o.y+s*this.camDist;const d=o.z+r*this.camDist;u=Math.max(u,Math.max(wt(h,d),Ot)+.5),this.camera.position.set(h,u,d),this.camera.lookAt(o.x,o.y+.15,o.z),this.cameraShake>0&&(this.camera.position.x+=(Math.random()-.5)*this.cameraShake,this.camera.position.y+=(Math.random()-.5)*this.cameraShake)}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("blur",this._onBlur),window.removeEventListener("mouseup",this._onMouseUp),window.removeEventListener("mousemove",this._onMouseMove),this.dom.removeEventListener("mousedown",this._onMouseDown),this.dom.removeEventListener("contextmenu",this._onContext),document.removeEventListener("pointerlockchange",this._onLockChange),this.exitPointerLock();for(const e of this.pulses)this.scene.remove(e.ring,e.ring2,e.points),e.ring.geometry.dispose(),e.ring2.geometry.dispose(),e.points.geometry.dispose();this.pulses.length=0,this.mixer&&this.mixer.stopAllAction(),this.scene.remove(this.root),bb(this.root)}}const Sb=new I(0,1,0),xu=new I(0,0,1),Ir=(a,e)=>Math.max(Ot,wt(a,e)),Tb=a=>{var e;return((e=a==null?void 0:a.getPosition)==null?void 0:e.call(a))??(a==null?void 0:a.position)??a},Bn=(a,e={})=>new Qe({color:a,...e});function wb(a,e,t,n,i){const s=e.x-a.x,r=e.y-a.y,o=e.z-a.z,l=s*s+r*r+o*o,c=l?Xr.clamp(((t-a.x)*s+(n-a.y)*r+(i-a.z)*o)/l,0,1):0;return(a.x+s*c-t)**2+(a.y+r*c-n)**2+(a.z+o*c-i)**2}function Aa(a){return a.visible=!1,{mesh:a,active:!1,position:a.position,velocity:new I,previous:new I,life:0,damage:0,radius:0}}function pi(a){a.active=!1,a.mesh.visible=!1}const Od=new WeakMap;class Eb{constructor(e,t,n={}){this.world=t,Od.set(e,this),this.models=n,this.root=new Ve,this.root.name="Combat pools",e.add(this.root),this.ctx=null,this.enemiesSystem=null,this.direction=new I,this.scratch=new I,this.dummy=new At,this.color=new oe;const i=new Et(.22,10,8),s=new Vt(.17,1.4,8),r=Bn(16771225),o=Bn(16738082,{transparent:!0,opacity:.72,depthWrite:!1,blending:Mt});this.emberBolts=Array.from({length:24},()=>{const y=new Ve;y.add(new ee(i,r));const x=new ee(s,o);return x.rotation.x=-Math.PI/2,x.position.z=-.65,y.add(x),this.root.add(y),Aa(y)});const l=new jn(1),c=Bn(7531263),h=Bn(2526463,{transparent:!0,opacity:.55,depthWrite:!1});this.enemyProjectiles=Array.from({length:36},()=>{const y=new Ve,x=new ee(l,c);x.scale.set(.55,.55,1.6),y.add(x);const T=new ee(s,h);return T.rotation.x=-Math.PI/2,T.position.z=-1.45,y.add(T),this.root.add(y),Aa(y)});const u=new Xi(.85,1,64);this.shockwaves=Array.from({length:12},()=>{const y=new ee(u,Bn(16777215,{side:yt,transparent:!0,opacity:.9,depthWrite:!1,blending:Mt}));return y.rotation.x=-Math.PI/2,this.root.add(y),Aa(y)}),this.particles=new cd(new jn(1),Bn(16777215),240),this.particles.instanceMatrix.setUsage(Xl),this.particles.frustumCulled=!1,this.root.add(this.particles),this.particleSlots=Array.from({length:240},(y,x)=>(this.particles.setColorAt(x,this.color.setHex(16777215)),{life:0,maxLife:1,size:0,position:new I,velocity:new I})),this.particles.instanceColor.setUsage(Xl),this.particleCursor=0;const d=new Et(.36,12,10),f=Bn(16729915),g=Bn(16763493,{transparent:!0,opacity:.35,depthWrite:!1,blending:Mt});this.healthOrbs=Array.from({length:16},()=>{const y=new Ve;y.add(new ee(d,f));const x=new ee(d,g);x.scale.setScalar(1.65),y.add(x);const T=new ee(l,Bn(16770464));return T.scale.setScalar(.15),T.position.y=.42,y.add(T),this.root.add(y),Aa(y)});const _=Bn(16719915,{side:yt,transparent:!0,opacity:.56,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),p=Bn(16733766,{side:yt,transparent:!0,opacity:.9,depthWrite:!1}),m=new Wi(1,1),v=new Qr(1,48);this.telegraphs=[];for(const y of["line","circle"])for(let x=0;x<16;x++){const T=new Ve,E=new ee(y==="line"?m:v,_);if(E.rotation.x=-Math.PI/2,T.add(E),y==="circle"){const R=new ee(u,p);R.rotation.x=-Math.PI/2,R.position.y=.015,T.add(R)}this.root.add(T);const A=Aa(T);A.type=y,this.telegraphs.push(A)}this.reset()}fireEmberBolt(e,t,n={},i=!1){var c,h;const s=((c=this.ctx)==null?void 0:c.enemies)??this.enemiesSystem,r=(h=s==null?void 0:s.findAimAssistTarget)==null?void 0:h.call(s,e,t,36),o=r?r.clone().sub(e).normalize():t,l=n.tripleShot?3:1;for(let u=0;u<l;u++){const d=this.emberBolts.find(f=>!f.active);if(!d)break;this.direction.copy(o).normalize(),l===3&&this.direction.applyAxisAngle(Sb,(u-1)*.105),d.position.copy(e),d.previous.copy(e),d.velocity.copy(this.direction).multiplyScalar(34*(n.boltSpeedMul??1)),d.damage=(n.boltDamage??n.emberBoltDamage??n.damage??25)*(i?1.6:1),d.isThirdCombo=i,d.aoeRadius=i?3.2:0,d.radius=i?.42:.25,d.life=2.6,d.mesh.scale.setScalar(i?1.65:1),d.mesh.quaternion.setFromUnitVectors(xu,this.direction),d.active=d.mesh.visible=!0}}castSolarNova(e,t={}){var r,o,l;const n=t.novaRadius??8.5,i=this._spawnWave(e,n,n*3,0,!1,!0);i&&i.mesh.material.color.setHex(16755256);for(const c of this.enemyProjectiles)c.active&&Math.hypot(c.position.x-e.x,c.position.z-e.z)<=n&&(this.spawnBurst(c.position.x,c.position.y,c.position.z,16758363,5,3),pi(c));(o=(r=this.world).flashCombatLight)==null||o.call(r,e.x,e.y+1.2,e.z,16750899,7,.4);const s=((l=this.ctx)==null?void 0:l.enemies)??this.enemiesSystem;this.ctx&&s?s.applySolarNova(e,t,this.ctx):(this.pendingNova.position.copy(e),this.pendingNova.stats=t,this.pendingNova.active=!0)}spawnEnemyProjectile(e,t,n=12,i=.45){const s=this.enemyProjectiles.find(r=>!r.active);return s?(s.position.copy(e),s.previous.copy(e),s.velocity.copy(t),s.damage=n,s.radius=i,s.life=5,s.mesh.scale.setScalar(i),s.mesh.quaternion.setFromUnitVectors(xu,this.direction.copy(t).normalize()),s.active=s.mesh.visible=!0,s):null}_spawnWave(e,t,n,i,s,r){const o=this.shockwaves.find(l=>!l.active);return o?(o.position.set(e.x,Ir(e.x,e.z)+.09,e.z),o.radius=.15,o.maxRadius=t,o.speed=n,o.damage=i,o.jumpable=s,o.friendly=r,o.hit=!1,o.mesh.scale.setScalar(o.radius),o.mesh.material.color.setHex(r?16755256:6610943),o.mesh.material.opacity=.9,o.active=o.mesh.visible=!0,o):null}spawnEnemyShockwave(e,t,n,i,s=!0){return this._spawnWave(e,t,n,i,s,!1)}spawnBurst(e,t,n,i,s=18,r=5){for(let o=0;o<Math.min(s,this.particleSlots.length);o++){const l=this.particleCursor;this.particleCursor=(l+1)%this.particleSlots.length;const c=this.particleSlots[l],h=Math.random()*Math.PI*2,u=Math.random(),d=r*(.35+Math.random()*.65);c.position.set(e,t,n),c.velocity.set(Math.cos(h)*d,1+u*r,Math.sin(h)*d),c.maxLife=c.life=.35+Math.random()*.65,c.size=.07+Math.random()*.16,this.particles.setColorAt(l,this.color.setHex(i)),this._writeParticle(l,c.size)}this.particles.instanceColor.needsUpdate=!0,this.particles.instanceMatrix.needsUpdate=!0}_writeParticle(e,t){this.dummy.position.copy(this.particleSlots[e].position),this.dummy.scale.setScalar(t),this.dummy.updateMatrix(),this.particles.setMatrixAt(e,this.dummy.matrix)}spawnHealthOrb(e,t,n,i=15){const s=this.healthOrbs.find(r=>!r.active);return s?(s.position.set(e,t,n),s.baseY=t,s.amount=i,s.tutorial=!1,s.life=0,s.pulled=!1,s.mesh.scale.setScalar(1),s.active=s.mesh.visible=!0,s):null}acquireTelegraph(e){const t=this.telegraphs.find(n=>!n.active&&n.type===e);return t?(t.mesh.scale.set(1,1,1),t.mesh.rotation.set(0,0,0),t.active=t.mesh.visible=!0,t):null}releaseTelegraph(e){e&&pi(e)}update(e,t){var r,o,l;this.ctx=t;const n=Tb(t.player);if(!n)return;const i=t.enemies??this.enemiesSystem;this.pendingNova.active&&i&&(i.applySolarNova(this.pendingNova.position,this.pendingNova.stats,t),this.pendingNova.active=!1);for(const c of this.emberBolts)c.active&&(c.previous.copy(c.position),c.position.addScaledVector(c.velocity,e),c.life-=e,i!=null&&i.checkProjectileHits(c,t.stats??{},t)?pi(c):(c.life<=0||c.position.y<Ir(c.position.x,c.position.z)-.05)&&(this.spawnBurst(c.position.x,c.position.y,c.position.z,16750916,6,2),pi(c)));for(const c of this.enemyProjectiles)c.active&&(c.previous.copy(c.position),c.position.addScaledVector(c.velocity,e),c.life-=e,wb(c.previous,c.position,n.x,n.y+.85,n.z)<=(c.radius+.65)**2?((r=t.onPlayerHit)==null||r.call(t,c.damage,"ice"),this.spawnBurst(c.position.x,c.position.y,c.position.z,8645375,9,4),pi(c)):(c.life<=0||c.position.y<Ir(c.position.x,c.position.z)-.1)&&pi(c));for(const c of this.shockwaves){if(!c.active)continue;const h=c.radius;c.radius=Math.min(c.maxRadius,h+c.speed*e),c.mesh.scale.setScalar(c.radius),c.mesh.material.opacity=Math.max(.18,1-c.radius/c.maxRadius*.7);const u=Math.hypot(n.x-c.position.x,n.z-c.position.z);!c.friendly&&!c.hit&&u<=c.radius+.55&&u>=h-.8&&(c.hit=!0,(!c.jumpable||n.y-Ir(n.x,n.z)<=.65)&&((o=t.onPlayerHit)==null||o.call(t,c.damage,"shockwave"))),c.radius>=c.maxRadius&&pi(c)}let s=!1;for(let c=0;c<this.particleSlots.length;c++){const h=this.particleSlots[c];h.life<=0||(h.life=Math.max(0,h.life-e),h.velocity.y-=8*e,h.position.addScaledVector(h.velocity,e),this._writeParticle(c,h.size*h.life/h.maxLife),s=!0)}s&&(this.particles.instanceMatrix.needsUpdate=!0);for(const c of this.healthOrbs){if(!c.active)continue;c.life+=e,this.scratch.set(n.x,n.y+.85,n.z).sub(c.position);const h=this.scratch.length();h<=(c.tutorial?1.2:6)&&(c.pulled=!0),c.pulled?h<.65?(t.onPlayerHeal?t.onPlayerHeal(c.amount):t.state&&(t.state.health=Math.min(t.state.maxHealth??100,(t.state.health??0)+c.amount)),(l=t.onFloatingText)==null||l.call(t,c.position,"+"+c.amount+" CAN","heal"),this.spawnBurst(c.position.x,c.position.y,c.position.z,16760176,12,3),pi(c)):c.position.addScaledVector(this.scratch,Math.min(1,e*12/h)):(c.position.y=c.baseY+Math.sin(c.life*3)*.15,c.mesh.rotation.y+=e*2)}}reset(){for(const e of[this.emberBolts,this.enemyProjectiles,this.shockwaves,this.healthOrbs,this.telegraphs])for(const t of e)pi(t);for(let e=0;e<this.particleSlots.length;e++)this.particleSlots[e].life=0,this._writeParticle(e,0);this.particles.instanceMatrix.needsUpdate=!0,this.particleCursor=0,this.pendingNova={active:!1,position:new I,stats:null},this.ctx=null}}const Zn=(a,e)=>Math.max(Ot,wt(a,e)),Yt=(a,e)=>Math.hypot(a.x-e.x,a.z-e.z),vu=a=>{var e;return((e=a==null?void 0:a.getPosition)==null?void 0:e.call(a))??(a==null?void 0:a.position)??a},Ab=new I(0,1,0),Cb=15,nl=25,yu=2.5,Rb=80,Pb={mirror:"Ateş Aynası [Sol Tık]",root:"Buz Kökü [Q ile Kır]",resonance:"Tını Kristali"},Ib={stalker:["Buzul İzcisi",55,.85,1.4,5.7],archer:["Kırağı Okçusu",48,.9,1.8,3.3],golem:["Kalkanlı Buz Golemi",130,1.45,2.6,2.4],totem:["Sis Çağırıcı",75,.95,2.4,0],boss:["KIŞ HANI",900,2.5,4.8,3.5],pylon:["Buzul Dikilitaşı",90,1.2,3,0]};function is(a,e,t){return a?a instanceof Map?a.get(e):Array.isArray(a)?a.find(n=>{var i;return(n==null?void 0:n.id)===e||((i=n==null?void 0:n.def)==null?void 0:i.id)===e})??a[t]:a[e]:null}function il(a,e){a==null||a.traverse(t=>{t.isMesh&&(t.visible=e)})}function Bd(a){const e=a.clone(!1);for(const t of a.children)t.isLight||e.add(Bd(t));return e}function bu(a,e,t,n){const i=e.x-a.x,s=e.y-a.y,r=e.z-a.z,o=a.x-t.position.x,l=a.y-t.position.y-t.height*.6,c=a.z-t.position.z,h=i*i+s*s+r*r,u=o*o+l*l+c*c-(t.radius+n)**2;if(u<=0)return 0;if(!h)return 1/0;const d=o*i+l*s+c*r,f=d*d-h*u;if(f<0)return 1/0;const g=(-d-Math.sqrt(f))/h;return g>=0&&g<=1?g:1/0}class Lb{constructor(e,t,n,i,s={}){i||(s=t??{},i=Od.get(e),t=i.world,n=i.models),this.world=t,this.models=n??{},this.combat=i,this.callbacks=s,i.enemiesSystem=this,this.root=new Ve,this.root.name="Enemies and trials",e.add(this.root),this.enemies=[],this.targets=[],this.trials=Xa.map(u=>({def:u,members:[],unlocked:!1})),this.shards=[],this.pylons=[],this.summons=[],this.dir=new I,this.origin=new I,this.velocity=new I,this.projected=new I,this.geometry={crystal:new jn(1),box:new An(1,1,1),sphere:new Et(1,12,8),cone:new Vt(1,1,8),column:new it(.65,1,1,6),ring:new En(1,.07,6,24)},this.material={ice:new Re({color:5940685,roughness:.34,metalness:.32,emissive:1195113,emissiveIntensity:.75}),dark:new Re({color:1650508,roughness:.75}),brass:new Re({color:12094018,metalness:.7,roughness:.4}),glow:new Qe({color:8187647}),gold:new Qe({color:16760642}),red:new Qe({color:16729413}),ward:new Qe({color:7527423,transparent:!0,opacity:.33,depthWrite:!1,side:yt})};const r=$t.camp;this.dummies=[this._target("dummy_1","dummy",r.x-3.6,r.z-11),this._target("dummy_2","dummy",r.x+3.6,r.z-11)],this.gate=this._target("courtyard_seal","gate",0,62.6);const o=[[[-78,62],[-98,52],[-104,34]],[[80,34],[95,42],[102,37]],[[76,-43],[92,-47],[97,-59]]],l=["mirror","root","resonance"];for(let u=0;u<3;u++){const d=this.trials[u];o[u].forEach(([f,g],_)=>d.members.push(this._target(d.def.id+"_"+_,l[u],f,g,d)))}[["stalker",-55,44],["archer",-72,38],["stalker",-89,60],["totem",-94,35],["golem",-76,49],["stalker",55,48],["archer",73,30],["golem",87,52],["totem",99,29],["stalker",96,55],["stalker",57,-20],["archer",74,-30],["totem",83,-58],["golem",99,-43],["archer",91,-68],["stalker",-52,-30],["archer",-70,-55],["golem",-84,-45,!0],["totem",-94,-41,!0],["totem",-77,-57,!0],["stalker",-20,28],["archer",22,17],["golem",-20,-65],["stalker",18,-79]].forEach(([u,d,f,g],_)=>{const p=this._enemy("enemy_"+_,u,d,f,!!g);g&&(p.trial=this.trials[3],p.trial.members.push(p))});const h=$t.summit;this.boss=this._enemy("boss_winter_lord","boss",h.x,h.z-5,!0,!0);for(let u=0;u<3;u++){const d=Math.PI/2+u*Math.PI*2/3;this.pylons.push(this._enemy("pylon_"+u,"pylon",h.x+12*Math.cos(d),h.z+12*Math.sin(d),!1,!0))}this.summons.push(this._enemy("summon_1","stalker",h.x-8,h.z+6,!1,!0)),this.summons.push(this._enemy("summon_2","stalker",h.x+8,h.z+6,!1,!0)),this.meteors=Array.from({length:3},()=>({x:0,z:0,radius:3.3,telegraph:null})),this.meteorTimer=0,Ac.forEach((u,d)=>{const f=is(t.shards,u.id,d),g=(f==null?void 0:f.root)??(f==null?void 0:f.group)??(f==null?void 0:f.mesh)??(f!=null&&f.isObject3D?f:null)??this._part(this.root,"crystal","gold",u.x,Zn(u.x,u.z)+1,u.z,.38,.8,.38);this.shards.push({def:u,rec:f,mesh:g,base:g.position.clone(),scale:g.scale.clone(),collected:!1,pulled:!1})}),this.reset()}_part(e,t,n,i,s,r,o,l,c){const h=new ee(this.geometry[t],this.material[n]);return h.position.set(i,s,r),h.scale.set(o,l,c),e.add(h),h}_target(e,t,n,i,s=null){const r=new Ve;r.position.set(n,Zn(n,i),i),this.root.add(r),this._part(r,"column","dark",0,.25,0,.8,.5,.8);let o;if(t==="mirror")this._part(r,"ring","brass",0,1.55,0,.9,.9,.9),o=this._part(r,"sphere","dark",0,1.55,0,.67,.67,.21);else{const h=t==="gate"?2.5:1.45;o=this._part(r,"crystal","ice",0,h,0,t==="gate"?1.5:.65,h,.65),this._part(r,"crystal","glow",-.62,.8,0,.24,.8,.24),this._part(r,"crystal","glow",.62,.8,0,.24,.8,.24),(t==="root"||t==="gate")&&this._part(r,"sphere","ward",0,h,0,1.35,h,1.05)}let l=null;if(s){l=new Ve,r.add(l);const h=t==="mirror"?"gold":"glow";this._part(l,"ring",h,0,1.5,0,1.15,1.4,1),this._part(l,"ring",h,0,1.5,0,1.15,1.4,1).rotation.y=Math.PI/2,this._part(l,"crystal",h,0,3.3,0,.19,.35,.19)}const c={id:e,kind:t,root:r,position:r.position,core:o,marker:l,trial:s,done:!1,radius:t==="gate"?2:s?1.55:1.1,height:t==="gate"?3.3:2.4};return this.targets.push(c),c}_fallback(e,t){const n=(r,o,l,c,h,u,d,f)=>this._part(e,r,o,l,c,h,u,d,f);if(t==="totem"||t==="pylon"){n("column","dark",0,.35,0,.95,.7,.95),n("crystal","ice",0,1.65,0,.65,1.6,.65),n("crystal","glow",0,2.5,0,.32,.8,.32),n("ring","glow",0,1.25,0,.85,.85,.85).rotation.x=Math.PI/2;return}const i=t==="golem"||t==="boss",s=i?2.7:1.65;n("sphere","dark",0,s*.54,0,i?1.15:.55,s*.36,.58),n("crystal","ice",0,s*.66,.32,i?.9:.42,.69,.46),n("sphere","ice",0,s*1.01,.12,i?.62:.36,.46,.36);for(const r of[-1,1])n("crystal","glow",r*.19,s*1.05,.42,.1,.09,.11),n("box","ice",r*(i?.83:.39),s*.51,0,.36,s*.48,.39).rotation.z=r*.15,n("box","dark",r*.33,.31,0,.42,.62,.46),n("crystal","ice",r*(i?.95:.45),s*.87,0,.35,.58,.39);if(t==="archer"&&n("ring","glow",.85,1.2,.3,.45,.8,.45),t==="boss"){for(let r=-1;r<=1;r++)n("cone","glow",r*.34,3.4,.1,.18,.85,.18);n("box","dark",1.5,2.1,.35,.14,3.8,.14),n("crystal","ice",1.5,4,.35,.55,.8,.24),e.scale.setScalar(1.4)}}_enemy(e,t,n,i,s=!1,r=!1){const[o,l,c,h,u]=Ib[t],d=new Ve;d.position.set(n,Zn(n,i),i),this.root.add(d);const f=new Ve;d.add(f);const g=this.models[t==="boss"?"boss_winter_lord":"enemy_"+t]??this.models[t==="pylon"?"frost_pylon":""];if(g&&!g.isLight){const x=Bd(g);f.add(x),d.updateWorldMatrix(!0,!0);const T=new vn().setFromObject(x),E=T.getSize(new I);if(E.y>0){x.scale.multiplyScalar(h*1.3/E.y),T.setFromObject(x);const A=T.getCenter(new I);x.position.x-=A.x-n,x.position.z-=A.z-i,x.position.y-=T.min.y-d.position.y}}else this._fallback(f,t);const _=this._part(d,"sphere","ward",0,h*.64,t==="golem"?.85:0,c*1.2,h*.8,t==="golem"?.35:c*1.2),p=this._part(d,"ring","glow",0,.12,0,c*1.2,c*1.2,1);p.rotation.x=Math.PI/2;const m=this._part(d,"crystal","red",0,h*1.35,0,.22,.4,.22),v=l*(s&&t!=="boss"?1.45:1),y={id:e,type:t,name:s&&t!=="boss"?"Elit "+o:o,root:d,visual:f,position:d.position,home:d.position.clone(),shield:_,aura:p,charge:m,elite:s,reserved:r,hp:v,maxHp:v,radius:c,height:h,speed:u,active:!r,shielded:t==="golem",stunned:0,invulnerable:!1,cooldown:0,attack:"",windup:0,telegraph:null,attackDir:new I,target:new I,phase:1,attackIndex:0,dashRemaining:0,dashHit:!1,buffed:!1,trial:null};return this.enemies.push(y),y}_resetEnemy(e,t=!e.reserved){this._cancelAttack(e),e.active=e.root.visible=t,e.position.copy(e.home),e.root.rotation.y=0,e.visual.rotation.set(0,0,0),e.visual.position.y=0,e.hp=e.maxHp,e.shielded=e.shield.visible=e.type==="golem",e.aura.visible=e.charge.visible=!1,e.stunned=0,e.invulnerable=!1,e.cooldown=e.type==="totem"?3.4:.8+Math.random(),e.phase=1,e.riseRemaining=0,e.attackIndex=0,e.dashHit=e.buffed=!1,e.calm=yu,e.engaged=e.returning=!1,e.respawnRemaining=0}_setTargetDone(e,t){e.done=t,e.root.visible=!t||e.kind==="mirror"||e.kind==="resonance",e.core.material=t?this.material.gold:e.kind==="mirror"?this.material.dark:this.material.ice,e.marker&&(e.marker.visible=!t)}reset(){var e,t,n,i;this.combat.reset(),this.dialogue=null,this.time=0;for(const s of this.enemies)this._resetEnemy(s);for(const s of this.targets)this._setTargetDone(s,!1);for(const s of this.trials)s.unlocked=!1,(t=(e=is(this.world.chimes,s.def.id,s.def.index))==null?void 0:e.setTrialUnlocked)==null||t.call(e,!1);for(const s of this.shards)s.collected=s.pulled=!1,s.mesh.position.copy(s.base),s.mesh.scale.copy(s.scale),il(s.mesh,!0);this._clearMeteors(),(i=(n=this.world).setCourtyardGateOpen)==null||i.call(n,!1),this.tutorialOrb=this.combat.spawnHealthOrb(2.2,Zn(2.2,82.8)+.7,82.8,35),this.tutorialOrb&&(this.tutorialOrb.tutorial=!0),this.tutorialHealed=!1}applyLoadedState(e){var n,i,s,r;this.reset();const t=e.tutorial;for(let o=0;o<this.dummies.length;o++)this._setTargetDone(this.dummies[o],o<t.targetsHit||t.skipped);this._setTargetDone(this.gate,t.gateBroken||t.skipped),(i=(n=this.world).setCourtyardGateOpen)==null||i.call(n,!!(t.gateBroken||t.skipped)),this.tutorialHealed=!!(t.healed||t.skipped),this.tutorialHealed&&this._hideTutorialOrb();for(const o of this.trials){const l=e.litChimes.includes(o.def.id);o.unlocked=l||e.unlockedTrials.includes(o.def.id);const c=is(this.world.chimes,o.def.id,o.def.index);if((s=c==null?void 0:c.setTrialUnlocked)==null||s.call(c,o.unlocked),(r=c==null?void 0:c.setLit)==null||r.call(c,l,!0),o.unlocked)for(const h of o.members)h.kind?this._setTargetDone(h,!0):(h.hp=0,h.active=h.root.visible=!1)}this._disperseClearedEnemies(e);for(const o of this.shards)o.collected=e.collectedShards.includes(o.def.id),il(o.mesh,!o.collected),o.rec&&(o.rec.collected=o.collected);Ws.forEach((o,l)=>{var c,h;return(h=(c=is(this.world.relics,o.id,l))==null?void 0:c.setOpened)==null?void 0:h.call(c,e.collectedRelics.includes(o.id))}),e.boss.active=!1,e.boss.defeated||(e.boss.phase=1),e.beacon.unlocked=e.boss.defeated||e.beacon.completed,this._syncBeacon(e)}_hideTutorialOrb(){var e;(e=this.tutorialOrb)!=null&&e.active&&this.tutorialOrb.tutorial&&(this.tutorialOrb.active=this.tutorialOrb.mesh.visible=!1),this.tutorialOrb=null}skipTutorial(e){var t,n;this.tutorialHealed=!0,Object.assign(e.tutorial,{completed:!0,skipped:!0,healed:!0,targetsHit:2,gateBroken:!0,dashed:!0});for(const i of this.dummies)this._setTargetDone(i,!0);this._setTargetDone(this.gate,!0),this._hideTutorialOrb(),(n=(t=this.world).setCourtyardGateOpen)==null||n.call(t,!0),this._save()}_save(){var e,t;this.callbacks.onCheckpoint?this.callbacks.onCheckpoint():(t=(e=this.callbacks).onSave)==null||t.call(e)}_float(e,t,n,i="damage"){var s;this.projected.copy(t),this.projected.y+=1.5,(s=e.onFloatingText)==null||s.call(e,this.projected,n,i)}_heal(e,t){var n;e.onPlayerHeal?e.onPlayerHeal(t):e.state.health=Math.min(((n=e.stats)==null?void 0:n.maxHealth)??e.state.maxHealth??100,e.state.health+t)}_hitTarget(e,t,n){var i,s,r,o,l,c;if(!e.done){if(e.kind==="gate"||e.kind==="root"){if(!t){this._float(n,e.position,"KALKANLI! Sağ Tık / Q kullan","shield"),(s=(i=n.audio)==null?void 0:i.playShieldBlock)==null||s.call(i);return}}else if((e.kind==="mirror"||e.kind==="dummy")&&t)return;this._setTargetDone(e,!0),this.combat.spawnBurst(e.position.x,e.position.y+1.4,e.position.z,16762731,24,5),e.kind==="dummy"&&(n.state.tutorial.targetsHit=Math.min(2,n.state.tutorial.targetsHit+1)),e.kind==="gate"&&(n.state.tutorial.gateBroken=!0,(o=(r=this.world).setCourtyardGateOpen)==null||o.call(r,!0),(c=(l=n.audio)==null?void 0:l.playShieldBreak)==null||c.call(l),this._save()),e.trial&&this._checkTrial(e.trial,n)}}_checkTrial(e,t){var n,i,s,r;e.unlocked||!e.members.every(o=>o.kind?o.done:!o.active)||(e.unlocked=!0,t.state.unlockedTrials.includes(e.def.id)||t.state.unlockedTrials.push(e.def.id),(i=(n=is(this.world.chimes,e.def.id,e.def.index))==null?void 0:n.setTrialUnlocked)==null||i.call(n,!0),(r=(s=t.hud)==null?void 0:s.showToast)==null||r.call(s,"Çan mührü açıldı!",e.def.name,4),this._save())}findAimAssistTarget(e,t,n=36){const i=t.clone().normalize(),s=Math.hypot(i.x,i.z);if(s===0||n<=0)return null;const r=new I,o=Math.cos(32*Math.PI/180);let l=null,c=1/0;const h=u=>{r.set(u.position.x,u.position.y+u.height*.55,u.position.z).sub(e);const d=r.length(),f=Math.hypot(r.x,r.z);if(!f||d>n)return;const g=(r.x*i.x+r.z*i.z)/(f*s),_=r.dot(i)/d;if(g<.96||_<o)return;const p=d/n+(1-g)/.04+(1-_);p<c&&(c=p,l=r.clone().add(e))};for(const u of this.enemies)u.active&&h(u);for(const u of this.targets)!u.done&&(u.kind==="dummy"||u.trial)&&h(u);return l}checkProjectileHits(e,t,n){var c,h,u,d,f,g;const i=e.position??e.mesh.position,s=e.previous??i;let r=null,o=1/0;for(const _ of this.targets){if(_.done)continue;const p=bu(s,i,_,e.radius??.25);p<o&&(r=_,o=p)}for(const _ of this.enemies){if(!_.active)continue;const p=bu(s,i,_,e.radius??.25);p<o&&(r=_,o=p)}if(!r)return!1;i.lerpVectors(s,i,o);const l=e.damage??t.boltDamage??20;if(r.kind?this._hitTarget(r,!1,n):this._damage(r,l,!1,e.velocity,n,t),this.combat.spawnBurst(i.x,i.y,i.z,16756295,e.isThirdCombo?27:10,4),(h=(c=this.world).flashCombatLight)==null||h.call(c,i.x,i.y,i.z,16747573,2.5,.15),(d=(u=n.hud)==null?void 0:u.triggerHitMarker)==null||d.call(u,e.isThirdCombo?"crit":"hit"),(g=(f=n.audio)==null?void 0:f.playWispHit)==null||g.call(f),e.aoeRadius||e.isThirdCombo){const _=e.aoeRadius||3.2;for(const p of this.enemies)p!==r&&p.active&&Yt(p.position,i)<=_&&this._damage(p,l*.65,!1,e.velocity,n,t);for(const p of this.targets)p!==r&&!p.done&&Yt(p.position,i)<=_&&this._hitTarget(p,!1,n)}return!0}applySolarNova(e,t={},n){const i=t.novaRadius??8.5;for(const s of this.targets)!s.done&&Yt(s.position,e)<=i&&this._hitTarget(s,!0,n);for(const s of this.enemies)s.active&&Yt(s.position,e)<=i+s.radius&&this._damage(s,t.novaDamage??40,!0,null,n,t)}_damage(e,t,n,i,s,r){var o,l,c,h,u,d;if(e.active){if(e.invulnerable){this._float(s,e.position,"MUTLAK BUZ ZIRHI!","shield"),(l=(o=s.audio)==null?void 0:o.playShieldBlock)==null||l.call(o);return}if(e.shielded)if(n){e.shielded=e.shield.visible=!1,e.stunned=4,this._cancelAttack(e),this.combat.spawnBurst(e.position.x,e.position.y+1.5,e.position.z,9431551,42,6),this._float(s,e.position,"+%50 HASAR!","crit"),(h=(c=s.audio)==null?void 0:c.playShieldBreak)==null||h.call(c);const f=r.hammerHealOnBreak??(s.state.collectedRelics.includes("relic_hammer")?18:0);f&&this._heal(s,f)}else{if((i?-Math.sin(e.root.rotation.y)*i.x-Math.cos(e.root.rotation.y)*i.z:1)>=-.1){this._float(s,e.position,"KALKAN!","shield"),(d=(u=s.audio)==null?void 0:u.playShieldBlock)==null||d.call(u);return}t*=1.35}if(e.stunned>0?t*=1.5:e.buffed&&(t*=.8),!n&&Math.random()<(r.critChance??0)&&(t*=1.5),e.hp=Math.max(0,e.hp-t),this._float(s,e.position,String(Math.round(t)),e.stunned>0?"crit":"damage"),e.type==="boss"&&e.phase===1&&e.hp<=e.maxHp*.65){e.hp=e.maxHp*.65,this._phaseTwo(s);return}if(e.type==="boss"&&e.phase===2&&e.hp<=e.maxHp*.3){e.hp=Math.max(e.hp,e.maxHp*.3),this._phaseThree(s);return}e.hp<=0&&this._kill(e,s)}}_kill(e,t){var r,o,l,c,h,u,d,f,g,_,p;this._cancelAttack(e),e.active=e.root.visible=!1,!e.reserved&&!e.trial&&(e.respawnRemaining=Rb);const n=e.type==="boss",i=e.position;this.combat.spawnBurst(i.x,i.y+e.height*.7,i.z,n?16765293:9035775,n?120:32,n?11:6),n&&this.combat.spawnBurst(i.x,i.y+2,i.z,9497343,80,9),(o=(r=this.world).flashCombatLight)==null||o.call(r,i.x,i.y+1.5,i.z,n?16760664:9362431,n?9:3,.25),t.state.stats.enemiesDefeated=(t.state.stats.enemiesDefeated??0)+1,(c=(l=t.audio)==null?void 0:l.playWispDisperse)==null||c.call(l);const s=((h=t.stats)==null?void 0:h.maxHealth)??t.state.maxHealth??100;if(!n&&(t.state.health<s*.35||Math.random()<.65)&&this.combat.spawnHealthOrb(i.x,i.y+.6,i.z),e.trial&&this._checkTrial(e.trial,t),e.type==="pylon"&&this.boss.invulnerable&&this.pylons.every(m=>!m.active)&&(this.boss.invulnerable=this.boss.shield.visible=!1,this.boss.stunned=5,this._cancelAttack(this.boss),this.combat.spawnBurst(this.boss.position.x,this.boss.position.y+3,this.boss.position.z,8576511,70,8),(d=(u=t.audio)==null?void 0:u.playShieldBreak)==null||d.call(u),(g=(f=t.hud)==null?void 0:f.showToast)==null||g.call(f,"Mutlak Buz Zırhı parçalandı!","Kış Hanı diz çöktü. +%50 hasar!",5)),n){this._clearMeteors();for(const m of this.summons)this._cancelAttack(m),m.active=m.root.visible=!1;t.state.boss.active=!1,t.state.boss.defeated=t.state.beacon.unlocked=!0,this._syncBeacon(t.state),(p=(_=t.hud)==null?void 0:_.showToast)==null||p.call(_,"Kış Hanı yenildi!","Büyük Fener'i tutuştur.",6),this._save()}}_cancelAttack(e){this.combat.releaseTelegraph(e.telegraph),e.telegraph=null,e.attack="",e.windup=e.dashRemaining=0,e.charge.visible=!1}_isClearedRegion(e,t){return!e.reserved&&Xa.some(n=>t.litChimes.includes(n.id)&&Yt(e.home,n)<=48)}_disperseEnemy(e,t=!1){e.active&&(t&&this.combat.spawnBurst(e.position.x,e.position.y+e.height*.55,e.position.z,9035775,18,4),this._cancelAttack(e),e.active=e.root.visible=!1),e.respawnRemaining=0}_disperseClearedEnemies(e,t=!1){for(const n of this.enemies)this._isClearedRegion(n,e)&&this._disperseEnemy(n,t)}_circle(e,t,n){const i=this.combat.acquireTelegraph("circle");return i?(i.mesh.position.set(e,Zn(e,t)+.13,t),i.mesh.scale.set(n,1,n),i):null}_begin(e,t,n,i,s=0,r=0){if(e.attack=t,e.windup=n,e.target.copy(i),e.attackDir.set(i.x-e.position.x,0,i.z-e.position.z).normalize(),e.attackDir.lengthSq()===0&&e.attackDir.set(0,0,1),e.root.rotation.y=Math.atan2(e.attackDir.x,e.attackDir.z),e.charge.visible=!0,t==="bossCharge"){const o=e.position.x-$t.summit.x,l=e.position.z-$t.summit.z,c=o*e.attackDir.x+l*e.attackDir.z;s=Math.max(2,-c+Math.sqrt(Math.max(0,c*c+23.5**2-o*o-l*l)))}if(e.attackLength=s,s){const o=this.combat.acquireTelegraph("line");if(o){const l=e.position.x+e.attackDir.x*s/2,c=e.position.z+e.attackDir.z*s/2;o.mesh.position.set(l,Zn(l,c)+.13,c),o.mesh.rotation.y=e.root.rotation.y,o.mesh.scale.set(r,1,s)}e.telegraph=o}else r&&(e.telegraph=this._circle(e.position.x,e.position.z,r))}_volley(e,t,n,i){this.origin.set(e.position.x,e.position.y+e.height*.75,e.position.z),this.dir.set(e.target.x-this.origin.x,e.target.y+.85-this.origin.y,e.target.z-this.origin.z).normalize();for(let s=0;s<t;s++)this.velocity.copy(this.dir).applyAxisAngle(Ab,(s-(t-1)/2)*.16).multiplyScalar(i),this.combat.spawnEnemyProjectile(this.origin,this.velocity,n,e.type==="boss"?.66:.45)}_move(e,t,n,i){const s=e.position.x+t*i,r=e.position.z+n*i,o=wt(s,r);return o<Ot-.1?!1:(e.position.set(s,o,r),!0)}_finishAttack(e,t,n){var s;const i=e.attack;switch(this._cancelAttack(e),i){case"stalkerDash":case"bossCharge":e.attack=i,e.dashRemaining=i==="bossCharge"?e.attackLength:8,e.dashHit=!1;break;case"archer":this._volley(e,3,12,16),e.cooldown=2.5;break;case"golem":this.combat.spawnEnemyShockwave(e.position,5,10,22,!0),e.cooldown=3;break;case"totem":this.combat.spawnEnemyShockwave(e.position,14,8,13,!0),e.cooldown=2.95;break;case"bossVolley":this._volley(e,5,16,19),e.cooldown=1.5;break;case"bossWave":this.combat.spawnEnemyShockwave(e.position,29,12,23,!0),e.cooldown=1.7;break;case"bossHalberd":{const r=t.x-e.position.x,o=t.z-e.position.z,l=r*e.attackDir.x+o*e.attackDir.z,c=Math.abs(r*e.attackDir.z-o*e.attackDir.x);l>=-.5&&l<=10&&c<=2.1&&((s=n.onPlayerHit)==null||s.call(n,28,"boss")),e.cooldown=1.4;break}}this.combat.spawnBurst(e.position.x,e.position.y+.8,e.position.z,7658751,12,4)}_dash(e,t,n,i){var g,_,p;const s=e.type==="boss",r=Math.min(e.dashRemaining,t*(s?22:19)),o=e.position.x,l=e.position.z,c=this._move(e,e.attackDir.x*r,e.attackDir.z*r,1);e.dashRemaining-=r;const h=n.x-o,u=n.z-l,d=Xr.clamp(h*e.attackDir.x+u*e.attackDir.z,0,r);Math.hypot(h-d*e.attackDir.x,u-d*e.attackDir.z)<(s?3.2:1.4)&&!e.dashHit&&!((_=(g=i.player)==null?void 0:g.isInvulnerable)!=null&&_.call(g))&&Math.abs(n.y-e.position.y)<(s?3.5:2)&&(e.dashHit=((p=i.onPlayerHit)==null?void 0:p.call(i,s?32:14,s?"boss":"stalker"))!==!1),(!c||e.dashRemaining<=0||s&&Yt(e.position,$t.summit)>=23.5)&&(e.dashRemaining=0,e.attack="",e.cooldown=s?1.4:2,s&&!e.dashHit&&(e.stunned=3.5,this.combat.spawnBurst(e.position.x,e.position.y+2,e.position.z,10083839,50,7),this._float(i,e.position,"SERSEMLEDİ!","crit")))}_updateEnemy(e,t,n,i){if(this._isClearedRegion(e,i.state)){this._disperseEnemy(e);return}if(!e.active){e.respawnRemaining>0&&(e.respawnRemaining=Math.max(0,e.respawnRemaining-t),e.respawnRemaining===0&&this._resetEnemy(e,!0));return}if(e.riseRemaining>0){e.riseRemaining=Math.max(0,e.riseRemaining-t),e.visual.position.y=(e.type==="boss"?7:-3)*e.riseRemaining;return}if(e.type==="pylon")return;const s=Yt(e.position,n);if(e.type!=="boss"){const c=Yt(e.position,e.home);if(!e.returning&&(c>nl||e.engaged&&Yt(n,e.home)>nl)&&(this._cancelAttack(e),e.engaged=!1,e.returning=!0,e.calm=yu),e.returning){if(c<=.15||e.speed===0)e.position.copy(e.home),e.returning=!1;else{const h=(e.home.x-e.position.x)/c,u=(e.home.z-e.position.z)/c;e.root.rotation.y=Math.atan2(h,u);const d=Math.min(c,e.speed*t);this._move(e,h*d,u*d,1)||(e.position.copy(e.home),e.returning=!1)}return}}if(e.calm>0){e.calm=Math.max(0,e.calm-t);return}if(e.type!=="boss"&&!e.engaged){if(s>Cb||Yt(n,e.home)>nl)return;e.engaged=!0}if(e.buffed=!1,e.type!=="totem"&&e.type!=="boss"){for(const c of this.enemies)if(c.type==="totem"&&c.active&&Yt(c.position,e.position)<=13){e.buffed=!0;break}}if(e.aura.visible=e.buffed,e.stunned>0){e.stunned=Math.max(0,e.stunned-t),e.visual.rotation.x=e.stunned>0&&e.type==="boss"?-.18:0;return}if(e.dashRemaining>0){this._dash(e,t,n,i);return}if(e.windup>0){e.windup-=t,e.charge.scale.setScalar(.32+.12*Math.sin(this.time*22)),e.windup<=0&&this._finishAttack(e,n,i);return}e.cooldown-=t;const r=(n.x-e.position.x)/Math.max(s,.01),o=(n.z-e.position.z)/Math.max(s,.01),l=Math.atan2(r,o);if(e.type==="golem"){const c=Math.atan2(Math.sin(l-e.root.rotation.y),Math.cos(l-e.root.rotation.y));e.root.rotation.y+=Xr.clamp(c,-t*2.2,t*2.2)}else e.root.rotation.y=l;if(e.type==="boss"){this._updateBoss(e,t,n,s,r,o);return}if(e.type==="stalker"){if(s<=9&&e.cooldown<=0)this._begin(e,"stalkerDash",.65,n,8,2);else if(s>3&&s<28){const c=.55*Math.sin(this.time*1.7+e.home.x);this._move(e,(r*.7+o*c)*e.speed,(o*.7-r*c)*e.speed,t)}}else if(e.type==="archer"){if(s<=22&&e.cooldown<=0)this._begin(e,"archer",.75,n,Math.min(s+2,24),1.4);else if(s<9||s>15&&s<30){const c=s<9?-1:1;this._move(e,r*e.speed*c,o*e.speed*c,t)}}else e.type==="golem"?s<=4.5&&e.cooldown<=0?this._begin(e,"golem",.9,n,0,4.2):s>3&&s<27&&this._move(e,r*e.speed,o*e.speed,t):e.type==="totem"&&s<=24&&e.cooldown<=0&&this._begin(e,"totem",.45,n,0,2.3)}_startBoss(e){var t,n,i,s,r,o;e.state.boss.active||e.state.boss.defeated||e.state.litChimes.length<ei||(this._resetEnemy(this.boss,!0),this.boss.riseRemaining=1,this.boss.visual.position.y=7,e.state.boss.active=!0,e.state.boss.phase=1,(n=(t=e.audio)==null?void 0:t.playBossRoar)==null||n.call(t),(s=(i=e.hud)==null?void 0:i.showToast)==null||s.call(i,"KIŞ HANI","Boz Sisin Efendisi",4),this.combat.spawnBurst(this.boss.position.x,this.boss.position.y+3,this.boss.position.z,9428223,60,6),(o=(r=this.callbacks).onBossStart)==null||o.call(r))}_phaseTwo(e){var n,i,s,r;const t=this.boss;this._cancelAttack(t),t.phase=e.state.boss.phase=2,t.invulnerable=t.shield.visible=!0,t.stunned=0;for(const o of this.pylons)this._resetEnemy(o,!0),o.riseRemaining=1,o.visual.position.y=-3,this.combat.spawnBurst(o.position.x,o.position.y+1,o.position.z,8841727,24,4);for(const o of this.summons)this._resetEnemy(o,!0);(i=(n=e.hud)==null?void 0:n.showToast)==null||i.call(n,"Mutlak Buz Zırhı","Üç Buzul Dikilitaşını yok et!",5),(r=(s=e.audio)==null?void 0:s.playBossRoar)==null||r.call(s)}_phaseThree(e){var n,i,s,r;const t=this.boss;this._cancelAttack(t),t.phase=e.state.boss.phase=3,t.invulnerable=t.shield.visible=!1,t.cooldown=.65,(i=(n=e.audio)==null?void 0:n.playBossRoar)==null||i.call(n),(r=(s=e.hud)==null?void 0:s.showToast)==null||r.call(s,"Buzul Meteor Yağmuru","Kırmızı alanlardan ve Yıkıcı Hücumdan kaç!",5)}_startMeteors(e){for(let t=0;t<this.meteors.length;t++){const n=this.meteors[t],i=this.time*.5+t*Math.PI*2/3;n.x=e.x+(t?Math.cos(i)*5:0),n.z=e.z+(t?Math.sin(i)*5:0),n.telegraph=this._circle(n.x,n.z,n.radius)}this.meteorTimer=1.15}_clearMeteors(){for(const e of this.meteors)this.combat.releaseTelegraph(e.telegraph),e.telegraph=null;this.meteorTimer=0}_updateMeteors(e,t,n){var s,r,o;if(this.meteorTimer<=0||(this.meteorTimer-=e,this.meteorTimer>0))return;let i=!1;for(const l of this.meteors){const c=Zn(l.x,l.z);this.combat.spawnBurst(l.x,c+.8,l.z,8578303,36,9),(r=(s=this.world).flashCombatLight)==null||r.call(s,l.x,c+1,l.z,6672383,4,.2),Math.hypot(l.x-t.x,l.z-t.z)<=l.radius&&(i=!0)}i&&((o=n.onPlayerHit)==null||o.call(n,27,"meteor")),this._clearMeteors()}_updateBoss(e,t,n,i,s,r){if(e.invulnerable)return;if(e.cooldown>0){i>9&&i<33&&e.phase<3&&this._move(e,s*3.4,r*3.4,t);return}const o=e.attackIndex++;if(e.phase<3)switch(o%3){case 0:this._begin(e,"bossVolley",.85,n,Math.min(i+3,34),3);break;case 1:this._begin(e,"bossWave",.9,n,0,4);break;case 2:this._begin(e,"bossHalberd",.95,n,10,4);break}else o%2===0?(this._startMeteors(n),e.cooldown=1.8):this._begin(e,"bossCharge",1.05,n,29,5)}_syncBeacon(e){var n,i,s,r,o,l,c;const t=this.world.greatBeacon??this.world.beacon;t!=null&&t.setUnlockedCount?t.setUnlockedCount(e.litChimes.length):(n=t==null?void 0:t.setUnlocked)==null||n.call(t,e.beacon.unlocked),(i=t==null?void 0:t.setCharge)==null||i.call(t,e.beacon.completed?1:0),(s=t==null?void 0:t.setIgnited)==null||s.call(t,e.beacon.completed),(r=t==null?void 0:t.setSealOpen)==null||r.call(t,e.beacon.unlocked),(o=t==null?void 0:t.setProgress)==null||o.call(t,e.beacon.completed?1:0),(l=t==null?void 0:t.setActive)==null||l.call(t,e.beacon.completed),(c=t==null?void 0:t.setLit)==null||c.call(t,e.beacon.completed)}_collectShards(e,t,n){var i,s,r,o,l,c,h,u;for(const d of this.shards){if(d.collected)continue;const f=d.mesh.position;if(Yt(f,t)<=6&&!d.pulled&&(d.pulled=!0,d.mesh.scale.multiplyScalar(Math.min(1,.3/Math.max(.01,d.mesh.scale.x)))),d.pulled){this.dir.set(t.x-f.x,t.y+.8-f.y,t.z-f.z);const g=this.dir.length();if(g<=.85){d.collected=!0,d.rec&&(d.rec.collected=!0),il(d.mesh,!1),n.state.collectedShards.push(d.def.id),this._heal(n,8),this.combat.spawnBurst(f.x,f.y,f.z,16761940,18,5),(s=(i=n.audio)==null?void 0:i.playShardPickup)==null||s.call(i);const _=n.state.collectedShards.length;if((o=(r=n.hud)==null?void 0:r.showToast)==null||o.call(r,"Kor Kristali",_+"/"+ps,2.2),_%4===0){const p=_/4;(c=(l=this.callbacks).onUpgradeUnlocked)==null||c.call(l,p),(u=(h=n.hud)==null?void 0:h.showToast)==null||u.call(h,"Geliştirme açıldı!","Seviye "+p+"/6",4),this._float(n,f,"GELİŞTİRME!","upgrade")}this._save()}else f.addScaledVector(this.dir,Math.min(1,e*12/g))}else f.y=d.base.y+Math.sin(this.time*2+d.base.x)*.16,d.mesh.rotation.y+=e*.8}}getNearestInteractable(e,t,n){if(t=n??t,!e||!t)return null;if(this.dialogue)return{type:"dialogue",id:this.dialogue.def.id,def:this.dialogue.def,distance:0,prompt:"[E] Devam"};let i=null;const s=(r,o,l,c,h={})=>{const u=Yt(e,o);u<=l&&(!i||u<i.distance)&&(i={type:r,def:o,id:o.id??r,distance:u,prompt:c,...h})};for(const r of this.trials){const o=r.def,l=t.litChimes.includes(o.id),c=r.unlocked||t.unlockedTrials.includes(o.id);s("chime",o,5,l?"[E] "+o.name:c?"[E] Çanı Tutuştur":"[E] Çan Mührünü İncele",{lit:l,unlocked:c})}for(const r of Ec)s("npc",r,4,"[E] "+r.name+" ile konuş");for(const r of Ws)t.collectedRelics.includes(r.id)||s("relic",r,3.5,"[E] Kadim Yadigârı Aç");if(!t.beacon.completed&&!t.boss.active){const r=t.litChimes.length>=ei;s("beacon",$t.summit,9,t.boss.defeated?"[E] Büyük Fener'i Tutuştur":r?"[E] Kış Tahtı Mührünü Kır":"[E] Kış Tahtı Mührünü İncele",{ready:r})}return s("campfire",$t.camp,4,"[E] Ateşin başında dinlen"),i}interact(e){var s,r,o,l,c,h,u,d,f,g,_,p,m,v,y,x,T,E,A,R,M,b,P,F,L,N,V,H,z,D,Y;const t=e.state,n=this.getNearestInteractable(vu(e.player),t);if(!n)return null;const i=n.def;switch(n.type){case"dialogue":this._advanceDialogue(e);break;case"npc":{const te=t.litChimes.includes(i.targetChime)&&((s=i.litLines)!=null&&s.length)?i.litLines:i.lines;this.dialogue={def:i,lines:te,index:0},t.talkedNpcs.includes(i.id)||t.talkedNpcs.push(i.id),this._showDialogue(e);break}case"chime":n.lit?(o=(r=e.hud)==null?void 0:r.showToast)==null||o.call(r,i.name,i.lore,5):n.unlocked?(t.litChimes.push(i.id),this._disperseClearedEnemies(t,!0),this._syncBeacon(t),t.health=((h=e.stats)==null?void 0:h.maxHealth)??t.maxHealth??100,(d=(u=is(this.world.chimes,i.id,i.index))==null?void 0:u.setLit)==null||d.call(u,!0,!1),(g=(f=e.audio)==null?void 0:f.playChimeLit)==null||g.call(f,i.index),(p=(_=e.hud)==null?void 0:_.flashWarmth)==null||p.call(_),(v=(m=e.hud)==null?void 0:m.showToast)==null||v.call(m,i.name+" Tutuştu!",t.litChimes.length+"/"+ei+" Çan",4),this.combat.spawnBurst(i.x,Zn(i.x,i.z)+2,i.z,16761705,55,6),(x=(y=e.audio)==null?void 0:y.setMood)==null||x.call(y,t.litChimes.length,!1,!1),(E=(T=this.callbacks).onChimeLit)==null||E.call(T,i,t),this._save()):(c=(l=e.hud)==null?void 0:l.showToast)==null||c.call(l,"Çan mühürlü",i.trialHint,4);break;case"relic":t.collectedRelics.push(i.id),(R=(A=is(this.world.relics,i.id,Ws.indexOf(i)))==null?void 0:A.setOpened)==null||R.call(A,!0),(b=(M=e.audio)==null?void 0:M.playRelicPickup)==null||b.call(M),(F=(P=e.hud)==null?void 0:P.showToast)==null||F.call(P,i.name,i.perkText+" · "+i.lore+" · "+t.collectedRelics.length+"/"+wc,6),(N=(L=this.callbacks).onRelicPickup)==null||N.call(L,i),this.combat.spawnBurst(i.x,Zn(i.x,i.z)+1,i.z,16763520,36,5),this._save();break;case"campfire":this._heal(e,((V=e.stats)==null?void 0:V.maxHealth)??t.maxHealth??100),t.health>=95&&(this.tutorialHealed=!0),t.tutorial.healed=this.tutorialHealed,this._save();break;case"beacon":t.boss.defeated&&!t.beacon.completed?(t.beacon.completed=t.beacon.unlocked=!0,this._syncBeacon(t),this.combat.spawnBurst(i.x,Zn(i.x,i.z)+4,i.z,16766582,150,10),this._save(),(z=(H=this.callbacks).onVictory)==null||z.call(H)):n.ready?this._startBoss(e):(Y=(D=e.hud)==null?void 0:D.showToast)==null||Y.call(D,"Kış Tahtı mühürlü","Dört çanı tutuştur.",4);break}return n.type}_showDialogue(e){var n,i,s,r;const t=this.dialogue;t&&((i=(n=e.hud)==null?void 0:n.showDialogue)==null||i.call(n,t.def.name,t.def.role,t.lines[t.index],()=>this._advanceDialogue(e)),(r=(s=e.audio)==null?void 0:s.playDialogue)==null||r.call(s))}_advanceDialogue(e){this.dialogue&&(this.dialogue.index++,this.dialogue.index>=this.dialogue.lines.length?this.closeDialogue(e.hud):this._showDialogue(e))}closeDialogue(e){var t;this.dialogue=null,(t=e==null?void 0:e.hideDialogue)==null||t.call(e)}isDialogueActive(){return!!this.dialogue}getVisibleEnemyBars(e,t){const n=[];if(!e||!t)return n;const i=globalThis.innerWidth??1,s=globalThis.innerHeight??1,r=o=>{this.projected.set(o.position.x,o.position.y+o.height*1.5,o.position.z).project(e),!(this.projected.z<-1||this.projected.z>1||Math.abs(this.projected.x)>1.05||Math.abs(this.projected.y)>1.05)&&n.push({id:o.id,name:o.name,hp:o.hp,maxHp:o.maxHp,shielded:o.shielded,stunned:o.stunned>0,screenX:(this.projected.x+1)*i/2,screenY:(1-this.projected.y)*s/2,elite:o.elite})};for(const o of this.enemies)!o.active||o.type==="boss"||Yt(o.position,t)>(o.type==="pylon"?45:35)||r(o);for(const o of this.targets)!o.trial||o.done||Yt(o.position,t)>45||r({...o,name:Pb[o.kind],hp:1,maxHp:1});return n}getActiveEnemyCount(){let e=0;for(const t of this.enemies)t.active&&e++;return e}getBossStatus(e){var i;if(!((i=e==null?void 0:e.boss)!=null&&i.active)||!this.boss.active)return null;const t=this.boss,n=t.invulnerable?"Buzul Dikilitaşları: "+this.pylons.filter(s=>!s.active).length+"/3":t.stunned>0?"Sersemledi! +%50 HASAR!":t.phase===3?"Meteor ve Yıkıcı Hücumdan kaç!":"Kırmızı saldırılardan kaç, buz halkalarının üstünden zıpla!";return{active:!0,name:t.name,title:"Boz Sisin Efendisi",hp:t.hp,maxHp:t.maxHp,phase:t.phase,invulnerable:t.invulnerable,hint:n}}getTrialStatus(e,t){if(!t||!e)return null;let n=null,i=38;for(const s of this.trials){if(e.litChimes.includes(s.def.id))continue;const r=Yt(s.def,t);r<i&&(n=s,i=r)}return n?{chimeId:n.def.id,text:n.def.trialHint,current:n.members.filter(s=>s.kind?s.done:!s.active).length,total:n.members.length,unlocked:n.unlocked}:null}update(e,t){var s;this.combat.ctx=t;const n=vu(t.player);if(!n)return;this.time+=e;const i=t.state.tutorial;Yt(n,$t.camp)<=5.2&&t.state.health<(((s=t.stats)==null?void 0:s.maxHealth)??t.state.maxHealth??100)&&this._heal(t,24*e),t.state.health>=95&&(this.tutorialHealed=!0),i.healed=this.tutorialHealed,i.healed&&i.targetsHit>=2&&i.gateBroken&&i.dashed&&(i.completed=!0),this._collectShards(e,n,t),!t.state.boss.defeated&&!t.state.boss.active&&t.state.litChimes.length>=ei&&Yt(n,$t.summit)<13&&this._startBoss(t);for(const r of this.enemies)this._updateEnemy(r,e,n,t);this._updateMeteors(e,n,t)}}class kb{getTutorialStage(e){const t=e.tutorial;return t.completed||t.skipped?"done":t.healed?t.targetsHit<2?"targets":t.gateBroken?t.dashed?(t.completed=!0,"done"):"dash":"gate":"healed"}getTutorialText(e){switch(this.getTutorialStage(e)){case"healed":return"ADIM 1/4 — CAN (Kor Ateşi): Soğuk canını 65/100'e düşürmüş! Kamp ateşine yaklaş veya parlayan kırmızı Can Küresini al ki CAN barın dolsun. ([P] Öğreticiyi Atla)";case"targets":return`ADIM 2/4 — KOR OKU (Sol Tık): Ekran ortasındaki nişangâhı avludaki 2 Buz Hedefine çevir ve Sol Tık ile ateş et! (${e.tutorial.targetsHit}/2)`;case"gate":return"ADIM 3/4 — KALKAN KIRMA (Sağ Tık veya Q): Kuzey kapısındaki Buz Mührü kalkanlıdır! Yanına git ve Sağ Tık veya Q ile Güneş Halkası patlatarak mührü kır!";case"dash":return"ADIM 4/4 — ATILMA (Shift veya C): Kapı açıldı! Shift veya C tuşuyla Kıvılcım Atılması yaparak düşman saldırılarından sıyrılmayı dene ve köprüden vadiye açıl!";default:return""}}getGoalText(e,t,n){return!e.tutorial.completed&&!e.tutorial.skipped?"Avlu eğitimini tamamla":e.beacon.completed?`Büyük Fener yandı · Kor Kristalleri ${e.collectedShards.length}/${ps}`:n!=null&&n.active||e.boss.active?"Kış Hanı ile yüzleş":t!=null&&t.active?t.hint||t.text||"Çan sınavını tamamla":e.beacon.unlocked?"Zirvedeki Büyük Fener'e ulaş":`Çanları tutuştur (${e.litChimes.length}/${ei})`}getLitRatio(e){return e.beacon.completed?1:Math.min(1,e.litChimes.length/ei)}getTargets(e,t={}){const{x:n,z:i}=e.player||$t.spawn,s=[],r=c=>s.push({...c,distance:Math.hypot(c.x-n,c.z-i)}),o=Xa.filter(c=>!e.litChimes.includes(c.id));let l=o.reduce((c,h)=>!c||Math.hypot(h.x-n,h.z-i)<Math.hypot(c.x-n,c.z-i)?h:c,null);for(const c of o)r({...c,type:"chime",label:c.name,primary:c===l,locked:!1});for(const c of Ec)e.talkedNpcs.includes(c.id)||r({...c,type:"npc",label:c.name,primary:!1,locked:!1});for(const c of Ws)e.collectedRelics.includes(c.id)||r({...c,type:"relic",label:c.region,color:16766848,primary:!1,locked:!0});if(t.showShardsOnMap)for(const c of Ac)!e.collectedShards.includes(c.id)&&Math.hypot(c.x-n,c.z-i)<=80&&r({...c,type:"shard",label:"Kor Kristali",color:16750916,primary:!1,locked:!1});return r({id:"great_beacon",type:"beacon",label:"Büyük Fener",...$t.summit,color:16761178,primary:e.beacon.unlocked,locked:!e.beacon.unlocked}),s}}const Db=[{label:"K",dx:0,dz:-1,primary:!0,north:!0},{label:"KD",dx:Math.SQRT1_2,dz:-Math.SQRT1_2,primary:!1,north:!1},{label:"D",dx:1,dz:0,primary:!0,north:!1},{label:"GD",dx:Math.SQRT1_2,dz:Math.SQRT1_2,primary:!1,north:!1},{label:"G",dx:0,dz:1,primary:!0,north:!1},{label:"GB",dx:-Math.SQRT1_2,dz:Math.SQRT1_2,primary:!1,north:!1},{label:"B",dx:-1,dz:0,primary:!0,north:!1},{label:"KB",dx:-Math.SQRT1_2,dz:-Math.SQRT1_2,primary:!1,north:!1}],Lr=Math.PI*.58,Nb=152,Ub=160,Fb=24,Ob=[{tier:1,cost:4,name:"Kıvılcım Çekirdeği",bonus:"+20 Maksimum Can (Kor Ateşi) ve daha hızlı ocak yenilenmesi"},{tier:2,cost:8,name:"Kızgın Kor Oku",bonus:"Kor Oku hasarı +%20 artar; 3. kombo atışı yakıcı iz bırakır"},{tier:3,cost:12,name:"Rüzgâr Adımı",bonus:"Atılma bekleme süresi kısalır ve kaçınma menzili uzar"},{tier:4,cost:16,name:"Güneş Çemberi",bonus:"Güneş Halkası alanı genişler ve buz kalkanlarını tek darbede kırar"},{tier:5,cost:20,name:"Sönmeyen Yürek",bonus:"+30 Maksimum Can ve enerji dolum hızında +%25 artış"},{tier:6,cost:24,name:"Güneş Taşıyıcı",bonus:"Kritik vuruş ihtimali ve tüm ateş yeteneklerinin gücü zirveye çıkar"}],Bb=[{id:"harbor_lantern",name:"Kaptan Alev Feneri",region:"Eski Liman",hint:"Eski Liman koyundaki batık iskelenin ardındaki fener kulesinde saklı.",power:"Kor Oku menzili +%20",lore:"Fırtınalı gecelerde gemileri eve çağıran pirinç fener; camının içinde hâlâ tuzlu bir sıcak parlar."},{id:"terrace_teacup",name:"Altın Yaprak Kâsesi",region:"Çay Terasları",hint:"Çay Terasları’nın en üst basamağındaki taş çardağın yakınında aranmalı.",power:"İyileşme gücü +%25",lore:"Baharın ilk hasadında demlenen çayın sıcaklığını mevsimler boyunca koruyan sırlı çini."},{id:"windmill_vane",name:"Güneş Rüzgârgülü",region:"Rüzgâr Tepesi",hint:"Rüzgâr Tepesi’ndeki kadim değirmenin gölgesinde, kuzeydoğu kayalıklarında.",power:"Atılma bekleme süresi -%20",lore:"Hangi yönden eserse essin ayazı dağıtan bakır kanatlı tılsım."},{id:"ruin_seal",name:"Sönmez Ocak Mührü",region:"Unutulmuş Harabeler",hint:"Unutulmuş Harabeler’in kırık kemerleri ardındaki gizli sunakta bulunur.",power:"Güneş Halkası hasarı +%25",lore:"Adanın ilk kor bekçilerinin yeminini taşıyan sıcak kehribar mühür."},{id:"coast_mirror",name:"Kıyı Güneş Aynası",region:"Güney Kıyısı",hint:"Güney kıyısındaki kayalık kemer ile sazlık koy arasındaki kovukta parlar.",power:"Buz hasarına karşı +%15 direnç",lore:"Gün batımının son ışığını hapsedip karanlıkta geri yansıtan cilalı tunç ayna."},{id:"summit_ember",name:"Zirve Kor Taşı",region:"Büyük Fener Eteği",hint:"Zirveye çıkan kuzey patikasının yanındaki kadim dikilitaşın dibinde uyur.",power:"Kritik vuruş hasarı +%30",lore:"Büyük Fener ilk yakıldığında gökten düştüğüne inanılan, dokununca kalp gibi atan ateş taşı."}],zb=[{id:"harbor",name:"Liman Çanı",region:"Eski Liman"},{id:"terrace",name:"Teras Çanı",region:"Çay Terasları"},{id:"windmill",name:"Yel Değirmeni Çanı",region:"Rüzgâr Tepesi"},{id:"ruin",name:"Harabe Çanı",region:"Unutulmuş Harabeler"}],Vb=[{name:"Sis Gölgesi",tag:"Hızlı Avcı",tagKind:"wisp",tactic:"Yakın mesafeye hızla atılır. 3’lü Kor Oku kombosuyla uzak tut; kırmızı parlama görünce [Shift / C] ile yana atıl."},{name:"Buz Kalkanlı Nöbetçi",tag:"Kalkanlı",tagKind:"shield",tactic:"Önden gelen Kor Oklarını buz kalkanıyla sektirir! Önce [Sağ Tık / Q] Güneş Halkası ile kalkanını parçala, sersemleyince bitir."},{name:"Kırağı Atıcı",tag:"Menzilli",tagKind:"ranged",tactic:"Uzaktan buz mızrağı fırlatır. Keskin uyarı sesini duyduğunda yana atıl, araya mesafe koymadan baskı kur."},{name:"Kış Hanı (Final Boss)",tag:"3 Fazlı Boss",tagKind:"boss",tactic:"Buz zırhı aktifken hasar almaz! Çevredeki Buzul Dikilitaşlarını yıkarak zırhını parçala ve açık verdiği anda tüm gücünle saldır."}];function Jt(a,e,t){return Math.max(e,Math.min(t,a))}function Hb(a){const e=Math.max(0,Math.floor(Number(a)||0)),t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Mu(a,e){const t=window.innerWidth||1280,n=window.innerHeight||720,i=Number(a),s=Number(e),r=Number.isFinite(i)?i<=1.5&&i>=-.5?i*t:i:t*.5,o=Number.isFinite(s)?s<=1.5&&s>=-.5?s*n:s:n*.45;return{x:r,y:o,w:t,h:n}}function Su(a){if(a&&a.color)return a.color;switch(a==null?void 0:a.type){case"beacon":return"#ffd68a";case"chime":return a.lit?"#f0a84b":"#8ed6f5";case"camp":return"#ff8a4c";case"npc":return"#8de4a8";case"relic":case"chest":return"#d59bff";case"trial":case"mirror":case"obelisk":case"pillar":return"#5ee6f2";case"boss":return"#ff6b6b";case"shard":case"crystal":return"#ffe79e";default:return"#ebaa4f"}}function kr(a,e,t){if(!a||typeof a!="object")return{remaining:0,max:t,ratio:0};for(const n of e){const i=a[n];if(i==null)continue;if(typeof i=="object"){const l=Math.max(.01,Number(i.max??i.duration??i.maxCd??t)||t),c=Math.max(0,Number(i.remaining??i.current??i.cd??(i.ratio!==void 0?i.ratio*l:0))||0),h=i.ratio!==void 0?Jt(Number(i.ratio)||0,0,1):Jt(c/l,0,1);return{remaining:c,max:l,ratio:h}}const s=Math.max(0,Number(i)||0),r=n.charAt(0).toUpperCase()+n.slice(1),o=Math.max(.01,Number(a[`${n}Max`]??a[`max${r}`]??t)||t);return{remaining:s,max:o,ratio:Jt(s/o,0,1)}}return{remaining:0,max:t,ratio:0}}class Gb{constructor(e){this.container=e||document.getElementById("hud-root")||document.body,this._visible=!1,this._dialogueOpen=!1,this._dialogueOnClose=null,this._journalOpen=!1,this._journalOnClose=null,this._damageTimer=null,this._warmthTimer=null,this._hitMarkerTimer=null,this._compassMarkers=new Map,this._enemyBarPool=new Map,this._cache={},this._buildDOM(),this._initMinimapCanvas()}_buildDOM(){this.container.innerHTML="",this.root=document.createElement("div"),this.root.className="kb-hud",this._damageVignette=document.createElement("div"),this._damageVignette.className="kb-vignette-damage",this.root.appendChild(this._damageVignette),this._warmthVignette=document.createElement("div"),this._warmthVignette.className="kb-vignette-warmth",this.root.appendChild(this._warmthVignette),this._enemyBarsLayer=document.createElement("div"),this._enemyBarsLayer.className="kb-enemy-bars-layer",this.root.appendChild(this._enemyBarsLayer),this._floatingLayer=document.createElement("div"),this._floatingLayer.className="kb-floating-layer",this.root.appendChild(this._floatingLayer),this._crosshairEl=document.createElement("div"),this._crosshairEl.className="kb-crosshair",this._crosshairEl.innerHTML=`
      <span class="kb-crosshair-arc is-top"></span>
      <span class="kb-crosshair-arc is-right"></span>
      <span class="kb-crosshair-arc is-bottom"></span>
      <span class="kb-crosshair-arc is-left"></span>
      <span class="kb-crosshair-dot"></span>
      <div class="kb-hitmarker" aria-hidden="true">
        <span class="kb-hit-tick is-tl"></span>
        <span class="kb-hit-tick is-tr"></span>
        <span class="kb-hit-tick is-bl"></span>
        <span class="kb-hit-tick is-br"></span>
        <span class="kb-hit-ring"></span>
      </div>
    `,this._hitMarkerEl=this._crosshairEl.querySelector(".kb-hitmarker"),this.root.appendChild(this._crosshairEl);const e=document.createElement("div");e.className="kb-hud-top-left";const t=document.createElement("div");t.className="kb-region-badge",t.innerHTML='<span class="kb-region-dot"></span><span class="kb-region-name">Korbahçe</span>',this._regionNameEl=t.querySelector(".kb-region-name"),e.appendChild(t);const n=document.createElement("div");n.className="kb-vitals-panel kb-glass-card",this._healthGroup=document.createElement("div"),this._healthGroup.className="kb-bar-group kb-bar-health",this._healthGroup.innerHTML=`
      <div class="kb-bar-header">
        <span class="kb-bar-label">
          <span class="kb-bar-emoji" aria-hidden="true">❤️</span>
          <span class="kb-bar-title">CAN</span>
          <span class="kb-bar-sub">(Kor Ateşi)</span>
        </span>
        <span class="kb-bar-right">
          <span class="kb-low-badge">Düşük!</span>
          <span class="kb-bar-value">100 / 100</span>
        </span>
      </div>
      <div class="kb-bar-track"><div class="kb-bar-fill"></div></div>
    `,this._healthValEl=this._healthGroup.querySelector(".kb-bar-value"),this._healthFillEl=this._healthGroup.querySelector(".kb-bar-fill"),n.appendChild(this._healthGroup),this._energyGroup=document.createElement("div"),this._energyGroup.className="kb-bar-group kb-bar-energy",this._energyGroup.innerHTML=`
      <div class="kb-bar-header">
        <span class="kb-bar-label">
          <span class="kb-bar-emoji" aria-hidden="true">⚡</span>
          <span class="kb-bar-title">ENERJİ</span>
          <span class="kb-bar-sub">(Kıvılcım)</span>
        </span>
        <span class="kb-bar-right">
          <span class="kb-pulse-badge">Halka Hazır</span>
          <span class="kb-bar-value">100 / 100</span>
        </span>
      </div>
      <div class="kb-bar-track"><div class="kb-bar-fill"></div></div>
    `,this._energyValEl=this._energyGroup.querySelector(".kb-bar-value"),this._energyFillEl=this._energyGroup.querySelector(".kb-bar-fill"),n.appendChild(this._energyGroup),this._upgradeBadgeEl=document.createElement("div"),this._upgradeBadgeEl.className="kb-upgrade-badge",this._upgradeBadgeEl.innerHTML=`
      <span class="kb-upgrade-label"><span class="kb-upgrade-star">&#10022;</span> Geliştirme Kademesi <strong class="kb-upgrade-val">0/6</strong></span>
      <span class="kb-upgrade-pips" aria-hidden="true">
        <span class="kb-upgrade-pip"></span>
        <span class="kb-upgrade-pip"></span>
        <span class="kb-upgrade-pip"></span>
        <span class="kb-upgrade-pip"></span>
        <span class="kb-upgrade-pip"></span>
        <span class="kb-upgrade-pip"></span>
      </span>
    `,this._upgradeValEl=this._upgradeBadgeEl.querySelector(".kb-upgrade-val"),this._upgradePipEls=Array.from(this._upgradeBadgeEl.querySelectorAll(".kb-upgrade-pip")),n.appendChild(this._upgradeBadgeEl),e.appendChild(n),this.root.appendChild(e);const i=document.createElement("div");i.className="kb-hud-top-center";const s=document.createElement("div");s.className="kb-compass-wrap",s.innerHTML=`
      <div class="kb-compass-center-tick"></div>
      <div class="kb-compass-viewport">
        <div class="kb-compass-strip"></div>
      </div>
    `,this._compassStrip=s.querySelector(".kb-compass-strip"),this._cardinalEls=Db.map(f=>{const g=document.createElement("span");return g.className=`kb-compass-cardinal${f.primary?" is-primary":""}${f.north?" is-north":""}`,g.textContent=f.label,this._compassStrip.appendChild(g),{def:f,el:g}}),i.appendChild(s),this._goalBanner=document.createElement("div"),this._goalBanner.className="kb-goal-banner is-empty",this._goalBanner.innerHTML='<span class="kb-goal-icon"></span><span class="kb-goal-text"></span>',this._goalTextEl=this._goalBanner.querySelector(".kb-goal-text"),i.appendChild(this._goalBanner),this._trialBanner=document.createElement("div"),this._trialBanner.className="kb-trial-banner",this._trialBanner.innerHTML=`
      <div class="kb-trial-row">
        <span class="kb-trial-glyph">&#10022;</span>
        <span class="kb-trial-text"></span>
      </div>
      <div class="kb-trial-track"><div class="kb-trial-fill"></div></div>
    `,this._trialTextEl=this._trialBanner.querySelector(".kb-trial-text"),this._trialTrackEl=this._trialBanner.querySelector(".kb-trial-track"),this._trialFillEl=this._trialBanner.querySelector(".kb-trial-fill"),i.appendChild(this._trialBanner),this._bossPanel=document.createElement("div"),this._bossPanel.className="kb-boss-panel",this._bossPanel.innerHTML=`
      <div class="kb-boss-header">
        <div class="kb-boss-title-wrap">
          <span class="kb-boss-crown" aria-hidden="true">&#9813;</span>
          <span class="kb-boss-name">KIŞ HANI — BOZ SİSİN EFENDİSİ</span>
        </div>
        <div class="kb-boss-meta">
          <span class="kb-boss-armor-tag">&#10052; ZIRHLI</span>
          <span class="kb-boss-phase-badge">Faz 1/3</span>
          <span class="kb-boss-phase-pips" aria-hidden="true">
            <span class="kb-boss-pip"></span>
            <span class="kb-boss-pip"></span>
            <span class="kb-boss-pip"></span>
          </span>
        </div>
      </div>
      <div class="kb-boss-track">
        <div class="kb-boss-fill"></div>
        <div class="kb-boss-armor-sheen"></div>
        <span class="kb-boss-hp-text"></span>
      </div>
      <div class="kb-boss-hint"></div>
    `,this._bossNameEl=this._bossPanel.querySelector(".kb-boss-name"),this._bossPhaseEl=this._bossPanel.querySelector(".kb-boss-phase-badge"),this._bossPipEls=Array.from(this._bossPanel.querySelectorAll(".kb-boss-pip")),this._bossFillEl=this._bossPanel.querySelector(".kb-boss-fill"),this._bossHpTextEl=this._bossPanel.querySelector(".kb-boss-hp-text"),this._bossHintEl=this._bossPanel.querySelector(".kb-boss-hint"),i.appendChild(this._bossPanel),this._climaxPanel=document.createElement("div"),this._climaxPanel.className="kb-climax-panel",this._climaxPanel.innerHTML=`
      <div class="kb-climax-header">
        <span class="kb-climax-title">Büyük Fener %0</span>
        <span class="kb-climax-wave"></span>
      </div>
      <div class="kb-climax-track"><div class="kb-climax-fill"></div></div>
    `,this._climaxTitleEl=this._climaxPanel.querySelector(".kb-climax-title"),this._climaxWaveEl=this._climaxPanel.querySelector(".kb-climax-wave"),this._climaxFillEl=this._climaxPanel.querySelector(".kb-climax-fill"),i.appendChild(this._climaxPanel),this.root.appendChild(i);const r=document.createElement("div");r.className="kb-hud-top-right";const o=document.createElement("div");o.className="kb-stats-strip",o.innerHTML=`
      <div class="kb-stat-pill" title="Yanan Bölge Çanları">
        <span class="kb-stat-glyph">&#9670;</span>
        <span class="kb-stat-label">Çan</span>
        <span class="kb-stat-value" data-stat="chimes">0/4</span>
      </div>
      <div class="kb-stat-pill" title="Toplanan Kor Kristalleri">
        <span class="kb-stat-glyph">&#10022;</span>
        <span class="kb-stat-label">Kristal</span>
        <span class="kb-stat-value" data-stat="shards">0/24</span>
      </div>
      <div class="kb-stat-pill kb-stat-relic" title="Keşfedilen Kadim Yadigârlar">
        <span class="kb-stat-glyph">&#9733;</span>
        <span class="kb-stat-label">Yadigâr</span>
        <span class="kb-stat-value" data-stat="relics">0/6</span>
      </div>
      <div class="kb-stat-pill" title="Geçen Süre">
        <span class="kb-stat-glyph">&#9719;</span>
        <span class="kb-stat-value" data-stat="time">00:00</span>
      </div>
    `,this._chimesValEl=o.querySelector('[data-stat="chimes"]'),this._shardsValEl=o.querySelector('[data-stat="shards"]'),this._relicsValEl=o.querySelector('[data-stat="relics"]'),this._timeValEl=o.querySelector('[data-stat="time"]'),r.appendChild(o);const l=document.createElement("div");l.className="kb-minimap-frame",l.innerHTML=`
      <span class="kb-minimap-north">K</span>
      <canvas class="kb-minimap-canvas"></canvas>
      <span class="kb-minimap-scale" aria-hidden="true">320m</span>
    `,this._minimapCanvas=l.querySelector(".kb-minimap-canvas"),r.appendChild(l),this.root.appendChild(r),document.querySelectorAll(".kb-toast-stack[data-kb-toast-root]").forEach(f=>f.remove()),this._toastStack=document.createElement("div"),this._toastStack.className="kb-toast-stack",this._toastStack.dataset.kbToastRoot="true",this._toastStack.setAttribute("aria-live","polite"),document.body.appendChild(this._toastStack);const c=document.createElement("div");c.className="kb-hud-bottom-center",this._promptEl=document.createElement("div"),this._promptEl.className="kb-prompt-pill",c.appendChild(this._promptEl),this._tutorialCard=document.createElement("div"),this._tutorialCard.className="kb-tutorial-card",this._tutorialCard.innerHTML=`
      <span class="kb-tutorial-label">Rehber</span>
      <div class="kb-tutorial-text"></div>
    `,this._tutorialTextEl=this._tutorialCard.querySelector(".kb-tutorial-text"),c.appendChild(this._tutorialCard),this._hotbarEl=document.createElement("div"),this._hotbarEl.className="kb-hotbar",this._hotbarEl.innerHTML=`
      <div class="kb-skill-slot is-ready" data-skill="bolt">
        <div class="kb-skill-cd-fill"></div>
        <span class="kb-skill-key">Sol Tık</span>
        <span class="kb-skill-icon" aria-hidden="true">🔥</span>
        <span class="kb-skill-name">Kor Oku</span>
        <span class="kb-skill-sub">3'lü Kombo</span>
        <span class="kb-combo-dots" aria-hidden="true">
          <span class="kb-combo-dot"></span>
          <span class="kb-combo-dot"></span>
          <span class="kb-combo-dot"></span>
        </span>
        <span class="kb-skill-cd-num"></span>
      </div>
      <div class="kb-skill-slot is-ready is-accent-solar" data-skill="nova">
        <div class="kb-skill-cd-fill"></div>
        <span class="kb-skill-key">Sağ Tık / Q</span>
        <span class="kb-skill-icon" aria-hidden="true">☀️</span>
        <span class="kb-skill-name">Güneş Halkası</span>
        <span class="kb-skill-sub">Kalkan Kırar</span>
        <span class="kb-skill-cd-num"></span>
      </div>
      <div class="kb-skill-slot is-ready is-accent-dash" data-skill="dash">
        <div class="kb-skill-cd-fill"></div>
        <span class="kb-skill-key">Shift / C</span>
        <span class="kb-skill-icon" aria-hidden="true">💨</span>
        <span class="kb-skill-name">Atılma</span>
        <span class="kb-skill-sub">Kaçınma</span>
        <span class="kb-skill-cd-num"></span>
      </div>
      <div class="kb-skill-slot is-compact" data-skill="jump">
        <span class="kb-skill-key">Boşluk</span>
        <span class="kb-skill-icon" aria-hidden="true">⬆</span>
        <span class="kb-skill-name">Zıpla</span>
      </div>
      <div class="kb-skill-slot is-compact" data-skill="interact">
        <span class="kb-skill-key">E</span>
        <span class="kb-skill-icon" aria-hidden="true">✦</span>
        <span class="kb-skill-name">Etkileşim</span>
      </div>
      <div class="kb-skill-slot is-compact" data-skill="journal">
        <span class="kb-skill-key">Tab</span>
        <span class="kb-skill-icon" aria-hidden="true">📖</span>
        <span class="kb-skill-name">Günlük</span>
      </div>
    `,this._skillSlots={bolt:this._hotbarEl.querySelector('[data-skill="bolt"]'),nova:this._hotbarEl.querySelector('[data-skill="nova"]'),dash:this._hotbarEl.querySelector('[data-skill="dash"]'),jump:this._hotbarEl.querySelector('[data-skill="jump"]'),interact:this._hotbarEl.querySelector('[data-skill="interact"]'),journal:this._hotbarEl.querySelector('[data-skill="journal"]')},this._comboDotEls=Array.from(this._skillSlots.bolt.querySelectorAll(".kb-combo-dot")),c.appendChild(this._hotbarEl),this.root.appendChild(c),this._dialogueOverlay=document.createElement("div"),this._dialogueOverlay.className="kb-dialogue-overlay",this._dialogueOverlay.innerHTML=`
      <div class="kb-dialogue-card" role="dialog" aria-modal="true">
        <div class="kb-dialogue-header">
          <span class="kb-dialogue-speaker"></span>
          <span class="kb-dialogue-role"></span>
        </div>
        <div class="kb-dialogue-body"></div>
        <div class="kb-dialogue-footer">
          <button type="button" class="kb-dialogue-close-btn">Devam Et <span class="kb-keycap">E</span></button>
        </div>
      </div>
    `,this._dialogueSpeakerEl=this._dialogueOverlay.querySelector(".kb-dialogue-speaker"),this._dialogueRoleEl=this._dialogueOverlay.querySelector(".kb-dialogue-role"),this._dialogueBodyEl=this._dialogueOverlay.querySelector(".kb-dialogue-body"),this._dialogueOverlay.querySelector(".kb-dialogue-card").addEventListener("click",f=>{f.stopPropagation(),this.hideDialogue()}),this._dialogueOverlay.addEventListener("click",()=>{this.hideDialogue()}),this.root.appendChild(this._dialogueOverlay),this._journalOverlay=document.createElement("div"),this._journalOverlay.className="kb-journal-overlay",this._journalOverlay.innerHTML=`
      <div class="kb-journal-modal" role="dialog" aria-modal="true" aria-label="Korbahçe Günlüğü">
        <div class="kb-journal-header">
          <div class="kb-journal-title-group">
            <span class="kb-brand-tag">Kor Taşıyıcı Defteri</span>
            <h2 class="kb-journal-title">Koleksiyon &amp; Geliştirme Günlüğü</h2>
          </div>
          <div class="kb-journal-header-right">
            <div class="kb-journal-summary-pills"></div>
            <button type="button" class="kb-journal-close-btn">Kapat <kbd class="kb-keycap">Tab</kbd></button>
          </div>
        </div>
        <div class="kb-journal-body"></div>
      </div>
    `,this._journalSummaryEl=this._journalOverlay.querySelector(".kb-journal-summary-pills"),this._journalBodyEl=this._journalOverlay.querySelector(".kb-journal-body");const u=this._journalOverlay.querySelector(".kb-journal-modal"),d=this._journalOverlay.querySelector(".kb-journal-close-btn");u.addEventListener("click",f=>f.stopPropagation()),d.addEventListener("click",()=>this.hideJournal()),this._journalOverlay.addEventListener("click",()=>this.hideJournal()),this.root.appendChild(this._journalOverlay),this.container.appendChild(this.root)}_initMinimapCanvas(){const e=Math.min(window.devicePixelRatio||1,2),t=152;this._minimapSize=t,this._minimapCanvas.width=Math.round(t*e),this._minimapCanvas.height=Math.round(t*e),this._minimapCtx=this._minimapCanvas.getContext("2d"),this._minimapCtx&&this._minimapCtx.setTransform(e,0,0,e,0,0)}_syncCrosshairVisibility(){const e=!this._visible||this._dialogueOpen||this._journalOpen;this._crosshairEl.classList.toggle("is-hidden",e)}setVisible(e){this._visible=!!e,this.root.classList.toggle("is-visible",this._visible),this._visible||(this._dialogueOpen&&this.hideDialogue(!1),this._journalOpen&&this.hideJournal()),this._syncCrosshairVisibility()}update(e={}){const{health:t,maxHealth:n,warmth:i=100,maxWarmth:s=100,energy:r=100,maxEnergy:o=100,litChimesCount:l=0,totalChimes:c=4,crystalsCount:h,shardsCount:u=0,totalCrystals:d,totalShards:f=24,relicsCount:g,relics:_,totalRelics:p=6,upgradeTier:m,upgradeLevel:v,maxUpgradeTier:y=6,goalText:x="",tutorialText:T="",regionName:E="Korbahçe",trial:A=null,boss:R=null,climaxActive:M=!1,climaxProgress:b=0,climaxWave:P=0,elapsedSeconds:F=0,playerX:L=0,playerZ:N=0,playerYaw:V=0,targets:H=[],enemyBars:z=[],cooldowns:D=null,comboStep:Y,showPulseReady:te=!1}=e,xe=E||"Korbahçe";this._cache.regionName!==xe&&(this._cache.regionName=xe,this._regionNameEl.textContent=xe);const Ie=t!==void 0?t:i,j=Math.max(1,Number(n!==void 0?n:s)||100),ne=Jt(Number(Ie)||0,0,j),ve=ne/j*100,re=`${Math.ceil(ne)} / ${Math.round(j)}`;this._cache.healthText!==re&&(this._cache.healthText=re,this._healthValEl.textContent=re),this._healthFillEl.style.width=`${ve.toFixed(1)}%`,this._healthGroup.classList.toggle("is-low",ve<30);const Ee=Math.max(1,Number(o)||100),Ae=Jt(Number(r)||0,0,Ee),De=Ae/Ee*100,st=`${Math.floor(Ae)} / ${Math.round(Ee)}`;this._cache.energyText!==st&&(this._cache.energyText=st,this._energyValEl.textContent=st),this._energyFillEl.style.width=`${De.toFixed(1)}%`;const je=kr(D,["solarNova","nova","pulse"],6),Ke=D?je.remaining<=.05:!!te;this._energyGroup.classList.toggle("is-pulse-ready",Ke);const k=h!==void 0?h:u,kt=d!==void 0?d:f,Ne=g!==void 0?g:Array.isArray(_)?_.length:Number(_)||0,Ue=Math.max(1,Number(y)||6),me=Jt(Number(m??v??Math.floor((Number(k)||0)/4))||0,0,Ue),qe=`${me}/${Ue}`;this._cache.tierStr!==qe&&(this._cache.tierStr=qe,this._upgradeValEl.textContent=qe,this._upgradePipEls.forEach((he,Ye)=>{he.classList.toggle("is-filled",Ye<me)}));const de=`${l}/${c}`;this._cache.chimesStr!==de&&(this._cache.chimesStr=de,this._chimesValEl.textContent=de);const C=`${k}/${kt}`;this._cache.shardsStr!==C&&(this._cache.shardsStr=C,this._shardsValEl.textContent=C);const S=`${Ne}/${p}`;this._cache.relicsStr!==S&&(this._cache.relicsStr=S,this._relicsValEl.textContent=S);const G=Hb(F);this._cache.timeStr!==G&&(this._cache.timeStr=G,this._timeValEl.textContent=G);const $=(x||"").trim();this._cache.goalText!==$&&(this._cache.goalText=$,this._goalTextEl.textContent=$,this._goalBanner.classList.toggle("is-empty",!$)),this._updateTrialBanner(A);const Q=!!(R&&R.active);this._updateBossPanel(Q?R:null);const q=!!M&&!Q;if(this._climaxPanel.classList.toggle("is-active",q),q){const he=Number(b)||0,Ye=Jt(he>1?he:he*100,0,100),_e=`Büyük Fener %${Math.round(Ye)}`;this._cache.climaxTitle!==_e&&(this._cache.climaxTitle=_e,this._climaxTitleEl.textContent=_e);const Ce=P>0?`Dalga ${P}`:"Kırağı Akını";this._cache.climaxWave!==Ce&&(this._cache.climaxWave=Ce,this._climaxWaveEl.textContent=Ce),this._climaxFillEl.style.width=`${Ye.toFixed(1)}%`}const Se=(T||"").trim();this._cache.tutorialText!==Se&&(this._cache.tutorialText=Se,this._tutorialTextEl.textContent=Se,this._tutorialCard.classList.toggle("is-visible",!!Se)),this._updateHotbar(D,te,Y),this._updateEnemyBars(z);const ce=Array.isArray(H)?H:[];this._updateCompass(L,N,V,ce),this._drawMinimap(L,N,V,ce)}_updateTrialBanner(e){if(!e||typeof e=="object"&&e.active===!1){this._cache.trialVisible!==!1&&(this._cache.trialVisible=!1,this._trialBanner.classList.remove("is-active"));return}let t="",n=null,i=!1;if(typeof e=="string")t=e.trim();else if(typeof e=="object"){const s=e.label||e.name||e.title||"Bölge Sınavı",r=e.current??e.count??e.done??e.progress,o=e.total??e.max??e.target;i=!!e.completed,o!==void 0&&Number(o)>0&&r!==void 0?(t=`${s}: ${r}/${o}`,n=Jt(Number(r)/Number(o)*100,0,100)):e.text?t=String(e.text).trim():t=String(s).trim()}if(!t){this._cache.trialVisible=!1,this._trialBanner.classList.remove("is-active");return}this._cache.trialVisible!==!0&&(this._cache.trialVisible=!0,this._trialBanner.classList.add("is-active")),this._trialBanner.classList.toggle("is-completed",i),this._cache.trialText!==t&&(this._cache.trialText=t,this._trialTextEl.textContent=t),n!==null?(this._trialTrackEl.style.display="",this._trialFillEl.style.width=`${n.toFixed(1)}%`):this._trialTrackEl.style.display="none"}_updateBossPanel(e){if(!e){this._cache.bossActive!==!1&&(this._cache.bossActive=!1,this._bossPanel.classList.remove("is-active","is-invulnerable"));return}this._cache.bossActive!==!0&&(this._cache.bossActive=!0,this._bossPanel.classList.add("is-active"));const t=e.name||"KIŞ HANI — BOZ SİSİN EFENDİSİ";this._cache.bossName!==t&&(this._cache.bossName=t,this._bossNameEl.textContent=t);const n=Math.max(1,Number(e.maxPhase??e.totalPhases??3)||3),i=Jt(Math.floor(Number(e.phase)||1),1,n),s=`${i}/${n}`;this._cache.bossPhase!==s&&(this._cache.bossPhase=s,this._bossPhaseEl.textContent=`Faz ${s}`,this._bossPipEls.forEach((d,f)=>{d.classList.toggle("is-active",f<i),d.classList.toggle("is-current",f===i-1)}));const r=Math.max(1,Number(e.maxHp??e.maxHealth??100)||100),o=Jt(Number(e.hp??e.health??r)||0,0,r),l=o/r*100;this._bossFillEl.style.width=`${l.toFixed(1)}%`;const c=`${Math.ceil(o)} / ${Math.round(r)}`;this._cache.bossHpStr!==c&&(this._cache.bossHpStr=c,this._bossHpTextEl.textContent=c);const h=!!(e.invulnerable||e.armored||e.shielded);this._bossPanel.classList.toggle("is-invulnerable",h);const u=(e.hint||"").trim();this._cache.bossHint!==u&&(this._cache.bossHint=u,this._bossHintEl.textContent=u,this._bossHintEl.classList.toggle("is-visible",!!u))}_updateHotbar(e,t,n){const i=kr(e,["emberBolt","bolt","attack"],.35);this._applySlotCooldown(this._skillSlots.bolt,i.remaining,i.ratio,!1);const s=Jt(Number(n??(e==null?void 0:e.comboStep)??(e==null?void 0:e.combo)??0)||0,0,3);this._cache.comboStep!==s&&(this._cache.comboStep=s,this._comboDotEls.forEach((h,u)=>{h.classList.toggle("is-lit",u<s)}));const r=kr(e,["solarNova","nova","pulse"],6),o=e?r.ratio:t?0:.45,l=e?r.remaining:0;this._applySlotCooldown(this._skillSlots.nova,l,o,!0);const c=kr(e,["dash","dodge","evade"],1.6);this._applySlotCooldown(this._skillSlots.dash,c.remaining,c.ratio,!0),this._skillSlots.interact.classList.toggle("is-highlighted",!!this._cache.promptText),this._skillSlots.journal.classList.toggle("is-highlighted",this._journalOpen)}_applySlotCooldown(e,t,n,i){if(!e)return;const s=e.querySelector(".kb-skill-cd-fill"),r=e.querySelector(".kb-skill-cd-num"),o=n>.015||t>.05;if(e.classList.toggle("is-cooling",o),e.classList.toggle("is-ready",!o),s&&(s.style.height=o?`${(Jt(n,0,1)*100).toFixed(1)}%`:"0%"),r){const l=o&&i&&t>.05?`${t.toFixed(1)}s`:"";r.textContent!==l&&(r.textContent=l)}}_updateEnemyBars(e){const t=Array.isArray(e)?e:[],n=new Set;for(let i=0;i<t.length;i++){const s=t[i];if(!s||s.hp===void 0||s.hp<=0)continue;const r=String(s.id??`enemy_${i}`),{x:o,y:l,w:c,h}=Mu(s.screenX,s.screenY);if(o<-80||o>c+80||l<-60||l>h+60)continue;n.add(r);let u=this._enemyBarPool.get(r);if(!u){const v=document.createElement("div");v.className="kb-enemy-bar",v.innerHTML=`
          <div class="kb-enemy-head">
            <span class="kb-enemy-name"></span>
            <span class="kb-enemy-tag is-shield">KALKAN</span>
            <span class="kb-enemy-tag is-stun">SERSEMLEDİ</span>
          </div>
          <div class="kb-enemy-track"><div class="kb-enemy-fill"></div></div>
        `,this._enemyBarsLayer.appendChild(v),u={el:v,nameEl:v.querySelector(".kb-enemy-name"),fillEl:v.querySelector(".kb-enemy-fill"),lastName:"",lastCls:"",lastPct:""},this._enemyBarPool.set(r,u)}const d=s.name||"Sis Düşmanı";u.lastName!==d&&(u.lastName=d,u.nameEl.textContent=d);const f=Math.max(1,Number(s.maxHp)||100),g=`${Jt(Number(s.hp)/f*100,0,100).toFixed(1)}%`;u.lastPct!==g&&(u.lastPct=g,u.fillEl.style.width=g);const _=`kb-enemy-bar${s.shielded?" is-shielded":""}${s.stunned?" is-stunned":""}${s.elite?" is-elite":""}`;u.lastCls!==_&&(u.lastCls=_,u.el.className=_),u.el.style.display="";const p=Math.min(84,c/2),m=Jt(o,p,c-p);u.el.style.transform=`translate3d(${m.toFixed(1)}px, ${l.toFixed(1)}px, 0) translate(-50%, -100%)`}for(const[i,s]of this._enemyBarPool.entries())n.has(i)||(this._enemyBarPool.size>24?(s.el.remove(),this._enemyBarPool.delete(i)):s.el.style.display="none")}triggerHitMarker(e="hit"){if(!this._hitMarkerEl)return;const t=e==="crit"||e==="shield"||e==="kill"?e:"hit";this._hitMarkerEl.className="kb-hitmarker",this._hitMarkerEl.offsetWidth,this._hitMarkerEl.className=`kb-hitmarker is-active is-${t}`,this._hitMarkerTimer&&window.clearTimeout(this._hitMarkerTimer);const n=t==="kill"||t==="crit"?420:280;this._hitMarkerTimer=window.setTimeout(()=>{this._hitMarkerEl&&(this._hitMarkerEl.className="kb-hitmarker"),this._hitMarkerTimer=null},n)}spawnFloatingText(e,t,n,i="damage"){const s=String(n??"").trim();if(!s||!this._floatingLayer)return;for(;this._floatingLayer.children.length>=Fb;)this._floatingLayer.firstElementChild.remove();const o=new Set(["damage","crit","shield","heal","upgrade"]).has(i)?i:"damage",{x:l,y:c,w:h,h:u}=Mu(e,t),d=o==="upgrade"?0:(Math.random()-.5)*26,f=o==="upgrade"?0:(Math.random()-.5)*12,g=Jt(l+d,42,Math.max(42,h-42)),_=Jt(c+f,48,Math.max(48,u-48)),p=document.createElement("div");p.className=`kb-float-text is-${o}`,p.textContent=s,p.style.left=`${g.toFixed(1)}px`,p.style.top=`${_.toFixed(1)}px`,this._floatingLayer.appendChild(p);const m=o==="upgrade"?1650:o==="crit"?1200:1e3,v=()=>{p.parentNode&&p.remove()};p.addEventListener("animationend",v,{once:!0}),window.setTimeout(v,m+120)}_updateCompass(e,t,n,i){const s=-Math.sin(n),r=-Math.cos(n),o=Math.cos(n),l=-Math.sin(n);for(let h=0;h<this._cardinalEls.length;h++){const{def:u,el:d}=this._cardinalEls[h],f=u.dx*s+u.dz*r,g=u.dx*o+u.dz*l,_=Math.atan2(g,f);if(Math.abs(_)>Lr+.1)d.style.display="none";else{d.style.display="";const p=50+_/Lr*50;d.style.left=`${p.toFixed(2)}%`}}const c=new Set;for(let h=0;h<i.length;h++){const u=i[h];if(!u||u.x===void 0||u.z===void 0||u.type==="shard"||u.type==="crystal")continue;const d=String(u.id??`${u.type||"target"}_${h}`);c.add(d);let f=this._compassMarkers.get(d);f||(f=document.createElement("div"),f.className="kb-compass-marker",f.innerHTML='<span class="kb-compass-marker-dot"></span>',this._compassStrip.appendChild(f),this._compassMarkers.set(d,f));const g=u.x-e,_=u.z-t;if(g*g+_*_<1.5){f.style.display="none";continue}const p=g*s+_*r,m=g*o+_*l,v=Math.atan2(m,p);if(Math.abs(v)>Lr+.08)f.style.display="none";else{f.style.display="";const y=50+v/Lr*50;f.style.left=`${y.toFixed(2)}%`;const x=Su(u),T=f.firstElementChild;T.style.backgroundColor=x,T.style.color=x,f.title=u.label||"",f.className=`kb-compass-marker${u.type?` is-${u.type}`:""}${u.lit?" is-lit":""}`}}for(const[h,u]of this._compassMarkers.entries())c.has(h)||(u.remove(),this._compassMarkers.delete(h))}_drawMinimap(e,t,n,i){const s=this._minimapCtx;if(!s)return;const r=this._minimapSize,o=r/2,l=r/2,c=o-2,h=(c-9)/Ub;s.clearRect(0,0,r,r),s.save(),s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.clip();const u=s.createRadialGradient(o,l,4,o,l,c);u.addColorStop(0,"rgba(22, 36, 58, 0.94)"),u.addColorStop(.75,"rgba(13, 22, 36, 0.96)"),u.addColorStop(1,"rgba(7, 13, 24, 0.98)"),s.fillStyle=u,s.fillRect(0,0,r,r);const d=o+(0-e)*h,f=l+(0-t)*h,g=Nb*h;s.save(),s.fillStyle="rgba(42, 62, 86, 0.34)",s.strokeStyle="rgba(227, 179, 102, 0.28)",s.lineWidth=1.2,s.beginPath(),s.arc(d,f,g,0,Math.PI*2),s.fill(),s.stroke(),s.restore(),s.strokeStyle="rgba(227, 179, 102, 0.12)",s.lineWidth=1;for(const m of[.35,.7])s.beginPath(),s.arc(o,l,c*m,0,Math.PI*2),s.stroke();s.strokeStyle="rgba(227, 179, 102, 0.08)",s.beginPath(),s.moveTo(o,l-c),s.lineTo(o,l+c),s.moveTo(o-c,l),s.lineTo(o+c,l),s.stroke(),s.save(),s.translate(o,l),s.rotate(-n);const _=s.createRadialGradient(0,0,2,0,0,c*.58);_.addColorStop(0,"rgba(255, 214, 138, 0.25)"),_.addColorStop(1,"rgba(255, 214, 138, 0)"),s.fillStyle=_,s.beginPath(),s.moveTo(0,0),s.arc(0,0,c*.58,-Math.PI/2-.44,-Math.PI/2+.44),s.closePath(),s.fill(),s.restore();const p=c-7;for(let m=0;m<i.length;m++){const v=i[m];if(!v||v.x===void 0||v.z===void 0)continue;let y=(v.x-e)*h,x=(v.z-t)*h;const T=Math.hypot(y,x);let E=!1;const A=v.type==="shard"||v.type==="crystal";if(T>p){if(A)continue;const P=p/T;y*=P,x*=P,E=!0}const R=o+y,M=l+x,b=Su(v);if(s.save(),s.translate(R,M),v.type==="beacon"){s.fillStyle="rgba(255, 214, 138, 0.28)",s.beginPath(),s.arc(0,0,E?6:8,0,Math.PI*2),s.fill(),s.fillStyle=b,s.strokeStyle="#fff7e0",s.lineWidth=1.2,s.beginPath();for(let P=0;P<8;P++){const F=P*Math.PI/4,L=P%2===0?E?4.6:5.8:2.2,N=Math.cos(F)*L,V=Math.sin(F)*L;P===0?s.moveTo(N,V):s.lineTo(N,V)}s.closePath(),s.fill(),s.stroke()}else if(v.type==="chime"){const P=E?3.4:4.5;s.rotate(Math.PI/4),s.fillStyle=b,s.strokeStyle=v.lit?"#fff2c9":"#e6f7ff",s.lineWidth=1.2,s.fillRect(-P,-P,P*2,P*2),s.strokeRect(-P,-P,P*2,P*2)}else v.type==="relic"||v.type==="chest"?(s.fillStyle="rgba(213, 155, 255, 0.28)",s.beginPath(),s.arc(0,0,5.5,0,Math.PI*2),s.fill(),s.fillStyle=b,s.strokeStyle="#fff0d0",s.lineWidth=1.1,s.beginPath(),s.moveTo(0,-4.4),s.lineTo(3.8,0),s.lineTo(0,4.4),s.lineTo(-3.8,0),s.closePath(),s.fill(),s.stroke()):v.type==="trial"||v.type==="mirror"||v.type==="obelisk"||v.type==="pillar"?(s.strokeStyle=b,s.lineWidth=1.6,s.beginPath(),s.arc(0,0,4.2,0,Math.PI*2),s.stroke(),s.fillStyle="#ffffff",s.beginPath(),s.arc(0,0,1.5,0,Math.PI*2),s.fill()):v.type==="camp"?(s.fillStyle=b,s.strokeStyle="#ffe9c4",s.lineWidth=1,s.beginPath(),s.moveTo(0,-4.8),s.lineTo(4.2,3.4),s.lineTo(-4.2,3.4),s.closePath(),s.fill(),s.stroke()):v.type==="npc"?(s.fillStyle=b,s.strokeStyle="rgba(11, 17, 29, 0.9)",s.lineWidth=1.2,s.beginPath(),s.arc(0,0,E?3:3.8,0,Math.PI*2),s.fill(),s.stroke()):v.type==="boss"?(s.fillStyle="#ff5c5c",s.strokeStyle="#fff0d0",s.lineWidth=1.3,s.beginPath(),s.arc(0,0,5,0,Math.PI*2),s.fill(),s.stroke()):(s.fillStyle=b,s.beginPath(),s.arc(0,0,A?2.4:3.2,0,Math.PI*2),s.fill());s.restore()}s.save(),s.translate(o,l),s.rotate(-n),s.fillStyle="#fff3d1",s.strokeStyle="#b6691e",s.lineWidth=1.3,s.beginPath(),s.moveTo(0,-7),s.lineTo(4.8,5.2),s.lineTo(0,2.4),s.lineTo(-4.8,5.2),s.closePath(),s.fill(),s.stroke(),s.restore(),s.restore()}toggleJournal(e=null,t=null){return this._journalOpen?(this.hideJournal(),!1):(this.showJournal(e,t),!0)}showJournal(e=null,t=null){this._renderJournal(e||{},t||{}),this._journalOpen=!0,this.showPrompt(""),this._journalOverlay.classList.add("is-open"),this._skillSlots.journal.classList.add("is-highlighted"),this._syncCrosshairVisibility()}hideJournal(){if(this._journalOpen&&(this._journalOpen=!1,this._journalOverlay.classList.remove("is-open"),this._skillSlots.journal.classList.remove("is-highlighted"),this._syncCrosshairVisibility(),typeof this._journalOnClose=="function")){const e=this._journalOnClose;this._journalOnClose=null,e()}}isJournalOpen(){return this._journalOpen}_renderJournal(e,t){var P,F;const n=Array.isArray(e.collectedShards)?e.collectedShards.length:Number(t.shardsCount??t.crystalsCount??e.shardsCount??0)||0,i=Number(t.totalShards??t.totalCrystals??24)||24,s=new Set(Array.isArray(e.litChimes)?e.litChimes:[]),r=Array.isArray(t.chimeDefs)&&t.chimeDefs.length>0?t.chimeDefs:zb,o=e.collectedRelics??e.relics??t.collectedRelics??t.relics??[],l=new Set,c=new Map;if(Array.isArray(o))for(const L of o)typeof L=="string"?l.add(L):L&&typeof L=="object"&&L.id&&(l.add(L.id),c.set(L.id,L));const h=Array.isArray(t.relicDefs)&&t.relicDefs.length>0?t.relicDefs:Array.isArray(e.relicDefs)&&e.relicDefs.length>0?e.relicDefs:Bb,u=Array.isArray(t.upgradeDefs)&&t.upgradeDefs.length>0?t.upgradeDefs:Array.isArray(t.upgrades)&&t.upgrades.length>0?t.upgrades:Ob,d=u.filter(L=>{const N=Number(L.cost??L.shards??L.crystals??L.tier*4)||4;return L.unlocked!==void 0?!!L.unlocked:n>=N}).length,f=Number(t.enemiesDefeated??((P=e.stats)==null?void 0:P.enemiesDefeated)??((F=e.stats)==null?void 0:F.wispsDispersed)??t.wispsDispersed??0);this._journalSummaryEl.innerHTML="";const g=[{label:"Kristal",value:`${n}/${i}`},{label:"Geliştirme",value:`${d}/${u.length}`},{label:"Yadigâr",value:`${l.size}/${h.length}`},{label:"Çan",value:`${s.size}/${r.length}`}];f>0&&g.push({label:"Yenilen",value:`${f}`});for(const L of g){const N=document.createElement("span");N.className="kb-journal-pill",N.innerHTML='<span class="kb-journal-pill-lbl"></span><strong class="kb-journal-pill-val"></strong>',N.querySelector(".kb-journal-pill-lbl").textContent=L.label,N.querySelector(".kb-journal-pill-val").textContent=L.value,this._journalSummaryEl.appendChild(N)}this._journalBodyEl.innerHTML="";const _=document.createElement("section");_.className="kb-journal-section";const p=document.createElement("div");p.className="kb-journal-sec-head",p.innerHTML=`
      <h3 class="kb-journal-sec-title">&#10022; Karakter Geliştirme Kademeleri</h3>
      <span class="kb-journal-sec-meta">${n} / ${i} Kor Kristali</span>
    `,_.appendChild(p);const m=document.createElement("div");m.className="kb-journal-upgrade-grid";for(let L=0;L<u.length;L++){const N=u[L],V=N.tier??L+1,H=Number(N.cost??N.shards??N.crystals??V*4)||V*4,z=N.unlocked!==void 0?!!N.unlocked:n>=H,D=document.createElement("div");D.className=`kb-journal-upgrade-card${z?" is-unlocked":" is-locked"}`,D.innerHTML=`
        <div class="kb-j-up-top">
          <span class="kb-j-up-tier">Kademe ${V}</span>
          <span class="kb-j-up-cost">${z?"✓ Açıldı":`🔒 ${H} Kristal`}</span>
        </div>
        <div class="kb-j-up-name"></div>
        <div class="kb-j-up-desc"></div>
      `,D.querySelector(".kb-j-up-name").textContent=N.name||`Geliştirme ${V}`,D.querySelector(".kb-j-up-desc").textContent=N.bonus||N.description||"",m.appendChild(D)}_.appendChild(m),this._journalBodyEl.appendChild(_);const v=document.createElement("section");v.className="kb-journal-section";const y=document.createElement("div");y.className="kb-journal-sec-head",y.innerHTML=`
      <h3 class="kb-journal-sec-title">&#9733; Kadim Yadigârlar</h3>
      <span class="kb-journal-sec-meta">${l.size} / ${h.length} Keşfedildi</span>
    `,v.appendChild(y);const x=document.createElement("div");x.className="kb-journal-relic-grid";for(let L=0;L<h.length;L++){const N=h[L],V=c.get(N.id),H=l.has(N.id)||!!N.found,z=V?{...N,...V}:N,D=document.createElement("div");D.className=`kb-journal-relic-card${H?" is-found":" is-hidden-relic"}`,H?(D.innerHTML=`
          <div class="kb-j-rel-top">
            <span class="kb-j-rel-name"></span>
            <span class="kb-j-rel-region"></span>
          </div>
          <div class="kb-j-rel-power"></div>
          <p class="kb-j-rel-lore"></p>
        `,D.querySelector(".kb-j-rel-name").textContent=z.name||"Kadim Yadigâr",D.querySelector(".kb-j-rel-region").textContent=z.region||"",D.querySelector(".kb-j-rel-power").textContent=`✦ ${z.power||z.bonus||"Pasif Kor Gücü"}`,D.querySelector(".kb-j-rel-lore").textContent=z.lore||z.description||""):(D.innerHTML=`
          <div class="kb-j-rel-top">
            <span class="kb-j-rel-name">??? (Keşfedilmedi)</span>
            <span class="kb-j-rel-region"></span>
          </div>
          <p class="kb-j-rel-hint"></p>
        `,D.querySelector(".kb-j-rel-region").textContent=z.region||"Bilinmeyen Bölge",D.querySelector(".kb-j-rel-hint").textContent=`İpucu: ${z.hint||"Adanın derinliklerinde parlayan kadim sandığı ara."}`),x.appendChild(D)}v.appendChild(x),this._journalBodyEl.appendChild(v);const T=document.createElement("div");T.className="kb-journal-split";const E=document.createElement("section");E.className="kb-journal-section",E.innerHTML=`
      <div class="kb-journal-sec-head">
        <h3 class="kb-journal-sec-title">&#9670; Bölge Çanları</h3>
        <span class="kb-journal-sec-meta">${s.size} / ${r.length} Yandı</span>
      </div>
    `;const A=document.createElement("div");A.className="kb-journal-chime-list";for(const L of r){const N=s.has(L.id)||!!L.lit,V=document.createElement("div");V.className=`kb-journal-chime-row${N?" is-lit":""}`,V.innerHTML=`
        <span class="kb-j-chime-dot"></span>
        <div class="kb-j-chime-info">
          <span class="kb-j-chime-name"></span>
          <span class="kb-j-chime-region"></span>
        </div>
        <span class="kb-j-chime-status">${N?"Yandı":"Sönük"}</span>
      `,V.querySelector(".kb-j-chime-name").textContent=L.name||L.id,V.querySelector(".kb-j-chime-region").textContent=L.region||"",A.appendChild(V)}E.appendChild(A),T.appendChild(E);const R=document.createElement("section");R.className="kb-journal-section",R.innerHTML=`
      <div class="kb-journal-sec-head">
        <h3 class="kb-journal-sec-title">&#9876; Savaş Rehberi</h3>
        <span class="kb-journal-sec-meta">4 Düşman Tipi</span>
      </div>
    `;const M=document.createElement("div");M.className="kb-journal-guide-list";const b=Array.isArray(t.combatGuide)&&t.combatGuide.length>0?t.combatGuide:Vb;for(const L of b){const N=document.createElement("div");N.className="kb-journal-guide-card",N.innerHTML=`
        <div class="kb-j-guide-head">
          <span class="kb-j-guide-name"></span>
          <span class="kb-j-guide-tag is-${L.tagKind||"wisp"}"></span>
        </div>
        <p class="kb-j-guide-text"></p>
      `,N.querySelector(".kb-j-guide-name").textContent=L.name,N.querySelector(".kb-j-guide-tag").textContent=L.tag,N.querySelector(".kb-j-guide-text").textContent=L.tactic,M.appendChild(N)}R.appendChild(M),T.appendChild(R),this._journalBodyEl.appendChild(T)}showPrompt(e){const t=this.isDialogueOpen()||this.isJournalOpen()?"":(e||"").trim();if(this._cache.promptText===t)return;if(this._cache.promptText=t,this._promptEl.innerHTML="",!t){this._promptEl.classList.remove("is-visible"),this._skillSlots.interact.classList.remove("is-highlighted");return}const n=t.split(/(\[[^\]]+\])/g);for(const i of n)if(i)if(i.startsWith("[")&&i.endsWith("]")&&i.length>2){const s=document.createElement("kbd");s.className="kb-keycap",s.textContent=i.slice(1,-1),this._promptEl.appendChild(s)}else this._promptEl.appendChild(document.createTextNode(i));this._promptEl.classList.add("is-visible"),this._skillSlots.interact.classList.add("is-highlighted")}showToast(e,t="",n=4){if(!e&&!t)return;for(;this._toastStack.children.length>=3;)this._toastStack.firstElementChild.remove();const i=document.createElement("div");if(i.className="kb-toast",e){const r=document.createElement("div");r.className="kb-toast-title",r.textContent=e,i.appendChild(r)}if(t){const r=document.createElement("div");r.className="kb-toast-body",r.textContent=t,i.appendChild(r)}this._toastStack.appendChild(i);const s=Math.max(1.2,Number(n)||4)*1e3;window.setTimeout(()=>{i.classList.add("is-leaving"),window.setTimeout(()=>{i.remove()},260)},s)}showDialogue(e,t,n,i){this._dialogueSpeakerEl.textContent=e||"",this._dialogueRoleEl.textContent=t||"",this._dialogueBodyEl.textContent=n||"",this._dialogueOnClose=typeof i=="function"?i:null,this._dialogueOpen=!0,this.showPrompt(""),this._dialogueOverlay.classList.add("is-open"),this._syncCrosshairVisibility()}hideDialogue(e=!0){if(!this._dialogueOpen)return;this._dialogueOpen=!1,this._dialogueOverlay.classList.remove("is-open"),this._syncCrosshairVisibility();const t=this._dialogueOnClose;this._dialogueOnClose=null,e&&typeof t=="function"&&t()}isDialogueOpen(){return this._dialogueOpen}flashDamage(e=.65){const t=Jt(Number(e)||.65,.25,1);this._damageVignette.style.setProperty("--flash-intensity",t.toFixed(2)),this._damageVignette.classList.remove("is-flashing"),this._damageVignette.offsetWidth,this._damageVignette.classList.add("is-flashing"),this._damageTimer&&window.clearTimeout(this._damageTimer),this._damageTimer=window.setTimeout(()=>{this._damageVignette.classList.remove("is-flashing"),this._damageTimer=null},680)}flashWarmth(){this._warmthVignette.classList.remove("is-shimmering"),this._warmthVignette.offsetWidth,this._warmthVignette.classList.add("is-shimmering"),this._warmthTimer&&window.clearTimeout(this._warmthTimer),this._warmthTimer=window.setTimeout(()=>{this._warmthVignette.classList.remove("is-shimmering"),this._warmthTimer=null},920)}}const Fs={masterVolume:.8,musicVolume:.65,sfxVolume:.8,quality:"medium",mouseSensitivity:1},sl=[{value:"low",label:"Düşük"},{value:"medium",label:"Orta"},{value:"high",label:"Yüksek"}];function zd(a){const e=Math.max(0,Math.floor(Number(a)||0)),t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Tu(a){const e={...Fs,...a||{}};e.masterVolume=Math.max(0,Math.min(1,Number(e.masterVolume??Fs.masterVolume))),e.musicVolume=Math.max(0,Math.min(1,Number(e.musicVolume??Fs.musicVolume))),e.sfxVolume=Math.max(0,Math.min(1,Number(e.sfxVolume??Fs.sfxVolume))),e.mouseSensitivity=Math.max(.25,Math.min(2.5,Number(e.mouseSensitivity??Fs.mouseSensitivity)));const t=String(e.quality||"medium").toLowerCase();return t==="low"||t==="düşük"?e.quality="low":t==="high"||t==="yüksek"?e.quality="high":e.quality="medium",e}const al="WASD Hareket · Sol Tık Kor Oku · Sağ Tık / Q Güneş Halkası · Shift / C Atılma · Boşluk Zıpla · E Etkileşim · Tab Günlük";function Wb(a){if(!a)return"Kayıtlı yolculuğa kaldığın yerden devam et.";if(typeof a=="string")return a;const e=[];a.regionName&&e.push(a.regionName);const t=a.litChimesCount??a.chimes;t!==void 0&&e.push(`${t}/${a.totalChimes??4} Çan`);const n=a.crystalsCount??a.shardsCount??a.shards;n!==void 0&&e.push(`${n}/${a.totalCrystals??a.totalShards??24} Kristal`);const i=a.relicsCount??(Array.isArray(a.relics)?a.relics.length:a.relics);i!==void 0&&e.push(`${i}/${a.totalRelics??6} Yadigâr`);const s=a.elapsedSeconds??a.playTime;return s!==void 0&&e.push(zd(s)),e.length>0?e.join(" · "):"Kayıtlı yolculuk hazır."}class Xb{constructor(e,t={}){this.container=e||document.getElementById("menu-root")||document.body,this.callbacks=t||{},this._hasSave=!1,this._saveSummary=null,this._settings={...Fs},this._saveStatusText="",this._saveStatusEl=null,this._backdrop=document.createElement("div"),this._backdrop.className="kb-menu-backdrop",this.container.innerHTML="",this.container.appendChild(this._backdrop)}_click(){typeof this.callbacks.onUiClick=="function"&&this.callbacks.onUiClick()}_openVariant(e){this._backdrop.innerHTML="",this._saveStatusEl=null,this._backdrop.className=`kb-menu-backdrop is-open ${e}`}_createButton(e,t,n){const i=document.createElement("button");return i.type="button",i.className=`kb-btn kb-btn-${t}`,i.textContent=e,i.addEventListener("click",()=>{this._click(),typeof n=="function"&&n()}),i}showMainMenu(e=!1,t=null,n=null){this._hasSave=!!e,this._saveSummary=t,n&&(this._settings=Tu(n)),this._openVariant("kb-menu-variant-main");const i=document.createElement("div");if(i.className="kb-menu-panel",i.innerHTML=`
      <div class="kb-brand-tag">Waffle Games · V2.0</div>
      <h1 class="kb-title-main">KORBAHÇE</h1>
      <p class="kb-title-sub">Kırağının kalbinde sönmeyen son kor ateşi</p>
      <div class="kb-divider"></div>
    `,this._hasSave){const o=document.createElement("div");o.className="kb-save-summary";const l=document.createElement("div");l.className="kb-save-summary-label",l.textContent="Son Kayıt";const c=document.createElement("div");c.className="kb-save-summary-text",c.textContent=Wb(this._saveSummary),o.appendChild(l),o.appendChild(c),i.appendChild(o)}const s=document.createElement("div");s.className="kb-btn-stack",this._hasSave?(s.appendChild(this._createButton("Devam Et","primary",()=>{var o,l;(l=(o=this.callbacks).onContinue)==null||l.call(o)})),s.appendChild(this._createButton("Yeni Oyun","secondary",()=>{var o,l;(l=(o=this.callbacks).onNewGame)==null||l.call(o)}))):s.appendChild(this._createButton("Yeni Oyun","primary",()=>{var o,l;(l=(o=this.callbacks).onNewGame)==null||l.call(o)})),s.appendChild(this._createButton("Ayarlar","ghost",()=>{this.showSettings(this._settings,"main")})),i.appendChild(s);const r=document.createElement("div");r.className="kb-menu-footer",r.textContent=al,i.appendChild(r),this._backdrop.appendChild(i)}showPauseMenu(e=""){this._saveStatusText=e||"",this._openVariant("kb-menu-variant-pause");const t=document.createElement("div");t.className="kb-menu-panel",t.innerHTML=`
      <div class="kb-brand-tag">Korbahçe</div>
      <h2 class="kb-title-section">Duraklatıldı</h2>
      <p class="kb-title-sub">Rüzgar dinerken korlar usulca nefes alır.</p>
      <div class="kb-divider"></div>
    `,this._saveStatusEl=document.createElement("div"),this._saveStatusEl.className="kb-save-status",this._saveStatusEl.textContent=this._saveStatusText,t.appendChild(this._saveStatusEl);const n=document.createElement("div");n.className="kb-btn-stack",n.appendChild(this._createButton("Devam Et","primary",()=>{var s,r;(r=(s=this.callbacks).onResume)==null||r.call(s)})),n.appendChild(this._createButton("Kaydet","secondary",()=>{var s,r;(r=(s=this.callbacks).onSave)==null||r.call(s)})),n.appendChild(this._createButton("Ayarlar","secondary",()=>{this.showSettings(this._settings,"pause")})),n.appendChild(this._createButton("Yeniden Başla","ghost",()=>{var s,r;(r=(s=this.callbacks).onRestart)==null||r.call(s)})),n.appendChild(this._createButton("Ana Menü","ghost",()=>{var s,r;(r=(s=this.callbacks).onMainMenu)==null||r.call(s)})),t.appendChild(n);const i=document.createElement("div");i.className="kb-menu-footer",i.textContent=al,t.appendChild(i),this._backdrop.appendChild(t)}showSettings(e=null,t="main"){e&&(this._settings=Tu(e)),this._openVariant("kb-menu-variant-settings");const n=document.createElement("div");n.className="kb-menu-panel kb-panel-wide",n.innerHTML=`
      <div class="kb-brand-tag">Tercihler</div>
      <h2 class="kb-title-section">Ayarlar</h2>
      <div class="kb-divider"></div>
    `;const i=document.createElement("div");i.className="kb-settings-list";const s=()=>{var _,p;(p=(_=this.callbacks).onSettingsChange)==null||p.call(_,{...this._settings})},r=(_,p,m,v,y,x)=>{const T=document.createElement("div");T.className="kb-setting-row";const E=document.createElement("div");E.className="kb-setting-label-row";const A=document.createElement("span");A.className="kb-setting-name",A.textContent=_;const R=document.createElement("span");R.className="kb-setting-val",R.textContent=x(this._settings[p]),E.appendChild(A),E.appendChild(R);const M=document.createElement("input");M.type="range",M.className="kb-slider",M.min=String(m),M.max=String(v),M.step=String(y),M.value=String(this._settings[p]),M.addEventListener("input",()=>{const b=Number(M.value);this._settings[p]=b,R.textContent=x(b),s()}),T.appendChild(E),T.appendChild(M),i.appendChild(T)};r("Ana Ses","masterVolume",0,1,.01,_=>`%${Math.round(_*100)}`),r("Müzik","musicVolume",0,1,.01,_=>`%${Math.round(_*100)}`),r("Efektler","sfxVolume",0,1,.01,_=>`%${Math.round(_*100)}`);const o=document.createElement("div");o.className="kb-setting-row";const l=document.createElement("div");l.className="kb-setting-label-row";const c=document.createElement("span");c.className="kb-setting-name",c.textContent="Grafik Kalitesi";const h=document.createElement("span");h.className="kb-setting-val";const u=sl.find(_=>_.value===this._settings.quality)||sl[1];h.textContent=u.label,l.appendChild(c),l.appendChild(h);const d=document.createElement("div");d.className="kb-segmented";const f=[];for(const _ of sl){const p=document.createElement("button");p.type="button",p.className=`kb-seg-btn${this._settings.quality===_.value?" is-active":""}`,p.textContent=_.label,p.addEventListener("click",()=>{this._click(),this._settings.quality=_.value,h.textContent=_.label;for(const m of f)m.classList.toggle("is-active",m===p);s()}),f.push(p),d.appendChild(p)}o.appendChild(l),o.appendChild(d),i.appendChild(o),r("Fare Hassasiyeti","mouseSensitivity",.3,2.5,.05,_=>`${_.toFixed(2)}×`),n.appendChild(i);const g=document.createElement("div");g.className="kb-btn-stack",g.appendChild(this._createButton("Geri","primary",()=>{typeof t=="function"?t():t==="pause"?this.showPauseMenu(this._saveStatusText):t==="main"?this.showMainMenu(this._hasSave,this._saveSummary,this._settings):this.hideAll()})),n.appendChild(g),this._backdrop.appendChild(n)}showWinScreen(e={}){const t=e||{},n=t.elapsedSeconds??t.playTime??0,i=t.crystalsCount??t.shardsCount??0,s=t.totalCrystals??t.totalShards??24,r=t.litChimesCount??4,o=t.totalChimes??4,l=t.relicsCount??(Array.isArray(t.relics)?t.relics.length:Number(t.relics)||0),c=t.totalRelics??6,h=t.enemiesDefeated??t.defeatedEnemies??t.wispsDispersed??0,u=t.upgradeTier??t.upgradeLevel??Math.min(6,Math.floor((Number(i)||0)/4));this._openVariant("kb-menu-variant-win");const d=document.createElement("div");d.className="kb-menu-panel kb-panel-wide",d.innerHTML=`
      <div class="kb-brand-tag">Büyük Fener Uyandı</div>
      <h2 class="kb-title-section is-gold">Korbahçe Yeniden Isındı</h2>
      <p class="kb-title-sub">Kış Hanı yenildi, boz sis dağıldı; kadim çanların yankısı adanın dört yanına baharı taşıdı.</p>
      <div class="kb-divider"></div>
    `;const f=document.createElement("div");f.className="kb-win-stats-grid kb-win-stats-grid-v2";const g=[{value:zd(n),label:"Geçen Süre"},{value:`${r} / ${o}`,label:"Yanan Çan"},{value:`${i} / ${s}`,label:"Kristaller"},{value:`${l} / ${c}`,label:"Yadigârlar"},{value:`${h}`,label:"Yenilen Düşman"},{value:`${u} / 6`,label:"Geliştirme Kademesi"}];for(const v of g){const y=document.createElement("div");y.className="kb-win-stat-card";const x=document.createElement("div");x.className="kb-win-stat-val",x.textContent=v.value;const T=document.createElement("div");T.className="kb-win-stat-label",T.textContent=v.label,y.appendChild(x),y.appendChild(T),f.appendChild(y)}d.appendChild(f);const _=document.createElement("div");_.className="kb-btn-row",_.appendChild(this._createButton("Serbest Gez","primary",()=>{var v,y;(y=(v=this.callbacks).onFreeRoam)==null||y.call(v)})),_.appendChild(this._createButton("Yeniden Başla","secondary",()=>{var v,y;(y=(v=this.callbacks).onRestart)==null||y.call(v)}));const p=document.createElement("div");p.className="kb-btn-stack",p.appendChild(_),p.appendChild(this._createButton("Ana Menü","ghost",()=>{var v,y;(y=(v=this.callbacks).onMainMenu)==null||y.call(v)})),d.appendChild(p);const m=document.createElement("div");m.className="kb-menu-footer",m.textContent=al,d.appendChild(m),this._backdrop.appendChild(d)}showLoseScreen(e="",t=!1){this._openVariant("kb-menu-variant-lose");const n=document.createElement("div");n.className="kb-menu-panel",n.innerHTML=`
      <div class="kb-brand-tag">Kırağı Çöktü</div>
      <h2 class="kb-title-section is-frost">Kıvılcım Söndü</h2>
      <div class="kb-divider"></div>
    `;const i=document.createElement("div");i.className="kb-lose-reason",i.textContent=(e||"").trim()||"Ayaz son sıcaklığını tüketti; ancak küllerin altında hâlâ uyanmayı bekleyen bir kor saklı.",n.appendChild(i);const s=document.createElement("div");s.className="kb-btn-stack",t?(s.appendChild(this._createButton("Kayıt Noktasından Dene","primary",()=>{var r,o;(o=(r=this.callbacks).onContinue)==null||o.call(r)})),s.appendChild(this._createButton("Yeni Oyun","secondary",()=>{var r,o;typeof this.callbacks.onNewGame=="function"?this.callbacks.onNewGame():(o=(r=this.callbacks).onRestart)==null||o.call(r)}))):s.appendChild(this._createButton("Yeni Oyun","primary",()=>{var r,o;typeof this.callbacks.onNewGame=="function"?this.callbacks.onNewGame():(o=(r=this.callbacks).onRestart)==null||o.call(r)})),s.appendChild(this._createButton("Ana Menü","ghost",()=>{var r,o;(o=(r=this.callbacks).onMainMenu)==null||o.call(r)})),n.appendChild(s),this._backdrop.appendChild(n)}hideAll(){this._backdrop.className="kb-menu-backdrop",this._backdrop.innerHTML="",this._saveStatusEl=null}setSaveStatus(e){this._saveStatusText=e||"",this._saveStatusEl&&(this._saveStatusEl.textContent=this._saveStatusText)}}const Vd=.26,Hd=2.2,qb=40,Kb=1.8,jb=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];let nn,Ns,gn,Ka,Gt,bt,Hi,Qn,He,us,_n;const Ua=new kb,Nc=new xd;let ae=qa(),gt="loading",Ql=!1,Gi=0,ro=0,ec=60,Gd=0,sa=0,aa=0,ms=0,Uc=Yn(ae).dashCooldown,Vs=0,Fa=!1,xn=!1,Oa=0;const Ba={get state(){return ae},get stats(){return Yn(ae)},get player(){return He},get world(){return Qn},get combat(){return us},get enemies(){return _n},get audio(){return Gt},get hud(){return bt},onFloatingText(a,e,t){if(!a)return;const n=new I(a.x,a.y,a.z).project(gn);n.z<-1||n.z>1||bt.spawnFloatingText((n.x+1)*window.innerWidth/2,(1-n.y)*window.innerHeight/2,e??a.text,t??a.kind)},onPlayerHeal(a){if(gt!=="playing")return;const e=Mi();ae.health=Math.min(e.maxHealth,ae.health+a*e.healMul),ae.health>=95&&(ae.tutorial.healed=!0)},onPlayerHit(a){if(gt!=="playing"||He.isInvulnerable())return!1;const e=Yn(ae);return ae.health=Math.max(0,ae.health-a*(1-e.damageReduction)),He.addCameraShake(.3),bt.flashDamage(),Gt.playPlayerHurt(),ae.health<=0&&qd(),!0}};function Mi(){const a=Yn(ae);return ae.maxHealth=a.maxHealth,ae.maxEnergy=a.maxEnergy,ae.health=Math.min(ae.health,a.maxHealth),ae.energy=Math.min(ae.energy,a.maxEnergy),a}function ra(){const a=ae.litChimes.length,e=!!(ae.boss.active&&!ae.boss.defeated),t=gt==="playing";(Gt.mood.litCount!==a||Gt.mood.inClimax!==e||Gt.mood.isPlaying!==t)&&Gt.setMood(a,e,t)}function Wd(){const a=He.getPosition();Object.assign(ae.player,{x:a.x,z:a.z,yaw:He.getYaw()})}function oo(){if(gt==="lost")return!1;Wd(),Mi(),ra(),ae.checkpoint={...ae.player};const a=Mv(ae);return a&&(Oa=0),a}function Yb(){oo()?(Hi.setSaveStatus(Rc().text||"Kaydedildi"),bt.showToast("Oyun Kaydedildi","İlerlemen güvenle saklandı.",3)):(Hi.setSaveStatus("Kayıt başarısız"),bt.showToast("Oyun Kaydedilemedi","Lütfen tekrar dene.",3))}function lo(){Fa=!1,He.inputEnabled=!1,He.dragging=!1,He.jumpQueued=!1,He.keys.clear(),He.exitPointerLock()}function Za(a){gt=a,ro=Gi,He.setCameraControl(gt==="playing"),He.inputEnabled=gt==="playing"&&!xn,gt!=="playing"&&lo(),ra()}function Fc(){He.setVisible(!0),Za("playing"),He.snapCamera(),Hi.hideAll(),bt.setVisible(!0),Gt.unlock(),Nc.getDelta()}function Yr(a){ae=a,sa=aa=ms=Vs=0,Uc=Mi().dashCooldown,Oa=0,lo(),bt.hideJournal(),bt.hideDialogue(!1),xn=!1,_n.applyLoadedState(ae),He.dashTime=0,He.invulnerableTime=0,He.recoil=0,He.cameraShake=0,He.setPosition(ae.player.x,ae.player.z,ae.player.yaw),Fc()}function $b(){const a=Cc();if(!a){Yr(qa());return}gt==="lost"&&(a.health=Yn(a).maxHealth,a.checkpoint={...a.player}),Yr(a)}function Zb(){gt==="playing"&&(Za("paused"),Hi.showPauseMenu(Rc().text))}function Xd(){gt==="paused"&&Fc()}function wu(){Za("menu"),He.setVisible(!1),bt.setVisible(!1),xn=!1,Hi.showMainMenu(Cd(),Rc(),{...Qh(),quality:Qh().graphicsQuality}),jd()}function Jb(){gt==="playing"&&(ae.beacon.completed=!0,oo(),Za("won"),bt.setVisible(!1),xn=!1,Gt.playVictory(),Hi.showWinScreen({elapsedSeconds:ae.time.playTime,litChimesCount:ae.litChimes.length,totalChimes:ei,shardsCount:ae.collectedShards.length,totalShards:ps,relicsCount:ae.collectedRelics.length,totalRelics:wc,enemiesDefeated:ae.stats.enemiesDefeated,upgradeTier:Yn(ae).unlockedTierCount}))}function qd(){gt==="playing"&&(ae.stats.deaths++,Za("lost"),bt.setVisible(!1),xn=!1,Gt.playDefeat(),Hi.showLoseScreen("Korun söndü.",Cd()))}function Qb(){gt==="won"&&Fc()}function co(){return gt==="playing"&&!xn&&!bt.isDialogueOpen()}function Kd(){if(!co()||sa>0)return;sa=Vd,Vs=Vs%3+1;const a=He.getAimRay();us.fireEmberBolt(a.origin,a.direction,Yn(ae),Vs===3),Gt.playEmberBolt(Vs-1),He.playAttackRecoil(),ae.stats.boltsFired++}function Eu(){!co()||aa>0||ae.energy<35||(ae.energy-=35,aa=Hd,us.castSolarNova(He.getPosition(),Yn(ae)),Gt.playSolarNova(),He.playAttackRecoil(!0),He.addCameraShake(.2),ae.stats.novasCast++)}function eM(){if(!co()||ms>0||ae.energy<18||!jb.some(e=>He.keys.has(e)))return;const a=Yn(ae);ae.energy-=18,ms=Uc=a.dashCooldown,He.triggerDash(a,Gt),ae.stats.dashesUsed++,ae.tutorial.gateBroken&&(ae.tutorial.dashed=!0)}function Au(){xn=bt.toggleJournal(ae,{...Yn(ae),totalShards:ps,chimeDefs:Xa,relicDefs:Ws.map(a=>({...a,power:a.perkText})),upgradeDefs:Ed}),xn?lo():He.inputEnabled=!0}function tM(a){const e=He.keys.has("KeyZ")||He.keys.has("BracketLeft"),t=He.keys.has("KeyX")||He.keys.has("BracketRight");He.yaw+=(Number(e)-Number(t))*Kb*a}function nM(){window.addEventListener("keydown",a=>{if(xn=bt.isJournalOpen(),a.code==="Tab"){gt==="playing"&&(a.preventDefault(),a.repeat||Au());return}if(!a.repeat){if(a.code==="Escape"){bt.isDialogueOpen()?_n.closeDialogue(bt):xn?Au():gt==="playing"?Zb():gt==="paused"&&Xd();return}gt!=="playing"||xn||(a.code==="KeyE"?(_n.interact(Ba),bt.isDialogueOpen()&&lo()):bt.isDialogueOpen()||(a.code==="KeyQ"||a.code==="KeyF"?Eu():["KeyC","ShiftLeft","ShiftRight"].includes(a.code)?eM():a.code==="KeyP"&&!ae.tutorial.completed&&_n.skipTutorial(ae)))}}),nn.domElement.addEventListener("mousedown",a=>{xn=bt.isJournalOpen(),co()&&(Gt.unlock(),(a.button===0||a.button===2)&&(He.dragging=!He.isPointerLocked),a.button===0?(Fa=!0,Kd()):a.button===2&&(a.preventDefault(),Eu()))}),window.addEventListener("mouseup",a=>{a.button===0&&(Fa=!1)}),window.addEventListener("blur",()=>{Fa=!1}),nn.domElement.addEventListener("contextmenu",a=>a.preventDefault()),window.addEventListener("resize",()=>{gn.aspect=innerWidth/Math.max(1,innerHeight),gn.updateProjectionMatrix(),nn.setSize(innerWidth,innerHeight),Ka.setSize(innerWidth,innerHeight)})}function jd(){const a=Gi-ro,e=.35+a*.045;gn.position.set(Math.sin(e)*128,30+Math.sin(a*.12)*4,12+Math.cos(e)*128),gn.lookAt(0,9,12)}function iM(){const a=Gi-ro,{x:e,z:t}=$t.summit,n=wt(e,t),i=a*.18;gn.position.set(e+Math.sin(i)*27,n+16,t+Math.cos(i)*27),gn.lookAt(e,n+5,t)}function sM(){const a=He.getPosition(),e=He.getYaw()+(Gi-ro)*.12,t=a.x+Math.sin(e)*9,n=a.z+Math.cos(e)*9,i=Math.max(a.y+5,wt(t,n)+2);gn.position.set(t,i,n),gn.lookAt(a.x,a.y+1,a.z)}function aM(a){gt==="menu"?Qn.updateAtmosphere(.35,!1,!1,Gi,a):Qn.updateAtmosphere(Ua.getLitRatio(ae),!!(ae.boss.active&&!ae.boss.defeated),ae.beacon.completed,Gi,a)}function rM(a,e){const t=_n.getTrialStatus(ae,a),n=_n.getBossStatus(ae),i=Ua.getTargets(ae,e).map(r=>({...r,color:typeof r.color=="number"?"#"+r.color.toString(16).padStart(6,"0"):r.color})),s=bt.isDialogueOpen()||bt.isJournalOpen()?null:_n.getNearestInteractable(a,ae);bt.showPrompt((s==null?void 0:s.prompt)||""),bt.update({health:ae.health,maxHealth:ae.maxHealth,energy:ae.energy,maxEnergy:ae.maxEnergy,cooldowns:{bolt:{remaining:sa,max:Vd},nova:{remaining:aa,max:Hd},dash:{remaining:ms,max:ms>0?Uc:e.dashCooldown}},comboStep:Vs,enemyBars:_n.getVisibleEnemyBars(gn,a),boss:n,trial:t,relicsCount:ae.collectedRelics.length,totalRelics:wc,upgradeTier:e.unlockedTierCount,litChimesCount:ae.litChimes.length,totalChimes:ei,shardsCount:ae.collectedShards.length,totalShards:ps,goalText:Ua.getGoalText(ae,t&&{...t,active:!t.unlocked},n),tutorialText:Ua.getTutorialText(ae),regionName:Pc(a.x,a.z).name,playerX:a.x,playerZ:a.z,playerYaw:He.getYaw(),targets:i,elapsedSeconds:ae.time.playTime})}function oM(a){const e=Mi();ae.energy=Math.min(e.maxEnergy,ae.energy+e.energyRegen*a),sa=Math.max(0,sa-a),aa=Math.max(0,aa-a),ms=Math.max(0,ms-a),ae.time.playTime+=a;const t=!xn&&!bt.isDialogueOpen();t&&tM(a),He.update(a,t,Qn,ae,Gt),Wd(),Fa&&Kd(),Ba.time=Gi,us.update(a,Ba),gt==="playing"&&(_n.update(a,Ba),gt==="playing"&&(rM(He.getPosition(),Mi()),Oa+=a,Oa>=qb&&(Oa=0,oo())))}function lM(a){xn=!!(bt.isJournalOpen&&bt.isJournalOpen()),ra(),gt!=="paused"&&(gt==="menu"?jd():gt==="won"?iM():gt==="lost"?sM():gt==="playing"&&oM(a),ra(),aM(a),Gt.update(a))}function Cu(){const a=He.getPosition(),e={...ae.tutorial};e.step=Ua.getTutorialStage({...ae,tutorial:e});const t=_n.getTrialStatus(ae,a),n=_n.getBossStatus(ae);return Object.freeze({ready:Ql,fps:Math.round(ec),frameTime:Gd,phase:gt,player:Object.freeze({x:a.x,y:a.y,z:a.z,yaw:He.getYaw(),invulnerable:He.isInvulnerable()}),health:ae.health,maxHealth:ae.maxHealth,energy:ae.energy,maxEnergy:ae.maxEnergy,tutorial:Object.freeze(e),litChimes:Object.freeze([...ae.litChimes]),unlockedTrials:Object.freeze([...ae.unlockedTrials]),collectedShards:Object.freeze([...ae.collectedShards]),collectedRelics:Object.freeze([...ae.collectedRelics]),activeEnemies:_n.getActiveEnemyCount(),trial:t?Object.freeze({...t}):null,boss:Object.freeze({...ae.boss,...n}),beacon:Object.freeze({...ae.beacon}),regionName:Pc(a.x,a.z).name,playTime:ae.time.playTime})}function Ru(a){Gt.applySettings(a),He.setSettings(a);const e=a.graphicsQuality,t=e==="low"?1:e==="medium"?1.5:2;nn.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),nn.shadowMap.enabled=e!=="low",nn.setSize(innerWidth,innerHeight),Qn.applyGraphicsQuality(e),Ka.setQuality(e),Ka.setSize(innerWidth,innerHeight)}function Yd(){requestAnimationFrame(Yd);const a=Nc.getDelta();Gd=a*1e3,a>0&&(ec+=(1/a-ec)*.05);const e=gt==="paused"?0:Math.min(a,.05);Gi+=e,lM(e),Ka.render(e)}async function cM(){const a=Tc();nn=new vv({canvas:document.getElementById("game-canvas")||void 0,antialias:!0,powerPreference:"high-performance"}),nn.domElement.isConnected||document.body.appendChild(nn.domElement),nn.setSize(innerWidth,innerHeight),nn.outputColorSpace=Ft,nn.toneMapping=nc,nn.shadowMap.enabled=!0,Ns=new Pp,gn=new hn(60,innerWidth/Math.max(1,innerHeight),.1,600),Gt=new Tv,bt=new Gb(document.getElementById("hud-root")),Hi=new Xb(document.getElementById("menu-root"),{onNewGame:()=>Yr(qa()),onContinue:$b,onResume:Xd,onRestart:()=>Yr(qa()),onSave:Yb,onMainMenu:wu,onFreeRoam:Qb,onSettingsChange:t=>{const n=bv({...t,graphicsQuality:t.quality||t.graphicsQuality});return Ru(n),n},onUiClick:()=>{Gt.unlock(),Gt.playUiClick()}});let e={};try{e=await hy()||{}}catch(t){console.warn("Modeller yüklenemedi",t)}Qn=Yy(Ns,nn,e,{chimes:Xa,npcs:Ec,shards:Ac,relics:Ws,points:$t,WORLD_POINTS:$t}),He=new Mb({scene:Ns,camera:gn,domElement:nn.domElement,models:e,settings:a}),us=new Eb(Ns,Qn,e),_n=new Lb(Ns,Qn,e,us,{onVictory:Jb,onDefeat:qd,onCheckpoint:oo,onChimeLit:ra,onRelicCollected:Mi,onRelicPickup:Mi,onShardCollected:Mi,onBossDefeated:ra,onUpgradeUnlocked:Mi}),us.ctx=Ba,Ka=rb(nn,Ns,gn),Ru(a),Qn.precompile&&Qn.precompile(gn),nM(),wu(),Ql=!0,Object.defineProperty(window,"__KORBAHCE__",{value:Object.freeze({snapshot:Cu,getSnapshot:Cu,get ready(){return Ql},get phase(){return gt}}),writable:!1}),Nc.getDelta(),Yd()}cM().catch(a=>{console.error("[Korbahçe] Başlatma hatası:",a)});
