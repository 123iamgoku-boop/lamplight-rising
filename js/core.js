// Rendering core: cel-shaded merged geometry, two moving lights, glow, impact frames.
import * as T from 'three';
import * as Ry from './rays.js';
export const rays = Ry.rays;
T.ColorManagement.enabled = false;
export { T };
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, rnd = (a, b) => a + Math.random() * (b - a);
export const col = c => new T.Color(typeof c === 'string' ? c : `rgb(${c})`);

export const U = {
  sun: { value: V(.42, .72, .55).normalize() }, sunC: { value: col('#c9d2ff') }, amb: { value: col('#5a4a66') }, rim: { value: col('#ff7a3a') },
  fogC: { value: col('#2a1014') }, fogD: { value: .006 }, time: { value: 0 },
  // surface texture, sky colour for reflections, the mirror picture and its matrix, and switches for the costly parts
  mA: { value: null }, mD: { value: null }, skA: { value: col('#0a0618') }, mR: { value: null }, rM: { value: new T.Matrix4() }, refl: { value: 0 }, slick: { value: 0 }, nearR: { value: 10 }, quick: { value: 0 }, hq: { value: 1 }, vol: { value: 1 }, oa: { value: 0 },
  lp: { value: [V(), V(), V()] }, lc: { value: [col('#000'), col('#000'), col('#000')] }, lr: { value: [1, 1, 1] },
};
const HEAD = `uniform vec3 sun,sunC,amb,rim,fogC,skA,lp[3],lc[3];uniform float nearR,quick,fogD,time,lr[3],refl,slick,hq,vol,oa;uniform sampler2D mA,mD,mR;uniform mat4 rM;`;
// ---- one tiling surface texture made here, not downloaded: r height, g and b slope, a roughness (worn plates, cracks, grain)
{ const n = 256, H0 = new Float32Array(n * n), h = (x, y, s) => { const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); }, sm = t => t * t * (3 - 2 * t), vn = (x, y, c, s) => { const i = Math.floor(x), j = Math.floor(y), a = sm(x - i), b = sm(y - j), q = (p, r) => h((p % c + c) % c, (r % c + c) % c, s); return lerp(lerp(q(i, j), q(i + 1, j), a), lerp(q(i, j + 1), q(i + 1, j + 1), a), b); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n, v = y / n; let f = 0, a = .5; for (let o = 0; o < 5; o++) { const c = 4 << o; f += vn(u * c, v * c, c, o) * a; a *= .5; } let d1 = 9, d2 = 9; const c = 6, wx = u * c + (f - .5) * .5, wy = v * c + (f - .5) * .5, I = Math.floor(wx), K = Math.floor(wy); for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) { const X = ((I + p) % c + c) % c, Y = ((K + q) % c + c) % c, dx = I + p + h(X, Y, 9) - wx, dy = K + q + h(X, Y, 11) - wy, d = Math.hypot(dx, dy); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } const crack = Math.min(1, (d2 - d1) * 7), sc = Math.max(0, vn(u * 64 + v * 6, v * 6, 64, 21) - .82) * 2; H0[y * n + x] = clamp(f * .72 + crack * .3 - sc * .35, 0, 1); }
  const D = new Uint8Array(n * n * 4), at = (x, y) => H0[((y + n) % n) * n + (x + n) % n]; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4, v = at(x, y); D[i] = v * 255; D[i + 1] = clamp(128 - (at(x + 1, y) - at(x - 1, y)) * 520, 0, 255); D[i + 2] = clamp(128 - (at(x, y + 1) - at(x, y - 1)) * 520, 0, 255); D[i + 3] = clamp(.92 - v * .62 + (h(x, y, 3) - .5) * .12, .1, 1) * 255; }
  const t = new T.DataTexture(D, n, n, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.mA.value = t; const z = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); z.needsUpdate = true; U.mR.value = U.none = z; }
// ---- a second one for looking closely: r blades and fur, g stone and grit, b scales and hide, a woven cloth
{ const n = 256, A = [0, 1, 2, 3].map(() => new Float32Array(n * n)), w = v => (v % n + n) % n; let sd = 77; const R1 = () => { sd = sd * 16807 % 2147483647; return sd / 2147483647; };
  for (let i = 0; i < 3400; i++) { let x = R1() * n, y = R1() * n; const a = (R1() - .5) * 1.1, l = 12 + R1() * 26, k = .35 + R1() * .65, dx = Math.sin(a), dy = -Math.cos(a), b = (R1() - .5) * .05; let d = a; for (let s = 0; s < l; s++) { d += b; x += Math.sin(d) * .8; y -= Math.cos(d) * .8; const v = k * (.35 + .65 * s / l), o = w(y | 0) * n + w(x | 0); A[0][o] = Math.max(A[0][o] * .55, v); const o2 = w(y | 0) * n + w((x | 0) + 1); A[0][o2] = Math.max(A[0][o2], v * .55); } }
  for (let i = 0; i < 1500; i++) { const x = R1() * n, y = R1() * n, r = 1 + R1() ** 3 * 7, k = R1() * .8 - .35; for (let q = -Math.ceil(r); q <= r; q++) for (let p = -Math.ceil(r); p <= r; p++) { const d = Math.hypot(p, q) / r; if (d < 1) A[1][w(y + q | 0) * n + w(x + p | 0)] += k * (1 - d * d); } }
  const c = 20, P = []; for (let j = 0; j < c; j++) for (let i = 0; i < c; i++) P.push([(i + (j % 2) * .5 + (R1() - .5) * .62) / c * n, (j + .5 + (R1() - .5) * .62) / c * n, .72 + R1() * .28]); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const J = Math.floor(y / n * c), I0 = Math.floor(x / n * c); let d1 = 99, d2 = 99, k = 1; for (let q = -2; q <= 2; q++) for (let p = -2; p <= 2; p++) { const Q = P[((J + q + c) % c) * c + (I0 + p + c) % c]; let dx = Math.abs(Q[0] - x), dy = Math.abs(Q[1] - y); dx = Math.min(dx, n - dx); dy = Math.min(dy, n - dy); const d = Math.hypot(dx, dy * 1.15); if (d < d1) { d2 = d1; d1 = d; k = Q[2]; } else if (d < d2) d2 = d; } A[2][y * n + x] = Math.min(1, (d2 - d1) / 3.2) ** .5 * (.42 + .58 * Math.max(0, 1 - (d1 / 9.4) ** 2)) * (.7 + .3 * k); const u = x / 8, v = y / 8, o = (Math.floor(u) + Math.floor(v)) % 2; A[3][y * n + x] = .45 + .55 * Math.sin((o ? u % 1 : v % 1) * Math.PI) * (.8 + .2 * R1()); }
  const D = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { D[i * 4] = clamp(.12 + A[0][i] * .9, 0, 1) * 255; D[i * 4 + 1] = clamp(.5 + A[1][i] * .34, 0, 1) * 255; D[i * 4 + 2] = clamp(A[2][i], 0, 1) * 255; D[i * 4 + 3] = clamp(A[3][i], 0, 1) * 255; } const t = new T.DataTexture(D, n, n, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.mD.value = t; }
