"use strict";(()=>{var Sd=0,nh=1,bd=2;var hu=1,wd=2,li=3,Zn=0,ln=1,_n=2,Ai=0,Ri=1,hn=2,ih=3,sh=4,fl=5,Yi=100,Ed=101,Td=102,Ad=103,pl=104,Rd=200,Wo=201,Cd=202,Pd=203,Ga=204,Wa=205,Id=206,Ld=207,Dd=208,Ud=209,Nd=210,Fd=211,Od=212,Bd=213,zd=214,Xa=0,qa=1,Ya=2,Is=3,Za=4,Ja=5,$a=6,Ka=7,uu=0,kd=1,Vd=2,qn=0,Hd=1,Gd=2,Wd=3,Xd=4,qd=5,Yd=6,Zd=7;var du=300,Ls=301,Ds=302,ja=303,Qa=304,Xo=306,tc=1e3,Ji=1001,ec=1002,Nn=1003,Jd=1004;var Dr=1005;var vn=1006,ua=1007;var $i=1008;var Fn=1009,fu=1010,pu=1011,mr=1012,ml=1013,Ki=1014,ui=1015,is=1016,gl=1017,xl=1018,Us=1020,mu=35902,gu=1021,xu=1022,Un=1023,_u=1024,vu=1025,As=1026,Ns=1027,yu=1028,_l=1029,Mu=1030,vl=1031;var yl=1033,ho=33776,uo=33777,fo=33778,po=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,cc=37496,lc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,vc=37818,yc=37819,Mc=37820,Sc=37821,mo=36492,bc=36494,wc=36495,Su=36283,Ec=36284,Tc=36285,Ac=36286;var go=2300,Rc=2301,da=2302,rh=2400,oh=2401,ah=2402;var $d=3200,Kd=3201;var jd=0,Qd=1,Xn="",Sn="srgb",Di="srgb-linear",qo="linear",xe="srgb";var us=7680;var ch=519,tf=512,ef=513,nf=514,bu=515,sf=516,rf=517,of=518,af=519,Cc=35044,Ml=35048;var lh="300 es",di=2e3,xo=2001,Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hh=1234567,Rs=Math.PI/180,gr=180/Math.PI;function Yn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function Sl(i,t){return(i%t+t)%t}function cf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lf(i,t,e){return i!==t?(e-i)/(t-i):0}function hr(i,t,e){return(1-e)*i+e*t}function hf(i,t,e,n){return hr(i,t,1-Math.exp(-e*n))}function uf(i,t=1){return t-Math.abs(Sl(i,t*2)-t)}function df(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mf(i,t){return i+Math.random()*(t-i)}function gf(i){return i*(.5-Math.random())}function xf(i){i!==void 0&&(hh=i);let t=hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _f(i){return i*Rs}function vf(i){return i*gr}function yf(i){return(i&i-1)===0&&i!==0}function Mf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),m=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wu={DEG2RAD:Rs,RAD2DEG:gr,generateUUID:Yn,clamp:ke,euclideanModulo:Sl,mapLinear:cf,inverseLerp:lf,lerp:hr,damp:hf,pingpong:uf,smoothstep:df,smootherstep:ff,randInt:pf,randFloat:mf,randFloatSpread:gf,seededRandom:xf,degToRad:_f,radToDeg:vf,isPowerOfTwo:yf,ceilPowerOfTwo:Mf,floorPowerOfTwo:Sf,setQuaternionFromProperEuler:bf,normalize:me,denormalize:Dn},Vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ee=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],x=n[8],y=s[0],g=s[3],p=s[6],E=s[1],w=s[4],v=s[7],V=s[2],L=s[5],N=s[8];return r[0]=o*y+a*E+c*V,r[3]=o*g+a*w+c*L,r[6]=o*p+a*v+c*N,r[1]=l*y+h*E+f*V,r[4]=l*g+h*w+f*L,r[7]=l*p+h*v+f*N,r[2]=u*y+m*E+x*V,r[5]=u*g+m*w+x*L,r[8]=u*p+m*v+x*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,x=e*f+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=f*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new ee;function Eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){let i=_o("canvas");return i.style.display="block",i}var uh={};function cr(i){i in uh||(uh[i]=!0,console.warn(i))}function Ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Af(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dh=[.64,.33,.3,.6,.15,.06],fh=[.2126,.7152,.0722],ph=[.3127,.329],mh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[Di]:{primaries:dh,whitePoint:ph,transfer:qo,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:fh,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:dh,whitePoint:ph,transfer:xe,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:fh,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});var ds,Pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ds===void 0&&(ds=_o("canvas")),ds.width=t.width,ds.height=t.height;let n=ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rf=0,vo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pa(s[o].image)):r.push(pa(s[o]))}else r=pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pa(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cf=0,yn=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=vn,o=$i,a=Un,c=Fn,l=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Yn(),this.name="",this.source=new vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tc:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tc:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=du;yn.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],x=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,v=(m+1)/2,V=(p+1)/2,L=(h+u)/4,N=(f+y)/4,U=(x+g)/4;return w>v&&w>V?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=L/n,r=N/n):v>V?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=L/s,r=U/s):V<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(V),n=N/r,s=U/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-x)/E,this.y=(f-y)/E,this.z=(u-h)/E,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends Ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new vo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yo=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=x,t[e+3]=y;return}if(f!==y||c!==u||l!==m||h!==x){let g=1-a,p=c*u+l*m+h*x+f*y,E=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let V=Math.sqrt(w),L=Math.atan2(V,p*E);g=Math.sin(g*L)/V,a=Math.sin(a*L)/V}let v=a*E;if(c=c*g+u*v,l=l*g+m*v,h=h*g+x*v,f=f*g+y*v,g===1-a){let V=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=V,l*=V,h*=V,f*=V}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+h*f+c*m-l*u,t[e+1]=c*x+h*u+l*f-a*m,t[e+2]=l*x+h*m+a*u-c*f,t[e+3]=h*x-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*x,this._y=l*m*f-u*h*x,this._z=l*h*x+u*m*f,this._w=l*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+l*m*x,this._y=l*m*f-u*h*x,this._z=l*h*x-u*m*f,this._w=l*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-l*m*x,this._y=l*m*f+u*h*x,this._z=l*h*x+u*m*f,this._w=l*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-l*m*x,this._y=l*m*f+u*h*x,this._z=l*h*x-u*m*f,this._w=l*h*f+u*m*x;break;case"YZX":this._x=u*h*f+l*m*x,this._y=l*m*f+u*h*x,this._z=l*h*x-u*m*f,this._w=l*h*f-u*m*x;break;case"XZY":this._x=u*h*f-l*m*x,this._y=l*m*f-u*h*x,this._z=l*h*x+u*m*f,this._w=l*h*f+u*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new q,xh=new Pi,bn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Nr.subVectors(this.max,sr),fs.subVectors(t.a,sr),ps.subVectors(t.b,sr),ms.subVectors(t.c,sr),yi.subVectors(ps,fs),Mi.subVectors(ms,ps),ki.subVectors(fs,ms);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-ki.z,ki.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,ki.z,0,-ki.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-ki.y,ki.x,0];return!ga(e,fs,ps,ms,Nr)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,fs,ps,ms,Nr))?!1:(Fr.crossVectors(yi,Mi),e=[Fr.x,Fr.y,Fr.z],ga(e,fs,ps,ms,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},si=[new q,new q,new q,new q,new q,new q,new q,new q],Pn=new q,Ur=new bn,fs=new q,ps=new q,ms=new q,yi=new q,Mi=new q,ki=new q,sr=new q,Nr=new q,Fr=new q,Vi=new q;function ga(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),l=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pf=new bn,rr=new q,xa=new q,Jn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(xa)),this.expandByPoint(rr.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new q,_a=new q,Or=new q,Si=new q,va=new q,Br=new q,ya=new q,Mo=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_a.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(_a);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Or),a=Si.dot(this.direction),c=-Si.dot(Or),l=Si.lengthSq(),h=Math.abs(1-o*o),f,u,m,x;if(h>0)if(f=o*c-a,u=o*a-c,x=r*h,f>=0)if(u>=-x)if(u<=x){let y=1/h;f*=y,u*=y,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_a).addScaledVector(Or,u),m}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){va.subVectors(e,t),Br.subVectors(n,t),ya.crossVectors(va,Br);let o=this.direction.dot(ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let c=a*this.direction.dot(Br.crossVectors(Si,Br));if(c<0)return null;let l=a*this.direction.dot(va.cross(Si));if(l<0||c+l>o)return null;let h=-a*Si.dot(ya);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,m,x,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,m,x,y,g)}set(t,e,n,s,r,o,a,c,l,h,f,u,m,x,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=x,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,x=a*h,y=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+m*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,x=l*h,y=l*f;e[0]=u+y*a,e[4]=x*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-x,e[6]=y+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,x=l*h,y=l*f;e[0]=u-y*a,e[4]=-o*f,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,m=o*f,x=a*h,y=a*f;e[0]=c*h,e[4]=x*l-m,e[8]=u*l+y,e[1]=c*f,e[5]=y*l+u,e[9]=m*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=y-u*f,e[8]=x*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+x,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*c,m=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+y,e[5]=o*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Lf)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),bi.crossVectors(n,gn),bi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),bi.crossVectors(n,gn)),bi.normalize(),zr.crossVectors(gn,bi),s[0]=bi.x,s[4]=zr.x,s[8]=gn.x,s[1]=bi.y,s[5]=zr.y,s[9]=gn.y,s[2]=bi.z,s[6]=zr.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],x=n[2],y=n[6],g=n[10],p=n[14],E=n[3],w=n[7],v=n[11],V=n[15],L=s[0],N=s[4],U=s[8],R=s[12],_=s[1],I=s[5],O=s[9],J=s[13],Y=s[2],ct=s[6],st=s[10],mt=s[14],K=s[3],St=s[7],Lt=s[11],W=s[15];return r[0]=o*L+a*_+c*Y+l*K,r[4]=o*N+a*I+c*ct+l*St,r[8]=o*U+a*O+c*st+l*Lt,r[12]=o*R+a*J+c*mt+l*W,r[1]=h*L+f*_+u*Y+m*K,r[5]=h*N+f*I+u*ct+m*St,r[9]=h*U+f*O+u*st+m*Lt,r[13]=h*R+f*J+u*mt+m*W,r[2]=x*L+y*_+g*Y+p*K,r[6]=x*N+y*I+g*ct+p*St,r[10]=x*U+y*O+g*st+p*Lt,r[14]=x*R+y*J+g*mt+p*W,r[3]=E*L+w*_+v*Y+V*K,r[7]=E*N+w*I+v*ct+V*St,r[11]=E*U+w*O+v*st+V*Lt,r[15]=E*R+w*J+v*mt+V*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],x=t[3],y=t[7],g=t[11],p=t[15];return x*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*m-n*c*m)+y*(+e*c*m-e*l*u+r*o*u-s*o*m+s*l*h-r*c*h)+g*(+e*l*f-e*a*m-r*o*f+n*o*m+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],x=t[12],y=t[13],g=t[14],p=t[15],E=f*g*l-y*u*l+y*c*m-a*g*m-f*c*p+a*u*p,w=x*u*l-h*g*l-x*c*m+o*g*m+h*c*p-o*u*p,v=h*y*l-x*f*l+x*a*m-o*y*m-h*a*p+o*f*p,V=x*f*c-h*y*c-x*a*u+o*y*u+h*a*g-o*f*g,L=e*E+n*w+s*v+r*V;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=E*N,t[1]=(y*u*r-f*g*r-y*s*m+n*g*m+f*s*p-n*u*p)*N,t[2]=(a*g*r-y*c*r+y*s*l-n*g*l-a*s*p+n*c*p)*N,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*m-n*c*m)*N,t[4]=w*N,t[5]=(h*g*r-x*u*r+x*s*m-e*g*m-h*s*p+e*u*p)*N,t[6]=(x*c*r-o*g*r-x*s*l+e*g*l+o*s*p-e*c*p)*N,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*m+e*c*m)*N,t[8]=v*N,t[9]=(x*f*r-h*y*r-x*n*m+e*y*m+h*n*p-e*f*p)*N,t[10]=(o*y*r-x*a*r+x*n*l-e*y*l-o*n*p+e*a*p)*N,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*m-e*a*m)*N,t[12]=V*N,t[13]=(h*y*s-x*f*s+x*n*u-e*y*u-h*n*g+e*f*g)*N,t[14]=(x*a*s-o*y*s-x*n*c+e*y*c+o*n*g-e*a*g)*N,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,x=r*f,y=o*h,g=o*f,p=a*f,E=c*l,w=c*h,v=c*f,V=n.x,L=n.y,N=n.z;return s[0]=(1-(y+p))*V,s[1]=(m+v)*V,s[2]=(x-w)*V,s[3]=0,s[4]=(m-v)*L,s[5]=(1-(u+p))*L,s[6]=(g+E)*L,s[7]=0,s[8]=(x+w)*N,s[9]=(g-E)*N,s[10]=(1-(u+y))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let l=1/r,h=1/o,f=1/a;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=f,In.elements[9]*=f,In.elements[10]*=f,e.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=di){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,x;if(a===di)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,m=(n+s)*h,x,y;if(a===di)x=(o+r)*f,y=-2*f;else if(a===xo)x=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gs=new q,In=new ge,If=new q(0,0,0),Lf=new q(1,1,1),bi=new q,zr=new q,gn=new q,_h=new ge,vh=new Pi,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _h.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Df=0,yh=new q,xs=new Pi,oi=new ge,kr=new q,or=new q,Uf=new q,Nf=new Pi,Mh=new q(1,0,0),Sh=new q(0,1,0),bh=new q(0,0,1),wh={type:"added"},Ff={type:"removed"},_s={type:"childadded",child:null},Ma={type:"childremoved",child:null},wn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new pi,n=new Pi,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ee}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Mh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return yh.copy(t).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(or,kr,this.up):oi.lookAt(kr,or,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(oi),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wh),_s.child=t,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};wn.DEFAULT_UP=new q(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new q,ai=new q,Sa=new q,ci=new q,vs=new q,ys=new q,Eh=new q,ba=new q,wa=new q,Ea=new q,Ta=new ve,Aa=new ve,Ra=new ve,Ti=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ai.subVectors(n,e),Sa.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(ai),c=Ln.dot(Sa),l=ai.dot(ai),h=ai.dot(Sa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ta,r.x),o.addScaledVector(Aa,r.y),o.addScaledVector(Ra,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ai.subVectors(t,e),Ln.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Ln.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,n),ys.subVectors(r,n),ba.subVectors(t,n);let c=vs.dot(ba),l=ys.dot(ba);if(c<=0&&l<=0)return e.copy(n);wa.subVectors(t,s);let h=vs.dot(wa),f=ys.dot(wa);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(vs,o);Ea.subVectors(t,r);let m=vs.dot(Ea),x=ys.dot(Ea);if(x>=0&&m<=x)return e.copy(r);let y=m*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(ys,a);let g=h*x-m*f;if(g<=0&&f-h>=0&&m-x>=0)return Eh.subVectors(r,s),a=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(Eh,a);let p=1/(g+y+u);return o=y*p,a=u*p,e.copy(n).addScaledVector(vs,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Sl(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ca(o,r,t+1/3),this.g=Ca(o,r,t),this.b=Ca(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return he.fromWorkingColorSpace(Je.copy(this),t),Math.round(ke(Je.r*255,0,255))*65536+Math.round(ke(Je.g*255,0,255))*256+Math.round(ke(Je.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Sn){he.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Vr);let n=hr(wi.h,Vr.h,e),s=hr(wi.s,Vr.s,e),r=hr(wi.l,Vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new de;de.NAMES=Tu;var Of=0,ji=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Yn(),this.name="",this.blending=Ri,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Wa,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Wa&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bo=class extends ji{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new q,Hr=new Vt,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cc&&(t.usage=this.usage),t}};var wo=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Eo=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bf=0,Mn=new ge,Pa=new wn,Ms=new q,xn=new bn,ar=new bn,ze=new q,Ie=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?Eo:wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Pa.lookAt(t),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(xn.min,ar.min),xn.expandByPoint(ze),ze.addVectors(xn.max,ar.max),xn.expandByPoint(ze)):(xn.expandByPoint(ar.min),xn.expandByPoint(ar.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(t,l),ze.add(Ms)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new q,c[U]=new q;let l=new q,h=new q,f=new q,u=new Vt,m=new Vt,x=new Vt,y=new q,g=new q;function p(U,R,_){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,_),u.fromBufferAttribute(r,U),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,_),h.sub(l),f.sub(l),m.sub(u),x.sub(u);let I=1/(m.x*x.y-x.x*m.y);isFinite(I)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(I),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(I),a[U].add(y),a[R].add(y),a[_].add(y),c[U].add(g),c[R].add(g),c[_].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,R=E.length;U<R;++U){let _=E[U],I=_.start,O=_.count;for(let J=I,Y=I+O;J<Y;J+=3)p(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let w=new q,v=new q,V=new q,L=new q;function N(U){V.fromBufferAttribute(s,U),L.copy(V);let R=a[U];w.copy(R),w.sub(V.multiplyScalar(V.dot(R))).normalize(),v.crossVectors(L,R);let I=v.dot(c[U])<0?-1:1;o.setXYZW(U,w.x,w.y,w.z,I)}for(let U=0,R=E.length;U<R;++U){let _=E[U],I=_.start,O=_.count;for(let J=I,Y=I+O;J<Y;J+=3)N(t.getX(J+0)),N(t.getX(J+1)),N(t.getX(J+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,h=new q,f=new q;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,x=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?m=c[y]*a.data.stride+a.offset:m=c[y]*h;for(let p=0;p<h;p++)u[x++]=l[m++]}return new Re(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Th=new ge,Hi=new Mo,Gr=new Jn,Ah=new q,Wr=new q,Xr=new q,qr=new q,Ia=new q,Yr=new q,Rh=new q,Zr=new q,ce=class extends wn{constructor(t=new Ie,e=new bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Ia.fromBufferAttribute(f,t),o?Yr.addScaledVector(Ia,h):Yr.addScaledVector(Ia.sub(e),h))}e.add(Yr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(Gr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Gr,Ah)===null||Hi.origin.distanceToSquared(Ah)>(t.far-t.near)**2))&&(Th.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Th),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let g=u[x],p=o[g.materialIndex],E=Math.max(g.start,m.start),w=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let v=E,V=w;v<V;v+=3){let L=a.getX(v),N=a.getX(v+1),U=a.getX(v+2);s=Jr(this,p,t,n,l,h,f,L,N,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let g=x,p=y;g<p;g+=3){let E=a.getX(g),w=a.getX(g+1),v=a.getX(g+2);s=Jr(this,o,t,n,l,h,f,E,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let g=u[x],p=o[g.materialIndex],E=Math.max(g.start,m.start),w=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=E,V=w;v<V;v+=3){let L=v,N=v+1,U=v+2;s=Jr(this,p,t,n,l,h,f,L,N,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let g=x,p=y;g<p;g+=3){let E=g,w=g+1,v=g+2;s=Jr(this,o,t,n,l,h,f,E,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function zf(i,t,e,n,s,r,o,a){let c;if(t.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Zn,a),c===null)return null;Zr.copy(a),Zr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zr);return l<e.near||l>e.far?null:{distance:l,point:Zr.clone(),object:i}}function Jr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Wr),i.getVertexPosition(c,Xr),i.getVertexPosition(l,qr);let h=zf(i,t,e,n,Wr,Xr,qr,Rh);if(h){let f=new q;Ti.getBarycoord(Rh,Wr,Xr,qr,f),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,c,l,f,new Vt)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,c,l,f,new Vt)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,c,l,f,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new q,materialIndex:0};Ti.getNormal(Wr,Xr,qr,u.normal),h.face=u,h.barycoord=f}return h}var ue=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(f,2));function x(y,g,p,E,w,v,V,L,N,U,R){let _=v/N,I=V/U,O=v/2,J=V/2,Y=L/2,ct=N+1,st=U+1,mt=0,K=0,St=new q;for(let Lt=0;Lt<st;Lt++){let W=Lt*I-J;for(let _t=0;_t<ct;_t++){let T=_t*_-O;St[y]=T*E,St[g]=W*w,St[p]=Y,l.push(St.x,St.y,St.z),St[y]=0,St[g]=0,St[p]=L>0?1:-1,h.push(St.x,St.y,St.z),f.push(_t/N),f.push(1-Lt/U),mt+=1}}for(let Lt=0;Lt<U;Lt++)for(let W=0;W<N;W++){let _t=u+W+ct*Lt,T=u+W+ct*(Lt+1),S=u+(W+1)+ct*(Lt+1),M=u+(W+1)+ct*Lt;c.push(_t,T,M),c.push(T,S,M),K+=6}a.addGroup(m,K,R),m+=K,u+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function kf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Yo={clone:Fs,merge:en},Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends ji{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},To=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new q,Ch=new Vt,Ph=new Vt,nn=class extends To{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ph),e.subVectors(Ph,Ch)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,bs=1,Dc=class extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ss,bs,t,e);s.layers=this.layers,this.add(s);let r=new nn(Ss,bs,t,e);r.layers=this.layers,this.add(r);let o=new nn(Ss,bs,t,e);o.layers=this.layers,this.add(o);let a=new nn(Ss,bs,t,e);a.layers=this.layers,this.add(a);let c=new nn(Ss,bs,t,e);c.layers=this.layers,this.add(c);let l=new nn(Ss,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ao=class extends yn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uc=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ue(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ai});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=vn),new Dc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},La=new q,Gf=new q,Wf=new ee,hi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=La.subVectors(n,e).cross(Gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(La),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wf.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Jn,$r=new q,Ro=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],m=s[8],x=s[9],y=s[10],g=s[11],p=s[12],E=s[13],w=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,g-m,v-p).normalize(),n[1].setComponents(c+r,u+l,g+m,v+p).normalize(),n[2].setComponents(c+o,u+h,g+x,v+E).normalize(),n[3].setComponents(c-o,u-h,g-x,v-E).normalize(),n[4].setComponents(c-a,u-f,g-y,v-w).normalize(),e===di)n[5].setComponents(c+a,u+f,g+y,v+w).normalize();else if(e===xo)n[5].setComponents(a,f,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ru(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xf(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<f.length;m++){let x=f[u],y=f[m];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,f[u]=y)}f.length=u+1;for(let m=0,x=f.length;m<x;m++){let y=f[m];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var On=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],x=[],y=[],g=[];for(let p=0;p<h;p++){let E=p*u-o;for(let w=0;w<l;w++){let v=w*f-r;x.push(v,-E,0),y.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let w=E+l*p,v=E+l*(p+1),V=E+1+l*(p+1),L=E+1+l*p;m.push(w,v,L),m.push(v,V,L)}this.setIndex(m),this.setAttribute("position",new _e(x,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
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
#endif`,Qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mp=`#define PI 3.141592653589793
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,Wp=`struct PhysicalMaterial {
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
}`,Xp=`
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,N0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,tm=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,cm=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,um=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,_m=`#define TOON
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
}`,vm=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Sm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:qf,alphahash_pars_fragment:Yf,alphamap_fragment:Zf,alphamap_pars_fragment:Jf,alphatest_fragment:$f,alphatest_pars_fragment:Kf,aomap_fragment:jf,aomap_pars_fragment:Qf,batching_pars_vertex:tp,batching_vertex:ep,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:op,clipping_planes_fragment:ap,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:lp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:dp,color_pars_vertex:fp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:xp,displacementmap_pars_vertex:_p,displacementmap_vertex:vp,emissivemap_fragment:yp,emissivemap_pars_fragment:Mp,colorspace_fragment:Sp,colorspace_pars_fragment:bp,envmap_fragment:wp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:Tp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:Bp,envmap_vertex:Rp,fog_vertex:Cp,fog_pars_vertex:Pp,fog_fragment:Ip,fog_pars_fragment:Lp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Up,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Fp,lights_pars_begin:Op,lights_toon_fragment:zp,lights_toon_pars_fragment:kp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:qp,lights_fragment_end:Yp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Kp,map_fragment:jp,map_pars_fragment:Qp,map_particle_fragment:t0,map_particle_pars_fragment:e0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:c0,normal_fragment_begin:l0,normal_fragment_maps:h0,normal_pars_fragment:u0,normal_pars_vertex:d0,normal_vertex:f0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:_0,opaque_fragment:v0,packing:y0,premultiplied_alpha_fragment:M0,project_vertex:S0,dithering_fragment:b0,dithering_pars_fragment:w0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:R0,shadowmap_vertex:C0,shadowmask_pars_fragment:P0,skinbase_vertex:I0,skinning_pars_vertex:L0,skinning_vertex:D0,skinnormal_vertex:U0,specularmap_fragment:N0,specularmap_pars_fragment:F0,tonemapping_fragment:O0,tonemapping_pars_fragment:B0,transmission_fragment:z0,transmission_pars_fragment:k0,uv_pars_fragment:V0,uv_pars_vertex:H0,uv_vertex:G0,worldpos_vertex:W0,background_vert:X0,background_frag:q0,backgroundCube_vert:Y0,backgroundCube_frag:Z0,cube_vert:J0,cube_frag:$0,depth_vert:K0,depth_frag:j0,distanceRGBA_vert:Q0,distanceRGBA_frag:tm,equirect_vert:em,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:om,meshlambert_vert:am,meshlambert_frag:cm,meshmatcap_vert:lm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:dm,meshphong_vert:fm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:xm,meshtoon_frag:_m,points_vert:vm,points_frag:ym,shadow_vert:Mm,shadow_frag:Sm,sprite_vert:bm,sprite_frag:wm},Ft={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},sn={basic:{uniforms:en([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:en([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new de(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:en([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:en([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:en([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new de(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:en([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:en([Ft.points,Ft.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:en([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:en([Ft.common,Ft.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:en([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:en([Ft.sprite,Ft.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:en([Ft.common,Ft.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:en([Ft.lights,Ft.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};sn.physical={uniforms:en([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Kr={r:0,b:0,g:0},Wi=new pi,Em=new ge;function Tm(i,t,e,n,s,r,o){let a=new de(0),c=r===!0?0:1,l,h,f=null,u=0,m=null;function x(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?e:t).get(w)),w}function y(E){let w=!1,v=x(E);v===null?p(a,c):v&&v.isColor&&(p(v,1),w=!0);let V=i.xr.getEnvironmentBlendMode();V==="additive"?n.buffers.color.setClear(0,0,0,1,o):V==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,w){let v=x(w);v&&(v.isCubeTexture||v.mapping===Xo)?(h===void 0&&(h=new ce(new ue(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Fs(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(V,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wi.copy(w.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(Wi)),h.material.toneMapped=he.getTransfer(v.colorSpace)!==xe,(f!==v||u!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,m=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ce(new On(2,2),new we({name:"BackgroundMaterial",uniforms:Fs(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=he.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,m=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,w){E.getRGB(Kr,Au(i)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:y,addToRenderList:g}}function Am(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,I,O,J,Y){let ct=!1,st=f(J,O,I);r!==st&&(r=st,l(r.object)),ct=m(_,J,O,Y),ct&&x(_,J,O,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(ct||o)&&(o=!1,v(_,I,O,J),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,I,O){let J=O.wireframe===!0,Y=n[_.id];Y===void 0&&(Y={},n[_.id]=Y);let ct=Y[I.id];ct===void 0&&(ct={},Y[I.id]=ct);let st=ct[J];return st===void 0&&(st=u(c()),ct[J]=st),st}function u(_){let I=[],O=[],J=[];for(let Y=0;Y<e;Y++)I[Y]=0,O[Y]=0,J[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:J,object:_,attributes:{},index:null}}function m(_,I,O,J){let Y=r.attributes,ct=I.attributes,st=0,mt=O.getAttributes();for(let K in mt)if(mt[K].location>=0){let Lt=Y[K],W=ct[K];if(W===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),Lt===void 0||Lt.attribute!==W||W&&Lt.data!==W.data)return!0;st++}return r.attributesNum!==st||r.index!==J}function x(_,I,O,J){let Y={},ct=I.attributes,st=0,mt=O.getAttributes();for(let K in mt)if(mt[K].location>=0){let Lt=ct[K];Lt===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(Lt=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(Lt=_.instanceColor));let W={};W.attribute=Lt,Lt&&Lt.data&&(W.data=Lt.data),Y[K]=W,st++}r.attributes=Y,r.attributesNum=st,r.index=J}function y(){let _=r.newAttributes;for(let I=0,O=_.length;I<O;I++)_[I]=0}function g(_){p(_,0)}function p(_,I){let O=r.newAttributes,J=r.enabledAttributes,Y=r.attributeDivisors;O[_]=1,J[_]===0&&(i.enableVertexAttribArray(_),J[_]=1),Y[_]!==I&&(i.vertexAttribDivisor(_,I),Y[_]=I)}function E(){let _=r.newAttributes,I=r.enabledAttributes;for(let O=0,J=I.length;O<J;O++)I[O]!==_[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function w(_,I,O,J,Y,ct,st){st===!0?i.vertexAttribIPointer(_,I,O,Y,ct):i.vertexAttribPointer(_,I,O,J,Y,ct)}function v(_,I,O,J){y();let Y=J.attributes,ct=O.getAttributes(),st=I.defaultAttributeValues;for(let mt in ct){let K=ct[mt];if(K.location>=0){let St=Y[mt];if(St===void 0&&(mt==="instanceMatrix"&&_.instanceMatrix&&(St=_.instanceMatrix),mt==="instanceColor"&&_.instanceColor&&(St=_.instanceColor)),St!==void 0){let Lt=St.normalized,W=St.itemSize,_t=t.get(St);if(_t===void 0)continue;let T=_t.buffer,S=_t.type,M=_t.bytesPerElement,A=S===i.INT||S===i.UNSIGNED_INT||St.gpuType===ml;if(St.isInterleavedBufferAttribute){let D=St.data,H=D.stride,ot=St.offset;if(D.isInstancedInterleavedBuffer){for(let et=0;et<K.locationSize;et++)p(K.location+et,D.meshPerAttribute);_.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let et=0;et<K.locationSize;et++)g(K.location+et);i.bindBuffer(i.ARRAY_BUFFER,T);for(let et=0;et<K.locationSize;et++)w(K.location+et,W/K.locationSize,S,Lt,H*M,(ot+W/K.locationSize*et)*M,A)}else{if(St.isInstancedBufferAttribute){for(let D=0;D<K.locationSize;D++)p(K.location+D,St.meshPerAttribute);_.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let D=0;D<K.locationSize;D++)g(K.location+D);i.bindBuffer(i.ARRAY_BUFFER,T);for(let D=0;D<K.locationSize;D++)w(K.location+D,W/K.locationSize,S,Lt,W*M,W/K.locationSize*D*M,A)}}else if(st!==void 0){let Lt=st[mt];if(Lt!==void 0)switch(Lt.length){case 2:i.vertexAttrib2fv(K.location,Lt);break;case 3:i.vertexAttrib3fv(K.location,Lt);break;case 4:i.vertexAttrib4fv(K.location,Lt);break;default:i.vertexAttrib1fv(K.location,Lt)}}}}E()}function V(){U();for(let _ in n){let I=n[_];for(let O in I){let J=I[O];for(let Y in J)h(J[Y].object),delete J[Y];delete I[O]}delete n[_]}}function L(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let O in I){let J=I[O];for(let Y in J)h(J[Y].object),delete J[Y];delete I[O]}delete n[_.id]}function N(_){for(let I in n){let O=n[I];if(O[_.id]===void 0)continue;let J=O[_.id];for(let Y in J)h(J[Y].object),delete J[Y];delete O[_.id]}}function U(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:R,dispose:V,releaseStatesOfGeometry:L,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:g,disableUnusedAttributes:E}}function Rm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x];e.update(m,n,1)}function c(l,h,f,u){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],h[x],u[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let x=0;for(let y=0;y<f;y++)x+=h[y]*u[y];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Un&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let U=N===is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Fn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==ui&&!U)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),V=x>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:V,maxSamples:L}}function Pm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hi,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,w=E*4,v=p.clippingState||null;c.value=v,v=h(x,u,w,m);for(let V=0;V!==w;++V)v[V]=e[V];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=c.value,x!==!0||g===null){let p=m+y*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,v=m;w!==y;++w,v+=4)o.copy(f[w]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Im(i){let t=new WeakMap;function e(o,a){return a===ja?o.mapping=Ls:a===Qa&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ja||a===Qa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Uc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Os=class extends To{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Es=4,Ih=[.125,.215,.35,.446,.526,.582],Zi=20,Da=new Os,Lh=new de,Ua=null,Na=0,Fa=0,Oa=!1,qi=(1+Math.sqrt(5))/2,ws=1/qi,Dh=[new q(-qi,ws,0),new q(qi,ws,0),new q(-ws,0,qi),new q(ws,0,qi),new q(0,qi,-ws),new q(0,qi,ws),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Co=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ua,Na,Fa),this._renderer.xr.enabled=Oa,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:is,format:Un,colorSpace:Di,depthBuffer:!1},s=Uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lm(r)),this._blurMaterial=Dm(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,s){let a=new nn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Lh),h.toneMapping=qn,h.autoClear=!1;let m=new bo({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new ce(new ue,m),y=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,y=!0):(m.color.copy(Lh),y=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;jr(s,E*w,p>2?w:0,w,w),h.setRenderTarget(s),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ls||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;jr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Da)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dh[(s-r-1)%Dh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ce(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Zi-1),y=r/x,g=isFinite(r)?1+Math.floor(h*y):Zi;g>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zi}`);let p=[],E=0;for(let N=0;N<Zi;++N){let U=N/y,R=Math.exp(-U*U/2);p.push(R),N===0?E+=R:N<g&&(E+=2*R)}for(let N=0;N<p.length;N++)p[N]=p[N]/E;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:w}=this;u.dTheta.value=x,u.mipInt.value=w-n;let v=this._sizeLods[s],V=3*v*(s>w-Es?s-w+Es:0),L=4*(this._cubeSize-v);jr(e,V,L,3*v,2*v),c.setRenderTarget(e),c.render(f,Da)}};function Lm(i){let t=[],e=[],n=[],s=i,r=i-Es+1+Ih.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Es?c=Ih[o-i+Es-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,y=3,g=2,p=1,E=new Float32Array(y*x*m),w=new Float32Array(g*x*m),v=new Float32Array(p*x*m);for(let L=0;L<m;L++){let N=L%3*2/3-1,U=L>2?0:-1,R=[N,U,0,N+2/3,U,0,N+2/3,U+1,0,N,U,0,N+2/3,U+1,0,N,U+1,0];E.set(R,y*x*L),w.set(u,g*x*L);let _=[L,L,L,L,L,L];v.set(_,p*x*L)}let V=new Ie;V.setAttribute("position",new Re(E,y)),V.setAttribute("uv",new Re(w,g)),V.setAttribute("faceIndex",new Re(v,p)),t.push(V),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uh(i,t,e){let n=new un(i,t,e);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Dm(i,t,e){let n=new Float32Array(Zi),s=new q(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Nh(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Fh(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function Um(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ja||c===Qa,h=c===Ls||c===Ds;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Co(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Co(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fm(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let y=u.morphAttributes[x];for(let g=0,p=y.length;g<p;g++)t.remove(y[g])}u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let x in u)t.update(u[x],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let x in m){let y=m[x];for(let g=0,p=y.length;g<p;g++)t.update(y[g],i.ARRAY_BUFFER)}}function l(f){let u=[],m=f.index,x=f.attributes.position,y=0;if(m!==null){let E=m.array;y=m.version;for(let w=0,v=E.length;w<v;w+=3){let V=E[w+0],L=E[w+1],N=E[w+2];u.push(V,L,L,N,N,V)}}else if(x!==void 0){let E=x.array;y=x.version;for(let w=0,v=E.length/3-1;w<v;w+=3){let V=w+0,L=w+1,N=w+2;u.push(V,L,L,N,N,V)}}else return;let g=new(Eu(u)?Eo:wo)(u,1);g.version=y;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Om(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,m){i.drawElements(n,m,r,u*o),e.update(m,n,1)}function l(u,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,u*o,x),e.update(m,n,x))}function h(u,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];e.update(g,n,1)}function f(u,m,x,y){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,m[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,y,0,x);let p=0;for(let E=0;E<x;E++)p+=m[E]*y[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Bm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let R=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],w=0;m===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let v=a.attributes.position.count*w,V=1;v>t.maxTextureSize&&(V=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let L=new Float32Array(v*V*4*f),N=new yo(L,v,V,f);N.type=ui,N.needsUpdate=!0;let U=w*4;for(let _=0;_<f;_++){let I=g[_],O=p[_],J=E[_],Y=v*V*4*_;for(let ct=0;ct<I.count;ct++){let st=ct*U;m===!0&&(s.fromBufferAttribute(I,ct),L[Y+st+0]=s.x,L[Y+st+1]=s.y,L[Y+st+2]=s.z,L[Y+st+3]=0),x===!0&&(s.fromBufferAttribute(O,ct),L[Y+st+4]=s.x,L[Y+st+5]=s.y,L[Y+st+6]=s.z,L[Y+st+7]=0),y===!0&&(s.fromBufferAttribute(J,ct),L[Y+st+8]=s.x,L[Y+st+9]=s.y,L[Y+st+10]=s.z,L[Y+st+11]=J.itemSize===4?s.w:1)}}u={count:f,texture:N,size:new Vt(v,V)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function km(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Po=class extends yn{constructor(t,e,n,s,r,o,a,c,l,h=As){if(h!==As&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=Ki),n===void 0&&h===Ns&&(n=Us),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Nn,this.minFilter=c!==void 0?c:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Cu=new yn,Oh=new Po(1,1),Pu=new yo,Iu=new Lc,Lu=new Ao,Bh=[],zh=[],kh=new Float32Array(16),Vh=new Float32Array(9),Hh=new Float32Array(4);function ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zo(i,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),Fe(e,n)}}function qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),Fe(e,n)}}function Ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),Fe(e,n)}}function Zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Oh.compareFunction=bu,r=Oh):r=Cu,e.setTexture2D(t||r,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Iu,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lu,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pu,s)}function og(i){switch(i){case 5126:return Vm;case 35664:return Hm;case 35665:return Gm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return $m;case 35669:case 35673:return Km;case 5125:return jm;case 36294:return Qm;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function ag(i,t){i.uniform1fv(this.addr,t)}function cg(i,t){let e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function lg(i,t){let e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function hg(i,t){let e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function ug(i,t){let e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dg(i,t){let e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fg(i,t){let e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pg(i,t){i.uniform1iv(this.addr,t)}function mg(i,t){i.uniform2iv(this.addr,t)}function gg(i,t){i.uniform3iv(this.addr,t)}function xg(i,t){i.uniform4iv(this.addr,t)}function _g(i,t){i.uniform1uiv(this.addr,t)}function vg(i,t){i.uniform2uiv(this.addr,t)}function yg(i,t){i.uniform3uiv(this.addr,t)}function Mg(i,t){i.uniform4uiv(this.addr,t)}function Sg(i,t,e){let n=this.cache,s=t.length,r=Zo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cu,r[o])}function bg(i,t,e){let n=this.cache,s=t.length,r=Zo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Iu,r[o])}function wg(i,t,e){let n=this.cache,s=t.length,r=Zo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Lu,r[o])}function Eg(i,t,e){let n=this.cache,s=t.length,r=Zo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pu,r[o])}function Tg(i){switch(i){case 5126:return ag;case 35664:return cg;case 35665:return lg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Eg}}var Nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=og(e.type)}},Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tg(e.type)}},Oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ba=/(\w+)(\])?(\[|\.)?/g;function Gh(i,t){i.seq.push(t),i.map[t.id]=t}function Ag(i,t,e){let n=i.name,s=n.length;for(Ba.lastIndex=0;;){let r=Ba.exec(n),o=Ba.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gh(e,l===void 0?new Nc(a,i,t):new Fc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Oc(a),Gh(e,f)),e=f}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ag(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rg=37297,Cg=0;function Pg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xh=new ee;function Ig(i){he._getMatrix(Xh,he.workingColorSpace,i);let t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case qo:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Pg(i.getShaderSource(t),o)}else return s}function Lg(i,t){let e=Ig(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dg(i,t){let e;switch(t){case Hd:e="Linear";break;case Gd:e="Reinhard";break;case Wd:e="Cineon";break;case Xd:e="ACESFilmic";break;case Yd:e="AgX";break;case Zd:e="Neutral";break;case qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qr=new q;function Ug(){he.getLuminanceCoefficients(Qr);let i=Qr.x.toFixed(4),t=Qr.y.toFixed(4),e=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lr(i){return i!==""}function Yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(i){return i.replace(Bg,kg)}var zg=new Map;function kg(i,t){let e=ne[t];if(e===void 0){let n=zg.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bc(e)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(i){return i.replace(Vg,Hg)}function Hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Gg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Wg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ds&&(t="ENVMAP_MODE_REFRACTION"),t}function qg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uu:t="ENVMAP_BLENDING_MULTIPLY";break;case kd:t="ENVMAP_BLENDING_MIX";break;case Vd:t="ENVMAP_BLENDING_ADD";break}return t}function Yg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Zg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Gg(e),l=Wg(e),h=Xg(e),f=qg(e),u=Yg(e),m=Ng(e),x=Fg(r),y=s.createProgram(),g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(lr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(lr).join(`
`),p.length>0&&(p+=`
`)):(g=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),p=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?ne.tonemapping_pars_fragment:"",e.toneMapping!==qn?Dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),o=Bc(o),o=Yh(o,e),o=Zh(o,e),a=Bc(a),a=Yh(a,e),a=Zh(a,e),o=Jh(o),a=Jh(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=E+g+o,v=E+p+a,V=Wh(s,s.VERTEX_SHADER,w),L=Wh(s,s.FRAGMENT_SHADER,v);s.attachShader(y,V),s.attachShader(y,L),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y).trim(),J=s.getShaderInfoLog(V).trim(),Y=s.getShaderInfoLog(L).trim(),ct=!0,st=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ct=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,V,L);else{let mt=qh(s,V,"vertex"),K=qh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+mt+`
`+K)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(J===""||Y==="")&&(st=!1);st&&(I.diagnostics={runnable:ct,programLog:O,vertexShader:{log:J,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(V),s.deleteShader(L),U=new Ps(s,y),R=Og(s,y)}let U;this.getUniforms=function(){return U===void 0&&N(this),U};let R;this.getAttributes=function(){return R===void 0&&N(this),R};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,Rg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=V,this.fragmentShader=L,this}var Jg=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kc(t),e.set(t,n)),n}},kc=class{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}};function $g(i,t,e,n,s,r,o){let a=new So,c=new zc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(R){return l.add(R),R===0?"uv":`uv${R}`}function g(R,_,I,O,J){let Y=O.fog,ct=J.geometry,st=R.isMeshStandardMaterial?O.environment:null,mt=(R.isMeshStandardMaterial?e:t).get(R.envMap||st),K=mt&&mt.mapping===Xo?mt.image.height:null,St=x[R.type];R.precision!==null&&(m=s.getMaxPrecision(R.precision),m!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",m,"instead."));let Lt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,W=Lt!==void 0?Lt.length:0,_t=0;ct.morphAttributes.position!==void 0&&(_t=1),ct.morphAttributes.normal!==void 0&&(_t=2),ct.morphAttributes.color!==void 0&&(_t=3);let T,S,M,A;if(St){let ie=sn[St];T=ie.vertexShader,S=ie.fragmentShader}else T=R.vertexShader,S=R.fragmentShader,c.update(R),M=c.getVertexShaderID(R),A=c.getFragmentShaderID(R);let D=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),ot=J.isInstancedMesh===!0,et=J.isBatchedMesh===!0,it=!!R.map,gt=!!R.matcap,Pt=!!mt,B=!!R.aoMap,Zt=!!R.lightMap,$=!!R.bumpMap,X=!!R.normalMap,nt=!!R.displacementMap,Tt=!!R.emissiveMap,pt=!!R.metalnessMap,P=!!R.roughnessMap,b=R.anisotropy>0,Z=R.clearcoat>0,lt=R.dispersion>0,rt=R.iridescence>0,tt=R.sheen>0,wt=R.transmission>0,yt=b&&!!R.anisotropyMap,It=Z&&!!R.clearcoatMap,zt=Z&&!!R.clearcoatNormalMap,at=Z&&!!R.clearcoatRoughnessMap,Rt=rt&&!!R.iridescenceMap,Nt=rt&&!!R.iridescenceThicknessMap,At=tt&&!!R.sheenColorMap,Mt=tt&&!!R.sheenRoughnessMap,Ot=!!R.specularMap,bt=!!R.specularColorMap,Ct=!!R.specularIntensityMap,G=wt&&!!R.transmissionMap,Ut=wt&&!!R.thicknessMap,Q=!!R.gradientMap,ht=!!R.alphaMap,xt=R.alphaTest>0,Et=!!R.alphaHash,Gt=!!R.extensions,le=qn;R.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(le=i.toneMapping);let Se={shaderID:St,shaderType:R.type,shaderName:R.name,vertexShader:T,fragmentShader:S,defines:R.defines,customVertexShaderID:M,customFragmentShaderID:A,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:m,batching:et,batchingColor:et&&J._colorsTexture!==null,instancing:ot,instancingColor:ot&&J.instanceColor!==null,instancingMorph:ot&&J.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Di,alphaToCoverage:!!R.alphaToCoverage,map:it,matcap:gt,envMap:Pt,envMapMode:Pt&&mt.mapping,envMapCubeUVHeight:K,aoMap:B,lightMap:Zt,bumpMap:$,normalMap:X,displacementMap:u&&nt,emissiveMap:Tt,normalMapObjectSpace:X&&R.normalMapType===Qd,normalMapTangentSpace:X&&R.normalMapType===jd,metalnessMap:pt,roughnessMap:P,anisotropy:b,anisotropyMap:yt,clearcoat:Z,clearcoatMap:It,clearcoatNormalMap:zt,clearcoatRoughnessMap:at,dispersion:lt,iridescence:rt,iridescenceMap:Rt,iridescenceThicknessMap:Nt,sheen:tt,sheenColorMap:At,sheenRoughnessMap:Mt,specularMap:Ot,specularColorMap:bt,specularIntensityMap:Ct,transmission:wt,transmissionMap:G,thicknessMap:Ut,gradientMap:Q,opaque:R.transparent===!1&&R.blending===Ri&&R.alphaToCoverage===!1,alphaMap:ht,alphaTest:xt,alphaHash:Et,combine:R.combine,mapUv:it&&y(R.map.channel),aoMapUv:B&&y(R.aoMap.channel),lightMapUv:Zt&&y(R.lightMap.channel),bumpMapUv:$&&y(R.bumpMap.channel),normalMapUv:X&&y(R.normalMap.channel),displacementMapUv:nt&&y(R.displacementMap.channel),emissiveMapUv:Tt&&y(R.emissiveMap.channel),metalnessMapUv:pt&&y(R.metalnessMap.channel),roughnessMapUv:P&&y(R.roughnessMap.channel),anisotropyMapUv:yt&&y(R.anisotropyMap.channel),clearcoatMapUv:It&&y(R.clearcoatMap.channel),clearcoatNormalMapUv:zt&&y(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&y(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&y(R.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&y(R.iridescenceThicknessMap.channel),sheenColorMapUv:At&&y(R.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&y(R.sheenRoughnessMap.channel),specularMapUv:Ot&&y(R.specularMap.channel),specularColorMapUv:bt&&y(R.specularColorMap.channel),specularIntensityMapUv:Ct&&y(R.specularIntensityMap.channel),transmissionMapUv:G&&y(R.transmissionMap.channel),thicknessMapUv:Ut&&y(R.thicknessMap.channel),alphaMapUv:ht&&y(R.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(X||b),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ct.attributes.uv&&(it||ht),fog:!!Y,useFog:R.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:H,skinning:J.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:_t,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:it&&R.map.isVideoTexture===!0&&he.getTransfer(R.map.colorSpace)===xe,decodeVideoTextureEmissive:Tt&&R.emissiveMap.isVideoTexture===!0&&he.getTransfer(R.emissiveMap.colorSpace)===xe,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===_n,flipSided:R.side===ln,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Gt&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&R.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function p(R){let _=[];if(R.shaderID?_.push(R.shaderID):(_.push(R.customVertexShaderID),_.push(R.customFragmentShaderID)),R.defines!==void 0)for(let I in R.defines)_.push(I),_.push(R.defines[I]);return R.isRawShaderMaterial===!1&&(E(_,R),w(_,R),_.push(i.outputColorSpace)),_.push(R.customProgramCacheKey),_.join()}function E(R,_){R.push(_.precision),R.push(_.outputColorSpace),R.push(_.envMapMode),R.push(_.envMapCubeUVHeight),R.push(_.mapUv),R.push(_.alphaMapUv),R.push(_.lightMapUv),R.push(_.aoMapUv),R.push(_.bumpMapUv),R.push(_.normalMapUv),R.push(_.displacementMapUv),R.push(_.emissiveMapUv),R.push(_.metalnessMapUv),R.push(_.roughnessMapUv),R.push(_.anisotropyMapUv),R.push(_.clearcoatMapUv),R.push(_.clearcoatNormalMapUv),R.push(_.clearcoatRoughnessMapUv),R.push(_.iridescenceMapUv),R.push(_.iridescenceThicknessMapUv),R.push(_.sheenColorMapUv),R.push(_.sheenRoughnessMapUv),R.push(_.specularMapUv),R.push(_.specularColorMapUv),R.push(_.specularIntensityMapUv),R.push(_.transmissionMapUv),R.push(_.thicknessMapUv),R.push(_.combine),R.push(_.fogExp2),R.push(_.sizeAttenuation),R.push(_.morphTargetsCount),R.push(_.morphAttributeCount),R.push(_.numDirLights),R.push(_.numPointLights),R.push(_.numSpotLights),R.push(_.numSpotLightMaps),R.push(_.numHemiLights),R.push(_.numRectAreaLights),R.push(_.numDirLightShadows),R.push(_.numPointLightShadows),R.push(_.numSpotLightShadows),R.push(_.numSpotLightShadowsWithMaps),R.push(_.numLightProbes),R.push(_.shadowMapType),R.push(_.toneMapping),R.push(_.numClippingPlanes),R.push(_.numClipIntersection),R.push(_.depthPacking)}function w(R,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),R.push(a.mask)}function v(R){let _=x[R.type],I;if(_){let O=sn[_];I=Yo.clone(O.uniforms)}else I=R.uniforms;return I}function V(R,_){let I;for(let O=0,J=h.length;O<J;O++){let Y=h[O];if(Y.cacheKey===_){I=Y,++I.usedTimes;break}}return I===void 0&&(I=new Zg(i,_,R,r),h.push(I)),I}function L(R){if(--R.usedTimes===0){let _=h.indexOf(R);h[_]=h[h.length-1],h.pop(),R.destroy()}}function N(R){c.remove(R)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:V,releaseProgram:L,releaseShaderCache:N,programs:h,dispose:U}}function Kg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,m,x,y,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:m,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=y,p.group=g),t++,p}function a(f,u,m,x,y,g){let p=o(f,u,m,x,y,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function c(f,u,m,x,y,g){let p=o(f,u,m,x,y,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||jg),n.length>1&&n.sort(u||Kh),s.length>1&&s.sort(u||Kh)}function h(){for(let f=t,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Qg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jh,i.set(n,[o])):s>=r.length?(o=new jh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new de};break;case"SpotLight":e={position:new q,direction:new q,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nx=0;function ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sx(i){let t=new tx,e=ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new ge,o=new ge;function a(l){let h=0,f=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let m=0,x=0,y=0,g=0,p=0,E=0,w=0,v=0,V=0,L=0,N=0;l.sort(ix);for(let R=0,_=l.length;R<_;R++){let I=l[R],O=I.color,J=I.intensity,Y=I.distance,ct=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*J,f+=O.g*J,u+=O.b*J;else if(I.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(I.sh.coefficients[st],J);N++}else if(I.isDirectionalLight){let st=t.get(I);if(st.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let mt=I.shadow,K=e.get(I);K.shadowIntensity=mt.intensity,K.shadowBias=mt.bias,K.shadowNormalBias=mt.normalBias,K.shadowRadius=mt.radius,K.shadowMapSize=mt.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=ct,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=st,m++}else if(I.isSpotLight){let st=t.get(I);st.position.setFromMatrixPosition(I.matrixWorld),st.color.copy(O).multiplyScalar(J),st.distance=Y,st.coneCos=Math.cos(I.angle),st.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),st.decay=I.decay,n.spot[y]=st;let mt=I.shadow;if(I.map&&(n.spotLightMap[V]=I.map,V++,mt.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[y]=mt.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=mt.intensity,K.shadowBias=mt.bias,K.shadowNormalBias=mt.normalBias,K.shadowRadius=mt.radius,K.shadowMapSize=mt.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=ct,v++}y++}else if(I.isRectAreaLight){let st=t.get(I);st.color.copy(O).multiplyScalar(J),st.halfWidth.set(I.width*.5,0,0),st.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=st,g++}else if(I.isPointLight){let st=t.get(I);if(st.color.copy(I.color).multiplyScalar(I.intensity),st.distance=I.distance,st.decay=I.decay,I.castShadow){let mt=I.shadow,K=e.get(I);K.shadowIntensity=mt.intensity,K.shadowBias=mt.bias,K.shadowNormalBias=mt.normalBias,K.shadowRadius=mt.radius,K.shadowMapSize=mt.mapSize,K.shadowCameraNear=mt.camera.near,K.shadowCameraFar=mt.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=ct,n.pointShadowMatrix[x]=I.shadow.matrix,w++}n.point[x]=st,x++}else if(I.isHemisphereLight){let st=t.get(I);st.skyColor.copy(I.color).multiplyScalar(J),st.groundColor.copy(I.groundColor).multiplyScalar(J),n.hemi[p]=st,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.directionalLength!==m||U.pointLength!==x||U.spotLength!==y||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==E||U.numPointShadows!==w||U.numSpotShadows!==v||U.numSpotMaps!==V||U.numLightProbes!==N)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+V-L,n.spotLightMap.length=V,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=N,U.directionalLength=m,U.pointLength=x,U.spotLength=y,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=E,U.numPointShadows=w,U.numSpotShadows=v,U.numSpotMaps=V,U.numLightProbes=N,n.version=nx++)}function c(l,h){let f=0,u=0,m=0,x=0,y=0,g=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let w=l[p];if(w.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(w.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),u++}else if(w.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function Qh(i){let t=new sx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function rx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qh(i),t.set(s,[a])):r>=o.length?(a=new Qh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vc=class extends ji{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hc=class extends ji{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ox=`void main() {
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
}`;function cx(i,t,e){let n=new Ro,s=new Vt,r=new Vt,o=new ve,a=new Vc({depthPacking:Kd}),c=new Hc,l={},h=e.maxTextureSize,f={[Zn]:ln,[ln]:Zn,[_n]:_n},u=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:ox,fragmentShader:ax}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ie;x.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ce(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hu;let p=this.type;this.render=function(L,N,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let R=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ai),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let J=p!==li&&this.type===li,Y=p===li&&this.type!==li;for(let ct=0,st=L.length;ct<st;ct++){let mt=L[ct],K=mt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let St=K.getFrameExtents();if(s.multiply(St),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/St.x),s.x=r.x*St.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/St.y),s.y=r.y*St.y,K.mapSize.y=r.y)),K.map===null||J===!0||Y===!0){let W=this.type!==li?{minFilter:Nn,magFilter:Nn}:{};K.map!==null&&K.map.dispose(),K.map=new un(s.x,s.y,W),K.map.texture.name=mt.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let Lt=K.getViewportCount();for(let W=0;W<Lt;W++){let _t=K.getViewport(W);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),O.viewport(o),K.updateMatrices(mt,W),n=K.getFrustum(),v(N,U,K.camera,mt,this.type)}K.isPointLightShadow!==!0&&this.type===li&&E(K,U),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(R,_,I)};function E(L,N){let U=t.update(y);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new un(s.x,s.y)),u.uniforms.shadow_pass.value=L.map.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(N,null,U,u,y,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(N,null,U,m,y,null)}function w(L,N,U,R){let _=null,I=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(I!==void 0)_=I;else if(_=U.isPointLight===!0?c:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let O=_.uuid,J=N.uuid,Y=l[O];Y===void 0&&(Y={},l[O]=Y);let ct=Y[J];ct===void 0&&(ct=_.clone(),Y[J]=ct,N.addEventListener("dispose",V)),_=ct}if(_.visible=N.visible,_.wireframe=N.wireframe,R===li?_.side=N.shadowSide!==null?N.shadowSide:N.side:_.side=N.shadowSide!==null?N.shadowSide:f[N.side],_.alphaMap=N.alphaMap,_.alphaTest=N.alphaTest,_.map=N.map,_.clipShadows=N.clipShadows,_.clippingPlanes=N.clippingPlanes,_.clipIntersection=N.clipIntersection,_.displacementMap=N.displacementMap,_.displacementScale=N.displacementScale,_.displacementBias=N.displacementBias,_.wireframeLinewidth=N.wireframeLinewidth,_.linewidth=N.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=i.properties.get(_);O.light=U}return _}function v(L,N,U,R,_){if(L.visible===!1)return;if(L.layers.test(N.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===li)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);let J=t.update(L),Y=L.material;if(Array.isArray(Y)){let ct=J.groups;for(let st=0,mt=ct.length;st<mt;st++){let K=ct[st],St=Y[K.materialIndex];if(St&&St.visible){let Lt=w(L,St,R,_);L.onBeforeShadow(i,L,N,U,J,Lt,K),i.renderBufferDirect(U,null,J,Lt,L,K),L.onAfterShadow(i,L,N,U,J,Lt,K)}}}else if(Y.visible){let ct=w(L,Y,R,_);L.onBeforeShadow(i,L,N,U,J,ct,null),i.renderBufferDirect(U,null,J,ct,L,null),L.onAfterShadow(i,L,N,U,J,ct,null)}}let O=L.children;for(let J=0,Y=O.length;J<Y;J++)v(O[J],N,U,R,_)}function V(L){L.target.removeEventListener("dispose",V);for(let U in l){let R=l[U],_=L.target.uuid;_ in R&&(R[_].dispose(),delete R[_])}}}var lx={[Xa]:qa,[Ya]:$a,[Za]:Ka,[Is]:Ja,[qa]:Xa,[$a]:Ya,[Ka]:Za,[Ja]:Is};function hx(i,t){function e(){let G=!1,Ut=new ve,Q=null,ht=new ve(0,0,0,0);return{setMask:function(xt){Q!==xt&&!G&&(i.colorMask(xt,xt,xt,xt),Q=xt)},setLocked:function(xt){G=xt},setClear:function(xt,Et,Gt,le,Se){Se===!0&&(xt*=le,Et*=le,Gt*=le),Ut.set(xt,Et,Gt,le),ht.equals(Ut)===!1&&(i.clearColor(xt,Et,Gt,le),ht.copy(Ut))},reset:function(){G=!1,Q=null,ht.set(-1,0,0,0)}}}function n(){let G=!1,Ut=!1,Q=null,ht=null,xt=null;return{setReversed:function(Et){if(Ut!==Et){let Gt=t.get("EXT_clip_control");Ut?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let le=xt;xt=null,this.setClear(le)}Ut=Et},getReversed:function(){return Ut},setTest:function(Et){Et?D(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(Et){Q!==Et&&!G&&(i.depthMask(Et),Q=Et)},setFunc:function(Et){if(Ut&&(Et=lx[Et]),ht!==Et){switch(Et){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Et}},setLocked:function(Et){G=Et},setClear:function(Et){xt!==Et&&(Ut&&(Et=1-Et),i.clearDepth(Et),xt=Et)},reset:function(){G=!1,Q=null,ht=null,xt=null,Ut=!1}}}function s(){let G=!1,Ut=null,Q=null,ht=null,xt=null,Et=null,Gt=null,le=null,Se=null;return{setTest:function(ie){G||(ie?D(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(ie){Ut!==ie&&!G&&(i.stencilMask(ie),Ut=ie)},setFunc:function(ie,Ve,He){(Q!==ie||ht!==Ve||xt!==He)&&(i.stencilFunc(ie,Ve,He),Q=ie,ht=Ve,xt=He)},setOp:function(ie,Ve,He){(Et!==ie||Gt!==Ve||le!==He)&&(i.stencilOp(ie,Ve,He),Et=ie,Gt=Ve,le=He)},setLocked:function(ie){G=ie},setClear:function(ie){Se!==ie&&(i.clearStencil(ie),Se=ie)},reset:function(){G=!1,Ut=null,Q=null,ht=null,xt=null,Et=null,Gt=null,le=null,Se=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,m=[],x=null,y=!1,g=null,p=null,E=null,w=null,v=null,V=null,L=null,N=new de(0,0,0),U=0,R=!1,_=null,I=null,O=null,J=null,Y=null,ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,mt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(K)[1]),st=mt>=1):K.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),st=mt>=2);let St=null,Lt={},W=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),T=new ve().fromArray(W),S=new ve().fromArray(_t);function M(G,Ut,Q,ht){let xt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(G,Et),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Q;Gt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Ut+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Et}let A={};A[i.TEXTURE_2D]=M(i.TEXTURE_2D,i.TEXTURE_2D,1),A[i.TEXTURE_CUBE_MAP]=M(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[i.TEXTURE_2D_ARRAY]=M(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),A[i.TEXTURE_3D]=M(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(Is),$(!1),X(nh),D(i.CULL_FACE),B(Ai);function D(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function H(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ot(G,Ut){return f[G]!==Ut?(i.bindFramebuffer(G,Ut),f[G]=Ut,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ut),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}function et(G,Ut){let Q=m,ht=!1;if(G){Q=u.get(Ut),Q===void 0&&(Q=[],u.set(Ut,Q));let xt=G.textures;if(Q.length!==xt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Gt=xt.length;Et<Gt;Et++)Q[Et]=i.COLOR_ATTACHMENT0+Et;Q.length=xt.length,ht=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ht=!0);ht&&i.drawBuffers(Q)}function it(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let gt={[Yi]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};gt[Ad]=i.MIN,gt[pl]=i.MAX;let Pt={[Rd]:i.ZERO,[Wo]:i.ONE,[Cd]:i.SRC_COLOR,[Ga]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[Wa]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Od]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function B(G,Ut,Q,ht,xt,Et,Gt,le,Se,ie){if(G===Ai){y===!0&&(H(i.BLEND),y=!1);return}if(y===!1&&(D(i.BLEND),y=!0),G!==fl){if(G!==g||ie!==R){if((p!==Yi||v!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,v=Yi),ie)switch(G){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}E=null,w=null,V=null,L=null,N.set(0,0,0),U=0,g=G,R=ie}return}xt=xt||Ut,Et=Et||Q,Gt=Gt||ht,(Ut!==p||xt!==v)&&(i.blendEquationSeparate(gt[Ut],gt[xt]),p=Ut,v=xt),(Q!==E||ht!==w||Et!==V||Gt!==L)&&(i.blendFuncSeparate(Pt[Q],Pt[ht],Pt[Et],Pt[Gt]),E=Q,w=ht,V=Et,L=Gt),(le.equals(N)===!1||Se!==U)&&(i.blendColor(le.r,le.g,le.b,Se),N.copy(le),U=Se),g=G,R=!1}function Zt(G,Ut){G.side===_n?H(i.CULL_FACE):D(i.CULL_FACE);let Q=G.side===ln;Ut&&(Q=!Q),$(Q),G.blending===Ri&&G.transparent===!1?B(Ai):B(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ht=G.stencilWrite;a.setTest(ht),ht&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Tt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(G){_!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),_=G)}function X(G){G!==Sd?(D(i.CULL_FACE),G!==I&&(G===nh?i.cullFace(i.BACK):G===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),I=G}function nt(G){G!==O&&(st&&i.lineWidth(G),O=G)}function Tt(G,Ut,Q){G?(D(i.POLYGON_OFFSET_FILL),(J!==Ut||Y!==Q)&&(i.polygonOffset(Ut,Q),J=Ut,Y=Q)):H(i.POLYGON_OFFSET_FILL)}function pt(G){G?D(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function P(G){G===void 0&&(G=i.TEXTURE0+ct-1),St!==G&&(i.activeTexture(G),St=G)}function b(G,Ut,Q){Q===void 0&&(St===null?Q=i.TEXTURE0+ct-1:Q=St);let ht=Lt[Q];ht===void 0&&(ht={type:void 0,texture:void 0},Lt[Q]=ht),(ht.type!==G||ht.texture!==Ut)&&(St!==Q&&(i.activeTexture(Q),St=Q),i.bindTexture(G,Ut||A[G]),ht.type=G,ht.texture=Ut)}function Z(){let G=Lt[St];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(G){T.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),T.copy(G))}function Mt(G){S.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),S.copy(G))}function Ot(G,Ut){let Q=l.get(Ut);Q===void 0&&(Q=new WeakMap,l.set(Ut,Q));let ht=Q.get(G);ht===void 0&&(ht=i.getUniformBlockIndex(Ut,G.name),Q.set(G,ht))}function bt(G,Ut){let ht=l.get(Ut).get(G);c.get(Ut)!==ht&&(i.uniformBlockBinding(Ut,ht,G.__bindingPointIndex),c.set(Ut,ht))}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},St=null,Lt={},f={},u=new WeakMap,m=[],x=null,y=!1,g=null,p=null,E=null,w=null,v=null,V=null,L=null,N=new de(0,0,0),U=0,R=!1,_=null,I=null,O=null,J=null,Y=null,T.set(0,0,i.canvas.width,i.canvas.height),S.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:H,bindFramebuffer:ot,drawBuffers:et,useProgram:it,setBlending:B,setMaterial:Zt,setFlipSided:$,setCullFace:X,setLineWidth:nt,setPolygonOffset:Tt,setScissorTest:pt,activeTexture:P,bindTexture:b,unbindTexture:Z,compressedTexImage2D:lt,compressedTexImage3D:rt,texImage2D:Rt,texImage3D:Nt,updateUBOMapping:Ot,uniformBlockBinding:bt,texStorage2D:zt,texStorage3D:at,texSubImage2D:tt,texSubImage3D:wt,compressedTexSubImage2D:yt,compressedTexSubImage3D:It,scissor:At,viewport:Mt,reset:Ct}}function tu(i,t,e,n){let s=ux(n);switch(e){case gu:return i*t;case _u:return i*t;case vu:return i*t*2;case yu:return i*t/s.components*s.byteLength;case _l:return i*t/s.components*s.byteLength;case Mu:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case xu:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mo:case bc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Su:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(i){switch(i){case Fn:case fu:return{byteLength:1,components:1};case mr:case pu:case is:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case Ki:case ml:case ui:return{byteLength:4,components:1};case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,h=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,b){return m?new OffscreenCanvas(P,b):_o("canvas")}function y(P,b,Z){let lt=1,rt=pt(P);if((rt.width>Z||rt.height>Z)&&(lt=Z/Math.max(rt.width,rt.height)),lt<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let tt=Math.floor(lt*rt.width),wt=Math.floor(lt*rt.height);f===void 0&&(f=x(tt,wt));let yt=b?x(tt,wt):f;return yt.width=tt,yt.height=wt,yt.getContext("2d").drawImage(P,0,0,tt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+wt+")."),yt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,b,Z,lt,rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let tt=b;if(b===i.RED&&(Z===i.FLOAT&&(tt=i.R32F),Z===i.HALF_FLOAT&&(tt=i.R16F),Z===i.UNSIGNED_BYTE&&(tt=i.R8)),b===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(tt=i.R8UI),Z===i.UNSIGNED_SHORT&&(tt=i.R16UI),Z===i.UNSIGNED_INT&&(tt=i.R32UI),Z===i.BYTE&&(tt=i.R8I),Z===i.SHORT&&(tt=i.R16I),Z===i.INT&&(tt=i.R32I)),b===i.RG&&(Z===i.FLOAT&&(tt=i.RG32F),Z===i.HALF_FLOAT&&(tt=i.RG16F),Z===i.UNSIGNED_BYTE&&(tt=i.RG8)),b===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(tt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(tt=i.RG16UI),Z===i.UNSIGNED_INT&&(tt=i.RG32UI),Z===i.BYTE&&(tt=i.RG8I),Z===i.SHORT&&(tt=i.RG16I),Z===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),Z===i.UNSIGNED_INT&&(tt=i.RGB32UI),Z===i.BYTE&&(tt=i.RGB8I),Z===i.SHORT&&(tt=i.RGB16I),Z===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(tt=i.RGBA32UI),Z===i.BYTE&&(tt=i.RGBA8I),Z===i.SHORT&&(tt=i.RGBA16I),Z===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),b===i.RGBA){let wt=rt?qo:he.getTransfer(lt);Z===i.FLOAT&&(tt=i.RGBA32F),Z===i.HALF_FLOAT&&(tt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(tt=wt===xe?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(P,b){let Z;return P?b===null||b===Ki||b===Us?Z=i.DEPTH24_STENCIL8:b===ui?Z=i.DEPTH32F_STENCIL8:b===mr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ki||b===Us?Z=i.DEPTH_COMPONENT24:b===ui?Z=i.DEPTH_COMPONENT32F:b===mr&&(Z=i.DEPTH_COMPONENT16),Z}function V(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nn&&P.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function L(P){let b=P.target;b.removeEventListener("dispose",L),U(b),b.isVideoTexture&&h.delete(b)}function N(P){let b=P.target;b.removeEventListener("dispose",N),_(b)}function U(P){let b=n.get(P);if(b.__webglInit===void 0)return;let Z=P.source,lt=u.get(Z);if(lt){let rt=lt[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&R(P),Object.keys(lt).length===0&&u.delete(Z)}n.remove(P)}function R(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let Z=P.source,lt=u.get(Z);delete lt[b.__cacheKey],o.memory.textures--}function _(P){let b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(b.__webglFramebuffer[lt]))for(let rt=0;rt<b.__webglFramebuffer[lt].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[lt][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[lt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[lt])}else{if(Array.isArray(b.__webglFramebuffer))for(let lt=0;lt<b.__webglFramebuffer.length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[lt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let lt=0;lt<b.__webglColorRenderbuffer.length;lt++)b.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[lt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Z=P.textures;for(let lt=0,rt=Z.length;lt<rt;lt++){let tt=n.get(Z[lt]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(Z[lt])}n.remove(P)}let I=0;function O(){I=0}function J(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function Y(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function ct(P,b){let Z=n.get(P);if(P.isVideoTexture&&nt(P),P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){let lt=P.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{S(Z,P,b);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+b)}function st(P,b){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){S(Z,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+b)}function mt(P,b){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){S(Z,P,b);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+b)}function K(P,b){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){M(Z,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+b)}let St={[tc]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},Lt={[Nn]:i.NEAREST,[Jd]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},W={[tf]:i.NEVER,[af]:i.ALWAYS,[ef]:i.LESS,[bu]:i.LEQUAL,[nf]:i.EQUAL,[of]:i.GEQUAL,[sf]:i.GREATER,[rf]:i.NOTEQUAL};function _t(P,b){if(b.type===ui&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===vn||b.magFilter===ua||b.magFilter===Dr||b.magFilter===$i||b.minFilter===vn||b.minFilter===ua||b.minFilter===Dr||b.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,St[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,St[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,St[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Lt[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Lt[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,W[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Nn||b.minFilter!==Dr&&b.minFilter!==$i||b.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function T(P,b){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",L));let lt=b.source,rt=u.get(lt);rt===void 0&&(rt={},u.set(lt,rt));let tt=Y(b);if(tt!==P.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),rt[tt].usedTimes++;let wt=rt[P.__cacheKey];wt!==void 0&&(rt[P.__cacheKey].usedTimes--,wt.usedTimes===0&&R(b)),P.__cacheKey=tt,P.__webglTexture=rt[tt].texture}return Z}function S(P,b,Z){let lt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=i.TEXTURE_3D);let rt=T(P,b),tt=b.source;e.bindTexture(lt,P.__webglTexture,i.TEXTURE0+Z);let wt=n.get(tt);if(tt.version!==wt.__version||rt===!0){e.activeTexture(i.TEXTURE0+Z);let yt=he.getPrimaries(he.workingColorSpace),It=b.colorSpace===Xn?null:he.getPrimaries(b.colorSpace),zt=b.colorSpace===Xn||yt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let at=y(b.image,!1,s.maxTextureSize);at=Tt(b,at);let Rt=r.convert(b.format,b.colorSpace),Nt=r.convert(b.type),At=w(b.internalFormat,Rt,Nt,b.colorSpace,b.isVideoTexture);_t(lt,b);let Mt,Ot=b.mipmaps,bt=b.isVideoTexture!==!0,Ct=wt.__version===void 0||rt===!0,G=tt.dataReady,Ut=V(b,at);if(b.isDepthTexture)At=v(b.format===Ns,b.type),Ct&&(bt?e.texStorage2D(i.TEXTURE_2D,1,At,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,At,at.width,at.height,0,Rt,Nt,null));else if(b.isDataTexture)if(Ot.length>0){bt&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ut,At,Ot[0].width,Ot[0].height);for(let Q=0,ht=Ot.length;Q<ht;Q++)Mt=Ot[Q],bt?G&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Mt.width,Mt.height,Rt,Nt,Mt.data):e.texImage2D(i.TEXTURE_2D,Q,At,Mt.width,Mt.height,0,Rt,Nt,Mt.data);b.generateMipmaps=!1}else bt?(Ct&&e.texStorage2D(i.TEXTURE_2D,Ut,At,at.width,at.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Rt,Nt,at.data)):e.texImage2D(i.TEXTURE_2D,0,At,at.width,at.height,0,Rt,Nt,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){bt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,At,Ot[0].width,Ot[0].height,at.depth);for(let Q=0,ht=Ot.length;Q<ht;Q++)if(Mt=Ot[Q],b.format!==Un)if(Rt!==null)if(bt){if(G)if(b.layerUpdates.size>0){let xt=tu(Mt.width,Mt.height,b.format,b.type);for(let Et of b.layerUpdates){let Gt=Mt.data.subarray(Et*xt/Mt.data.BYTES_PER_ELEMENT,(Et+1)*xt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Et,Mt.width,Mt.height,1,Rt,Gt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Mt.width,Mt.height,at.depth,Rt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,At,Mt.width,Mt.height,at.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Mt.width,Mt.height,at.depth,Rt,Nt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,At,Mt.width,Mt.height,at.depth,0,Rt,Nt,Mt.data)}else{bt&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ut,At,Ot[0].width,Ot[0].height);for(let Q=0,ht=Ot.length;Q<ht;Q++)Mt=Ot[Q],b.format!==Un?Rt!==null?bt?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Mt.width,Mt.height,Rt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,At,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?G&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Mt.width,Mt.height,Rt,Nt,Mt.data):e.texImage2D(i.TEXTURE_2D,Q,At,Mt.width,Mt.height,0,Rt,Nt,Mt.data)}else if(b.isDataArrayTexture)if(bt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,At,at.width,at.height,at.depth),G)if(b.layerUpdates.size>0){let Q=tu(at.width,at.height,b.format,b.type);for(let ht of b.layerUpdates){let xt=at.data.subarray(ht*Q/at.data.BYTES_PER_ELEMENT,(ht+1)*Q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,at.width,at.height,1,Rt,Nt,xt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Rt,Nt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,at.width,at.height,at.depth,0,Rt,Nt,at.data);else if(b.isData3DTexture)bt?(Ct&&e.texStorage3D(i.TEXTURE_3D,Ut,At,at.width,at.height,at.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Rt,Nt,at.data)):e.texImage3D(i.TEXTURE_3D,0,At,at.width,at.height,at.depth,0,Rt,Nt,at.data);else if(b.isFramebufferTexture){if(Ct)if(bt)e.texStorage2D(i.TEXTURE_2D,Ut,At,at.width,at.height);else{let Q=at.width,ht=at.height;for(let xt=0;xt<Ut;xt++)e.texImage2D(i.TEXTURE_2D,xt,At,Q,ht,0,Rt,Nt,null),Q>>=1,ht>>=1}}else if(Ot.length>0){if(bt&&Ct){let Q=pt(Ot[0]);e.texStorage2D(i.TEXTURE_2D,Ut,At,Q.width,Q.height)}for(let Q=0,ht=Ot.length;Q<ht;Q++)Mt=Ot[Q],bt?G&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Rt,Nt,Mt):e.texImage2D(i.TEXTURE_2D,Q,At,Rt,Nt,Mt);b.generateMipmaps=!1}else if(bt){if(Ct){let Q=pt(at);e.texStorage2D(i.TEXTURE_2D,Ut,At,Q.width,Q.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Nt,at)}else e.texImage2D(i.TEXTURE_2D,0,At,Rt,Nt,at);g(b)&&p(lt),wt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function M(P,b,Z){if(b.image.length!==6)return;let lt=T(P,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let tt=n.get(rt);if(rt.version!==tt.__version||lt===!0){e.activeTexture(i.TEXTURE0+Z);let wt=he.getPrimaries(he.workingColorSpace),yt=b.colorSpace===Xn?null:he.getPrimaries(b.colorSpace),It=b.colorSpace===Xn||wt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let zt=b.isCompressedTexture||b.image[0].isCompressedTexture,at=b.image[0]&&b.image[0].isDataTexture,Rt=[];for(let ht=0;ht<6;ht++)!zt&&!at?Rt[ht]=y(b.image[ht],!0,s.maxCubemapSize):Rt[ht]=at?b.image[ht].image:b.image[ht],Rt[ht]=Tt(b,Rt[ht]);let Nt=Rt[0],At=r.convert(b.format,b.colorSpace),Mt=r.convert(b.type),Ot=w(b.internalFormat,At,Mt,b.colorSpace),bt=b.isVideoTexture!==!0,Ct=tt.__version===void 0||lt===!0,G=rt.dataReady,Ut=V(b,Nt);_t(i.TEXTURE_CUBE_MAP,b);let Q;if(zt){bt&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Ot,Nt.width,Nt.height);for(let ht=0;ht<6;ht++){Q=Rt[ht].mipmaps;for(let xt=0;xt<Q.length;xt++){let Et=Q[xt];b.format!==Un?At!==null?bt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt,0,0,Et.width,Et.height,At,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt,Ot,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt,0,0,Et.width,Et.height,At,Mt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt,Ot,Et.width,Et.height,0,At,Mt,Et.data)}}}else{if(Q=b.mipmaps,bt&&Ct){Q.length>0&&Ut++;let ht=pt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Ot,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(at){bt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Rt[ht].width,Rt[ht].height,At,Mt,Rt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ot,Rt[ht].width,Rt[ht].height,0,At,Mt,Rt[ht].data);for(let xt=0;xt<Q.length;xt++){let Gt=Q[xt].image[ht].image;bt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt+1,0,0,Gt.width,Gt.height,At,Mt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt+1,Ot,Gt.width,Gt.height,0,At,Mt,Gt.data)}}else{bt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,At,Mt,Rt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ot,At,Mt,Rt[ht]);for(let xt=0;xt<Q.length;xt++){let Et=Q[xt];bt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt+1,0,0,At,Mt,Et.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt+1,Ot,At,Mt,Et.image[ht])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),tt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function A(P,b,Z,lt,rt,tt){let wt=r.convert(Z.format,Z.colorSpace),yt=r.convert(Z.type),It=w(Z.internalFormat,wt,yt,Z.colorSpace),zt=n.get(b),at=n.get(Z);if(at.__renderTarget=b,!zt.__hasExternalTextures){let Rt=Math.max(1,b.width>>tt),Nt=Math.max(1,b.height>>tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,It,Rt,Nt,b.depth,0,wt,yt,null):e.texImage2D(rt,tt,It,Rt,Nt,0,wt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),X(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,rt,at.__webglTexture,0,$(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,rt,at.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function D(P,b,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let lt=b.depthTexture,rt=lt&&lt.isDepthTexture?lt.type:null,tt=v(b.stencilBuffer,rt),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=$(b);X(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,tt,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,tt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,P)}else{let lt=b.textures;for(let rt=0;rt<lt.length;rt++){let tt=lt[rt],wt=r.convert(tt.format,tt.colorSpace),yt=r.convert(tt.type),It=w(tt.internalFormat,wt,yt,tt.colorSpace),zt=$(b);Z&&X(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,It,b.width,b.height):X(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,It,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,It,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function H(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=n.get(b.depthTexture);lt.__renderTarget=b,(!lt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ct(b.depthTexture,0);let rt=lt.__webglTexture,tt=$(b);if(b.depthTexture.format===As)X(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(b.depthTexture.format===Ns)X(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ot(P){let b=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let lt=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),lt){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,lt.removeEventListener("dispose",rt)};lt.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=lt}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");H(b.__webglFramebuffer,P)}else if(Z){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]===void 0)b.__webglDepthbuffer[lt]=i.createRenderbuffer(),D(b.__webglDepthbuffer[lt],P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),D(b.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(P,b,Z){let lt=n.get(P);b!==void 0&&A(lt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ot(P)}function it(P){let b=P.texture,Z=n.get(P),lt=n.get(b);P.addEventListener("dispose",N);let rt=P.textures,tt=P.isWebGLCubeRenderTarget===!0,wt=rt.length>1;if(wt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=b.version,o.memory.textures++),tt){Z.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer[yt]=[];for(let It=0;It<b.mipmaps.length;It++)Z.__webglFramebuffer[yt][It]=i.createFramebuffer()}else Z.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)Z.__webglFramebuffer[yt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(wt)for(let yt=0,It=rt.length;yt<It;yt++){let zt=n.get(rt[yt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&X(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let yt=0;yt<rt.length;yt++){let It=rt[yt];Z.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[yt]);let zt=r.convert(It.format,It.colorSpace),at=r.convert(It.type),Rt=w(It.internalFormat,zt,at,It.colorSpace,P.isXRRenderTarget===!0),Nt=$(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Rt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),D(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),_t(i.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)A(Z.__webglFramebuffer[yt][It],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,It);else A(Z.__webglFramebuffer[yt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let yt=0,It=rt.length;yt<It;yt++){let zt=rt[yt],at=n.get(zt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),_t(i.TEXTURE_2D,zt),A(Z.__webglFramebuffer,P,zt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),g(zt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),_t(yt,b),b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)A(Z.__webglFramebuffer[It],P,b,i.COLOR_ATTACHMENT0,yt,It);else A(Z.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,yt,0);g(b)&&p(yt),e.unbindTexture()}P.depthBuffer&&ot(P)}function gt(P){let b=P.textures;for(let Z=0,lt=b.length;Z<lt;Z++){let rt=b[Z];if(g(rt)){let tt=E(P),wt=n.get(rt).__webglTexture;e.bindTexture(tt,wt),p(tt),e.unbindTexture()}}}let Pt=[],B=[];function Zt(P){if(P.samples>0){if(X(P)===!1){let b=P.textures,Z=P.width,lt=P.height,rt=i.COLOR_BUFFER_BIT,tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(P),yt=b.length>1;if(yt)for(let It=0;It<b.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let It=0;It<b.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[It]);let zt=n.get(b[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,Z,lt,0,0,Z,lt,rt,i.NEAREST),c===!0&&(Pt.length=0,B.length=0,Pt.push(i.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Pt.push(tt),B.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let It=0;It<b.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,wt.__webglColorRenderbuffer[It]);let zt=n.get(b[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function $(P){return Math.min(s.maxSamples,P.samples)}function X(P){let b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function nt(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Tt(P,b){let Z=P.colorSpace,lt=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==Di&&Z!==Xn&&(he.getTransfer(Z)===xe?(lt!==Un||rt!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),b}function pt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=O,this.setTexture2D=ct,this.setTexture2DArray=st,this.setTexture3D=mt,this.setTextureCube=K,this.rebindTextures=et,this.setupRenderTarget=it,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=A,this.useMultisampledRTT=X}function fx(i,t){function e(n,s=Xn){let r,o=he.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.BYTE;if(n===pu)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===is)return i.HALF_FLOAT;if(n===gu)return i.ALPHA;if(n===xu)return i.RGB;if(n===Un)return i.RGBA;if(n===_u)return i.LUMINANCE;if(n===vu)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===Mu)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===ac)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===bc||n===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mo)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===Ec||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gc=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},se=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&u>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(px)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,x=null,y=new Wc,g=e.getContextAttributes(),p=null,E=null,w=[],v=[],V=new Vt,L=null,N=new nn;N.viewport=new ve;let U=new nn;U.viewport=new ve;let R=[N,U],_=new Gc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(S){let M=w[S];return M===void 0&&(M=new ur,w[S]=M),M.getTargetRaySpace()},this.getControllerGrip=function(S){let M=w[S];return M===void 0&&(M=new ur,w[S]=M),M.getGripSpace()},this.getHand=function(S){let M=w[S];return M===void 0&&(M=new ur,w[S]=M),M.getHandSpace()};function J(S){let M=v.indexOf(S.inputSource);if(M===-1)return;let A=w[M];A!==void 0&&(A.update(S.inputSource,S.frame,l||o),A.dispatchEvent({type:S.type,data:S.inputSource}))}function Y(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ct);for(let S=0;S<w.length;S++){let M=v[S];M!==null&&(v[S]=null,w[S].disconnect(M))}I=null,O=null,y.reset(),t.setRenderTarget(p),m=null,u=null,f=null,s=null,E=null,T.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(V.width,V.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(S){r=S,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(S){a=S,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(S){l=S},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(S){if(s=S,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ct),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(V),s.renderState.layers===void 0){let M={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,M),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new un(m.framebufferWidth,m.framebufferHeight,{format:Un,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let M=null,A=null,D=null;g.depth&&(D=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,M=g.stencil?Ns:As,A=g.stencil?Us:Ki);let H={colorFormat:e.RGBA8,depthFormat:D,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(H),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new un(u.textureWidth,u.textureHeight,{format:Un,type:Fn,depthTexture:new Po(u.textureWidth,u.textureHeight,A,void 0,void 0,void 0,void 0,void 0,void 0,M),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),T.setContext(s),T.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ct(S){for(let M=0;M<S.removed.length;M++){let A=S.removed[M],D=v.indexOf(A);D>=0&&(v[D]=null,w[D].disconnect(A))}for(let M=0;M<S.added.length;M++){let A=S.added[M],D=v.indexOf(A);if(D===-1){for(let ot=0;ot<w.length;ot++)if(ot>=v.length){v.push(A),D=ot;break}else if(v[ot]===null){v[ot]=A,D=ot;break}if(D===-1)break}let H=w[D];H&&H.connect(A)}}let st=new q,mt=new q;function K(S,M,A){st.setFromMatrixPosition(M.matrixWorld),mt.setFromMatrixPosition(A.matrixWorld);let D=st.distanceTo(mt),H=M.projectionMatrix.elements,ot=A.projectionMatrix.elements,et=H[14]/(H[10]-1),it=H[14]/(H[10]+1),gt=(H[9]+1)/H[5],Pt=(H[9]-1)/H[5],B=(H[8]-1)/H[0],Zt=(ot[8]+1)/ot[0],$=et*B,X=et*Zt,nt=D/(-B+Zt),Tt=nt*-B;if(M.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(Tt),S.translateZ(nt),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),H[10]===-1)S.projectionMatrix.copy(M.projectionMatrix),S.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{let pt=et+nt,P=it+nt,b=$-Tt,Z=X+(D-Tt),lt=gt*it/P*pt,rt=Pt*it/P*pt;S.projectionMatrix.makePerspective(b,Z,lt,rt,pt,P),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}}function St(S,M){M===null?S.matrixWorld.copy(S.matrix):S.matrixWorld.multiplyMatrices(M.matrixWorld,S.matrix),S.matrixWorldInverse.copy(S.matrixWorld).invert()}this.updateCamera=function(S){if(s===null)return;let M=S.near,A=S.far;y.texture!==null&&(y.depthNear>0&&(M=y.depthNear),y.depthFar>0&&(A=y.depthFar)),_.near=U.near=N.near=M,_.far=U.far=N.far=A,(I!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,O=_.far),N.layers.mask=S.layers.mask|2,U.layers.mask=S.layers.mask|4,_.layers.mask=N.layers.mask|U.layers.mask;let D=S.parent,H=_.cameras;St(_,D);for(let ot=0;ot<H.length;ot++)St(H[ot],D);H.length===2?K(_,N,U):_.projectionMatrix.copy(N.projectionMatrix),Lt(S,_,D)};function Lt(S,M,A){A===null?S.matrix.copy(M.matrixWorld):(S.matrix.copy(A.matrixWorld),S.matrix.invert(),S.matrix.multiply(M.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(M.projectionMatrix),S.projectionMatrixInverse.copy(M.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=gr*2*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(S){c=S,u!==null&&(u.fixedFoveation=S),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=S)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let W=null;function _t(S,M){if(h=M.getViewerPose(l||o),x=M,h!==null){let A=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let D=!1;A.length!==_.cameras.length&&(_.cameras.length=0,D=!0);for(let ot=0;ot<A.length;ot++){let et=A[ot],it=null;if(m!==null)it=m.getViewport(et);else{let Pt=f.getViewSubImage(u,et);it=Pt.viewport,ot===0&&(t.setRenderTargetTextures(E,Pt.colorTexture,u.ignoreDepthValues?void 0:Pt.depthStencilTexture),t.setRenderTarget(E))}let gt=R[ot];gt===void 0&&(gt=new nn,gt.layers.enable(ot),gt.viewport=new ve,R[ot]=gt),gt.matrix.fromArray(et.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(et.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(it.x,it.y,it.width,it.height),ot===0&&(_.matrix.copy(gt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),D===!0&&_.cameras.push(gt)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")){let ot=f.getDepthInformation(A[0]);ot&&ot.isValid&&ot.texture&&y.init(t,ot,s.renderState)}}for(let A=0;A<w.length;A++){let D=v[A],H=w[A];D!==null&&H!==void 0&&H.update(D,M,l||o)}W&&W(S,M),M.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:M}),x=null}let T=new Ru;T.setAnimationLoop(_t),this.setAnimationLoop=function(S){W=S},this.dispose=function(){}}},Xi=new pi,xx=new ge;function _x(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Au(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&m(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),w=E.envMap,v=E.envMapRotation;w&&(g.envMap.value=w,Xi.copy(v),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),g.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(Xi)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,w){let v=w.program;n.uniformBlockBinding(E,v)}function l(E,w){let v=s[E.id];v===void 0&&(x(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",g));let V=w.program;n.updateUBOMapping(E,V);let L=t.render.frame;r[E.id]!==L&&(u(E),r[E.id]=L)}function h(E){let w=f();E.__bindingPointIndex=w;let v=i.createBuffer(),V=E.__size,L=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,V,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let w=s[E.id],v=E.uniforms,V=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let L=0,N=v.length;L<N;L++){let U=Array.isArray(v[L])?v[L]:[v[L]];for(let R=0,_=U.length;R<_;R++){let I=U[R];if(m(I,L,R,V)===!0){let O=I.__offset,J=Array.isArray(I.value)?I.value:[I.value],Y=0;for(let ct=0;ct<J.length;ct++){let st=J[ct],mt=y(st);typeof st=="number"||typeof st=="boolean"?(I.__data[0]=st,i.bufferSubData(i.UNIFORM_BUFFER,O+Y,I.__data)):st.isMatrix3?(I.__data[0]=st.elements[0],I.__data[1]=st.elements[1],I.__data[2]=st.elements[2],I.__data[3]=0,I.__data[4]=st.elements[3],I.__data[5]=st.elements[4],I.__data[6]=st.elements[5],I.__data[7]=0,I.__data[8]=st.elements[6],I.__data[9]=st.elements[7],I.__data[10]=st.elements[8],I.__data[11]=0):(st.toArray(I.__data,Y),Y+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,w,v,V){let L=E.value,N=w+"_"+v;if(V[N]===void 0)return typeof L=="number"||typeof L=="boolean"?V[N]=L:V[N]=L.clone(),!0;{let U=V[N];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return V[N]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function x(E){let w=E.uniforms,v=0,V=16;for(let N=0,U=w.length;N<U;N++){let R=Array.isArray(w[N])?w[N]:[w[N]];for(let _=0,I=R.length;_<I;_++){let O=R[_],J=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,ct=J.length;Y<ct;Y++){let st=J[Y],mt=y(st),K=v%V,St=K%mt.boundary,Lt=K+St;v+=St,Lt!==0&&V-Lt<mt.storage&&(v+=V-Lt),O.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=mt.storage}}}let L=v%V;return L>0&&(v+=V-L),E.__size=v,E.__cache={},this}function y(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function g(E){let w=E.target;w.removeEventListener("dispose",g);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Io=class{constructor(t={}){let{canvas:e=wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,E=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=qn,this.toneMappingExposure=1;let v=this,V=!1,L=0,N=0,U=null,R=-1,_=null,I=new ve,O=new ve,J=null,Y=new de(0),ct=0,st=e.width,mt=e.height,K=1,St=null,Lt=null,W=new ve(0,0,st,mt),_t=new ve(0,0,st,mt),T=!1,S=new Ro,M=!1,A=!1,D=new ge,H=new ge,ot=new q,et=new ve,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Pt(){return U===null?K:1}let B=n;function Zt(C,j){return e.getContext(C,j)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),B===null){let j="webgl2";if(B=Zt(j,C),B===null)throw Zt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let $,X,nt,Tt,pt,P,b,Z,lt,rt,tt,wt,yt,It,zt,at,Rt,Nt,At,Mt,Ot,bt,Ct,G;function Ut(){$=new Nm(B),$.init(),bt=new fx(B,$),X=new Cm(B,$,t,bt),nt=new hx(B,$),X.reverseDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),Tt=new Bm(B),pt=new Kg,P=new dx(B,$,nt,pt,X,bt,Tt),b=new Im(v),Z=new Um(v),lt=new Xf(B),Ct=new Am(B,lt),rt=new Fm(B,lt,Tt,Ct),tt=new km(B,rt,lt,Tt),At=new zm(B,X,P),at=new Pm(pt),wt=new $g(v,b,Z,$,X,Ct,at),yt=new _x(v,pt),It=new Qg,zt=new rx($),Nt=new Tm(v,b,Z,nt,tt,m,c),Rt=new cx(v,tt,X),G=new vx(B,Tt,X,nt),Mt=new Rm(B,$,Tt),Ot=new Om(B,$,Tt),Tt.programs=wt.programs,v.capabilities=X,v.extensions=$,v.properties=pt,v.renderLists=It,v.shadowMap=Rt,v.state=nt,v.info=Tt}Ut();let Q=new Xc(v,B);this.xr=Q,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=$.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(st,mt,!1))},this.getSize=function(C){return C.set(st,mt)},this.setSize=function(C,j,F=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=C,mt=j,e.width=Math.floor(C*K),e.height=Math.floor(j*K),F===!0&&(e.style.width=C+"px",e.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(st*K,mt*K).floor()},this.setDrawingBufferSize=function(C,j,F){st=C,mt=j,K=F,e.width=Math.floor(C*F),e.height=Math.floor(j*F),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(W)},this.setViewport=function(C,j,F,z){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,j,F,z),nt.viewport(I.copy(W).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy(_t)},this.setScissor=function(C,j,F,z){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,j,F,z),nt.scissor(O.copy(_t).multiplyScalar(K).round())},this.getScissorTest=function(){return T},this.setScissorTest=function(C){nt.setScissorTest(T=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){Lt=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(C=!0,j=!0,F=!0){let z=0;if(C){let k=!1;if(U!==null){let ut=U.texture.format;k=ut===yl||ut===vl||ut===_l}if(k){let ut=U.texture.type,dt=ut===Fn||ut===Ki||ut===mr||ut===Us||ut===gl||ut===xl,vt=Nt.getClearColor(),ft=Nt.getClearAlpha(),Dt=vt.r,kt=vt.g,Bt=vt.b;dt?(x[0]=Dt,x[1]=kt,x[2]=Bt,x[3]=ft,B.clearBufferuiv(B.COLOR,0,x)):(y[0]=Dt,y[1]=kt,y[2]=Bt,y[3]=ft,B.clearBufferiv(B.COLOR,0,y))}else z|=B.COLOR_BUFFER_BIT}j&&(z|=B.DEPTH_BUFFER_BIT),F&&(z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),It.dispose(),zt.dispose(),pt.dispose(),b.dispose(),Z.dispose(),tt.dispose(),Ct.dispose(),G.dispose(),wt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",fn),Q.removeEventListener("sessionend",be),Be.stop()};function ht(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;let C=Tt.autoReset,j=Rt.enabled,F=Rt.autoUpdate,z=Rt.needsUpdate,k=Rt.type;Ut(),Tt.autoReset=C,Rt.enabled=j,Rt.autoUpdate=F,Rt.needsUpdate=z,Rt.type=k}function Et(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Gt(C){let j=C.target;j.removeEventListener("dispose",Gt),le(j)}function le(C){Se(C),pt.remove(C)}function Se(C){let j=pt.get(C).programs;j!==void 0&&(j.forEach(function(F){wt.releaseProgram(F)}),C.isShaderMaterial&&wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,F,z,k,ut){j===null&&(j=it);let dt=k.isMesh&&k.matrixWorld.determinant()<0,vt=ra(C,j,F,z,k);nt.setMaterial(z,dt);let ft=F.index,Dt=1;if(z.wireframe===!0){if(ft=rt.getWireframeAttribute(F),ft===void 0)return;Dt=2}let kt=F.drawRange,Bt=F.attributes.position,Jt=kt.start*Dt,jt=(kt.start+kt.count)*Dt;ut!==null&&(Jt=Math.max(Jt,ut.start*Dt),jt=Math.min(jt,(ut.start+ut.count)*Dt)),ft!==null?(Jt=Math.max(Jt,0),jt=Math.min(jt,ft.count)):Bt!=null&&(Jt=Math.max(Jt,0),jt=Math.min(jt,Bt.count));let Kt=jt-Jt;if(Kt<0||Kt===1/0)return;Ct.setup(k,z,vt,F,ft);let Me,Wt=Mt;if(ft!==null&&(Me=lt.get(ft),Wt=Ot,Wt.setIndex(Me)),k.isMesh)z.wireframe===!0?(nt.setLineWidth(z.wireframeLinewidth*Pt()),Wt.setMode(B.LINES)):Wt.setMode(B.TRIANGLES);else if(k.isLine){let Xt=z.linewidth;Xt===void 0&&(Xt=1),nt.setLineWidth(Xt*Pt()),k.isLineSegments?Wt.setMode(B.LINES):k.isLineLoop?Wt.setMode(B.LINE_LOOP):Wt.setMode(B.LINE_STRIP)}else k.isPoints?Wt.setMode(B.POINTS):k.isSprite&&Wt.setMode(B.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Wt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if($.get("WEBGL_multi_draw"))Wt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Xt=k._multiDrawStarts,je=k._multiDrawCounts,ae=k._multiDrawCount,mn=ft?lt.get(ft).bytesPerElement:1,An=pt.get(z).currentProgram.getUniforms();for(let oe=0;oe<ae;oe++)An.setValue(B,"_gl_DrawID",oe),Wt.render(Xt[oe]/mn,je[oe])}else if(k.isInstancedMesh)Wt.renderInstances(Jt,Kt,k.count);else if(F.isInstancedBufferGeometry){let Xt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,je=Math.min(F.instanceCount,Xt);Wt.renderInstances(Jt,Kt,je)}else Wt.render(Jt,Kt)};function ie(C,j,F){C.transparent===!0&&C.side===_n&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,Ye(C,j,F),C.side=Zn,C.needsUpdate=!0,Ye(C,j,F),C.side=_n):Ye(C,j,F)}this.compile=function(C,j,F=null){F===null&&(F=C),p=zt.get(F),p.init(j),w.push(p),F.traverseVisible(function(k){k.isLight&&k.layers.test(j.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==F&&C.traverseVisible(function(k){k.isLight&&k.layers.test(j.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let z=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ut=k.material;if(ut)if(Array.isArray(ut))for(let dt=0;dt<ut.length;dt++){let vt=ut[dt];ie(vt,F,k),z.add(vt)}else ie(ut,F,k),z.add(ut)}),w.pop(),p=null,z},this.compileAsync=function(C,j,F=null){let z=this.compile(C,j,F);return new Promise(k=>{function ut(){if(z.forEach(function(dt){pt.get(dt).currentProgram.isReady()&&z.delete(dt)}),z.size===0){k(C);return}setTimeout(ut,10)}$.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ve=null;function He(C){Ve&&Ve(C)}function fn(){Be.stop()}function be(){Be.start()}let Be=new Ru;Be.setAnimationLoop(He),typeof self!="undefined"&&Be.setContext(self),this.setAnimationLoop=function(C){Ve=C,Q.setAnimationLoop(C),C===null?Be.stop():Be.start()},Q.addEventListener("sessionstart",fn),Q.addEventListener("sessionend",be),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(j),j=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,j,U),p=zt.get(C,w.length),p.init(j),w.push(p),H.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),S.setFromProjectionMatrix(H),A=this.localClippingEnabled,M=at.init(this.clippingPlanes,A),g=It.get(C,E.length),g.init(),E.push(g),Q.enabled===!0&&Q.isPresenting===!0){let ut=v.xr.getDepthSensingMesh();ut!==null&&pn(ut,j,-1/0,v.sortObjects)}pn(C,j,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(St,Lt),gt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,gt&&Nt.addToRenderList(g,C),this.info.render.frame++,M===!0&&at.beginShadows();let F=p.state.shadowsArray;Rt.render(F,C,j),M===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,k=g.transmissive;if(p.setupLights(),j.isArrayCamera){let ut=j.cameras;if(k.length>0)for(let dt=0,vt=ut.length;dt<vt;dt++){let ft=ut[dt];$s(z,k,C,ft)}gt&&Nt.render(C);for(let dt=0,vt=ut.length;dt<vt;dt++){let ft=ut[dt];ii(g,C,ft,ft.viewport)}}else k.length>0&&$s(z,k,C,j),gt&&Nt.render(C),ii(g,C,j);U!==null&&(P.updateMultisampleRenderTarget(U),P.updateRenderTargetMipmap(U)),C.isScene===!0&&C.onAfterRender(v,C,j),Ct.resetDefaultState(),R=-1,_=null,w.pop(),w.length>0?(p=w[w.length-1],M===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function pn(C,j,F,z){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)F=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||S.intersectsSprite(C)){z&&et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(H);let dt=tt.update(C),vt=C.material;vt.visible&&g.push(C,dt,vt,F,et.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||S.intersectsObject(C))){let dt=tt.update(C),vt=C.material;if(z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),et.copy(C.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),et.copy(dt.boundingSphere.center)),et.applyMatrix4(C.matrixWorld).applyMatrix4(H)),Array.isArray(vt)){let ft=dt.groups;for(let Dt=0,kt=ft.length;Dt<kt;Dt++){let Bt=ft[Dt],Jt=vt[Bt.materialIndex];Jt&&Jt.visible&&g.push(C,dt,Jt,F,et.z,Bt)}}else vt.visible&&g.push(C,dt,vt,F,et.z,null)}}let ut=C.children;for(let dt=0,vt=ut.length;dt<vt;dt++)pn(ut[dt],j,F,z)}function ii(C,j,F,z){let k=C.opaque,ut=C.transmissive,dt=C.transparent;p.setupLightsView(F),M===!0&&at.setGlobalState(v.clippingPlanes,F),z&&nt.viewport(I.copy(z)),k.length>0&&Fi(k,j,F),ut.length>0&&Fi(ut,j,F),dt.length>0&&Fi(dt,j,F),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function $s(C,j,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new un(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?is:Fn,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let ut=p.state.transmissionRenderTarget[z.id],dt=z.viewport||I;ut.setSize(dt.z,dt.w);let vt=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(Y),ct=v.getClearAlpha(),ct<1&&v.setClearColor(16777215,.5),v.clear(),gt&&Nt.render(F);let ft=v.toneMapping;v.toneMapping=qn;let Dt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),M===!0&&at.setGlobalState(v.clippingPlanes,z),Fi(C,F,z),P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut),$.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Bt=0,Jt=j.length;Bt<Jt;Bt++){let jt=j[Bt],Kt=jt.object,Me=jt.geometry,Wt=jt.material,Xt=jt.group;if(Wt.side===_n&&Kt.layers.test(z.layers)){let je=Wt.side;Wt.side=ln,Wt.needsUpdate=!0,Ks(Kt,F,z,Me,Wt,Xt),Wt.side=je,Wt.needsUpdate=!0,kt=!0}}kt===!0&&(P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut))}v.setRenderTarget(vt),v.setClearColor(Y,ct),Dt!==void 0&&(z.viewport=Dt),v.toneMapping=ft}function Fi(C,j,F){let z=j.isScene===!0?j.overrideMaterial:null;for(let k=0,ut=C.length;k<ut;k++){let dt=C[k],vt=dt.object,ft=dt.geometry,Dt=z===null?dt.material:z,kt=dt.group;vt.layers.test(F.layers)&&Ks(vt,j,F,ft,Dt,kt)}}function Ks(C,j,F,z,k,ut){C.onBeforeRender(v,j,F,z,k,ut),C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(v,j,F,z,C,ut),k.transparent===!0&&k.side===_n&&k.forceSinglePass===!1?(k.side=ln,k.needsUpdate=!0,v.renderBufferDirect(F,j,z,k,C,ut),k.side=Zn,k.needsUpdate=!0,v.renderBufferDirect(F,j,z,k,C,ut),k.side=_n):v.renderBufferDirect(F,j,z,k,C,ut),C.onAfterRender(v,j,F,z,k,ut)}function Ye(C,j,F){j.isScene!==!0&&(j=it);let z=pt.get(C),k=p.state.lights,ut=p.state.shadowsArray,dt=k.state.version,vt=wt.getParameters(C,k.state,ut,j,F),ft=wt.getProgramCacheKey(vt),Dt=z.programs;z.environment=C.isMeshStandardMaterial?j.environment:null,z.fog=j.fog,z.envMap=(C.isMeshStandardMaterial?Z:b).get(C.envMap||z.environment),z.envMapRotation=z.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,Dt===void 0&&(C.addEventListener("dispose",Gt),Dt=new Map,z.programs=Dt);let kt=Dt.get(ft);if(kt!==void 0){if(z.currentProgram===kt&&z.lightsStateVersion===dt)return Qs(C,vt),kt}else vt.uniforms=wt.getUniforms(C),C.onBeforeCompile(vt,v),kt=wt.acquireProgram(vt,ft),Dt.set(ft,kt),z.uniforms=vt.uniforms;let Bt=z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=at.uniform),Qs(C,vt),z.needsLights=Cr(C),z.lightsStateVersion=dt,z.needsLights&&(Bt.ambientLightColor.value=k.state.ambient,Bt.lightProbe.value=k.state.probe,Bt.directionalLights.value=k.state.directional,Bt.directionalLightShadows.value=k.state.directionalShadow,Bt.spotLights.value=k.state.spot,Bt.spotLightShadows.value=k.state.spotShadow,Bt.rectAreaLights.value=k.state.rectArea,Bt.ltc_1.value=k.state.rectAreaLTC1,Bt.ltc_2.value=k.state.rectAreaLTC2,Bt.pointLights.value=k.state.point,Bt.pointLightShadows.value=k.state.pointShadow,Bt.hemisphereLights.value=k.state.hemi,Bt.directionalShadowMap.value=k.state.directionalShadowMap,Bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Bt.spotShadowMap.value=k.state.spotShadowMap,Bt.spotLightMatrix.value=k.state.spotLightMatrix,Bt.spotLightMap.value=k.state.spotLightMap,Bt.pointShadowMap.value=k.state.pointShadowMap,Bt.pointShadowMatrix.value=k.state.pointShadowMatrix),z.currentProgram=kt,z.uniformsList=null,kt}function js(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=Ps.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function Qs(C,j){let F=pt.get(C);F.outputColorSpace=j.outputColorSpace,F.batching=j.batching,F.batchingColor=j.batchingColor,F.instancing=j.instancing,F.instancingColor=j.instancingColor,F.instancingMorph=j.instancingMorph,F.skinning=j.skinning,F.morphTargets=j.morphTargets,F.morphNormals=j.morphNormals,F.morphColors=j.morphColors,F.morphTargetsCount=j.morphTargetsCount,F.numClippingPlanes=j.numClippingPlanes,F.numIntersection=j.numClipIntersection,F.vertexAlphas=j.vertexAlphas,F.vertexTangents=j.vertexTangents,F.toneMapping=j.toneMapping}function ra(C,j,F,z,k){j.isScene!==!0&&(j=it),P.resetTextureUnits();let ut=j.fog,dt=z.isMeshStandardMaterial?j.environment:null,vt=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Di,ft=(z.isMeshStandardMaterial?Z:b).get(z.envMap||dt),Dt=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,kt=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Bt=!!F.morphAttributes.position,Jt=!!F.morphAttributes.normal,jt=!!F.morphAttributes.color,Kt=qn;z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Kt=v.toneMapping);let Me=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Wt=Me!==void 0?Me.length:0,Xt=pt.get(z),je=p.state.lights;if(M===!0&&(A===!0||C!==_)){let Qe=C===_&&z.id===R;at.setState(z,C,Qe)}let ae=!1;z.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==je.state.version||Xt.outputColorSpace!==vt||k.isBatchedMesh&&Xt.batching===!1||!k.isBatchedMesh&&Xt.batching===!0||k.isBatchedMesh&&Xt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Xt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Xt.instancing===!1||!k.isInstancedMesh&&Xt.instancing===!0||k.isSkinnedMesh&&Xt.skinning===!1||!k.isSkinnedMesh&&Xt.skinning===!0||k.isInstancedMesh&&Xt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Xt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Xt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Xt.instancingMorph===!1&&k.morphTexture!==null||Xt.envMap!==ft||z.fog===!0&&Xt.fog!==ut||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==at.numPlanes||Xt.numIntersection!==at.numIntersection)||Xt.vertexAlphas!==Dt||Xt.vertexTangents!==kt||Xt.morphTargets!==Bt||Xt.morphNormals!==Jt||Xt.morphColors!==jt||Xt.toneMapping!==Kt||Xt.morphTargetsCount!==Wt)&&(ae=!0):(ae=!0,Xt.__version=z.version);let mn=Xt.currentProgram;ae===!0&&(mn=Ye(z,j,k));let An=!1,oe=!1,Qt=!1,te=mn.getUniforms(),cn=Xt.uniforms;if(nt.useProgram(mn.program)&&(An=!0,oe=!0,Qt=!0),z.id!==R&&(R=z.id,oe=!0),An||_!==C){nt.buffers.depth.getReversed()?(D.copy(C.projectionMatrix),Tf(D),Af(D),te.setValue(B,"projectionMatrix",D)):te.setValue(B,"projectionMatrix",C.projectionMatrix),te.setValue(B,"viewMatrix",C.matrixWorldInverse);let Rn=te.map.cameraPosition;Rn!==void 0&&Rn.setValue(B,ot.setFromMatrixPosition(C.matrixWorld)),X.logarithmicDepthBuffer&&te.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&te.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,oe=!0,Qt=!0)}if(k.isSkinnedMesh){te.setOptional(B,k,"bindMatrix"),te.setOptional(B,k,"bindMatrixInverse");let Qe=k.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),te.setValue(B,"boneTexture",Qe.boneTexture,P))}k.isBatchedMesh&&(te.setOptional(B,k,"batchingTexture"),te.setValue(B,"batchingTexture",k._matricesTexture,P),te.setOptional(B,k,"batchingIdTexture"),te.setValue(B,"batchingIdTexture",k._indirectTexture,P),te.setOptional(B,k,"batchingColorTexture"),k._colorsTexture!==null&&te.setValue(B,"batchingColorTexture",k._colorsTexture,P));let vi=F.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&At.update(k,F,mn),(oe||Xt.receiveShadow!==k.receiveShadow)&&(Xt.receiveShadow=k.receiveShadow,te.setValue(B,"receiveShadow",k.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(cn.envMap.value=ft,cn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&j.environment!==null&&(cn.envMapIntensity.value=j.environmentIntensity),oe&&(te.setValue(B,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&Rr(cn,Qt),ut&&z.fog===!0&&yt.refreshFogUniforms(cn,ut),yt.refreshMaterialUniforms(cn,z,K,mt,p.state.transmissionRenderTarget[C.id]),Ps.upload(B,js(Xt),cn,P)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ps.upload(B,js(Xt),cn,P),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&te.setValue(B,"center",k.center),te.setValue(B,"modelViewMatrix",k.modelViewMatrix),te.setValue(B,"normalMatrix",k.normalMatrix),te.setValue(B,"modelMatrix",k.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Qe=z.uniformsGroups;for(let Rn=0,Hn=Qe.length;Rn<Hn;Rn++){let Oi=Qe[Rn];G.update(Oi,mn),G.bind(Oi,mn)}}return mn}function Rr(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function Cr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,j,F){pt.get(C.texture).__webglTexture=j,pt.get(C.depthTexture).__webglTexture=F;let z=pt.get(C);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=F===void 0,z.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,j){let F=pt.get(C);F.__webglFramebuffer=j,F.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,F=0){U=C,L=j,N=F;let z=!0,k=null,ut=!1,dt=!1;if(C){let ft=pt.get(C);if(ft.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(B.FRAMEBUFFER,null),z=!1;else if(ft.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(ft.__hasExternalTextures)P.rebindTextures(C,pt.get(C.texture).__webglTexture,pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Bt=C.depthTexture;if(ft.__boundDepthTexture!==Bt){if(Bt!==null&&pt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let Dt=C.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(dt=!0);let kt=pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(kt[j])?k=kt[j][F]:k=kt[j],ut=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?k=pt.get(C).__webglMultisampledFramebuffer:Array.isArray(kt)?k=kt[F]:k=kt,I.copy(C.viewport),O.copy(C.scissor),J=C.scissorTest}else I.copy(W).multiplyScalar(K).floor(),O.copy(_t).multiplyScalar(K).floor(),J=T;if(nt.bindFramebuffer(B.FRAMEBUFFER,k)&&z&&nt.drawBuffers(C,k),nt.viewport(I),nt.scissor(O),nt.setScissorTest(J),ut){let ft=pt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft.__webglTexture,F)}else if(dt){let ft=pt.get(C.texture),Dt=j||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.__webglTexture,F||0,Dt)}R=-1},this.readRenderTargetPixels=function(C,j,F,z,k,ut,dt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){nt.bindFramebuffer(B.FRAMEBUFFER,vt);try{let ft=C.texture,Dt=ft.format,kt=ft.type;if(!X.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-z&&F>=0&&F<=C.height-k&&B.readPixels(j,F,z,k,bt.convert(Dt),bt.convert(kt),ut)}finally{let ft=U!==null?pt.get(U).__webglFramebuffer:null;nt.bindFramebuffer(B.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(C,j,F,z,k,ut,dt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){let ft=C.texture,Dt=ft.format,kt=ft.type;if(!X.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=C.width-z&&F>=0&&F<=C.height-k){nt.bindFramebuffer(B.FRAMEBUFFER,vt);let Bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.bufferData(B.PIXEL_PACK_BUFFER,ut.byteLength,B.STREAM_READ),B.readPixels(j,F,z,k,bt.convert(Dt),bt.convert(kt),0);let Jt=U!==null?pt.get(U).__webglFramebuffer:null;nt.bindFramebuffer(B.FRAMEBUFFER,Jt);let jt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ef(B,jt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ut),B.deleteBuffer(Bt),B.deleteSync(jt),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,j=null,F=0){C.isTexture!==!0&&(cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1]);let z=Math.pow(2,-F),k=Math.floor(C.image.width*z),ut=Math.floor(C.image.height*z),dt=j!==null?j.x:0,vt=j!==null?j.y:0;P.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,F,0,0,dt,vt,k,ut),nt.unbindTexture()},this.copyTextureToTexture=function(C,j,F=null,z=null,k=0){C.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,C=arguments[1],j=arguments[2],k=arguments[3]||0,F=null);let ut,dt,vt,ft,Dt,kt,Bt,Jt,jt,Kt=C.isCompressedTexture?C.mipmaps[k]:C.image;F!==null?(ut=F.max.x-F.min.x,dt=F.max.y-F.min.y,vt=F.isBox3?F.max.z-F.min.z:1,ft=F.min.x,Dt=F.min.y,kt=F.isBox3?F.min.z:0):(ut=Kt.width,dt=Kt.height,vt=Kt.depth||1,ft=0,Dt=0,kt=0),z!==null?(Bt=z.x,Jt=z.y,jt=z.z):(Bt=0,Jt=0,jt=0);let Me=bt.convert(j.format),Wt=bt.convert(j.type),Xt;j.isData3DTexture?(P.setTexture3D(j,0),Xt=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(P.setTexture2DArray(j,0),Xt=B.TEXTURE_2D_ARRAY):(P.setTexture2D(j,0),Xt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);let je=B.getParameter(B.UNPACK_ROW_LENGTH),ae=B.getParameter(B.UNPACK_IMAGE_HEIGHT),mn=B.getParameter(B.UNPACK_SKIP_PIXELS),An=B.getParameter(B.UNPACK_SKIP_ROWS),oe=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Kt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Kt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ft),B.pixelStorei(B.UNPACK_SKIP_ROWS,Dt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,kt);let Qt=C.isDataArrayTexture||C.isData3DTexture,te=j.isDataArrayTexture||j.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let cn=pt.get(C),vi=pt.get(j),Qe=pt.get(cn.__renderTarget),Rn=pt.get(vi.__renderTarget);nt.bindFramebuffer(B.READ_FRAMEBUFFER,Qe.__webglFramebuffer),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Hn=0;Hn<vt;Hn++)Qt&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pt.get(C).__webglTexture,k,kt+Hn),C.isDepthTexture?(te&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pt.get(j).__webglTexture,k,jt+Hn),B.blitFramebuffer(ft,Dt,ut,dt,Bt,Jt,ut,dt,B.DEPTH_BUFFER_BIT,B.NEAREST)):te?B.copyTexSubImage3D(Xt,k,Bt,Jt,jt+Hn,ft,Dt,ut,dt):B.copyTexSubImage2D(Xt,k,Bt,Jt,jt+Hn,ft,Dt,ut,dt);nt.bindFramebuffer(B.READ_FRAMEBUFFER,null),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else te?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Xt,k,Bt,Jt,jt,ut,dt,vt,Me,Wt,Kt.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(Xt,k,Bt,Jt,jt,ut,dt,vt,Me,Kt.data):B.texSubImage3D(Xt,k,Bt,Jt,jt,ut,dt,vt,Me,Wt,Kt):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,k,Bt,Jt,ut,dt,Me,Wt,Kt.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,k,Bt,Jt,Kt.width,Kt.height,Me,Kt.data):B.texSubImage2D(B.TEXTURE_2D,k,Bt,Jt,ut,dt,Me,Wt,Kt);B.pixelStorei(B.UNPACK_ROW_LENGTH,je),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ae),B.pixelStorei(B.UNPACK_SKIP_PIXELS,mn),B.pixelStorei(B.UNPACK_SKIP_ROWS,An),B.pixelStorei(B.UNPACK_SKIP_IMAGES,oe),k===0&&j.generateMipmaps&&B.generateMipmap(Xt),nt.unbindTexture()},this.copyTextureToTexture3D=function(C,j,F=null,z=null,k=0){return C.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,z=arguments[1]||null,C=arguments[2],j=arguments[3],k=arguments[4]||0),cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,j,F,z,k)},this.initRenderTarget=function(C){pt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),nt.unbindTexture()},this.resetState=function(){L=0,N=0,U=null,nt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Ii=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new q,$n=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Yc=class extends ji{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eu=new ge,Zc=new Mo,to=new Jn,eo=new q,Bs=class extends wn{constructor(t=new Ie,e=new Yc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=r,t.ray.intersectsSphere(to)===!1)return;eu.copy(s).invert(),Zc.copy(t.ray).applyMatrix4(eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=u,y=m;x<y;x++){let g=l.getX(x);eo.fromBufferAttribute(f,g),nu(eo,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=u,y=m;x<y;x++)eo.fromBufferAttribute(f,x),nu(eo,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nu(i,t,e,n,s,r,o){let a=Zc.distanceSqToPoint(i);if(a<e){let c=new q;Zc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Lo=class extends yn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Vt:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new q,s=[],r=[],o=[],a=new q,c=new ge;for(let m=0;m<=t;m++){let x=m/t;s[m]=this.getTangentAt(x,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ke(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ke(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xr=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,m=l-this.aY;c=u*h-m*f+this.aX,l=u*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jc=class extends xr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var no=new q,za=new wl,ka=new wl,Va=new wl,Li=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(no.subVectors(s[0],s[1]).add(s[0]),l=no);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(no.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=no),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(h),m);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),za.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,x,y,g),ka.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,x,y,g),Va.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,x,y,g)}else this.curveType==="catmullrom"&&(za.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ka.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Va.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(za.calc(c),ka.calc(c),Va.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function iu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function yx(i,t){let e=1-i;return e*e*t}function Mx(i,t){return 2*(1-i)*i*t}function Sx(i,t){return i*i*t}function dr(i,t,e,n){return yx(i,t)+Mx(i,e)+Sx(i,n)}function bx(i,t){let e=1-i;return e*e*e*t}function wx(i,t){let e=1-i;return 3*e*e*i*t}function Ex(i,t){return 3*(1-i)*i*i*t}function Tx(i,t){return i*i*i*t}function fr(i,t,e,n,s){return bx(i,t)+wx(i,e)+Ex(i,n)+Tx(i,s)}var Do=class extends En{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$c=class extends En{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y),fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends En{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends En{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends En{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jc=class extends En{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y),dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(iu(a,c.x,l.x,h.x,f.x),iu(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}},su=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Li,CubicBezierCurve:Do,CubicBezierCurve3:$c,EllipseCurve:xr,LineCurve:Uo,LineCurve3:Kc,QuadraticBezierCurve:No,QuadraticBezierCurve3:jc,SplineCurve:Fo}),Qc=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new su[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new su[s.type]().fromJSON(s))}return this}},Oo=class extends Qc{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Uo(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new No(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Do(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Fo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new xr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var $e=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],x=0,y=[],g=n/2,p=0;E(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(m,2));function E(){let v=new q,V=new q,L=0,N=(e-t)/n;for(let U=0;U<=r;U++){let R=[],_=U/r,I=_*(e-t)+t;for(let O=0;O<=s;O++){let J=O/s,Y=J*c+a,ct=Math.sin(Y),st=Math.cos(Y);V.x=I*ct,V.y=-_*n+g,V.z=I*st,f.push(V.x,V.y,V.z),v.set(ct,N,st).normalize(),u.push(v.x,v.y,v.z),m.push(J,1-_),R.push(x++)}y.push(R)}for(let U=0;U<s;U++)for(let R=0;R<r;R++){let _=y[R][U],I=y[R+1][U],O=y[R+1][U+1],J=y[R][U+1];(t>0||R!==0)&&(h.push(_,I,J),L+=3),(e>0||R!==r-1)&&(h.push(I,O,J),L+=3)}l.addGroup(p,L,0),p+=L}function w(v){let V=x,L=new Vt,N=new q,U=0,R=v===!0?t:e,_=v===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*_,0),u.push(0,_,0),m.push(.5,.5),x++;let I=x;for(let O=0;O<=s;O++){let Y=O/s*c+a,ct=Math.cos(Y),st=Math.sin(Y);N.x=R*st,N.y=g*_,N.z=R*ct,f.push(N.x,N.y,N.z),u.push(0,_,0),L.x=ct*.5+.5,L.y=st*.5*_+.5,m.push(L.x,L.y),x++}for(let O=0;O<s;O++){let J=V+O,Y=I+O;v===!0?h.push(Y,Y+1,J):h.push(Y+1,Y,J),U+=3}l.addGroup(p,U,v===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var tl=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let w=new q,v=new q,V=new q;for(let L=0;L<e.length;L+=3)m(e[L+0],w),m(e[L+1],v),m(e[L+2],V),c(w,v,V,E)}function c(E,w,v,V){let L=V+1,N=[];for(let U=0;U<=L;U++){N[U]=[];let R=E.clone().lerp(v,U/L),_=w.clone().lerp(v,U/L),I=L-U;for(let O=0;O<=I;O++)O===0&&U===L?N[U][O]=R:N[U][O]=R.clone().lerp(_,O/I)}for(let U=0;U<L;U++)for(let R=0;R<2*(L-U)-1;R++){let _=Math.floor(R/2);R%2===0?(u(N[U][_+1]),u(N[U+1][_]),u(N[U][_])):(u(N[U][_+1]),u(N[U+1][_+1]),u(N[U+1][_]))}}function l(E){let w=new q;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(E),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let E=new q;for(let w=0;w<r.length;w+=3){E.x=r[w+0],E.y=r[w+1],E.z=r[w+2];let v=g(E)/2/Math.PI+.5,V=p(E)/Math.PI+.5;o.push(v,1-V)}x(),f()}function f(){for(let E=0;E<o.length;E+=6){let w=o[E+0],v=o[E+2],V=o[E+4],L=Math.max(w,v,V),N=Math.min(w,v,V);L>.9&&N<.1&&(w<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),V<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function m(E,w){let v=E*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function x(){let E=new q,w=new q,v=new q,V=new q,L=new Vt,N=new Vt,U=new Vt;for(let R=0,_=0;R<r.length;R+=9,_+=6){E.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),L.set(o[_+0],o[_+1]),N.set(o[_+2],o[_+3]),U.set(o[_+4],o[_+5]),V.copy(E).add(w).add(v).divideScalar(3);let I=g(V);y(L,_+0,E,I),y(N,_+2,w,I),y(U,_+4,v,I)}}function y(E,w,v,V){V<0&&E.x===1&&(o[w]=E.x-1),v.x===0&&v.z===0&&(o[w]=V/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var io=new q,so=new q,Ha=new q,ro=new Ti,Bo=class extends Ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Rs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),u={},m=[];for(let x=0;x<c;x+=3){o?(l[0]=o.getX(x),l[1]=o.getX(x+1),l[2]=o.getX(x+2)):(l[0]=x,l[1]=x+1,l[2]=x+2);let{a:y,b:g,c:p}=ro;if(y.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),ro.getNormal(Ha),f[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let E=0;E<3;E++){let w=(E+1)%3,v=f[E],V=f[w],L=ro[h[E]],N=ro[h[w]],U=`${v}_${V}`,R=`${V}_${v}`;R in u&&u[R]?(Ha.dot(u[R].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(N.x,N.y,N.z)),u[R]=null):U in u||(u[U]={index0:l[E],index1:l[w],normal:Ha.clone()})}}for(let x in u)if(u[x]){let{index0:y,index1:g}=u[x];io.fromBufferAttribute(a,y),so.fromBufferAttribute(a,g),m.push(io.x,io.y,io.z),m.push(so.x,so.y,so.z)}this.setAttribute("position",new _e(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},_r=class extends Oo{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Oo().fromJSON(s))}return this}},Ax={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Du(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,m;if(n&&(r=Lx(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let x=e;x<s;x+=e)f=i[x],u=i[x+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);m=Math.max(l-a,h-c),m=m!==0?32767/m:0}return vr(r,o,e,a,c,m,0),o}};function Du(i,t,e,n,s){let r,o;if(s===Gx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=ru(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=ru(r,i[r],i[r+1],o);return o&&Jo(o,o.next)&&(Mr(o),o=o.next),o}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jo(e,e.next)||Te(e.prev,e,e.next)===0)){if(Mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ox(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Cx(i,n,s,r):Rx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Mr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Px(Qi(i),t,e),vr(i,t,e,n,s,r,2)):o===2&&Ix(i,t,e,n,s,r):vr(Qi(i),t,e,n,s,r,1);break}}}function Rx(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=m&&Ts(s,a,r,c,o,l,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Cx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,m=a<c?a<l?a:l:c<l?c:l,x=h<f?h<u?h:u:f<u?f:u,y=a>c?a>l?a:l:c>l?c:l,g=h>f?h>u?h:u:f>u?f:u,p=el(m,x,t,e,n),E=el(y,g,t,e,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=p&&v&&v.z<=E;){if(w.x>=m&&w.x<=y&&w.y>=x&&w.y<=g&&w!==s&&w!==o&&Ts(a,h,c,f,l,u,w.x,w.y)&&Te(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=m&&v.x<=y&&v.y>=x&&v.y<=g&&v!==s&&v!==o&&Ts(a,h,c,f,l,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=p;){if(w.x>=m&&w.x<=y&&w.y>=x&&w.y<=g&&w!==s&&w!==o&&Ts(a,h,c,f,l,u,w.x,w.y)&&Te(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=E;){if(v.x>=m&&v.x<=y&&v.y>=x&&v.y<=g&&v!==s&&v!==o&&Ts(a,h,c,f,l,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Px(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Jo(s,r)&&Uu(s,n,n.next,r)&&yr(s,r)&&yr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Mr(n),Mr(n.next),n=i=r),n=n.next}while(n!==i);return Qi(n)}function Ix(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kx(o,a)){let c=Nu(o,a);o=Qi(o,o.next),c=Qi(c,c.next),vr(o,t,e,n,s,r,0),vr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lx(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Du(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(zx(l));for(s.sort(Dx),r=0;r<s.length;r++)e=Ux(s[r],e);return e}function Dx(i,t){return i.x-t.x}function Ux(i,t){let e=Nx(i,t);if(!e)return t;let n=Nu(e,i);return Qi(n,n.next),Qi(e,e.next)}function Nx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ts(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),yr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Fx(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Fx(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function Ox(i,t,e,n){let s=i;do s.z===0&&(s.z=el(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bx(s)}function Bx(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function el(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ts(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function kx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vx(i,t)&&(yr(i,t)&&yr(t,i)&&Hx(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Jo(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jo(i,t){return i.x===t.x&&i.y===t.y}function Uu(i,t,e,n){let s=ao(Te(i,t,e)),r=ao(Te(i,t,n)),o=ao(Te(e,n,i)),a=ao(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&oo(i,e,t)||r===0&&oo(i,n,t)||o===0&&oo(e,i,n)||a===0&&oo(e,t,n))}function oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ao(i){return i>0?1:i<0?-1:0}function Vx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Uu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yr(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function Hx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nu(i,t){let e=new nl(i.i,i.x,i.y),n=new nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ru(i,t,e,n){let s=new nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ou(t),au(n,t);let o=t.length;e.forEach(ou);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,au(n,e[c]);let a=Ax.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ou(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Sr=class i extends tl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zo=class i extends Ie{constructor(t=new _r([new Vt(0,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(o,2));function l(h){let f=s.length/3,u=h.extractPoints(e),m=u.shape,x=u.holes;pr.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=x.length;g<p;g++){let E=x[g];pr.isClockWise(E)===!0&&(x[g]=E.reverse())}let y=pr.triangulateShape(m,x);for(let g=0,p=x.length;g<p;g++){let E=x[g];m=m.concat(E)}for(let g=0,p=m.length;g<p;g++){let E=m[g];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let g=0,p=y.length;g<p;g++){let E=y[g],w=E[0]+f,v=E[1]+f,V=E[2]+f;n.push(w,v,V),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Wx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ko=class extends Ie{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new q,r=new q;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let f=c[l],u=f.start,m=f.count;for(let x=u,y=u+m;x<y;x+=3)for(let g=0;g<3;g++){let p=a.getX(x+g),E=a.getX(x+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,E),cu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,f),cu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new _e(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function cu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function co(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},il=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=t,a=2*e-n;break;case ah:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case oh:o=t,c=2*n-e;break;case ah:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),y=x*x,g=y*x,p=-u*g+2*u*y-u*x,E=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*x+1,w=(-1-m)*g+(1.5+m)*y+.5*x,v=m*g-m*y;for(let V=0;V!==a;++V)r[V]=p*o[h+V]+E*o[l+V]+w*o[c+V]+v*o[f+V];return r}},sl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},rl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=co(e,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:co(t.times,Array),values:co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case Rc:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Xx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,m=f+n;for(let x=0;x!==n;++x){let y=e[f+x];if(y!==e[u+x]||y!==e[m+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Rc;var ts=class extends Bn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=go;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Bn{};ol.prototype.ValueTypeName="color";var al=class extends Bn{};al.prototype.ValueTypeName="number";var cl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Pi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vo=class extends Bn{InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Bn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=go;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Bn{};ll.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},qx=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:qx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var El="\\[\\]\\.:\\/",Yx=new RegExp("["+El+"]","g"),Tl="[^"+El+"]",Zx="[^"+El.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",Tl),$x=/(WCOD+)?/.source.replace("WCOD",Zx),Kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Qx=new RegExp("^"+Jx+$x+Kx+jx+"$"),t_=["material","materials","bones","map"],dl=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yx,"")}static parseTrackName(t){let e=Qx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=dl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d_=new Float32Array(1);var ns=class extends qc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var lu=new q,lo=new q,Go=class{constructor(t=new q,e=new q){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){lu.subVectors(t,this.start),lo.subVectors(this.end,this.start);let n=lo.dot(lo),r=lo.dot(lu)/n;return e&&(r=ke(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Fu=new bn,$o=new q,Vs=class extends Ho{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new _e(t,3)),this.setAttribute("uv",new _e(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ns(e,6,1);return this.setAttribute("instanceStart",new $n(n,3,0)),this.setAttribute("instanceEnd",new $n(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ns(e,6,1);return this.setAttribute("instanceColorStart",new $n(n,3,0)),this.setAttribute("instanceColorEnd",new $n(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ko(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Fu.setFromBufferAttribute(e),this.boundingBox.union(Fu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$o.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($o)),$o.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($o));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ft.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Vt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};sn.line={uniforms:Yo.merge([Ft.common,Ft.fog,Ft.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Hs=class extends we{static get type(){return"LineMaterial"}constructor(t){super({uniforms:Yo.clone(sn.line.uniforms),vertexShader:sn.line.vertexShader,fragmentShader:sn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Al=new ve,Ou=new q,Bu=new q,Ge=new ve,We=new ve,Kn=new ve,Rl=new q,Cl=new ge,Xe=new Go,zu=new q,Ko=new bn,jo=new Jn,jn=new ve,Qn,rs;function ku(i,t,e){return jn.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),jn.multiplyScalar(1/jn.w),jn.x=rs/e.width,jn.y=rs/e.height,jn.applyMatrix4(i.projectionMatrixInverse),jn.multiplyScalar(1/jn.w),Math.abs(Math.max(jn.x,jn.y))}function e_(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Xe.start.fromBufferAttribute(s,a),Xe.end.fromBufferAttribute(r,a),Xe.applyMatrix4(e);let l=new q,h=new q;Qn.distanceSqToSegment(Xe.start,Xe.end,h,l),h.distanceTo(l)<rs*.5&&t.push({point:h,pointOnLine:l,distance:Qn.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function n_(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,h=Math.min(a.instanceCount,c.count),f=-t.near;Qn.at(1,Kn),Kn.w=1,Kn.applyMatrix4(t.matrixWorldInverse),Kn.applyMatrix4(n),Kn.multiplyScalar(1/Kn.w),Kn.x*=r.x/2,Kn.y*=r.y/2,Kn.z=0,Rl.copy(Kn),Cl.multiplyMatrices(t.matrixWorldInverse,o);for(let u=0,m=h;u<m;u++){if(Ge.fromBufferAttribute(c,u),We.fromBufferAttribute(l,u),Ge.w=1,We.w=1,Ge.applyMatrix4(Cl),We.applyMatrix4(Cl),Ge.z>f&&We.z>f)continue;if(Ge.z>f){let w=Ge.z-We.z,v=(Ge.z-f)/w;Ge.lerp(We,v)}else if(We.z>f){let w=We.z-Ge.z,v=(We.z-f)/w;We.lerp(Ge,v)}Ge.applyMatrix4(n),We.applyMatrix4(n),Ge.multiplyScalar(1/Ge.w),We.multiplyScalar(1/We.w),Ge.x*=r.x/2,Ge.y*=r.y/2,We.x*=r.x/2,We.y*=r.y/2,Xe.start.copy(Ge),Xe.start.z=0,Xe.end.copy(We),Xe.end.z=0;let y=Xe.closestPointToPointParameter(Rl,!0);Xe.at(y,zu);let g=wu.lerp(Ge.z,We.z,y),p=g>=-1&&g<=1,E=Rl.distanceTo(zu)<rs*.5;if(p&&E){Xe.start.fromBufferAttribute(c,u),Xe.end.fromBufferAttribute(l,u),Xe.start.applyMatrix4(o),Xe.end.applyMatrix4(o);let w=new q,v=new q;Qn.distanceSqToSegment(Xe.start,Xe.end,v,w),e.push({point:v,pointOnLine:w,distance:Qn.origin.distanceTo(v),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}var Qo=class extends ce{constructor(t=new Vs,e=new Hs({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)Ou.fromBufferAttribute(e,o),Bu.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Ou.distanceTo(Bu);let r=new ns(s,2,1);return t.setAttribute("instanceDistanceStart",new $n(r,1,0)),t.setAttribute("instanceDistanceEnd",new $n(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Qn=t.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;rs=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),jo.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=rs*.5;else{let f=Math.max(s.near,jo.distanceToPoint(Qn.origin));l=ku(s,f,c.resolution)}if(jo.radius+=l,Qn.intersectsSphere(jo)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Ko.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=rs*.5;else{let f=Math.max(s.near,Ko.distanceToPoint(Qn.origin));h=ku(s,f,c.resolution)}Ko.expandByScalar(h),Qn.intersectsBox(Ko)!==!1&&(n?e_(this,e):n_(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Al),this.material.uniforms.resolution.value.set(Al.z,Al.w))}};var fe=35,Ce=5,ti=7,pe=Math.PI*2,d=(i=0,t=0,e=0)=>new q(i,t,e),ye=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),re=(i,t,e)=>i+(t-i)*e,qt=(i,t,e)=>{let n=ye((e-i)/(t-i));return n*n*(3-2*n)},$t=(i,t,e)=>ye((e-i)/(t-i)),Ws=i=>i>=1?1:i<=0?0:1-Math.pow(2,-10*i),Ue=i=>1-Math.pow(1-ye(i),3),kn=i=>Math.pow(ye(i),3),Ae=i=>(i=ye(i),i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2),De=i=>i-Math.floor(i);function Xs(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var dn=(i,t)=>{let e=((i-t*Ce)%fe+fe)%fe;return e>=fe/2&&(e-=fe),e};function qs(i,t,e=40){let n=new $e(i,i,t,e,1);return n.rotateX(Math.PI/2),n}function Il(i,t,e,n,s){let r=new ue(1,1,1),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getY(a)>0;o.setXYZ(a,o.getX(a)*(c?e:i),(o.getY(a)+.5)*s,o.getZ(a)*(c?n:t))}return r.computeVertexNormals(),r}function Vu(i){let t=i.attributes.position,e=i.index,n=e?e.count/3:t.count/3,s=d(),r=d(),o=d(),a=0;for(let c=0;c<n;c++){let l=e?e.getX(c*3):c*3,h=e?e.getX(c*3+1):c*3+1,f=e?e.getX(c*3+2):c*3+2;s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,h),o.fromBufferAttribute(t,f),a+=r.sub(s).cross(o.sub(s)).length()*.5}return a}function ea(i,t,e){let n=i.attributes.position,s=i.index,r=s?s.count/3:n.count/3,o=new Float32Array(r),a=d(),c=d(),l=d(),h=d(),f=d(),u=0,m=y=>{let g=s?s.getX(y*3):y*3,p=s?s.getX(y*3+1):y*3+1,E=s?s.getX(y*3+2):y*3+2;a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),l.fromBufferAttribute(n,E)};for(let y=0;y<r;y++)m(y),u+=h.subVectors(c,a).cross(f.subVectors(l,a)).length()*.5,o[y]=u;let x=new Float32Array(t*3);for(let y=0;y<t;y++){let g=e()*u,p=0,E=r-1;for(;p<E;){let V=p+E>>1;o[V]<g?p=V+1:E=V}m(p);let w=e(),v=e();w+v>1&&(w=1-w,v=1-v),x[y*3]=a.x+(c.x-a.x)*w+(l.x-a.x)*v,x[y*3+1]=a.y+(c.y-a.y)*w+(l.y-a.y)*v,x[y*3+2]=a.z+(c.z-a.z)*w+(l.z-a.z)*v}return x}function Ht(i,t,e=64,n="y",s=0,r=pe){let o=[],c=Math.abs(r-s-pe)<1e-6?e:e+1;for(let l=0;l<c;l++){let h=s+(r-s)*l/e,f=Math.cos(h)*t,u=Math.sin(h)*t;n==="y"?o.push(d(i.x+f,i.y,i.z+u)):n==="z"?o.push(d(i.x+f,i.y+u,i.z)):o.push(d(i.x,i.y+u,i.z+f))}return o}function mi(i,t,e,n=8){let s=[],r=i/2-e,o=t/2-e,a=[[r,o,0],[-r,o,Math.PI/2],[-r,-o,Math.PI],[r,-o,Math.PI*1.5]];for(let[c,l,h]of a)for(let f=0;f<=n;f++){let u=h+Math.PI/2*(f/n);s.push(d(c+Math.cos(u)*e,l+Math.sin(u)*e,0))}return s}function ei(i,t,e,n=24){let s=[];for(let r=0;r<=n;r++){let o=r/n,a=1-o;s.push(d(a*a*i.x+2*a*o*t.x+o*o*e.x,a*a*i.y+2*a*o*t.y+o*o*e.y,a*a*i.z+2*a*o*t.z+o*o*e.z))}return s}var ta=class ta{constructor(){this.P=[];this.U=[];this.S=[];this.W=[];this.PID=[];this.PF=[];this.pid=0;this.rin=0;this.rout=0;this.gain=1;this.soft=.12;this.tip=1.6;this.tipW=.035;this.pulseGain=1.2;this.lam=2.6;this.sigma=.045;this.pulseK=6;this.mesh=null;this.col=null;this._wasZero=!1}_seg(t,e,n,s,r,o,a,c){this.P.push(t.x,t.y,t.z,e.x,e.y,e.z),this.U.push(n,s),this.S.push(r,o),this.W.push(a),this.PID.push(this.pid),this.PF.push(c)}_dashed(t,e,n,s,r,o,a,c,l,h){if(!l)return this._seg(t,e,n,s,r,o,a,c);let f=l+h,u=o-r;if(u<1e-6)return;let m=Math.floor(r/f);for(;m*f<o;){let x=Math.max(r,m*f),y=Math.min(o,m*f+l);if(y>x+1e-5){let g=(x-r)/u,p=(y-r)/u;this._seg(t.clone().lerp(e,g),t.clone().lerp(e,p),re(n,s,g),re(n,s,p),x,y,a,c)}m++}}path(t,e={}){let{closed:n=!1,w:s=1,u0:r=0,u1:o=1,dash:a=0,gap:c=0,pulse:l=0,m:h=null}=e,f=n?[...t,t[0]]:t;h&&(f=f.map(x=>x.clone().applyMatrix4(h)));let u=[0];for(let x=1;x<f.length;x++)u.push(u[x-1]+f[x].distanceTo(f[x-1]));let m=u[u.length-1]||1;for(let x=0;x<f.length-1;x++)this._dashed(f[x],f[x+1],re(r,o,u[x]/m),re(r,o,u[x+1]/m),u[x],u[x+1],s,l,a,c);return this.pid++,this}edges(t,e={}){let{m:n=null,w:s=1,angle:r=25,uFn:o=null,u:a=0,dash:c=0,gap:l=0}=e,h=new Bo(t,r),f=h.attributes.position.array;for(let u=0;u<f.length;u+=6){let m=d(f[u],f[u+1],f[u+2]),x=d(f[u+3],f[u+4],f[u+5]);n&&(m.applyMatrix4(n),x.applyMatrix4(n));let y=o?o(m):a,g=o?o(x):a;this._dashed(m,x,y,g,0,m.distanceTo(x),s,0,c,l)}return h.dispose(),this.pid++,this}build(t,e=1.5,n={}){let{depthTest:s=!0,order:r=5}=n,o=new Vs;o.setPositions(new Float32Array(this.P.length?this.P:[0,0,0,0,0,0])),o.setColors(new Float32Array(Math.max(this.P.length,6)));let a=new Hs({color:16777215,linewidth:e,vertexColors:!0,transparent:!0,blending:hn,depthWrite:!1,depthTest:s,worldUnits:!1});ta.inkMax&&(a.blending=fl,a.blendEquation=pl,a.blendSrc=Wo,a.blendDst=Wo),a.resolution.copy(t);let c=new Qo(o,a);return c.frustumCulled=!1,c.renderOrder=r,this.mesh=c,this.col=o.attributes.instanceColorStart.data,this.posBuf=o.attributes.instanceStart.data,this.n=this.W.length,this.U=new Float32Array(this.U),this.S=new Float32Array(this.S),this.W=new Float32Array(this.W),this.PF=new Float32Array(this.PF),this.PID=new Float32Array(this.PID),c}set(t,e=0,n=1){return this.rin=t,this.rout=e,this.gain=n,this}apply(t){let e=this.gain,n=e<=5e-4||this.rin<=0||this.rout>=1;if(this.mesh.visible=!n,n)return;let{soft:s,U:r,S:o,W:a,PF:c,PID:l,n:h}=this,f=this.rin*(1+s),u=this.rout*(1+s),m=this.tip*Math.sin(Math.PI*ye(this.rin)),x=this.col.array,y=t*this.pulseK/fe;for(let g=0;g<h;g++)for(let p=0;p<2;p++){let E=r[g*2+p],w=qt(0,s,f-E)*(1-qt(0,s,u-E));if(m>.001){let L=(E-(f-s))/this.tipW;w+=m*Math.exp(-L*L)*(w>0?1:.4)}if(c[g]!==0&&w>.001){let L=De(o[g*2+p]/this.lam-y*c[g]+l[g]*.371)-.5;w+=w*this.pulseGain*Math.exp(-(L*L)/(this.sigma*this.sigma))}let v=w*a[g]*e,V=g*6+p*3;x[V]=v,x[V+1]=v,x[V+2]=v}this.col.needsUpdate=!0}};ta.inkMax=!1;var Yt=ta,Gs=class{constructor(t,e,n=1.5,s={}){this.n=t;let r=new Yt;for(let o=0;o<t;o++)r._seg(d(),d(0,.001,0),0,0,0,0,1,0);this.mesh=r.build(e,n,s),this.pos=r.posBuf,this.col=r.col,this.i=0}begin(){this.i=0}seg(t,e,n,s=n){if(this.i>=this.n)return;let r=this.pos.array,o=this.col.array,a=this.i*6;r[a]=t.x,r[a+1]=t.y,r[a+2]=t.z,r[a+3]=e.x,r[a+4]=e.y,r[a+5]=e.z,o[a]=o[a+1]=o[a+2]=n,o[a+3]=o[a+4]=o[a+5]=s,this.i++}end(){let t=this.pos.array,e=this.col.array;for(let n=this.i*6;n<this.n*6;n++)e[n]=0;this.mesh.visible=this.i>0,this.pos.needsUpdate=!0,this.col.needsUpdate=!0}},as=class{constructor(t){this.N=t,this.loc=new Float32Array(t*3),this.amp=new Float32Array(t),this.ref=new Int16Array(t).fill(-1),this.objs=[],this.n=0,this.hooks=[],this.inv=null}left(){return this.N-this.n}add(t,e=1,n=null){let s=Math.min(t.length/3,this.N-this.n),r=-1;n&&(r=this.objs.indexOf(n),r<0&&(this.objs.push(n),r=this.objs.length-1));let o=this.n;for(let a=0;a<s;a++)this.loc[(o+a)*3]=t[a*3],this.loc[(o+a)*3+1]=t[a*3+1],this.loc[(o+a)*3+2]=t[a*3+2],this.amp[o+a]=typeof e=="function"?e(a):e,this.ref[o+a]=r;return this.n+=s,[o,s]}hook(t,e){this.hooks.push({start:t[0],count:t[1],fn:e})}finalize(t,e,n=null){this.n!==this.N&&console.warn("shape not full",this.n,this.N);let s=this.N,r=new Float32Array(s*3);this.inv=null,this._fillRaw(t,r);let o=new Float32Array(s);for(let u=0;u<s;u++)o[u]=(n?n(r[u*3],r[u*3+1],r[u*3+2]):r[u*3])+(e()-.5)*.9;let a=Array.from({length:s},(u,m)=>m).sort((u,m)=>o[u]-o[m]),c=new Float32Array(s*3),l=new Float32Array(s),h=new Int16Array(s),f=new Uint32Array(s);for(let u=0;u<s;u++){let m=a[u];c[u*3]=this.loc[m*3],c[u*3+1]=this.loc[m*3+1],c[u*3+2]=this.loc[m*3+2],l[u]=this.amp[m],h[u]=this.ref[m],f[m]=u}this.loc=c,this.amp=l,this.ref=h,this.inv=f}_fillRaw(t,e){let{loc:n,ref:s,objs:r,N:o}=this,a=r.map(l=>l.matrixWorld.elements);for(let l=0,h=0;l<o;l++,h+=3){let f=n[h],u=n[h+1],m=n[h+2],x=s[l];if(x<0)e[h]=f,e[h+1]=u,e[h+2]=m;else{let y=a[x];e[h]=y[0]*f+y[4]*u+y[8]*m+y[12],e[h+1]=y[1]*f+y[5]*u+y[9]*m+y[13],e[h+2]=y[2]*f+y[6]*u+y[10]*m+y[14]}}let c=d();for(let l of this.hooks)for(let h=0;h<l.count;h++){let f=this.inv?this.inv[l.start+h]:l.start+h;l.fn(t,h,c),e[f*3]=c.x,e[f*3+1]=c.y,e[f*3+2]=c.z}}fill(t,e){this._fillRaw(t,e)}},zn=class{constructor(t){this.p=t,this.cum=[0];for(let e=1;e<t.length;e++)this.cum.push(this.cum[e-1]+t[e].distanceTo(t[e-1]));this.L=this.cum[this.cum.length-1]}at(t,e){let n=ye(t)*this.L,s=1;for(;s<this.cum.length-1&&this.cum[s]<n;)s++;let r=this.p[s-1],o=this.p[s],a=(n-this.cum[s-1])/Math.max(1e-6,this.cum[s]-this.cum[s-1]);return e.set(re(r.x,o.x,a),re(r.y,o.y,a),re(r.z,o.z,a))}},os=class os{constructor(){this.S=[];this.objs=[];this.pidBase=0}add(t,e=null,n=1){let s=-1;e&&(s=this.objs.indexOf(e),s<0&&(this.objs.push(e),s=this.objs.length-1));let r=t.P;for(let o=0;o<t.W.length;o++)this.S.push({a:[r[o*6],r[o*6+1],r[o*6+2]],b:[r[o*6+3],r[o*6+4],r[o*6+5]],o:s,w:t.W[o]*n,pf:t.PF[o],s0:t.S[o*2],s1:t.S[o*2+1],pid:this.pidBase+t.PID[o],lam:t.lam});return this.pidBase+=t.pid+1,this}build(t,e){let n=this.S,s=_=>Math.hypot(_.b[0]-_.a[0],_.b[1]-_.a[1],_.b[2]-_.a[2]);n=n.filter(_=>_.w>0&&s(_)>1e-5),n.length>t&&(console.warn("block: "+n.length+" segments for "+t+" strokes, dropping the faintest"),n=n.map(_=>[_,_.w*(.05+s(_))]).sort((_,I)=>I[1]-_[1]).slice(0,t).map(_=>_[0]));let r=n.length;this.used=r;let o=this.objs.map(_=>_.matrixWorld.elements),a=(_,I)=>{if(I<0)return _;let O=o[I];return[O[0]*_[0]+O[4]*_[1]+O[8]*_[2]+O[12],O[1]*_[0]+O[5]*_[1]+O[9]*_[2]+O[13],O[2]*_[0]+O[6]*_[1]+O[10]*_[2]+O[14]]},c=(_,I)=>_+"|"+Math.round(I[0]*2e3)+"|"+Math.round(I[1]*2e3)+"|"+Math.round(I[2]*2e3),l=new Map;n.forEach((_,I)=>{for(let O of[_.a,_.b]){let J=c(_.o,O);l.has(J)||l.set(J,[]),l.get(J).push(I)}});let h=new Uint8Array(r),f=[],u=(_,I)=>{let O=[I[0]-_[0],I[1]-_[1],I[2]-_[2]],J=Math.hypot(O[0],O[1],O[2])||1;return[O[0]/J,O[1]/J,O[2]/J]},m=(_,I)=>{for(;;){let O=I?_[_.length-1]:_[0],J=n[O.i],Y=I===!O.flip?J.b:J.a,ct=I===!O.flip?J.a:J.b,st=u(ct,Y),mt=c(J.o,Y),K=-1,St=-.35,Lt=!1;for(let W of l.get(mt)){if(h[W])continue;let _t=n[W],T=c(_t.o,_t.a)===mt,S=u(Y,T?_t.b:_t.a),M=S[0]*st[0]+S[1]*st[1]+S[2]*st[2];M>St&&(St=M,K=W,Lt=I?!T:T)}if(K<0)break;h[K]=1,I?_.push({i:K,flip:Lt}):_.unshift({i:K,flip:Lt})}};for(let _=0;_<r;_++){if(h[_])continue;h[_]=1;let I=[{i:_,flip:!1}];m(I,!0),m(I,!1),f.push(I)}let x=_=>{let I=_[0],O=_[_.length-1];return[a(I.flip?n[I.i].b:n[I.i].a,n[I.i].o),a(O.flip?n[O.i].a:n[O.i].b,n[O.i].o)]},y=f.map(_=>{let[I,O]=x(_),J=Math.hypot(O[0]-I[0],O[1]-I[1],O[2]-I[2])<.002,Y=O[0]-I[0],ct=O[1]-I[1]-.6*(O[2]-I[2]);if(!J&&(Math.abs(Y)>Math.abs(ct)?Y<0:ct<0)){_.reverse();for(let K of _)K.flip=!K.flip}let st=0,mt=0;for(let K of _){let St=n[K.i],Lt=a(St.a,St.o),W=a(St.b,St.o);st+=(Lt[0]+W[0])/2,mt+=(Lt[1]+W[1])/2-.6*((Lt[2]+W[2])/2)}return st/=_.length,mt/=_.length,os.vertical?{c:_,x:(mt-5.5)*1,y:st,h:e()}:{c:_,x:st,y:mt,h:e()}}),g=9;for(let _ of y)_.col=Math.min(g-1,Math.max(0,Math.floor((_.x+os.span)/(2*os.span)*g)));y.sort((_,I)=>_.col-I.col||(_.col%2?I.y-_.y:_.y-I.y));let p=n.map(s),E=p.reduce((_,I)=>_+I,0),w=p.map(_=>Math.max(1,Math.floor(_/E*t))),v=w.reduce((_,I)=>_+I,0),V=p.map((_,I)=>I).sort((_,I)=>p[I]/w[I]-p[_]/w[_]),L=0;for(;v<t;)w[V[L%r]]++,v++,L++;L=0;let N=p.map((_,I)=>I).sort((_,I)=>w[I]-w[_]);for(;v>t;){let _=N[L%r];if(w[_]>1&&(w[_]--,v--),L++,L>50*r)break}let U=[],R=(_,I,O)=>[re(_[0],I[0],O),re(_[1],I[1],O),re(_[2],I[2],O)];for(let _ of y)for(let I of _.c){let O=n[I.i],J=w[I.i],Y=I.flip?O.b:O.a,ct=I.flip?O.a:O.b,st=I.flip?O.s1:O.s0,mt=I.flip?O.s0:O.s1;for(let K=0;K<J&&U.length<t;K++)U.push({a:K===0?Y:R(Y,ct,K/J),b:K===J-1?ct:R(Y,ct,(K+1)/J),o:O.o,w:O.w,pf:O.pf,s:re(st,mt,(K+.5)/J),pid:O.pid,lam:O.lam||2.6,ch:_.h})}for(;U.length<t;)U.push({...U[U.length-1],w:0});return Pl.from(U,this.objs)}};os.vertical=!1,os.span=6.5;var Ke=os,Pl=class i{static from(t,e){let n=new i,s=t.length;return n.n=s,n.objs=e,n.A=new Float32Array(s*3),n.B=new Float32Array(s*3),n.o=new Int16Array(s),n.w=new Float32Array(s),n.ch=new Float32Array(s),n.pf=new Float32Array(s),n.s=new Float32Array(s),n.pid=new Float32Array(s),n.lam=new Float32Array(s),t.forEach((r,o)=>{n.A.set(r.a,o*3),n.B.set(r.b,o*3),n.o[o]=r.o,n.w[o]=r.w,n.ch[o]=r.ch,n.pf[o]=r.pf,n.s[o]=r.s,n.pid[o]=r.pid,n.lam[o]=r.lam}),n.family=n,n}cloneFor(t){let e=Object.assign(new i,this);return e.objs=t,e.family=this.family,e}split(){let t=[[],[]];for(let e=0;e<this.n;e++)t[e%2].push({a:Array.from(this.A.subarray(e*3,e*3+3)),b:Array.from(this.B.subarray(e*3,e*3+3)),o:this.o[e],w:this.w[e],ch:this.ch[e],pf:this.pf[e],s:this.s[e],pid:this.pid[e],lam:this.lam[e]});return t.map(e=>i.from(e,this.objs))}eval(t,e,n,s){var E;let{A:r,B:o,o:a,w:c,pf:l,s:h,pid:f,lam:u,n:m}=this,x=this.objs.map(w=>w.matrixWorld.elements),y=(E=e.gain)!=null?E:1,g=e.dash||0,p=t*14/fe;for(let w=0,v=0,V=0;w<m;w++,v+=3,V+=6){let L=a[w];if(L<0)n[V]=r[v],n[V+1]=r[v+1],n[V+2]=r[v+2],n[V+3]=o[v],n[V+4]=o[v+1],n[V+5]=o[v+2];else{let U=x[L],R=r[v],_=r[v+1],I=r[v+2];n[V]=U[0]*R+U[4]*_+U[8]*I+U[12],n[V+1]=U[1]*R+U[5]*_+U[9]*I+U[13],n[V+2]=U[2]*R+U[6]*_+U[10]*I+U[14],R=o[v],_=o[v+1],I=o[v+2],n[V+3]=U[0]*R+U[4]*_+U[8]*I+U[12],n[V+4]=U[1]*R+U[5]*_+U[9]*I+U[13],n[V+5]=U[2]*R+U[6]*_+U[10]*I+U[14]}let N=c[w]*y;if(g&&De(((r[v]+o[v])*.45+(r[v+1]+o[v+1])*.55+(r[v+2]+o[v+2])*.35)/g)>.6&&(N=0),l[w]!==0&&N>0){let U=De(h[w]/u[w]-p*l[w]+f[w]*.371)-.5;N+=N*1.6*Math.exp(-(U*U)/.0032)}s[w]=N}}},rn=(i,t,e=0,n=0,s=0)=>[d(e-i/2,n-t/2,s),d(e+i/2,n-t/2,s),d(e+i/2,n+t/2,s),d(e-i/2,n+t/2,s)],qe=(i,t,e,n=0,s=0,r=0,o=5)=>mi(i,t,e,o).map(a=>a.add(d(n,s,r))),Vn=(i,t,e,n=0)=>[d(i-.5*e,t+.02*e,n),d(i-.12*e,t-.36*e,n),d(i+.55*e,t+.42*e,n)];function Hu(i,t,e,n,s={},r=0,o=0,a=0){for(let c of[-1,1])for(let l of[-1,1]){let h=d(r+c*t/2,o+l*e/2,a);i.path([h.clone().add(d(-c*n,0,0)),h,h.clone().add(d(0,-l*n,0))],s)}return i}function Ll(i,t,e,n,s,r={},o=d()){for(let a of[-1,1])for(let c of[-1,1])for(let l of[-1,1]){let h=d(o.x+a*t,o.y+c*e,o.z+l*n);i.path([h.clone().add(d(-a*s,0,0)),h,h.clone().add(d(0,-c*s,0))],r),i.path([h,h.clone().add(d(0,0,-l*s))],r)}return i}function gi(i,t,e,n,s={},r=d(0,1,0)){let o=e.clone().normalize(),a=d().crossVectors(o,d(0,0,1));return a.lengthSq()<1e-6&&a.copy(r),a.normalize(),i.path([t.clone().addScaledVector(o,-n).addScaledVector(a,n*.55),t,t.clone().addScaledVector(o,-n).addScaledVector(a,-n*.55)],s),i}function Dl(i,t,e){let n=new Map;for(let s=0;s<t;s++){let r=i[s%i.length],o=Math.floor(e()*r.n),a=e(),c=r.o[o]<0?null:r.objs[r.o[o]];if(r.w[o]<=0){s--;continue}n.has(c)||n.set(c,[]),n.get(c).push(re(r.A[o*3],r.B[o*3],a),re(r.A[o*3+1],r.B[o*3+1],a),re(r.A[o*3+2],r.B[o*3+2],a))}return[...n.entries()].map(([s,r])=>({obj:s,pts:new Float32Array(r)}))}var br=(i,t,e,n=.02,s=0,r=0,o=0)=>{let a=new Float32Array(i*3);for(let c=0;c<i;c++){let l=e()*pe,h=Math.sqrt(re(s*s/(t*t),1,e()))*t;a[c*3]=r+Math.cos(l)*h,a[c*3+1]=n,a[c*3+2]=o+Math.sin(l)*h}return a};function Ui(i,t,e,n={}){let{frac:s=.62,amp:r=.5,floorR:o=5.4,floorAmp:a=.22,cx:c=0,cz:l=0,extra:h=null}=n,f=new as(i);h&&h(f);let u=Math.min(f.left(),Math.round(i*s));for(let m of Dl(e,u,t))f.add(m.pts,r,m.obj);return f.add(br(f.left(),o,t,.02,.6,c,l),a),f}var Ul=i=>{let t=new _r;return i.forEach((e,n)=>n?t.lineTo(e.x,e.y):t.moveTo(e.x,e.y)),t.closePath(),new zo(t)};var Nl=`
varying vec2 vUv;
void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy,0.0,1.0); }
`,i_=`
float hash21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x), mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.2); a*=0.5; } return s; }
`,Gu=`
precision highp float;
varying vec2 vUv;
uniform float uLoop; uniform float uAspect; uniform vec3 uPoolA; uniform vec3 uPoolB; uniform float uLift; uniform float uRib;
${i_}
void main(){
  vec2 p=(vUv-0.5)*vec2(uAspect,1.0);
  vec2 tc=vec2(cos(uLoop),sin(uLoop));
  vec2 q=vec2(fbm(p*1.05+tc*0.55), fbm(p*1.05+vec2(5.2,1.3)-tc.yx*0.55));
  vec2 r=vec2(fbm(p*1.35+q*1.9+tc*0.3+vec2(1.7,9.2)), fbm(p*1.35+q*1.9-tc*0.3+vec2(8.3,2.8)));
  float f=fbm(p*1.15+r*2.1);
  float L=0.008+0.62*pow(f,2.3)+0.10*r.x*r.x*r.x;
  // drifting light pools (mesh gradient anchors)
  vec2 a=uPoolA.xy-p; vec2 b=uPoolB.xy-p;
  L+=uPoolA.z*exp(-dot(a,a)/0.22)*(0.35+1.1*f);
  L+=uPoolB.z*exp(-dot(b,b)/0.34)*(0.35+1.1*r.y);
  // liquid contour hairlines riding the same field
  float g=f*7.0+r.x*2.0;
  float w=fwidth(g)*1.2;
  float iso=abs(fract(g)-0.5);
  float line=1.0-smoothstep(0.0,w,iso);
  L+=line*0.075*smoothstep(0.22,0.6,f);
  float s1=sin(p.y*2.3+p.x*0.9+r.x*2.8+q.y*1.6+tc.x*1.1);
  float rib=pow(0.5+0.5*s1,9.0);
  L+=rib*uRib*smoothstep(0.15,0.65,f+0.15);
  L+=uLift;
  gl_FragColor=vec4(vec3(L),1.0);
}
`,Wu=`
varying vec3 vW;
void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }
`,Xu=`
precision highp float;
varying vec3 vW;
uniform float uGrid; uniform float uDots; uniform vec2 uCenter; uniform float uPingR; uniform float uPingA; uniform float uSpot; uniform vec3 uCam; uniform float uLines;
float gridLine(vec2 c){ vec2 g=abs(fract(c-0.5)-0.5)/fwidth(c); return 1.0-min(min(g.x,g.y),1.0); }
void main(){
  vec2 c=vW.xz;
  float fw=max(fwidth(c.x),fwidth(c.y));
  float lod=clamp(1.0-fw*1.6,0.0,1.0);
  float lod5=clamp(1.0-fw*0.32,0.0,1.0);
  float l1=gridLine(c)*lod;
  float l5=gridLine(c/5.0)*lod5;
  float dist=length(c-uCenter);
  float fade=exp(-dist*dist/260.0);
  // dot matrix at half-unit intersections (PCB feel)
  vec2 dc=abs(fract(c*2.0-0.5)-0.5)/fwidth(c*2.0);
  float dots=(1.0-smoothstep(0.6,1.8,length(dc)))*lod;
  float rr=dist-uPingR;
  float ping=exp(-rr*rr/0.035)*uPingA;
  float spot=exp(-dist*dist/9.0)*uSpot;
  // uLines 0: no grid at all, only a soft pool of tone under the scene (the white page)
  float L=((l1*0.07+l5*0.2)*uGrid*fade + dots*uDots*0.22*fade)*uLines + ping*(0.35+l1*0.5*uLines)*lod5 + spot*(0.06+0.10*l1*uLines);
  gl_FragColor=vec4(vec3(L),1.0);
}
`,qu=`
varying vec3 vN; varying vec3 vV;
void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }
`,Yu=`
precision highp float;
varying vec3 vN; varying vec3 vV;
uniform float uOpacity; uniform float uBase; uniform float uRim; uniform float uKey; uniform float uInk;
void main(){
  vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n;
  float f=pow(1.0-abs(dot(n,normalize(vV))),2.4);
  float d=max(dot(n,normalize(vec3(-0.45,0.8,0.4))),0.0);
  float L=uBase+uRim*f+uKey*d*d;
  // ink on paper: more ink means darker, so faces turned away from the light take the tone
  if(uInk>0.5){ float w=dot(n,normalize(vec3(-0.45,0.8,0.4)))*0.5+0.5; L=uBase+uRim*f+uKey*pow(1.0-w,1.4); }
  gl_FragColor=vec4(vec3(L),uOpacity);
}
`,Fl=`
uniform vec3 uSig; uniform float uMix; uniform float uLoop; uniform float uT; uniform float uFocus; uniform float uAperture; uniform float uPx; uniform float uSize; uniform float uGain; uniform float uMaxCoc;
attribute vec3 posA; attribute vec3 posB; attribute float ampA; attribute float ampB; attribute vec4 rnd;
varying float vI; varying float vSoft;
vec3 flow(vec3 q){ return vec3(sin(q.y*1.3+q.z*0.7), sin(q.z*1.1+q.x*0.9+1.7), sin(q.x*1.2+q.y*0.8+3.1)); }
void main(){
  float sx=clamp(length(posA-uSig)/10.0,0.0,1.0);
  float d=0.7*sx+0.3*rnd.x;
  float p=clamp((uMix-d*0.5)/0.5,0.0,1.0);
  float e=p*p*p*(p*(p*6.0-15.0)+10.0);
  vec3 pos=mix(posA,posB,e);
  float arc=sin(3.14159265*p);
  vec3 q=pos*0.24+rnd.yzw*0.45;
  pos+=flow(q+uT*0.4)*arc*(0.55+0.5*rnd.y)*0.62;
  pos.y+=arc*0.3*(rnd.z-0.3);
  pos+=0.012*vec3(sin(uLoop*3.0+rnd.y*40.0),sin(uLoop*4.0+rnd.z*40.0),sin(uLoop*2.0+rnd.w*40.0));
  vec4 mv=modelViewMatrix*vec4(pos,1.0);
  float z=max(-mv.z,0.2);
  float coc=min(abs(z-uFocus)*uAperture,uMaxCoc);
  float base=uSize*(0.55+0.95*rnd.w*rnd.w)*uPx/z;
  float size=base+coc+arc*0.5;
  float amp=mix(ampA,ampB,e);
  float energy=(base*base)/(size*size);
  float tw=0.78+0.22*sin(uLoop*(4.0+floor(rnd.x*5.0))+rnd.y*50.0);
  float I=uGain*amp*mix(energy,1.0,0.10)*tw*(1.0+arc*0.2);
  float ps=max(size,1.3);
  I*=min(1.0,(size*size)/(1.3*1.3));
  vI=I; vSoft=clamp(2.2/ps,0.10,1.0);
  gl_PointSize=ps;
  gl_Position=projectionMatrix*mv;
  gl_Position.z-=0.0012*gl_Position.w;
}
`,Ol=`
precision highp float;
varying float vI; varying float vSoft;
void main(){
  float r=length(gl_PointCoord-0.5)*2.0;
  float a=1.0-smoothstep(1.0-vSoft,1.0,r);
  a*=1.0+0.35*smoothstep(0.55,0.95,r)*(1.0-vSoft); // bokeh rim
  gl_FragColor=vec4(vec3(vI*a),1.0);
}
`,Zu=`
precision highp float;
uniform float uI;
void main(){ gl_FragColor=vec4(vec3(uI),1.0); }
`,Ju=`
void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }
`,$u=`
precision highp float;
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh;
void main(){
  vec3 c=texture2D(tSrc,vUv+uTexel*vec2(-0.5,-0.5)).rgb+texture2D(tSrc,vUv+uTexel*vec2(0.5,-0.5)).rgb+texture2D(tSrc,vUv+uTexel*vec2(-0.5,0.5)).rgb+texture2D(tSrc,vUv+uTexel*vec2(0.5,0.5)).rgb;
  c*=0.25;
  float L=c.r;
  float k=max(L-uThresh,0.0);
  gl_FragColor=vec4(vec3(uThresh>0.0? k*k/(k+0.25)+k*0.35 : L),1.0);
}
`,Ku=`
precision highp float;
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uCap;
void main(){
  // the least of five taps: thin strokes fall away, only filled areas cast a shadow
  float c=min(texture2D(tSrc,vUv).r,uCap);
  c=min(c,texture2D(tSrc,vUv+uTexel*vec2(-2.5,-2.5)).r); c=min(c,texture2D(tSrc,vUv+uTexel*vec2(2.5,-2.5)).r);
  c=min(c,texture2D(tSrc,vUv+uTexel*vec2(-2.5,2.5)).r); c=min(c,texture2D(tSrc,vUv+uTexel*vec2(2.5,2.5)).r);
  gl_FragColor=vec4(vec3(smoothstep(0.02,uCap,c)),1.0);
}
`,ju=`
precision highp float;
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uDir;
void main(){
  vec3 c=texture2D(tSrc,vUv).rgb*0.2270270;
  c+=(texture2D(tSrc,vUv+uDir*1.3846154).rgb+texture2D(tSrc,vUv-uDir*1.3846154).rgb)*0.3162162;
  c+=(texture2D(tSrc,vUv+uDir*3.2307692).rgb+texture2D(tSrc,vUv-uDir*3.2307692).rgb)*0.0702703;
  gl_FragColor=vec4(c,1.0);
}
`,Qu=`
precision highp float;
varying vec2 vUv; uniform sampler2D tScene; uniform sampler2D tB1; uniform sampler2D tB2; uniform sampler2D tB3; uniform sampler2D tB4; uniform float uBloom; uniform vec2 uStreak;
void main(){
  float s=texture2D(tScene,vUv).r;
  float b=texture2D(tB1,vUv).r*0.6+texture2D(tB2,vUv).r*0.7+texture2D(tB3,vUv).r*0.7+texture2D(tB4,vUv).r*0.55;
  gl_FragColor=vec4(vec3(s+b*uBloom),1.0);
}
`,td=`
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }
`,ed=`
precision highp float;
varying vec2 vUv; uniform sampler2D tBlur; uniform vec2 uRes; uniform vec2 uSize; uniform float uRad; uniform float uOp;
float sdRR(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }
void main(){
  vec2 p=(vUv-0.5)*uSize;
  float d=sdRR(p,uSize*0.5,uRad);
  float aa=fwidth(d);
  float m=1.0-smoothstep(-aa,aa,d);
  float border=1.0-smoothstep(0.0,aa*1.6,abs(d+aa*1.2));
  float b=texture2D(tBlur,gl_FragCoord.xy/uRes).r;
  float sheen=0.05*smoothstep(0.0,1.0,vUv.y)+0.035*smoothstep(0.75,0.2,length(vUv-vec2(0.15,0.9)));
  float L=b*1.15+0.055+sheen;
  L=mix(L,0.95,border*0.75);
  gl_FragColor=vec4(vec3(L),m*uOp);
}
`,nd=`
precision highp float;
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uRes; uniform float uFrame; uniform float uGrain; uniform float uVig; uniform float uExposure; uniform float uMono; uniform float uLight; uniform float uPaper; uniform sampler2D tSig; uniform sampler2D tShadow; uniform float uShadow; uniform vec2 uShOff; uniform float uEdge; uniform float uTop; uniform float uSoft;
float hash(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
vec3 pal(float t){
  vec3 c0=vec3(15.,15.,31.)/255.;    // ink   #0F0F1F
  vec3 c1=vec3(36.,34.,88.)/255.;    //       #252258
  vec3 c2=vec3(64.,62.,142.)/255.;   // brand #403E8E
  vec3 c3=vec3(109.,110.,181.)/255.; // lilac #6D6EB5
  vec3 c4=vec3(169.,170.,230.)/255.; //       #A9AAE6
  vec3 c5=vec3(217.,218.,242.)/255.; //       #D9DAF2
  vec3 c6=vec3(252.,252.,253.)/255.; // paper #FCFCFD
  vec3 c=mix(c0,c1,smoothstep(0.0,0.20,t));
  c=mix(c,c2,smoothstep(0.20,0.40,t));
  c=mix(c,c3,smoothstep(0.40,0.60,t));
  c=mix(c,c4,smoothstep(0.60,0.78,t));
  c=mix(c,c5,smoothstep(0.78,0.90,t));
  c=mix(c,c6,smoothstep(0.90,1.0,t));
  return c;
}
// paper theme: white page, drawings in the brand's indigo ink, solids in pale lilac
vec3 palP(float t){
  vec3 c0=vec3(1.0);
  vec3 c1=vec3(240.,240.,252.)/255.;
  vec3 c2=vec3(224.,224.,246.)/255.; // lilac-soft
  vec3 c3=vec3(176.,176.,232.)/255.; // #B0B0E8
  vec3 c4=vec3(109.,110.,181.)/255.; // lilac #6D6EB5
  vec3 c5=vec3(64.,62.,142.)/255.;   // brand #403E8E
  vec3 c6=vec3(15.,15.,31.)/255.;    // the headline's ink #0F0F1F
  vec3 c=mix(c0,c1,smoothstep(0.0,0.10,t));
  c=mix(c,c2,smoothstep(0.10,0.24,t));
  c=mix(c,c3,smoothstep(0.24,0.44,t));
  c=mix(c,c4,smoothstep(0.44,0.60,t));
  c=mix(c,c5,smoothstep(0.60,0.74,t));
  c=mix(c,c6,smoothstep(0.74,0.97,t));
  return c;
}
// edge-to-edge white film: the v3 drawing in soft lilac ink \u2014 nothing darker than the brand indigo
vec3 palS(float t){
  vec3 c0=vec3(1.0);
  vec3 c1=vec3(245.,245.,253.)/255.;
  vec3 c2=vec3(234.,234.,250.)/255.; // fills
  vec3 c3=vec3(200.,200.,240.)/255.;
  vec3 c4=vec3(163.,162.,224.)/255.; // secondary lines #A3A2E0
  vec3 c5=vec3(116.,115.,203.)/255.; // primary lines
  vec3 c6=vec3(92.,91.,186.)/255.;   // strongest #5C5BBA \u2014 still lighter than the link colour #403E8E
  vec3 c=mix(c0,c1,smoothstep(0.0,0.08,t));
  c=mix(c,c2,smoothstep(0.08,0.22,t));
  c=mix(c,c3,smoothstep(0.22,0.40,t));
  c=mix(c,c4,smoothstep(0.40,0.56,t));
  c=mix(c,c5,smoothstep(0.56,0.76,t));
  c=mix(c,c6,smoothstep(0.76,0.98,t));
  return c;
}
void main(){
  float L=texture2D(tSrc,vUv).r*uExposure;
  vec2 d=(vUv-0.5)*vec2(1.12,1.0);
  L*=1.0-uVig*smoothstep(0.30,0.92,length(d));
  L=1.0-exp(-L*1.25);
  float g=hash(gl_FragCoord.xy+vec2(uFrame*37.0,uFrame*91.0))+hash(gl_FragCoord.xy*1.7+vec2(uFrame*13.0,7.0))-1.0;
  L+=g*uGrain*(0.55+0.45*(1.0-L));
  L=clamp(L,0.0,1.0);
  vec3 c=pal(L);
  if(uLight>0.5){
    // light theme: the hero's own treatment baked in (greyscale, contrast 1.18, brightness 1.06, screen #8B8DCF, multiply #E9E9F8)
    float g=dot(c,vec3(0.2126,0.7152,0.0722));
    g=clamp((g-0.5)*1.18+0.5,0.0,1.0);
    g=clamp(g*1.06,0.0,1.0);
    vec3 scr=1.0-(1.0-g)*(1.0-vec3(139.,141.,207.)/255.);
    c=scr*vec3(233.,233.,248.)/255.;
  }
  if(uTop>0.5){ c=mix(c,vec3(1.0),smoothstep(0.72,0.97,vUv.y)); } // edge-to-edge band: the field dissolves into the white page above it
  if(uPaper>0.5){
    c=uSoft>0.5?palS(L):palP(L);
    // soft drop shadow: blurred coverage of the solids, shifted down, laid only on the open page
    float sh=texture2D(tShadow,vUv+uShOff).r;
    float open=1.0-smoothstep(0.05,0.12,L);
    c*=mix(vec3(1.0),vec3(188.,190.,232.)/255.,clamp(sh*uShadow,0.0,1.0)*open);
    float s=clamp(texture2D(tSig,vUv).r*1.25,0.0,1.0); // the signal, in the site's orange accent
    c=mix(c,vec3(239.,112.,61.)/255.,s);
    // the film dissolves into the page at its borders: no hard edge wherever it is placed
    float ed=smoothstep(0.0,0.03,vUv.x)*smoothstep(1.0,0.97,vUv.x)*smoothstep(0.0,0.05,vUv.y)*smoothstep(1.0,0.90,vUv.y);
    if(uEdge>1.5) ed=smoothstep(0.0,0.05,vUv.y)*smoothstep(0.91,0.77,vUv.y); // edge to edge: open left and right, soft above and below
    c=mix(vec3(1.0),c,mix(1.0,ed,min(uEdge,1.0)));
  }
  if(uMono>0.5) c=vec3(L);
  gl_FragColor=vec4(c,1.0);
}
`,id="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",sd=`
precision highp float; varying vec2 vUv; uniform float uOp; uniform float uK;
void main(){ vec2 q=(vUv-0.5)*2.0; float r=length(q); float a=smoothstep(1.0,0.15,r); gl_FragColor=vec4(vec3(a*a*uK*uOp),1.0); }
`;function od(i){let{scene:t,LW:e,bodyMat:n,setBody:s,rng:r,pick:o}=i,a=[],c=[],l=[],h=n(.03,.12,.05),f=(T,S,M,A=null)=>{let D=new ce(A?Ul(A):new On(S,M),h);D.position.z=-.012,T.add(D),c.push(D)},u=(T,S,M,A,D=.5)=>T.path([d(S,M,0),d(S+A,M,0)],{w:D}),m=(T,S=.06)=>(l.push({G:T,y:T.position.y,ph:r()*pe,amp:S}),T),x=m(i.group(t,...o(i.WIDE?[-3.55,2.6,.5,.3]:[-2.75,2.6,.5,.3],[-2.3,3.7,.3,.22]))),y=1.75,g=2.35,p=0;{let T=new Yt,S=y,M=g,A=.26,D=-S/2+.17;T.path([d(-S/2,-M/2,0),d(S/2,-M/2,0),d(S/2,M/2-A,0),d(S/2-A,M/2,0),d(-S/2,M/2,0)],{closed:!0,w:1}),T.path([d(S/2-A,M/2,0),d(S/2-A,M/2-A,0),d(S/2,M/2-A,0)],{w:.7}),u(T,D,M/2-.24,.72,1.1),u(T,D,M/2-.36,.4,.45);let H=M/2-.62;for(let it=0;it<3;it++){T.path(rn(.075,.075,D+.04,H),{closed:!0,w:.85});for(let gt=0;gt<3;gt++)u(T,D+.17,H-gt*.115,(S-.52)*(gt===2?.45+.3*r():.86+.14*r()),gt===0?.7:.48);it===1&&(p=H-.115),H-=.46}u(T,D,-M/2+.22,.7,.6);let ot=[];for(let it=0;it<=26;it++){let gt=it/26;ot.push(d(D+.04+gt*.6,-M/2+.3+.085*Math.sin(gt*15)*(1-gt*.55)+.05*Math.sin(gt*4.2),0))}T.path(ot,{w:1});let et=d(S/2-.36,-M/2+.34,0);T.path(Ht(et,.2,28,"z"),{closed:!0,w:.9}),T.path(Ht(et,.13,20,"z"),{closed:!0,w:.5});for(let it=0;it<12;it++){let gt=it/12*pe;T.path([d(et.x+Math.cos(gt)*.15,et.y+Math.sin(gt)*.15,0),d(et.x+Math.cos(gt)*.18,et.y+Math.sin(gt)*.18,0)],{w:.6})}T.path(Vn(et.x,et.y,.12),{w:1}),a.push([x,T]),f(x,S,M,[d(-S/2,-M/2,0),d(S/2,-M/2,0),d(S/2,M/2-A,0),d(S/2-A,M/2,0),d(-S/2,M/2,0)])}let E=new Yt;E.path(qe(y-.2,.44,.05,0,p,.004),{closed:!0,w:1.5,u0:0,u1:.8}),E.path([d(-y/2+.02,p-.22,.004),d(-y/2+.02,p+.22,.004)],{w:2.2,u0:0,u1:.3}),i.accent(E,x,e*1.2);let w=i.dyn(6,e*1.3),v=m(i.group(t,...o(i.WIDE?[-5.35,3.95,-.9,.42]:[-4.45,3.95,-.9,.42],[-2.5,1.1,-.3,.3])));{let T=new Yt,S=1.6,M=1.95,A=-S/2+.14,D=S/2-.14;T.path(rn(S,M),{closed:!0,w:1}),u(T,A,M/2-.22,.5,1.1);for(let it=0;it<4;it++){let gt=D-.42+it*.11,Pt=[.1,.17,.13,.24][it];T.path([d(gt,M/2-.38,0),d(gt,M/2-.38+Pt,0),d(gt+.06,M/2-.38+Pt,0),d(gt+.06,M/2-.38,0)],{w:.8})}let H=M/2-.5,ot=.19;T.path([d(A,H,0),d(D,H,0)],{w:.85});for(let it=1;it<=5;it++){let gt=H-it*ot;T.path([d(A,gt,0),d(D,gt,0)],{w:.26}),u(T,A+.04,gt+ot/2,.3+.3*r(),.5);let Pt=.16+.2*r();u(T,D-.04-Pt,gt+ot/2,Pt,.62)}for(let it of[A+.78,D-.46])T.path([d(it,H,0),d(it,H-5*ot,0)],{w:.22});let et=H-5*ot-.05;T.path([d(A,et,0),d(D,et,0)],{w:.85}),u(T,A+.04,et-.13,.3,.9),u(T,D-.5,et-.13,.46,1.25),a.push([v,T]),f(v,S,M)}let V=m(i.group(t,...o(i.WIDE?[-5.45,1.35,.3,.36]:[-4.5,1.35,.3,.36],[-.3,.45,.4,.15])));{let T=new Yt,S=1.8,M=1.15,A=-S/2+.16;T.path(qe(S,M,.09),{closed:!0,w:1});let D=d(A+.24,.12,0);T.path(Ht(D,.26,30,"z"),{closed:!0,w:.55}),T.path(Ht(D.clone().add(d(0,.07,0)),.095,18,"z"),{closed:!0,w:1}),T.path(Ht(D.clone().add(d(0,-.24,0)),.2,14,"z",.42,Math.PI-.42),{w:1}),u(T,A+.62,.27,.66,1.1),u(T,A+.62,.13,.44,.5),u(T,A+.62,.01,.56,.5);for(let H=0;H<3;H++)T.path(qe(.42,.15,.07,A+.21+H*.5,-.36,0,3),{closed:!0,w:.7});a.push([V,T]),f(V,S,M,qe(S,M,.09))}let L=m(i.group(t,...o(i.WIDE?[-2.55,.66,1.3,.22]:[-2,.66,1.3,.22],[1.8,.6,.5,-.1])),.04);{let T=new Yt,S=(M,A,D=1)=>{T.path(qe(.44*D,.24*D,.06*D,M,A,0,3),{closed:!0,w:.85}),T.path(Ht(d(M-.12*D,A,0),.05*D,10,"z"),{closed:!0,w:.8}),u(T,M-.03*D,A,.17*D,.6)};S(0,.5,1.15),T.path([d(0,.36,0),d(0,.2,0)],{w:.7}),T.path([d(-.72,.2,0),d(.72,.2,0)],{w:.7});for(let M of[-.72,0,.72])T.path([d(M,.2,0),d(M,.07,0)],{w:.7}),S(M,-.05);T.path([d(.72,-.17,0),d(.72,-.3,0)],{w:.6}),T.path([d(.4,-.3,0),d(1.04,-.3,0)],{w:.6});for(let M of[.4,1.04])T.path([d(M,-.3,0),d(M,-.4,0)],{w:.6}),S(M,-.5,.8);a.push([L,T])}let N=o(d(.35,2.7,0),d(.1,2.65,.2)),U=o(1.42,1.12),R=i.group(t,N.x,N.y,N.z);R.rotation.z=.3,R.scale.setScalar(o(1.22,.95));let _=[0,1,2,3].map(()=>{let T=new se;return R.add(T),T});{[.6,.86,1.12].forEach((S,M)=>{let A=new Yt,D=new ge().makeRotationX(1.2+M*.5).multiply(new ge().makeRotationY(M*.9));A.path(Ht(d(),S,64,"z"),{closed:!0,w:.75-M*.14,m:D,...M===2?{dash:.2,gap:.12}:{}});for(let H=0;H<3+M;H++){let ot=H/(3+M)*pe+M;A.path(Ht(d(Math.cos(ot)*S,Math.sin(ot)*S,0),.045,8,"z"),{closed:!0,w:1.1,m:D})}a.push([_[M],A])});let T=new Yt;T.edges(new Sr(.34,0),{w:.9,angle:1}),T.edges(new Sr(.17,0),{w:.6,angle:1}),a.push([_[3],T])}let I=m(i.group(t,...o(i.WIDE?[4.75,2.7,.3,-.3]:[3.7,2.7,.3,-.3],[2.45,3.55,.3,-.2])),.04);I.scale.setScalar(o(1,.72));let O=2.3,J=.62,Y=[1.41,.47,-.47,-1.41],ct=-O/2+.3,st=[];{let T=new Yt;Y.forEach((S,M)=>{T.path(qe(O,J,.1,0,S,0),{closed:!0,w:1}),T.path(qe(.22,.22,.04,ct,S,0,2),{closed:!0,w:.95}),u(T,ct+.3,S+.08,.78+.25*r(),.95),u(T,ct+.3,S-.09,.5+.3*r(),.45);let A=O/2-.36;if(M===0&&(T.path(Ht(d(A-.03,S+.03,0),.105,18,"z"),{closed:!0,w:.95}),T.path([d(A+.045,S-.045,0),d(A+.14,S-.14,0)],{w:1.1})),M===1){let ot=[d(A-.12,S-.09,0),d(A+.12,S-.09,0),d(A,S+.11,0)];ot.forEach((et,it)=>{T.path(Ht(et,.04,8,"z"),{closed:!0,w:1}),T.path([et.clone().lerp(ot[(it+1)%3],.24),et.clone().lerp(ot[(it+1)%3],.76)],{w:.7})})}if(M===2&&(T.path(rn(.26,.24,A,S),{closed:!0,w:.9}),T.path([d(A-.13,S+.04,0),d(A+.13,S+.04,0)],{w:.6}),T.path([d(A-.03,S+.12,0),d(A-.03,S-.12,0)],{w:.6}),T.path([d(A-.13,S-.04,0),d(A+.13,S-.04,0)],{w:.4})),M===3&&(T.path([d(A-.15,S-.01,0),d(A+.16,S+.12,0),d(A+.03,S-.15,0),d(A-.02,S-.05,0)],{closed:!0,w:.95}),T.path([d(A-.02,S-.05,0),d(A+.16,S+.12,0)],{w:.6})),M<3){let ot=S-J/2-.05,et=Y[M+1]+J/2+.05;T.path([d(ct,ot,0),d(ct,et,0)],{w:.7,pulse:2}),gi(T,d(ct,et,0),d(0,-1,0),.07,{w:.9})}let D=new Yt;D.path(Vn(ct,S,.19,.004),{w:2}),st.push(i.accent(D,I,e*1.35));let H=new ce(Ul(qe(O,J,.1)),h);H.position.set(0,S,-.012),I.add(H),c.push(H)}),T.lam=1.2,a.push([I,T])}let mt=new Yt;{let T=d(O/2-.1,Y[3]-.52,.004);mt.path(Ht(T,.2,30,"z",Math.PI/2,Math.PI/2+pe),{w:1.6,u0:0,u1:.7}),mt.path(Vn(T.x,T.y,.2,.004),{w:2,u0:.6,u1:1}),i.accent(mt,I,e*1.3)}t.updateMatrixWorld(!0);let K=[],St={};{let T=new Yt,S=(A,D,H)=>A.localToWorld(d(D,H,.01));St.clause=S(x,y/2-.12,p),[[St.clause,.5],[S(v,.8,-.2),.9],[S(V,.9,.1),-.5],[S(L,.5,.62),-.9]].forEach(([A,D],H)=>{let ot=A.clone().sub(N).normalize(),et=N.clone().addScaledVector(ot,U),it=ei(A,A.clone().lerp(et,.5).add(d(0,D,.5)),et,26);T.path(it,{w:H===0?.6:.42,pulse:2,dash:.13,gap:.09}),K.push(new zn(it))}),St.box=Y.map(A=>S(I,ct,A)),Y.forEach((A,D)=>{let H=S(I,-O/2-.05,A),ot=H.clone().sub(N).normalize(),et=N.clone().addScaledVector(ot,U),it=ei(et,et.clone().lerp(H,.5).add(d(0,(D-1.5)*-.22,.45)),H,22);T.path(it,{w:D===0?.6:.4,pulse:-2,dash:.13,gap:.09}),K.push(new zn(it)),gi(T,H,it[it.length-1].clone().sub(it[it.length-3]),.09,{w:.9})}),T.lam=2,a.push([null,T])}let Lt=(T,S,M)=>Ae($t(S,M,T)),W=[1.95,2.4,2.85,3.3],_t=null;return{label:"ENTERPRISE AI",cam:[d(-.6,2.75,12.7),d(0,2.5,0)],floor:[.5,0,0],pose(T,S,M){for(let D of l)D.G.position.y=D.y+D.amp*Math.sin(M*4+D.ph);_[0].rotation.z=M*3,_[1].rotation.z=-M*2,_[2].rotation.z=M,_[3].rotation.set(M*2,M*3,0),s(h,c,qt(.58,.95,T)*(1-qt(3.62,3.9,T)));let A=kn($t(3.6,3.95,T));E.set(Ue($t(.85,1.35,T)),A,.85+.15*Math.sin(M*70)),st.forEach((D,H)=>D.set(Ue($t(W[H]-.05,W[H]+.22,T)),A,1)),mt.set(Ue($t(3.3,3.75,T)),kn($t(3.8,4,T)),1)},post(T){w.begin();let S=qt(.5,.65,T)*(1-qt(1.05,1.3,T));if(S>.001){let M=re(g/2-.1,p,Ae($t(.5,1.1,T)));for(let A=0;A<3;A++)w.seg(x.localToWorld(d(-y/2-.08,M+A*.05,.01)),x.localToWorld(d(y/2+.08,M+A*.05,.01)),S*[2,.6,.25][A])}w.end()},blocks(T,S){let M=new Ke;for(let[D,H]of a)M.add(H,D);let A=M.build(T*2,S);return this.used=M.used,_t=A.split(),_t},style:()=>({gain:1}),shape(T,S){return Ui(T,S,_t,{frac:.55,amp:.5,extra:M=>{K.forEach(A=>{let D=Math.round(T*.02),H=new Float32Array(D),ot=new Float32Array(D*3);for(let et=0;et<D;et++){H[et]=S();for(let it=0;it<3;it++)ot[et*3+it]=(S()-.5)*.06}M.hook(M.add(new Float32Array(D*3),.6),(et,it,gt)=>{A.at(De(H[it]+et*7/fe),gt),gt.x+=ot[it*3],gt.y+=ot[it*3+1],gt.z+=ot[it*3+2]})})}})},sig(T){if(T<1.1)return St.clause.clone();if(T<1.6)return K[0].at(Lt(T,1.1,1.6),d());if(T<W[0])return K[4].at(Lt(T,1.6,W[0]-.08),d()).lerp(St.box[0],qt(W[0]-.12,W[0],T));for(let S=0;S<3;S++)if(T<W[S+1])return St.box[S].clone().lerp(St.box[S+1],Lt(T,W[S]+.12,W[S+1]));return St.box[3].clone()}}}var Bl=.9,Oe=1,Pe=.55;function ad(i){let{scene:t,LW:e,bodyMat:n,setBody:s,pick:r}=i,o=r(0,1.3),a=r(-6.8,-7.4),c=r(2.6,7.4),l=-2+o,h=-2.35+o,f=[-5.6,-4.3,-3,-1.7,-.4].map(T=>T+o),u=r([-5.6,-3.6,-.6,1,2.4],[-4.6,-2.6,1,2.8,4.6]),m=(T,S)=>f[T]+Bl*(S-2.5),x=T=>2.5+(h-f[T])/Bl,y=[],g=[],p=n(.02,.35,.08,.7),E=(T,S)=>{let M=new ce(S,p);return T.add(M),g.push(M),M},w=new Yt;for(let T of[-1,1]){w.path([d(a,Oe,T*Pe),d(c,Oe,T*Pe)],{w:.95}),w.path([d(a,Oe-.16,T*Pe),d(c,Oe-.16,T*Pe)],{w:.55});for(let S of u)w.path([d(S,Oe-.16,T*Pe),d(S,.01,T*Pe)],{w:.65}),w.path([d(S-.16,.01,T*Pe),d(S+.16,.01,T*Pe)],{w:.65});w.path(Ht(d(c,Oe-.08,T*Pe),.08,14,"z"),{closed:!0,w:.8})}for(let T of u)w.path([d(T,.45,-Pe),d(T,.45,Pe)],{w:.4});w.path([d(c,Oe,-Pe),d(c,Oe,Pe)],{w:.8}),E(t,new ue(c-a,.14,Pe*2).translate((a+c)/2,Oe-.075,0));let v=new se;t.add(v);{let T=new Yt;for(let S=a;S<c-.3;S+=.25)T.path([d(S,Oe+.004,-Pe),d(S,Oe+.004,Pe)],{w:.3});y.push([v,T])}let V=d(l,3.52,0);{for(let D of[-1,1])w.path([d(l,.01,D*1.05),d(l,4.35,D*1.05)],{w:.85}),w.path([d(l+.12,.01,D*1.05),d(l+.12,4.35,D*1.05)],{w:.45}),w.path([d(l-.2,.01,D*1.05),d(l+.32,.01,D*1.05)],{w:.7});w.path([d(l,4.35,-1.05),d(l,4.35,1.05)],{w:.85}),w.path([d(l+.12,4.35,-1.05),d(l+.12,4.35,1.05)],{w:.45}),w.path([d(l,4.2,-1.05),d(l,4.35,-.85)],{w:.5}),w.path([d(l,4.2,1.05),d(l,4.35,.85)],{w:.5});let T=new ue(.66,.42,.46).translate(l,4,0),S=new $e(.15,.17,.26,20).translate(l,3.66,0);w.edges(T,{w:1}),w.edges(S,{w:.9,angle:40}),E(t,T),E(t,S),w.path([d(l,4.21,0),d(l,4.35,0)],{w:.9}),w.path(Ht(d(l,3.5,0),.34,28),{closed:!0,w:.85}),w.path(Ht(d(l,3.5,0),.27,24),{closed:!0,w:.4}),w.path(Ht(d(l+.22,4,.232),.03,8,"z"),{closed:!0,w:1});let M=1.05,A=[d(l-M,Oe+.006,-Pe),d(l+M,Oe+.006,-Pe),d(l+M,Oe+.006,Pe),d(l-M,Oe+.006,Pe)];for(let D of A)w.path([V,D],{w:.42,dash:.12,gap:.09,pulse:1});w.path(A,{closed:!0,w:.75})}let L=i.dyn(8,e*1.2),N=f.map((T,S)=>{let M=new se;M.position.set(T,Oe,0),t.add(M);let A=new Yt,D=S%2===1,H=S===3,ot=M,et,it;if(D){ot=new se,M.add(ot),H&&(ot.rotation.z=-Math.PI/2,ot.position.set(-.36,.175,0),ot.rotation.y=0);let X=new $e(.17,.17,.44,18).translate(0,.22,0),nt=new $e(.07,.17,.14,18).translate(0,.51,0),Tt=new $e(.085,.085,.11,14).translate(0,.655,0);for(let pt of[X,nt,Tt])A.edges(pt,{w:.95,angle:40}),E(ot,pt);for(let pt of[-1,1])A.path([d(pt*.17,0,0),d(pt*.17,.44,0),d(pt*.07,.58,0),d(pt*.085,.6,0),d(pt*.085,.71,0)],{w:.9});A.path(Ht(d(0,.16,0),.172,18,"y",.3,Math.PI-.3),{w:.45}),A.path(Ht(d(0,.34,0),.172,18,"y",.3,Math.PI-.3),{w:.45}),et=H?.46:.25,it=H?.24:.42}else{let X=new ue(.66,.52,.56).translate(0,.26,0);A.edges(X,{w:1}),E(M,X),A.path([d(-.33,.4,.281),d(.33,.4,.281)],{w:.5}),A.path(rn(.3,.17,-.07,.2,.281),{closed:!0,w:.6}),A.path([d(-.16,.2,.281),d(.02,.2,.281)],{w:.5}),A.path([d(0,.52,-.28),d(0,.52,.28)],{w:.5}),et=.4,it=.33}y.push([ot,A]);let gt=new se;gt.position.y=it,M.add(gt);let Pt=new Yt;Ll(Pt,et,it,.34,.13,{w:H?1.5:1.15}),H&&Pt.path(rn(et*2,it*2,0,0,.34),{closed:!0,w:.7,dash:.07,gap:.05}),i.accent(Pt,gt,e*1.15);let B=new Yt,Zt=it*2+.38;B.path([d(0,it*2+.03,0),d(0,Zt-.11,0)],{w:.8,u0:0,u1:.3}),B.path(qe(.62,.22,.05,0,Zt,0,3),{closed:!0,w:1,u0:.25,u1:.8}),H?(B.path([d(-.24,Zt-.055,0),d(-.13,Zt+.055,0)],{w:1.9,u0:.7,u1:1}),B.path([d(-.24,Zt+.055,0),d(-.13,Zt-.055,0)],{w:1.9,u0:.7,u1:1})):B.path(Vn(-.19,Zt,.12),{w:1.7,u0:.7,u1:1}),B.path([d(-.05,Zt,0),d(.22,Zt,0)],{w:.8,u0:.6,u1:1});let $=new se;return M.add($),i.accent(B,$,e*1.1),{G:M,tagG:gt,br:Pt,tg:B,fallen:H,hy:it,at:x(S)}}),U=i.group(t,...r(i.WIDE?[1.25,4.15,.3,-.1]:[.85,4.15,.3,-.1],[-2.1,3.9,.3,.1]));{let T=new Yt,S=1.9,M=1.35;Hu(T,S,M,.2,{w:1}),T.path(qe(S-.16,M-.16,.06),{closed:!0,w:.35,dash:.09,gap:.07});let A=-.42,D=-.5,H=1.35,ot=it=>[d(A+it*.17*H,D,0),d(A+it*.17*H,D+.44*H,0),d(A+it*.07*H,D+.58*H,0),d(A+it*.085*H,D+.6*H,0),d(A+it*.085*H,D+.71*H,0)];T.path([...ot(-1),...ot(1).reverse()],{closed:!0,w:1}),T.path([d(A-.085*H,D+.6*H,0),d(A+.085*H,D+.6*H,0)],{w:.6});let et=A+.42;T.path([d(et,D,0),d(et,D+.71*H,0)],{w:.7});for(let it of[D,D+.71*H])T.path([d(et-.06,it,0),d(et+.06,it,0)],{w:.9});T.path(Ht(d(A,D+.655*H,0),.19,22,"z"),{closed:!0,w:.7,dash:.06,gap:.05});for(let[it,gt]of[[1,0],[-1,0],[0,1],[0,-1]])T.path([d(A+it*.13,D+.655*H+gt*.13,0),d(A+it*.25,D+.655*H+gt*.25,0)],{w:.8});for(let it=0;it<4;it++)T.path([d(.22,.36-it*.2,0),d(.22+[.52,.34,.46,.28][it],.36-it*.2,0)],{w:it===0?1:.5});T.path(rn(.5,.11,.47,-.42),{closed:!0,w:.6}),T.path([d(.24,-.42,0),d(.56,-.42,0)],{w:1.3}),y.push([U,T])}let R=r(i.WIDE?d(4.9,0,.5):d(3.8,0,.5),d(2.35,0,-1.3)),_=d(R.x,2.95,R.z+.14),I=i.group(t,R.x,0,R.z,-.34),O;{let T=new Yt;for(let A=0;A<5;A++){let D=A/5*pe+.3,H=d(Math.cos(D)*.6,.06,Math.sin(D)*.6);T.path([d(0,.14,0),H],{w:.8}),T.path(Ht(H.clone().setY(.06),.06,10,"x"),{closed:!0,w:.8})}for(let A of[-1,1])T.path([d(A*.035,.14,0),d(A*.035,4.42,0)],{w:.8});T.path([d(-.42,4.42,0),d(.42,4.42,0)],{w:.95});for(let A of[-1,1])T.path(Ht(d(A*.42,4.35,0),.07,10,"z",(A>0,-Math.PI/2),A>0?Math.PI/2:Math.PI*1.5).map(D=>D),{w:.8});T.path(qe(.46,.66,.12,-.42,3.9,.02),{closed:!0,w:.95}),T.path([d(-.62,3.82,.02),d(-.22,3.82,.02)],{w:.5});for(let A=0;A<3;A++)T.path([d(-.57,3.7-A*.1,.02),d(-.5,3.7-A*.1,.02)],{w:.5});T.path(ei(d(-.42,3.57,.02),d(-.5,2.6,.5),d(-.2,1.95,.2),16),{w:.6}),T.path(rn(.06,.16,-.42,3.42,.02),{closed:!0,w:.7});let S=new ue(1.42,1,.22).translate(0,2.95,.14);T.edges(S,{w:1}),E(I,S),T.path(qe(1.2,.66,.05,0,3.06,.252),{closed:!0,w:.75});for(let A=0;A<4;A++)T.path(Ht(d(-.5+A*.2,2.6,.252),.045,10,"z"),{closed:!0,w:.8});T.path(Ht(d(.48,2.6,.252),.075,14,"z"),{closed:!0,w:.9}),T.path([d(.48,2.6,.252),d(.53,2.65,.252)],{w:.8});for(let A=0;A<2;A++)T.path([d(.3,3.26-A*.24,.252),d(.52,3.26-A*.24,.252)],{w:1.3}),T.path([d(.3,3.17-A*.24,.252),d(.43,3.17-A*.24,.252)],{w:.5});T.path([d(-.52,2.86,.252),d(.2,2.86,.252)],{w:.3,dash:.05,gap:.04});let M=new ue(.78,.46,.3).translate(0,1.92,.17);T.edges(M,{w:.95}),E(I,M),T.path(rn(.34,.2,-.16,1.98,.322),{closed:!0,w:.7}),T.path([d(-.28,1.98,.322),d(-.06,1.98,.322)],{w:.9});for(let A=0;A<3;A++)T.path(Ht(d(.14+A*.09,2.03,.322),.03,8,"z"),{closed:!0,w:.8});T.path([d(.1,1.86,.322),d(.34,1.86,.322)],{w:.6}),T.path([d(-.39,1.78,.322),d(.39,1.78,.322)],{w:.4}),y.push([I,T]),O={x0:-.54,x1:.2,y:3.08,h:.2,z:.254}}let J=i.dyn(64,e*1.25,{},I),Y=new Yt;Ll(Y,.86,.66,.2,.2,{w:1.25},d(0,2.95,.14));let ct=new se;ct.position.set(0,2.95,.14),I.add(ct);{let T=new se;T.position.set(0,-2.95,-.14),ct.add(T),i.accent(Y,T,e*1.15)}let st=new Yt;st.path([d(.52,3.61,.34),d(.52,3.97-.11,.34)],{w:.8,u0:0,u1:.3}),st.path(qe(.62,.22,.05,.12+.4,3.97,.34,3),{closed:!0,w:1,u0:.25,u1:.8}),st.path(Vn(.12+.21,3.97,.12,.34),{w:1.7,u0:.7,u1:1}),st.path([d(.12+.35,3.97,.34),d(.12+.62,3.97,.34)],{w:.8,u0:.6,u1:1}),i.accent(st,I,e*1.1);let mt=i.dyn(60,e);y.push([null,w]),t.updateMatrixWorld(!0);let K=I.localToWorld(d(0,3,.26)),St=T=>.12*Math.exp(-((T-.18)**2)/.002)-.18*Math.exp(-((T-.34)**2)/4e-4)+1*Math.exp(-((T-.39)**2)/5e-4)-.3*Math.exp(-((T-.44)**2)/5e-4)+.22*Math.exp(-((T-.64)**2)/.004),Lt=(T,S,M)=>Ae($t(S,M,T)),W=(T,S)=>d(m(T,S),Oe+N[T].hy,.3),_t=null;return{label:"COMPUTER VISION",cam:[d(.7,3.2,12.6),d(-.3,2.3,0)],floor:[.9,0],pose(T,S,M){v.position.x=De(Bl*(T+20)/.25)*.25;let A=1-qt(3.65,3.95,T);N.forEach((H,ot)=>{H.G.position.x=m(ot,T);let et=qt(H.at,H.at+.12,T)*qt(.55,.8,T)*A,it=Ws($t(Math.max(H.at,.55),Math.max(H.at,.55)+.45,T));H.tagG.scale.setScalar(re(1.6,1,it)),H.br.set(1,0,et*(H.fallen?.6+.4*Math.abs(Math.sin(M*77)):1)),H.tg.set(Ue($t(Math.max(H.at,.55)+.15,Math.max(H.at,.55)+.7,T)),0,et)}),s(p,g,qt(.58,.95,T)*(1-qt(3.62,3.9,T)));let D=qt(1,1.15,T)*A;ct.scale.setScalar(re(1.5,1,Ws($t(1,1.45,T)))),Y.set(1,0,D),st.set(Ue($t(1.2,1.8,T)),0,D)},post(T,S,M){let A=qt(.6,.9,T)*(1-qt(3.6,3.9,T));if(L.begin(),A>.001){let ot=l+.98*Math.sin(M*42),et=d(ot,Oe+.012,-Pe),it=d(ot,Oe+.012,Pe);L.seg(et,it,2*A),L.seg(V,et,.5*A,.15*A),L.seg(V,it,.5*A,.15*A)}L.end(),J.begin();let D=qt(.7,1.1,T)*(1-qt(3.6,3.9,T));if(D>.001){let et=De(S*21/fe),it=null;for(let gt=0;gt<=62;gt++){let Pt=gt/62,B=De(Pt*2),Zt=De(et-Pt),$=d(re(O.x0,O.x1,Pt),O.y+O.h*St(B),O.z);it&&Zt>.04&&J.seg(it,$,D*(.35+1.5*Math.pow(1-Zt,3))),it=$}}J.end(),mt.begin();let H=qt(3.25,3.4,T)*(1-qt(3.75,3.95,T));if(H>.001){let ot=d().setFromMatrixColumn(i.camera.matrixWorld,0),et=d().setFromMatrixColumn(i.camera.matrixWorld,1);for(let it=0;it<2;it++){let gt=De((T-3.25)*1.4+it*.5),Pt=.1+gt*.75,B=1.4*(1-gt)*(1-gt)*H,Zt=null;for(let $=0;$<=26;$++){let X=$/26*pe,nt=K.clone().addScaledVector(ot,Math.cos(X)*Pt).addScaledVector(et,Math.sin(X)*Pt);Zt&&mt.seg(Zt,nt,B),Zt=nt}}}mt.end()},blocks(T,S){let M=new Ke;for(let[D,H]of y)M.add(H,D);let A=M.build(T*2,S);return this.used=M.used,_t=A.split(),_t},style:()=>({gain:1}),shape(T,S){return Ui(T,S,_t,{frac:.6,amp:.5,cx:r(-.5,0)})},sig(T){if(T<1.25)return V.clone();if(T<1.7)return V.clone().lerp(W(3,T),Lt(T,1.25,1.7));if(T<2.7)return W(3,T);if(T<3.3){let S=W(3,T),M=Lt(T,2.7,3.3),A=1-M,D=S.clone().lerp(K,.5).add(d(0,1.5,.6));return d(A*A*S.x+2*A*M*D.x+M*M*K.x,A*A*S.y+2*A*M*D.y+M*M*K.y,A*A*S.z+2*A*M*D.z+M*M*K.z)}return K.clone()}}}function cd(i){let{scene:t,LW:e,bodyMat:n,setBody:s,rng:r,pick:o}=i,a=[],c=[],l=n(.014,.35,.09,.42),h=n(.02,.4,.08,.62),f=(S,M,A=h)=>{let D=new ce(M,A);return S.add(D),c.push(D),D},u=o([d(3,0,2.1),d(-3.7,0,1.7),d(4.2,0,-1.7),d(-2.2,0,-3.3)],[d(1.7,0,1.3),d(-2.4,0,1.2),d(2.6,0,-2.8),d(-2,0,-4.2)]),m=o(d(-.3,0,.1),d(-.1,0,-.3)),x=i.group(t,m.x,0,m.z,.35);x.updateMatrixWorld(!0);let y=u.map(S=>{let M=d(m.x-S.x,0,m.z-S.z).normalize();return S.clone().addScaledVector(M,o(1.05,.95))}),g=1.25,p=new Yt;{let S=new ue(2.5,.22,2.5).translate(0,.11,0),M=new ue(1.36,.1,1.36).translate(0,.27,0);p.edges(S,{w:1}),p.edges(M,{w:1}),f(x,S,l),f(x,M,l),p.path(rn(2.18,2.18).map(A=>d(A.x,.222,A.y)),{closed:!0,w:.4});for(let A=1;A<5;A++){let D=-.68+A*.272;p.path([d(D,.322,-.68),d(D,.322,.68)],{w:.28}),p.path([d(-.68,.322,D),d(.68,.322,D)],{w:.28})}p.path(Ht(d(-.9,.222,.9),.08,14),{closed:!0,w:.8})}let E=[],w=[];{let S=[[d(1,0,0),d(0,0,1)],[d(0,0,1),d(-1,0,0)],[d(-1,0,0),d(0,0,-1)],[d(0,0,-1),d(1,0,0)]],M=10,A=2.1/(M-1),D=y.map(ot=>x.worldToLocal(ot.clone())),H=D.map(ot=>{let et=0,it=-1e9;return S.forEach(([gt],Pt)=>{let B=gt.dot(ot);B>it&&(it=B,et=Pt)}),et});S.forEach(([ot,et],it)=>{let gt=H.indexOf(it);for(let Pt=0;Pt<M;Pt++){let B=(Pt-(M-1)/2)*A,Zt=ot.clone().multiplyScalar(g).addScaledVector(et,B).setY(.05),$=ot.clone().multiplyScalar(g+.26).addScaledVector(et,B).setY(.05);p.path([Zt.clone().addScaledVector(et,-.045),$.clone().addScaledVector(et,-.045),$.clone().addScaledVector(et,.045),Zt.clone().addScaledVector(et,.045)],{w:.8});let X=$.clone().setY(.012),nt,Tt=gt>=0&&(Pt===4||Pt===5);if(Tt){let b=D[gt].clone().setY(.012).addScaledVector(et,(Pt-4.5)*.16),Z=b.clone().sub(X),lt=Z.dot(ot),rt=Z.dot(et),tt=Math.max(.3,(lt-Math.abs(rt))*.45),wt=X.clone().addScaledVector(ot,tt),yt=wt.clone().addScaledVector(ot,Math.abs(rt)).addScaledVector(et,rt);nt=[X,wt,yt,b]}else{let b=Pt<M/2?-1:1,Z=Pt<M/2?M/2-1-Pt:Pt-M/2,lt=.4+(M/2-1-Z)*.28,rt=.9+Z*.42+it%2*.4,tt=.8+r()*2.4+Z%3*.4,wt=ot.clone().addScaledVector(et,b).normalize(),yt=X.clone().addScaledVector(ot,lt),It=yt.clone().addScaledVector(wt,rt),zt=It.clone().addScaledVector(ot,tt);if(nt=[X,yt,It,zt],r()<.35){let at=zt.clone().addScaledVector(ot.clone().addScaledVector(et,-b).normalize(),.6+r());nt.push(at,at.clone().addScaledVector(ot,.6+r()*1.2))}}let pt=new zn(nt);p.path(nt,{w:Tt?i.WIDE||i.SOFT?.8:1:i.WIDE||i.SOFT?.22:.55,pulse:Tt?2:Pt%2?1:-1});let P=nt[nt.length-1];Tt||p.path(Ht(P,.07,10),{closed:!0,w:i.WIDE||i.SOFT?.45:.9}),E.push(pt),Tt&&Pt===4&&(w[gt]=pt)}}),p.lam=2.4}a.push([x,p]);let v=o(2.5,4.3),V=o(1.05,.75),L=1.9,N=0,U=new se;x.add(U);{let S=new Yt,M=[4,6,6,3],A=[-.96,-.32,.32,.96],D=[];M.forEach((H,ot)=>{D.push([]);for(let et=0;et<H;et++){let it=d(A[ot],(et-(H-1)/2)*.3,0);D[ot].push(it),S.path(Ht(it,.07,12,"z"),{closed:!0,w:1})}});for(let H=0;H<3;H++)for(let ot of D[H])for(let et of D[H+1]){let it=et.clone().sub(ot).normalize();S.path([ot.clone().addScaledVector(it,.08),et.clone().addScaledVector(it,-.08)],{w:.2+.12*r(),pulse:r()<.2?2:0})}S.path(qe(2.5,2.1,.14),{closed:!0,w:.5,dash:.14,gap:.1}),S.lam=1.4,a.push([U,S])}let R=S=>re(V,.5,Ae($t(.95,L,S))),_=S=>re(v,1.2,Ae($t(.95,L,S))),I=i.dyn(8,e),O=u.map(S=>i.group(t,S.x,0,S.z)),J=(S,M=0,A=0)=>{S.path(rn(.3,.3).map(D=>d(M+D.x,.014,A+D.y)),{closed:!0,w:1});for(let D of[-1,1])for(let H of[-1,0,1])S.path([d(M+D*.15,.014,A+H*.09),d(M+D*.21,.014,A+H*.09)],{w:.8}),S.path([d(M+H*.09,.014,A+D*.15),d(M+H*.09,.014,A+D*.21)],{w:.8})};{let S=i.group(O[0],0,0,0,.5),M=new Yt,A=new ue(1.3,.22,.95).translate(0,.21,0),D=new $e(.13,.13,.1,14).translate(.5,.37,0);M.edges(A,{w:1}),f(S,A),M.edges(D,{w:.9,angle:40}),f(S,D);for(let Pt of[-.42,.42])for(let B of[-.475,.475])M.path(Ht(d(Pt,.12,B),.12,14,"z"),{closed:!0,w:.9}),M.path(Ht(d(Pt,.12,B),.04,6,"z"),{closed:!0,w:.7});M.path([d(.65,.2,-.3),d(.65,.2,.3)],{w:1.2});let H=.44,ot=.36,et=.36,it=1.62;for(let Pt of[-1,1])for(let B of[-1,1])M.path([d(-.12+Pt*H,et,B*ot),d(-.12+Pt*H,it,B*ot)],{w:.95});for(let Pt of[et+.04,.8,1.22,it])M.path(rn(H*2,ot*2).map(B=>d(-.12+B.x,Pt,B.y)),{closed:!0,w:.8});for(let[Pt,B,Zt,$]of[[-.3,.4,.36,.26],[.12,.4,.3,.2],[-.2,.8,.44,.24],[-.36,1.22,.3,.22],[.06,1.22,.34,.28]]){let X=new ue(Zt,$,.5).translate(-.12+Pt+Zt/2-.08,B+$/2,0);M.edges(X,{w:.6}),f(S,X)}for(let Pt=0;Pt<4;Pt++)M.path([d(1+Pt*.42,.014,0),d(1.22+Pt*.42,.014,0)],{w:.7});M.path([d(2.5,.014,-.12),d(2.68,.014,0),d(2.5,.014,.12)],{w:.9}),a.push([S,M]);let gt=new Yt;J(gt,y[0].x,y[0].z),a.push([null,gt])}let Y=new se;{let S=i.group(O[1],0,0,0,.45),M=new Yt,A=new ue(.95,.56,.7).translate(0,.28,0);M.edges(A,{w:1}),f(S,A),M.path([d(0,.56,-.35),d(0,.56,.35)],{w:.5}),M.path(rn(.4,.26).map(et=>d(-.18+et.x,.562,.02+et.y)),{closed:!0,w:.6});for(let et=0;et<8;et++)M.path([d(-.33+et*.045,.562,-.07),d(-.33+et*.045,.562,.11)],{w:[1.1,.5,.9,.5,1.2,.6,1,.7][et]});Y.position.set(0,2,0),S.add(Y);let D=new Yt,H=new ue(.46,.13,.3);D.edges(H,{w:1}),f(Y,H);for(let et of[-1,1])for(let it of[-1,1]){let gt=d(et*.52,.05,it*.42);D.path([d(et*.2,.02,it*.13),gt],{w:1}),D.path(Ht(gt.clone().setY(.1),.27,26),{closed:!0,w:.85}),D.path(Ht(gt.clone().setY(.1),.04,8),{closed:!0,w:.9}),D.path([gt,gt.clone().setY(.1)],{w:.9})}for(let et of[-1,1])D.path([d(-.2,-.06,et*.13),d(-.26,-.24,et*.2)],{w:.7}),D.path([d(.2,-.06,et*.13),d(.26,-.24,et*.2)],{w:.7}),D.path([d(-.32,-.24,et*.2),d(.32,-.24,et*.2)],{w:.8});D.path(Ht(d(0,-.11,0),.06,10,"z"),{closed:!0,w:.9}),a.push([S,M]),a.push([Y,D]);let ot=new Yt;J(ot,y[1].x,y[1].z),a.push([null,ot])}{let S=i.group(O[2],0,0,0,-.5),M=new Yt;for(let et of[-1,1])M.path([d(et*.05,.01,0),d(et*.05,2.4,0)],{w:.85});M.path(Ht(d(0,.012,0),.26,22),{closed:!0,w:.8}),M.path([d(0,2.4,0),d(-.55,2.4,0)],{w:.9}),M.path([d(0,2.05,0),d(-.4,2.4,0)],{w:.5});let A=new se;A.position.set(-.55,2.24,0),A.rotation.z=.42,S.add(A);let D=new ue(.82,.3,.32).translate(-.2,0,0),H=new Yt;H.edges(D,{w:1}),f(A,D),H.path(Ht(d(-.612,0,0),.1,14,"x"),{closed:!0,w:1}),H.path(Ht(d(-.612,0,0),.05,10,"x"),{closed:!0,w:.8}),H.path([d(.21,.17,-.18),d(-.72,.17,-.18),d(-.72,.17,.18),d(.21,.17,.18)],{w:.7}),a.push([S,M]),a.push([A,H]);let ot=new Yt;J(ot,y[2].x,y[2].z),a.push([null,ot])}{let S=i.group(O[3],0,0,0,.3),M=new Yt,A=new ue(1.05,.3,.7).translate(0,.15,0);M.edges(A,{w:1}),f(S,A);for(let H of[-.36,.36])M.path([d(H,.3,-.2),d(H+(H>0?.12:-.12),1.15,-.2)],{w:.9}),M.path(Ht(d(H+(H>0?.12:-.12),1.15,-.2),.04,8,"z"),{closed:!0,w:.9});for(let H=0;H<4;H++)M.path(Ht(d(-.3+H*.2,.15,.352),.03,8,"z"),{closed:!0,w:.8});for(let H=1;H<=3;H++)M.path(Ht(d(0,1.15,-.2),.2+H*.17,16,"z",Math.PI*.25,Math.PI*.75),{w:.75-H*.14});a.push([S,M]);let D=new Yt;J(D,y[3].x,y[3].z),a.push([null,D])}t.updateMatrixWorld(!0);let ct=i.dyn(16,e*1.2),st=i.dyn(208,e),mt=i.dyn(26,e),K=w.map(S=>S.at(1,d()).applyMatrix4(x.matrixWorld)),St=d(0,.36,0).applyMatrix4(x.matrixWorld),Lt=S=>d(N*(1-Ae($t(.95,L,S))),_(S),0).applyMatrix4(x.matrixWorld),W=(S,M,A)=>Ae($t(M,A,S)),_t=[3,2.75,2.9,2.6],T=null;return{label:"EDGE AI",camP:[d(.4,13,9),d(0,3,-5.5)],camB:[d(1.9,7.85,11),d(.25,1.2,.2)],cam:[d(1.9,7.4,11),d(.25,.75,.2)],floor:[.35,.4],pose(S,M,A){U.position.set(N*(1-Ae($t(.95,L,S))),_(S),0),U.scale.setScalar(R(S)),U.rotation.set(o(-.42,-.75),-.35+.1*Math.sin(A*3),0),Y.position.y=2+.09*Math.sin(A*6),Y.rotation.set(.05*Math.sin(A*5),.25*Math.sin(A*2),.05*Math.sin(A*7+1)),s(l,c.filter(D=>D.material===l),qt(.58,.95,S)*(1-qt(3.62,3.9,S))),s(h,c.filter(D=>D.material===h),qt(.58,.95,S)*(1-qt(3.62,3.9,S)))},post(S,M,A){let D=qt(.6,.9,S)*(1-qt(3.6,3.9,S));I.begin();let H=D*qt(.8,1,S)*(1-qt(L+.2,L+.6,S));if(H>.001)for(let[ot,et]of[[-1,-1],[1,-1],[1,1],[-1,1]])I.seg(U.localToWorld(d(ot*1.25,et*1.05,0)),x.localToWorld(d(ot*.68,.33,et*.68)),.55*H,.15*H);if(I.end(),ct.begin(),D>.001){let ot=O[1].children[0],et=Y.localToWorld(d(0,-.14,0)),it=.02+.11*Math.sin(A*56),gt=ot.localToWorld(d(-.4,.565,it)),Pt=ot.localToWorld(d(.06,.565,it));ct.seg(gt,Pt,2.2*D),ct.seg(et,gt,.5*D,.2*D),ct.seg(et,Pt,.5*D,.2*D);let B=0;for(let Zt of[-1,1])for(let $ of[-1,1]){let X=A*175*(Zt*$)+B++,nt=d(Zt*.52,.1,$*.42);for(let Tt of[0,Math.PI/2])ct.seg(Y.localToWorld(d(nt.x+Math.cos(X+Tt)*.25,.1,nt.z+Math.sin(X+Tt)*.25)),Y.localToWorld(d(nt.x-Math.cos(X+Tt)*.25,.1,nt.z-Math.sin(X+Tt)*.25)),.55*D)}}if(ct.end(),mt.begin(),D>.001){let ot=O[0].children[0],et=ot.localToWorld(d(.5,.43,0)),it=A*14,gt=null;for(let Pt=0;Pt<=24;Pt++){let B=it-Pt/24*2.2,Zt=et.clone().add(d(Math.cos(B)*1.05,0,Math.sin(B)*1.05));gt&&mt.seg(gt,Zt,1.5*D*Math.pow(1-Pt/24,2)),gt=Zt}}mt.end(),st.begin(),K.forEach((ot,et)=>{let it=qt(_t[et],_t[et]+.1,S)*(1-qt(3.65,3.95,S));if(!(it<.001))for(let gt=0;gt<2;gt++){let Pt=De((S-_t[et])*1.1+gt*.5),B=.24+Pt*.95,Zt=1.5*(1-Pt)*(1-Pt)*it,$=null;for(let X=0;X<=24;X++){let nt=X/24*pe,Tt=d(ot.x+Math.cos(nt)*B,.02,ot.z+Math.sin(nt)*B);$&&st.seg($,Tt,Zt),$=Tt}}}),st.end()},blocks(S,M){let A=new Ke;for(let[H,ot,et]of a)A.add(ot,H,et!=null?et:1);let D=A.build(S*2,M);return this.used=A.used,T=D.split(),T},style:()=>({gain:1}),shape(S,M){let A=x.matrixWorld;return Ui(S,M,T,{frac:.5,amp:.5,floorAmp:.2,extra:D=>{let H=Math.round(S*.24),ot=E.reduce((Pt,B)=>Pt+B.L,0),et=new Uint16Array(H),it=new Float32Array(H),gt=0;E.forEach((Pt,B)=>{let Zt=B===E.length-1?H-gt:Math.round(H*Pt.L/ot);for(let $=0;$<Zt&&gt<H;$++,gt++)et[gt]=B,it[gt]=M()}),D.hook(D.add(new Float32Array(H*3),.5),(Pt,B,Zt)=>{let $=E[et[B]],X=De(it[B]+(et[B]%2?1:-1)*Math.max(1,Math.round(16.8/Math.max(2.4,$.L)))*Pt/fe);$.at(X,Zt),Zt.applyMatrix4(A)})}})},sig(S){return S<L+.05?Lt(S):S<L+.25?Lt(S).lerp(St,W(S,L+.05,L+.25)):S<L+.4?St.clone().lerp(w[0].at(0,d()).applyMatrix4(x.matrixWorld),W(S,L+.25,L+.4)):S<_t[0]?w[0].at(W(S,L+.4,_t[0]),d()).applyMatrix4(x.matrixWorld):K[0].clone()}}}var wr=new q;function Tn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;wr.copy(t),wr[n]=0,wr.normalize();let l=.5*o/(o+a),h=1-wr.angleTo(i)/c;return Math.sign(wr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var na=class extends ue{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new q,c=new q,l=new q(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,x=new q,y=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),u[p+0]=Tn(x,c,"z","y",r,n),u[p+1]=1-Tn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[p+0]=1-Tn(x,c,"z","y",r,n),u[p+1]=1-Tn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[p+0]=1-Tn(x,c,"x","z",r,t),u[p+1]=Tn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),u[p+0]=1-Tn(x,c,"x","z",r,t),u[p+1]=1-Tn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),u[p+0]=1-Tn(x,c,"x","y",r,t),u[p+1]=1-Tn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[p+0]=Tn(x,c,"x","y",r,t),u[p+1]=1-Tn(x,c,"y","x",r,e);break}}};var s_=3*Ce,r_=4*Ce,o_=5*Ce,ni=2.1,xi=1.8,zl=1.25,a_=.8,ld=.1,Er=d(1.5,2.9,.9),Ni=d(2.75,1.02,.5),ia=d(2.2,2.7,.4),hd=d(1.9,2.5,1.5),Gl=d(2.85,2.75,.55),kl=d(2.1,.58,1.75),Vl=d(2.1,1.28,1.75),ud=d(1.9,2.95,1.5),Hl=d(2.3,2.6,.6),Tr=i=>(i%fe+fe)%fe,Zs=(i,t,e,n)=>{let s=1-n;return d(s*s*i.x+2*s*n*t.x+n*n*e.x,s*s*i.y+2*s*n*t.y+n*n*e.y,s*s*i.z+2*s*n*t.z+n*n*e.z)},on=(i,t,e)=>Ae($t(t,e,i)),Ys=i=>{let t=Tr(i),e=d();if(t<16.2||t>=25)e.copy(Er);else if(t<17.1)e.copy(Zs(Er,Gl,Ni,on(t,16.2,17.1)));else if(t<17.3)e.copy(Ni);else if(t<17.9)e.copy(Ni).lerp(ia,on(t,17.3,17.9));else if(t<18.5){let c=on(t,17.9,18.5);e.copy(ia).lerp(hd,c),e.y+=.2*Math.sin(Math.PI*c)}else if(t<18.95)e.copy(hd).lerp(kl,on(t,18.5,18.95));else if(t<19.15)e.copy(kl);else if(t<20.4)e.copy(Zs(kl,d(1.9,3.3,1.6),Hl,on(t,19.15,20.4)));else if(t<21.2)e.copy(Hl);else if(t<21.9)e.copy(Zs(Hl,d(2.85,2.2,.55),Ni,on(t,21.2,21.9)));else if(t<22.1)e.copy(Ni);else if(t<22.7)e.copy(Ni).lerp(ia,on(t,22.1,22.7));else if(t<23.3){let c=on(t,22.7,23.3);e.copy(ia).lerp(ud,c),e.y+=.15*Math.sin(Math.PI*c)}else t<23.8?e.copy(ud).lerp(Vl,on(t,23.3,23.8)):t<24?e.copy(Vl):e.copy(Zs(Vl,d(1.7,3.5,1.5),Er,on(t,24,25)));let n=1-qt(15.9,16.2,t)*(1-qt(25,25.6,t)),s=pe*t/fe;e.x+=.08*Math.sin(s*7)*n,e.y+=.05*Math.sin(s*11+1)*n,e.z+=.08*Math.cos(s*7)*n;let r=Math.max(qt(17.1,17.3,t)*(1-qt(18.95,19.15,t)),qt(21.9,22.1,t)*(1-qt(23.8,24,t))),o,a;return t>=12&&t<17.22?o=d(2.75,.9,.5):t>=17.22&&t<19.05?o=e.clone().add(d(0,-.12,0)):o=d(2.1,.46,1.75),t>=12&&t<20.4?a=d(re(3.95,2.75,on(t,19.2,20.4)),.9,.5):t>=20.4&&t<22.02?a=d(2.75,.9,.5):t>=22.02&&t<23.9?a=e.clone().add(d(0,-.12,0)):a=d(2.1,1.16,1.75),{tip:e,grip:r,crate:o,crate2:a}},c_=-3.6,dd=2.3,fd=i=>re(-1,c_,Ae($t(19.4,20.9,Tr(i)))),l_=i=>{let t=Tr(i);return t>=18.4&&t<31?re(fd(t),dd,Ae($t(19.5,21.2,t))):dd};function pd(i){let{scene:t,front:e,res:n,LW:s,LIGHT:r,bodyMat:o,setBody:a,rng:c,pick:l}=i,h=i.PORTRAIT,f=d(-1.3,0,0),u=d(-2.1,0,-.6),m=d(1.7,0,-3.6),x=$=>h?f.clone().lerp(u,Ae($t(19.4,20.9,Tr($)))):d(fd($),0,0),y=$=>{if(!h)return d(l_($),0,0);let X=Tr($);return X<18.4||X>=31?m.clone():x(X).lerp(m,on(X,19.5,21.2))};function g($){let X={parts:[],sources:[],bodies:[]},nt=new se;t.add(nt);let Tt=new se;nt.add(Tt);let pt=new se;pt.position.set(0,zl,0),Tt.add(pt);let P=new se;P.position.set(0,ni,0),pt.add(P);let b=new se;b.position.set(0,xi,0),P.add(b);let Z=new se,lt=new se;b.add(Z),b.add(lt);let rt=new se,tt=new se;nt.add(rt),nt.add(tt),Object.assign(X,{root:nt,turret:Tt,shoulder:pt,elbow:P,wrist:b,fL:Z,fR:lt,crate:rt,crate2:tt,order:[nt,Tt,pt,P,b,Z,lt,rt,tt]}),X.bodyMat=o(.014,.6,.11),$&&(X.bodyMat=o(0,.2,0),X.bodyMat.uniforms.uBase.value=i.PAPER?.03:r?.05:0,X.bodyMat.uniforms.uRim.value=i.PAPER?.16:r?.3:.2,X.bodyMat.uniforms.uKey.value=i.PAPER?.05:r?.12:0,X.bodyMat.blending=hn,X.bodyMat.side=Zn,i.PAPER&&(X.bodyMat.blending=Ri,X.bodyMat.polygonOffsetFactor=3.5,X.bodyMat.polygonOffsetUnits=8,X.bodyMat.uniforms.uBase.value=.045,X.bodyMat.uniforms.uRim.value=.1,X.bodyMat.uniforms.uKey.value=.03));let wt=(Q,ht,xt=1)=>{let Et=new Yt;for(let Gt of ht){Et.edges(Gt,{w:xt});let le=new ce(Gt,X.bodyMat);Q.add(le),X.bodies.push(le),X.sources.push({obj:Q,geo:Gt,area:Vu(Gt)})}X.parts.push([Q,Et])};wt(nt,[new $e(.78,.84,.3,40).translate(0,.15,0),new $e(.5,.56,.5,32).translate(0,.55,0)]),wt(Tt,[new $e(.6,.6,.12,36).translate(0,.86,0),qs(.46,.8,32).translate(0,zl,0),new ue(.7,.32,.6).translate(0,1,0)]),wt(pt,[Il(.46,.36,.36,.3,ni),qs(.34,.6,28).translate(0,ni,0),qs(.2,.86,22)]),wt(P,[Il(.32,.28,.24,.22,xi),qs(.22,.44,24).translate(0,xi,0),qs(.15,.66,18)]),wt(b,[new ue(.36,.26,.3).translate(0,.16,0),new $e(.16,.16,.1,20).translate(0,.33,0),new ue(.98,.07,.2).translate(0,.4,0)]),wt(Z,[new ue(.07,.42,.18).translate(0,.6,0)]),wt(lt,[new ue(.07,.42,.18).translate(0,.6,0)]);let yt=new ue(.7,.7,.7);X.cg=yt;for(let Q of[rt,tt]){let ht=new Yt;ht.edges(yt,{w:1});let xt=.35;for(let Gt of[xt,-xt])ht.path([d(-xt,-xt,Gt),d(xt,xt,Gt)],{w:.5}),ht.path([d(-xt,xt,Gt),d(xt,-xt,Gt)],{w:.5});let Et=new ce(yt,X.bodyMat);Q.add(Et),X.bodies.push(Et),X.parts.push([Q,ht])}let It=new Yt;It.path(Ht(d(0,.01,0),1.25,72),{closed:!0,w:.8});for(let Q=0;Q<72;Q++){let ht=Q/72*pe,xt=1.75,Et=Q%6===0?2:1.87;It.path([d(Math.cos(ht)*xt,.01,Math.sin(ht)*xt),d(Math.cos(ht)*Et,.01,Math.sin(ht)*Et)],{w:Q%6===0?.9:.5})}It.path(Ht(d(0,.01,0),2.4,60),{closed:!0,w:.45,dash:.14,gap:.1});for(let Q=0;Q<4;Q++)It.path(Ht(d(0,.01,0),2.8,14,"y",Q*(pe/4)+.25,Q*(pe/4)+1),{w:.7});let zt=2.15,at=4.4,Rt=.5,Nt=.48,At=.55;for(let Q of[-1,1]){It.path([d(zt,At,Rt+Q*Nt),d(at,At,Rt+Q*Nt)],{w:.85}),It.path([d(zt,At-.12,Rt+Q*Nt),d(at,At-.12,Rt+Q*Nt)],{w:.5});for(let ht of[zt+.15,at-.15])It.path([d(ht,At-.12,Rt+Q*Nt),d(ht,.01,Rt+Q*Nt)],{w:.6})}for(let Q=zt;Q<=at+.001;Q+=.2)It.path([d(Q,At,Rt-Nt),d(Q,At,Rt+Nt)],{w:.34});let Mt=1.4,Ot=2.8,bt=1.05,Ct=2.45;It.path([d(Mt,.1,bt),d(Ot,.1,bt),d(Ot,.1,Ct),d(Mt,.1,Ct)],{closed:!0,w:.8}),It.path([d(Mt,.01,Ct),d(Ot,.01,Ct)],{w:.6}),It.path([d(Ot,.01,bt),d(Ot,.01,Ct)],{w:.6});for(let[Q,ht]of[[Mt,Ct],[Ot,Ct],[Ot,bt],[(Mt+Ot)/2,Ct],[Ot,(bt+Ct)/2]])It.path([d(Q,.1,ht),d(Q,.01,ht)],{w:.6});for(let Q=1;Q<5;Q++)It.path([d(Mt+Q*(Ot-Mt)/5,.1,bt),d(Mt+Q*(Ot-Mt)/5,.1,Ct)],{w:.3});X.parts.unshift([nt,It]);let G=new ce(new ue(at-zt,.1,Nt*2).translate((zt+at)/2,At-.06,Rt),X.bodyMat);nt.add(G),X.bodies.push(G);let Ut=new ce(new ue(Ot-Mt,.09,Ct-bt).translate((Mt+Ot)/2,.05,(bt+Ct)/2),X.bodyMat);return nt.add(Ut),X.bodies.push(Ut),X.setPose=(Q,ht)=>{let xt=Q.x,Et=Q.y+a_,Gt=Q.z;Tt.rotation.y=Math.atan2(-Gt,xt);let le=Math.hypot(xt,Gt),Se=Et-zl,ie=ye(Math.hypot(le,Se),.6,ni+xi-.02),Ve=Math.atan2(le,Se),He=Math.acos(ye((ni*ni+ie*ie-xi*xi)/(2*ni*ie),-1,1)),fn=Math.acos(ye((ni*ni+xi*xi-ie*ie)/(2*ni*xi),-1,1)),be=Ve-He,Be=be+(Math.PI-fn);pt.rotation.z=-be,P.rotation.z=-(Be-be),b.rotation.z=-(Math.PI-Be);let pn=re(.45,.385,ht);Z.position.x=-pn,lt.position.x=pn},X}let p=g(!1),E=g(!0),w=new Yt;for(let nt of[-1,1])for(let Tt of[-1,1])for(let pt of[-1,1]){let P=d(nt*.47,Tt*.47,pt*.47);w.path([P.clone().add(d(-nt*.16,0,0)),P,P.clone().add(d(0,-Tt*.16,0))],{w:1.25}),w.path([P,P.clone().add(d(0,0,-pt*.16))],{w:1.25})}let v=new se;p.crate.add(v),i.accent(w,v,s*1.15);let V=new Yt;{let $=ei(Er,Gl,Ni,30);V.path($,{w:1,dash:.09,gap:.07});for(let X of[0,.33,.66,1]){let nt=new zn($).at(X,d());V.path(Ht(nt,.055,12,"z"),{closed:!0,w:1.3,u0:X,u1:X})}i.accent(V,p.root,s*1.1)}let L=i.dyn(40),N=new Ie;N.setAttribute("position",new _e(new Float32Array(9),3));let U=new we({vertexShader:Ju,fragmentShader:Zu,transparent:!0,blending:hn,depthWrite:!1,depthTest:!1,side:_n,uniforms:{uI:{value:0}}}),R=new ce(N,U);R.frustumCulled=!1,R.renderOrder=4,t.add(R);let _=i.dyn(230),I=new Yt;{I.path([d(0,.85,0),d(0,0,0),d(1.7,0,0)],{w:.9,u0:0,u1:.5});for(let nt=1;nt<4;nt++)I.path([d(0,nt*.85/4,0),d(1.7,nt*.85/4,0)],{w:.22,u0:.3,u1:.8,dash:.06,gap:.06});for(let nt=0;nt<=8;nt++)I.path([d(nt*1.7/8,0,0),d(nt*1.7/8,-.05,0)],{w:.6,u0:.4+nt*.05,u1:.45+nt*.05})}let O=new se;E.root.add(O),O.position.set(...l([.5,3.6,-.6],[-5,3.95,3.6])),O.rotation.y=l(-.18,.12),O.scale.setScalar(l(1.4,1)),i.accent(I,O);let J=new Yt;{J.path([d(-2.9,.012,-2.9),d(2.9,.012,-2.9),d(2.9,.012,2.9),d(-2.9,.012,2.9)],{closed:!0,w:.5,u0:0,u1:.5});for(let X=1;X<8;X++){let nt=-2.9+X*2*2.9/8;J.path([d(nt,.012,-2.9),d(nt,.012,2.9)],{w:.22,u0:.2+X*.03,u1:.5+X*.03,dash:.1,gap:.1}),J.path([d(-2.9,.012,nt),d(2.9,.012,nt)],{w:.22,u0:.2+X*.03,u1:.5+X*.03,dash:.1,gap:.1})}for(let X of[-1,1])for(let nt of[-1,1])J.path([d(X*(2.9+.25),.012,nt*(2.9-.5)),d(X*(2.9+.25),.012,nt*(2.9+.25)),d(X*(2.9-.5),.012,nt*(2.9+.25))],{w:1,u0:.5,u1:.8});i.accent(J,E.root,s*.9,{depthTest:!0,order:4})}let Y={};{let $=new se;$.position.set(...l([-2.95,2.4,1.2],[-1.6,2.2,1.3])),$.scale.setScalar(l(1.22,.84)),t.add($),Y.H=$,Y.yaw0=l(Math.PI/2-.26,Math.PI/2+.75),Y.hy=$.position.y;let X=new Yt,nt=new ge().makeRotationX(Math.PI/2),Tt=rt=>new ge().makeTranslation(0,0,rt);X.path(mi(2.02,.86,.3),{closed:!0,w:1,m:Tt(.478)}),X.path(mi(1.7,.56,.22),{closed:!0,w:.4,m:Tt(.48)}),X.path(mi(2.3,1.15,.3),{closed:!0,w:.7,m:Tt(.18)}),X.path(mi(2.3,1.15,.3),{closed:!0,w:.7,m:Tt(-.2)}),X.path(mi(2.06,.94,.3),{closed:!0,w:.9,m:Tt(-.478)}),X.path(mi(1.66,.6,.28),{closed:!0,w:.5,m:Tt(-.62)}),X.path(mi(2.3,.95,.3),{closed:!0,w:.55,m:nt});for(let rt of[-1,1])X.path(Ht(d(rt*.66,0,.482),.1,18,"z"),{closed:!0,w:1}),X.path(Ht(d(rt*.66,0,.482),.045,10,"z"),{closed:!0,w:1});X.path([d(-.16,0,.482),d(.16,0,.482)],{w:.9});let pt=rt=>{let tt=[];for(let wt=0;wt<=40;wt++){let yt=Math.PI*wt/40;tt.push(d(1.15*Math.cos(yt),rt,-.3-1.6*Math.sin(yt)))}return tt};X.path(pt(.12),{w:.85}),X.path(pt(-.12),{w:.85}),X.path(ei(d(0,.575,-.1),d(0,1.05,-1.1),d(0,.12,-1.9),22),{w:.6});{let rt={dash:.1,gap:.07},tt=(wt,yt=40)=>new Li(wt.map(([It,zt])=>d(0,zt,It)),!1,"centripetal").getPoints(yt);X.path(tt([[-.5,.62],[-.72,.98],[-1.25,1.14],[-1.8,.86],[-2.08,.25],[-1.98,-.45],[-1.72,-.95],[-1.62,-1.4],[-1.75,-1.75],[-2.3,-2.05]],46),{w:.5,...rt}),X.path(tt([[-.42,-.6],[-.22,-.74],[-.38,-.86],[-.34,-1],[-.44,-1.12],[-.4,-1.26],[-.62,-1.42],[-1,-1.38],[-1.08,-1.62],[-.86,-1.86],[-.3,-2.05]],46),{w:.5,...rt}),X.path(tt([[-1.22,-.05],[-1.36,.1],[-1.5,-.02],[-1.44,-.3],[-1.3,-.4]],14),{w:.4})}Y.lines=X,Y.bodyMat=o(.016,.85,.12),Y.visorGeo=new na(2.3,1.15,.95,6,.3),Y.bodies=[new ce(Y.visorGeo,Y.bodyMat)],$.add(Y.bodies[0]);let P=l(d(-2.33,2.4,1.42),d(-1.262,2.2,.985));Y.F=P;let b=new Yt,Z=l([d(5.1,.25,-1.3),d(5.1,.25,3.1),d(5.1,4.6,3.1),d(5.1,4.6,-1.3)],[d(4.3,.3,-4.9),d(4.3,.3,-1.7),d(4.3,4.4,-1.7),d(4.3,4.4,-4.9)]);Y.corners=Z;for(let rt of Z)for(let tt=0;tt<10;tt++)b.path([P.clone().lerp(rt,tt/10),P.clone().lerp(rt,(tt+1)/10)],{w:re(.7,.1,tt/9),pulse:tt<9?1.5:0});for(let rt of[.3,.52,.76])b.path(Z.map(tt=>P.clone().lerp(tt,rt)),{closed:!0,w:re(.5,.2,rt),dash:.09,gap:.08});b.lam=3.4,Y.fov=b;let lt=[{p:l([.1,4.2,1.2],[-1.9,4.42,.8]),s:[1.75,1.08],ry:l(.22,.2),kind:0,anchor:2},{p:l([4.9,4.65,.5],[2.2,4.45,-.5]),s:[1.65,1.12],ry:l(-.28,-.2),kind:1,anchor:3},{p:l([4.75,2.25,1.5],[2.6,1.5,.9]),s:[1.5,.92],ry:l(-.32,-.28),kind:2,anchor:4},{p:l([-.45,1,2.3],[.1,.8,2]),s:[1.45,.88],ry:l(.25,.1),kind:3,anchor:0}];Y.panels=lt.map(rt=>{let tt=new se;tt.position.set(rt.p[0],rt.p[1],rt.p[2]),tt.rotation.set(-.04,rt.ry,0),e.add(tt);let[wt,yt]=rt.s,It=i.glassPanel(tt,wt,yt),zt=new Yt,at=-wt/2+.13,Rt=wt/2-.13,Nt=yt/2-.15,At=-yt/2+.13;if(zt.path([d(at,Nt,0),d(at+.42,Nt,0)],{w:1.5,u0:0,u1:.2}),zt.path(Ht(d(Rt-.03,Nt,0),.035,10,"z"),{closed:!0,w:1.2,u0:.1,u1:.2}),rt.kind===0)for(let bt=0;bt<4;bt++){let Ct=Nt-.2-bt*.165;zt.path([d(at,Ct-.045,0),d(at+.09,Ct-.045,0),d(at+.09,Ct+.045,0),d(at,Ct+.045,0)],{closed:!0,w:.9,u0:.2+bt*.1,u1:.3+bt*.1}),bt<3&&zt.path(Vn(at+.045,Ct,.09),{w:1.6,u0:.5+bt*.14,u1:.6+bt*.14}),zt.path([d(at+.18,Ct,0),d(at+.18+(Rt-at-.2)*(.45+.5*c()),Ct,0)],{w:.7,u0:.25+bt*.1,u1:.45+bt*.1})}if(rt.kind===1){zt.path([d(at,Nt-.16,0),d(at,At,0),d(Rt,At,0)],{w:.8,u0:.15,u1:.45});let bt=[];for(let Ct=0;Ct<=22;Ct++){let G=Ct/22;bt.push(d(re(at+.05,Rt,G),At+.08+(Nt-At-.32)*(.18+.7*G*G+.12*Math.sin(G*11)*(1-G)),0))}zt.path(bt,{w:1.5,u0:.35,u1:1});for(let Ct=1;Ct<3;Ct++)zt.path([d(at,re(At,Nt-.16,Ct/3),0),d(Rt,re(At,Nt-.16,Ct/3),0)],{w:.25,u0:.3,u1:.7,dash:.05,gap:.05})}if(rt.kind===2){let bt=d(at+.3,(At+Nt)/2-.08,0);zt.path(Ht(bt,.25,30,"z",-Math.PI*1.25,Math.PI*.25),{w:.5,u0:.2,u1:.6}),zt.path(Ht(bt,.25,22,"z",Math.PI*-.35,Math.PI*1.25).reverse(),{w:1.7,u0:.4,u1:1});for(let Ct=0;Ct<3;Ct++)zt.path([d(at+.72,bt.y+.14-Ct*.14,0),d(at+.72+(Rt-at-.75)*(Ct===0?1:.5+.3*c()),bt.y+.14-Ct*.14,0)],{w:Ct===0?1:.55,u0:.4+Ct*.1,u1:.6+Ct*.1})}if(rt.kind===3){let bt=d(at+.3,(At+Nt)/2-.02,0);zt.path(Ht(bt.clone().add(d(0,.1,0)),.115,20,"z"),{closed:!0,w:1.2,u0:.2,u1:.45}),zt.path(Ht(bt.clone().add(d(0,-.27,0)),.24,16,"z",.2,Math.PI-.2),{w:1.2,u0:.3,u1:.55}),zt.path(Ht(bt.clone().add(d(0,-.02,0)),.3,30,"z"),{closed:!0,w:.45,u0:.35,u1:.7,dash:.05,gap:.04});for(let Ct=0;Ct<9;Ct++){let G=at+.74+Ct*.066,Ut=.05+.16*Math.abs(Math.sin(Ct*1.9+.6));zt.path([d(G,bt.y-Ut,0),d(G,bt.y+Ut,0)],{w:1.1,u0:.45+Ct*.04,u1:.55+Ct*.04})}zt.path([d(at+.74,At+.02,0),d(Rt,At+.02,0)],{w:.5,u0:.5,u1:.8})}let Mt=.07,Ot=.14;for(let bt of[-1,1])for(let Ct of[-1,1]){let G=d(bt*(wt/2+Mt),Ct*(yt/2+Mt),0);zt.path([G.clone().add(d(-bt*Ot,0,0)),G,G.clone().add(d(0,-Ct*Ot,0))],{w:1.1,u0:0,u1:.15})}return i.accent(zt,tt,s*1.15,{order:3}),{G:tt,gp:It,ui:zt,w:wt,h:yt,y:rt.p[1],anchor:rt.anchor,kind:rt.kind,op:0}}),Y.leaders=i.dyn(264,s,{order:2},e)}let ct=$=>Ys($).tip.add(x($)).add(d(0,.1,0)),st=$=>Ys($).crate.add(x($)),mt=$=>Ys($-ld).crate.add(y($)),K=l(d(4.9,4.65,.52),d(2.2,4.45,-.48)),St=$=>l(d(0,.55+$*.22,.3),d(0,.3+$*.15,.3)),Lt=d(),W=d();function _t($,X){let nt=dn($,3),Tt=dn($,4),pt=dn($,5);p.root.position.copy(x($)),E.root.position.copy(y($));let P=Ys($),b=Ys($-ld);p.setPose(P.tip,P.grip),p.crate.position.copy(P.crate),p.crate2.position.copy(P.crate2),E.setPose(b.tip,b.grip),E.crate.position.copy(b.crate),E.crate2.position.copy(b.crate2),a(p.bodyMat,p.bodies,qt(.58,.95,nt)*(1-qt(3.62,3.9,Tt))),a(E.bodyMat,E.bodies,qt(.3,1.3,Tt)*(1-qt(3.62,3.9,pt)));let Z=Ws($t(.8,1.2,nt));v.scale.setScalar(re(1.7,1,Z)),w.set(1,0,qt(.78,.9,nt)*(1-qt(2.15,2.4,nt))*(.78+.22*Math.sin(X*91))),V.set(Ue($t(.95,1.4,nt)),kn($t(1.35,2.15,nt)),1),I.set(Ue($t(1.3,2.1,Tt)),kn($t(3.5,3.95,Tt)),1),J.set(Ue($t(.9,2.2,Tt)),kn($t(3.5,3.95,pt)),1),Y.H.rotation.set(-.06+.03*Math.sin(X*5),Y.yaw0+.09*Math.sin(X*3+1),.03*Math.sin(X*4)),Y.H.position.y=Y.hy+.06*Math.sin(X*5+.7),a(Y.bodyMat,Y.bodies,qt(.58,.95,pt)*(1-qt(3.62,3.9,pt))),Y.panels.forEach((lt,rt)=>{let tt=Ws($t(.85+rt*.16,1.75+rt*.16,pt)),wt=kn($t(3.3+rt*.07,3.85+rt*.07,pt)),yt=tt*(1-wt);lt.gp.set(yt),lt.op=yt,lt.G.position.y=lt.y-(1-tt)*.32+wt*.12+.035*Math.sin(X*5+rt*1.7),lt.G.scale.setScalar(.93+.07*tt),lt.ui.set(Ue($t(.85+rt*.16,1.9+rt*.16,pt)),0,1-wt)})}function T($,X){let nt=dn($,3),Tt=dn($,4),pt=dn($,5),P=i.camera;L.begin();let b=qt(.5,.65,nt)*(1-qt(.95,1.2,nt));if(U.uniforms.uI.value=0,b>.001){let at=p.wrist.localToWorld(Lt.set(0,.42,0)).clone(),Rt=p.crate.getWorldPosition(W).clone(),Nt=Math.sin(X*196)*.5,At=Rt.clone().add(d(-.48,.36,.3)),Mt=Rt.clone().add(d(.48,.36,-.3)),Ot=At.clone().lerp(Mt,.5+Nt);L.seg(at,At,.5*b,.15*b),L.seg(at,Mt,.5*b,.15*b),L.seg(at,Ot,1.3*b,.9*b),L.seg(At,Mt,.5*b),N.attributes.position.array.set([at.x,at.y,at.z,At.x,At.y,At.z,Mt.x,Mt.y,Mt.z]),N.attributes.position.needsUpdate=!0,U.uniforms.uI.value=.07*b}L.end(),R.visible=b>.001,_.begin();let Z=Ue($t(.9,1.9,Tt)),lt=1-qt(3.45,3.9,Tt);if(Z>.001&&lt>.001){let at=At=>[At.root.localToWorld(d(0,.45,0)),At.shoulder.getWorldPosition(d()),At.elbow.getWorldPosition(d()),At.wrist.getWorldPosition(d()),At.crate.getWorldPosition(d())],Rt=at(p),Nt=at(E);for(let At=0;At<5;At++){let Mt=Rt[At],Ot=Nt[At],bt=Mt.clone().lerp(Ot,.5).add(St(At)),Ct=30,G=Mt.clone(),Ut=De($*21/fe+At*.23),Q=At%2?-1:1;for(let ht=1;ht<=Ct;ht++){let xt=ht/Ct,Et=1-xt,Gt=d(Et*Et*Mt.x+2*Et*xt*bt.x+xt*xt*Ot.x,Et*Et*Mt.y+2*Et*xt*bt.y+xt*xt*Ot.y,Et*Et*Mt.z+2*Et*xt*bt.z+xt*xt*Ot.z),le=qt(0,.08,Z*1.08-xt),Se=(Q>0?xt:1-xt)-Ut,ie=(ht%2?.62:.1)+2.4*Math.exp(-(Se*Se)/.004);_.seg(G,Gt,ie*le*lt),G=Gt}}}let rt=Ue($t(1.5,2.2,Tt))*(1-qt(3.5,3.9,Tt));if(rt>.001){O.updateMatrixWorld(!0);let at=1.7,Rt=.85,Nt=70,At=null;for(let Mt=0;Mt<=Nt;Mt++){let Ot=Mt/Nt,bt=$-(1-Ot)*2.6,Ct=ye((Ys(bt).tip.y-.4)/2.8),G=O.localToWorld(d(Ot*at,.06+Ct*(Rt-.1),0));At&&_.seg(At,G,1.9*rt*(.35+.65*Ot)),At=G}}_.end();let tt=Y.leaders;tt.begin();let wt=d().setFromMatrixColumn(P.matrixWorld,0),yt=d().setFromMatrixColumn(P.matrixWorld,1),It=[E.root.localToWorld(d(0,.5,0)),E.shoulder.getWorldPosition(d()),E.elbow.getWorldPosition(d()),E.wrist.getWorldPosition(d()),E.crate.getWorldPosition(d())];Y.panels.forEach((at,Rt)=>{if(!(at.op>.01))return;let Nt=It[at.anchor],At=at.G.position.x<Nt.x?1:-1,Mt=at.G.localToWorld(d(At*(at.w/2+.07),0,0)),Ot=Mt.clone().add(d(At*.35,0,0)),bt=at.op*Ue($t(1.3+Rt*.16,1.9+Rt*.16,pt));tt.seg(Mt,Ot,.9*bt),tt.seg(Ot,Nt,.9*bt,.5*bt);for(let Ct=0;Ct<2;Ct++){let G=Ct===0?0:De($*14/fe+Rt*.25),Ut=Ct===0?.07:.07+G*.3,Q=Ct===0?1.5:1.1*(1-G)*(1-G),ht=null;for(let xt=0;xt<=22;xt++){let Et=xt/22*pe,Gt=Nt.clone().addScaledVector(wt,Math.cos(Et)*Ut).addScaledVector(yt,Math.sin(Et)*Ut);ht&&tt.seg(ht,Gt,Q*bt),ht=Gt}}});let zt=qt(1.9,2.3,pt)*(1-qt(3.4,3.8,pt));if(zt>.001){let at=Y.F,Rt=It[2],Nt=14;for(let Ot=0;Ot<Nt;Ot++)Ot%2||tt.seg(at.clone().lerp(Rt,Ot/Nt),at.clone().lerp(Rt,(Ot+1)/Nt),.8*zt*(.4+.6*(Ot/Nt)));let At=Ue($t(2.2,3,pt)),Mt=null;for(let Ot=0;Ot<=30;Ot++){let bt=Ot/30;if(bt>At)break;let Ct=-.6+bt*pe*1.08,G=.52+.04*bt,Ut=Rt.clone().addScaledVector(wt,Math.cos(Ct)*G).addScaledVector(yt,Math.sin(Ct)*G*.82);Mt&&tt.seg(Mt,Ut,2*zt),Mt=Ut}}tt.end()}let S=null,M=null,A=null,D=($,X)=>{if(!S){let nt=new Ke;for(let Tt of p.order)for(let[pt,P]of p.parts)pt===Tt&&nt.add(P,pt);S=nt.build($,X),M=S.cloneFor(nt.objs.map(Tt=>E.order[p.order.indexOf(Tt)]))}},H=($,X,nt)=>{let Tt=$.sources.reduce((b,Z)=>b+Z.area,0),pt=X,P=[];return $.sources.forEach((b,Z)=>{let lt=Z===$.sources.length-1?pt:Math.round(X*b.area/Tt);pt-=lt,lt>0&&P.push({obj:b.obj,pts:ea(b.geo,lt,nt)})}),P},ot=($,X,nt,Tt,pt,P)=>{for(let b of H(X,nt,P))$.add(b.pts,pt,b.obj);$.add(ea(X.cg,Tt,P),pt*.9,X.crate)},et=($,X,nt)=>{let Tt=new Float32Array($*3);for(let pt=0;pt<$;pt++){let P=X[pt%X.length],b=nt()*pe;Tt[pt*3]=Math.cos(b)*P,Tt[pt*3+1]=.02,Tt[pt*3+2]=Math.sin(b)*P}return Tt},it=($,X)=>Math.round($*X/56e3),gt={label:"PHYSICAL AI",camW:[d(-2.55,2.12,11.9),d(-.15,1.74,.2)],camB:[d(-2.34,1.9,10.88),d(-.15,1.55,.2)],camP:[d(-.4,6.6,12.8),d(.1,5.15,0)],cam:[d(-1.3,2.75,10.4),d(1.15,2.2,.2)],floor:[1,0,1],pose:($,X,nt)=>_t(X,nt),post:($,X,nt)=>T(X,nt),blocks:($,X)=>(D($,X),[S,S]),style:()=>({gain:.56}),shape:($,X)=>{let nt=new as($);return ot(nt,p,it(3e4,$),it(3e3,$),.7,X),nt.add(et(it(7e3,$),[1.25,1.75,2.4,2.8],X),.45,p.root),nt.add(br(nt.left(),5.2,X,.02,.9),.22,p.root),nt},sig:$=>{let X=s_+$;return $<.95?ct(X):$<1.4?Zs(Er.clone().add(d(0,.1,0)),Gl,Ni.clone().add(d(0,-.12,0)),on($,.95,1.4)).add(x(X)):st(X)}},Pt={label:"DIGITAL TWIN",cam:[d(-.3,3.2,14.2),d(-.2,2.05,0)],floor:[.95,0,.5],pose:()=>{},blocks:($,X)=>(D($,X),[S,M]),style:$=>$===0?{gain:1}:{gain:.95,dash:.17},shape:($,X)=>{let nt=new as($);ot(nt,p,it(16e3,$),it(1500,$),.7,X),nt.add(et(it(3500,$),[1.25,1.75,2.4,2.8],X),.45,p.root),nt.add(br(it(3e3,$),4,X,.02,.9),.22,p.root),ot(nt,E,it(16e3,$),it(1500,$),.55,X);{let Tt=nt.left(),pt=new Float32Array(Tt*3);for(let P=0;P<Tt;P++){let b=X()<.5,Z=Math.round(X()*8)*(5.8/8)-2.9,lt=(X()*2-1)*2.9;pt[P*3]=b?lt:Z,pt[P*3+1]=.02,pt[P*3+2]=b?Z:lt}nt.add(pt,.4,E.root)}return nt},sig:$=>{let X=r_+$;if($<1)return st(X);if($<2.1){let nt=st(X),Tt=mt(X);return Zs(nt,nt.clone().lerp(Tt,.5).add(St(4)),Tt,on($,1,2.1))}return mt(X)}},B={label:"AR / VR / MR / XR",cam:[d(.2,2.9,14),d(.3,2.45,.3)],floor:[.6,0,0],pose:()=>{},blocks:($,X)=>{D($,X);let nt=new Ke;return nt.add(Y.lines,Y.H),nt.add(Y.fov,null),A=nt.build($,X),[A,M]},style:$=>$===0?{gain:1}:{gain:.9,dash:.17},shape:($,X)=>{let nt=new as($);for(let Tt of Dl([A],it(2e4,$),X))nt.add(Tt.pts,.55,Tt.obj);nt.add(ea(Y.visorGeo,it(6e3,$),X),.5,Y.H),ot(nt,E,it(15e3,$),it(1500,$),.55,X),nt.add(br(it(6e3,$),3,X,.02,.3),.3,E.root);{let Tt=nt.left(),pt=new Float32Array(Tt*3),P=d(),b=0;Y.panels.forEach((Z,lt)=>{let rt=lt===3?Tt-b:Math.floor(Tt/4);Z.G.updateMatrixWorld(!0);for(let tt=0;tt<rt;tt++,b++){let wt=Math.floor(X()*4),yt=X()-.5;P.set(wt<2?yt*Z.w:(wt===2?-1:1)*Z.w/2,wt<2?(wt===0?-1:1)*Z.h/2:yt*Z.h,0).applyMatrix4(Z.G.matrixWorld),pt[b*3]=P.x,pt[b*3+1]=P.y,pt[b*3+2]=P.z}}),nt.add(pt,.36)}return nt},sig:$=>{let X=o_+$;return $<.3?mt(X):$<1.3?Y.F.clone():$<2.3?Y.F.clone().lerp(K,on($,1.3,2.3)):K.clone()}},Zt=B.sig;return B.sig=$=>$<.36?Y.F.clone():Zt($),{physical:gt,twin:Pt,xr:B,P:p,T:E,g5:Y}}function md(i){let{scene:t,LW:e,rng:n,pick:s}=i,r=[],o=[],a=(W,_t=.04)=>(o.push({G:W,y:W.position.y,ph:n()*pe,amp:_t}),W),c=a(i.group(t,...s(i.WIDE?[-5.9,.95,.2,.2]:[-4.9,.95,.2,.2],[-3.2,0,.2,.1])),.03);c.scale.setScalar(s(1,.8));let l=4.5,h=3.7,f=W=>.32+2.95/(1+Math.exp(-(W-2.3)*1.75)),u=[];for(let W=0;W<=60;W++){let _t=.15+W/60*(l-.45);u.push(d(_t,f(_t),.006))}let m=new zn(u),x=[],y=Xs(5);{let W=new Yt;W.path([d(0,h,0),d(0,0,0),d(l,0,0)],{w:1}),gi(W,d(0,h,0),d(0,1,0),.1,{w:1}),gi(W,d(l,0,0),d(1,0,0),.1,{w:1},d(0,1,0));for(let A=1;A<=9;A++)W.path([d(A*.47,0,0),d(A*.47,A%3===0?-.1:-.06,0)],{w:.7});for(let A=1;A<=7;A++)W.path([d(0,A*.47,0),d(A%2===0?-.1:-.06,A*.47,0)],{w:.7});for(let A=1;A<=3;A++)W.path([d(.05,A*.94,0),d(l-.2,A*.94,0)],{w:.2,dash:.08,gap:.08});for(let A=0;A<26;A++){let D=.25+A/25*(l-.7)+(y()-.5)*.1,H=ye(f(D)+(y()+y()+y()-1.5)*.42,.12,h-.15);if(x.push(d(D,H,0)),W.path(Ht(d(D,H,0),.048,10,"z"),{closed:!0,w:1.05}),A%3===0){let ot=.14+.14*y();W.path([d(D,H-ot,0),d(D,H-.06,0)],{w:.55}),W.path([d(D,H+.06,0),d(D,H+ot,0)],{w:.55});for(let et of[-1,1])W.path([d(D-.04,H+et*ot,0),d(D+.04,H+et*ot,0)],{w:.55})}}W.path([d(.15,.2,0),d(l-.3,3.35,0)],{w:.4,dash:.12,gap:.1});let _t=[];for(let A=0;A<=50;A++){let D=.15+A/50*(l-.45);_t.push(d(D,ye(f(D)+.42*Math.sin(D*4.6+.5)*(.4+.2*D),.05,h-.1),0))}W.path(_t,{w:.36,dash:.07,gap:.07});let T=.5,S=h-.5,M=.17;W.path([d(T+M,S+M*1.25,0),d(T-M,S+M*1.25,0),d(T+M*.15,S,0),d(T-M,S-M*1.25,0),d(T+M,S-M*1.25,0)],{w:1}),W.path([d(T+.3,S+.07,0),d(T+.86,S+.07,0)],{w:.6}),W.path([d(T+.3,S-.08,0),d(T+.62,S-.08,0)],{w:.45}),r.push([c,W])}let g=new Yt;g.path(u,{w:2}),g.tip=2.4,i.accent(g,c,e*1.5);let p=new Yt;for(let W of[-1,1])p.path(u.map((_t,T)=>d(_t.x,_t.y+W*(.2+.1*Math.sin(T*.11)),.004)),{w:.6,dash:.1,gap:.07});for(let W of x)p.path([W.clone().setZ(.004),d(W.x,f(W.x),.004)],{w:.75,u0:W.x/l,u1:W.x/l});i.accent(p,c,e);let E=s(d(.35,2.75,.5),d(-1.9,4,.3)),w=i.group(t,E.x,E.y,E.z),v=new se;w.add(v),w.scale.setScalar(s(1,.8));{let W=new Yt,_t=.82;for(let M=0;M<3;M++){let A=M/3*pe+.42,D=(M+1)/3*pe-.42,H=Ht(d(),_t,18,"z",A,D);W.path(H,{w:.9,pulse:2}),gi(W,H[H.length-1],H[H.length-1].clone().sub(H[H.length-3]),.1,{w:1})}W.path(Ht(d(),_t+.2,40,"z"),{closed:!0,w:.3,dash:.1,gap:.1}),W.lam=1.3,r.push([v,W]);let T=new Yt,S=M=>d(Math.cos(M/3*pe+Math.PI/2)*_t,Math.sin(M/3*pe+Math.PI/2)*_t,0);{let M=S(0);T.path(Ht(M.clone().add(d(0,.05,0)),.14,18,"z",-.9,Math.PI+.9),{w:1}),T.path([d(M.x-.075,M.y-.1,0),d(M.x+.075,M.y-.1,0)],{w:.9}),T.path([d(M.x-.055,M.y-.16,0),d(M.x+.055,M.y-.16,0)],{w:.9});for(let A of[.5,1.57,2.64])T.path([d(M.x+Math.cos(A)*.2,M.y+.05+Math.sin(A)*.2,0),d(M.x+Math.cos(A)*.27,M.y+.05+Math.sin(A)*.27,0)],{w:.8})}{let M=S(1);T.path([d(M.x-.055,M.y+.2,0),d(M.x-.055,M.y+.04,0),d(M.x-.19,M.y-.18,0),d(M.x+.19,M.y-.18,0),d(M.x+.055,M.y+.04,0),d(M.x+.055,M.y+.2,0)],{w:1}),T.path([d(M.x-.085,M.y+.2,0),d(M.x+.085,M.y+.2,0)],{w:1}),T.path([d(M.x-.125,M.y-.07,0),d(M.x+.125,M.y-.07,0)],{w:.7}),T.path(Ht(d(M.x+.02,M.y-.125,0),.022,6,"z"),{closed:!0,w:.8}),T.path(Ht(d(M.x-.05,M.y-.13,0),.015,6,"z"),{closed:!0,w:.8})}{let M=S(2);T.path([d(M.x-.17,M.y+.16,0),d(M.x-.17,M.y-.15,0),d(M.x+.19,M.y-.15,0)],{w:.9});for(let A=0;A<3;A++){let D=M.x-.11+A*.1,H=[.1,.17,.26][A];T.path([d(D,M.y-.15,0),d(D,M.y-.15+H,0),d(D+.06,M.y-.15+H,0),d(D+.06,M.y-.15,0)],{w:.9})}}r.push([w,T])}let V=a(i.group(t,...s(i.WIDE?[4.45,4,.1,-.26]:[3.45,4,.1,-.26],[1.9,4.15,.1,-.18])));V.scale.setScalar(s(1,.7));let L=[];{let W=new Yt,_t=[3,5,5,2],T=[-1.2,-.4,.4,1.2];_t.forEach((S,M)=>{L.push([]);for(let A=0;A<S;A++){let D=d(T[M],(A-(S-1)/2)*.38,0);L[M].push(D),W.path(Ht(D,.085,14,"z"),{closed:!0,w:1.05}),(A+M)%2===0&&W.path(Ht(D,.035,8,"z"),{closed:!0,w:.9})}});for(let S=0;S<3;S++)for(let M of L[S])for(let A of L[S+1]){let D=A.clone().sub(M).normalize();W.path([M.clone().addScaledVector(D,.095),A.clone().addScaledVector(D,-.095)],{w:.2+.2*n(),pulse:n()<.25?2:0})}for(let S of L[0])W.path([d(S.x-.42,S.y,0),d(S.x-.1,S.y,0)],{w:.6});for(let S of L[3])W.path([d(S.x+.1,S.y,0),d(S.x+.4,S.y,0)],{w:.6}),gi(W,d(S.x+.42,S.y,0),d(1,0,0),.07,{w:.8},d(0,1,0));W.lam=1.1,r.push([V,W])}let N=a(i.group(t,...s(i.WIDE?[4,1.25,.6,-.22]:[3,1.25,.6,-.22],[1.8,1.05,.5,-.12])));N.scale.setScalar(s(1,.62));let U=d(1.62,.62,0);{let W=new Yt,_t=[-1.75,-1.15,-.55,.05,.65];W.path([d(-2.1,0,0),d(1.25,0,0)],{w:.9,pulse:2}),W.path([d(1.25,0,0),d(1.9,0,0)],{w:.5,dash:.08,gap:.07});for(let M of _t)W.path(Ht(d(M,0,0),.07,12,"z"),{closed:!0,w:1.1});let T=M=>{W.path([d(M.x-.07,M.y-.07,0),d(M.x+.07,M.y+.07,0)],{w:1.2}),W.path([d(M.x-.07,M.y+.07,0),d(M.x+.07,M.y-.07,0)],{w:1.2})},S=(M,A,D,H)=>{let ot=[...ei(d(M,0,0),d(M+.28,0,0).setY(A*.1),d(M+.42,A,0),10),d(D,A,0)];return ot[5]=d(M+.3,A*.5,0),W.path(ot,H),ot};S(_t[0],.5,-.55,{w:.7}),W.path(Ht(d(-1,.5,0),.05,8,"z"),{closed:!0,w:.9}),T(d(-.47,.5,0)),S(_t[1],-.5,.3,{w:.7}),W.path(Ht(d(-.35,-.5,0),.05,8,"z"),{closed:!0,w:.9}),T(d(.38,-.5,0)),S(_t[2],1,.25,{w:.6,dash:.09,gap:.06}),T(d(.33,1,0)),S(_t[3],.62,U.x-.16,{w:1,pulse:2});for(let M of[.75,1.1])W.path(Ht(d(M,.62,0),.055,10,"z"),{closed:!0,w:1});W.path(Ht(U,.1,14,"z"),{closed:!0,w:1.1}),W.lam=1.5,r.push([N,W])}let R=new Yt;R.path(Ht(U.clone().setZ(.004),.25,30,"z",Math.PI/2,Math.PI/2+pe),{w:1.7,u0:0,u1:.6}),R.path(Vn(U.x,U.y,.2,.004),{w:2,u0:.5,u1:.85}),R.path([d(U.x+.3,U.y,.004),d(U.x+.85,U.y,.004)],{w:1.4,u0:.75,u1:1}),gi(R,d(U.x+.87,U.y,.004),d(1,0,0),.1,{w:1.4,u0:.95,u1:1},d(0,1,0)),i.accent(R,N,e*1.3),t.updateMatrixWorld(!0);let _=(W,_t)=>W.localToWorld(_t.clone()),I=_(V,L[0][1]),O=_(V,L[1][2]),J=_(V,L[2][2]),Y=_(V,L[3][0]),ct=_(N,U),st=(W,_t,T)=>Ae($t(_t,T,W)),mt=(W,_t,T,S)=>{let M=1-T,A=W.clone().lerp(_t,.5).add(d(0,S,.5));return d(M*M*W.x+2*M*T*A.x+T*T*_t.x,M*M*W.y+2*M*T*A.y+T*T*_t.y,M*M*W.z+2*M*T*A.z+T*T*_t.z)},K=1.1,St=2.25,Lt=null;return{label:"APPLIED RESEARCH MINDSET",cam:[d(-.4,2.75,12.6),d(0,2.55,0)],floor:[.5,0,0],pose(W,_t,T){for(let M of o)M.G.position.y=M.y+M.amp*Math.sin(T*4+M.ph);v.rotation.z=-T*2;let S=kn($t(3.55,3.95,W));g.set(Ae($t(K,St,W)),S,1),p.set(Ae($t(K+.25,St+.35,W)),S,.9),R.set(Ue($t(3.2,3.75,W)),kn($t(3.8,4,W)),1)},blocks(W,_t){let T=new Ke;for(let[M,A]of r)T.add(A,M);let S=T.build(W*2,_t);return this.used=T.used,Lt=S.split(),Lt},style:()=>({gain:1}),shape(W,_t){return Ui(W,_t,Lt,{frac:.42,amp:.5,extra:T=>{let S=Math.round(W*.3),M=new Float32Array(S*3);for(let A=0;A<S;A++){let D=.15+_t()*(l-.5),H=(_t()+_t()+_t()+_t()-2)*.5;M[A*3]=D,M[A*3+1]=ye(f(D)+H*.62,.05,h-.1),M[A*3+2]=(_t()-.5)*.5}T.add(M,A=>.42+.3*(A*7919%13)/13,c)}})},sig(W){return W<K?_(c,u[0]):W<St?c.localToWorld(m.at(Ae($t(K,St,W)),d())):W<2.7?mt(_(c,u[u.length-1]),I,st(W,St,2.7),.7):W<2.85?I.clone().lerp(O,st(W,2.7,2.85)):W<3?O.clone().lerp(J,st(W,2.85,3)):W<3.15?J.clone().lerp(Y,st(W,3,3.15)):W<3.55?mt(Y,ct,st(W,3.15,3.55),.35):ct.clone()}}}var cs=14e3,an=4200,_i=3.7,Js=2,gd=.8,h_=.3,xd=.72,sa=6.3,u_=i=>pe*i/fe;var Ar=i=>i*i*i*(i*(i*6-15)+10);function _d(i,t,e,n={}){var Rr,Cr,C,j;let s=n.live===!0,r=n.view||null,o=r?r.fw:t,a=r?r.fh:e,c=new Io({canvas:i,antialias:!1,alpha:!1,preserveDrawingBuffer:!s,powerPreference:"high-performance"});c.setPixelRatio(1),c.setSize(t,e,!1),c.outputColorSpace=Di,c.toneMapping=qn;let h=!!c.extensions.get("EXT_color_buffer_float")||!!c.extensions.get("EXT_color_buffer_half_float")?is:Fn,f=new Vt(t,e),u=Xs(6),m=new Ii,x=new Ii,y=o<a,g=y?56:30,p=new nn(g,o/a,.3,200);r&&p.setViewOffset(r.fw,r.fh,r.x,r.y,t,e);let E=o/a>2.1?(o/a>2.5?1.4:n.theme==="paper"?1.62:1.5)*o/1920:n.theme==="paper"?1.4*Math.min(o,a)/720:Math.max(1.1,1.55*Math.min(o,a)/1080),w=n.theme!=="dark",v=n.theme==="paper",V=o/a>2.1,L=o/a>2.5,N=v&&(L||n.soft===!0);Ke.vertical=!1,Ke.span=y?3.7:6.5,Yt.inkMax=N||n.inkMax===!0;let U=[],R=[],I={scene:m,front:x,res:f,LW:E,LIGHT:w,PAPER:v,BAND:V,WIDE:L,SOFT:N,rng:u,W:o,H:a,camera:p,bodyMat:(F=.012,z=.5,k=.05,ut=.9)=>new we({vertexShader:qu,fragmentShader:Yu,transparent:!0,depthWrite:!0,side:_n,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:3,uniforms:{uOpacity:{value:1},uBase:{value:v?.07+F*.6:w?.2+F:F},uRim:{value:v?z*.3:w?z*.7:z},uKey:{value:v?ut*.14:w?ut:k},uInk:{value:0}}}),PORTRAIT:y,shadow:(F,z,k,ut=0,dt=0,vt=1)=>{let ft=new ce(new On(1,1).rotateX(-Math.PI/2),new we({vertexShader:id,fragmentShader:sd,transparent:!0,blending:hn,depthWrite:!1,uniforms:{uOp:{value:0},uK:{value:.13*vt}}}));return ft.position.set(ut,.004,dt),ft.scale.set(z,1,k),ft.renderOrder=-40,ft.visible=!1,v&&F.add(ft),ft},setShadows:(F,z)=>{for(let k of F)k.material.uniforms.uOp.value=z,k.visible=v&&z>.02},pick:(F,z)=>y?z:F,setBody:(F,z,k)=>{F.uniforms.uOpacity.value=k;let ut=k>.02;for(let dt of z)dt.visible=ut},accent:(F,z,k=E,ut={})=>(z.add(F.build(f,k,{depthTest:!1,order:8,...ut})),U.push(F),F.set(0,0,0),F),dyn:(F,z=E,k={},ut=m)=>{let dt=new Gs(F,f,z,{depthTest:!1,order:8,...k});return ut.add(dt.mesh),dt},group:(F,z=0,k=0,ut=0,dt=0)=>{let vt=new se;return vt.position.set(z,k,ut),vt.rotation.y=dt,F.add(vt),vt},glassPanel:(F,z,k,ut=.09)=>{let dt=new we({vertexShader:td,fragmentShader:ed,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{tBlur:{value:null},uRes:{value:f},uSize:{value:new Vt(z,k)},uRad:{value:ut},uOp:{value:0}}}),vt=new ce(new On(z,k),dt);vt.renderOrder=1,F.add(vt);let ft={mat:dt,mesh:vt,op:0,set(Dt){ft.op=Dt,dt.uniforms.uOp.value=Dt,vt.visible=Dt>.01}};return R.push(ft),ft}},O=new we({vertexShader:Nl,fragmentShader:Gu,depthTest:!1,depthWrite:!1,uniforms:{uLoop:{value:0},uAspect:{value:o/a},uPoolA:{value:d(-.5,.15,.2)},uPoolB:{value:d(.55,-.15,.16)},uLift:{value:0},uRib:{value:w?.34:.17}}}),J=new Ie;J.setAttribute("position",new _e([-1,-1,0,3,-1,0,-1,3,0],3));let Y=new ce(J,O);Y.frustumCulled=!1,Y.renderOrder=-100,m.add(Y),Y.visible=!v;let ct=new we({vertexShader:Wu,fragmentShader:Xu,transparent:!0,blending:hn,depthWrite:!1,uniforms:{uGrid:{value:1},uDots:{value:0},uCenter:{value:new Vt(0,0)},uPingR:{value:0},uPingA:{value:0},uSpot:{value:0},uCam:{value:d()},uLines:{value:v&&!N?0:1}}}),st=new ce(new On(160,160).rotateX(-Math.PI/2),ct);st.position.y=-.02,st.renderOrder=-50,st.frustumCulled=!1,m.add(st);let mt=pd(I),K=[od(I),ad(I),cd(I),mt.physical,mt.twin,mt.xr,md(I)],St=(F,z,k=d())=>k.set(y?F*.5:F,y?2.5+.72*Math.sin(.5*F+z):2.6+.8*Math.sin(.5*F+z),.9+.5*Math.cos(.4*F+z*.6)),Lt=(F,z)=>z*.85+F*1.7,W={};{W.trail=new Gs(34,f,E*(v&&!N?1.9:1.5),{depthTest:!1,order:9}),m.add(W.trail.mesh),W.K=34;let z=new Ie;z.setAttribute("position",new _e([0,0,0],3)),W.mat=new we({transparent:!0,blending:hn,depthTest:!1,depthWrite:!1,uniforms:{uSize:{value:(v?N?30:36:26)*Math.min(o,a)/1080},uI:{value:1}},vertexShader:"uniform float uSize; void main(){ gl_PointSize=uSize; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"precision highp float; uniform float uI; void main(){ float r=length(gl_PointCoord-0.5)*2.0; float a=exp(-r*r*7.0)*3.2+exp(-r*r*1.6)*0.5; a*=1.0-smoothstep(0.85,1.0,r); gl_FragColor=vec4(vec3(a*uI),1.0); }"}),W.head=new Bs(z,W.mat),W.head.frustumCulled=!1,W.head.renderOrder=10,m.add(W.head),v&&(W.scene=new Ii,W.scene.add(W.trail.mesh),W.scene.add(W.head));let k=_i+.1*Js,ut=_i+.9*Js,dt=(vt,ft,Dt)=>{let kt=K[vt].sig(Dt),Bt=K[ft].sig(Dt-Ce),Jt=$t(k,ut,Dt),jt=y?2:1,Kt=sa*.72,Me=ye(kt.x*jt,-Kt,Kt),Wt=ye(Bt.x*jt,-Kt,Kt),Xt=St(re(Me,Wt,Ae($t(.1,.9,Jt))),Lt(vt,Dt-_i)),je=Ar(ye(Jt/.36)),ae=Ar(ye((Jt-.64)/.36));return kt.clone().lerp(Xt,je).lerp(Bt,ae)};W.at=vt=>{let ft=(vt%fe+fe)%fe,Dt=Math.min(ti-1,Math.floor(ft/Ce)),kt=ft-Dt*Ce;return kt>=k?dt(Dt,(Dt+1)%ti,kt):kt<ut-Ce?dt((Dt+ti-1)%ti,Dt,kt+Ce):K[Dt].sig(kt)}}let _t=new Gs(an*2,f,E,{depthTest:!0,order:5});m.add(_t.mesh),_t.mesh.visible=!0;let T=new Float32Array(an*6),S=new Float32Array(an*6),M=new Float32Array(an),A=new Float32Array(an),D=new Float32Array(an*2*4);{let F=Xs(77);for(let z=0;z<D.length;z++)D[z]=F()}let H=(F,z)=>{var k;return L&&F.camW?F.camW:V&&F.camB?F.camB:y?(k=F.camP)!=null?k:[d(.3+.5*Math.sin(z*2.4),7+.25*Math.cos(z*1.7),14+.5*Math.sin(z*1.3+1)),d(.12*Math.sin(z*2.4+1),5.6,0)]:F.cam},ot=new Li(K.map((F,z)=>H(F,z)[0]),!0,"centripetal",.5),et=new Li(K.map((F,z)=>H(F,z)[1]),!0,"centripetal",.5),it=d(),gt=F=>qt(-1,.6,F)*(1-qt(4,5.6,F));function Pt(F){let z=u_(F),k=(F-2.5)/Ce,ut=Math.floor(k),dt=k-ut,vt=De((ut+re(dt,dt*dt*(3-2*dt),.55))/ti);ot.getPoint(vt,p.position),et.getPoint(vt,it),p.position.x+=.12*Math.sin(z*3+.6),p.position.y+=.07*Math.sin(z*5+1.9),p.up.set(Math.sin(z*2+.4)*.012,1,0),y||p.position.sub(it).multiplyScalar(L?1.24:V?1.15:1.06).add(it),V&&(p.position.y+=L?.62:.6,it.y+=L?.62:.6),p.lookAt(it),p.updateMatrixWorld(!0),O.uniforms.uLoop.value=z,O.uniforms.uPoolA.value.set(-.52+.2*Math.cos(z+1),.14+.16*Math.sin(2*z+.4),w?.26:.2),O.uniforms.uPoolB.value.set(.55+.18*Math.cos(z+3.2),-.12+.14*Math.sin(z+2),w?.22:.17);let ft=0,Dt=0,kt=0;K.forEach((Jt,jt)=>{var Me;let Kt=gt(dn(F,jt));ft+=Kt*Jt.floor[0],Dt+=Kt*Jt.floor[1],kt+=Kt*((Me=Jt.floor[2])!=null?Me:0)}),ct.uniforms.uGrid.value=N?1.15*Math.max(ft,.75):ft*(v?.55:1),ct.uniforms.uCenter.value.set(it.x,it.z);let Bt=((F-.5)%Ce+Ce)%Ce;return ct.uniforms.uPingR.value=.6+Bt*5,ct.uniforms.uPingA.value=v?0:Math.pow(1-ye(Bt/2.6),2)*qt(0,.15,Bt)*kt,ct.uniforms.uSpot.value=v?0:.8,K.forEach((Jt,jt)=>Jt.pose(dn(F,jt),F,z)),z}let B=[];{let F=Xs(11);K.forEach((z,k)=>{let ut=k*Ce+2.5;Pt(ut),m.updateMatrixWorld(!0),x.updateMatrixWorld(!0),z.blk=z.blocks(an,F);let dt=z.shape(cs,F);dt.finalize(ut,F),B.push(dt)})}let Zt=new Ie,$=new Re(new Float32Array(cs*3),3),X=new Re(new Float32Array(cs*3),3),nt=new Re(new Float32Array(cs),1),Tt=new Re(new Float32Array(cs),1);$.setUsage(Ml),X.setUsage(Ml);let pt=new Float32Array(cs*4);for(let F=0;F<cs*4;F++)pt[F]=u();Zt.setAttribute("position",$),Zt.setAttribute("posA",$),Zt.setAttribute("posB",X),Zt.setAttribute("ampA",nt),Zt.setAttribute("ampB",Tt),Zt.setAttribute("rnd",new Re(pt,4));let P=a/(2*Math.tan(g*Math.PI/360)),b=()=>({uMix:{value:0},uLoop:{value:0},uT:{value:0},uFocus:{value:10},uAperture:{value:.75},uPx:{value:P},uSize:{value:.0145},uGain:{value:.5},uMaxCoc:{value:12},uSig:{value:d()}}),Z=new we({vertexShader:Fl,fragmentShader:Ol,uniforms:b(),transparent:!0,blending:hn,depthWrite:!1,depthTest:!0}),lt=new Bs(Zt,Z);lt.frustumCulled=!1,lt.renderOrder=6,m.add(lt);let rt=650,tt=new Ie;{let F=new Float32Array(rt*3),z=new Float32Array(rt),k=new Float32Array(rt*4);for(let vt=0;vt<rt;vt++){F[vt*3]=(u()*2-1)*17,F[vt*3+1]=-.5+u()*10,F[vt*3+2]=-15+u()*25,z[vt]=.35+.65*u();for(let ft=0;ft<4;ft++)k[vt*4+ft]=u()}let ut=new Re(F,3);tt.setAttribute("position",ut),tt.setAttribute("posA",ut),tt.setAttribute("posB",ut);let dt=new Re(z,1);tt.setAttribute("ampA",dt),tt.setAttribute("ampB",dt),tt.setAttribute("rnd",new Re(k,4))}let wt=new we({vertexShader:Fl.replace("0.012*vec3","0.32*vec3"),fragmentShader:Ol,uniforms:b(),transparent:!0,blending:hn,depthWrite:!1,depthTest:!0});wt.uniforms.uSize.value=.022,wt.uniforms.uGain.value=.42,wt.uniforms.uMaxCoc.value=30,wt.uniforms.uAperture.value=1.5;let yt=new Bs(tt,wt);yt.frustumCulled=!1,yt.renderOrder=7,m.add(yt);let It=new Ii,zt=new Os(0,o,a,0,-1,1),at=[];if(n.labels!==!1){let F=Math.min(o,a*(y?.9:1.7777777777777777))/1920,z=Math.max(11,Math.round((y?47:21)*F)),k=Math.round(o*((Rr=n.labelX)!=null?Rr:y?.19:.165)),ut=Math.round(a*(1-((Cr=n.labelY)!=null?Cr:y?.116:.128)));K.forEach((dt,vt)=>{let ft=document.createElement("canvas"),Dt=ft.getContext("2d"),kt=`500 ${z}px NXMono, "JetBrains Mono", ui-monospace, monospace`;Dt.font=kt;try{Dt.letterSpacing=`${(.2*z).toFixed(1)}px`}catch{}let Bt=Math.round(z*1.7),Jt=Math.round(z*.75),jt=Math.ceil(Dt.measureText(dt.label).width);ft.width=Bt+Jt+jt+4,ft.height=Math.round(z*1.7),Dt.font=kt;try{Dt.letterSpacing=`${(.2*z).toFixed(1)}px`}catch{}Dt.fillStyle="#fff",Dt.textBaseline="middle",Dt.fillRect(0,Math.round(ft.height/2)-1,Bt,Math.max(1.5,z*.09)),Dt.fillText(dt.label,Bt+Jt,ft.height/2+z*.04);let Kt=new Lo(ft);Kt.minFilter=vn,Kt.magFilter=vn,Kt.generateMipmaps=!1,Kt.colorSpace=Xn;let Me=new we({transparent:!0,blending:hn,depthTest:!1,depthWrite:!1,uniforms:{tMap:{value:Kt},uOp:{value:0},uRev:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"precision highp float; varying vec2 vUv; uniform sampler2D tMap; uniform float uOp; uniform float uRev; void main(){ float a=texture2D(tMap,vUv).a; float m=1.0-smoothstep(uRev-0.04,uRev,vUv.x); gl_FragColor=vec4(vec3(a*uOp*m*"+(y?"2.6":"1.9")+"),1.0); }"}),Wt=new ce(new On(ft.width,ft.height),Me);Wt.frustumCulled=!1,It.add(Wt),at.push({mesh:Wt,mat:Me,w:ft.width,x:k,y:ut})})}function Rt(F,z){K.forEach((dt,vt)=>dt.post&&dt.post(dn(F,vt),F,z));let k=W.trail;k.begin();let ut=W.at(F);W.head.position.copy(ut),W.mat.uniforms.uI.value=.9+.25*Math.sin(z*63);for(let dt=1;dt<=W.K;dt++){let vt=W.at(F-dt*.0105),ft=1-(dt-1)/W.K,Dt=1-dt/W.K;vt.distanceToSquared(ut)>1e-8&&k.seg(ut,vt,2.6*ft*ft,2.6*Dt*Dt),ut=vt}k.end(),at.forEach((dt,vt)=>{let ft=dn(F,vt),Dt=qt(.4,.8,ft)*(1-qt(3.75,4.1,ft)),kt=Ue($t(.4,1.25,ft));dt.mat.uniforms.uOp.value=Dt,dt.mat.uniforms.uRev.value=kt*1.05,dt.mesh.visible=Dt>.004,dt.mesh.position.set(Math.round(dt.x+dt.w/2-(1-kt)*16),dt.y,0)})}let Nt=N||n.inkMax===!0,At=F=>F+.3*qt(0,.12,F)*Math.max(0,1-F),Mt=N?.86:.7;function Ot(F,z,k,ut,dt){let vt=_t.pos.array,ft=_t.col.array,Dt=ut>=0?W.at(z*Ce+_i):null;for(let kt=0;kt<2;kt++){let Bt=kt*an,Jt=K[z].blk[kt],jt=K[z].style(kt,dn(F,z)),Kt=vt.subarray(Bt*6,(Bt+an)*6);if(ut<0){Jt.eval(F,jt,Kt,M);for(let oe=0,Qt=Bt*6;oe<an;oe++,Qt+=6){let te=Nt?At(M[oe]):M[oe];ft[Qt]=ft[Qt+1]=ft[Qt+2]=ft[Qt+3]=ft[Qt+4]=ft[Qt+5]=te}continue}let Me=K[k].blk[kt],Wt=K[k].style(kt,dn(F,k));if(Jt.eval(F,jt,T,M),Me.eval(F,Wt,S,A),Nt)for(let oe=0;oe<an;oe++)M[oe]=At(M[oe]),A[oe]=At(A[oe]);if(Jt.family===Me.family){let oe=Ar(ye(ut*1.6));for(let Qt=0;Qt<an*6;Qt++)Kt[Qt]=T[Qt]+(S[Qt]-T[Qt])*oe;for(let Qt=0,te=Bt*6;Qt<an;Qt++,te+=6){let cn=M[Qt]+(A[Qt]-M[Qt])*oe;ft[te]=ft[te+1]=ft[te+2]=ft[te+3]=ft[te+4]=ft[te+5]=cn}continue}let Xt=Jt.ch,je=14,ae=an*2,mn=je/ae,An=Lt(z,dt);for(let oe=0,Qt=0,te=Bt*6;oe<an;oe++,Qt+=6,te+=6){let cn=Xt[oe]*.03,vi=2*oe+kt,Qe=vi%je,Rn=(Qe+.5)/je*2-1,Hn=.34+.4*De(Qe*.618),Oi=0,Pr=0,Ir=0,Wl=0,Xl=0,ql=0,Yl=0;for(let Gn=0;Gn<2;Gn++){let Cn=Qt+Gn*3,ls=T[Cn],tr=T[Cn+1],Bi=T[Cn+2],Zl=ls-Dt.x,Jl=tr-Dt.y,$l=Bi-Dt.z,vd=(.9*ye(Math.sqrt(Zl*Zl+Jl*Jl+$l*$l)/10.5)+cn)*(1-gd),Kl=ye((ut-vd)/gd),hs=Ar(ye(Kl/h_)),Wn=Ar(ye((Kl-xd)/(1-xd))),zi=-sa+2*sa*Math.min(1,vi/ae+Gn*mn),jl=.55*zi+An*.45,Ql=qt(1,.7,Math.abs(zi)/sa),th=(.5+.3*Math.sin(.7*zi+1+An*.5))*(.06+.94*Ql),eh=.8*Math.sin(.5*zi+An)+Rn*th*Math.cos(jl),aa=.9+.5*Math.cos(.4*zi+An*.6)+Rn*th*Math.sin(jl),ca=y?zi*.5:zi,la=y?2.5+eh*.9:2.6+eh,er=ls+(ca-ls)*hs,nr=tr+(la-tr)*hs,ir=Bi+(aa-Bi)*hs;er+=(S[Cn]-er)*Wn,nr+=(S[Cn+1]-nr)*Wn,ir+=(S[Cn+2]-ir)*Wn,Kt[Cn]=er,Kt[Cn+1]=nr,Kt[Cn+2]=ir;let Lr=M[oe]+(Hn*(.25+.75*Ql)-M[oe])*hs;Lr+=(A[oe]-Lr)*Wn;{let ha=1-hs,yd=1-Mt*qt(1,.86,hs)*(1-ha*ha*ha),Md=1-Mt*qt(0,.14,Wn)*(1-Wn*Wn*Wn*Wn*Wn);Lr*=yd*Md}ft[te+Gn*3]=ft[te+Gn*3+1]=ft[te+Gn*3+2]=Lr,Gn===0?(Oi=er,Pr=nr,Ir=ir,Wl=ca,Xl=la,ql=aa):(Oi-=er,Pr-=nr,Ir-=ir,Yl=Math.hypot(ca-Wl,la-Xl,aa-ql))}let oa=Math.sqrt(Oi*Oi+Pr*Pr+Ir*Ir);if(oa>.1){let Gn=Math.hypot(T[Qt]-T[Qt+3],T[Qt+1]-T[Qt+4],T[Qt+2]-T[Qt+5]),Cn=Math.hypot(S[Qt]-S[Qt+3],S[Qt+1]-S[Qt+4],S[Qt+2]-S[Qt+5]),ls=Math.max(Gn,Cn,Yl,.04)*2.2;if(oa>ls){let tr=Math.pow(ls/oa,1.6);for(let Bi=0;Bi<6;Bi++)ft[te+Bi]*=tr}}}}_t.pos.needsUpdate=!0,_t.col.needsUpdate=!0}let bt=s?V?o/1920:y?Math.min(o,a)/720:a/1080:1,Ct=t/bt,G=e/bt,Ut=(C=n.samples)!=null?C:4,Q=new un(t,e,{type:h,samples:Ut,depthBuffer:!0}),ht=new un(t,e,{type:h,samples:s?0:4,depthBuffer:!1}),xt=(F,z)=>new un(Math.max(2,Math.round(F)),Math.max(2,Math.round(z)),{type:h,depthBuffer:!1}),Et=[2,4,8,16].map(F=>({a:xt(Ct/F,G/F),b:xt(Ct/F,G/F)})),Gt=xt(Ct/4,G/4),le=xt(Ct/4,G/4),Se=new Ii,ie=new Os(-1,1,1,-1,0,1),Ve=new ce(J,null);Ve.frustumCulled=!1,Se.add(Ve);let He=(F,z)=>new we({vertexShader:Nl,fragmentShader:F,uniforms:z,depthTest:!1,depthWrite:!1}),fn=He($u,{tSrc:{value:null},uTexel:{value:new Vt},uThresh:{value:0}}),be=He(ju,{tSrc:{value:null},uDir:{value:new Vt}}),Be=He(Qu,{tScene:{value:null},tB1:{value:null},tB2:{value:null},tB3:{value:null},tB4:{value:null},uBloom:{value:v?N?.32:.1:w?.7:.5},uStreak:{value:new Vt}}),pn=He(nd,{tSrc:{value:null},uRes:{value:f},uFrame:{value:0},uGrain:{value:v?0:.017},uVig:{value:v?0:.3},uExposure:{value:v?N?1.45:1.7:1},uMono:{value:0},uLight:{value:n.theme==="dark"||v?0:1},uPaper:{value:v?1:0},tSig:{value:null},tShadow:{value:null},uShadow:{value:v&&!N?(j=n.shadow)!=null?j:.5:0},uShOff:{value:new Vt(0,22*bt/e)},uEdge:{value:v?L?2:1:0},uTop:{value:L&&!v?1:0},uSoft:{value:N?1:0}}),ii=v?xt(Ct/4,G/4):null,$s=v?xt(Ct/4,G/4):null,Fi=He(Ku,{tSrc:{value:null},uTexel:{value:new Vt(bt/t,bt/e)},uCap:{value:.1}}),Ks=v?new un(t,e,{samples:Ut,depthBuffer:!1}):null;v&&(yt.visible=!1,lt.visible=!1);let Ye=(F,z)=>{Ve.material=F,c.setRenderTarget(z),c.render(Se,ie)},js=-1,Qs=-1;function ra(F,z=Math.round(F*30)){F=(F%fe+fe)%fe;let k=Pt(F);m.updateMatrixWorld(!0),x.updateMatrixWorld(!0),Rt(F,k);for(let Wt of U)Wt.apply(F);let ut=Math.min(ti-1,Math.floor(F/Ce)),dt=F-ut*Ce,vt=ut,ft=ut,Dt=-1;dt<_i+Js-Ce?(vt=(ut+ti-1)%ti,Dt=(dt+Ce-_i)/Js):dt>=_i&&(ft=(ut+1)%ti,Dt=(dt-_i)/Js);let kt=Dt>=0?Dt*Js:0;Ot(F,vt,ft,Dt,kt),B[vt].fill(F,$.array),$.needsUpdate=!0,ft!==vt?B[ft].fill(F,X.array):X.array.set($.array),X.needsUpdate=!0,js!==vt&&(nt.array.set(B[vt].amp),nt.needsUpdate=!0,js=vt),Qs!==ft&&(Tt.array.set(B[ft].amp),Tt.needsUpdate=!0,Qs=ft);let Bt=p.position.distanceTo(it);for(let Wt of[Z,wt])Wt.uniforms.uLoop.value=k,Wt.uniforms.uT.value=kt,Wt.uniforms.uFocus.value=Bt;Z.uniforms.uMix.value=Math.max(0,Dt),Dt>=0&&Z.uniforms.uSig.value.copy(W.at(vt*Ce+_i)),c.setRenderTarget(Q),c.setClearColor(0,1),c.clear(),c.render(m,p);let Jt=Q.texture,jt=t/bt,Kt=e/bt;if(Et.forEach((Wt,Xt)=>{fn.uniforms.tSrc.value=Jt,fn.uniforms.uTexel.value.set(1/jt,1/Kt),fn.uniforms.uThresh.value=Xt===0?w?.85:.42:0,Ye(fn,Wt.a),be.uniforms.tSrc.value=Wt.a.texture,be.uniforms.uDir.value.set(1/Wt.a.width,0),Ye(be,Wt.b),be.uniforms.tSrc.value=Wt.b.texture,be.uniforms.uDir.value.set(0,1/Wt.a.height),Ye(be,Wt.a),Jt=Wt.a.texture,jt=Wt.a.width,Kt=Wt.a.height}),R.some(Wt=>Wt.op>.01)){fn.uniforms.tSrc.value=Q.texture,fn.uniforms.uTexel.value.set(2*bt/t,2*bt/e),fn.uniforms.uThresh.value=0,Ye(fn,Gt);for(let Wt of[1,2,3])be.uniforms.tSrc.value=Gt.texture,be.uniforms.uDir.value.set(Wt/Gt.width,0),Ye(be,le),be.uniforms.tSrc.value=le.texture,be.uniforms.uDir.value.set(0,Wt/Gt.height),Ye(be,Gt);for(let Wt of R)Wt.mat.uniforms.tBlur.value=Gt.texture}if(v){Fi.uniforms.tSrc.value=Q.texture,Ye(Fi,ii);for(let Wt of[1,2])be.uniforms.tSrc.value=ii.texture,be.uniforms.uDir.value.set(Wt/ii.width,0),Ye(be,$s),be.uniforms.tSrc.value=$s.texture,be.uniforms.uDir.value.set(0,Wt/ii.height),Ye(be,ii);pn.uniforms.tShadow.value=ii.texture}Be.uniforms.tScene.value=Q.texture,Be.uniforms.tB1.value=Et[0].a.texture,Be.uniforms.tB2.value=Et[1].a.texture,Be.uniforms.tB3.value=Et[2].a.texture,Be.uniforms.tB4.value=Et[3].a.texture,Ye(Be,ht),c.autoClear=!1,c.setRenderTarget(ht),c.render(x,p),at.length&&c.render(It,zt),c.autoClear=!0,v&&(c.setRenderTarget(Ks),c.setClearColor(0,1),c.clear(),c.render(W.scene,p),pn.uniforms.tSig.value=Ks.texture),pn.uniforms.tSrc.value=ht.texture,pn.uniforms.uFrame.value=z%Math.round(fe*30),Ye(pn,null),s||c.getContext().finish()}return{render:ra,renderer:c,duration:fe,tuning:{ptMat:Z,dustMat:wt,compMat:Be,gradeMat:pn,bgMat:O,gridMat:ct},dispose:()=>c.dispose()}}window.NXFilmGL={createFilm:_d};})();
