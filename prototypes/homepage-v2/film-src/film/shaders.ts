// @ts-nocheck
export const FS_VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy,0.0,1.0); }
`;

const NOISE = /* glsl */ `
float hash21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x), mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.2); a*=0.5; } return s; }
`;

/** Liquid mesh-gradient background: domain-warped fbm, drifting light pools, contour hairlines. Scalar light only. */
export const BG_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uLoop; uniform float uAspect; uniform vec3 uPoolA; uniform vec3 uPoolB; uniform float uLift; uniform float uRib;
${NOISE}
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
`;

export const GRID_VERT = /* glsl */ `
varying vec3 vW;
void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }
`;
export const GRID_FRAG = /* glsl */ `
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
`;

/** Solid bodies: almost black with rim + key light, so machines read as volumes under the hairlines */
export const BODY_VERT = /* glsl */ `
varying vec3 vN; varying vec3 vV;
void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }
`;
export const BODY_FRAG = /* glsl */ `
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
`;

/** Morphing particle cloud with staggered flight, flow-field swirl and depth-of-field discs */
export const PT_VERT = /* glsl */ `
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
`;
export const PT_FRAG = /* glsl */ `
precision highp float;
varying float vI; varying float vSoft;
void main(){
  float r=length(gl_PointCoord-0.5)*2.0;
  float a=1.0-smoothstep(1.0-vSoft,1.0,r);
  a*=1.0+0.35*smoothstep(0.55,0.95,r)*(1.0-vSoft); // bokeh rim
  gl_FragColor=vec4(vec3(vI*a),1.0);
}
`;

export const TRI_FRAG = /* glsl */ `
precision highp float;
uniform float uI;
void main(){ gl_FragColor=vec4(vec3(uI),1.0); }
`;
export const TRI_VERT = /* glsl */ `
void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }
`;

// ---------------------------------------------------------------- post
export const DOWN_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh;
void main(){
  vec3 c=texture2D(tSrc,vUv+uTexel*vec2(-0.5,-0.5)).rgb+texture2D(tSrc,vUv+uTexel*vec2(0.5,-0.5)).rgb+texture2D(tSrc,vUv+uTexel*vec2(-0.5,0.5)).rgb+texture2D(tSrc,vUv+uTexel*vec2(0.5,0.5)).rgb;
  c*=0.25;
  float L=c.r;
  float k=max(L-uThresh,0.0);
  gl_FragColor=vec4(vec3(uThresh>0.0? k*k/(k+0.25)+k*0.35 : L),1.0);
}
`;
/** paper theme: coverage of solids for the soft drop shadow (lines are capped so thin strokes barely count) */
export const SHDOWN_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uCap;
void main(){
  // the least of five taps: thin strokes fall away, only filled areas cast a shadow
  float c=min(texture2D(tSrc,vUv).r,uCap);
  c=min(c,texture2D(tSrc,vUv+uTexel*vec2(-2.5,-2.5)).r); c=min(c,texture2D(tSrc,vUv+uTexel*vec2(2.5,-2.5)).r);
  c=min(c,texture2D(tSrc,vUv+uTexel*vec2(-2.5,2.5)).r); c=min(c,texture2D(tSrc,vUv+uTexel*vec2(2.5,2.5)).r);
  gl_FragColor=vec4(vec3(smoothstep(0.02,uCap,c)),1.0);
}
`;
export const BLUR_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uDir;
void main(){
  vec3 c=texture2D(tSrc,vUv).rgb*0.2270270;
  c+=(texture2D(tSrc,vUv+uDir*1.3846154).rgb+texture2D(tSrc,vUv-uDir*1.3846154).rgb)*0.3162162;
  c+=(texture2D(tSrc,vUv+uDir*3.2307692).rgb+texture2D(tSrc,vUv-uDir*3.2307692).rgb)*0.0702703;
  gl_FragColor=vec4(c,1.0);
}
`;
export const COMP_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv; uniform sampler2D tScene; uniform sampler2D tB1; uniform sampler2D tB2; uniform sampler2D tB3; uniform sampler2D tB4; uniform float uBloom; uniform vec2 uStreak;
void main(){
  float s=texture2D(tScene,vUv).r;
  float b=texture2D(tB1,vUv).r*0.6+texture2D(tB2,vUv).r*0.7+texture2D(tB3,vUv).r*0.7+texture2D(tB4,vUv).r*0.55;
  gl_FragColor=vec4(vec3(s+b*uBloom),1.0);
}
`;

/** Frosted glass panel: samples the blurred scene behind it (true background blur) */
export const GLASS_VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }
`;
export const GLASS_FRAG = /* glsl */ `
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
`;

/** Final grade: shoulder, vignette, grain, then a strict ink -> brand -> lilac -> paper gradient map (duotone) */
export const GRADE_FRAG = /* glsl */ `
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
// edge-to-edge white film: the v3 drawing in soft lilac ink — nothing darker than the brand indigo
vec3 palS(float t){
  vec3 c0=vec3(1.0);
  vec3 c1=vec3(245.,245.,253.)/255.;
  vec3 c2=vec3(234.,234.,250.)/255.; // fills
  vec3 c3=vec3(200.,200.,240.)/255.;
  vec3 c4=vec3(163.,162.,224.)/255.; // secondary lines #A3A2E0
  vec3 c5=vec3(116.,115.,203.)/255.; // primary lines
  vec3 c6=vec3(92.,91.,186.)/255.;   // strongest #5C5BBA — still lighter than the link colour #403E8E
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
`;

/** soft contact shadow on the floor (paper theme) */
export const SHADOW_VERT = /* glsl */ `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
export const SHADOW_FRAG = /* glsl */ `
precision highp float; varying vec2 vUv; uniform float uOp; uniform float uK;
void main(){ vec2 q=(vUv-0.5)*2.0; float r=length(q); float a=smoothstep(1.0,0.15,r); gl_FragColor=vec4(vec3(a*a*uK*uOp),1.0); }
`;