// ---- ground from a grid of heights: one point per corner, so slopes roll and colours melt into each other
export function soil(i0, j0, i1, j1, st, X, Z, Y, shade, skip) {
  const w = i1 - i0 + 1, h = j1 - j0 + 1, P = new Float32Array(w * h * 3), N = new Int8Array(w * h * 3), C = new Uint8Array(w * h * 3), G = new Float32Array(w * h), I = []; let o = 0;
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++, o++) { const y = Y(i, j), nx = Y(i - 1, j, y) - Y(i + 1, j, y), nz = Y(i, j - 1, y) - Y(i, j + 1, y), l = 1 / Math.hypot(nx, 2 * st, nz), c = shade(i, j, X(i), y, Z(j), 2 * st * l); P[o * 3] = X(i); P[o * 3 + 1] = y; P[o * 3 + 2] = Z(j); N[o * 3] = nx * l * 127; N[o * 3 + 1] = 254 * st * l; N[o * 3 + 2] = nz * l * 127; for (let k = 0; k < 3; k++) C[o * 3 + k] = clamp(c[k], 0, 1) * 255; G[o] = c[3] || 0; if (i < i1 && j < j1 && !(skip && skip(i, j))) I.push(o, o + w, o + 1, o + 1, o + w, o + w + 1); }
  if (!I.length) return null; const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3, true)); g.setAttribute('color', new T.BufferAttribute(C, 3, true)); g.setAttribute('aG', new T.BufferAttribute(G, 1)); g.setIndex(I); g.computeBoundingSphere(); return g; }
