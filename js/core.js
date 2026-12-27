// Rendering core: cel-shaded merged geometry, two moving lights, glow, impact frames.
import * as T from 'three';
T.ColorManagement.enabled = false;
export { T };
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, rnd = (a, b) => a + Math.random() * (b - a);
export const col = c => new T.Color(typeof c === 'string' ? c : `rgb(${c})`);

export const U = {
  sun: { value: V(.42, .72, .55).normalize() }, sunC: { value: col('#c9d2ff') }, amb: { value: col('#5a4a66') }, rim: { value: col('#ff7a3a') },
  fogC: { value: col('#2a1014') }, fogD: { value: .006 }, time: { value: 0 },
  lp: { value: [V(), V(), V()] }, lc: { value: [col('#000'), col('#000'), col('#000')] }, lr: { value: [1, 1, 1] },
};
const HEAD = `uniform vec3 sun,sunC,amb,rim,fogC,lp[3],lc[3];uniform float fogD,time,lr[3];`;
export const FOG = `float fogOf(vec3 p){float d=distance(p,cameraPosition);return 1.-exp(-pow(d*fogD,1.5));}`;
const VERT = `attribute vec3 color;attribute float aG;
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
vC=iC;vG=iG;p=(instanceMatrix*vec4(p,1.)).xyz;n=mat3(instanceMatrix)*n;
#endif
#ifdef INSTM
p=(instanceMatrix*vec4(p,1.)).xyz;n=mat3(instanceMatrix)*n;
#endif
vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=mat3(modelMatrix)*n;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FRAG = HEAD + `varying vec3 vC,vN,vP,vO;varying float vG,vA;uniform vec3 flash,glo;uniform float bs,charge;uniform float flashA,spirit,alpha,gls,rg;` + FOG + `
void main(){vec3 N=normalize(vN),W=normalize(cameraPosition-vP),C=vC;float G=vG;
if(spirit>.5){float l=dot(C,vec3(.3,.59,.11));if(dot(C,C)<.0022)C=glo*.03;else if(G>.5)C=mix(glo,vec3(1.),.4*l);else C=mix(mix(glo*.045+.01,glo*.44+.035,smoothstep(.12,.98,l)),C*(glo*.55+.06),.28);}
float d=dot(N,sun),b=smoothstep(-.12,-.02,d)*.42+smoothstep(.38,.48,d)*.58;
vec3 c=C*(amb*(.8+.45*N.y)+sunC*b);
float sp=smoothstep(.30,.36,pow(max(dot(N,normalize(sun+W)),0.),26.));c+=(C*.6+.08)*sp*b*(1.-min(G,1.));if(G>.5&&G<1.5&&dot(C,C)>.01)c*=1.+.12*sin(time*3.2+vP.y*1.4+vP.x);float r=pow(1.-max(dot(N,W),0.),3.2);c+=rim*r*(.32+.3*N.y);
for(int i=0;i<3;i++){vec3 L=lp[i]-vP;float D=length(L),a=max(0.,1.-D/lr[i]);c+=(C*.75+.10)*lc[i]*a*a*(.35+.65*max(dot(N,L/max(D,.01)),0.))*2.2;}

#ifdef BURST
vec3 Rr=reflect(-W,N);float hb=smoothstep(.06,.11,Rr.y)*(1.-smoothstep(.27,.33,Rr.y))*.5+smoothstep(.6,.66,Rr.y)*.42;if(dot(C,C)>.0022){c+=(C*.9+.03)*(sunC*.75+amb*.35)*hb*gls;c+=glo*pow(1.-max(dot(N,W),0.),2.4)*rg;}
#endif
c=mix(c,C*1.28+.05*step(.01,dot(C,C)),min(G,1.));
#ifdef BURST
if(G<.5&&dot(C,C)>.0022){vec3 o=vO*bs;float lm=max(C.r,max(C.g,C.b)),dk=smoothstep(.5,.12,lm)*.85+.15*charge,n=sin(o.x*1.7+sin(o.y*1.3+time*.5)*1.6)*sin(o.y*1.45+sin(o.z*1.7-time*.35)*1.5)+sin(o.z*1.9+sin(o.x*1.2+time*.3)*1.4)*.55;
float ve=smoothstep(.075,.0,abs(n))*(.35+.65*smoothstep(-.3,1.,sin(o.y*.9-time*2.2)));c+=glo*ve*dk*(.75+charge*1.6);c+=glo*dk*.10*(.5+.5*sin(n*3.+time));
vec3 sg=floor(o*4.5);float h=fract(sin(dot(sg,vec3(12.9,78.2,37.7)))*43758.5);c+=(glo*.5+.5)*step(.965,h)*dk*smoothstep(.36,.1,length(fract(o*4.5)-.5))*(.5+.5*sin(time*3.+h*900.))*1.3;}
#endif
float f=fogOf(vP);c=mix(c,fogC,f*(1.-G*.55));c=mix(c,flash,flashA);gl_FragColor=vec4(c,alpha);}`;
export function solid(o = {}) {
  return new T.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, defines: { ...(o.burst ? { BURST: 1 } : {}), ...(o.inst ? { INST: 1 } : {}), ...(o.instm ? { INSTM: 1 } : {}) }, transparent: !!o.transparent, depthWrite: !o.transparent, side: o.side ?? T.FrontSide,
    uniforms: { ...U, flash: { value: col('#fff') }, flashA: { value: 0 }, spirit: { value: 0 }, alpha: { value: o.alpha ?? 1 }, burst: { value: 0 }, bsize: { value: 6 }, glo: { value: col('#000') }, bs: { value: 1 }, charge: { value: 0 }, gls: { value: .55 }, rg: { value: .12 } }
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
  side: T.BackSide, depthWrite: false, uniforms: { a: { value: col('#05030c') }, b: { value: col('#7a2416') }, stars: { value: 1 }, time: U.time },
  vertexShader: `varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
  fragmentShader: `varying vec3 d;uniform vec3 a,b;uniform float stars,time;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i.xyy),h(i.xyy+vec3(1,0,0)),f.x),mix(h(i.xyy+vec3(0,1,1)),h(i.xyy+1.),f.x),f.y);}
void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(b,a,smoothstep(-.02,.55,y));vec2 u=n.xz/(abs(y)+.25)*2.2+time*.012;float k=ns(u)*.5+ns(u*2.1)*.3+ns(u*4.3)*.2;c=mix(c,b*1.25,smoothstep(.48,.8,k)*smoothstep(.75,.05,y)*.55);
vec3 g=floor(n*150.);float s=h(g);c+=step(.9965,s)*stars*smoothstep(.02,.4,y)*(.5+.5*sin(time*2.+s*900.));gl_FragColor=vec4(c,1.);}`
})); sky.renderOrder = -10; sky.frustumCulled = false;

