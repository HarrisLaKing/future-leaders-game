var THREE=(()=>{var Co=Object.defineProperty;var Ou=Object.getOwnPropertyDescriptor;var Fu=Object.getOwnPropertyNames;var Bu=Object.prototype.hasOwnProperty;var zu=(s,e)=>{for(var t in e)Co(s,t,{get:e[t],enumerable:!0})},ku=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Fu(e))!Bu.call(s,i)&&i!==t&&Co(s,i,{get:()=>e[i],enumerable:!(n=Ou(e,i))||n.enumerable});return s};var Vu=s=>ku(Co({},"__esModule",{value:!0}),s);var Gx={};zu(Gx,{AmbientLight:()=>_o,BackSide:()=>wt,Box3:()=>Dt,BoxGeometry:()=>di,BufferAttribute:()=>dt,BufferGeometry:()=>lt,CanvasTexture:()=>Zr,CapsuleGeometry:()=>eo,CatmullRomCurve3:()=>Us,CircleGeometry:()=>to,ClampToEdgeWrapping:()=>an,Color:()=>Re,Colour:()=>Re,ConeGeometry:()=>no,CylinderGeometry:()=>Fs,DataTexture:()=>Ki,DirectionalLight:()=>ns,DoubleSide:()=>Bt,DynamicDrawUsage:()=>fu,Euler:()=>kt,ExtrudeGeometry:()=>io,Float32BufferAttribute:()=>Fe,Fog:()=>zr,FrontSide:()=>Zt,GLTFLoader:()=>Eo,Group:()=>qt,HemisphereLight:()=>mo,IcosahedronGeometry:()=>so,InstancedBufferAttribute:()=>wn,InstancedMesh:()=>Ji,LatheGeometry:()=>Os,LinearFilter:()=>Et,LinearMipmapLinearFilter:()=>Wt,MathUtils:()=>bo,Matrix4:()=>Ne,Mesh:()=>Mt,MeshBasicMaterial:()=>Kt,MeshLambertMaterial:()=>ho,NearestFilter:()=>St,NoBlending:()=>un,NormalBlending:()=>Gn,Object3D:()=>ct,OrthographicCamera:()=>Yn,Path:()=>fi,PerspectiveCamera:()=>_t,Plane:()=>rn,PlaneGeometry:()=>Zi,PointLight:()=>ts,QuadraticBezierCurve3:()=>ji,Quaternion:()=>zt,Raycaster:()=>yo,RepeatWrapping:()=>An,RingGeometry:()=>ro,SRGBColorSpace:()=>pt,Scene:()=>kr,Shape:()=>Qi,ShapeGeometry:()=>oo,Sphere:()=>Pt,SphereGeometry:()=>ao,StaticDrawUsage:()=>Ts,Texture:()=>mt,TorusGeometry:()=>co,TubeGeometry:()=>lo,Vector2:()=>j,Vector3:()=>C,WebGLRenderer:()=>Br,mergeGeometries:()=>wu});var Hu=0,Cl=1,Gu=2;var eu=1,Wu=2,Mn=3,Zt=0,wt=1,Bt=2,un=0,Gn=1,Il=2,Pl=3,Ll=4,Xu=5,ai=100,qu=101,Yu=102,Zu=103,Ku=104,Ju=200,$u=201,ju=202,Qu=203,ua=204,da=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,cd=214,fa=0,pa=1,ma=2,zi=3,ga=4,_a=5,xa=6,ya=7,Ic=0,ld=1,hd=2,Wn=0,ud=1,dd=2,fd=3,pd=4,md=5,gd=6,_d=7,Dl="attached",xd="detached",tu=300,ki=301,Vi=302,va=303,Ma=304,vo=306,An=1e3,an=1001,bs=1002,St=1003,Pc=1004;var Di=1005;var Et=1006,_s=1007;var Wt=1008;var Tn=1009,nu=1010,iu=1011,As=1012,Lc=1013,hi=1014,cn=1015,Gs=1016,Dc=1017,Nc=1018,Hi=1020,su=35902,ru=1021,ou=1022,Xt=1023,au=1024,cu=1025,Oi=1026,Gi=1027,Uc=1028,Oc=1029,lu=1030,Fc=1031;var Bc=1033,Ar=33776,Tr=33777,Er=33778,wr=33779,Sa=35840,ba=35841,Aa=35842,Ta=35843,Ea=36196,wa=37492,Ra=37496,Ca=37808,Ia=37809,Pa=37810,La=37811,Da=37812,Na=37813,Ua=37814,Oa=37815,Fa=37816,Ba=37817,za=37818,ka=37819,Va=37820,Ha=37821,Rr=36492,Ga=36494,Wa=36495,hu=36283,Xa=36284,qa=36285,Ya=36286;var Wi=2300,Xi=2301,Io=2302,Nl=2400,Ul=2401,Ol=2402,yd=2500;var uu=0,Mo=1,Ws=2,vd=3200,Md=3201;var zc=0,Sd=1,Vn="",pt="srgb",Rt="srgb-linear",So="linear",nt="srgb";var xi=7680;var Fl=519,bd=512,Ad=513,Td=514,du=515,Ed=516,wd=517,Rd=518,Cd=519,Ts=35044,fu=35048;var Bl="300 es",Sn=2e3,Cr=2001,qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=1234567,xs=Math.PI/180,qi=180/Math.PI;function Yt(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(At[s&255]+At[s>>8&255]+At[s>>16&255]+At[s>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function kc(s,e){return(s%e+e)%e}function Id(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Pd(s,e,t){return s!==e?(t-s)/(e-s):0}function ys(s,e,t){return(1-t)*s+t*e}function Ld(s,e,t,n){return ys(s,e,1-Math.exp(-t*n))}function Dd(s,e=1){return e-Math.abs(kc(s,e*2)-e)}function Nd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ud(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Od(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Fd(s,e){return s+Math.random()*(e-s)}function Bd(s){return s*(.5-Math.random())}function zd(s){s!==void 0&&(zl=s);let e=zl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kd(s){return s*xs}function Vd(s){return s*qi}function Hd(s){return(s&s-1)===0&&s!==0}function Gd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xd(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function on(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var bo={DEG2RAD:xs,RAD2DEG:qi,generateUUID:Yt,clamp:gt,euclideanModulo:kc,mapLinear:Id,inverseLerp:Pd,lerp:ys,damp:Ld,pingpong:Dd,smoothstep:Nd,smootherstep:Ud,randInt:Od,randFloat:Fd,randFloatSpread:Bd,seededRandom:zd,degToRad:kd,radToDeg:Vd,isPowerOfTwo:Hd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Wd,setQuaternionFromProperEuler:Xd,normalize:tt,denormalize:on},j=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],v=i[1],y=i[4],x=i[7],L=i[2],E=i[5],R=i[8];return r[0]=o*_+a*v+c*L,r[3]=o*m+a*y+c*E,r[6]=o*p+a*x+c*R,r[1]=l*_+h*v+u*L,r[4]=l*m+h*y+u*E,r[7]=l*p+h*x+u*R,r[2]=d*_+f*v+g*L,r[5]=d*m+f*y+g*E,r[8]=d*p+f*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Po.makeScale(e,t)),this}rotate(e){return this.premultiply(Po.makeRotation(-e)),this}translate(e,t){return this.premultiply(Po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Po=new Ve;function pu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Es(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qd(){let s=Es("canvas");return s.style.display="block",s}var kl={};function ms(s){s in kl||(kl[s]=!0,console.warn(s))}function Yd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Zd(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Kd(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var qe={enabled:!0,workingColorSpace:Rt,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===nt&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===nt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?So:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vl=[.64,.33,.3,.6,.15,.06],Hl=[.2126,.7152,.0722],Gl=[.3127,.329],Wl=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[Rt]:{primaries:Vl,whitePoint:Gl,transfer:So,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:Hl,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:Vl,whitePoint:Gl,transfer:nt,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:Hl,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}});var yi,Za=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=Es("canvas")),yi.width=e.width,yi.height=e.height;let n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=bn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bn(t[n]/255)*255):t[n]=bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jd=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Yt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Lo(i[o].image)):r.push(Lo(i[o]))}else r=Lo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lo(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $d=0,mt=class s extends qn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=an,i=an,r=Et,o=Wt,a=Xt,c=Tn,l=s.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Yt(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case bs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case bs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mt.DEFAULT_IMAGE=null;mt.DEFAULT_MAPPING=tu;mt.DEFAULT_ANISOTROPY=1;var Je=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,L=(p+1)/2,E=(h+d)/4,R=(u+_)/4,I=(g+m)/4;return y>x&&y>L?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=R/n):x>L?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=I/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=R/r,i=I/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends qn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new mt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ir(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pr=class extends mt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends mt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let L=Math.sqrt(y),E=Math.atan2(L,p*v);m=Math.sin(m*E)/L,a=Math.sin(a*E)/L}let x=a*v;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new C,ql=new zt,Dt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),Ks.subVectors(this.max,as),vi.subVectors(e.a,as),Mi.subVectors(e.b,as),Si.subVectors(e.c,as),Un.subVectors(Mi,vi),On.subVectors(Si,Mi),ei.subVectors(vi,Si);let t=[0,-Un.z,Un.y,0,-On.z,On.y,0,-ei.z,ei.y,Un.z,0,-Un.x,On.z,0,-On.x,ei.z,0,-ei.x,-Un.y,Un.x,0,-On.y,On.x,0,-ei.y,ei.x,0];return!No(t,vi,Mi,Si,Ks)||(t=[1,0,0,0,1,0,0,0,1],!No(t,vi,Mi,Si,Ks))?!1:(Js.crossVectors(Un,On),t=[Js.x,Js.y,Js.z],No(t,vi,Mi,Si,Ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mn=[new C,new C,new C,new C,new C,new C,new C,new C],tn=new C,Zs=new Dt,vi=new C,Mi=new C,Si=new C,Un=new C,On=new C,ei=new C,as=new C,Ks=new C,Js=new C,ti=new C;function No(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ti.fromArray(s,r);let a=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),c=e.dot(ti),l=t.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var jd=new Dt,cs=new C,Uo=new C,Pt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(cs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(Uo)),this.expandByPoint(cs.copy(e.center).sub(Uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new C,Oo=new C,$s=new C,Fn=new C,Fo=new C,js=new C,Bo=new C,ui=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Oo.copy(e).add(t).multiplyScalar(.5),$s.copy(t).sub(e).normalize(),Fn.copy(this.origin).sub(Oo);let r=e.distanceTo(t)*.5,o=-this.direction.dot($s),a=Fn.dot(this.direction),c=-Fn.dot($s),l=Fn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Oo).addScaledVector($s,d),f}intersectSphere(e,t){gn.subVectors(e.center,this.origin);let n=gn.dot(this.direction),i=gn.dot(gn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,n,i,r){Fo.subVectors(t,e),js.subVectors(n,e),Bo.crossVectors(Fo,js);let o=this.direction.dot(Bo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fn.subVectors(this.origin,e);let c=a*this.direction.dot(js.crossVectors(Fn,js));if(c<0)return null;let l=a*this.direction.dot(Fo.cross(Fn));if(l<0||c+l>o)return null;let h=-a*Fn.dot(Bo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,_,m)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/bi.setFromMatrixColumn(e,0).length(),r=1/bi.setFromMatrixColumn(e,1).length(),o=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,ef)}lookAt(e,t,n){let i=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Bn.crossVectors(n,Ot),Bn.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Bn.crossVectors(n,Ot)),Bn.normalize(),Qs.crossVectors(Ot,Bn),i[0]=Bn.x,i[4]=Qs.x,i[8]=Ot.x,i[1]=Bn.y,i[5]=Qs.y,i[9]=Ot.y,i[2]=Bn.z,i[6]=Qs.z,i[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],x=n[11],L=n[15],E=i[0],R=i[4],I=i[8],A=i[12],S=i[1],P=i[5],k=i[9],F=i[13],V=i[2],Z=i[6],H=i[10],te=i[14],G=i[3],ae=i[7],pe=i[11],ve=i[15];return r[0]=o*E+a*S+c*V+l*G,r[4]=o*R+a*P+c*Z+l*ae,r[8]=o*I+a*k+c*H+l*pe,r[12]=o*A+a*F+c*te+l*ve,r[1]=h*E+u*S+d*V+f*G,r[5]=h*R+u*P+d*Z+f*ae,r[9]=h*I+u*k+d*H+f*pe,r[13]=h*A+u*F+d*te+f*ve,r[2]=g*E+_*S+m*V+p*G,r[6]=g*R+_*P+m*Z+p*ae,r[10]=g*I+_*k+m*H+p*pe,r[14]=g*A+_*F+m*te+p*ve,r[3]=v*E+y*S+x*V+L*G,r[7]=v*R+y*P+x*Z+L*ae,r[11]=v*I+y*k+x*H+L*pe,r[15]=v*A+y*F+x*te+L*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,x=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,L=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,E=t*v+n*y+i*x+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=v*R,e[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*R,e[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*p+n*c*p)*R,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*R,e[4]=y*R,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*R,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*R,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*R,e[8]=x*R,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*R,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*R,e[12]=L*R,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*R,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*m-t*a*m)*R,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,v=c*l,y=c*h,x=c*u,L=n.x,E=n.y,R=n.z;return i[0]=(1-(_+p))*L,i[1]=(f+x)*L,i[2]=(g-y)*L,i[3]=0,i[4]=(f-x)*E,i[5]=(1-(d+p))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(g+y)*R,i[9]=(m-v)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=bi.set(i[0],i[1],i[2]).length(),o=bi.set(i[4],i[5],i[6]).length(),a=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],nn.copy(this);let l=1/r,h=1/o,u=1/a;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Sn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===Sn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Cr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Sn){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h,g,_;if(a===Sn)g=(o+r)*u,_=-2*u;else if(a===Cr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bi=new C,nn=new Ne,Qd=new C(0,0,0),ef=new C(1,1,1),Bn=new C,Qs=new C,Ot=new C,Yl=new Ne,Zl=new zt,kt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kt.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tf=0,Kl=new C,Ai=new zt,_n=new Ne,er=new C,ls=new C,nf=new C,sf=new zt,Jl=new C(1,0,0),$l=new C(0,1,0),jl=new C(0,0,1),Ql={type:"added"},rf={type:"removed"},Ti={type:"childadded",child:null},zo={type:"childremoved",child:null},ct=class s extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Yt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new kt,n=new zt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ve}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis($l,e)}rotateZ(e){return this.rotateOnAxis(jl,e)}translateOnAxis(e,t){return Kl.copy(e).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis($l,e)}translateZ(e){return this.translateOnAxis(jl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?er.copy(e):er.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(ls,er,this.up):_n.lookAt(er,ls,this.up),this.quaternion.setFromRotationMatrix(_n),i&&(_n.extractRotation(i.matrixWorld),Ai.setFromRotationMatrix(_n),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rf),zo.child=e,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ct.DEFAULT_UP=new C(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new C,xn=new C,ko=new C,yn=new C,Ei=new C,wi=new C,eh=new C,Vo=new C,Ho=new C,Go=new C,Wo=new Je,Xo=new Je,qo=new Je,ci=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),sn.subVectors(e,t),i.cross(sn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){sn.subVectors(i,t),xn.subVectors(n,t),ko.subVectors(e,t);let o=sn.dot(sn),a=sn.dot(xn),c=sn.dot(ko),l=xn.dot(xn),h=xn.dot(ko),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yn.x),c.addScaledVector(o,yn.y),c.addScaledVector(a,yn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(e,t),Xo.fromBufferAttribute(e,n),qo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Wo,r.x),o.addScaledVector(Xo,r.y),o.addScaledVector(qo,r.z),o}static isFrontFacing(e,t,n,i){return sn.subVectors(n,t),xn.subVectors(e,t),sn.cross(xn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),sn.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ei.subVectors(i,n),wi.subVectors(r,n),Vo.subVectors(e,n);let c=Ei.dot(Vo),l=wi.dot(Vo);if(c<=0&&l<=0)return t.copy(n);Ho.subVectors(e,i);let h=Ei.dot(Ho),u=wi.dot(Ho);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ei,o);Go.subVectors(e,r);let f=Ei.dot(Go),g=wi.dot(Go);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(wi,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return eh.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(eh,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Ei,o).addScaledVector(wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function Yo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=kc(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yo(o,r,e+1/3),this.g=Yo(o,r,e),this.b=Yo(o,r,e-1/3)}return qe.toWorkingColorSpace(this,i),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return qe.fromWorkingColorSpace(Tt.copy(this),e),Math.round(gt(Tt.r*255,0,255))*65536+Math.round(gt(Tt.g*255,0,255))*256+Math.round(gt(Tt.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Tt.copy(this),t);let n=Tt.r,i=Tt.g,r=Tt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=pt){qe.fromWorkingColorSpace(Tt.copy(this),e);let t=Tt.r,n=Tt.g,i=Tt.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(tr);let n=ys(zn.h,tr.h,t),i=ys(zn.s,tr.s,t),r=ys(zn.l,tr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tt=new Re;Re.NAMES=mu;var of=0,Nt=class extends qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Yt(),this.name="",this.blending=Gn,this.side=Zt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=da,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gn&&(n.blending=this.blending),this.side!==Zt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Kt=class extends Nt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ft=new C,nr=new j,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ts,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ts&&(e.usage=this.usage),e}};var Lr=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},af=0,Gt=new Ne,Zo=new ct,Ri=new C,Ft=new Dt,hs=new Dt,vt=new C,lt=class s extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Yt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pu(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return Zo.lookAt(e),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ft.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(vt.addVectors(Ft.min,hs.min),Ft.expandByPoint(vt),vt.addVectors(Ft.max,hs.max),Ft.expandByPoint(vt)):(Ft.expandByPoint(hs.min),Ft.expandByPoint(hs.max))}Ft.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)vt.fromBufferAttribute(a,l),c&&(Ri.fromBufferAttribute(e,l),vt.add(Ri)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new C,c[I]=new C;let l=new C,h=new C,u=new C,d=new j,f=new j,g=new j,_=new C,m=new C;function p(I,A,S){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[A].add(_),a[S].add(_),c[I].add(m),c[A].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,A=v.length;I<A;++I){let S=v[I],P=S.start,k=S.count;for(let F=P,V=P+k;F<V;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new C,x=new C,L=new C,E=new C;function R(I){L.fromBufferAttribute(i,I),E.copy(L);let A=a[I];y.copy(A),y.sub(L.multiplyScalar(L.dot(A))).normalize(),x.crossVectors(E,A);let P=x.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,A=v.length;I<A;++I){let S=v[I],P=S.start,k=S.count;for(let F=P,V=P+k;F<V;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new dt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new Ne,ni=new ui,ir=new Pt,nh=new C,sr=new C,rr=new C,or=new C,Ko=new C,ar=new C,ih=new C,cr=new C,Mt=class extends ct{constructor(e=new lt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ar.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ko.fromBufferAttribute(u,e),o?ar.addScaledVector(Ko,h):ar.addScaledVector(Ko.sub(t),h))}t.add(ar)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),ni.copy(e.ray).recast(e.near),!(ir.containsPoint(ni.origin)===!1&&(ni.intersectSphere(ir,nh)===null||ni.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),ni.copy(e.ray).applyMatrix4(th),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,L=y;x<L;x+=3){let E=a.getX(x),R=a.getX(x+1),I=a.getX(x+2);i=lr(this,p,e,n,l,h,u,E,R,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=lr(this,o,e,n,l,h,u,v,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,L=y;x<L;x+=3){let E=x,R=x+1,I=x+2;i=lr(this,p,e,n,l,h,u,E,R,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,y=m+1,x=m+2;i=lr(this,o,e,n,l,h,u,v,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function cf(s,e,t,n,i,r,o,a){let c;if(e.side===wt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Zt,a),c===null)return null;cr.copy(a),cr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(cr);return l<t.near||l>t.far?null:{distance:l,point:cr.clone(),object:s}}function lr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,sr),s.getVertexPosition(c,rr),s.getVertexPosition(l,or);let h=cf(s,e,t,n,sr,rr,or,ih);if(h){let u=new C;ci.getBarycoord(ih,sr,rr,or,u),i&&(h.uv=ci.getInterpolatedAttribute(i,a,c,l,u,new j)),r&&(h.uv1=ci.getInterpolatedAttribute(r,a,c,l,u,new j)),o&&(h.normal=ci.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new C,materialIndex:0};ci.getNormal(sr,rr,or,d.normal),h.face=d,h.barycoord=u}return h}var di=class s extends lt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function g(_,m,p,v,y,x,L,E,R,I,A){let S=x/R,P=L/I,k=x/2,F=L/2,V=E/2,Z=R+1,H=I+1,te=0,G=0,ae=new C;for(let pe=0;pe<H;pe++){let ve=pe*P-F;for(let Be=0;Be<Z;Be++){let $e=Be*S-k;ae[_]=$e*v,ae[m]=ve*y,ae[p]=V,l.push(ae.x,ae.y,ae.z),ae[_]=0,ae[m]=0,ae[p]=E>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Be/R),u.push(1-pe/I),te+=1}}for(let pe=0;pe<I;pe++)for(let ve=0;ve<R;ve++){let Be=d+ve+Z*pe,$e=d+ve+Z*(pe+1),Y=d+(ve+1)+Z*(pe+1),ie=d+(ve+1)+Z*pe;c.push(Be,$e,ie),c.push($e,Y,ie),G+=6}a.addGroup(f,G,A),f+=G,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function It(s){let e={};for(let t=0;t<s.length;t++){let n=Yi(s[t]);for(let i in n)e[i]=n[i]}return e}function lf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function gu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var hf={clone:Yi,merge:It},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Nt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Sn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kn=new C,sh=new j,rh=new j,_t=class extends Nr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qi*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kn.x,kn.y).multiplyScalar(-e/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-e/kn.z)}getViewSize(e,t){return this.getViewBounds(e,sh,rh),t.subVectors(rh,sh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ci=-90,Ii=1,$a=class extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(Ci,Ii,e,t);i.layers=this.layers,this.add(i);let r=new _t(Ci,Ii,e,t);r.layers=this.layers,this.add(r);let o=new _t(Ci,Ii,e,t);o.layers=this.layers,this.add(o);let a=new _t(Ci,Ii,e,t);a.layers=this.layers,this.add(a);let c=new _t(Ci,Ii,e,t);c.layers=this.layers,this.add(c);let l=new _t(Ci,Ii,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ur=class extends mt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ki,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ur(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Et}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new di(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:un});r.uniforms.tEquirect.value=t;let o=new Mt(i,r),a=t.minFilter;return t.minFilter===Wt&&(t.minFilter=Et),new $a(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Jo=new C,ff=new C,pf=new Ve,rn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Jo.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),i=this.coplanarPoint(Jo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ii=new Pt,hr=new C,Rs=class{constructor(e=new rn,t=new rn,n=new rn,i=new rn,r=new rn,o=new rn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(c-r,d-l,m-f,x-p).normalize(),n[1].setComponents(c+r,d+l,m+f,x+p).normalize(),n[2].setComponents(c+o,d+h,m+g,x+v).normalize(),n[3].setComponents(c-o,d-h,m-g,x-v).normalize(),n[4].setComponents(c-a,d-u,m-_,x-y).normalize(),t===Sn)n[5].setComponents(c+a,d+u,m+_,x+y).normalize();else if(t===Cr)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(hr.x=i.normal.x>0?e.max.x:e.min.x,hr.y=i.normal.y>0?e.max.y:e.min.y,hr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _u(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function mf(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Zi=class s extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let y=0;y<l;y++){let x=y*u-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,x=v+l*(p+1),L=v+1+l*(p+1),E=v+1+l*p;f.push(y,x,E),f.push(x,L,E)}this.setIndex(f),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(_,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sf=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Af=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zf=`#define PI 3.141592653589793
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
} // validated`,kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ap=`uniform bool receiveShadow;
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
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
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
#endif`,pp=`struct PhysicalMaterial {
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
}`,mp=`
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tp=`#if defined( USE_POINTS_UV )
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
#endif`,Ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Hm=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:gf,alphahash_pars_fragment:_f,alphamap_fragment:xf,alphamap_pars_fragment:yf,alphatest_fragment:vf,alphatest_pars_fragment:Mf,aomap_fragment:Sf,aomap_pars_fragment:bf,batching_pars_vertex:Af,batching_vertex:Tf,begin_vertex:Ef,beginnormal_vertex:wf,bsdfs:Rf,iridescence_fragment:Cf,bumpmap_pars_fragment:If,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Nf,color_fragment:Uf,color_pars_fragment:Of,color_pars_vertex:Ff,color_vertex:Bf,common:zf,cube_uv_reflection_fragment:kf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Gf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:Zf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:Jf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:cp,envmap_vertex:jf,fog_vertex:Qf,fog_pars_vertex:ep,fog_fragment:tp,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:op,lights_pars_begin:ap,lights_toon_fragment:lp,lights_toon_pars_fragment:hp,lights_phong_fragment:up,lights_phong_pars_fragment:dp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:_p,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:Mp,map_fragment:Sp,map_pars_fragment:bp,map_particle_fragment:Ap,map_particle_pars_fragment:Tp,metalnessmap_fragment:Ep,metalnessmap_pars_fragment:wp,morphinstance_vertex:Rp,morphcolor_vertex:Cp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Pp,morphtarget_vertex:Lp,normal_fragment_begin:Dp,normal_fragment_maps:Np,normal_pars_fragment:Up,normal_pars_vertex:Op,normal_vertex:Fp,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Hp,opaque_fragment:Gp,packing:Wp,premultiplied_alpha_fragment:Xp,project_vertex:qp,dithering_fragment:Yp,dithering_pars_fragment:Zp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:jp,shadowmap_vertex:Qp,shadowmask_pars_fragment:em,skinbase_vertex:tm,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:om,tonemapping_fragment:am,tonemapping_pars_fragment:cm,transmission_fragment:lm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:dm,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:_m,backgroundCube_frag:xm,cube_vert:ym,cube_frag:vm,depth_vert:Mm,depth_frag:Sm,distanceRGBA_vert:bm,distanceRGBA_frag:Am,equirect_vert:Tm,equirect_frag:Em,linedashed_vert:wm,linedashed_frag:Rm,meshbasic_vert:Cm,meshbasic_frag:Im,meshlambert_vert:Pm,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Nm,meshnormal_vert:Um,meshnormal_frag:Om,meshphong_vert:Fm,meshphong_frag:Bm,meshphysical_vert:zm,meshphysical_frag:km,meshtoon_vert:Vm,meshtoon_frag:Hm,points_vert:Gm,points_frag:Wm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:Zm},ce={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},hn={basic:{uniforms:It([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:It([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:It([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:It([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:It([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:It([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:It([ce.points,ce.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:It([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:It([ce.common,ce.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:It([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:It([ce.sprite,ce.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:It([ce.common,ce.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:It([ce.lights,ce.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};hn.physical={uniforms:It([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var ur={r:0,b:0,g:0},si=new kt,Km=new Ne;function Jm(s,e,t,n,i,r,o){let a=new Re(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1,x=g(v);x===null?p(a,c):x&&x.isColor&&(p(x,1),y=!0);let L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===vo)?(h===void 0&&(h=new Mt(new di(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Yi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),si.copy(y.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(si)),h.material.toneMapped=qe.getTransfer(x.colorSpace)!==nt,(u!==x||d!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Mt(new Zi(2,2),new dn({name:"BackgroundMaterial",uniforms:Yi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=qe.getTransfer(x.colorSpace)!==nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(ur,gu(s)),n.buffers.color.setClear(ur.r,ur.g,ur.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:_,addToRenderList:m}}function $m(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(S,P,k,F,V){let Z=!1,H=u(F,k,P);r!==H&&(r=H,l(r.object)),Z=f(S,F,k,V),Z&&g(S,F,k,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(S,P,k,F),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,P,k){let F=k.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let Z=V[P.id];Z===void 0&&(Z={},V[P.id]=Z);let H=Z[F];return H===void 0&&(H=d(c()),Z[F]=H),H}function d(S){let P=[],k=[],F=[];for(let V=0;V<t;V++)P[V]=0,k[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:F,object:S,attributes:{},index:null}}function f(S,P,k,F){let V=r.attributes,Z=P.attributes,H=0,te=k.getAttributes();for(let G in te)if(te[G].location>=0){let pe=V[G],ve=Z[G];if(ve===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor)),pe===void 0||pe.attribute!==ve||ve&&pe.data!==ve.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function g(S,P,k,F){let V={},Z=P.attributes,H=0,te=k.getAttributes();for(let G in te)if(te[G].location>=0){let pe=Z[G];pe===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));let ve={};ve.attribute=pe,pe&&pe.data&&(ve.data=pe.data),V[G]=ve,H++}r.attributes=V,r.attributesNum=H,r.index=F}function _(){let S=r.newAttributes;for(let P=0,k=S.length;P<k;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){let k=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;k[S]=1,F[S]===0&&(s.enableVertexAttribArray(S),F[S]=1),V[S]!==P&&(s.vertexAttribDivisor(S,P),V[S]=P)}function v(){let S=r.newAttributes,P=r.enabledAttributes;for(let k=0,F=P.length;k<F;k++)P[k]!==S[k]&&(s.disableVertexAttribArray(k),P[k]=0)}function y(S,P,k,F,V,Z,H){H===!0?s.vertexAttribIPointer(S,P,k,V,Z):s.vertexAttribPointer(S,P,k,F,V,Z)}function x(S,P,k,F){_();let V=F.attributes,Z=k.getAttributes(),H=P.defaultAttributeValues;for(let te in Z){let G=Z[te];if(G.location>=0){let ae=V[te];if(ae===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){let pe=ae.normalized,ve=ae.itemSize,Be=e.get(ae);if(Be===void 0)continue;let $e=Be.buffer,Y=Be.type,ie=Be.bytesPerElement,Me=Y===s.INT||Y===s.UNSIGNED_INT||ae.gpuType===Lc;if(ae.isInterleavedBufferAttribute){let re=ae.data,Ce=re.stride,Ue=ae.offset;if(re.isInstancedInterleavedBuffer){for(let Le=0;Le<G.locationSize;Le++)p(G.location+Le,re.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Le=0;Le<G.locationSize;Le++)m(G.location+Le);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let Le=0;Le<G.locationSize;Le++)y(G.location+Le,ve/G.locationSize,Y,pe,Ce*ie,(Ue+ve/G.locationSize*Le)*ie,Me)}else{if(ae.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)p(G.location+re,ae.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let re=0;re<G.locationSize;re++)m(G.location+re);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let re=0;re<G.locationSize;re++)y(G.location+re,ve/G.locationSize,Y,pe,ve*ie,ve/G.locationSize*re*ie,Me)}}else if(H!==void 0){let pe=H[te];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(G.location,pe);break;case 3:s.vertexAttrib3fv(G.location,pe);break;case 4:s.vertexAttrib4fv(G.location,pe);break;default:s.vertexAttrib1fv(G.location,pe)}}}}v()}function L(){I();for(let S in n){let P=n[S];for(let k in P){let F=P[k];for(let V in F)h(F[V].object),delete F[V];delete P[k]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let k in P){let F=P[k];for(let V in F)h(F[V].object),delete F[V];delete P[k]}delete n[S.id]}function R(S){for(let P in n){let k=n[P];if(k[S.id]===void 0)continue;let F=k[S.id];for(let V in F)h(F[V].object),delete F[V];delete k[S.id]}}function I(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function jm(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Xt&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===Gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Tn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==cn&&!I)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:L,maxSamples:E}}function eg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new rn,a=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,x=p.clippingState||null;c.value=x,x=h(g,d,y,f);for(let L=0;L!==y;++L)x[L]=t[L];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function tg(s){let e=new WeakMap;function t(o,a){return a===va?o.mapping=ki:a===Ma&&(o.mapping=Vi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===va||a===Ma)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ja(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Yn=class extends Nr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ni=4,oh=[.125,.215,.35,.446,.526,.582],li=20,$o=new Yn,ah=new Re,jo=null,Qo=0,ea=0,ta=!1,oi=(1+Math.sqrt(5))/2,Pi=1/oi,ch=[new C(-oi,Pi,0),new C(oi,Pi,0),new C(-Pi,0,oi),new C(Pi,0,oi),new C(0,oi,-Pi),new C(0,oi,Pi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jo,Qo,ea),this._renderer.xr.enabled=ta,e.scissorTest=!1,dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:Gs,format:Xt,colorSpace:Rt,depthBuffer:!1},i=lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,e,t)}return i}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,$o)}_sceneToCubeUV(e,t,n,i){let a=new _t(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ah),h.toneMapping=Wn,h.autoClear=!1;let f=new Kt({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),g=new Mt(new di,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(ah),_=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;dr(i,v*y,p>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ki||e.mapping===Vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;dr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,$o)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ch[(i-r-1)%ch.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Mt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*li-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):li;m>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);let p=[],v=0;for(let R=0;R<li;++R){let I=R/_,A=Math.exp(-I*I/2);p.push(A),R===0?v+=A:R<m&&(v+=2*A)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let x=this._sizeLods[i],L=3*x*(i>y-Ni?i-y+Ni:0),E=4*(this._cubeSize-x);dr(t,L,E,3*x,2*x),c.setRenderTarget(t),c.render(u,$o)}};function ng(s){let e=[],t=[],n=[],i=s,r=s-Ni+1+oh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ni?c=oh[o-s+Ni-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){let R=E%3*2/3-1,I=E>2?0:-1,A=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];v.set(A,_*g*E),y.set(d,m*g*E);let S=[E,E,E,E,E,E];x.set(S,p*g*E)}let L=new lt;L.setAttribute("position",new dt(v,_)),L.setAttribute("uv",new dt(y,m)),L.setAttribute("faceIndex",new dt(x,p)),e.push(L),i>Ni&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lh(s,e,t){let n=new En(s,e,t);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ig(s,e,t){let n=new Float32Array(li),i=new C(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function hh(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function uh(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function sg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===va||c===Ma,h=c===ki||c===Vi;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Or(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Or(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function rg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ms("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function og(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let y=0,x=v.length;y<x;y+=3){let L=v[y+0],E=v[y+1],R=v[y+2];d.push(L,E,E,R,R,L)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let L=y+0,E=y+1,R=y+2;d.push(L,E,E,R,R,L)}}else return;let m=new(pu(d)?Dr:Lr)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ag(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function lg(s,e,t){let n=new WeakMap,i=new Je;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let A=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,L=1;x>e.maxTextureSize&&(L=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*L*4*u),R=new Pr(E,x,L,u);R.type=cn,R.needsUpdate=!0;let I=y*4;for(let S=0;S<u;S++){let P=m[S],k=p[S],F=v[S],V=x*L*4*S;for(let Z=0;Z<P.count;Z++){let H=Z*I;f===!0&&(i.fromBufferAttribute(P,Z),E[V+H+0]=i.x,E[V+H+1]=i.y,E[V+H+2]=i.z,E[V+H+3]=0),g===!0&&(i.fromBufferAttribute(k,Z),E[V+H+4]=i.x,E[V+H+5]=i.y,E[V+H+6]=i.z,E[V+H+7]=0),_===!0&&(i.fromBufferAttribute(F,Z),E[V+H+8]=i.x,E[V+H+9]=i.y,E[V+H+10]=i.z,E[V+H+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new j(x,L)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function hg(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Fr=class extends mt{constructor(e,t,n,i,r,o,a,c,l,h=Oi){if(h!==Oi&&h!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=hi),n===void 0&&h===Gi&&(n=Hi),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:St,this.minFilter=c!==void 0?c:St,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xu=new mt,dh=new Fr(1,1),yu=new Pr,vu=new Ja,Mu=new Ur,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),_h=new Float32Array(4);function is(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=fh[i];if(r===void 0&&(r=new Float32Array(i),fh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ao(s,e){let t=ph[e];t===void 0&&(t=new Int32Array(e),ph[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ug(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function dg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2fv(this.addr,e),yt(t,e)}}function fg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;s.uniform3fv(this.addr,e),yt(t,e)}}function pg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4fv(this.addr,e),yt(t,e)}}function mg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;_h.set(n),s.uniformMatrix2fv(this.addr,!1,_h),yt(t,n)}}function gg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;gh.set(n),s.uniformMatrix3fv(this.addr,!1,gh),yt(t,n)}}function _g(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;mh.set(n),s.uniformMatrix4fv(this.addr,!1,mh),yt(t,n)}}function xg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2iv(this.addr,e),yt(t,e)}}function vg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3iv(this.addr,e),yt(t,e)}}function Mg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4iv(this.addr,e),yt(t,e)}}function Sg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function bg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2uiv(this.addr,e),yt(t,e)}}function Ag(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3uiv(this.addr,e),yt(t,e)}}function Tg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4uiv(this.addr,e),yt(t,e)}}function Eg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(dh.compareFunction=du,r=dh):r=xu,t.setTexture2D(e||r,i)}function wg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||vu,i)}function Rg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mu,i)}function Cg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||yu,i)}function Ig(s){switch(s){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return vg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return Ag;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Pg(s,e){s.uniform1fv(this.addr,e)}function Lg(s,e){let t=is(e,this.size,2);s.uniform2fv(this.addr,t)}function Dg(s,e){let t=is(e,this.size,3);s.uniform3fv(this.addr,t)}function Ng(s,e){let t=is(e,this.size,4);s.uniform4fv(this.addr,t)}function Ug(s,e){let t=is(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Og(s,e){let t=is(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Fg(s,e){let t=is(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Bg(s,e){s.uniform1iv(this.addr,e)}function zg(s,e){s.uniform2iv(this.addr,e)}function kg(s,e){s.uniform3iv(this.addr,e)}function Vg(s,e){s.uniform4iv(this.addr,e)}function Hg(s,e){s.uniform1uiv(this.addr,e)}function Gg(s,e){s.uniform2uiv(this.addr,e)}function Wg(s,e){s.uniform3uiv(this.addr,e)}function Xg(s,e){s.uniform4uiv(this.addr,e)}function qg(s,e,t){let n=this.cache,i=e.length,r=Ao(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||xu,r[o])}function Yg(s,e,t){let n=this.cache,i=e.length,r=Ao(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||vu,r[o])}function Zg(s,e,t){let n=this.cache,i=e.length,r=Ao(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Mu,r[o])}function Kg(s,e,t){let n=this.cache,i=e.length,r=Ao(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||yu,r[o])}function Jg(s){switch(s){case 5126:return Pg;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Og;case 35676:return Fg;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Kg}}var Qa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}},ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jg(t.type)}},tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},na=/(\w+)(\])?(\[|\.)?/g;function xh(s,e){s.seq.push(e),s.map[e.id]=e}function $g(s,e,t){let n=s.name,i=n.length;for(na.lastIndex=0;;){let r=na.exec(n),o=na.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){xh(t,l===void 0?new Qa(a,s,e):new ec(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new tc(a),xh(t,u)),t=u}}}var Bi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);$g(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function yh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var jg=37297,Qg=0;function e_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vh=new Ve;function t_(s){qe._getMatrix(vh,qe.workingColorSpace,s);let e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(s)){case So:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Mh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+e_(s.getShaderSource(e),o)}else return i}function n_(s,e){let t=t_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i_(s,e){let t;switch(e){case ud:t="Linear";break;case dd:t="Reinhard";break;case fd:t="Cineon";break;case pd:t="ACESFilmic";break;case gd:t="AgX";break;case _d:t="Neutral";break;case md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fr=new C;function s_(){qe.getLuminanceCoefficients(fr);let s=fr.x.toFixed(4),e=fr.y.toFixed(4),t=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function o_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function a_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function gs(s){return s!==""}function Sh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(s){return s.replace(c_,h_)}var l_=new Map;function h_(s,e){let t=Ge[e];if(t===void 0){let n=l_.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(s){return s.replace(u_,d_)}function d_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Th(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function f_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===eu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Wu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Mn&&(e="SHADOWMAP_TYPE_VSM"),e}function p_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ki:case Vi:e="ENVMAP_TYPE_CUBE";break;case vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Vi&&(e="ENVMAP_MODE_REFRACTION"),e}function g_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case ld:e="ENVMAP_BLENDING_MIX";break;case hd:e="ENVMAP_BLENDING_ADD";break}return e}function __(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=f_(t),l=p_(t),h=m_(t),u=g_(t),d=__(t),f=r_(t),g=o_(r),_=i.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gs).join(`
`),p.length>0&&(p+=`
`)):(m=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),p=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Wn?i_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,n_("linearToOutputTexel",t.outputColorSpace),s_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),o=nc(o),o=Sh(o,t),o=bh(o,t),a=nc(a),a=Sh(a,t),a=bh(a,t),o=Ah(o),a=Ah(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,x=v+p+a,L=yh(i,i.VERTEX_SHADER,y),E=yh(i,i.FRAGMENT_SHADER,x);i.attachShader(_,L),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(P){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(L).trim(),V=i.getShaderInfoLog(E).trim(),Z=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,E);else{let te=Mh(i,L,"vertex"),G=Mh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+te+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||V==="")&&(H=!1);H&&(P.diagnostics={runnable:Z,programLog:k,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(L),i.deleteShader(E),I=new Bi(i,_),A=a_(i,_)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,jg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=E,this}var y_=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sc(e),t.set(e,n)),n}},sc=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function v_(s,e,t,n,i,r,o){let a=new ws,c=new ic,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,S,P,k,F){let V=k.fog,Z=F.geometry,H=A.isMeshStandardMaterial?k.environment:null,te=(A.isMeshStandardMaterial?t:e).get(A.envMap||H),G=te&&te.mapping===vo?te.image.height:null,ae=g[A.type];A.precision!==null&&(f=i.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ve=pe!==void 0?pe.length:0,Be=0;Z.morphAttributes.position!==void 0&&(Be=1),Z.morphAttributes.normal!==void 0&&(Be=2),Z.morphAttributes.color!==void 0&&(Be=3);let $e,Y,ie,Me;if(ae){let et=hn[ae];$e=et.vertexShader,Y=et.fragmentShader}else $e=A.vertexShader,Y=A.fragmentShader,c.update(A),ie=c.getVertexShaderID(A),Me=c.getFragmentShaderID(A);let re=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),Ue=F.isInstancedMesh===!0,Le=F.isBatchedMesh===!0,Ze=!!A.map,J=!!A.matcap,ne=!!te,w=!!A.aoMap,Ee=!!A.lightMap,Q=!!A.bumpMap,_e=!!A.normalMap,oe=!!A.displacementMap,Ie=!!A.emissiveMap,me=!!A.metalnessMap,T=!!A.roughnessMap,M=A.anisotropy>0,O=A.clearcoat>0,X=A.dispersion>0,$=A.iridescence>0,q=A.sheen>0,Se=A.transmission>0,le=M&&!!A.anisotropyMap,ge=O&&!!A.clearcoatMap,Xe=O&&!!A.clearcoatNormalMap,ee=O&&!!A.clearcoatRoughnessMap,xe=$&&!!A.iridescenceMap,Pe=$&&!!A.iridescenceThicknessMap,De=q&&!!A.sheenColorMap,ye=q&&!!A.sheenRoughnessMap,Ye=!!A.specularMap,He=!!A.specularColorMap,it=!!A.specularIntensityMap,D=Se&&!!A.transmissionMap,he=Se&&!!A.thicknessMap,W=!!A.gradientMap,K=!!A.alphaMap,fe=A.alphaTest>0,ue=!!A.alphaHash,ze=!!A.extensions,ut=Wn;A.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ut=s.toneMapping);let bt={shaderID:ae,shaderType:A.type,shaderName:A.name,vertexShader:$e,fragmentShader:Y,defines:A.defines,customVertexShaderID:ie,customFragmentShaderID:Me,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:Le,batchingColor:Le&&F._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&F.instanceColor!==null,instancingMorph:Ue&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Rt,alphaToCoverage:!!A.alphaToCoverage,map:Ze,matcap:J,envMap:ne,envMapMode:ne&&te.mapping,envMapCubeUVHeight:G,aoMap:w,lightMap:Ee,bumpMap:Q,normalMap:_e,displacementMap:d&&oe,emissiveMap:Ie,normalMapObjectSpace:_e&&A.normalMapType===Sd,normalMapTangentSpace:_e&&A.normalMapType===zc,metalnessMap:me,roughnessMap:T,anisotropy:M,anisotropyMap:le,clearcoat:O,clearcoatMap:ge,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ee,dispersion:X,iridescence:$,iridescenceMap:xe,iridescenceThicknessMap:Pe,sheen:q,sheenColorMap:De,sheenRoughnessMap:ye,specularMap:Ye,specularColorMap:He,specularIntensityMap:it,transmission:Se,transmissionMap:D,thicknessMap:he,gradientMap:W,opaque:A.transparent===!1&&A.blending===Gn&&A.alphaToCoverage===!1,alphaMap:K,alphaTest:fe,alphaHash:ue,combine:A.combine,mapUv:Ze&&_(A.map.channel),aoMapUv:w&&_(A.aoMap.channel),lightMapUv:Ee&&_(A.lightMap.channel),bumpMapUv:Q&&_(A.bumpMap.channel),normalMapUv:_e&&_(A.normalMap.channel),displacementMapUv:oe&&_(A.displacementMap.channel),emissiveMapUv:Ie&&_(A.emissiveMap.channel),metalnessMapUv:me&&_(A.metalnessMap.channel),roughnessMapUv:T&&_(A.roughnessMap.channel),anisotropyMapUv:le&&_(A.anisotropyMap.channel),clearcoatMapUv:ge&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:ye&&_(A.sheenRoughnessMap.channel),specularMapUv:Ye&&_(A.specularMap.channel),specularColorMapUv:He&&_(A.specularColorMap.channel),specularIntensityMapUv:it&&_(A.specularIntensityMap.channel),transmissionMapUv:D&&_(A.transmissionMap.channel),thicknessMapUv:he&&_(A.thicknessMap.channel),alphaMapUv:K&&_(A.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(_e||M),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(Ze||K),fog:!!V,useFog:A.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ze&&A.map.isVideoTexture===!0&&qe.getTransfer(A.map.colorSpace)===nt,decodeVideoTextureEmissive:Ie&&A.emissiveMap.isVideoTexture===!0&&qe.getTransfer(A.emissiveMap.colorSpace)===nt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Bt,flipSided:A.side===wt,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ze&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&A.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function p(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let P in A.defines)S.push(P),S.push(A.defines[P]);return A.isRawShaderMaterial===!1&&(v(S,A),y(S,A),S.push(s.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function v(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function y(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function x(A){let S=g[A.type],P;if(S){let k=hn[S];P=hf.clone(k.uniforms)}else P=A.uniforms;return P}function L(A,S){let P;for(let k=0,F=h.length;k<F;k++){let V=h[k];if(V.cacheKey===S){P=V,++P.usedTimes;break}}return P===void 0&&(P=new x_(s,S,A,r),h.push(P)),P}function E(A){if(--A.usedTimes===0){let S=h.indexOf(A);h[S]=h[h.length-1],h.pop(),A.destroy()}}function R(A){c.remove(A)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:L,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:I}}function M_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function S_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Eh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||S_),n.length>1&&n.sort(d||Eh),i.length>1&&i.sort(d||Eh)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function b_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new wh,s.set(n,[o])):i>=r.length?(o=new wh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function A_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Re};break;case"SpotLight":t={position:new C,direction:new C,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function T_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var E_=0;function w_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function R_(s){let e=new A_,t=T_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,r=new Ne,o=new Ne;function a(l){let h=0,u=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,y=0,x=0,L=0,E=0,R=0;l.sort(w_);for(let A=0,S=l.length;A<S;A++){let P=l[A],k=P.color,F=P.intensity,V=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],F);R++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,G=t.get(P);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=H,f++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(k).multiplyScalar(F),H.distance=V,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;let te=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,te.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=te.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Z,x++}_++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(k).multiplyScalar(F),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=H,m++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let te=P.shadow,G=t.get(P);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,G.shadowCameraNear=te.camera.near,G.shadowCameraFar=te.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=H,g++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(F),H.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=H,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==L||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=L,I.numLightProbes=R,n.version=E_++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Rh(s){let e=new R_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function C_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Rh(s),e.set(i,[a])):r>=o.length?(a=new Rh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var rc=class extends Nt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends Nt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`;function L_(s,e,t){let n=new Rs,i=new j,r=new j,o=new Je,a=new rc({depthPacking:Md}),c=new oc,l={},h=t.maxTextureSize,u={[Zt]:wt,[wt]:Zt,[Bt]:Bt},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:I_,fragmentShader:P_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Mt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let p=this.type;this.render=function(E,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let A=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),k=s.state;k.setBlending(un),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==Mn&&this.type===Mn,V=p===Mn&&this.type!==Mn;for(let Z=0,H=E.length;Z<H;Z++){let te=E[Z],G=te.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ae=G.getFrameExtents();if(i.multiply(ae),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ae.x),i.x=r.x*ae.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ae.y),i.y=r.y*ae.y,G.mapSize.y=r.y)),G.map===null||F===!0||V===!0){let ve=this.type!==Mn?{minFilter:St,magFilter:St}:{};G.map!==null&&G.map.dispose(),G.map=new En(i.x,i.y,ve),G.map.texture.name=te.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let pe=G.getViewportCount();for(let ve=0;ve<pe;ve++){let Be=G.getViewport(ve);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),k.viewport(o),G.updateMatrices(te,ve),n=G.getFrustum(),x(R,I,G.camera,te,this.type)}G.isPointLightShadow!==!0&&this.type===Mn&&v(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(A,S,P)};function v(E,R){let I=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new En(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,I,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,I,f,_,null)}function y(E,R,I,A){let S=null,P=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=I.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=S.uuid,F=R.uuid,V=l[k];V===void 0&&(V={},l[k]=V);let Z=V[F];Z===void 0&&(Z=S.clone(),V[F]=Z,R.addEventListener("dispose",L)),S=Z}if(S.visible=R.visible,S.wireframe=R.wireframe,A===Mn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=s.properties.get(S);k.light=I}return S}function x(E,R,I,A,S){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Mn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let F=e.update(E),V=E.material;if(Array.isArray(V)){let Z=F.groups;for(let H=0,te=Z.length;H<te;H++){let G=Z[H],ae=V[G.materialIndex];if(ae&&ae.visible){let pe=y(E,ae,A,S);E.onBeforeShadow(s,E,R,I,F,pe,G),s.renderBufferDirect(I,null,F,pe,E,G),E.onAfterShadow(s,E,R,I,F,pe,G)}}}else if(V.visible){let Z=y(E,V,A,S);E.onBeforeShadow(s,E,R,I,F,Z,null),s.renderBufferDirect(I,null,F,Z,E,null),E.onAfterShadow(s,E,R,I,F,Z,null)}}let k=E.children;for(let F=0,V=k.length;F<V;F++)x(k[F],R,I,A,S)}function L(E){E.target.removeEventListener("dispose",L);for(let I in l){let A=l[I],S=E.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var D_={[fa]:pa,[ma]:xa,[ga]:ya,[zi]:_a,[pa]:fa,[xa]:ma,[ya]:ga,[_a]:zi};function N_(s,e){function t(){let D=!1,he=new Je,W=null,K=new Je(0,0,0,0);return{setMask:function(fe){W!==fe&&!D&&(s.colorMask(fe,fe,fe,fe),W=fe)},setLocked:function(fe){D=fe},setClear:function(fe,ue,ze,ut,bt){bt===!0&&(fe*=ut,ue*=ut,ze*=ut),he.set(fe,ue,ze,ut),K.equals(he)===!1&&(s.clearColor(fe,ue,ze,ut),K.copy(he))},reset:function(){D=!1,W=null,K.set(-1,0,0,0)}}}function n(){let D=!1,he=!1,W=null,K=null,fe=null;return{setReversed:function(ue){if(he!==ue){let ze=e.get("EXT_clip_control");he?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let ut=fe;fe=null,this.setClear(ut)}he=ue},getReversed:function(){return he},setTest:function(ue){ue?re(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(ue){W!==ue&&!D&&(s.depthMask(ue),W=ue)},setFunc:function(ue){if(he&&(ue=D_[ue]),K!==ue){switch(ue){case fa:s.depthFunc(s.NEVER);break;case pa:s.depthFunc(s.ALWAYS);break;case ma:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case ga:s.depthFunc(s.EQUAL);break;case _a:s.depthFunc(s.GEQUAL);break;case xa:s.depthFunc(s.GREATER);break;case ya:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ue}},setLocked:function(ue){D=ue},setClear:function(ue){fe!==ue&&(he&&(ue=1-ue),s.clearDepth(ue),fe=ue)},reset:function(){D=!1,W=null,K=null,fe=null,he=!1}}}function i(){let D=!1,he=null,W=null,K=null,fe=null,ue=null,ze=null,ut=null,bt=null;return{setTest:function(et){D||(et?re(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(et){he!==et&&!D&&(s.stencilMask(et),he=et)},setFunc:function(et,Qt,fn){(W!==et||K!==Qt||fe!==fn)&&(s.stencilFunc(et,Qt,fn),W=et,K=Qt,fe=fn)},setOp:function(et,Qt,fn){(ue!==et||ze!==Qt||ut!==fn)&&(s.stencilOp(et,Qt,fn),ue=et,ze=Qt,ut=fn)},setLocked:function(et){D=et},setClear:function(et){bt!==et&&(s.clearStencil(et),bt=et)},reset:function(){D=!1,he=null,W=null,K=null,fe=null,ue=null,ze=null,ut=null,bt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,L=null,E=null,R=new Re(0,0,0),I=0,A=!1,S=null,P=null,k=null,F=null,V=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=te>=2);let ae=null,pe={},ve=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),$e=new Je().fromArray(ve),Y=new Je().fromArray(Be);function ie(D,he,W,K){let fe=new Uint8Array(4),ue=s.createTexture();s.bindTexture(D,ue),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<W;ze++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(he+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return ue}let Me={};Me[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),Me[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Me[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(s.DEPTH_TEST),o.setFunc(zi),Q(!1),_e(Cl),re(s.CULL_FACE),w(un);function re(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ce(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ue(D,he){return u[D]!==he?(s.bindFramebuffer(D,he),u[D]=he,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=he),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=he),!0):!1}function Le(D,he){let W=f,K=!1;if(D){W=d.get(he),W===void 0&&(W=[],d.set(he,W));let fe=D.textures;if(W.length!==fe.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,ze=fe.length;ue<ze;ue++)W[ue]=s.COLOR_ATTACHMENT0+ue;W.length=fe.length,K=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,K=!0);K&&s.drawBuffers(W)}function Ze(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let J={[ai]:s.FUNC_ADD,[qu]:s.FUNC_SUBTRACT,[Yu]:s.FUNC_REVERSE_SUBTRACT};J[Zu]=s.MIN,J[Ku]=s.MAX;let ne={[Ju]:s.ZERO,[$u]:s.ONE,[ju]:s.SRC_COLOR,[ua]:s.SRC_ALPHA,[sd]:s.SRC_ALPHA_SATURATE,[nd]:s.DST_COLOR,[ed]:s.DST_ALPHA,[Qu]:s.ONE_MINUS_SRC_COLOR,[da]:s.ONE_MINUS_SRC_ALPHA,[id]:s.ONE_MINUS_DST_COLOR,[td]:s.ONE_MINUS_DST_ALPHA,[rd]:s.CONSTANT_COLOR,[od]:s.ONE_MINUS_CONSTANT_COLOR,[ad]:s.CONSTANT_ALPHA,[cd]:s.ONE_MINUS_CONSTANT_ALPHA};function w(D,he,W,K,fe,ue,ze,ut,bt,et){if(D===un){_===!0&&(Ce(s.BLEND),_=!1);return}if(_===!1&&(re(s.BLEND),_=!0),D!==Xu){if(D!==m||et!==A){if((p!==ai||x!==ai)&&(s.blendEquation(s.FUNC_ADD),p=ai,x=ai),et)switch(D){case Gn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Il:s.blendFunc(s.ONE,s.ONE);break;case Pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Gn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Il:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,y=null,L=null,E=null,R.set(0,0,0),I=0,m=D,A=et}return}fe=fe||he,ue=ue||W,ze=ze||K,(he!==p||fe!==x)&&(s.blendEquationSeparate(J[he],J[fe]),p=he,x=fe),(W!==v||K!==y||ue!==L||ze!==E)&&(s.blendFuncSeparate(ne[W],ne[K],ne[ue],ne[ze]),v=W,y=K,L=ue,E=ze),(ut.equals(R)===!1||bt!==I)&&(s.blendColor(ut.r,ut.g,ut.b,bt),R.copy(ut),I=bt),m=D,A=!1}function Ee(D,he){D.side===Bt?Ce(s.CULL_FACE):re(s.CULL_FACE);let W=D.side===wt;he&&(W=!W),Q(W),D.blending===Gn&&D.transparent===!1?w(un):w(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function Q(D){S!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),S=D)}function _e(D){D!==Hu?(re(s.CULL_FACE),D!==P&&(D===Cl?s.cullFace(s.BACK):D===Gu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),P=D}function oe(D){D!==k&&(H&&s.lineWidth(D),k=D)}function Ie(D,he,W){D?(re(s.POLYGON_OFFSET_FILL),(F!==he||V!==W)&&(s.polygonOffset(he,W),F=he,V=W)):Ce(s.POLYGON_OFFSET_FILL)}function me(D){D?re(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function T(D){D===void 0&&(D=s.TEXTURE0+Z-1),ae!==D&&(s.activeTexture(D),ae=D)}function M(D,he,W){W===void 0&&(ae===null?W=s.TEXTURE0+Z-1:W=ae);let K=pe[W];K===void 0&&(K={type:void 0,texture:void 0},pe[W]=K),(K.type!==D||K.texture!==he)&&(ae!==W&&(s.activeTexture(W),ae=W),s.bindTexture(D,he||Me[D]),K.type=D,K.texture=he)}function O(){let D=pe[ae];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function X(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(D){$e.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),$e.copy(D))}function ye(D){Y.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function Ye(D,he){let W=l.get(he);W===void 0&&(W=new WeakMap,l.set(he,W));let K=W.get(D);K===void 0&&(K=s.getUniformBlockIndex(he,D.name),W.set(D,K))}function He(D,he){let K=l.get(he).get(D);c.get(he)!==K&&(s.uniformBlockBinding(he,K,D.__bindingPointIndex),c.set(he,K))}function it(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ae=null,pe={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,L=null,E=null,R=new Re(0,0,0),I=0,A=!1,S=null,P=null,k=null,F=null,V=null,$e.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Ce,bindFramebuffer:Ue,drawBuffers:Le,useProgram:Ze,setBlending:w,setMaterial:Ee,setFlipSided:Q,setCullFace:_e,setLineWidth:oe,setPolygonOffset:Ie,setScissorTest:me,activeTexture:T,bindTexture:M,unbindTexture:O,compressedTexImage2D:X,compressedTexImage3D:$,texImage2D:xe,texImage3D:Pe,updateUBOMapping:Ye,uniformBlockBinding:He,texStorage2D:Xe,texStorage3D:ee,texSubImage2D:q,texSubImage3D:Se,compressedTexSubImage2D:le,compressedTexSubImage3D:ge,scissor:De,viewport:ye,reset:it}}function Ch(s,e,t,n){let i=U_(n);switch(t){case ru:return s*e;case au:return s*e;case cu:return s*e*2;case Uc:return s*e/i.components*i.byteLength;case Oc:return s*e/i.components*i.byteLength;case lu:return s*e*2/i.components*i.byteLength;case Fc:return s*e*2/i.components*i.byteLength;case ou:return s*e*3/i.components*i.byteLength;case Xt:return s*e*4/i.components*i.byteLength;case Bc:return s*e*4/i.components*i.byteLength;case Ar:case Tr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Er:case wr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ba:case Ta:return Math.max(s,16)*Math.max(e,8)/4;case Sa:case Aa:return Math.max(s,8)*Math.max(e,8)/2;case Ea:case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case La:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Da:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Na:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case za:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ka:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Va:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Rr:case Ga:case Wa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hu:case Xa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qa:case Ya:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U_(s){switch(s){case Tn:case nu:return{byteLength:1,components:1};case As:case iu:case Gs:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case hi:case Lc:case cn:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function O_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new j,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return f?new OffscreenCanvas(T,M):Es("canvas")}function _(T,M,O){let X=1,$=me(T);if(($.width>O||$.height>O)&&(X=O/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let q=Math.floor(X*$.width),Se=Math.floor(X*$.height);u===void 0&&(u=g(q,Se));let le=M?g(q,Se):u;return le.width=q,le.height=Se,le.getContext("2d").drawImage(T,0,0,q,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+Se+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(T,M,O,X,$=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=M;if(M===s.RED&&(O===s.FLOAT&&(q=s.R32F),O===s.HALF_FLOAT&&(q=s.R16F),O===s.UNSIGNED_BYTE&&(q=s.R8)),M===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.R8UI),O===s.UNSIGNED_SHORT&&(q=s.R16UI),O===s.UNSIGNED_INT&&(q=s.R32UI),O===s.BYTE&&(q=s.R8I),O===s.SHORT&&(q=s.R16I),O===s.INT&&(q=s.R32I)),M===s.RG&&(O===s.FLOAT&&(q=s.RG32F),O===s.HALF_FLOAT&&(q=s.RG16F),O===s.UNSIGNED_BYTE&&(q=s.RG8)),M===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RG8UI),O===s.UNSIGNED_SHORT&&(q=s.RG16UI),O===s.UNSIGNED_INT&&(q=s.RG32UI),O===s.BYTE&&(q=s.RG8I),O===s.SHORT&&(q=s.RG16I),O===s.INT&&(q=s.RG32I)),M===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(q=s.RGB16UI),O===s.UNSIGNED_INT&&(q=s.RGB32UI),O===s.BYTE&&(q=s.RGB8I),O===s.SHORT&&(q=s.RGB16I),O===s.INT&&(q=s.RGB32I)),M===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),O===s.UNSIGNED_INT&&(q=s.RGBA32UI),O===s.BYTE&&(q=s.RGBA8I),O===s.SHORT&&(q=s.RGBA16I),O===s.INT&&(q=s.RGBA32I)),M===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),M===s.RGBA){let Se=$?So:qe.getTransfer(X);O===s.FLOAT&&(q=s.RGBA32F),O===s.HALF_FLOAT&&(q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(q=Se===nt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(T,M){let O;return T?M===null||M===hi||M===Hi?O=s.DEPTH24_STENCIL8:M===cn?O=s.DEPTH32F_STENCIL8:M===As&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===hi||M===Hi?O=s.DEPTH_COMPONENT24:M===cn?O=s.DEPTH_COMPONENT32F:M===As&&(O=s.DEPTH_COMPONENT16),O}function L(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==St&&T.minFilter!==Et?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function E(T){let M=T.target;M.removeEventListener("dispose",E),I(M),M.isVideoTexture&&h.delete(M)}function R(T){let M=T.target;M.removeEventListener("dispose",R),S(M)}function I(T){let M=n.get(T);if(M.__webglInit===void 0)return;let O=T.source,X=d.get(O);if(X){let $=X[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&A(T),Object.keys(X).length===0&&d.delete(O)}n.remove(T)}function A(T){let M=n.get(T);s.deleteTexture(M.__webglTexture);let O=T.source,X=d.get(O);delete X[M.__cacheKey],o.memory.textures--}function S(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let $=0;$<M.__webglFramebuffer[X].length;$++)s.deleteFramebuffer(M.__webglFramebuffer[X][$]);else s.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)s.deleteFramebuffer(M.__webglFramebuffer[X]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=T.textures;for(let X=0,$=O.length;X<$;X++){let q=n.get(O[X]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(O[X])}n.remove(T)}let P=0;function k(){P=0}function F(){let T=P;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),P+=1,T}function V(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function Z(T,M){let O=n.get(T);if(T.isVideoTexture&&oe(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let X=T.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,T,M);return}}t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+M)}function H(T,M){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+M)}function te(T,M){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,M);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+M)}function G(T,M){let O=n.get(T);if(T.version>0&&O.__version!==T.version){ie(O,T,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+M)}let ae={[An]:s.REPEAT,[an]:s.CLAMP_TO_EDGE,[bs]:s.MIRRORED_REPEAT},pe={[St]:s.NEAREST,[Pc]:s.NEAREST_MIPMAP_NEAREST,[Di]:s.NEAREST_MIPMAP_LINEAR,[Et]:s.LINEAR,[_s]:s.LINEAR_MIPMAP_NEAREST,[Wt]:s.LINEAR_MIPMAP_LINEAR},ve={[bd]:s.NEVER,[Cd]:s.ALWAYS,[Ad]:s.LESS,[du]:s.LEQUAL,[Td]:s.EQUAL,[Rd]:s.GEQUAL,[Ed]:s.GREATER,[wd]:s.NOTEQUAL};function Be(T,M){if(M.type===cn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Et||M.magFilter===_s||M.magFilter===Di||M.magFilter===Wt||M.minFilter===Et||M.minFilter===_s||M.minFilter===Di||M.minFilter===Wt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ae[M.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ae[M.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ae[M.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,pe[M.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,pe[M.minFilter]),M.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===St||M.minFilter!==Di&&M.minFilter!==Wt||M.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function $e(T,M){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",E));let X=M.source,$=d.get(X);$===void 0&&($={},d.set(X,$));let q=V(M);if(q!==T.__cacheKey){$[q]===void 0&&($[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[q].usedTimes++;let Se=$[T.__cacheKey];Se!==void 0&&($[T.__cacheKey].usedTimes--,Se.usedTimes===0&&A(M)),T.__cacheKey=q,T.__webglTexture=$[q].texture}return O}function Y(T,M,O){let X=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=s.TEXTURE_3D);let $=$e(T,M),q=M.source;t.bindTexture(X,T.__webglTexture,s.TEXTURE0+O);let Se=n.get(q);if(q.version!==Se.__version||$===!0){t.activeTexture(s.TEXTURE0+O);let le=qe.getPrimaries(qe.workingColorSpace),ge=M.colorSpace===Vn?null:qe.getPrimaries(M.colorSpace),Xe=M.colorSpace===Vn||le===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ee=_(M.image,!1,i.maxTextureSize);ee=Ie(M,ee);let xe=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type),De=y(M.internalFormat,xe,Pe,M.colorSpace,M.isVideoTexture);Be(X,M);let ye,Ye=M.mipmaps,He=M.isVideoTexture!==!0,it=Se.__version===void 0||$===!0,D=q.dataReady,he=L(M,ee);if(M.isDepthTexture)De=x(M.format===Gi,M.type),it&&(He?t.texStorage2D(s.TEXTURE_2D,1,De,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,De,ee.width,ee.height,0,xe,Pe,null));else if(M.isDataTexture)if(Ye.length>0){He&&it&&t.texStorage2D(s.TEXTURE_2D,he,De,Ye[0].width,Ye[0].height);for(let W=0,K=Ye.length;W<K;W++)ye=Ye[W],He?D&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ye.width,ye.height,xe,Pe,ye.data):t.texImage2D(s.TEXTURE_2D,W,De,ye.width,ye.height,0,xe,Pe,ye.data);M.generateMipmaps=!1}else He?(it&&t.texStorage2D(s.TEXTURE_2D,he,De,ee.width,ee.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ee.width,ee.height,xe,Pe,ee.data)):t.texImage2D(s.TEXTURE_2D,0,De,ee.width,ee.height,0,xe,Pe,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){He&&it&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,De,Ye[0].width,Ye[0].height,ee.depth);for(let W=0,K=Ye.length;W<K;W++)if(ye=Ye[W],M.format!==Xt)if(xe!==null)if(He){if(D)if(M.layerUpdates.size>0){let fe=Ch(ye.width,ye.height,M.format,M.type);for(let ue of M.layerUpdates){let ze=ye.data.subarray(ue*fe/ye.data.BYTES_PER_ELEMENT,(ue+1)*fe/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ue,ye.width,ye.height,1,xe,ze)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ye.width,ye.height,ee.depth,xe,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,De,ye.width,ye.height,ee.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ye.width,ye.height,ee.depth,xe,Pe,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,De,ye.width,ye.height,ee.depth,0,xe,Pe,ye.data)}else{He&&it&&t.texStorage2D(s.TEXTURE_2D,he,De,Ye[0].width,Ye[0].height);for(let W=0,K=Ye.length;W<K;W++)ye=Ye[W],M.format!==Xt?xe!==null?He?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,ye.width,ye.height,xe,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,W,De,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?D&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ye.width,ye.height,xe,Pe,ye.data):t.texImage2D(s.TEXTURE_2D,W,De,ye.width,ye.height,0,xe,Pe,ye.data)}else if(M.isDataArrayTexture)if(He){if(it&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,De,ee.width,ee.height,ee.depth),D)if(M.layerUpdates.size>0){let W=Ch(ee.width,ee.height,M.format,M.type);for(let K of M.layerUpdates){let fe=ee.data.subarray(K*W/ee.data.BYTES_PER_ELEMENT,(K+1)*W/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,ee.width,ee.height,1,xe,Pe,fe)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,Pe,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,ee.width,ee.height,ee.depth,0,xe,Pe,ee.data);else if(M.isData3DTexture)He?(it&&t.texStorage3D(s.TEXTURE_3D,he,De,ee.width,ee.height,ee.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,Pe,ee.data)):t.texImage3D(s.TEXTURE_3D,0,De,ee.width,ee.height,ee.depth,0,xe,Pe,ee.data);else if(M.isFramebufferTexture){if(it)if(He)t.texStorage2D(s.TEXTURE_2D,he,De,ee.width,ee.height);else{let W=ee.width,K=ee.height;for(let fe=0;fe<he;fe++)t.texImage2D(s.TEXTURE_2D,fe,De,W,K,0,xe,Pe,null),W>>=1,K>>=1}}else if(Ye.length>0){if(He&&it){let W=me(Ye[0]);t.texStorage2D(s.TEXTURE_2D,he,De,W.width,W.height)}for(let W=0,K=Ye.length;W<K;W++)ye=Ye[W],He?D&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,xe,Pe,ye):t.texImage2D(s.TEXTURE_2D,W,De,xe,Pe,ye);M.generateMipmaps=!1}else if(He){if(it){let W=me(ee);t.texStorage2D(s.TEXTURE_2D,he,De,W.width,W.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,Pe,ee)}else t.texImage2D(s.TEXTURE_2D,0,De,xe,Pe,ee);m(M)&&p(X),Se.__version=q.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ie(T,M,O){if(M.image.length!==6)return;let X=$e(T,M),$=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+O);let q=n.get($);if($.version!==q.__version||X===!0){t.activeTexture(s.TEXTURE0+O);let Se=qe.getPrimaries(qe.workingColorSpace),le=M.colorSpace===Vn?null:qe.getPrimaries(M.colorSpace),ge=M.colorSpace===Vn||Se===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Xe=M.isCompressedTexture||M.image[0].isCompressedTexture,ee=M.image[0]&&M.image[0].isDataTexture,xe=[];for(let K=0;K<6;K++)!Xe&&!ee?xe[K]=_(M.image[K],!0,i.maxCubemapSize):xe[K]=ee?M.image[K].image:M.image[K],xe[K]=Ie(M,xe[K]);let Pe=xe[0],De=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),Ye=y(M.internalFormat,De,ye,M.colorSpace),He=M.isVideoTexture!==!0,it=q.__version===void 0||X===!0,D=$.dataReady,he=L(M,Pe);Be(s.TEXTURE_CUBE_MAP,M);let W;if(Xe){He&&it&&t.texStorage2D(s.TEXTURE_CUBE_MAP,he,Ye,Pe.width,Pe.height);for(let K=0;K<6;K++){W=xe[K].mipmaps;for(let fe=0;fe<W.length;fe++){let ue=W[fe];M.format!==Xt?De!==null?He?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,ue.width,ue.height,De,ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,Ye,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,ue.width,ue.height,De,ye,ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,Ye,ue.width,ue.height,0,De,ye,ue.data)}}}else{if(W=M.mipmaps,He&&it){W.length>0&&he++;let K=me(xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,he,Ye,K.width,K.height)}for(let K=0;K<6;K++)if(ee){He?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xe[K].width,xe[K].height,De,ye,xe[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,xe[K].width,xe[K].height,0,De,ye,xe[K].data);for(let fe=0;fe<W.length;fe++){let ze=W[fe].image[K].image;He?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,ze.width,ze.height,De,ye,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,Ye,ze.width,ze.height,0,De,ye,ze.data)}}else{He?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,De,ye,xe[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,De,ye,xe[K]);for(let fe=0;fe<W.length;fe++){let ue=W[fe];He?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,De,ye,ue.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,Ye,De,ye,ue.image[K])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),q.__version=$.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Me(T,M,O,X,$,q){let Se=r.convert(O.format,O.colorSpace),le=r.convert(O.type),ge=y(O.internalFormat,Se,le,O.colorSpace),Xe=n.get(M),ee=n.get(O);if(ee.__renderTarget=M,!Xe.__hasExternalTextures){let xe=Math.max(1,M.width>>q),Pe=Math.max(1,M.height>>q);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,q,ge,xe,Pe,M.depth,0,Se,le,null):t.texImage2D($,q,ge,xe,Pe,0,Se,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),_e(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,$,ee.__webglTexture,0,Q(M)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,$,ee.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(T,M,O){if(s.bindRenderbuffer(s.RENDERBUFFER,T),M.depthBuffer){let X=M.depthTexture,$=X&&X.isDepthTexture?X.type:null,q=x(M.stencilBuffer,$),Se=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=Q(M);_e(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,q,M.width,M.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,q,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,T)}else{let X=M.textures;for(let $=0;$<X.length;$++){let q=X[$],Se=r.convert(q.format,q.colorSpace),le=r.convert(q.type),ge=y(q.internalFormat,Se,le,q.colorSpace),Xe=Q(M);O&&_e(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,ge,M.width,M.height):_e(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe,ge,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ge,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let $=X.__webglTexture,q=Q(M);if(M.depthTexture.format===Oi)_e(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(M.depthTexture.format===Gi)_e(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ue(T){let M=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let X=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=X}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(M.__webglFramebuffer,T)}else if(O){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=s.createRenderbuffer(),re(M.__webglDepthbuffer[X],T,!1);else{let $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),re(M.__webglDepthbuffer,T,!1);else{let X=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,$)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(T,M,O){let X=n.get(T);M!==void 0&&Me(X.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ue(T)}function Ze(T){let M=T.texture,O=n.get(T),X=n.get(M);T.addEventListener("dispose",R);let $=T.textures,q=T.isWebGLCubeRenderTarget===!0,Se=$.length>1;if(Se||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=M.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[le]=[];for(let ge=0;ge<M.mipmaps.length;ge++)O.__webglFramebuffer[le][ge]=s.createFramebuffer()}else O.__webglFramebuffer[le]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let le=0;le<M.mipmaps.length;le++)O.__webglFramebuffer[le]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Se)for(let le=0,ge=$.length;le<ge;le++){let Xe=n.get($[le]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&_e(T)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let le=0;le<$.length;le++){let ge=$[le];O.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[le]);let Xe=r.convert(ge.format,ge.colorSpace),ee=r.convert(ge.type),xe=y(ge.internalFormat,Xe,ee,ge.colorSpace,T.isXRRenderTarget===!0),Pe=Q(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,xe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,O.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),re(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Be(s.TEXTURE_CUBE_MAP,M);for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)Me(O.__webglFramebuffer[le][ge],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ge);else Me(O.__webglFramebuffer[le],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let le=0,ge=$.length;le<ge;le++){let Xe=$[le],ee=n.get(Xe);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture),Be(s.TEXTURE_2D,Xe),Me(O.__webglFramebuffer,T,Xe,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,0),m(Xe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,X.__webglTexture),Be(le,M),M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)Me(O.__webglFramebuffer[ge],T,M,s.COLOR_ATTACHMENT0,le,ge);else Me(O.__webglFramebuffer,T,M,s.COLOR_ATTACHMENT0,le,0);m(M)&&p(le),t.unbindTexture()}T.depthBuffer&&Ue(T)}function J(T){let M=T.textures;for(let O=0,X=M.length;O<X;O++){let $=M[O];if(m($)){let q=v(T),Se=n.get($).__webglTexture;t.bindTexture(q,Se),p(q),t.unbindTexture()}}}let ne=[],w=[];function Ee(T){if(T.samples>0){if(_e(T)===!1){let M=T.textures,O=T.width,X=T.height,$=s.COLOR_BUFFER_BIT,q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(T),le=M.length>1;if(le)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);let Xe=n.get(M[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xe,0)}s.blitFramebuffer(0,0,O,X,0,0,O,X,$,s.NEAREST),c===!0&&(ne.length=0,w.length=0,ne.push(s.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ne.push(q),w.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,w)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);let Xe=n.get(M[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,Xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let M=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Q(T){return Math.min(i.maxSamples,T.samples)}function _e(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function oe(T){let M=o.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Ie(T,M){let O=T.colorSpace,X=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Rt&&O!==Vn&&(qe.getTransfer(O)===nt?(X!==Xt||$!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function me(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=G,this.rebindTextures=Le,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=_e}function F_(s,e){function t(n,i=Vn){let r,o=qe.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===Dc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===su)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return s.BYTE;if(n===iu)return s.SHORT;if(n===As)return s.UNSIGNED_SHORT;if(n===Lc)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===cn)return s.FLOAT;if(n===Gs)return s.HALF_FLOAT;if(n===ru)return s.ALPHA;if(n===ou)return s.RGB;if(n===Xt)return s.RGBA;if(n===au)return s.LUMINANCE;if(n===cu)return s.LUMINANCE_ALPHA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Gi)return s.DEPTH_STENCIL;if(n===Uc)return s.RED;if(n===Oc)return s.RED_INTEGER;if(n===lu)return s.RG;if(n===Fc)return s.RG_INTEGER;if(n===Bc)return s.RGBA_INTEGER;if(n===Ar||n===Tr||n===Er||n===wr)if(o===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sa||n===ba||n===Aa||n===Ta)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===wa||n===Ra)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ea||n===wa)return o===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ra)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua||n===Oa||n===Fa||n===Ba||n===za||n===ka||n===Va||n===Ha)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ca)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Ga||n===Wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return o===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===Xa||n===qa||n===Ya)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ac=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},B_={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new mt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends qn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new cc,m=t.getContextAttributes(),p=null,v=null,y=[],x=[],L=new j,E=null,R=new _t;R.viewport=new Je;let I=new _t;I.viewport=new Je;let A=[R,I],S=new ac,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=y[Y];return ie===void 0&&(ie=new vs,y[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=y[Y];return ie===void 0&&(ie=new vs,y[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=y[Y];return ie===void 0&&(ie=new vs,y[Y]=ie),ie.getHandSpace()};function F(Y){let ie=x.indexOf(Y.inputSource);if(ie===-1)return;let Me=y[ie];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,l||o),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<y.length;Y++){let ie=x[Y];ie!==null&&(x[Y]=null,y[Y].disconnect(ie))}P=null,k=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(L),i.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new En(f.framebufferWidth,f.framebufferHeight,{format:Xt,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,Me=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?Gi:Oi,Me=m.stencil?Hi:hi);let Ce={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ce),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new En(d.textureWidth,d.textureHeight,{format:Xt,type:Tn,depthTexture:new Fr(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),$e.setContext(i),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(Y){for(let ie=0;ie<Y.removed.length;ie++){let Me=Y.removed[ie],re=x.indexOf(Me);re>=0&&(x[re]=null,y[re].disconnect(Me))}for(let ie=0;ie<Y.added.length;ie++){let Me=Y.added[ie],re=x.indexOf(Me);if(re===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=x.length){x.push(Me),re=Ue;break}else if(x[Ue]===null){x[Ue]=Me,re=Ue;break}if(re===-1)break}let Ce=y[re];Ce&&Ce.connect(Me)}}let H=new C,te=new C;function G(Y,ie,Me){H.setFromMatrixPosition(ie.matrixWorld),te.setFromMatrixPosition(Me.matrixWorld);let re=H.distanceTo(te),Ce=ie.projectionMatrix.elements,Ue=Me.projectionMatrix.elements,Le=Ce[14]/(Ce[10]-1),Ze=Ce[14]/(Ce[10]+1),J=(Ce[9]+1)/Ce[5],ne=(Ce[9]-1)/Ce[5],w=(Ce[8]-1)/Ce[0],Ee=(Ue[8]+1)/Ue[0],Q=Le*w,_e=Le*Ee,oe=re/(-w+Ee),Ie=oe*-w;if(ie.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ie),Y.translateZ(oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ce[10]===-1)Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let me=Le+oe,T=Ze+oe,M=Q-Ie,O=_e+(re-Ie),X=J*Ze/T*me,$=ne*Ze/T*me;Y.projectionMatrix.makePerspective(M,O,X,$,me,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ae(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ie=Y.near,Me=Y.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(Me=_.depthFar)),S.near=I.near=R.near=ie,S.far=I.far=R.far=Me,(P!==S.near||k!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,k=S.far),R.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,S.layers.mask=R.layers.mask|I.layers.mask;let re=Y.parent,Ce=S.cameras;ae(S,re);for(let Ue=0;Ue<Ce.length;Ue++)ae(Ce[Ue],re);Ce.length===2?G(S,R,I):S.projectionMatrix.copy(R.projectionMatrix),pe(Y,S,re)};function pe(Y,ie,Me){Me===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=qi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let ve=null;function Be(Y,ie){if(h=ie.getViewerPose(l||o),g=ie,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let re=!1;Me.length!==S.cameras.length&&(S.cameras.length=0,re=!0);for(let Ue=0;Ue<Me.length;Ue++){let Le=Me[Ue],Ze=null;if(f!==null)Ze=f.getViewport(Le);else{let ne=u.getViewSubImage(d,Le);Ze=ne.viewport,Ue===0&&(e.setRenderTargetTextures(v,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(v))}let J=A[Ue];J===void 0&&(J=new _t,J.layers.enable(Ue),J.viewport=new Je,A[Ue]=J),J.matrix.fromArray(Le.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Le.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ue===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),re===!0&&S.cameras.push(J)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let Ue=u.getDepthInformation(Me[0]);Ue&&Ue.isValid&&Ue.texture&&_.init(e,Ue,i.renderState)}}for(let Me=0;Me<y.length;Me++){let re=x[Me],Ce=y[Me];re!==null&&Ce!==void 0&&Ce.update(re,ie,l||o)}ve&&ve(Y,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let $e=new _u;$e.setAnimationLoop(Be),this.setAnimationLoop=function(Y){ve=Y},this.dispose=function(){}}},ri=new kt,V_=new Ne;function H_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,ri.copy(x),ri.x*=-1,ri.y*=-1,ri.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(ri)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function G_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let x=y.program;n.uniformBlockBinding(v,x)}function l(v,y){let x=i[v.id];x===void 0&&(g(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",m));let L=y.program;n.updateUBOMapping(v,L);let E=e.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function h(v){let y=u();v.__bindingPointIndex=y;let x=s.createBuffer(),L=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,L,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],x=v.uniforms,L=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,R=x.length;E<R;E++){let I=Array.isArray(x[E])?x[E]:[x[E]];for(let A=0,S=I.length;A<S;A++){let P=I[A];if(f(P,E,A,L)===!0){let k=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],V=0;for(let Z=0;Z<F.length;Z++){let H=F[Z],te=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,k+V,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,V),V+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,x,L){let E=v.value,R=y+"_"+x;if(L[R]===void 0)return typeof E=="number"||typeof E=="boolean"?L[R]=E:L[R]=E.clone(),!0;{let I=L[R];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return L[R]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(v){let y=v.uniforms,x=0,L=16;for(let R=0,I=y.length;R<I;R++){let A=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,P=A.length;S<P;S++){let k=A[S],F=Array.isArray(k.value)?k.value:[k.value];for(let V=0,Z=F.length;V<Z;V++){let H=F[V],te=_(H),G=x%L,ae=G%te.boundary,pe=G+ae;x+=ae,pe!==0&&L-pe<te.storage&&(x+=L-pe),k.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=te.storage}}}let E=x%L;return E>0&&(x+=L-E),v.__size=x,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Br=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pt,this.toneMapping=Wn,this.toneMappingExposure=1;let x=this,L=!1,E=0,R=0,I=null,A=-1,S=null,P=new Je,k=new Je,F=null,V=new Re(0),Z=0,H=t.width,te=t.height,G=1,ae=null,pe=null,ve=new Je(0,0,H,te),Be=new Je(0,0,H,te),$e=!1,Y=new Rs,ie=!1,Me=!1,re=new Ne,Ce=new Ne,Ue=new C,Le=new Je,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function ne(){return I===null?G:1}let w=n;function Ee(b,N){return t.getContext(b,N)}try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),w===null){let N="webgl2";if(w=Ee(N,b),w===null)throw Ee(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Q,_e,oe,Ie,me,T,M,O,X,$,q,Se,le,ge,Xe,ee,xe,Pe,De,ye,Ye,He,it,D;function he(){Q=new rg(w),Q.init(),He=new F_(w,Q),_e=new Qm(w,Q,e,He),oe=new N_(w,Q),_e.reverseDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),Ie=new cg(w),me=new M_,T=new O_(w,Q,oe,me,_e,He,Ie),M=new tg(x),O=new sg(x),X=new mf(w),it=new $m(w,X),$=new og(w,X,Ie,it),q=new hg(w,$,X,Ie),De=new lg(w,_e,T),ee=new eg(me),Se=new v_(x,M,O,Q,_e,it,ee),le=new H_(x,me),ge=new b_,Xe=new C_(Q),Pe=new Jm(x,M,O,oe,q,f,c),xe=new L_(x,q,_e),D=new G_(w,Ie,_e,oe),ye=new jm(w,Q,Ie),Ye=new ag(w,Q,Ie),Ie.programs=Se.programs,x.capabilities=_e,x.extensions=Q,x.properties=me,x.renderLists=ge,x.shadowMap=xe,x.state=oe,x.info=Ie}he();let W=new lc(x,w);this.xr=W,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let b=Q.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Q.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(H,te,!1))},this.getSize=function(b){return b.set(H,te)},this.setSize=function(b,N,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,te=N,t.width=Math.floor(b*G),t.height=Math.floor(N*G),B===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(H*G,te*G).floor()},this.setDrawingBufferSize=function(b,N,B){H=b,te=N,G=B,t.width=Math.floor(b*B),t.height=Math.floor(N*B),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,N,B,z){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,N,B,z),oe.viewport(P.copy(ve).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(Be)},this.setScissor=function(b,N,B,z){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,N,B,z),oe.scissor(k.copy(Be).multiplyScalar(G).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(b){oe.setScissorTest($e=b)},this.setOpaqueSort=function(b){ae=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(b=!0,N=!0,B=!0){let z=0;if(b){let U=!1;if(I!==null){let se=I.texture.format;U=se===Bc||se===Fc||se===Oc}if(U){let se=I.texture.type,de=se===Tn||se===hi||se===As||se===Hi||se===Dc||se===Nc,be=Pe.getClearColor(),Ae=Pe.getClearAlpha(),Oe=be.r,ke=be.g,Te=be.b;de?(g[0]=Oe,g[1]=ke,g[2]=Te,g[3]=Ae,w.clearBufferuiv(w.COLOR,0,g)):(_[0]=Oe,_[1]=ke,_[2]=Te,_[3]=Ae,w.clearBufferiv(w.COLOR,0,_))}else z|=w.COLOR_BUFFER_BIT}N&&(z|=w.DEPTH_BUFFER_BIT),B&&(z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ge.dispose(),Xe.dispose(),me.dispose(),M.dispose(),O.dispose(),q.dispose(),it.dispose(),D.dispose(),Se.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ml),W.removeEventListener("sessionend",Sl),Qn.stop()};function K(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let b=Ie.autoReset,N=xe.enabled,B=xe.autoUpdate,z=xe.needsUpdate,U=xe.type;he(),Ie.autoReset=b,xe.enabled=N,xe.autoUpdate=B,xe.needsUpdate=z,xe.type=U}function ue(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ze(b){let N=b.target;N.removeEventListener("dispose",ze),ut(N)}function ut(b){bt(b),me.remove(b)}function bt(b){let N=me.get(b).programs;N!==void 0&&(N.forEach(function(B){Se.releaseProgram(B)}),b.isShaderMaterial&&Se.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,B,z,U,se){N===null&&(N=Ze);let de=U.isMesh&&U.matrixWorld.determinant()<0,be=Du(b,N,B,z,U);oe.setMaterial(z,de);let Ae=B.index,Oe=1;if(z.wireframe===!0){if(Ae=$.getWireframeAttribute(B),Ae===void 0)return;Oe=2}let ke=B.drawRange,Te=B.attributes.position,Ke=ke.start*Oe,st=(ke.start+ke.count)*Oe;se!==null&&(Ke=Math.max(Ke,se.start*Oe),st=Math.min(st,(se.start+se.count)*Oe)),Ae!==null?(Ke=Math.max(Ke,0),st=Math.min(st,Ae.count)):Te!=null&&(Ke=Math.max(Ke,0),st=Math.min(st,Te.count));let ot=st-Ke;if(ot<0||ot===1/0)return;it.setup(U,z,be,B,Ae);let Lt,je=ye;if(Ae!==null&&(Lt=X.get(Ae),je=Ye,je.setIndex(Lt)),U.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*ne()),je.setMode(w.LINES)):je.setMode(w.TRIANGLES);else if(U.isLine){let we=z.linewidth;we===void 0&&(we=1),oe.setLineWidth(we*ne()),U.isLineSegments?je.setMode(w.LINES):U.isLineLoop?je.setMode(w.LINE_LOOP):je.setMode(w.LINE_STRIP)}else U.isPoints?je.setMode(w.POINTS):U.isSprite&&je.setMode(w.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)je.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))je.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let we=U._multiDrawStarts,pn=U._multiDrawCounts,Qe=U._multiDrawCount,en=Ae?X.get(Ae).bytesPerElement:1,_i=me.get(z).currentProgram.getUniforms();for(let Ut=0;Ut<Qe;Ut++)_i.setValue(w,"_gl_DrawID",Ut),je.render(we[Ut]/en,pn[Ut])}else if(U.isInstancedMesh)je.renderInstances(Ke,ot,U.count);else if(B.isInstancedBufferGeometry){let we=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,pn=Math.min(B.instanceCount,we);je.renderInstances(Ke,ot,pn)}else je.render(Ke,ot)};function et(b,N,B){b.transparent===!0&&b.side===Bt&&b.forceSinglePass===!1?(b.side=wt,b.needsUpdate=!0,Ys(b,N,B),b.side=Zt,b.needsUpdate=!0,Ys(b,N,B),b.side=Bt):Ys(b,N,B)}this.compile=function(b,N,B=null){B===null&&(B=b),p=Xe.get(B),p.init(N),y.push(p),B.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),b!==B&&b.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let z=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let se=U.material;if(se)if(Array.isArray(se))for(let de=0;de<se.length;de++){let be=se[de];et(be,B,U),z.add(be)}else et(se,B,U),z.add(se)}),y.pop(),p=null,z},this.compileAsync=function(b,N,B=null){let z=this.compile(b,N,B);return new Promise(U=>{function se(){if(z.forEach(function(de){me.get(de).currentProgram.isReady()&&z.delete(de)}),z.size===0){U(b);return}setTimeout(se,10)}Q.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Qt=null;function fn(b){Qt&&Qt(b)}function Ml(){Qn.stop()}function Sl(){Qn.start()}let Qn=new _u;Qn.setAnimationLoop(fn),typeof self!="undefined"&&Qn.setContext(self),this.setAnimationLoop=function(b){Qt=b,W.setAnimationLoop(b),b===null?Qn.stop():Qn.start()},W.addEventListener("sessionstart",Ml),W.addEventListener("sessionend",Sl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,N,I),p=Xe.get(b,y.length),p.init(N),y.push(p),Ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Ce),Me=this.localClippingEnabled,ie=ee.init(this.clippingPlanes,Me),m=ge.get(b,v.length),m.init(),v.push(m),W.enabled===!0&&W.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&Ro(se,N,-1/0,x.sortObjects)}Ro(b,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ae,pe),J=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,J&&Pe.addToRenderList(m,b),this.info.render.frame++,ie===!0&&ee.beginShadows();let B=p.state.shadowsArray;xe.render(B,b,N),ie===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,U=m.transmissive;if(p.setupLights(),N.isArrayCamera){let se=N.cameras;if(U.length>0)for(let de=0,be=se.length;de<be;de++){let Ae=se[de];Al(z,U,b,Ae)}J&&Pe.render(b);for(let de=0,be=se.length;de<be;de++){let Ae=se[de];bl(m,b,Ae,Ae.viewport)}}else U.length>0&&Al(z,U,b,N),J&&Pe.render(b),bl(m,b,N);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,N),it.resetDefaultState(),A=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],ie===!0&&ee.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ro(b,N,B,z){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){z&&Le.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ce);let de=q.update(b),be=b.material;be.visible&&m.push(b,de,be,B,Le.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){let de=q.update(b),be=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Le.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Le.copy(de.boundingSphere.center)),Le.applyMatrix4(b.matrixWorld).applyMatrix4(Ce)),Array.isArray(be)){let Ae=de.groups;for(let Oe=0,ke=Ae.length;Oe<ke;Oe++){let Te=Ae[Oe],Ke=be[Te.materialIndex];Ke&&Ke.visible&&m.push(b,de,Ke,B,Le.z,Te)}}else be.visible&&m.push(b,de,be,B,Le.z,null)}}let se=b.children;for(let de=0,be=se.length;de<be;de++)Ro(se[de],N,B,z)}function bl(b,N,B,z){let U=b.opaque,se=b.transmissive,de=b.transparent;p.setupLightsView(B),ie===!0&&ee.setGlobalState(x.clippingPlanes,B),z&&oe.viewport(P.copy(z)),U.length>0&&qs(U,N,B),se.length>0&&qs(se,N,B),de.length>0&&qs(de,N,B),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Al(b,N,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new En(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Gs:Tn,minFilter:Wt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let se=p.state.transmissionRenderTarget[z.id],de=z.viewport||P;se.setSize(de.z,de.w);let be=x.getRenderTarget();x.setRenderTarget(se),x.getClearColor(V),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),J&&Pe.render(B);let Ae=x.toneMapping;x.toneMapping=Wn;let Oe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),ie===!0&&ee.setGlobalState(x.clippingPlanes,z),qs(b,B,z),T.updateMultisampleRenderTarget(se),T.updateRenderTargetMipmap(se),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Te=0,Ke=N.length;Te<Ke;Te++){let st=N[Te],ot=st.object,Lt=st.geometry,je=st.material,we=st.group;if(je.side===Bt&&ot.layers.test(z.layers)){let pn=je.side;je.side=wt,je.needsUpdate=!0,Tl(ot,B,z,Lt,je,we),je.side=pn,je.needsUpdate=!0,ke=!0}}ke===!0&&(T.updateMultisampleRenderTarget(se),T.updateRenderTargetMipmap(se))}x.setRenderTarget(be),x.setClearColor(V,Z),Oe!==void 0&&(z.viewport=Oe),x.toneMapping=Ae}function qs(b,N,B){let z=N.isScene===!0?N.overrideMaterial:null;for(let U=0,se=b.length;U<se;U++){let de=b[U],be=de.object,Ae=de.geometry,Oe=z===null?de.material:z,ke=de.group;be.layers.test(B.layers)&&Tl(be,N,B,Ae,Oe,ke)}}function Tl(b,N,B,z,U,se){b.onBeforeRender(x,N,B,z,U,se),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(x,N,B,z,b,se),U.transparent===!0&&U.side===Bt&&U.forceSinglePass===!1?(U.side=wt,U.needsUpdate=!0,x.renderBufferDirect(B,N,z,U,b,se),U.side=Zt,U.needsUpdate=!0,x.renderBufferDirect(B,N,z,U,b,se),U.side=Bt):x.renderBufferDirect(B,N,z,U,b,se),b.onAfterRender(x,N,B,z,U,se)}function Ys(b,N,B){N.isScene!==!0&&(N=Ze);let z=me.get(b),U=p.state.lights,se=p.state.shadowsArray,de=U.state.version,be=Se.getParameters(b,U.state,se,N,B),Ae=Se.getProgramCacheKey(be),Oe=z.programs;z.environment=b.isMeshStandardMaterial?N.environment:null,z.fog=N.fog,z.envMap=(b.isMeshStandardMaterial?O:M).get(b.envMap||z.environment),z.envMapRotation=z.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Oe===void 0&&(b.addEventListener("dispose",ze),Oe=new Map,z.programs=Oe);let ke=Oe.get(Ae);if(ke!==void 0){if(z.currentProgram===ke&&z.lightsStateVersion===de)return wl(b,be),ke}else be.uniforms=Se.getUniforms(b),b.onBeforeCompile(be,x),ke=Se.acquireProgram(be,Ae),Oe.set(Ae,ke),z.uniforms=be.uniforms;let Te=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=ee.uniform),wl(b,be),z.needsLights=Uu(b),z.lightsStateVersion=de,z.needsLights&&(Te.ambientLightColor.value=U.state.ambient,Te.lightProbe.value=U.state.probe,Te.directionalLights.value=U.state.directional,Te.directionalLightShadows.value=U.state.directionalShadow,Te.spotLights.value=U.state.spot,Te.spotLightShadows.value=U.state.spotShadow,Te.rectAreaLights.value=U.state.rectArea,Te.ltc_1.value=U.state.rectAreaLTC1,Te.ltc_2.value=U.state.rectAreaLTC2,Te.pointLights.value=U.state.point,Te.pointLightShadows.value=U.state.pointShadow,Te.hemisphereLights.value=U.state.hemi,Te.directionalShadowMap.value=U.state.directionalShadowMap,Te.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Te.spotShadowMap.value=U.state.spotShadowMap,Te.spotLightMatrix.value=U.state.spotLightMatrix,Te.spotLightMap.value=U.state.spotLightMap,Te.pointShadowMap.value=U.state.pointShadowMap,Te.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=ke,z.uniformsList=null,ke}function El(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Bi.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function wl(b,N){let B=me.get(b);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function Du(b,N,B,z,U){N.isScene!==!0&&(N=Ze),T.resetTextureUnits();let se=N.fog,de=z.isMeshStandardMaterial?N.environment:null,be=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Rt,Ae=(z.isMeshStandardMaterial?O:M).get(z.envMap||de),Oe=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,ke=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Te=!!B.morphAttributes.position,Ke=!!B.morphAttributes.normal,st=!!B.morphAttributes.color,ot=Wn;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ot=x.toneMapping);let Lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,je=Lt!==void 0?Lt.length:0,we=me.get(z),pn=p.state.lights;if(ie===!0&&(Me===!0||b!==S)){let Ht=b===S&&z.id===A;ee.setState(z,b,Ht)}let Qe=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==pn.state.version||we.outputColorSpace!==be||U.isBatchedMesh&&we.batching===!1||!U.isBatchedMesh&&we.batching===!0||U.isBatchedMesh&&we.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&we.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&we.instancing===!1||!U.isInstancedMesh&&we.instancing===!0||U.isSkinnedMesh&&we.skinning===!1||!U.isSkinnedMesh&&we.skinning===!0||U.isInstancedMesh&&we.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&we.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&we.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&we.instancingMorph===!1&&U.morphTexture!==null||we.envMap!==Ae||z.fog===!0&&we.fog!==se||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==Oe||we.vertexTangents!==ke||we.morphTargets!==Te||we.morphNormals!==Ke||we.morphColors!==st||we.toneMapping!==ot||we.morphTargetsCount!==je)&&(Qe=!0):(Qe=!0,we.__version=z.version);let en=we.currentProgram;Qe===!0&&(en=Ys(z,N,U));let _i=!1,Ut=!1,rs=!1,at=en.getUniforms(),ln=we.uniforms;if(oe.useProgram(en.program)&&(_i=!0,Ut=!0,rs=!0),z.id!==A&&(A=z.id,Ut=!0),_i||S!==b){oe.buffers.depth.getReversed()?(re.copy(b.projectionMatrix),Zd(re),Kd(re),at.setValue(w,"projectionMatrix",re)):at.setValue(w,"projectionMatrix",b.projectionMatrix),at.setValue(w,"viewMatrix",b.matrixWorldInverse);let Dn=at.map.cameraPosition;Dn!==void 0&&Dn.setValue(w,Ue.setFromMatrixPosition(b.matrixWorld)),_e.logarithmicDepthBuffer&&at.setValue(w,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&at.setValue(w,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Ut=!0,rs=!0)}if(U.isSkinnedMesh){at.setOptional(w,U,"bindMatrix"),at.setOptional(w,U,"bindMatrixInverse");let Ht=U.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),at.setValue(w,"boneTexture",Ht.boneTexture,T))}U.isBatchedMesh&&(at.setOptional(w,U,"batchingTexture"),at.setValue(w,"batchingTexture",U._matricesTexture,T),at.setOptional(w,U,"batchingIdTexture"),at.setValue(w,"batchingIdTexture",U._indirectTexture,T),at.setOptional(w,U,"batchingColorTexture"),U._colorsTexture!==null&&at.setValue(w,"batchingColorTexture",U._colorsTexture,T));let os=B.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&De.update(U,B,en),(Ut||we.receiveShadow!==U.receiveShadow)&&(we.receiveShadow=U.receiveShadow,at.setValue(w,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(ln.envMap.value=Ae,ln.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&N.environment!==null&&(ln.envMapIntensity.value=N.environmentIntensity),Ut&&(at.setValue(w,"toneMappingExposure",x.toneMappingExposure),we.needsLights&&Nu(ln,rs),se&&z.fog===!0&&le.refreshFogUniforms(ln,se),le.refreshMaterialUniforms(ln,z,G,te,p.state.transmissionRenderTarget[b.id]),Bi.upload(w,El(we),ln,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Bi.upload(w,El(we),ln,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&at.setValue(w,"center",U.center),at.setValue(w,"modelViewMatrix",U.modelViewMatrix),at.setValue(w,"normalMatrix",U.normalMatrix),at.setValue(w,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ht=z.uniformsGroups;for(let Dn=0,Nn=Ht.length;Dn<Nn;Dn++){let Rl=Ht[Dn];D.update(Rl,en),D.bind(Rl,en)}}return en}function Nu(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Uu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,N,B){me.get(b.texture).__webglTexture=N,me.get(b.depthTexture).__webglTexture=B;let z=me.get(b);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){let B=me.get(b);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,B=0){I=b,E=N,R=B;let z=!0,U=null,se=!1,de=!1;if(b){let Ae=me.get(b);if(Ae.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(w.FRAMEBUFFER,null),z=!1;else if(Ae.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Ae.__hasExternalTextures)T.rebindTextures(b,me.get(b.texture).__webglTexture,me.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Te=b.depthTexture;if(Ae.__boundDepthTexture!==Te){if(Te!==null&&me.has(Te)&&(b.width!==Te.image.width||b.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let Oe=b.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(de=!0);let ke=me.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?U=ke[N][B]:U=ke[N],se=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?U=me.get(b).__webglMultisampledFramebuffer:Array.isArray(ke)?U=ke[B]:U=ke,P.copy(b.viewport),k.copy(b.scissor),F=b.scissorTest}else P.copy(ve).multiplyScalar(G).floor(),k.copy(Be).multiplyScalar(G).floor(),F=$e;if(oe.bindFramebuffer(w.FRAMEBUFFER,U)&&z&&oe.drawBuffers(b,U),oe.viewport(P),oe.scissor(k),oe.setScissorTest(F),se){let Ae=me.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ae.__webglTexture,B)}else if(de){let Ae=me.get(b.texture),Oe=N||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ae.__webglTexture,B||0,Oe)}A=-1},this.readRenderTargetPixels=function(b,N,B,z,U,se,de){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=me.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){oe.bindFramebuffer(w.FRAMEBUFFER,be);try{let Ae=b.texture,Oe=Ae.format,ke=Ae.type;if(!_e.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-z&&B>=0&&B<=b.height-U&&w.readPixels(N,B,z,U,He.convert(Oe),He.convert(ke),se)}finally{let Ae=I!==null?me.get(I).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(b,N,B,z,U,se,de){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=me.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){let Ae=b.texture,Oe=Ae.format,ke=Ae.type;if(!_e.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-z&&B>=0&&B<=b.height-U){oe.bindFramebuffer(w.FRAMEBUFFER,be);let Te=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Te),w.bufferData(w.PIXEL_PACK_BUFFER,se.byteLength,w.STREAM_READ),w.readPixels(N,B,z,U,He.convert(Oe),He.convert(ke),0);let Ke=I!==null?me.get(I).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,Ke);let st=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Yd(w,st,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Te),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,se),w.deleteBuffer(Te),w.deleteSync(st),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,B=0){b.isTexture!==!0&&(ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);let z=Math.pow(2,-B),U=Math.floor(b.image.width*z),se=Math.floor(b.image.height*z),de=N!==null?N.x:0,be=N!==null?N.y:0;T.setTexture2D(b,0),w.copyTexSubImage2D(w.TEXTURE_2D,B,0,0,de,be,U,se),oe.unbindTexture()},this.copyTextureToTexture=function(b,N,B=null,z=null,U=0){b.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1],N=arguments[2],U=arguments[3]||0,B=null);let se,de,be,Ae,Oe,ke,Te,Ke,st,ot=b.isCompressedTexture?b.mipmaps[U]:b.image;B!==null?(se=B.max.x-B.min.x,de=B.max.y-B.min.y,be=B.isBox3?B.max.z-B.min.z:1,Ae=B.min.x,Oe=B.min.y,ke=B.isBox3?B.min.z:0):(se=ot.width,de=ot.height,be=ot.depth||1,Ae=0,Oe=0,ke=0),z!==null?(Te=z.x,Ke=z.y,st=z.z):(Te=0,Ke=0,st=0);let Lt=He.convert(N.format),je=He.convert(N.type),we;N.isData3DTexture?(T.setTexture3D(N,0),we=w.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),we=w.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),we=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,N.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,N.unpackAlignment);let pn=w.getParameter(w.UNPACK_ROW_LENGTH),Qe=w.getParameter(w.UNPACK_IMAGE_HEIGHT),en=w.getParameter(w.UNPACK_SKIP_PIXELS),_i=w.getParameter(w.UNPACK_SKIP_ROWS),Ut=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,ot.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ot.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ae),w.pixelStorei(w.UNPACK_SKIP_ROWS,Oe),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ke);let rs=b.isDataArrayTexture||b.isData3DTexture,at=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let ln=me.get(b),os=me.get(N),Ht=me.get(ln.__renderTarget),Dn=me.get(os.__renderTarget);oe.bindFramebuffer(w.READ_FRAMEBUFFER,Ht.__webglFramebuffer),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Nn=0;Nn<be;Nn++)rs&&w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,me.get(b).__webglTexture,U,ke+Nn),b.isDepthTexture?(at&&w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,me.get(N).__webglTexture,U,st+Nn),w.blitFramebuffer(Ae,Oe,se,de,Te,Ke,se,de,w.DEPTH_BUFFER_BIT,w.NEAREST)):at?w.copyTexSubImage3D(we,U,Te,Ke,st+Nn,Ae,Oe,se,de):w.copyTexSubImage2D(we,U,Te,Ke,st+Nn,Ae,Oe,se,de);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else at?b.isDataTexture||b.isData3DTexture?w.texSubImage3D(we,U,Te,Ke,st,se,de,be,Lt,je,ot.data):N.isCompressedArrayTexture?w.compressedTexSubImage3D(we,U,Te,Ke,st,se,de,be,Lt,ot.data):w.texSubImage3D(we,U,Te,Ke,st,se,de,be,Lt,je,ot):b.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,U,Te,Ke,se,de,Lt,je,ot.data):b.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,U,Te,Ke,ot.width,ot.height,Lt,ot.data):w.texSubImage2D(w.TEXTURE_2D,U,Te,Ke,se,de,Lt,je,ot);w.pixelStorei(w.UNPACK_ROW_LENGTH,pn),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Qe),w.pixelStorei(w.UNPACK_SKIP_PIXELS,en),w.pixelStorei(w.UNPACK_SKIP_ROWS,_i),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ut),U===0&&N.generateMipmaps&&w.generateMipmap(we),oe.unbindTexture()},this.copyTextureToTexture3D=function(b,N,B=null,z=null,U=0){return b.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,b=arguments[2],N=arguments[3],U=arguments[4]||0),ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,B,z,U)},this.initRenderTarget=function(b){me.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){E=0,R=0,I=null,oe.reset(),it.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var zr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kt,this.environmentIntensity=1,this.environmentRotation=new kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ts,this.updateRanges=[],this.version=0,this.uuid=Yt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ct=new C,Is=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=on(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=on(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=on(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=on(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ih=new C,Ph=new Je,Lh=new Je,W_=new C,Dh=new Ne,pr=new C,ia=new Pt,Nh=new Ne,sa=new ui,Vr=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dl,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pr),this.boundingBox.expandByPoint(pr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pr),this.boundingSphere.expandByPoint(pr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),e.ray.intersectsSphere(ia)!==!1&&(Nh.copy(i).invert(),sa.copy(e.ray).applyMatrix4(Nh),!(this.boundingBox!==null&&sa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ph.fromBufferAttribute(i.attributes.skinIndex,e),Lh.fromBufferAttribute(i.attributes.skinWeight,e),Ih.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Lh.getComponent(r);if(o!==0){let a=Ph.getComponent(r);Dh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(W_.copy(Ih).applyMatrix4(Dh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ps=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends mt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=St,h=St,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uh=new Ne,X_=new Ne,Hr=class s{constructor(e=[],t=[]){this.uuid=Yt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:X_;Uh.multiplyMatrices(a,t[r]),Uh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ki(t,e,e,Xt,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ps),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},wn=class extends dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Li=new Ne,Oh=new Ne,mr=[],Fh=new Dt,q_=new Ne,us=new Mt,ds=new Pt,Ji=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,q_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Li),Fh.copy(e.boundingBox).applyMatrix4(Li),this.boundingBox.union(Fh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Li),ds.copy(e.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),e.ray.intersectsSphere(ds)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Li),Oh.multiplyMatrices(n,Li),us.matrixWorld=Oh,us.raycast(e,mr);for(let o=0,a=mr.length;o<a;o++){let c=mr[o];c.instanceId=r,c.object=this,t.push(c)}mr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(i*this.count),i,this.count,Uc,cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ls=class extends Nt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gr=new C,Wr=new C,Bh=new Ne,fs=new ui,gr=new Pt,ra=new C,zh=new C,$i=class extends ct{constructor(e=new lt,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Gr.fromBufferAttribute(t,i-1),Wr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Gr.distanceTo(Wr);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(i),gr.radius+=r,e.ray.intersectsSphere(gr)===!1)return;Bh.copy(i).invert(),fs.copy(e.ray).applyMatrix4(Bh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),v=h.getX(_+1),y=_r(this,e,fs,c,p,v);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=_r(this,e,fs,c,_,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=_r(this,e,fs,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=_r(this,e,fs,c,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _r(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Gr.fromBufferAttribute(o,i),Wr.fromBufferAttribute(o,r),t.distanceSqToSegment(Gr,Wr,ra,zh)>n)return;ra.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ra);if(!(c<e.near||c>e.far))return{distance:c,point:zh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var kh=new C,Vh=new C,Xr=class extends $i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)kh.fromBufferAttribute(t,i),Vh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kh.distanceTo(Vh);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qr=class extends $i{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ds=class extends Nt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hh=new Ne,hc=new ui,xr=new Pt,yr=new C,Yr=class extends ct{constructor(e=new lt,t=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(i),xr.radius+=r,e.ray.intersectsSphere(xr)===!1)return;Hh.copy(i).invert(),hc.copy(e.ray).applyMatrix4(Hh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);yr.fromBufferAttribute(u,m),Gh(yr,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)yr.fromBufferAttribute(u,g),Gh(yr,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gh(s,e,t,n,i,r,o){let a=hc.distanceSqToPoint(s);if(a<t){let c=new C;hc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zr=class extends mt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new j:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,i=[],r=[],o=[],a=new C,c=new Ne;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(gt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ns=class extends Jt{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new j){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends Ns{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var vr=new C,oa=new Hc,aa=new Hc,ca=new Hc,Us=class extends Jt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(vr.subVectors(i[0],i[1]).add(i[0]),l=vr);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(vr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=vr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),oa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),aa.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),ca.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),aa.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ca.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(oa.calc(c),aa.calc(c),ca.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Y_(s,e){let t=1-s;return t*t*e}function Z_(s,e){return 2*(1-s)*s*e}function K_(s,e){return s*s*e}function Ms(s,e,t,n){return Y_(s,e)+Z_(s,t)+K_(s,n)}function J_(s,e){let t=1-s;return t*t*t*e}function $_(s,e){let t=1-s;return 3*t*t*s*e}function j_(s,e){return 3*(1-s)*s*s*e}function Q_(s,e){return s*s*s*e}function Ss(s,e,t,n,i){return J_(s,e)+$_(s,t)+j_(s,n)+Q_(s,i)}var Kr=class extends Jt{constructor(e=new j,t=new j,n=new j,i=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new j){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(e,i.x,r.x,o.x,a.x),Ss(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dc=class extends Jt{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(e,i.x,r.x,o.x,a.x),Ss(e,i.y,r.y,o.y,a.y),Ss(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jr=class extends Jt{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends Jt{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends Jt{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ms(e,i.x,r.x,o.x),Ms(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ji=class extends Jt{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ms(e,i.x,r.x,o.x),Ms(e,i.y,r.y,o.y),Ms(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends Jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new j){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Wh(a,c.x,l.x,h.x,u.x),Wh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new j().fromArray(i))}return this}},Qr=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:Us,CubicBezierCurve:Kr,CubicBezierCurve3:dc,EllipseCurve:Ns,LineCurve:Jr,LineCurve3:fc,QuadraticBezierCurve:$r,QuadraticBezierCurve3:ji,SplineCurve:jr}),pc=class extends Jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Qr[i.type]().fromJSON(i))}return this}},fi=class extends pc{constructor(e){super(),this.type="Path",this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jr(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new $r(this.currentPoint.clone(),new j(e,t),new j(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Kr(this.currentPoint.clone(),new j(e,t),new j(n,i),new j(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Ns(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Os=class s extends lt{constructor(e=[new j(0,-.5),new j(.5,0),new j(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=gt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new C,d=new j,f=new C,g=new C,_=new C,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){let y=n+v*h*i,x=Math.sin(y),L=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*x,u.y=e[E].y,u.z=e[E].x*L,o.push(u.x,u.y,u.z),d.x=v/t,d.y=E/(e.length-1),a.push(d.x,d.y);let R=c[3*E+0]*x,I=c[3*E+1],A=c[3*E+0]*L;l.push(R,I,A)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let x=y+v*e.length,L=x,E=x+e.length,R=x+e.length+1,I=x+1;r.push(L,E,I),r.push(R,I,E)}this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("uv",new Fe(a,2)),this.setAttribute("normal",new Fe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},eo=class s extends Os{constructor(e=1,t=1,n=4,i=8){let r=new fi;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},to=class s extends lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new C,h=new j;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fs=class s extends lt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function v(){let x=new C,L=new C,E=0,R=(t-e)/n;for(let I=0;I<=r;I++){let A=[],S=I/r,P=S*(t-e)+e;for(let k=0;k<=i;k++){let F=k/i,V=F*c+a,Z=Math.sin(V),H=Math.cos(V);L.x=P*Z,L.y=-S*n+m,L.z=P*H,u.push(L.x,L.y,L.z),x.set(Z,R,H).normalize(),d.push(x.x,x.y,x.z),f.push(F,1-S),A.push(g++)}_.push(A)}for(let I=0;I<i;I++)for(let A=0;A<r;A++){let S=_[A][I],P=_[A+1][I],k=_[A+1][I+1],F=_[A][I+1];(e>0||A!==0)&&(h.push(S,P,F),E+=3),(t>0||A!==r-1)&&(h.push(P,k,F),E+=3)}l.addGroup(p,E,0),p+=E}function y(x){let L=g,E=new j,R=new C,I=0,A=x===!0?e:t,S=x===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let P=g;for(let k=0;k<=i;k++){let V=k/i*c+a,Z=Math.cos(V),H=Math.sin(V);R.x=A*H,R.y=m*S,R.z=A*Z,u.push(R.x,R.y,R.z),d.push(0,S,0),E.x=Z*.5+.5,E.y=H*.5*S+.5,f.push(E.x,E.y),g++}for(let k=0;k<i;k++){let F=L+k,V=P+k;x===!0?h.push(V,V+1,F):h.push(V+1,V,F),I+=3}l.addGroup(p,I,x===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},no=class s extends Fs{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mc=class s extends lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new C,x=new C,L=new C;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],x),f(t[E+2],L),c(y,x,L,v)}function c(v,y,x,L){let E=L+1,R=[];for(let I=0;I<=E;I++){R[I]=[];let A=v.clone().lerp(x,I/E),S=y.clone().lerp(x,I/E),P=E-I;for(let k=0;k<=P;k++)k===0&&I===E?R[I][k]=A:R[I][k]=A.clone().lerp(S,k/P)}for(let I=0;I<E;I++)for(let A=0;A<2*(E-I)-1;A++){let S=Math.floor(A/2);A%2===0?(d(R[I][S+1]),d(R[I+1][S]),d(R[I][S])):(d(R[I][S+1]),d(R[I+1][S+1]),d(R[I+1][S]))}}function l(v){let y=new C;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new C;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=m(v)/2/Math.PI+.5,L=p(v)/Math.PI+.5;o.push(x,1-L)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],x=o[v+2],L=o[v+4],E=Math.max(y,x,L),R=Math.min(y,x,L);E>.9&&R<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),L<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let v=new C,y=new C,x=new C,L=new C,E=new j,R=new j,I=new j;for(let A=0,S=0;A<r.length;A+=9,S+=6){v.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),x.set(r[A+6],r[A+7],r[A+8]),E.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),L.copy(v).add(y).add(x).divideScalar(3);let P=m(L);_(E,S+0,v,P),_(R,S+2,y,P),_(I,S+4,x,P)}}function _(v,y,x,L){L<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=L/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Qi=class extends fi{constructor(e){super(e),this.uuid=Yt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new fi().fromJSON(i))}return this}},ex={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Su(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=rx(s,e,r,t)),s.length>80*t){a=l=s[0],c=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Bs(r,o,t,a,c,f,0),o}};function Su(s,e,t,n,i){let r,o;if(i===gx(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Xh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Xh(r,s[r],s[r+1],o);return o&&To(o,o.next)&&(ks(o),o=o.next),o}function pi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(To(t,t.next)||ht(t.prev,t,t.next)===0)){if(ks(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bs(s,e,t,n,i,r,o){if(!s)return;!o&&r&&hx(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?nx(s,n,i,r):tx(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),ks(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=ix(pi(s),e,t),Bs(s,e,t,n,i,r,2)):o===2&&sx(s,e,t,n,i,r):Bs(pi(s),e,t,n,i,r,1);break}}}function tx(s){let e=s.prev,t=s,n=s.next;if(ht(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ui(i,a,r,c,o,l,g.x,g.y)&&ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nx(s,e,t,n){let i=s.prev,r=s,o=s.next;if(ht(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=gc(f,g,e,t,n),v=gc(_,m,e,t,n),y=s.prevZ,x=s.nextZ;for(;y&&y.z>=p&&x&&x.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Ui(a,h,c,u,l,d,y.x,y.y)&&ht(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ui(a,h,c,u,l,d,x.x,x.y)&&ht(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Ui(a,h,c,u,l,d,y.x,y.y)&&ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ui(a,h,c,u,l,d,x.x,x.y)&&ht(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ix(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!To(i,r)&&bu(i,n,n.next,r)&&zs(i,r)&&zs(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ks(n),ks(n.next),n=s=r),n=n.next}while(n!==s);return pi(n)}function sx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fx(o,a)){let c=Au(o,a);o=pi(o,o.next),c=pi(c,c.next),Bs(o,e,t,n,i,r,0),Bs(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function rx(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Su(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(dx(l));for(i.sort(ox),r=0;r<i.length;r++)t=ax(i[r],t);return t}function ox(s,e){return s.x-e.x}function ax(s,e){let t=cx(s,e);if(!t)return e;let n=Au(t,s);return pi(n,n.next),pi(t,t.next)}function cx(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Ui(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),zs(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&lx(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function lx(s,e){return ht(s.prev,s,e.prev)<0&&ht(e.next,s,s.next)<0}function hx(s,e,t,n){let i=s;do i.z===0&&(i.z=gc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ux(i)}function ux(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function gc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function dx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ui(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function fx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!px(s,e)&&(zs(s,e)&&zs(e,s)&&mx(s,e)&&(ht(s.prev,s,e.prev)||ht(s,e.prev,e))||To(s,e)&&ht(s.prev,s,s.next)>0&&ht(e.prev,e,e.next)>0)}function ht(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function To(s,e){return s.x===e.x&&s.y===e.y}function bu(s,e,t,n){let i=Sr(ht(s,e,t)),r=Sr(ht(s,e,n)),o=Sr(ht(t,n,s)),a=Sr(ht(t,n,e));return!!(i!==r&&o!==a||i===0&&Mr(s,t,e)||r===0&&Mr(s,n,e)||o===0&&Mr(t,s,n)||a===0&&Mr(t,e,n))}function Mr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Sr(s){return s>0?1:s<0?-1:0}function px(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&bu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function zs(s,e){return ht(s.prev,s,s.next)<0?ht(s,e,s.next)>=0&&ht(s,s.prev,e)>=0:ht(s,e,s.prev)<0||ht(s,s.next,e)<0}function mx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Au(s,e){let t=new _c(s.i,s.x,s.y),n=new _c(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xh(s,e,t,n){let i=new _c(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ks(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _c(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Xn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];qh(e),Yh(n,e);let o=e.length;t.forEach(qh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Yh(n,t[c]);let a=ex.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function qh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Yh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var io=class s extends lt{constructor(e=new Qi([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Fe(i,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:_x,y,x=!1,L,E,R,I;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,L=p.computeFrenetFrames(h,!1),E=new C,R=new C,I=new C),d||(m=0,f=0,g=0,_=0);let A=a.extractPoints(l),S=A.shape,P=A.holes;if(!Xn.isClockWise(S)){S=S.reverse();for(let J=0,ne=P.length;J<ne;J++){let w=P[J];Xn.isClockWise(w)&&(P[J]=w.reverse())}}let F=Xn.triangulateShape(S,P),V=S;for(let J=0,ne=P.length;J<ne;J++){let w=P[J];S=S.concat(w)}function Z(J,ne,w){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ne,w)}let H=S.length,te=F.length;function G(J,ne,w){let Ee,Q,_e,oe=J.x-ne.x,Ie=J.y-ne.y,me=w.x-J.x,T=w.y-J.y,M=oe*oe+Ie*Ie,O=oe*T-Ie*me;if(Math.abs(O)>Number.EPSILON){let X=Math.sqrt(M),$=Math.sqrt(me*me+T*T),q=ne.x-Ie/X,Se=ne.y+oe/X,le=w.x-T/$,ge=w.y+me/$,Xe=((le-q)*T-(ge-Se)*me)/(oe*T-Ie*me);Ee=q+oe*Xe-J.x,Q=Se+Ie*Xe-J.y;let ee=Ee*Ee+Q*Q;if(ee<=2)return new j(Ee,Q);_e=Math.sqrt(ee/2)}else{let X=!1;oe>Number.EPSILON?me>Number.EPSILON&&(X=!0):oe<-Number.EPSILON?me<-Number.EPSILON&&(X=!0):Math.sign(Ie)===Math.sign(T)&&(X=!0),X?(Ee=-Ie,Q=oe,_e=Math.sqrt(M)):(Ee=oe,Q=Ie,_e=Math.sqrt(M/2))}return new j(Ee/_e,Q/_e)}let ae=[];for(let J=0,ne=V.length,w=ne-1,Ee=J+1;J<ne;J++,w++,Ee++)w===ne&&(w=0),Ee===ne&&(Ee=0),ae[J]=G(V[J],V[w],V[Ee]);let pe=[],ve,Be=ae.concat();for(let J=0,ne=P.length;J<ne;J++){let w=P[J];ve=[];for(let Ee=0,Q=w.length,_e=Q-1,oe=Ee+1;Ee<Q;Ee++,_e++,oe++)_e===Q&&(_e=0),oe===Q&&(oe=0),ve[Ee]=G(w[Ee],w[_e],w[oe]);pe.push(ve),Be=Be.concat(ve)}for(let J=0;J<m;J++){let ne=J/m,w=f*Math.cos(ne*Math.PI/2),Ee=g*Math.sin(ne*Math.PI/2)+_;for(let Q=0,_e=V.length;Q<_e;Q++){let oe=Z(V[Q],ae[Q],Ee);re(oe.x,oe.y,-w)}for(let Q=0,_e=P.length;Q<_e;Q++){let oe=P[Q];ve=pe[Q];for(let Ie=0,me=oe.length;Ie<me;Ie++){let T=Z(oe[Ie],ve[Ie],Ee);re(T.x,T.y,-w)}}}let $e=g+_;for(let J=0;J<H;J++){let ne=d?Z(S[J],Be[J],$e):S[J];x?(R.copy(L.normals[0]).multiplyScalar(ne.x),E.copy(L.binormals[0]).multiplyScalar(ne.y),I.copy(y[0]).add(R).add(E),re(I.x,I.y,I.z)):re(ne.x,ne.y,0)}for(let J=1;J<=h;J++)for(let ne=0;ne<H;ne++){let w=d?Z(S[ne],Be[ne],$e):S[ne];x?(R.copy(L.normals[J]).multiplyScalar(w.x),E.copy(L.binormals[J]).multiplyScalar(w.y),I.copy(y[J]).add(R).add(E),re(I.x,I.y,I.z)):re(w.x,w.y,u/h*J)}for(let J=m-1;J>=0;J--){let ne=J/m,w=f*Math.cos(ne*Math.PI/2),Ee=g*Math.sin(ne*Math.PI/2)+_;for(let Q=0,_e=V.length;Q<_e;Q++){let oe=Z(V[Q],ae[Q],Ee);re(oe.x,oe.y,u+w)}for(let Q=0,_e=P.length;Q<_e;Q++){let oe=P[Q];ve=pe[Q];for(let Ie=0,me=oe.length;Ie<me;Ie++){let T=Z(oe[Ie],ve[Ie],Ee);x?re(T.x,T.y+y[h-1].y,y[h-1].x+w):re(T.x,T.y,u+w)}}}Y(),ie();function Y(){let J=i.length/3;if(d){let ne=0,w=H*ne;for(let Ee=0;Ee<te;Ee++){let Q=F[Ee];Ce(Q[2]+w,Q[1]+w,Q[0]+w)}ne=h+m*2,w=H*ne;for(let Ee=0;Ee<te;Ee++){let Q=F[Ee];Ce(Q[0]+w,Q[1]+w,Q[2]+w)}}else{for(let ne=0;ne<te;ne++){let w=F[ne];Ce(w[2],w[1],w[0])}for(let ne=0;ne<te;ne++){let w=F[ne];Ce(w[0]+H*h,w[1]+H*h,w[2]+H*h)}}n.addGroup(J,i.length/3-J,0)}function ie(){let J=i.length/3,ne=0;Me(V,ne),ne+=V.length;for(let w=0,Ee=P.length;w<Ee;w++){let Q=P[w];Me(Q,ne),ne+=Q.length}n.addGroup(J,i.length/3-J,1)}function Me(J,ne){let w=J.length;for(;--w>=0;){let Ee=w,Q=w-1;Q<0&&(Q=J.length-1);for(let _e=0,oe=h+m*2;_e<oe;_e++){let Ie=H*_e,me=H*(_e+1),T=ne+Ee+Ie,M=ne+Q+Ie,O=ne+Q+me,X=ne+Ee+me;Ue(T,M,O,X)}}}function re(J,ne,w){c.push(J),c.push(ne),c.push(w)}function Ce(J,ne,w){Le(J),Le(ne),Le(w);let Ee=i.length/3,Q=v.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);Ze(Q[0]),Ze(Q[1]),Ze(Q[2])}function Ue(J,ne,w,Ee){Le(J),Le(ne),Le(Ee),Le(ne),Le(w),Le(Ee);let Q=i.length/3,_e=v.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);Ze(_e[0]),Ze(_e[1]),Ze(_e[3]),Ze(_e[1]),Ze(_e[2]),Ze(_e[3])}function Le(J){i.push(c[J*3+0]),i.push(c[J*3+1]),i.push(c[J*3+2])}function Ze(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qr[i.type]().fromJSON(i)),new s(n,e.options)}},_x={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new j(r,o),new j(a,c),new j(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new j(o,1-c),new j(l,1-u),new j(d,1-g),new j(_,1-p)]:[new j(a,1-c),new j(h,1-u),new j(f,1-g),new j(m,1-p)]}};function xx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var so=class s extends mc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var ro=class s extends lt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new C,g=new j;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let v=p+m,y=v,x=v+n+1,L=v+n+2,E=v+1;a.push(y,x,E),a.push(x,L,E)}}this.setIndex(a),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oo=class s extends lt{constructor(e=new Qi([new j(0,.5),new j(-.5,-.5),new j(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Fe(i,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(o,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Xn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Xn.isClockWise(v)===!0&&(g[m]=v.reverse())}let _=Xn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=_.length;m<p;m++){let v=_[m],y=v[0]+u,x=v[1]+u,L=v[2]+u;n.push(y,x,L),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function yx(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var ao=class s extends lt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,d=new C,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let L=0;L<=t;L++){let E=L/t;u.x=-e*Math.cos(i+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+x,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],x=h[p][v],L=h[p+1][v],E=h[p+1][v+1];(p!==0||o>0)&&f.push(y,x,E),(p!==n-1||c<Math.PI)&&f.push(x,L,E)}this.setIndex(f),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(_,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var co=class s extends lt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let _=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,v=(i+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var lo=class s extends lt{constructor(e=new ji(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new j,h=new C,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function _(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),p()}function m(y){h=e.getPointAt(y/t,h);let x=o.normals[y],L=o.binormals[y];for(let E=0;E<=i;E++){let R=E/i*Math.PI*2,I=Math.sin(R),A=-Math.cos(R);c.x=A*x.x+I*L.x,c.y=A*x.y+I*L.y,c.z=A*x.z+I*L.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){let L=(i+1)*(y-1)+(x-1),E=(i+1)*y+(x-1),R=(i+1)*y+x,I=(i+1)*(y-1)+x;g.push(L,E,I),g.push(E,R,I)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)l.x=y/t,l.y=x/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Qr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var es=class extends Nt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vt=class extends es{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ho=class extends Nt{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function br(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function vx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Zh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Tu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Zn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends Zn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ul:r=e,a=2*t-n;break;case Ol:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ul:o=e,c=2*n-t;break;case Ol:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+v*o[l+L]+y*o[c+L]+x*o[u+L];return r}},yc=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},vc=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},$t=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wi:t=this.InterpolantFactoryMethodDiscrete;break;case Xi:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wi;case this.InterpolantFactoryMethodLinear:return Xi;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&vx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Io,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=Xi;var Kn=class extends $t{constructor(e,t,n){super(e,t,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Wi;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends $t{};uo.prototype.ValueTypeName="color";var Rn=class extends $t{};Rn.prototype.ValueTypeName="number";var Mc=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)zt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Cn=class extends $t{InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};Cn.prototype.ValueTypeName="quaternion";Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends $t{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Wi;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends $t{};In.prototype.ValueTypeName="vector";var fo=class{constructor(e="",t=-1,n=[],i=yd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(bx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push($t.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Mx(c);c=Zh(c,1,h),l=Zh(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Rn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];Tu(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let y=d[g];m.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new Rn(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(In,f+".position",d,"pos",i),n(Cn,f+".quaternion",d,"rot",i),n(In,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Sx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rn;case"vector":case"vector2":case"vector3":case"vector4":return In;case"color":return uo;case"quaternion":return Cn;case"bool":case"boolean":return Kn;case"string":return Jn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function bx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sx(s.type);if(s.times===void 0){let t=[],n=[];Tu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Hn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Sc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Ax=new Sc,Pn=class{constructor(e){this.manager=e!==void 0?e:Ax,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pn.DEFAULT_MATERIAL_NAME="__DEFAULT";var vn={},bc=class extends Error{constructor(e,t){super(e),this.response=t}},Vs=class extends Pn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(vn[e]!==void 0){vn[e].push({onLoad:t,onProgress:n,onError:i});return}vn[e]=[],vn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let h=vn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{_+=x.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let E=0,R=h.length;E<R;E++){let I=h[E];I.onProgress&&I.onProgress(L)}p.enqueue(x),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new bc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Hn.add(e,l);let h=vn[e];delete vn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=vn[e];if(h===void 0)throw this.manager.itemError(e),l;delete vn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ac=class extends Pn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hn.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Es("img");function c(){h(),Hn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var po=class extends Pn{constructor(e){super(e)}load(e,t,n,i){let r=new mt,o=new Ac(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},mi=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},mo=class extends mi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},la=new Ne,Kh=new C,Jh=new C,Hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kh),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),la.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(la)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tc=class extends Hs{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=qi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},go=class extends mi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$h=new Ne,ps=new C,ha=new C,Ec=class extends Hs{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(ps),ha.copy(n.position),ha.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ha),n.updateMatrixWorld(),i.makeTranslation(-ps.x,-ps.y,-ps.z),$h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h)}},ts=class extends mi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ec}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wc=class extends Hs{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends mi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new wc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_o=class extends mi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var $n=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xo=class extends Pn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hn.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Hn.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Hn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Hn.add(e,c),r.manager.itemStart(e)}};var Gc="\\[\\]\\.:\\/",Tx=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",Ex="[^"+Gc.replace("\\.","")+"]",wx=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Rx=/(WCOD+)?/.source.replace("WCOD",Ex),Cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Px=new RegExp("^"+wx+Rx+Cx+Ix+"$"),Lx=["material","materials","bones","map"],Rc=class{constructor(e,t,n){let i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tx,"")}static parseTrackName(e){let t=Px.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Rc;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xx=new Float32Array(1);var jh=new Ne,yo=class{constructor(e,t,n=0,i=1/0){this.ray=new ui(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(e,t=!0,n=[]){return Cc(e,this,n,t),n.sort(Qh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Cc(e[i],this,n,t);return n.sort(Qh),n}};function Qh(s,e){return s.distance-e.distance}function Cc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Cc(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function wu(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new lt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Eu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=Eu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Eu(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new dt(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Xc(s,e){if(e===uu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ws||e===Mo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ws)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Eo=class extends Pn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jc(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new cl(t)}),this.register(function(t){return new ll(t)}),this.register(function(t){return new hl(t)}),this.register(function(t){return new tl(t)}),this.register(function(t){return new nl(t)}),this.register(function(t){return new il(t)}),this.register(function(t){return new sl(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new rl(t)}),this.register(function(t){return new el(t)}),this.register(function(t){return new al(t)}),this.register(function(t){return new ol(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new dl(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=$n.extractUrlBase(e);o=$n.resolveURL(l,this.path)}else o=$n.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Vs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Lu){try{o[We.KHR_BINARY_GLTF]=new fl(e)}catch(u){i&&i(u);return}r=JSON.parse(o[We.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new vl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case We.KHR_MATERIALS_UNLIT:o[u]=new Jc;break;case We.KHR_DRACO_MESH_COMPRESSION:o[u]=new pl(r,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:o[u]=new ml;break;case We.KHR_MESH_QUANTIZATION:o[u]=new gl;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Dx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Kc=class{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Re(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Rt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ns(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ts(h),l.distance=u;break;case"spot":l=new go(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ln(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Jc=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let i=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Rt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(i)}},$c=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},jc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new j(a,a)}return Promise.all(r)}},Qc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},el=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},tl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Rt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},nl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},il=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Rt),Promise.all(r)}},sl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},rl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Rt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,pt)),Promise.all(r)}},ol=class{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},al=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},cl=class{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ll=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hl=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ul=class{constructor(e){this.name=We.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},dl=class{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==jt.TRIANGLES&&l.mode!==jt.TRIANGLE_STRIP&&l.mode!==jt.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new Ne,m=new C,p=new zt,v=new C(1,1,1),y=new Ji(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,_.compose(m,p,v));for(let x in c)if(x==="_COLOR_0"){let L=c[x];y.instanceColor=new wn(L.array,L.itemSize,L.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);ct.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Lu="glTF",Xs=12,Ru={JSON:1313821514,BIN:5130562},fl=class{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xs,r=new DataView(e,Xs),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Ru.JSON){let l=new Uint8Array(e,Xs+o,a);this.content=n.decode(l)}else if(c===Ru.BIN){let l=Xs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=xl[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=xl[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ss[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},a,l,Rt,d)})})}},ml=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},gl=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},wo=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,v=1-m,y=p-d+u;for(let x=0;x!==a;x++){let L=o[_+x+a],E=o[_+x+c]*h,R=o[g+x+a],I=o[g+x]*h;r[x]=v*L+y*E+m*R+p*I}return r}},Nx=new zt,_l=class extends wo{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Nx.fromArray(r).normalize().toArray(r),r}},jt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cu={9728:St,9729:Et,9984:Pc,9985:_s,9986:Di,9987:Wt},Iu={33071:an,33648:bs,10497:An},qc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},jn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ux={CUBICSPLINE:void 0,LINEAR:Xi,STEP:Wi},Yc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ox(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new es({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zt})),s.DefaultMaterial}function gi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ln(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Fx(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Bx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zx(s){let e,t=s.extensions&&s.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zc(t.attributes):e=s.indices+":"+Zc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Zc(s.targets[n]);return e}function Zc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function yl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vx=new Ne,vl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Dx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&o<98?this.textureLoader=new po(this.options.manager):this.textureLoader=new xo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return gi(r,a,i),Ln(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load($n.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=qc[i.type],a=ss[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new dt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=qc[i.type],l=ss[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(v);y||(_=new l(a,p*f,i.count*f/h),y=new Cs(_,f/h),t.cache.add(v,y)),m=new Is(y,c,d%f/h,g)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),m=new dt(_,c,g);if(i.sparse!==void 0){let p=qc.SCALAR,v=ss[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,L=new v(o[1],y,i.sparse.count*p),E=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,I=L.length;R<I;R++){let A=L[R];if(m.setX(A,E[R*c]),c>=2&&m.setY(A,E[R*c+1]),c>=3&&m.setZ(A,E[R*c+2]),c>=4&&m.setW(A,E[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Cu[d.magFilter]||Et,h.minFilter=Cu[d.minFilter]||Wt,h.wrapS=Iu[d.wrapS]||An,h.wrapT=Iu[d.wrapT]||An,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==St&&h.minFilter!==Et,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new mt(_);m.needsUpdate=!0,d(m)}),t.load($n.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ln(u,o),u.userData.mimeType=o.mimeType||kx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[We.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ds,Nt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ls,Nt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return es}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[We.KHR_MATERIALS_UNLIT]){let u=i[We.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Rt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Bt);let h=r.alphaMode||Yc.OPAQUE;if(h===Yc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Yc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Kt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new j(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Kt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Kt){let u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],Rt)}return r.emissiveTexture!==void 0&&o!==Kt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,pt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ln(u,r),t.associations.set(u,{materials:e}),r.extensions&&gi(i,u,r),u})}createUniqueName(e){let t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Pu(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=zx(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[We.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Pu(new lt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Ox(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=o[f],p,v=l[f];if(m.mode===jt.TRIANGLES||m.mode===jt.TRIANGLE_STRIP||m.mode===jt.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Vr(_,v):new Mt(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===jt.TRIANGLE_STRIP?p.geometry=Xc(p.geometry,Mo):m.mode===jt.TRIANGLE_FAN&&(p.geometry=Xc(p.geometry,Ws));else if(m.mode===jt.LINES)p=new Xr(_,v);else if(m.mode===jt.LINE_STRIP)p=new $i(_,v);else if(m.mode===jt.LINE_LOOP)p=new qr(_,v);else if(m.mode===jt.POINTS)p=new Yr(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Bx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ln(p,r),m.extensions&&gi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&gi(i,u[0],r),u[0];let d=new qt;r.extensions&&gi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(bo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Yn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ln(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Hr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let v=0,y=d.length;v<y;v++){let x=d[v],L=f[v],E=g[v],R=_[v],I=m[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let A=n._createAnimationTracks(x,L,E,R,I);if(A)for(let S=0;S<A.length;S++)p.push(A[S])}return new fo(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Vx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ps:l.length>1?h=new qt:l.length===1?h=l[0]:h=new ct,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ln(h,r),r.extensions&&gi(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qt;n.name&&(r.name=i.createUniqueName(n.name)),Ln(r,n),n.extensions&&gi(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Nt||d instanceof mt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];jn[r.path]===jn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(jn[r.path]){case jn.weights:l=Rn;break;case jn.rotation:l=Cn;break;case jn.position:case jn.scale:l=In;break;default:n.itemSize===1?l=Rn:l=In;break}let h=i.interpolation!==void 0?Ux[i.interpolation]:Xi,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+jn[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Cn?_l:wo;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hx(s,e,t){let n=e.attributes,i=new Dt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=yl(ss[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=yl(ss[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Pt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Pu(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=xl[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return qe.workingColorSpace!==Rt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),Ln(s,e),Hx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Fx(s,e.targets,t):s})}return Vu(Gx);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

;/* Shared by the 3D games. F.kit() glues simple shapes into ONE mesh with painted corners, so a whole body part is one drawing step.
   F.figure(id, make) registers a character: see ../GAMES-3D.md, Figures. Three.js is window.THREE. No DOM, no names. */
(function () {
  var T = window.THREE, F = window.F = {figures: {}, mat: new T.MeshLambertMaterial({vertexColors: true}), flat: new T.MeshLambertMaterial({vertexColors: true, flatShading: true}), glow: new T.MeshBasicMaterial({vertexColors: true})};
  var tmp = new T.Color(), m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), V = function (x, y, z) { return new T.Vector3(x || 0, y || 0, z || 0); };
  F.figure = function (id, make) { F.figures[id] = make; };
  F.shade = function (hex, k) { return new T.Color(hex).multiplyScalar(k).getHex(); };
  F.mix = function (a, b, k) { return new T.Color(a).lerp(new T.Color(b), Math.max(0, Math.min(1, k))).getHex(); };
  F.kit = function () {
    var list = [], K = {};
    // color: 0xRRGGBB or fn(x, y, z, normalY) → 0xRRGGBB, in the shape's own space. sx, sy, sz stretch it.
    K.add = function (geo, color, x, y, z, rx, ry, rz, sx, sy, sz) {
      var g = geo.index ? geo.toNonIndexed() : geo.clone(), p, n, c, i, h, was = -1; Object.keys(g.attributes).forEach(function (k) { if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); });
      p = g.attributes.position; n = g.attributes.normal; c = new Float32Array(p.count * 3);
      for (i = 0; i < p.count; i++) { h = typeof color === 'function' ? color(p.getX(i), p.getY(i), p.getZ(i), n.getY(i)) : color; if (h !== was) { tmp.setHex(h); was = h; } c[i * 3] = tmp.r; c[i * 3 + 1] = tmp.g; c[i * 3 + 2] = tmp.b; }
      g.setAttribute('color', new T.BufferAttribute(c, 3)); sx = sx || 1; g.applyMatrix4(m.compose(V(x, y, z), q.setFromEuler(e.set(rx || 0, ry || 0, rz || 0)), V(sx, sy || sx, sz || sx))); g.normalizeNormals(); list.push(g); return K;
    };
    K.box = function (w, h, d, color, x, y, z, rx, ry, rz) { return K.add(new T.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz); };
    K.ball = function (r, color, x, y, z, sx, sy, sz, seg) { return K.add(new T.SphereGeometry(r, seg || 14, Math.max(6, Math.round((seg || 14) * 0.7))), color, x, y, z, 0, 0, 0, sx, sy, sz); };
    K.cyl = function (r1, r2, h, sides, color, x, y, z, rx, ry, rz) { return K.add(new T.CylinderGeometry(r1, r2, h, sides), color, x, y, z, rx, ry, rz); };   // r1 top, r2 bottom
    K.cone = function (r, h, sides, color, x, y, z, rx, ry, rz) { return K.add(new T.ConeGeometry(r, h, sides), color, x, y, z, rx, ry, rz); };
    // a bent limb through points [[x, y, z], ...]; r one number, or [start, end] to taper
    K.limb = function (pts, r, color, seg, sides) {
      var cur = new T.CatmullRomCurve3(pts.map(function (p) { return V(p[0], p[1], p[2]); })), a = r.length ? r[0] : r, b = r.length ? r[1] : r, g, p, i, j, c, k; seg = seg || 8; sides = sides || 8;
      g = new T.TubeGeometry(cur, seg, 1, sides, false); p = g.attributes.position;
      for (i = 0; i <= seg; i++) { c = cur.getPointAt(i / seg); k = a + (b - a) * i / seg; for (j = 0; j <= sides; j++) { var n = i * (sides + 1) + j; p.setXYZ(n, c.x + (p.getX(n) - c.x) * k, c.y + (p.getY(n) - c.y) * k, c.z + (p.getZ(n) - c.z) * k); } }
      return K.add(g, color);
    };
    // a flat shape [[x, y], ...] pulled out d deep along z, middle at z
    K.plate = function (pts, d, color, x, y, z, rx, ry, rz) { var s = new T.Shape(), g; pts.forEach(function (p, i) { if (i) s.lineTo(p[0], p[1]); else s.moveTo(p[0], p[1]); }); g = new T.ExtrudeGeometry(s, {depth: d, bevelEnabled: false}); g.translate(0, 0, -d / 2); return K.add(g, color, x, y, z, rx, ry, rz); };
    K.geo = function () { var g = T.mergeGeometries(list); list = []; return g; };
    K.mesh = function (mat) { return new T.Mesh(K.geo(), mat || F.mat); };
    return K;
  };
  // A part that turns around its own joint: F.joint(parent, x, y, z) → group; put meshes in it with their joint end at 0, 0, 0
  F.joint = function (parent, x, y, z) { var g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; };
})();

;/* A 3D picture inside an ordinary page: F.stage(canvas, {fov, build(scene, cam, S), frame(t, dt), fit(w, h, cam), off()}) → S, or null when this device can't.
   30 pictures a second at most; none while hidden or scrolled away; fewer dots, then fewer pictures, on a slow tablet, so buttons stay quick.
   When 3D is lost, off() runs and the page shows its flat picture again. Needs three.js and kit.js. No names, no requests. */
(function () {
  var T = window.THREE, F = window.F;
  F.stage = function (cv, o) {
    var rn, scene = new T.Scene(), cam = new T.PerspectiveCamera(o.fov || 35, 1, 0.1, 400), S = {scene: scene, cam: cam, dead: false, W: 0, H: 0}, seen = true, last = 0, t = 0, q = 0, sum = 0, n = 0, gap = 30, asked = false, STEP = [1, 0.75, 0.55];
    try { rn = new T.WebGLRenderer({canvas: cv, antialias: true, powerPreference: 'low-power'}); } catch (e) { return null; }
    S.rn = rn; rn.debug.checkShaderErrors = false;
    function size() {
      var w = o.width ? o.width() : cv.clientWidth, h = o.height ? o.height() : cv.clientHeight, pr = Math.min(window.devicePixelRatio || 1, 1.5) * (o.zoom ? o.zoom() : 1); if (!w || !h) return false;
      pr = Math.min(pr, Math.sqrt(1300000 / (w * h))) * STEP[q]; if (w === S.W && h === S.H && Math.abs(pr - S.pr) < 0.01) return true;
      S.W = w; S.H = h; S.pr = pr; rn.setPixelRatio(pr); rn.setSize(w, h, false); cam.aspect = w / h; if (o.fit) o.fit(w, h, cam); cam.updateProjectionMatrix(); return true;
    }
    function draw(now) {
      asked = false; if (S.dead) return; if (document.hidden || !seen) { last = 0; return; }
      ask(); if (last && now - last < gap) return; var d = last ? now - last : 33; last = now; if (!size()) return;
      if (d < 1500) { sum += d; if (++n >= 30) { d = sum / n; sum = n = 0; if (d > 60 && q < 2) q++; else if (d > 110 && gap < 200) gap = 240; d = 33; } }      // a tablet that can't keep up gets a calmer picture
      d = Math.min(d, 100) / 1000; t += d; try { o.frame(t, d); rn.render(scene, cam); } catch (e) { S.stop(); if (window.console) console.error(e); return; } S.drawn = (S.drawn || 0) + 1;
    }
    function ask() { if (!asked && !S.dead) { asked = true; requestAnimationFrame(draw); } }
    S.stop = function () { if (S.dead) return; S.dead = true; if (o.off) o.off(); };
    S.wake = ask; S.info = function () { return {calls: rn.info.render.calls, triangles: rn.info.render.triangles, geometries: rn.info.memory.geometries, step: q, gap: gap, drawn: S.drawn || 0}; };
    // where a point of the scene is on the canvas, in the canvas's own px
    var v = new T.Vector3(); S.at = function (x, y, z) { v.set(x, y, z).project(cam); return {x: (v.x + 1) / 2 * S.W, y: (1 - v.y) / 2 * S.H}; };
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); S.stop(); });
    document.addEventListener('visibilitychange', ask); window.addEventListener('resize', ask);
    if (window.IntersectionObserver) new IntersectionObserver(function (l) { seen = l[l.length - 1].isIntersecting; if (seen) ask(); }).observe(cv);
    o.build(scene, cam, S); ask(); return S;
  };
  // sky, ground and sun light for painted corners
  F.light = function (scene, sky, ground, k, x, y, z, sun) { var h = new T.HemisphereLight(sky, ground, k), d = new T.DirectionalLight(0xffffff, sun === undefined ? 1.6 : sun); d.position.set(x, y, z); scene.add(h, d); };
  // the same numbers every time
  F.dice = function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
})();

;/* Future Leaders in 3D: the pictures. The game draws everything by asking LRPG_ART for a drawing (person, walker, place, building, deco, thing).
   Here each of those is answered with a photo of a 3D model: the drawing shows first, the photo is taken in a quiet moment and put in its place, in the same
   box, so no screen, button or save changes. A room is also filmed live behind the people. Anything without a model, or no 3D at all, keeps its drawing.
   How to add models: ../WORLD3D.md. */
(function () {
  var T = window.THREE, F = window.F, A = window.LRPG_ART; if (!T || !F || !A) return;
  var P = window.P3 = {persons: null, walkers: null, hat: {}, extra: {}, places: {}, buildings: {}, decos: {}, things: {}, ground: null, on: false, shots: 0};
  // box: what the photo covers, in the drawing's own units [x, y, w, h] (hats need room above). view: the drawing's box. px: photo dots per unit. up: how far the camera looks down, degrees.
  var KIND = {
    person: {box: [-20, -48, 280, 360], floor: 312, px: 1.7, up: 3},
    walker: {box: [-20, -44, 160, 244], floor: 194, px: 1.8, up: 9},
    building: {box: [-6, -14, 132, 124], floor: 98, px: 3.2, up: 20},
    deco: {px: 1.6, up: 20},
    thing: {box: [0, 0, 48, 48], floor: 48, px: 4, up: 14},
    place: {px: 1}
  };
  var rn, cv, cache = {}, keys = {}, count = 0, queue = [], busy = false, timer = 0, due = 0, dead = false, KEEP = 140, turn = 0;

  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function placeId(id) { var U = window.LRPG_UI, sc; if (id !== 'festival' || !U) return id; sc = U.st && U.st.scene; id += U.festStage(); return sc && sc.id === 'event-community' && P.places[id + 'w'] ? id + 'w' : id; } // w: it rains on Community Day, as in the drawing
  function lookOf(l) { var o = {}; ['skin', 'hair', 'hairColor', 'top', 'topColor', 'extra', 'hat', 'age', 'mirror'].forEach(function (k) { if (l && l[k] != null && l[k] !== 'none') o[k] = l[k]; }); return o; }
  function model(kind, a) { // → {make: fn → Object3D, key} or null when nobody has built it
    var id = a[0];
    if (kind === 'person') return P.persons && {key: JSON.stringify([lookOf(a[0]), a[1] || 'calm']), make: function () { return P.persons(lookOf(a[0]), a[1] || 'calm'); }};
    if (kind === 'walker') return P.walkers && {key: JSON.stringify([lookOf(a[0]), +a[1] || 0, !!a[2], a[3] || 'happy']), make: function () { return P.walkers(lookOf(a[0]), +a[1] || 0, !!a[2], a[3] || 'happy'); }};
    if (kind === 'place') { id = placeId(id); return own(P.places, id) ? {key: id, id: id} : null; }
    var l = P[kind + 's']; return own(l, id) ? {key: id + (kind === 'thing' ? ':' + (a[1] || '') : ''), make: function () { return l[id].apply(null, a.slice(1)); }} : null;
  }

  // ---- photos ----
  function camera(box, floor, up) { // a long lens, so the picture lines up with the drawing: at depth 0 one unit is one unit, y = 0 is the drawing's floor
    var w = box[2], h = box[3], fov = 11, far = h / 2 / Math.tan(fov * Math.PI / 360), cam = new T.PerspectiveCamera(fov, w / h, far / 8, far * 4), cx = box[0] + w / 2, cy = floor - (box[1] + h / 2), r = up * Math.PI / 180;
    cam.position.set(0, cy + Math.sin(r) * far, Math.cos(r) * far); cam.lookAt(0, cy, 0); cam.userData.cx = cx; return cam;
  }
  function fresh(scene) { F.light(scene, 0xffffff, 0x8a7fa8, 1.75, -0.5, 0.9, 1.1, 1.9); }
  function drop(o) { o.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material && m.material !== F.mat && m.material !== F.flat && m.material !== F.glow && !m.material.keep) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); }
  function begin() {
    if (rn) return true; cv = document.createElement('canvas');
    try { rn = new T.WebGLRenderer({canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power'}); } catch (e) { return false; }
    rn.debug.checkShaderErrors = false; cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); dead = true; queue = []; }); return true;
  }
  P.room = function (id, scene, cam) { // builds a place; returns {fov, at, look, update}
    var o = P.places[id](scene, cam) || {}; o.fov = o.fov || 40; o.at = o.at || [0, 1.6, 7]; o.look = o.look || [0, 1.3, 0]; if (!o.lit) F.light(scene, 0xffffff, 0x9a8fb0, 1.7, -3, 6, 5, 1.7); return o;
  };
  P.shoot = function (kind, m, w, h) { // draws one photo on cv
    var k = KIND[kind], scene = new T.Scene(), cam, g, box = k.box, d, o;
    if (kind === 'place') { box = [0, 0, 1200, 900]; cam = new T.PerspectiveCamera(40, 4 / 3, 0.05, 300); o = P.room(m.id, scene, cam); cam.fov = o.fov; cam.position.fromArray(o.at); cam.lookAt(o.look[0], o.look[1], o.look[2]); cam.updateProjectionMatrix(); if (o.update) o.update(0, 0); }
    else {
      if (kind === 'deco') { d = A.DECO[m.key]; box = [0, 0, d[0], d[1]]; } fresh(scene); g = m.make(); if (g.isObject3D !== true) g = g.group; scene.add(g);
      cam = camera(box, kind === 'deco' ? d[1] : k.floor, k.up); g.position.x += {person: 120, walker: 60, building: 60, thing: 24}[kind] !== undefined ? {person: 120, walker: 60, building: 60, thing: 24}[kind] - cam.userData.cx : 0;
    }
    w = w || Math.round(box[2] * k.px); h = h || Math.round(w * box[3] / box[2]); rn.setPixelRatio(1); rn.setSize(w, h, false); rn.setClearColor(0, 0); rn.render(scene, cam); drop(scene); P.last = {calls: rn.info.render.calls, triangles: rn.info.render.triangles}; return box;
  };
  // For a picture of your own (the city's ground): scene and camera in, address of the photo out, through done(url). Call it once and keep the address.
  P.print = function (scene, cam, w, h, type, done) { if (dead || !begin()) return done(null); if (busy) return setTimeout(function () { P.print(scene, cam, w, h, type, done); }, 60); rn.setPixelRatio(1); rn.setSize(w, h, false); rn.setClearColor(0, 0); rn.render(scene, cam); P.last = {calls: rn.info.render.calls, triangles: rn.info.render.triangles}; busy = true; cv.toBlob(function (b) { busy = false; later(20); done(b ? URL.createObjectURL(b) : null); }, type || 'image/webp', 0.9); };
  function fill(svg, hit) { svg.innerHTML = '<image href="' + hit.url + '" x="' + hit.box[0] + '" y="' + hit.box[1] + '" width="' + hit.box[2] + '" height="' + hit.box[3] + '"/>'; }
  function show(k) { var l = document.querySelectorAll('svg[data-p3="' + k + '"]'), i; for (i = 0; i < l.length; i++) fill(l[i], cache[k]); }
  function next() {
    timer = 0; if (busy || dead || !queue.length) return; if (document.hidden) return later(800); var i, j, q, box;
    j = -1; for (i = 0; i < queue.length; i++) { if (filmed(queue[i])) continue; if (document.querySelector('svg[data-p3="' + queue[i].n + '"]')) { j = i; break; } if (j < 0) j = i; } // what's on the screen goes first
    if (j < 0) return; q = queue.splice(j, 1)[0];
    if (!begin()) { dead = true; queue = []; return; }
    try { box = P.shoot(q.kind, q.m); } catch (e) { cache[q.n] = {bad: true}; if (window.console) console.warn('3D ' + q.kind, q.m.key, e.message); return later(20); }
    busy = true; cv.toBlob(function (b) { busy = false; if (b) { cache[q.n] = {url: URL.createObjectURL(b), box: box, kind: q.kind, used: ++turn}; P.shots++; show(q.n); trim(); } later(20); }, q.kind === 'place' ? 'image/jpeg' : 'image/webp', 0.9);
  }
  function trim() { // a small tablet has little memory: of the people, only the last KEEP photos stay; one that's gone is taken again when it's asked for
    var l = Object.keys(cache).filter(function (n) { return cache[n] && cache[n].url && /person|walker/.test(cache[n].kind); }); if (l.length <= KEEP) return;
    l.sort(function (a, b) { return cache[a].used - cache[b].used; }).slice(0, l.length - KEEP).forEach(function (n) { if (document.querySelector('svg[data-p3="' + n + '"]')) return; URL.revokeObjectURL(cache[n].url); delete cache[n]; });
  }
  P.kept = function () { return Object.keys(cache).length; };
  function filmed(q) { if (q.kind !== 'place' || !room || !host || now !== q.m.key || document.querySelector('#over .sheet, #over .in-go')) return false; // a card is open: a good moment to take the room's photo, for the game that may come next
     var l = document.querySelectorAll('svg[data-p3="' + q.n + '"]'); return l.length === 1 && l[0].parentNode === host; } // the film is already showing this room: no need to build it twice
  function later(ms) { var at = Date.now() + ms; if (timer) { if (at >= due) return; clearTimeout(timer); } due = at; timer = setTimeout(next, ms); }
  function ask(kind, m) { var k = kind + ':' + m.key, n = own(keys, k) ? keys[k] : (keys[k] = ++count); if (!own(cache, n)) { cache[n] = null; queue.push({kind: kind, m: m, n: n}); later(20); } return n; }

  // ---- the game's own drawing functions, answered with photos ----
  var deep = 0; // one drawing may cut pieces out of another (the walker takes the big picture's head): inside a drawing, everything stays drawn
  function wrap(kind) {
    var flat = A[kind]; if (!flat) return;
    A[kind] = function () {
      var s, a = [].slice.call(arguments), m, n, hit; if (deep) return flat.apply(A, a); deep++; try { s = flat.apply(A, a); } finally { deep--; } if (dead || !P.on || typeof s !== 'string' || s.slice(0, 4) !== '<svg') return s;
      try { m = model(kind, a); } catch (e) { m = null; } if (!m) return s; n = ask(kind, m); hit = cache[n]; if (hit) hit.used = ++turn; if (hit && hit.bad) return s;
      s = s.replace('<svg', '<svg data-p3="' + n + '"' + (kind === 'place' ? ' data-p3place="' + m.key + '"' : ''));
      return hit ? s.replace(/^(<svg[^>]*>)[\s\S]*<\/svg>$/, '$1<image href="' + hit.url + '" x="' + hit.box[0] + '" y="' + hit.box[1] + '" width="' + hit.box[2] + '" height="' + hit.box[3] + '"/></svg>') : s;
    };
  }
  P.warm = function (kind) { var a = [].slice.call(arguments, 1), m = !dead && model(kind, a); if (m) ask(kind, m); };

  // ---- the room, filmed live behind the people ----
  var S = null, film = document.createElement('canvas'), room = null, now = '', host = null;
  film.setAttribute('aria-hidden', 'true'); film.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;transition:opacity .3s';
  function clear() { var c; while ((c = S.scene.children[0])) { S.scene.remove(c); drop(c); } S.scene.background = S.scene.fog = null; room = null; }
  function live() {
    if (queue.length) later(50); // what changed on the screen may need a photo that was waiting
    var svg = P.on && !dead && document.querySelector('.scene > .bg svg[data-p3place], .in-bg svg[data-p3place], .ph-bg svg[data-p3place]'), id = svg && svg.getAttribute('data-p3place'), box = svg && svg.parentNode;
    if (!svg || (svg.parentNode.className === 'bg' && document.querySelector('.helping')) || (window.LRPG_UI && window.LRPG_UI.calm()) || S === false) { if (film.parentNode) film.parentNode.removeChild(film); host = null; return; }
    if (host === box && film.parentNode === box && now === id) return; host = box; if (film.parentNode !== box) { film.style.opacity = 0; box.appendChild(film); }
    if (S && S.dead) { S = false; return live(); }
    if (!S) S = F.stage(film, {fov: 40, build: function () {}, fit: function (w, h, cam) { var f = room ? room.fov : 40, a = w / h; cam.fov = a <= 4 / 3 ? f : 2 * Math.atan(Math.tan(f * Math.PI / 360) * 4 / 3 / a) * 180 / Math.PI; }, frame: frame, off: function () { S = S || {}; S.dead = true; if (film.parentNode) film.parentNode.removeChild(film); }}) || false;
    if (!S) return live(); if (now !== id) { clear(); now = id; try { room = P.room(id, S.scene, S.cam); } catch (e) { P.places[id] = null; delete P.places[id]; now = ''; S.stop(); return; } S.W = 0; } S.wake();
  }
  function frame(t, dt) { // a slow lean from side to side; the picture at rest is the photo's
    if (!room) return; var a = room.at, l = room.look, d = Math.hypot(a[0] - l[0], a[2] - l[2]), k = Math.sin(t * 0.32) * (room.sway === undefined ? 0.045 : room.sway); S.cam.position.set(a[0] + k * d, a[1] + Math.sin(t * 0.23) * 0.012 * d, a[2]); S.cam.lookAt(l[0], l[1], l[2]); if (room.update) room.update(t, dt); if (film.style.opacity !== '1') film.style.opacity = 1;
  }
  P.live = function () { return S ? S.info() : null; };

  P.start = function () {
    if (!begin()) return false; ['person', 'walker', 'building', 'deco', 'thing', 'place'].forEach(wrap); P.on = true; P.canvas = function () { return cv; }; P.model = model;
    var app = document.getElementById('app'), over = document.getElementById('over'), soon = 0, look; if (app && window.MutationObserver) look = new MutationObserver(function () { if (!soon) soon = requestAnimationFrame(function () { soon = 0; live(); }); }), look.observe(app, {childList: true, subtree: true}), over && look.observe(over, {childList: true});
    return true;
  };
})();

;/* Future Leaders in 3D: the city. P3.buildings, P3.decos and P3.ground (the play rug: grass, roads, pond, tracks, houses, trees, as photos laid where the
   drawing is). map.js stays the truth for where things are: the roads come from LRPG_UI.MAP and content/map.json. See ../WORLD3D.md. */
(function () {
  var T = window.THREE, F = window.F, P3 = window.P3, A = window.LRPG_ART; if (!P3) return;
  var PI = Math.PI, B = P3.buildings, D = P3.decos, FLAT = 1 / Math.sin(20 * PI / 180); // FLAT: how far back a thing goes to look as deep as it is wide
  var INK = 0x2b2438, WOOD = 0xc98a4d, DARK = 0x4c4a63, GREEN = 0x5cc456, LAWN = 0x93d97c, STONE = 0xdcd8e4;

  // ---- small helpers ----
  function gr(col, h, lo, hi) { // painted light: lo at the foot of a shape h high, hi at its head
    var l = [], i; lo = lo || 0.8; hi = hi || 1.06; for (i = 0; i <= 10; i++) l.push(F.shade(col, lo + (hi - lo) * i / 10)); return function (x, y) { return l[Math.max(0, Math.min(10, Math.round((y / h + 0.5) * 10)))]; };
  }
  function soft(w, h, d, r) { // a box with round corners
    r = Math.min(r, w / 2.05, h / 2.05, d / 2.05); var s = new T.Shape(), a = w / 2 - r, b = h / 2 - r, e = r, g;
    s.moveTo(-a, -b - e); s.lineTo(a, -b - e); s.quadraticCurveTo(a + e, -b - e, a + e, -b); s.lineTo(a + e, b); s.quadraticCurveTo(a + e, b + e, a, b + e); s.lineTo(-a, b + e); s.quadraticCurveTo(-a - e, b + e, -a - e, b); s.lineTo(-a - e, -b); s.quadraticCurveTo(-a - e, -b - e, -a, -b - e);
    r *= 0.7; g = new T.ExtrudeGeometry(s, {depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelOffset: -r, bevelSegments: 2, curveSegments: 2}); g.translate(0, 0, -d / 2 + r); return g;
  }
  function block(K, w, h, d, col, x, y, z, r, rz, rx) { return K.add(soft(w, h, d, r === undefined ? 2 : r), typeof col === 'function' ? col : gr(col, h), x, y + h / 2, z - d / 2, rx || 0, 0, rz || 0); } // x middle, y foot, z its front
  function bar(K, x1, y1, x2, y2, t, d, col, z) { var l = Math.hypot(x2 - x1, y2 - y1); return K.add(soft(l, t, d, 1.4), col, (x1 + x2) / 2, (y1 + y2) / 2, z - d / 2, 0, 0, Math.atan2(y2 - y1, x2 - x1)); } // a board from one point to another
  function arch(w, h, n) { var l = [[-w / 2, 0], [w / 2, 0]], i, r = w / 2; n = n || 8; for (i = 0; i <= n; i++) l.push([r * Math.cos(PI * i / n), h - r * 0.75 + r * 0.75 * Math.sin(PI * i / n)]); return l; }
  function pane(K, x, y, z, w, h, round) { // a window: white frame, glass that is lighter above
    if (round) { K.plate(arch(w + 4, h + 3), 1.6, 0xffffff, x, y - 2, z + 0.5); K.plate(arch(w, h), 1, gr(round === true ? 0x7cc9f0 : round, h * 2, 0.8, 1.25), x, y, z + 1.6); }
    else { K.box(w + 4, h + 4, 1.8, 0xffffff, x, y + h / 2, z + 0.5); K.box(w, h, 1, function (a, b) { return b > 0 ? 0xc9efff : 0x7cc4ea; }, x, y + h / 2, z + 1.2); K.box(1.4, h, 1, 0xffffff, x, y + h / 2, z + 1.8); }
    K.box(w + 7, 2.2, 3.6, 0xf4efe6, x, y - 2.6, z + 1.4);
  }
  function star(K, x, y, z, r, d, col) { var l = [], i, a; for (i = 0; i < 10; i++) { a = PI / 2 + i * PI / 5; l.push([Math.cos(a) * (i % 2 ? r * 0.5 : r), Math.sin(a) * (i % 2 ? r * 0.5 : r)]); } K.plate(l, d, gr(col || 0xffd23e, r * 2, 0.88, 1.08), x, y, z); }
  function disc(K, r, h, col, x, y, z, sz, n) { return K.add(new T.CylinderGeometry(r, r, h, n || 28), col, x, y, z, 0, 0, 0, 1, 1, sz || 1); }
  function lawn(K, col) { K.add(new T.CylinderGeometry(57, 58.5, 3, 36), function (x, y, z, n) { return n > 0.5 ? (z > 20 ? 0x9fe088 : col || LAWN) : 0x5aa84e; }, 0, -0.5, -25, 0, 0, 0, 1, 1, 0.6); }
  function turn(m, x, z, a) { m.rotation.y = a === undefined ? -0.3 : a; m.position.set(x || 0, 0, z === undefined ? -9 : z); return m; }
  function group() { var g = new T.Group(), i; for (i = 0; i < arguments.length; i++) g.add(arguments[i]); return g; }
  function words(w, h, lines, bg) { // a printed sign: [[text, color, size 0..1, y 0..1], ...]
    var c = document.createElement('canvas'), x, t; c.width = 256; c.height = Math.round(256 * h / w); x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 256, c.height); x.textAlign = 'center'; x.textBaseline = 'middle';
    lines.forEach(function (l) { x.fillStyle = l[1]; x.font = '900 ' + Math.round(l[2] * c.height) + 'px "Arial Black", "Roboto Black", Arial, sans-serif'; x.fillText(l[0], 128, c.height * l[3], 236); });
    t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map: t}));
  }

  // ---- things that show up in many places ----
  var LEAF = [[0, 0.5, 0, 0.27], [-0.2, 0.55, 0.05, 0.21], [0.2, 0.53, 0.06, 0.22], [0, 0.77, 0, 0.235], [0.04, 0.5, 0.17, 0.19]];
  function tree(K, x, y, z, h, col, seg) { // h high, about 0.84 h wide
    K.cyl(0.05 * h, 0.085 * h, 0.4 * h, 7, gr(0x9a6a40, 0.4 * h), x, y + 0.2 * h, z);
    LEAF.forEach(function (l) { var r = l[3] * h, up = l[1] * h; K.ball(r, function (a, b) { var k = (up + b) / h; return F.mix(F.shade(col || GREEN, 0.7), F.mix(col || GREEN, 0xd6f7a0, 0.42), (k - 0.3) / 0.65); }, x + l[0] * h, y + up, z + l[2] * h, 1, 1, 1, seg || 10); });
  }
  function pine(K, x, y, z, h, col) {
    var i, r, q; K.cyl(0.05 * h, 0.06 * h, 0.2 * h, 7, 0x8a5a34, x, y + 0.1 * h, z);
    for (i = 0; i < 4; i++) { r = (0.35 - i * 0.068) * h; q = (0.36 - i * 0.02) * h; K.cone(r, q, 11, gr(col || 0x3aa665, q, 0.68, 1.3), x, y + (0.13 + i * 0.185) * h + q / 2, z, 0, i * 0.5, 0); }
  }
  function cone(K, x, y, z, h) { block(K, h * 0.8, h * 0.14, h * 0.8, 0xf07a18, x, y, z + h * 0.4, h * 0.05); [[0.3, 0.215, 0.3, 0xff8c21], [0.215, 0.135, 0.28, 0xffffff], [0.135, 0.06, 0.3, 0xff8c21]].reduce(function (at, s) { K.cyl(s[1] * h, s[0] * h, s[2] * h, 14, s[3], x, y + at + s[2] * h / 2, z); return at + s[2] * h; }, h * 0.12); }
  function board(K, x, y, z, w, s) { // the yellow and black board that says: being built. s: its scale
    var i, n = 4, p = w / (n * 2 + 0.5), h = 11 * s; block(K, w, h, 3 * s, 0xffd23e, x, y + 12 * s, z, 1.2 * s);
    for (i = 0; i < n; i++) K.plate([[0, 0], [p * 0.95, 0], [p * 1.5, h * 0.96], [p * 0.55, h * 0.96]], 0.8 * s, INK, x - w / 2 + p * (0.25 + i * 2), y + 12.3 * s, z + 0.3 * s);
    [-1, 1].forEach(function (k) { var X = x + k * (w / 2 - 9 * s); K.limb([[X - 4 * s, y, z + 2 * s], [X, y + 13 * s, z - 2 * s]], 1.5 * s, DARK, 1, 6); K.limb([[X + 4 * s, y, z - 6 * s], [X, y + 13 * s, z - 2 * s]], 1.5 * s, DARK, 1, 6); K.ball(3.6 * s, gr(0xff9a2b, 6 * s, 0.9, 1.25), X, y + 26 * s, z - 1.5 * s, 1, 1, 1, 10); });
  }
  function duck(K, x, y, z, s, col, dir) { // sits on y, looks to the right (dir -1: to the left)
    dir = dir || 1; col = col || 0xffffff; K.ball(13 * s, gr(col, 24 * s, 0.8, 1.05), x, y + 7 * s, z, 1.3, 0.72, 0.9, 12); K.cone(6 * s, 13 * s, 8, col, x - dir * 17 * s, y + 12 * s, z, 0, 0, dir * 1.1); K.ball(8.5 * s, gr(col, 17 * s, 0.9, 1.05), x + dir * 11 * s, y + 21 * s, z, 1, 1, 1, 12);
    K.cone(3.6 * s, 10 * s, 8, 0xff8c21, x + dir * 22 * s, y + 20 * s, z, 0, 0, -dir * PI / 2); K.ball(1.7 * s, INK, x + dir * 14 * s, y + 23.5 * s, z + 7.2 * s, 1, 1, 1, 6);
  }
  function flower(K, x, y, z, r, col, stem) { var i, a; if (stem) K.cyl(r * 0.16, r * 0.16, stem, 5, 0x3f9d49, x, y + stem / 2, z); for (i = 0; i < 5; i++) { a = i * 1.2566; K.ball(r * 0.5, col, x + Math.cos(a) * r * 0.58, y + (stem || 0), z + Math.sin(a) * r * 0.58, 1, 0.6, 1, 6); } K.ball(r * 0.36, 0xffd23e, x, y + (stem || 0) + r * 0.2, z, 1, 1, 1, 6); }
  function tuft(K, x, y, z, h) { [-0.45, 0, 0.45].forEach(function (a) { K.cone(h * 0.16, h, 4, 0x4faa4a, x + a * h * 0.5, y + h * 0.42, z, 0, 0, -a); }); }
  function tent(K, x, z, s, a, b, door) { // striped, open in front
    var i, n = 12, c = [a, b]; for (i = 0; i < n; i++) { if (i === 0 && door !== false) continue; K.add(new T.CylinderGeometry(20 * s, 25 * s, 25 * s, 1, 1, true, (i - 0.5) * PI / 6, PI / 6), gr(c[i % 2], 25 * s, 0.82, 1), x, 12.5 * s, z); }
    K.cyl(18 * s, 22 * s, 24 * s, 12, 0x3b2d50, x, 12 * s, z); for (i = 0; i < n; i++) K.add(new T.CylinderGeometry(0.6 * s, 27 * s, 25 * s, 1, 1, true, (i - 0.5) * PI / 6, PI / 6), gr(c[(i + 1) % 2], 25 * s, 0.86, 1.1), x, 37 * s, z);
    for (i = 0; i < 16; i++) K.ball(3.6 * s, c[i % 2], x + 25.6 * s * Math.sin(i * PI / 8), 25 * s, z + 25.6 * s * Math.cos(i * PI / 8), 1, 1, 1, 6);
    K.cyl(0.9 * s, 0.9 * s, 14 * s, 5, 0xffffff, x, 55 * s, z); K.plate([[0, 0], [13 * s, -4.5 * s], [0, -9 * s]], 1, a, x + 0.6 * s, 62 * s, z);
  }
  function strung(K, x1, y1, z1, x2, y2, z2, sag, n, flags) { // lights or flags on a sagging line
    var cols = [0xff5470, 0xffd23e, 0x5fe0c8, 0xff8c21], pts = [], i, t, y; for (i = 0; i <= 8; i++) { t = i / 8; pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - 4 * sag * t * (1 - t), z1 + (z2 - z1) * t]); } K.limb(pts, 0.6, DARK, 10, 4);
    for (i = 1; i <= n; i++) { t = i / (n + 1); y = y1 + (y2 - y1) * t - 4 * sag * t * (1 - t); if (flags) K.plate([[-4, 0], [4, 0], [0, -8]], 0.8, cols[i % 4], x1 + (x2 - x1) * t, y, z1 + (z2 - z1) * t); else K.ball(3, gr(cols[i % 4], 5, 0.95, 1.3), x1 + (x2 - x1) * t, y - 2.6, z1 + (z2 - z1) * t, 1, 1.1, 1, 8); }
  }
  function wheel(K, x, y, z, R) { // the Ferris wheel
    var cols = [0xff5470, 0xffd23e, 0x3380e6, 0xff8c21, 0x5fe0c8, 0xff74b1, 0x8e52d6, 0x41b04b], i, a, X, Y; [-3.4, 3.4].forEach(function (d) { K.add(new T.TorusGeometry(R, 1.5, 6, 32), 0xff74b1, x, y, z + d); });
    for (i = 0; i < 8; i++) { a = PI * i / 4 + 0.2; X = x + R * Math.cos(a); Y = y + R * Math.sin(a); K.limb([[x, y, z], [X, Y, z]], 1, 0xffffff, 1, 5); K.cyl(0.8, 0.8, 9, 5, 0xffffff, X, Y, z, PI / 2); K.add(new T.SphereGeometry(5.6, 10, 5, 0, 2 * PI, PI / 2, PI / 2), gr(cols[i], 8, 0.9, 1.1), X, Y - 2.6, z); K.cyl(5.8, 5.8, 1.5, 10, F.mix(cols[i], 0xffffff, 0.35), X, Y - 2.4, z); K.cone(5.8, 3.4, 10, cols[i], X, Y + 4.6, z); K.cyl(0.6, 0.6, 7, 4, 0xffffff, X, Y, z); }
    [-7, 7].forEach(function (d) { K.limb([[x, y, z + d], [x - R * 0.62, 0, z + d * 1.4]], 1.9, 0x3380e6, 1, 6); K.limb([[x, y, z + d], [x + R * 0.62, 0, z + d * 1.4]], 1.9, 0x3380e6, 1, 6); }); K.cyl(5, 5, 17, 14, 0xffd23e, x, y, z, PI / 2);
  }
  function curtain(K, x, y, z, w, h, side) { // red cloth, pulled to one side. side -1 is the left one
    var i, n = 5, p = w / n; for (i = 0; i < n; i++) { var X = x + side * (w / 2 - p * (i + 0.5)), inn = i / (n - 1), foot = X + side * p * (0.4 + inn * (n - 1.6)); K.limb([[X, y + h, z], [X + side * p * inn * 0.5, y + h * 0.55, z + 0.5], [foot + (side * p * 0.4), y, z]], [p * 0.72, p * 0.58], i % 2 ? 0xd43a30 : 0xf25446, 5, 7); }
  }
  function band(K, x, z, s) { // a little stage
    block(K, 60 * s, 8 * s, 30 * s, WOOD, x, 0, z, 1); block(K, 56 * s, 36 * s, 4 * s, 0x4a3780, x, 8 * s, z - 22 * s, 1); K.plate([[-7 * s, 0], [9 * s, 0], [3 * s, 34 * s], [-1 * s, 34 * s]], 0.6, 0xfff1a8, x, 8 * s, z - 21 * s); curtain(K, x - 19 * s, 8 * s, z - 10 * s, 18 * s, 34 * s, -1); curtain(K, x + 19 * s, 8 * s, z - 10 * s, 18 * s, 34 * s, 1);
    block(K, 66 * s, 11 * s, 26 * s, 0xffd23e, x, 42 * s, z - 3 * s, 2 * s); for (var i = 0; i < 5; i++) K.ball(2.2 * s, 0xffffff, x + (i - 2) * 12 * s, 47.5 * s, z - 2.6 * s, 1, 1, 1, 7); K.cyl(0.8 * s, 0.8 * s, 12 * s, 5, DARK, x, 14 * s, z - 6 * s); K.ball(3.4 * s, 0xc9cdd8, x, 21.5 * s, z - 6 * s, 1, 1, 1, 8);
  }
  function stand(K, x, z, s) { // ice cream
    var i; block(K, 34 * s, 16 * s, 24 * s, 0xffffff, x, 0, z, 1.5 * s); K.box(30 * s, 14 * s, 16 * s, 0x6b4326, x, 22 * s, z - 14 * s); [-15, 15].forEach(function (k) { K.cyl(1.2 * s, 1.2 * s, 18 * s, 6, 0xffffff, x + k * s, 23 * s, z - 2 * s); }); block(K, 38 * s, 4 * s, 27 * s, 0xffd23e, x, 13 * s, z + 1.5 * s, 1 * s);
    for (i = 0; i < 6; i++) K.box(7.2 * s, 2.6 * s, 26 * s, i % 2 ? 0xffffff : 0xff74b1, x + (i - 2.5) * 7.2 * s, 32 * s, z - 10 * s, 0.32); for (i = 0; i < 6; i++) K.ball(3.6 * s, i % 2 ? 0xffffff : 0xff74b1, x + (i - 2.5) * 7.2 * s, 27.7 * s, z + 2.4 * s, 1, 0.9, 0.5, 8);
    K.cone(6 * s, 15 * s, 10, 0xe0a75c, x, 41 * s, z - 11 * s, PI); K.ball(7.6 * s, gr(0xffffff, 14 * s, 0.88, 1), x, 51 * s, z - 11 * s, 1, 1, 1, 12); K.ball(6 * s, gr(0xffb3d4, 11 * s, 0.9, 1.08), x, 58.5 * s, z - 11 * s, 1, 1, 1, 12); K.ball(2.6 * s, 0xff3d55, x, 65 * s, z - 11 * s, 1, 1, 1, 8);
  }
  function house(i) { // the little houses between the places, about 48 wide and 58 high
    var K = F.kit(), wall = [0xfff3d6, 0xffd0c2, 0xcfe8ff, 0xe6d8ff][i % 4], roof = [0xe8685d, 0x5b97e8, 0xa277d9, 0xf5a052][(i * 3 + 1) % 4];
    block(K, 46, 32, 34, gr(wall, 32, 0.86, 1.02), 0, 0, 0, 1.6); K.plate([[-22.5, 0], [22.5, 0], [0, 19]], 32, wall, 0, 31, -17); K.box(8, 14, 8, 0xd98a5b, 11, 50, -22); [-1, 1].forEach(function (k) { bar(K, k * 28, 27, k * -1, 54, 5, 41, gr(roof, 5, 0.9, 1.08), 3.5); });
    K.plate(arch(11, 18), 2, 0x9a6a44, -8, 0, 0.6); K.ball(1.1, 0xffd23e, -5, 9, 2.4, 1, 1, 1, 6); K.box(12, 11, 2, 0xffffff, 10, 16, 0.3); K.box(8.5, 7.5, 2, 0x9adcf7, 10, 16, 1); K.box(14, 3, 6, 0xd9d4de, -8, 1, 3); return K.geo();
  }
  function shop(i) {
    var K = F.kit(), k = [0x4cc3ba, 0xff86b8, 0xffd866][i % 3], j; block(K, 56, 42, 34, gr(0xfffaf2, 42, 0.86, 1), 0, 0, 0, 1.6); block(K, 60, 5, 38, k, 0, 42, 2, 1.5); for (j = 0; j < 6; j++) { K.box(9.8, 2.4, 15, j % 2 ? 0xffffff : k, (j - 2.5) * 9.8, 31.5, 6, 0.5); K.ball(4.9, j % 2 ? 0xffffff : k, (j - 2.5) * 9.8, 27.6, 12.6, 1, 0.8, 0.3, 8); }
    K.box(24, 15, 2, 0xffffff, -11, 15, 0.3); K.box(21, 12, 2, 0x9adcf7, -11, 15, 1); K.box(13, 24, 2, 0x9a6a44, 14, 12, 0.5); K.box(8, 9, 2, 0xc9efff, 14, 17, 1.2); K.ball(1.1, 0xffd23e, 18.5, 10, 2.4, 1, 1, 1, 6); return K.geo();
  }
  function car(i) { // 44 long, 22 wide, looks to the right
    var K = F.kit(), col = [0xf5788c, 0xf7d25e, 0x7fdccb][i % 3]; [-12, 12].forEach(function (x) { [-9, 9].forEach(function (z) { K.cyl(4.4, 4.4, 4, 12, DARK, x, 4.4, z, PI / 2); K.cyl(2, 2, 4.4, 8, 0xe8e6ee, x, 4.4, z, PI / 2); }); });
    K.add(soft(43, 9, 21, 4), gr(col, 9, 0.8, 1.05), 0, 8, 0); K.add(soft(24, 9, 17, 3.4), 0xa9dcf2, -2, 15, 0); K.add(soft(20, 3, 16, 1.4), F.mix(col, 0xffffff, 0.15), -2, 20, 0); [-6, 6].forEach(function (z) { K.ball(2, 0xfff6c8, 21, 8.6, z, 0.6, 1, 1, 7); K.ball(1.8, 0xd8352a, -21, 8.6, z, 0.6, 1, 1, 7); }); return K.geo();
  }

  // ---- the places. Front on z = 0; big blocks stand a little turned, so one side shows ----
  B.church = function () {
    var K = F.kit(), i, w = 0xfff7e6, r = 0xc9574b; block(K, 68, 46, 40, gr(w, 46, 0.93, 1.12), -10, 0, 0, 1.5); K.plate([[-33, 0], [33, 0], [0, 25]], 38, gr(w, 50, 1.1, 1.1), -10, 45, -20); [-1, 1].forEach(function (k) { bar(K, -10 + k * 40, 41, -10 - k * 1.5, 74, 5, 46, gr(r, 5, 0.88, 1.1), 3); });
    block(K, 27, 64, 27, gr(w, 64, 0.93, 1.12), 36, 0, 5, 1.5); K.box(31, 3, 31, 0xf0e4c8, 36, 64, -8.5); K.cone(24, 26, 4, gr(r, 26, 0.86, 1.15), 36, 78, -8.5, 0, PI / 4); K.box(2.6, 15, 2.6, 0xf0b73c, 36, 97, -8.5); K.box(9.5, 2.6, 2.6, 0xf0b73c, 36, 98.5, -8.5);
    K.plate(arch(25, 31), 2, 0xf0e4c8, -10, 0, 0.6); K.plate(arch(19, 28), 2, gr(0x9a6440, 50, 0.85, 1.15), -10, 0, 1.6); K.box(1, 25, 2.4, 0x6e4426, -10, 13, 1.8); K.ball(1.5, 0xffd23e, -6.5, 12, 3, 1, 1, 1, 6); K.ball(1.5, 0xffd23e, -13.5, 12, 3, 1, 1, 1, 6);
    pane(K, -33, 15, 0, 9, 17, true); pane(K, 13, 15, 0, 9, 17, true); pane(K, 36, 30, 5, 11, 21, 0xffd04a); K.cyl(8, 8, 2.4, 20, 0xffffff, -10, 54, 0, PI / 2); K.cyl(5.8, 5.8, 3, 20, gr(0x9d6be0, 8, 0.9, 1.2), -10, 54, 0.6, PI / 2); K.box(1, 12, 3.4, 0xffffff, -10, 54, 0.8); K.box(12, 1, 3.4, 0xffffff, -10, 54, 0.8);
    block(K, 32, 3, 10, STONE, -10, 0, 9, 1); i = turn(K.mesh(), -3, -11); i.scale.setScalar(0.95); return group(i);
  };
  B.park = function () {
    var K = F.kit(); lawn(K); tree(K, -38, 1, -34, 82, 0x57c052); tree(K, 43, 1, -44, 74, 0x4db856); K.add(new T.CylinderGeometry(20, 20, 1, 24), 0xf3dfae, 33, 1, -15, 0, 0, 0, 1, 1, 0.8); K.add(new T.CylinderGeometry(17, 17, 1.4, 24), function (x, y, z) { return z > 4 ? 0x9fe4fb : 0x6fd0f5; }, 33, 1.2, -15, 0, 0, 0, 1, 1, 0.78);
    disc(K, 21, 0.8, 0xf0dcae, -3, 1.1, -13, 0.55); [-23, 17].forEach(function (x) { K.limb([[x - 8, 1, -3], [x, 53, -13], [x - 8, 1, -25]].slice(0, 2), 2.3, 0xff8c21, 1, 7); K.limb([[x + 8, 1, -3], [x, 53, -13]], 2.3, 0xff8c21, 1, 7); K.limb([[x, 1, -27], [x, 53, -13]], 2.1, 0xe87a14, 1, 7); }); K.limb([[-27, 53, -13], [21, 53, -13]], 2.7, 0xffa040, 1, 8);
    [[-13, 0], [7, 3]].forEach(function (s) { [-5.5, 5.5].forEach(function (k) { K.limb([[s[0] + k, 52, -13], [s[0] + k, 15, -13 + s[1]]], 0.7, 0x5c5870, 1, 4); }); block(K, 15, 3.4, 8, s[1] ? 0xf2545f : 0x3380e6, s[0], 12.5, -9 + s[1], 1.2); });
    [[-48, 4, 0xffffff], [-41, 1, 0xff74b1], [50, -8, 0xffffff]].forEach(function (f) { flower(K, f[0], 1, f[1] - 8, 3, f[2], 4); }); tuft(K, 12, 1, 3, 6); return K.mesh();
  };
  B.school = function () {
    var K = F.kit(), w = 0xff9a72; block(K, 110, 42, 32, gr(w, 42, 0.82, 1.02), 0, 0, -3, 1.5); block(K, 114, 7, 36, 0xea5247, 0, 41, -1, 1.5); block(K, 48, 62, 32, gr(w, 62, 0.82, 1.03), 0, 0, 3, 1.5); K.plate([[-23, 0], [23, 0], [0, 18]], 31, w, 0, 61, -12.5); [-1, 1].forEach(function (k) { bar(K, k * 29, 57, -k, 82, 4.6, 38, gr(0xea5247, 5, 0.88, 1.1), 6); });
    K.cyl(10.5, 10.5, 2.4, 24, 0xc9463c, 0, 57, 3.4, PI / 2); K.cyl(8.8, 8.8, 3, 24, 0xffffff, 0, 57, 3.8, PI / 2); K.box(1.5, 6.4, 1, INK, 0, 59.6, 5.6); K.box(1.5, 5, 1, INK, 1.8, 55.8, 5.6, 0, 0, 0.9);
    K.box(26, 30, 2, 0xfff1dc, 0, 15, 3.4); [-5.4, 5.4].forEach(function (x) { K.box(10, 27, 2, gr(0x9a6440, 27, 0.85, 1.1), x, 13.5, 4.2); K.box(6, 9, 2, 0xc9efff, x, 19, 4.6); K.ball(1.2, 0xffd23e, x * 0.35, 12, 5.8, 1, 1, 1, 6); }); block(K, 34, 3, 9, STONE, 0, 0, 12, 1);
    [-44, -31, 31, 44].forEach(function (x) { pane(K, x, 15, -3, 8, 14); }); K.cyl(1.1, 1.1, 22, 6, 0xf4f0e8, 0, 91, -12); K.plate([[0, 0], [16, -4.5], [0, -9]], 1.2, 0xffd23e, 1, 101, -12); return turn(K.mesh(), -3, -10);
  };
  B.center = function () {
    var K = F.kit(), l = [], i, w = 0xffe0a8; block(K, 104, 46, 36, gr(w, 46, 0.92, 1.1), 0, 0, 0, 1.5); block(K, 106, 4, 38, 0xff9a3c, 0, 8, 1, 1); for (i = 0; i <= 16; i++) l.push([57 * Math.cos(PI * i / 16), 28 * Math.sin(PI * i / 16)]); K.plate(l, 42, function (x, y) { return F.mix(0x1a9d95, 0x4fd6c9, y / 28); }, 0, 44, -18); K.plate(l.map(function (p) { return [p[0] * 0.9, p[1] * 0.86 + 0.5]; }), 1.6, gr(0x37c4ba, 60, 0.9, 1.15), 0, 44, 3.4);
    K.ball(9.6, gr(0xff8c21, 19, 0.85, 1.12), 0, 58, 3, 1, 1, 0.45, 18); K.box(1.4, 19, 1.4, DARK, 0, 58, 7); K.box(19, 1.4, 1.4, DARK, 0, 58, 7); K.add(new T.TorusGeometry(9.6, 1.3, 6, 24), 0xffffff, 0, 58, 4); block(K, 40, 4, 12, 0xffffff, 0, 35, 9, 1.4);
    [-1, 1].forEach(function (k) { K.box(14, 32, 2, gr(0x3f8cf0, 32, 0.85, 1.08), k * 7.6, 16, 1); K.box(8, 13, 2, 0xc9efff, k * 7.6, 21, 1.6); K.box(1.4, 7, 2, 0xffd23e, k * 2.6, 13, 2.6); pane(K, k * 36, 18, 0, 20, 14); }); block(K, 38, 2.6, 9, STONE, 0, 0, 9, 1); return turn(K.mesh(), -3, -10);
  };
  B.stage = function () {
    var K = F.kit(), v = 0x7446d1, i; block(K, 96, 62, 5, 0x4a2f96, 0, 0, -30, 1); block(K, 13, 62, 34, gr(v, 62, 0.8, 1.05), -43, 0, 0, 2); block(K, 13, 62, 34, gr(v, 62, 0.8, 1.05), 43, 0, 0, 2); block(K, 98, 12, 34, v, 0, 51, 0, 1.5); K.box(74, 52, 1, 0x35236e, 0, 28, -28); K.plate([[-20, 0], [20, 0], [5, 50], [-3, 50]], 0.8, function (x, y) { return y > 20 ? 0xfff6c4 : 0xffe680; }, 1, 6, -26.6);
    curtain(K, -24, 7, -9, 27, 48, -1); curtain(K, 24, 7, -9, 27, 48, 1); block(K, 90, 7, 22, gr(WOOD, 7, 0.85, 1.05), 0, 0, 9, 1.2); K.box(88, 0.8, 1, 0x9a6438, 0, 4, 9.2);
    block(K, 110, 16, 36, gr(0xffd23e, 16, 0.88, 1.05), 0, 60, 4, 3.4); for (i = 0; i < 7; i++) K.ball(3.2, 0xfffdf0, -45 + i * 15, 68, 4.4, 1, 1, 0.8, 10); star(K, 0, 86, -10, 11.5, 5, 0xffd23e); K.cyl(1.4, 1.4, 8, 6, 0xc99a1c, 0, 77, -10); return turn(K.mesh(), -3, -10);
  };
  B.trampoline = function () {
    var K = F.kit(), p = 0xff7ab1, i; block(K, 100, 50, 4, 0xf7c6da, 0, 0, -32, 1); block(K, 18, 50, 36, gr(p, 50, 0.82, 1.04), -43, 0, 0, 2); block(K, 18, 50, 36, gr(p, 50, 0.82, 1.04), 43, 0, 0, 2); block(K, 104, 14, 36, p, 0, 38, 0, 2); K.box(68, 40, 1, function (x, y) { return y > 0 ? 0xfff4ba : 0xffe487; }, 0, 20, -29); K.box(70, 1.6, 34, 0xf2d79a, 0, 0.6, -15);
    K.add(new T.CylinderGeometry(39 * Math.SQRT2, 55 * Math.SQRT2, 17, 4, 1).rotateY(PI / 4), gr(0x9a63dd, 17, 0.88, 1.12), 0, 60, -18, 0, 0, 0, 1, 1, 0.38);
    K.cyl(26, 26, 2.4, 28, function (x, y, z, n) { return n > 0.5 ? 0x4a4870 : 0x3380e6; }, 0, 16, -14, 0.12); K.add(new T.TorusGeometry(26, 2.4, 7, 30), 0x3f8cf0, 0, 16.4, -14, PI / 2 + 0.12); [[-19, 2], [19, 2], [-14, -30], [14, -30]].forEach(function (q) { K.cyl(1.7, 1.7, 15, 6, DARK, q[0], 7.5, q[1]); });
    K.plate([[0, 17], [13, 4], [5.6, 4], [5.6, -9], [-5.6, -9], [-5.6, 4], [-13, 4]], 4, gr(0x5fe0c8, 26, 0.85, 1.08), 0, 34, 0); star(K, 0, 82, -14, 11, 5, 0xffd23e); K.cyl(1.4, 1.4, 8, 6, 0xc99a1c, 0, 73, -14);
    [-26, 26].forEach(function (x) { var l = []; for (i = 0; i <= 16; i++) l.push([x + 4.6 * Math.cos(i * PI / 2), 68 + i * 1.15, -16 + 4.6 * Math.sin(i * PI / 2)]); K.limb(l, 1.2, 0x8d8aa3, 40, 5); K.ball(4, 0xff5470, x, 89, -16, 1, 1, 1, 8); }); return turn(K.mesh(), -3, -10);
  };
  B.home = function () {
    var K = F.kit(), Q = F.kit(), w = 0xfff1c4, b = 0x4a8fec, m; lawn(Q); block(K, 74, 42, 38, gr(w, 42, 0.93, 1.1), 0, 0, 0, 1.6); K.plate([[-36, 0], [36, 0], [0, 29]], 36, gr(w, 50, 1.1, 1.1), 0, 41, -19); [-1, 1].forEach(function (k) { bar(K, k * 49, 33, -k * 1.5, 74, 6, 48, gr(b, 6, 0.85, 1.1), 4.5); [0.25, 0.55, 0.8].forEach(function (t, i) { K.box(9, 1, 8, 0x9cc6fa, k * (49 - 50 * t), 36.4 + 41 * t, -6 - i * 12, 0, 0, -k * 0.69); }); });
    block(K, 13, 28, 13, gr(0xd98a5b, 28), -25, 50, -16, 1); block(K, 17, 5, 17, 0xc27145, -25, 76, -14, 1); K.ball(4, 0xffffff, -23, 87, -21, 1, 1, 1, 9); K.ball(5.4, 0xffffff, -16, 95, -21, 1, 1, 1, 9);
    K.cyl(8.2, 8.2, 2, 20, 0xffffff, 0, 53, 0.4, PI / 2); K.cyl(6.4, 6.4, 3, 20, 0xffd23e, 0, 53, 0.6, PI / 2); K.box(1.2, 13, 3.6, 0xffffff, 0, 53, 0.8); K.box(13, 1.2, 3.6, 0xffffff, 0, 53, 0.8);
    K.box(28, 23, 2, 0xffffff, -19, 27, 0.4); K.box(24, 19, 2, gr(0xffd860, 30, 0.9, 1.1), -19, 27, 1); [-1, 1].forEach(function (k) { K.plate([[k * 12, 9.5], [k * 1.5, 9.5], [k * 6, 2], [k * 8.5, -5], [k * 12, -6]], 1.2, 0xff8cc0, -19, 27, 2.6); }); K.box(1.2, 19, 2.6, 0xffffff, -19, 27, 1.4); block(K, 30, 6, 7, 0xb8743c, -19, 9.5, 7, 1); [[-29, 0xff5470], [-19, 0xffffff], [-9, 0xff5470]].forEach(function (f) { K.ball(3.6, f[1], f[0], 17.6, 4, 1, 1, 1, 8); K.ball(2.6, 0x55b850, f[0] + 5, 16, 3.6, 1, 1, 1, 7); });
    K.plate(arch(25, 36), 2, 0xffffff, 15, 0, 0.4); K.plate(arch(20, 33), 2, gr(0xef5145, 66, 0.82, 1.15), 15, 0, 1.4); K.cyl(4, 4, 2.4, 14, 0xfff1a8, 15, 24, 1.8, PI / 2); K.ball(1.6, 0xffd23e, 21.5, 14, 3.2, 1, 1, 1, 7); block(K, 31, 3, 10, STONE, 15, 0, 9.5, 1);
    Q.cyl(2, 2, 22, 6, 0xb8743c, 49, 11, -4); Q.add(new T.CapsuleGeometry(6, 13, 4, 12), gr(0x2fc4b8, 24, 0.9, 1.05), 49, 26, -5, PI / 2, 0, 0.3); block(Q, 12, 6, 20, 0x2fc4b8, 49, 20, 5, 1); Q.box(1.4, 14, 1.4, DARK, 55.5, 33, -4); Q.box(1.4, 6, 8, 0xff4d62, 55.6, 38, -1); m = turn(K.mesh(), -6, -14); return group(m, Q.mesh());
  };
  B.library = function () {
    var K = F.kit(), w = 0xffd9a0, cols = [0xea4335, 0xffd23e, 0x41b04b, 0x8e52d6, 0xff8c21], pages = [[0, 26]], cover = [[0, 24]], i, t, y, g, R = F.kit(); block(K, 102, 46, 34, gr(w, 46, 0.92, 1.08), 0, 0, -2, 1.5); block(K, 112, 5, 44, STONE, 0, 0, 5, 1.5); block(K, 106, 4, 38, 0xeab874, 0, 44, 0, 1);
    [-33, 33].forEach(function (x) { K.box(31, 28, 2, 0xffffff, x, 24, -1.6); K.box(27, 24, 2, 0x7a4a26, x, 24, -1); for (i = 0; i < 6; i++) { t = 14 + (i * 5 + (x > 0 ? 2 : 0)) % 6; K.box(3.8, t, 3, gr(cols[(i + (x > 0 ? 2 : 0)) % 5], t, 0.9, 1.1), x - 10.4 + i * 4.2, 13 + t / 2, 0.6); } K.box(29, 2, 4, 0x9a6438, x, 12, 0); });
    K.plate(arch(31, 41), 2, 0xfff1dc, 0, 4, -1.4); K.plate(arch(26, 38), 2, gr(0x3aa57c, 76, 0.85, 1.15), 0, 4, -0.4); K.box(1.2, 34, 2.6, 0x1f6b4e, 0, 21, -0.2); K.ball(1.5, 0xffd23e, -4, 20, 1.6, 1, 1, 1, 6); K.ball(1.5, 0xffd23e, 4, 20, 1.6, 1, 1, 1, 6);
    // the open book is the roof: it leans back on the house
    for (i = 0; i <= 10; i++) { t = i / 10; y = Math.sin(t * PI * 0.86) * 8; pages.push([t * 53, 27 + y]); } for (i = 10; i >= 0; i--) { t = i / 10; y = Math.sin(t * PI * 0.86) * 8; pages.push([t * 53, y]); }
    [-1, 1].forEach(function (k) { R.plate(pages.map(function (p) { return [k * p[0], p[1]]; }), 5, function (x) { return F.mix(0xd9cfc0, 0xffffff, Math.abs(x) / 14); }, 0, 4, 2.6); R.plate(pages.map(function (p) { return [k * (p[0] * 1.07), p[1] * 1.2 - 3.5]; }), 3.4, 0xcf5b50, 0, 4, -1.4); [0, 1, 2].forEach(function (j) { var l = []; for (i = 2; i <= 8; i++) { t = i / 10; l.push([k * t * 53, 26 - j * 6 + Math.sin(t * PI * 0.86) * 8, 5.4]); } R.limb(l, 0.9, 0x8fbdf0, 8, 4); }); });
    R.plate([[20, 36], [29, 36.6], [29, 12], [24.5, 17], [20, 12]], 1.4, 0xffd23e, 0, 4, 6); g = R.mesh(); g.position.set(0, 45, -4); g.rotation.x = -0.42; return turn(group(K.mesh(), g), -3, -10);
  };
  // the fair fills up: 0 an empty field with a sign, 4 the whole thing
  B.festival0 = function () {
    var K = F.kit(), s; lawn(K); block(K, 6, 34, 5, WOOD, -20, 0, -14, 1); K.add(soft(68, 31, 4, 2), 0xc98a4d, -20, 48, -16, 0, 0, 0.1); s = words(63, 26, [['FESTIVAL', '#d8352a', 0.44, 0.3], ['HERE!', '#1d58ad', 0.38, 0.74]], '#fff7e0'); s.position.set(-20, 48, -13.7); s.rotation.z = 0.1;
    block(K, 20, 3, 16, 0x4a8fec, 34, 18, -16, 1.4); block(K, 20, 17, 3, 0x4a8fec, 34, 25, -31, 1.4, 0, -0.15); [-8, 8].forEach(function (k) { K.limb([[34 + k, 0, -16], [34 + k, 19, -31], [34 + k, 40, -34]], 1.2, 0xc9cdd8, 6, 5); K.limb([[34 + k, 0, -32], [34 + k, 18, -17]], 1.2, 0xc9cdd8, 1, 5); });
    [[-44, -10], [44, -8], [4, 2], [12, -44], [-6, -32]].forEach(function (t) { tuft(K, t[0], 1, t[1], 7); }); flower(K, -40, 1, -30, 3.4, 0xff74b1, 4); flower(K, 51, 1, -20, 3.4, 0xffffff, 4); flower(K, 14, 1, -4, 3.2, 0xffffff, 4); return group(K.mesh(), s);
  };
  B.festival1 = function () {
    var K = F.kit(), l = [], i; lawn(K); tent(K, -28, -24, 0.95, 0xffffff, 0xf2545f); tent(K, 27, -38, 0.8, 0xffd23e, 0x4a8fec); [-6, 17, 50].forEach(function (x, i) { K.cyl(1.8, 2, 15, 7, WOOD, x, 7, [2, -6, -12][i]); K.ball(2.4, 0xd9a066, x, 15, [2, -6, -12][i], 1, 1, 1, 7); }); K.limb([[-6, 12, 2], [5, 6, -1], [17, 12, -6]], 1.1, 0xe9c48a, 8, 5); K.limb([[17, 12, -6], [34, 5, -8], [50, 12, -12]], 1.1, 0xe9c48a, 8, 5);
    for (i = 0; i <= 40; i++) l.push([-44 + Math.cos(i * PI / 7) * 7.5, 2 + i * 0.12, 1 + Math.sin(i * PI / 7) * 7.5]); K.limb(l, 1.4, 0xe9c48a, 60, 5); tuft(K, 4, 1, -22, 7); tuft(K, 48, 1, -26, 7); return K.mesh();
  };
  B.festival2 = function () {
    var K = F.kit(), s, i; lawn(K); tent(K, 0, -44, 0.85, 0x5fe0c8, 0x9a63dd); tent(K, -33, -19, 0.86, 0xffffff, 0xf2545f); tent(K, 33, -19, 0.86, 0xffd23e, 0x4a8fec); [-54, 54].forEach(function (x) { K.cyl(1.9, 2.4, 82, 8, 0xffd23e, x, 41, -16); K.ball(4, 0xff5470, x, 83, -16, 1, 1, 1, 8); });
    block(K, 101, 19, 3, 0xff5470, 0, 71, -15, 1.4); s = words(94, 15, [['FESTIVAL', '#ffffff', 0.88, 0.54]], '#f2405e'); s.position.set(0, 80.4, -14.4); strung(K, -54, 72, -16, 54, 72, -16, 9, 9); tuft(K, 0, 1, 3, 7); return group(K.mesh(), s);
  };
  B.festival3 = function () { var K = F.kit(); lawn(K); wheel(K, 30, 40, -34, 28); band(K, -30, -14, 0.92); stand(K, 8, 0, 0.72); K.cyl(1.2, 1.5, 68, 6, 0xffd23e, -57, 34, -20); strung(K, -57, 67, -20, 4, 64, -34, 6, 5); cone(K, 46, 1, 0, 15); cone(K, 34, 1, 2, 13); tuft(K, -36, 1, 3, 7); return K.mesh(); };
  B.festival4 = function () {
    var K = F.kit(), i, j, a; lawn(K); wheel(K, 27, 57, -42, 33); band(K, -31, -20, 0.94); tent(K, 6, -10, 0.68, 0xffffff, 0xf2545f); stand(K, 40, 0, 0.66); tent(K, -46, -4, 0.5, 0xffd23e, 0x4a8fec); K.cyl(1.2, 1.5, 70, 6, 0xffd23e, -57, 35, -24); strung(K, -57, 69, -24, 2, 84, -38, 5, 6, 1); strung(K, 14, 36, -4, 57, 38, -8, 5, 5);
    [[-22, 27, 0xff74b1], [-14, 34, 0x5fe0c8], [-17, 21, 0xffd23e]].forEach(function (b) { K.limb([[-18, 1, 0], [b[0], b[1], 0]], 0.4, 0xffffff, 1, 4); K.ball(5.2, gr(b[2], 10, 0.88, 1.12), b[0], b[1] + 5, 0, 1, 1.15, 1, 10); }); [[-46, 88, 9, 0xff5470], [-18, 96, 7, 0xffb400]].forEach(function (f) { for (i = 0; i < 8; i++) { a = i * PI / 4; for (j = 1; j < 3; j++) K.ball(f[2] * 0.14 * j, f[3], f[0] + Math.cos(a) * f[2] * j * 0.5, f[1] + Math.sin(a) * f[2] * j * 0.5, -30, 1, 1, 1, 6); } }); return K.mesh();
  };
  // being built: the board in front says so
  B.camp = function () {
    var K = F.kit(), p = 0xd9a066, i, a; lawn(K); pine(K, -14, 1, -50, 64, 0x4cbb74); pine(K, -40, 1, -34, 82); pine(K, 42, 1, -40, 74);
    K.limb([[-28, 1, -8], [2, 56, -20]], 1.9, p, 1, 6); K.limb([[28, 1, -8], [-6, 56, -20]], 1.9, p, 1, 6); K.limb([[-2, 51, -20], [36, 50, -34]], 1.9, p, 1, 6); K.limb([[31, 54, -33], [52, 1, -26]], 1.9, p, 1, 6); K.limb([[31, 54, -33], [22, 1, -46]], 1.9, p, 1, 6);
    K.plate([[-24, 0], [-1, 47], [5, 0]], 2.4, gr(0xff9a3c, 90, 0.82, 1.12), 0, 2, -13, -0.2); K.plate([[-15, 0], [-3, 27], [2, 0]], 2.4, 0x6b4326, 0, 2, -11.4, -0.2); K.plate([[0, 0], [16, -4], [13, -19], [5, -15]], 1.6, 0xff9a3c, 14, 48, -24);
    for (i = 0; i < 7; i++) { a = i * PI / 3.5; K.ball(3.6, i % 2 ? 0xa3a7b5 : 0xc0c3cf, 28 + Math.cos(a) * 10, 2.4, -7 + Math.sin(a) * 7, 1, 0.8, 1, 7); } K.cyl(1.7, 1.7, 17, 6, 0xa8672f, 28, 4, -7, 0, 0.4, 1.4); K.cyl(1.7, 1.7, 17, 6, 0xa8672f, 28, 4, -7, 0, -0.5, 1.7); K.cone(6, 16, 8, function (x, y) { return y > 0 ? 0xffb52e : 0xff7a1e; }, 28, 12, -7); K.cone(3.2, 9, 7, 0xfff1a8, 28, 9.5, -3); board(K, -26, 0, 3, 50, 0.95); return K.mesh();
  };
  B.farm = function () {
    var K = F.kit(), Q = F.kit(), i, s = [[-29, 0], [29, 0], [29, 42], [15, 62], [0, 73], [-15, 62], [-29, 42]], x; lawn(Q); K.plate(s, 36, gr(0xe0b98a, 146, 0.85, 1.05), 0, 0, -18); K.plate([[-28.5, 0], [3, 0], [6, 12], [1, 22], [7, 32], [2, 42], [-28.5, 42]], 1.4, gr(0xe0483d, 84, 0.86, 1.05), 0, 0, 0.6); [8, 15, 22].forEach(function (p) { K.box(0.9, 44, 1, 0xb98a56, p, 22, 0.4); });
    [[-33, 38, -15, 64], [-16.5, 63, 1, 76], [16.5, 63, -1, 76]].forEach(function (l, i) { bar(K, l[0], l[1], l[2], l[3], 4, 42, 0x9da3b6, 3); }); for (i = 0; i < 3; i++) K.limb([[31 - i * 0, 41, -2 - i * 15], [15.5, 63, -2 - i * 15]], 1.5, 0xc99a68, 1, 5);
    K.box(15, 13, 2, 0xffffff, 0, 54, 0.6); K.box(11, 9.5, 2, 0x6b4326, 0, 54, 1.2); K.box(25, 29, 2, 0xffffff, -1, 14.5, 1.2); K.box(20, 24, 2, 0xd8453a, -1, 14, 1.6); [-1, 1].forEach(function (k) { K.box(2.4, 31, 2, 0xffffff, -1, 14, 2.2, 0, 0, k * 0.69); });
    // one very confused cow
    x = 38; [[-10, -4], [-5, -14], [7, -4], [12, -14]].forEach(function (l) { Q.cyl(2.2, 2.4, 16, 7, 0xffffff, x + l[0], 8, l[1]); Q.cyl(2.6, 2.7, 4, 7, DARK, x + l[0], 2, l[1]); }); Q.ball(16, gr(0xffffff, 26, 0.8, 1.02), x, 23, -9, 1.12, 0.72, 0.72, 14); Q.ball(7, 0x3a3348, x + 6, 27, 0, 1, 0.8, 0.45, 9); Q.ball(5, 0x3a3348, x - 5, 18, 1, 1, 0.8, 0.45, 9); Q.limb([[x + 17, 25, -10], [x + 21, 20, -10], [x + 19, 12, -10]], 0.9, 0xffffff, 5, 5); Q.ball(2, 0x3a3348, x + 19, 11, -10, 1, 1, 1, 6);
    Q.ball(11.5, gr(0xffffff, 22, 0.86, 1.02), x - 15, 41, -3, 0.95, 1, 0.9, 14); Q.ball(6, 0x3a3348, x - 20.5, 46, 4, 0.9, 1.1, 0.6, 9); Q.ball(9, gr(0xffb0c8, 12, 0.88, 1.05), x - 16, 34, 4, 1.1, 0.68, 0.7, 12); [-19.5, -12.5].forEach(function (k) { Q.ball(1.2, 0xc8688a, x + k, 34.5, 10.2, 1, 1, 0.6, 6); }); [[-21, 3.6, 0.8], [-9.5, 4.3, -1]].forEach(function (k) { Q.ball(k[1], 0xffffff, x + k[0], 45.5, 6.4, 1, 1, 0.7, 10); Q.ball(1.7, INK, x + k[0] + k[2], 45, 9.2, 1, 1, 0.6, 7); });
    [-1, 1].forEach(function (k) { Q.ball(5, 0xffffff, x - 15 + k * 14, 46, -4, 1.2, 0.6, 0.5, 8); Q.limb([[x - 15 + k * 7, 50, -4], [x - 15 + k * 10, 55, -4], [x - 15 + k * 8, 60, -4]], [1.8, 0.7], 0xffe39a, 5, 6); });
    Q.limb([[43, 73, -10], [45, 79, -10], [51, 78, -10], [51, 71, -10], [47, 67, -10], [47, 63, -10]], 2.1, 0xffffff, 12, 7); Q.ball(2.6, 0xffffff, 47, 57.5, -10, 1, 1, 1, 8); Q.cyl(5.4, 4.4, 10, 12, 0xc9cdd8, 10, 5, 4); Q.cyl(4.8, 4.8, 1, 12, 0xe0483d, 10, 10.2, 4); board(Q, -32, 0, 6, 42, 0.95); return group(turn(K.mesh(), -21, -12), Q.mesh());
  };
  B.zoo = function () {
    var K = F.kit(), i, a, n = [], g = 0xffcf52, X = 34, l; lawn(K); K.ball(16, gr(0x4cb854, 26, 0.75, 1.2), 44, 20, -46, 1.1, 1, 1, 12); K.ball(13, gr(0x4cb854, 22, 0.75, 1.2), 25, 14, -46, 1.1, 1, 1, 12);
    // the giraffe looks over the fence
    K.limb([[X + 6, 4, -26], [X + 2, 40, -26], [X, 70, -24]], [8, 5.8], gr(g, 90, 0.95, 1.05), 8, 10); [[X + 1, 24, 0.2], [X + 6, 38, 0], [X - 1.5, 48, 0], [X + 3.5, 58, 0]].forEach(function (s) { K.ball(3.6, 0xc47a2c, s[0], s[1], -20.4, 1, 1.15, 0.6, 7); }); K.ball(10, gr(g, 20, 0.88, 1.05), X, 79, -22, 1, 1.05, 0.9, 14); K.ball(9.6, gr(0xfff0c0, 13, 0.86, 1.02), X, 72, -15, 1.12, 0.68, 0.8, 14);
    [-1, 1].forEach(function (k) { K.ball(4.2, 0xffffff, X + k * 5.2, 81.5, -14.4, 1, 1, 0.7, 10); K.ball(1.8, INK, X + k * 4.6, 81, -11.6, 1, 1, 0.6, 7); K.ball(1, 0xc47a2c, X + k * 3, 73.5, -8, 1, 1, 0.6, 6); K.cyl(1.3, 1.5, 12, 6, g, X + k * 4.2, 91, -24, 0, 0, -k * 0.12); K.ball(2.8, 0xb8671e, X + k * 5, 97, -24, 1, 1, 1, 8); K.ball(5, g, X + k * 13, 84, -24, 1.2, 0.55, 0.5, 8); }); K.limb([[X - 4, 69.4, -7.6], [X, 68, -6.8], [X + 4, 69.4, -7.6]], 0.7, DARK, 5, 4);
    for (i = 0; i < 6; i++) { block(K, 7, 20, 3, 0xd9a066, 12 + i * 8.4, 0, -8, 0.8); K.cone(4.4, 5, 4, 0xd9a066, 12 + i * 8.4, 22, -9.5, 0, PI / 4, 0, 0, 1, 0.4); } K.box(50, 3, 2, 0xb8743c, 33, 13, -7); [-49, 5].forEach(function (x) { block(K, 9, 56, 10, gr(0xb8743c, 56, 0.8, 1.08), x, 0, -9, 1.5); }); block(K, 24, 40, 3, 0xd59a5c, -33, 0, -18, 1); [-39, -33, -27].forEach(function (x) { K.box(0.9, 38, 1, 0xa8743f, x, 20, -17.6); });
    for (i = 0; i <= 12; i++) { a = i / 12; n.push([-58 + 72 * a, 13 * Math.sin(PI * a)]); } l = n.concat(n.slice().reverse().map(function (p) { return [p[0], p[1] + 19]; })); K.plate(l, 8, gr(0xffd23e, 60, 0.86, 1.05), 0, 47, -13);
    [[0, 5, 0xea4335, 0], [-1, -4, 0xea4335, 0.72], [0, -5, 0xea4335, 0]].forEach(function (b, i) { K.box(i === 1 ? 14 : 12, 3, 3, b[2], -44 + b[0], 63.6 + b[1] + (i === 1 ? 4 : 0), -8, 0, 0, 0.12 + b[3]); }); K.add(new T.TorusGeometry(5.6, 1.9, 7, 18), 0x3f8cf0, -22, 69, -8.4); K.add(new T.TorusGeometry(5.6, 1.9, 7, 18), 0x41b04b, -0.5, 64.5, -8.4);
    board(K, -20, 0, 4, 48, 0.95); cone(K, 48, 0, -2, 16); return K.mesh();
  };

  // ---- things on the ground. x = 0 middle, back from z = 0 ----
  function flat(K, r1, r2, h, col, x, y, z, k, n) { K.add(new T.CylinderGeometry(r1, r1 + 0.6, h, n || 32), col, x, y, z, 0, 0, 0, 1, 1, r2 / r1 * k); } // a low slab that looks r1 by r2 on the picture
  function near1(m) { m.scale.setScalar(1.2); return group(m); } // far back looks smaller: make up for it when it's a picture of its own
  D.pond = function (k) {
    var own = !k; k = k || FLAT; var K = F.kit(), z = -65 * k, cat = [[88, -4], [97, 6], [-90, 8], [-97, -4]]; flat(K, 60, 38, 3, 0xf3dcae, -42, 1, z, k); flat(K, 62, 46, 3, 0xf3dcae, 34, 1, z, k); flat(K, 40, 34, 3, 0xf3dcae, 62, 1, z + 4 * k, k); flat(K, 52, 30, 3.6, 0x74cff2, -42, 1.2, z, k); flat(K, 54, 38, 3.8, 0x74cff2, 34, 1.2, z, k); flat(K, 32, 26, 3.7, 0x74cff2, 60, 1.2, z + 4 * k, k);
    [[-46, 16], [36, 25], [58, -10], [-30, -18]].forEach(function (p) { flat(K, 14, 1.6, 0.6, 0xc9f0ff, p[0], 3.2, z + p[1] * k, k, 16); }); [[44, -16, 12], [-60, 8, 10]].forEach(function (p) { flat(K, p[2], p[2] * 0.6, 1.6, 0x58bb58, p[0], 3.4, z + p[1] * k, k, 14); }); flower(K, -62, 5, z + 6 * k, 6, 0xff8cc0); duck(K, -22, 3, z + 4 * k, 1.05); duck(K, 16, 3, z + 18 * k, 0.6, 0xffd23e); duck(K, 38, 3, z + 15 * k, 0.55, 0xffd23e);
    cat.forEach(function (c) { K.cyl(1.2, 1.4, 34, 5, 0x3f9d49, c[0], 17, z + c[1] * k); K.add(new T.CapsuleGeometry(2.6, 7, 3, 7), 0xa06a3a, c[0], 34, z + c[1] * k); }); return own ? near1(K.mesh()) : K.mesh();
  };
  D.bridge = function () {
    var K = F.kit(), l = [], i, a, x, y; for (i = 0; i <= 14; i++) { a = i / 14; l.push([-80 + 160 * a, 24 + 28 * Math.sin(PI * a)]); } l.push([80, 0], [44, 0]); for (i = 1; i < 10; i++) { a = PI * i / 10; l.push([44 * Math.cos(a), 34 * Math.sin(a)]); } l.push([-44, 0], [-80, 0]); K.plate(l, 34, gr(0xd3d6e0, 104, 0.8, 1.05), 0, 0, -18);
    for (i = 1; i < 8; i++) { a = PI * i / 8; K.box(9, 3, 1.4, 0xa9adbd, 49 * Math.cos(a), 39 * Math.sin(a), -0.8, 0, 0, a); } for (i = 0; i < 14; i++) { a = (i + 0.5) / 14; K.box(11.6, 3, 38, i % 2 ? 0xe09a6c : 0xcf8656, -80 + 160 * a, 25.4 + 28 * Math.sin(PI * a), -18, 0, 0, Math.cos(PI * a) * 0.5); }
    [-2, -34].forEach(function (z) { var r = []; for (i = 0; i <= 4; i++) { x = -76 + i * 38; y = 25 + 28 * Math.sin(PI * i / 4); K.cyl(3, 3.4, 26, 8, 0xef5145, x, y + 11, z); K.ball(3.8, 0xffd23e, x, y + 25, z, 1, 1, 1, 8); r.push([x, y + 17, z]); } K.limb(r, 2.2, 0xffd23e, 16, 6); }); return K.mesh();
  };
  function wheels(K, l, r) { l.forEach(function (x) { [-5, -33].forEach(function (z) { K.cyl(r, r, 5, 18, 0x5a5774, x, r + 6, z, PI / 2); K.cyl(r * 0.45, r * 0.45, 6, 10, 0xffd23e, x, r + 6, z, PI / 2); }); }); }
  function wagon(K, x, col, rim, line) { var i; block(K, 58, 26, 30, gr(col, 26, 0.85, 1.05), x, 17, -4, 2); block(K, 66, 7, 36, rim, x, 40, -1, 2); for (i = -1; i < 2; i++) K.box(3, 19, 1, line, x + i * 15, 29, -3.6); wheels(K, [x - 16, x + 16], 8.5); }
  D.train = function () {
    var K = F.kit(), e = 0xef5145; K.cyl(1.8, 1.8, 90, 6, DARK, -30, 20, -19, 0, 0, PI / 2); wagon(K, -98, 0xffd23e, 0xff9a3c, 0xd9a417); duck(K, -99, 45, -19, 1.05); wagon(K, -19, 0x2fc4b8, 0x7ae8d6, 0x1b938a); [[-34, 48, 10], [-18, 53, 13], [-3, 48, 10], [-20, 47, 11]].forEach(function (b) { K.ball(b[2], gr(0xff8cc0, 24, 0.9, 1.1), b[0] + 0, b[1], -19, 1, 0.9, 1, 12); });
    block(K, 38, 44, 32, gr(e, 44, 0.84, 1.05), 54, 17, -3, 2); K.box(23, 18, 2, 0xffffff, 54, 45, -2.6); K.box(19, 14, 2, 0xc9efff, 54, 45, -1.8); block(K, 48, 9, 40, 0x4a8fec, 54, 60, 1, 2.6); K.cyl(14, 14, 42, 18, function (x, y, z) { return x < -4 ? 0xff7a6a : e; }, 92, 31, -19, 0, 0, PI / 2); K.cyl(14.6, 14.6, 4, 18, 0xffd23e, 84, 31, -19, 0, 0, PI / 2); K.cyl(8.6, 5.6, 21, 12, 0x5a5774, 95, 53, -19); K.cyl(11, 9.4, 6, 12, 0xffd23e, 95, 64, -19);
    block(K, 82, 7, 36, 0x4a8fec, 76, 13, -1, 2); K.cyl(15, 15, 5, 20, 0xffffff, 114, 31, -19, 0, 0, PI / 2); [104, 115].forEach(function (x, i) { K.ball(6.6, 0xffffff, x, 35, -6 - i, 1, 1.12, 0.6, 12); K.ball(2.7, INK, x + 1.6, 34.5, -2 - i, 1, 1.1, 0.5, 8); }); K.limb([[104, 25, -4.6], [110, 22, -5], [116, 25, -7]], 1, 0x8a231b, 5, 5); K.ball(4, 0xfff1a8, 117, 47, -19, 0.8, 1, 1, 8);
    K.plate([[0, 0], [17, 0], [2, 17], [-3, 17]], 32, 0xffd23e, 113, 5, -19); wheels(K, [54], 12); wheels(K, [82, 101], 8.5); K.box(48, 2.6, 2, 0xc9cdd8, 78, 16, -1.4); return K.mesh();
  };
  D.garden = function (k) { // the middle of the roundabout: round on the picture
    var own = !k; k = k || FLAT; var K = F.kit(), z = -85 * k, i, a, cols = [0xff5470, 0xffffff, 0xff74b1, 0xff9a3c, 0xb981ec], x, y; flat(K, 81, 81, 6, function (x, y, z, n) { return n > 0.5 ? 0xe9e5ee : 0xbdb8c9; }, 0, 3, z, k, 48); flat(K, 72, 72, 6.6, 0x93d97c, 0, 3.2, z, k, 48);
    for (i = 0; i < 18; i++) { a = i * PI / 9; K.ball(11, gr(0x4db654, 18, 0.75, 1.2), 60 * Math.cos(a), 9, z + 60 * Math.sin(a) * k, 1, 0.75, 1.35, 7); } for (i = 0; i < 9; i++) { a = i * PI / 4.5 + 0.17; flower(K, 60 * Math.cos(a), 18, z + 60 * Math.sin(a) * k, 7.4, cols[i % 5]); }
    y = z + 20 * k; flat(K, 38, 17, 9, 0xd8d5e0, 0, 8, y, k); flat(K, 32, 13, 9.6, 0x74cff2, 0, 8.2, y, k); K.cyl(5, 9, 34, 14, gr(0xe9e5ee, 34, 0.8, 1.04), 0, 26, y); K.cyl(21, 9, 9, 22, gr(0xd8d5e0, 9, 0.8, 1.05), 0, 43, y); K.cyl(17, 17, 2, 20, 0x8edcf7, 0, 47.4, y);
    [[-1, 0], [1, 0], [0, 1]].forEach(function (d) { K.limb([[0, 50, y], [d[0] * 7, 68, y + d[1] * 8], [d[0] * 17, 60, y + d[1] * 20], [d[0] * 20, 48, y + d[1] * 24]], [2.6, 1.6], 0xb4ecff, 8, 6); }); [-1, 1].forEach(function (d) { K.limb([[d * 20, 46, y + 6], [d * 25, 34, y + 8], [d * 25, 13, y + 10]], 2, 0xa9e6fb, 6, 6); }); K.ball(4, 0xe2f8ff, 0, 62, y, 1, 2, 1, 8); return own ? near1(K.mesh()) : K.mesh();
  };
  D.trees = function () { var K = F.kit(); tree(K, -36, 0, -34, 94, 0x57c052); tree(K, 34, 0, -30, 102, 0x4db856); pine(K, -3, 0, -22, 92); tree(K, -8, 0, -8, 56, 0x74cf5c); tuft(K, -60, 0, -8, 9); tuft(K, 24, 0, -4, 9); tuft(K, 62, 0, -8, 9); return K.mesh(); };
  D.pine = function () { var K = F.kit(); pine(K, 0, 0, -20, 106); return K.mesh(); };
  D.bench = function () { var K = F.kit(), w = [0xe0925f, 0xd4834f, 0xeaa878]; block(K, 88, 9, 5, w[0], 0, 50, -20, 2); block(K, 88, 9, 5, w[1], 0, 36, -18, 2); [-26, -18, -10].forEach(function (z) { block(K, 92, 5, 7, w[2], 0, 21, z + 6, 1.6); }); [-32, 32].forEach(function (x) { K.limb([[x, 0, -26], [x, 24, -25], [x, 58, -27]], 2.6, 0x5a5774, 6, 6); K.limb([[x, 0, -3], [x, 22, -5]], 2.6, 0x5a5774, 1, 6); K.limb([[x, 21, -26], [x, 21, -4]], 2.4, 0x5a5774, 1, 6); }); K.box(16, 14, 1, 0xffffff, 20, 44, -14.6); K.box(10, 1.6, 1, 0x7fb4f7, 20, 47, -14); K.box(10, 1.6, 1, 0x7fb4f7, 20, 42.5, -14); var m = K.mesh(); m.scale.y = 0.88; return group(m); };
  D.hill = function () { var K = F.kit(), g = function (h) { return function (x, y) { return F.mix(0x6cc266, 0xb4ea94, y / h); }; }; [[-66, 62, 48, -34], [2, 78, 90, -52], [66, 60, 62, -40], [-10, 84, 46, -24]].forEach(function (b) { K.add(new T.SphereGeometry(1, 26, 8, 0, 2 * PI, 0, PI / 2), g(1), b[0], 0, b[3], 0, 0, 0, b[1], b[2], b[1] * 0.42); }); [[-22, 30, 5, 0xffffff], [52, 34, -7, 0xff8cc0], [-60, 22, -8, 0xffb03b], [96, 16, -18, 0xffffff], [24, 36, 6, 0xffd23e]].forEach(function (f) { flower(K, f[0], f[1], f[2], 6, f[3], 5); }); [[-40, 34, 2], [36, 22, 8], [-86, 16, -10], [8, 68, -18]].forEach(function (t) { tuft(K, t[0], t[1], t[2], 9); }); return K.mesh(); };
  D.barrier = function () { var K = F.kit(); board(K, 0, 0, -8, 100, 1.75); return K.mesh(); };
  D.cone = function () { var K = F.kit(); cone(K, 0, 0, -18, 48); return K.mesh(); };
  D.digger = function () {
    var K = F.kit(), y = 0xffd23e, i; K.add(new T.SphereGeometry(27, 14, 6, 0, 2 * PI, 0, PI / 2), gr(0xb87a44, 46, 0.8, 1.15), 61, 0, -20, 0, 0, 0, 1, 0.9, 0.7); [[52, 14, -4], [66, 20, -8], [72, 8, -4]].forEach(function (p) { K.ball(3.4, 0x8a5a34, p[0], p[1], p[2], 1, 1, 1, 6); });
    [-6, -40].forEach(function (z) { K.add(new T.CapsuleGeometry(13, 66, 5, 16), 0x5a5774, -35, 13, z, 0, 0, PI / 2, 1, 1, 0.8); for (i = 0; i < 4; i++) K.cyl(6, 6, 3, 12, 0xd3d6e0, -65 + i * 20, 13, z + 9.5, PI / 2); }); block(K, 74, 25, 40, gr(y, 25, 0.86, 1.05), -34, 25, -4, 4); block(K, 40, 36, 34, gr(y, 36, 0.9, 1.05), -40, 48, -7, 3); K.box(27, 25, 2, 0xffffff, -38, 68, -6.6); K.box(23, 21, 2, gr(0xa9e2fa, 21, 0.9, 1.12), -38, 68, -5.8); block(K, 48, 7, 40, 0xff9a3c, -40, 83, -3, 2.6); block(K, 20, 32, 34, 0xff9a3c, -73, 32, -7, 4); [-77, -70].forEach(function (x) { K.box(2, 19, 1, 0xc96a14, x, 48, -6.4); });
    K.limb([[-14, 44, -23], [18, 98, -23]], 7, 0xffb52e, 1, 8); K.limb([[18, 98, -23], [50, 68, -23]], 5.8, 0xffb52e, 1, 8); K.limb([[-6, 66, -19], [14, 80, -19]], 3, 0xd3d6e0, 1, 7); K.cyl(8, 8, 18, 12, 0x5a5774, 18, 98, -23, PI / 2); K.plate([[-10, 4], [14, 0], [18, -16], [6, -30], [-6, -26], [-14, -10]], 22, gr(0x5a5774, 60, 0.85, 1.2), 50, 66, -23); [-2, 6].forEach(function (x) { K.cone(3, 8, 5, 0xd3d6e0, 50 + x, 38, -18, PI); }); duck(K, 19, 103, -23, 0.72); return K.mesh();
  };
  D.cloud = function () { var K = F.kit(); [[-32, 22, 17], [-10, 36, 22], [16, 32, 20], [36, 20, 15], [2, 21, 18]].forEach(function (b) { K.ball(b[2], gr(0xffffff, 60, 0.92, 1), b[0], b[1], -22, 1, 1, 0.8, 16); }); return K.mesh(); };
  D.sunflowers = function () {
    var K = F.kit(); [[-33, -20, 66, 0.98], [33, -20, 68, 1.04], [1, -10, 74, 1.2]].forEach(function (s, n) { var i, a, x = s[0], z = s[1], h = s[2] * 0.96, k = s[3]; K.limb([[x, 0, z], [x + (n ? 3 : -3), h * 0.5, z], [x, h, z]], 2.2 * k, 0x3f9d49, 6, 6); K.ball(10 * k, 0x5cc456, x + 10 * k, h * 0.34, z, 1.1, 0.35, 0.6, 8); K.ball(10 * k, 0x4db654, x - 10 * k, h * 0.48, z, 1.1, 0.35, 0.6, 8);
      for (i = 0; i < 12; i++) { a = i * PI / 6; K.ball(5.4 * k, i % 2 ? 0xffd23e : 0xffc21e, x + 13 * k * Math.cos(a), h + 13 * k * Math.sin(a), z + 2, 1, 1, 0.5, 7); } K.ball(10.6 * k, gr(0x9a6438, 20, 0.85, 1.1), x, h, z + 3, 1, 1, 0.55, 14); [-1, 1].forEach(function (e) { K.ball(1.6 * k, INK, x + e * 3.8 * k, h + 2.4 * k, z + 8.8 * k, 1, 1.2, 0.6, 6); }); K.limb([[x - 4 * k, h - 2.6 * k, z + 8.6 * k], [x, h - 5 * k, z + 8.8 * k], [x + 4 * k, h - 2.6 * k, z + 8.6 * k]], 0.9 * k, INK, 5, 4); });
    [-50, -17, 17, 50].forEach(function (x) { tuft(K, x, 0, -4, 9); }); return K.mesh();
  };

  // ---- the ground ----
  // The camera looks down 34 degrees with no perspective. Ground is stretched back by 1 / sin, so one map unit is one picture unit both ways; what stands up leans up.
  var UP = 34 * PI / 180, SN = Math.sin(UP), CS = Math.cos(UP), G = P3.ground = {ready: false, info: null}, now = null, busy = false, off = false, shared = {};
  function back(y, h) { return (y + (h || 0) * CS) / SN; } // the depth at which a point h above the ground shows at map height y
  function rug() { // flat pieces in map units, glued into one mesh
    var p = [], n = [], c = [], t = new T.Color(), R = {};
    function tri(a, b, d, m) { // corners [x, y, z, color]; turned so the side with normal m is the front
      var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2], f = (uy * vz - uz * vy) * m[0] + (uz * vx - ux * vz) * m[1] + (ux * vy - uy * vx) * m[2];
      (f < 0 ? [a, d, b] : [a, b, d]).forEach(function (v) { p.push(v[0], v[1], v[2]); n.push(m[0], m[1], m[2]); t.setHex(v[3]); c.push(t.r, t.g, t.b); });
    }
    R.quad = function (a, b, d, e, h, col, col2) { // a, b, d, e around; col2: the color at d and e
      function v(q, k) { return [q[0], h, back(q[1], h), k]; } var A1 = v(a, col), D1 = v(d, col2 || col); tri(A1, v(b, col), D1, [0, 1, 0]); tri(A1, D1, v(e, col2 || col), [0, 1, 0]);
    };
    R.oval = function (x, y, rx, ry, h, inn, out, k) { // k: how far the inner color goes before it fades to the outer one
      var i, N = 40, a, b, l; function e(r, g) { return [x + rx * r * Math.cos(g), y + ry * r * Math.sin(g)]; }
      for (i = 0; i < N; i++) { a = 2 * PI * i / N; b = 2 * PI * (i + 1) / N; R.quad([x, y], [x, y], e(k, b), e(k, a), h, inn); R.quad(e(k, a), e(k, b), e(1, b), e(1, a), h, inn, out); }
    };
    R.strip = function (l, w, h, col, edge, foot) { // a road along points l; edge: the color of its side, down to foot
      var i, s = [], a, b, d, q; for (i = 0; i < l.length; i++) { a = l[Math.max(0, i - 1)]; b = l[Math.min(l.length - 1, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = [-(b[1] - a[1]) / d * w / 2, (b[0] - a[0]) / d * w / 2]; s.push([[l[i][0] - q[0], l[i][1] - q[1]], [l[i][0] + q[0], l[i][1] + q[1]], q]); }
      for (i = 1; i < s.length; i++) { R.quad(s[i - 1][0], s[i][0], s[i][1], s[i - 1][1], h, col); if (edge) [0, 1].forEach(function (k) { var u = s[i - 1][k], v = s[i][k], g = k ? 1 : -1, m = [s[i][2][0] * g * 2 / w, 0.3, s[i][2][1] * g * 2 / w], a = [u[0], h, back(u[1], h), edge], b = [v[0], foot, back(v[1], h), edge]; tri(a, [v[0], h, back(v[1], h), edge], b, m); tri(a, b, [u[0], foot, back(u[1], h), edge], m); }); }
    };
    R.mesh = function () { var g = new T.BufferGeometry(), m; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); m = new T.Mesh(g, new T.MeshLambertMaterial({vertexColors: true})); m.receiveShadow = true; return m; };
    return R;
  }
  function at(c, t) { var u = 1 - t, w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [0, 1].map(function (i) { return w[0] * c[0][i] + w[1] * c[1][i] + w[2] * c[2][i] + w[3] * c[3][i]; }); }
  function points(c, n) { var l = [], i; for (i = 0; i <= n; i++) l.push(at(c, i / n)); return l; }
  function ringOf(R) { var l = [], i, a; for (i = 0; i <= 64; i++) { a = 2 * PI * i / 64; l.push([R.x + R.r * Math.cos(a), R.y + R.r * Math.sin(a)]); } return l; }
  function near(l, y0, y1) { return l.some(function (p) { return p[1] > y0 - 70 && p[1] < y1 + 70; }); }
  function pal(bg) { return {bg: bg, edge: F.shade(bg, 0.82), kerb: 0xe6e0d6, side: 0xb9b2a8, road: 0x969bad, line: 0xfbe08a, path: 0xf6dfb0, pathSide: 0xd6b884}; }

  function flatPart(M, U, C, y0, y1) { // grass, roads, pond, tracks between two map heights
    var R = rug(), P = M.pond, i, W = M.w, lanes = [], ring = M.ring && ringOf(M.ring); R.quad([-60, y0 - 90], [W + 60, y0 - 90], [W + 60, y1 + 90], [-60, y1 + 90], 0, C.bg);
    [[180, 180, 300, 170], [760, 330, 330, 150], [180, 700, 260, 150], [820, 760, 280, 150], [190, 1080, 270, 140], [820, 1120, 280, 150], [190, 1620, 270, 150], [810, 1680, 280, 150], [200, 2000, 280, 150], [800, 2060, 280, 150], [200, 2340, 270, 110], [800, 2370, 280, 100]].forEach(function (b, i) { if (b[1] + b[3] > y0 && b[1] - b[3] < y1) R.oval(b[0], b[1], b[2], b[3], 0.15, F.mix(C.bg, i % 2 ? 0xffffff : 0xffe9a8, 0.2), C.bg, 0.72); });
    if (P && P.y + P.ry > y0 - 90 && P.y - P.ry < y1 + 90) { R.oval(P.x, P.y, P.rx + 16, P.ry + 14, 0.3, 0xf6e2b4, 0xead09a, 0.93); R.oval(P.x, P.y, P.rx, P.ry, 0.6, 0x83d6f3, 0x9fe2f7, 0.8); [[-96, -10, 26], [-70, 22, 18], [92, 18, 26], [84, -22, 18]].forEach(function (w) { R.oval(P.x + w[0], P.y + w[1], w[2], 2.4, 0.8, 0xd8f5ff, 0xd8f5ff, 0.9); }); }
    U.lanes.forEach(function (c) { var l = points(c, 22); if (!near(l, y0, y1)) return; R.strip(l, 42, 0.9, 0xe9cf9c, C.pathSide, 0); R.strip(l, 34, 1.1, C.path); });
    Object.keys(U.bends).forEach(function (k) { var l = points(U.bends[k], 30); if (near(l, y0, y1)) lanes.push(l); }); if (ring && near(ring, y0, y1)) lanes.push(ring);
    function round(r, h, col) { Object.keys(U.ends).forEach(function (k) { var e = U.ends[k]; if (e[1] > y0 - 60 && e[1] < y1 + 60) R.oval(e[0], e[1], r, r, h, col, col, 0.9); }); }
    lanes.forEach(function (l) { R.strip(l, 86, 3, C.kerb, C.side, 0); }); round(43, 3, C.kerb); lanes.forEach(function (l) { R.strip(l, 74, 3.3, C.road); }); round(37, 3.3, C.road); // round where roads meet, so no gap shows
    lanes.forEach(function (l) { // the dashes down the middle
      var s = 0, a = [], i, d, t, p, on; for (i = 1; i < l.length; i++) { d = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); for (t = 0; t < d; t += 4) { on = (s + t) % 50 < 26; p = [l[i - 1][0] + (l[i][0] - l[i - 1][0]) * t / d, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * t / d]; if (on) a.push(p); else { if (a.length > 1) R.strip(a, 5.6, 3.6, C.line); a = []; } } s += d; } if (a.length > 1) R.strip(a, 5.6, 3.6, C.line);
    });
    (M.cross || []).forEach(function (x) { var c = U.bends[x[0] + '>' + x[1]], t = x[2], p, q, d, u, v, k; if (!c) { c = U.bends[x[1] + '>' + x[0]]; t = 1 - t; } if (!c) return; p = at(c, t); if (p[1] < y0 - 60 || p[1] > y1 + 60) return; q = at(c, t + 0.02); d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; u = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; v = [-u[1], u[0]];
      function bit(a, w, h, l, col) { function o(i, j) { return [p[0] + v[0] * (a + i * w / 2) + u[0] * j * l / 2, p[1] + v[1] * (a + i * w / 2) + u[1] * j * l / 2]; } R.quad(o(-1, -1), o(1, -1), o(1, 1), o(-1, 1), h, col); } bit(0, 74, 3.9, 44, C.road); for (k = -1.5; k <= 1.5; k++) bit(k * 17.4, 10, 4.2, 33, 0xfffdf6); });
    return R.mesh();
  }
  function standing(M, U, C, y0, y1, scene) { // what stands on the ground
    var K = F.kit(), T0 = M.train, P = M.pond, rnd = F.dice(77), i, x, y, m, list = U.roadPoints; function ok(y, h) { return y > y0 - 130 && y - (h || 130) < y1 + 30; }
    function add(m, x, y, s, turnBy, stretch) { m.position.set(x, 0, back(y)); m.scale.set(s, s, s * (stretch || 1)); m.rotation.y = turnBy || 0; m.castShadow = m.receiveShadow = true; scene.add(m); return m; }
    function once(k, make) { return shared[k] || (shared[k] = make()); } function mesh(k, make) { return new T.Mesh(once(k, make), F.mat); }
    M.deco.forEach(function (o, i) { var q = /^([a-z]+)(\d?)$/.exec(o[0]), w = o[3], n, d; if (!ok(o[2], w * 1.3)) return;
      if (q[1] === 'tree') { m = mesh('tree' + i % 2, function () { var K = F.kit(); tree(K, 0, 0, 0, 100, i % 2 ? 0x66bf60 : 0x5bb765, 9); return K.geo(); }); add(m, o[1], o[2] - w * 0.08, w * 0.0104, i); return; }
      if (q[1] === 'house' || q[1] === 'shop') { n = +q[2] || 0; m = mesh(q[1] + n, function () { return q[1] === 'house' ? house(n) : shop(n); }); add(m, o[1] - 3, o[2] - w * 0.12, w / 76, -0.3); return; }
      if (!D[o[0]]) return; d = A.DECO[o[0]]; if (o[0] === 'garden' || o[0] === 'pond') { m = D[o[0]](1 / SN); add(m, o[1], o[2], w / d[0]); return; } m = D[o[0]](); (m.children[0] || m).castShadow = true; add(m, o[1], o[2], w / d[0]); });
    (M.cars || []).forEach(function (c) { if (!ok(c[1], 60)) return; var g = new T.Group(); m = mesh('car' + c[3], function () { return car(c[3]); }); m.castShadow = m.receiveShadow = true; m.scale.set(1.5, 1.15, 1.4); m.rotation.y = -c[2] * PI / 180; g.scale.z = 1 / SN * 0.92; g.position.set(c[0], 3.4, back(c[1] + 6, 3.4)); g.add(m); scene.add(g); });
    if (P && P.y + P.ry > y0 - 60 && P.y - P.ry < y1 + 60) { var b = P.ry + 6; [P.x - 42, P.x + 42].forEach(function (X) { K.box(7, 6, 2 * b / SN, gr(0xe58b74, 6, 0.85, 1.08), X, 13, back(P.y)); for (i = -3; i <= 3; i++) { K.box(8, 15, 8, 0xd97560, X, 9, back(P.y + i * (b - 4) / 3)); if (Math.abs(i) === 3) K.ball(6, 0xf5c95a, X, 20, back(P.y + i * (b - 4) / 3), 1, 1, 1, 10); } });
      duck(K, P.x - 104, 1, back(P.y + 6), 0.9); duck(K, P.x + 98, 1, back(P.y - 4), 0.62, 0xffd866, -1); [[-118, -18, 12], [116, 26, 11], [-82, 36, 9]].forEach(function (l) { K.cyl(l[2], l[2], 1.2, 14, 0x74c56e, P.x + l[0], 1.4, back(P.y + l[1])); }); }
    if (T0 && ok(T0.y, 100)) { for (x = 5; x < M.w + 20; x += 42) K.add(soft(15, 4, 56 / SN, 1.5), gr(0xb98555, 4, 0.85, 1.05), x + 6, 2 + 3, back(T0.y, 5)); [-15, 15].forEach(function (d) { K.box(M.w + 80, 5, 7, 0xcfd2dd, M.w / 2, 9, back(T0.y + d, 9)); }); }
    // small things in the grass, never on a road or a sign
    for (i = 0; i < 230; i++) { x = 20 + rnd() * (M.w - 40); y = 20 + rnd() * (M.h - 40); var kind = rnd(); if (!ok(y, 20) || !U.free(x, y)) continue; if (kind < 0.62) { [-0.4, 0, 0.4].forEach(function (a) { K.cone(1.7, 9 + kind * 6, 4, F.shade(C.bg, 0.78), x + a * 7, 4, back(y), 0, 0, -a); }); } else if (kind < 0.9) { m = [0xffffff, 0xffe79a, 0xffc3dd][i % 3]; for (var j = 0; j < 3; j++) K.ball(2.6, m, x + j * 8 - 8, 3, back(y + (j % 2) * 8), 1, 0.7, 1.3, 6); } else K.ball(9, gr(0x63b862, 14, 0.8, 1.2), x, 4, back(y), 1.2, 0.8, 1, 8); }
    m = K.mesh(); if (m.geometry) { m.castShadow = m.receiveShadow = true; scene.add(m); }
    // each place throws a shadow: a block nobody sees
    var ghost = new T.MeshBasicMaterial({colorWrite: false, depthWrite: false}); [M.places, M.soon].forEach(function (set) { Object.keys(set).forEach(function (id) { var p = set[id], s = p.size, low = /festival|park|camp|zoo/.test(id); if (!ok(p.y, s)) return; m = new T.Mesh(new T.BoxGeometry(s * (low ? 0.5 : 0.76), s * (low ? 0.26 : 0.46), s * 0.26), ghost); m.position.set(p.x - s * 0.02, s * (low ? 0.13 : 0.23), back(p.y - 4) - s * 0.15); m.castShadow = true; scene.add(m); }); });
  }
  function tidy() { Object.keys(shared).forEach(function (k) { shared[k].dispose(); }); shared = {}; }
  function facts() { // the roads, from the same numbers the game walks on
    var U = window.LRPG_UI, M = U.content.map, R = {bends: U.MAP.bends, lanes: U.MAP.lanes, ends: {}}, l = [], all = []; Object.keys(R.bends).forEach(function (k) { [R.bends[k][0], R.bends[k][3]].forEach(function (e) { R.ends[e.join()] = e; }); l = l.concat(points(R.bends[k], 24)); }); if (M.ring) l = l.concat(ringOf(M.ring)); R.roadPoints = l; R.lanes.forEach(function (c) { l = l.concat(points(c, 16)); }); [M.places, M.soon].forEach(function (s) { Object.keys(s).forEach(function (k) { all.push(s[k]); }); });
    R.free = function (x, y) { return !l.some(function (p) { return Math.abs(p[0] - x) < 62 && Math.abs(p[1] - y) < 56; }) && !all.some(function (p) { return Math.abs(p.x - x) < p.size * 0.6 && y > p.y - p.size * 0.9 && y < p.y + 74; }) && !(M.pond && Math.hypot((x - M.pond.x) / (M.pond.rx + 40), (y - M.pond.y) / (M.pond.ry + 34)) < 1) && !(M.train && Math.abs(M.train.y - y) < 50) && !M.deco.some(function (d) { return Math.abs(d[1] - x) < d[3] * 0.6 && y > d[2] - d[3] && y < d[2] + 12; }); }; R.M = M; return R;
  }
  function tileScene(U, C, y0, y1) {
    var M = U.M, s = new T.Scene(), h = y1 - y0, mid = (y0 + y1) / 2, z = mid / SN, cam = new T.OrthographicCamera(0, M.w, h / 2, -h / 2, 10, 4200), sun = new T.DirectionalLight(0xffffff, 1.62), sky = new T.HemisphereLight(0xffffff, 0x9a93b4, 1.75), v = new T.Vector3(-0.62, 1.5, 0.42).normalize();
    cam.position.set(0, SN * 2000, z + CS * 2000); cam.lookAt(0, 0, z); sun.position.set(M.w / 2 + v.x * 1500, v.y * 1500, z + v.z * 1500); sun.target.position.set(M.w / 2, 0, z); sun.castShadow = true; sun.shadow.mapSize.setScalar(Math.min(screen.width, screen.height) * (window.devicePixelRatio || 1) <= 800 ? 1024 : 2048); sun.shadow.intensity = 0.62; sun.shadow.radius = 2; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 1.2;
    var c = sun.shadow.camera, r = Math.max(M.w / 2 + 60, h / SN / 2 + 200); c.left = -r; c.right = r; c.top = r; c.bottom = -r; c.near = 100; c.far = 3400; s.add(sun, sun.target, sky);
    s.add(flatPart(M, U, C, y0, y1)); standing(M, U, C, y0, y1, s); s.background = new T.Color(C.bg);
    s.onBeforeRender = function (rn) { rn.shadowMap.enabled = true; rn.shadowMap.type = 2; }; s.onAfterRender = function (rn) { rn.shadowMap.enabled = false; }; s.userData.sun = sun; return {scene: s, cam: cam};
  }
  function toss(s) { s.userData.sun.dispose(); s.traverse(function (m) { if (!m.isMesh) return; var k, keep = false; for (k in shared) if (shared[k] === m.geometry) keep = true; if (!keep) m.geometry.dispose(); if (m.material !== F.mat) m.material.dispose(); }); }
  function color() { var e = document.querySelector('.mapv'), m = e && /(\d+)\D+(\d+)\D+(\d+)/.exec(getComputedStyle(e).backgroundColor); return m ? (+m[1] << 16) + (+m[2] << 8) + +m[3] : null; }
  function html(set) { var M = window.LRPG_UI.content.map; return '<svg class="mp-ground" data-p3ground="' + set.key + '" viewBox="0 0 ' + M.w + ' ' + M.h + '" aria-hidden="true" focusable="false">' + set.tiles.map(function (t) { return '<image href="' + t.url + '" x="0" y="' + t.y + '" width="' + M.w + '" height="' + t.h + '" preserveAspectRatio="none"/>'; }).join('') + '</svg>'; }
  function lay(set) { // the photo goes on top of the drawing, which leaves a moment later, so nothing blinks
    var old = document.querySelector('.mp-in > .mp-ground'), box; if (!old || old.getAttribute('data-p3ground') === String(set.key)) return; box = document.createElement('div'); box.innerHTML = html(set); old.parentNode.insertBefore(box.firstChild, old.nextSibling); setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 500);
  }
  function print() { // six strips, one at a time, with a rest between
    var bg = color(), was = now; if (off || busy || bg === null || (now && now.key === bg)) return; busy = true; var U = facts(), M = U.M, C = pal(bg), inn = document.querySelector('.mp-in'), dots = Math.min(1500, Math.max(900, Math.round((inn ? inn.clientWidth : 400) * Math.min(3, window.devicePixelRatio || 1) / 50) * 50)), N = 6, h = Math.ceil(M.h / N), set = {key: bg, tiles: []}, info = {dots: 0, calls: 0, triangles: 0, build: [], ms: []}, i = 0;
    function stop() { set.tiles.forEach(function (t) { URL.revokeObjectURL(t.url); }); busy = false; off = true; tidy(); } // no 3D after all: the drawing stays, and nobody tries again
    (function tile() {
      if (!document.querySelector('.mp-in') || window.LRPG_UI.MAP.walking()) return setTimeout(tile, 700); // only while the map is on the screen and nobody is walking on it
      if (i === N) { busy = false; tidy(); now = set; G.ready = true; G.info = info; lay(set); if (was) setTimeout(function () { was.tiles.forEach(function (t) { URL.revokeObjectURL(t.url); }); }, 1500); return; }
      var y0 = i * h, y1 = Math.min(M.h, y0 + h + 4), t0 = performance.now(), s; i++; try { s = tileScene(U, C, y0, y1); } catch (e) { if (window.console) console.warn('3D ground', e.message); return stop(); } info.build.push(Math.round(performance.now() - t0));
      P3.print(s.scene, s.cam, dots, Math.round(dots * (y1 - y0) / M.w), 'image/jpeg', function (url) {
        toss(s.scene); if (!url) return stop(); info.calls = Math.max(info.calls, P3.last.calls); info.triangles = Math.max(info.triangles, P3.last.triangles); info.dots += dots * Math.round(dots * (y1 - y0) / M.w); info.ms.push(Math.round(performance.now() - t0));
        var im = new Image(); im.onload = function () { set.tiles.push({url: url, y: y0, h: y1 - y0, im: im}); setTimeout(tile, 60); }; im.onerror = stop; im.src = url; });
    })();
  }
  // map.js asks for the ground here each time the map opens: the photo, or '' (then it draws, and the photo comes when it's ready)
  G.svg = function () { setTimeout(function () { print(); }, 350); return now ? html(now) : ''; };
})();

;/* Future Leaders in 3D: the hero's own room, the nights and mornings, the practice objects, the crowd, the hats in the closet and the street in the album.
   Works like core.js: the game asks LRPG_ART for a drawing, the drawing shows first, a photo of a 3D model takes its place in the same box when it's ready.
   Things that change (keepsakes, friends' photos, the day number) are laid on top of the photo, so one photo of the shelf is enough. No 3D: nothing here runs. */
(function () {
  var T = window.THREE, F = window.F, P3 = window.P3, A = window.LRPG_ART; if (!P3) return;
  var k = A.kit;
  function hex(s) { return parseInt(s.slice(1), 16); }
  function has(o, q) { return Object.prototype.hasOwnProperty.call(o, q); }

  // ---------- building with the drawing's own numbers: x to the right, y DOWN from the top, z toward us ----------
  function paint(col, h, lo, hi) { if (typeof col !== 'number') return col; lo = lo || 0.86; hi = hi || 1.05; return function (x, y, z, n) { return F.shade(col, (lo + (hi - lo) * Math.max(0, Math.min(1, y / h + 0.5))) * (n > 0.6 ? 1.06 : n < -0.6 ? 0.8 : 1)); }; }
  function rounded(w, h, d, r) { // a box with soft edges
    var b = Math.min(r * 0.45, d * 0.3, w * 0.2, h * 0.2), x = w / 2 - b, y = h / 2 - b, s = new T.Shape(), q = Math.max(0.01, Math.min(r, x * 0.98, y * 0.98)), g;
    s.moveTo(-x + q, -y); s.lineTo(x - q, -y); s.quadraticCurveTo(x, -y, x, -y + q); s.lineTo(x, y - q); s.quadraticCurveTo(x, y, x - q, y); s.lineTo(-x + q, y); s.quadraticCurveTo(-x, y, -x, y - q); s.lineTo(-x, -y + q); s.quadraticCurveTo(-x, -y, -x + q, -y);
    g = new T.ExtrudeGeometry(s, {depth: Math.max(0.01, d - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: r > 12 ? 8 : 4}); g.translate(0, 0, -Math.max(0.01, d - 2 * b) / 2); return g;
  }
  function desk(mid, floor) {
    var K = F.kit(), o = {k: K, g: new T.Group()};
    function X(x) { return x - mid; } function Y(y) { return floor - y; }
    o.box = function (x, y, w, h, z, d, col, r, rz, rx) { K.add(rounded(w, h, d, r === undefined ? 3 : r), paint(col, h), X(x + w / 2), Y(y + h / 2), z + d / 2, rx || 0, 0, rz || 0); return o; };   // z is its back
    o.slab = function (x, y, w, h, z, d, col) { K.box(w, h, d, paint(col, h), X(x + w / 2), Y(y + h / 2), z + d / 2); return o; };
    o.ball = function (x, y, z, rx, ry, rz, col, seg) { K.ball(1, typeof col === 'number' ? function (a, b) { return F.shade(col, 0.92 + 0.12 * b); } : col, X(x), Y(y), z, rx, ry || rx, rz || rx, seg || 12); return o; };
    o.rod = function (pts, r, col, seg, sides) { K.limb(pts.map(function (p) { return [X(p[0]), Y(p[1]), p[2] || 0]; }), r, col, seg || 1, sides || 7); return o; };
    o.disc = function (x, y, z, r, d, col, sides, r2) { K.cyl(r, r2 === undefined ? r : r2, d, sides || 20, col, X(x), Y(y), z, Math.PI / 2); return o; };           // faces us
    o.can = function (x, y, z, r1, r2, h, col, sides, sz) { K.add(new T.CylinderGeometry(r1, r2, h, sides || 18), paint(col, h), X(x), Y(y - h / 2), z, 0, 0, 0, 1, 1, sz || 1); return o; };   // stands on y; r1 top
    o.plate = function (pts, z, d, col) { K.plate(pts.map(function (p) { return [X(p[0]), Y(p[1])]; }), d, col, 0, 0, z); return o; };
    o.cone = function (x, y, z, r, h, col, rx, rz) { K.cone(r, h, 9, col, X(x), Y(y), z, rx || 0, 0, rz || 0); return o; };
    o.ring = function (x, y, z, r, t, col, rx) { K.add(new T.TorusGeometry(r, t, 7, 22), col, X(x), Y(y), z, rx || 0); return o; };
    o.star = function (x, y, z, r, col, d) { var a = [], i; for (i = 0; i < 10; i++) a.push([x + Math.sin(i * Math.PI / 5) * r * (i % 2 ? 0.48 : 1), y - Math.cos(i * Math.PI / 5) * r * (i % 2 ? 0.48 : 1)]); return o.plate(a, z, d || 3, col || 0xffd23e); };
    o.heart = function (x, y, z, r, col, d) { var a = [], i, t; for (i = 0; i < 20; i++) { t = i * Math.PI / 10; a.push([x + Math.pow(Math.sin(t), 3) * r, y - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 * r]); } return o.plate(a, z, d || 3, col || 0xff5470); };
    o.puff = function (list, z, col, d) { list.forEach(function (q) { o.ball(q[0], q[1], z, q[2], q[2], d || q[2] * 0.7, col, 12); }); return o; };
    o.soft = function (x, y, z, w, h, dark, flat, col) { var m = shade(w, h, dark, col); m.position.set(X(x), Y(y), z); if (flat) m.rotation.x = -Math.PI / 2; o.g.add(m); return o; };   // a soft shadow, or a pool of light
    o.shine = function (f) { var K2 = K; K = o.k = F.kit(); f(o); o.g.add(K.mesh(F.glow)); K = o.k = K2; return o; };   // parts that give light
    o.done = function () { o.g.add(K.mesh()); return o.g; };
    return o;
  }
  var blur = null;
  function shade(w, h, dark, col) {
    if (!blur) { blur = document.createElement('canvas'); blur.width = blur.height = 64; var c = blur.getContext('2d'), g = c.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.45, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
    return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map: new T.CanvasTexture(blur), color: col === undefined ? 0x2a1638 : col, transparent: true, opacity: dark, depthWrite: false}));
  }
  function sky(list) { // colors from top to bottom
    var c = document.createElement('canvas'), x, g, t; c.width = 4; c.height = 256; x = c.getContext('2d'); g = x.createLinearGradient(0, 0, 0, 256); list.forEach(function (q) { g.addColorStop(q[0], q[1]); }); x.fillStyle = g; x.fillRect(0, 0, 4, 256); t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  }
  // a long lens: at depth 0 one unit is one unit of the drawing, and the floor is on the drawing's floor
  function lens(box, mid, floor, up, fov) { fov = fov || 11; var h = box[3], far = h / 2 / Math.tan(fov * Math.PI / 360), cam = new T.PerspectiveCamera(fov, box[2] / h, far / 8, far * 6), cx = box[0] + box[2] / 2 - mid, cy = floor - box[1] - h / 2, r = up * Math.PI / 180; cam.position.set(cx, cy + Math.sin(r) * far, Math.cos(r) * far); cam.lookAt(cx, cy, 0); return cam; }

  // ---------- photos ----------
  var shot = {}, num = {}, over = {}, n = 0, line = [], busy = false, off = false, serial = 0;
  function scrub(o) { o.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material && m.material !== F.mat && m.material !== F.flat && m.material !== F.glow && !m.material.keep) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); if (o.background && o.background.dispose) o.background.dispose(); }
  function image(s) { return '<image href="' + s.url + '" x="' + s.box[0] + '" y="' + s.box[1] + '" width="' + s.box[2] + '" height="' + s.box[3] + '"' + (s.cover ? ' preserveAspectRatio="none"' : '') + '/>'; }
  function ready(q) { return shot[q] && !shot[q].bad && (!shot[q].pair || (num[shot[q].pair] && shot[num[shot[q].pair]] && !shot[num[shot[q].pair]].bad)); }
  function show(q) { var l = document.querySelectorAll('[data-h3="' + q + '"]'), i, id; if (!ready(q)) return; for (i = 0; i < l.length; i++) { id = l[i].getAttribute('data-h3o'); l[i].innerHTML = image(shot[q]) + (id && over[id] ? over[id]() : ''); l[i].removeAttribute('data-h3'); if (id) delete over[id]; } }
  function pump() {
    if (busy || off || !line.length) return; if (document.hidden) return void setTimeout(pump, 800); var i, j = 0, s, scene, cam, g;
    for (i = 0; i < line.length; i++) if (document.querySelector('[data-h3="' + num[line[i].key] + '"]')) { j = i; break; }
    s = line.splice(j, 1)[0]; busy = true; scene = new T.Scene(); // what's on the screen goes first
    try { g = s.make(scene); if (g && g.isObject3D) scene.add(g); if (!s.lit) F.light(scene, 0xffffff, 0xa39abf, 1.95, -0.45, 0.75, 1.5, 1.95); cam = s.cam || lens(s.box, s.mid, s.floor, s.up, s.fov); }
    catch (e) { if (window.console) console.warn('3D ' + s.key, e.message); shot[num[s.key]] = {bad: true}; busy = false; scrub(scene); return void setTimeout(pump, 20); }
    P3.print(scene, cam, Math.round(s.box[2] * s.px), Math.round(s.box[3] * s.px), s.solid ? 'image/jpeg' : 'image/webp', function (url) {
      busy = false; if (window.P3LOG) window.P3LOG.push(s.key + ' ' + P3.last.calls + ' steps ' + P3.last.triangles + ' triangles'); if (!url) { off = !P3.on || !!(P3.canvas && P3.canvas().getContext('webgl2') && P3.canvas().getContext('webgl2').isContextLost()); shot[num[s.key]] = {bad: true}; }
      else { shot[num[s.key]] = {url: url, box: s.box, pair: s.pair, cover: s.solid}; if (s.got) s.got(url); show(num[s.key]); if (s.pair && num[s.pair]) show(num[s.pair]); }
      scrub(scene); setTimeout(pump, 20);
    });
  }
  function want(s) { var q = has(num, s.key) ? num[s.key] : (num[s.key] = ++n); if (!has(shot, q)) { shot[q] = null; line.push(s); setTimeout(pump, 20); } return q; }
  function answer(svg, s) { // svg: the plain drawing. s: the photo, and s.over() what goes on top of it
    if (!s || off) return svg; if (s.see) svg = svg.replace('<svg', '<svg overflow="visible" style="overflow:visible"'); var q = want(s), id; if (shot[q] && shot[q].bad) return svg;
    if (ready(q)) return svg.replace(/^(<svg[^>]*>)[\s\S]*<\/svg>$/, function (all, head) { return head + image(shot[q]) + (s.over ? s.over() : '') + '</svg>'; });
    if (s.over) { id = 'o' + (++serial); over[id] = s.over; if (serial > 40) delete over['o' + (serial - 40)]; } return svg.replace('<svg', '<svg data-h3="' + q + '"' + (id ? ' data-h3o="' + id + '"' : ''));
  }
  function swap(name, spec) { var flat = A[name]; if (!flat) return; A[name] = function () { var s = flat.apply(A, arguments), m = null; if (off || typeof s !== 'string' || s.slice(0, 4) !== '<svg') return s; try { m = spec.apply(null, arguments); } catch (e) { m = null; } return answer(s, m); }; }
  function inset(svg, x, y, w, h) { return svg.replace(/^<svg/, '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"'); }   // a picture inside a picture; it still turns into its own photo by itself

  // ---------- the furniture ----------
  var WOOD = 0xc98a4d, DARK = 0xa8672f, CREAM = 0xfff3d6, SUN = 0xffd23e, FUR = {};
  FUR.door = {w: 120, h: 190, floor: 186, up: 8, box: [-14, -6, 148, 206], key: function (o) { return o.rained ? 'rain' : o.half ? 'late' : 'day'; }, make: function (o) {
    var d = desk(60, 186), sky1 = o.rained ? 0xa9bccb : o.half ? 0xffc56b : 0x8fdcff;
    d.soft(63, 96, -3, 146, 208, 0.34).soft(60, 186, 14, 150, 44, 0.4, 1);
    d.box(6, 4, 108, 14, 0, 16, CREAM, 4).box(6, 6, 14, 180, 0, 14, CREAM, 4).box(100, 6, 14, 180, 0, 14, CREAM, 4).box(18, 15, 84, 170, -4, 11, 0xff6b52, 3);
    d.box(27, 28, 66, 56, 4, 7, CREAM, 22).shine(function (q) { q.plate([[34, 80], [34, 52], [38, 42], [47, 36], [60, 34], [73, 36], [82, 42], [86, 52], [86, 80]], 11.4, 1, function (x, y) { return F.mix(0xffffff, sky1, (y - 100) / 46); }); if (!o.half && !o.rained) q.puff([[52, 62, 6], [60, 58, 8], [69, 62, 6]], 12, 0xffffff, 1.5); if (o.half && !o.rained) q.disc(68, 64, 12.4, 9, 1, 0xff7a4d); if (o.rained) q.puff([[52, 54, 6], [60, 50, 8], [69, 54, 6]], 12, 0x7f90a8, 1.5); });
    d.box(57.5, 32, 5, 50, 9, 6, CREAM, 1.5).box(32, 56, 56, 5, 9, 6, CREAM, 1.5);
    [[28, 98], [64, 98]].forEach(function (q) { d.box(q[0], q[1], 28, 64, 5, 4, 0xd9472f, 4).box(q[0] + 4, q[1] + 4, 20, 56, 7, 4, 0xff8068, 3); });
    d.ball(93, 93, 15, 6, 6, 6, SUN).disc(93, 93, 9, 5, 5, 0xdba100);
    d.k.box(108, 5, 34, function (x, y, z, m) { return m > 0.5 ? 0x4cc454 : 0x2a8036; }, 0, 2.5, 34); d.k.box(90, 1.4, 4, 0xa6f09a, 0, 5.4, 27); d.k.box(90, 1.4, 4, 0xa6f09a, 0, 5.4, 41); return d.done();
  }};
  FUR.closet = {w: 130, h: 190, floor: 184, up: 8, box: [-20, -24, 170, 224], key: function (o) { return o.color || 'blue'; }, make: function (o) {
    var d = desk(65, 184), c = k.CLOTH[o.color] || k.CLOTH.blue, a = hex(c[0]);
    function shirt(x, y, w, h, col, z) { d.rod([[x, y - 5, z], [x, y + 2, z]], 1.2, 0xc9cdd8).box(x - w / 2, y, w, h, z - 6, 12, col, 6).box(x - w / 2 - 6, y + 2, 12, 24, z - 5, 10, F.shade(col, 0.93), 5, 0.3).box(x + w / 2 - 6, y + 2, 12, 24, z - 5, 10, F.shade(col, 0.93), 5, -0.3).ball(x, y + 1, z + 4, 6, 3.5, 3, F.shade(col, 0.6), 8); }
    function shoe(x, col) { d.box(x, 158, 30, 8, 18, 14, 0xffffff, 3).ball(x + 19, 157, 25, 10, 6, 7, col, 10).box(x + 1, 148, 15, 13, 19, 12, col, 4); }
    d.soft(67, 100, -3, 176, 200, 0.36).soft(65, 184, 22, 190, 56, 0.42, 1);
    d.slab(8, 26, 114, 154, 0, 4, function (x, y) { return F.mix(0x5a3a22, 0x86582f, y / 154 + 0.5); }).box(4, 22, 9, 162, 0, 40, WOOD, 3).box(117, 22, 9, 162, 0, 40, WOOD, 3).box(4, 168, 122, 16, 0, 42, DARK, 3).box(-3, 14, 136, 14, 0, 46, 0xd99a5b, 5);
    d.rod([[12, 44, 20], [118, 44, 20]], 2.2, 0xd8dbe6); shirt(38, 52, 25, 64, a, 20); shirt(66, 52, 25, 70, SUN, 21); shirt(94, 52, 23, 58, 0xff74b1, 20); d.star(66, 90, 28, 9, 0xffffff, 2); shoe(28, 0xffffff); shoe(70, a);
    // the doors stand open, toward us
    [[2, -1], [128, 1]].forEach(function (q) { var x = q[0] + q[1] * 5 - 65; d.k.add(rounded(26, 148, 5, 3), paint(WOOD, 148), x, 90, 50, 0, q[1] * 1.27, 0); d.k.add(rounded(17, 58, 4, 3), paint(0xdda05f, 58), x + q[1] * 1.5, 122, 51.5, 0, q[1] * 1.27, 0); d.k.add(rounded(17, 58, 4, 3), paint(0xdda05f, 58), x + q[1] * 1.5, 54, 51.5, 0, q[1] * 1.27, 0); d.ball(q[0] + q[1] * -2, 96, 62, 3.4, 3.4, 3.4, SUN); });
    d.box(40, -9, 34, 23, 8, 28, 0xff8c21, 3).box(37, -14, 40, 9, 5, 34, 0xffb03b, 3).ball(98, 3, 22, 12, 12, 12, function (x, y) { return Math.abs(y - 0.35) < 0.14 || Math.abs(y + 0.35) < 0.14 ? 0xffffff : 0x5fe0c8; }, 18); return d.done();
  }};
  function frog(d, x, y, z, s) { d.ball(x, y - 13 * s, z, 18 * s, 14 * s, 15 * s, 0x4cc454, 16).ball(x, y - 9 * s, z + 5 * s, 13 * s, 9 * s, 11 * s, 0xa6f09a, 12); [-1, 1].forEach(function (i) { d.ball(x + i * 9 * s, y - 27 * s, z + 5 * s, 6.5 * s, 6.5 * s, 6 * s, 0x4cc454, 10).ball(x + i * 9 * s, y - 27 * s, z + 9 * s, 4.6 * s, 4.6 * s, 4 * s, 0xffffff, 10).ball(x + i * 8.4 * s, y - 26.6 * s, z + 12.6 * s, 2.1 * s, 2.3 * s, 1.4 * s, 0x1d1626, 8).ball(x + i * 14 * s, y - 15 * s, z + 13 * s, 2.6 * s, 2 * s, 1.5 * s, 0xff9dc0, 6).ball(x + i * 14 * s, y - 4 * s, z + 8 * s, 7 * s, 4 * s, 8 * s, 0x3fae48, 8); }); d.rod([[x - 9 * s, y - 16 * s, z + 14.6 * s], [x, y - 12 * s, z + 16.5 * s], [x + 9 * s, y - 16 * s, z + 14.6 * s]], 1.1 * s, 0x1d1626, 6, 5); }
  FUR.bed = {w: 240, h: 160, floor: 152, up: 15, box: [-12, -14, 264, 182], key: function () { return ''; }, make: function () {
    var d = desk(120, 152); d.soft(120, 152, 34, 300, 130, 0.45, 1);
    d.box(8, 24, 20, 128, -8, 86, DARK, 8).ball(18, 22, -2, 10, 10, 10, SUN).ball(18, 22, 72, 10, 10, 10, SUN).box(212, 66, 18, 86, -8, 86, DARK, 8).ball(221, 64, -2, 9, 9, 9, SUN).ball(221, 64, 72, 9, 9, 9, SUN);
    d.box(26, 104, 188, 26, -4, 78, WOOD, 4).box(27, 78, 186, 32, -2, 74, 0xfffaf0, 9);
    d.box(33, 54, 60, 28, 4, 60, 0xffffff, 12).box(94, 68, 118, 52, -5, 82, 0x7a4bd0, 12).box(90, 64, 34, 58, -6, 85, 0xc79af2, 12);
    [[144, 90, 8], [172, 104, 10], [192, 84, 7], [152, 112, 6], [198, 110, 6]].forEach(function (q) { d.star(q[0], q[1], 78, q[2], SUN, 2); }); [[150, 20], [180, 44], [196, 14], [140, 50]].forEach(function (q) { d.k.cyl(5, 5, 1.5, 5, SUN, q[0] - 120, 84.6, q[1]); });
    frog(d, 62, 57, 36, 1.05); return d.done();
  }};
  FUR.shelf = {w: 180, h: 130, floor: 124, up: 4, box: [-10, -8, 200, 148], key: function () { return ''; }, make: function () {
    var d = desk(90, 124), i; d.soft(93, 74, -3, 214, 156, 0.36);
    d.slab(10, 8, 160, 112, 0, 3, function (x, y) { return F.mix(0xb8763c, 0xdda366, y / 112 + 0.5); }).box(5, 4, 11, 118, 0, 30, 0xffe0a8, 3).box(164, 4, 11, 118, 0, 30, 0xffe0a8, 3).box(2, 0, 176, 11, 0, 33, 0xffe9c0, 4).box(1, 56, 178, 12, 0, 34, DARK, 3).box(1, 112, 178, 13, 0, 34, DARK, 3);
    return d.done();
  }, over: function (o) { // the kid's own things stand on the photo
    var t = o.things || [], s = '', i, x; for (i = 0; i < 8; i++) { x = 16 + i % 4 * 38; s += t[i] ? inset(A.thing(t[i]), x, i < 4 ? 19 : 75, 36.5, 36.5) : '<rect x="' + (x + 6) + '" y="' + (i < 4 ? 25 : 81) + '" width="24" height="27" rx="7" fill="#fff" fill-opacity=".14" stroke="#7a4a24" stroke-width="2.500" stroke-dasharray="5 6"/>'; } return s;
  }};
  var AT = [[8, 14, 0.22, -3, 0xff5fa2], [66, 6, 0.23, 2, 0x1fb8ae], [124, 16, 0.21, 4, 0xff8c21]];
  FUR.friends = {w: 180, h: 130, floor: 124, up: 0, box: [-8, -8, 196, 146], key: function (o) { return Math.min(3, (o.looks || []).length); }, make: function (o) {
    var d = desk(90, 124), l = Math.min(3, (o.looks || []).length); d.rod([[2, 10, 3], [50, 19, 3], [90, 20, 3], [130, 17, 3], [178, 8, 3]], 1.3, 0xb9763d, 14, 5).ball(3, 10, 3, 3, 3, 3, SUN).ball(177, 8, 3, 3, 3, 3, SUN);
    AT.forEach(function (a, i) { var w = 240 * a[2], h = 332 * a[2] + 4, cx = a[0] + w / 2, q = desk(cx, a[1]), g, m; q.soft(cx + 2, a[1] + h / 2 + 14, -2, w + 24, h + 44, 0.34); q.box(a[0] - 4, a[1], w + 8, h + 24, 0, 4, 0xffffff, 3).slab(a[0], a[1] + 5, w, h, 3.4, 1, i < l ? function (x, y) { return F.mix(0xdff6ff, 0x9fdcff, y / h + 0.5); } : 0xe4e0ea).heart(cx, a[1] + h + 14, 5, 5.4, a[4], 3).box(cx - 5, a[1] - 8, 10, 16, 2, 7, SUN, 2); g = q.done(); g.rotation.z = -a[3] * Math.PI / 180; g.position.set(cx - 90, 124 - a[1], 4 + i); d.g.add(g); }); return d.done();
  }, over: function (o) {
    var l = o.looks || []; return AT.map(function (a, i) { var w = 240 * a[2], h = 332 * a[2] + 4; return k.g('rotate(' + a[3] + ' ' + k.n1(a[0] + w / 2) + ' ' + a[1] + ')', l[i] ? inset(A.person(l[i], ['happy', 'laughing', 'happy'][i]), a[0], a[1] + 9, w, 312 * a[2]).replace(/style="overflow:visible;clip-path:inset\([^)]*\)"/, 'overflow="hidden"') : '<text x="' + k.n1(a[0] + w / 2) + '" y="' + (a[1] + 54) + '" text-anchor="middle" font-family="inherit" font-weight="900" font-size="38" fill="#8b90a3">?</text>'); }).join('');
  }};
  FUR.calendar = {w: 120, h: 130, floor: 124, up: 0, box: [-8, -8, 136, 146], key: function () { return ''; }, make: function () {
    var d = desk(60, 124), i; d.soft(63, 74, -3, 136, 146, 0.36); d.box(10, 17, 104, 108, 0, 4, 0xd9d5e2, 5).box(9, 15, 104, 108, 3, 4, 0xeeeaf2, 5).box(8, 13, 104, 108, 6, 4, 0xffffff, 5).box(6, 11, 108, 34, 7, 8, 0xea4335, 6);
    for (i = 0; i < 4; i++) d.rod([[28 + i * 21.5, 22, 15], [28 + i * 21.5, 12, 20], [28 + i * 21.5, 5, 12], [28 + i * 21.5, 9, 4]], 2.2, 0xd8dbe6, 6, 6); d.star(98, 109, 12, 11, SUN, 4); for (i = 0; i < 4; i++) d.slab(22 + i * 14, 108, 8, 5, 10, 1, 0xc9cdd8); return d.done();
  }, over: function (o) { return '<text x="60" y="41" text-anchor="middle" font-family="inherit" font-weight="900" font-size="20" fill="#fff">DAY</text><text x="60" y="' + (o.day > 99 ? 90 : 96) + '" text-anchor="middle" font-family="inherit" font-weight="900" font-size="' + (o.day > 99 ? 42 : 54) + '" fill="#1d1626">' + (o.day || 1) + '</text>'; }};
  function hill(d, a, b, mid, wide, high, z, col) { var l = [[a, 122]], i, x; for (i = 0; i <= 14; i++) { x = a + (b - a) * i / 14; l.push([x, 118 - high * Math.max(0, 1 - Math.pow((x - mid) / wide, 2))]); } l.push([b, 122]); d.plate(l, z, 3, col); }   // stays inside the window
  FUR.window = {w: 150, h: 140, floor: 134, up: 3, box: [-14, -10, 178, 164], key: function (o) { return o.rained ? 'rain' : o.half ? 'late' : 'day'; }, make: function (o) {
    var d = desk(75, 134), late = o.half && !o.rained, wet = o.rained, i; d.soft(77, 74, -30, 180, 156, 0.3);
    d.shine(function (q) { q.plate([[12, 12], [138, 12], [138, 122], [12, 122]], -26, 1, function (x, y) { return F.mix(wet ? 0xc7d4de : late ? 0xffe9a8 : 0xd8f4ff, wet ? 0x8fa2b4 : late ? 0xff9f5a : 0x5fc4f5, (y - 12) / 110); }); if (late) q.disc(104, 78, -24, 17, 2, 0xff6b52).disc(104, 78, -25, 23, 1, 0xffb46b); else if (!wet) q.disc(44, 42, -24, 14, 2, SUN); });
    if (wet) d.puff([[46, 42, 10], [58, 36, 13], [72, 42, 10], [92, 38, 10], [106, 32, 13], [120, 38, 10]], -22, 0x7f90a8, 3); else d.puff(late ? [[34, 40, 5], [44, 37, 7], [54, 40, 5]] : [[90, 44, 8], [102, 38, 11], [115, 44, 8]], -22, late ? 0xffe0c0 : 0xffffff, 3);
    hill(d, 12, 138, 60, 74, 22, -20, late ? 0x4fae5a : 0x7ad86f); hill(d, 12, 138, 120, 60, 18, -17, late ? 0x3f9a4c : 0x55bf55); d.box(95, 84, 27, 20, -12, 8, CREAM, 2).plate([[89, 87], [108, 69], [127, 87]], -7, 12, 0xea4335); d.shine(function (q) { q.slab(104, 91, 8, 9, -4, 1, late ? SUN : 0x9fdcff); if (wet) for (i = 0; i < 13; i++) q.rod([[22 + i * 9, 58 + i * 17 % 40, -3], [19 + i * 9, 70 + i * 17 % 40, -3]], 1, 0xe2f0ff); });
    d.box(7, 7, 136, 10, -4, 12, 0xffffff, 3).box(7, 116, 136, 10, -4, 12, 0xffffff, 3).box(7, 7, 9, 118, -4, 12, 0xffffff, 3).box(134, 7, 9, 118, -4, 12, 0xffffff, 3).box(71, 12, 7, 108, -3, 8, 0xffffff, 2).box(12, 62, 126, 7, -3, 8, 0xffffff, 2).box(0, 121, 150, 12, -4, 26, CREAM, 4);
    for (i = 0; i < 5; i++) [0, 1].forEach(function (s) { var x = 6 + i * 9, f = function (q) { return s ? 150 - q : q; }; d.rod([[f(x), 8, 12], [f(x * 0.86), 50, 13 + i % 2 * 4], [f(4 + i * 2.6), 102 - i * 5, 12]], [7, 4.4], i % 2 ? 0xffd23e : 0xffe07a, 8, 7); });
    d.rod([[-4, 8, 14], [154, 8, 14]], 3.4, DARK).ball(-5, 8, 14, 6, 6, 6, SUN).ball(155, 8, 14, 6, 6, 6, SUN); return d.done();
  }};
  FUR.album = {w: 130, h: 100, floor: 98, up: 18, box: [-10, -6, 150, 114], key: function (o) { return o.photos ? 'full' : 'new'; }, make: function (o) {
    var d = desk(65, 98), b, i; d.soft(65, 98, 14, 160, 70, 0.42, 1);
    [[22, 0], [108, 0], [22, 40], [108, 40]].forEach(function (q) { d.k.cyl(4, 3, 34, 9, DARK, q[0] - 65, 17, q[1] - 6); }); d.k.add(rounded(122, 11, 60, 4), paint(WOOD, 11), 0, 37, 14);
    b = desk(65, 60); b.box(14, 10, 50, 52, 0, 5, 0x8e52d6, 4, 0).box(66, 10, 50, 52, 0, 5, 0x8e52d6, 4, 0).box(18, 13, 47, 46, 4, 5, 0xfffaf0, 3, 0.02).box(65, 13, 47, 46, 4, 5, 0xfffaf0, 3, -0.02).slab(64.2, 13, 1.6, 46, 9, 0.6, 0xc9b9a0);
    [[29, 19, 0.1, 0x8fdcff], [77, 19, -0.12, 0xffe07a]].forEach(function (q, j) { b.box(q[0], q[1], 24, 28, 8.6, 1.6, 0xffffff, 1, q[2]).box(q[0] + 3, q[1] + 3, 18, 16, 9.8, 1, q[3], 0.6, q[2]); if (o.photos) b.ball(q[0] + 12, q[1] + 10, 11, 4, 4.4, 1, j ? 0x7c4c33 : 0xc18753, 8).box(q[0] + 6, q[1] + 14, 12, 5, 10.6, 1, j ? 0xff74b1 : 0x1fb8ae, 2); }); b.heart(58, 52, 10, 4, 0xff5470, 2).star(72, 52, 10, 4.500, SUN, 2);
    b = b.done(); b.rotation.x = -0.62; b.position.set(0, 44, 26); d.g.add(b); d.k.box(64, 14, 20, DARK, 0, 48, 4); return d.done();
  }};
  function room(name, o) { var f = FUR[name]; o = o || {}; if (!f) return null; return {key: 'room:' + name + ':' + f.key(o), box: f.box, mid: f.w / 2, floor: f.floor, up: f.up, px: 2.3, make: function () { return f.make(o); }, over: f.over && function () { return f.over(o); }}; }

  // ---------- the room itself: wall, floor and rug, one photo for this screen ----------
  var wall = {key: '', url: ''};
  function boards(K, w, hy, floor, deep, far) { // planks that run toward us
    var i, m = Math.ceil(w / 46) + 8, a = [0xdda062, 0xd2935a, 0xe0a86c, 0xcc8c50], q = 46; for (i = -m; i < m; i++) K.box(q - 1.4, 2, deep, a[(i * 7 + 7000) % 4], i * q + q / 2, floor - 1, deep / 2); K.box(w * 3, 1, deep, 0x9a6332, 0, floor - 2.4, deep / 2);
  }
  function shell(r, plan, late, wet, w, h) {
    var fl = parseFloat(r.style.getPropertyValue('--floor')) || h * 0.6, hy = Math.min(fl * 0.3, fl - h * 0.4), D = h * 2.4, H2 = 2 * (h - hy), cam = new T.PerspectiveCamera(2 * Math.atan(H2 / 2 / D) * 180 / Math.PI, w / h, D / 20, D * 3), e = fl - hy, deep = D * (1 - e / (h - hy)) + 60, key = [w, h, plan, late, wet].join();
    cam.position.set(0, 0, D); cam.setViewOffset(w, H2, 0, H2 / 2 - hy, w, h); // eyes level, looking from higher up: straight walls and a floor that comes toward us
    if (wall.key === key) return; wall.key = key;
    function z(y) { return D * (1 - e / (y - hy)); }
    want({key: 'shell:' + key, box: [0, 0, w, h], cam: cam, px: Math.min(1.5, window.devicePixelRatio || 1, Math.sqrt(1300000 / (w * h))), solid: true, lit: true, make: function (scene) {
      var K = F.kit(), i, s = 34, m = Math.ceil(w / s / 2) + 1, top = hy + 20, c1 = late ? 0xffcfa6 : wet ? 0xf3d8c6 : 0xffdfc0, c2 = late ? 0xffbd8a : wet ? 0xe9c8b2 : 0xffd0a4, hero = r.querySelector('.s-hero'), bx, by, bw, zz, q = null, l; F.light(scene, 0xffffff, 0xb89a90, 2.1, -0.4, 0.8, 0.9, 1.3);
      for (i = -m; i <= m; i++) K.add(new T.PlaneGeometry(s, top + e, 1, 6), (function (c) { return function (x, y) { var t = y / (top + e) + 0.5; return F.shade(c, t < 0.18 ? 0.93 + t * 0.4 : t > 0.85 ? 1 - (t - 0.85) * 0.6 : 1); }; })(i % 2 ? c1 : c2), i * s, (top - e) / 2, 0);
      for (i = -m; i <= m; i++) K.ball(2.2, i % 2 ? 0xffffff : 0xffe9cf, i * s, -e + 60 + (i * 53 + 5300) % Math.max(60, Math.round(e + hy - 80)), 0.4, 1, 1, 0.3, 6);   // little dots on the paper
      K.box(w * 1.4, 15, 7, paint(CREAM, 15, 0.92, 1.03), 0, -e + 7.5, 3.5); K.box(w * 1.4, 4, 10, 0xffffff, 0, -e + 16, 5); K.box(w * 1.4, 9, 10, 0xfffaf0, 0, hy - 3, 5);
      boards(K, w, hy, -e, deep, D);
      l = shade(w * 1.3, 90, 0.4); l.rotation.x = -Math.PI / 2; l.position.set(0, -e + 1, 6); scene.add(l); // where the wall meets the floor
      if (hero && plan !== 'line') { bx = hero.offsetLeft + hero.offsetWidth / 2; by = Math.min(h - 6, hero.offsetTop + hero.offsetHeight - 26); bw = plan === 'tall' ? hero.offsetWidth * 0.66 : hero.offsetWidth * 0.72; zz = z(by); q = (D - zz) / D; bx = (bx - w / 2) * q; bw *= q;
        [[1, 0x1fb8ae, 3], [0.86, 0xfff3d6, 3.6], [0.8, 0x5fd6cc, 4.2], [0.46, 0xffffff, 4.8], [0.4, 0x8ff3ea, 5.4]].forEach(function (a) { K.add(new T.CylinderGeometry(bw * a[0], bw * a[0], 3, 40), a[1], bx, -e + a[2] - 1.5, zz, 0, 0, 0, 1, 1, 0.8); }); }
      if (plan !== 'line' && !wet) { i = r.querySelector('.s-window'); if (i) { l = shade(i.offsetWidth * 1.7, 260, 0.34, late ? 0xffb35c : 0xfff2b0); l.rotation.x = -Math.PI / 2; l.position.set((i.offsetLeft + i.offsetWidth / 2 - w / 2) * 1.05 + 30, -e + 2, deep * 0.3); l.material.opacity = 0.42; scene.add(l); } }
      scene.background = new T.Color(c1); scene.add(K.mesh());
    }, got: function (url) { if (wall.key !== key) return URL.revokeObjectURL(url); if (wall.url) URL.revokeObjectURL(wall.url); wall.url = url; delete shot[num['shell:' + key]]; hang(document.querySelector('.hm-room')); }});
  }
  function hang(r) { if (!r || !wall.url) return; r.style.background = '#ffd9b8 url(' + wall.url + ') 0 0 / 100% 100% no-repeat'; r.classList.add('h3'); }
  function dress() { var r = document.querySelector('.hm-room'), st = window.LRPG_UI.st, w, h; if (!r || off) return; w = r.clientWidth; h = r.clientHeight; if (!w || !h) return; var kk = [w, h, r.getAttribute('data-plan'), !!st.half, !!(st.festival || {}).rained]; if (wall.key === kk.join()) return hang(r); shell(r, kk[2], kk[3], kk[4], w, h); }

  // ---------- nights ----------
  function night(key, box, mid, floor, up, make, px, more) { var s = {key: key, box: box, mid: mid, floor: floor, up: up, px: px || 2, make: make}, q; for (q in more || {}) s[q] = more[q]; return s; }
  function popcorn(d, x, y, z) { var i; d.k.add(new T.CylinderGeometry(27, 20, 32, 4, 1), 0xffffff, x - 180, 170 - y - 16, z, 0, Math.PI / 4, 0); for (i = 0; i < 4; i++) d.box(x - 17.5 + i * 10, y - 32, 5, 32, z + 16.4, 2.2, 0xea4335, 1); d.puff([[x - 16, y - 34, 7], [x - 6, y - 40, 9], [x + 7, y - 40, 9], [x + 17, y - 34, 7], [x, y - 33, 9]], z, 0xfff3c2, 8).puff([[x - 9, y - 36, 5], [x + 9, y - 35, 5.500]], z + 9, 0xffe07a, 4); }
  var NIGHT = {
    couchBack: function () { return night('couchBack', [0, 10, 360, 160], 180, 170, 6, function () { var d = desk(180, 170); d.box(32, 32, 152, 124, -30, 34, 0x46aaa3, 26).box(176, 32, 152, 124, -30, 34, 0x46aaa3, 26); [[108, 78], [252, 78]].forEach(function (q) { d.ball(q[0], q[1], 5, 4, 4, 2, 0x2c7c77, 8); }); return d.done(); }); },
    couchFront: function () { return night('couchFront', [-20, 60, 400, 116], 180, 170, 8, function () {
      var d = desk(180, 170); d.soft(180, 168, 40, 400, 60, 0.4, 1).box(28, 124, 154, 38, -10, 52, 0x62cdc3, 14).box(178, 124, 154, 38, -10, 52, 0x62cdc3, 14).box(6, 84, 44, 80, -26, 74, 0x46aaa3, 19).box(310, 84, 44, 80, -26, 74, 0x46aaa3, 19).box(40, 158, 280, 10, -10, 44, DARK, 3);
      d.k.add(rounded(250, 30, 14, 13), paint(0xff74b1, 30), 0, 36, 42, -0.25); [122, 128].forEach(function (y, j) { d.rod([[62, y + 9, 52 - j], [120, y + 7, 54 - j], [180, y + 8, 54 - j], [240, y + 7, 54 - j], [298, y + 9, 52 - j]], 2, 0xffd0e4, 10, 5); }); popcorn(d, 180, 146, 66); return d.done(); }); },
    bedBack: function () { return night('bedBack', [30, 0, 300, 170], 180, 170, 6, function () { var d = desk(180, 170); d.box(56, 14, 248, 154, -26, 18, WOOD, 34).box(76, 32, 208, 60, -10, 6, 0xdda05f, 20).ball(56, 32, -14, 12, 12, 12, SUN).ball(304, 32, -14, 12, 12, 12, SUN).box(86, 68, 188, 66, -8, 34, 0xffffff, 26).ball(180, 104, 22, 58, 22, 8, 0xeef0f8, 14); return d.done(); }); },
    bedFront: function () { return night('bedFront', [28, 92, 304, 84], 180, 174, 10, function () {
      var d = desk(180, 174), i; d.soft(180, 174, 40, 330, 60, 0.4, 1).box(40, 110, 280, 70, -10, 62, 0x6f56d9, 18).box(37, 104, 286, 26, -12, 68, 0xbfeaff, 12); for (i = 0; i < 7; i++) d.ball(60 + i * 40, 130, 46, 20, 7, 10, 0xcdf0ff, 10); [[92, 156, 9], [150, 160, 7], [210, 156, 9], [270, 160, 7]].forEach(function (q) { d.star(q[0], q[1], 52, q[2], SUN, 3); }); return d.done(); }); },
    sleepMask: function () { return night('sleepMask', [30, 96, 180, 76], 120, 134, 3, function () {
      var d = desk(120, 134); d.rod([[47, 134, -20], [64, 130, 14], [90, 128, 24], [150, 128, 24], [176, 130, 14], [193, 134, -20]], 7, 0x6f56d9, 16, 6); [-1, 1].forEach(function (i) { d.ball(120 + i * 31, 134, 24, 32, 27, 11, 0x9a78f5, 18).rod([[120 + i * 31 - 13, 135, 35], [120 + i * 31, 142, 36.5], [120 + i * 31 + 13, 135, 35]], 2.8, 0x2a1a5e, 8, 6).ball(120 + i * 40, 120, 32, 6, 4, 2, 0xc7b2ff, 8); }); d.box(108, 116, 24, 20, 18, 12, 0x9a78f5, 8); return d.done(); }, 2.2); },
    clockFace: function () { return night('clockFace', [0, 0, 200, 220], 100, 214, 0, function () {
      var d = desk(100, 214), i, a, q; [-1, 1].forEach(function (s) { d.rod([[100 + s * 46, 184, 0], [100 + s * 62, 210, 6]], [9, 7], 0xff8c21).ball(100 + s * 63, 211, 7, 9, 6, 9, 0xff8c21); q = 100 + s * 44; d.k.add(new T.SphereGeometry(27, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), function (x, y) { return F.mix(0xe0a800, 0xffe07a, y / 27); }, q - 100, 214 - 40, 0, 0, 0, -s * 0.56); d.k.ball(5, 0xff8c21, q - 100 + s * 15, 214 - 13, 0); }); d.box(92, 6, 16, 26, -6, 12, 0xff8c21, 4).ball(100, 8, 0, 10, 7, 8, 0xff8c21);
      d.k.add(new T.CylinderGeometry(84, 88, 40, 44), function (x, y, z) { return F.mix(0xb82a22, 0xff5a48, -z / 176 + 0.6); }, 0, 98, -4, Math.PI / 2); d.k.add(new T.TorusGeometry(77, 9, 10, 44), 0xff5a48, 0, 98, 16); d.disc(100, 116, 13, 72, 8, function (x, y, z) { return F.mix(0xf0e4cf, 0xfffcf4, -z / 144 + 0.5); }, 44);
      for (i = 0; i < 12; i++) { a = i * Math.PI / 6; q = i % 3 ? 3 : 5; d.k.box(q, i % 3 ? 9 : 16, 3, i % 3 ? 0x8b7fa8 : 0x2a1f3d, Math.sin(a) * 57, 98 + Math.cos(a) * 57, 18, 0, 0, -a); } return d.done(); }); },
    clockHand: function (long) { return night('clockHand' + !!long, [60, 40, 80, 110], 100, 214, 0, function () { var d = desk(100, 214); d.box(100 - (long ? 3.5 : 5.500), long ? 62 : 82, long ? 7 : 11, long ? 66 : 46, long ? 22 : 18, 4, 0x2a1f3d, 3); if (!long) d.ball(100, 116, 27, 9, 9, 4, SUN); return d.done(); }); },
    bigSun: function () { return night('bigSun', [0, 0, 160, 160], 80, 80, 0, function () { var d = desk(80, 80), i, a; for (i = 0; i < 12; i++) { a = i * Math.PI / 6; d.k.cone(9, 28, 8, 0xff9b2e, Math.sin(a) * 60, Math.cos(a) * 60, 0, 0, 0, -a); } d.ball(80, 80, 0, 46, 46, 30, function (x, y) { return F.mix(0xffb52e, 0xffe25e, y * 0.6 + 0.6); }, 26); [-1, 1].forEach(function (s) { d.rod([[80 + s * 13 - 7, 75, 29], [80 + s * 13 - 4, 71, 30], [80 + s * 13, 69.500, 30.500], [80 + s * 13 + 4, 71, 30], [80 + s * 13 + 7, 75, 29]], 2.5, 0x2a1f3d, 10, 6).ball(80 + s * 27, 88, 24, 7, 4.500, 3, 0xff8c5a, 8); }); d.rod([[62, 90, 27], [71, 98, 28.500], [80, 100, 29], [89, 98, 28.500], [98, 90, 27]], 2.6, 0x2a1f3d, 10, 6); return d.done(); }); },
    windowNight: function () { return night('windowNight', [0, 0, 400, 300], 200, 300, 4, function (s) { return town(s, 'night'); }, 1.7, {solid: true, lit: true}); },
    windowDay: function (rain) { return night('windowDay' + !!rain, [0, 0, 400, 300], 200, 300, 4, function (s) { return town(s, rain ? 'rain' : 'day'); }, 1.7, {solid: true, lit: true}); },
    dusk: function () { return night('dusk', [0, 0, 1200, 900], 600, 812, 7, function (s) { return walk(s, false); }, 1, {solid: true, lit: true, fov: 26, pair: 'duskLights'}); },
    duskLights: function () { return night('duskLights', [0, 0, 1200, 900], 600, 812, 7, function (s) { return walk(s, true); }, 1, {solid: true, lit: true, fov: 26, pair: 'dusk'}); }
  };
  function crescent(q, x, y, z, r, col) { var a = [], i, t; for (i = 0; i <= 14; i++) { t = -0.5 + i / 14 * 4.1; a.push([x + Math.cos(t + 0.5) * r, y + Math.sin(t + 0.5) * r]); } for (i = 14; i >= 0; i--) { t = i / 14 * 4.1; a.push([x + r * 0.36 + Math.cos(t * 0.93 + 0.14) * r * 0.76, y - r * 0.3 + Math.sin(t * 0.93 + 0.14) * r * 0.78]); } q.plate(a, z, 4, col); }
  function town(scene, when) { // the houses across the street, from the bedroom window
    var d = desk(200, 300), dark = when === 'night', wet = when === 'rain', H = [[-14, 74, 0], [58, 62, 1], [118, 76, 2], [212, 62, 3], [268, 88, 4], [350, 66, 5]], W = dark ? [0x3a3a8a, 0x33337c, 0x444496] : wet ? [0x8b98b8, 0x7b89aa, 0x98a4c2] : [0xffb48f, 0xffd98a, 0xff9f8a], R = dark ? [0x23235e, 0x2b2566, 0x1e2358] : wet ? [0x5d6a8a, 0x66628a, 0x55708a] : [0xea5a45, 0x3f8fd8, 0x8e52d6];
    scene.background = sky(dark ? [[0, '#14124a'], [0.6, '#2c2a7c'], [1, '#4a3f98']] : wet ? [[0, '#75839f'], [0.6, '#a3b2ca'], [1, '#c3cede']] : [[0, '#55c3fa'], [0.55, '#bdeeff'], [0.85, '#fff2b8'], [1, '#ffe9a0']]);
    F.light(scene, dark ? 0x9a9aff : 0xffffff, dark ? 0x3a2f80 : 0x9a8fb0, dark ? 1.3 : wet ? 1.6 : 1.8, dark ? 3 : -3, 5, 5, dark ? 0.7 : wet ? 0.6 : 1.9);
    d.ball(80, 306, -120, 190, 62, 40, dark ? 0x2a4a72 : wet ? 0x5f8a80 : 0x7ed06a, 24).ball(330, 306, -130, 190, 70, 40, dark ? 0x25426a : wet ? 0x54806f : 0x66c05c, 24);
    H.forEach(function (q, i) { var y = 262 - i * 37 % 22, w = q[1] - 10, x = q[0] + 4; d.box(x, y, w, 60, -40, 50, W[i % 3], 3).plate([[x - 7, y + 3], [x + w / 2, y - 28], [x + w + 7, y + 3]], -14, 62, R[i % 3]).slab(x + w * 0.66, y - 26, 8, 20, -20, 8, F.shade(W[i % 3], 0.8)); });
    d.shine(function (q) { H.forEach(function (a, i) { var y = 262 - i * 37 % 22, w = a[1] - 10, x = a[0] + 4; q.slab(x + w * 0.2, y + 11, 11, 13, 10, 1.5, dark ? (i % 3 === 2 ? 0x4a4aa0 : 0xffe06b) : wet ? 0xffe9a8 : 0xffffff).slab(x + w * 0.62, y + 11, 11, 13, 10, 1.5, dark ? (i % 2 ? 0xffe06b : 0x4a4aa0) : wet ? 0xc3cede : 0xffffff); });
      if (dark) { [[44, 48, 5], [96, 104, 3.5], [142, 36, 4], [250, 30, 4.5], [214, 92, 3], [372, 122, 4.5], [30, 150, 3.5], [300, 150, 3], [170, 140, 3], [270, 110, 2.6], [70, 176, 2.6]].forEach(function (p) { q.star(p[0], p[1], -200, p[2], 0xfff6c8, 1); }); crescent(q, 328, 66, -150, 34, 0xffe58a); } });
    if (dark) d.soft(328, 66, -160, 170, 170, 0.5, 0, 0x8a7ae0); else (wet ? [[90, 52, 1.5], [300, 42, 1.8], [200, 24, 1.4]] : [[74, 66, 1], [334, 92, 0.85]]).forEach(function (q) { cloud(d, q[0], q[1], -150, q[2], wet ? 0x66738f : 0xffffff); });
    return d.done();
  }
  function cloud(d, x, y, z, s, col) { d.puff([[x - 34 * s, y, 17 * s], [x - 12 * s, y - 11 * s, 23 * s], [x + 16 * s, y - 7 * s, 21 * s], [x + 38 * s, y + 2 * s, 14 * s]], z, col); }
  function bush(d, x, y, z, s, col) { d.ball(x - 30 * s, y - 16 * s, z, 26 * s, 24 * s, 22 * s, col).ball(x, y - 26 * s, z - 6, 32 * s, 32 * s, 26 * s, col).ball(x + 32 * s, y - 16 * s, z, 26 * s, 24 * s, 22 * s, col); }
  function walk(scene, dark) { // the hero's street at sunset, and the same street after dark: same camera, so one can melt into the other
    var d = desk(600, 812), i, wall1 = 0xffc98a, far = [[40, 150, 90], [190, 120, 130], [330, 140, 80], [470, 110, 105], [-120, 130, 120], [960, 130, 100], [1100, 150, 135], [1260, 130, 95], [600, 120, 70], [830, 120, 80]];
    scene.background = sky(dark ? [[0, '#17124a'], [0.45, '#2f2468'], [0.78, '#5a3580'], [1, '#7a4a86']] : [[0, '#6a4fb8'], [0.33, '#a857ab'], [0.52, '#f0728c'], [0.66, '#ff9d6b'], [0.8, '#ffcf7a'], [1, '#ffe3a0']]);
    F.light(scene, dark ? 0x8f8cff : 0xffe2d0, dark ? 0x35296e : 0x8a5f9a, dark ? 1.25 : 1.9, dark ? 0.5 : -0.9, 0.7, 0.8, dark ? 0.45 : 1.6);
    d.k.box(3600, 4, 840, dark ? 0x58a860 : 0x67b765, 0, -4, -480); d.k.box(3000, 8, 260, 0xdccbe2, 0, -3, 70); d.k.box(3000, 12, 14, 0xf0e6f2, 0, -4, 206); d.k.box(3000, 4, 900, 0x625b8c, 0, -10, 660); for (i = -9; i < 10; i++) { d.k.box(4, 1, 260, 0xb7a2c4, i * 150 + 40, 1.4, 70); d.k.box(120, 1, 16, 0xffffff, i * 210, -7, 460); }
    far.forEach(function (q, j) { var x = 600 + (q[0] - 600) / 0.76, w = q[1] / 0.76, h = q[2] / 0.76, c = [0x9a6ab8, 0x8a5aa8, 0xa878c0][j % 3]; d.box(x, 812 - h, w, h, -760, 120, c, 4).plate([[x - 14, 814 - h], [x + w / 2, 812 - h - w * 0.42], [x + w + 14, 814 - h]], -690, 150, F.shade(c, 0.72)); d.shine(function (g) { g.slab(x + w * 0.2, 812 - h + 22, 22, 28, -638, 2, dark ? 0xffe06b : 0xffd98a).slab(x + w * 0.6, 812 - h + 22, 22, 28, -638, 2, dark ? (j % 3 ? 0xffe06b : 0x4a3f88) : 0xffd98a); }); });
    if (!dark) d.shine(function (g) { g.disc(470, 640, -1100, 118, 4, 0xfff0a8, 40); }).soft(470, 640, -1110, 520, 520, 0.55, 0, 0xffe9a0);
    if (dark) d.shine(function (g) { [[350, 120, 7], [470, 60, 5], [560, 190, 6], [690, 90, 5], [900, 50, 7], [420, 250, 4], [120, 160, 7], [230, 320, 5], [1010, 220, 7], [1120, 110, 5], [640, 270, 4], [60, 420, 5], [1090, 400, 5], [300, 40, 5], [540, 330, 4], [500, 210, 6], [760, 235, 5], [600, 100, 4], [430, 330, 5], [820, 300, 4], [700, 30, 6]].forEach(function (q) { g.star(600 + (q[0] - 600) * 1.6, 812 - (812 - q[1]) * 1.5 - 30, -1150, q[2] * 2, 0xfff6c8, 2); }); crescent(g, 880, 120, -1000, 74, 0xffe58a); }).soft(880, 120, -1050, 420, 420, 0.5, 0, 0x8a7ae0);
    else [[400, 300, 1.5, 0xffb7c0], [1040, 210, 1.9, 0xd493cf], [60, 210, 1.3, 0xd493cf]].forEach(function (q) { cloud(d, q[0], q[1], -900, q[2] * 1.4, q[3]); });
    bush(d, 556, 800, -190, 1.05, 0x4a9a5c); bush(d, 948, 800, -190, 1.25, 0x4a9a5c); bush(d, 200, 800, -240, 1.4, 0x4a9a5c); d.rod([[1090, 806, -200], [1090, 690, -200]], [14, 10], 0x8a5a34).ball(1090, 640, -200, 74, 70, 60, 0x55a862, 14).ball(1050, 680, -180, 44, 40, 40, 0x4a9a5c).ball(1136, 676, -184, 42, 38, 40, 0x5fb56a); d.rod([[110, 806, -260], [110, 690, -260]], [14, 10], 0x8a5a34).ball(110, 630, -260, 80, 76, 60, 0x55a862, 14);
    // home
    d.soft(744, 811, -110, 440, 190, 0.35, 1).box(602, 488, 288, 324, -330, 230, wall1, 6).plate([[602, 494], [746, 360], [890, 494]], -205, 210, wall1).slab(824, 366, 34, 90, -240, 40, 0xb5533c).slab(818, 358, 46, 14, -246, 52, 0xd6705a).box(598, 786, 296, 26, -334, 240, 0xd9a0a8, 4);
    [-1, 1].forEach(function (s) { d.k.add(rounded(230, 22, 268, 6), paint(0xe0563f, 22), 146 + s * 86, 812 - 412, -206, 0, 0, -s * 0.75); d.k.add(rounded(232, 12, 8, 4), 0xfff3d6, 146 + s * 82, 812 - 424, -70, 0, 0, -s * 0.75); });
    d.disc(746, 442, -96, 32, 10, 0xffffff, 26).box(612, 546, 82, 88, -104, 12, 0xffffff, 5).box(804, 546, 82, 88, -104, 12, 0xffffff, 5).box(606, 630, 94, 16, -104, 30, 0xffffff, 5).box(798, 630, 94, 16, -104, 30, 0xffffff, 5); [[618, 700], [810, 892]].forEach(function (q) { for (var j = 0; j < 4; j++) d.ball(q[0] + 8 + j * 20, 626, -82, 10, 9, 9, [0xff5fa2, 0xffd23e, 0xff7a5a, 0xff9dc0][j], 8).ball(q[0] + 16 + j * 18, 633, -80, 9, 6, 7, 0x4cc454, 7); });
    d.shine(function (g) { var on = dark ? 0xffdf6a : 0x5a5f9e; g.disc(746, 442, -90, 25, 10, on, 26).slab(620, 554, 66, 72, -92, 2, on).slab(812, 554, 66, 72, -92, 2, on); });
    d.slab(744, 418, 4, 48, -80, 4, 0xffffff).slab(722, 440, 48, 4, -80, 4, 0xffffff); [620, 812].forEach(function (x) { d.slab(x + 31, 554, 4, 72, -90, 5, 0xffffff).slab(x, 588, 66, 4, -90, 5, 0xffffff); });
    d.box(690, 610, 112, 202, -104, 14, 0xffffff, 6).box(698, 618, 96, 194, -96, 12, 0x2f9f98, 5).box(710, 632, 72, 54, -86, 6, 0x227a74, 5).ball(782, 724, -78, 7, 7, 7, SUN).heart(746, 588, -88, 17, 0xff5470, 8).box(676, 800, 140, 14, -100, 60, 0xe4d3e8, 4); d.shine(function (g) { g.slab(716, 638, 60, 42, -80, 2, dark ? 0xffdf6a : 0x5a5f9e); });
    // mailbox and street lamp
    d.rod([[866, 812, -20], [866, 730, -20]], 6, 0x8a5a34).box(836, 694, 60, 44, -52, 64, 0x3f8cf0, 18).box(894, 696, 5, 26, -20, 5, 0xea4335, 1).box(894, 694, 5, 12, -20, 18, 0xea4335, 1).soft(866, 811, -16, 90, 60, 0.35, 1);
    d.rod([[386, 812, -20], [386, 560, -20], [388, 510, -20], [404, 492, -20], [432, 496, -20]], 6, 0x7a7fa6, 14).can(386, 812, -20, 12, 18, 14, 0x7a7fa6).k.add(new T.ConeGeometry(32, 28, 18), 0x7a7fa6, 432 - 600, 812 - 508, -20); d.shine(function (g) { g.ball(432, 524, -20, 17, 11, 17, dark ? 0xfff0a8 : 0xffe9d0); }).soft(386, 811, -20, 70, 40, 0.35, 1);
    if (dark) { var K = new T.Mesh(new T.CylinderGeometry(20, 118, 284, 24, 1, true), new T.MeshBasicMaterial({color: 0xffe58a, transparent: true, opacity: 0.16, depthWrite: false, side: T.DoubleSide})), a = new T.PointLight(0xffd27a, 260000, 900, 2), b = new T.PointLight(0xffd27a, 60000, 700, 2); K.position.set(-168, 143, -20); d.g.add(K); a.position.set(-168, 260, 20); b.position.set(146, 170, 90); d.g.add(a, b); d.soft(432, 809, 0, 330, 240, 0.5, 1, 0xffdf8a).soft(746, 809, 20, 300, 200, 0.4, 1, 0xffdf8a).soft(432, 524, 4, 150, 150, 0.6, 0, 0xffe58a).soft(652, 590, -60, 170, 170, 0.35, 0, 0xffdf6a).soft(846, 590, -60, 170, 170, 0.35, 0, 0xffdf6a); }
    return d.done();
  }

  // ---------- the thing to practice with, 120 x 100, on y 96 ----------
  function note(d, x, y, z, s, col) { d.ball(x, y, z, 7 * s, 5.500 * s, 4 * s, col, 10).ball(x + 21 * s, y - 5 * s, z, 7 * s, 5.500 * s, 4 * s, col, 10).rod([[x + 6 * s, y, z], [x + 6 * s, y - 28 * s, z]], 1.8 * s, col).rod([[x + 27 * s, y - 5 * s, z], [x + 27 * s, y - 33 * s, z]], 1.8 * s, col).rod([[x + 6 * s, y - 27 * s, z], [x + 27 * s, y - 32 * s, z]], 3 * s, col); }
  var SPOT = {
    school: function (d) { [[22, -4], [98, -4], [22, 34], [98, 34]].forEach(function (q) { d.rod([[q[0], 56, q[1]], [q[0] + (q[0] < 60 ? -2 : 2), 96, q[1]]], 3, 0x9aa0b8); }); d.box(10, 46, 100, 12, -10, 52, 0xe0a558, 5); d.k.add(rounded(36, 27, 4, 2), 0xffffff, -19, 53, 18, -1.05, 0.12, 0.08).add(rounded(36, 27, 4, 2), 0xfffaf0, 17, 53, 18, -1.05, -0.12, -0.08).add(rounded(76, 30, 3, 2), 0x3f8cf0, -1, 50.5, 18, -1.1); [0, 1, 2].forEach(function (i) { d.k.box(24, 1, 1.6, 0x7fb4f7, -19, 57 + i * 3 - 2, 24 - i * 6, -1.05, 0.12, 0.08); d.k.box(24, 1, 1.6, 0x7fb4f7, 17, 57 + i * 3 - 2, 24 - i * 6, -1.05, -0.12, -0.08); }); d.ball(97, 35, 6, 10, 9.500, 10, 0xea4335, 14).rod([[97, 26, 6], [100, 19, 6]], 1.2, 0x7b4a24).ball(104, 21, 6, 5, 2.4, 3, 0x4cc454, 8).rod([[14, 39, 30], [42, 43, 36]], 3, SUN, 1, 6).rod([[42, 43, 36], [48, 43.8, 37.3]], [3, 0.6], 0xffe8c8, 1, 6).rod([[11, 38.6, 29.4], [14, 39, 30]], 3.2, 0xff74b1, 1, 6); },
    library: function (d) { var col = [0xea4335, SUN, 0x3f8cf0, 0x41b04b, 0x8e52d6, 0xff8c21, 0x1fb8ae]; [24, 96].forEach(function (x) { d.k.cyl(7, 7, 5, 14, 0x5a5f78, x - 60, 7, 30, 0, 0, Math.PI / 2).cyl(7, 7, 5, 14, 0x5a5f78, x - 60, 7, 0, 0, 0, Math.PI / 2); }); d.slab(14, 16, 92, 68, -8, 4, 0x8a5a34).box(9, 12, 9, 76, -10, 48, DARK, 3).box(102, 12, 9, 76, -10, 48, DARK, 3).box(8, 44, 104, 8, -8, 48, WOOD, 3).box(8, 80, 104, 8, -8, 48, WOOD, 3).box(8, 9, 104, 7, -10, 48, WOOD, 3); [[44, 1], [80, 4]].forEach(function (r) { for (var i = 0; i < 8; i++) { var h = 21 + (i * 7 + r[1]) % 7; d.box(19 + i * 10.4, r[0] - h, 9.600, h, 6, 28, col[(i * 3 + r[1]) % 7], 1.5).slab(20.500 + i * 10.4, r[0] - h + 5, 6.6, 2.4, 33.600, 1, 0xfff3d6); } }); d.box(38, 0, 34, 9, 4, 24, 0xff74b1, 2, 0.08).box(40, 2, 31, 5, 6, 23.500, 0xffffff, 1, 0.08); },
    park: function (d) { d.rod([[14, 96, 0], [14, 10, 0]], 3.6, 0xffffff).rod([[106, 96, 0], [106, 10, 0]], 3.6, 0xffffff).box(8, 10, 104, 32, -2, 5, 0xffffff, 3); for (var i = 0; i < 12; i++) d.slab(11 + i % 6 * 16.4 + (i > 5 ? 8.2 : 0), i > 5 ? 26.500 : 13, 8.2, 12.500, 3, 1, 0x2a2438); d.k.add(new T.CylinderGeometry(50, 54, 5, 28), function (x, y, z, m) { return m > 0.5 ? 0xf2c587 : 0xd99e58; }, 0, 2.5, 20, 0, 0, 0, 1, 1, 0.55); d.can(52, 92, 26, 3, 12, 32, 0xff8c21, 16).can(52, 82, 26, 7.200, 10, 8, 0xffffff, 16).box(38, 89, 28, 4, 12, 28, 0xff8c21, 2); [[70, 24], [84, 30]].forEach(function (q) { d.box(q[0], 86, 27, 6, q[1], 12, 0xffffff, 3).box(q[0] + 1, 74, 13, 14, q[1] + 1, 10, 0x3f8cf0, 4).ball(q[0] + 18, 84, q[1] + 6, 8, 5, 5, 0x3f8cf0, 10).box(q[0] + 11, 78, 6, 2.500, q[1] + 10.500, 1, 0xffffff, 1); }); },
    church: function (d) { d.k.add(new T.CylinderGeometry(54, 55, 4, 34), function (x, y, z, m) { return Math.hypot(x, z) > 48 ? 0xffb09a : 0xd8504a; }, -2, 2, 14, 0, 0, 0, 1, 1, 0.5); d.k.ball(1, function (x, y, z) { return F.mix(0x7a42c0, 0xc79af2, y * 0.8 + 0.4); }, -6, 18, 16, 38, 16, 22, 22); d.k.add(new T.TorusGeometry(36.5, 2, 6, 28), 0xe3cbff, -6, 18, 16, Math.PI / 2, 0, 0, 1, 0.58); d.ball(54, 63, 18, 4, 2.500, 4, SUN, 8).can(102, 94, 22, 6.500, 7, 26, 0xfffaf0, 14).rod([[102, 69, 22], [102, 64, 22]], 0.9, 0x4a3b30).shine(function (g) { g.ball(102, 58, 22, 4, 5.500, 4, 0xffb52e, 10).cone(102, 50, 22, 3.2, 10, 0xffd96a).ball(102, 59, 25, 2, 3, 2, 0xfff6c0, 8); }).soft(102, 56, 18, 46, 46, 0.4, 0, 0xffd96a).puff([[40, 32, 9], [50, 24, 11], [64, 24, 11], [74, 32, 9], [57, 35, 11]], 16, 0xdff6ff, 8).ball(49, 48, 17, 3.500, 3.500, 3.500, 0xdff6ff, 8).rod([[44, 30, 25], [50, 27, 26.500], [57, 31, 26.500], [64, 29, 26.500], [71, 31, 25]], 1.3, 0x5fb8e0, 12, 5); },
    center: function (d) { [[18, 0], [102, 0], [18, 34], [102, 34]].forEach(function (q) { d.rod([[q[0], 56, q[1]], [q[0], 96, q[1]]], 3, WOOD); }); d.box(4, 44, 112, 8, -10, 56, 0xfffaf0, 3).slab(6, 50, 108, 9, 42, 3, 0xff74b1); for (var i = 0; i < 7; i++) d.ball(12 + i * 16, 59, 43.500, 8.200, 7, 1.800, 0xff74b1, 10); d.can(53, 44, 16, 29, 21, 14, 0xd8dbe6, 26); d.k.add(new T.SphereGeometry(1, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2), function (x, y, z) { return Math.abs(Math.sin(x * 7) - z) < 0.22 && y > 0.4 ? 0xc27a34 : F.mix(0xc98238, 0xf0bb72, y); }, -7, 65, 16, 0, 0, 0, 28, 13, 28).add(new T.TorusGeometry(28, 2.600, 7, 26), 0xd9964a, -7, 65.500, 16, Math.PI / 2); [[40, 26, 30], [53, 24, 34], [66, 26, 30]].forEach(function (q) { d.rod([[q[0] - 2, q[1] + 1, q[2]], [q[0] + 2, q[1] + 6, q[2] + 3]], 1.3, 0x8a4b1c, 1, 5); }); d.rod([[44, 21, 14], [41, 13, 14], [45, 7, 14], [43, 1, 14]], [2.400, 0.8], 0xffffff, 8, 6).rod([[59, 20, 12], [56, 12, 12], [60, 6, 12], [58, 0, 12]], [2.400, 0.8], 0xffffff, 8, 6).can(98, 44, 24, 9, 7.500, 18, 0xffffff, 16).ring(108, 35, 24, 5, 1.6, 0xffffff).heart(98, 35, 32.500, 4, 0xea4335, 2); d.k.cyl(7.400, 7.400, 0.8, 14, 0x7a4524, 38, 70.2, 24); },
    stage: function (d) { d.k.add(new T.CylinderGeometry(54, 56, 3, 32), 0xffdf8a, 0, 1.5, 16, 0, 0, 0, 1, 1, 0.5); d.rod([[34, 40, 12], [34, 26, 12], [38, 22, 12], [82, 22, 12], [86, 26, 12], [86, 40, 12]], 3.2, 0xff74b1, 20, 8).box(14, 36, 92, 54, 0, 30, 0x463e66, 10).box(18, 40, 84, 46, 28, 4, 0x574d7c, 8); [37, 83].forEach(function (x) { d.disc(x, 64, 31, 17, 5, 0xc9cdd8, 24).disc(x, 64, 33, 14, 4, 0x2d2745, 24).ball(x, 64, 35, 7, 7, 4, SUN, 12); }); d.box(51, 47, 18, 11, 31, 3, 0x5fe0c8, 2).box(53, 66, 14, 7, 31, 4, SUN, 2).ball(55, 79, 33, 2.600, 2.600, 2, 0xff5470, 8).ball(65, 79, 33, 2.600, 2.600, 2, 0xffffff, 8); note(d, 13, 27, 20, 0.62, 0x9a5ce6); note(d, 95, 24, 20, 0.6, 0xff8c21); },
    trampoline: function (d) { [[16, 6], [104, 6], [38, 40], [82, 40]].forEach(function (q) { d.rod([[q[0], 62, q[1]], [q[0] + (q[0] < 60 ? -4 : 4), 96, q[1]]], 3, 0xc9cdd8); }); d.k.add(new T.CylinderGeometry(52, 52, 3, 34), 0x3b3550, 0, 40, 16, 0, 0, 0, 1, 1, 0.62).add(new T.TorusGeometry(48, 7, 8, 34), function (x, y, z) { return z > 0 ? 0xc25c00 : 0xff9a33; }, 0, 41, 16, Math.PI / 2, 0, 0, 1, 0.62, 0.8).add(new T.CylinderGeometry(24, 24, 1, 26), 0x5a5178, 0, 42, 16, 0, 0, 0, 1, 1, 0.6); d.plate([[60, 2], [82, 24], [70, 24], [70, 42], [50, 42], [50, 24], [38, 24]], 18, 9, function (x, y, z) { return z > 4 ? 0x6ff0d8 : 0x2fb8a0; }); }
  };

  // ---------- the crowd, seen from behind, 400 x 92 ----------
  function crowd(n, wild, part) {
    var d = desk(200, 92), hair = [0x3a3050, 0x7a4524, 0xf5c945, 0xd9502a, 0x5a4d72, 0xa3a7b5], top = [0xea4335, 0x1fb8ae, 0xffd02e, 0x8e52d6, 0xff74b1, 0x41b04b, 0xff8c21], skin = [0x7c4c33, 0xe0aa74, 0x9d6440, 0xf7c99f, 0xc18753], i, x, y, s, t, h;
    for (i = part; i < n; i += 2) { x = (i + 0.5) * 400 / n; y = i % 2 ? 40 : 47; s = skin[i * 3 % 5]; t = top[i % 7]; h = hair[i % 6]; var z = i % 2 ? 0 : 14;
      d.ball(x, y + 56, z, 22, 42, 15, t, 16).rod([[x, y + 18, z], [x, y + 6, z]], 6, s).ball(x, y, z, 13.500, 14.500, 13, h, 16).ball(x - 12.500, y + 3, z, 3.200, 4.200, 3, s, 8).ball(x + 12.500, y + 3, z, 3.200, 4.200, 3, s, 8); if (i % 3 === 1) d.ball(x, y - 15, z, 7.500, 7, 7, h, 10); if (i % 6 === 3) d.rod([[x, y + 6, z + 12], [x + 2, y + 18, z + 15], [x - 1, y + 28, z + 14]], [5, 2], h, 6);
      if (wild) d.rod([[x - 15, y + 26, z], [x - 20, y + 8, z + 2], [x - 23, y - 12, z]], [5.500, 4], t, 6).rod([[x + 15, y + 26, z], [x + 20, y + 8, z + 2], [x + 23, y - 12, z]], [5.500, 4], t, 6).ball(x - 23, y - 17, z, 5, 5.500, 4, s, 8).ball(x + 23, y - 17, z, 5, 5.500, 4, s, 8); }
    return d.done();
  }

  // ---------- the street behind a photo taken outside ----------
  function street(id) { return function (scene) {
    var d = desk(600, 596), i, b, g = new T.Group(); scene.background = sky([[0, '#6fcdf8'], [0.5, '#bfeaff'], [1, '#e8f8ff']]); F.light(scene, 0xffffff, 0x9a8fb0, 1.8, -0.5, 0.9, 0.9, 1.8);
    d.k.box(4000, 4, 900, 0x7ad15a, 0, -4, -450); d.k.box(4000, 10, 400, 0xe4e0ea, 0, -3, 200); d.k.box(4000, 14, 16, 0xffffff, 0, -4, 402); d.k.box(4000, 4, 900, 0x858aa0, 0, -12, 860); for (i = -8; i < 9; i++) { d.k.box(4, 1, 400, 0xc7c1d2, i * 170, 2.4, 200); d.k.box(110, 1, 18, SUN, i * 200, -9, 640); }
    d.ball(300, 640, -900, 620, 210, 120, 0x93de7c, 30).ball(1050, 640, -950, 700, 260, 120, 0x86d46c, 30); [[90, -120, 1.5], [1120, -120, 1.6], [250, -330, 1.2], [960, -330, 1.2]].forEach(function (t) { d.rod([[t[0], 600, t[1]], [t[0], 500, t[1]]], [15, 11], DARK).ball(t[0], 420, t[1], 62 * t[2], 62 * t[2], 56 * t[2], 0x4cc05a, 14).ball(t[0] - 44 * t[2], 456, t[1] + 14, 40 * t[2], 38 * t[2], 40 * t[2], 0x41b04b).ball(t[0] + 44 * t[2], 456, t[1] + 14, 40 * t[2], 38 * t[2], 40 * t[2], 0x5fd06a); });
    cloud(d, 210, 130, -900, 2, 0xffffff); cloud(d, 1000, 90, -900, 2.4, 0xffffff); d.shine(function (q) { q.disc(620, 70, -1000, 60, 4, SUN, 30); }); b = P3.buildings[id](); if (!b.isObject3D) b = b.group; g.add(b); g.scale.setScalar(4.6); d.g.add(g); return d.done();
  }; }

  // ---------- the room as a place, for talks at home ----------
  P3.places.home = P3.places.home || function (scene) {
    var K = F.kit(), g = new T.Group(), st = window.LRPG_UI && window.LRPG_UI.st || {}, o = {half: st.half, rained: (st.festival || {}).rained, color: 'teal'}, U = 0.00518, i, a = [0xdda062, 0xd2935a, 0xe0a86c, 0xcc8c50], late = o.half && !o.rained;
    scene.background = new T.Color(0xffd9b0);
    for (i = -13; i < 13; i++) { K.box(0.56, 5, 0.1, (function (c) { return function (x, y) { return F.shade(c, y < 0 ? 0.92 : 1); }; })(i % 2 ? (late ? 0xffcfa6 : 0xffdfc0) : (late ? 0xffbd8a : 0xffd0a4)), i * 0.56 + 0.28, 2.5, -0.05); K.ball(0.024, 0xffffff, i * 0.56 + 0.28, 0.7 + (i * 37 + 740) % 30 / 10, 0.01, 1, 1, 0.3, 6); }
    K.box(15, 0.16, 0.05, CREAM, 0, 0.08, 0.025); K.box(15, 0.04, 0.08, 0xffffff, 0, 0.17, 0.04);
    for (i = -22; i < 22; i++) K.box(0.325, 0.03, 8, a[(i * 7 + 154) % 4], i * 0.33, -0.015, 4); K.box(15, 0.02, 8, 0x9a6332, 0, -0.035, 4);
    [[1.25, 0x1fb8ae, 0.012], [1.1, 0xfff3d6, 0.016], [1.02, 0x5fd6cc, 0.02], [0.6, 0xffffff, 0.024], [0.52, 0x8ff3ea, 0.028]].forEach(function (q) { K.add(new T.CylinderGeometry(q[0], q[0], 0.02, 40), q[1], 0.05, q[2], 1.9, 0, 0, 0, 1, 1, 0.7); });
    scene.add(K.mesh());
    function put(name, x, y, z, s) { var m = FUR[name].make(o); m.scale.setScalar(s * U); m.position.set((x - 600) * U, y, z); g.add(m); return m; }
    put('door', 195, 0, 0.02, 2.2); put('window', 604, 1.72, 0.26, 1.65); put('shelf', 882, 2.02, 0.03, 1.35); put('calendar', 417, 1.92, 0.02, 0.95); put('closet', 1050, 0, 0.04, 1.93); put('bed', 540, 0, 0.1, 1.55);
    var d = desk(90, 124); d.star(36, 38, 14, 14, SUN, 5).ball(74, 42, 14, 12, 12, 10, 0x5fe0c8, 14).box(100, 26, 8, 28, 6, 20, 0x3f8cf0, 2).box(109, 30, 8, 24, 6, 20, 0xea4335, 2).box(118, 28, 8, 26, 6, 20, 0x41b04b, 2).heart(150, 42, 14, 12, 0xff5470, 5).box(24, 88, 26, 22, 6, 20, 0xff8c21, 3).ball(76, 100, 16, 11, 11, 10, 0xff74b1, 12).can(112, 112, 16, 10, 8, 24, 0xbfeaff, 14); frog(d, 148, 112, 14, 0.72); d = d.done(); d.scale.setScalar(1.35 * U); d.position.set(282 * U, 2.02, 0.03); g.add(d);
    d = desk(60, 124); d.disc(60, 82, 11, 22, 2, 0xff8c21, 24).star(60, 82, 13, 17, SUN, 3); d = d.done(); d.scale.setScalar(0.95 * U); d.position.set(-183 * U, 1.92, 0.02); g.add(d);
    scene.add(g); F.light(scene, 0xffffff, 0xc0a49a, 2.35, -1.5, 3.5, 5, 1.5); return {at: [0, 1.6, 6.4], look: [0, 0.8, 0], fov: 40, lit: true};
  };

  // ---------- switched on together with the rest ----------
  var go = P3.start; P3.start = function () {
    var ok = go.apply(P3, arguments), UI = window.LRPG_UI, was, css, warmed = false; if (!ok) return ok;
    swap('room', room);
    Object.keys(NIGHT).forEach(function (q) { swap(q, NIGHT[q]); });
    swap('spot', function (id) { id = has(SPOT, id) ? id : 'school'; return {key: 'spot:' + id, box: [-10, -14, 140, 126], mid: 60, floor: 89, see: 1, up: 13, px: 2.4, make: function () { var d = desk(60, 96); d.soft(60, 96, 16, 150, 74, 0.45, 1); SPOT[id](d); return d.done(); }}; });
    swap('street', function (near) { var id = near === 'festival' ? 'festival2' : near || 'home'; return has(P3.buildings, id) ? {key: 'street:' + id, box: [0, 0, 1200, 900], mid: 600, floor: 596, up: 8, fov: 26, px: 0.8, solid: true, lit: true, make: street(id)} : null; });
    swap('hatPic', function (name) { return has(P3.hat, name) ? {key: 'hat:' + name, box: [-10, -34, 260, 162], mid: 120, floor: 136, up: 4, px: 1.4, make: function () { return P3.hat[name]({hair: 'buzz'}); }} : null; });
    var folk = A.crowd; A.crowd = function (n, wild) { // two groups that hop in turns: a photo of each
      var s = folk(n, wild), i, head; if (off) return s; function one(i) { return {key: 'crowd:' + n + !!wild + i, box: [-10, -12, 420, 108], mid: 200, floor: 92, up: 5, px: 1.5, make: function () { return crowd(n, wild, i); }}; }
      var q = [want(one(0)), want(one(1))]; if (ready(q[0]) && ready(q[1])) return '<svg viewBox="0 0 400 92" preserveAspectRatio="xMidYMax meet" aria-hidden="true" overflow="visible"><g class="ca">' + image(shot[q[0]]) + '</g><g class="cb">' + image(shot[q[1]]) + '</g></svg>';
      return s.replace('<g class="ca"', '<g class="ca" data-h3="' + q[0] + '"').replace('<g class="cb"', '<g class="cb" data-h3="' + q[1] + '"');
    };
    if (!UI || !UI.READY) return ok;
    css = document.createElement('style'); css.textContent = '.h3 .hm-floor,.h3 .hm-rug{visibility:hidden}.hm-room.h3{background-size:100% 100%!important}' +
      '.night.n3:not(.nt-walk) .nt-room{background:linear-gradient(#0000 60%,#1a124a66),repeating-linear-gradient(90deg,#54479c 0 25px,#5f51ab 25px 26px,#4b3f90 26px 51px,#43387f 51px 52px)}.n3 .nt-wall{background:linear-gradient(#0000 60%,#c98a4d44),repeating-linear-gradient(90deg,#ffe3aa 0 25px,#fff0cb 25px 26px,#ffd792 26px 51px,#f3c67c 51px 52px)}' +
      '.n3 .nt-win{border-color:#fff3d6;box-shadow:0 5px 0 #d9c08f,0 9px 16px #1a124a80}.n3 .nt-bars{border-color:#fff;box-shadow:inset 0 3px 6px #1a124a80,inset 0 0 0 2px #d9d5e2}.run .spot{border:0;background:radial-gradient(closest-side,#fffbe0,#fff1a8cc 55%,#fff1a800)}';
    document.head.appendChild(css);
    was = UI.READY.home; UI.READY.home = function () { var x = was.apply(this, arguments); dress(); later(); return x; };
    function mark() { var s = document.querySelector('.night'); if (s && !off) s.classList.add('n3'); } var dusk = UI.READY.night; UI.READY.night = function () { mark(); return dusk.apply(this, arguments); };
    if (window.MutationObserver && document.getElementById('app')) new MutationObserver(function () { var s = document.querySelector('.night:not(.n3)'); if (s) mark(); }).observe(document.getElementById('app'), {childList: true, subtree: true, attributes: true, attributeFilter: ['class']});
    // the night's pictures are taken while the kid is still at home, a while after the room is done, so the walk home starts in 3D
    function later() { if (warmed) return; warmed = true; setTimeout(function again() { if (UI.view !== 'home' || line.length || busy) return void setTimeout(again, 1500); ['dusk', 'duskLights', 'windowNight', 'windowDay', 'clockFace', 'clockHand', 'bigSun', 'bedBack', 'bedFront', 'sleepMask', 'couchBack', 'couchFront'].forEach(function (q) { want(NIGHT[q](q === 'windowDay' ? !!(UI.st.festival || {}).rained : undefined)); }); want(NIGHT.clockHand(true)); [1, 2, 3].forEach(function (i) { P3.warm('walker', UI.heroLook(), i, false); }); P3.warm('person', UI.heroLook(), 'happy'); }, 2500); }
    if (UI.view === 'home') { dress(); later(); }
    return ok;
  };
  P3.home = {info: function () { return {photos: Object.keys(shot).filter(function (q) { return shot[q] && shot[q].url; }).length, waiting: line.length, bad: Object.keys(num).filter(function (q) { return shot[num[q]] && shot[num[q]].bad; }), off: off}; }};
})();

;/* The people of Future Leaders in 3D: P3.persons (head and shoulders) and P3.walkers (the whole kid, from the front and the back).
   One head and one body, shaped by the same look the drawings use. Features lie ON the head: every path below is in the drawing's own numbers (src/art.js),
   and S.z(x, y) says how far out the skin is there, so a face keeps the exact expression of its drawing. Contract: ../WORLD3D.md. */
(function () {
  var T = window.THREE, F = window.F, P3 = window.P3, A = window.LRPG_ART; if (!P3) return;
  var KIT = A.kit, INK = 0x1d1626, WHITE = 0xffffff, PI = Math.PI, CREAM = 0xfff3d6, GOLD = 0xffd23e;
  function hex(s) { return parseInt(s.slice(1), 16); }
  function pick(o, k, d) { return (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : o[d]).map(hex); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function soft(a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function near(p, a) { return Math.pow(Math.max(0, 1 - Math.pow(p, a)), 1 / a); } // the rest of a rounded shape: 1 at p = 0, 0 at p = 1

  // a color between two, k 0 to 1. Whole numbers only: it runs for every corner, on a slow tablet too
  function mix(a, b, k) { if (!(k > 0)) return a; if (k >= 1) return b; var r = a >> 16, g = a >> 8 & 255, l = a & 255; return (r + ((b >> 16) - r) * k & 255) << 16 | (g + ((b >> 8 & 255) - g) * k & 255) << 8 | (l + ((b & 255) - l) * k & 255); }

  // ---- shapes ----
  // A smooth sheet: fn(i, j) → [x, y, z] for i 0..nu, j 0..nv. ring: the last column is the first one again. face: 'z' turns it toward us, else away from its own middle.
  function sheet(nu, nv, fn, ring, face) {
    var g = new T.BufferGeometry(), pos = [], ix = [], i, j, q, w = ring ? nu : nu + 1, a, b, c, d, n, s = 0, mx = 0, my = 0, mz = 0, N;
    for (j = 0; j <= nv; j++) for (i = 0; i < w; i++) { q = fn(i, j); pos.push(q[0], q[1], q[2]); mx += q[0]; my += q[1]; mz += q[2]; }
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) { a = j * w + i; b = j * w + (ring ? (i + 1) % nu : i + 1); c = a + w; d = b + w; ix.push(a, c, b, b, c, d); }
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); n = g.attributes.normal; N = n.count; mx /= N; my /= N; mz /= N;
    for (i = 0; i < N; i++) s += face === 'z' ? n.getZ(i) : n.getX(i) * (pos[i * 3] - mx) + n.getY(i) * (pos[i * 3 + 1] - my) + n.getZ(i) * (pos[i * 3 + 2] - mz);
    if (s < 0) { for (i = 0; i < ix.length; i += 3) { a = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = a; } g.setIndex(ix); g.computeVertexNormals(); }
    return g;
  }
  // turns a shape's surface a little toward the light, so whites stay white and faces stay clear
  function lift(g, k) { var n = g.attributes.normal, i; for (i = 0; i < n.count; i++) n.setXYZ(i, n.getX(i) * (1 - k) - 0.25 * k, n.getY(i) * (1 - k) + 0.6 * k, n.getZ(i) * (1 - k) + 0.75 * k); g.normalizeNormals(); return g; }
  // glues a finished kit shape, with its own colors, into another kit
  function pour(K, geo, x, y, z, rx, ry, rz) { var c = geo.attributes.color, i = 0, t = new T.Color(); K.add(geo, function () { t.setRGB(c.getX(i), c.getY(i), c.getZ(i)); i++; return t.getHex(); }, x, y, z, rx, ry, rz); }
  // [x0,y0, cx,cy,x1,y1, ...]: a line of bends in the drawing's numbers → n + 1 points
  function path(q, n) {
    var m = (q.length - 2) / 4, out = [], i, t, s, k, u; for (i = 0; i <= n; i++) { t = i / n * m; s = Math.min(m - 1, Math.floor(t)); u = t - s; k = s * 4; out.push([(1 - u) * (1 - u) * q[k] + 2 * u * (1 - u) * q[k + 2] + u * u * q[k + 4], (1 - u) * (1 - u) * q[k + 1] + 2 * u * (1 - u) * q[k + 3] + u * u * q[k + 5]]); } return out;
  }
  function px(S, x) { return x - 120.5; } function py(S, y) { return S.o - y; }
  // between two lines, lying on S and a little puffed up
  function band(K, S, top, bot, off, puff, color, nu, nv, up) {
    nu = nu || 12; nv = nv || 4; var a = path(top, nu), b = path(bot, nu);
    K.add(lift(sheet(nu, nv, function (i, j) { var v = j / nv, x = px(S, a[i][0] + (b[i][0] - a[i][0]) * v), y = py(S, a[i][1] + (b[i][1] - a[i][1]) * v), e = Math.sqrt(Math.sin(PI * v) * Math.min(1, 3 * Math.sin(PI * i / nu))); return [x, y, S.z(x, y) + off + puff * e]; }, false, 'z'), up || 0), color);
  }
  // round (or, with shape(angle), any starry thing) on S
  function dot(K, S, x, y, rx, ry, off, puff, color, n, shape, rows, up) {
    n = n || 18; rows = rows || 4; x = px(S, x); y = py(S, y);
    K.add(lift(sheet(n, rows, function (i, j) { var s = Math.sin(PI / 2 * j / rows), a = i / n * PI * 2, k = shape ? shape(a) : 1, qx = x + Math.sin(a) * rx * s * k, qy = y + Math.cos(a) * ry * s * k; return [qx, qy, S.z(qx, qy) + off + (j === rows ? -2 : puff * Math.sqrt(1 - s * s))]; }, true, 'z'), up || 0), color);
  }
  // a round cord lying on S
  function cord(K, S, q, r, off, color, n, r2, sides) {
    n = n || 8; var l = path(q, n).map(function (p) { var x = px(S, p[0]), y = py(S, p[1]); return [x, y, S.z(x, y) + off]; }), e = l[n]; r2 = r2 || r;
    K.limb(l, [r, r2], color, n, sides || 6); K.add(new T.SphereGeometry(r, 6, 4), color, l[0][0], l[0][1], l[0][2]); K.add(new T.SphereGeometry(r2, 6, 4), color, e[0], e[1], e[2]);
  }
  // rings from top to bottom, [y, half width, half depth, middle z, squareness]
  function loft(rings, n, more) { return sheet(n, rings.length - 1, function (i, j) { var r = rings[j], a = i / n * PI * 2, p = 2 / (r[4] || 2.3), s = Math.sin(a), c = Math.cos(a), q = [Math.sign(s) * Math.pow(Math.abs(s), p) * r[1], r[0], Math.sign(c) * Math.pow(Math.abs(c), p) * r[2] + (r[3] || 0)]; return more ? more(q, a, j) : q; }, true); }

  // ---- the head: middle at 0, 0, 0. J is how far the jaw hangs ----
  function Head(J) {
    var S = {o: 116, J: J};
    S.w = function (y) { return y > 12 ? 66 * near((y - 12) / 63, 2.3) : 66 * near((12 - y) / J, 2.2); };
    S.d = function (y) { return y > 12 ? 60 * near((y - 12) / 63, 2.3) : 60 * near((12 - y) / J, 2.9); };
    S.z = function (x, y) { if (y > 74 || y < 12 - J + 1) return 0; var w = S.w(y); return S.d(y) * near(Math.min(1, Math.abs(x) / w), 2.25); };
    S.at = function (a, f) { // a: angle from the nose around; f: 0 the crown, PI the chin
      var c = Math.cos(f), y = 12 + (c > 0 ? 63 : J) * c, s = Math.sin(a), k = Math.cos(a), p = 2 / 2.25; return [Math.sign(s) * Math.pow(Math.abs(s), p) * S.w(y), y, Math.sign(k) * Math.pow(Math.abs(k), p) * S.d(y)];
    };
    S.f = function (y) { return Math.acos(clamp(y > 12 ? (y - 12) / 63 : (y - 12) / J, -1, 1)); };
    S.out = function (q, t) { var x = q[0] / 66, y = (q[1] - 12) / 66, z = q[2] / 60, l = Math.hypot(x, y, z) || 1; return [q[0] + x / l * t, q[1] + y / l * t, q[2] + z / l * t]; };
    return S;
  }
  var EL = [93, 117, 21, 25], ER = [149, 116, 22, 26];
  function eyes(K, S, o, C, small) {
    [EL, ER].forEach(function (e, i) {
      var k = o.s || 1, x = e[0], y = e[1], rx = e[2] * k, ry = e[3] * k, pr = o.pr || 11, dx = o.px || (i ? -3 : 3), dy = o.py || 0, lid = i ? o.r : o.l, n = small ? 16 : 22, E = {o: 116, z: function (qx, qy) { var u = (qx - px(S, x)) / rx, v = (qy - py(S, y)) / ry; return S.z(qx, qy) + 1 + 8 * Math.sqrt(Math.max(0, 1 - u * u - v * v)); }};
      dot(K, S, x, y, rx + 3.4, ry + 3.4, 0.6, 1.5, C.rim, n, null, 2); dot(K, S, x, y, rx, ry, 1, 8, WHITE, n, null, 4, 0.55);
      dot(K, E, x + dx, y + dy, pr, pr, small ? 2.6 : 0.9, 1.2, INK, small ? 13 : 18, null, 2);
      if (pr > 5) { dot(K, E, x + dx - pr * 0.3, y + dy - pr * 0.36, pr * 0.38, pr * 0.38, small ? 4.4 : 2.6, 0.6, WHITE, small ? 6 : 10, null, 2); if (!small) dot(K, E, x + dx + pr * 0.36, y + dy + pr * 0.38, pr * 0.17, pr * 0.17, 2.6, 0.4, 0xcfd6ea, 6, null, 2); }
      if (lid) {
        var a = lid[0], b = lid[1], X = rx * 1.09, Y = ry * 1.09, at = function (qx) { return ry * (a + (b - a) * (qx + rx) / (2 * rx)); }, m = small ? 10 : 18;
        K.add(sheet(m, 4, function (c, j) { var qx = -Math.cos(PI * c / m) * X, h = Y * Math.sqrt(Math.max(0, 1 - qx * qx / X / X)), low = clamp(at(qx), -h, h), qy = -h + (low + h) * j / 4, wx = px(S, x + qx), wy = py(S, y + qy); return [wx, wy, E.z(wx, wy) + (j ? 2.6 : 0)]; }, false, 'z'), C.lid);
        var q = [], c, xx, hh; for (c = 0; c <= 8; c++) { xx = -Math.cos(PI * (0.06 + 0.88 * c / 8)) * X; hh = Y * Math.sqrt(1 - xx * xx / X / X); q.push([px(S, x + xx), py(S, y + clamp(at(xx), -hh, hh)), 0]); q[c][2] = E.z(q[c][0], q[c][1]) + 2.6; } K.limb(q, 2.7, C.lash, 8, 6);
      } else { // lashes: a soft dark edge over an open eye
        var l = [], u, an; for (u = 0; u <= 10; u++) { an = -1.35 + 2.7 * u / 10; l.push([px(S, x + Math.sin(an) * rx * 1.02), py(S, y - Math.cos(an) * ry * 1.02), 0]); l[u][2] = S.z(l[u][0], l[u][1]) + 2.4; } K.limb(l, 2.4, C.lash, 10, 6);
      }
    });
  }
  function tear(K, S, x, y, s, off) { dot(K, S, x, y, 9.5 * s, 11 * s, off === undefined ? 3 : off, 6, function (a, b, z, n) { return n > 0.3 ? 0xd4f3ff : 0x5cc4f8; }, 16, function (a) { return 1 + 0.75 * Math.pow(Math.max(0, Math.cos(a)), 7); }, 3); }
  function brows(K, S, l, r, C, w) { cord(K, S, l, w || 4.6, 3, C.brow, 7, (w || 4.6) * (w ? 1 : 0.86)); cord(K, S, r, w || 4.6, 3, C.brow, 7, (w || 4.6) * (w ? 1 : 0.8)); }
  function lips(K, S, q, C, w) { cord(K, S, q, w + 2.2, -1.2, C.lip, 14); cord(K, S, q, w, 2, INK, 14); }
  // an open mouth: lip, dark inside, teeth, tongue
  function open(K, S, top, bot, C, teeth, tongue) {
    cord(K, S, top, 2.2, 0.4, C.mouth, 12); cord(K, S, bot, 2.8, 0.4, C.mouth, 14); // a warm lip, never a dark ring: that reads as a beard
    band(K, S, top, bot, 1.4, 1.2, 0x5e1826, 16, 5);
    if (teeth) band(K, S, teeth[0], teeth[1], 3.6, 2, WHITE, 14, 3, 0.65); if (tongue) band(K, S, tongue[0], tongue[1], 3, 2.6, 0xff7d86, 10, 3, 0.5);
  }
  // the ten faces: J jaw, t the head's own move [x, y, degrees], nod forward (+) or back
  var FACE = {
    calm: {J: 78, t: [0, 0, 0], f: function (K, S, C, m) { eyes(K, S, {l: [-0.9, -0.88], r: [-0.88, -0.9]}, C, m); brows(K, S, [75, 83, 91, 73, 108, 81], [134, 80, 151, 71, 168, 82], C); lips(K, S, [97, 156, 121, 170.5, 146, 155], C, 2.9); }},
    happy: {J: 78, t: [0, 0, -2], blush: 1, nod: -0.03, f: function (K, S, C, m) { eyes(K, S, {pr: 13, py: -1}, C, m); brows(K, S, [74, 79, 92, 65, 109, 76], [133, 75, 151, 64, 169, 78], C); open(K, S, [83, 147, 121, 157, 161, 145], [83, 147, 88, 176, 121, 175.5, 157, 176, 161, 145], C, [[88, 149.5, 121, 158.5, 156, 147.5], [90, 155, 121, 164, 154, 153]], [[103, 172, 121, 163, 140, 171], [103, 172, 121, 177, 140, 171]]); }},
    laughing: {J: 86, t: [0, -3, -7], blush: 1, nod: -0.08, f: function (K, S, C) {
      cord(K, S, [70, 122, 92, 88, 114, 120], 4.4, 2, INK, 12); cord(K, S, [128, 120, 150, 87, 172, 120], 4.4, 2, INK, 12); brows(K, S, [72, 80, 90, 64, 108, 74], [134, 73, 152, 62, 172, 78], C);
      open(K, S, [77, 137, 121, 146, 167, 135], [77, 137, 78, 183, 121, 184, 166, 183, 167, 135], C, [[82, 139.5, 121, 148, 162, 138], [85, 151, 121, 160, 159, 150]], [[95, 177, 121, 159, 149, 176], [95, 177, 121, 189, 149, 176]]); tear(K, S, 61, 133, 0.8, 8); tear(K, S, 181, 131, 0.8, 8);
    }},
    sad: {J: 78, t: [0, 5, 4], nod: 0.06, f: function (K, S, C, m) { eyes(K, S, {pr: 13, py: 5, l: [-0.1, -0.75], r: [-0.75, -0.1]}, C, m); brows(K, S, [68, 98, 86, 84, 106, 73], [137, 72, 156, 83, 175, 97], C); lips(K, S, [95, 170, 121, 145, 148, 169], C, 3.4); tear(K, S, 77, 157, 1); }},
    angry: {J: 80, t: [0, 5, 0], nod: 0.05, f: function (K, S, C, m) {
      eyes(K, S, {pr: 8.5, py: 4, l: [-0.62, 0.12], r: [0.12, -0.62]}, C, m); brows(K, S, [67, 83, 91, 93, 114, 107], [175, 81, 152, 93, 130, 107], C, 6.4); cord(K, S, [117, 97, 118, 101, 118, 105], 1.8, 1, C.lipd, 3); cord(K, S, [126, 97, 125, 101, 125, 105], 1.8, 1, C.lipd, 3);
      var t = [87, 152, 121, 141, 156, 151], b = [86, 174, 121, 166, 157, 173]; cord(K, S, t, 3.4, 1.4, INK, 12); cord(K, S, b, 3.4, 1.4, INK, 12); cord(K, S, [87, 152, 85, 163, 86, 174], 3.4, 1.4, INK, 4); cord(K, S, [156, 151, 158, 162, 157, 173], 3.4, 1.4, INK, 4);
      band(K, S, t, b, 1.8, 2.6, WHITE, 14, 4, 0.7); cord(K, S, [88, 163, 121, 153.5, 155, 162], 1.5, 4.2, 0x4a4458, 10); [[103.5, 149, 102.5, 169], [121, 147, 121, 168], [138.5, 149, 139.5, 168]].forEach(function (q) { cord(K, S, [q[0], q[1], (q[0] + q[2]) / 2, (q[1] + q[3]) / 2, q[2], q[3]], 1.5, 4.2, 0x4a4458, 4); });
    }},
    worried: {J: 78, t: [0, 0, 2], f: function (K, S, C, m) { eyes(K, S, {pr: 7, s: 1.06, px: 4, py: -2}, C, m); brows(K, S, [70, 89, 84, 71, 106, 67], [137, 66, 160, 71, 173, 88], C); lips(K, S, [88, 163, 96, 150, 105, 161, 114, 171, 122, 161, 130, 151, 139, 161, 148, 170, 156, 159], C, 3.3); tear(K, S, 180, 78, 1.15, 14); }},
    smug: {J: 78, t: [0, 0, -5], f: function (K, S, C, m) {
      eyes(K, S, {pr: 10, px: 8, py: 5, l: [-0.02, -0.02], r: [-0.22, -0.22]}, C, m); brows(K, S, [72, 94, 92, 91, 112, 96], [132, 76, 152, 57, 172, 77], C);
      var t = [96, 161, 134, 164, 157, 142], b = [96, 161, 106, 173, 126, 172.5, 158, 172, 157, 142]; cord(K, S, t, 2.7, 1.2, INK, 12); cord(K, S, b, 2.7, 1.2, INK, 14); band(K, S, t, b, 1.6, 2.6, WHITE, 14, 4, 0.7);
    }},
    quiet: {J: 78, t: [0, 8, 6], nod: 0.1, f: function (K, S, C, m) { eyes(K, S, {pr: 10, px: -4, py: 13, l: [0.2, 0.08], r: [0.08, 0.2]}, C, m); brows(K, S, [70, 98, 88, 89, 105, 82], [137, 81, 155, 87, 173, 97], C); lips(K, S, [107, 165, 117, 160, 127, 165], C, 3); }},
    tired: {J: 82, t: [0, 6, 5], nod: 0.05, f: function (K, S, C) {
      cord(K, S, [71, 121, 92, 137, 114, 121], 4.2, 2, INK, 12); cord(K, S, [128, 120, 150, 136, 172, 119], 4.2, 2, INK, 12); cord(K, S, [80, 141, 93, 147, 105, 141], 2.4, -0.4, C.lid, 6); cord(K, S, [138, 140, 150, 146, 162, 139], 2.4, -0.4, C.lid, 6);
      brows(K, S, [70, 89, 88, 75, 108, 82], [134, 81, 153, 73, 172, 86], C); open(K, S, [97.5, 170, 96, 151, 121, 150.5, 146, 151, 144.5, 170], [97.5, 170, 101, 186, 121, 185.5, 141, 186, 144.5, 170], C, null, [[105, 178, 121, 166, 137, 178], [105, 178, 121, 190, 137, 178]]);
    }},
    surprised: {J: 82, t: [0, -5, 0], nod: -0.05, f: function (K, S, C, m) { eyes(K, S, {pr: 6, s: 1.2}, C, m); brows(K, S, [68, 76, 89, 53, 110, 69], [133, 68, 155, 52, 176, 75], C); open(K, S, [103, 166, 102, 148.5, 121, 148, 141, 148.5, 140, 166], [103, 166, 105, 183, 121, 182.5, 138, 183, 140, 166], C, null, [[109, 176, 121, 166, 134, 176], [109, 176, 121, 185, 134, 176]]); }}
  };

  // ---- hair. H.a is the main color, H.b its light, H.c its dark. low: fewer corners (the walker) ----
  // where the hair ends, [degrees from the nose, height], one side; the other side is the same unless both sides are given
  function line(t, step) { var both = t[0][0] < 0, l = [], i, j, n, a, b; if (!both) { for (i = t.length - 1; i > 0; i--) if (t[i][0] < 180) l.push([-t[i][0], t[i][1]]); l = [[-180, t[t.length - 1][1]]].concat(l, t); } else l = t; var out = []; for (i = 0; i + 1 < l.length; i++) { a = l[i]; b = l[i + 1]; n = Math.max(1, Math.round((b[0] - a[0]) / step)); for (j = 0; j < n; j++) out.push([(a[0] + (b[0] - a[0]) * j / n) * PI / 180, a[1] + (b[1] - a[1]) * j / n]); } return out; }
  function cap(K, S, edge, thick, color, low, step) { // hair that lies on the head, with a soft thick edge
    var l = line(edge, step || (low ? 15 : 9)), V = low ? [0, 0.14, 0.34, 0.6, 0.86, 1, 1] : [0, 0.16, 0.32, 0.48, 0.64, 0.8, 0.9, 0.96, 1, 1], n = V.length - 1;
    K.add(sheet(l.length, n, function (i, j) { var v = V[j], f = S.f(l[i][1]) * v, q = S.at(l[i][0], Math.max(0.001, f)), t = typeof thick === 'function' ? thick(l[i][0], v, q) : thick; return S.out(q, j === n ? -3 : j === n - 1 ? t * 0.35 : j === n - 2 ? t * 0.86 : t); }, true), color);
  }
  function tint(H, k) { return function (x, y, z, n) { return n > 0.2 ? mix(H.a, H.b, (n - 0.2) * (k || 0.6)) : mix(H.a, H.c, -(n - 0.2) * 0.6); }; }
  function streak(H, n, k) { return function (x, y, z, ny) { var a = Math.atan2(x, z), s = Math.sin(a * n + y * 0.02); return mix(s > 0.35 ? mix(H.a, H.b, (k || 0.4) * (s - 0.35) * 1.5) : mix(H.a, H.c, s < -0.4 ? 0.45 : 0), H.b, clamp(ny - 0.45, 0, 1) * 0.35); }; }
  // One curl: a round lock (only its outer side, except near the crown) with a light bow on it. Its surface leans the way the whole head does, so many curls read as one soft head of hair
  function curl(K, H, x, y, z, r, low, mark) {
    var m = Math.hypot(x, y - 10, z + 10), u = [x / m, (y - 10) / m, (z + 10) / m], b = Math.atan2(u[0], u[2]), l = [], i, v, t, w, q, all = u[1] > 0.6, g = new T.SphereGeometry(r, low ? 8 : 9, all && !low ? 5 : 3, 0, PI * 2, 0, PI * (all ? 0.95 : 0.58)).rotateX(Math.acos(clamp(u[1], -1, 1))).rotateY(b), n = g.attributes.normal;
    for (i = 0; i < n.count; i++) n.setXYZ(i, n.getX(i) * 0.55 + u[0] * 0.55, n.getY(i) * 0.55 + u[1] * 0.55, n.getZ(i) * 0.55 + u[2] * 0.55); g.normalizeNormals(); K.add(g, tint(H, 0.6), x, y, z);
    if (!mark) return; v = new T.Vector3(u[0], u[1] * 0.8, u[2] + (u[2] > -0.35 ? 0.75 : -0.6)).normalize(); t = new T.Vector3(v.z, 0, -v.x).normalize(); w = new T.Vector3().crossVectors(v, t); // the bow faces whoever looks
    for (i = 0; i < 4; i++) { q = 0.35 + i * 0.75; l.push([x + r * (v.x * 0.82 + (t.x * Math.cos(q) + w.x * Math.sin(q)) * 0.55), y + r * (v.y * 0.82 + (w.y * Math.sin(q)) * 0.55), z + r * (v.z * 0.82 + (t.z * Math.cos(q) + w.z * Math.sin(q)) * 0.55)]); } K.limb(l, r * 0.08 + 0.5, H.b, 3, 3);
  }
  function ringlet(K, H, x, y, z, long, turns, r, low) { // a hanging spiral curl, thinner at its end
    var n = Math.round(turns * (low ? 5 : 6)), l = [], i, t, a, k; for (i = 0; i <= n; i++) { t = i / n; a = (t * turns * PI * 2 + 3 * Math.sin(x * 12.9 + z * 7.1)) * (x < 0 ? -1 : 1); k = r * (0.62 + 0.25 * Math.sin(PI * Math.min(1, t * 1.6))) * (t > 0.85 ? 1 - (t - 0.85) * 3 : 1); l.push([x * (1 + 0.07 * t) + Math.cos(a) * k, y - long * t, z + Math.sin(a) * k]); }
    K.limb(l, [r * 0.66, r * 0.5], function (px, py, pz, ny) { return ny > 0.15 ? mix(H.a, H.b, (ny - 0.15) * 0.85) : mix(H.a, H.c, (0.15 - ny) * 0.6); }, n, low ? 5 : 6); var e = l[n]; K.add(new T.SphereGeometry(r * 0.5, 5, 3), H.a, e[0], e[1], e[2]);
  }
  function curtain(K, rows, W, D, deg, wave, color, low) { // hair hanging from ear to ear behind the neck, one thick piece. W, D: how wide and deep at each row
    var A0 = deg * PI / 180, A1 = 2 * PI - A0, n = low ? 18 : 40, m = rows.length - 1;
    K.add(sheet(n * 2 + 2, m, function (i, j) { var inn = i > n, u = (inn ? 2 * n + 1 - i : i) / n, a = A0 + (A1 - A0) * u, v = j / m, k = Math.sin(a * 11) * wave, t = inn ? 11 : 0, s = Math.sin(a), c = Math.cos(a), w = W[j] + k - t, d = D[j] + k - t; if (j === m) { w += inn ? 4 : -4; d += inn ? 4 : -4; } return [s * w, rows[j] - (Math.abs(s) * 6 + 2 * Math.sin(a * 7)) * v * v, c * d - 6 - 6 * v]; }, true), color);
  }
  var BUZZ = [[0, 54], [22, 55], [42, 52], [54, 45], [59, 30], [64, 18], [74, 10], [86, 4], [100, -8], [118, -30], [150, -42], [180, -44]];
  var SOFT = [[0, 52], [25, 53], [45, 47], [58, 34], [66, 16], [76, 2], [90, -8], [110, -26], [140, -44], [180, -48]];
  function scalp(S, n, edge, fn) { // points spread evenly over the hair
    var l = line(edge, 6), i, y, a, j, q, low; for (i = 0; i < n; i++) { y = 74 - 128 * (i + 0.5) / n; a = (i * 2.39996) % (PI * 2); if (a > PI) a -= PI * 2; low = -99; for (j = 0; j < l.length; j++) if (l[j][0] <= a) low = l[j][1]; if (y > low) { q = S.at(a, S.f(y)); fn(q, i, a, y); } }
  }
  function plait(K, H, pts, r, n, bead, low) { // a braid that hangs through points, thick strands crossing, a bead at the end
    var c = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); })), i, q, s, k = r * 0.4;
    for (i = 0; i < n; i++) { q = c.getPointAt(i / n); s = i % 2 ? 1 : -1; K.add(new T.SphereGeometry(r, low ? 6 : 8, low ? 4 : 5), tint(H, 0.75), q.x + s * k * 0.5, q.y, q.z + (i % 2 ? 1 : -1), 0, 0, s * 0.5, 0.98, 1.18, 0.95); }
    q = c.getPointAt(1); K.cyl(r * 0.78, r * 0.78, r * 1.15, low ? 7 : 10, bead, q.x, q.y + r * 0.2, q.z); K.ball(r * 0.62, H.a, q.x, q.y - r * 0.55, q.z, 1, 0.8, 1, 6);
  }
  var HAIR = {
    buzz: function (K, S, H, low) { // cut close: a thin cap with tiny marks
      cap(K, S, BUZZ, low ? 5.6 : 4.2, tint(H, 0.55), low); scalp(S, low ? 80 : 110, [[0, 60], [50, 52], [62, 30], [90, 8], [120, -24], [180, -38]], function (q, i) { var o = S.out(q, low ? 5 : 3.6); K.add(new T.SphereGeometry(1.5, 4, 2), H.b, o[0], o[1], o[2], 0, 0, 0.5, 0.9, 1.7, 0.9); });
    },
    'curly-short': function (K, S, H, low, cl, long) {
      cap(K, S, SOFT, 10, H.a, low, low ? 18 : 13); scalp(S, low ? 62 : 84, [[0, 48], [48, 42], [58, 30], [66, 10], [90, -4], [120, -24], [180, -44]], function (q, i, a, y) { if (long && y < 14) return; var top = soft(-30, 60, y), o = S.out(q, 7 + 5 * top + (i % 3)), r = (low ? 14.4 : 13.4) + 2.4 * top + (i % 4) * 0.7; curl(K, H, o[0], o[1], o[2], r, low, i % 2); });
    },
    'curly-long': function (K, S, H, low) {
      HAIR['curly-short'](K, S, H, low, null, true); curtain(K, [30, 0, -40, -78], [60, 66, 68, 66], [56, 58, 56, 52], 84, 2, H.c, true); var n = low ? 7 : 11, i, a, o; // spirals from ear to ear, longer and shorter ones
      for (i = 0; i < n; i++) { a = (74 + 212 * i / (n - 1)) * PI / 180; o = i % 2; ringlet(K, H, Math.sin(a) * (o ? 73 : 80), 24 - o * 6, Math.cos(a) * 56 - 10, (o ? 98 : 112) - Math.abs(i - (n - 1) / 2) * 1.5, o ? 4.5 : 5, low ? 20.5 : 15.5, low); }
      if (!low) [-1, 1].forEach(function (s) { ringlet(K, H, s * 64, 8, -4, 92, 5, low ? 14 : 13, low); });
    },
    'straight-short': function (K, S, H, low) { // a fringe cut in points, like the drawing's
      cap(K, S, [[-180, -46], [-150, -38], [-134, -44], [-118, -28], [-104, -26], [-92, -6], [-78, 8], [-70, 6], [-64, 28], [-55, 40], [-48, 33], [-34, 57], [-20, 42], [-8, 60], [4, 41], [18, 59], [29, 40], [42, 54], [53, 34], [60, 38], [68, 12], [78, 8], [92, -6], [104, -26], [118, -28], [134, -44], [150, -38], [180, -46]], function (a, v) { return 10 + 2.2 * Math.sin(a * 9 + 1) * v; }, streak(H, 9), low);
      [[-20, 62, 10, 26, 91, 14], [-8, 64, 26, 34, 80, 26], [-30, 58, -6, 6, 86, -4]].forEach(function (q) { K.limb([[q[0], q[1], q[2]], [q[0] + (q[3] - q[0]) * 0.45, q[1] + 17, q[5]], [q[3], q[4], q[5] + 4]], [15, 1.5], tint(H, 0.6), 7, 8); }); // the swoop on top
    },
    'straight-long': function (K, S, H, low) {
      cap(K, S, [[-180, -40], [-100, -40], [-76, 0], [-64, 20], [-50, 34], [-32, 45], [-16, 60], [4, 52], [22, 45], [40, 39], [54, 26], [64, 10], [74, -4], [100, -40], [180, -40]], function (a, v) { return 11 + 1.2 * Math.sin(a * 11); }, streak(H, 8), low);
      curtain(K, [36, 18, -6, -34, -62, -84, -99, -104], [60, 73, 78, 80, 84, 88, 91, 92], [50, 62, 66, 67, 67, 68, 68, 68], 64, 1.6, streak(H, 9), low); // the long part
    },
    braids: function (K, S, H, low, cl) { // rows braided tight to the head, then eight long braids with beads
      var G = low ? 10 : 14; cap(K, S, [[0, 50], [20, 49], [40, 42], [54, 30], [62, 12], [72, 0], [90, -8], [112, -26], [150, -42], [180, -44]], function (a, v) { return 3 + 8 * Math.sqrt(Math.abs(Math.sin(a * G / 2))) * Math.min(1, 0.35 + v); }, function (x, y, z, n) { var s = Math.abs(Math.sin(Math.atan2(x, z) * G / 2)), b = Math.sin(y * 0.55 + Math.hypot(x, z) * 0.5) > 0.2 ? 0.5 : 0.12; return s < 0.34 && y < 70 ? H.c : mix(H.a, H.b, b * s * (n > -0.2 ? 0.8 : 0.3)); }, low, low ? 9 : 4.3);
      [-1, 1].forEach(function (s) { plait(K, H, [[s * 60, 16, 6], [s * 72, 2, 8], [s * 79, -50, 6], [s * 84, -92, 4]], 11, low ? 8 : 10, cl[2], low); plait(K, H, [[s * 52, 18, -10], [s * 60, 0, -14], [s * 64, -56, -16], [s * 68, -104, -14]], 11, low ? 8 : 11, cl[2], low); });
      [-1, 1].forEach(function (s) { plait(K, H, [[s * 30, 22, -48], [s * 40, -24, -58], [s * 42, -70, -52], [s * 42, -102, -48]], 11, low ? 7 : 8, cl[2], low); }); plait(K, H, [[0, 22, -52], [0, -24, -64], [0, -70, -56], [0, -104, -50]], 11, low ? 7 : 8, cl[2], low);
    },
    afro: function (K, S, H, low) { // big, round and soft: a cloud of small curls, on top and all around
      var c = {x: 0, y: 40, z: -14}, i, n = low ? 58 : 94, y, a, x, q, w, r; K.ball(76, H.a, c.x, c.y, c.z, 1.02, 0.98, 0.92, 10);
      cap(K, S, [[0, 48], [14, 50], [28, 46], [42, 41], [54, 31], [62, 18], [72, 0], [84, -14], [110, -30], [180, -46]], function (a, v) { return 11 + 4 * (1 - v); }, tint(H, 0.5), low, low ? 18 : 12);
      for (i = 0; i < n; i++) { y = 1 - 1.86 * (i + 0.5) / n; a = i * 2.39996; w = Math.sqrt(1 - y * y); x = Math.sin(a) * w; q = Math.cos(a) * w; if ((y < -0.6 && q > -0.25) || (q > 0.1 && y < 0.12 + 0.3 * q && Math.abs(x) < 0.84)) continue; r = (low ? 19 : 16) + (i % 3); curl(K, H, c.x + x * 81, c.y + y * 74, c.z + q * 70, r, low, i % 2); }
      n = low ? 4 : 8; for (i = -n; i <= n; i++) { a = i * 1.02 / n; w = Math.abs(i) % 2; q = S.out(S.at(a, S.f(59 - 16 * Math.pow(Math.abs(i) / n, 2.4) + w * 6)), 7 + w * 3); curl(K, H, q[0], q[1], q[2], (low ? 12 : 8.5) + w * 2.5, low, !low && w); } // the soft edge over the forehead
    },
    bun: function (K, S, H, low) { // combed up smooth, a round bun, a gold band
      cap(K, S, [[0, 48], [24, 47], [42, 40], [55, 28], [64, 10], [76, -2], [92, -10], [115, -30], [180, -46]], function (a) { return 6 + 1.1 * Math.cos(a * 16); }, function (x, y, z, n) { var s = Math.cos(Math.atan2(x, z) * 16); return mix(s > 0.2 ? mix(H.a, H.b, 0.42 * s) : mix(H.a, H.c, s < -0.6 ? 0.5 : 0), H.b, clamp(n - 0.5, 0, 1) * 0.25); }, low);
      K.add(new T.SphereGeometry(30, low ? 14 : 24, low ? 9 : 16), function (x, y, z, n) { var s = Math.sin(Math.atan2(x, y) * 1 + Math.hypot(x, y) * 0.42 + (z < 0 ? 1 : 0)); return mix(s > 0.35 ? mix(H.a, H.b, 0.5) : s < -0.6 ? H.c : H.a, H.b, clamp(n, 0, 1) * 0.3); }, 1, 99, -8, 0, 0, 0, 1.04, 0.9, 1);
      K.add(new T.TorusGeometry(21, 7, low ? 6 : 8, low ? 14 : 24), GOLD, 1, 80, -8, PI / 2); [-1, 1].forEach(function (s) { K.limb([[s * 57, 22, 22], [s * 65, 6, 22], [s * 63, -14, 20], [s * 66, -24, 18]], [3.2, 1], H.a, 6, 5); });
    },
    cap: function (K, S, H, low, cl) {
      cap(K, S, BUZZ.map(function (q) { return [q[0], Math.min(q[1], 40)]; }), 6, tint(H, 0.5), low);
      cap(K, S, [[0, 40], [60, 34], [110, 26], [180, 24]], function (a, v) { return 11 + 15 * Math.pow(1 - v, 1.5) + (Math.abs(Math.sin(a * 3)) < 0.16 ? -1.8 : 0); }, function (x, y, z, n) { var a = Math.atan2(x, z); return Math.abs(Math.sin(a * 3)) < 0.17 ? mix(cl[2], INK, 0.28) : n > 0.5 ? mix(cl[2], WHITE, 0.1) : mix(cl[2], INK, n < 0 ? 0.12 : 0); }, low);
      K.ball(6.5, cl[0], 0, 102, 0, 1, 0.75, 1, 10); var n = low ? 14 : 24, D = 0.5; // the brim points a little to the side, the way it's worn in the drawing
      K.add(sheet(n, 9, function (i, j) { var a = D + (i / n - 0.5) * 2.5, e = Math.cos((i / n - 0.5) * PI), under = j > 4, v = (under ? 9 - j : j) / 4.5, l = 44 * Math.sqrt(Math.max(0, e)) * Math.min(v, 1), r0 = 68, y = 43 - l * 0.2 - 9 * (1 - Math.pow(Math.cos(a - D), 2)) * v * 0 + (under ? -4.5 : 0) + 3.5 * e; return [Math.sin(a) * (r0 + l) * 0.98, y - Math.abs(a - D) * 3, Math.cos(a) * (r0 + l) * 0.95]; }, false), function (x, y, z, ny) { return ny < 0 ? cl[1] : mix(cl[0], WHITE, 0.1 * ny); });
    },
    hijab: function (K, S, H, low, cl) { // soft cloth: a band under it, the scarf around the face, one fold across, and a drape over the shoulders
      var X = 0.5, n = low ? 28 : 48, V = low ? [0, 0.06, 0.2, 0.5, 0.8, 1] : [0, 0.03, 0.08, 0.18, 0.34, 0.52, 0.7, 0.86, 1], m = V.length - 1;
      function cloth(x, y, z, ny) { return ny > 0.1 ? mix(H.a, H.b, (ny - 0.1) * 0.62) : mix(H.a, H.c, (0.1 - ny) * 0.6); }
      function rim(a) { var s = Math.sin(a), c = Math.cos(a); return [X + s * 57 * (c < 0 ? 1 - 0.1 * c * c : 1), (c > 0 ? 62 : 65) * c - 2, 0]; }
      K.add(sheet(n, m, function (i, j) { var a = i / n * PI * 2, s = Math.sin(a), c = Math.cos(a), v = V[j], r = rim(a), z0 = S.z(r[0], r[1]), ox = s * 79, oy = c > 0 ? c * 94 : c * 80, e = Math.sin(v * PI / 2), x = r[0] + (ox - r[0]) * e, y = r[1] + (oy - r[1]) * e, z = z0 + 8 * Math.min(1, v * 9) - (z0 + 8 + 8) * (1 - Math.cos(v * PI / 2)); if (!j) z = z0 - 3; if (c < -0.2) z += 10 * v * (1 - v); z += 1.6 * Math.sin(a * 5 + v * 7) * v * (1 - v) * 4; return [x, y, z]; }, true), cloth);
      K.add(sheet(n, 7, function (i, j) { var a = i / n * PI * 2, v = j / 7 * PI / 2, s = Math.sin(a) * Math.cos(v), c = Math.cos(a) * Math.cos(v); return [s * 79, (c > 0 ? 94 : 80) * c + 6 * Math.sin(v), -8 - 62 * Math.sin(v)]; }, true), cloth);
      K.add(sheet(n, low ? 6 : 10, function (i, j) { var N = low ? 6 : 10, a = i / n * PI * 2, v = Math.min(1, j / (N - 1)), s = Math.sin(a), c = Math.cos(a), f = Math.sin(a * 6 + 0.6 + v * 1.4) * 2.6 * v + Math.sin(a * 11) * 1.2 * v, w = 56 + 32 * Math.sqrt(v) + f, d = (c > 0 ? 28 : 42) + (c > 0 ? 28 : 14) * Math.pow(v, 0.4) + f, dip = c > 0 ? 34 * c * c : 16 * c * c, top = c > 0 ? -26 - 36 * Math.min(1, c * 1.6) : -26, y = top - (98 + dip + top) * v; if (j === N) { w -= 7; d -= 7; y += 2; } return [s * w, y, c * d + (c > 0 ? 2 : -6)]; }, true), cloth);
      var under = [], i, a, r, fold = [[-62, -24, 12], [-56, -52, 34], [-26, -80, 48], [14, -87, 52], [50, -74, 44], [66, -42, 12]]; for (i = 0; i <= 14; i++) { a = -1.08 + 2.16 * i / 14; r = rim(a); r[1] -= 3; r[0] *= 0.96; under.push([r[0], r[1], S.z(r[0], r[1]) + 0.5]); } K.limb(under, 3.6, H.b, 14, 6); // the band underneath
      K.limb(fold, [7, 5], cloth, low ? 10 : 18, 8); K.limb([[-62, -74, 32], [-34, -103, 52], [16, -111, 56], [56, -97, 36]], [3, 2], mix(H.a, H.b, 0.55), low ? 8 : 14, 6);
    }
  };

  // ---- a whole head ----
  function skinColor(sk, blush, hair) { return function (x, y, z, n) { if (hair && (y > 68 || (z < -16 && y > 4))) return hair; var c = mix(sk[0], sk[1], 0.6 * soft(-0.3, -0.95, n) + 0.22 * soft(20, -60, z)), k = 0; if (n > 0.35) c = mix(c, sk[3], 0.35 * (n - 0.35)); if (z > 0) { k = Math.max(0, 1 - Math.hypot((Math.abs(x) - 45) / 17, (y + 29) / 13)); c = mix(c, sk[2], soft(0, 0.9, k) * (blush ? 0.62 : 0.22)); } return c; }; }
  function head(look, face, low) {
    var g = new T.Group(), K = F.kit(), o = FACE[face], S = Head(o.J), sk = pick(KIT.SKIN, look.skin, 3), h = pick(KIT.HAIR, look.hairColor, 'black'), cl = pick(KIT.CLOTH, look.topColor, 'blue'), hj = look.hair === 'hijab', H = {a: h[0], b: h[1], c: mix(h[0], 0x120c1c, 0.45)}, dark = mix(sk[1], INK, 0.42);
    var C = {rim: mix(sk[1], sk[0], 0.25), lid: mix(sk[1], sk[0], 0.3), lash: mix(INK, sk[1], 0.14), lip: +look.skin > 3 ? mix(sk[0], sk[3], 0.75) : mix(sk[0], sk[2], 0.25), lipd: dark, mouth: mix(mix(sk[0], sk[1], 0.4), 0xb04a4a, 0.42), brow: hj ? hex(+look.skin === 1 || +look.skin === 2 ? KIT.HAIR.brown[0] : KIT.HAIR.black[0]) : look.hairColor === 'blond' ? 0xb98412 : look.hairColor === 'gray' ? 0x6f7384 : h[0]};
    K.add(lift(sheet(low ? 26 : 38, low ? 16 : 26, function (i, j) { return S.at(PI + i / (low ? 26 : 38) * PI * 2, 0.001 + (PI - 0.002) * j / (low ? 16 : 26)); }, true), 0.45), skinColor(sk, o.blush, hj ? 0 : H.a));
    if (!hj) [-1, 1].forEach(function (s) { K.ball(1, function (x, y, z, n) { return n < -0.3 ? mix(sk[0], sk[1], 0.6) : sk[0]; }, s * 66, -5, -4, 12, 15, 8, low ? 9 : 14); K.ball(1, mix(sk[0], sk[1], 0.9), s * 69, -4, 1.5, 6, 9, 4, low ? 7 : 10); });
    if (low) { var z0 = S.z; S.z = function (x, y) { return z0(x, y) + 1.8; }; } // the walker's head has fewer corners, so its face sits a hair further out
    o.f(K, S, C, low); K.ball(1, function (x, y, z, n) { return mix(sk[0], n < 0 ? sk[1] : sk[3], n < 0 ? -n * 0.95 : n * 0.5); }, 0.5, py(S, 137), S.z(0, py(S, 137)) + 1, 8.6, 7.4, 10, low ? 9 : 14); if (!low) cord(K, S, [114.5, 143.5, 120.5, 146.5, 126.5, 143.5], 1.5, 0.4, mix(sk[1], INK, 0.25), 5);
    (Object.prototype.hasOwnProperty.call(HAIR, look.hair) ? HAIR[look.hair] : HAIR['curly-short'])(K, S, H, low, cl); g.add(K.mesh()); return g;
  }
  // hats sit higher and wider on big hair: the drawing's own numbers (LRPG_ART.hatFit)
  function fit(o, hair) { var m = /translate\(0 ([-\d.]+)\) translate\(120 70\) scale\(([\d.]+)\)/.exec(A.hatFit ? A.hatFit(hair) : ''), s = m ? +m[2] : 1, g = new T.Group(); g.add(o); g.scale.setScalar(s); g.position.y = (m ? -m[1] : 0) + 46 * (1 - s); return g; }
  function dress(look) { // the look once it has its hat on: one hat at a time, and a bun is tucked in
    var o = {}, q; for (q in look) o[q] = look[q]; o.wear = o.hat && P3.hat[o.hat] ? P3.hat[o.hat] : null; if (o.wear) { if (o.hair === 'cap') o.hair = 'buzz'; if (o.hair === 'bun' && !/flowers|headband|crown/.test(o.hat)) o.hair = 'straight-short'; } return o;
  }
  function put(g, fn, look) { var m = fn(look); if (!m) return null; if (m.isObject3D !== true) m = m.group; g.add(m); return m; }
  // the head on its neck, with its lean, its age and what it wears. The group's 0, 0, 0 is the bottom of the drawing
  function headOn(look, face, low) {
    var o = FACE[face], neck = new T.Group(), lean = new T.Group(), h = head(look, face, low), s = look.age === 'elementary' ? 1.06 : look.age === 'high' ? 0.93 : 1; neck.position.y = 94; neck.scale.set(s, look.age === 'high' ? 0.97 : s, s);
    lean.position.set(0.5 + o.t[0], 14 - o.t[1], 0); lean.rotation.set(o.nod || 0, 0, -o.t[2] * PI / 180); h.position.set(0, 66, 0); lean.add(h); neck.add(lean); // the head turns around its chin, like the drawing
    if (look.wear) { var hat = new T.Group(); put(hat, look.wear, look); h.add(fit(hat, look.hair)); } var x = P3.extra[look.extra]; if (x && x.head) put(h, x.head, look); return neck;
  }

  // ---- the body, bust units. S.o 290: the drawing's numbers again. full: down to the waist, for the walker ----
  var TOR = [[81, 28, 24, -2, 2], [79, 36, 26, -2, 2], [76, 48, 28, -2, 2.1], [69, 59, 31, -2, 2.3], [56, 64, 33, -1, 2.5], [36, 64, 34, 0, 2.5], [8, 62, 34, 0, 2.5], [-24, 61, 33, 0, 2.5]], LONG = [[-46, 62, 33, 0, 2.5], [-54, 63, 34, 0, 2.5], [-58, 57, 30, 0, 2.5]];
  function Body(grow) {
    var S = {o: 290, rows: TOR}; S.z = function (x, y) { var i = 0, k, a, b, w, d; if (y >= 81) y = 80.9; if (y <= -24) { w = 62 + grow; d = 33 + grow; k = 2.5; return d * near(Math.min(1, Math.abs(x) / w), k); } while (TOR[i + 1][0] > y) i++; a = TOR[i]; b = TOR[i + 1]; k = (a[0] - y) / (a[0] - b[0]); w = a[1] + (b[1] - a[1]) * k + grow; d = a[2] + (b[2] - a[2]) * k + grow; return d * near(Math.min(1, Math.abs(x) / w), a[4] + (b[4] - a[4]) * k) + a[3] + (b[3] - a[3]) * k; }; return S;
  }
  function cloth(c, d) { return function (x, y, z, n) { return n < 0 ? mix(c, d, -n * 0.8) : mix(c, WHITE, n * 0.13); }; }
  function trunk(K, color, full, grow) { var r = (full ? TOR.concat(LONG) : TOR).map(function (q) { return [q[0], q[1] + (grow || 0), q[2] + (grow || 0), q[3], q[4]]; }); K.add(loft(r, full ? 24 : 30), color); }
  function star(a) { a = ((a + 0.6283) % 1.2566 + 1.2566) % 1.2566 - 0.6283; return 0.5 / Math.cos(Math.abs(a) - 0.6283) * 0.96 + 0.52 * Math.pow(1 - Math.abs(a) / 0.6283, 1.5); }
  function loop(K, y0, y1, w, d, r, color, n, zz, open) { if (n > 18) n = 18; var l = [], i, a; for (i = 0; i <= n; i++) { a = (i / n + 0.5) * PI * 2; if (open) a = (0.21 + 0.58 * i / n) * PI * 2; l.push([Math.sin(a) * w, y1 + (y0 - y1) * (0.5 + 0.5 * Math.cos(a)), Math.cos(a) * d + (zz || 0)]); } K.limb(l, r, color, n, 7); } // y0 in front, y1 behind
  function seven(K, S, x, y, s) { var q = [x - 14 * s, y, x, y, x + 14 * s, y, x + 8 * s, y + 16 * s, x - 2 * s, y + 33 * s]; cord(K, S, q, 6.6 * s, 0, INK, 8); cord(K, S, q, 3.9 * s, 4.6 * s, WHITE, 8); }
  // front and back of each top; returns what arms and legs wear
  var TOP = {
    tee: function (K, S, c, full, sk) { trunk(K, cloth(c[0], c[1]), full); loop(K, 73, 86, 31, 27, 6, cloth(c[2], mix(c[2], INK, 0.3)), 24); dot(K, S, 120.5, full ? 268 : 264, full ? 28 : 21, full ? 28 : 21, 1.5, 4, c[2], 30, star, 3); return {arm: c[0], armd: c[1], sleeve: 1}; },
    hoodie: function (K, S, c, full, sk) {
      trunk(K, cloth(c[0], c[1]), full); loop(K, 60, 88, 45, 32, 13, cloth(c[1], mix(c[1], INK, 0.35)), 26, 1); K.ball(1, cloth(c[1], mix(c[1], INK, 0.4)), 0, 74, -34, 48, 30, 20, 16); K.ball(1, mix(c[1], INK, 0.45), 0, 92, -34, 30, 9, 12, 12);
      [106, 136].forEach(function (x, i) { cord(K, S, [x, 246, x, 258, x + (i ? 1 : -1), 272 - i * 3], full ? 4 : 2.8, 3, WHITE, 6); dot(K, S, x + (i ? 1 : -1), 276 - i * 3, full ? 5 : 4.2, 6, 3, 4, c[2], 8, null, 2); });
      if (full) { band(K, S, [84, 288, 120.5, 282, 157, 288], [68, 328, 120.5, 335, 173, 328], 2, 6, cloth(c[1], mix(c[1], INK, 0.3)), 12, 4); } return {arm: c[0], armd: c[1], sleeve: 2, cuff: c[1]};
    },
    jersey: function (K, S, c, full, sk) {
      trunk(K, function (x, y, z, n) { return Math.abs(z) < 14 && Math.abs(x) > 40 && y < 58 && full ? c[2] : cloth(c[0], c[1])(x, y, z, n); }, full); var B = Body(0); band(K, B, [84, 204, 102, 226, 120.5, 245], [95, 201, 108, 215, 120.5, 229], 2, 2.6, WHITE, 10, 3); band(K, B, [157, 204, 139, 226, 120.5, 245], [146, 201, 133, 215, 120.5, 229], 2, 2.6, WHITE, 10, 3); loop(K, 79, 85, 31, 25, 5, WHITE, 16, -2, true); band(K, B, [96, 202, 120.5, 202, 145, 202], [97, 205, 109, 217, 120.5, 231, 132, 217, 144, 205], 0.8, 1, sk, 12, 3);
      seven(K, S, 120.5, full ? 274 : 258, full ? 1.5 : 1); if (full) { var L = F.kit(); seven(L, S, 120.5, 254, 2); pour(K, L.geo(), 0, 0, 0, 0, PI, 0); } return {arm: c[2], armd: mix(c[2], INK, 0.25), sleeve: 1, shorts: c[1], bare: 1};
    },
    overalls: function (K, S, c, full, sk) {
      trunk(K, cloth(CREAM, 0xd9c49a), full); loop(K, 73, 86, 31, 27, 5.5, cloth(CREAM, 0xd9c49a), 24); var d = cloth(c[0], c[1]);
      band(K, S, [66, 210, 74, 232, 78, 256], [85, 206, 90, 230, 93, 256], 2, 3, d, 8, 3); band(K, S, [176, 210, 168, 232, 164, 256], [157, 206, 152, 230, 149, 256], 2, 3, d, 8, 3);
      band(K, S, [75, 250, 120.5, 253, 167, 250], [70, 330, 120.5, 330, 172, 330], 2, 4, d, 16, 5); K.add(loft([[-10, 60, 32, 0, 2.5], [-12, 66, 37, 0, 2.5], [-40, 66, 37, 0, 2.5], [-58, 65, 36, 0, 2.5]], 30), d);
      band(K, S, [97, 266, 120.5, 266, 145, 266], [98, full ? 290 : 283, 120.5, full ? 302 : 295, 144, full ? 290 : 283], 6, 2.6, c[1], 10, 3); dot(K, S, 82, 251, 7.5, 7.5, 5, 3.5, GOLD, 12, null, 2); dot(K, S, 160, 251, 7.5, 7.5, 5, 3.5, GOLD, 12, null, 2);
      if (full) [-1, 1].forEach(function (s) { K.limb([[s * 44, 82, -26], [s * 30, 50, -35], [s * 4, 14, -37], [-s * 22, -20, -37]], 7, d, 8, 6); K.box(26, 26, 5, c[1], s * 30, -34, -37); }); return {arm: CREAM, armd: 0xd9c49a, sleeve: 1, pants: c[0], stripes: c[2]};
    },
    dress: function (K, S, c, full, sk) {
      trunk(K, cloth(c[0], c[1]), full); [[70, 250], [97, 258], [145, 258], [172, 250], [84, 278], [121, 278], [158, 278], [101, 300], [140, 300]].forEach(function (q) { dot(K, S, q[0], q[1], full ? 7 : 5.4, full ? 7 : 5.4, 1, 1.6, c[2], 10, null, 2); });
      loop(K, 78, 85, 31, 26, 5, WHITE, 20); [[84, 205, 1], [157, 205, -1]].forEach(function (q) { var x = q[0], s = q[2]; band(K, S, [x - s * 2, 204, x + s * 16, 214, 119.5 + (s < 0 ? 2 : 0), 224], [x - s * 6, 214, x + s * 2, 243, 118 + (s < 0 ? 5 : 0), 239], 2.5, 3.4, cloth(WHITE, 0xc9cfdf), 10, 4); }); return {arm: c[0], armd: c[1], sleeve: 1, bare: 1, skirt: 1};
    },
    jacket: function (K, S, c, full, sk) {
      trunk(K, cloth(WHITE, 0xc9cfdf), full); loop(K, 73, 84, 31, 26, 5.5, cloth(WHITE, 0xc9cfdf), 24); (full ? [250, 273, 296, 319, 340] : [252, 270, 288]).forEach(function (y) { cord(K, S, [92, y, 120.5, y + 1, 150, y], full ? 4.4 : 3.2, -0.6, c[2], 6); });
      var r = (full ? TOR.concat(LONG) : TOR), n = full ? 26 : 40, a0 = 0.36, d = cloth(c[0], c[1]); // the jacket itself: open in front
      K.add(sheet(n, r.length - 2, function (i, j) { var q = r[j + 1], e = i === 0 || i === n, a = a0 + (PI * 2 - 2 * a0) * i / n, p = 2 / q[4], s = Math.sin(a), k = Math.cos(a), g = e ? -2 : 6; return [Math.sign(s) * Math.pow(Math.abs(s), p) * (q[1] + g), q[0], Math.sign(k) * Math.pow(Math.abs(k), p) * (q[2] + g) + q[3]]; }, false), d);
      [[88, 1], [153, -1]].forEach(function (q) { var x = q[0], s = q[1]; band(K, S, [x - s * 1, 203, x + s * 4, 224, x + s * 13, 254], [x - s * 17, 210, x - s * 14, 230, x - s * 10, 247], 6.5, 3.5, cloth(c[1], mix(c[1], INK, 0.35)), 9, 3); }); loop(K, 74, 90, 38, 29, 7, function (x, y, z, n) { return z > 14 ? WHITE : c[1]; }, 24, -3); if (full) { K.box(3, 112, 3, c[1], 0, 10, -40); } return {arm: c[0], armd: c[1], sleeve: 2, cuff: c[1]};
    }
  };
  function chest(g, look) { var x = P3.extra[look.extra], m; if (x && x.body) { m = new T.Group(); m.position.set(0, 84, look.hair === 'hijab' ? 22 : 0); g.add(m); put(m, x.body, look); } }
  function clean(look) { look = dress(look || {}); if (!TOP[look.top]) look.top = 'tee'; if (!HAIR[look.hair]) look.hair = 'curly-short'; return look; }

  P3.persons = function (look, face) {
    look = clean(look); if (!FACE[face]) face = 'calm';
    var g = new T.Group(), kid = new T.Group(), b = new T.Group(), K = F.kit(), sk = pick(KIT.SKIN, look.skin, 3), cl = pick(KIT.CLOTH, look.topColor, 'blue'), S = Body(0), w;
    K.cyl(24, 27, 66, 20, function (x, y, z, n) { return mix(sk[1], sk[0], y < 0 ? 0.4 : 0); }, 0, 96, -4); w = TOP[look.top](K, S, cl, false, mix(sk[0], sk[1], 0.45));
    [-1, 1].forEach(function (s) { K.limb([[s * 46, 50, -1], [s * 63, 45, 0], [s * 76, 24, 0], [s * 82, -24, 1]], [22, 23], cloth(w.arm, w.armd), 9, 14); K.ball(22, cloth(w.arm, w.armd), s * 46, 50, -1, 1, 1, 1, 14); if (w.stripes) [[1, 0.0], [21, -3]].forEach(function (q) { var y = 17 - q[0], l = [], i, a; for (i = 0; i <= 12; i++) { a = -1.9 + 3.8 * i / 12; l.push([s * (78.5 - q[1] * 0.6) + Math.sin(a) * 22.4, y - s * Math.sin(a) * -3, Math.cos(a) * 22.4]); } K.limb(l, 3.4, w.stripes, 12, 6); }); });
    b.add(K.mesh()); b.scale.x = look.age === 'elementary' ? 0.84 : look.age === 'high' ? 1.06 : 1; chest(b, look); kid.add(b, headOn(look, face, false)); g.add(kid);
    if (look.mirror) {
      kid.scale.x = -1; var M = F.kit(), n = 56; M.add(new T.TorusGeometry(1, 0.062, 10, n), function (x, y, z, k) { return k > 0.3 ? 0xffe88a : k < -0.4 ? 0xd9a11c : GOLD; }, 0, 162, -88, 0, 0, 0, 110, 141, 110); M.add(new T.CircleGeometry(1, n), function (x, y) { return mix(0xa9dcf0, 0xdaf5fb, y * 0.5 + 0.5); }, 0, 162, -90, 0, 0, 0, 108, 139, 1);
      M.plate([[-80, 202], [-28, 272], [-22, 272], [-76, 196]], 1, WHITE, 0, 0, -87); g.add(M.mesh()); var shine = F.kit(); shine.plate([[-100, 112], [-58, 194], [-36, 194], [-90, 86]], 0.5, WHITE, 0, 0, 96); shine.plate([[64, 226], [80, 256], [88, 247], [72, 208]], 0.5, WHITE, 0, 0, 96); var st = shine.mesh(new T.MeshBasicMaterial({vertexColors: true, transparent: true, opacity: 0.3})); g.add(st);
      var Z = F.kit(); Z.plate([[76, 288], [81, 276], [93, 272], [81, 267], [76, 255], [71, 267], [59, 272], [71, 276]], 5, 0xfffbe0, 0, 0, 60); g.add(Z.mesh(F.glow));
    }
    return g;
  };

  // ---- the walker ----
  var U = 0.325; // bust units to walker units, for the body
  P3.walkers = function (look, step, back, face) {
    look = clean(look); if (!FACE[face]) face = 'happy'; var all = new T.Group(), g = new T.Group(), b = new T.Group(), hg = new T.Group(), K = F.kit(), L = F.kit(), sk = pick(KIT.SKIN, look.skin, 3), h = pick(KIT.HAIR, look.hairColor, 'black'), cl = pick(KIT.CLOTH, look.topColor, 'blue'), hj = look.hair === 'hijab', w, tall = look.age === 'elementary' ? 0.87 : look.age === 'high' ? 1 : 0.94;
    step = [1, 2, 3].indexOf(+step) < 0 ? 0 : +step; var lead = step === 1 ? 1 : step === 3 ? -1 : 0, up = step === 2 ? 3 : step ? -0.5 : 0; // +x is the kid's own left
    K.cyl(24, 26, 50, 12, function (x, y, z, n) { return mix(sk[1], sk[0], 0.3); }, 0, 96, -4); w = TOP[look.top](K, Body(0), cl, true, mix(sk[0], sk[1], 0.45));
    var leg = w.bare ? (hj ? h[0] : sk[0]) : w.pants || (look.topColor === 'blue' ? 0x4c4a63 : 0x4a6fc4), sock = hj ? h[0] : WHITE, legd = mix(leg, INK, 0.35);
    if (w.skirt) K.add(loft([[-2, 60, 32, 0, 2.3], [-20, 71, 41, 0, 2.2], [-46, 86, 52, 0, 2.1], [-74, 99, 61, 0, 2.1], [-79, 94, 57, 0, 2.1], [-72, 66, 38, 0, 2.1]], 32, function (q, a, j) { var k = 1 + 0.045 * Math.sin(a * 9) * Math.min(1, j / 3); q[0] = q[0] * k + lead * j * 1.2; q[2] *= k; return q; }), cloth(cl[0], cl[1])), K.add(loft([[3, 60, 32, 0, 2.4], [2, 66, 38, 0, 2.4], [-6, 67, 39, 0, 2.4], [-7, 60, 32, 0, 2.4]], 28), cl[2]), [[-56, -38], [-20, -26], [22, -40], [56, -28], [-74, -62], [-38, -60], [0, -64], [42, -62], [78, -60]].forEach(function (q) { [1, -1].forEach(function (s) { var v = (-q[1] - 2) / 72, ww = 61 + 39 * v, d = 33 + 29 * v; K.add(new T.SphereGeometry(6, 8, 4), cl[2], q[0] * s, q[1], s * d * Math.sqrt(1 - q[0] * q[0] / ww / ww), 0, 0, 0, 1, 1, 0.45); }); });
    else K.add(loft([[-44, 58, 30, 0, 2.5], [-52, 61, 33, 0, 2.5], [-76, 61, 34, 0, 2.5], [-88, 44, 28, 0, 2.4], [-91, 4, 4, 0, 2.4]], 22), cloth(w.shorts || leg, mix(w.shorts || leg, INK, 0.35)));
    b.add(K.mesh()); b.scale.setScalar(U); b.position.y = 84 * (1 - U) + up; if (look.extra !== 'phone') chest(b, look);
    // legs. How the drawing walks: the leg in front reaches down, the other one is bent with its foot off the ground
    function legOn(s) {
      var how = lead ? (s === lead ? 1 : -1) : step === 2 && s === (back ? -1 : 1) ? 2 : 0, x = s * 9.5, p = how === 1 ? [[x, 37 + up, 0], [x + s * 1.5, 24, 8], [s * 11.5, 9, 9]] : how === -1 ? [[x, 37 + up, 0], [x + s, 26, 3], [s * 10.5, 17, -9]] : how === 2 ? [[x, 37 + up, 0], [x + s, 27, 8], [s * 10.5, 15, 1]] : [[x, 37 + up, 0], [x + s, 24, 1], [s * 10.8, 9, 0]], a = p[2], tilt = how === -1 ? 0.75 : how === 2 ? 0.3 : 0, // the toes point down on the foot in the air
        r = w.bare ? 4.6 : 6.6, G = F.kit(), q;
      L.limb(p, [r + 0.6, r], cloth(leg, legd), 6, 8); if (!w.bare) L.limb([[a[0], a[1] + 3, a[2] + 0.5], [a[0], a[1] - 1, a[2]]], r + 0.8, legd, 2, 9); else L.limb([[a[0] + (p[1][0] - a[0]) * 0.3, a[1] + 5, a[2] + (p[1][2] - a[2]) * 0.3], [a[0], a[1] - 2, a[2]]], 5.3, cloth(sock, mix(sock, INK, 0.25)), 2, 9);
      if (w.shorts) L.limb([p[0], [p[1][0] + s * 0.6, p[1][1] + 1.5, p[1][2]]], [8.2, 8], cloth(w.shorts, mix(w.shorts, INK, 0.35)), 3, 10);
      G.ball(1, cloth(cl[2], mix(cl[2], INK, 0.35)), 0, -1.5, 2.5, 7.4, 6.2, 10.5, 10); G.add(new T.CylinderGeometry(1, 1, 3.6, 14), WHITE, 0, -6.4, 2.6, 0, 0, 0, 8, 1, 11.4); G.box(8, 1.1, 1.2, WHITE, 0, 3.8, 7.2, 0.7); G.box(8.4, 1.1, 1.2, WHITE, 0, 1.8, 9.9, 0.8);
      if (how === -1) [-3, 1, 5].forEach(function (z) { G.box(8, 0.8, 1.4, 0xa3a7b5, 0, -8.3, z); }); pour(L, G.geo(), a[0] + s, a[1] - 0.8, a[2], tilt, s * 0.12, 0);
    }
    legOn(-1); legOn(1);
    function armOn(s) {
      var how = lead ? (s === lead ? -1 : 1) : 0, y = 77 + up, x = s * 17.5, p = how > 0 ? [[x, y, 0], [s * 25, 65 + up, 5], [s * 21, 56 + up, 15]] : how < 0 ? [[x, y, 0], [s * 26, 65 + up, -5], [s * 28, 53 + up, -12]] : [[x, y, 0], [s * 25, 64 + up, 0], [s * 26, 50 + up, 3]], e = p[2], sl = w.sleeve === 2, c = cloth(w.arm, w.armd), bare = hj && !sl ? h[1] : sk[0];
      if (sl) { L.limb(p, [7.2, 6.2], c, 6, 8); L.limb([[e[0] - (e[0] - p[1][0]) * 0.18, e[1] + 2, e[2] - (e[2] - p[1][2]) * 0.18], e], 6.8, w.cuff, 1, 9); } else { L.limb(p, [4.8, 4], cloth(bare, mix(bare, sk[1], 0.8)), 8, 8); L.limb([p[0], [(p[0][0] + p[1][0]) / 2 + s * 1.2, (p[0][1] + p[1][1]) / 2 + 0.5, p[1][2] * 0.4], [p[1][0], p[1][1] - 1, p[1][2]]], [7, 7.4], c, 5, 9); if (w.stripes) L.limb([[p[1][0], p[1][1] + 1.4, p[1][2] * 0.9], [p[1][0], p[1][1] - 0.6, p[1][2]]], 7.8, w.stripes, 1, 9); }
      L.ball(6.6, c, x, y - 0.5, 0, 1, 1, 1, 9); L.ball(5.6, cloth(sk[0], sk[1]), e[0], e[1] - 3, e[2] + 0.6, 1, 1.05, 0.95, 10);
      if (look.extra === 'phone' && s === 1) { L.box(11, 17, 2.6, GOLD, e[0] + 1, e[1] + 4, e[2] + 6, -0.15, 0, -0.2); L.box(5, 5, 0.6, 0xff74b1, e[0] + 1, e[1] + 4, e[2] + 7.8, -0.15, 0, 0.6); L.ball(4, cloth(sk[0], sk[1]), e[0], e[1] - 2, e[2] + 5.5, 1.2, 0.9, 0.8, 8); }
    }
    armOn(-1); armOn(1); g.add(L.mesh());
    // the head: the drawing's own size and lean
    var head3 = headOn(look, face, true); head3.position.y = 0; hg.add(head3); hg.scale.setScalar(0.52); hg.position.set(0, 78.7 + up, 0); if (lead) hg.rotation.z = -lead * 1.6 * PI / 180; g.add(b, hg);
    g.scale.setScalar(tall); if (back) g.rotation.y = PI; all.add(g);
    var sh = new T.Mesh(new T.CircleGeometry(27 * tall, 28), new T.MeshBasicMaterial({color: INK, transparent: true, opacity: 0.2, depthWrite: false})); sh.rotation.x = -PI / 2; sh.position.y = -0.4; all.add(sh); return all;
  };
})();

;/* Future Leaders in 3D: the park, the church, the school and the library. Meters; people stand on y = 0 around z = 1, the camera is at z = 7.5.
   Every place: one mesh of painted solids (S), one of things that shine by themselves (G), one of soft shadows and light (air), and a few that move.
   A tall phone sees the middle 42% of the width: x from -0.2 to 0.2 for every meter away from the camera. */
(function () {
  var T = window.THREE, F = window.F, P3 = window.P3; if (!P3) return;
  var RED = 0xea4335, ORANGE = 0xff8c21, YELLOW = 0xffd23e, GREEN = 0x41b04b, TEAL = 0x1fb8ae, BLUE = 0x3380e6, PURPLE = 0x8e52d6, PINK = 0xff74b1, WHITE = 0xfffaf0, WOOD = 0xc98a4d, DARKWOOD = 0x8a5a34;
  var AT = [0, 1.6, 7.5], LOOK = [0, 0.55, -2], PI = Math.PI;

  // ---- tools ----
  function ramp(c, lo, hi, y0, y1, dark) { // darker below, lighter above, in 10 steps
    var l = [], i, a = F.mix(c, dark || 0x3a2a63, lo), b = F.mix(c, 0xffffff, hi); for (i = 0; i < 10; i++) l.push(i < 5 ? F.mix(a, c, i / 5) : F.mix(c, b, (i - 5) / 4));
    return function (x, y) { return l[Math.max(0, Math.min(9, Math.floor((y - y0) / (y1 - y0) * 10)))]; };
  }
  function soft(w, h, d, r) { // a box with rounded edges
    var g = new T.BoxGeometry(2, 2, 2, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, H = [w / 2, h / 2, d / 2], i, k, v, q = [0, 0, 0], o = [0, 0, 0], l; r = Math.min(r, H[0] * 0.98, H[1] * 0.98, H[2] * 0.98);
    for (i = 0; i < p.count; i++) {
      for (k = 0; k < 3; k++) { v = k === 0 ? p.getX(i) : k === 1 ? p.getY(i) : p.getZ(i); q[k] = (v < 0 ? -1 : 1) * (H[k] - r); o[k] = Math.abs(v) > 0.9 ? (v < 0 ? -1 : 1) : 0; }
      l = Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2]); n.setXYZ(i, o[0] / l, o[1] / l, o[2] / l); p.setXYZ(i, q[0] + o[0] / l * r, q[1] + o[1] / l * r, q[2] + o[2] / l * r);
    }
    return g;
  }
  function rb(K, w, h, d, r, c, x, y, z, rx, ry, rz) { return K.add(soft(w, h, d, r), typeof c === 'function' ? c : ramp(c, 0.13, 0.05, -h / 2, h / 2), x, y, z, rx, ry, rz); }
  function flat(K, x0, x1, z0, z1, y, c, nx, nz) { var g = new T.PlaneGeometry(x1 - x0, z1 - z0, nx || 1, nz || 1); g.rotateX(-PI / 2); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2); return K.add(g, c); } // color fn gets real x and z
  function wall(K, x0, x1, y0, y1, z, c) { var g = new T.PlaneGeometry(x1 - x0, y1 - y0, 1, 4); g.translate((x0 + x1) / 2, (y0 + y1) / 2, z); return K.add(g, c); }
  function side(K, s, x, z0, z1, y0, y1, c) { var g = new T.PlaneGeometry(z1 - z0, y1 - y0, 1, 4); g.rotateY(s < 0 ? PI / 2 : -PI / 2); g.translate(s * x, (y0 + y1) / 2, (z0 + z1) / 2); return K.add(g, c); }
  function boards(K, x0, x1, z0, z1, y, w, cols) { var i, n = Math.round((x1 - x0) / w); w = (x1 - x0) / n; for (i = 0; i < n; i++) { flat(K, x0 + i * w, x0 + (i + 1) * w - 0.012, z0, z1, y, cols[(i * 5 + (i >> 1)) % cols.length]); } flat(K, x0, x1, z0, z1, y - 0.01, F.shade(cols[0], 0.72)); }
  function pile(mat) { // geometry made once, put down many times, one drawing step
    var l = [], M = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), O = {
      put: function (g, x, y, z, ry, s, rz) { g = g.clone(); g.applyMatrix4(M.compose(new T.Vector3(x || 0, y || 0, z || 0), q.setFromEuler(e.set(0, ry || 0, rz || 0)), new T.Vector3(s || 1, s || 1, s || 1))); l.push(g); return O; },
      mesh: function () { var m = new T.Mesh(T.mergeGeometries(l), mat || F.mat); l = []; return m; }
    }; return O;
  }
  function air() { // soft shadows, pools of light and sunbeams: every corner has its own see-through-ness
    var p = [], c = [], col = new T.Color(), O = {
      tri: function (a, b, d, al, bl, dl, hex) { col.setHex(hex); p.push(a[0], a[1], a[2], b[0], b[1], b[2], d[0], d[1], d[2]); c.push(col.r, col.g, col.b, al, col.r, col.g, col.b, bl, col.r, col.g, col.b, dl); return O; },
      four: function (q, al, hex) { O.tri(q[0], q[1], q[2], al[0], al[1], al[2], hex); return O.tri(q[0], q[2], q[3], al[0], al[2], al[3], hex); },
      spot: function (x, y, z, rx, rz, hex, k, up) { var i, a, b, m = [x, y, z], n = 14; for (i = 0; i < n; i++) { a = i / n * 2 * PI; b = (i + 1) / n * 2 * PI; O.tri(m, up ? [x + Math.cos(a) * rx, y + Math.sin(a) * rz, z] : [x + Math.cos(a) * rx, y, z - Math.sin(a) * rz], up ? [x + Math.cos(b) * rx, y + Math.sin(b) * rz, z] : [x + Math.cos(b) * rx, y, z - Math.sin(b) * rz], k, 0, 0, hex); } return O; },
      shade: function (x, z, rx, rz, k, y) { return O.spot(x, (y || 0) + 0.014, z, rx, rz, 0x2a1a4a, k || 0.35); },
      mesh: function () { var g = new T.BufferGeometry(), m; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 4)); m = new T.Mesh(g, new T.MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide})); m.renderOrder = 5; return m; }
    }; return O;
  }
  function one(make, mat) { var K = F.kit(); make(K); return K.geo(); }
  function solo(make, x, y, z, mat) { var K = F.kit(), m; make(K); m = K.mesh(mat); m.position.set(x || 0, y || 0, z || 0); return m; }
  function archPts(w, h, n) { var l = [[-w / 2, 0], [w / 2, 0]], i, a; for (i = 0; i <= n; i++) { a = i / n * PI; l.push([Math.cos(a) * w / 2, h - w / 2 + Math.sin(a) * w / 2]); } return l; }
  function sky(G, z, w, y0, y1, top, low) { var g = new T.PlaneGeometry(w, y1 - y0, 1, 10); g.translate(0, (y0 + y1) / 2, z); G.add(g, function (x, y) { return F.mix(low, top, (y - 1) / (y1 - 1)); }); }
  function tree(K, x, z, s, seg, dark, bare) { // the drawing's round tree
    var c = dark || 0x4fb84f, b = [[-0.42, 1.12, 0.05, 0.4], [0.42, 1.18, -0.05, 0.42], [0, 1.62, -0.05, 0.5], [0.08, 1.12, 0.28, 0.4], [-0.1, 1.2, -0.3, 0.38]], i, q;
    K.cyl(0.1 * s, 0.17 * s, 1 * s, 8, ramp(DARKWOOD, 0.3, 0.05, -0.5 * s, 0.6 * s), x, 0.5 * s, z); if (bare) return;
    for (i = 0; i < b.length; i++) { q = b[i]; K.ball(q[3] * s, ramp(i % 2 ? F.mix(c, 0x8ae07a, 0.25) : c, 0.34, 0.3, -q[3] * s * 0.95, q[3] * s, 0x23905a), x + q[0] * s, q[1] * s, z + q[2] * s, 1, 0.95, 1, seg || 10); }
  }
  function cloud(K, x, y, z, s) { [[-1, 0, 0.55], [-0.3, 0.35, 0.75], [0.6, 0.2, 0.65], [1.25, -0.05, 0.45]].forEach(function (q) { K.ball(q[2] * s, ramp(0xf4fbff, 0.1, 0.6, -q[2] * s, q[2] * s * 0.6), x + q[0] * s, y + q[1] * s, z, 1, 0.9, 0.7, 10); }); }
  function pot(K, x, y, z, s, c, bloom) { // a potted plant
    var i, a; K.cyl(0.24 * s, 0.17 * s, 0.4 * s, 12, ramp(c, 0.25, 0.1, -0.2 * s, 0.2 * s), x, y + 0.2 * s, z); K.cyl(0.27 * s, 0.27 * s, 0.08 * s, 12, F.mix(c, 0xffffff, 0.15), x, y + 0.4 * s, z);
    for (i = 0; i < 9; i++) { a = i * 2.4; K.ball(0.17 * s, ramp(i % 3 ? GREEN : 0x6fcf5f, 0.3, 0.25, -0.17 * s, 0.17 * s), x + Math.cos(a) * 0.2 * s * (0.4 + i % 3 * 0.35), y + (0.55 + (i * 7 % 9) * 0.055) * s, z + Math.sin(a) * 0.17 * s, 0.7, 1.3, 0.7, 7); if (bloom) K.ball(0.075 * s, bloom[i % bloom.length], x + Math.cos(a) * 0.27 * s, y + (0.72 + (i * 5 % 9) * 0.045) * s, z + 0.13 * s + Math.sin(a) * 0.1 * s, 1, 1, 1, 7); }
  }
  function note(K, x, y, s, c) { K.ball(0.09 * s, c, x, y, 0, 1.2, 0.9, 0.5, 8); K.box(0.035 * s, 0.36 * s, 0.03, c, x + 0.085 * s, y + 0.18 * s, 0); K.box(0.15 * s, 0.07 * s, 0.03, c, x + 0.15 * s, y + 0.33 * s, 0, 0, 0, -0.35); }

  // ---- church ----
  P3.places.church = function (scene) {
    var S = pile(), K = F.kit(), G = F.kit(), a = air(), CREAM = 0xffe9bf, W = 4.6, BACK = -8, i, j, flames = [], steam = [], pigeon, head, banner, dust;
    scene.background = new T.Color(0xf6d79c); F.light(scene, 0xfff8ea, 0xb08c86, 2.35, -2.5, 4, 7, 1.6);
    // floor, red carpet with gold edges, the step up
    boards(K, -W, W, BACK, 8, 0, 0.42, [0xc9824a, 0xd08c53, 0xc47d46]);
    flat(K, -1, 1, -4.3, 8, 0.012, 0xd8504a); flat(K, -0.88, -0.76, -4.3, 8, 0.018, YELLOW); flat(K, 0.76, 0.88, -4.3, 8, 0.018, YELLOW);
    rb(K, W * 2, 0.18, 4, 0.03, 0xd99a5b, 0, 0.09, -6.3); rb(K, W * 2, 0.18, 3.6, 0.03, 0xe3a868, 0, 0.27, -6.5);
    rb(K, 2, 0.02, 0.42, 0.01, 0xd8504a, 0, 0.19, -4.52); rb(K, 2, 0.19, 0.02, 0.01, 0xc4433e, 0, 0.09, -4.29); rb(K, 2, 0.18, 0.02, 0.01, 0xc4433e, 0, 0.27, -4.69); flat(K, -1, 1, -7.4, -4.7, 0.372, 0xd8504a);
    // walls: cream above, wood boards below
    var low = function (x, y) { return F.mix(0xf7d59d, CREAM, y / 2.6); }, end = [[-W, 0], [W, 0], [W, 3.7], [0, 5.9], [-W, 3.7]];
    K.plate(end, 0.1, ramp(CREAM, 0.05, 0.25, 0, 6), 0, 0, BACK - 0.05);
    [-1, 1].forEach(function (s) { side(K, s, W, BACK, 8, 0, 3.75, low); });
    function panel(n, w) { return one(function (k) { for (var q = 0; q < n; q++) k.box(w / n - 0.025, 1.02, 0.04, ramp(q % 2 ? 0xd99a5b : 0xdfa266, 0.13, 0.05, -0.5, 0.5), -w / 2 + (q + 0.5) * w / n, 0.51, 0); rb(k, w, 0.09, 0.12, 0.03, 0xb9763d, 0, 1.06, 0.02); rb(k, w, 0.12, 0.09, 0.02, 0xb3763b, 0, 0.06, 0.02); }); }
    S.put(panel(14, 2 * W), 0, 0.36, BACK + 0.03); var sp = panel(9, 4.1); [-1, 1].forEach(function (s) { S.put(sp, s * (W - 0.03), 0.36, -6.1, -s * PI / 2); S.put(sp, s * (W - 0.03), 0, -2.2, -s * PI / 2); S.put(sp, s * (W - 0.03), 0, 1.9, -s * PI / 2); });
    // the wooden roof and its curved beams
    [-1, 1].forEach(function (s) { var g = new T.PlaneGeometry(5.12, 16, 9, 1); g.rotateX(PI / 2); K.add(g, function (x) { return Math.round(x * 1.76) % 2 ? 0xc98a4d : 0xd2955a; }, s * 2.3, 4.8, 0, 0, 0, -s * 0.446); });
    var truss = one(function (k) { [-1, 1].forEach(function (s) { k.limb([[s * 4.55, 2.5, 0], [s * 4.2, 3.35, 0], [s * 2.6, 4.25, 0], [0, 4.72, 0]], 0.09, 0xa8672f, 9, 6); k.box(5.0, 0.2, 0.18, 0x96602c, s * 2.28, 4.68, 0, 0, 0, -s * 0.446); }); rb(k, 0.16, 1, 0.16, 0.03, 0xa8672f, 0, 5.2, 0); });
    [-7.6, -5.2, -2.8, -0.4].forEach(function (z) { S.put(truss, 0, 0, z); });
    // colored glass
    function glass(cols) {
      return [one(function (g) { g.plate(archPts(1.2, 2.5, 12), 0.03, function (x, y) { return F.mix(cols[0], 0xffffff, 0.12 + y * 0.12); }); g.plate([[-0.6, 0], [0.6, 0], [0.6, 0.98], [0, 0.55], [-0.6, 0.98]], 0.03, function (x, y) { return F.mix(cols[1], 0xffffff, y * 0.25); }, 0, 0, 0.012); g.cyl(0.42, 0.42, 0.02, 16, F.mix(cols[2], 0xffffff, 0.55), 0, 1.6, 0.012, PI / 2); g.cyl(0.29, 0.29, 0.03, 16, cols[2], 0, 1.6, 0.016, PI / 2); }),
        one(function (g) { var l = archPts(1.2, 2.5, 12), n = l.slice(2).map(function (q) { return [q[0], q[1], 0]; }); g.limb([[0.6, 0, 0]].concat(n, [[-0.6, 0, 0]]), 0.075, 0xa8672f, 26, 6); rb(g, 1.5, 0.12, 0.22, 0.04, 0xb9763d, 0, -0.02, 0.05); g.box(0.035, 2.45, 0.03, 0x7d5a63, 0, 1.24, 0.02); g.box(1.2, 0.035, 0.03, 0x7d5a63, 0, 1.6, 0.02); g.limb([[-0.6, 0.98, 0.03], [-0.3, 0.765, 0.03], [0, 0.55, 0.03], [0.3, 0.765, 0.03], [0.6, 0.98, 0.03]], 0.018, 0x7d5a63, 4, 4); })];
    }
    var SG = pile(F.glow), g1 = glass([0x7fd0f0, 0x4fb86a, YELLOW]), g2 = glass([0x7fd0f0, PURPLE, ORANGE]), g3 = glass([0xffb3cf, BLUE, YELLOW]), g4 = glass([0xffb3cf, TEAL, YELLOW]);
    function hang(g, x, y, z, ry) { SG.put(g[0], x, y, z, ry); S.put(g[1], x, y, z, ry); }
    hang(g1, -2.3, 1.75, BACK + 0.04); hang(g2, 2.3, 1.75, BACK + 0.04); hang(g3, -W + 0.05, 1.5, -5.4, PI / 2); hang(g4, W - 0.05, 1.5, -5.4, -PI / 2); hang(g1, -W + 0.05, 1.5, -2.2, PI / 2); hang(g2, W - 0.05, 1.5, -2.2, -PI / 2);
    // the cross
    rb(K, 0.24, 2.05, 0.14, 0.04, 0xa8672f, 0, 3.25, BACK + 0.12); rb(K, 1.24, 0.24, 0.15, 0.04, 0xb07038, 0, 3.6, BACK + 0.12); a.spot(0, 3.5, BACK + 0.03, 1.5, 1.6, 0xfffdf0, 0.85, true);
    // table with candles, flowers either side
    rb(K, 1.7, 0.08, 0.6, 0.03, 0xb9763d, 0, 1.2, -7.2); rb(K, 1.5, 0.78, 0.45, 0.04, WOOD, 0, 0.78, -7.2); rb(K, 0.7, 0.62, 0.03, 0.01, WHITE, 0, 0.92, -6.88); rb(K, 0.72, 0.03, 0.62, 0.01, WHITE, 0, 1.25, -7.2);
    [-0.6, 0.6].forEach(function (x) { K.cyl(0.05, 0.09, 0.08, 10, YELLOW, x, 1.28, -7.15); K.cyl(0.035, 0.035, 0.3, 8, WHITE, x, 1.46, -7.15); var f = solo(function (k) { k.ball(0.05, 0xffb02e, 0, 0.07, 0, 0.8, 1.6, 0.8, 8); k.ball(0.028, 0xfff6c8, 0, 0.05, 0.03, 0.8, 1.6, 0.8, 7); }, x, 1.62, -7.15, F.glow); scene.add(f); flames.push(f); a.spot(x, 1.72, -7.1, 0.32, 0.32, 0xffe28a, 0.5, true); });
    [-1.2, 1.2].forEach(function (x) { K.cyl(0.05, 0.2, 0.5, 10, WOOD, x, 0.6, -6.5); pot(K, x, 0.85, -6.5, 0.72, 0x7fd0f0, [WHITE, PINK, YELLOW]); });
    // the piano, with the casserole on it
    var piano = one(function (k) {
      rb(k, 1.45, 1.15, 0.45, 0.05, 0x8d5630, 0, 0.62, 0); rb(k, 1.55, 0.08, 0.55, 0.03, 0xa3683b, 0, 1.22, 0); rb(k, 1.45, 0.1, 0.34, 0.03, 0xa3683b, 0, 0.7, 0.36); rb(k, 1.28, 0.05, 0.24, 0.01, 0xfffaf0, 0, 0.77, 0.38);
      for (var q = 0; q < 14; q++) if (q % 7 !== 2 && q % 7 !== 6) k.box(0.045, 0.03, 0.13, 0x2c2438, -0.55 + q * 0.085, 0.81, 0.33); rb(k, 0.55, 0.36, 0.03, 0.01, WHITE, 0, 1.0, 0.25, -0.15); k.box(0.4, 0.02, 0.01, 0x9a8fb0, 0, 1.06, 0.262, -0.15); k.box(0.4, 0.02, 0.01, 0x9a8fb0, 0, 0.98, 0.274, -0.15); [-0.64, 0.64].forEach(function (x) { rb(k, 0.09, 0.7, 0.1, 0.03, 0x8d5630, x, 0.36, 0.46); });
      rb(k, 0.62, 0.09, 0.32, 0.04, RED, 0, 0.5, 0.95); [-0.24, 0.24].forEach(function (x) { k.cyl(0.03, 0.03, 0.46, 6, DARKWOOD, x, 0.23, 0.95); });
      rb(k, 0.52, 0.16, 0.34, 0.06, BLUE, 0.3, 1.35, 0); rb(k, 0.46, 0.05, 0.28, 0.02, 0xffc14d, 0.3, 1.43, 0); [[0.16, 0.05], [0.34, -0.05], [0.42, 0.07], [0.24, -0.06]].forEach(function (q) { k.ball(0.045, 0xe88a2c, q[0], 1.455, q[1], 1, 0.6, 1, 7); }); [-0.01, 0.61].forEach(function (x) { rb(k, 0.1, 0.05, 0.16, 0.02, BLUE, x, 1.38, 0); });
    });
    S.put(piano, -2.75, 0.36, -6.6, 0.42); a.shade(-2.7, -6.4, 1.1, 0.7, 0.35, 0.36);
    for (i = 0; i < 3; i++) { var st = new T.Mesh(one(function (k) { k.ball(0.07, 0xffffff, 0, 0, 0, 1, 1.4, 0.6, 7); }), new T.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.4, depthWrite: false})); st.position.set(-2.47, 1.9, -6.7); scene.add(st); steam.push(st); }
    // where the choir stands: a rail, three song stands (they're practicing one note)
    [0, 1, 2].forEach(function (q) { var x = 1.95 + q * 0.75, z = -6.2 - q * 0.25; K.cyl(0.025, 0.025, 0.95, 6, 0x5a4d72, x, 0.83, z); K.cyl(0.05, 0.16, 0.05, 8, 0x5a4d72, x, 0.38, z); rb(K, 0.5, 0.36, 0.03, 0.02, [TEAL, PURPLE, BLUE][q], x, 1.36, z, -0.35, -0.2); rb(K, 0.42, 0.3, 0.02, 0.01, WHITE, x, 1.375, z + 0.025, -0.35, -0.2); K.ball(0.035, 0x2c2438, x - 0.02, 1.34, z + 0.06, 1.2, 0.9, 0.5, 7); K.box(0.014, 0.13, 0.012, 0x2c2438, x + 0.018, 1.4, z + 0.045, -0.35); });
    // the pews
    function bench(w) {
      return one(function (k) {
        rb(k, w, 0.52, 0.08, 0.035, ramp(0xb26e33, 0.16, 0.1, -0.26, 0.26), 0, 0.68, 0.2, 0.12); rb(k, w, 0.09, 0.13, 0.04, 0xc07c42, 0, 0.95, 0.23); rb(k, w, 0.07, 0.5, 0.03, 0xb9763d, 0, 0.45, -0.05); rb(k, w - 0.1, 0.3, 0.05, 0.02, 0x8c5228, 0, 0.24, 0.12); rb(k, w * 0.8, 0.06, 0.1, 0.02, 0x9c5f2e, 0, 0.62, 0.29);
        [-1, 1].forEach(function (s) { rb(k, 0.1, 0.66, 0.62, 0.05, 0x9c5f2e, s * w / 2, 0.33, 0); rb(k, 0.11, 0.4, 0.2, 0.05, 0xa8672f, s * w / 2, 0.8, 0.22); k.cyl(0.11, 0.11, 0.115, 12, 0xc07c42, s * w / 2, 1, 0.22, 0, 0, PI / 2); });
        [[-0.3, RED], [-0.17, BLUE], [0.2, RED], [0.33, GREEN]].forEach(function (q) { k.box(0.11, 0.2, 0.05, ramp(q[1], 0.15, 0.1, -0.1, 0.1), q[0] * w, 0.74, 0.3, 0.1); k.box(0.012, 0.09, 0.01, YELLOW, q[0] * w, 0.76, 0.327, 0.1); k.box(0.05, 0.012, 0.01, YELLOW, q[0] * w, 0.775, 0.328, 0.1); });
      });
    }
    var pew = bench(3.1);
    [-3.5, -2.2, -0.9].forEach(function (z) { [-1, 1].forEach(function (s) { S.put(pew, s * 2.88, 0, z); a.shade(s * 2.88, z + 0.15, 1.95, 0.75, 0.42); }); });
    var near = bench(1.8); [-1, 1].forEach(function (s) { S.put(near, s * 2.62, 0, 2.95); a.shade(s * 2.6, 3.1, 1.3, 0.7, 0.4); });
    // somebody's Sunday hat, and a fan on the near pew
    K.cyl(0.27, 0.29, 0.035, 18, YELLOW, 1.98, 1.05, 3.18); K.add(new T.SphereGeometry(0.16, 12, 5, 0, PI * 2, 0, PI / 2), ramp(YELLOW, 0.05, 0.3, 0, 0.16), 1.98, 1.06, 3.18, 0, 0, 0, 1, 0.95, 1); K.cyl(0.165, 0.17, 0.05, 14, PURPLE, 1.98, 1.09, 3.18); K.ball(0.06, PINK, 1.86, 1.12, 3.32, 1, 1, 1, 8); K.ball(0.03, YELLOW, 1.85, 1.13, 3.37, 1, 1, 1, 6);
    // lamps
    [[-2.05, -2.8], [2.05, -2.8], [-2.05, -7.0], [2.05, -7.0], [-1.55, 0.2], [1.55, 0.2]].forEach(function (q, n) { if (n === 2 || n === 3) return; var y = n > 3 ? 2.95 : 3.2; K.cyl(0.012, 0.012, 1.6, 5, 0x7a4524, q[0], y + 0.95, q[1]); K.cone(0.17, 0.16, 12, 0x96602c, q[0], y + 0.18, q[1]); G.ball(0.17, function (x, yy) { return F.mix(0xffe08a, 0xfffbe6, 0.5 - yy * 3); }, q[0], y, q[1], 1, 1, 1, 12); a.spot(q[0], y, q[1] + 0.2, 0.55, 0.55, 0xfff0b8, 0.45, true); });
    // sun through the glass
    [[-1, -5.4, 0xfff3cf], [-1, -2.2, 0xfff3cf]].forEach(function (q) { a.four([[-W + 0.1, 3.7, q[1] - 0.3], [-W + 0.1, 1.8, q[1] + 0.55], [-1.2, 0.02, q[1] + 1.6], [0.6, 0.02, q[1] + 0.7]], [0.38, 0.38, 0, 0], q[2]); });
    [[-2.35, 0.55, [0x9fdcf7, YELLOW, 0x7ddb8c]], [1.55, 0.75, [0x9fdcf7, ORANGE, 0xb78cf0]]].forEach(function (q) { for (var n = 0; n < 6; n++) { var c = n % 2, l = n >> 1, x = q[0] + c * 0.42 + l * 0.16, z = q[1] + l * 0.44; a.four([[x, 0.024, z], [x + 0.39, 0.024, z], [x + 0.6, 0.024, z + 0.43], [x + 0.21, 0.024, z + 0.43]], [0.12, 0.12, 0.3, 0.3], q[2][l]); } });
    a.four([[-W, 0.36, BACK + 0.09], [W, 0.36, BACK + 0.09], [W, 0.365, BACK + 0.9], [-W, 0.365, BACK + 0.9]], [0.3, 0.3, 0, 0], 0x5a2a3a);
    // the pigeon who came in and sat in the front row
    pigeon = new T.Group(); pigeon.add(solo(function (k) { k.ball(0.15, ramp(0xa3a7b5, 0.2, 0.25, -0.15, 0.15), 0, 0.17, 0, 1.25, 1, 0.95, 12); k.ball(0.12, 0x7d8294, -0.07, 0.19, 0.08, 1.35, 0.75, 0.5, 9); k.ball(0.08, 0x7d8294, -0.22, 0.16, 0, 1.6, 0.5, 0.8, 8); k.ball(0.1, 0x5fb79a, 0.12, 0.27, 0, 0.9, 1.1, 0.9, 9); [-0.05, 0.05].forEach(function (z) { k.cyl(0.012, 0.012, 0.08, 5, ORANGE, 0.02, 0.02, z); }); }));
    head = solo(function (k) { k.ball(0.085, ramp(0xa3a7b5, 0.1, 0.25, -0.08, 0.08), 0, 0.06, 0, 1, 1, 1, 10); k.cone(0.03, 0.09, 7, ORANGE, 0.1, 0.05, 0, 0, 0, -PI / 2); [-1, 1].forEach(function (s) { k.ball(0.026, WHITE, 0.035, 0.08, s * 0.07, 1, 1, 0.6, 7); k.ball(0.014, 0x2c2438, 0.045, 0.082, s * 0.084, 1, 1, 0.6, 6); }); }, 0.15, 0.34, 0);
    pigeon.add(head); pigeon.position.set(-1.72, 0.99, -3.27); pigeon.rotation.y = -0.5; pigeon.scale.setScalar(1.35); scene.add(pigeon);
    // dust in the sunbeam
    dust = solo(function (k) { var d = F.dice(77), q; for (q = 0; q < 22; q++) k.ball(0.012 + d() * 0.012, 0xfff6d0, -3.4 + d() * 2.6, 0.7 + d() * 2.1, -4 + d() * 4, 1, 1, 1, 4); }, 0, 0, 0, F.glow); scene.add(dust);
    S.put(K.geo()); SG.put(G.geo()); scene.add(S.mesh(), SG.mesh(), a.mesh());
    return {at: AT, look: LOOK, fov: 40, lit: true, sway: 0.05, update: function (t) {
      var k, q; for (k = 0; k < 2; k++) flames[k].scale.set(1, 1 + Math.sin(t * 9 + k * 2) * 0.1 + Math.sin(t * 5.3 + k) * 0.08, 1);
      for (k = 0; k < 3; k++) { q = (t * 0.22 + k / 3) % 1; steam[k].position.y = 1.92 + q * 0.6; steam[k].position.x = -2.47 + Math.sin(q * 7 + k) * 0.05; steam[k].scale.setScalar(0.6 + q); steam[k].material.opacity = 0.5 * Math.sin(q * PI); }
      q = t % 9; head.rotation.y = q < 3 ? 0 : q < 6 ? -1.1 : 0.5; head.position.x = 0.15 + (q > 7 ? Math.abs(Math.sin(t * 7)) * 0.045 : 0); pigeon.position.y = 0.99 + (q > 2.8 && q < 3.1 ? 0.03 : 0); dust.position.set(Math.sin(t * 0.2) * 0.18, Math.sin(t * 0.13) * 0.2, 0);
    }};
  };

  // ---- park ----
  P3.places.park = function (scene) {
    var S = pile(), K = F.kit(), G = F.kit(), a = air(), D = F.dice(41), i, seats = [], ducks = [], tail, sun, kite, clouds = [], fly = [], sq;
    scene.background = new T.Color(0x9fe0fa); F.light(scene, 0xffffff, 0xc4d8a4, 2.4, -4, 6, 7, 1.7);
    sky(G, -66, 100, -4, 26, 0x55bdf2, 0xd3f3fc);
    // grass: lighter far away, in soft patches
    flat(K, -26, 26, -34, 8, 0, function (x, y, z) { var p = Math.sin(x * 1.1 + z * 0.6) * Math.sin(z * 0.9 - x * 0.5); return F.mix(F.mix(0x5cc25a, 0x8fdc78, (2 - z) / 26), p > 0 ? 0x86d86a : 0x43ad50, Math.abs(p) * 0.32); }, 40, 34);
    // the far hills, and the rest of town
    K.ball(11, ramp(0x9be08a, 0.05, 0.25, 0, 11), -13, -4.6, -33, 1.5, 0.75, 0.6, 18); K.ball(12, ramp(0x86d67b, 0.05, 0.25, 0, 12), 12, -5.4, -32, 1.6, 0.76, 0.6, 18); K.ball(9, ramp(0x74cc6c, 0.05, 0.2, 0, 9), 0.5, -5, -29, 2, 0.74, 0.5, 18);
    [[-8.4, 1.9, -24.2, 1.5, YELLOW, RED], [-6.3, 1.7, -24, 1.2, 0xffb3cf, PURPLE], [-4.3, 1.55, -23.9, 1.4, 0xbfeaff, ORANGE], [5.0, 1.55, -23.9, 1.3, 0xffd9a0, TEAL], [9.3, 1.9, -24.2, 1.5, WHITE, BLUE], [11.4, 1.9, -24.4, 1.3, 0xffb3cf, GREEN]].forEach(function (q) { var s = q[3]; rb(K, s, s, s * 0.8, 0.08, q[4], q[0], q[1], q[2]); K.cone(s * 0.86, s * 0.6, 4, q[5], q[0], q[1] + s * 0.78, q[2], 0, PI / 4); K.box(s * 0.22, s * 0.38, 0.05, DARKWOOD, q[0], q[1] - s * 0.28, q[2] + s * 0.42); K.box(s * 0.2, s * 0.2, 0.05, 0x7fd0f0, q[0] + s * 0.3, q[1] + 0.1, q[2] + s * 0.42); });
    rb(K, 1.5, 1.4, 1.2, 0.05, WHITE, 7.1, 1.9, -24); K.cone(1.15, 0.9, 4, 0xd8504a, 7.1, 3.0, -24, 0, PI / 4); rb(K, 0.5, 1.7, 0.5, 0.04, WHITE, 7.1, 3.1, -23.4); K.cone(0.42, 1.2, 4, 0xd8504a, 7.1, 4.5, -23.4, 0, PI / 4); K.box(0.06, 0.5, 0.06, YELLOW, 7.1, 5.3, -23.4); K.box(0.3, 0.06, 0.06, YELLOW, 7.1, 5.38, -23.4);
    [[-11, -21, 2], [-2.6, -21.5, 1.5], [-1.2, -22, 1.2], [3, -22, 1.4], [13.4, -21, 2.2], [-8.3, -17, 1.6], [8.8, -17, 1.7], [6.6, -13.5, 1.5], [-6.5, -12, 1.7]].forEach(function (q, n) { tree(K, q[0], q[1], q[2], 8, n % 2 ? 0x5cc25a : 0x49ad55); a.shade(q[0] + 0.3, q[1], q[2] * 0.9, q[2] * 0.4, 0.25); });
    // path
    (function () {
      function ribbon(w, y, c) { var n = 22, k, z, x, zz, xx, g = new T.PlaneGeometry(1, 1, 1, n), p = g.attributes.position, nn = g.attributes.normal, e; for (k = 0; k <= n; k++) { z = 8 - k * 1.35; x = z > 0.5 ? 0 : 1.35 * Math.sin((0.5 - z) * 0.33); e = w * (1 + 0.06 * Math.sin(k * 2.1)); p.setXYZ(k * 2, x + e, y, z); p.setXYZ(k * 2 + 1, x - e, y, z); nn.setXYZ(k * 2, 0, 1, 0); nn.setXYZ(k * 2 + 1, 0, 1, 0); } K.add(g, c); }
      ribbon(1.12, 0.012, 0xdcb878); ribbon(1.0, 0.022, function (x, y, z) { return F.mix(0xf3d79b, 0xffe7b6, (3 - z) / 14); });
    })();
    for (i = 0; i < 12; i++) K.ball(0.05 + D() * 0.05, 0xdcc08a, -0.8 + D() * 1.6, 0.02, 4.5 - D() * 5, 1.4, 0.35, 1, 6);
    // the pond
    K.cyl(2.3, 2.3, 0.03, 26, 0xf3d79b, -4.7, 0.01, -8.6, 0, 0, 0); K.cyl(2.08, 2.08, 0.04, 26, 0x57b9ea, -4.7, 0.02, -8.6); a.spot(-4.9, 0.05, -8.9, 1.2, 0.35, 0xffffff, 0.45);
    // swings
    var sx = -0.55, sz = -4.6; K.cyl(1.9, 1.9, 0.03, 24, 0xe9c98a, sx, 0.012, sz); a.shade(sx, sz + 0.2, 1.7, 0.6, 0.22);
    [-1.5, 1.5].forEach(function (x) { [-1, 1].forEach(function (s) { K.limb([[sx + x, 2.5, sz], [sx + x, 1.25, sz + s * 0.42], [sx + x, 0, sz + s * 0.84]], 0.065, ramp(RED, 0.15, 0.15, 0, 2.5), 3, 8); }); K.cyl(0.03, 0.03, 0.86, 6, RED, sx + x, 1.25, sz, PI / 2); K.ball(0.12, YELLOW, sx + x, 2.5, sz, 1, 1, 1, 10); });
    K.cyl(0.07, 0.07, 3, 10, YELLOW, sx, 2.5, sz, 0, 0, PI / 2);
    [-0.7, 0.7].forEach(function (x) { var j = F.joint(scene, sx + x, 2.46, sz); j.add(solo(function (k) { [-0.24, 0.24].forEach(function (e) { k.cyl(0.016, 0.016, 1.85, 5, 0x6b6488, e, -0.92, 0); }); rb(k, 0.62, 0.08, 0.28, 0.035, BLUE, 0, -1.86, 0); })); seats.push(j); });
    // two ducks waiting in line for them
    [0, 1].forEach(function (n) { var d = new T.Group(), c = n ? YELLOW : 0xfff6e0; d.add(solo(function (k) { k.ball(0.17, ramp(c, 0.12, 0.3, -0.17, 0.17), 0, 0.22, 0, 1.3, 0.95, 1, 12); k.cone(0.09, 0.18, 8, c, 0.24, 0.29, 0, 0, 0, -0.9); k.ball(0.1, F.shade(c, 0.88), 0.03, 0.24, 0.13, 1.3, 0.8, 0.5, 8); k.cyl(0.06, 0.08, 0.16, 8, c, -0.14, 0.4, 0); k.ball(0.115, ramp(c, 0.05, 0.3, -0.1, 0.1), -0.16, 0.52, 0, 1, 1, 1, 12); rb(k, 0.13, 0.04, 0.11, 0.018, ORANGE, -0.3, 0.5, 0); [-1, 1].forEach(function (s) { k.ball(0.022, 0x2c2438, -0.235, 0.56, s * 0.07, 1, 1, 1, 6); rb(k, 0.12, 0.03, 0.08, 0.012, ORANGE, -0.03, 0.02, s * 0.07); k.cyl(0.014, 0.014, 0.1, 5, ORANGE, 0, 0.07, s * 0.07); }); })); d.position.set(1.5 + n * 0.72, 0.015, -4.1 + n * 0.12); d.rotation.y = 0.25; d.scale.setScalar(1.12); scene.add(d); ducks.push(d); a.shade(1.5 + n * 0.72, -4.05, 0.32, 0.16, 0.32); });
    // trees close by, and the ones either side of the swings
    tree(K, -3.7, -6.4, 1.75, 11, 0x55bd55); tree(K, 3.5, -6.6, 1.85, 11, 0x55bd55); a.shade(-3.3, -5.5, 1.7, 0.7, 0.35); a.shade(3.8, -6.1, 1.8, 0.7, 0.35);
    tree(K, -3.75, -0.8, 1.75, 12, 0x46b04f); tree(K, 4.05, -1.2, 1.85, 12, 0x46b04f); a.shade(-3.5, -0.7, 1.6, 0.6, 0.35); a.shade(4.2, -1.1, 1.6, 0.6, 0.35);
    // a bough over our heads
    K.limb([[-3.4, 2.88, 2.2], [-1.9, 2.72, 2.3], [-0.5, 2.5, 2.4]], [0.07, 0.02], DARKWOOD, 6, 6);
    for (i = 0; i < 15; i++) K.ball(0.15 + D() * 0.09, ramp(i % 2 ? 0x4fb84f : 0x6fcf5f, 0.28, 0.25, -0.2, 0.2), -2.9 + i * 0.17, 2.83 - i * 0.021 - (i % 3) * 0.08 + D() * 0.1, 2.3 + D() * 0.4 - 0.2, 1.25, 0.8, 1, 7);
    // the squirrel and a whole sandwich, on a stump
    K.cyl(0.3, 0.36, 0.36, 12, ramp(DARKWOOD, 0.25, 0.05, -0.18, 0.18), -1.05, 0.18, -2.6); K.cyl(0.28, 0.3, 0.02, 14, 0xe9bd85, -1.05, 0.37, -2.6); K.cyl(0.15, 0.15, 0.022, 12, 0xd6a263, -1.05, 0.375, -2.6); a.shade(-1.0, -2.55, 0.6, 0.3, 0.35);
    sq = solo(function (k) { var c = 0xc56a2c; k.limb([[-0.1, 0.06, -0.05], [-0.27, 0.14, -0.06], [-0.27, 0.36, -0.06], [-0.17, 0.47, -0.06], [-0.24, 0.55, -0.06]], [0.06, 0.11], ramp(c, 0.2, 0.18, 0, 0.6), 9, 8); k.ball(0.11, F.mix(c, 0xffffff, 0.16), -0.245, 0.56, -0.06, 1, 1, 1, 8); k.ball(0.12, ramp(c, 0.2, 0.15, -0.12, 0.12), 0, 0.14, 0, 0.95, 1.15, 0.9, 10); k.ball(0.08, 0xffdfb0, 0.05, 0.14, 0.05, 0.8, 1.2, 0.8, 8); k.ball(0.095, ramp(c, 0.1, 0.2, -0.09, 0.09), 0.05, 0.32, 0.02, 1.1, 1, 1, 10); [-0.05, 0.05].forEach(function (z) { k.cone(0.03, 0.08, 6, c, 0.02, 0.42, 0.02 + z); }); k.ball(0.02, 0x2c2438, 0.11, 0.35, 0.085, 1, 1, 1, 6); k.ball(0.018, 0x2c2438, 0.155, 0.32, 0.03, 1, 1, 1, 6);
      rb(k, 0.24, 0.05, 0.2, 0.02, 0xf0c078, 0.17, 0.24, 0.12, 0.2, 0, 0.25); rb(k, 0.26, 0.025, 0.22, 0.01, 0x7ad05a, 0.165, 0.205, 0.12, 0.2, 0, 0.25); rb(k, 0.25, 0.025, 0.21, 0.01, RED, 0.17, 0.18, 0.12, 0.2, 0, 0.25); rb(k, 0.24, 0.05, 0.2, 0.02, 0xf0c078, 0.18, 0.145, 0.12, 0.2, 0, 0.25); }, -1.05, 0.38, -2.6); sq.scale.setScalar(1.35); scene.add(sq);
    // the kite and the tree, staring at each other
    kite = new T.Group(); kite.add(solo(function (k) { k.plate([[0, 0.55], [0.4, 0.1], [0, 0.1]], 0.03, RED); k.plate([[0, 0.55], [0, 0.1], [-0.4, 0.1]], 0.03, YELLOW); k.plate([[0, 0.1], [0.4, 0.1], [0, -0.6]], 0.03, BLUE); k.plate([[0, 0.1], [0, -0.6], [-0.4, 0.1]], 0.03, PINK); [-0.11, 0.13].forEach(function (x) { k.ball(0.085, WHITE, x, 0.16, 0.02, 1, 1.15, 0.4, 10); k.ball(0.04, 0x2c2438, x + 0.035, 0.16, 0.055, 1, 1, 0.5, 8); }); }));
    tail = solo(function (k) { k.limb([[0, 0, 0], [-0.08, -0.25, 0], [0.06, -0.5, 0], [-0.04, -0.78, 0]], 0.014, WHITE, 8, 4); [[-0.05, -0.2, RED], [0.04, -0.45, YELLOW], [-0.03, -0.7, TEAL]].forEach(function (q) { k.cone(0.055, 0.12, 5, q[2], q[0] - 0.06, q[1], 0, 0, 0, -PI / 2); k.cone(0.055, 0.12, 5, q[2], q[0] + 0.06, q[1], 0, 0, 0, PI / 2); }); }, 0, -0.58, 0); kite.add(tail); kite.position.set(2.15, 3.35, -5.2); kite.rotation.set(0, 0.25, -0.25); scene.add(kite);
    // flowers and grass, bigger as they come closer
    function tuft(x, z, s) { [-0.35, 0, 0.35].forEach(function (r, n) { K.cone(0.035 * s, (n === 1 ? 0.3 : 0.24) * s, 5, ramp(0x2f8f3a, 0.1, 0.25, -0.15 * s, 0.15 * s), x - r * 0.28 * s, 0.12 * s, z, 0, 0, r); }); }
    function flower(x, z, s, c) { var q, an; K.cyl(0.012 * s, 0.016 * s, 0.3 * s, 5, 0x2f8f3a, x, 0.15 * s, z); for (q = 0; q < 5; q++) { an = q * 1.257; K.ball(0.05 * s, c, x + Math.cos(an) * 0.06 * s, 0.31 * s + Math.sin(an) * 0.06 * s, z, 1, 1, 0.5, 6); } K.ball(0.036 * s, c === YELLOW ? ORANGE : YELLOW, x, 0.31 * s, z + 0.02 * s, 1, 1, 0.7, 6); }
    [[-1.6, 3.4, 1.2], [1.65, 3.5, 1.2], [-2.3, 2.0, 1.2], [2.4, 1.7, 1.2], [-1.5, 0.7, 1], [1.5, 0.3, 1], [-2.6, -2.6, 1], [2.9, -3, 1], [-4.2, 0.9, 1.2], [4.0, 1.3, 1.2], [1.9, -1.4, 0.9], [-1.3, -1.0, 0.9], [-4, -3.4, 1], [4.3, -4, 1]].forEach(function (q) { tuft(q[0], q[1], q[2]); });
    [[-1.85, 3.1, 1.15, PINK], [-1.45, 2.9, 1, WHITE], [1.5, 3.0, 1.05, YELLOW], [1.9, 3.2, 1.15, PURPLE], [-2.1, 2.7, 1, YELLOW], [2.25, 2.6, 1.05, PINK], [-1.35, 1.0, 0.8, PURPLE], [1.4, 0.8, 0.8, WHITE], [-2.0, 0.2, 0.8, PINK], [2.2, -0.2, 0.8, YELLOW], [3.0, 1.2, 0.9, WHITE], [-3.0, 1.4, 0.9, WHITE], [-2.4, -3.6, 0.8, YELLOW], [3.0, -4.0, 0.8, PINK], [2.6, -2.4, 0.8, PURPLE]].forEach(function (q) { flower(q[0], q[1], q[2], q[3]); });
    // sky things
    sun = solo(function (k) { k.ball(2.4, function (x, y) { return y > 0 ? 0xffe27a : YELLOW; }, 0, 0, 0, 1, 1, 0.3, 18); for (var q = 0; q < 10; q++) { var an = q * PI / 5; rb(k, 1.1, 0.42, 0.3, 0.14, 0xffb400, Math.cos(an) * 3.7, Math.sin(an) * 3.7, 0, 0, 0, an); } }, 6.8, 10.6, -52, F.glow); scene.add(sun);
    [[-6.2, 10.2, -48, 1.35], [15, 9, -46, 1.6], [-17, 8.4, -46, 1.5]].forEach(function (q) { var c = solo(function (k) { cloud(k, 0, 0, 0, q[3]); }, q[0], q[1], q[2], F.glow); c.userData.x = q[0]; scene.add(c); clouds.push(c); });
    // a butterfly
    var bf = new T.Group(); [-1, 1].forEach(function (s) { var j = F.joint(bf, 0, 0, 0); j.add(solo(function (k) { k.ball(0.075, ORANGE, s * 0.07, 0.03, 0, 1, 1.1, 0.12, 8); k.ball(0.05, YELLOW, s * 0.055, -0.06, 0, 1, 1, 0.12, 7); }, 0, 0, 0)); fly.push(j); }); bf.scale.setScalar(0.62); bf.rotation.set(-0.5, 0, 0.3); scene.add(bf);
    S.put(K.geo()); scene.add(S.mesh(), G.mesh(F.glow), a.mesh());
    return {at: AT, look: LOOK, fov: 40, lit: true, sway: 0.055, update: function (t) {
      var k, w = Math.sin(t * 24) * 0.9; seats[0].rotation.x = Math.sin(t * 1.5) * 0.3; seats[1].rotation.x = Math.sin(t * 1.5 + 1.9) * 0.2; sun.rotation.z = t * 0.06; for (k = 0; k < 3; k++) clouds[k].position.x = clouds[k].userData.x + Math.sin(t * 0.05 + k) * 1.6;
      for (k = 0; k < 2; k++) { ducks[k].rotation.z = Math.sin(t * 2.2 + k * 2) * 0.05; ducks[k].position.y = 0.015 + (k && t % 6 > 5 ? Math.abs(Math.sin(t * 9)) * 0.08 : 0); }
      sq.rotation.z = t % 5 > 3.4 ? Math.sin(t * 16) * 0.025 : 0; kite.rotation.z = -0.25 + Math.sin(t * 1.1) * 0.05; tail.rotation.z = Math.sin(t * 1.7) * 0.3;
      fly[0].rotation.y = -w; fly[1].rotation.y = w; bf.position.set(1.55 + Math.sin(t * 0.5) * 0.45, 0.62 + Math.sin(t * 1.3) * 0.16, 2.2 + Math.cos(t * 0.5) * 0.4);
    }};
  };

  // ---- school ----
  P3.places.school = function (scene) {
    var S = pile(), K = F.kit(), G = F.kit(), a = air(), W = 3.6, BACK = -5, TOP = 3.95, i, hand, hum, notes = [], ball, ham, wheel, bunting;
    scene.background = new T.Color(0xcdeef0); F.light(scene, 0xffffff, 0xc0b8c8, 2.3, -2.5, 4.5, 7, 1.7);
    // outside, seen through the doors
    sky(G, -20, 24, -1, 9, 0x7fd4f7, 0xe3f8ff); flat(K, -9, 9, -20, BACK - 0.1, -0.02, 0x7bd06a); flat(K, -9, 9, -11.5, -8.6, -0.01, 0x9a9fb4); tree(K, -1.9, -13.5, 1.9, 8); tree(K, 2.4, -14, 2.1, 8);
    rb(K, 3.4, 1.35, 1, 0.16, YELLOW, 0.5, 1.05, -10); rb(K, 0.75, 0.75, 0.95, 0.14, YELLOW, 2.4, 0.75, -10); K.box(3.2, 0.09, 0.02, 0x2c2438, 0.5, 0.82, -9.49); for (i = 0; i < 5; i++) rb(K, 0.48, 0.42, 0.03, 0.02, 0xbfeaff, -0.8 + i * 0.62, 1.35, -9.49); [-0.6, 1.8].forEach(function (x) { K.cyl(0.32, 0.32, 0.2, 14, 0x3b3a5c, x, 0.32, -9.5, PI / 2); K.cyl(0.14, 0.14, 0.22, 10, 0xd0d3dd, x, 0.32, -9.49, PI / 2); });
    // checkerboard floor
    (function () { var s = 0.6, l = [], d = [], x, z, n; for (z = 0; z < 22; z++) for (x = -6; x < 6; x++) { n = (x + z) & 1 ? d : l; n.push([x * s, BACK + z * s]); } [[l, 0xf7f1df], [d, 0xdfd3b8]].forEach(function (q) { var g = new T.BufferGeometry(), p = [], nn = []; q[0].forEach(function (c) { var x0 = c[0], z0 = c[1], x1 = x0 + s, z1 = z0 + s; p.push(x0, 0, z0, x0, 0, z1, x1, 0, z1, x0, 0, z0, x1, 0, z1, x1, 0, z0); for (var e = 0; e < 6; e++) nn.push(0, 1, 0); }); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); K.add(g, q[1]); }); })();
    // walls, ceiling
    var PALE = 0xcdeef0, wc = function (x, y) { return F.mix(0xb4e0e4, 0xdff6f6, y / 4); };
    wall(K, -W, -1.17, 0, TOP, BACK, wc); wall(K, 1.17, W, 0, TOP, BACK, wc); wall(K, -1.17, 1.17, 2.55, TOP, BACK, wc); [-1, 1].forEach(function (s) { side(K, s, W, BACK, 8, 0, TOP, wc); side(K, s, W - 0.01, BACK, 8, 0, 0.16, 0x2d6f7a); side(K, s, W - 0.012, BACK, 8, 2.12, 2.26, TEAL); });
    wall(K, -W, -1.17, 0, 0.16, BACK + 0.01, 0x2d6f7a); wall(K, 1.17, W, 0, 0.16, BACK + 0.01, 0x2d6f7a); wall(K, -W, W, 3.05 + 0.75, TOP, BACK + 0.02, 0xffffff);
    (function () { var g = new T.PlaneGeometry(W * 2, 14, 6, 10); g.rotateX(PI / 2); G.add(g, 0xeaf3f5, 0, TOP, 2); for (var q = 0; q < 5; q++) G.box(W * 2, 0.03, 0.04, 0xd3e2e6, 0, TOP - 0.01, BACK + 0.6 + q * 1.4); })();
    [-1.6, 1.6].forEach(function (x) { [-3.6, -1.2].forEach(function (z) { rb(K, 1.4, 0.1, 0.5, 0.04, 0xffffff, x, TOP - 0.05, z); G.box(1.26, 0.02, 0.38, 0xfff7b0, x, TOP - 0.11, z); a.spot(x, TOP - 0.2, z, 1.1, 0.45, 0xfffbd0, 0.4, true); }); });
    // the red double doors
    rb(K, 0.16, 2.6, 0.24, 0.04, DARKWOOD, -1.13, 1.3, BACK + 0.04); rb(K, 0.16, 2.6, 0.24, 0.04, DARKWOOD, 1.13, 1.3, BACK + 0.04); rb(K, 2.42, 0.18, 0.26, 0.05, DARKWOOD, 0, 2.6, BACK + 0.04);
    [-1, 1].forEach(function (s) { var x = s * 0.53, z = BACK + 0.02, c = 0xe24b3d; rb(K, 1.03, 1.28, 0.09, 0.03, c, x, 0.65, z); rb(K, 1.03, 0.22, 0.09, 0.03, c, x, 2.39, z); rb(K, 0.2, 1.06, 0.09, 0.03, c, x - 0.415, 1.78, z); rb(K, 0.2, 1.06, 0.09, 0.03, c, x + 0.415, 1.78, z); rb(K, 0.92, 0.12, 0.12, 0.05, YELLOW, x, 1.02, z + 0.1); [-0.36, 0.36].forEach(function (e) { rb(K, 0.07, 0.1, 0.12, 0.02, 0xdba100, x + e, 1.02, z + 0.05); }); rb(K, 0.82, 0.24, 0.02, 0.01, 0xc4392d, x, 0.24, z + 0.05); a.four([[x - 0.25, 1.35, z + 0.05], [x - 0.08, 1.35, z + 0.05], [x + 0.22, 2.2, z + 0.05], [x + 0.05, 2.2, z + 0.05]], [0.5, 0.5, 0.5, 0.5], 0xffffff); a.four([[x - 0.32, 1.28, z + 0.04], [x + 0.32, 1.28, z + 0.04], [x + 0.32, 2.28, z + 0.04], [x - 0.32, 2.28, z + 0.04]], [0.25, 0.25, 0.15, 0.15], 0xbfeaff); });
    // lockers
    function locker(c) { return one(function (k) { rb(k, 0.55, 2, 0.4, 0.04, ramp(c, 0.18, 0.15, -1, 1), 0, 1.06, 0); rb(k, 0.45, 1.84, 0.04, 0.02, F.mix(c, 0xffffff, 0.14), 0, 1.07, 0.195); [1.76, 1.68, 1.6].forEach(function (y) { k.box(0.27, 0.03, 0.02, F.mix(c, 0x3a2a63, 0.55), 0, y, 0.215); }); rb(k, 0.055, 0.22, 0.05, 0.02, 0xfffaf0, 0.15, 1.1, 0.23); k.box(0.1, 0.07, 0.01, 0xfffaf0, -0.1, 1.42, 0.218); }); }
    var L = [locker(ORANGE), locker(0xffb03b), locker(BLUE), locker(0x57a2f5)];
    for (i = 0; i < 4; i++) { if (i !== 1) S.put(L[i % 2], -1.55 - i * 0.57, 0, BACK + 0.22); S.put(L[2 + i % 2], 1.55 + i * 0.57, 0, BACK + 0.22); }
    for (i = 0; i < 9; i++) { if (i === 5) continue; S.put(L[i % 2], -W + 0.2, 0, BACK + 0.75 + i * 0.57, PI / 2); S.put(L[2 + i % 2], W - 0.2, 0, BACK + 0.75 + i * 0.57, -PI / 2); }
    [-1, 1].forEach(function (s) { a.four([[s * (W - 0.4), 0.014, BACK], [s * (W - 0.4), 0.014, 1], [s * (W - 1.1), 0.014, 1], [s * (W - 1.1), 0.014, BACK]], [0.35, 0.35, 0, 0], 0x4a3a5a); a.four([[s * 1.2, 0.015, BACK + 0.4], [s * W, 0.015, BACK + 0.4], [s * W, 0.015, BACK + 1], [s * 1.2, 0.015, BACK + 1]], [0.35, 0.35, 0, 0], 0x4a3a5a); });
    // the locker that hums, and almost knows the words
    hum = new T.Mesh(L[1].clone(), F.mat); hum.position.set(-2.12, 0, BACK + 0.22); scene.add(hum);
    [PURPLE, TEAL].forEach(function (c, n) { var m = solo(function (k) { note(k, 0, 0, 0.75, c); }, -2.0, 2.2, BACK + 0.6, F.glow); scene.add(m); notes.push(m); });
    // things on top of the lockers
    K.ball(0.17, ramp(ORANGE, 0.2, 0.15, -0.17, 0.17), 1.75, 2.24, BACK + 0.24, 1, 1, 1, 12); K.limb([[1.59, 2.24, BACK + 0.29], [1.75, 2.27, BACK + 0.415], [1.91, 2.24, BACK + 0.29]], 0.01, 0x7a4524, 6, 4);
    rb(K, 0.42, 0.09, 0.32, 0.03, RED, 2.72, 2.12, BACK + 0.24); rb(K, 0.38, 0.08, 0.3, 0.03, TEAL, 2.7, 2.2, BACK + 0.24, 0, 0.2); rb(K, 0.34, 0.08, 0.28, 0.03, YELLOW, 2.74, 2.28, BACK + 0.24, 0, -0.2); pot(K, -1.6, 2.07, BACK + 0.24, 0.55, PURPLE);
    // clock, and the green pennants beside it
    var cy = 3.17, cz = BACK + 0.08; K.cyl(0.46, 0.46, 0.1, 26, 0x3b3a5c, 0, cy, cz, PI / 2); G.cyl(0.39, 0.39, 0.02, 24, 0xffffff, 0, cy, cz + 0.055, PI / 2); for (i = 0; i < 12; i++) G.box(0.025, i % 3 ? 0.05 : 0.09, 0.01, 0x3b3a5c, Math.sin(i * PI / 6) * 0.32, cy + Math.cos(i * PI / 6) * 0.32, cz + 0.07, 0, 0, -i * PI / 6); rb(K, 0.045, 0.2, 0.02, 0.01, 0x2c2438, 0.045, cy + 0.075, cz + 0.08, 0, 0, -0.6); rb(K, 0.035, 0.29, 0.02, 0.01, 0x2c2438, 0, cy + 0.12, cz + 0.085);
    hand = new T.Group(); hand.add(solo(function (k) { k.box(0.018, 0.36, 0.01, RED, 0, 0.12, 0); k.cyl(0.035, 0.035, 0.02, 10, RED, 0, 0, 0, PI / 2); }, 0, 0, 0, F.glow)); hand.position.set(0, cy, cz + 0.11); scene.add(hand);
    [-1, 1].forEach(function (s) { K.plate([[-0.3, 0.26], [0.3, 0.32], [0.3, -0.26], [0, -0.1], [-0.3, -0.32]], 0.04, ramp(GREEN, 0.15, 0.2, -0.3, 0.3), s * 1.45, cy + 0.02, BACK + 0.05, 0, s < 0 ? 0 : PI); K.plate([[0, 0.12], [0.035, 0.04], [0.12, 0.035], [0.05, -0.02], [0.075, -0.1], [0, -0.055], [-0.075, -0.1], [-0.05, -0.02], [-0.12, 0.035], [-0.035, 0.04]], 0.02, YELLOW, s * 1.45, cy + 0.05, BACK + 0.08); });
    // kids' art on the side walls
    function art(c, k2) { return one(function (k) { rb(k, 0.8, 0.62, 0.03, 0.01, WHITE, 0, 0, 0); k.box(0.7, 0.5, 0.01, c, 0, 0, 0.018); if (k2 === 0) { k.cyl(0.11, 0.11, 0.01, 12, YELLOW, 0.16, 0.1, 0.026, PI / 2); k.plate([[-0.35, -0.25], [0.35, -0.25], [0.35, -0.12], [0, 0], [-0.35, -0.1]], 0.01, GREEN, 0, 0, 0.026); } else if (k2 === 1) { k.cyl(0.17, 0.17, 0.01, 14, YELLOW, 0, 0, 0.026, PI / 2); [-0.06, 0.06].forEach(function (x) { k.box(0.03, 0.06, 0.01, 0x2c2438, x, 0.03, 0.035); }); k.box(0.14, 0.025, 0.01, 0x2c2438, 0, -0.07, 0.035); } else { k.plate([[-0.18, -0.2], [0.18, -0.2], [0.18, 0.03], [0, 0.2], [-0.18, 0.03]], 0.01, WHITE, 0, 0, 0.026); k.box(0.1, 0.16, 0.01, RED, 0, -0.12, 0.034); } }); }
    var pics = [art(0xbfeaff, 0), art(PINK, 1), art(0xffb03b, 2)]; for (i = 0; i < 4; i++) { S.put(pics[i % 3], -W + 0.03, 2.72 + (i % 2) * 0.08, BACK + 1 + i * 1.05, PI / 2, 1, 0.05 - i % 2 * 0.1); S.put(pics[(i + 1) % 3], W - 0.03, 2.72 + (i % 2) * 0.08, BACK + 1 + i * 1.05, -PI / 2, 1, i % 2 * 0.1 - 0.05); }
    // close to us: a bench with a backpack, a plant, and flags overhead
    rb(K, 0.5, 0.09, 1.5, 0.04, WOOD, 2.72, 0.46, 1.9); [1.35, 2.45].forEach(function (z) { rb(K, 0.36, 0.42, 0.08, 0.02, 0x5a4d72, 2.72, 0.21, z); }); a.shade(2.7, 1.9, 0.6, 1.0, 0.35);
    rb(K, 0.34, 0.52, 0.42, 0.12, PURPLE, 2.7, 0.78, 1.65, 0, 0.1); rb(K, 0.1, 0.24, 0.3, 0.05, 0xb981ec, 2.5, 0.7, 1.67, 0, 0.1); K.limb([[2.68, 1.03, 1.6], [2.68, 1.13, 1.65], [2.68, 1.03, 1.72]], 0.02, 0x6632a8, 5, 5); K.ball(0.05, YELLOW, 2.44, 0.78, 1.67, 1, 1, 1, 7); rb(K, 0.24, 0.05, 0.32, 0.02, RED, 2.72, 0.53, 2.25); rb(K, 0.22, 0.05, 0.3, 0.02, TEAL, 2.72, 0.58, 2.25, 0, 0.2); K.ball(0.07, ramp(RED, 0.2, 0.2, -0.07, 0.07), 2.7, 0.67, 2.25, 1, 0.95, 1, 9); K.cyl(0.008, 0.008, 0.05, 4, DARKWOOD, 2.7, 0.75, 2.25);
    pot(K, -2.68, 0, 1.75, 1.45, TEAL); a.shade(-2.65, 1.8, 0.6, 0.4, 0.4);
    bunting = solo(function (k) { var n = 15, q, x, y, c = [RED, YELLOW, TEAL, BLUE, ORANGE, PINK], pt = []; for (q = 0; q <= n; q++) { x = -3.6 + q * 7.2 / n; y = 0.22 * Math.pow(Math.abs(x) / 3.6, 2) * 1.6; pt.push([x, y, 0]); if (q < n) k.plate([[-0.18, 0], [0.18, 0], [0, -0.32]], 0.015, ramp(c[q % 6], 0.12, 0.15, -0.32, 0), x + 0.24, y + 0.005, 0); } k.limb(pt, 0.012, 0xfffaf0, 18, 4); }, 0, 2.93, 0.4); scene.add(bunting);
    // the class hamster, out in its ball, with a hall pass
    ball = new T.Group(); ham = solo(function (k) { k.ball(0.12, ramp(0xe2903a, 0.15, 0.1, -0.12, 0.12), 0, -0.07, 0, 1.25, 0.95, 0.95, 10); k.ball(0.09, ramp(0xf0a855, 0.05, 0.12, -0.09, 0.09), 0.13, 0, 0, 1, 1, 1, 10); [-1, 1].forEach(function (s) { k.ball(0.03, 0xffb3cf, 0.1, 0.085, s * 0.05, 1, 1, 0.6, 7); k.ball(0.016, 0x2c2438, 0.19, 0.025, s * 0.05, 1, 1, 1, 6); }); k.ball(0.014, PINK, 0.22, -0.005, 0, 1, 1, 1, 5); rb(k, 0.12, 0.085, 0.012, 0.004, WHITE, 0.02, -0.07, 0.125); k.box(0.09, 0.02, 0.006, GREEN, 0.02, -0.055, 0.134); k.box(0.07, 0.012, 0.006, 0x9a8fb0, 0.02, -0.085, 0.134); }); ball.add(ham);
    wheel = new T.Group(); var shell = new T.Mesh(new T.SphereGeometry(0.27, 16, 11), new T.MeshLambertMaterial({color: 0x9fe6ff, transparent: true, opacity: 0.14, depthWrite: false})); shell.renderOrder = 6; wheel.add(shell); wheel.add(solo(function (k) { for (var q = 0; q < 2; q++) k.add(new T.TorusGeometry(0.268, 0.013, 5, 22), TEAL, 0, 0, 0, 0, q * PI / 2); })); ball.add(wheel); ball.position.set(0, 0.27, -3.3); scene.add(ball);
    // shine of the doors on the floor
    a.four([[-1, 0.016, BACK + 0.1], [1, 0.016, BACK + 0.1], [1.25, 0.016, BACK + 4], [-1.25, 0.016, BACK + 4]], [0.6, 0.6, 0, 0], 0xffffff); a.four([[-0.9, 0.017, BACK + 0.08], [0.9, 0.017, BACK + 0.08], [0.95, 0.017, BACK + 0.8], [-0.95, 0.017, BACK + 0.8]], [0.3, 0.3, 0, 0], 0xe24b3d);
    S.put(K.geo()); scene.add(S.mesh(), G.mesh(F.glow), a.mesh());
    return {at: AT, look: LOOK, fov: 40, lit: true, update: function (t) {
      var k, q = t % 8, x = Math.sin(t * 0.22) * 2.3, h = Math.cos(t * 0.22); hand.rotation.z = -Math.floor(t) * PI / 30 - 0.8; hum.rotation.z = q > 4 ? Math.sin(t * 19) * 0.008 : 0; hum.position.y = q > 4 ? Math.abs(Math.sin(t * 9.5)) * 0.015 : 0;
      for (k = 0; k < 2; k++) { q = (t * 0.2 + k * 0.5) % 1; notes[k].position.y = 2.15 + q * 0.85; notes[k].position.x = -2.1 + k * 0.2 + Math.sin(q * 8) * 0.1; notes[k].scale.setScalar(0.01 + Math.sin(q * PI)); }
      ball.position.x = x; wheel.rotation.z = -x / 0.27; ham.rotation.y = h > 0.12 ? 0 : h < -0.12 ? PI : PI / 2 * (1 - h / 0.12); ham.position.y = Math.abs(Math.sin(t * 9)) * 0.012 * Math.min(1, Math.abs(h) * 3); bunting.rotation.x = Math.sin(t * 0.9) * 0.07;
    }};
  };

  // ---- library ----
  P3.places.library = function (scene) {
    var S = pile(), K = F.kit(), G = F.kit(), a = air(), D = F.dice(23), W = 4.4, BACK = -5.4, TOP = 4.1, i, COLS = [RED, YELLOW, BLUE, GREEN, PURPLE, ORANGE, TEAL, PINK], nap, zz = [], globe, cl, dust, cat, tailc;
    scene.background = new T.Color(0xffe9c4); F.light(scene, 0xfffaf0, 0xc0a69c, 2.25, -2.5, 4.5, 7, 1.6);
    // what the window looks out on
    sky(G, -24, 40, -2, 12, 0x86d3f8, 0xe6f8ff); flat(K, -14, 14, -24, BACK - 0.2, -0.3, 0x7bd06a); K.ball(6, ramp(0x8fdc78, 0.05, 0.2, 0, 6), -3, -3.4, -19, 1.6, 0.8, 0.5, 14); K.ball(6, ramp(0x74cc6c, 0.05, 0.2, 0, 6), 5, -3.6, -18, 1.4, 0.8, 0.5, 14); tree(K, 1.9, -11, 1.7, 9); rb(K, 1.3, 1.1, 0.9, 0.06, 0xffb3cf, -1.6, 1.6, -16); K.cone(1.12, 0.75, 4, RED, -1.6, 2.5, -16, 0, PI / 4); K.box(0.26, 0.45, 0.04, DARKWOOD, -1.6, 1.3, -15.53);
    cl = solo(function (k) { cloud(k, 0, 0, 0, 0.8); }, -1, 4.1, -20, F.glow); scene.add(cl);
    // floor, rug
    boards(K, -W, W, BACK, 8, 0, 0.36, [0xd98a5b, 0xe09566, 0xd38453]);
    function disc(n, c, y, rx, rz) { K.add(new T.CylinderGeometry(1, 1, 0.02, n), c, 0, y, 0.9, 0, 0, 0, rx, 1, rz); }
    disc(40, 0x2f8f6b, 0.012, 2.75, 2.5); disc(40, 0xffe39a, 0.02, 2.46, 2.22); disc(40, 0x57b98f, 0.028, 2.36, 2.12); disc(36, 0x4cab81, 0.034, 1.3, 1.1); disc(36, 0x57b98f, 0.04, 1.16, 0.97);
    // walls round the window
    var wc = function (x, y) { return F.mix(0xf9dcae, 0xfff2d8, y / 4); }, ww = 1.3; wall(K, -W, -ww, 0, TOP, BACK, wc); wall(K, ww, W, 0, TOP, BACK, wc); wall(K, -ww, ww, 0, 0.95, BACK, wc); wall(K, -ww, ww, 2.95, TOP, BACK, wc); [-1, 1].forEach(function (s) { side(K, s, W, BACK, 8, 0, TOP, wc); }); (function () { var g = new T.PlaneGeometry(W * 2, 14, 4, 4); g.rotateX(PI / 2); K.add(g, 0xfff4de, 0, TOP, 2); [-4.6, -2.6, -0.6].forEach(function (z) { rb(K, W * 2, 0.2, 0.22, 0.04, 0xb9763d, 0, TOP - 0.08, z); }); })();
    rb(K, 0.18, 2.3, 0.22, 0.05, DARKWOOD, -ww, 1.95, BACK + 0.03); rb(K, 0.18, 2.3, 0.22, 0.05, DARKWOOD, ww, 1.95, BACK + 0.03); rb(K, 2.95, 0.18, 0.24, 0.05, DARKWOOD, 0, 3.02, BACK + 0.03); rb(K, 0.1, 2, 0.08, 0.03, 0x9b683e, 0, 1.95, BACK); rb(K, 2.5, 0.1, 0.08, 0.03, 0x9b683e, 0, 2.1, BACK);
    a.four([[-1.2, 1.0, BACK + 0.02], [-0.5, 1.0, BACK + 0.02], [0.5, 2.95, BACK + 0.02], [-0.2, 2.95, BACK + 0.02]], [0.22, 0.22, 0.22, 0.22], 0xffffff);
    // the window seat, with cushions and the library cat
    rb(K, 2.8, 0.55, 0.72, 0.05, WOOD, 0, 0.3, BACK + 0.36); rb(K, 2.76, 0.16, 0.7, 0.07, 0x3fae9a, 0, 0.64, BACK + 0.38); [-0.9, 0, 0.9].forEach(function (x) { rb(K, 0.78, 0.36, 0.03, 0.015, 0xd99a5b, x, 0.29, BACK + 0.73); K.ball(0.035, YELLOW, x, 0.36, BACK + 0.77, 1, 1, 1, 7); });
    rb(K, 0.5, 0.46, 0.2, 0.09, YELLOW, -1.02, 0.95, BACK + 0.2, -0.2, 0.25, 0.1); rb(K, 0.46, 0.42, 0.2, 0.09, PINK, 1.05, 0.93, BACK + 0.2, -0.2, -0.25, -0.12); rb(K, 0.4, 0.38, 0.18, 0.08, PURPLE, 0.72, 0.9, BACK + 0.26, -0.25, -0.1, 0.1);
    cat = new T.Group(); cat.add(solo(function (k) { var c = 0xf0943a; k.ball(0.2, ramp(c, 0.2, 0.2, -0.15, 0.17), 0, 0.13, 0, 1.45, 0.72, 0.95, 12); k.ball(0.125, ramp(c, 0.1, 0.25, -0.12, 0.12), -0.24, 0.17, 0.08, 1.1, 0.9, 1, 12); [-0.31, -0.18].forEach(function (x) { k.cone(0.045, 0.1, 5, c, x, 0.29, 0.07); }); [-0.29, -0.2].forEach(function (x) { k.box(0.045, 0.01, 0.01, 0x7a4524, x, 0.18, 0.205); }); k.ball(0.016, PINK, -0.245, 0.15, 0.21, 1, 1, 1, 5); [-0.02, 0.08, 0.18].forEach(function (x) { k.ball(0.09, 0xd97722, x, 0.23, 0.01, 0.35, 0.5, 1.4, 7); }); })); tailc = solo(function (k) { k.limb([[0, 0, 0], [0.1, -0.1, 0.05], [0.08, -0.28, 0.07], [0.14, -0.38, 0.07]], [0.045, 0.03], 0xf0943a, 7, 7); }, 0.24, 0.1, 0.1); cat.add(tailc); cat.position.set(-0.28, 0.72, BACK + 0.45); cat.scale.setScalar(1.25); scene.add(cat);
    // book cases
    function books(k, x0, x1, y, h, dp) { var x = x0, w, bh, c = 0, lean = 0; while (x < x1 - 0.05) { w = 0.05 + D() * 0.05; bh = h * (0.68 + D() * 0.27); if (D() < 0.06) { x += 0.12; continue; } lean = D() < 0.05 ? 0.16 : 0; k.box(w - 0.006, bh, dp * (0.82 + D() * 0.12), ramp(F.mix(COLS[Math.floor(D() * 8)], 0xb98a5e, 0.22), 0.24, 0.06, -bh / 2, bh / 2), x + w / 2 + lean * bh / 2, y + bh / 2, 0.02, 0, 0, -lean); if (w > 0.082) k.box(w - 0.004, 0.022, dp * 0.95, c++ % 2 ? 0xeadbb8 : 0xe0b95a, x + w / 2, y + bh * 0.76, 0.025); x += w + (lean ? 0.05 : 0); } }
    function shelf(w, h, n, gap) { return one(function (k) { var dp = 0.34, q, g = (h - 0.2) / n; k.box(w, h, 0.03, 0x5c3a22, 0, h / 2, -dp / 2); [-1, 1].forEach(function (s) { rb(k, 0.08, h, dp + 0.04, 0.025, DARKWOOD, s * (w / 2 - 0.02), h / 2, 0); }); rb(k, w + 0.1, 0.1, dp + 0.12, 0.03, 0xa3683b, 0, h, 0); k.box(w, 0.12, dp, DARKWOOD, 0, 0.06, 0); for (q = 0; q < n; q++) { if (q) k.box(w - 0.08, 0.045, dp, 0xa3683b, 0, 0.12 + q * g - 0.02, 0); if (gap && gap[0] === q) { books(k, -w / 2 + 0.05, gap[1], 0.125 + q * g, g - 0.08, dp); books(k, gap[2], w / 2 - 0.04, 0.125 + q * g, g - 0.08, dp); } else books(k, -w / 2 + 0.05, w / 2 - 0.05, 0.125 + q * g, g - 0.08, dp); } }); }
    var A1 = shelf(2.55, 3.05, 6, [3, 0.45, 1.12]), A2 = shelf(2.55, 3.05, 6, [3, -1.1, -0.5]), B1 = shelf(1.9, 2.15, 4), B2 = shelf(1.9, 2.15, 4);
    S.put(A1, -2.85, 0, BACK + 0.2); S.put(A2, 2.85, 0, BACK + 0.2);
    // cases along the sides, coming toward us
    S.put(B1, -3.5, 0, -2.6, 0.95); S.put(B2, 3.5, 0, -2.6, -0.95); S.put(B2, -3.75, 0, -0.5, 1.15); S.put(B1, 3.75, 0, -0.5, -1.15);
    a.shade(-3.2, -2.3, 1, 0.8, 0.4); a.shade(3.2, -2.3, 1, 0.8, 0.4); a.shade(-3.4, -0.2, 0.9, 1, 0.4); a.shade(3.4, -0.2, 0.9, 1, 0.4); a.four([[-W, 0.014, BACK + 0.4], [W, 0.014, BACK + 0.4], [W, 0.014, BACK + 1.2], [-W, 0.014, BACK + 1.2]], [0.4, 0.4, 0, 0], 0x4a2a3a);
    // the book about naps, asleep on its shelf
    nap = new T.Group(); nap.add(solo(function (k) { rb(k, 0.36, 0.13, 0.3, 0.03, BLUE, 0, 0.08, 0); rb(k, 0.34, 0.09, 0.02, 0.008, WHITE, 0, 0.08, 0.142); [-0.07, 0.07].forEach(function (x) { k.limb([[x - 0.035, 0.09, 0.158], [x, 0.068, 0.158], [x + 0.035, 0.09, 0.158]], 0.009, 0x2c2438, 5, 4); }); k.limb([[-0.02, 0.05, 0.158], [0, 0.043, 0.158], [0.02, 0.05, 0.158]], 0.007, 0x2c2438, 4, 4); k.cone(0.1, 0.2, 9, RED, 0.13, 0.22, 0, 0, 0, -0.5); k.cyl(0.105, 0.105, 0.04, 10, WHITE, 0.095, 0.15, 0, 0, 0, -0.5); k.ball(0.036, WHITE, 0.2, 0.31, 0, 1, 1, 1, 7); })); nap.position.set(-2.06, 1.56, BACK + 0.27); nap.scale.setScalar(1.25); scene.add(nap);
    [0, 1].forEach(function (n) { var m = solo(function (k) { k.box(0.13, 0.03, 0.02, WHITE, 0, 0.06, 0); k.box(0.13, 0.03, 0.02, WHITE, 0, -0.06, 0); k.box(0.15, 0.03, 0.02, WHITE, 0, 0, 0, 0, 0, 0.75); }, -1.9, 1.95, BACK + 0.6, F.glow); scene.add(m); zz.push(m); });
    // a globe on the other side
    K.cyl(0.03, 0.12, 0.08, 10, DARKWOOD, 2.05, 1.62, BACK + 0.28); K.limb([[2.05, 1.65, BACK + 0.28], [2.23, 1.76, BACK + 0.28], [2.19, 1.98, BACK + 0.28]], 0.014, YELLOW, 6, 5); globe = solo(function (k) { k.ball(0.16, function (x, y, z) { return Math.sin(x * 21 + y * 9) + Math.sin(z * 19 - y * 14) > 0.35 ? GREEN : 0x4aa8f0; }, 0, 0, 0, 1, 1, 1, 18); }, 2.05, 1.83, BACK + 0.28); globe.rotation.z = -0.4; scene.add(globe);
    // the sign
    (function () { var c = document.createElement('canvas'), x, t, m; c.width = 512; c.height = 128; x = c.getContext('2d'); x.fillStyle = '#2f8f6b'; x.fillRect(0, 0, 512, 128); x.fillStyle = '#fff'; x.font = '900 88px "Arial Black", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LIBRARY', 256, 69, 440); t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; m = new T.Mesh(new T.PlaneGeometry(2.2, 0.5), new T.MeshBasicMaterial({map: t})); m.position.set(0, 3.45, BACK + 0.42); scene.add(m); rb(K, 2.46, 0.68, 0.12, 0.06, 0x2f8f6b, 0, 3.45, BACK + 0.35); rb(K, 2.58, 0.8, 0.08, 0.05, 0xffe39a, 0, 3.45, BACK + 0.31); [-0.9, 0.9].forEach(function (e) { K.cyl(0.015, 0.015, 0.5, 5, DARKWOOD, e, 3.95, BACK + 0.35); }); })();
    // a ladder on the right-hand shelves
    [-0.2, 0.2].forEach(function (e) { K.limb([[3.0 + e, 0, BACK + 1.05], [3.0 + e, 1.45, BACK + 0.73], [3.0 + e, 2.9, BACK + 0.42]], 0.03, 0xe0a860, 3, 6); }); for (i = 0; i < 7; i++) K.cyl(0.02, 0.02, 0.4, 6, 0xe0a860, 3.0, 0.32 + i * 0.38, BACK + 0.98 - i * 0.0825, 0, 0, PI / 2);
    // close to us: a reading chair, a tall stack of books, lamps overhead
    rb(K, 0.95, 0.42, 0.9, 0.12, TEAL, 2.75, 0.3, 1.75, 0, -0.6); rb(K, 0.95, 0.95, 0.28, 0.13, TEAL, 3.0, 0.72, 1.4, -0.12, -0.6); rb(K, 0.24, 0.62, 0.85, 0.11, 0x17a097, 2.4, 0.42, 1.45, 0, -0.6); rb(K, 0.24, 0.62, 0.85, 0.11, 0x17a097, 3.1, 0.42, 2.0, 0, -0.6); rb(K, 0.42, 0.38, 0.18, 0.08, ORANGE, 2.83, 0.72, 1.63, -0.25, -0.6); a.shade(2.75, 1.8, 0.85, 0.65, 0.4);
    [[RED, 0.62], [YELLOW, 0.56], [BLUE, 0.6], [PURPLE, 0.5], [WHITE, 0.52], [GREEN, 0.46], [ORANGE, 0.42]].forEach(function (q, n) { rb(K, q[1], 0.115, q[1] * 0.74, 0.025, q[0], -2.45, 0.06 + n * 0.12, 1.95, 0, (n * 5 % 7 - 3) * 0.1); K.box(q[1] * 0.96, 0.075, 0.02, 0xfff6e0, -2.45, 0.06 + n * 0.12, 1.95 + q[1] * 0.365, 0, (n * 5 % 7 - 3) * 0.1); }); a.shade(-2.4, 2.0, 0.6, 0.4, 0.42); K.cyl(0.09, 0.07, 0.17, 12, PINK, -2.45, 0.94, 1.95); K.add(new T.TorusGeometry(0.05, 0.016, 6, 10), PINK, -2.35, 0.94, 1.95);
    [[-1.05, -0.9, 3.0], [1.05, -0.9, 3.0], [-2.6, -3.2, 3.15], [2.6, -3.2, 3.15]].forEach(function (q, n) { K.cyl(0.012, 0.012, 1.1, 5, 0x5a4d72, q[0], q[2] + 0.7, q[1]); K.cyl(0.07, 0.27, 0.2, 16, ramp(n % 2 ? ORANGE : 0x2f8f6b, 0.1, 0.2, -0.1, 0.1), q[0], q[2] + 0.12, q[1]); G.ball(0.12, 0xfff3b0, q[0], q[2] + 0.01, q[1], 1, 0.8, 1, 10); a.spot(q[0], q[2] - 0.05, q[1] + 0.25, 0.6, 0.5, 0xfff0b0, 0.4, true); });
    // sunshine from the window
    a.four([[-1.1, 0.045, BACK + 1], [1.1, 0.045, BACK + 1], [1.9, 0.045, BACK + 5.6], [-0.5, 0.045, BACK + 5.6]], [0.4, 0.4, 0, 0], 0xfff3c0); a.four([[-1.2, 2.9, BACK + 0.1], [1.2, 2.9, BACK + 0.1], [1.7, 0.05, BACK + 4.2], [-0.4, 0.05, BACK + 4.2]], [0.2, 0.2, 0, 0], 0xfff6d0);
    dust = solo(function (k) { for (var q = 0; q < 20; q++) k.ball(0.01 + D() * 0.012, 0xfffbe0, -1 + D() * 2.4, 0.6 + D() * 2.2, -4 + D() * 3.4, 1, 1, 1, 4); }, 0, 0, 0, F.glow); scene.add(dust);
    S.put(K.geo()); scene.add(S.mesh(), G.mesh(F.glow), a.mesh());
    return {at: AT, look: LOOK, fov: 40, lit: true, update: function (t) {
      var k, q = Math.sin(t * 1.6); nap.scale.y = 1.25 + q * 0.09; for (k = 0; k < 2; k++) { q = (t * 0.22 + k * 0.5) % 1; zz[k].position.y = 1.95 + q * 0.6; zz[k].position.x = -1.88 + q * 0.2; zz[k].scale.setScalar(0.01 + Math.sin(q * PI) * 1.1); zz[k].rotation.z = Math.sin(q * 6) * 0.2; }
      globe.rotation.y = t * 0.35; cat.scale.y = 1.25 + Math.sin(t * 1.3) * 0.03; tailc.rotation.z = Math.sin(t * 0.9) * 0.22; cl.position.x = -1 + Math.sin(t * 0.06) * 2.4; dust.position.set(Math.sin(t * 0.21) * 0.15, Math.sin(t * 0.14) * 0.22, 0);
    }};
  };
})();

;/* Future Leaders in 3D, places B: the community center, the stage, the trampoline park, and the festival field in five stages.
   Contract: ../WORLD3D.md. Meters. The eye stands at z = 7 (field: z = 10); the horizon and the floor lines sit where the drawings have them.
   px() in the notes: where something lands in the 1200 x 900 drawing. The middle 45% of the width is all a tall phone shows. */
(function () {
  var T = window.THREE, F = window.F, P3 = window.P3; if (!P3) return;
  var RED = 0xea4335, ORANGE = 0xff8c21, YELLOW = 0xffd23e, GREEN = 0x41b04b, TEAL = 0x1fb8ae, BLUE = 0x3380e6, PURPLE = 0x8e52d6, PINK = 0xff74b1, CREAM = 0xfffaf0, WOOD = 0xc98a4d, WOOD2 = 0xa8672f, STEEL = 0xc9cdd8, INK = 0x3b3550, MINT = 0x5fe0c8;
  var PAINT = [RED, YELLOW, TEAL, ORANGE, PINK, BLUE], PI = Math.PI, sin = Math.sin, cos = Math.cos;
  var FONT = '"Arial Rounded MT Bold", "Baloo 2", "Chalkboard SE", "Trebuchet MS", "Noto Sans", sans-serif';

  // ---------- small tools ----------
  function up(top, low, h) { return function (x, y) { return F.mix(low, top, y / h + 0.5); }; } // painted light: top color above, low color below, over a shape h high
  function lit(c, h) { return up(F.mix(c, 0xffffff, 0.12), F.mix(c, 0x3a2a63, 0.22), h); }
  function kit() {
    var K = F.kit();
    K.rb = function (w, h, d, r, color, x, y, z, rx, ry, rz) { // a box with soft edges
      var g = new T.BoxGeometry(1, 1, 1, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, H = [w / 2, h / 2, d / 2], i, j, v, q, a = [0, 0, 0], b = [0, 0, 0], l;
      r = Math.min(r, H[0], H[1], H[2]);
      for (i = 0; i < p.count; i++) {
        for (j = 0, l = 0; j < 3; j++) { v = p.getComponent(i, j); q = Math.abs(v) > 0.4 ? H[j] : H[j] - r; q = v < 0 ? -q : q; a[j] = Math.max(r - H[j], Math.min(H[j] - r, q)); b[j] = q - a[j]; l += b[j] * b[j]; }
        l = Math.sqrt(l) || 1; for (j = 0; j < 3; j++) b[j] /= l;
        p.setXYZ(i, a[0] + b[0] * r, a[1] + b[1] * r, a[2] + b[2] * r); n.setXYZ(i, b[0], b[1], b[2]);
      }
      return K.add(g, color === +color ? lit(color, h) : color, x, y, z, rx, ry, rz);
    };
    K.rod = function (a, b, r, color, sides) { // a straight stick from a to b
      var A = new T.Vector3(a[0], a[1], a[2]), B = new T.Vector3(b[0], b[1], b[2]), d = B.clone().sub(A), l = d.length(), g = new T.CylinderGeometry(r, r, l, sides || 6, 1), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()));
      return K.add(g, color, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, e.x, e.y, e.z);
    };
    K.dot = function (r, color, x, y, z, sx, sy, sz) { return K.add(new T.SphereGeometry(r, 6, 4), color, x, y, z, 0, 0, 0, sx, sy, sz); }; // a tiny ball, for what's small on the screen
    K.put = function (parent, mat) { var m = K.mesh(mat); parent.add(m); return m; };
    return K;
  }
  function soft() { // see-through paint with soft edges, all in one step: shadows on the ground, light, glows
    var P = [], C = [], S = {}, c = new T.Color();
    function v(x, y, z, a) { P.push(x, y, z); C.push(c.r, c.g, c.b, a); }
    S.disc = function (x, y, z, rx, ry, flat, hex, a, core) { // flat: lies on the floor. core: how much of it is full strength
      var i, j, k, n = 20, q = [], w; c.setHex(hex); core = core || 0;
      for (i = 0; i <= n; i++) { w = i / n * PI * 2; q.push([cos(w) * rx, sin(w) * ry]); }
      function at(k, s, al) { v(x + q[k][0] * s, flat ? y : y + q[k][1] * s, flat ? z - q[k][1] * s : z, al); }
      for (i = 0; i < n; i++) { v(x, y, z, a); at(i, core || 0.5, core ? a : a * 0.42); at(i + 1, core || 0.5, core ? a : a * 0.42); j = core || 0.5; k = core ? a : a * 0.42; at(i, j, k); at(i, 1, 0); at(i + 1, 1, 0); at(i, j, k); at(i + 1, 1, 0); at(i + 1, j, k); }
      return S;
    };
    S.quad = function (q, hex, a) { c.setHex(hex); [0, 1, 2, 0, 2, 3].forEach(function (i) { v(q[i][0], q[i][1], q[i][2], a[i]); }); return S; };
    S.mesh = function (parent, order) {
      var g = new T.BufferGeometry(), m; g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(C), 4));
      m = new T.Mesh(g, new T.MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true})); m.renderOrder = order || 1; parent.add(m); return m;
    };
    return S;
  }
  function print(parent, w, h, dots, draw, x, y, z) { // a printed sign: draw(pen, W, H)
    var c = document.createElement('canvas'), t, m; c.width = dots; c.height = Math.round(dots * h / w); draw(c.getContext('2d'), c.width, c.height);
    t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map: t, transparent: true})); m.position.set(x, y, z); parent.add(m); return m;
  }
  function backdrop(scene, w, h, z, y, stops) { // a painted wall of sky: stops [[height 0 to 1, color], ...]
    var g = new T.PlaneGeometry(w, h, 1, 24), K = kit(), m;
    K.add(g, function (x, yy) { var k = yy / h + 0.5, i = 1; while (i < stops.length - 1 && k > stops[i][0]) i++; return F.mix(stops[i - 1][1], stops[i][1], (k - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0])); }, 0, y, z);
    m = K.mesh(F.glow); scene.add(m); return m;
  }
  function lamps3(scene, sky, ground, k, sun, s) { // bright, even daylight on what faces us, so whites stay white
    var d = new T.DirectionalLight(sun, s); d.position.set(-3, 5, 8); scene.add(new T.HemisphereLight(sky, ground, k), d);
  }
  function pennants(K, a, b, sag, n, cols, s) { // little flags on a rope from a to b
    var i, t, pts = [], x, y, z; function at(t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; }
    for (i = 0; i <= 8; i++) pts.push(at(i / 8)); K.limb(pts, 0.018, CREAM, 16, 4);
    for (i = 0; i < n; i++) { t = at((i + 0.5) / n); x = t[0]; y = t[1]; z = t[2]; K.plate([[-0.42 * s, 0], [0.42 * s, 0], [0, -0.62 * s]], 0.03, up(F.mix(cols[i % cols.length], 0xffffff, 0.1), F.shade(cols[i % cols.length], 0.82), s), x, y, z + 0.01, 0, 0, sin(i * 2.1) * 0.06); }
  }
  function cube(K, s, c, x, y, z, a) { K.rb(s, s, s, s * 0.14, c, x, y, z, a, a * 1.7, a * 0.6); }

  // ---------- the community center: a gym that's also everything else ----------
  P3.places.center = function (scene) {
    scene.background = new T.Color(0xffd9a0); lamps3(scene, 0xfffaf2, 0xc9a68e, 2.35, 0xfff2dc, 1.5);
    var K = kit(), S = soft(), WZ = -5.6, i, j, x, net, fan, cat1, cat2, ball, flags, flags2, B, C, tail1, tail2;
    // floor: warm boards, painted a little lighter toward us
    for (i = 0; i < 16; i++) { j = -5.6 + i * 0.86; K.box(17, 0.1, 0.85, F.mix(i % 2 ? 0xe8b06a : 0xe3a95f, 0xf3c384, i / 24), 0, -0.05, j + 0.43); }
    // back wall: cream above, orange below, and three real windows up high with the outside behind them
    [[-8.5, -5.3], [-3.3, 3.3], [5.3, 8.5]].forEach(function (q) { K.box(q[1] - q[0], 1.7, 0.3, up(0xffe2b4, 0xffd596, 1.7), (q[0] + q[1]) / 2, 3.65, WZ - 0.15); });
    K.box(17, 0.45, 0.3, 0xffd9a0, 0, 2.6, WZ - 0.15); K.box(17, 1.6, 0.3, 0xffe6bf, 0, 5.3, WZ - 0.15);
    K.box(17, 2.4, 0.32, up(0xffa868, 0xf8924e, 2.4), 0, 1.2, WZ - 0.12); K.rb(17, 0.12, 0.44, 0.05, CREAM, 0, 2.42, WZ - 0.02); K.rb(17, 0.2, 0.44, 0.05, 0xc96a30, 0, 0.1, WZ - 0.02);
    [-4.3, 4.3].forEach(function (x) { K.rb(2.2, 0.12, 0.34, 0.05, CREAM, x, 2.84, WZ + 0.02); K.rb(2.2, 0.12, 0.3, 0.05, CREAM, x, 4.5, WZ); K.rb(0.1, 1.7, 0.2, 0.04, CREAM, x, 3.65, WZ - 0.1); [-1.03, 1.03].forEach(function (q) { K.rb(0.12, 1.7, 0.3, 0.05, CREAM, x + q, 3.65, WZ); }); });
    // side walls and ceiling beams run toward us, so the lean shows how deep the room is
    [-1, 1].forEach(function (s) { K.box(0.3, 7, 13, up(0xffd9a0, 0xf3b67c, 7), s * 7.6, 3, 0); K.box(0.34, 2.4, 13, up(0xf79a5c, 0xe07c3c, 2.4), s * 7.58, 1.2, 0); });
    for (i = 0; i < 4; i++) K.rb(16, 0.3, 0.26, 0.06, 0xc98a4d, 0, 5.75, -4.6 + i * 2.6); K.box(17, 0.1, 13, 0xf3c78e, 0, 6.05, 0);
    // the hoop, on a real arm
    [-0.5, 0.5].forEach(function (q) { K.rod([q, 3.0, WZ], [q * 0.8, 3.1, -4.62], 0.05, 0xb9bdc9); K.rod([q, 3.9, WZ], [q * 0.8, 3.4, -4.62], 0.05, 0xb9bdc9); });
    K.rb(2.1, 1.5, 0.12, 0.06, up(0xffffff, 0xe9e6f4, 1.5), 0, 3.2, -4.55); [[0, 3.43, 0.76, 0.06], [0, 2.87, 0.76, 0.06], [-0.35, 3.15, 0.06, 0.6], [0.35, 3.15, 0.06, 0.6]].forEach(function (q) { K.box(q[2], q[3], 0.03, INK, q[0], q[1], -4.48); });
    K.rb(2.16, 0.12, 0.2, 0.05, RED, 0, 2.46, -4.55); K.rb(0.24, 0.16, 0.22, 0.04, RED, 0, 2.6, -4.42); K.add(new T.TorusGeometry(0.4, 0.035, 6, 24), RED, 0, 2.6, -3.96, PI / 2);
    // notice boards: one of the notes is about another note
    function board(x, w, notes) { K.rb(w + 0.16, 1.16, 0.1, 0.05, 0x9c6230, x, 1.42, WZ + 0.1); K.box(w, 1, 0.04, 0xd9a062, x, 1.42, WZ + 0.15); notes.forEach(function (n, i) { K.box(n[2], n[3], 0.02, up(F.mix(n[4], 0xffffff, 0.15), n[4], n[3]), x + n[0], 1.42 + n[1], WZ + 0.19, 0, 0, [0.07, -0.05, 0.03, -0.08][i % 4]); K.ball(0.035, RED, x + n[0], 1.42 + n[1] + n[3] * 0.4, WZ + 0.21, 1, 1, 1, 6); }); }
    board(-4.55, 2.1, [[-0.66, 0.02, 0.58, 0.62, PINK], [0.08, 0.16, 0.5, 0.36, 0xffffff], [0.72, -0.02, 0.44, 0.68, YELLOW]]); board(-2.1, 1.2, [[-0.3, 0.1, 0.42, 0.42, 0xffffff], [0.26, 0.24, 0.44, 0.3, YELLOW], [0.26, -0.22, 0.4, 0.34, 0x7fd4f7]]);
    K.rod([-1.98, 1.6, WZ + 0.21], [-1.86, 1.3, WZ + 0.21], 0.012, RED, 4);
    // the blue door
    K.rb(1.32, 2.2, 0.16, 0.05, CREAM, 2.1, 1.1, WZ + 0.08); K.rb(1.1, 2.04, 0.12, 0.05, up(0x4a92f0, 0x2b6fcc, 2.04), 2.1, 1.02, WZ + 0.16); K.rb(0.78, 0.7, 0.06, 0.05, 0xd6f1ff, 2.1, 1.5, WZ + 0.21); K.rb(0.84, 0.08, 0.06, 0.03, 0x1d58ad, 2.1, 1.1, WZ + 0.22); K.ball(0.07, YELLOW, 2.52, 0.92, WZ + 0.27);
    K.rb(0.8, 0.3, 0.05, 0.05, GREEN, 2.1, 2.36, WZ + 0.18);
    // the juice machine: it only takes compliments
    K.rb(1, 2, 0.8, 0.08, up(0x2ccbc0, 0x159a91, 2), 4.05, 1, WZ + 0.5); K.rb(0.62, 1.1, 0.05, 0.05, 0xcdf3ff, 3.94, 1.3, WZ + 0.92); for (i = 0; i < 9; i++) K.rb(0.13, 0.22, 0.05, 0.03, [ORANGE, PINK, YELLOW, GREEN, PURPLE][i % 5], 3.76 + (i % 3) * 0.18, 0.96 + (i / 3 | 0) * 0.33, WZ + 0.96); K.rb(0.14, 0.26, 0.04, 0.02, YELLOW, 4.4, 1.4, WZ + 0.92); K.add(new T.TorusGeometry(0.06, 0.018, 5, 10, PI), RED, 4.4, 1.42, WZ + 0.95, 0, 0, PI); K.rb(0.6, 0.18, 0.05, 0.04, INK, 4, 0.4, WZ + 0.92);
    // the ball rack
    x = -3.9; [-0.8, 0.8].forEach(function (q) { [-0.25, 0.25].forEach(function (z) { K.rod([x + q, 0, -2.5 + z], [x + q, 1.25, -2.5 + z], 0.035, 0x8b90a3); }); K.ball(0.07, INK, x + q, 0.06, -2.22, 1, 1, 1, 8); });
    [0.32, 0.9].forEach(function (y, r) { [-0.2, 0.2].forEach(function (z) { K.rod([x - 0.85, y, -2.5 + z], [x + 0.85, y, -2.5 + z], 0.03, 0x8b90a3); }); for (i = 0; i < 3; i++) { j = [ORANGE, PURPLE, YELLOW, ORANGE, TEAL, RED][i + r * 3]; K.ball(0.25, up(F.mix(j, 0xffffff, 0.2), F.shade(j, 0.7), 0.5), x - 0.54 + i * 0.54, y + 0.24, -2.5); if (j === ORANGE) K.add(new T.TorusGeometry(0.252, 0.009, 4, 18), 0x8a4a14, x - 0.54 + i * 0.54, y + 0.24, -2.5, 0.3, 0.5 + i); } });
    // the ping-pong table, close on the right
    x = 3.5; K.rb(2.7, 0.09, 1.7, 0.03, up(0x55c45f, 0x2a8036, 0.09), x, 0.78, -1.6); [[0, 0.83, -0.84], [0, 0.83, 0.84]].forEach(function (q) { K.box(2.7, 0.012, 0.05, 0xffffff, x, q[1], -1.6 + q[2]); }); K.box(2.7, 0.012, 0.03, 0xffffff, x, 0.832, -1.6); [-1.33, 1.33].forEach(function (q) { K.box(0.05, 0.012, 1.7, 0xffffff, x + q, 0.83, -1.6); [-0.7, 0.7].forEach(function (z) { K.rod([x + q * 0.8, 0.74, -1.6 + z], [x + q * 0.86, 0, -1.6 + z], 0.04, 0x5a5470); }); });
    K.box(0.03, 0.2, 1.8, 0xf4f2fb, x, 0.93, -1.6);
    // close to us: the end of a bench with a bag, and a cone
    K.rb(1.5, 0.12, 0.5, 0.05, 0xd9a05c, -3.5, 0.5, 1.2); [-4, -2.95].forEach(function (q) { K.rb(0.1, 0.46, 0.4, 0.04, 0x8b90a3, q, 0.24, 1.2); }); K.rb(0.62, 0.4, 0.36, 0.14, BLUE, -3.36, 0.76, 1.2); K.add(new T.TorusGeometry(0.14, 0.03, 5, 12, PI), YELLOW, -3.36, 0.94, 1.2);
    K.rb(0.42, 0.05, 0.42, 0.02, 0xd06408, 2.95, 0.03, 1.9); K.cone(0.16, 0.5, 14, function (a, y) { return y > -0.06 && y < 0.1 ? 0xffffff : ORANGE; }, 2.95, 0.3, 1.9);
    K.put(scene);
    // court lines
    C = kit(); C.add(new T.RingGeometry(3.3, 3.42, 40, 1, 0, PI), CREAM, 0, 0.012, 2.6, -PI / 2, 0, 0, 1, 1.35); [-1, 1].forEach(function (s) { C.add(new T.PlaneGeometry(0.1, 3), CREAM, s * 1.35, 0.013, -4.0, -PI / 2, 0, 0); }); C.box(2.8, 0.004, 0.1, CREAM, 0, 0.012, -2.5); C.add(new T.RingGeometry(1.26, 1.36, 30, 1, PI, PI), CREAM, 0, 0.012, -2.5, -PI / 2); scene.add(C.mesh());
    // the outside, seen through the windows
    B = kit(); backdrop(scene, 24, 7, -14, 5, [[0, 0xc9f0ff], [1, 0x7fd4f7]]); [-6.6, -9.3, 7.4, 9.7].forEach(function (x, i) { [[0, 0, 1.3], [-0.9, -0.5, 1], [0.9, -0.4, 1.05]].forEach(function (q) { B.ball(q[2], up(0x9be27e, 0x4fae52, 2.4), x + q[0], 3.6 + (i % 2) * 0.5 + q[1], -11 - i * 0.2, 1, 1, 1, 10); }); }); B.put(scene);
    // soft shadows and window light on the floor
    S.disc(3.5, 0.015, -1.6, 1.9, 1.3, true, 0x8a4a14, 0.4); S.disc(-3.9, 0.015, -2.4, 1.3, 0.6, true, 0x8a4a14, 0.45); S.disc(-3.5, 0.015, 1.2, 1.1, 0.5, true, 0x8a4a14, 0.45); S.disc(4.05, 0.015, WZ + 0.7, 0.9, 0.6, true, 0x8a4a14, 0.4); S.disc(2.95, 0.015, 1.9, 0.4, 0.3, true, 0x8a4a14, 0.45);
    S.quad([[-8, 0.016, WZ + 0.3], [8, 0.016, WZ + 0.3], [8, 0.016, WZ + 1.7], [-8, 0.016, WZ + 1.7]], 0x9c5a20, [0.34, 0.34, 0, 0]); S.disc(0.25, 3.0, -5.42, 1.25, 0.95, false, 0xb0713a, 0.3, 0.8);
    [-1, 1].forEach(function (s) { S.quad([[s * 5 - 0.9, 0.018, -4], [s * 5 + 0.9, 0.018, -4], [s * 3.4 + 1.1, 0.018, -0.6], [s * 3.4 - 1.1, 0.018, -0.6]], 0xfff3c4, [0.42, 0.42, 0.1, 0.1]); }); S.mesh(scene);
    // what moves
    net = F.joint(scene, 0, 2.6, -3.96); K = kit(); for (i = 0; i < 12; i++) { j = i / 12 * PI * 2; [1, -1].forEach(function (s) { K.limb([[cos(j) * 0.39, 0, sin(j) * 0.39], [cos(j + s * 0.3) * 0.3, -0.28, sin(j + s * 0.3) * 0.3], [cos(j + s * 0.6) * 0.23, -0.58, sin(j + s * 0.6) * 0.23]], 0.012, 0xffffff, 3, 4); }); } net.add(K.mesh());
    flags = F.joint(scene, 0, 4.75, -4.2); K = kit(); pennants(K, [-7, 0.1, 0], [7, 0.1, 0], 0.22, 16, [RED, YELLOW, TEAL, BLUE], 0.85); flags.add(K.mesh());
    flags2 = F.joint(scene, 0, 4.55, -0.6); K = kit(); pennants(K, [-6.5, 0, 0], [6.5, 0, 0], 0.3, 13, [TEAL, ORANGE, PINK, YELLOW], 0.7); flags2.add(K.mesh());
    function cat(col, dark, x, face) { // two cats, one ball. Nobody taught them the score
      var g = F.joint(scene, x, 0.83, -1.6), K = kit(), t; K.ball(0.2, up(col, dark, 0.4), 0, 0.2, 0, 0.95, 1.15, 0.9, 12); K.ball(0.17, up(F.mix(col, 0xffffff, 0.15), col, 0.34), face * 0.04, 0.5, 0.05, 1.1, 0.95, 1, 12); [-0.1, 0.1].forEach(function (z) { K.cone(0.055, 0.13, 6, dark, face * 0.03 + z, 0.68, 0.04); K.ball(0.026, INK, face * 0.08 + z * 0.75, 0.53, 0.2, 1, 1.3, 0.6, 6); }); K.ball(0.06, CREAM, face * 0.08, 0.45, 0.19, 1.2, 0.8, 0.8, 8); K.ball(0.018, PINK, face * 0.08, 0.48, 0.24, 1, 1, 1, 6);
      K.limb([[face * 0.12, 0.3, 0.05], [face * 0.26, 0.32, 0.08], [face * 0.32, 0.42, 0.08]], 0.045, col, 5, 6); K.cyl(0.11, 0.11, 0.025, 14, RED, face * 0.36, 0.56, 0.08, 0, 0, PI / 2 - face * 0.2); g.add(K.mesh());
      t = F.joint(g, -face * 0.14, 0.08, -0.06); K = kit(); K.limb([[0, 0, 0], [-face * 0.2, 0.04, 0], [-face * 0.28, 0.24, 0], [-face * 0.2, 0.36, 0]], [0.045, 0.03], dark, 7, 6); t.add(K.mesh()); g.tail = t; return g;
    }
    cat1 = cat(0xffa04a, 0xd9741f, 2.32, 1); cat2 = cat(0x9aa0b5, 0x6f7590, 4.68, -1); tail1 = cat1.tail; tail2 = cat2.tail;
    K = kit(); K.ball(0.05, 0xffffff, 0, 0, 0, 1, 1, 1, 8); ball = K.mesh(F.glow); scene.add(ball);
    fan = F.joint(scene, 0, 5.2, -1.9); K = kit(); K.cyl(0.05, 0.05, 0.7, 8, 0x8b90a3, 0, 0.35, 0); K.ball(0.18, 0x8b90a3, 0, 0, 0, 1, 0.6, 1, 12); for (i = 0; i < 4; i++) K.box(1.5, 0.03, 0.26, 0xb9763d, cos(i * PI / 2) * 0.9, 0, -sin(i * PI / 2) * 0.9, 0.12, i * PI / 2, 0); fan.add(K.mesh());
    return {lit: true, at: [0, 1.7, 7], look: [0, 1.4, 0], fov: 40, sway: 0.06, update: function (t) {
      var k = (t * 0.62 + 0.3) % 2, f = k < 1 ? k : 2 - k, d = k < 1 ? 1 : -1, q = f < 0.5 ? f / 0.5 : (f - 0.5) / 0.5, g = k < 1 ? f : 1 - f; q = g < 0.72 ? g / 0.72 : (g - 0.72) / 0.28;
      ball.position.set(2.7 + 1.6 * f, 0.88 + (g < 0.72 ? 0.5 * (1 - q * q) + 0.35 * q * (1 - q) : 0.45 * (1 - (1 - q) * (1 - q))), -1.52);
      cat1.rotation.z = -0.22 * Math.max(0, 1 - f * 5); cat2.rotation.z = 0.22 * Math.max(0, 1 - (1 - f) * 5); tail1.rotation.z = sin(t * 2.1) * 0.3; tail2.rotation.z = sin(t * 1.7 + 1) * 0.3; fan.rotation.y = t * 0.9 + d * 0;
      flags.rotation.x = sin(t * 0.9) * 0.07; flags2.rotation.x = sin(t * 0.8 + 1) * 0.09; net.rotation.z = sin(t * 1.1) * 0.03;
    }};
  };

  // ---------- the stage ----------
  function drape(K, x0, dir, z, top, w1, w2, tie, col, dark) { // a curtain that hangs from the top and is tied back. x0: its outer edge
    var h = top, g = new T.PlaneGeometry(1, 1, 64, 18), p = g.attributes.position, i, u, t, e, f, zz, n = 9;
    for (i = 0; i < p.count; i++) { u = p.getX(i) + 0.5; t = 0.5 - p.getY(i); // t 0 top, 1 floor
      e = t < tie ? w1 + (w2 - w1) * Math.pow(t / tie, 1.7) : w2 + (w1 - w2) * 0.16 * Math.sqrt((t - tie) / (1 - tie)); f = 0.13 * (0.55 + 0.45 * e / w1); zz = cos(u * n * PI * 2) * f;
      p.setXYZ(i, dir * u * e, h * (1 - t), zz); }
    if (dir < 0) { var ix = g.index; for (i = 0; i < ix.count; i += 3) { u = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, u); } }
    g.computeVertexNormals(); K.add(g, function (x, y, zz) { return F.mix(F.mix(dark, col, zz / 0.2 + 0.55), 0x4a1238, 0.18 * (1 - y / h)); }, x0, 0, z);
    K.limb([[x0 - dir * 0.2, h * (1 - tie) + 0.32, z + 0.2], [x0 + dir * w2 * 0.5, h * (1 - tie) + 0.06, z + 0.26], [x0 + dir * (w2 + 0.05), h * (1 - tie) + 0.1, z + 0.1]], 0.075, YELLOW, 10, 8); K.ball(0.13, YELLOW, x0 + dir * w2, h * (1 - tie), z + 0.2, 1, 1.4, 1, 8);
  }
  P3.places.stage = function (scene) {
    scene.background = new T.Color(0x3a2a63);
    var K = kit(), S = soft(), i, j, stars = [], g, moth, wing1, wing2, spot, beam, val, drum, home = [-0.35, 3.05];
    lamps3(scene, 0xffffff, 0xa08cd0, 2.0, 0xfff0d0, 1.7);
    // the painted back: a paper night with a paper town, all in close purples so faces stay easy to see
    backdrop(scene, 16, 7, -5.2, 3.2, [[0, 0x8a72cf], [0.4, 0x6a52ac], [1, 0x3f2d70]]);
    K.plate([[-7, 0], [-7, 1.2], [-5, 1.9], [-3, 1.35], [-1, 1.75], [1, 1.2], [3, 1.8], [5, 1.3], [7, 1.9], [7, 0]], 0.06, up(0x7f66c4, 0x7158b4, 2), 0, 0, -4.75);
    [[-3.6, 0.9, 1], [-2.55, 0.8, 1.35], [-1.3, 1, 0.95], [1.5, 0.9, 1.15], [2.6, 0.75, 1.5], [3.6, 1, 1]].forEach(function (q, i) { var c = 0x8f78d2; K.plate([[-q[1] / 2, 0], [q[1] / 2, 0], [q[1] / 2, q[2]], [0, q[2] + 0.42], [-q[1] / 2, q[2]]], 0.06, up(F.mix(c, 0xffffff, 0.06), 0x7f68c4, 2.4), q[0], 0, -4.35 + (i % 2) * 0.12); K.box(0.2, 0.24, 0.02, 0xc9b26e, q[0], q[2] * 0.62, -4.28 + (i % 2) * 0.12); K.rod([q[0] - 0.3, 0, -4.7], [q[0] - 0.3, 0.6, -4.5], 0.03, WOOD2); });
    // boards run away from us
    for (i = -14; i < 14; i++) K.box(0.6, 0.1, 7.4, F.mix(i % 2 ? 0xcf9054 : 0xc6874a, 0xb07340, Math.abs(i) / 26), i * 0.6 + 0.3, -0.05, -1.75);
    K.rb(17, 0.16, 0.24, 0.06, 0xdfa468, 0, -0.03, 1.95); K.box(17, 2.4, 0.2, up(0x8f4c2a, 0x5a2c1a, 2.4), 0, -1.3, 1.86); for (i = -6; i <= 6; i++) K.rb(1.02, 0.62, 0.08, 0.05, up(0xa0582f, 0x7a3f22, 0.62), i * 1.2, -0.62, 1.99);
    // footlights
    for (i = -4; i <= 4; i++) { K.add(new T.SphereGeometry(0.15, 12, 6, 0, PI * 2, 0, PI / 2), up(0xfff6c8, 0xffd45a, 0.3), i * 0.62 * 0.86, 0.04, 1.86, 0.25); }
    // curtains: a pair in front, a dark pair behind them, and the frame of the stage
    drape(K, -5.4, 1, -1.0, 5.4, 4.15, 2.95, 0.72, 0xe2423a, 0x9e1f24); drape(K, 5.4, -1, -1.0, 5.4, 4.15, 2.95, 0.72, 0xe2423a, 0x9e1f24);
    drape(K, -6.4, 1, -2.7, 5.6, 4.3, 3.4, 0.74, 0x8b3a86, 0x55235c); drape(K, 6.4, -1, -2.7, 5.6, 4.3, 3.4, 0.74, 0x8b3a86, 0x55235c);
    // the bar the lamps hang on
    K.rod([-5, 4.55, -2.2], [5, 4.55, -2.2], 0.05, INK); [-1.5, 1.5].forEach(function (x) { K.cyl(0.13, 0.2, 0.36, 12, 0x5a5478, x, 4.32, -2.2, 0, 0, x * 0.25); K.cyl(0.18, 0.18, 0.03, 12, 0xfff7c2, x * 1.03, 4.14, -2.18, 0, 0, x * 0.25); });
    // left behind: a stool with the trumpet that sneezed, and the mop everybody claps for
    j = -2.5; K.cyl(0.28, 0.28, 0.08, 16, up(0xffffff, STEEL, 0.1), j, 0.72, -0.15); [0, 1, 2].forEach(function (i) { K.rod([j + cos(i * 2.1) * 0.14, 0.7, -0.15 + sin(i * 2.1) * 0.14], [j + cos(i * 2.1) * 0.28, 0, -0.15 + sin(i * 2.1) * 0.28], 0.03, 0x8b90a3); });
    K.rod([j - 0.32, 0.86, -0.1], [j + 0.22, 0.86, -0.1], 0.03, YELLOW, 8); K.add(new T.CylinderGeometry(0.15, 0.03, 0.2, 14, 1, false), up(0xf2b526, 0xffe07a, 0.2), j + 0.3, 0.86, -0.1, 0, 0, -PI / 2); K.add(new T.TorusGeometry(0.075, 0.02, 5, 12), 0xf0b429, j - 0.06, 0.86, -0.06, 0, 0, 0, 1.7, 1, 1); [0, 1, 2].forEach(function (i) { K.rod([j - 0.14 + i * 0.08, 0.84, -0.06], [j - 0.14 + i * 0.08, 1.0, -0.06], 0.018, CREAM); });
    j = 2.55; K.cyl(0.26, 0.2, 0.36, 16, lit(BLUE, 0.36), j, 0.18, -0.1); K.cyl(0.22, 0.22, 0.02, 16, 0xbfeaff, j, 0.35, -0.1); K.rod([j + 0.03, 0.3, -0.1], [j + 0.36, 1.75, -0.45], 0.03, 0xe0b070); for (i = 0; i < 7; i++) K.limb([[j + 0.36, 1.72, -0.44], [j + 0.36 + cos(i) * 0.12, 1.85, -0.44 + sin(i) * 0.1], [j + 0.36 + cos(i) * 0.26, 1.62, -0.42 + sin(i) * 0.18]], 0.05, i % 2 ? 0xffffff : 0xe4e2f2, 4, 5);
    // close to us: the front row, two empty seats at each edge
    [-2.62, -1.98, 1.98, 2.62].forEach(function (x) { K.rb(0.58, 0.8, 0.16, 0.07, up(0xc93a4a, 0x7a1c38, 0.8), x, -0.32, 3.35); K.rb(0.5, 0.05, 0.18, 0.02, 0xe0b04a, x, 0.08, 3.35); });
    K.put(scene);
    // light and shadow
    S.disc(-2.5, 0.012, -0.1, 0.5, 0.3, true, 0x5a2c1a, 0.5); S.disc(2.6, 0.012, -0.1, 0.5, 0.3, true, 0x5a2c1a, 0.5); [-1, 1].forEach(function (s) { S.disc(s * 3.9, 0.012, -0.8, 2, 0.8, true, 0x4a1c30, 0.55); });
    S.quad([[-8, 0.013, -4.4], [8, 0.013, -4.4], [8, 0.013, -2.6], [-8, 0.013, -2.6]], 0x3a1c50, [0.5, 0.5, 0, 0]);
    [-1, 1].forEach(function (s) { S.quad([[s * 1.6 - 0.15, 4.12, -2.3], [s * 1.6 + 0.15, 4.12, -2.3], [-s * 0.9 + 1.4, 0.02, -2.9], [-s * 0.9 - 1.4, 0.02, -2.9]], 0xc3aeff, [0.4, 0.4, 0.1, 0.1]); });
    for (i = -4; i <= 4; i++) S.disc(i * 0.533, 0.12, 2.02, 0.26, 0.24, false, 0xffeeb0, 0.75); S.mesh(scene, 2);
    // the valance along the top
    val = F.joint(scene, 0, 4.72, -0.55); K = kit(); g = new T.PlaneGeometry(12, 1, 128, 6);
    (function () { var p = g.attributes.position, i, x, t, d; for (i = 0; i < p.count; i++) { x = p.getX(i); t = 0.5 - p.getY(i); d = Math.abs(sin(x * PI / 1.25)); p.setXYZ(i, x, -t * (0.62 + 0.36 * d), 0.1 * cos(x * PI * 6.4) * (0.4 + t * 0.6) + 0.14 * d * t); } g.computeVertexNormals(); })();
    K.add(g, function (x, y, z) { return F.mix(0xb5262c, 0xf04b41, z / 0.24 + 0.45); }); (function () { var pts, k, a, x; for (k = -5; k < 5; k++) { pts = []; for (a = 0; a <= 6; a++) { x = (k + a / 6) * 1.25; pts.push([x, -(0.62 + 0.36 * Math.abs(sin(x * PI / 1.25))) - 0.02, 0.12 + 0.12 * Math.abs(sin(x * PI / 1.25))]); } K.limb(pts, 0.05, YELLOW, 8, 6); K.ball(0.09, YELLOW, k * 1.25, -0.72, 0.16, 1, 1.5, 1, 8); } })(); val.add(K.mesh());
    // paper stars on strings
    [[-0.62, 3.0, 1.15], [0.62, 3.5, 0.95], [0.02, 2.55, 1.15], [-1.05, 2.45, 0.8], [1.12, 2.62, 1.05]].forEach(function (q, i) {
      var j = F.joint(scene, q[0], 5, -2.0 + (i % 3) * 0.25), K = kit(), pts = [], a, r; for (a = 0; a < 10; a++) { r = a % 2 ? 0.115 : 0.24; pts.push([sin(a * PI / 5) * r * q[2], cos(a * PI / 5) * r * q[2]]); }
      K.cyl(0.008, 0.008, 5 - q[1] - 0.2, 4, 0xa493dc, 0, -(5 - q[1]) / 2, 0); K.plate(pts, 0.07, function (x, y) { return F.mix(0xf0ac1c, 0xffe26a, y / 0.5 + 0.5); }, 0, q[1] - 5, 0); j.add(K.mesh()); stars.push(j);
    });
    // the spotlight follows a moth
    S = soft(); S.disc(0, 0, 0, 1.55, 0.95, true, 0xffe9a8, 0.8, 0.8); spot = S.mesh(scene, 3); spot.position.set(0, 0.02, -0.55);
    S = soft(); S.quad([[-0.06, 0, 0], [0.06, 0, 0], [0.55, -3, 0], [-0.55, -3, 0]], 0xfff1b8, [0.34, 0.34, 0.03, 0.03]); beam = S.mesh(scene, 2); beam.position.set(1.55, 4.1, -2.15);
    moth = new T.Group(); scene.add(moth); K = kit(); K.ball(0.045, 0xe8dcc8, 0, 0, 0, 0.8, 1.7, 0.8, 8); K.limb([[0.01, 0.06, 0], [0.05, 0.12, 0], [0.08, 0.13, 0]], 0.008, 0xe8dcc8, 3, 4); K.limb([[-0.01, 0.06, 0], [-0.05, 0.12, 0], [-0.08, 0.13, 0]], 0.008, 0xe8dcc8, 3, 4); moth.add(K.mesh(F.glow));
    [1, -1].forEach(function (s) { var j = F.joint(moth, 0, 0, 0), K = kit(); K.ball(0.1, 0xfff6dc, s * 0.11, 0.04, 0, 1.1, 0.85, 0.12, 8); K.ball(0.07, 0xf3dfb4, s * 0.08, -0.07, 0, 1, 0.9, 0.12, 8); j.add(K.mesh(F.glow)); if (s > 0) wing1 = j; else wing2 = j; });
    return {lit: true, at: [0, 1.7, 7], look: [0, 1.4, 0], fov: 40, sway: 0.06, update: function (t) {
      var x = home[0] + sin(t * 0.37) * 1.05 + sin(t * 1.3) * 0.12, y = home[1] + sin(t * 0.9) * 0.22 + sin(t * 2.3) * 0.05, i; moth.position.set(x, y, -1.3); moth.rotation.z = sin(t * 1.3) * 0.3; wing1.rotation.y = -0.5 + sin(t * 15) * 0.6; wing2.rotation.y = 0.5 - sin(t * 15) * 0.6;
      spot.position.x = (x - home[0]) * 0.7; beam.rotation.z = Math.atan2(x - 1.55, 4.1 - y); for (i = 0; i < stars.length; i++) { stars[i].rotation.z = sin(t * 0.7 + i * 1.3) * 0.035; stars[i].rotation.y = sin(t * 0.5 + i) * 0.35; } val.rotation.x = sin(t * 0.6) * 0.025;
    }};
  };

  // ---------- the trampoline park ----------
  P3.places.trampoline = function (scene) {
    scene.background = new T.Color(0x6b4fc4); lamps3(scene, 0xffffff, 0xa08cd8, 2.2, 0xfff4e0, 1.5);
    var K = kit(), S = soft(), cols = [RED, YELLOW, TEAL, ORANGE], i, j, k, x, z, c, sock, bed, sign, lamps = [], m, B, dude;
    // far away: the back wall, with a big slide and a second row of beds on the slope
    backdrop(scene, 26, 9, -12.5, 3.6, [[0, 0x8f74e0], [0.45, 0x7358cc], [1, 0x4a3494]]);
    for (i = -7; i <= 7; i++) K.box(1.5, 0.06, 2.3, 0x9a80ea, i * 1.6, 1.15, -11.2, -0.95 - PI / 2 + PI / 2);
    // the slide, behind the net
    K.limb([[-5.3, 3.9, -11.2], [-3.9, 3.4, -10.8], [-3, 2.2, -10.3], [-1.9, 1.5, -9.9], [-0.9, 0.35, -9.4]], 0.42, function (x) { return F.mix(0xffb35c, 0xf08a3a, x / 6 + 0.9); }, 18, 12);
    // the floor and the beds: soft pads around dark jump mats
    K.box(18, 0.1, 13, up(0x3f8af0, 0x2f74d6, 0.1), 0, -0.34, -0.2);
    for (j = 0; j < 4; j++) for (i = -2; i <= 2; i++) { x = i * 2.75; z = -4.75 + j * 2.75; c = cols[(i + 2 + j * 2 + (j > 1 ? 1 : 0)) % 4]; c = lit(F.shade(c, 0.86), 0.3);
      [-1, 1].forEach(function (s) { K.rb(2.62, 0.22, 0.36, 0.1, c, x, -0.06, z + s * 1.13); K.rb(0.36, 0.22, 1.98, 0.1, c, x + s * 1.13, -0.06, z); });
      if (i === -1 && j === 0) continue; K.box(2.0, 0.04, 2.0, F.mix(0x4b4872, 0x413e66, j / 3), x, -0.12, z); K.box(0.34, 0.006, 0.07, 0x7d7aa8, x, -0.095, z); K.box(0.07, 0.006, 0.34, 0x7d7aa8, x, -0.095, z); }
    // side walls with foam pits full of blocks
    [[-1, 0xff7fb8, 0xe0558f], [1, 0x4bbd57, 0x2f8f3f]].forEach(function (q) { var s = q[0]; K.box(4.2, 2.7, 0.4, up(q[1], q[2], 2.7), s * 5.35, 1.35, -7.1); K.rb(4.3, 0.2, 0.6, 0.08, CREAM, s * 5.35, 2.72, -7.1); K.box(0.4, 2.7, 9.6, up(q[1], q[2], 2.7), s * 7.3, 1.35, -2.4); K.rb(4.2, 0.5, 0.34, 0.12, YELLOW, s * 5.35, 0.18, -6.05);
      for (i = 0; i < 16; i++) cube(K, 0.48, cols.concat(PINK, BLUE)[(i * 5 + (s > 0 ? 2 : 0)) % 6], s * (3.55 + (i % 8) * 0.5), 0.42 + (i > 7 ? 0.34 : 0) + sin(i * 3) * 0.05, -6.4 - (i > 7 ? 0.25 : 0), sin(i * 7) * 0.5); });
    // the net: posts, an orange top bar, crossed cords
    [-3.2, -1.07, 1.07, 3.2].forEach(function (x) { K.cyl(0.11, 0.11, 2.0, 10, lit(0x4c4470, 2), x, 1.0, -6.1); }); K.rb(6.7, 0.24, 0.26, 0.1, ORANGE, 0, 2.05, -6.1); K.rb(6.5, 0.3, 0.3, 0.1, TEAL, 0, 0.12, -6.1);
    for (i = -7; i < 7; i++) { K.rod([i * 0.46, 0.2, -6.12], [i * 0.46 + 0.46, 1.1, -6.12], 0.012, 0xe4f6ff, 3); K.rod([i * 0.46 + 0.46, 0.2, -6.12], [i * 0.46, 1.1, -6.12], 0.012, 0xe4f6ff, 3); K.rod([i * 0.46, 1.1, -6.12], [i * 0.46 + 0.46, 2, -6.12], 0.012, 0xe4f6ff, 3); K.rod([i * 0.46 + 0.46, 1.1, -6.12], [i * 0.46, 2, -6.12], 0.012, 0xe4f6ff, 3); }
    // ceiling
    for (i = 0; i < 4; i++) K.rb(18, 0.26, 0.24, 0.06, 0x5a40ac, 0, 5.05, -7 + i * 2.6);
    // close to us: padded posts at both edges, and somebody's shoes, lined up
    [-1, 1].forEach(function (s) { K.cyl(0.17, 0.17, 2.4, 14, up(0x4a92f0, 0x2b62bb, 2.4), s * 2.76, 0.7, 1.1); K.cyl(0.185, 0.185, 0.16, 14, CREAM, s * 2.76, 1.95, 1.1); K.cyl(0.17, 0.17, 3.2, 14, up(0xff9c42, 0xf07f18, 3.2), s * 2.76, 3.6, 1.1); });
    [[-2.42, RED], [-2.2, RED], [2.35, TEAL]].forEach(function (q) { K.rb(0.13, 0.12, 0.34, 0.05, q[1], q[0], 0.12, 1.55, 0, 0.1); K.rb(0.15, 0.05, 0.36, 0.02, CREAM, q[0], 0.07, 1.55, 0, 0.1); });
    K.put(scene);
    // the glass behind the cords, shadows, light pools
    S.quad([[-3.2, 0.2, -6.2], [3.2, 0.2, -6.2], [3.2, 2, -6.2], [-3.2, 2, -6.2]], 0x9fe0fa, [0.62, 0.62, 0.5, 0.5]); S.quad([[-2.4, 0.3, -6.18], [-1.9, 0.3, -6.18], [-1.3, 1.95, -6.18], [-1.8, 1.95, -6.18]], 0xffffff, [0.3, 0.3, 0.3, 0.3]);
    S.quad([[-8, 0.08, -6], [8, 0.08, -6], [8, 0.08, -5.2], [-8, 0.08, -5.2]], 0x2a1c5c, [0.4, 0.4, 0, 0]); [-1, 1].forEach(function (s) { S.disc(s * 2.76, 0.07, 1.1, 0.6, 0.4, true, 0x2a1c5c, 0.5); }); S.disc(0, 0.07, 0, 3, 2, true, 0xb9a8ff, 0.16); S.mesh(scene, 2);
    // lamps swing a little
    [[-1.8, 4.0], [0, 4.75], [1.8, 4.0], [-4.1, 3.9], [4.1, 3.9]].forEach(function (q) { var j = F.joint(scene, q[0], 5.1, -4.3), K = kit(), y = q[1] - 5.1; K.cyl(0.02, 0.02, -y, 5, INK, 0, y / 2, 0); K.add(new T.SphereGeometry(0.34, 16, 6, 0, PI * 2, 0, PI / 2), up(0x7cf0da, 0x2fb8a4, 0.5), 0, y, 0, 0, 0, 0, 1, 0.9); K.cyl(0.34, 0.34, 0.02, 16, 0x2fb8a4, 0, y, 0); j.add(K.mesh()); K = kit(); K.ball(0.2, 0xfff7b0, 0, y - 0.02, 0, 1, 0.6, 1, 10); m = K.mesh(F.glow); j.add(m); lamps.push(j); });
    // the star sign
    sign = F.joint(scene, 0, 3.1, -5.9); K = kit(); (function () { var pts = [], a, r; for (a = 0; a < 24; a++) { r = a % 2 ? 0.78 : 1.06; pts.push([sin(a * PI / 12) * r, cos(a * PI / 12) * r]); } K.plate(pts, 0.14, function (x, y) { return F.mix(0xffb928, 0xffe05a, y / 2 + 0.5); }); })();
    K.add(new T.TorusGeometry(0.44, 0.075, 8, 24), ORANGE, 0, -0.26, 0.14, PI / 2 - 0.45); K.cyl(0.42, 0.42, 0.02, 20, 0x4b4872, 0, -0.26, 0.14, 0.45); [-0.34, 0, 0.34].forEach(function (x) { K.rod([x, -0.34, 0.2], [x * 1.15, -0.62, 0.2], 0.028, 0x6b6590); }); K.plate([[0, 0.62], [0.27, 0.3], [0.12, 0.3], [0.12, -0.1], [-0.12, -0.1], [-0.12, 0.3], [-0.27, 0.3]], 0.12, up(0x5fe8d0, TEAL, 1), 0, 0, 0.2); sign.add(K.mesh());
    // the rule nobody can read
    m = print(scene, 1.5, 0.62, 256, function (p, w, h) { p.fillStyle = '#fffaf0'; p.fillRect(0, 0, w, h); p.strokeStyle = '#ea4335'; p.lineWidth = 10; p.strokeRect(9, 9, w - 18, h - 18); p.fillStyle = '#ea4335'; p.font = '900 50px ' + FONT; p.textAlign = 'center'; p.textBaseline = 'middle'; p.fillText('NO FLIPS', w / 2, h / 2 + 3, w - 40); }, 4.75, 1.95, -6.86); m.rotation.z = PI + 0.05;
    // one sock, going up and down. No foot
    bed = F.joint(scene, -2.75, -0.1, -4.75); K = kit(); K.box(2.0, 0.04, 2.0, 0x4b4872, 0, -0.02, 0); K.box(0.34, 0.006, 0.07, 0x7d7aa8, 0, 0.005, 0); K.box(0.07, 0.006, 0.34, 0x7d7aa8, 0, 0.005, 0); bed.add(K.mesh());
    sock = F.joint(scene, -1.95, 1, -4.1); K = kit(); K.limb([[0, 0.42, 0], [0, 0.18, 0], [0.03, 0.02, 0], [0.14, -0.05, 0], [0.27, -0.05, 0]], 0.1, function (x, y) { return y > 0.3 ? RED : y > 0.2 ? CREAM : y > 0.12 ? RED : CREAM; }, 14, 10); K.ball(0.1, RED, 0.28, -0.05, 0, 1, 1, 1, 10); K.ball(0.1, 0xd9d4ea, 0, 0.42, 0, 1, 0.25, 1, 10); sock.add(K.mesh());
    S = soft(); S.disc(0, 0, 0, 0.42, 0.3, true, 0x15102e, 0.6); dude = S.mesh(scene, 3); dude.position.set(-1.9, -0.07, -4.1);
    return {lit: true, at: [0, 1.7, 7], look: [0, 1.4, 0], fov: 40, sway: 0.06, update: function (t) {
      var k = (t * 0.62 + 0.36) % 1, h = 4 * k * (1 - k), i; sock.position.y = 0.12 + h * 1.75; sock.rotation.z = sin(t * 1.9) * 0.5; sock.rotation.y = sin(t * 0.8) * 0.8; bed.scale.y = 1; bed.position.y = -0.1 - 0.1 * Math.max(0, 1 - h * 5); dude.scale.setScalar(1.1 - h * 0.45);
      for (i = 0; i < lamps.length; i++) lamps[i].rotation.z = sin(t * 0.8 + i * 1.7) * 0.05; sign.rotation.z = sin(t * 0.9) * 0.05; k = 1 + sin(t * 1.8) * 0.02; sign.scale.set(k, k, 1);
    }};
  };

  // ---------- the festival field ----------
  function tree(K, x, z, s, a, b) { K.cyl(0.16 * s, 0.24 * s, 1.6 * s, 7, 0x9c6236, x, 0.8 * s, z); [[0, 2.5, 1.15], [-0.75, 1.95, 0.85], [0.8, 2.0, 0.8]].forEach(function (q) { K.ball(q[2] * s, up(a, b, 2 * q[2] * s), x + q[0] * s, q[1] * s, z + q[0] * 0.2, 1, 0.95, 1, 9); }); }
  function tuft(K, x, z, s, c) { [-1, 0, 1].forEach(function (i) { K.cone(0.035 * s, (0.3 - Math.abs(i) * 0.05) * s, 4, up(F.mix(c, 0xffffff, 0.25), c, 0.3 * s), x + i * 0.06 * s, 0.13 * s, z, 0, 0, -i * 0.35); }); }
  function flower(K, x, z, h, c, s) { var i; K.limb([[x, 0, z], [x + 0.02, h * 0.5, z], [x, h, z]], 0.014 * s, 0x3d9a45, 3, 4); for (i = 0; i < 6; i++) K.dot(0.05 * s, c, x + cos(i * PI / 3) * 0.065 * s, h + sin(i * PI / 3) * 0.065 * s, z + 0.01, 1, 1, 0.5); K.dot(0.045 * s, c === YELLOW ? ORANGE : YELLOW, x, h, z + 0.03 * s, 1, 1, 0.8); }
  function tentAt(K, S, x, z, R, H, col, glow) {
    var i, a, n = 12, m = H * 0.52, pts = [[0.02, H], [R * 0.16, H * 0.86], [R * 0.38, H * 0.7], [R * 0.7, H * 0.59], [R * 1.12, m]].reverse().map(function (q) { return new T.Vector2(q[0], q[1]); }), wall = [new T.Vector2(R, 0), new T.Vector2(R * 0.94, m)];
    for (i = 0; i < n; i++) { a = i / n * PI * 2 - PI / n; K.add(new T.LatheGeometry(pts, 2, a, PI * 2 / n), i % 2 ? CREAM : function (X, y) { return F.mix(F.shade(col, 0.86), F.mix(col, 0xffffff, 0.12), (y - m) / (H - m)); }, x, 0, z); K.add(new T.LatheGeometry(wall, 2, a, PI * 2 / n), up(glow ? 0xffedc4 : 0xfffaf0, glow ? 0xffd9a0 : 0xe3daf0, m * 2), x, 0, z);
      a = i / n * PI * 2; if (cos(a) > -0.3) K.ball(R * 0.29, i % 2 ? CREAM : col, x + sin(a) * R * 1.1, m, z + cos(a) * R * 1.1, Math.abs(cos(a)) * 0.9 + 0.12, 0.72, 0.2 + Math.abs(sin(a)) * 0.7, 8); }
    K.ball(1, glow ? up(0xffc94e, 0xffe9a0, 1.6) : up(0x3f3359, 0x6b5c88, 1.6), x, 0, z + R * 0.93, R * 0.36, m * 0.84, 0.14, 14); K.cyl(0.03, 0.03, 0.5, 5, WOOD2, x, H + 0.2, z);
    S.disc(x + 0.2, 0.015, z + 0.4, R * 1.7, R * 1.25, true, 0x1f5a34, 0.45); if (glow) S.disc(x, 0.02, z + R + 0.9, R * 0.9, 0.9, true, 0xffe08a, 0.55);
  }
  function balloonAt(parent, x, y, z, len, col, s) { // tied at x, y, z; floats len above
    var j = F.joint(parent, x, y, z), K = kit(); K.limb([[0, 0, 0], [0.09, len * 0.35, 0], [-0.03, len * 0.7, 0], [0, len, 0]], 0.012 * s, 0x5a5470, 8, 4); K.ball(0.36 * s, function (a, b, c, n) { return F.mix(F.shade(col, 0.72), F.mix(col, 0xffffff, 0.18), n * 0.5 + 0.55); }, 0, len + 0.44 * s, 0, 1, 1.2, 1, 16); K.cone(0.07 * s, 0.1 * s, 8, F.shade(col, 0.8), 0, len + 0.01, 0); K.ball(0.08 * s, 0xffffff, -0.14 * s, len + 0.6 * s, 0.3 * s, 0.7, 1.2, 0.4, 8); j.add(K.mesh()); return j;
  }
  function sayDay(p, w, h) { // the hand-painted sign: every letter a bit different, one drip
    var cols = ['#ea4335', '#ffd23e', '#1fb8ae', '#ff8c21', '#ff74b1', '#3380e6'], s = w / 356;
    function word(t, x0, y0, step, size) { t.split('').forEach(function (ch, i) { p.save(); p.translate((x0 + i * step) * s, (y0 + [0, 5, -3, 4, -2][i % 5]) * s); p.rotate([-5, 4, -2, 6, -4][i % 5] * PI / 180); p.font = '900 ' + size * s + 'px ' + FONT; p.textAlign = 'center'; p.lineJoin = 'round'; p.lineWidth = 5 * s; p.strokeStyle = '#4a3d63'; p.strokeText(ch, 0, 0); p.fillStyle = cols[(i * 2 + (size > 60 ? 1 : 0)) % 6]; p.fillText(ch, 0, 0); p.restore(); }); }
    var g = p.createLinearGradient(0, 0, 0, h), i; g.addColorStop(0, '#fffdf6'); g.addColorStop(1, '#f6ead6'); p.fillStyle = g; p.fillRect(0, 0, w, h); p.translate(w / 2, h / 2); word('COMMUNITY', -146, -16, 36.5, 40); word('DAY!', -56, 52, 38, 64);
    p.lineCap = 'round'; p.strokeStyle = '#ea4335'; p.lineWidth = 7 * s; p.beginPath(); p.moveTo(134 * s, 24 * s); p.lineTo(134 * s, 46 * s); p.stroke(); p.fillStyle = '#ffc928'; p.beginPath(); p.arc(-126 * s, 30 * s, 16 * s, 0, 7); p.fill(); p.strokeStyle = '#ff8c21'; p.lineWidth = 5 * s; for (i = 0; i < 8; i++) { p.beginPath(); p.moveTo((-126 + cos(i * PI / 4) * 23) * s, (30 + sin(i * PI / 4) * 23) * s); p.lineTo((-126 + cos(i * PI / 4) * 29) * s, (30 + sin(i * PI / 4) * 29) * s); p.stroke(); }
  }
  function folk(K, x, z, h, top, skin, hair, legs) { // toy people, seen from behind: they're watching the show
    K.cyl(0.13 * h, 0.2 * h, 0.3 * h, 9, legs, x, 0.15 * h, z); K.cyl(0.13 * h, 0.21 * h, 0.4 * h, 10, lit(top, 0.4 * h), x, 0.48 * h, z); K.ball(0.15 * h, skin, x, 0.8 * h, z, 1, 1, 1, 10); K.ball(0.17 * h, hair, x, 0.84 * h, z + 0.02 * h, 1, 0.95, 1, 10);
    [-1, 1].forEach(function (s) { K.limb([[x + s * 0.13 * h, 0.62 * h, z], [x + s * 0.27 * h, 0.76 * h, z], [x + s * 0.26 * h, 0.98 * h, z]], 0.045 * h, skin, 4, 5); });
  }

  function festival(n, wet) { return function (scene) {
    var glow = n > 3 && !wet, K = kit(), L = kit(), S = soft(), SKY = wet ? 0x8493bd : glow ? 0x8583ea : 0x8fd6f7, G1 = wet ? 0x4fa862 : glow ? 0x66c065 : 0x6acb66, G2 = wet ? 0x3f9455 : glow ? 0x4aa860 : 0x54b956, i, j, k, a, x, y, z, m, spin, cars = [], flags = [], floats = [], clouds, clouds2, near1, near2, chairB, dog, halo1, halo2, bursts = [], crowd = [], tuba, bfly, w1, w2, rain, air, beams, paper;
    var WX = 4.5, WY = 9.7, WZ = -34, WR = 5.2, seed = F.dice(7 + n);
    scene.background = new T.Color(SKY);
    // light
    lamps3(scene, glow ? 0xfff2f8 : 0xffffff, glow ? 0xc79ab8 : 0xa9bdb4, wet ? 2.1 : 2.3, glow ? 0xffd9a8 : 0xfff6e0, wet ? 0.8 : 1.5);
    // sky
    if (wet) backdrop(scene, 260, 90, -130, 35, [[0, 0xb9c4de], [0.4, 0x9aa8cc], [1, 0x6f7fb0]]);
    else if (glow) { backdrop(scene, 260, 90, -130, 35, [[0, 0xffd08a], [0.2, 0xffc58a], [0.34, 0xf9adb4], [0.48, 0xd08fdc], [0.66, 0x7a74e0], [1, 0x4b48b8]]); }
    else backdrop(scene, 260, 90, -130, 35, [[0, 0xe2f7ff], [0.3, 0xbdeafc], [0.62, 0x86d3f7], [1, 0x5cbff0]]);
    if (!wet) { K = kit(); if (glow) K.ball(8.5, 0xfff0a0, -45, 6, -125, 1, 1, 0.2, 28); else K.ball(5, YELLOW, -19, 34, -125, 1, 1, 0.2, 24); if (glow) [[90, 80], [340, 60], [470, 120], [1080, 90], [960, 50], [180, 200], [590, 50], [820, 95], [1130, 190], [60, 165]].forEach(function (q, i) { K.add(new T.IcosahedronGeometry(i % 2 ? 0.42 : 0.6, 0), 0xfff7c2, (q[0] - 600) / 1236 * 132, 2.2 + (440 - q[1]) / 1236 * 132, -122, 0, 0, 0, 0.7, 1.5, 0.7); }); K.put(scene, F.glow); K = kit(); }
    // far hills, and the town itself: this is where everybody lives
    function hill(x, z, rx, ry, c) { L.add(new T.SphereGeometry(1, 28, 6, 0, PI * 2, 0, PI / 2), function (X, Y) { return F.mix(F.mix(c, SKY, 0.25), c, Y); }, x, 0, z, 0, 0, 0, rx, ry, 8); }
    function far(c, k) { return F.mix(c, glow ? 0xf0b0b8 : wet ? 0x93a2c4 : 0xbfe9f6, k); }
    hill(-55, -105, 52, 7.5, far(0x8fdc78, 0.45)); hill(45, -108, 60, 9, far(0x8fdc78, 0.45)); hill(-4, -100, 40, 5, far(0x8fdc78, 0.35)); hill(-38, -78, 34, 3.6, far(0x86d873, 0.2)); hill(40, -76, 36, 4.2, far(0x86d873, 0.2));
    [[-24, RED, 3], [-19.5, YELLOW, 2.6], [-15.4, TEAL, 3.4], [-10.6, PINK, 2.6], [-6.8, BLUE, 3], [17.5, ORANGE, 2.8], [22, PURPLE, 3.3], [26.5, YELLOW, 2.6], [31, TEAL, 3]].forEach(function (q, i) { var c = far(q[1], 0.42); z = -72 + (i % 3) * 2; L.box(3, q[2], 3, far(0xfff3dc, 0.25), q[0], q[2] / 2 + 0.8, z); L.cyl(0.2, 2.5, 1.7, 4, c, q[0], q[2] + 1.6, z, 0, PI / 4); L.box(0.7, 0.8, 0.1, far(glow ? 0xffe27a : 0x7a86b8, glow ? 0 : 0.3), q[0] - 0.6, q[2] * 0.5 + 1, z + 1.55); L.box(0.7, 0.8, 0.1, far(glow ? 0xffe27a : 0x7a86b8, glow ? 0 : 0.3), q[0] + 0.6, q[2] * 0.5 + 1, z + 1.55); });
    L.box(2.4, 5, 2.4, far(0xfff3dc, 0.25), 12.6, 3, -73); L.cone(1.8, 4.4, 4, far(RED, 0.4), 12.6, 7.6, -73, 0, PI / 4); L.box(0.2, 1.3, 0.2, far(YELLOW, 0.2), 12.6, 10.3, -73); L.box(0.8, 0.2, 0.2, far(YELLOW, 0.2), 12.6, 10.4, -73);
    // the field: mown in soft stripes that run to the far side
    (function () { var q = [10, 4, -1, -6, -12, -20, -32, -48, -70, -112], i; for (i = 0; i < 9; i++) L.box(i > 7 ? 260 : 150, 0.1, q[i] - q[i + 1], F.mix(i % 2 ? G1 : F.mix(G1, G2, 0.35), far(0x8fdc78, 0.25), i / 11), 0, -0.05, (q[i] + q[i + 1]) / 2); })();
    // trees at the edge of the field
    [[-29, -44, 2.2], [-21, -50, 1.8], [-14, -52, 1.5], [26, -46, 2.1], [19, -52, 1.6], [-13.5, -20, 1.5], [14.2, -21, 1.6]].forEach(function (q, i) { k = i > 4 ? 0 : 0.18; tree(K, q[0], q[1], q[2], far(wet ? 0x5fb668 : 0x86db74, k), far(wet ? 0x2f7f48 : 0x3f9f4e, k)); S.disc(q[0] + 0.5, 0.015, q[1] + 0.5, q[2] * 1.7, q[2], true, 0x1f5a34, 0.4); });
    for (i = 0; i < 26; i++) { x = (seed() - 0.5) * 22; z = 4 - seed() * 14; if (Math.abs(x) < 3.4 && z > -5) x += x < 0 ? -3.5 : 3.5; tuft(K, x, z, 1, 0x46ab50); }
    // a fence that comes toward us, both sides
    [-1, 1].forEach(function (s) { for (i = 0; i < 6; i++) { x = s * (4.4 + i * 1.35); z = 2.6 - i * 3.4; K.rb(0.17, 1.05, 0.13, 0.05, up(0xffffff, 0xe6dcee, 1), x, 0.5, z); if (i) [0.42, 0.78].forEach(function (y) { K.rod([x, y, z], [x - s * 1.35, y, z + 3.4], 0.05, 0xf3ecf6, 5); }); } });

    // stage 0 to 2: the sign on its own two posts
    function boardAt(z, s, y) { print(scene, 5.2 * s, 2.22 * s, 512, sayDay, 0.02, y, z + 0.1).rotation.z = 0.02; K.rb(5.4 * s, 2.42 * s, 0.14, 0.06, up(0xe0a05c, 0xb9763d, 2.4), 0.02, y, z, 0, 0, 0.02); }
    if (n < 3) { [-1.9, 1.9].forEach(function (x) { K.rb(0.26, 4.2, 0.26, 0.08, up(0xc07f42, 0x8f5528, 4.2), x, 1.9, -8.15, 0, 0, x < 0 ? -0.02 : 0.02); S.disc(x + 0.25, 0.016, -7.9, 0.7, 0.35, true, 0x1f5a34, 0.5); }); boardAt(-8, 1, 3.75); }

    // stage 1: tents
    if (n > 0) { [[-8.6, -11.4, 1.45, 3.3, 0xffb52e], [8.5, -11.4, 1.5, 3.5, PURPLE], [-3.95, -11.8, 1.3, 3.25, RED]].forEach(function (q, i) { tentAt(K, S, q[0], q[1], q[2], q[3], q[4], glow); j = F.joint(scene, q[0], q[3] + 0.42, q[1]); m = kit(); m.plate([[0, 0], [0.55, -0.17], [0, -0.36]], 0.03, YELLOW); j.add(m.mesh()); flags.push(j); }); }
    // stage 2: string lights and the food stand, with a corn dog on the roof, naturally
    var bulbs = [], H1 = soft(), H2 = soft();
    if (n > 1) {
      [-1, 1].forEach(function (s) { K.rb(0.2, 6.6, 0.2, 0.07, up(0xc07f42, 0x8f5528, 6.6), s * 5.75, 3.2, -9.4); S.disc(s * 5.75 + 0.2, 0.016, -9.2, 0.6, 0.3, true, 0x1f5a34, 0.5); });
      [[[-5.75, 6.4, -9.4], [0, 6.0, -8.8]], [[0, 6.0, -8.8], [5.75, 6.4, -9.4]], [[-5.75, 6.4, -9.4], [-9.8, 5.2, 1]], [[5.75, 6.4, -9.4], [9.8, 5.2, 1]]].forEach(function (q, r) { var p = [], c = q[0], d = q[1], t; function at(t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t - (r > 1 ? 1.1 : 0.85) * 4 * t * (1 - t), c[2] + (d[2] - c[2]) * t]; } for (i = 0; i <= 8; i++) p.push(at(i / 8)); K.limb(p, 0.022, 0x5a5470, 14, 4); for (i = 0; i < 8; i++) { t = at((i + 0.5) / 8); bulbs.push(t); } });
      m = kit(); bulbs.forEach(function (q, i) { K.cyl(0.05, 0.05, 0.09, 6, 0x4a3d63, q[0], q[1] - 0.04, q[2]); a = glow ? [0xfff3a8, 0xffd0e4, 0xc9fff6][i % 3] : PAINT[i % 6]; (glow ? m : K).dot(0.11, glow ? a : lit(a, 0.22), q[0], q[1] - 0.18, q[2], 1, 1.25, 1); if (glow) (i % 2 ? H1 : H2).disc(q[0], q[1] - 0.18, q[2] + 0.02, 0.42, 0.42, false, 0xffe57a, 0.75); }); if (glow) scene.add(m.mesh(F.glow));
      x = 4.15; z = -10.6; K.rb(2.9, 1.3, 1.5, 0.08, up(0x2fd0c5, 0x159189, 1.3), x, 0.65, z); K.rb(3.15, 0.18, 1.7, 0.07, CREAM, x, 1.36, z); [-1.25, 1.25].forEach(function (q) { K.rb(0.16, 2.1, 0.16, 0.05, WOOD2, x + q, 2.2, z + 0.6); }); K.box(2.6, 1.5, 0.1, glow ? 0xffdf8f : up(0x6d5a8c, 0x584877, 1.5), x, 2.1, z - 0.5); K.box(3.1, 0.12, 1.5, RED, x, 3.36, z);
      for (i = 0; i < 6; i++) { k = i % 2 ? CREAM : RED; K.box(0.53, 0.07, 0.75, lit(k, 0.3), x - 1.33 + i * 0.53, 3.14, z + 0.98, 0.5); K.cyl(0.265, 0.265, 0.07, 14, lit(k, 0.3), x - 1.33 + i * 0.53, 2.96, z + 1.31, PI / 2 + 0.2); }
      K.ball(0.26, YELLOW, x - 0.65, 0.72, z + 0.72, 1, 1, 0.25, 14); K.plate([[-0.4, 0.2], [0.4, 0.2], [0.28, -0.3], [-0.28, -0.3]], 0.08, CREAM, x + 0.45, 0.74, z + 0.78); K.cyl(0.12, 0.13, 0.36, 10, RED, x - 0.85, 1.62, z + 0.45); K.cone(0.05, 0.12, 8, RED, x - 0.85, 1.86, z + 0.45); K.cyl(0.12, 0.13, 0.32, 10, YELLOW, x - 0.5, 1.6, z + 0.45); K.cone(0.05, 0.12, 8, YELLOW, x - 0.5, 1.82, z + 0.45);
      S.disc(x + 0.2, 0.016, z + 0.7, 2.2, 1.3, true, 0x1f5a34, 0.5); if (glow) S.disc(x, 0.02, z + 1.7, 1.8, 0.9, true, 0xffe08a, 0.5);
      dog = F.joint(scene, x, 3.42, z + 0.3); m = kit(); m.cyl(0.05, 0.05, 0.6, 6, 0xf0d2a0, 0, 0.25, 0); m.add(new T.CapsuleGeometry(0.3, 0.85, 6, 14), up(0xeba24e, 0xc47a2c, 1.4), 0, 1.2, 0); m.limb([[-0.08, 1.8, 0.25], [0.12, 1.6, 0.29], [-0.12, 1.4, 0.3], [0.12, 1.2, 0.3], [-0.12, 1.0, 0.3], [0.1, 0.8, 0.29]], 0.055, YELLOW, 20, 6); dog.add(m.mesh());
    }
    // stage 3: the show and the Ferris wheel
    if (n > 2) {
      z = -10; K.rb(5.4, 0.95, 2.6, 0.08, up(0xd99a5b, 0xa66a33, 0.95), 0, 0.47, z); K.rb(5.6, 0.14, 2.8, 0.06, 0xe5ad70, 0, 0.96, z); for (i = 0; i < 6; i++) K.box(0.05, 0.8, 0.03, 0xa66a33, -2.2 + i * 0.88, 0.45, z + 1.31); K.box(4.6, 3.3, 0.14, up(glow ? 0xb0468c : 0x8a60c6, glow ? 0x8f2d72 : 0x6e46a8, 3.3), 0, 2.5, z - 1.1); [-2.4, 2.4].forEach(function (q) { K.rb(0.22, 4.4, 0.22, 0.07, up(0xc07f42, 0x8f5528, 4.4), q, 2.9, z + 1.0); K.rb(0.22, 4.4, 0.22, 0.07, 0x9c6236, q, 2.9, z - 1.05); });
      [-1.72, 1.72].forEach(function (q) { K.rb(0.72, 1.15, 0.6, 0.06, up(0x575070, 0x3b3550, 1.15), q, 1.6, z + 0.6); K.cyl(0.23, 0.23, 0.05, 16, 0x9a9fb5, q, 1.4, z + 0.92, PI / 2); K.cyl(0.1, 0.13, 0.06, 12, 0x6b6f86, q, 1.4, z + 0.94, PI / 2); K.cyl(0.12, 0.12, 0.05, 12, 0x9a9fb5, q, 1.9, z + 0.92, PI / 2); });
      if (!glow) { K.rod([0, 1, z + 0.6], [0, 2.1, z + 0.6], 0.03, 0x5a5470); K.ball(0.12, STEEL, 0, 2.15, z + 0.6); } S.disc(0.2, 0.016, z + 1.3, 3.6, 1.1, true, 0x1f5a34, 0.5); boardAt(z + 1.2, 0.86, 4.35);
      // the wheel stands far behind the tents, and it really turns
      [-1, 1].forEach(function (s) { [0.9, -0.9].forEach(function (q) { K.rod([WX, WY, WZ + q], [WX + s * 3.2, 0, WZ + q * 1.6], 0.24, 0xf6eefa, 6); }); }); K.rb(8.4, 0.5, 3.4, 0.1, glow ? 0xb8508a : TEAL, WX, 0.25, WZ); S.disc(WX, 0.02, WZ + 0.5, 6.5, 2.6, true, 0x1f5a34, 0.4);
      spin = F.joint(scene, WX, WY, WZ); m = kit(); a = glow ? YELLOW : 0xff6b52; [0.62, -0.62].forEach(function (q) { m.add(new T.TorusGeometry(WR, 0.13, 6, 44), a, 0, 0, q); m.add(new T.TorusGeometry(WR * 0.55, 0.07, 5, 30), glow ? PINK : 0x8f86b0, 0, 0, q); for (i = 0; i < 8; i++) { k = i * PI / 4; m.box(WR, 0.1, 0.08, glow ? 0xfff0c0 : CREAM, cos(k) * WR / 2, sin(k) * WR / 2, q, 0, 0, k); } }); for (i = 0; i < 8; i++) { k = i * PI / 4; m.cyl(0.07, 0.07, 1.4, 6, INK, cos(k) * WR, sin(k) * WR, 0, PI / 2); } m.cyl(0.62, 0.62, 1.5, 16, YELLOW, 0, 0, 0, PI / 2); m.cyl(0.34, 0.34, 1.6, 5, RED, 0, 0, 0, PI / 2); spin.add(m.mesh());
      if (glow) { m = kit(); for (i = 0; i < 32; i++) { k = i * PI / 16; m.dot(0.17, i % 4 ? 0xfff7c2 : 0xffffff, cos(k) * WR, sin(k) * WR, 0.8); } for (i = 0; i < 24; i++) { k = (i % 8) * PI / 4; j = [1.5, 2.8, 4.1][i / 8 | 0]; m.dot(0.14, [0xffd0e4, 0xc9fff6, 0xfff3a8][i / 8 | 0], cos(k) * j, sin(k) * j, 0.8); } spin.add(m.mesh(F.glow)); j = soft(); j.disc(WX, WY, WZ - 1.5, WR * 1.6, WR * 1.6, false, 0xffe08a, 0.6); j.mesh(scene, 1); }
      for (i = 0; i < 8; i++) { m = kit(); a = PAINT[i % 6]; k = PAINT[(i + 2) % 6]; m.cyl(0.03, 0.03, 0.9, 4, INK, 0, -0.45, 0); m.add(new T.SphereGeometry(0.72, 12, 6, 0, PI * 2, 0, PI / 2), lit(k, 0.7), 0, -0.85, 0, 0, 0, 0, 1, 0.62, 1); m.cyl(0.62, 0.4, 0.62, 12, up(F.mix(a, 0xffffff, 0.15), F.shade(a, 0.75), 0.62), 0, -1.62, 0); m.add(new T.TorusGeometry(0.62, 0.06, 5, 16), CREAM, 0, -1.32, 0, PI / 2); [-0.5, 0.5].forEach(function (q) { m.cyl(0.035, 0.035, 0.6, 4, CREAM, q, -1.1, 0); }); if (glow || i % 3 === 0) m.dot(0.24, [0xc18753, 0xf7c99f, 0x7c4c33][i % 3], 0, -1.08, 0.1); j = m.mesh(); scene.add(j); cars.push(j); }
    }
    // stage 4: it's here. Everybody came
    if (n > 3) {
      if (glow) {
        [[-5.2, -7.4, 1.35, BLUE, 5], [-6.4, -8.3, 1.5, ORANGE, 3], [-4.1, -8.6, 1.15, YELLOW, 6], [5.6, -7.6, 1.4, PINK, 2], [6.8, -8.2, 1.55, TEAL, 4], [4.4, -8.4, 1.1, PURPLE, 6], [-7.7, -7.4, 1.2, GREEN, 4], [8.0, -7.2, 1.3, RED, 5]].forEach(function (q, i) { crowd[i % 2] = crowd[i % 2] || kit(); folk(crowd[i % 2], q[0], q[1], q[2], q[3], [0, 0xffdfc8, 0xf7c99f, 0xe0aa74, 0xc18753, 0x9d6440, 0x7c4c33][q[4]], [0x3a2f4a, 0x8a5230, 0xd9502a, 0xf5c945][i % 4], [0x3a4a86, 0x5a4a7a][i % 2]); S.disc(q[0], 0.018, q[1], 0.5, 0.25, true, 0x1f5a34, 0.5); });
        crowd = crowd.map(function (k) { var m = k.mesh(); scene.add(m); return m; });
        // the one with the tuba
        tuba = F.joint(scene, 0, 1.03, -9.6); m = kit(); folk(m, 0, 0, 1.45, RED, 0x9d6440, 0x3a2f4a, 0x3a4a86); m.ball(0.2, 0x9d6440, 0, 1.14, 0.09, 1.08, 1, 0.95, 12); [-0.08, 0.08].forEach(function (q) { m.ball(0.025, INK, q, 1.2, 0.275, 1, 1.4, 0.6, 6); m.ball(0.06, 0xc27a63, q * 1.6, 1.09, 0.22, 1, 1, 0.8, 8); }); m.cyl(0.22, 0.23, 0.12, 14, BLUE, 0, 1.36, 0); m.cyl(0.24, 0.24, 0.03, 14, YELLOW, 0, 1.31, 0.02); m.add(new T.TorusGeometry(0.27, 0.075, 8, 20), 0xffc531, 0.1, 0.56, 0.3, 0, 0, 0, 1, 1.1, 1); m.limb([[0.32, 0.6, 0.3], [0.42, 0.95, 0.26], [0.44, 1.3, 0.22], [0.46, 1.5, 0.24]], [0.075, 0.13], 0xffc531, 8, 8); m.cyl(0.36, 0.13, 0.32, 18, up(0xffe58a, 0xf0ac1c, 0.32), 0.47, 1.66, 0.26, 0.35); m.cyl(0.3, 0.3, 0.02, 18, 0xc9871a, 0.47, 1.8, 0.32, 0.35); m.limb([[0.12, 0.84, 0.36], [0.05, 0.98, 0.36], [0.01, 1.07, 0.3]], 0.03, 0xffc531, 4, 6); tuba.add(m.mesh()); tuba.scale.setScalar(1.3);
      }
      floats.push(balloonAt(scene, -4.5, 0.4, -6.6, 3.0, PINK, 1.15), balloonAt(scene, -4.6, 0.4, -6.6, 2.4, YELLOW, 1.15), balloonAt(scene, 5.1, 0.4, -6.8, 2.7, TEAL, 1.15));
      if (glow) {
        // paper, everywhere, for days
        j = soft(); for (i = 0; i < 64; i++) { x = (seed() - 0.5) * 15; y = seed() * 7; z = -3.5 - seed() * 5.5; a = PAINT[i % 6]; k = seed() * PI; [0, 7].forEach(function (u) { j.quad([[x, y + u, z], [x + cos(k) * 0.1, y + u + sin(k) * 0.1, z], [x + cos(k) * 0.1 - sin(k) * 0.06, y + u + sin(k) * 0.1 + cos(k) * 0.06, z], [x - sin(k) * 0.06, y + u + cos(k) * 0.06, z]], a, [1, 1, 1, 1]); }); } paper = j.mesh(scene, 4);
        // a hot-air balloon, late as usual
        air = F.joint(scene, -14.5, 17.5, -58); m = kit(); (function () { var pts = [[0.9, -3.4], [2.3, -1.6], [3.3, 0.4], [3.2, 2], [2.1, 3.4], [0.02, 4]].map(function (q) { return new T.Vector2(q[0], q[1]); }), i; for (i = 0; i < 12; i++) m.add(new T.LatheGeometry(pts, 2, i * PI / 6, PI / 6), function (x, y) { return F.mix(F.shade([RED, CREAM, YELLOW][i % 3], 0.85), [RED, CREAM, YELLOW][i % 3], y / 6 + 0.6); }); })(); m.box(1.3, 1, 1.3, 0xb9763d, 0, -5.4, 0); [-0.6, 0.6].forEach(function (q) { m.cyl(0.05, 0.05, 1.6, 4, 0x7a4a26, q, -4.2, 0.4); }); m.ball(0.4, 0xffe27a, 0, -3.9, 0, 1, 1.4, 1, 8); air.add(m.mesh());
        // fireworks, far behind the town
        [[-9, 28, 0xff8ec4, 0xfff0a0, 6.6], [18, 29, 0x9ff8e8, 0xffffff, 6], [33, 22, 0xffe27a, 0xffffff, 6], [-30, 27, 0xb8e8ff, 0xffd0e8, 6]].forEach(function (q, i) { var K = kit(), b, d, r, th; for (b = 0; b < 46; b++) { th = b * 2.39996; r = b < 14 ? 0.42 : 1; d = b < 14 ? 1 - 2 * (b + 0.5) / 14 : 1 - 2 * (b - 13.5) / 32; k = Math.sqrt(1 - d * d); K.add(new T.SphereGeometry(b % 3 ? 0.062 : 0.085, 4, 2), b < 14 ? q[3] : q[2], cos(th) * k * r, d * r, sin(th) * k * r); if (b > 13) K.add(new T.ConeGeometry(0.034, 0.42, 3), q[2], cos(th) * k * 0.78, d * 0.78, 0, 0, 0, Math.atan2(d, cos(th) * k) - PI / 2, 1, Math.max(0.3, Math.hypot(d, cos(th) * k)), 1); } j = K.mesh(new T.MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false})); j.position.set(q[0], q[1], -92); j.R = q[4]; j.at = q[1]; scene.add(j); bursts.push(j); });
        j = soft(); [-1, 1].forEach(function (s) { j.quad([[s * 1.1 - 0.12, 3.6, -9.5], [s * 1.1 + 0.12, 3.6, -9.5], [s * 0.2 + 1.1, 1.05, -9.5], [s * 0.2 - 1.1, 1.05, -9.5]], 0xfff1a8, [0.55, 0.55, 0.12, 0.12]); }); beams = j.mesh(scene, 2); halo1 = H1.mesh(scene, 3); halo2 = H2.mesh(scene, 3);
      }
    }
    // the chair. It was here first
    x = n > 1 ? 2.5 : 2.8; z = n > 1 ? -6.4 : -7; if (n > 2) x = 2.35;
    [-0.28, 0.28].forEach(function (q) { K.rod([x + q, 0, z + 0.3], [x + q, 0.62, z - 0.26], 0.03, 0xaeb3c4); K.rod([x + q, 0, z - 0.3], [x + q, 0.62, z + 0.24], 0.03, 0xaeb3c4); K.rod([x + q, 0.62, z - 0.26], [x + q, 1.25, z - 0.36], 0.03, 0xaeb3c4); }); K.rb(0.62, 0.08, 0.56, 0.03, BLUE, x, 0.64, z); K.rb(0.62, 0.36, 0.07, 0.03, BLUE, x, 1.1, z - 0.33, -0.15); S.disc(x + 0.1, 0.017, z + 0.05, 0.62, 0.42, true, 0x1f5a34, 0.55); chairB = balloonAt(scene, x + 0.28, 1.2, z - 0.35, n ? 1.35 : 1.6, RED, 1.05);
    if (wet) { K.rod([x, 0.7, z], [x, 2.0, z + 0.1], 0.025, WOOD2); K.add(new T.SphereGeometry(0.75, 12, 5, 0, PI * 2, 0, PI / 2), function (a, b, c) { return Math.floor((Math.atan2(a, c) + PI) * 12 / PI / 2) % 2 ? CREAM : YELLOW; }, x, 1.85, z + 0.1, 0, 0, 0, 1, 0.6, 1); }
    // close to us at the edges: what each stage leaves lying around
    if (n === 1 || n === 2) { K.rb(0.8, 0.6, 0.6, 0.05, up(0xe0a868, 0xb87a3e, 0.6), -3.1, 0.3, 2.3, 0, 0.3); K.rb(0.6, 0.45, 0.5, 0.05, up(0xe8b678, 0xc08648, 0.45), -3.15, 0.82, 2.3, 0, -0.2); S.disc(-3.05, 0.02, 2.4, 0.8, 0.5, true, 0x1f5a34, 0.5); }
    if (n > 2) [[-3.2, TEAL, YELLOW], [3.25, ORANGE, PINK]].forEach(function (q) { K.cyl(0.62, 0.62, 0.07, 20, lit(q[1], 0.07), q[0], 0.86, 1.7); K.cyl(0.05, 0.05, 0.85, 8, CREAM, q[0], 0.43, 1.7); K.cyl(0.3, 0.34, 0.06, 14, CREAM, q[0], 0.03, 1.7); K.cyl(0.13, 0.09, 0.26, 12, function (X, Y, Z) { return Math.floor((Math.atan2(X, Z) + PI) * 6 / PI) % 2 ? RED : CREAM; }, q[0] - (q[0] > 0 ? 0.22 : -0.22), 1.03, 1.85); for (i = 0; i < 9; i++) K.dot(0.055, i % 3 ? 0xfff6d8 : 0xffe9a0, q[0] - (q[0] > 0 ? 0.22 : -0.22) + cos(i * 2.4) * 0.08, 1.18 + (i % 3) * 0.035, 1.85 + sin(i * 2.4) * 0.08); K.cyl(0.07, 0.055, 0.24, 10, q[2], q[0] + (q[0] > 0 ? 0.12 : -0.12), 1.02, 1.6); S.disc(q[0], 0.02, 1.8, 0.85, 0.5, true, 0x1f5a34, 0.5); });
    [1, -1].forEach(function (s) { var j = F.joint(scene, s * 2.45, 0, 4.1), K = kit(), q; for (q = 0; q < 9; q++) tuft(K, s * (q * 0.16 - 0.15), sin(q * 5) * 0.4, 1.5 + (q % 3) * 0.3, G2); [[0, 0.42, PINK], [0.24, 0.55, YELLOW], [0.5, 0.4, 0xffffff], [0.7, 0.58, 0xff9ac6]].forEach(function (f, i) { flower(K, s * f[0], 0.1 + i * 0.06, f[1], f[2], 1.1); }); j.add(K.mesh()); if (s > 0) near1 = j; else near2 = j; });
    // clouds
    function cloudMesh(list, a, b) { var K = kit(), m; list.forEach(function (q) { [[0, 0, 1.2], [-1.35, -0.3, 0.85], [1.4, -0.25, 0.95], [0.6, 0.45, 0.85]].forEach(function (c) { K.ball(c[2] * q[2], function (X, Y, Z, N) { return F.mix(b, a, N * 0.8 + 0.75); }, q[0] + c[0] * q[2], q[1] + c[1] * q[2], q[3], 1, 0.86, 0.7, 10); }); }); m = K.mesh(F.glow); scene.add(m); return m; }
    if (wet) { clouds = cloudMesh([[-30, 38, 9, -110], [6, 42, 10, -114], [38, 38, 9, -110]], 0xc6cfe4, 0x8e9cc4); clouds2 = cloudMesh([[-14, 26, 5.4, -90], [20, 27, 6, -92], [48, 24, 5, -90]], 0xd5dcec, 0xa0adcf); }
    else if (glow) { clouds = cloudMesh([[-52, 26, 3.6, -118], [44, 31, 3.4, -118]], 0xffd9e8, 0xe79ac8); clouds2 = cloudMesh([[24, 14, 2.4, -112], [-22, 15, 2, -112]], 0xffe6d8, 0xf3a9b8); }
    else { clouds = cloudMesh([[9, 33, 4.2, -112], [-47, 26, 4.4, -112]], 0xffffff, 0xcfe2f4); clouds2 = cloudMesh([[40, 25, 4.4, -100], [-24, 16, 2.4, -104]], 0xffffff, 0xd4e6f5); }
    // a butterfly in the daytime
    if (!glow && !wet) { bfly = new T.Group(); scene.add(bfly); [1, -1].forEach(function (s) { var j = F.joint(bfly, 0, 0, 0), K = kit(); K.ball(0.1, n % 2 ? PINK : ORANGE, s * 0.1, 0.05, 0, 1, 1, 0.1, 8); K.ball(0.07, YELLOW, s * 0.08, -0.07, 0, 1, 1, 0.1, 8); j.add(K.mesh()); if (s > 0) w1 = j; else w2 = j; }); }
    if (wet) { j = soft(); for (i = 0; i < 170; i++) { x = (seed() - 0.5) * 18; y = seed() * 9; z = 4 - seed() * 14; [0, 9].forEach(function (u) { j.quad([[x, y + u, z], [x + 0.022, y + u, z], [x - 0.12, y + u - 0.55, z], [x - 0.142, y + u - 0.55, z]], 0xe6eeff, [0.15, 0.15, 0.6, 0.6]); }); } rain = j.mesh(scene, 4); [[-2.2, -3], [2.9, -2], [0.4, -5.5]].forEach(function (q) { S.disc(q[0], 0.02, q[1], 1.3, 0.55, true, 0xb4c6e6, 0.65, 0.85); }); }
    K.put(scene); scene.add(L.mesh()); S.mesh(scene, 1);
    return {lit: true, at: [0, 2.2, 10], look: [0, 2.12, 0], fov: 40, sway: 0.075, update: function (t) {
      var i, k, a, s; if (clouds) { clouds.position.x = sin(t * 0.03) * 5; clouds2.position.x = sin(t * 0.045 + 0.5) * 4 - 1.9; }
      for (i = 0; i < flags.length; i++) flags[i].rotation.y = sin(t * 2.4 + i * 1.4) * 0.5; near1.rotation.z = sin(t * 0.9) * 0.05; near2.rotation.z = sin(t * 0.8 + 1) * 0.05; chairB.rotation.z = -0.1 + sin(t * 0.8) * 0.09; for (i = 0; i < floats.length; i++) floats[i].rotation.z = [0.05, -0.08, -0.05][i] + sin(t * 0.7 + i * 1.9) * 0.07;
      if (dog) { dog.rotation.y = sin(t * 0.7) * 0.5; dog.rotation.z = -0.4 + sin(t * 1.4) * 0.04; }
      if (spin) { spin.rotation.z = 0.2 + t * 0.16; for (i = 0; i < 8; i++) { a = i * PI / 4 + spin.rotation.z; cars[i].position.set(WX + cos(a) * WR, WY + sin(a) * WR, WZ); cars[i].rotation.z = sin(t * 1.3 + i) * 0.06; } }
      if (bfly) { bfly.position.set(-2.6 + sin(t * 0.4) * 0.7, 2.9 + sin(t * 1.1) * 0.35, -4.5 + cos(t * 0.4)); w1.rotation.y = -0.4 + sin(t * 11) * 0.8; w2.rotation.y = 0.4 - sin(t * 11) * 0.8; }
      for (i = 0; i < crowd.length; i++) crowd[i].position.y = Math.abs(sin(t * 3 + i * PI / 2)) * 0.16; if (tuba) { tuba.rotation.z = sin(t * 3) * 0.09; tuba.position.y = 1.03 + Math.abs(sin(t * 3)) * 0.07; }
      if (halo1) { halo1.material.opacity = 0.72 + 0.28 * sin(t * 1.6); halo2.material.opacity = 0.72 - 0.28 * sin(t * 1.6); beams.material.opacity = 0.85 + 0.15 * sin(t * 1.2); }
      for (i = 0; i < bursts.length; i++) { k = (t * 0.24 + [0.2, 0.34, 0.84, 0.6][i]) % 1; s = k < 0.75 ? 1 - Math.pow(1 - k / 0.75, 3) : 1; bursts[i].visible = k < 0.75; bursts[i].scale.setScalar(Math.max(0.01, s * bursts[i].R)); bursts[i].position.y = bursts[i].at - k * k * 3; bursts[i].material.opacity = k < 0.4 ? 1 : Math.max(0, 1 - (k - 0.4) / 0.35); }
      if (air) { air.position.y = 17.5 + sin(t * 0.35) * 0.7; air.position.x = -14.5 + sin(t * 0.08) * 3; } if (paper) { paper.position.y = 0.3 - ((t * 0.45) % 7); paper.position.x = sin(t * 0.6) * 0.25; } if (rain) rain.position.y = -((t * 7) % 9);
    }};
  }; }
  for (var n = 0; n < 5; n++) { P3.places['festival' + n] = festival(n, false); P3.places['festival' + n + 'w'] = festival(n, true); } // w: the storm on Community Day
})();

;/* Future Leaders in 3D: the small objects (P3.things) and the soft shapes they are made of (P3.soft, also used by wear.js).
   Shapes are written in the drawing's own numbers (x to the right, y DOWN, 48 x 48), so a model lines up with its drawing in art.js, art-home.js and art-games.js.
   Everything goes into one mesh, so a thing is one drawing step. */
(function () {
  var T = window.THREE, F = window.F, P3 = window.P3; if (!P3) return;
  var A = window.LRPG_ART, INK = 0x2a2138, WHITE = 0xffffff, STEEL = 0xc9cdd8, SUN = 0xffd23e, WOOD = 0xb0723a, PI = Math.PI;

  var MAT = new T.MeshLambertMaterial({vertexColors: true, color: new T.Color(1.24, 1.24, 1.24)}); MAT.keep = true; // toys are lit a little brighter than people, so they stand out when small

  // ---- "M4 5L6 7Q..." → [{pts: [[x, y]...], curved, closed}] ----
  function trace(d, seg) {
    var t = d.match(/[a-zA-Z]|-?\d*\.?\d+/g), i = 0, out = [], now, c = '', x = 0, y = 0, qx = 0, qy = 0, X, Y, a, b, e, f, rel, u, k, was; seg = seg || 6;
    function n() { return parseFloat(t[i++]); }
    function to(px, py) { now.pts.push([px, py]); }
    while (i < t.length) {
      was = c.toUpperCase(); if (/[a-zA-Z]/.test(t[i])) c = t[i++]; rel = c === c.toLowerCase(); X = rel ? x : 0; Y = rel ? y : 0;
      switch (c.toUpperCase()) {
        case 'M': x = X + n(); y = Y + n(); now = {pts: [[x, y]], curved: false, closed: false}; out.push(now); c = rel ? 'l' : 'L'; break;
        case 'L': x = X + n(); y = Y + n(); to(x, y); break;
        case 'H': x = X + n(); to(x, y); break;
        case 'V': y = Y + n(); to(x, y); break;
        case 'Q': case 'T':
          if (c.toUpperCase() === 'Q') { a = X + n(); b = Y + n(); } else { a = was === 'Q' || was === 'T' ? 2 * x - qx : x; b = was === 'Q' || was === 'T' ? 2 * y - qy : y; }
          e = X + n(); f = Y + n(); for (k = 1; k <= seg; k++) { u = k / seg; to((1 - u) * (1 - u) * x + 2 * u * (1 - u) * a + u * u * e, (1 - u) * (1 - u) * y + 2 * u * (1 - u) * b + u * u * f); }
          qx = a; qy = b; x = e; y = f; now.curved = true; break;
        case 'C':
          a = X + n(); b = Y + n(); qx = X + n(); qy = Y + n(); e = X + n(); f = Y + n();
          for (k = 1; k <= seg + 2; k++) { u = k / (seg + 2); to(Math.pow(1 - u, 3) * x + 3 * u * (1 - u) * (1 - u) * a + 3 * u * u * (1 - u) * qx + u * u * u * e, Math.pow(1 - u, 3) * y + 3 * u * (1 - u) * (1 - u) * b + 3 * u * u * (1 - u) * qy + u * u * u * f); }
          x = e; y = f; now.curved = true; break;
        case 'Z': now.closed = true; x = now.pts[0][0]; y = now.pts[0][1]; break;
        default: i++;
      }
    }
    return out;
  }
  function tidy(pts) { var o = [], i, q, l; for (i = 0; i < pts.length; i++) { q = pts[i]; l = o[o.length - 1]; if (!l || Math.abs(l[0] - q[0]) + Math.abs(l[1] - q[1]) > 0.02) o.push(q); } l = o[o.length - 1]; if (o.length > 2 && Math.abs(l[0] - o[0][0]) + Math.abs(l[1] - o[0][1]) < 0.02) o.pop(); return o; }
  // round the edges of a cut-out: corners softer than `cut` share their light
  function smooth(g, cut) {
    if (g.index) g = g.toNonIndexed(); var p = g.attributes.position, n = p.count, face = [], at = {}, N = new Float32Array(n * 3), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), i, j, k, l, q, s;
    for (i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); b.cross(c); q = [b.x, b.y, b.z, b.length() || 1]; for (j = 0; j < 3; j++) { k = Math.round(p.getX(i + j) * 50) + ',' + Math.round(p.getY(i + j) * 50) + ',' + Math.round(p.getZ(i + j) * 50); (at[k] = at[k] || []).push(q); face.push([q, k]); } }
    for (i = 0; i < n; i++) { q = face[i][0]; l = at[face[i][1]]; s = [0, 0, 0]; for (j = 0; j < l.length; j++) if ((l[j][0] * q[0] + l[j][1] * q[1] + l[j][2] * q[2]) / l[j][3] / q[3] > cut) { s[0] += l[j][0]; s[1] += l[j][1]; s[2] += l[j][2]; } k = Math.sqrt(s[0] * s[0] + s[1] * s[1] + s[2] * s[2]) || 1; N[i * 3] = s[0] / k; N[i * 3 + 1] = s[1] / k; N[i * 3 + 2] = s[2] / k; }
    g.setAttribute('normal', new T.BufferAttribute(N, 3)); return g;
  }
  // painted light: a little lighter above, darker and cooler underneath
  function painted(col, y0, y1, deep) { var l = [], i, lo = F.mix(F.shade(col, 0.62), 0x4a3f8a, 0.13), hi = F.mix(col, WHITE, 0.1); deep = deep === undefined ? 1 : deep; for (i = 0; i <= 12; i++) l.push(i < 7 ? F.mix(col, lo, (1 - i / 7) * 0.8 * deep) : F.mix(col, hi, (i - 7) / 5)); return function (x, y) { return l[Math.max(0, Math.min(12, Math.round((y - y0) / (y1 - y0 || 1) * 12)))]; }; }

  // ox, oy: the drawing's point that becomes 0, 0
  P3.soft = function (ox, oy) {
    var K = F.kit(), S = {}, stack = [], m4 = new T.Matrix4();
    S.add = function (g, col, deep) { var i; for (i = stack.length - 1; i >= 0; i--) g.applyMatrix4(stack[i]); g.computeBoundingBox(); K.add(g, typeof col === 'function' ? col : painted(col, g.boundingBox.min.y, g.boundingBox.max.y, deep)); return S; };
    // everything made in fn turns around the drawing's point x, y (degrees, clockwise like the drawing). o: {rx, ry, s, z} in radians, times, units
    S.spin = function (x, y, deg, fn, o) { o = o || {}; var X = x - ox, Y = oy - y, m = new T.Matrix4().makeTranslation(X, Y, o.z || 0); m.multiply(m4.makeRotationFromEuler(new T.Euler(o.rx || 0, o.ry || 0, -deg * PI / 180, 'YXZ'))); m.scale(new T.Vector3(o.s || 1, o.s || 1, o.s || 1)); m.multiply(m4.makeTranslation(-X, -Y, 0)); stack.push(m); fn(); stack.pop(); return S; };
    // a cut-out with rounded edges: d thick, middle at z. b: how round. bend: fn(x, y) → how far that spot moves toward us
    S.puff = function (path, d, col, z, b, bend, hole) {
      b = Math.min(b === undefined ? 1.4 : b, d / 2 - 0.01); trace(path).forEach(function (q) {
        var s = new T.Shape(), g, p, i; tidy(q.pts).forEach(function (v, j) { s[j ? 'lineTo' : 'moveTo'](v[0] - ox, oy - v[1]); });
        if (hole) trace(hole).forEach(function (w) { var h = new T.Path(); tidy(w.pts).forEach(function (v, j) { h[j ? 'lineTo' : 'moveTo'](v[0] - ox, oy - v[1]); }); s.holes.push(h); });
        g = new T.ExtrudeGeometry(s, {depth: d - 2 * b, bevelEnabled: b > 0.05, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: b < 1 ? 1 : b < 2 ? 2 : 3, steps: 1}); g.translate(0, 0, (z || 0) - d / 2 + b);
        if (bend) { p = g.attributes.position; for (i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + bend(p.getX(i), p.getY(i))); }
        S.add(smooth(g, 0.55), col);
      }); return S;
    };
    S.rect = function (x, y, w, h, d, col, z, rx, b) { rx = Math.min(rx || 0.01, w / 2, h / 2); var a = x + w, c = y + h; return S.puff(rx < 0.1 ? 'M' + x + ' ' + y + 'H' + a + 'V' + c + 'H' + x + 'Z' : 'M' + (x + rx) + ' ' + y + 'H' + (a - rx) + 'Q' + a + ' ' + y + ' ' + a + ' ' + (y + rx) + 'V' + (c - rx) + 'Q' + a + ' ' + c + ' ' + (a - rx) + ' ' + c + 'H' + (x + rx) + 'Q' + x + ' ' + c + ' ' + x + ' ' + (c - rx) + 'V' + (y + rx) + 'Q' + x + ' ' + y + ' ' + (x + rx) + ' ' + y + 'Z', d, col, z, b); };
    S.ball = function (x, y, r, col, z, sx, sy, sz, seg) { seg = seg || (r < 2.6 ? 8 : r < 6 ? 12 : 16); var g = new T.SphereGeometry(r, seg, Math.max(5, Math.round(seg * 0.7))); g.scale(sx || 1, sy || sx || 1, sz || sx || 1); g.translate(x - ox, oy - y, z || 0); return S.add(g, col); };
    S.dot = function (x, y, r, col, z, flat) { return S.ball(x, y, r, col, z, 1, 1, flat || 0.45, 10); };
    // a round plate facing us
    S.disc = function (x, y, r, d, col, z, b, seg) { var i, s = '', n = seg || 26, a; for (i = 0; i < n; i++) { a = i / n * 2 * PI; s += (i ? 'L' : 'M') + (x + r * Math.cos(a)).toFixed(3) + ' ' + (y + r * Math.sin(a)).toFixed(3); } return S.puff(s + 'Z', d, col, z, b); };
    S.ring = function (x, y, r, thick, col, z, o) { var g = new T.TorusGeometry(r, thick, 8, 28); o = o || {}; if (o.rx) g.rotateX(o.rx); if (o.ry) g.rotateY(o.ry); if (o.sy) g.scale(1, o.sy, 1); g.translate(x - ox, oy - y, z || 0); return S.add(g, col); };
    // a turned shape: [[radius, y]...] from top to bottom, standing at x, z
    S.pot = function (x, prof, col, z, seg, sz) { var g = new T.LatheGeometry(prof.slice().reverse().map(function (q) { return new T.Vector2(q[0], oy - q[1]); }), seg || 24); if (sz) g.scale(1, 1, sz); g.translate(x - ox, 0, z || 0); return S.add(smooth(g, 0.5), col); };
    // a cord along the drawing's line. z: one number or fn(x, y) in the drawing's numbers
    S.rope = function (path, r, col, z, sides) {
      var at = typeof z === 'function' ? z : function () { return z || 0; }; sides = sides || 7;
      trace(path, 5).forEach(function (q) {
        if (typeof z === 'function' && q.pts.length === 2) { q.pts = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return [q.pts[0][0] + (q.pts[1][0] - q.pts[0][0]) * i / 6, q.pts[0][1] + (q.pts[1][1] - q.pts[0][1]) * i / 6]; }); q.curved = true; }
        var l = q.pts.map(function (v) { return [v[0] - ox, oy - v[1], at(v[0], v[1])]; }), i, a, b, g, v, len, cur;
        if (q.closed) l.push(l[0]);
        if (l.length === 2 && Math.abs(l[0][0] - l[1][0]) + Math.abs(l[0][1] - l[1][1]) < 0.7) { S.ball(q.pts[0][0], q.pts[0][1], r, col, l[0][2], 1, 1, 1, 8); return; }
        if (q.curved) { cur = new T.CatmullRomCurve3(l.map(function (w) { return new T.Vector3(w[0], w[1], w[2]); })); S.add(new T.TubeGeometry(cur, Math.max(6, Math.min(26, l.length)), r, sides, false), col); }
        else for (i = 1; i < l.length; i++) { a = new T.Vector3().fromArray(l[i - 1]); b = new T.Vector3().fromArray(l[i]); v = b.clone().sub(a); len = v.length(); g = new T.CylinderGeometry(r, r, len, sides); g.applyMatrix4(new T.Matrix4().compose(a.add(b).multiplyScalar(0.5), new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()), new T.Vector3(1, 1, 1))); S.add(g, col); if (i > 1) S.add(new T.SphereGeometry(r, sides, 4).translate(l[i - 1][0], l[i - 1][1], l[i - 1][2]), col); }
        if (!q.closed) [l[0], l[l.length - 1]].forEach(function (w) { S.add(new T.SphereGeometry(r, sides, 4).translate(w[0], w[1], w[2]), col); });
      }); return S;
    };
    S.box = function (x, y, w, h, d, col, z) { return S.add(new T.BoxGeometry(w, h, d).translate(x + w / 2 - ox, oy - y - h / 2, z || 0), col); };
    S.mesh = function (ry, rx, mat) { var g = K.geo(), m = new T.Matrix4(); if (ry || rx) { m.makeTranslation(0, oy / 2, 0).multiply(m4.makeRotationFromEuler(new T.Euler(rx || 0, ry || 0, 0))); g.applyMatrix4(m.multiply(m4.makeTranslation(0, -oy / 2, 0))); } return new T.Mesh(g, mat || MAT); };
    return S;
  };
  P3.soft.INK = INK;

  function star(x, y, r, k) { var i, a, s = ''; for (i = 0; i < 10; i++) { a = i * PI / 5 - PI / 2; s += (i ? 'L' : 'M') + (x + Math.cos(a) * (i % 2 ? r * (k || 0.5) : r)).toFixed(2) + ' ' + (y + Math.sin(a) * (i % 2 ? r * (k || 0.5) : r)).toFixed(2); } return s + 'Z'; }
  function heart(x, y, s) { function q(a, b) { return (x + a * s) + ' ' + (y + b * s); } return 'M' + q(0, 8) + 'C' + q(-14, -2) + ' ' + q(-8, -11) + ' ' + q(0, -5) + 'C' + q(8, -11) + ' ' + q(14, -2) + ' ' + q(0, 8) + 'Z'; }
  P3.soft.star = star; P3.soft.heart = heart;
  // thing(name, turn, tip, fn(S, skin)): turn shows the right side, tip shows the top
  function make(name, ry, rx, fn) { P3.things[name] = function (skin) { var S = P3.soft(24, 48), g = new T.Group(); fn(S, skin); g.add(inside(S.mesh(ry, rx))); return g; }; }
  // the picture looks down 14 degrees, so what stands in front slides lower: move or shrink a thing that would touch the edge
  function inside(m) {
    var p = m.geometry.attributes.position, i, y, x, lo = 99, hi = -99, w = 0, k; for (i = 0; i < p.count; i++) { y = 24 + (p.getY(i) - 24) * 0.97 - p.getZ(i) * 0.242; x = Math.abs(p.getX(i)); if (y < lo) lo = y; if (y > hi) hi = y; if (x > w) w = x; }
    k = Math.min(1, 47 / (hi - lo), 23.6 / w); lo = 24 + (lo - 24) * k; hi = 24 + (hi - 24) * k; m.scale.setScalar(k); m.position.y = 24 * (1 - k) + (lo < 0.5 ? 0.5 - lo : hi > 47.5 ? 47.5 - hi : 0); return m;
  }
  function eyes(S, x1, x2, y, r, z) { [x1, x2].forEach(function (x) { S.dot(x, y, r, INK, z, 0.6); if (r > 1.2) S.dot(x - r * 0.3, y - r * 0.35, r * 0.34, WHITE, z + r * 0.5); }); }
  function googly(S, x, y, r, z, px, py) { S.ball(x, y, r, WHITE, z, 1, 1, 0.7, 12); S.dot(x + (px || 0), y + (py || 0), r * 0.42, INK, z + r * 0.62, 0.4); }
  function steam(S, xs, y) { xs.forEach(function (x) { S.rope('M' + x + ' ' + y + 'q-3-4 0-7', 0.9, 0xd9e6f2, 0, 6); }); }
  function wheel(S, x, y, r, z, w) { S.add(smooth(new T.CylinderGeometry(r, r, w || 5, 18).rotateX(PI / 2), 0.5).translate(x - 24, 48 - y, z), 0x3b3550); S.add(new T.TorusGeometry(r - 1.1, 1.1, 6, 18).translate(x - 24, 48 - y, z + (z > 0 ? 1 : -1) * ((w || 5) / 2 - 0.2)), 0x4a4362); S.add(new T.CylinderGeometry(r * 0.48, r * 0.48, 1, 12).rotateX(PI / 2).translate(x - 24, 48 - y, z + (z > 0 ? 1 : -1) * (w || 5) / 2), STEEL); }
  function burst(S, x, y, pts, col, r, z) { S.rope(pts, r || 0.9, col || INK, z || 0, 6); }

  // ---------- from art.js ----------
  make('hand', -0.18, 0, function (S, k) {
    var s = A.kit.SKIN[k] || A.kit.SKIN[3], c = parseInt(s[0].slice(1), 16), d = parseInt(s[1].slice(1), 16);
    S.puff('M13 45Q11 36 11 30Q12 22 20 21.500H34Q40 22 40 30Q40 39 36 45Z', 11, c, 0, 4.5);
    S.rope('M18 27V8.5', 3.3, c, 0, 10); S.rope('M24.6 27V5.3', 3.4, c, 0.4, 10); S.rope('M31 27V8', 3.3, c, 0, 10); S.rope('M37 29V14.5', 3, c, -0.4, 10); S.rope('M16.5 38Q11 31 9 24.8', 3.2, c, 2, 10);
    S.rope('M17 32Q24 29.5 34 32M20 38Q24 35 26 31', 0.6, d, 5.6, 6);
  });
  make('pen', -0.1, 0, function (S) {
    S.spin(24, 24, 40, function () {
      S.pot(24, [[0, 1], [3.4, 1.3], [4.6, 3], [5, 6], [5, 33], [0, 33]], 0x3380e6, 0, 16); S.pot(24, [[5.3, 10], [5.5, 10.5], [5.5, 12.8], [5.3, 13.3]], SUN, 0, 16); S.pot(24, [[5, 32.9], [4.8, 34], [1.7, 42], [0, 42]], 0xffe0a8, 0, 14); S.pot(24, [[1.9, 41.5], [0, 46.3]], 0x1d58ad, 0, 12);
      S.rope('M28.5 4H31.500V18', 1.1, STEEL, 2.5, 7);
    });
  });
  make('star', -0.22, 0, function (S) { S.puff('M24 2.500L31 16.500Q38 17.5 46 18.500L35 29L37.7 45L24 37L10.3 45L13 29L2 18.500Q10 17.5 17 16.500Z', 9, SUN, 0, 2.4); S.rope('M17 20l-4.5 1M17 20l2.4-5', 1, 0xfff6c4, 4.6); });
  make('leaf', -0.25, 0, function (S) { var bow = function (x, y) { return -Math.abs(x * 0.7 + (y - 24) * -0.7) * 0.22 + 1; }; S.puff('M9 40Q2 14 40 6Q46 40 14 40.500Z', 4, 0xff8c21, 0, 1.6, bow); S.rope('M4 46Q18 28 34 13', 1.1, 0xb8560a, 3.4); S.rope('M19.5 28l-2.5-11M19 28.500l12 1M26 21l-1-7M26 21l8 1', 0.75, 0xd06408, 3); });
  make('ball', 0, 0, function (S) { [[0, 1.02, 0xff5a6c], [1.02, 1.24, WHITE], [1.24, 1.9, 0xff4d62], [1.9, 2.12, WHITE], [2.12, PI, 0xe8415a]].forEach(function (q) { S.add(new T.SphereGeometry(20, 32, 7, 0, 2 * PI, q[0], q[1] - q[0]).rotateX(0.32).rotateZ(-0.3).translate(0, 24, 0), q[2], 0.3); }); });
  make('plane', 0, 0, function (S) {
    function tri(l, c) { var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l.map(function (v, i) { return i % 3 === 0 ? v - 24 : i % 3 === 1 ? 48 - v : v; }), 3)); g.computeVertexNormals(); S.add(g, c, 0.4); }
    function both(a, b, c, col) { tri(a.concat(b, c), col); tri(a.concat(c, b), F.shade(col, 0.86)); }
    var nose = [46, 4, 0], l = [2, 23, 4], cl = [20, 29, 3], cr = [25, 32, 3], r = [34, 45, 4], keel = [21, 41, -3];
    both(nose, l, cl, 0xffffff); both(nose, cr, r, 0xb4d8f2); both(nose, cl, keel, 0x5fb0e0); both(nose, keel, cr, 0xb8def5);
  });
  make('stick', 0, 0, function (S) { S.rope('M7 42Q18 32 24 24T40 6', 3.2, WOOD, 0, 9); S.rope('M21 27L11 16', 2.2, WOOD, 1, 8); S.rope('M29 18L41 23', 2, WOOD, 1.5, 8); S.ball(7, 42, 2.3, 0xe8c08a, 1.5, 1, 1, 1, 10); S.ball(40, 6, 2.2, 0xe8c08a, 1.6, 1, 1, 1, 10); S.puff('M11 16Q3 15 4 7Q11 8 11 16Z', 1.6, 0x4cc454, 1.5, 0.6); S.rope('M13 37l5-5M28 21l5-6', 0.5, 0x7b4a24, 3, 5); });
  make('swan', -0.12, 0, function (S) {
    S.ball(26, 34, 15, WHITE, 0, 1.22, 0.68, 0.8, 20); S.puff('M32 34Q42 33 46 20Q48 38 34 42Z', 6, WHITE, 0, 2.4); S.rope('M12 34Q5 27 11.5 21Q17 16 13 11', 3.5, WHITE, 2, 10); S.ball(11.5, 10, 5, WHITE, 2, 1.1, 1, 1, 14);
    S.puff('M8.5 8L0.5 13L9 14Z', 4, 0xff8c21, 2.5, 1.2); S.dot(11, 9, 1.3, INK, 6.7); S.puff('M17 30Q26 25 40 29Q36 41 24 40Q17 38 17 30Z', 5, 0xe9f1fb, 10, 2.2); S.rope('M24 36Q31 38 35 32M22 32Q27 34 31 30', 0.6, 0xb9c9de, 12.6, 5);
  });
  make('cookie', -0.3, 0.1, function (S) { S.disc(24, 24, 20, 9, 0xd99a4e, 0, 3.8, 30); [[17, 16, 3.6], [31, 14, 3], [33, 28, 3.6], [19, 33, 3.2], [25, 23.5, 2.7], [9.5, 25, 2.6], [27, 38, 2.4]].forEach(function (q) { S.ball(q[0], q[1], q[2], 0x5b3216, 4.2, 1, 0.92, 0.6, 10); }); S.rope('M12 19l2 3M37 20l-2 2M27 30l-2 2', 0.4, 0xb0723a, 4.5, 5); });
  make('gear', -0.3, 0, function (S) { var i, s = '', a, o = [[-0.2, 16], [-0.15, 21.5], [0.15, 21.5], [0.2, 16]]; for (i = 0; i < 8; i++) o.forEach(function (q, j) { a = i * PI / 4 + q[0]; s += (i || j ? 'L' : 'M') + (24 + q[1] * Math.cos(a)).toFixed(2) + ' ' + (24 + q[1] * Math.sin(a)).toFixed(2); }); var h = ''; for (i = 0; i < 18; i++) h += (i ? 'L' : 'M') + (24 + 6 * Math.cos(-i * PI / 9)).toFixed(2) + ' ' + (24 + 6 * Math.sin(-i * PI / 9)).toFixed(2); S.puff(s + 'Z', 9, 0xb4bccd, 0, 1.6, null, h + 'Z'); S.ring(24, 24, 9.5, 1.3, 0xe4e9f2, 4.2); });
  make('page', -0.25, 0, function (S) { var bow = function (x, y) { return Math.sin((y - 4) / 40 * PI) * 2.5 - 1; }; S.puff('M9 3H30.5L39 11.5V45H9Z', 1, 0x9fbfe6, -0.8, 0.3); S.puff('M10 4H30L38 12V44H10Z', 1.6, WHITE, 0, 0.5); S.puff('M30 4L38 12H30Z', 1.5, 0xc6d6ea, 1.2, 0.4); [15, 21, 27, 33, 39].forEach(function (y, i) { S.box(15, y - 1, i === 0 ? 11 : i === 4 ? 10 : 18, 2.2, 0.6, 0x7fb4f7, 0.9); }); });
  make('banana', -0.2, 0, function (S) {
    var c = new T.CatmullRomCurve3([[-18, 38, 0], [-15, 27, 0], [-8, 17, 1], [3, 12, 1], [14, 12, 0], [19, 14, 0]].map(function (q) { return new T.Vector3(q[0], q[1], q[2]); })), g = new T.TubeGeometry(c, 22, 1, 6, false), p = g.attributes.position, i, j, k, q, n; for (i = 0; i <= 22; i++) { q = c.getPointAt(i / 22); k = 1.8 + 5.4 * Math.pow(Math.sin(PI * (0.06 + 0.88 * i / 22)), 0.7); for (j = 0; j <= 6; j++) { n = i * 7 + j; p.setXYZ(n, q.x + (p.getX(n) - q.x) * k, q.y + (p.getY(n) - q.y) * k, q.z + (p.getZ(n) - q.z) * k); } }
    S.add(smooth(g, 0.75), SUN); S.rope('M6 10L4.5 4', 2, 0x8a6a1c, 0, 8); S.ball(43.3, 33.7, 2.5, 0x6b4e14, 0, 1, 1, 1, 8); S.rope('M12 24Q20 35 36 35', 0.7, 0xc99a10, 6.4, 5);
  });
  make('phone', -0.35, 0, function (S) { S.rect(12.5, 2.5, 23, 43, 6, 0x3b3550, 0, 5, 1.6); S.rect(15.5, 8.5, 17, 28, 0.8, 0x7fd8f7, 3, 1.5, 0.3); S.puff(heart(24, 22.5, 0.75), 1.6, 0xff4d62, 3.9, 0.6); S.disc(24, 41, 2, 0.8, WHITE, 3.1, 0.3, 12); S.rope('M21.5 5.700H26.5', 0.5, 0x8b84a8, 3.1, 5); });
  make('packet', -0.3, 0, function (S) { S.puff('M8 9L12 6L16 9L20 6L24 9L28 6L32 9L36 6L40 9V41L36 44L32 41L28 44L24 41L20 44L16 41L12 44L8 41Z', 2.5, 0xe3eaf4, 0, 0.5); S.rect(9, 10.5, 30, 29, 12, WHITE, 0, 5, 5.5); S.rect(8.5, 18, 31, 13, 12.8, 0x4cc454, 0, 2, 4); S.rope('M15 24.500H33', 1.3, WHITE, 6.2); S.rope('M14 13.500H22', 0.7, 0xc9d5e6, 5.5, 5); });
  make('eraser', -0.4, 0.12, function (S) { S.spin(24, 24, -20, function () { S.rect(3, 14, 42, 21, 13, 0xff9dc0, 0, 4, 2.8); S.rect(17, 13.3, 17, 22.5, 14.4, 0x3380e6, 0, 1.5, 1.2); S.rect(17, 21, 17, 6, 14.7, WHITE, 0, 0.3, 0.3); }); });
  make('sock', -0.22, 0, function (S) { S.puff('M16 6H33V25Q33 30 28 33L17 43Q8 48 5 39Q4 33 11 29L16 25Z', 12, 0xff8c21, 0, 4.6); S.rect(14.5, 2.5, 20, 8.5, 13.5, WHITE, 0, 3, 3); S.rope('M19 4.500V9M24.5 4.500V9M30 4.500V9', 0.5, 0xc4cfdf, 6.7, 5); S.ball(8.5, 39.5, 5.4, 0xffd23e, 0, 0.95, 1, 1.12, 12); eyes(S, 21, 28.5, 18, 2.1, 5.8); S.rope('M21.5 24Q25 27.5 28.5 24', 0.8, INK, 5.9); });
  make('note', -0.25, 0, function (S) { S.rope('M18 36V8.500M39 31V4.5', 1.9, 0x8e52d6, 0, 8); S.puff('M16.2 7L40.8 2.500V11L16.2 15.500Z', 4, 0x8e52d6, 0, 1.2); S.spin(13, 38, -16, function () { S.ball(13, 38, 7.3, 0x9d62e6, 0, 1.05, 0.8, 0.8); }); S.spin(34, 33, -16, function () { S.ball(34, 33, 7.3, 0x9d62e6, 0, 1.05, 0.8, 0.8); }); });
  make('potato', 0, 0, function (S) { var g = new T.SphereGeometry(18.5, 22, 16), p = g.attributes.position, i, x, y, k; for (i = 0; i < p.count; i++) { x = p.getX(i); y = p.getY(i); k = 1 + 0.07 * Math.sin(x * 0.22 + 1) + 0.05 * Math.cos(y * 0.3 + x * 0.1); p.setXYZ(i, x * 1.08 * k, y * k, p.getZ(i) * 0.9 * k); } g.rotateZ(0.35).translate(0, 24, 0); S.add(smooth(g, 0.3), 0xc18753); [[17, 17], [30, 15], [25, 27], [35, 28], [15, 31], [28, 37]].forEach(function (q) { var dx = q[0] - 24, dy = q[1] - 24; S.ball(q[0], q[1], 1.7, 0x6b4423, Math.sqrt(Math.max(0, 1 - (dx * dx + dy * dy) / 370)) * 16.6, 1.3, 0.8, 0.5, 8); }); });
  make('spring', -0.1, 0.05, function (S) { var l = [], i, c; for (i = 0; i <= 96; i++) l.push(new T.Vector3(Math.sin(i / 96 * 9 * PI + 0.6) * 11, 7 + i / 96 * 32, Math.cos(i / 96 * 9 * PI + 0.6) * 11)); c = new T.CatmullRomCurve3(l); S.add(new T.TubeGeometry(c, 110, 1.7, 6, false), 0xb9c3d6); S.pot(24, [[0, 39.5], [13, 39.5], [14, 40.5], [14, 43.5], [13, 45], [0, 45]], 0xff6b52); S.pot(24, [[0, 4.5], [13, 4.5], [14, 5.5], [14, 8], [13, 9.5], [0, 9.5]], 0xff6b52); });
  make('juice', -0.45, 0.06, function (S) { S.rect(11, 13, 26, 32, 18, 0xff8c21, 0, 0.8, 0.9); S.rect(10.7, 12, 26.6, 7.5, 18.6, WHITE, 0, 0.8, 0.9); S.rope('M28 13L33 3H40', 1.5, 0xff4d62, 2, 8); S.disc(24, 32, 7.5, 1.4, SUN, 9.3, 0.5, 22); [0, 1, 2, 3, 4, 5].forEach(function (i) { var a = i * PI / 3 + 0.3; S.rope('M24 32L' + (24 + 5.5 * Math.cos(a)) + ' ' + (32 + 5.5 * Math.sin(a)), 0.4, 0xffa41f, 10.1, 5); }); S.puff('M24 24.500Q24 20.5 30 20.500Q30 25 24 24.500Z', 1.2, 0x4cc454, 9.8, 0.4); });
  make('worry', 0, 0, function (S) { [[12, 25, 8.5], [21, 18, 10], [32, 19, 9.5], [37.5, 27.5, 7.8], [28, 30, 10], [16, 31, 8.5]].forEach(function (q, i) { S.ball(q[0], q[1], q[2], 0x8b90a3, i === 4 ? 2 : 0, 1, 1, 0.85, 18); }); eyes(S, 18, 31, 24, 1.8, 11.2); S.rope('M14 18.800l6 2.500M35 18.800l-6 2.5', 1, INK, 10.6); S.rope('M19 32.500Q24 27.5 30 32.5', 1, INK, 11.6); S.puff('M39 34Q43 41 39 43.500Q35 41 39 34Z', 3, 0x6fd3ff, 6, 1.4); });
  make('calm', 0, 0, function (S) { var i, a, c, s, r; for (i = 0; i < 8; i++) { a = i * PI / 4; c = Math.cos(a); s = Math.sin(a); r = i % 2 ? 21.5 : 22; S.puff('M' + (24 + r * c) + ' ' + (24 + r * s) + 'L' + (24 + 13 * c - 5 * s) + ' ' + (24 + 13 * s + 5 * c) + 'L' + (24 + 13 * c + 5 * s) + ' ' + (24 + 13 * s - 5 * c) + 'Z', 5, 0xff8c21, -1, 1.5); } S.ball(24, 24, 14.5, SUN, 0, 1, 1, 0.75, 24); S.rope('M16 22q2.5-4 5 0M27 22q2.5-4 5 0', 0.95, INK, 10); S.rope('M17.5 28Q24 34.5 30.5 28', 1, INK, 10); S.ball(14.8, 26.5, 2, 0xff9a5a, 8.8, 1, 0.7, 0.4, 8); S.ball(33.2, 26.5, 2, 0xff9a5a, 8.8, 1, 0.7, 0.4, 8); });
  make('tramp', 0, 0, function (S) { [[-19, 10], [19, 10], [-13, -10], [13, -10]].forEach(function (q) { S.add(new T.CylinderGeometry(1.3, 1.3, 20, 8).translate(q[0], 11, q[1]), 0x8b90a3); S.add(new T.SphereGeometry(1.9, 8, 6).translate(q[0], 1.9, q[1]), 0x3b3550); }); var g = new T.TorusGeometry(19.5, 2.8, 10, 40); g.rotateX(PI / 2).scale(1, 1, 0.92).translate(0, 22.5, 0); S.add(g, 0x3380e6); S.add(new T.CylinderGeometry(18, 18, 1, 36).scale(1, 1, 0.92).translate(0, 22.5, 0), 0x2b2350, 0.2); for (var i = 0; i < 12; i++) S.add(new T.BoxGeometry(5, 0.7, 1.2).rotateY(-i * PI / 6).translate(15.5 * Math.cos(i * PI / 6), 23.3, 14.3 * Math.sin(i * PI / 6)), WHITE); S.add(new T.CylinderGeometry(5, 5, 0.5, 20).scale(1, 1, 0.92).translate(0, 23.1, 0), SUN, 0); });
  make('mic', 0, 0, function (S) {
    S.pot(24, [[0, 41.5], [6, 42], [10, 44], [10.5, 46], [0, 46]], 0x5a5478); S.pot(24, [[1.9, 26], [1.9, 43]], STEEL, 0, 10); S.pot(24, [[5, 17], [6.5, 19], [5.2, 29], [3, 31.5], [0, 31.5]], 0x3b3550, 0, 18); S.pot(24, [[6.7, 16.3], [7.6, 17], [7.6, 19.3], [6.7, 20]], SUN, 0, 20); S.ball(24, 10.5, 9.3, STEEL, 0, 1, 1, 1, 18);
    [0, 1, 2, 3].forEach(function (i) { S.add(new T.TorusGeometry(9.3, 0.45, 5, 24).rotateY(i * PI / 4 + 0.35).translate(0, 37.5, 0), 0x6f7792, 0); }); [-5, 0, 5].forEach(function (y) { S.add(new T.TorusGeometry(Math.sqrt(86.5 - y * y), 0.45, 5, 24).rotateX(PI / 2).translate(0, 37.5 + y, 0), 0x6f7792, 0); });
  });
  make('poster', -0.25, 0, function (S) { S.rect(7, 3, 34, 42, 2.5, SUN, 0, 1.5, 0.7); S.rect(9.5, 5.5, 29, 37, 0.6, 0xffe27a, 1.3, 1, 0.2); S.ball(24, 19.5, 9, 0xffcc99, 1, 1, 1, 0.55, 18); S.puff('M14.5 15Q15 4 24 4Q33 4 33.5 15Q29 9.5 24 11Q19 9.5 14.5 15Z', 7, 0x7b4a24, 2, 2.2); eyes(S, 20.3, 27.7, 19, 1.3, 5.8); S.puff('M19 22.500H29Q28 27 24 27Q20 27 19 22.500Z', 1.4, 0xa3160b, 5.2, 0.5); S.box(13, 32.5, 22, 3, 1, 0x3380e6, 1.7); S.box(17, 38.5, 14, 2.6, 1, 0xff4d62, 1.7); S.disc(9.8, 5.8, 1.3, 1.5, 0xff4d62, 2, 0.5, 10); S.disc(38.2, 5.8, 1.3, 1.5, 0xff4d62, 2, 0.5, 10); });
  make('sign', -0.2, 0, function (S) { S.rect(21, 24, 6, 22.5, 5, WOOD, -2, 0.6, 0.9); S.rect(3.5, 4.5, 41, 25, 4, WHITE, 1, 3, 1.3); S.puff(star(14, 16.5, 7.5), 2.5, 0xff5fa2, 3.5, 0.8); S.box(24.5, 11.5, 15, 3.4, 1, 0x3380e6, 3.2); S.box(24.5, 19.3, 11, 3.4, 1, 0x3380e6, 3.2); S.dot(40, 8, 1.7, SUN, 3); S.dot(7.5, 26, 1.7, 0x4cc454, 3); });
  make('pie', 0, 0.16, function (S) { S.pot(24, [[19, 27], [20, 27], [15, 42], [0, 42]], STEEL, 0, 32, 0.85); S.pot(24, [[0, 13.5], [6, 14], [12, 16.5], [16, 20.5], [18, 25.5]], 0xd99a4e, 0, 32, 0.85); var i, a; for (i = 0; i < 22; i++) { a = i / 22 * 2 * PI; S.add(new T.SphereGeometry(3.2, 9, 6).scale(1, 0.85, 1).translate(19 * Math.cos(a), 21.5, 16.150 * Math.sin(a)), 0xe5ac60); } [-1, 0, 1].forEach(function (q) { S.rope('M' + (24 + q * 7) + ' ' + (18.5 + Math.abs(q) * 0.6) + 'l' + (q * 1.2) + ' 5', 1.1, 0x8a3a24, 13.2 - Math.abs(q)); }); steam(S, [16, 24, 32], 11.5); });
  make('car', -0.3, 0.06, function (S) {
    S.puff('M3 36V27Q3 24.5 10 24H40Q45 25 45 28V36Z', 19, 0x3aa7e8, 0, 3); S.puff('M9 25L15 13.500Q15.5 12.5 17 12.500H32Q33.5 12.5 34.5 14L41 25Z', 16, 0x3aa7e8, 0, 2.6); S.puff('M17.8 16H23V24H13.500ZM26 16H32L36.5 24H26Z', 16.7, 0xdff5ff, 0, 0.4); S.puff('M36.2 15.500L41 23.700L37 23.700L33 15.500Z', 12.5, 0xcfeefc, 0.2, 0.3);
    [-7.5, 7.5].forEach(function (z) { wheel(S, 13, 37, 6.2, z, 6); wheel(S, 35.5, 37, 6.2, z, 6); }); S.box(3, 32, 42, 2.2, 19.6, 0x1d6fa8, 0); S.ball(45, 29, 2, SUN, 5.5, 0.6, 1, 1, 10); S.ball(45, 29, 2, SUN, -5.5, 0.6, 1, 1, 10); S.rope('M24.5 27H28', 0.7, 0x1d6fa8, 9.6);
    [[7, 13, 3.5], [3.5, 18, 2.3], [9, 7, 2.2]].forEach(function (q) { S.ball(q[0], q[1], q[2], 0xf3f6fb, -4, 1, 1, 1, 10); });
  });
  make('plant', 0, 0, function (S) { S.pot(24, [[0, 32.5], [9.5, 32.5], [11, 32.5], [11.5, 31], [12, 31], [12, 35], [10.6, 35.5], [8.5, 46], [0, 46]], 0xe2725b); S.pot(24, [[0, 31.7], [10.5, 32]], 0x6b4423, 0, 18); S.rope('M24 32Q22.5 22 24 12', 1.5, 0x2a8036, 0, 8); var b = function (x, y) { return Math.abs(x) * 0.25; }; S.puff('M24 25Q9 25 7 12.500Q22 11.5 24 25Z', 3, 0x4cc454, 0, 1.3, b); S.puff('M24 21.500Q39 21.5 42 8Q26 7.5 24 21.500Z', 3, 0x57cf5f, 0, 1.3, b); for (var i = 0; i < 6; i++) S.ball(24 + 4.7 * Math.cos(i * PI / 3), 8 + 4.7 * Math.sin(i * PI / 3), 3.2, 0xff5fa2, 2, 1, 1, 0.7, 10); S.ball(24, 8, 2.9, SUN, 3.8, 1, 1, 0.8, 10); });
  make('lodge', 0, 0, function (S) {
    S.pot(24, [[0, 9], [6, 10], [12, 15.5], [17, 25], [20, 36], [21, 45], [0, 45]], 0x7b4a24, 0, 20, 0.8); var l = ['M4 42L18 35', 'M44 41L30 34', 'M5 36L30 28', 'M43 35L18 27', 'M8 29L36 21', 'M40 28L14 20', 'M11 22L33 15', 'M36 21L17 13', 'M4 45L15 40', 'M44 45L33 40', 'M29 17L22 4.5', 'M19 17L27 5'];
    l.forEach(function (d, j) { var q = d.slice(1).split(/[ L]/); S.rope(d, 1.9, [0xc68a4d, 0xa8672f, 0xb97a3e][j % 3], function (x, y) { var r = y < 9 ? 5 : 21.5 * Math.min(1, Math.sqrt((y - 6) / 39)); return 0.8 * Math.sqrt(Math.max(3, r * r - (x - 24) * (x - 24))) + 0.6; }, 6); S.ball(+q[0], +q[1], 1.9, 0xf0cf9a, j < 10 ? 5 : 4, 1, 1, 1, 6); });
    S.puff('M15.5 45.500Q15.5 30 24 30T32.5 45.500Z', 5, 0x2b1a10, 16, 1.5); [21, 27].forEach(function (x) { S.dot(x, 38, 1.7, WHITE, 18.6); S.dot(x + 0.3, 38.2, 0.8, INK, 19.4); });
  });
  make('basketball', 0, 0, function (S) {
    S.add(new T.SphereGeometry(20.3, 30, 20).translate(0, 24, 0), 0xff8c21); var ry = 0.42, rx = 0.2;
    function seam(fn) { var l = [], i, v; for (i = 0; i < 40; i++) { v = fn(i / 40 * 2 * PI); l.push(new T.Vector3(v[0], v[1], v[2]).normalize().multiplyScalar(20.2)); } S.add(new T.TubeGeometry(new T.CatmullRomCurve3(l, true), 48, 0.75, 5, true).rotateY(ry).rotateX(rx).translate(0, 24, 0), INK, 0); }
    seam(function (t) { return [0, Math.sin(t), Math.cos(t)]; }); seam(function (t) { return [Math.cos(t), 0, Math.sin(t)]; });
    [-1, 1].forEach(function (s) { seam(function (t) { var u = Math.sin(t), a = 0.5 + 0.3 * u * u, k = Math.sqrt(1 - a * a); return [s * a, u * k, Math.cos(t) * k]; }); });
  });
  make('golfball', 0, 0, function (S) { S.ball(24, 24, 19, WHITE, 0, 1, 1, 1, 28); var i, j, n, a, b; for (i = 0; i < 60; i++) { b = Math.asin(-1 + 2 * (i + 0.5) / 60); a = i * 2.39996; var x = Math.cos(b) * Math.sin(a), y = Math.sin(b), z = Math.cos(b) * Math.cos(a); if (z < 0.05) continue; S.add(new T.CircleGeometry(1.7, 8).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(x, y, z))).translate(x * 19.150, 24 + y * 19.150, z * 19.150), 0xb5bfd2); } });
  make('hoop', 0, 0, function (S) { S.rect(4.2, 0.8, 39.6, 28.4, 2.4, 0x3380e6, -9.3, 2.4, 0.8); S.rect(5, 1.5, 38, 27, 3, WHITE, -9, 2, 1); S.puff('M16.5 9.500H31.500V21.500H16.500Z', 1.2, 0xff6b52, -7.2, 0.3, null, 'M18.5 11.500V19.500H29.500V11.500Z'); S.box(21, 24, 6, 4, 6, 0xd8452e, -6); var g = new T.TorusGeometry(11.5, 1.6, 8, 30); g.rotateX(PI / 2).scale(1, 1, 0.8).translate(0, 20, 2); S.add(g, 0xff6b52); for (var i = 0; i < 9; i++) { var a = i / 9 * 2 * PI, b = a + 0.7, c = a - 0.7; [b, c].forEach(function (e) { var l = new T.CatmullRomCurve3([new T.Vector3(11 * Math.cos(a), 20, 2 + 8.8 * Math.sin(a)), new T.Vector3(8.5 * Math.cos((a + e) / 2), 11, 2 + 7 * Math.sin((a + e) / 2)), new T.Vector3(6.5 * Math.cos(e), 3, 2 + 5.5 * Math.sin(e))]); S.add(new T.TubeGeometry(l, 4, 0.55, 4, false), 0xaebbd2, 0.7); }); } });
  function bin(S, y) { S.pot(24, [[15.5, 13 - y], [12, 45 - y], [0, 45 - y]], 0x8b90a3, 0, 28); [-0.9, -0.45, 0, 0.45, 0.9].forEach(function (a) { S.add(new T.CylinderGeometry(0.8, 0.8, 27, 5).rotateX(0.115).translate(0, 18.5 + y, 14.1).rotateY(a), 0x5f6479); }); S.pot(24, [[0, 6.5 - y], [8, 7 - y], [17, 9.5 - y], [18.5, 11 - y], [18.5, 13.5 - y], [17, 14.5 - y], [0, 14.5 - y]], STEEL, 0, 30); if (!y) S.rope('M19.5 ' + (7.5 - y) + 'V' + (3.5 - y) + 'H28.500V' + (7.5 - y), 1.2, 0x8b90a3, 0, 7); }
  make('bin', 0, 0, function (S) { bin(S, 0); });
  make('binrun', 0, 0, function (S) { bin(S, 5.5); S.rope('M17 40L11 45H6M31 40L35 45H41', 1.7, INK, 4, 8); S.ball(6.5, 45, 2.6, 0xff4d62, 5, 1.5, 0.8, 1, 10); S.ball(41, 45, 2.6, 0xff4d62, 5, 1.5, 0.8, 1, 10); googly(S, 18, 21, 5.6, 13, 1.3, 1); googly(S, 30, 21, 5.6, 13, 1.3, 1); S.ball(24, 32, 5, 0x6b1f2c, 12, 1, 0.75, 0.4, 14); S.ball(24, 33.5, 3, 0xff7d86, 13.2, 1, 0.5, 0.3, 10); S.puff('M43 15Q47.5 21 43 24Q38.5 21 43 15Z', 3, 0x6fd3ff, 6, 1.3); });
  make('gobbler', -0.25, 0, function (S) { S.rect(5, 9, 38, 36, 20, 0x8e52d6, 0, 7, 4); S.puff('M10 25.500H38Q37 41 24 41T10 25.500Z', 2, 0x2b1a40, 10, 0.5); S.puff('M12 25L15.5 31L19 25L22.5 31L26 25L29.5 31L33 25L36 30L37 25Z', 2.2, WHITE, 11.5, 0.5); S.ball(24, 37.5, 6, 0xff7d86, 10.8, 1, 0.5, 0.2, 12); googly(S, 16, 17, 5.5, 10.5, 1, 1); googly(S, 32, 17, 5.5, 10.5, -1, 1); S.rope('M24 9V4', 0.9, INK, 0); S.ball(24, 3.8, 2.8, 0xff4d62, 0, 1, 1, 1, 12); });
  make('flag', -0.15, 0, function (S) { S.rope('M12 45.500V4', 1.7, WOOD, 0, 10); S.ball(12, 3.5, 2.6, SUN, 0, 1, 1, 1, 12); var g = new T.PlaneGeometry(1, 1, 14, 6), p = g.attributes.position, i, u, v, h; for (i = 0; i < p.count; i++) { u = p.getX(i) + 0.5; v = p.getY(i); h = 20 * (1 - u) + 0.6; p.setXYZ(i, -11 + u * 31, 33.8 + v * h, Math.sin(u * 7) * 2.6 * u); } g.computeVertexNormals(); var f = g.clone().toNonIndexed(), q = f.attributes.position, a, j; for (i = 0; i < q.count; i += 3) { a = [q.getX(i), q.getY(i), q.getZ(i)]; q.setXYZ(i, q.getX(i + 1), q.getY(i + 1), q.getZ(i + 1)); q.setXYZ(i + 1, a[0], a[1], a[2]); } f.computeVertexNormals(); S.add(g, 0xff6b52); S.add(f, 0xd94a34); S.ball(12, 45, 4, 0x4cc454, 0, 1.8, 0.45, 1.2, 12); });
  make('goal', 0, 0, function (S) {
    var x, y, i, B = -15; function bar(a, b, r, c) { var A1 = new T.Vector3(a[0], a[1], a[2]), v = new T.Vector3(b[0], b[1], b[2]).sub(A1), n = v.length(); S.add(new T.CylinderGeometry(r, r, n, r > 1 ? 10 : 4).applyMatrix4(new T.Matrix4().compose(A1.addScaledVector(v, 0.5), new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()), new T.Vector3(1, 1, 1))), c, 0.6); }
    for (i = 0; i <= 8; i++) { x = -19 + i * 4.750; bar([x, 35, 0], [x, 28, B * 0.6], 0.38, 0x7d90b0); bar([x, 28, B * 0.6], [x, 3, B], 0.38, 0x7d90b0); } for (i = 0; i <= 5; i++) { y = 3 + i * 5; bar([-19, y, B * (1 - i * 0.08)], [19, y, B * (1 - i * 0.08)], 0.38, 0x7d90b0); [-19, 19].forEach(function (s) { bar([s, y, 0], [s, y, B * (1 - i * 0.08)], 0.38, 0x7d90b0); }); }
    bar([-20, 2, 0], [-20, 37, 0], 1.9, WHITE); bar([20, 2, 0], [20, 37, 0], 1.9, WHITE); bar([-20, 37, 0], [20, 37, 0], 1.9, WHITE); [-20, 20].forEach(function (s) { S.add(new T.SphereGeometry(1.9, 10, 8).translate(s, 37, 0), WHITE); bar([s, 2.2, 0], [s, 2.2, B], 1, 0xdfe6f0); }); bar([-20, 2.2, B], [20, 2.2, B], 1, 0xdfe6f0);
  });
  make('hurdle', -0.3, 0, function (S) { S.rope('M9 44V18M39 44V18', 1.6, 0x3380e6, 0, 9); S.add(new T.CylinderGeometry(1.6, 1.6, 14, 8).rotateX(PI / 2).translate(-15, 3.3, 4), 0x1d58ad); S.add(new T.CylinderGeometry(1.6, 1.6, 14, 8).rotateX(PI / 2).translate(15, 3.3, 4), 0x1d58ad); S.rect(3.5, 13, 41, 10.5, 4, WHITE, 1, 1.5, 1.2); [11, 24, 37].forEach(function (x) { S.puff('M' + (x - 4) + ' 13H' + (x + 1.5) + 'L' + (x + 4) + ' 23.500H' + (x - 1.5) + 'Z', 4.5, 0xff4d62, 1, 0.8); }); });
  make('puddle', 0, 0, function (S) { function pool(k, y, h, col) { var s = new T.Shape(), i, a, r, g; for (i = 0; i < 40; i++) { a = i / 40 * 2 * PI; r = (1 + 0.1 * Math.sin(3 * a + 0.6) + 0.06 * Math.sin(5 * a)) * k; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 20.5 * r, Math.sin(a) * 15 * r); } g = new T.ExtrudeGeometry(s, {depth: h, bevelEnabled: true, bevelThickness: 0.8, bevelSize: 1, bevelOffset: -1, bevelSegments: 2}); g.rotateX(-PI / 2).translate(0, y, 0); S.add(smooth(g, 0.4), col, 0.6); } pool(1, 4.5, 1, 0x35a9dd); pool(0.86, 5.8, 0.8, 0x74d6f9); pool(0.42, 6.9, 0.5, 0xa9e8ff); S.add(new T.SphereGeometry(1.7, 10, 7).scale(2.2, 0.3, 1).translate(-10, 7.7, 5), WHITE); S.add(new T.SphereGeometry(1.3, 10, 7).scale(2, 0.3, 1).translate(9, 7.7, -4), WHITE); [[-6, 15, 1.7], [4, 19, 2.2], [11, 14, 1.5]].forEach(function (q) { S.add(new T.SphereGeometry(q[2], 10, 8).scale(0.85, 1.2, 0.85).translate(q[0], q[1], 0), 0x5fcdf5); }); });
  make('cake', 0, 0.1, function (S) {
    S.pot(24, [[0, 43], [21.5, 43], [22, 44], [21, 45.5], [0, 45.5]], 0xe6edf6, 0, 32); S.pot(24, [[0, 27], [17.5, 27], [19, 28.5], [19, 43.5], [0, 43.5]], 0xff9dc0, 0, 32); S.pot(24, [[0, 26], [17.5, 26], [19.5, 27.5], [19.5, 30], [0, 30]], WHITE, 0, 32); S.pot(24, [[0, 14.5], [10.5, 14.5], [12, 16], [12, 27], [0, 27]], 0xffc2d8, 0, 28); S.pot(24, [[0, 13.8], [10.5, 13.8], [12.4, 15], [12.4, 17], [0, 17]], WHITE, 0, 28);
    var i, a; for (i = 0; i < 16; i++) { a = i / 16 * 2 * PI; S.add(new T.SphereGeometry(2.3, 7, 5).scale(1, i % 2 ? 1.9 : 1.2, 0.6).translate(0, 18, 18.3).rotateY(a), WHITE); } for (i = 0; i < 11; i++) { a = i / 11 * 2 * PI; S.add(new T.SphereGeometry(1.7, 8, 6).scale(1, i % 2 ? 1.7 : 1.1, 0.6).translate(0, 31, 11.5).rotateY(a), WHITE); S.add(new T.SphereGeometry(1, 6, 5).translate(0, 21.6, 15.5).rotateY(a), [0xff4d62, 0x3380e6, 0x4cc454][i % 3]); }
    [[-5, 1], [5, 1], [0, -4]].forEach(function (q, j) { S.add(new T.CylinderGeometry(1, 1, 7, 8).translate(q[0], 37, q[1]), [0x3380e6, 0x8e52d6, 0x1fb8ae][j]); S.add(new T.SphereGeometry(1.6, 8, 7).scale(0.8, 1.3, 0.8).translate(q[0], 42.3, q[1]), 0xffb020); });
  });
  make('goat', -0.25, 0, function (S) { [[15, 5], [36, 5], [15, -5], [36, -5]].forEach(function (q) { S.rope('M' + q[0] + ' 32V43', 1.9, 0xf1f4f9, q[1], 8); S.ball(q[0], 44.5, 2.3, 0x5a5470, q[1], 1, 0.8, 1.1, 8); }); S.ball(26, 28, 11, WHITE, 0, 1.4, 0.82, 0.86, 18); S.ball(41, 22.5, 3, WHITE, 0, 1, 1.1, 1, 10); S.rope('M17 26L12 20', 5, WHITE, 1, 10); S.ball(10.5, 18, 7.2, WHITE, 3, 1, 1, 0.9, 16); S.ball(7.5, 22, 4.5, 0xf6e6e0, 5, 1.1, 0.85, 1, 12); S.rope('M8 12Q6 5 1.5 5.5', 1.4, 0xa8672f, 1.5); S.rope('M13.5 12Q16 4.5 20 5.5', 1.4, 0xa8672f, 1.5); S.ball(18.5, 16, 3.4, 0xf6d9d4, 1, 1.2, 0.55, 0.5, 10); eyes(S, 7, 13, 17, 1.5, 9.3); S.rope('M5.5 23Q7.5 24.5 9.5 23', 0.5, INK, 9.3, 5); S.puff('M4.5 25.500L7.5 33L11 25.500Z', 3.5, WHITE, 5, 1.2); });
  make('kart', -0.3, 0.05, function (S) { S.puff('M2.5 37L5 27Q5.5 26 7 26H17L22 19H34L36 26H43Q45.5 26.5 45.5 29V37Z', 17, 0xff4d62, 0, 2.4); S.puff('M20 26L23 21H32V27H20Z', 17.4, 0xc52b42, 0, 0.4); S.ball(27, 13.5, 8.2, 0x4cc454, 0, 1, 0.95, 0.95, 18); S.puff('M20.5 12Q14 11 11 5.500Q19 5.5 23 9Z', 2.5, 0x5fd367, 0, 1); S.puff('M33.5 12Q40 11 43 5.500Q35 5.5 31 9Z', 2.5, 0x5fd367, 0, 1); S.ball(24, 12.5, 2.6, WHITE, 6, 1, 1.1, 0.6, 10); S.ball(30, 12.5, 2.6, WHITE, 6, 1, 1.1, 0.6, 10); S.dot(23.6, 12.7, 1.2, INK, 7.5); S.dot(29.6, 12.7, 1.2, INK, 7.5); S.rope('M24 17Q27 19 30 17', 0.6, INK, 7.3, 5); S.rope('M17 25L14.5 18', 0.9, 0x3b3550, 0); S.ring(14, 18.5, 3.3, 0.9, 0x3b3550, 0, {ry: 1}); [-8, 8].forEach(function (z) { wheel(S, 11.5, 39, 6.7, z, 5.5); wheel(S, 36.5, 39, 6.7, z, 5.5); }); S.disc(29, 32, 4, 1, WHITE, 8.9, 0.3, 18); S.rope('M29 30V34', 0.7, INK, 9.6, 5); });
  make('photo', -0.22, 0, function (S, k) { var s = A.kit.SKIN[k], c = s ? parseInt(s[0].slice(1), 16) : 0xd99a6c; S.rect(5.5, 3.5, 37, 42, 2.4, WHITE, 0, 1.5, 0.7); S.rect(10.5, 8.5, 27, 25, 0.6, 0xa9dcf5, 1.3, 0.3, 0.2); S.puff('M13 33.500Q13.5 25.5 24 25.500T35 33.500Z', 4, 0xff8c21, 2.5, 1.3); S.ball(24, 20, 6.7, c, 3, 1, 1.05, 0.6, 16); S.puff('M16.8 20Q16 11.5 24 11.500T31.2 20Q29 15.5 24 16Q19 15.5 16.8 20Z', 5.5, 0x4a2c1a, 3.5, 1.5); eyes(S, 21.7, 26.3, 20, 1, 6.7); S.rope('M21.8 22.800Q24 24.8 26.2 22.8', 0.5, INK, 6.8, 5); S.rope('M15 39.500H33', 0.7, 0xc4cede, 1.3, 5); });
  make('nacho', -0.25, 0, function (S) { var bow = function (x, y) { return -(x * x + (y - 20) * (y - 20)) * 0.008; }; S.puff('M24 3.500Q26 3.5 27 6L45.5 40Q46.5 43 43.5 43H4.500Q1.5 43 2.5 40L21 6Q22 3.5 24 3.500Z', 4.5, 0xffb52e, 0, 1.6, bow); S.puff('M24 11Q33 24 31 29Q28 35 25 29.500Q23 40 17.5 33Q11 34 17 22Z', 3.5, 0xffe58a, 2.2, 1.4); S.ball(33, 36, 2.9, 0xc4261a, 2, 1, 1, 0.6, 10); S.ball(13, 38, 2.5, 0x3c9a48, 1.5, 1, 1, 0.6, 10); S.ball(24, 20, 2, 0x3c9a48, 4, 1, 1, 0.5, 10); S.ball(26, 26.5, 1.8, 0xc4261a, 4, 1, 1, 0.5, 10); });
  make('drumstick', -0.1, 0, function (S) { S.rope('M28 28L40 40', 2.7, 0xfff6e6, 0, 9); S.ball(42.5, 38.3, 3.6, 0xfff6e6, 0, 1, 1, 1, 12); S.ball(38.3, 42.5, 3.6, 0xfff6e6, 0, 1, 1, 1, 12); S.spin(19, 19, 45, function () { S.pot(19, [[0, 1.5], [0, 1.5]], 0xc1692b, 0, 8); S.add(new T.SphereGeometry(16, 24, 18).applyMatrix4(new T.Matrix4().makeScale(1, 0.95, 0.9)).translate(-5, 29, 0), 0xc1692b); S.ball(33, 19, 8, 0xb35c22, 0, 1.1, 0.85, 0.85, 16); }); S.rope('M9 16Q12 9 19 8', 1.2, 0xf0a868, 11.5); });
  make('dice', -0.55, 0.25, function (S) { S.rect(9, 9, 30, 30, 30, WHITE, 0, 5, 3.5); function pip(x, y, z, ax) { var g = new T.SphereGeometry(3.3, 12, 8).scale(1, 1, 0.25); if (ax === 'x') g.rotateY(PI / 2); if (ax === 'y') g.rotateX(PI / 2); S.add(g.translate(x, 24 + y, z), 0xff4d62, 0.3); } [[-8, 8], [8, 8], [0, 0], [-8, -8], [8, -8]].forEach(function (q) { pip(q[0], q[1], 15); }); [[-7, 7], [7, -7]].forEach(function (q) { pip(15, q[0], q[1], 'x'); }); pip(0, 15, 0, 'y'); });
  make('card', -0.3, 0, function (S) { S.rect(9.5, 2.5, 29, 43, 3, 0x3380e6, 0, 4, 1); S.rect(13.5, 6.5, 21, 35, 0.8, WHITE, 1.5, 2, 0.3); S.puff('M24 12.500L31.5 24L24 35.500L16.5 24Z', 2, 0xff4d62, 2.5, 0.8); });
  make('left', 0.25, 0, function (S) { S.puff('M22 5L3 24L22 43V32H45V16H22Z', 10, 0x1fb8ae, 0, 3); });
  make('right', -0.25, 0, function (S) { S.puff('M26 5L45 24L26 43V32H3V16H26Z', 10, 0xff8c21, 0, 3); });

  // ---------- keepsakes, from art-home.js ----------
  make('k-dragon', -0.15, 0, function (S) {
    S.rect(3.5, 3.5, 41, 42, 1.6, 0xfffaf0, -4, 1.5, 0.5); S.rect(16.5, 0.8, 15, 6, 1, SUN, -2.5, 0.5, 0.3);
    S.ball(20.5, 33, 8.5, 0x4cc454, 1, 1, 1.05, 0.7, 16); S.ball(21.5, 34.5, 6, 0xffe58a, 3.5, 0.95, 1.1, 0.65, 14); S.rope('M13 37Q5 38 8 30Q9 26 7 23', 1.8, 0x4cc454, 0, 8); S.puff('M7 25L3.5 21.500L10.5 20Z', 2, 0xff8c21, 0, 0.7); S.rope('M24 27L28 23', 4, 0x4cc454, 1, 9); S.ball(31.5, 21.5, 6, 0x4cc454, 2, 1, 0.92, 0.85, 14); S.ball(37, 23.5, 4.3, 0x5bd063, 2.5, 1.15, 0.75, 0.85, 12);
    S.puff('M19 30L7 19.500L8 30L12 28.500L14 33.500Z', 1.8, 0xb981ec, 4, 0.6); S.ball(15.5, 41.5, 3, 0x3aa845, 3, 1.3, 0.7, 1, 10); S.ball(26, 41.5, 3, 0x3aa845, 3, 1.3, 0.7, 1, 10); eyes(S, 30.5, 35, 20, 1.5, 6.8); S.rope('M34.5 25.300Q37 26.8 39.5 25', 0.5, INK, 6, 5);
    S.ball(31, 16.3, 9, 0xc98a4d, 2.5, 1.15, 0.18, 0.8, 16); S.ball(31, 13, 5, 0xc98a4d, 2.5, 1, 1, 0.85, 12); S.rope('M26.3 14.800Q31 16.3 35.7 14.8', 0.7, 0xea4335, 6.3, 5);
  });
  make('k-nametag', -0.22, 0, function (S) { S.rect(2.5, 9.5, 43, 31.5, 3.5, WHITE, 0, 4, 1.2); S.puff('M2.5 21V14Q2.5 9.5 7 9.500H41Q45.5 9.5 45.5 14V21Z', 4, 0x3380e6, 0, 1.2); S.rope('M12 15.500H36', 1.2, WHITE, 2.2); S.rect(18.5, 3.5, 11, 9.5, 3.5, STEEL, 0.5, 2, 1);
    S.rope('M12.5 26V33Q12.5 36.5 8 35M30.8 30.500Q27 30 27 33T30.8 35.500M31.2 30V36M21.7 36V30.300M21.7 32Q25 28.5 25 36M34.8 25.500V36M34.8 32Q38.6 28.5 38.6 36', 0.95, INK, 1.9, 5); S.ring(16.9, 33, 2.5, 0.95, INK, 1.9); });
  make('k-kazoo', 0, 0, function (S) { S.spin(24, 26, -26, function () { S.add(new T.CylinderGeometry(3.5, 6.5, 38, 18).rotateZ(-PI / 2).translate(0, 21, 0), 0xff8c21); S.add(new T.CylinderGeometry(3.7, 3.7, 3, 16).rotateZ(PI / 2).translate(18.5, 21, 0), 0xd06408); S.add(new T.CylinderGeometry(5, 5, 0.8, 18).rotateZ(PI / 2).translate(-19.2, 21, 0), 0x5b2a08, 0); S.pot(21, [[0, 13], [5.5, 13], [6, 14], [6, 17], [5, 21]], SUN, 0, 20); S.pot(21, [[0, 12.6], [4, 12.7]], WHITE, 0, 16); }); S.rope('M36 8l3-5M41.5 12.500l4.5-2', 0.9, 0x8e52d6, 0, 6); });
  make('k-shoe', -0.25, 0, function (S) { S.puff('M7.5 9Q15 11 22 9L25.5 20.500L37 26Q46 28.5 45.5 38H4.500Q3.5 22 7.5 9Z', 14, 0xea4335, 0, 4.4); S.rect(2.5, 35.5, 44, 8, 16, WHITE, 0, 3.5, 2.6); S.puff('M7 7.500H22.500L23.3 13H6.500Z', 14.5, SUN, 0, 2); S.rope('M21.5 18l7-3M24.5 22l6.5-3.500M29 25.500l6-3.5', 1.2, WHITE, 5.2); S.rope('M12.5 21.500V31.500H19', 1.5, WHITE, 7); S.box(3, 39.5, 43, 1.4, 16.3, 0xea4335, 0); });
  make('k-guinea', -0.2, 0, function (S) { S.rect(2.5, 3.5, 43, 41.5, 2.4, WHITE, -2, 2, 0.8); S.rect(6.5, 7.5, 35, 29.5, 0.6, 0xbfeaff, -0.6, 0.3, 0.2); S.ball(13, 19, 4, 0x8a5a34, 1, 1, 1.2, 0.5, 12); S.ball(35, 19, 4, 0x8a5a34, 1, 1, 1.2, 0.5, 12); S.puff('M9.5 37Q7.5 14.5 24 14.500T38.5 37Z', 8, 0xc98a4d, 2, 3.5); S.puff('M20 16Q23 25 17.5 36.500H30.500Q25 25 28 16Z', 2, 0xfff3d6, 5.7, 0.8); eyes(S, 16.5, 31.5, 25, 2.6, 6.3); S.ball(24, 28, 2.7, 0xff74b1, 6.8, 1, 0.75, 0.6, 10); S.rope('M24 30V31.5', 0.6, INK, 6.8, 5); S.rect(22.2, 31.7, 3.6, 3.4, 1, WHITE, 7, 0.3, 0.2); S.rope('M14 41H34', 0.8, STEEL, -0.8, 5); });
  make('k-jar', 0, 0, function (S) { S.pot(24, [[12, 15], [14, 17.5], [14.3, 21], [14.3, 22.5]], 0xdff6ff, 0, 28); S.pot(24, [[14.1, 22], [14.5, 23], [14.5, 41], [12.5, 45], [0, 45]], 0xb981ec, 0, 28); S.pot(24, [[13, 10.5], [15.5, 11.5], [15.5, 16.5], [13.5, 17.3]], SUN, 0, 28); S.ball(18, 9, 5, 0xb981ec, 3, 1, 0.9, 1, 12); S.ball(25.5, 7, 6, 0xc592f5, 1, 1, 0.9, 1, 14); S.ball(32, 9.5, 4.2, 0xb981ec, 3, 1, 0.9, 1, 12); [[17, 30, 2.8], [29, 37, 2.5], [30, 27.5, 2], [21, 39, 1.8], [24, 33, 1.5]].forEach(function (q) { S.dot(q[0], q[1], q[2], 0xe9d8ff, Math.sqrt(14.5 * 14.5 - (q[0] - 24) * (q[0] - 24)) - 0.3); }); S.rope('M14.3 24V38', 0.7, 0xf6eeff, 11.6, 5); });
  make('k-casserole', 0, 0, function (S) { var g; S.spin(24, 30, 0, function () { S.rect(6, 25, 36, 13, 22, 0xff8c21, 0, 4, 2.4); S.rect(5, 22.5, 38, 4.5, 24, 0xf07a10, 0, 3, 1.4); S.add(new T.BoxGeometry(33, 3, 19, 6, 1, 4).translate(0, 25, 0), SUN); [[-7, 0], [7, 0]].forEach(function (q) { S.add(new T.SphereGeometry(2.4, 10, 7).scale(1, 0.4, 1).translate(q[0], 26.8, q[1] - 2), INK, 0); }); [[-13, 5], [13, -5], [12, 6], [-13, -6]].forEach(function (q) { S.add(new T.SphereGeometry(1.7, 8, 6).scale(1, 0.6, 1).translate(q[0], 26.7, q[1]), 0x4cc454); }); var l = new T.CatmullRomCurve3([new T.Vector3(-6, 26.8, 3), new T.Vector3(0, 26.8, 6.5), new T.Vector3(6, 26.8, 3)]); S.add(new T.TubeGeometry(l, 8, 0.8, 6, false), INK, 0); S.ball(3.5, 25.5, 3.4, 0xd06408, 0, 0.8, 0.6, 1.5, 10); S.ball(44.5, 25.5, 3.4, 0xd06408, 0, 0.8, 0.6, 1.5, 10); }, {ry: -0.3, rx: 0.42}); steam(S, [18, 28], 13); });
  make('k-fork', -0.15, 0, function (S) { S.spin(24, 24, 12, function () { S.puff('M13.5 4Q15.5 2 17.5 4V14.500H22V4Q24 2 26 4V14.500H30.500V4Q32.5 2 34.5 4V17Q34.5 24.5 27 26V43Q24 48 21 43V26Q13.5 24.5 13.5 17Z', 5, 0x95a3c0, 0, 1.7); googly(S, 19.5, 20, 3.9, 3, 0.5, 0.5); googly(S, 28.5, 20, 3.9, 3, -0.5, -0.3); S.rope('M22 26.500Q24 28 26 26.5', 0.5, INK, 2.7, 5); }); S.rope('M41 10l4-3M43 17h4M5 13L1.5 10', 0.9, SUN, 0, 6); });
  make('k-pretzel', -0.12, 0, function (S) { var n = 0, l = trace('M12 42Q34 30 38 18Q38.5 6 29 6.500Q21 8 24 18Q27 8 19 6.500Q9.5 6 10 18Q14 30 36 42', 5)[0].pts, c = new T.CatmullRomCurve3(l.map(function (v, i) { var u = i / (l.length - 1); return new T.Vector3(v[0] - 24, 48 - v[1], u < 0.25 ? -2 : u > 0.75 ? 2.5 : 0); })); S.add(new T.TubeGeometry(c, 64, 3.5, 9, false), 0xb9702f); S.ball(12, 42, 3.9, 0xd99a4e, -2, 1, 1, 1, 10); S.ball(36, 42, 3.9, 0xd99a4e, 2.5, 1, 1, 1, 10); [0.07, 0.17, 0.27, 0.35, 0.44, 0.56, 0.65, 0.73, 0.83, 0.93].forEach(function (u, i) { var q = c.getPointAt(u); S.add(new T.BoxGeometry(1.7, 1.7, 1.3).rotateZ(i).translate(q.x + (i % 2 ? 0.8 : -0.8), q.y, q.z + 3.5), WHITE, 0); }); });
  make('k-baton', 0, 0, function (S) { S.spin(24, 24, -38, function () { S.add(new T.CylinderGeometry(5.7, 5.7, 41, 20).rotateZ(PI / 2).translate(0, 24, 0), 0xff8c21); [[-20.5, 1], [20.5, -1]].forEach(function (q) { S.add(new T.TorusGeometry(4.8, 1.2, 8, 20).rotateY(PI / 2).translate(q[0], 24, 0), 0xe57510); S.add(new T.CylinderGeometry(4.5, 4.5, 0.6, 18).rotateZ(PI / 2).translate(q[0] + q[1] * -0.3, 24, 0), 0xa94d00, 0); }); [-10, 10].forEach(function (x) { S.add(new T.CylinderGeometry(6, 6, 8, 20).rotateZ(PI / 2).translate(x, 24, 0), WHITE); }); }); S.rope('M6 20l-4-4M12.5 13l-1.5-6M44 31l3 4', 0.9, SUN, 0, 6); });
  make('k-atlas', -0.1, 0, function (S) { S.puff('M6 13Q15 8 24 13Q33 8 42 13V43.500Q33 38.5 24 43.500Q15 38.5 6 43.500Z', 5, 0x1fb8ae, 0, 1.4, function (x) { return Math.abs(x) * 0.15; }); S.rope('M24 14V42.5', 0.8, 0x118279, 2.6); S.puff('M9.5 20q5.5-5 10 0t-2 8-7-2ZM29.5 24q5.5-6 9 0t-3 9-6-3Z', 1.8, 0xa6f09a, 4.2, 0.6); S.rope('M6 21Q5 2.5 24 2.500T42 21', 1.9, SUN, 0, 9); S.rect(1, 16, 9, 15, 11, 0xff8c21, 1, 3.5, 3); S.rect(38, 16, 9, 15, 11, 0xff8c21, 1, 3.5, 3); });
  make('k-belt', -0.1, 0, function (S) { S.rope('M12 33Q3 24 14 15.500Q26 8 35 18Q42 27 32 33.500Q23 38 21 28', 3.2, 0x8a5a34, function (x, y) { return y > 27 && x > 18 ? 3 : 0; }, 9); S.rope('M12.5 31Q5.5 24 15 16.500Q26 10.5 33.5 18.500Q38.5 26 31.5 31.5', 0.5, 0xd9a86a, 3.1, 5); S.puff('M2.5 26H19.500V43H2.500Z', 5, SUN, 2, 1.6, null, 'M7.5 31V38H14.500V31Z'); S.rope('M5 34.500H14', 1.1, 0xdba100, 4.3); S.puff('M36 41l4-6 4 6-4 5Z', 2.5, 0xdfeaf7, 0, 0.9); S.puff('M40 7.500q7-1 6 7-8 0-6-7Z', 2.5, 0x5b3216, 0, 0.9); });
  make('k-mirror', -0.2, 0, function (S) { S.rope('M24 34V43', 3.8, 0xff5fa2, 0, 12); S.ball(24, 18, 17, 0xff5fa2, 0, 1, 1, 0.28, 28); S.disc(24, 18, 12.5, 1.2, 0xbfeaff, 4.6, 0.4, 28); S.ring(24, 18, 12.7, 1.1, 0xff9cc6, 4.5); S.rope('M16 11.500q2.5-3.5 6-4.5', 0.9, WHITE, 5.4); S.dot(20, 17, 1.7, INK, 5.3); S.rope('M26.5 17q2-1.5 4 0', 0.8, INK, 5.4, 5); S.rope('M18.5 21.500q5.5 5.5 11 0', 0.8, INK, 5.4, 5); });
  make('k-rain', 0, 0, function (S) { S.pot(24, [[12, 14], [13.5, 16], [13.5, 41], [12, 45], [0, 45]], 0xd8f0fa, 0, 28); S.pot(24, [[13.5, 7], [15.5, 8], [15.5, 14], [14, 15], [0, 15]], WOOD, 0, 28); S.pot(24, [[0, 6.9], [13.6, 7]], 0xe0ae72, 0, 28); S.puff('M24 17.500Q33 28.5 33 34Q33 42.5 24 42.500T15 34Q15 28.5 24 17.500Z', 6, 0x3aa7e8, 13, 2.7); eyes(S, 21, 27.5, 33, 1.7, 15.8); S.rope('M21.5 37q2.7 2.2 5.4 0', 0.7, INK, 16, 5); S.rope('M14.5 20V37', 0.8, WHITE, 10.3, 5); S.spin(32, 7, 10, function () { S.rect(26, 2.5, 13, 8.5, 1, WHITE, 12, 0.5, 0.3); S.rope('M29 6H36M29 8.500H34', 0.4, 0x8b90a3, 12.6, 5); }); });
  make('k-frog', 0, 0, function (S) { S.ball(24, 30, 18, 0x4cc454, 0, 1.12, 0.75, 0.85, 26); S.ball(24, 34.5, 13, 0xa6e89a, 6.5, 1, 0.62, 0.75, 18); [13.5, 34.5].forEach(function (x, i) { S.ball(x, 15.5, 7.3, 0x4cc454, 1, 1, 1, 0.95, 16); S.ball(x, 15, 5, WHITE, 5, 1, 1, 0.7, 14); S.dot(x + (i ? -0.8 : 0.8), 15.5, 2.3, INK, 8.2); }); S.rope('M13 27.500Q24 36 35 27.5', 1, INK, function (x, y) { return 16.3 - Math.abs(x - 24) * 0.33; }); S.ball(9.5, 27, 2.5, 0xff9dc0, 11, 1, 0.8, 0.5, 8); S.ball(38.5, 27, 2.5, 0xff9dc0, 11, 1, 0.8, 0.5, 8); [[8, 41], [40, 41]].forEach(function (q) { S.ball(q[0], q[1], 5, 0x3aa845, 8, 1.3, 0.55, 1, 12); }); });
  make('k-spinner', -0.2, 0, function (S) { [0, 120, 240].forEach(function (a, i) { S.spin(24, 27, a, function () { S.rect(18, 7, 12, 20, 6, 0x3380e6, 0, 3, 2); S.disc(24, 11.5, 9, 7, 0x3380e6, 0, 2.5, 24); S.disc(24, 11.5, 5, 2.5, [SUN, 0xff5470, 0x5fe0c8][i], 3.5, 0.9, 18); }); }); S.disc(24, 27, 6.5, 9.5, WHITE, 0, 2, 22); S.disc(24, 27, 3, 1.2, STEEL, 5, 0.4, 14); });
  make('k-water', 0, 0, function (S) { S.pot(24, [[6.5, 11], [8, 12.5], [12, 20], [12.3, 24]], 0x9be4fb, 0, 26); S.pot(24, [[12, 36], [12.3, 37], [12.3, 43], [10.5, 45.5], [0, 45.5]], 0x6fd3f4, 0, 26); S.pot(24, [[12.3, 23.5], [12.7, 24], [12.7, 36], [12.3, 36.5]], WHITE, 0, 26); S.pot(24, [[0, 2.5], [6, 2.5], [7, 3.5], [7, 11], [6, 12]], 0x3380e6, 0, 20); S.puff('M24 25Q28.5 30 28.5 32Q28.5 35.5 24 35.500T19.5 32Q19.5 30 24 25Z', 2, 0x3380e6, 12.8, 0.8); S.rope('M17.5 16l-3 6', 0.9, WHITE, 8.5, 6); });
  make('k-gum', -0.25, 0, function (S) { S.spin(24, 26, -14, function () { S.rect(5.5, 16, 31, 27, 10, 0xff74b1, 0, 3, 2); S.rect(5.5, 25, 31, 9, 10.5, WHITE, 0, 0.5, 0.8); S.rect(10, 7, 8, 16, 3.5, STEEL, 0, 1, 0.8); S.rect(21, 4.5, 8, 16, 3.5, 0xdfe6f0, 0.5, 1, 0.8); S.rope('M12 29.500H30', 1.1, 0xff74b1, 5.2); }); S.ball(38, 13, 8.5, 0xff9dc0, 6, 1, 1, 1, 20); S.ball(35, 9.5, 1.9, WHITE, 13.2, 1.2, 0.8, 0.4, 8); });
  function book(S, cover, mark) { S.rect(8, 4, 33, 40, 2.2, cover, 5, 3, 0.9); S.rect(8, 4, 33, 40, 2.2, cover, -5, 3, 0.9); S.rect(7, 4, 5, 40, 12.2, cover, 0, 2.4, 2); S.box(9.5, 5.5, 30, 37, 8, 0xfff8e8, 0); [-2.4, 0, 2.4].forEach(function (z) { S.box(39.450, 6, 0.2, 36, 0.5, 0xc9cdd8, z); S.box(10, 5.4, 29, 0.2, 0.5, 0xc9cdd8, z); }); S.rope('M14 5V43', 0.5, F.shade(cover, 0.6), 6.1, 5); mark(); }
  make('k-book', -0.45, 0.06, function (S) { book(S, 0x3380e6, function () { S.puff(star(27, 19, 8.5), 2, SUN, 6.7, 0.8); S.rope('M19 34.500H35', 1.1, WHITE, 6.3); }); });
  make('book', -0.45, 0.06, function (S) { book(S, 0x3380e6, function () { S.rect(18.5, 11, 18, 12, 1.4, SUN, 6.4, 1.5, 0.4); S.rope('M22 17H33', 0.9, INK, 7.2); S.rect(30, 24, 4, 21.5, 1, 0xea4335, 0, 0.3, 0.2); }); });
  function comic(S, col, mark) { S.rect(8, 3.5, 33, 41, 1, 0xfffaf0, -1.5, 1, 0.3); S.rect(7.5, 3.5, 32, 41, 1.4, col, 0, 1.2, 0.4); S.rope('M8 6V42', 1.2, F.shade(col, 0.75), 0, 6); mark(); }
  make('k-comic', -0.3, 0, function (S) { S.spin(24, 24, -7, function () { comic(S, SUN, function () { S.rect(12, 7, 24, 7.5, 1.2, 0xea4335, 1, 1, 0.4); S.puff('M24 16L27.5 22.500L35.5 20L32 27L38.5 31.500L30.5 32.500L30.5 41L24 36L17.5 41L17.5 32.500L9.5 31.500L16 27L12.5 20L20.5 22.500Z', 2, 0xff8c21, 1.5, 0.6); S.rope('M24 23V29.500M24 33.500v.1', 1.3, WHITE, 2.7); }); }); });
  make('comicbook', -0.3, 0, function (S) { S.spin(24, 24, -5, function () { comic(S, SUN, function () { S.rect(7.5, 3.5, 32, 9.5, 1.8, 0xea4335, 0.2, 1, 0.4); S.rope('M12 8.300H27M32 8.300H35.5', 1.1, WHITE, 1.3); S.puff('M24 13.500L28 21L36 16L33.5 25L40 29.500L32 31.500L33.5 40.500L25.5 35L19 42.500L18 34L9.5 34L15 27L9 19.500L18.5 21Z', 2, WHITE, 1.5, 0.6); S.rope('M19.5 23.500L22 32L24.5 26L27 32L29.5 23.5', 1.1, 0xea4335, 2.8); }); }); });
  make('k-stickers', -0.2, 0, function (S) { S.puff('M5.5 4.500H42.500V32L32 44.500H5.500Z', 1.6, 0xf4efe6, 0, 0.5); S.puff('M42.5 32H33.500Q32 32 32 34V44.500Z', 2.2, 0xc3c9d8, 1.2, 0.7); S.puff(star(16, 15, 8.3), 2, SUN, 1.5, 0.8); S.puff(heart(31.5, 16, 0.85), 2, 0xff5470, 1.5, 0.8); S.disc(16, 32.5, 7, 2, 0x5fe0c8, 1.5, 0.8, 24); eyes(S, 13.5, 18.5, 31, 1.1, 2.7); S.rope('M13 34q3 2.7 6 0', 0.6, INK, 2.8, 5); });

  // ---------- from art-games.js ----------
  make('jump', -0.22, 0.05, function (S) { S.puff('M24 2.500L43 21.500H31.500V34.500H16.500V21.500H5Z', 10, 0x8e52d6, 0, 3); S.rect(12.5, 38, 23, 7.5, 10, 0x8e52d6, 0, 2, 2.2); });
  make('spin', -0.15, 0, function (S) { S.rope('M39 27.500Q37 41 24 41Q8.5 40 8 25Q9 10 23 9L31 11', 3.9, 0xff5fa2, 0, 10); S.puff('M27 2L46 9.500L31.5 24Z', 8, 0xff5fa2, 0, 2.6); });
  make('disguise', -0.12, 0, function (S) { [14.5, 33.5].forEach(function (x) { S.ring(x, 18, 7.3, 1.5, INK, 3); S.disc(x, 18, 6.5, 0.6, 0xe6f5ff, 2.5, 0.2, 22); S.rope('M' + (x - 3) + ' 16.500l3.5-3.5', 0.7, WHITE, 3.3, 5); }); S.rope('M21.5 17Q24 14.5 26.5 17', 1.4, INK, 3.5); S.rope('M8 16L2.5 13M40 16L45.5 13', 1.3, INK, function (x) { return Math.abs(x - 24) > 17 ? -2 : 3; }); S.rope('M8 7.500Q14 3.5 20 7.500M28 7.500Q34 3.5 40 7.5', 1.9, 0x5b3216, 4); S.ball(24, 25.5, 5.2, 0xffb48a, 6, 1, 0.95, 1.1, 16); S.ball(24, 20.5, 3, 0xffb48a, 5, 0.9, 1.5, 1, 12); S.ball(20, 27.5, 2.3, 0xf59d70, 5.5, 1, 0.9, 1, 10); S.ball(28, 27.5, 2.3, 0xf59d70, 5.5, 1, 0.9, 1, 10); S.puff('M24 31Q17 26.5 7 32Q3.5 34 3 38Q8 36.5 12 38.500Q19 40 24 35.500Q29 40 36 38.500Q40 36.5 45 38Q44.5 34 41 32Q31 26.5 24 31Z', 6, 0x5b3216, 5, 2.2); });
  make('bowl', 0, 0.12, function (S) { S.rope('M26 24L41 3.5', 2, WOOD, -3, 9); S.ball(41, 3.7, 2.6, WOOD, -3, 1, 1, 1, 10); S.pot(24, [[19.5, 22.5], [21, 22], [21.3, 23.5], [20.5, 31], [16, 39.5], [10, 43.5], [9, 45.5], [0, 45.5]], 0x5fcdf5, 0, 32, 0.85); S.pot(24, [[0, 23], [19.7, 24]], 0xffe0a8, 0, 28, 0.85); [[14, 22, 5, 4], [24, 20.5, 7, 0], [33, 22, 5, 4], [20, 23, 5, 9], [29, 23, 4.5, 9]].forEach(function (q) { S.ball(q[0], q[1], q[2], 0xffe0a8, q[3], 1.1, 0.6, 0.9, 12); }); S.pot(24, [[21, 26.5], [21.3, 27], [20.8, 30], [20.3, 30.5]], 0xdff6ff, 0, 32, 0.85); });
  make('berry', 0, 0, function (S) { var g = new T.SphereGeometry(1, 26, 20), p = g.attributes.position, i, y, k; for (i = 0; i < p.count; i++) { y = p.getY(i); k = 0.6 + 0.4 * Math.min(1, (y + 1.15) / 1.05) + (y > 0.2 ? 0.04 : 0); p.setXYZ(i, p.getX(i) * 18 * k, 18 + (y < 0 ? y * 16.5 : y * 15), p.getZ(i) * 15 * k); } S.add(smooth(g, 0.3), 0xff4d62); [[17, 24], [31, 24], [24, 28], [13, 29], [35, 29], [19, 34], [29, 34], [24, 39]].forEach(function (q) { var dx = (q[0] - 24) / 18, t = (q[1] - 30) / 16; S.ball(q[0], q[1], 1.150, 0xffe58a, 15 * Math.sqrt(Math.max(0.1, 1 - dx * dx * 1.2 - t * t * 0.8)) * (t > 0.3 ? 0.9 : 1) + 0.2, 0.8, 1.2, 0.6, 7); }); for (i = 0; i < 7; i++) (function (a) { S.add(new T.SphereGeometry(5.2, 10, 7).scale(0.55, 0.2, 1.5).translate(0, 0, 6.5).rotateX(0.35).rotateY(a).translate(0, 34, 0), i % 2 ? 0x4cc454 : 0x3aa845); })(i / 7 * 2 * PI + 0.45); S.rope('M24 14Q23 8 26 4', 1.5, 0x2a8036, 0, 8); });
  make('cream', 0, 0, function (S) { var l = [], i, a, c, g, p, j, k, q, u, n; for (i = 0; i <= 90; i++) { u = i / 90; a = u * 7.3 * PI; l.push(new T.Vector3(Math.cos(a) * 13 * Math.pow(1 - u, 0.9) + 1.5 * u, 7.5 + 30 * u, Math.sin(a) * 11 * Math.pow(1 - u, 0.9))); } c = new T.CatmullRomCurve3(l); g = new T.TubeGeometry(c, 110, 1, 9, false); p = g.attributes.position; for (i = 0; i <= 110; i++) { q = c.getPointAt(i / 110); k = 7 * Math.pow(1 - i / 110, 0.65) + 1.3; for (j = 0; j <= 9; j++) { n = i * 10 + j; p.setXYZ(n, q.x + (p.getX(n) - q.x) * k, q.y + (p.getY(n) - q.y) * k * 0.85, q.z + (p.getZ(n) - q.z) * k); } } S.add(g, function (x, y, z, ny) { return F.mix(0x94a8d0, WHITE, 0.55 + ny * 0.5); }); S.rope('M25.5 9Q26 5 29 2.5', 1.3, WHITE, 0, 8); });
  make('drops', 0, 0, function (S) { S.puff('M24 2.500Q31 14 24 19Q17 14 24 2.500Z', 6, 0x5fcdf5, 0, 2.4); S.puff('M5 13Q17 18 14.5 25Q6 25.5 5 13Z', 6, 0x5fcdf5, 0, 2.4); S.puff('M43 13Q31 18 33.5 25Q42 25.5 43 13Z', 6, 0x5fcdf5, 0, 2.4); S.ball(22.5, 13.5, 1, WHITE, 3, 1, 1.5, 0.5, 8); S.ball(10, 20.5, 0.9, WHITE, 3, 1, 1.3, 0.5, 8); S.ball(37.5, 20.5, 0.9, WHITE, 3, 1, 1.3, 0.5, 8); });
})();

;/* Future Leaders in 3D: what people put on. P3.hat (ten hats) and P3.extra (glasses, headphones, goggles; apron, camera, whistle, phone).
   A hat is made for the hair it sits on: HAIRDO says how big that hair is, so no curl comes through. people.js then moves and grows every hat by the drawing's own
   numbers (LRPG_ART.hatFit); wrap() takes that back out, so the sizes here are the real ones on the head. Head middle 0, 0, 0; the crown of a bald head is at y 75. */
(function () {
  var T = window.THREE, F = window.F, P3 = window.P3; if (!P3) return;
  var A = window.LRPG_ART, WHITE = 0xffffff, INK = 0x2a2138, SUN = 0xffd23e, STEEL = 0xc9cdd8, PI = Math.PI;
  // w, d: half width and depth where the hat's edge goes around; z: how far back its middle is; y: height of the edge in front; side, back: the same there; h: how high a round hat must go; top(r): where a hat lies that stands ON the hair, r from the middle
  var HAIRDO = {
    buzz: {w: 71, d: 70, z: 0, y: 47, side: 34, back: 14, h: 87, A: 71, B: 70, C: 10},
    'curly-short': {w: 95, d: 91, z: -6, y: 52, side: 34, back: 6, h: 114, A: 92, B: 94, C: 10},
    'straight-short': {w: 81, d: 79, z: 0, y: 50, side: 36, back: 14, h: 97, A: 78, B: 82, C: 10},
    'straight-long': {w: 82, d: 78, z: -2, y: 47, side: 38, back: 20, h: 95, A: 78, B: 78, C: 10},
    braids: {w: 79, d: 77, z: 0, y: 48, side: 34, back: 14, h: 92, A: 76, B: 76, C: 10},
    bun: {w: 75, d: 74, z: 0, y: 47, side: 34, back: 14, h: 90, A: 72, B: 72, C: 10},
    hijab: {w: 80, d: 74, z: -4, y: 60, side: 44, back: 20, h: 103, A: 80, B: 86, C: 8},
    afro: {w: 91, d: 87, z: -15, y: 86, side: 80, back: 70, h: 139, A: 95, B: 88, C: 40}
  };
  HAIRDO['curly-long'] = HAIRDO['curly-short'];
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function room(look) { var h = look && look.hair; return HAIRDO[has(HAIRDO, h) ? h : h === 'cap' || !h ? 'buzz' : 'curly-short']; }
  function top(H, r) { return H.C + H.B * Math.sqrt(Math.max(0, 1 - r * r / H.A / H.A)); }
  function wrap(o, look) { var m = /translate\(0 ([-\d.]+)\) translate\(120 70\) scale\(([\d.]+)\)/.exec(A.hatFit ? A.hatFit(look && look.hair) : ''), s = m ? +m[2] : 1, up = m ? -m[1] : 0, g = new T.Group(); g.add(o); g.scale.setScalar(1 / s); g.position.y = -(up + 46 * (1 - s)) / s; return g; }

  // ---- sheets that go around the head. a: 0 in front, going toward +x ----
  function sheet(nu, nv, fn, open) {
    var g = new T.BufferGeometry(), p = [], ix = [], i, j, q, w = nu + 1, a, b; for (j = 0; j <= nv; j++) for (i = 0; i <= nu; i++) { q = fn(i / nu, j / nv, i, j); p.push(q[0], q[1], q[2]); } for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) { a = j * w + i; b = a + w; ix.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); var n = g.attributes.normal, k, x, y, z; if (!open) for (j = 0; j <= nv; j++) { a = j * w; b = a + nu; x = n.getX(a) + n.getX(b); y = n.getY(a) + n.getY(b); z = n.getZ(a) + n.getZ(b); k = Math.sqrt(x * x + y * y + z * z) || 1; n.setXYZ(a, x / k, y / k, z / k); n.setXYZ(b, x / k, y / k, z / k); } return g;
  }
  function rim(H, a) { var c = Math.cos(a); return c > 0 ? H.side + (H.y - H.side) * c * c : H.side + (H.back - H.side) * c * c; }
  // a ribbon around the hat: prof [[out, up]...] from the lowest point up. mod(a, j) → [more out, more up]
  function around(S, H, prof, color, n, mod) { S.add(sheet(n || 48, prof.length - 1, function (u, v, i, j) { var a = u * 2 * PI - PI, q = prof[j], m = mod ? mod(a, j) : [0, 0], o = q[0] + (m[0] || 0); return [Math.sin(a) * (H.w + o), rim(H, a) + q[1] + (m[1] || 0), Math.cos(a) * (H.d + o) + H.z]; }), color); }
  function roll(h, t, y0) { y0 = y0 || 0; return [[-3, y0], [t * 0.7, y0 + 0.3], [t, y0 + h * 0.16], [t * 1.15, y0 + h * 0.5], [t, y0 + h * 0.84], [t * 0.6, y0 + h - 0.3], [-3, y0 + h]]; }
  // the round part. color(a, v) with v 0 at the edge and 1 on top
  function dome(S, H, h, color, n, m, bend) {
    var g; n = n || 48; m = m || 12; g = sheet(n, m, function (u, v) { var a = u * 2 * PI - PI, f = v * PI / 2, r = Math.pow(Math.cos(f), 0.78), y0 = rim(H, a), q = [Math.sin(a) * H.w * r, y0 + (h - y0) * Math.sin(f), Math.cos(a) * H.d * r + H.z]; return bend ? bend(q, a, v) : q; });
    g = g.toNonIndexed(); var i = 0, l = [], q, j, tri; for (j = 0; j < m; j++) for (q = 0; q < n; q++) for (tri = 0; tri < 6; tri++) l.push([(q + 0.5) / n * 2 * PI - PI, (j + 0.5) / m]);
    if (typeof color === 'function') { S.add(g, function (x, y, z, ny) { var c = l[i++], k = color(c[0], c[1]); return F.mix(F.mix(k, F.shade(k, 0.6), Math.max(0, 0.35 - ny) * 0.7), WHITE, Math.max(0, ny - 0.4) * 0.16); }); } else S.add(g, color);
  }
  // puts what fn makes (around 0, 0, facing us) on the hat: angle a, height y, how far out
  function on(H, a, r, y, tip) { return new T.Matrix4().makeRotationY(a).premultiply(new T.Matrix4().makeTranslation(Math.sin(a) * (H.w * r), y, Math.cos(a) * (H.d * r) + H.z)).multiply(new T.Matrix4().makeRotationX(tip || 0)); }
  function hat(name, fn) { P3.hat[name] = function (look) { var S = P3.soft(0, 0), H = room(look), g = new T.Group(); fn(S, H, g, look || {}); g.add(S.mesh(0, 0, F.mat)); return wrap(g, look); }; }
  function stuck(S, m, fn) { var Q = P3.soft(0, 0), g; fn(Q); g = Q.mesh(0, 0, F.mat).geometry; g.applyMatrix4(m); var c = g.attributes.color, i = 0, t = new T.Color(); S.add(g, function () { t.setRGB(c.getX(i), c.getY(i), c.getZ(i)); i++; return t.getHex(); }); }

  hat('headband', function (S, H, g, look) {
    var B = {w: H.w - 2, d: H.d - 1, z: H.z, y: H.y + 2, side: H.side - 2, back: H.back}; if (look.hair === 'afro') B = {w: 84, d: 76, z: -8, y: 60, side: 44, back: 20};
    around(S, B, roll(19, 4.5, -7), 0xff4d62); around(S, B, [[5, 0], [6.2, 0.6], [6.2, 5], [5, 5.6]], WHITE);
    var x = B.w + 3, y = -(B.side + 2); stuck(S, new T.Matrix4().makeTranslation(x, -y, B.z + 6), function (Q) { Q.ball(0, 0, 8, 0xff4d62, 0, 0.9, 1, 1); Q.puff('M-2 -7Q14 -12 25 2L13 5L8 -1Z', 5, 0xff4d62, 2, 1.8); Q.puff('M-4 3Q10 6 19 22Q9 27 -2 20Z', 5, 0xe23a50, 0, 1.8); });
  });
  hat('cap', function (S, H) {
    dome(S, H, H.h, function (a) { return Math.abs(a) < 0.72 ? WHITE : 0x3380e6; }, 52, 12); [0.72, -0.72, 1.7, -1.7, 2.55, -2.55].forEach(function (a) { seam(S, H, H.h, a, 0x1d58ad); }); S.ball(0, -H.h - 1, 7, 0xea4335, H.z, 1, 0.7, 1);
    around(S, H, roll(9, 2.5, -4), 0x2a6fd0); visor(S, H, 0xea4335, 0xb82a22, 46, 1.45);
    stuck(S, on(H, 0, 0.93, H.y + (H.h - H.y) * 0.47, -0.36), function (Q) { Q.puff(P3.soft.star(0, 0, 14.5), 5, SUN, 2.5, 2); });
  });
  function seam(S, H, h, a, c) { var l = [], i, f, r, y0 = rim(H, a); for (i = 0; i <= 8; i++) { f = i / 8 * PI / 2; r = Math.pow(Math.cos(f), 0.78); l.push(new T.Vector3(Math.sin(a) * H.w * r, y0 + (h - y0) * Math.sin(f), Math.cos(a) * H.d * r + H.z)); } S.add(new T.TubeGeometry(new T.CatmullRomCurve3(l), 12, 1.1, 5, false), c); }
  function visor(S, H, c, under, long, wide) { // a brim in front: over, then back under
    S.add(sheet(28, 9, function (u, v, i, j) { var e = (u - 0.5) * 2, a = e * wide, k = Math.sqrt(Math.max(0, 1 - e * e)), w = j < 5 ? j / 4 : (9 - j) / 4, l = long * k * w, y = rim(H, a) + 1 - l * 0.33 - 5 * e * e * w + (j < 5 ? 2.2 : -2.2) * (w > 0.98 ? 0.4 : 1); return [Math.sin(a) * (H.w + 0.5) * (1 + l * 0.0035), y, Math.cos(a) * (H.d + 0.5) + H.z + l]; }, true), function (x, y, z, ny) { return ny < -0.1 ? under : F.mix(c, WHITE, Math.max(0, ny - 0.3) * 0.15); });
  }
  hat('beanie', function (S, H) {
    var h = H.h + 5; dome(S, H, h, function (a, v) { return v > 0.34 && v < 0.52 ? SUN : 0x1fb8ae; }, 44, 14, function (q, a) { var k = 1 + 0.012 * Math.cos(a * 22); q[0] *= k; q[2] = (q[2] - H.z) * k + H.z; return q; });
    around(S, H, roll(25, 6.5, -8), 0xff8c21, 72, function (a) { return [Math.cos(a * 24) * 1.6, 0]; });
    var i, y, a, r; S.ball(0, -h - 6, 14, WHITE, H.z, 1, 1, 1, 14); for (i = 0; i < 20; i++) { y = 1 - 2 * (i + 0.5) / 20; a = i * 2.39996; r = Math.sqrt(1 - y * y); S.ball(Math.sin(a) * r * 14, -h - 6 - y * 13, 5, i % 3 ? WHITE : 0xe4e9f4, Math.cos(a) * r * 14 + H.z, 1.1, 1.1, 1.1, 6); }
  });
  hat('party', function (S, H, g, look) { // stands on top of the hair, a little tipped, with a string under the chin
    var r = look.hair === 'afro' ? 42 : 47, y = top(H, r) - 3, h = Math.min(80, 154 - y), m = new T.Matrix4().makeTranslation(5, y, H.z + 3).multiply(new T.Matrix4().makeRotationZ(-0.13));
    var g1 = sheet(40, 10, function (u, v) { var a = u * 2 * PI - PI, k = r * (1 - v) + 1.5; return [Math.sin(a) * k, v * h, Math.cos(a) * k]; }).toNonIndexed(), i = 0; g1.applyMatrix4(m);
    S.add(g1, function (x, yy, z, ny) { var t = Math.floor(i++ / 6), row = Math.floor(t / 40), c = row === 3 || row === 4 ? SUN : row === 8 ? 0x5fe0c8 : 0xff5fa2; return F.mix(c, F.shade(c, 0.7), Math.max(0, 0.2 - x / 90 - z / 200)); });
    [[-0.6, 0.13, 0], [0.05, 0.16, 1], [0.68, 0.13, 0], [1.4, 0.15, 1], [-1.4, 0.15, 1], [2.3, 0.14, 0], [-2.3, 0.14, 0], [3.1, 0.16, 1], [-0.25, 0.63, 1], [0.5, 0.68, 0]].forEach(function (q) { var k = r * (1 - q[1]) + 2; stuck(S, m.clone().multiply(new T.Matrix4().makeRotationY(q[0])).multiply(new T.Matrix4().makeTranslation(0, q[1] * h, k)).multiply(new T.Matrix4().makeRotationX(-0.52)), function (Q) { Q.ball(0, 0, 5, q[2] ? WHITE : 0x5fe0c8, 0, 1, 1, 0.35, 10); }); });
    S.add(new T.TorusGeometry(r + 1, 3, 7, 36).rotateX(PI / 2).applyMatrix4(m), 0xff9cc6);
    for (i = 0; i < 14; i++) { var yy = 1 - 2 * (i + 0.5) / 14, a = i * 2.39996, s = Math.sqrt(1 - yy * yy), v = new T.Vector3(s * Math.sin(a), yy, s * Math.cos(a)); S.add(new T.ConeGeometry(4.5, 19, 5).translate(0, 7, 0).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v)).translate(0, h + 4, 0).applyMatrix4(m), i % 2 ? 0x5fe0c8 : 0x3cc9ae); }
    if (look.hair !== 'hijab') [-1, 1].forEach(function (q) { var w = look.hair === 'buzz' || !look.hair || look.hair === 'cap' ? 71 : 74; S.add(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(q * w, 22, 14), new T.Vector3(q * w, -8, 16), new T.Vector3(q * 60, -40, 20), new T.Vector3(q * 34, -64, 26), new T.Vector3(0, -72, 28)]), 14, 1.2, 5, false), 0x7d7592); });
  });
  function flower(S, m, s, col) { stuck(S, m, function (Q) { for (var i = 0; i < 5; i++) { var a = i * 1.2566 - 1.57; Q.ball(11 * s * Math.cos(a), 11 * s * Math.sin(a), 9 * s, col, 1, 1, 1, 0.5, 8); } Q.ball(0, 0, 7 * s, SUN, 3.5 * s, 1, 1, 0.7, 9); }); }
  hat('flowers', function (S, H, g, look) {
    var B = {w: H.w - 3, d: H.d - 2, z: H.z, y: H.y + 8, side: H.side - 2, back: H.back + 6}; if (look.hair === 'afro') B = {w: 88, d: 80, z: -10, y: 70, side: 52, back: 30};
    around(S, B, roll(8, 4, -4), 0x41b04b, 36);
    for (var i = 0; i < 18; i++) { var a = i / 18 * 2 * PI + 0.17, s = i % 2 ? 1 : -1; S.add(new T.SphereGeometry(8, 6, 4).scale(0.6, 1.2, 0.25).translate(0, 7, 0).applyMatrix4(on(B, a, 1.06, rim(B, a), 0.3).multiply(new T.Matrix4().makeRotationZ(s * 1.05))), i % 3 ? 0x4cc454 : 0x6bd96f); }
    [[0, 1.25, 0xff5470], [0.62, 1, 0xb981ec], [-0.62, 1, WHITE], [1.22, 0.9, 0xff8c21], [-1.22, 0.9, 0xff74b1], [2.05, 0.95, WHITE], [-2.05, 0.95, 0xb981ec], [PI, 1.1, 0xff5470]].forEach(function (q) { flower(S, on(B, q[0], 1.07, rim(B, q[0]) + 3, -0.12), q[1], q[2]); });
  });
  hat('chef', function (S, H) {
    var h = 38, i, a, R = H.w * 0.66, Y = Math.min(Math.max(H.y + h + 10, H.h - 8), 118); around(S, H, [[-3, -6], [2.5, -5.7], [3.5, -3], [4.5, h * 0.6], [5.5, h], [3, h + 3], [-4, h + 4]], WHITE, 48, function (a, j) { return [Math.cos(a * 14) * 0.7, j > 2 ? (H.y - rim(H, a)) * [0, 0, 0, 0.5, 0.86, 0.9, 0.95][j] : 0]; }); around(S, H, [[3.4, 1], [5, 1.6], [5.2, 6.4], [3.6, 7]], 0xea4335);
    S.ball(0, -Y - 8, H.w * 0.74, WHITE, H.z, 1, 0.62, 0.95, 20); for (i = 0; i < 7; i++) { a = i / 7 * 2 * PI + 0.25; S.ball(Math.sin(a) * R, -Y - (i % 2 ? 4 : 10), 31 + (i % 3) * 2, i % 2 ? 0xf4f7fd : WHITE, Math.cos(a) * R * 0.92 + H.z, 1, 0.92, 1, 14); }
    S.ball(4, -Y - 22, 32, WHITE, H.z, 1.1, 0.8, 1.05, 16);
  });
  hat('cowboy', function (S, H) {
    var h = H.h + 14; dome(S, H, h, 0xb9763d, 40, 14, function (q, a, v) { var k = Math.max(0, (v - 0.3) / 0.7), x = q[0]; q[1] -= 17 * k * Math.exp(-x * x / 340); q[0] *= 1 + 0.05 * k; if (q[2] > H.z) q[2] -= 5 * k * Math.exp(-(Math.abs(x) - 30) * (Math.abs(x) - 30) / 300); return q; });
    around(S, H, [[1, 1], [3.5, 1.5], [3.5, 13], [1, 14]], 0xea4335); around(S, H, [[-4, -13], [0, -12], [1, 3]], 0xb9763d); var L = Math.max(32, 116 - H.w);
    function edge(a, v) { var s = Math.abs(Math.sin(a)); return [v * (L * (0.62 + 0.38 * s)) - 1, -5 + 30 * Math.pow(s, 2.4) * v * v - 17 * v * (1 - s) * (Math.cos(a) > 0 ? 1 : 0.5)]; }
    S.add(sheet(56, 11, function (u, v, i, j) { var a = u * 2 * PI - PI, w = j < 6 ? j / 5 : (11 - j) / 5, q = edge(a, w), t = j < 6 ? 2.6 : -2.6; if (w > 0.98) t *= 0.55; return [Math.sin(a) * (H.w + q[0]), rim(H, a) * 0.5 + H.side * 0.25 + H.y * 0.25 + q[1] + t, Math.cos(a) * (H.d + q[0]) + H.z]; }), function (x, y, z, ny) { return ny < -0.05 ? 0x8a5a34 : F.mix(0xc98a4d, 0xe0a868, Math.max(0, ny - 0.5) * 0.6); });
    stuck(S, on(H, 0, 1.05, H.y + 9, -0.1), function (Q) { Q.puff(P3.soft.star(0, 0, 10), 4, SUN, 1, 1.6); });
  });
  hat('propeller', function (S, H, g) {
    var h = H.h; dome(S, H, h, function (a) { var k = Math.floor((a + PI / 6 + 2 * PI) / (PI / 3)) % 6; return [SUN, 0x3380e6, SUN, 0x4cc454, SUN, 0xea4335][k]; }, 48, 12); around(S, H, roll(13, 3.5, -5), 0x4cc454);
    S.pot(0, [[2.6, -h - 22], [2.6, -h + 3]], STEEL, H.z, 8); S.ball(0, -h, 7, 0xea4335, H.z, 1, 0.6, 1);
    [[1, 0x5fe0c8], [-1, 0xff5470]].forEach(function (q) { S.add(new T.SphereGeometry(1, 18, 10).scale(33, 2.6, 11).rotateX(q[0] * 0.55).translate(q[0] * 34, h + 21, H.z).applyMatrix4(new T.Matrix4().makeTranslation(0, 0, H.z).multiply(new T.Matrix4().makeRotationY(-0.35)).multiply(new T.Matrix4().makeTranslation(0, 0, -H.z))), q[1]); }); S.ball(0, -h - 22, 6.5, WHITE, H.z, 1, 1, 1, 12);
  });
  hat('crown', function (S, H, g, look) { // paper, crayon and tape
    var B = look.hair === 'afro' ? {w: 88, d: 82, z: -13, y: 87, side: 83, back: 78} : {w: H.w + 1, d: H.d + 1, z: H.z, y: H.y + 2, side: H.side + 4, back: H.back + 14}, N = 8, n = N * 6, tall = 42;
    function tip(a) { var t = ((a / (2 * PI) * N + 2 * N) % 1), k = Math.abs(t - 0.5) * 2; return 26 + tall * k; } // a point in front, and all around
    var g1 = sheet(n, 7, function (u, v, i, j) { var a = u * 2 * PI - PI, w = [0, 0.33, 0.66, 1, 1, 0.66, 0.33, 0][j], o = (j < 4 ? 1.6 : -1.6) + 7 * w; return [Math.sin(a) * (B.w + o), rim(B, a) - 4 + tip(a) * w, Math.cos(a) * (B.d + o) + B.z]; });
    S.add(g1, function (x, y, z, ny) { return F.mix(0xffd83e, 0xf2b81f, (B.y + 10 - y) / 50); });
    function at(a, y, o) { return on({w: B.w + 2.5 + o, d: B.d + 2.5 + o, z: B.z}, a, 1, rim(B, a) - 4 + y, -0.12); }
    var i, a; for (i = 0; i < N; i++) { a = i / N * 2 * PI; stuck(S, at(a, 26 + tall, 7), function (Q) { Q.ball(0, 0, 7, i % 2 ? 0x5fe0c8 : 0xff5470, 0, 1, 1, 1, 12); }); }
    for (i = 0; i < 20; i++) stuck(S, at(i / 20 * 2 * PI + 0.12, 7, 1), function (Q) { Q.box(-5, -1.7, 10, 3.4, 1.8, 0xff8c21, 0); });
    [[0.785, 0], [-0.785, 0], [2.356, 0], [-2.356, 0]].forEach(function (q) { stuck(S, at(q[0], 20, 3), function (Q) { Q.puff('M0 -9L7 0L0 9L-7 0Z', 4, 0x8e52d6, 0.5, 1.4); }); }); [0, PI, PI / 2, -PI / 2].forEach(function (b) { stuck(S, at(b, 24, 4), function (Q) { Q.puff(P3.soft.heart(0, 0, 1.15), 4.5, 0xff5470, 0.5, 1.7); }); });
    stuck(S, at(0.42, 13, 3).multiply(new T.Matrix4().makeRotationZ(0.2)), function (Q) { Q.rect(-11, -5, 22, 10, 1.4, 0xfffaf0, 1, 0.5, 0.4); });
  });
  hat('wizard', function (S, H, g, look) {
    var base = H.y, end = Math.min(H.h + 64, 158), n = 32, m = 13, L = Math.max(30, 108 - H.w), lean = 20;
    function cone(a, v) { var r = (/curly|afro/.test(look.hair) ? 1.05 * Math.pow(1 - Math.pow(v, 1.8), 0.85) : 1.01 * Math.pow(1 - Math.pow(v, 1.45), 0.95)) * 0.985 + 0.02, y0 = rim(H, a), k = v * v, y = y0 + (end - y0) * (v - 0.12 * k * k), x = -lean * Math.sin(v * PI * 0.72) * 0.6 + (v > 0.6 ? (v - 0.6) * (v - 0.6) * 260 : 0); return [Math.sin(a) * H.w * r + x, y - (v > 0.85 ? (v - 0.85) * 60 : 0), Math.cos(a) * H.d * r + H.z * (1 - v) - 8 * v]; }
    S.add(sheet(n, m, function (u, v) { return cone(u * 2 * PI - PI, v); }), function (x, y, z, ny) { return F.mix(0x5a33b0, 0x7a4ed6, (y - base) / 90 + ny * 0.4); });
    var e = cone(0, 1); S.ball(e[0], -e[1], 7, SUN, e[2], 1, 1, 1, 12); around(S, H, [[1, 1], [3.8, 1.8], [4.2, 6], [3.8, 11], [1, 12]], SUN); around(S, H, [[-4, -13], [0, -12], [1, 3]], 0x6a3fc4);
    S.add(sheet(44, 11, function (u, v, i, j) { var a = u * 2 * PI - PI, w = j < 6 ? j / 5 : (11 - j) / 5, o = w * L, t = (j < 6 ? 2.4 : -2.4) * (w > 0.98 ? 0.55 : 1), s = Math.abs(Math.sin(a)); return [Math.sin(a) * (H.w + o - 1), rim(H, a) * 0.55 + H.side * 0.45 - 3 + t - 17 * w * (1 - s * 0.75) + 3 * Math.sin(a * 3 + 1) * w, Math.cos(a) * (H.d + o * 0.85 - 1) + H.z]; }), function (x, y, z, ny) { return ny < -0.05 ? 0x5a2ea0 : F.mix(0x8e52d6, 0xb07af0, Math.max(0, ny - 0.5) * 0.7); });
    [[-0.35, 0.34, 11], [0.42, 0.24, 8.5], [0.2, 0.52, 6.5], [-1.3, 0.24, 9], [1.35, 0.36, 9], [2.3, 0.26, 10], [-2.4, 0.34, 10], [3.1, 0.5, 8]].forEach(function (q) { var p = cone(q[0], q[1]); stuck(S, new T.Matrix4().makeTranslation(p[0], p[1], p[2]).multiply(new T.Matrix4().makeRotationY(q[0])).multiply(new T.Matrix4().makeRotationX(-0.55)), function (Q) { Q.puff(P3.soft.star(0, 0, q[2]), 3.4, SUN, 1.6, 1.2); }); });
  });

  // ---------- extras ----------
  function face(x, y) { var w, d, k = y > 12 ? Math.pow(1 - Math.pow(Math.min(1, (y - 12) / 63), 2.3), 1 / 2.3) : Math.pow(1 - Math.pow(Math.min(1, (12 - y) / 78), 2.4), 1 / 2.4); w = 66 * k; d = 60 * k; return d * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(x) / w), 2.25)), 1 / 2.25); } // how far out the skin is
  function tube(S, pts, r, c, n, sides) { S.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); })), n || 12, r, sides || 7, false), c); }
  var HATS_OVER = /cap|beanie|chef|cowboy|propeller|wizard/;
  P3.extra.glasses = {head: function (look) {
    var S = P3.soft(0, 0), hj = look && look.hair === 'hijab', FR = 0x3b2f52; [-28, 28].forEach(function (x) { var s = x < 0 ? -1 : 1; stuck(S, new T.Matrix4().makeTranslation(x, 0, 60).multiply(new T.Matrix4().makeRotationY(s * 0.3)), function (Q) { Q.add(new T.TorusGeometry(28, 3.4, 8, 28), FR); Q.rope('M-19 -11Q-17 -17 -11 -20', 1.5, WHITE, 3, 6); }); });
    tube(S, [[-4, 5, 68], [0, 8, 69.5], [4, 5, 68]], 3, FR, 6); if (!hj) [-1, 1].forEach(function (s) { tube(S, [[s * 54, 5, 51], [s * 65, 6, 38], [s * 74, 5, 14], [s * 78, 0, -6]], 2.8, FR, 10); }); return S.mesh(0, 0, F.mat);
  }};
  P3.extra.headphones = {head: function (look) {
    var S = P3.soft(0, 0), H = room(look), afro = look && look.hair === 'afro', X = afro ? 88 : Math.max(75, Math.min(H.w + 3, 88)), hat = look && look.hat && P3.hat[look.hat] && HATS_OVER.test(look.hat), z = afro ? 14 : 4, h = (afro ? 131 : H.h - (H.w > 78 ? 5 : 0)), l = [], i, a;
    for (i = 0; i <= 24; i++) { a = i / 24 * PI; l.push([Math.cos(a) * (X + 3), 4 + Math.pow(Math.sin(a), 0.85) * (h - 4), z - 4 * Math.sin(a)]); } if (hat) l = null; // the band goes under the hat
    function band(q) { tube(S, q, 6.5, 0x5fe0c8, 28, 7); } if (l) { band(l); tube(S, l.slice(6, 19).map(function (q) { return [q[0] * 0.985, q[1] - 4.5, q[2]]; }), 6.5, 0x37bfa6, 14, 7); } else [-1, 1].forEach(function (s) { band([[s * (X + 3), 4, z], [s * (X + 2), 24, z - 1], [s * (X - 2), H.side + 6, z - 2]]); });
    [-1, 1].forEach(function (s) { S.add(new T.SphereGeometry(1, 14, 10).scale(13, 25, 21).translate(s * (X + 2), -2, z), 0xff8c21); S.add(new T.SphereGeometry(1, 14, 8).scale(8, 26, 22.5).translate(s * (X - 6), -2, z), 0x5a4a6e); S.add(new T.TorusGeometry(11, 2, 5, 16).scale(1, 1.3, 1).rotateY(PI / 2).translate(s * (X + 12), -2, z), 0xffd9a8); }); return S.mesh(0, 0, F.mat);
  }};
  P3.extra.goggles = {head: function (look) { // pushed up on the forehead
    if (look && look.hat && P3.hat[look.hat]) return null; // one thing on the head at a time: the hat covers them in the drawing, too
    var S = P3.soft(0, 0), H = room(look), afro = look && look.hair === 'afro', B = afro ? {w: 86, d: 80, z: -14, y: 74, side: 62, back: 40} : {w: H.w - (H.w > 88 ? 0 : 6), d: H.d - (H.w > 88 ? 0 : 4), z: H.z, y: H.y + 14, side: H.side + 8, back: 6};
    around(S, B, roll(12, 3, -6), 0x8a5a34, 36); [-25, 25].forEach(function (x) { var s = x < 0 ? -1 : 1, z = B.z + B.d * Math.sqrt(1 - x * x / B.w / B.w) + 4; stuck(S, new T.Matrix4().makeTranslation(x, B.y + 5, z).multiply(new T.Matrix4().makeRotationY(s * 0.22)).multiply(new T.Matrix4().makeRotationX(-0.2)), function (Q) { Q.add(new T.CylinderGeometry(19, 21, 16, 20).rotateX(PI / 2), SUN); Q.add(new T.TorusGeometry(16.5, 4, 7, 22).translate(0, 0, 8), 0xffdf6e); Q.ball(0, 0, 14, 0x7fe3ff, 7, 1, 1, 0.4, 12); Q.rope('M-7 -3Q-6 -8 -1 -9', 1.6, WHITE, 12.5, 6); }); });
    S.ball(0, -B.y - 5, 6, 0x8a5a34, B.z + B.d + 4, 1.2, 0.8, 0.8); return S.mesh(0, 0, F.mat);
  }};
  // the chest: how far out it is at x, y (neck base 0). The numbers of the body in people.js, plus room for a collar
  var ROWS = [[4, 24, 22], [-1, 32, 24], [-7, 47, 27], [-15, 59, 30], [-28, 64, 33], [-48, 64, 35], [-200, 65, 37]];
  function chest(x, y) { var i = 0, k, w, d; y = Math.max(-199, Math.min(3.9, y)); while (ROWS[i + 1][0] > y) i++; k = (ROWS[i][0] - y) / (ROWS[i][0] - ROWS[i + 1][0]); w = ROWS[i][1] + (ROWS[i + 1][1] - ROWS[i][1]) * k; d = ROWS[i][2] + (ROWS[i + 1][2] - ROWS[i][2]) * k; return d * Math.pow(1 - Math.pow(Math.min(0.97, Math.abs(x) / w), 2.5), 0.4); }
  function lay(pts, off) { return pts.map(function (q) { return [q[0], q[1], (q[2] === undefined ? chest(q[0], q[1]) : q[2]) + (off || 0)]; }); }
  function neck(s, x, y) { return [[s * 5, 4, -34], [s * 26, 6, -22], [s * 33, 3, 2], [s * 32, -6, 26], [s * (32 + x) / 2, (y - 6) / 2, chest((32 + x) / 2, (y - 6) / 2) + 12], [s * x, y, chest(x, y) + 10]]; } // a strap from behind the neck to a spot on the chest
  P3.extra.apron = {body: function () {
    var S = P3.soft(0, 0); [-1, 1].forEach(function (s) { tube(S, neck(s, 28, -36), 2.8, 0xfff3dc, 20); });
    var g = sheet(16, 13, function (u, v, i, j) { var k = j > 11 ? 1 : j / 11, w = 32 + 14 * Math.min(1, Math.max(0, k * 2.2 - 0.6)), x = (u - 0.5) * 2 * w, y = -33 - 76 * k; if (j === 13) y += 3; return [x, y, chest(x, y) + 9 + (j === 13 ? -5 : 0) + Math.sin(u * PI * 5) * 1.3 * k - (i === 0 || i === 16 ? 5 : 0)]; }, true); // front, hem
    var ix = g.index.array, i, t; for (i = 0; i < ix.length; i += 3) { t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals(); S.add(g, function (x, y) { return F.mix(0xe9dfc8, 0xfffaf0, (y + 115) / 50); });
    tube(S, lay([[-31, -34], [-12, -35], [12, -35], [31, -34]], 9.5), 2.2, 0xff8c21, 14); [-1, 1].forEach(function (s) { tube(S, [[s * 44, -66, chest(44, -66) + 6], [s * 66, -66, 6], [s * 58, -66, -28], [s * 5, -67, -44]], 2.6, 0xfff3dc, 18); stuck(S, new T.Matrix4().makeTranslation(0, -66, -46).multiply(new T.Matrix4().makeRotationY(PI)), function (Q) { Q.puff('M0 0Q' + s * 14 + ' -14 ' + s * 20 + ' -3Q' + s * 16 + ' 8 0 0Z', 4, 0xfff3dc, 0, 1.4); Q.rope('M0 0Q' + s * 4 + ' 12 ' + s * 9 + ' 26', 2.2, 0xfff3dc, 0); }); });
    stuck(S, new T.Matrix4().makeTranslation(0, -54, chest(0, -54) + 10), function (Q) { Q.puff('M-13 6C-22 -4 -12 -16 -6 -9C-5 -19 9 -19 11 -9C18 -15 27 -5 19 4L17 17H-12Z', 5, SUN, 1, 1.9); Q.rope('M-11 11.5H16', 1, 0xdba100, 3.7, 6); }); return S.mesh(0, 0, F.mat);
  }};
  P3.extra.camera = {body: function () {
    var S = P3.soft(0, 0), y = -60, z = chest(0, -60) + 19; [-1, 1].forEach(function (s) { tube(S, neck(s, 36, -44).concat([[s * 40, -50, chest(40, -50) + 14]]), 3, 0xff8c21, 22); });
    stuck(S, new T.Matrix4().makeTranslation(0, y, z).multiply(new T.Matrix4().makeRotationX(-0.06)), function (Q) { Q.rect(-45, -22, 90, 45, 24, 0x565272, 0, 8, 1.9); Q.rect(-45, 2, 90, 11, 24.8, 0x3b3754, 0, 2, 0.9); Q.rect(-32, -31, 26, 14, 16, 0x565272, 0, 4, 1.9); Q.ball(-19, -31, 5, 0xff4d62, 0, 1, 0.5, 1); Q.disc(0, 1, 19, 16, 0xeef1f7, 14, 3, 20); Q.disc(0, 1, 14, 5, 0x2f2a45, 21, 0.9, 18); Q.ball(0, 1, 11, 0x3aa7e8, 21.5, 1, 1, 0.5, 12); Q.ball(-4, -3, 3, WHITE, 26, 1, 1, 0.5, 8); Q.rect(23, -17, 15, 9, 3, 0xdff5ff, 12, 2, 1); Q.dot(33, 17, 3, 0xea4335, 12); });
    return S.mesh(0, 0, F.mat);
  }};
  P3.extra.whistle = {body: function () {
    var S = P3.soft(0, 0), z = chest(0, -60) + 14; [-1, 1].forEach(function (s) { tube(S, neck(s, 14, -42).concat([[s * 1.5, -52, z]]), 2.4, 0xff4d62, 24); });
    stuck(S, new T.Matrix4().makeTranslation(0, -64, z + 3).multiply(new T.Matrix4().makeRotationZ(0.06)), function (Q) { Q.add(new T.CylinderGeometry(17, 17, 17, 20).rotateX(PI / 2).translate(-2, -4, 0), SUN); Q.add(new T.TorusGeometry(14.5, 2.5, 6, 20).translate(-2, -4, 8.2), 0xffe27a); Q.rect(-3, -13, 39, 13, 16, SUN, 0, 2.5, 2.4); Q.rect(31, -14, 6, 15, 17, 0xffe27a, 0, 2, 1.6); Q.rect(6, -13.8, 9, 5, 10, INK, 0, 1, 0.8); Q.disc(-2, 4, 7, 2, INK, 8, 0.6, 20); Q.ball(-2, 5, 4.4, 0xff8c21, 9, 1, 1, 0.6, 10); Q.ring(0, -15, 3.6, 1.4, STEEL, 0); });
    return S.mesh(0, 0, F.mat);
  }};
  P3.extra.phone = {body: function (look) { // held up in the hand, beside the head of the drawing's right shoulder
    var S = P3.soft(0, 0), k = A.kit.SKIN[look && look.skin] || A.kit.SKIN[3], c = parseInt(k[0].slice(1), 16), d = parseInt(k[1].slice(1), 16), z = 46;
    stuck(S, new T.Matrix4().makeTranslation(76, -38, z).multiply(new T.Matrix4().makeRotationZ(-0.14)), function (Q) {
      Q.rope('M0 62Q3 40 2 26', 13, c, -4, 12); Q.ball(2, 18, 17, c, -5, 1.15, 1, 0.7, 16); Q.rect(-20, -34, 40, 66, 9, SUN, 6, 8, 3); Q.rect(-15, -30, 15, 22, 2.5, 0xe9b400, 11, 5, 1); Q.disc(-8, -24, 4.6, 3, 0x2a2138, 12, 1, 16); Q.disc(-8, -14.5, 3.2, 3, 0x2a2138, 12, 1, 14); Q.dot(-9.3, -25.5, 1.3, WHITE, 13.4); Q.puff(P3.soft.star(3, 8, 11), 3.4, 0xff74b1, 11, 1.2);
      [[2, 6.2], [13, 6.2], [23, 5.6]].forEach(function (q) { Q.rope('M-25 ' + (q[0] + 3) + 'Q-21 ' + q[0] + ' -13 ' + (q[0] + 1), q[1], c, 12, 9); }); Q.rope('M22 25Q26 12 22 -1', 6.6, c, 9, 10); Q.ball(21.5, -1, 3.2, F.mix(c, WHITE, 0.45), 14, 0.9, 1.1, 0.5, 8);
    }); return S.mesh(0, 0, F.mat);
  }};
})();

;window.P3 && P3.start();