// the same for loose triangles: points that share a place share their light, unless the edge between them is sharp
export function melt(P, N, C, lim = .6) { const M = new Map(), n = P.length / 3, K = i => Math.round(P[i * 3] * 8) + '|' + Math.round(P[i * 3 + 1] * 8) + '|' + Math.round(P[i * 3 + 2] * 8); for (let i = 0; i < n; i++) { const k = K(i), L = M.get(k); L ? L.push(i) : M.set(k, [i]); } const N0 = N.slice(), C0 = C.slice(); for (const L of M.values()) for (const i of L) { let a = 0, b = 0, c = 0, r = 0, g = 0, u = 0, m = 0; for (const j of L) { if (N0[i * 3] * N0[j * 3] + N0[i * 3 + 1] * N0[j * 3 + 1] + N0[i * 3 + 2] * N0[j * 3 + 2] < lim * 16129) continue; a += N0[j * 3]; b += N0[j * 3 + 1]; c += N0[j * 3 + 2]; r += C0[j * 3]; g += C0[j * 3 + 1]; u += C0[j * 3 + 2]; m++; } const l = 127 / Math.hypot(a, b, c); N[i * 3] = a * l; N[i * 3 + 1] = b * l; N[i * 3 + 2] = c * l; C[i * 3] = r / m; C[i * 3 + 1] = g / m; C[i * 3 + 2] = u / m; } }
export const FOG = `float fogOf(vec3 p){float d=distance(p,cameraPosition);return 1.-exp(-pow(d*fogD,1.5));}`;
const VERT = `uniform float time;attribute vec3 color;attribute float aG;
#ifdef BURST
attribute vec3 aC;uniform float burst,bsize;
#endif
#ifdef INST
attribute vec3 iC;attribute float iG;
#endif
varying vec3 vC,vN,vP,vO;varying float vG,vA;
void main(){vO=position;vC=color;vG=aG;vA=1.;vec3 p=position,n=normal;
#ifdef BURST
if(burst>0.){float s=fract(sin(dot(aC,vec3(12.98,78.23,37.7)))*43758.5),a=burst*(4.+s*9.)*(s>.5?1.:-1.);mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));vec3 q=p-aC;q.xy=r*q.xy;q.yz=r*q.yz;n.xy=r*n.xy;
p=aC*(1.+burst*(1.4+s*2.))+q*max(0.,1.-burst*.8)+vec3(sin(s*50.),1.2+s*2.4,cos(s*50.))*burst*bsize*.45;}
#endif
#ifdef INST
vC=iC*mix(.62,1.42,clamp(position.y*.55,0.,1.));vG=iG;p=(instanceMatrix*vec4(p,1.)).xyz;{float y2=position.y*position.y,ph=instanceMatrix[3].x*.21+instanceMatrix[3].z*.17;p.x+=(sin(time*1.9+ph)+sin(time*3.7+ph*2.3)*.4)*y2*.075;p.z+=cos(time*1.5+ph*1.3)*y2*.06;}n=mat3(instanceMatrix)*n;
#endif
#ifdef INSTM
p=(instanceMatrix*vec4(p,1.)).xyz;n=mat3(instanceMatrix)*n;
#endif
vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=mat3(modelMatrix)*n;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FRAG = HEAD + `varying vec3 vC,vN,vP,vO;varying float vG,vA;uniform vec3 flash,glo;uniform float bs,charge,hide;uniform float flashA,spirit,alpha,gls,rg;` + FOG + `
// light on real surfaces: rough and smooth, metal and not (GGX), with the sky as its mirror
vec3 envOf(vec3 r,float ro){vec3 e=mix(fogC*.45,fogC*1.25+.02,smoothstep(-.4,.04,r.y));e=mix(e,skA*1.7+amb*.16+fogC*.25,smoothstep(.03,.7,r.y));e+=sunC*pow(max(dot(r,sun),0.),mix(70.,5.,ro))*(1.15-ro);return mix(e,amb*.55+fogC*.35,ro*.55);}
void main(){vec3 N=normalize(vN),Ng=N,W=normalize(cameraPosition-vP),C=vC;float G=vG,ro=.7,me=0.,ink=step(dot(vC,vC),.0022),wet=0.,skn=0.,dz=distance(vP,cameraPosition);
if(quick>.5){gl_FragColor=vec4(0.);return;}
#if !defined(BURST)&&!defined(FLOOR)
if(ink>.5&&dz<7.5)discard;
#endif
#ifdef NEARF
{float nd=dz;if(nd<nearR&&(ink>.5||fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(nearR*.72,nearR,nd)-.02))discard;}
#endif
if(spirit>.5){float l=dot(C,vec3(.3,.59,.11));if(dot(C,C)<.0022)C=glo*.03;else if(G>.5)C=mix(glo,vec3(1.),.4*l);else C=mix(mix(glo*.045+.01,glo*.44+.035,smoothstep(.12,.98,l)),C*(glo*.55+.06),.28);}
if(ink>.5&&spirit<.5){float r=pow(1.-max(dot(N,W),0.),3.2);vec3 c=C*.5+rim*r*(.32+.3*N.y);c=mix(c,fogC,fogOf(vP));c=mix(c,flash,flashA);gl_FragColor=vec4(c,mix(alpha,0.,step(.999,alpha)*(1.-oa)));return;}
#ifndef BURST
float lod=hq*smoothstep(150.,95.,dz);vec3 C0=C;
#else
float lod=hq;
#endif
if(lod>0.&&G<.5&&ink<.5){vec3 A=abs(N);
#ifdef BURST
vec3 Q=vO*bs*.16;float am=.15;
#else
vec3 Q=vP*.055;float am=.5;
#endif
vec4 t;vec3 bn;vec2 qq=A.y>A.x&&A.y>A.z?Q.xz:A.x>A.z?Q.zy:Q.xy;float hh=.5,ab=1.;if(A.y>A.x&&A.y>A.z){t=texture2D(mA,Q.xz);bn=vec3(t.y-.5,0.,t.z-.5);}else if(A.x>A.z){t=texture2D(mA,Q.zy);bn=vec3(0.,t.z-.5,t.y-.5);}else{t=texture2D(mA,Q.xy);bn=vec3(t.y-.5,t.z-.5,0.);}
float mx=max(C.r,max(C.g,C.b)),st=mx>0.?(mx-min(C.r,min(C.g,C.b)))/mx:0.;
#ifdef BURST
me=smoothstep(.42,.12,st)*smoothstep(.1,.4,mx)*.85;float hd=min(hide,1.),lt=1.-smoothstep(.42,.85,mx)*.65,sk=0.,mt=step(.3,me);
if(hide<.5){float a1=C.r-C.g,a2=C.g-C.b;sk=smoothstep(.0,.03,a2)*smoothstep(.02,.07,a1)*smoothstep(.42,.3,a1)*smoothstep(.3,.46,C.r)*(1.-mt);float fo=texture2D(mD,qq*vec2(1.7,.4)+.2).r*.65+texture2D(mD,qq*vec2(4.6,1.1)).r*.35,ar=(qq.x+qq.y)*640.,tf=smoothstep(2.4,.8,fwidth(ar));hh=mix(fo*.8+.12+(sin(ar)*.5)*.3*tf,.5,sk);skn=sk;}
else{vec4 D2=texture2D(mD,qq*(hide>1.5?vec2(2.6,1.1):vec2(1.55)));hh=hide>1.5?D2.r*.75+texture2D(mD,qq*vec2(5.2,2.3)+.37).r*.35:D2.b;}
float br=texture2D(mD,qq*vec2(1.1,17.)).g;hh=mix(hh,br*.8+.1,mt);ab=mix(mix(.22,.6,hd)*lt,.32,mt);am*=1.-skn;
ro=clamp(mix(t.w,.62,skn)*mix(.95,.62,me)-(hh-.5)*.16,.14,1.);C*=mix(mix(.88+.2*t.x,.98,skn),.92+.16*t.x,me)*mix(1.+(hh-.5)*(hide>1.5?.62:hide>.5?.26:.2)*lt,.93+.13*hh,mt);
#else
float up=smoothstep(.5,.72,Ng.y),gr=clamp((C.g-max(C.r,C.b))*8.,0.,1.),sd=clamp((C.r-C.b)*3.,0.,1.)*(1.-gr),wh=smoothstep(.5,.74,min(C.r,min(C.g,C.b)));vec2 g2=up>.5?vP.xz:(A.x>A.z?vP.zy:vP.xy);vec4 a=texture2D(mD,g2*.115),b=texture2D(mD,g2*.029+.4);float big=texture2D(mD,vP.xz*.0067).g;
float hg=a.r*.62+b.r*.38,hs=mix(a.g*.6+b.g*.4,.5+.5*sin(vP.z*1.5+vP.x*.55+b.g*7.)*.32+a.g*.18-.09,up*.6),hr=t.x*.62+a.g*.38;hh=mix(mix(hr,hs,sd*.85),hg,gr*mix(.55,1.,up));hh=mix(hh,a.g*.5+.25,wh*.8);
C*=mix(mix(.76+.56*hr,.86+.42*hs,sd*.85),mix(.88,.66,up)+mix(.28,.94,up)*hg,gr);C=mix(C,C*vec3(1.2,1.08,.72),gr*up*smoothstep(.42,.62,big)*.75);C*=mix(.9,1.12,smoothstep(.36,.64,big));ab=mix(mix(.9,.28,gr),.9,gr*up);C*=1.+wh*up*(hs-.62)*.34;am=mix(.5,.1,max(gr,sd*.7));am*=1.-wh*.8;ro=clamp(t.w*1.05,.2,1.);ro=mix(ro,.9,gr*.8);
#endif
N=normalize(N+bn*am);{vec3 px=dFdx(vP),py=dFdy(vP);float hx=dFdx(hh),hy=dFdy(hh);vec3 r1=cross(py,N),r2=cross(N,px);float dt=dot(px,r1);N=normalize(abs(dt)*N-sign(dt)*(hx*r1+hy*r2)*ab*.16*smoothstep(75.,14.,dz));}
#ifndef BURST
N=normalize(mix(Ng,N,lod));
#endif
}
#ifndef BURST
if(lod<1.&&ink<.5&&Ng.y>.5){vec4 a=texture2D(mD,vP.xz*.115);float gr=clamp((C0.g-max(C0.r,C0.b))*8.,0.,1.);vec3 Cf=C0*mix(.8+.4*a.g,.68+.9*a.r,gr);if(hq>.5){Cf*=mix(.9,1.12,smoothstep(.36,.64,texture2D(mD,vP.xz*.0067).g));ro=mix(.9,ro,lod);}C=mix(Cf,C,lod);}else if(lod<1.)C=mix(C0,C,lod);
#endif
float d=dot(N,sun),b=smoothstep(-.12,-.02,d)*.42+smoothstep(.38,.48,d)*.58;b=mix(b,clamp(d*.75+.25,0.,1.),.3*hq);
vec3 c=C*(amb*(.8+.45*N.y)+sunC*b)*(1.-me*.38);if(skn>.01){float tm=smoothstep(-.35,.1,d)*smoothstep(.65,.15,d);c+=C*vec3(.5,.12,.06)*sunC*tm*skn*.5;}
if(hq>.5&&ink<.5){vec3 F0=mix(vec3(.045),C,me),h=normalize(sun+W);float nv=max(dot(N,W),.04),nl=max(d,0.),nh=max(dot(N,h),0.),a2=ro*ro*ro*ro,q=nh*nh*(a2-1.)+1.;vec3 F=F0+(1.-F0)*pow(1.-max(dot(h,W),0.),5.);c+=min(sunC*F*(a2/(3.1416*q*q))*nl/(4.*mix(nl*nv,.5*(nl+nv),ro*.6)+.02),vec3(1.6))*min(b*2.,1.)*(1.-min(G,1.));
vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);c+=envOf(reflect(-W,N),ro)*Fe*(1.-min(G,1.))*(.55+.75*me);}
else{float sp=smoothstep(.30,.36,pow(max(dot(N,normalize(sun+W)),0.),26.));c+=(C*.6+.08)*sp*b*(1.-min(G,1.));}
if(G>.5&&G<1.5&&dot(C,C)>.01)c*=1.+.12*sin(time*3.2+vP.y*1.4+vP.x);float r=pow(1.-max(dot(N,W),0.),3.2);c+=rim*r*(.32+.3*N.y);
for(int i=0;i<3;i++){if(dot(lc[i],lc[i])<1e-4)continue;vec3 L=lp[i]-vP;float D=length(L),a=max(0.,1.-D/lr[i]);c+=(C*.75+.10)*lc[i]*a*a*(.35+.65*max(dot(N,L/max(D,.01)),0.))*2.2;}
// the floor is a mirror where it is worn smooth or wet
#ifndef BURST
if(refl>.01&&Ng.y>.93&&vP.y>-.5&&vP.y<1.1&&G<.6){vec4 p=rM*vec4(vP,1.);float w=smoothstep(.42,.6,texture2D(mA,vP.xz*.0085).x),k=refl*(.16+.62*w)*(.3+.7*pow(1.-max(dot(Ng,W),0.),1.6));vec2 uv=p.xy/p.w+(N.xz-Ng.xz)*mix(.07,.02,w);c=mix(c*(1.-.28*w*refl),texture2D(mR,uv).rgb+C*.06,clamp(k,0.,.85));}
#endif