// ---- renderer and the post chain
export const canvas = document.getElementById('view');
export const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!globalThis.TESTING });
R.outputColorSpace = T.LinearSRGBColorSpace; R.autoClear = true;
export const scene = new T.Scene(), cam = new T.PerspectiveCamera(66, 1, .3, 2200); scene.add(sky);
export const fxU = { bloom: { value: .9 }, sat: { value: 1.12 }, con: { value: 1.08 }, bri: { value: 0 }, tint: { value: col('#fff') }, zoom: { value: 0 }, white: { value: 0 }, whiteC: { value: col('#fff') }, vig: { value: .85 }, bw: { value: 0 }, sw: { value: [0, 1, 2].map(() => new T.Vector4(0, 0, 0, 0)) }, asp: { value: 1 }, lines: { value: 0 }, ft: { value: 0 } };
const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); qs.add(quad); quad.frustumCulled = false;
const pass = (f, u) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;' + f });
const mB = pass('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)*2.-1.)*px;c+=min(texture2D(t,u+o).rgb,vec3(2.));}c*=.25;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.15,m),1.);}', { t: { value: null }, px: { value: new T.Vector2() } });
const mG = pass('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { t: { value: null }, d: { value: new T.Vector2() } });
const mC = pass(`uniform sampler2D t,b1,b2;uniform float bloom,sat,con,bri,zoom,white,vig,bw,asp,lines,ft;uniform vec4 sw[3];uniform vec3 tint,whiteC;void main(){vec2 X=u;for(int i=0;i<3;i++){vec4 S=sw[i];if(S.w>.0005){vec2 d=(u-S.xy)*vec2(asp,1.);float r=length(d),k=(r-S.z)*(9./(.35+S.z));X-=d/max(r,.001)/vec2(asp,1.)*exp(-k*k)*S.w;}}vec2 q=X-.5;vec3 c;
if(zoom>.002){c=vec3(0.);for(int i=0;i<7;i++){float k=float(i)/6.;vec2 v=.5+q*(1.-zoom*k);c+=vec3(texture2D(t,v+q*zoom*.12).r,texture2D(t,v).g,texture2D(t,v-q*zoom*.12).b);}c/=7.;}else c=texture2D(t,X).rgb;
vec3 B=(texture2D(b1,u).rgb*.75+texture2D(b2,u).rgb*.95)*bloom;B/=1.+1.5*max(B.r,max(B.g,B.b));c+=B;float M=max(c.r,max(c.g,c.b));if(M>1.)c=mix(c/M,vec3(1.),clamp((M-1.25)*.17,0.,.42));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c=(c-.5)*con+.5+bri;c*=tint;
if(bw>0.){float s=smoothstep(.30,.36,l);c=mix(c,mix(vec3(.02),tint,bw>1.5?1.-s:s),min(bw,1.));}
if(lines>.01){float a=atan(q.y,q.x*asp)*22.,n=fract(sin(floor(a+floor(ft*20.)*3.7)*12.989)*43758.5);c=mix(c,vec3(1.,.97,.9),smoothstep(.72,.95,n)*smoothstep(.30,.72,length(q*vec2(min(asp,1.),1.)))*lines*(1.-abs(fract(a)-.5)*2.));}
c*=1.-dot(q,q)*vig;c=mix(c,whiteC,white);gl_FragColor=vec4(c,1.);}`, { t: { value: null }, b1: { value: null }, b2: { value: null }, ...fxU });
let rt, h1, h2, q1, q2, scale = 1; export let W = 1, H = 1;
export const view = { ratio: Math.min(devicePixelRatio || 1, 1.7), low: false };
export function resize() {
  W = innerWidth; H = innerHeight; const r = view.ratio; R.setPixelRatio(r); R.setSize(W, H, false);
  const w = Math.max(2, W * r | 0), h = Math.max(2, H * r | 0); [rt, h1, h2, q1, q2].forEach(x => x?.dispose());
  const mk = (d, o = {}) => new T.WebGLRenderTarget(Math.max(1, w / d | 0), Math.max(1, h / d | 0), { type: T.HalfFloatType, depthBuffer: false, ...o });
  rt = mk(1, { depthBuffer: true, samples: view.low ? 0 : 4 }); h1 = mk(4); h2 = mk(4); q1 = mk(10); q2 = mk(10); cam.aspect = W / H; fxU.asp.value = W / H; cam.updateProjectionMatrix();
}
const blit = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(qs, qc); };
const blur = (a, b) => { const w = a.width, h = a.height; mG.uniforms.t.value = a.texture; mG.uniforms.d.value.set(1 / w, 0); blit(mG, b); mG.uniforms.t.value = b.texture; mG.uniforms.d.value.set(0, 1 / h); blit(mG, a); };
export function draw() {
  R.setRenderTarget(rt); R.render(scene, cam);
  mB.uniforms.t.value = rt.texture; mB.uniforms.px.value.set(1.5 / rt.width, 1.5 / rt.height); blit(mB, h1); blur(h1, h2); if (!view.low) blur(h1, h2);
  mG.uniforms.t.value = h1.texture; mG.uniforms.d.value.set(1 / h1.width, 0); blit(mG, q1); blur(q1, q2); blur(q1, q2);
  mC.uniforms.t.value = rt.texture; mC.uniforms.b1.value = h1.texture; mC.uniforms.b2.value = q1.texture; blit(mC, null);
}
// vertical lens for a given shot: portrait phones get a taller view so the sides are not cut off
export const lens = f => cam.aspect >= 1 ? f : Math.min(100, 2 * Math.atan(Math.tan(f * Math.PI / 360) * lerp(1, 1.62, clamp((1 - cam.aspect) / .55, 0, 1))) * 180 / Math.PI);
export const pull = () => cam.aspect >= 1 ? 1 : lerp(1, 1.4, clamp((1 - cam.aspect) / .55, 0, 1));
