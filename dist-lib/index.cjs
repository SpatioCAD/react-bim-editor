"use strict";var Nt=Object.defineProperty;var Rt=(n,t,i)=>t in n?Nt(n,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):n[t]=i;var Ge=(n,t,i)=>Rt(n,typeof t!="symbol"?t+"":t,i);Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const j=require("react/jsx-runtime"),x=require("react"),vt=["plan2d","view3d","render","tour","drafting","library","ai","projectIo"],Qe={plan2d:!0,view3d:!0,render:!0,tour:!0,drafting:!0,library:!0,ai:!0,projectIo:!0};function bt(n){switch(n){case"floor-plan":return{accessMode:"ro",features:{plan2d:!0,view3d:!1,render:!1,tour:!1,drafting:!1,library:!1,ai:!1,projectIo:!1},viewMode:"2d"};case"floor-plan-editor":return{accessMode:"rw",features:{plan2d:!0,view3d:!1,render:!1,tour:!1,drafting:!0,library:!0,ai:!1,projectIo:!1},viewMode:"2d"};case"bim-viewer":return{accessMode:"ro",features:{plan2d:!0,view3d:!0,render:!1,tour:!0,drafting:!1,library:!1,ai:!1,projectIo:!1},viewMode:"3d"};case"interior-configurator":return{accessMode:"rw",features:{plan2d:!0,view3d:!0,render:!1,tour:!0,drafting:!1,library:!0,ai:!1,projectIo:!1},viewMode:"3d"};case"full":default:return{accessMode:"rw",features:{...Qe},viewMode:"2d"}}}function $e(n){if((n==null?void 0:n.accessMode)==="ro"||(n==null?void 0:n.accessMode)==="rw")return n.accessMode;if(typeof(n==null?void 0:n.readOnly)=="boolean")return n.readOnly?"ro":"rw"}function Ke(n){if((n==null?void 0:n.onboarding)==="auto"||(n==null?void 0:n.onboarding)==="force"||(n==null?void 0:n.onboarding)==="skip")return n.onboarding;if(typeof(n==null?void 0:n.suppressOnboarding)=="boolean")return n.suppressOnboarding?"skip":"auto"}function wt(n,t){if(n===void 0)return;if(n===null)return"all";if(typeof n=="string"){const a=n.trim();return a.length>0?a:"all"}if(Array.isArray(n))return n.length>0?n.join(","):"plan2d";const e={...t?bt(t).features:Qe,...n},s=vt.filter(a=>e[a]!==!1);return s.length>0?s.join(","):"plan2d"}function Xe(n){const t={};n.preset!==void 0&&(t.preset=n.preset);const i=$e(n);i!==void 0&&(t.accessMode=i);const e=Ke(n);if(e!==void 0&&(t.onboarding=e),n.country!==void 0&&(t.country=n.country),n.features!==void 0&&(t.features=n.features),n.hideViewModeSwitcher!==void 0&&(t.hideViewModeSwitcher=!!n.hideViewModeSwitcher),n.walk!==void 0||n.walkMode!==void 0){const s=!!(n.walk??n.walkMode);t.walk=s,t.walkMode=s}return t}function yt(n){const t=!!(n!=null&&n.tourUrl||n!=null&&n.tourManifest),i=n!=null&&n.preset?bt(n.preset).features:Qe;let e=i.plan2d!==!1,s=i.view3d!==!1,a=i.render!==!1,c=i.tour!==!1||t;const r=n==null?void 0:n.features;if(typeof r=="string"&&r.trim()){const d=new Set(r.split(",").map(v=>v.trim().toLowerCase()).filter(Boolean));d.has("all")||(e=d.has("plan2d")||d.has("2d"),s=d.has("view3d")||d.has("3d"),a=d.has("render"),c=t||d.has("tour")||d.has("360"))}else if(Array.isArray(r)){const d=new Set(r.map(v=>String(v).toLowerCase()));e=d.has("plan2d")||d.has("2d"),s=d.has("view3d")||d.has("3d"),a=d.has("render"),c=t||d.has("tour")||d.has("360")}else r&&typeof r=="object"&&(r.plan2d===!1&&(e=!1),r.view3d===!1&&(s=!1),r.render===!1&&(a=!1),r.tour===!1&&!t&&(c=!1),r.tour===!0&&(c=!0));const h=[];return e&&h.push({id:"2d",label:"2D"}),s&&h.push({id:"3d",label:"3D"}),a&&h.push({id:"render",label:"Render"}),c&&h.push({id:"tour",label:"360°"}),h.length===0&&h.push({id:"2d",label:"2D"}),h}const Be={background:"backgroundColor",chrome:"chromeColor",panel:"panelColor",island:"islandColor",card:"cardColor",control:"controlColor",border:"borderColor",text:"textColor",textMuted:"textDimColor",accent:"accentColor",accentText:"accentTextColor",canvas:"modelBackground",paper:"paperBackground",selection:"selectionColor",gridMinor:"gridMinorColor",gridMajor:"gridMajorColor",crosshair:"crosshairColor",grip:"gripColor",snap:"snapColor"},ze=Object.keys(Be),xt={toolsets:"showToolsets",palettes:"showPalettes",toolbar:"showToolbar",fileTabs:"showFileTabs",statusBar:"showStatusBar",commandLine:"showCommandLine",viewCube:"showViewcube",menuBar:"inWindowMenu"};function Oe(n,t){if(!n&&!t)return;const i=(t==null?void 0:t.theme)??(n==null?void 0:n.theme),s=(n==null?void 0:n.colors)!==void 0||(t==null?void 0:t.colors)!==void 0?{...(n==null?void 0:n.colors)??{},...(t==null?void 0:t.colors)??{}}:void 0;return{...i!==void 0?{theme:i}:{},...s!==void 0?{colors:s}:{}}}function He(n,t){const i={},e={};if(!n){for(const a of ze)a in t&&(i[Be[a]]=null);return{payload:i,nextAppliedColors:e}}n.theme&&(i.theme=n.theme);const s=n.colors;if(s!==void 0){const a=Object.keys(s).length===0;for(const c of ze){const r=Be[c],h=s[c];if(typeof h=="string"&&h.trim().length>0){const d=h.trim();i[r]=d,e[c]=d}else(h===null||c in t||a)&&(i[r]=null)}}else for(const a of ze)a in t&&(i[Be[a]]=null);return{payload:i,nextAppliedColors:e}}function We(n){const t={};for(const[i,e]of Object.entries(xt)){const s=n[i];typeof s=="boolean"&&(t[e]=s)}return t}const It="SpatioCAD SDK apiKey is required. Get a key at https://spatiocad.com/account",Et="[SpatioCAD] Running in keyless Demo Version mode (bottom-right & export/print watermark active). Get a license key to remove watermarks: https://spatiocad.com/account";function et(n,t){const i=n??(t==null?void 0:t.apiKey);if(typeof i!="string")return;const e=i.trim();return e.length>0?e:void 0}const Mt="https://spatiocad.com/embed/",Bt="https://spatiocad.github.io/react-bim-editor/spatiocad/";function Pt(n){var I,L,k,Y,B,A;const{src:t,apiKey:i,options:e,appearance:s}=n,a=t??(e==null?void 0:e.baseUrl)??Mt;let c=a;if(!t){const[C,U]=a.split("?"),z=C.endsWith(".html")?C:C.endsWith("/")?`${C}index.html`:`${C}/index.html`;c=U?`${z}?${U}`:z}const r=typeof window<"u"&&((I=window.location)!=null&&I.href)?window.location.href:"http://localhost/",h=new URL(c,r),d=h.searchParams;d.set("host","parent"),d.set("embed","1"),d.set("persist",e!=null&&e.persist?"1":"0"),d.set("onboarding",Ke(e)??"skip"),typeof window<"u"&&((L=window.location)!=null&&L.origin)&&window.location.origin!=="null"&&d.set("parentOrigin",window.location.origin);const v=et(i,e);(e==null?void 0:e.includeApiKeyInUrl)===!0&&v?d.set("apiKey",v):(d.delete("apiKey"),d.delete("apikey")),e!=null&&e.webgl&&d.set("webgl","1"),e!=null&&e.locale&&d.set("lang",e.locale),e!=null&&e.assetsBaseUrl&&d.set("assets",e.assetsBaseUrl),e!=null&&e.preset&&d.set("preset",e.preset);const E=$e(e);E&&d.set("accessMode",E),e!=null&&e.country&&e.country.trim().length>0&&d.set("country",e.country.trim());const b=wt(e==null?void 0:e.features,e==null?void 0:e.preset);b&&d.set("features",b);const f=Oe(e==null?void 0:e.appearance,s);f!=null&&f.theme&&d.set("theme",f.theme),(k=f==null?void 0:f.colors)!=null&&k.canvas&&d.set("modelBackground",f.colors.canvas),(Y=f==null?void 0:f.colors)!=null&&Y.accent&&d.set("accentColor",f.colors.accent),(B=f==null?void 0:f.colors)!=null&&B.panel&&d.set("panelColor",f.colors.panel),(A=f==null?void 0:f.colors)!=null&&A.background&&d.set("backgroundColor",f.colors.background),e!=null&&e.viewMode&&d.set("viewMode",e.viewMode),!!(e!=null&&e.walk||e!=null&&e.walkMode||(e==null?void 0:e.viewMode)==="tour"&&!(e!=null&&e.tourUrl)&&!(e!=null&&e.tourManifest))&&d.set("walk","1"),e!=null&&e.hideViewModeSwitcher&&d.set("hideViewModeSwitcher","1"),e!=null&&e.workspaceProfile&&d.set("profile",e.workspaceProfile),e!=null&&e.projectUrl?(d.set("file",kt(e.projectUrl)),d.delete("new"),d.delete("sample")):e!=null&&e.sample?(d.set("sample","1"),d.delete("new")):(d.set("new","1"),d.delete("sample"));const _=h.origin&&h.origin!=="null"?h.origin:"*";return typeof window<"u"&&h.origin===window.location.origin&&!a.startsWith("http://")&&!a.startsWith("https://")?{iframeUrl:`${h.pathname}${h.search}${h.hash}`,targetOrigin:_}:{iframeUrl:h.toString(),targetOrigin:_}}function Je(n){const t=n.includes(",")?n.split(",").pop()??"":n,i=atob(t),e=new Uint8Array(i.length);for(let s=0;s<i.length;s++)e[s]=i.charCodeAt(s);return e}function ht(n){return n instanceof Uint8Array?n:n instanceof ArrayBuffer?new Uint8Array(n):ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):typeof n=="string"?Je(n):new Uint8Array(0)}function kt(n){var t;if(typeof window>"u"||!((t=window.location)!=null&&t.href))return n;try{return new URL(n,window.location.href).toString()}catch{return n}}function Lt(n,t="Drawing.dxf"){var i;try{const e=typeof window<"u"?window.location.href:"http://localhost/",a=new URL(n,e).pathname.split("/").filter(Boolean).pop();return a?decodeURIComponent(a):t}catch{const e=(i=n.split("/").pop())==null?void 0:i.split("?")[0];return e?decodeURIComponent(e):t}}class Ut{constructor(){Ge(this,"seq",0);Ge(this,"pending",new Map)}nextId(){return this.seq+=1,`sc_${Date.now().toString(36)}_${this.seq}`}enqueue(t,i,e){return new Promise((s,a)=>{const c=setTimeout(()=>{this.pending.delete(t),a(new Error(`SpatioCAD request timed out (${e}, id=${t})`))},i);this.pending.set(t,{resolve:s,reject:a,timer:c})})}settle(t,i,e,s){const a=this.pending.get(t);if(!a)return!1;if(clearTimeout(a.timer),this.pending.delete(t),i)a.resolve(e);else{const c=typeof s=="string"?s:s instanceof Error?s.message:JSON.stringify(s??"Unknown SpatioCAD error");a.reject(new Error(c))}return!0}rejectAll(t){for(const[i,e]of this.pending.entries())clearTimeout(e.timer),e.reject(new Error(t)),this.pending.delete(i)}}const _e=Math.PI/180,Ft=Math.PI*2;function ue(n){const t=Number(n);return Number.isFinite(t)?(t%360+360)%360:0}function ft(n){const t=Number(n);return Number.isFinite(t)?Math.max(-65,Math.min(65,t)):0}function ut(n){const t=Number(n);return Number.isFinite(t)?Math.max(42,Math.min(96,t)):75}function qe(n,t){let i=ue(n-t);return i>180&&(i-=360),i}function jt(n){const t=ue(90-n),i=["N","NE","E","SE","S","SW","W","NW"],e=Math.round(t/45)%8;return`${Math.round(t)%360}° ${i[e]}`}function St(n,t){const i=n*_e,e=t*_e,s=Math.cos(e);return[s*Math.cos(i),s*Math.sin(i),Math.sin(e)]}function Ze(n,t){const i=St(n,t),e=n*_e,s=Math.sin(e),a=-Math.cos(e),c=0,r=a*i[2]-c*i[1],h=c*i[0]-s*i[2],d=s*i[1]-a*i[0];return{forward:i,right:[s,a,c],up:[r,h,d]}}function zt(n,t,i,e,s,a,c){if(a<=0||c<=0)return null;const r=St(n,t),{forward:h,right:d,up:v}=Ze(i,e),E=r[0]*h[0]+r[1]*h[1]+r[2]*h[2];if(E<=.14)return null;const b=r[0]*d[0]+r[1]*d[1]+r[2]*d[2],f=r[0]*v[0]+r[1]*v[1]+r[2]*v[2],M=Math.tan(s*_e*.5),_=c*.5/M,I=a*.5+b/E*_,L=c*.5-f/E*_;return I<-48||I>a+48||L<-48||L>c+48?null:{x:I,y:L}}function mt(n,t){const i=new Map;if(!n||!Array.isArray(n.nodes)||!t)return i;const e=new Map;for(const c of n.nodes)c&&c.id&&e.set(c.id,[]);for(const c of n.links||[])!c||!c.fromNodeId||!c.toNodeId||(e.has(c.fromNodeId)&&e.get(c.fromNodeId).push(c.toNodeId),e.has(c.toNodeId)&&e.get(c.toNodeId).push(c.fromNodeId));if(!e.has(t))return i;const s=[t];i.set(t,0);let a=0;for(;a<s.length;){const c=s[a++],r=i.get(c);for(const h of e.get(c)||[])i.has(h)||(i.set(h,r+1),s.push(h))}return i}const Ht=`#version 300 es
precision highp float;
out vec2 vNdc;
void main() {
  vec2 pos = vec2((gl_VertexID == 1 || gl_VertexID == 3) ? 1.0 : -1.0,
                  (gl_VertexID >= 2) ? 1.0 : -1.0);
  vNdc = pos;
  gl_Position = vec4(pos, 0.0, 1.0);
}`,Wt=`#version 300 es
precision highp float;
in vec2 vNdc;
uniform vec3 uForward;
uniform vec3 uRight;
uniform vec3 uUp;
uniform float uAspect;
uniform float uTanHalfFov;
uniform sampler2D uTexFrom;
uniform sampler2D uTexTo;
uniform float uMix;
uniform int uHasFrom;
uniform int uHasTo;
out vec4 outColor;

const float INV_TWO_PI = 0.15915494309189535;
const float INV_PI = 0.3183098861837907;

vec4 sampleEquirect(sampler2D tex, vec3 dir) {
  float u = fract(atan(dir.y, dir.x) * INV_TWO_PI);
  float v = clamp(atan(length(dir.xy), dir.z) * INV_PI, 0.001, 0.999);
  return texture(tex, vec2(u, v));
}

vec4 fallbackSkyFloor(vec3 dir) {
  float t = clamp(dir.z * 0.5 + 0.5, 0.0, 1.0);
  vec3 nadir = vec3(0.16, 0.17, 0.20);
  vec3 horizon = vec3(0.28, 0.30, 0.34);
  vec3 zenith = vec3(0.11, 0.13, 0.17);
  vec3 col = dir.z >= 0.0
    ? mix(horizon, zenith, clamp(dir.z * 1.4, 0.0, 1.0))
    : mix(horizon, nadir, clamp(-dir.z * 1.4, 0.0, 1.0));
  return vec4(col, 1.0);
}

void main() {
  vec3 ray = normalize(
    uForward
    + vNdc.x * uAspect * uTanHalfFov * uRight
    + vNdc.y * uTanHalfFov * uUp
  );
  vec4 cFrom = uHasFrom == 1 ? sampleEquirect(uTexFrom, ray) : fallbackSkyFloor(ray);
  vec4 cTo = uHasTo == 1 ? sampleEquirect(uTexTo, ray) : fallbackSkyFloor(ray);
  outColor = mix(cFrom, cTo, clamp(uMix, 0.0, 1.0));
}`;function pt(n,t,i){const e=n.createShader(t);return e?(n.shaderSource(e,i),n.compileShader(e),n.getShaderParameter(e,n.COMPILE_STATUS)?e:(n.deleteShader(e),null)):null}function Ot(n){const t=pt(n,n.VERTEX_SHADER,Ht),i=pt(n,n.FRAGMENT_SHADER,Wt);if(!t||!i)return null;const e=n.createProgram();return e?(n.attachShader(e,t),n.attachShader(e,i),n.linkProgram(e),n.deleteShader(t),n.deleteShader(i),n.getProgramParameter(e,n.LINK_STATUS)?e:(n.deleteProgram(e),null)):null}function $t(n){if(!n)return null;if(n.data&&n.width&&n.height)return n;if(typeof document>"u")return null;const t=n.naturalWidth||n.videoWidth||n.width||0,i=n.naturalHeight||n.videoHeight||n.height||0;if(t<=0||i<=0)return null;const e=Math.min(1024,t),s=Math.min(512,i),a=document.createElement("canvas");a.width=e,a.height=s;const c=a.getContext("2d",{willReadFrequently:!0});return c?(c.drawImage(n,0,0,e,s),c.getImageData(0,0,e,s)):null}class Kt{constructor(t,i={}){this.canvas=t,this.mode="none",this.gl=null,this.ctx2d=null,this.program=null,this.vao=null,this.uniforms=null,this.textures=new Map,this.imageData2d=new Map,this.outBuf2d=null,this.cssWidth=960,this.cssHeight=540;let e=null;if(!i.forceCanvas2D)try{e=t.getContext("webgl2",{antialias:!0,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"})}catch{e=null}if(e){const s=Ot(e);s&&(this.gl=e,this.program=s,this.vao=e.createVertexArray(),this.mode="webgl2",this.uniforms={uForward:e.getUniformLocation(s,"uForward"),uRight:e.getUniformLocation(s,"uRight"),uUp:e.getUniformLocation(s,"uUp"),uAspect:e.getUniformLocation(s,"uAspect"),uTanHalfFov:e.getUniformLocation(s,"uTanHalfFov"),uTexFrom:e.getUniformLocation(s,"uTexFrom"),uTexTo:e.getUniformLocation(s,"uTexTo"),uMix:e.getUniformLocation(s,"uMix"),uHasFrom:e.getUniformLocation(s,"uHasFrom"),uHasTo:e.getUniformLocation(s,"uHasTo")})}if(this.mode==="none"){try{this.ctx2d=t.getContext("2d",{alpha:!1})}catch{this.ctx2d=null}this.ctx2d&&(this.mode="canvas2d")}}resize(t,i,e=1){const s=Math.max(1,Math.round(t)),a=Math.max(1,Math.round(i));if(this.cssWidth=s,this.cssHeight=a,this.mode==="webgl2"){const c=Math.min(2,Math.max(1,e||1)),r=Math.max(1,Math.round(s*c)),h=Math.max(1,Math.round(a*c));(this.canvas.width!==r||this.canvas.height!==h)&&(this.canvas.width=r,this.canvas.height=h),this.gl.viewport(0,0,r,h)}else if(this.mode==="canvas2d"){const r=s>640?640/s:1,h=Math.max(160,Math.round(s*r)),d=Math.max(90,Math.round(a*r));(this.canvas.width!==h||this.canvas.height!==d)&&(this.canvas.width=h,this.canvas.height=d)}}uploadTexture(t,i){if(!(!t||!i)){if(this.mode==="webgl2"&&this.gl){const e=this.gl;let s=this.textures.get(t);if(!s){if(s=e.createTexture(),!s)return;this.textures.set(t,s)}e.bindTexture(e.TEXTURE_2D,s),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),e.bindTexture(e.TEXTURE_2D,null)}else if(this.mode==="canvas2d"){const e=$t(i);e&&this.imageData2d.set(t,e)}}}hasTexture(t){return t?this.mode==="webgl2"?this.textures.has(t):this.imageData2d.has(t):!1}disposeTexture(t){if(!t)return;const i=this.textures.get(t);i&&this.gl&&this.gl.deleteTexture(i),this.textures.delete(t),this.imageData2d.delete(t)}render({yawDeg:t,pitchDeg:i,fovDeg:e,fromKey:s,toKey:a,mix:c=1}){this.mode==="webgl2"?this._renderWebGL2(t,i,e,s,a,c):this.mode==="canvas2d"&&this._renderCanvas2D(t,i,e,s,a,c)}_renderWebGL2(t,i,e,s,a,c){const r=this.gl;if(!r||!this.program)return;const{forward:h,right:d,up:v}=Ze(t,i),E=Math.max(1,this.canvas.width),b=Math.max(1,this.canvas.height),f=E/b,M=Math.tan(e*_e*.5),_=s?this.textures.get(s):null,I=a?this.textures.get(a):null;r.useProgram(this.program),r.bindVertexArray(this.vao),r.uniform3fv(this.uniforms.uForward,h),r.uniform3fv(this.uniforms.uRight,d),r.uniform3fv(this.uniforms.uUp,v),r.uniform1f(this.uniforms.uAspect,f),r.uniform1f(this.uniforms.uTanHalfFov,M),r.uniform1f(this.uniforms.uMix,c),r.uniform1i(this.uniforms.uHasFrom,_?1:0),r.uniform1i(this.uniforms.uHasTo,I?1:0),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,_),r.uniform1i(this.uniforms.uTexFrom,0),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,I),r.uniform1i(this.uniforms.uTexTo,1),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)}_renderCanvas2D(t,i,e,s,a,c){const r=this.ctx2d;if(!r)return;const h=this.canvas.width,d=this.canvas.height,v=s?this.imageData2d.get(s):null,E=a?this.imageData2d.get(a):null;if(!v&&!E){const Z=r.createLinearGradient(0,0,0,d);Z.addColorStop(0,"#1e2430"),Z.addColorStop(.5,"#3b4250"),Z.addColorStop(1,"#252830"),r.fillStyle=Z,r.fillRect(0,0,h,d);return}(!this.outBuf2d||this.outBuf2d.width!==h||this.outBuf2d.height!==d)&&(this.outBuf2d=r.createImageData(h,d));const b=this.outBuf2d.data,{forward:f,right:M,up:_}=Ze(t,i),I=f[0],L=f[1],k=f[2],Y=M[0],B=M[1],A=M[2],C=_[0],U=_[1],z=_[2],ee=h/d,oe=Math.tan(e*_e*.5),me=1/Ft,ge=1/Math.PI,ce=2/h,O=2/d,p=Math.max(0,Math.min(1,c)),y=!!(v&&E&&p>.01&&p<.99),K=p>=.5?E||v:v||E,H=K.data,N=K.width,R=K.height,W=y?v.data:null,$=y?v.width:0,V=y?v.height:0,te=y?E.data:null,X=y?E.width:0,ne=y?E.height:0;for(let Z=0;Z<d;Z++){const se=(1-Z*O)*oe,de=I+se*C,De=L+se*U,G=k+se*z,Pe=Z*h*4;for(let ie=0;ie<h;ie++){const S=(ie*ce-1)*ee*oe,Ae=de+S*Y,Ce=De+S*B,Ne=G+S*A,le=1/Math.hypot(Ae,Ce,Ne),Ee=Ae*le,Me=Ce*le,ke=Ne*le;let T=Math.atan2(Me,Ee)*me;T=T-Math.floor(T);const q=Math.atan2(Math.hypot(Ee,Me),ke)*ge,re=Pe+ie*4;if(y){const ve=Math.min($-1,Math.floor(T*$)),P=(Math.max(0,Math.min(V-1,Math.floor(q*V)))*$+ve)*4,Ve=Math.min(X-1,Math.floor(T*X)),Re=(Math.max(0,Math.min(ne-1,Math.floor(q*ne)))*X+Ve)*4,be=1-p;b[re]=W[P]*be+te[Re]*p|0,b[re+1]=W[P+1]*be+te[Re+1]*p|0,b[re+2]=W[P+2]*be+te[Re+2]*p|0,b[re+3]=255}else{const ve=Math.min(N-1,Math.floor(T*N)),P=(Math.max(0,Math.min(R-1,Math.floor(q*R)))*N+ve)*4;b[re]=H[P],b[re+1]=H[P+1],b[re+2]=H[P+2],b[re+3]=255}}}r.putImageData(this.outBuf2d,0,0)}destroy(){for(const t of Array.from(this.textures.keys()))this.disposeTexture(t);this.imageData2d.clear(),this.gl&&(this.vao&&this.gl.deleteVertexArray(this.vao),this.program&&this.gl.deleteProgram(this.program)),this.gl=null,this.ctx2d=null,this.program=null,this.vao=null,this.outBuf2d=null}}const Yt=`
:host, .sc-tp-root {
  display: block;
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 320px;
  font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  line-height: 1.4;
  --sc-tp-bg: #11141a;
  --sc-tp-surface: #faf7f2;
  --sc-tp-card: #f1ece3;
  --sc-tp-ink: #1f1d1a;
  --sc-tp-ink-dim: #5a534a;
  --sc-tp-scrim: rgba(12, 15, 21, 0.88);
  --sc-tp-border: #7a7166;
  --sc-tp-accent: #9a4207;
  --sc-tp-accent-hi: #f59e0b;
  --sc-tp-accent-ink: #ffffff;
  --sc-tp-focus: #f59e0b;
  color: #ffffff;
  background: var(--sc-tp-bg);
  box-sizing: border-box;
}
.sc-tp-root[data-theme="dark"] {
  --sc-tp-surface: #14171f;
  --sc-tp-card: #1d222e;
  --sc-tp-ink: #f3f4f6;
  --sc-tp-ink-dim: #a3aab4;
  --sc-tp-border: #6b7280;
  --sc-tp-accent: #f59e0b;
  --sc-tp-accent-ink: #0c0f15;
}
.sc-tp-root *, .sc-tp-root *::before, .sc-tp-root *::after {
  box-sizing: border-box;
}
.sc-tp-root button:not(:disabled),
.sc-tp-root [role="button"] {
  cursor: pointer;
}
.sc-tp-root button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
.sc-tp-root :focus-visible {
  outline: 2.5px solid var(--sc-tp-focus);
  outline-offset: 2px;
}
.sc-tp-stage {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: inherit;
  overflow: hidden;
  user-select: none;
  touch-action: none;
  background: var(--sc-tp-bg);
}
.sc-tp-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.sc-tp-hotspots {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 4;
}
.sc-tp-door {
  position: absolute;
  transform: translate(-50%, -50%);
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: 44px;
  min-height: 44px;
  padding: 8px 13px;
  border-radius: 999px;
  border: 2px solid #f59e0b;
  background: var(--sc-tp-scrim);
  color: #ffffff;
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  transition: transform 140ms ease, background-color 140ms ease, border-color 140ms ease;
}
.sc-tp-door:hover {
  background: #9a4207;
  border-color: #ffffff;
  transform: translate(-50%, -50%) scale(1.05);
}
.sc-tp-door:active {
  background: #7c3506;
}
.sc-tp-door-ring {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f59e0b;
  flex-shrink: 0;
}
.sc-tp-topbar {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  pointer-events: none;
  z-index: 5;
}
.sc-tp-chip {
  pointer-events: auto;
  background: var(--sc-tp-scrim);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 8px;
  padding: 7px 11px;
  max-width: min(68%, 360px);
}
.sc-tp-chip-title {
  display: block;
  font-size: 13.5px;
  font-weight: 700;
  color: #ffffff;
}
.sc-tp-chip-meta {
  display: block;
  font-size: 12px;
  color: #e5e7eb;
}
.sc-tp-top-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  pointer-events: none;
}
.sc-tp-top-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  pointer-events: auto;
}
.sc-tp-compass {
  background: var(--sc-tp-scrim);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 8px;
  padding: 6px 10px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sc-tp-icon-btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: var(--sc-tp-scrim);
  color: #ffffff;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sc-tp-icon-btn:hover {
  background: #9a4207;
  border-color: #ffffff;
}
.sc-tp-demo {
  pointer-events: none;
  background: var(--sc-tp-scrim);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 600;
}
.sc-tp-demo.is-hidden {
  display: none;
}
.sc-tp-controls {
  position: absolute;
  bottom: 12px;
  left: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  z-index: 5;
}
.sc-tp-nav-btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: var(--sc-tp-scrim);
  color: #ffffff;
  font: inherit;
  font-size: 15px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sc-tp-nav-btn:hover {
  background: #9a4207;
  border-color: #ffffff;
}
.sc-tp-nav-btn:active {
  background: #7c3506;
}
.sc-tp-step-btn {
  font-size: 12.5px;
  padding: 0 13px;
  gap: 5px;
}
.sc-tp-minimap {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 188px;
  background: var(--sc-tp-surface);
  color: var(--sc-tp-ink);
  border: 1px solid var(--sc-tp-border);
  border-radius: 8px;
  padding: 6px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.34);
  z-index: 5;
}
.sc-tp-minimap.is-hidden {
  display: none;
}
.sc-tp-minimap-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--sc-tp-ink-dim);
  margin-bottom: 4px;
  padding: 0 2px;
}
.sc-tp-minimap-head span:last-child {
  color: var(--sc-tp-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sc-tp-minimap-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.sc-tp-overlay {
  position: absolute;
  inset: 0;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: var(--sc-tp-surface);
  color: var(--sc-tp-ink);
  z-index: 8;
  text-align: center;
}
.sc-tp-overlay.is-visible {
  display: flex;
}
.sc-tp-overlay-box {
  max-width: 400px;
  padding: 20px 22px;
  border-radius: 10px;
  border: 1px solid var(--sc-tp-border);
  background: var(--sc-tp-card);
}
.sc-tp-overlay-box h2 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 700;
  color: var(--sc-tp-ink);
}
.sc-tp-overlay-box p {
  margin: 0 0 14px;
  font-size: 13px;
  color: var(--sc-tp-ink-dim);
}
.sc-tp-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 8px 16px;
  border-radius: 7px;
  border: 1px solid var(--sc-tp-accent);
  background: var(--sc-tp-accent);
  color: var(--sc-tp-accent-ink);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
}
.sc-tp-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 639px) {
  .sc-tp-topbar {
    top: 8px;
    left: 8px;
    right: 8px;
  }
  .sc-tp-chip {
    padding: 5px 8px;
  }
  .sc-tp-chip-title {
    font-size: 12.5px;
  }
  .sc-tp-minimap {
    width: 112px;
    bottom: 62px;
    right: 8px;
    padding: 4px;
  }
  .sc-tp-controls {
    bottom: 8px;
    left: 8px;
    right: 8px;
    justify-content: center;
  }
  .sc-tp-step-btn {
    flex: 1 1 auto;
    max-width: 190px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sc-tp-door {
    transition-duration: 0.01ms !important;
  }
}
`;function Se(n,t){var e;if(!n||typeof n!="string")return"";if(/^(data:|blob:|https?:)/i.test(n))return n;const i=t||(typeof window<"u"&&((e=window.location)!=null&&e.href)?window.location.href:"https://spatiocad.com/");try{return new URL(n,i).toString()}catch{return n}}function Vt(n){return new Promise((t,i)=>{if(typeof Image>"u"){i(new Error("Image constructor unavailable"));return}const e=new Image;!n.startsWith("data:")&&!n.startsWith("blob:")&&(e.crossOrigin="anonymous"),e.onload=()=>t(e),e.onerror=()=>i(new Error(`Failed to load panorama: ${n}`)),e.src=n})}function gt(n,t,i){const e=n==null?void 0:n.panoramas;if(!e||typeof e!="object")return null;const s=e[t]||e.default||Object.values(e)[0];if(!s||typeof s!="object")return null;const a=s[i]||s.day||Object.values(s)[0];return!a||typeof a!="object"?null:{previewUrl:a.previewUrl||a.fullUrl||"",fullUrl:a.fullUrl||a.previewUrl||""}}function Gt(n){var d,v,E;const t=(d=n==null?void 0:n.minimap)==null?void 0:d.worldBoundsMm;if(Array.isArray(t)&&t.length===4&&t.every(b=>typeof b=="number"&&Number.isFinite(b))&&t[2]>t[0]&&t[3]>t[1])return t;const i=(n==null?void 0:n.nodes)||[];if(i.length===0)return[0,0,6e3,4e3];let e=1/0,s=1/0,a=-1/0,c=-1/0;for(const b of i){const f=Number((v=b==null?void 0:b.posMm)==null?void 0:v[0])||0,M=Number((E=b==null?void 0:b.posMm)==null?void 0:E[1])||0;f<e&&(e=f),M<s&&(s=M),f>a&&(a=f),M>c&&(c=M)}const r=Math.max(1800,(a-e)*.28),h=Math.max(1800,(c-s)*.28);return[e-r,s-h,a+r,c+h]}function qt(){try{return!!(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!1}}class _t{constructor(t,i={}){if(typeof document>"u")throw new Error("TourPlayer requires a browser DOM environment.");const e=typeof t=="string"?document.querySelector(t):t;if(!e)throw new Error(`TourPlayer: target container not found (${String(t)})`);this.container=e,this.options={...i},this.baseHref=i.tourUrl?Se(i.tourUrl):void 0,this.loadImageFn=i.loadImage||Vt,this.fetchFn=i.fetch||(typeof globalThis.fetch=="function"?globalThis.fetch.bind(globalThis):null),this.manifest=null,this.currentNodeId="",this.prevNodeId="",this.variantId=i.variantId||"default",this.mood=i.mood||"day",this.yawDeg=0,this.pitchDeg=-3,this.fovDeg=ut(i.fovDeg??74),this.baseFovDeg=this.fovDeg,this.showMinimap=i.showMinimap!==!1,this.demoWatermark=i.demoWatermark!==!1,this.theme=i.theme==="light"?"light":"dark",this.destroyed=!1,this.transitioning=!1,this.transitionMix=1,this.transitionRaf=0,this.dragActive=!1,this.lastPointer=null,this.resizeObserver=null,this.loadedTier=new Map,this.inflightLoads=new Map,this.nodeButtons=new Map,this.cachedMinimapKey="",this._buildDom(),this._bindEvents(),i.manifest?this.setManifest(i.manifest,{startNodeId:i.startNodeId}):i.tourUrl?this.loadManifestUrl(i.tourUrl,{startNodeId:i.startNodeId}):this._showEmptyState("No virtual tour manifest was provided.")}_buildDom(){this.container.innerHTML="";const t=document.createElement("style");t.textContent=Yt,this.rootEl=document.createElement("div"),this.rootEl.className="sc-tp-root",this.rootEl.setAttribute("data-theme",this.theme),this.stageEl=document.createElement("div"),this.stageEl.className="sc-tp-stage",this.stageEl.setAttribute("tabindex","0"),this.stageEl.setAttribute("role","region"),this.stageEl.setAttribute("aria-label","360-degree virtual tour viewport. Drag or use Left and Right arrows to look around, Up or W to walk through the nearest door."),this.canvasEl=document.createElement("canvas"),this.canvasEl.className="sc-tp-canvas",this.canvasEl.width=960,this.canvasEl.height=540,this.canvasEl.setAttribute("aria-label","Interactive 360-degree panorama"),this.hotspotsEl=document.createElement("div"),this.hotspotsEl.className="sc-tp-hotspots",this.topbarEl=document.createElement("div"),this.topbarEl.className="sc-tp-topbar",this.roomChipEl=document.createElement("div"),this.roomChipEl.className="sc-tp-chip",this.roomTitleEl=document.createElement("strong"),this.roomTitleEl.className="sc-tp-chip-title",this.roomMetaEl=document.createElement("span"),this.roomMetaEl.className="sc-tp-chip-meta",this.roomChipEl.appendChild(this.roomTitleEl),this.roomChipEl.appendChild(this.roomMetaEl),this.topRightEl=document.createElement("div"),this.topRightEl.className="sc-tp-top-right",this.topActionsEl=document.createElement("div"),this.topActionsEl.className="sc-tp-top-actions",this.compassEl=document.createElement("div"),this.compassEl.className="sc-tp-compass",this.compassEl.textContent="0° N",this.fullscreenBtn=document.createElement("button"),this.fullscreenBtn.type="button",this.fullscreenBtn.className="sc-tp-icon-btn",this.fullscreenBtn.setAttribute("aria-label","Toggle fullscreen view"),this.fullscreenBtn.textContent="Fullscreen",this.topActionsEl.appendChild(this.compassEl),this.topActionsEl.appendChild(this.fullscreenBtn),this.demoBadgeEl=document.createElement("div"),this.demoBadgeEl.className=`sc-tp-demo${this.demoWatermark?"":" is-hidden"}`,this.demoBadgeEl.textContent="Demo Version · SpatioCAD",this.topRightEl.appendChild(this.topActionsEl),this.topRightEl.appendChild(this.demoBadgeEl),this.topbarEl.appendChild(this.roomChipEl),this.topbarEl.appendChild(this.topRightEl),this.controlsEl=document.createElement("div"),this.controlsEl.className="sc-tp-controls",this.controlsEl.setAttribute("role","group"),this.controlsEl.setAttribute("aria-label","Walkthrough controls"),this.turnLeftBtn=document.createElement("button"),this.turnLeftBtn.type="button",this.turnLeftBtn.className="sc-tp-nav-btn",this.turnLeftBtn.setAttribute("aria-label","Turn camera left"),this.turnLeftBtn.textContent="←",this.stepBtn=document.createElement("button"),this.stepBtn.type="button",this.stepBtn.className="sc-tp-nav-btn sc-tp-step-btn",this.stepBtn.setAttribute("aria-label","Walk through nearest forward door"),this.stepBtn.textContent="Step ↑",this.turnRightBtn=document.createElement("button"),this.turnRightBtn.type="button",this.turnRightBtn.className="sc-tp-nav-btn",this.turnRightBtn.setAttribute("aria-label","Turn camera right"),this.turnRightBtn.textContent="→",this.controlsEl.appendChild(this.turnLeftBtn),this.controlsEl.appendChild(this.stepBtn),this.controlsEl.appendChild(this.turnRightBtn),this.minimapEl=document.createElement("aside"),this.minimapEl.className=`sc-tp-minimap${this.showMinimap?"":" is-hidden"}`,this.minimapEl.setAttribute("aria-label","2D floor plan minimap");const i=document.createElement("div");i.className="sc-tp-minimap-head";const e=document.createElement("span");e.textContent="Plan",this.minimapActiveEl=document.createElement("span"),i.appendChild(e),i.appendChild(this.minimapActiveEl),this.minimapSvgEl=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.minimapSvgEl.setAttribute("class","sc-tp-minimap-svg"),this.minimapSvgEl.setAttribute("viewBox","0 0 220 154"),this.minimapSvgEl.setAttribute("role","img"),this.minimapSvgEl.setAttribute("aria-label","Interactive room map and camera direction"),this.minimapEl.appendChild(i),this.minimapEl.appendChild(this.minimapSvgEl),this.overlayEl=document.createElement("div"),this.overlayEl.className="sc-tp-overlay",this.overlayEl.setAttribute("role","status"),this.overlayBoxEl=document.createElement("div"),this.overlayBoxEl.className="sc-tp-overlay-box",this.overlayEl.appendChild(this.overlayBoxEl),this.liveRegionEl=document.createElement("div"),this.liveRegionEl.className="sc-tp-sr",this.liveRegionEl.setAttribute("aria-live","polite"),this.stageEl.appendChild(this.canvasEl),this.stageEl.appendChild(this.hotspotsEl),this.stageEl.appendChild(this.topbarEl),this.stageEl.appendChild(this.controlsEl),this.stageEl.appendChild(this.minimapEl),this.stageEl.appendChild(this.overlayEl),this.stageEl.appendChild(this.liveRegionEl),this.rootEl.appendChild(t),this.rootEl.appendChild(this.stageEl),this.container.appendChild(this.rootEl),this.renderer=new Kt(this.canvasEl,{forceCanvas2D:this.options.forceCanvas2D}),this._syncViewportSize()}_bindEvents(){this._onPointerDown=t=>{if(!(this.destroyed||this.transitioning)&&!(t.target&&typeof t.target.closest=="function"&&(t.target.closest("button")||t.target.closest(".sc-tp-minimap")))&&(this.dragActive=!0,this.lastPointer={x:t.clientX,y:t.clientY},typeof this.stageEl.setPointerCapture=="function"&&t.pointerId!=null))try{this.stageEl.setPointerCapture(t.pointerId)}catch{}},this._onPointerMove=t=>{if(!this.dragActive||!this.lastPointer||this.destroyed)return;const i=t.clientX-this.lastPointer.x,e=t.clientY-this.lastPointer.y;this.lastPointer={x:t.clientX,y:t.clientY},this.yawDeg=ue(this.yawDeg+i*.28),this.pitchDeg=ft(this.pitchDeg+e*.2),this._renderScene()},this._onPointerUp=()=>{this.dragActive=!1,this.lastPointer=null},this._onWheel=t=>{this.destroyed||!this.manifest||(typeof t.preventDefault=="function"&&t.preventDefault(),this.fovDeg=ut(this.fovDeg+Math.sign(t.deltaY||0)*4),this.baseFovDeg=this.fovDeg,this._renderScene())},this._onKeyDown=t=>{if(this.destroyed||!this.manifest)return;const i=t.key||"",e=i.toLowerCase();if(i==="ArrowLeft"||e==="a")typeof t.preventDefault=="function"&&t.preventDefault(),this.lookBy(18,0);else if(i==="ArrowRight"||e==="d")typeof t.preventDefault=="function"&&t.preventDefault(),this.lookBy(-18,0);else if(i==="ArrowUp"||e==="w")typeof t.preventDefault=="function"&&t.preventDefault(),this.stepForward();else if(i==="ArrowDown"||e==="s")typeof t.preventDefault=="function"&&t.preventDefault(),this.lookBy(180,0);else if(i==="Home"){typeof t.preventDefault=="function"&&t.preventDefault();const s=this.getCurrentNode();s&&(this.yawDeg=ue(s.defaultYawDeg),this.pitchDeg=-3,this._renderScene())}},this._onTurnLeft=()=>this.lookBy(25,0),this._onTurnRight=()=>this.lookBy(-25,0),this._onStepForward=()=>this.stepForward(),this._onFullscreen=()=>{var t,i,e,s,a;typeof document>"u"||(document.fullscreenElement===this.rootEl?(e=(t=document.exitFullscreen)==null?void 0:(i=t.call(document)).catch)==null||e.call(i,()=>{}):typeof this.rootEl.requestFullscreen=="function"&&((a=(s=this.rootEl.requestFullscreen()).catch)==null||a.call(s,()=>{})))},this._onResize=()=>{this._syncViewportSize(),this._renderScene()},this.stageEl.addEventListener("pointerdown",this._onPointerDown),this.stageEl.addEventListener("pointermove",this._onPointerMove),this.stageEl.addEventListener("pointerup",this._onPointerUp),this.stageEl.addEventListener("pointercancel",this._onPointerUp),this.stageEl.addEventListener("wheel",this._onWheel,{passive:!1}),this.stageEl.addEventListener("keydown",this._onKeyDown),this.turnLeftBtn.addEventListener("click",this._onTurnLeft),this.turnRightBtn.addEventListener("click",this._onTurnRight),this.stepBtn.addEventListener("click",this._onStepForward),this.fullscreenBtn.addEventListener("click",this._onFullscreen),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this._onResize),typeof ResizeObserver=="function"&&(this.resizeObserver=new ResizeObserver(this._onResize),this.resizeObserver.observe(this.stageEl))}_syncViewportSize(){var s;let t=960,i=540;if(typeof this.stageEl.getBoundingClientRect=="function"){const a=this.stageEl.getBoundingClientRect();a&&a.width>0&&a.height>0&&(t=a.width,i=a.height)}const e=typeof window<"u"&&window.devicePixelRatio||1;(s=this.renderer)==null||s.resize(t,i,e)}_textureKey(t,i=this.variantId,e=this.mood){return`${t}|${i}|${e}`}getNode(t){var i;return(((i=this.manifest)==null?void 0:i.nodes)||[]).find(e=>e.id===t)||null}getCurrentNode(){return this.getNode(this.currentNodeId)}getOutgoingLinks(t=this.currentNodeId){var i;return(((i=this.manifest)==null?void 0:i.links)||[]).filter(e=>e.fromNodeId===t)}getState(){var t;return{nodeId:this.currentNodeId,yawDeg:this.yawDeg,pitchDeg:this.pitchDeg,fovDeg:this.fovDeg,variantId:this.variantId,mood:this.mood,rendererMode:((t=this.renderer)==null?void 0:t.mode)||"none",loadedTextures:Array.from(this.loadedTier.entries()).map(([i,e])=>({key:i,tier:e}))}}setShowMinimap(t){var i;this.showMinimap=!!t,(i=this.minimapEl)==null||i.classList.toggle("is-hidden",!this.showMinimap)}setDemoWatermark(t){var i;this.demoWatermark=!!t,(i=this.demoBadgeEl)==null||i.classList.toggle("is-hidden",!this.demoWatermark)}setTheme(t){var i;this.theme=t==="light"?"light":"dark",(i=this.rootEl)==null||i.setAttribute("data-theme",this.theme),this._renderMinimap()}lookBy(t,i=0){this.yawDeg=ue(this.yawDeg+t),this.pitchDeg=ft(this.pitchDeg+i),this._renderScene()}async loadManifestUrl(t,i={}){var e,s;if(!this.destroyed){this.baseHref=Se(t),this._showLoadingState("Loading virtual tour manifest...");try{if(!this.fetchFn)throw new Error("fetch API is unavailable in this environment.");const a=await this.fetchFn(this.baseHref);if(!a.ok)throw new Error(`Failed to fetch tour manifest (HTTP ${a.status})`);const c=await a.json();if(this.destroyed)return;this.setManifest(c,i)}catch(a){const c=a instanceof Error?a:new Error(String(a));this._showErrorState("Could not load virtual tour",c.message,()=>{this.loadManifestUrl(t,i)}),(s=(e=this.options).onError)==null||s.call(e,c)}}}setManifest(t,i={}){var s,a,c,r,h,d,v;if(this.destroyed)return;if(!t||!Array.isArray(t.nodes)||t.nodes.length===0){this.manifest=t||null,this._showEmptyState("This project has no 360-degree viewpoints yet.");return}this.manifest=t,this.variantId=i.variantId||this.options.variantId||t.defaultVariantId||((a=(s=t.variants)==null?void 0:s[0])==null?void 0:a.id)||"default";const e=i.startNodeId&&((c=this.getNode(i.startNodeId))==null?void 0:c.id)||this.options.startNodeId&&((r=this.getNode(this.options.startNodeId))==null?void 0:r.id)||t.defaultNodeId&&((h=this.getNode(t.defaultNodeId))==null?void 0:h.id)||t.nodes[0].id;this._hideOverlay(),this.jumpToNode(e),(v=(d=this.options).onReady)==null||v.call(d,this)}jumpToNode(t,i){var s,a,c;const e=this.getNode(t);!e||this.destroyed||(this.transitioning=!1,(s=this.stageEl)==null||s.setAttribute("data-transitioning","false"),this.transitionRaf&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.transitionRaf),this.transitionRaf=0),this.prevNodeId=this.currentNodeId,this.currentNodeId=e.id,this.yawDeg=ue(i!==void 0?i:e.defaultYawDeg),this.pitchDeg=-3,this.fovDeg=this.baseFovDeg,this.transitionMix=1,this._disposeFarTextures(e.id),this._loadNodeProgressive(e.id,!0),this._prefetchNeighbors(e.id),this._updateHud(e),this._renderScene(),this._announceNode(e),(c=(a=this.options).onNodeChange)==null||c.call(a,{nodeId:e.id,node:e,yawDeg:this.yawDeg,pitchDeg:this.pitchDeg}))}stepForward(){const t=this.getOutgoingLinks(this.currentNodeId);if(t.length===0)return!1;let i=t[0],e=Math.abs(qe(i.azimuthDeg,this.yawDeg));for(let s=1;s<t.length;s++){const a=Math.abs(qe(t[s].azimuthDeg,this.yawDeg));a<e&&(i=t[s],e=a)}return this.navigateToLink(i)}navigateToLink(t){var _;if(!t||this.destroyed||this.transitioning)return!1;const i=this.getNode(t.toNodeId);if(!i)return!1;const e=ue(t.arrivalYawDeg!==void 0?t.arrivalYawDeg:i.defaultYawDeg);if(qt())return this.jumpToNode(i.id,e),!0;this._loadNodeProgressive(i.id,!1);const s=this.currentNodeId,a=this.yawDeg,c=this.pitchDeg,r=ue(t.azimuthDeg),h=qe(r,a),d=this.baseFovDeg,v=Math.max(44,d-16),E=Math.max(120,Number(t.transitionMs)||420);this.transitioning=!0,(_=this.stageEl)==null||_.setAttribute("data-transitioning","true"),this.prevNodeId=s,this.transitionMix=0;let b=!1;const f=typeof performance<"u"?performance.now():Date.now(),M=I=>{var Y,B,A;if(this.destroyed)return;const L=(I||Date.now())-f,k=Math.min(1,L/E);if(k<.45){const C=k/.45,U=C*C*(3-2*C);this.yawDeg=ue(a+h*U*.65),this.pitchDeg=c*(1-U)+-3*U,this.fovDeg=d-(d-v)*U,this.transitionMix=U*.35,this._renderScene()}else{b||(b=!0,this.currentNodeId=i.id,this.yawDeg=e,this.pitchDeg=-3,this._updateHud(i),this._announceNode(i));const C=(k-.45)/.55,U=1-Math.pow(1-C,2);this.fovDeg=v+(d-v)*U,this.transitionMix=.35+.65*U,this._renderScene()}k<1?this.transitionRaf=typeof requestAnimationFrame=="function"?requestAnimationFrame(M):setTimeout(()=>M(Date.now()),16):(this.transitioning=!1,(Y=this.stageEl)==null||Y.setAttribute("data-transitioning","false"),this.transitionRaf=0,this.prevNodeId="",this.fovDeg=d,this.yawDeg=e,this.pitchDeg=-3,this.transitionMix=1,this._disposeFarTextures(i.id),this._prefetchNeighbors(i.id),this._renderScene(),(A=(B=this.options).onNodeChange)==null||A.call(B,{nodeId:i.id,node:i,yawDeg:this.yawDeg,pitchDeg:this.pitchDeg}))};return typeof requestAnimationFrame=="function"?this.transitionRaf=requestAnimationFrame(M):M(f+E),!0}_loadNodeProgressive(t,i){const e=this.getNode(t);if(!e||this.destroyed)return;const s=gt(e,this.variantId,this.mood);if(!s||!s.previewUrl&&!s.fullUrl)return;const a=this._textureKey(t),c=this.loadedTier.get(a);if(c==="full")return;const r=Se(s.previewUrl,this.baseHref),h=Se(s.fullUrl,this.baseHref);!c&&r?this._fetchTextureTier(t,a,r,"preview",i).then(()=>{h&&h!==r&&!this.destroyed&&this._fetchTextureTier(t,a,h,"full",!1)}):h&&c!=="full"&&this._fetchTextureTier(t,a,h,"full",i)}_fetchTextureTier(t,i,e,s,a){const c=`${i}|${s}`;if(this.inflightLoads.has(c))return this.inflightLoads.get(c);const r=this.loadImageFn(e).then(h=>{var b;if(this.destroyed)return;const v=mt(this.manifest,this.currentNodeId).get(t);this.currentNodeId&&v!==void 0&&v>2||this.loadedTier.get(i)==="full"&&s==="preview"||((b=this.renderer)==null||b.uploadTexture(i,h),this.loadedTier.set(i,s),(t===this.currentNodeId||t===this.prevNodeId)&&this._renderScene())}).catch(()=>{a&&t===this.currentNodeId&&this._renderScene()}).finally(()=>{this.inflightLoads.delete(c)});return this.inflightLoads.set(c,r),r}_prefetchNeighbors(t){const i=this.getOutgoingLinks(t);for(const e of i){if(!e.toNodeId||e.toNodeId===t)continue;const s=this.getNode(e.toNodeId);if(!s)continue;const a=gt(s,this.variantId,this.mood);if(!(a!=null&&a.previewUrl))continue;const c=this._textureKey(s.id);if(this.loadedTier.has(c))continue;const r=Se(a.previewUrl,this.baseHref);r&&this._fetchTextureTier(s.id,c,r,"preview",!1)}}_disposeFarTextures(t){var e;if(!this.manifest||!t)return;const i=mt(this.manifest,t);for(const s of Array.from(this.loadedTier.keys())){const a=s.split("|")[0],c=i.get(a);(c===void 0||c>2)&&((e=this.renderer)==null||e.disposeTexture(s),this.loadedTier.delete(s))}}_updateHud(t){var s,a,c;this.roomTitleEl.textContent=t.label||t.id;const i=[];typeof t.areaM2=="number"&&Number.isFinite(t.areaM2)&&i.push(`${t.areaM2.toFixed(1)} m²`);const e=(c=(((a=(s=this.manifest)==null?void 0:s.minimap)==null?void 0:a.levels)||[]).find(r=>r.id===t.levelId))==null?void 0:c.label;e&&i.push(e),this.roomMetaEl.textContent=i.join(" · "),this.minimapActiveEl.textContent=t.label||t.id}_announceNode(t){const e=this.getOutgoingLinks(t.id).map(s=>{var a;return((a=this.getNode(s.toNodeId))==null?void 0:a.label)||s.toNodeId}).join(", ");this.liveRegionEl.textContent=e?`Entered ${t.label||t.id}. Connected rooms: ${e}.`:`Entered ${t.label||t.id}.`}_renderScene(){var a;if(this.destroyed||!this.manifest)return;const t=this.getCurrentNode();if(!t)return;const i=this._textureKey(t.id),e=this.transitioning&&this.prevNodeId?this._textureKey(this.prevNodeId):i,s=this.transitioning?this.transitionMix:1;(a=this.renderer)==null||a.render({yawDeg:this.yawDeg,pitchDeg:this.pitchDeg,fovDeg:this.fovDeg,fromKey:e,toKey:i,mix:s}),this.compassEl.textContent=jt(this.yawDeg),this._renderHotspots(t),this._renderMinimap()}_renderHotspots(t){var v,E,b;if(!this.hotspotsEl||typeof document>"u")return;const i=document.activeElement,e=i&&typeof this.hotspotsEl.contains=="function"&&this.hotspotsEl.contains(i)&&((v=i.getAttribute)==null?void 0:v.call(i,"data-link-id"))||null;if(this.transitioning){if(this.hotspotsEl.children.length>0){if(e&&typeof this.stageEl.focus=="function")try{this.stageEl.focus({preventScroll:!0})}catch{this.stageEl.focus()}this.hotspotsEl.innerHTML=""}return}let s=960,a=540;if(typeof this.stageEl.getBoundingClientRect=="function"){const f=this.stageEl.getBoundingClientRect();f&&f.width>0&&f.height>0&&(s=f.width,a=f.height)}const c=new Map;for(const f of Array.from(this.hotspotsEl.children||[])){const M=(E=f.getAttribute)==null?void 0:E.call(f,"data-link-id");M&&c.set(M,f)}const r=new Set,h=this.getOutgoingLinks(t.id);for(const f of h){const M=typeof f.pitchDeg=="number"?f.pitchDeg:-15,_=zt(f.azimuthDeg,M,this.yawDeg,this.pitchDeg,this.fovDeg,s,a);if(!_)continue;r.add(f.id);const I=this.getNode(f.toNodeId),L=(I==null?void 0:I.label)||f.toNodeId;let k=c.get(f.id);if(!k){k=document.createElement("button"),k.type="button",k.className="sc-tp-door",k.setAttribute("data-link-id",f.id);const B=document.createElement("span");B.className="sc-tp-door-ring",B.setAttribute("aria-hidden","true");const A=document.createElement("span");A.className="sc-tp-door-label",k.appendChild(B),k.appendChild(A),k.addEventListener("click",C=>{if(C.stopPropagation(),typeof this.stageEl.focus=="function")try{this.stageEl.focus({preventScroll:!0})}catch{this.stageEl.focus()}const U=this.getOutgoingLinks(this.currentNodeId).find(z=>z.id===f.id);this.navigateToLink(U||f)}),this.hotspotsEl.appendChild(k)}k.setAttribute("data-to-node",f.toNodeId),k.setAttribute("aria-label",`Go to ${L}`),k.style.left=`${_.x.toFixed(1)}px`,k.style.top=`${_.y.toFixed(1)}px`;const Y=(b=k.children)==null?void 0:b[1];Y&&Y.textContent!==L&&(Y.textContent=L)}let d=!1;for(const[f,M]of c.entries())r.has(f)||(f===e&&(d=!0),typeof M.remove=="function"?M.remove():typeof this.hotspotsEl.removeChild=="function"&&this.hotspotsEl.removeChild(M));if(d&&typeof this.stageEl.focus=="function")try{this.stageEl.focus({preventScroll:!0})}catch{this.stageEl.focus()}}_renderMinimap(){var me,ge,ce,O;if(!this.minimapSvgEl||!this.manifest||!this.showMinimap)return;const t=this.manifest.nodes||[];if(t.length===0)return;const[i,e,s,a]=Gt(this.manifest),c=220,r=154,h=16,d=Math.max(1,s-i),v=Math.max(1,a-e),E=Math.min((c-h*2)/d,(r-h*2)/v),b=(c-d*E)*.5,f=(r-v*E)*.5,M=p=>[b+((Number(p==null?void 0:p[0])||0)-i)*E,f+(a-(Number(p==null?void 0:p[1])||0))*E],_=this.theme==="dark",I=_?"#1d222e":"#f1ece3",L=_?"#9ca3af":"#3a352f",k=_?"#f59e0b":"#9a4207",Y=_?"#f3f4f6":"#1f1d1a",B="http://www.w3.org/2000/svg";this.minimapSvgEl.innerHTML="";const A=document.createElementNS(B,"rect");A.setAttribute("x","1"),A.setAttribute("y","1"),A.setAttribute("width",String(c-2)),A.setAttribute("height",String(r-2)),A.setAttribute("rx","4"),A.setAttribute("fill",I),A.setAttribute("stroke",L),A.setAttribute("stroke-width","1"),this.minimapSvgEl.appendChild(A);const C=(ge=(me=this.manifest)==null?void 0:me.minimap)==null?void 0:ge.svgUrl;if(C&&typeof C=="string"&&C.trim()){const p=Se(C.trim(),this.baseHref);if(p&&!((ce=this._failedMinimapUrls)!=null&&ce.has(p))){const y=document.createElementNS(B,"image");y.setAttribute("data-testid","minimap-svg-underlay"),y.setAttribute("href",p),y.setAttribute("x","4"),y.setAttribute("y","4"),y.setAttribute("width",String(c-8)),y.setAttribute("height",String(r-8)),y.setAttribute("preserveAspectRatio","xMidYMid meet"),y.setAttribute("opacity","0.82"),y.addEventListener("error",()=>{this._failedMinimapUrls=this._failedMinimapUrls||new Set,this._failedMinimapUrls.add(p),typeof y.remove=="function"&&y.remove()}),this.minimapSvgEl.appendChild(y)}}const U=new Set;for(const p of this.manifest.links||[]){const y=[p.fromNodeId,p.toNodeId].sort().join(":");if(U.has(y))continue;U.add(y);const K=this.getNode(p.fromNodeId),H=this.getNode(p.toNodeId);if(!K||!H)continue;const[N,R]=M(K.posMm),[W,$]=M(H.posMm),V=document.createElementNS(B,"line");V.setAttribute("x1",N.toFixed(1)),V.setAttribute("y1",R.toFixed(1)),V.setAttribute("x2",W.toFixed(1)),V.setAttribute("y2",$.toFixed(1)),V.setAttribute("stroke",L),V.setAttribute("stroke-width","1.4"),V.setAttribute("stroke-dasharray","4 3"),this.minimapSvgEl.appendChild(V)}const z=this.getCurrentNode();if(z){const[p,y]=M(z.posMm),K=Math.min(44,Math.max(20,this.fovDeg*.42)),H=(this.yawDeg-K)*Math.PI/180,N=(this.yawDeg+K)*Math.PI/180,R=30,W=p+Math.cos(H)*R,$=y-Math.sin(H)*R,V=p+Math.cos(N)*R,te=y-Math.sin(N)*R,X=document.createElementNS(B,"path");X.setAttribute("data-testid","minimap-fov-cone"),X.setAttribute("data-yaw",String(Math.round(this.yawDeg))),X.setAttribute("d",`M ${p.toFixed(1)} ${y.toFixed(1)} L ${W.toFixed(1)} ${$.toFixed(1)} A ${R} ${R} 0 0 0 ${V.toFixed(1)} ${te.toFixed(1)} Z`),X.setAttribute("fill",k),X.setAttribute("opacity","0.38"),this.minimapSvgEl.appendChild(X)}let ee=0;if(typeof this.minimapSvgEl.getBoundingClientRect=="function"&&(ee=this.minimapSvgEl.getBoundingClientRect().width||0),ee<=0){let p=960;typeof((O=this.stageEl)==null?void 0:O.getBoundingClientRect)=="function"&&(p=this.stageEl.getBoundingClientRect().width||960),ee=p<=639?104:176}const oe=Math.max(18,Math.ceil(22.5*c/Math.max(80,ee)));for(const p of t){const y=p.id===this.currentNodeId,[K,H]=M(p.posMm),N=document.createElementNS(B,"g");N.setAttribute("role","button"),N.setAttribute("tabindex","0"),N.setAttribute("data-minimap-node",p.id),N.setAttribute("aria-label",`Jump to ${p.label||p.id}`),N.style.cursor="pointer";const R=document.createElementNS(B,"circle");R.setAttribute("cx",K.toFixed(1)),R.setAttribute("cy",H.toFixed(1)),R.setAttribute("r",String(oe)),R.setAttribute("fill","transparent");const W=document.createElementNS(B,"circle");W.setAttribute("cx",K.toFixed(1)),W.setAttribute("cy",H.toFixed(1)),W.setAttribute("r",y?"5.5":"4"),W.setAttribute("fill",y?k:I),W.setAttribute("stroke",y?Y:k),W.setAttribute("stroke-width","1.8"),N.appendChild(R),N.appendChild(W),N.addEventListener("click",$=>{$.stopPropagation(),this.jumpToNode(p.id)}),N.addEventListener("keydown",$=>{($.key==="Enter"||$.key===" ")&&($.preventDefault(),this.jumpToNode(p.id))}),this.minimapSvgEl.appendChild(N)}}_showLoadingState(t){this.overlayBoxEl.innerHTML="";const i=document.createElement("h2");i.textContent="Loading 360° Tour";const e=document.createElement("p");e.textContent=t,this.overlayBoxEl.appendChild(i),this.overlayBoxEl.appendChild(e),this.overlayEl.classList.add("is-visible")}_showEmptyState(t){this.overlayBoxEl.innerHTML="";const i=document.createElement("h2");i.textContent="No Tour Viewpoints";const e=document.createElement("p");e.textContent=t,this.overlayBoxEl.appendChild(i),this.overlayBoxEl.appendChild(e),this.overlayEl.classList.add("is-visible")}_showErrorState(t,i,e){this.overlayBoxEl.innerHTML="";const s=document.createElement("h2");s.textContent=t;const a=document.createElement("p");a.textContent=i;const c=document.createElement("button");c.type="button",c.className="sc-tp-action-btn",c.textContent="Retry",c.addEventListener("click",e),this.overlayBoxEl.appendChild(s),this.overlayBoxEl.appendChild(a),this.overlayBoxEl.appendChild(c),this.overlayEl.classList.add("is-visible")}_hideOverlay(){this.overlayEl.classList.remove("is-visible")}destroy(){var t,i,e,s,a,c,r,h,d,v,E,b;this.destroyed||(this.destroyed=!0,this.transitionRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(this.transitionRaf),(t=this.resizeObserver)==null||t.disconnect(),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this._onResize),(i=this.stageEl)==null||i.removeEventListener("pointerdown",this._onPointerDown),(e=this.stageEl)==null||e.removeEventListener("pointermove",this._onPointerMove),(s=this.stageEl)==null||s.removeEventListener("pointerup",this._onPointerUp),(a=this.stageEl)==null||a.removeEventListener("pointercancel",this._onPointerUp),(c=this.stageEl)==null||c.removeEventListener("wheel",this._onWheel),(r=this.stageEl)==null||r.removeEventListener("keydown",this._onKeyDown),(h=this.turnLeftBtn)==null||h.removeEventListener("click",this._onTurnLeft),(d=this.turnRightBtn)==null||d.removeEventListener("click",this._onTurnRight),(v=this.stepBtn)==null||v.removeEventListener("click",this._onStepForward),(E=this.fullscreenBtn)==null||E.removeEventListener("click",this._onFullscreen),(b=this.renderer)==null||b.destroy(),this.loadedTier.clear(),this.inflightLoads.clear(),this.rootEl&&this.rootEl.parentNode===this.container&&this.container.removeChild(this.rootEl))}}function Xt(){if(typeof window>"u"||typeof HTMLElement>"u"||!window.customElements||window.customElements.get("spatiocad-tour"))return;class n extends HTMLElement{static get observedAttributes(){return["tour-url","start-node-id","hide-minimap","theme","demo-watermark"]}constructor(){super(),this._player=null,this._manifest=null}get player(){return this._player}get manifest(){return this._manifest}set manifest(i){this._manifest=i,this._player&&i&&this._player.setManifest(i,{startNodeId:this.getAttribute("start-node-id")||void 0})}connectedCallback(){this.style.display||(this.style.display="block"),this._mount()}disconnectedCallback(){var i;(i=this._player)==null||i.destroy(),this._player=null}attributeChangedCallback(i,e,s){if(!(e===s||!this.isConnected)){if(i==="hide-minimap"&&this._player){const a=s!==null&&s!=="false";this._player.setShowMinimap(!a);return}if(i==="theme"&&this._player){this._player.setTheme(s==="light"?"light":"dark");return}if(i==="demo-watermark"&&this._player){this._player.setDemoWatermark(s!=="false");return}this._mount()}}_mount(){var s;(s=this._player)==null||s.destroy();const i=this.hasAttribute("hide-minimap")&&this.getAttribute("hide-minimap")!=="false",e=this.getAttribute("demo-watermark")!=="false";this._player=new _t(this,{tourUrl:this.getAttribute("tour-url")||void 0,manifest:this._manifest||void 0,startNodeId:this.getAttribute("start-node-id")||void 0,showMinimap:!i,demoWatermark:e,theme:this.getAttribute("theme")==="light"?"light":"dark",onReady:()=>{this.dispatchEvent(new CustomEvent("spatiocad:tour-ready",{bubbles:!0}))},onNodeChange:a=>{this.dispatchEvent(new CustomEvent("spatiocad:tour-node",{bubbles:!0,detail:a}))},onError:a=>{this.dispatchEvent(new CustomEvent("spatiocad:tour-error",{bubbles:!0,detail:{error:a,message:(a==null?void 0:a.message)||String(a)}}))}})}}window.customElements.define("spatiocad-tour",n)}Xt();function Jt(n,t){return new _t(n,t)}const D=3e4,Ie=6e4;function Zt(n){const t=n.ok!==!1,i="result"in n?n.result:n,e="error"in n?n.error:void 0;return{ok:t,result:i,error:e}}const tt=x.forwardRef(function({apiKey:t,editorId:i,style:e,className:s,minHeight:a="600px",src:c,options:r,appearance:h,viewMode:d,walk:v,walkMode:E,tourUrl:b,tourManifest:f,showMinimap:M,startNodeId:_,hideViewModeSwitcher:I,onLoad:L,onReady:k,onChange:Y,onOpen:B,onSave:A,onError:C},U){const z=et(t,r),ee=b??(r==null?void 0:r.tourUrl),oe=f??(r==null?void 0:r.tourManifest),me=M??(r==null?void 0:r.showMinimap)??!0,ge=_??(r==null?void 0:r.startNodeId),ce=I??(r==null?void 0:r.hideViewModeSwitcher)??!1,O=!!(ee||oe),p=d??(r==null?void 0:r.viewMode),y=v??E??(r==null?void 0:r.walk)??(r==null?void 0:r.walkMode),K=p??(O?"tour":"2d"),[H,N]=x.useState(K),[R,W]=x.useState(!O||K!=="tour"),[$,V]=x.useState(null),te=x.useRef(null),X=x.useRef(null),ne=x.useRef(null),Z=x.useRef(R);Z.current=R;const Te=x.useRef(K!=="tour"?K:"2d"),se=x.useRef(new Ut),de=x.useRef({}),De=x.useRef(!1),G=x.useRef(!1),Pe=x.useRef([]),ie=x.useRef([]),Ye=x.useMemo(()=>!r&&!O&&!p&&y===void 0&&!ce?r:{...r??{},...p?{viewMode:p}:{},...y!==void 0?{walk:!!y,walkMode:!!y}:{},...O?{hideViewModeSwitcher:!0,viewMode:H!=="tour"?H:Te.current}:ce?{hideViewModeSwitcher:!0}:{}},[r,O,p,y,ce,H]),S=x.useRef({apiKey:z,options:Ye,appearance:h,hasExternalTour:O,onLoad:L,onReady:k,onChange:Y,onOpen:B,onSave:A,onError:C});S.current={apiKey:z,options:Ye,appearance:h,hasExternalTour:O,onLoad:L,onReady:k,onChange:Y,onOpen:B,onSave:A,onError:C};const Ae=JSON.stringify([z??null,c??null,(r==null?void 0:r.baseUrl)??null,!!(r!=null&&r.webgl),!!(r!=null&&r.persist),(r==null?void 0:r.locale)??null,(r==null?void 0:r.assetsBaseUrl)??null,!!(r!=null&&r.includeApiKeyInUrl),O]),{iframeUrl:Ce,targetOrigin:Ne}=x.useMemo(()=>Pt({src:c,apiKey:z,options:S.current.options,appearance:S.current.appearance}),[Ae,R]),le=x.useRef(Ne);le.current=Ne;const Ee=o=>{var m;const l=(m=te.current)==null?void 0:m.contentWindow;if(!l)throw new Error("SpatioCAD iframe is not mounted");l.postMessage(o,le.current)},Me=()=>{var g,w;const o=S.current.apiKey,l=(g=te.current)==null?void 0:g.contentWindow;if(!l)return;const m=typeof window<"u"&&((w=window.location)!=null&&w.origin)&&window.location.origin!=="null"?window.location.origin:void 0;l.postMessage({type:"cadcraft:auth-sdk",apiKey:o??"",...o?{}:{mode:"demo"},...m?{origin:m}:{}},le.current)},ke=()=>G.current?Promise.resolve():new Promise(o=>{Pe.current.push(o)}),T=(o,l,m,g)=>{const w=se.current.nextId(),F=se.current.enqueue(w,m,g);try{Ee({...l,type:o,id:w})}catch(fe){se.current.settle(w,!1,void 0,fe instanceof Error?fe.message:String(fe))}return F},q=async(o,l,m,g)=>(await ke(),T(o,l,m,g)),re=async o=>{const{payload:l,nextAppliedColors:m}=He(o,de.current);return de.current=m,Object.keys(l).length===0?{}:await T("cadcraft:exec",{command:"options",params:l},D,"options(appearance)")??{}},ve=async o=>{let l,m;if(typeof o=="string"){const w=kt(o),F=await fetch(w);if(!F.ok)throw new Error(`Failed to fetch design "${w}": HTTP ${F.status}`);m=new Uint8Array(await F.arrayBuffer()),l=Lt(w)}else l=o.name,m=ht(o.bytes);const g=new Promise((w,F)=>{const fe=setTimeout(()=>{ie.current=ie.current.filter(Ue=>Ue.timer!==fe),w({name:l})},Ie);ie.current.push({resolve:w,reject:F,timer:fe})});return Ee({type:"cadcraft:open",name:l,bytes:m}),g},he=x.useMemo(()=>({async setAppearance(o){return await ke(),re(o)},async updateOptions(o){await ke();const l={};if(o.appearance!==void 0){const{payload:g,nextAppliedColors:w}=He(o.appearance,de.current);de.current=w,Object.assign(l,g)}o.locale!==void 0&&(l.interfaceLanguage=o.locale),o.interfaceScale!==void 0&&(l.interfaceScale=o.interfaceScale),o.navigationMode!==void 0&&(l.navigationMode=o.navigationMode),Object.assign(l,Xe(o));let m={};if(Object.keys(l).length>0&&(m=await T("cadcraft:exec",{command:"options",params:l},D,"options(update)")??{}),o.workspaceProfile!==void 0&&await T("cadcraft:exec",{command:"ui.workspace.profile",params:{profile:o.workspaceProfile}},D,"ui.workspace.profile"),o.viewMode!==void 0&&await T("cadcraft:exec",{command:"ui.view_mode",params:{mode:o.viewMode}},D,"ui.view_mode"),o.panels!==void 0){const g=We(o.panels);Object.keys(g).length>0&&await T("cadcraft:control",{method:"ui.set",params:g},D,"ui.set(panels)")}return m},async getOptions(){return await q("cadcraft:exec",{command:"options",params:{}},D,"options(get)")??{}},async inspect(){return await q("cadcraft:control",{method:"ui.inspect",params:{}},D,"ui.inspect")??{}},async loadDesign(o){return await ke(),ve(o)},async loadSample(){return q("cadcraft:exec",{command:"ui.sample",params:{}},Ie,"ui.sample")},async newDrawing(){return q("cadcraft:exec",{command:"new",params:{}},D,"new")},async setViewMode(o){if(S.current.hasExternalTour){if(N(o),o==="tour")return{ok:!0,mode:"tour"};Te.current=o,Z.current||W(!0)}return q("cadcraft:exec",{command:"ui.view_mode",params:{mode:o}},D,"ui.view_mode")},async exportDesign(o="dxf"){if(o==="glb"){const g=await q("cadcraft:exec",{command:"spatio.export.glb",params:{returnBase64:!0}},Ie,"spatio.export.glb"),w=typeof(g==null?void 0:g.glbBase64)=="string"?g.glbBase64:typeof(g==null?void 0:g.data)=="string"?g.data:"";if(!w)throw new Error("GLB export returned no base64 payload");return{name:typeof(g==null?void 0:g.name)=="string"?g.name:"model.glb",bytes:Je(w)}}const l=await q("cadcraft:exec",{command:"export",params:{format:o}},Ie,`export(${o})`),m=typeof(l==null?void 0:l.data)=="string"?l.data:"";if(!m)throw new Error(`Export (${o}) returned no base64 payload`);return{name:typeof(l==null?void 0:l.name)=="string"?l.name:`drawing.${o}`,bytes:Je(m)}},async screenshot(){const o=await q("cadcraft:control",{method:"ui.screenshot",params:{}},Ie,"ui.screenshot");return{pngBase64:typeof(o==null?void 0:o.pngBase64)=="string"?o.pngBase64:"",width:typeof(o==null?void 0:o.width)=="number"?o.width:0,height:typeof(o==null?void 0:o.height)=="number"?o.height:0}},async exec(o,l={}){return q("cadcraft:exec",{command:o,params:l},D,o)},async control(o,l={}){return q("cadcraft:control",{method:o,params:l},D,o)},async cmdline(o){return q("cadcraft:cmdline",{text:o},D,"cmdline")}}),[]);x.useImperativeHandle(U,()=>({editor:he}),[he]),x.useEffect(()=>{var o,l;De.current=!1,G.current=!1,de.current={},se.current.rejectAll("SpatioCAD editor remounted"),!z&&typeof console<"u"&&typeof console.info=="function"&&console.info(Et),V(null),(l=(o=S.current).onLoad)==null||l.call(o,he)},[Ae,z,he]),x.useEffect(()=>{const o=l=>{var fe,Ue,rt,nt,st,at,ot,ct,dt;const m=(fe=te.current)==null?void 0:fe.contentWindow;if(!m||l.source!==m||le.current!=="*"&&l.origin!==le.current)return;const g=l.data;if(!g||typeof g!="object")return;const w=g,F=typeof w.type=="string"?w.type:"";if(F==="cadcraft:auth-required"||F==="cadcraft:ready-for-auth"){Me();return}if(F==="cadcraft:ready"){if(De.current)return;De.current=!0,(async()=>{var J,Q,pe,Fe;try{const u=S.current.options,ye=!!(u!=null&&u.walk||u!=null&&u.walkMode||(u==null?void 0:u.viewMode)==="tour"&&!S.current.hasExternalTour);if(ye||(u==null?void 0:u.walk)!==void 0||(u==null?void 0:u.walkMode)!==void 0)try{Ee({type:"cadcraft:init",options:{walk:ye,walkMode:ye,...u!=null&&u.viewMode?{viewMode:u.viewMode}:{}}})}catch{}const lt=Oe(u==null?void 0:u.appearance,S.current.appearance),xe={};if(lt){const{payload:je,nextAppliedColors:Ct}=He(lt,de.current);de.current=Ct,Object.assign(xe,je)}if((u==null?void 0:u.locale)!==void 0&&(xe.interfaceLanguage=u.locale),(u==null?void 0:u.interfaceScale)!==void 0&&(xe.interfaceScale=u.interfaceScale),(u==null?void 0:u.navigationMode)!==void 0&&(xe.navigationMode=u.navigationMode),u&&Object.assign(xe,Xe(u)),Object.keys(xe).length>0&&await T("cadcraft:exec",{command:"options",params:xe},D,"initial options"),u!=null&&u.workspaceProfile&&await T("cadcraft:exec",{command:"ui.workspace.profile",params:{profile:u.workspaceProfile}},D,"initial workspaceProfile"),u!=null&&u.viewMode)try{await T("cadcraft:exec",{command:"ui.view_mode",params:{mode:u.viewMode}},D,"initial viewMode")}catch{}if(u!=null&&u.panels){const je=We(u.panels);Object.keys(je).length>0&&await T("cadcraft:control",{method:"ui.set",params:je},D,"initial panels")}u!=null&&u.projectUrl&&await ve(u.projectUrl)}catch(u){const ye=u instanceof Error?u:new Error(String(u));(Q=(J=S.current).onError)==null||Q.call(J,ye)}finally{G.current=!0;const u=Pe.current.splice(0);for(const ye of u)ye();(Fe=(pe=S.current).onReady)==null||Fe.call(pe,he)}})();return}if(F==="cadcraft:result"){const J=typeof w.id=="string"?w.id:"";if(J){const{ok:Q,result:pe,error:Fe}=Zt(w);se.current.settle(J,Q,pe,Fe)}return}if(F==="cadcraft:dirty"||F==="cadcraft:change"){(rt=(Ue=S.current).onChange)==null||rt.call(Ue,{dirty:!!w.dirty});return}if(F==="cadcraft:opened"||F==="cadcraft:open"){const J={name:typeof w.name=="string"?w.name:"Drawing.dxf",inspect:w.inspect,shapes:w.shapes},Q=ie.current.shift();Q&&(clearTimeout(Q.timer),Q.resolve(J)),(st=(nt=S.current).onOpen)==null||st.call(nt,J);return}if(F==="cadcraft:save"){const J=typeof w.name=="string"?w.name:"Drawing.dxf",Q=ht(w.bytes);(ot=(at=S.current).onSave)==null||ot.call(at,{name:J,bytes:Q});return}if(F==="cadcraft:failed"||F==="cadcraft:error"){const J=typeof w.error=="string"?w.error:typeof w.message=="string"?w.message:"SpatioCAD engine error",Q=new Error(J);(F==="cadcraft:failed"||!G.current||/ERR_LICENSE|license|apiKey|origin/i.test(J))&&V(J);const pe=ie.current.shift();pe&&(clearTimeout(pe.timer),pe.reject(Q)),(dt=(ct=S.current).onError)==null||dt.call(ct,Q)}};return window.addEventListener("message",o),()=>{window.removeEventListener("message",o),se.current.rejectAll("SpatioCAD editor unmounted");for(const l of ie.current.splice(0))clearTimeout(l.timer),l.reject(new Error("SpatioCAD editor unmounted"))}},[he]);const P=Oe(r==null?void 0:r.appearance,h),Ve=JSON.stringify(P??null);x.useEffect(()=>{G.current&&re(P).catch(o=>{var l,m;(m=(l=S.current).onError)==null||m.call(l,o instanceof Error?o:new Error(String(o)))})},[Ve]);const Le=$e(r),Re=JSON.stringify((r==null?void 0:r.features)??void 0);x.useEffect(()=>{if(!G.current)return;const o={};(r==null?void 0:r.preset)!==void 0&&(o.preset=r.preset),Le!==void 0&&(o.accessMode=Le),(r==null?void 0:r.features)!==void 0&&(o.features=r.features),Object.keys(o).length!==0&&T("cadcraft:exec",{command:"options",params:o},D,"options(embed)").catch(l=>{var m,g;(g=(m=S.current).onError)==null||g.call(m,l instanceof Error?l:new Error(String(l)))})},[r==null?void 0:r.preset,Le,Re]);const be=Ke(r);x.useEffect(()=>{!G.current||be===void 0||T("cadcraft:exec",{command:"options",params:{onboarding:be}},D,"options(onboarding)").catch(o=>{var l,m;(m=(l=S.current).onError)==null||m.call(l,o instanceof Error?o:new Error(String(o)))})},[be]),x.useEffect(()=>{!G.current||(r==null?void 0:r.country)===void 0||T("cadcraft:exec",{command:"options",params:{country:r.country}},D,"options(country)").catch(o=>{var l,m;(m=(l=S.current).onError)==null||m.call(l,o instanceof Error?o:new Error(String(o)))})},[r==null?void 0:r.country]),x.useEffect(()=>{if(!(!G.current||!p)){if(O){if(N(p),p==="tour")return;Te.current=p,W(!0)}T("cadcraft:exec",{command:"ui.view_mode",params:{mode:p}},D,"ui.view_mode").catch(()=>{})}},[p]),x.useEffect(()=>{!G.current||!(r!=null&&r.workspaceProfile)||T("cadcraft:exec",{command:"ui.workspace.profile",params:{profile:r.workspaceProfile}},D,"ui.workspace.profile").catch(o=>{var l,m;(m=(l=S.current).onError)==null||m.call(l,o instanceof Error?o:new Error(String(o)))})},[r==null?void 0:r.workspaceProfile]);const Tt=JSON.stringify((r==null?void 0:r.panels)??null);x.useEffect(()=>{if(!G.current||!(r!=null&&r.panels))return;const o=We(r.panels);Object.keys(o).length!==0&&T("cadcraft:control",{method:"ui.set",params:o},D,"ui.set(panels)").catch(l=>{var m,g;(g=(m=S.current).onError)==null||g.call(m,l instanceof Error?l:new Error(String(l)))})},[Tt]),x.useEffect(()=>{if(!G.current)return;const o={};(r==null?void 0:r.interfaceScale)!==void 0&&(o.interfaceScale=r.interfaceScale),(r==null?void 0:r.navigationMode)!==void 0&&(o.navigationMode=r.navigationMode),Object.keys(o).length!==0&&T("cadcraft:exec",{command:"options",params:o},D,"options(scale/navigation)").catch(l=>{var m,g;(g=(m=S.current).onError)==null||g.call(m,l instanceof Error?l:new Error(String(l)))})},[r==null?void 0:r.interfaceScale,r==null?void 0:r.navigationMode]);const it=x.useRef(r==null?void 0:r.projectUrl);x.useEffect(()=>{const o=r==null?void 0:r.projectUrl;o!==it.current&&(it.current=o,!(!G.current||!o)&&ve(o).catch(l=>{var m,g;(g=(m=S.current).onError)==null||g.call(m,l instanceof Error?l:new Error(String(l)))}))},[r==null?void 0:r.projectUrl]),x.useEffect(()=>{var l;if(!O||!X.current)return;(l=ne.current)==null||l.destroy();const o=(P==null?void 0:P.theme)==="light"?"light":"dark";return ne.current=Jt(X.current,{tourUrl:ee,manifest:oe,startNodeId:ge,showMinimap:me,demoWatermark:!z,theme:o,onReady:()=>{var m,g;Z.current||(g=(m=S.current).onReady)==null||g.call(m,he)},onError:m=>{var g,w;(w=(g=S.current).onError)==null||w.call(g,m)}}),()=>{var m;(m=ne.current)==null||m.destroy(),ne.current=null}},[O,ee,oe,ge]),x.useEffect(()=>{var o;(o=ne.current)==null||o.setShowMinimap(me)},[me]),x.useEffect(()=>{var o;(o=ne.current)==null||o.setDemoWatermark(!z)},[z]),x.useEffect(()=>{var o;(o=ne.current)==null||o.setTheme((P==null?void 0:P.theme)==="light"?"light":"dark")},[P==null?void 0:P.theme]);const we=typeof a=="number"?`${a}px`:a,Dt=o=>{N(o),o!=="tour"&&(Te.current=o,R?G.current&&T("cadcraft:exec",{command:"ui.view_mode",params:{mode:o}},D,"ui.view_mode").catch(()=>{}):W(!0))},At=O?yt({preset:r==null?void 0:r.preset,features:r==null?void 0:r.features,tourUrl:ee,tourManifest:oe}):[],ae=(P==null?void 0:P.theme)==="light";return O?j.jsxs("div",{id:i,className:s,style:{position:"relative",display:"flex",flexDirection:"column",flex:1,width:"100%",height:"100%",minHeight:we,background:ae?"#faf7f2":"#14171f",color:ae?"#1f1d1a":"#f3f4f6",...e},children:[!ce&&j.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px",padding:"6px 10px",background:ae?"#faf7f2":"#14171f",borderBottom:ae?"1px solid rgba(31, 29, 26, 0.18)":"1px solid rgba(243, 244, 246, 0.16)"},children:[j.jsx("style",{children:`
                .sc-react-tab { min-height: 36px; padding: 6px 13px; }
                .sc-react-tab:focus-visible { outline: 2.5px solid ${ae?"#9a4207":"#f59e0b"}; outline-offset: 2px; }
                @media (max-width: 1024px), (pointer: coarse) {
                  .sc-react-tab { min-height: 44px; min-width: 44px; padding: 8px 12px; }
                }
              `}),j.jsx("nav",{role:"tablist","aria-label":"View mode",style:{display:"inline-flex",alignItems:"center",gap:"4px",padding:"3px",borderRadius:"8px",background:ae?"#f1ece3":"#1d222e",border:ae?"1px solid rgba(31, 29, 26, 0.18)":"1px solid rgba(243, 244, 246, 0.16)"},children:At.map(o=>{const l=H===o.id;return j.jsx("button",{type:"button",role:"tab",className:"sc-react-tab","data-view":o.id,"data-testid":`view-tab-${o.id}`,"aria-selected":l,onClick:()=>Dt(o.id),style:{border:"1px solid transparent",background:l?ae?"#9a4207":"#f59e0b":"transparent",color:l?ae?"#ffffff":"#0c0f15":ae?"#1f1d1a":"#f3f4f6",font:"inherit",fontSize:"13px",fontWeight:600,borderRadius:"6px",cursor:"pointer",whiteSpace:"nowrap"},children:o.label},o.id)})})]}),j.jsxs("div",{style:{position:"relative",flex:1,minHeight:0,width:"100%"},children:[j.jsx("div",{ref:X,"data-testid":"spatiocad-tour-container",style:{width:"100%",height:"100%",minHeight:we,display:H==="tour"?"block":"none"}}),R&&j.jsx("iframe",{ref:te,id:i?`${i}-iframe`:void 0,title:"SpatioCAD React BIM Editor",src:Ce,onLoad:Me,"data-testid":"spatiocad-iframe",allow:"clipboard-read; clipboard-write",style:{width:"100%",height:"100%",minHeight:we,border:0,display:H==="tour"?"none":"block"}})]}),$&&j.jsx("div",{role:"alert","data-testid":"spatiocad-sdk-error",style:{position:"absolute",inset:0,flex:1,width:"100%",minHeight:we,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px",background:"#090b10",color:"#e2e8f0",textAlign:"center",zIndex:30,fontFamily:'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'},children:j.jsxs("div",{style:{maxWidth:"480px",padding:"20px 24px",borderRadius:"12px",border:"1px solid rgba(248, 113, 113, 0.35)",background:"rgba(15, 23, 42, 0.96)",boxShadow:"0 16px 40px rgba(0, 0, 0, 0.45)"},children:[j.jsx("div",{style:{fontSize:"15px",fontWeight:600,color:"#fca5a5",marginBottom:"8px"},children:"SpatioCAD SDK Initialization Error"}),j.jsx("div",{style:{fontSize:"13px",lineHeight:1.55,color:"#cbd5e1",marginBottom:"12px"},children:$}),j.jsx("a",{href:"https://spatiocad.com/account",target:"_blank",rel:"noopener noreferrer",style:{display:"inline-block",padding:"6px 12px",borderRadius:"6px",background:"#0284c7",color:"#f0f9ff",fontSize:"12px",fontWeight:600,textDecoration:"none"},children:"Get an SDK Key at spatiocad.com/account"})]})})]}):j.jsxs("div",{id:i,className:s,style:{position:"relative",display:"flex",flex:1,width:"100%",height:"100%",minHeight:we,...e},children:[j.jsx("iframe",{ref:te,id:i?`${i}-iframe`:void 0,title:"SpatioCAD React BIM Editor",src:Ce,onLoad:Me,"data-testid":"spatiocad-iframe",allow:"clipboard-read; clipboard-write",style:{flex:1,width:"100%",height:"100%",minHeight:we,border:0,display:"block"}}),$&&j.jsx("div",{role:"alert","data-testid":"spatiocad-sdk-error",style:{position:"absolute",inset:0,flex:1,width:"100%",minHeight:we,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px",background:"#090b10",color:"#e2e8f0",textAlign:"center",zIndex:30,fontFamily:'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'},children:j.jsxs("div",{style:{maxWidth:"480px",padding:"20px 24px",borderRadius:"12px",border:"1px solid rgba(248, 113, 113, 0.35)",background:"rgba(15, 23, 42, 0.96)",boxShadow:"0 16px 40px rgba(0, 0, 0, 0.45)"},children:[j.jsx("div",{style:{fontSize:"15px",fontWeight:600,color:"#fca5a5",marginBottom:"8px"},children:"SpatioCAD SDK Initialization Error"}),j.jsx("div",{style:{fontSize:"13px",lineHeight:1.55,color:"#cbd5e1",marginBottom:"12px"},children:$}),j.jsx("a",{href:"https://spatiocad.com/account",target:"_blank",rel:"noopener noreferrer",style:{display:"inline-block",padding:"6px 12px",borderRadius:"6px",background:"#0284c7",color:"#f0f9ff",fontSize:"12px",fontWeight:600,textDecoration:"none"},children:"Get an SDK Key at spatiocad.com/account"})]})})]})}),Qt=[{id:"obsidian-studio",name:"Obsidian Studio",description:"Deep obsidian CAD chrome with high-contrast cyan-blue accent.",appearance:{theme:"dark",colors:{background:"#090b10",chrome:"#111520",panel:"#151a26",island:"#1b2232",card:"#1a202e",control:"#22293b",border:"#2d374e",text:"#f1f5f9",textMuted:"#94a3b8",accent:"#38bdf8",accentText:"#082f49",canvas:"#0b0e14",paper:"#ffffff",selection:"#38bdf8",gridMinor:"#161d2b",gridMajor:"#243047",crosshair:"#7dd3fc",grip:"#38bdf8",snap:"#f59e0b"}}},{id:"warm-architectural",name:"Warm Architectural",description:"Charcoal drafting table with warm amber accents.",appearance:{theme:"dark",colors:{background:"#171412",chrome:"#211c18",panel:"#26201b",island:"#2f2822",card:"#2c251f",control:"#382f28",border:"#4a3e35",text:"#faf6f2",textMuted:"#b8aa9e",accent:"#f59e0b",accentText:"#1c1408",canvas:"#1a1613",paper:"#fcfaf7",selection:"#fbbf24",gridMinor:"#26201b",gridMajor:"#3b322a",crosshair:"#fcd34d",grip:"#f59e0b",snap:"#fb7185"}}},{id:"light-daylight",name:"Light Daylight",description:"Crisp studio daylight palette for bright architectural review.",appearance:{theme:"light",colors:{background:"#e2e8f0",chrome:"#f1f5f9",panel:"#eef2ff",island:"#ffffff",card:"#f8fafc",control:"#e2e8f0",border:"#cbd5e1",text:"#0f172a",textMuted:"#475569",accent:"#2563eb",accentText:"#ffffff",canvas:"#f8fafc",paper:"#ffffff",selection:"#2563eb",gridMinor:"#e2e8f0",gridMajor:"#cbd5e1",crosshair:"#1d4ed8",grip:"#2563eb",snap:"#ea580c"}}},{id:"blueprint",name:"Blueprint",description:"Classic architectural Prussian blueprint drafting palette.",appearance:{theme:"dark",colors:{background:"#071a33",chrome:"#0b2547",panel:"#0f2d56",island:"#133766",card:"#11325c",control:"#184278",border:"#245899",text:"#eff6ff",textMuted:"#93c5fd",accent:"#60a5fa",accentText:"#071a33",canvas:"#0a254d",paper:"#f8fafc",selection:"#93c5fd",gridMinor:"#12366b",gridMajor:"#1e4e94",crosshair:"#bae6fd",grip:"#60a5fa",snap:"#fde047"}}},{id:"emerald-bim",name:"Emerald BIM",description:"Sustainable BIM slate workspace with emerald highlights.",appearance:{theme:"dark",colors:{background:"#071310",chrome:"#0d201b",panel:"#112721",island:"#16322a",card:"#142c25",control:"#1b3b32",border:"#265246",text:"#ecfdf5",textMuted:"#86efac",accent:"#10b981",accentText:"#022c22",canvas:"#091814",paper:"#ffffff",selection:"#34d399",gridMinor:"#102922",gridMajor:"#1a4035",crosshair:"#6ee7b7",grip:"#10b981",snap:"#facc15"}}}];exports.APPEARANCE_COLOR_KEYS=ze;exports.APPEARANCE_COLOR_MAP=Be;exports.BIM_EDITOR_PRESETS=Qt;exports.BimEditor=tt;exports.DEFAULT_CDN_BASE_URL=Mt;exports.FEATURE_GROUP_KEYS=vt;exports.GITHUB_PAGES_BASE_URL=Bt;exports.KEYLESS_DEMO_INFO_MESSAGE=Et;exports.MISSING_API_KEY_ERROR=It;exports.PANEL_KEY_MAP=xt;exports.SpatioCadBimEditor=tt;exports.buildAppearanceOptionsPayload=He;exports.buildEmbedOptionsPayload=Xe;exports.buildPanelsUiSetPayload=We;exports.default=tt;exports.mergeAppearance=Oe;exports.resolveAccessMode=$e;exports.resolveApiKey=et;exports.resolveEnabledViewTabs=yt;exports.resolveOnboardingPolicy=Ke;exports.serializeFeaturesParam=wt;