#ifdef BURST
vec3 Rr=reflect(-W,N);float hb=smoothstep(.06,.11,Rr.y)*(1.-smoothstep(.27,.33,Rr.y))*.5+smoothstep(.6,.66,Rr.y)*.42;if(dot(C,C)>.0022){c+=(C*.9+.03)*(sunC*.75+amb*.35)*hb*gls*(1.-.45*hq);c+=glo*pow(1.-max(dot(N,W),0.),2.4)*rg;}
#endif
c=mix(c,C*1.28+.05*step(.01,dot(C,C)),min(G,1.));
#ifdef BURST
if(G<.5&&dot(C,C)>.0022){vec3 o=vO*bs;float lm=max(C.r,max(C.g,C.b)),dk=smoothstep(.5,.12,lm)*.85+.15*charge,n=sin(o.x*1.7+sin(o.y*1.3+time*.5)*1.6)*sin(o.y*1.45+sin(o.z*1.7-time*.35)*1.5)+sin(o.z*1.9+sin(o.x*1.2+time*.3)*1.4)*.55;
float ve=smoothstep(.075,.0,abs(n))*(.35+.65*smoothstep(-.3,1.,sin(o.y*.9-time*2.2)));c+=glo*ve*dk*(.75+charge*1.6);c+=glo*dk*.10*(.5+.5*sin(n*3.+time));
vec3 sg=floor(o*4.5);float h=fract(sin(dot(sg,vec3(12.9,78.2,37.7)))*43758.5);c+=(glo*.5+.5)*step(.965,h)*dk*smoothstep(.36,.1,length(fract(o*4.5)-.5))*(.5+.5*sin(time*3.+h*900.))*1.3;}
#endif
float f=fogOf(vP);c=mix(c,fogC,f*(1.-G*.55));
// light hanging in the air around every spell, blast and lamp
if(vol>.01){vec3 rd=vP-cameraPosition;float len=length(rd);rd/=len;for(int i=0;i<3;i++){if(dot(lc[i],lc[i])<1e-4)continue;vec3 q=cameraPosition-lp[i];float bb=dot(rd,q),s=1./sqrt(max(dot(q,q)-bb*bb,1.5)),l=s*(atan((len+bb)*s)-atan(bb*s));c+=min(lc[i],vec3(3.))*l*vol*min(lr[i]*.017,.55);}}

