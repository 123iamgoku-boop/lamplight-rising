// Ray tracing on the phone's own graphics chip. Every frame, real rays leave every second pixel:
// to the sun (soft shadows and light shafts), out into the room (bounced light and dark corners), and off shiny things (reflections).
// They are traced against what the camera sees and against a height picture of the world taken from the sun.
import * as T from 'three';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
// 0 off, 1 shadows and corners, 2 everything, 3 everything with more rays
export const rays = { div: 3, every: 2, tick: 0, pre: null, level: 2, on: false, mode: 0, top: 260, half: 78, floor: -90, at: V(), fwd: V(), str: 1, shaft: .5, dbg: 0 };
const LV = [null, { GI: 0, ND: 1, NS: 6, NP: 6, NV: 0, NR: 0 }, { GI: 1, ND: 2, NS: 8, NP: 8, NV: 7, NR: 16 }, { GI: 1, ND: 5, NS: 12, NP: 12, NV: 12, NR: 30 }];
const COM = `precision highp float;precision highp sampler2D;in vec2 u;uniform sampler2D tC,tD,tS;uniform mat4 VP,IV,SM;uniform vec3 eye,sun,fogC;uniform float dv,time,nf0,nf1,frame,fogD,S0,S1,sunOn;uniform vec2 px;
vec3 wp(vec2 q,float d){vec4 p=IV*vec4(vec3(q,d)*2.-1.,1.);return p.xyz/p.w;}
float lin(float d){return nf0/(nf1-d);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`;
const TRACE = f => COM + `layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;
vec3 nrm(vec2 q,vec3 P,float d){vec2 e=px;float a=texture(tD,q+vec2(e.x,0.)).r,b=texture(tD,q-vec2(e.x,0.)).r,c=texture(tD,q+vec2(0.,e.y)).r,h=texture(tD,q-vec2(0.,e.y)).r;
vec3 X=abs(a-d)<abs(b-d)?wp(q+vec2(e.x,0.),a)-P:P-wp(q-vec2(e.x,0.),b),Y=abs(c-d)<abs(h-d)?wp(q+vec2(0.,e.y),c)-P:P-wp(q-vec2(0.,e.y),h);return normalize(cross(X,Y));}
// one ray through the picture: how far it got (0 to 1), or 2 if nothing was in the way
float shoot(vec3 o,vec3 d,float R,int n,float j,float th,float pw,out vec2 hit){hit=vec2(0.);float pt=0.;for(int i=0;i<n;i++){float t=pow((float(i)+j)/float(n),pw)*R;vec3 p=o+d*t;vec4 c=VP*vec4(p,1.);if(c.w<.35)return 2.;vec2 q=c.xy/c.w*.5+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 2.;float z=lin(textureLod(tD,q,0.).r),g=c.w-z;if(g>.02*c.w*.12+.03&&g<th+(t-pt)*1.1){hit=q;return t/R;}pt=t;}return 2.;}
// how high the first thing toward the sun is, seen from here
vec3 toS(vec3 p){return (SM*vec4(p,1.)).xyz*.5+.5;}
float hS(vec2 q){return 1.-textureLod(tS,q,0.).r;}
void main(){vec2 fx=(floor(gl_FragCoord.xy)*dv+floor(dv*.5)-.5*step(dv,2.5)+.5*step(2.5,dv))*px;float d=texture(tD,fx).r;if(d>=.99999){o0=vec4(0.,0.,0.,1.);o1=vec4(1.,2200.,0.,0.);o2=vec4(0.);
#if ${f.NV}>0
if(sunOn>.5){vec3 r=normalize(wp(u,.9)-eye);float s=0.,j=ign(gl_FragCoord.xy+frame*5.588);for(int i=0;i<${f.NV};i++){vec3 p=eye+r*(float(i)+j)/${f.NV}.*70.;vec3 q=toS(p);vec2 e=abs(q.xy-.5);s+=max(e.x,e.y)>.49?1.:step(hS(q.xy),1.-q.z);}o1.b=s/${f.NV}.;}
#endif
return;}
vec3 P=wp(fx,d),W=eye-P;float z=length(W);W/=z;vec3 N=nrm(fx,P,d);if(dot(N,W)<0.)N=-N;float j=ign(gl_FragCoord.xy+frame*5.588),k=ign(gl_FragCoord.yx+17.+frame*3.713),vis=1.;vec2 h;vec3 O=P+N*(.05+z*.0022);
// ---- the sun: a cone of rays, sharp where the shadow starts, soft far from it
if(sunOn>.5){float nl=dot(N,sun);if(nl>-.05){vec3 s=toS(P+N*(.16+z*.002)+sun*.12);vec2 e=abs(s.xy-.5);float ed=1.-smoothstep(.42,.49,max(e.x,e.y));if(ed>0.){float me=1.-s.z,bl=0.,nb=0.;for(int i=0;i<5;i++){float a=(float(i)+j)*2.4,r=sqrt((float(i)+k)/5.)*.016;float o=hS(s.xy+vec2(cos(a),sin(a))*r);if(o>me+.0006){bl+=o;nb+=1.;}}
if(nb>0.){float gap=(bl/nb-me)*S1,pr=clamp(gap*.028/S0,.0009,.022),v=0.;for(int i=0;i<${f.NP};i++){float a=(float(i)+k)*2.39996,r=sqrt((float(i)+j)/${f.NP}.)*pr;v+=step(hS(s.xy+vec2(cos(a),sin(a))*r),me+.0006+r*.05);}vis=mix(1.,v/${f.NP}.,ed);}}
if(vis>.02&&nl>0.){float t=shoot(O,normalize(sun+(vec3(j,k,fract(j+k))-.5)*.05),1.1+z*.05,7,.4+j*.6,.5,1.,h);if(t<1.5)vis*=.12;}}}
// ---- out into the world: what is close by gives its colour, or its shade
vec3 gi=vec3(0.);float ao=0.;vec3 tx=normalize(abs(N.y)<.9?cross(N,vec3(0.,1.,0.)):cross(N,vec3(1.,0.,0.))),ty=cross(N,tx);
for(int i=0;i<${f.ND};i++){float a=6.2832*fract(j+float(i)*.618),r=fract(k+float(i)*.4142+.13),s=sqrt(r);vec3 D=normalize(tx*cos(a)*s+ty*sin(a)*s+N*sqrt(max(0.,1.-r))+N*.02);float t=shoot(O,D,${f.GI ? '13.' : '7.'},${f.NS},.25+.75*fract(j*7.31+float(i)*.37),1.6,2.,h);if(t<1.5){ao+=1.-t*t*.9;
#if ${f.GI}
vec4 c=textureLod(tC,h,0.);float g=clamp(c.a,0.,1.);gi+=min(c.rgb,vec3(3.))*(.55+g*3.4)*(1.-t*.55);
#endif
}}
ao=1.-ao/${f.ND}.;gi/=${f.ND}.;
#if ${f.NV}>0
float sf=0.;if(sunOn>.5){float L=min(z,70.);for(int i=0;i<${f.NV};i++){vec3 p=eye-W*(float(i)+j)/${f.NV}.*L;vec3 q=toS(p);vec2 e=abs(q.xy-.5);sf+=max(e.x,e.y)>.49?1.:step(hS(q.xy),1.-q.z);}sf=sf/${f.NV}.*L/70.;}
#else
float sf=0.;
#endif
o0=vec4(gi,ao);o1=vec4(vis,z,sf,0.);o2=vec4(0.);
// ---- off everything shiny
#if ${f.NR}>0
float al=texture(tC,fx).a,rf=al<-.004&&al>-.34?clamp(-al/.3,0.,1.):0.;if(rf>.03){if(rf>.88&&N.y>.9){vec2 g=P.xz;N=normalize(N+vec3(sin(g.x*.42+time*1.3+sin(g.y*.31)*1.7),0.,cos(g.y*.47-time*1.1+sin(g.x*.27)*1.9))*.035);}vec3 r=normalize(reflect(-W,N)+(vec3(j,k,fract(j*3.+k))-.5)*(1.-rf)*.22);float t=shoot(O,r,46.,${f.NR},.35+.65*j,2.4,1.7,h);if(t<1.5){vec2 e=smoothstep(vec2(0.),vec2(.08),h)*smoothstep(vec2(0.),vec2(.08),1.-h);float fr=pow(1.-max(dot(N,W),0.),2.);o2=vec4(min(textureLod(tC,h,0.).rgb,vec3(3.)),e.x*e.y*(1.-t*.5)*rf*(.34+.66*fr));}o1.a=rf;}
#endif
}`;
// last frame's rays are kept and moved along with the camera, so a few rays a frame add up to many
const KEEP = COM + `uniform sampler2D n0,n1,n2,p0,p1,p2;uniform mat4 PV;uniform vec2 hp;uniform float cut;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;
void main(){vec4 a=texture(n0,u),b=texture(n1,u),c=texture(n2,u);vec4 m=a,s=a*a,r=c,mn=c,mx=c;float v=b.r,vv=b.r*b.r,w=1.;for(int i=0;i<8;i++){vec2 o=vec2(float(i%3)-1.,float(i/3)-1.);if(i==4)o=vec2(1.);vec2 q=u+o*hp*1.5;vec4 t=texture(n1,q);if(abs(t.g-b.g)>b.g*.08+.3)continue;vec4 e=texture(n0,q),g=texture(n2,q);m+=e;s+=e*e;v+=t.r;vv+=t.r*t.r;mn=min(mn,g);mx=max(mx,g);r+=g;w+=1.;}
m/=w;s=sqrt(max(s/w-m*m,vec4(0.)));v/=w;vv=sqrt(max(vv/w-v*v,0.));r/=w;vec4 A=mix(a,m,.6);float B=mix(b.r,v,.5);vec4 Rr=mix(c,r,.45);
float d=texture(tD,(floor(gl_FragCoord.xy)*dv+floor(dv*.5)-.5*step(dv,2.5)+.5*step(2.5,dv))*px).r;vec3 P=wp(u,d);vec4 q=PV*vec4(P,1.);vec2 h=q.xy/q.w*.5+.5;float k=cut;if(h.x<0.||h.y<0.||h.x>1.||h.y>1.||q.w<=0.)k=0.;vec4 H=texture(p1,h);if(d<.99999&&abs(H.g-q.w*length(P-eye)/max(dot(P-eye,normalize(wp(vec2(.5),.5)-eye)),.01))>H.g*.1+.6)k=0.;
vec4 X=clamp(texture(p0,h),m-s*1.6-.02,m+s*1.6+.02),Y=clamp(texture(p2,h),mn,mx);float Z=clamp(H.r,v-vv*1.4-.03,v+vv*1.4+.03);o0=mix(A,X,k*.9);o1=vec4(mix(B,Z,k*.82),b.g,mix(b.b,H.b,k*.85),b.a);o2=mix(Rr,Y,k*.7);if(!(dot(o0,o0)<1e6))o0=vec4(0.,0.,0.,1.);if(!(dot(o1,o1)<1e12))o1=vec4(1.,b.g,0.,0.);if(!(dot(o2,o2)<1e6))o2=vec4(0.);}`;
const SOFT = COM + `uniform sampler2D n0,n1,n2;uniform vec2 hp;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;
void main(){vec4 b=texture(n1,u),A=texture(n0,u),C=texture(n2,u);float v=b.r,s=b.b,w=1.,z=b.g,a0=ign(gl_FragCoord.xy)*6.283;for(int i=0;i<7;i++){float a=a0+float(i)*2.4,r=1.4+float(i)*.62;vec2 q=u+vec2(cos(a),sin(a))*r*hp;vec4 t=texture(n1,q);float k=exp(-abs(t.g-z)*(9./(z*.12+.6)));A+=texture(n0,q)*k;v+=mix(b.r,t.r,step(r,3.4))*k;s+=t.b*k;C+=texture(n2,q)*k;w+=k;}o0=A/w;o1=vec4(v/w,z,s/w,b.a);o2=C/w;}`;
// put the light back together
const JOIN = COM + `uniform sampler2D n0,n1,n2;uniform vec2 hp;uniform vec3 sunC,amb,shC;uniform float str,shf,back;uniform int dbg;layout(location=0) out vec4 o;
void main(){vec4 c=texture(tC,u);float d=texture(tD,u).r;vec4 A=vec4(0.),B=vec4(0.),C=vec4(0.);float w=0.;vec3 P=wp(u,d);float z=d>=.99999?2200.:distance(P,eye);vec2 g=u/hp-.5,f=fract(g),b0=(floor(g)+.5)*hp;for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1)),q=b0+o*hp;vec4 t=texture(n1,q);float k=((o.x>.5?f.x:1.-f.x)*(o.y>.5?f.y:1.-f.y)+.02)*exp(-abs(t.g-z)*(7./(z*.05+.3)))+1e-5;A+=texture(n0,q)*k;B+=t*k;C+=texture(n2,q)*k;w+=k;}A/=w;B/=w;C/=w;
vec3 x=c.rgb;if(d<.99999){vec2 e=px;vec3 N=normalize(cross(dFdx(P),dFdy(P)));{float a=texture(tD,u+vec2(e.x,0.)).r,b=texture(tD,u-vec2(e.x,0.)).r,q=texture(tD,u+vec2(0.,e.y)).r,h=texture(tD,u-vec2(0.,e.y)).r;vec3 X=abs(a-d)<abs(b-d)?wp(u+vec2(e.x,0.),a)-P:P-wp(u-vec2(e.x,0.),b),Y=abs(q-d)<abs(h-d)?wp(u+vec2(0.,e.y),q)-P:P-wp(u-vec2(0.,e.y),h);N=normalize(cross(X,Y));if(dot(N,eye-P)<0.)N=-N;}
float gl=clamp(c.a,0.,1.),hot=max(gl,smoothstep(1.1,1.9,max(x.r,max(x.g,x.b)))),n=dot(N,sun),lt=smoothstep(-.12,-.02,n)*.42+smoothstep(.38,.48,n)*.58;lt=mix(lt,clamp(n*.75+.25,0.,1.),.3);vec3 am=max(amb*(.8+.45*N.y),vec3(.02)),su=sunC*lt,Lt=am+su;
float fo=exp(-pow(z*fogD,1.5)),vis=mix(1.,B.r,sunOn),ao=mix(1.,A.a*A.a*.35+A.a*.65,str);vec3 k=(am*mix(vec3(1.),shC,(1.-vis)*.5)*ao+su*vis*mix(1.,ao,.35))/Lt;k=max(k*.88+.12,vec3(.36,.38,.44)*(.45+.55*ao));k=mix(vec3(1.),k,(1.-hot)*fo);vec3 alb=clamp((x-fogC*(1.-fo))/max(fo,.15)/(Lt+.12),0.,1.15);
x*=k;x+=alb*A.rgb*str*(1.-hot)*fo*.85*back;vec3 rc=C.rgb/max(C.a,.001);rc/=1.+.55*dot(rc,vec3(.3,.59,.11));x=mix(x,rc*(vec3(.55)+.45*alb/max(max(alb.r,max(alb.g,alb.b)),.2)),clamp(C.a,0.,.82)*(1.-hot)*fo*step(.002,C.a));}
{float ph=max(dot(normalize(P-eye),sun),0.);x+=(sunC*.7+fogC*.5)*shf*B.b*(.05+.55*ph*ph*ph);}
if(!(dot(x,x)<1e7))x=c.rgb;if(dbg==1)x=vec3(B.r);if(dbg==2)x=vec3(A.a);if(dbg==3)x=A.rgb;if(dbg==4)x=C.rgb;if(dbg==5)x=vec3(B.b);o=vec4(x,c.a);}`;
// ---- the machinery
let raw, hA, hB, sf, sm, w2 = 0, h2 = 0, mats = null, lvl = -1, n = 0, fresh = 1; const PV = new T.Matrix4(), VP = new T.Matrix4(), SM = new T.Matrix4(), sc = new T.Camera(); sc.matrixAutoUpdate = false; sc.matrixWorldAutoUpdate = false;
const geo = new T.PlaneGeometry(2, 2), quad = new T.Mesh(geo), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); qs.add(quad); quad.frustumCulled = false;
const val = v => ({ value: v }), sh = {}; let U0;
const make = (f, u) => new T.ShaderMaterial({ glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms: { ...sh, ...u }, vertexShader: 'out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: f });
export function setup(U) { U0 = U; Object.assign(sh, { tC: val(null), tD: val(null), tS: val(null), VP: val(VP), IV: val(new T.Matrix4()), SM: val(SM), eye: val(V()), sun: U.sun, time: U.time, fogC: U.fogC, dv: val(3), nf0: val(1), nf1: val(1), frame: val(0), fogD: U.fogD, S0: val(150), S1: val(300), sunOn: val(1), px: val(new T.Vector2()) }); }
export const drop = () => { for (const t of [raw, hA, hB, sf, sm]) t?.dispose(); raw = hA = hB = sf = sm = null; };
const kept = {}, mix = k => { if (kept[k]) return kept[k]; const tx = o => ({ n0: val(null), n1: val(null), n2: val(null), hp: val(new T.Vector2()), ...o }); return kept[k] = { trace: make(TRACE(LV[k]), {}), keep: make(KEEP, tx({ p0: val(null), p1: val(null), p2: val(null), PV: val(PV), cut: val(1) })), soft: make(SOFT, tx({})), join: make(JOIN, tx({ sunC: U0.sunC, amb: U0.amb, shC: val(new T.Vector3(.8, .86, 1.12)), str: val(1), shf: val(0), back: val(1), dbg: val(0) })) }; };
// the first use of a program takes the phone a moment, so that happens behind the loading picture
export function prep(R) { const t = new T.WebGLMultipleRenderTargets(2, 2, 3, { type: T.HalfFloatType, depthBuffer: false }), o = new T.WebGLRenderTarget(2, 2, { type: T.HalfFloatType, depthBuffer: false }), a = R.getRenderTarget(); for (const k of [1, 2]) { const m = mix(k); for (const n in m) { quad.material = m[n]; R.setRenderTarget(n === 'join' ? o : t); R.render(qs, qc); } } R.setRenderTarget(a); t.dispose(); o.dispose(); }
export function size(w, h) {
  drop(); rays.on = rays.level > 0 && !rays.dead; if (!rays.on) return; w2 = Math.ceil(w / rays.div); h2 = Math.ceil(h / rays.div); sh.dv.value = rays.div; const mk = f => { const t = new T.WebGLMultipleRenderTargets(w2, h2, 3, { type: T.HalfFloatType, depthBuffer: false }); t.texture.forEach(q => { q.minFilter = q.magFilter = f; q.generateMipmaps = false; }); return t; };
  raw = mk(T.LinearFilter); hA = mk(T.LinearFilter); hB = mk(T.LinearFilter); sf = mk(T.LinearFilter); const S = rays.level > 2 ? 1536 : 1024; sm = new T.WebGLRenderTarget(S, S, { depthBuffer: true, generateMipmaps: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); sm.depthTexture = new T.DepthTexture(S, S, T.UnsignedIntType); fresh = 1;
  if (lvl !== rays.level) mats = mix(lvl = rays.level);
  for (const m of [mats.keep, mats.soft, mats.join]) m.uniforms.hp.value.set(1 / w2, 1 / h2);
}
const go = (R, m, to) => { quad.material = m; R.setRenderTarget(to); R.render(qs, qc); }, feed = (m, t) => { m.uniforms.n0.value = t.texture[0]; m.uniforms.n1.value = t.texture[1]; m.uniforms.n2.value = t.texture[2]; };
// the world as the sun sees it: a slanted map of heights, cut flat at the top so ceilings do not get in the way
function sunMap(R, scene) {
  const s = U0.sun.value, H = rays.half, a = rays.at, f = rays.fwd, cxx = a.x + f.x * H * .5, czz = a.z + f.z * H * .5, kx = s.x / s.y, kz = s.z / s.y, y0 = rays.floor, y1 = rays.top, st = H * 2 / sm.width, X = Math.round(cxx / st) * st, Z = Math.round(czz / st) * st, d = y1 - y0;
  SM.set(1 / H, -kx / H, 0, -X / H, 0, kz / H, -1 / H, Z / H, 0, -2 / d, 0, 1 + 2 * y0 / d, 0, 0, 0, 1); sc.projectionMatrix.copy(SM); sc.projectionMatrixInverse.copy(SM).invert(); sc.matrixWorld.identity(); sc.matrixWorldInverse.identity(); sc.layers.set(0); sc.layers.enable(6);
  const hq = U0.hq.value, vo = U0.vol.value, re = U0.refl.value; U0.hq.value = U0.vol.value = U0.refl.value = 0; U0.quick.value = 1; R.setRenderTarget(sm); R.render(scene, sc); U0.quick.value = 0; U0.hq.value = hq; U0.vol.value = vo; U0.refl.value = re; sh.S0.value = H * 2; sh.S1.value = d; }
export const cutScene = () => { fresh = 1; };
export function trace(R, scene, cam, src, out, shaft) {
  n++; const M = mats, su = rays.mode < 2; sh.sunOn.value = su ? 1 : 0; if (su && (rays.tick % rays.every === 1 || fresh)) { rays.pre?.(rays); sunMap(R, scene); } sh.tS.value = sm.depthTexture; sh.tC.value = src.texture; sh.tD.value = src.depthTexture; sh.px.value.set(1 / src.width, 1 / src.height); sh.eye.value.setFromMatrixPosition(cam.matrixWorld); VP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); sh.IV.value.copy(VP).invert(); sh.nf0.value = cam.near * cam.far / (cam.far - cam.near); sh.nf1.value = cam.far / (cam.far - cam.near); sh.frame.value = n % 64;
  go(R, M.trace, raw); feed(M.keep, raw); M.keep.uniforms.p0.value = hB.texture[0]; M.keep.uniforms.p1.value = hB.texture[1]; M.keep.uniforms.p2.value = hB.texture[2]; M.keep.uniforms.cut.value = fresh ? 0 : 1; go(R, M.keep, hA); PV.copy(VP); [hA, hB] = [hB, hA]; feed(M.soft, hB); go(R, M.soft, sf); feed(M.join, sf); const J = M.join.uniforms; J.str.value = rays.str; J.shf.value = su ? shaft : 0; J.dbg.value = rays.dbg; J.back.value = rays.mode === 2 ? 1.25 : 1; go(R, M.join, out); fresh = 0; }