#ifdef BURST
wet=hq*step(ink,.5)*clamp((.78-ro)*1.7,0.,1.)*(.08+.92*me)*step(G,.02)*(1.-spirit);
#else
if(slick>.01&&Ng.y>.93&&G<.02&&refl<.05){wet=slick*.72*smoothstep(.43,.7,texture2D(mA,vP.xz*.0085).x);c*=1.-.42*wet;}
#endif

c=mix(c,flash,flashA);gl_FragColor=vec4(c,mix(alpha,clamp(G,0.,1.)*alpha-wet*.3*(1.-flashA),step(.999,alpha)*(1.-oa)));}`;
export function solid(o = {}) {
  return new T.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, defines: { ...(o.floor ? { FLOOR: 1 } : {}), ...(o.instm || o.near ? { NEARF: 1 } : {}), ...(o.burst ? { BURST: 1 } : {}), ...(o.inst ? { INST: 1 } : {}), ...(o.instm ? { INSTM: 1 } : {}) }, transparent: !!o.transparent, depthWrite: !o.transparent, side: o.side ?? T.FrontSide,
    uniforms: { ...U, flash: { value: col('#fff') }, flashA: { value: 0 }, spirit: { value: 0 }, alpha: { value: o.alpha ?? 1 }, burst: { value: 0 }, bsize: { value: 6 }, glo: { value: col('#000') }, bs: { value: 1 }, charge: { value: 0 }, gls: { value: .55 }, rg: { value: .12 }, hide: { value: 0 } }
  });
}

// ---- unit shapes, matching the Blender kit: box, wedge (tall side +Z), cylinder along X, ball
const wedge = (() => {
  const a = [-.5, -.5, -.5], b = [.5, -.5, -.5], c = [-.5, -.5, .5], d = [.5, -.5, .5], e = [-.5, .5, .5], f = [.5, .5, .5];
  const t = [a, b, d, a, d, c, c, d, f, c, f, e, a, e, f, a, f, b, a, c, e, b, f, d], g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(t.flat(), 3)); g.computeVertexNormals(); return g;
})();
export const SHAPES = [new T.BoxGeometry(1, 1, 1).toNonIndexed(), wedge, new T.CylinderGeometry(.5, .5, 1, 14).rotateZ(Math.PI / 2).toNonIndexed(), new T.SphereGeometry(.5, 14, 9).toNonIndexed()];
const BIGBALL = new T.SphereGeometry(.5, 32, 20).toNonIndexed(), BIGCYL = new T.CylinderGeometry(.5, .5, 1, 56).rotateZ(Math.PI / 2).toNonIndexed();
export function merge(parts, pivot = [0, 0, 0], burst = false) {
  let n = 0; const src = parts.map(p => { const k = p[0] % 10, big = Math.max(p[2], p[3], p[4]) > 12; const g = k === 3 && big ? BIGBALL : k === 2 && big ? BIGCYL : SHAPES[k]; n += g.attributes.position.count; return g; });
  const P = new Float32Array(n * 3), N = new Int8Array(n * 3), C = new Uint8Array(n * 3), G = new Float32Array(n), O = burst ? new Float32Array(n * 3) : null;
  const m = new T.Matrix4(), q = new T.Quaternion(), s = V(), t = V(), v = V(), nq = V(); let i = 0;
  parts.forEach((p, j) => {
    s.set(p[2], p[3], p[4]); t.set(p[5] - pivot[0], p[6] - pivot[1], p[7] - pivot[2]); q.set(p[8], p[9], p[10], p[11]).normalize(); m.compose(t, q, s);
    const A = src[j].attributes.position, B = src[j].attributes.normal, c = p[1], glow = p[0] >= 10 && p[0] < 20 ? 1 : p[0] >= 20 ? .18 : 0;
    for (let k = 0; k < A.count; k++, i++) {
      v.fromBufferAttribute(A, k).applyMatrix4(m); P.set([v.x, v.y, v.z], i * 3);
      nq.fromBufferAttribute(B, k).divide(s).normalize().applyQuaternion(q); N.set([nq.x * 127, nq.y * 127, nq.z * 127], i * 3);
      C.set([c >> 16, c >> 8 & 255, c & 255], i * 3); G[i] = glow; if (O) O.set([t.x, t.y, t.z], i * 3);
    }
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3, true)); g.setAttribute('color', new T.BufferAttribute(C, 3, true)); g.setAttribute('aG', new T.BufferAttribute(G, 1));
  if (O) g.setAttribute('aC', new T.BufferAttribute(O, 3)); return g;
}

// ---- sky dome
export const sky = new T.Mesh(new T.SphereGeometry(900, 24, 16), new T.ShaderMaterial({
  side: T.BackSide, depthWrite: false, uniforms: { a: { value: col('#05030c') }, b: { value: col('#7a2416') }, stars: { value: 1 }, time: U.time, sun: U.sun, sunC: U.sunC, fogC: U.fogC },
  vertexShader: `varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
  fragmentShader: `varying vec3 d;uniform vec3 a,b,sun,sunC,fogC;uniform float stars,time;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i.xyy),h(i.xyy+vec3(1,0,0)),f.x),mix(h(i.xyy+vec3(0,1,1)),h(i.xyy+1.),f.x),f.y);}
const mat2 ro=mat2(.8,.6,-.6,.8);float fb(vec2 p){float a=ns(p)*.5;p=ro*p*2.03+3.1;a+=ns(p)*.26;p=ro*p*2.05+7.7;a+=ns(p)*.15;p=ro*p*2.1+1.9;return a+ns(p)*.09;}
void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(b,a,smoothstep(-.02,.55,y));vec3 L=normalize(sun*vec3(1.,.36,1.));float s1=max(dot(n,L),0.),dy=1.-stars*.8;c+=sunC*(pow(s1,5.)*.09+pow(s1,40.)*.2)*dy;
float up=smoothstep(.015,.14,y),dk=0.;if(y>.01){vec2 u=n.xz/(y+.22)*1.5+time*.009;u=ro*u;u+=vec2(ns(u*1.3+4.),ns(u.yx*1.2+9.))*.7;float k=fb(u),k2=fb(u+(L.xz-n.xz*.4)*.2),cv=smoothstep(.45,.66,k)*up,th=smoothstep(.5,.86,k),lt=clamp((k-k2)*3.4+.55,0.,1.);
vec3 dc=mix(b,a,.35)*(.78-.3*th),lc=b*1.12+sunC*.3*dy+.04;vec3 cc=mix(dc,lc,lt*(1.-th*.35));cc+=sunC*pow(s1,9.)*(1.-th)*.55*dy;c=mix(c,cc,cv*.86);dk=cv;vec2 w2=n.xz/(y+.34)*vec2(1.,2.1)+time*.004;float w=smoothstep(.42,.72,fb(w2*1.7+fb(w2)*2.6))*up*(1.-cv)*.2;c=mix(c,b*1.2+sunC*.1*dy,w);}
c+=sunC*(smoothstep(.9986,.9992,s1)*1.5+smoothstep(.992,1.,s1)*.35)*(1.-dk*.8)*(dy*.8+.2);
vec3 g=floor(n*150.);float s=h(g);c+=step(.9965,s)*stars*(1.-dk)*smoothstep(.02,.4,y)*(.5+.5*sin(time*2.+s*900.));c=mix(mix(c,fogC,.92),c,smoothstep(-.005,.1,y));gl_FragColor=vec4(c,-1.);}`
})); sky.renderOrder = 0; sky.frustumCulled = false; sky.material.userData.sky = 1;

// ---- renderer and the post chain
export const canvas = document.getElementById('view');
export const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!globalThis.TESTING });
R.outputColorSpace = T.LinearSRGBColorSpace; R.autoClear = true; R.debug.checkShaderErrors = !!globalThis.TESTING;
// near things first, so that what is hidden behind them is never coloured in; the ground after them, the sky last
const late = o => o.material.userData.sky ? 2 : o.material.defines?.FLOOR ? 1 : 0; R.setOpaqueSort((a, b) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || late(a) - late(b) || a.z - b.z || a.id - b.id);
export const scene = new T.Scene(), cam = new T.PerspectiveCamera(66, 1, .3, 2200); scene.add(sky); scene.matrixWorldAutoUpdate = false; cam.layers.enable(1); cam.layers.enable(7);   // layer 1: small things the floor does not bother to reflect
export const fxU = { bloom: { value: .9 }, sat: { value: 1.2 }, con: { value: 1.17 }, bri: { value: 0 }, tint: { value: col('#fff') }, zoom: { value: 0 }, white: { value: 0 }, whiteC: { value: col('#fff') }, vig: { value: .85 }, bw: { value: 0 }, sw: { value: [0, 1, 2].map(() => new T.Vector4(0, 0, 0, 0)) }, asp: { value: 1 }, lines: { value: 0 }, ft: { value: 0 }, shaft: { value: 0 }, grain: { value: .013 }, lo: { value: col('#000') }, hi: { value: col('#000') } };
const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); qs.add(quad); quad.frustumCulled = false;
const pass = (f, u) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;' + f });
const mB = pass('uniform sampler2D t;uniform vec2 px;void main(){vec4 c=vec4(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)*2.-1.)*px;c+=min(texture2D(t,u+o),vec4(2.));}c*=.25;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c.rgb*max(smoothstep(.72,1.15,m),clamp(c.a,0.,1.)*.62*smoothstep(.18,.6,m)),1.);}', { t: { value: null }, px: { value: new T.Vector2() } });
const mG = pass('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { t: { value: null }, d: { value: new T.Vector2() } });
// sun shafts: what is open sky, smeared away from the sun
const mS = pass('uniform sampler2D t;uniform vec2 s;uniform float k;void main(){vec2 p=u,d=(s-u)/22.*k;float w=1.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5);vec3 c=vec3(0.);p+=d*j;for(int i=0;i<22;i++){vec4 q=texture2D(t,clamp(p,.002,.998));c+=min(q.rgb,vec3(1.2))*step(q.a,-.35)*w;w*=.94;p+=d;}gl_FragColor=vec4(c/13.,1.);}', { t: { value: null }, s: { value: new T.Vector2(.5, 1.4) }, k: { value: 1 } });
const mC = pass(`uniform sampler2D t,b1,b2,b3,sh;uniform vec2 tx;
// smooth edges: look which way an edge runs and mix along it. Then a touch sharper where there is none
float lu(vec3 c){c=min(c,vec3(1.6));return sqrt(dot(c,vec3(.3,.59,.11)));}
vec3 edge(vec2 X){vec3 m=texture2D(t,X).rgb,a=texture2D(t,X+vec2(-tx.x,-tx.y)).rgb,b=texture2D(t,X+vec2(tx.x,-tx.y)).rgb,c=texture2D(t,X+vec2(-tx.x,tx.y)).rgb,d=texture2D(t,X+tx).rgb;float M=lu(m),A=lu(a),B=lu(b),C=lu(c),D=lu(d),lo=min(M,min(min(A,B),min(C,D))),hi=max(M,max(max(A,B),max(C,D)));
if(hi-lo<max(.035,hi*.09)){vec3 e=(a+b+c+d)*.25;return max(m+(m-e)*.35,vec3(0.));}
vec2 r=vec2(-((A+B)-(C+D)),(A+C)-(B+D));r=clamp(r/(min(abs(r.x),abs(r.y))+max((A+B+C+D)*.03,.008)),-6.,6.)*tx;vec3 p=.5*(texture2D(t,X-r*.1667).rgb+texture2D(t,X+r*.1667).rgb),q=p*.5+.25*(texture2D(t,X-r*.5).rgb+texture2D(t,X+r*.5).rgb);float Q=lu(q);return Q<lo||Q>hi?p:q;}
uniform float shaft,grain;uniform vec3 lo,hi;uniform float bloom,sat,con,bri,zoom,white,vig,bw,asp,lines,ft;uniform vec4 sw[3];uniform vec3 tint,whiteC;void main(){vec2 X=u;for(int i=0;i<3;i++){vec4 S=sw[i];if(S.w>.0005){vec2 d=(u-S.xy)*vec2(asp,1.);float r=length(d),k=(r-S.z)*(9./(.35+S.z));X-=d/max(r,.001)/vec2(asp,1.)*exp(-k*k)*S.w;}}vec2 q=X-.5;vec3 c;
if(zoom>.002){c=vec3(0.);for(int i=0;i<7;i++){float k=float(i)/6.;vec2 v=.5+q*(1.-zoom*k);c+=vec3(texture2D(t,v+q*zoom*.12).r,texture2D(t,v).g,texture2D(t,v-q*zoom*.12).b);}c/=7.;}else c=edge(X);
c+=texture2D(sh,u).rgb*shaft;vec3 B=(texture2D(b1,u).rgb*.72+texture2D(b2,u).rgb*.8+texture2D(b3,u).rgb*.75)*bloom;B/=1.+1.5*max(B.r,max(B.g,B.b));c+=B;float M=max(c.r,max(c.g,c.b));if(M>1.)c=mix(c/M,vec3(1.),clamp((M-1.25)*.17,0.,.42));{vec3 x=max(c,0.)*.82;c=mix(c,(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),.5);c=max(c-.012,0.);}
{float m=max(c.r,max(c.g,c.b));if(m>.7)c*=(.7+.4*(1.-exp((.7-m)*2.2)))/m;}float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c=(c-.5)*con+.5+bri;c+=lo*(1.-smoothstep(0.,.5,l))*.5+hi*smoothstep(.35,1.,l)*.5;c*=tint;c+=(fract(sin(dot(gl_FragCoord.xy+fract(ft)*91.,vec2(12.9898,78.233)))*43758.5)-.5)*grain;
if(bw>0.){float s=smoothstep(.30,.36,l);c=mix(c,mix(vec3(.02),tint,bw>1.5?1.-s:s),min(bw,1.));}
if(lines>.01){float a=atan(q.y,q.x*asp)*22.,n=fract(sin(floor(a+floor(ft*20.)*3.7)*12.989)*43758.5);c=mix(c,vec3(1.,.97,.9),smoothstep(.72,.95,n)*smoothstep(.30,.72,length(q*vec2(min(asp,1.),1.)))*lines*(1.-abs(fract(a)-.5)*2.));}
c*=1.-dot(q,q)*vig;c=mix(c,whiteC,white);gl_FragColor=vec4(c,1.);}`, { t: { value: null }, tx: { value: new T.Vector2() }, b1: { value: null }, b2: { value: null }, b3: { value: null }, sh: { value: null }, ...fxU });
Ry.setup(U); let rc, rt, h1, h2, q1, q2, e1, e2, s1, s2, mr, tick = 0, scale = 1; export let W = 1, H = 1;
export const view = { ratio: Math.min(devicePixelRatio || 1, 1.7), low: false, mirror: false, pin: '', detail: 1 };
export function resize() {
  W = innerWidth; H = innerHeight; const r = view.ratio; R.setPixelRatio(r); R.setSize(W, H, false);
  const w = Math.max(2, W * r | 0), h = Math.max(2, H * r | 0); [rc, rt, h1, h2, q1, q2, e1, e2, s1, s2, mr].forEach(x => x?.dispose()); rc = null; if (view.low) Ry.drop(), rays.on = false; else Ry.size(w, h); U.hq.value = view.low ? 0 : 1; U.vol.value = view.low ? .5 : 1;
  const mk = (d, o = {}) => new T.WebGLRenderTarget(Math.max(1, w / d | 0), Math.max(1, h / d | 0), { type: T.HalfFloatType, depthBuffer: false, ...o });
  rt = mk(1, { depthBuffer: true, samples: 0 }); if (rays.on) { rt.depthTexture = new T.DepthTexture(rt.width, rt.height, T.UnsignedIntType); rc = mk(1); } h1 = mk(4); h2 = mk(4); q1 = mk(10); q2 = mk(10); e1 = mk(26); e2 = mk(26); s1 = mk(6); s2 = mk(6); mr = view.low || !view.mirror ? null : mk(2.6, { depthBuffer: true, generateMipmaps: false }); U.mR.value = mr ? mr.texture : U.none; cam.aspect = W / H; fxU.asp.value = W / H; cam.updateProjectionMatrix();
}
const blit = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(qs, qc); };
const blur = (a, b) => { const w = a.width, h = a.height; mG.uniforms.t.value = a.texture; mG.uniforms.d.value.set(1 / w, 0); blit(mG, b); mG.uniforms.t.value = b.texture; mG.uniforms.d.value.set(0, 1 / h); blit(mG, a); };
// the world seen from below the floor: drawn small, every second frame, only where there is a flat floor to see it in
const mc = new T.PerspectiveCamera(66, 1, .3, 2200); mc.layers.enable(7); const  pl = new T.Plane(), cp = new T.Vector4(), qv = new T.Vector4(), n0 = V(0, 1, 0), v1 = V(), v2 = V(), v3 = V(), FY = .34;
function mirror() {
  const e = cam.matrixWorld.elements, p = v1.set(e[12], e[13], e[14]); if (p.y < FY + .5) return false; mc.position.set(p.x, 2 * FY - p.y, p.z); v2.set(-e[8], -e[9], -e[10]); v2.y *= -1; v3.copy(mc.position).add(v2); mc.up.set(e[4], e[5], e[6]).reflect(n0); mc.up.y *= 1; mc.lookAt(v3); mc.near = cam.near; mc.far = cam.far; mc.updateMatrixWorld(); mc.projectionMatrix.copy(cam.projectionMatrix);
  U.rM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(mc.projectionMatrix).multiply(mc.matrixWorldInverse);
  pl.set(n0, -FY).applyMatrix4(mc.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const M = mc.projectionMatrix, m = M.elements; qv.set((Math.sign(cp.x) + m[8]) / m[0], (Math.sign(cp.y) + m[9]) / m[5], -1, (1 + m[10]) / m[14]); cp.multiplyScalar(2 / cp.dot(qv)); m[2] = cp.x; m[6] = cp.y; m[10] = cp.z + 1; m[14] = cp.w; mc.projectionMatrixInverse.copy(M).invert();
  const r = U.refl.value, hq = U.hq.value, vo = U.vol.value; U.refl.value = 0; U.hq.value = 0; U.vol.value = 0; U.mR.value = U.none; R.setRenderTarget(mr); R.render(scene, mc); U.refl.value = r; U.hq.value = hq; U.vol.value = vo; U.mR.value = mr.texture; return true; }
const sv = V();
export function draw() {
  tick++; scene.updateMatrixWorld(); if (!cam.parent) cam.updateMatrixWorld(); if (mr && U.refl.value > .01 && tick % 2 === 0) mirror(); rays.tick = tick; R.setRenderTarget(rt); R.render(scene, cam); let pic = rt; if (rays.on) { Ry.trace(R, scene, cam, rt, rc, rays.shaft); pic = rc; }
  mB.uniforms.t.value = pic.texture; mB.uniforms.px.value.set(1.5 / rt.width, 1.5 / rt.height); blit(mB, h1); blur(h1, h2); if (!view.low) blur(h1, h2);
  mG.uniforms.t.value = h1.texture; mG.uniforms.d.value.set(1 / h1.width, 0); blit(mG, q1); blur(q1, q2); blur(q1, q2); mG.uniforms.t.value = q1.texture; mG.uniforms.d.value.set(1 / q1.width, 0); blit(mG, e1); blur(e1, e2); blur(e1, e2);
  let sh = 0; if (!view.low) { const e = cam.matrixWorld.elements, f = -(e[8] * U.sun.value.x + e[9] * U.sun.value.y + e[10] * U.sun.value.z); if (f > .05) { sv.copy(cam.position).addScaledVector(U.sun.value, 400).project(cam); mS.uniforms.t.value = pic.texture; mS.uniforms.s.value.set(clamp(sv.x * .5 + .5, -1.5, 2.5), clamp(sv.y * .5 + .5, -1.5, 2.6)); mS.uniforms.k.value = .8; blit(mS, s1); blur(s1, s2); sh = Math.min(1, (f - .05) * 2.4) * .6 / (1 + 2.6 * (sky.material.uniforms.b.value.r * .4 + sky.material.uniforms.b.value.g * .5)); } }
  fxU.shaft.value = sh; mC.uniforms.sh.value = s1.texture; mC.uniforms.tx.value.set(1 / rt.width, 1 / rt.height); mC.uniforms.t.value = pic.texture; mC.uniforms.b1.value = h1.texture; mC.uniforms.b2.value = q1.texture; mC.uniforms.b3.value = e1.texture; blit(mC, null); if (well < 9 && tick % 15 === 0 && (rays.on || well === 8)) doctor();
}
// a phone that cannot trace rays would show a black screen: look at a few dots of the first pictures, and if they stay black switch the rays off for good
let well = 0; const dot4 = new Uint8Array(4); function doctor() { const gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight; let lit = false; for (let i = 0; i < 9 && !lit; i++) { gl.readPixels(w * (.2 + .3 * (i % 3)) | 0, h * (.2 + .3 * (i / 3 | 0)) | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, dot4); lit = dot4[0] + dot4[1] + dot4[2] > 24; }
  if (well === 8) { if (lit) { well = 9; } else { rays.dead = false; well = 0; resize(); } } else if (lit) well = 9; else if (++well === 5) { rays.dead = true; well = 8; resize(); } }
// vertical lens for a given shot: portrait phones get a taller view so the sides are not cut off
export const lens = f => cam.aspect >= 1 ? f : Math.min(100, 2 * Math.atan(Math.tan(f * Math.PI / 360) * lerp(1, 1.62, clamp((1 - cam.aspect) / .55, 0, 1))) * 180 / Math.PI);
export const pull = () => cam.aspect >= 1 ? 1 : lerp(1, 1.4, clamp((1 - cam.aspect) / .55, 0, 1));
