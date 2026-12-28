// The hidden floors: a new layout every visit, its walls, lights, water and furniture. Nothing here knows about the player's save.
import { T, V, U, solid, col, clamp, view, FOG } from './core.js';
import { Limb } from './forge.js';
import { FURN } from './forge6.js';
import { LEVELS } from './nooks.js';
import { tools } from './wild.js';
const { floor, abs, max, min, hypot, sin, cos, PI } = Math;
export const CS = 12, N = 33, MID = (N - 1) / 2, cx = i => (i - MID) * CS, ci = x => floor(x / CS + MID + .5), DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const at = (i, j) => j * N + i, inn = (i, j) => i > 0 && j > 0 && i < N - 1 && j < N - 1;
// ---- layouts. 0 wall, 1 floor, 2 taken up by furniture, 3 pillar, 4 a wall you can walk through, 5 lawn
function layout([kind, o], R) {
  const g = new Uint8Array(N * N), ri = (a, b) => a + floor(R() * (b - a + 1)), rect = (x, y, w, h, v = 1) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (inn(i, j)) g[at(i, j)] = v; };
  if (kind === 'maze') { const S = [[1 + 2 * ri(3, 12), 1 + 2 * ri(3, 12)]]; g[at(...S[0])] = 1; while (S.length) { const [x, y] = S.at(-1), P = DIR.filter(([a, b]) => inn(x + a * 2, y + b * 2) && !g[at(x + a * 2, y + b * 2)]); if (!P.length) { S.pop(); continue; } const [a, b] = P[ri(0, P.length - 1)]; g[at(x + a, y + b)] = g[at(x + a * 2, y + b * 2)] = 1; S.push([x + a * 2, y + b * 2]); } for (let k = 0; k < o.rooms; k++) { const w = ri(3, 6), h = ri(3, 6), x = ri(1, N - 2 - w), y = ri(1, N - 2 - h); rect(x, y, w, h); if (w > 4 && h > 4) g[at(x + 2, y + 2)] = 3; } for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) if (!g[at(i, j)] && (i + j) % 2 && R() < o.loops) g[at(i, j)] = 1; }
  if (kind === 'rooms') { const L = []; for (let t = 0; t < 400 && L.length < o.n; t++) { const w = ri(o.lo, o.hi), h = ri(o.lo, o.hi), x = ri(1, N - 1 - w), y = ri(1, N - 1 - h); if (L.some(q => x < q.x + q.w + 1 && q.x < x + w + 1 && y < q.y + q.h + 1 && q.y < y + h + 1)) continue; L.push({ x, y, w, h, c: [x + (w >> 1), y + (h >> 1)] }); rect(x, y, w, h); if (o.pillar) for (let j = y + 1; j < y + h - 1; j += o.pillar) for (let i = x + 1; i < x + w - 1; i += o.pillar) if (w > 4 && h > 4) g[at(i, j)] = 3; } const join = (a, b) => { let [x, y] = a.c; const [u, v] = b.c, w = o.wide, put = () => { for (let p = 0; p < w; p++) for (let q = 0; q < w; q++) if (inn(x + p, y + q) && !g[at(x + p, y + q)]) g[at(x + p, y + q)] = 1; }; const hx = () => { while (x !== u) { put(); x += Math.sign(u - x); } }, hy = () => { while (y !== v) { put(); y += Math.sign(v - y); } }; R() < .5 ? (hx(), hy()) : (hy(), hx()); put(); }; for (let k = 1; k < L.length; k++) { const a = L[k], b = L.slice(0, k).sort((p, q) => hypot(p.c[0] - a.c[0], p.c[1] - a.c[1]) - hypot(q.c[0] - a.c[0], q.c[1] - a.c[1])); join(a, b[0]); if (b[1] && R() < .45) join(a, b[1]); } }
  if (kind === 'open' || kind === 'desks') { rect(1, 1, N - 2, N - 2); for (let k = 0; k < o.clumps; k++) { const w = ri(1, 4), h = ri(1, 4); rect(ri(1, N - 5), ri(1, N - 5), w, h, 0); } if (kind === 'open') { for (let j = 3; j < N - 2; j += o.pillar) for (let i = 3; i < N - 2; i += o.pillar) if (g[at(i, j)]) g[at(i, j)] = 3; for (let k = 0; k < 7; k++) { const x = ri(3, N - 10), y = 1 + 4 * ri(1, 6); if (k % 2) rect(x, y, ri(4, 9), 1, 0); else rect(y, x, 1, ri(4, 9), 0); } } else for (let j = 2; j < N - 4; j += 5) for (let i = 2; i < N - 4; i += 4) if (R() < .82) for (let q = 0; q < 3; q++) for (let p = 0; p < 2; p++) if (g[at(i + p, j + q)] && R() < .92) g[at(i + p, j + q)] = 2; }
  if (kind === 'halls') { const G = o.gap; for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) if (i % G === 1 || j % G === 1) g[at(i, j)] = 1; for (let j = 1; j < N - 1; j += G) for (let i = 1; i < N - 1; i += G) { if (R() < o.drop && i + G < N) rect(i + 1, j, G - 1, 1, 0); if (R() < o.drop && j + G < N) rect(i, j + 1, 1, G - 1, 0); if (R() < o.rooms && i + G < N && j + G < N) { rect(i + 2, j + 2, G - 3, G - 3); const d = ri(0, 3), m = 2 + ri(0, G - 4); if (d === 0) g[at(i + m, j + 1)] = 1; if (d === 1) g[at(i + 1, j + m)] = 1; if (d === 2) g[at(i + m, j + G - 1)] = 1; if (d === 3) g[at(i + G - 1, j + m)] = 1; if (R() < .5) g[at(i + 1, j + m)] = 1; } } }
  if (kind === 'mall') { const c = MID; rect(1, c - 3, N - 2, 7); rect(c - 3, 1, 7, N - 2); rect(4, 4, N - 8, 3); rect(4, N - 7, N - 8, 3); rect(4, 4, 3, N - 8); rect(N - 7, 4, 3, N - 8); for (const [a, b] of [[8, 8], [8, 20], [20, 8], [20, 20]]) { rect(a, b, 5, 5); g[at(a + 2, a < c ? b < c ? b - 1 : b + 5 : b < c ? b - 1 : b + 5)] = 1; g[at(a < c ? a - 1 : a + 5, b + 2)] = 1; g[at(a < c ? a + 5 : a - 1, b + 3)] = 1; } for (const [i, j] of [[c - 3, 9], [c + 3, 9], [c - 3, N - 10], [c + 3, N - 10], [9, c - 3], [9, c + 3], [N - 10, c - 3], [N - 10, c + 3]]) g[at(i, j)] = 3; }
  if (kind === 'street') { rect(1, 1, N - 2, N - 2, 5); for (let k = 0; k < 4; k++) { rect(1, 2 + k * 9, N - 2, 2); rect(2 + k * 9, 1, 2, N - 2); } for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x = 6 + i * 9, y = 6 + j * 9; if (R() < .94) { rect(x, y, 3, 3, 0); } } }
  if (kind === 'one') rect(MID - 5, MID - 5, 11, 11);
  return g;
}
const VS = 'attribute float aK,aL,aF;varying vec3 vP,vN;varying float vK,vL,vF;void main(){vK=aK;vL=aL;vF=aF;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}';
const FS = `uniform vec3 a0,a1,a2,b0,b1,k0,lamp,amb,fogC,hp;uniform float fogD,time,dim,heroL,refl,warp;uniform sampler2D mA,mR;uniform mat4 rM;varying vec3 vP,vN;varying float vK,vL,vF;` + FOG + `
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}
float ln(float v,float w){float f=abs(fract(v)-.5);return smoothstep(.5-w,.5-w*.35,f);}
float caus(vec2 p){float t=time*.55,c=0.;for(int i=0;i<3;i++){float f=float(i);p+=vec2(sin(p.y*1.3+t+f*2.1),cos(p.x*1.4-t*1.1+f))*.62;c+=1./max(abs(sin(p.x*1.1+p.y*.7+f))*7.,.22);}return min(c*.16,1.2);}
#ifdef HOME
float flick(){return .86+.1*sin(time*9.+sin(time*23.)*1.7)+.06*sin(time*31.);}
#else
float flick(){vec2 z=floor((vP.xz+24.)/48.);float s=h1(z+3.7),t=time*(5.+s*8.);return .22+.78*step(.34,h1(vec2(floor(t),s*91.)))*(.8+.2*sin(time*50.));}
#endif
void main(){vec3 N=normalize(vN),C=a0;float G=0.,gl=0.,u=abs(N.x)>.5?vP.z:vP.x,y=vP.y;vec2 g=vP.xz;vec4 tx=texture2D(mA,(vK<.5||vK>5.5)?vec2(u,y)*.03:g*.03),bg=texture2D(mA,(vK<.5||vK>5.5)?vec2(u,y)*.008+.3:g*.007);float fl=mix(1.,flick(),vF),sh=1.;
if(vK<.5||vK>5.5){sh=abs(N.x)>.5?.9:1.;if(vK>5.5){float k=step(.93,h1(vec2(floor(y*1.6),floor(time*9.))));u+=k*(h1(vec2(floor(time*9.),y))-.5)*1.4;}
#if WALL==0
float s=fract(u/1.7)-.5,ch=abs(fract((y+abs(s)*1.5)/1.25)-.5);C=mix(a0,a1,smoothstep(.16,.05,ch)*.42+ln(u/1.7+.5,.05)*.5);C*=.86+.24*bg.x+.12*tx.x;C=mix(C,a1*.55,smoothstep(.62,.3,bg.x)*.38*smoothstep(12.,2.,y));if(y<.75)C=a2*(.8+.3*step(.6,y));
#elif WALL==1
float t=max(ln(u/1.2,.055),ln(y/1.2,.055));vec2 id=floor(vec2(u,y)/1.2);C=mix(a0*(.95+.07*h1(id)),a0*.72,t);if(y>3.6&&y<4.8)C=mix(a2,a0*.7,t);gl=.5*(1.-t);C+=caus(vec2(u,y)*.5)*smoothstep(13.,1.,y)*vec3(.08,.2,.2);C*=.72+.28*smoothstep(0.,9.,y);
#elif WALL==2
float s=step(.5,fract(u/4.));C=mix(a0,mix(a1,a2,step(.5,fract(u/16.))),s);vec2 q=vec2(u,y)/1.3,id=floor(q);float h=h1(id);vec2 o=fract(q)-.5-(vec2(h,h1(id+9.))-.5)*.5;C=mix(C,h>.5?vec3(1.):a1,smoothstep(.17,.13,length(o))*step(.55,h1(id+4.)));if(y<1.)C=vec3(1.)*.95;float w=11.6+sin(u*1.57)*.5;C=mix(C,a2,step(w,y));C*=.92+.12*tx.x;
#elif WALL==3
C=a0*(.68+.42*bg.x+.2*tx.x);C*=1.-.25*max(ln(u/6.,.012),ln(y/6.,.012));if(y>2.&&y<3.4)C=mix(a1,a2*.5,step(.5,fract((u+y)/2.4)))*(.75+.3*tx.x);C=mix(C,a2,smoothstep(.55,.2,bg.x)*.5*smoothstep(3.,0.,y));
#elif WALL==4
if(y<4.4){float p=bx(vec2(fract(u/2.4)-.5,(y-2.3)/4.4),vec2(.36,.36));C=a2*(.9+.35*tx.x)*(p<0.?1.15:.85);C*=.8+.3*smoothstep(0.,.04,abs(p));}else{vec2 q=vec2(u/2.4,(y-4.4)/3.);q.x+=.5*floor(q.y);vec2 f=fract(q)-.5;float d=abs(f.x)*1.2+abs(f.y),r=length(f*vec2(1.,1.3));C=mix(a0,a1,smoothstep(.05,.02,abs(d-.46))*.8+smoothstep(.04,.015,abs(r-.2))*.8+smoothstep(.07,.05,r)*.9);C*=.86+.2*tx.x;}if(abs(y-4.4)<.18||y>12.5)C=a1*(.9+.3*step(4.4,y));gl=y<4.4?.15:0.;
#elif WALL==6
C=a0*(.93+.1*tx.x);if(y<.6)C=a2;C*=1.-.12*ln(u/12.,.006);if(y>8.6&&y<9.)C=a1;
#elif WALL==7
float id=floor(u/12.+.5),h=h1(vec2(id,abs(N.x)*3.+floor((abs(N.x)>.5?g.x:g.y)/12.+.5)));vec2 q=vec2(fract(u/12.+.5)-.5,y);if(y<11.&&abs(q.x)<.44&&h>.12){if(h>.5){C=mix(vec3(.5,.5,.56),vec3(.28,.28,.34),smoothstep(.3,.7,fract(y*1.3)))*(.8+.3*tx.x);}else{C=a2*(.16+.1*bg.x);gl=.8;C+=vec3(.05,.04,.08)*step(.5,fract((q.x*12.+y)*.12));}}else C=a0*(.9+.14*tx.x);if(y>11.6&&y<14.4&&abs(q.x)<.4&&h>.12){float k=step(.28,h1(vec2(floor(q.x*22.),id)))*step(abs(y-13.),.85+.4*h1(vec2(id,floor(q.x*22.)+4.)));vec3 nc=h<.4?a1:h<.7?vec3(.3,.9,1.):vec3(1.,.8,.3);C=mix(a2*.3,nc,k);G=k*.9*(h>.9?fl:1.);}if(y>17.){C=a0*1.02;}
#elif WALL==8
if(y<8.4){float id=floor(u/1.7),r=floor(y/4.2);vec2 q=vec2(fract(u/1.7)-.5,fract(y/4.2)-.5);C=a1*(.82+.3*h1(vec2(id,r)))*(.85+.25*tx.x);C*=1.-.6*smoothstep(.44,.48,max(abs(q.x),abs(q.y)));if(abs(q.x)<.26&&q.y>.2&&q.y<.4)C*=.45+.55*step(.5,fract(q.y*22.));if(length((q-vec2(.3,-.02))*vec2(1.7,4.2))<.16)C=vec3(.85);gl=.25;}else C=a0*(.92+.12*tx.x);if(abs(y-8.6)<.2)C=a2;if(y<.35)C=a2*.6;
#elif WALL==9
float id=floor(u/12.+.5),h=h1(vec2(id*1.7,floor(g.x/48.)*3.+floor(g.y/48.)+N.x*2.+N.z*5.));vec2 q=vec2((fract(u/12.+.5)-.5)*12.,y);C=a0*(.7+.3*smoothstep(0.,.16,fract(y/1.1)))*(.9+.14*tx.x);for(int k=0;k<2;k++){vec2 w=q-vec2(k==0?-2.8:2.8,7.6);float d=bx(w,vec2(1.5,2.));if(d<.3)C=a2;if(d<0.){float on=step(.72,h1(vec2(h*7.,float(k)+h)));C=mix(vec3(.05,.07,.12),vec3(1.,.78,.42),on);G=on*.85;if(abs(w.x)<.1||abs(w.y)<.1){C=a2;G=0.;}}}if(y<1.2)C=a1*.6;
#elif WALL==10
vec2 q=vec2(u,y)/1.5;float t=max(ln(q.x,.03),ln(q.y,.03)),r=step(.965,h1(floor(q)+floor(time*.7)));C=mix(a0,a1,t*.55+r*.6);G=t*.35+r*.7;
#elif WALL==11
float e=abs(fract(u/12.)-.5)*12.,m=min(e,abs(6.-e));float bd=step(m,.42)+step(HT-1.,y);vec2 q=vec2(u,y);if(y<3.6){float b=ln(u/1.5,.05);C=a1*(.8+.35*texture2D(mA,vec2(u*.2,y*.03)).x)*(1.-.5*b);if(y>3.25||y<.5)C=a2*1.15;gl=.1;}else{C=a0*(.9+.14*tx.x+.08*bg.x);float dg=abs(abs(fract(u/12.+.25)-.5)*12.-(y-3.6)*.42);C*=1.-.12*smoothstep(1.2,.0,m);}if(bd>.5&&y>3.6)C=a2*(.8+.45*texture2D(mA,vec2(u*.04,y*.2)).x);
#elif WALL==12
vec2 q=vec2(u/2.9,y/1.45);float rw=floor(q.y);q.x+=.5*mod(rw,2.)+h1(vec2(rw,3.))*.3;vec2 id=floor(q),f=fract(q)-.5;float jt=max(smoothstep(.43,.49,abs(f.x)),smoothstep(.4,.48,abs(f.y)));C=mix(a0,a1,h1(id)*.8)*(.72+.45*tx.x);C*=1.-.62*jt;C*=1.+.14*smoothstep(-.3,.4,f.y);C=mix(C,vec3(.16,.26,.12)*(.6+tx.x),smoothstep(.55,.3,bg.x)*smoothstep(6.,0.,y)*.5);if(y>HT-.9||y<.6)C=a2*(.8+.3*tx.x);
#elif WALL==13
float r=y/1.3+.5,fy=fract(r)-.5,k=sqrt(max(0.,1.-4.*fy*fy));C=mix(a0,a1,.25+.75*k)*(.78+.4*texture2D(mA,vec2(u*.035,y*.35)).x)*(.45+.55*k);float e=abs(fract(u/12.)-.5)*12.;if(e<.55)C=a2*(.8+.4*tx.x);gl=.08*k;
#elif WALL==14
float r=texture2D(mA,vec2(u,y)*.045).x+texture2D(mA,vec2(u,y)*.013+.4).x;C=mix(a0,a1,smoothstep(.6,1.4,r))*(.6+.5*tx.x);float cr=smoothstep(.035,.0,abs(texture2D(mA,vec2(u,y)*.02+.7).x-.5));C=mix(C,a2,cr*.75);G=cr*.45*step(.3,a2.g+a2.b);C*=.8+.2*smoothstep(0.,4.,y);
#elif WALL==16
vec2 q=vec2(u/3.,(y-1.2)/2.9);vec2 f=abs(fract(q)-.5);float b=max(smoothstep(.455,.475,f.x),smoothstep(.45,.475,f.y));C=a0*(.95+.07*tx.x);G=.22*(1.-b);C=mix(C,a2,b);if(y<1.2||y>HT-1.4){C=a1*(.85+.25*tx.x);G=0.;}float e=abs(fract(u/12.)-.5)*12.;if(e<.5){C=a2;G=0.;}
#elif WALL==17
float v=texture2D(mA,vec2(u,y)*.02).x,cr=smoothstep(.03,.0,abs(v-.5));C=a0*(.96+.06*tx.x);C=mix(C,a1*.8,cr*.35);float e=abs(fract(u/12.)-.5)*12.;if(e<.9){float s=.5+.5*cos(e*3.4);C=a0*(.78+.3*s);}if(abs(y-4.)<.14||abs(y-HT+1.6)<.2){C=a2;}C*=1.-.3*ln(y/4.+.02,.006);gl=.35;
#elif WALL==18
vec2 q=vec2(u/5.,y/4.3);float s=fract(q.x+floor(q.y)*.37),t=fract(q.y),k=step(s,t);C=mix(a0,a1,h1(vec2(floor(q.x+floor(q.y)*.37)*2.+k,floor(q.y)))*.8+.1);float ed=min(abs(s-t)*.7,min(min(s,1.-s),min(t,1.-t)));C=mix(a2,C,smoothstep(.0,.03,ed));G=.42*smoothstep(.03,.0,ed);gl=.35;
#elif WALL==19
float f=sin(u*1.5+sin(y*.3)*.5);C=mix(a0,a1,.5+.4*f)*(.85+.2*tx.x);if(ln(u/6.,.02)>.5)C=a2;float z=abs(fract(u/2.)-.5)*1.6;if(abs(y-5.6-z)<.22)C=a2;
#endif
if(vK>6.5){C=vec3(.05,.12,.07)*(.6+.9*tx.x+.4*bg.x);G=0.;gl=0.;}
sh*=.72+.28*smoothstep(0.,1.6,y);}
else if(vK<1.5||vK>2.5&&vK<3.5){
#if FLOOR==0||FLOOR==6
float n=h1(floor(g*7.)),wt=smoothstep(.56,.36,bg.x);C=mix(b0,b1,.35*tx.x+.25*n);
#if FLOOR==6
vec2 q=floor(g/3.);C=mix(b0,b1,step(.5,fract((q.x+q.y)*.5)))*(.86+.22*n)*(1.-.18*max(ln(g.x/3.,.02),ln(g.y/3.,.02)));gl=.02;
#else
C*=1.-.42*wt;gl=wt*.35;
#endif
#elif FLOOR==1
float t=max(ln(g.x/1.5,.05),ln(g.y/1.5,.05));C=mix(b1,b0*.8,t);C=mix(C,b0,.45)*.72+caus(g*.32)*vec3(.16,.32,.3);
#elif FLOOR==2
vec2 q=floor(g/3.);C=mix(b0,b1,step(.5,fract((q.x+q.y)*.5)));vec2 r=g/.9,id=floor(r);float h=h1(id);vec2 o=fract(r)-.5-(vec2(h,h1(id+9.))-.5)*.6;C=mix(C,h>.66?vec3(.3,.7,1.):h>.33?vec3(1.,.85,.3):vec3(1.,.35,.5),smoothstep(.16,.1,max(abs(o.x),abs(o.y)*2.))*step(.6,h1(id+5.)));C*=.92+.12*tx.x;gl=.12;
#elif FLOOR==3
C=b0*(.66+.5*tx.x+.2*bg.x);float px=abs(fract(g.x/6.)-.5)*6.,on=step(fract(g.y/48.+.125),.25)+step(fract(g.y/48.+.625),.25);C=mix(C,b1,step(2.85,px)*step(.5,on)*(.5+.4*tx.x));gl=.08+.8*smoothstep(.52,.36,bg.x);C*=1.-.5*gl;
#elif FLOOR==4
vec2 q=g/6.;vec2 f=abs(fract(q)-.5);float d=f.x+f.y;C=mix(b0,b1,smoothstep(.04,.02,abs(d-.42))*.85+smoothstep(.03,.012,abs(d-.3))*.6+smoothstep(.12,.1,d)*.8);C*=.78+.2*tx.x+.14*h1(floor(g*8.));
#elif FLOOR==7
vec2 r=g*1.6,id=floor(r);C=b0*(.94+.08*bg.x);C=mix(C,h1(id)>.5?b1:vec3(.45,.4,.5),smoothstep(.34,.26,length(fract(r)-.5-(vec2(h1(id+2.),h1(id+7.))-.5)*.4))*step(.5,h1(id+3.))*.6);C*=1.-.3*max(ln(g.x/12.+.5,.004),ln(g.y/12.+.5,.004));gl=.55;
#elif FLOOR==8
vec2 q=floor(g/3.);C=mix(b0,b1,step(.5,fract((q.x+q.y)*.5)))*(.82+.24*bg.x);C*=1.-.25*max(ln(g.x/3.,.015),ln(g.y/3.,.015));gl=.4;
#elif FLOOR==9
C=b0*(.7+.4*tx.x);if(vK>2.5){float n=h1(floor(g*3.));C=b1*(.62+.5*bg.x+.35*n);}else gl=.2*smoothstep(.5,.35,bg.x);
#elif FLOOR==10
float t=max(ln(g.x/3.,.02),ln(g.y/3.,.02));C=mix(b0,a1,t*.5);G=t*.4*(.5+.5*sin(length(g)*.3-time*2.));gl=.5;
#elif FLOOR==11
float bw=1.55,r=floor(g.y/bw),o=h1(vec2(r,7.))*9.;float jx=ln((g.x+o)/9.+.5,.008),jy=ln(g.y/bw,.045);float t=h1(vec2(r,floor((g.x+o)/9.)));C=mix(b0,b1,.2+.7*t)*(.72+.5*texture2D(mA,vec2((g.x+o*3.)*.02,g.y*.32)).x);C*=1.-.6*max(jx,jy);gl=.13;
#elif FLOOR==12
vec2 q=g/3.4;q.x+=.5*mod(floor(q.y),2.);vec2 id=floor(q),f=abs(fract(q)-.5);float jt=smoothstep(.445,.49,max(f.x,f.y));C=mix(b0,b1,h1(id))*(.72+.42*tx.x);C*=1.-.6*jt;gl=.1+.25*smoothstep(.5,.34,bg.x);
#elif FLOOR==13
C=mix(b0,b1,smoothstep(.35,.7,bg.x))*(.62+.6*tx.x);vec2 r=g*.9,id=floor(r);C=mix(C,b1*1.25,smoothstep(.2,.12,length(fract(r)-.5-(vec2(h1(id),h1(id+5.))-.5)*.5))*step(.72,h1(id+2.)));gl=.2*smoothstep(.45,.3,bg.x);
#elif FLOOR==14
vec2 q=g/3.;float k=mod(floor(q.x)+floor(q.y),2.);vec2 f=fract(q);float a=k>.5?f.x:f.y,l=k>.5?f.y:f.x;float t=h1(floor(q)*3.+floor(a*4.));C=mix(b0,b1,.15+.7*t)*(.78+.4*texture2D(mA,k>.5?g.yx*vec2(.03,.3):g*vec2(.03,.3)).x);C*=1.-.5*max(ln(a*4.,.06),max(smoothstep(.48,.5,abs(l-.5)),0.));gl=.3;
#elif FLOOR==15
vec2 q=g/vec2(12.,6.);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5);C=b0*(.88+.16*texture2D(mA,g*vec2(.02,.9)).x);if(f.y>.455||f.x>.49)C=b1;
#endif
}
else if(vK<2.5){
#if CEIL==0
float t=max(ln(g.x/4.,.018),ln(g.y/4.,.018));C=mix(k0*(.88+.18*tx.x),k0*.5,t);C=mix(C,k0*vec3(.6,.5,.3),smoothstep(.4,.28,bg.x)*.6);
#elif CEIL==1
C=k0;
#elif CEIL==2
C=mix(k0,mix(a1,k0,.4),step(.5,fract((g.x+g.y)/8.)));
#elif CEIL==5
float bw=2.,t=h1(vec2(floor(g.x/bw),floor(g.y/11.)));C=k0*(.62+.3*t)*(.75+.45*texture2D(mA,vec2(g.x*.3,g.y*.02)).x)*(1.-.5*ln(g.x/bw,.05));float b=abs(fract(g.y/6.)-.5)*6.;C*=1.-.45*smoothstep(1.4,.6,b);if(b<.62)C=k0*.42*(.8+.5*tx.x);
#elif CEIL==3
C=k0*(.6+.4*tx.x)*(1.-.4*ln(g.x/12.+.5,.05));
#else
vec2 f=abs(fract(g/6.)-.5);C=k0*(.9+.1*tx.x)*(1.-.25*smoothstep(.03,.01,abs(max(f.x,f.y)-.36)));
#endif
}
else{C=lamp;G=vL>.5?.95*fl:0.;C=vL>.5?lamp*(.5+.75*fl):k0*.35;fl=1.;}
float d=length(vP-hp-vec3(0.,3.,0.)),hl=max(0.,1.-d/(26.+10.*dim));vec3 L=lamp*(vK>3.5&&vK<5.5?1.:vL*fl*dim)+amb+vec3(1.,.68,.36)*hl*hl*heroL;vec3 c=C*L*sh;
if(gl>.02&&refl>.01&&N.y>.9){vec4 p=rM*vec4(vP,1.);vec2 uv=p.xy/p.w+(tx.yz-.5)*.03;vec3 W=normalize(cameraPosition-vP);c=mix(c,texture2D(mR,uv).rgb,clamp(gl*refl*(.22+.7*pow(1.-max(W.y,0.),2.2)),0.,.8));}
else if(gl>.05){vec3 W=normalize(cameraPosition-vP);float f=pow(1.-abs(dot(N,W)),3.);c+=lamp*vL*fl*f*gl*.4;}
c=mix(c,C*1.25,min(G,1.));float f=fogOf(vP);c=mix(c,fogC*mix(.35,1.,clamp(vL*dim*1.2+.25,0.,1.)),f*(1.-G*.5));gl_FragColor=vec4(c,G>.01?clamp(G,0.,1.):-.3*clamp(gl*1.6,0.,.9));}`;
const WF = `uniform vec3 wc,fogC,hp,lamp;uniform float fogD,time,run,refl;uniform sampler2D mR,mA;uniform mat4 rM;varying vec3 vP;` + FOG + `
void main(){vec2 g=vP.xz;float t=time;vec2 n=vec2(sin(g.x*.55+t*1.1+sin(g.y*.4+t*.7)*1.4),cos(g.y*.6-t*.9+sin(g.x*.35-t)*1.3))*.5;float d=length(g-hp.xz),r=sin(d*2.1-t*7.)*exp(-d*.16)*run;vec2 q=normalize(g-hp.xz+.001)*r;n+=q*1.6;vec3 W=normalize(cameraPosition-vP);vec4 p=rM*vec4(vP,1.);vec2 uv=p.xy/p.w+n*.018;float f=pow(1.-max(W.y,0.),2.4);vec3 m=refl>.01?texture2D(mR,uv).rgb:mix(wc,lamp,.3);vec3 c=mix(wc*lamp*.78,m,clamp(.12+.75*f,0.,.85));c+=smoothstep(.55,1.1,n.x*n.y*2.+r)*.35;float a=clamp(.5+.4*f+abs(r)*.2,0.,.95),k=fogOf(vP);gl_FragColor=vec4(mix(c,fogC,k),max(a,k));}`;
const shape = f => { const L = new Limb([0, 0, 0], 1, .05); f(L); return L.done(); }, geo = {}; export const model = n => geo[n] ||= shape(FURN[n] || tools.PROPS[n]);
let mI, mM; export const plain = m => { m.uniforms.hq = { value: 0 }; return m; }; export const one = n => { const m = new T.Mesh(model(n), mM ||= plain(solid())); m.layers.set(1); return m; };
export function sign(text, bg, fg = '#ffffff') { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 256, 64); x.strokeStyle = fg; x.lineWidth = 5; x.strokeRect(5, 5, 246, 54); x.fillStyle = fg; x.font = '900 38px "Big Shoulders Display",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 35, 232); const t = new T.CanvasTexture(c); return new T.ShaderMaterial({ uniforms: { t: { value: t } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D t;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(t,u).rgb*1.15,.75);}' }); }
const doorM = c => new T.ShaderMaterial({ uniforms: { c: { value: col(c) }, time: U.time }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform vec3 c;uniform float time;void main(){float a=sin(u.y*9.-time*3.+sin(u.x*7.+time)*1.6)*.5+.5,e=smoothstep(.5,.2,abs(u.x-.5))*smoothstep(.0,.2,u.y)*smoothstep(1.,.85,u.y);gl_FragColor=vec4(mix(c*.35,mix(c,vec3(1.),.35),a*e),.4+.5*a*e);}' });

export function build(id, seed, R0, spec) {
  let sd = seed % 2147483646 + 1; const R = () => { sd = sd * 16807 % 2147483647; return sd / 2147483647; }, ri = (a, b) => a + floor(R() * (b - a + 1)), L = spec || LEVELS[id], M = L.map, g = M ? M.g : layout(L.plan, R), H = L.h, group = new T.Group(), open = v => v === 1 || v === 4 || v === 5, get = (i, j) => i < 0 || j < 0 || i >= N || j >= N ? 0 : g[at(i, j)], street = id === 'street';
  // one connected place only
  if (!M) { const lab = new Int16Array(N * N).fill(-1); let best = -1, size = 0, k = 0; for (let s = 0; s < N * N; s++) { if (!open(g[s]) || lab[s] >= 0) continue; const Q = [s]; lab[s] = k; for (let q = 0; q < Q.length; q++) for (const [a, b] of DIR) { const i = Q[q] % N + a, j = (Q[q] / N | 0) + b, t = at(i, j); if (open(get(i, j)) && lab[t] < 0) { lab[t] = k; Q.push(t); } } if (Q.length > size) { size = Q.length; best = k; } k++; } for (let s = 0; s < N * N; s++) if (open(g[s]) && lab[s] !== best) g[s] = 0; }
  const cells = []; for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) if (open(get(i, j))) cells.push([i, j]);
  const flood = (i, j) => { const D = new Int16Array(N * N).fill(-1), Q = [at(i, j)]; D[Q[0]] = 0; for (let q = 0; q < Q.length; q++) for (const [a, b] of DIR) { const x = Q[q] % N + a, y = (Q[q] / N | 0) + b, t = at(x, y); if (open(get(x, y)) && D[t] < 0) { D[t] = D[Q[q]] + 1; Q.push(t); } } return D; };
  const free8 = (i, j) => { let n = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (open(get(i + a, j + b))) n++; return n; }, wallAt = (i, j) => { const o = DIR.filter(([a, b]) => get(i + a, j + b) === 0); return o.length ? o[ri(0, o.length - 1)] : null; };
  const start = M ? M.start : id === 'workshop' ? [MID, MID + 3] : cells.filter(c => id !== 'mall' || hypot(c[0] - MID, c[1] - MID) > 3).sort((a, b) => hypot(a[0] - MID, a[1] - MID) - hypot(b[0] - MID, b[1] - MID) + (free8(...b) - free8(...a)) * .4)[ri(0, 5)], used = [start]; let D0 = flood(...start);
  const far = (i, j, m) => used.every(q => abs(q[0] - i) + abs(q[1] - j) >= m), pickCell = (f, m = 5) => { for (let k = m; k >= 0; k--) { const P = cells.filter(([i, j]) => far(i, j, k) && f(i, j)); if (P.length) { const c = P[ri(0, P.length - 1)]; used.push(c); return c; } } return cells[ri(0, cells.length - 1)]; };
  // ---- a hidden nook behind a wall that is not there
  let nook = null; if (L.odd === 'soft') { const total = () => { let n = 0; for (const v of g) if (open(v)) n++; return n; }, reach = c => { let n = 0; for (const v of flood(...c)) if (v >= 0) n++; return n; }; for (let t = 0; t < 500 && !nook; t++) { const n = cells[ri(0, cells.length - 1)], nb = DIR.filter(([a, b]) => open(get(n[0] + a, n[1] + b))); if (nb.length > 3 || !nb.length || hypot(n[0] - start[0], n[1] - start[1]) < 7 || n[0] < 2 || n[1] < 2 || n[0] > N - 3 || n[1] > N - 3) continue; const [a, b] = nb[ri(0, nb.length - 1)], s = [n[0] + a, n[1] + b], o = [s[0] + a, s[1] + b]; if (!open(get(...o)) || open(get(s[0] + b, s[1] + a)) || open(get(s[0] - b, s[1] - a)) || get(s[0] + b, s[1] + a) || get(s[0] - b, s[1] - a)) continue; const cut = nb.filter(q => q[0] !== a || q[1] !== b).map(q => at(n[0] + q[0], n[1] + q[1])), old = cut.map(q => g[q]); for (const q of cut) g[q] = 0; if (reach(start) !== total()) { cut.forEach((q, k) => g[q] = old[k]); continue; } g[at(...s)] = 4; nook = n; used.push(n, s, o); for (const q of cut) { const k = cells.findIndex(c => at(...c) === q); if (k >= 0) cells.splice(k, 1); } } if (!nook) nook = pickCell((i, j) => D0[at(i, j)] > 14); }
  D0 = flood(...start);
  // ---- doors: one way home, and the ways on
  const doors = M ? M.doors : []; if (!M) for (const to of ['home', ...L.links]) { const md = Math.max(...D0), c = pickCell((i, j) => D0[at(i, j)] > min(9, md * .4) && wallAt(i, j) && g[at(i, j)] !== 4 && (!street || g[at(i, j)] === 5), 9), d = wallAt(...c) || [0, -1]; doors.push({ to, cell: c, x: cx(c[0]) + d[0] * 5.6, z: cx(c[1]) + d[1] * 5.6, d }); }
  // ---- light: every lamp reaches what it can see
  const lamps = M ? M.lamps : [], gap = L.lamp[2]; if (!M) for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { if (!open(get(i, j)) && get(i, j) !== 2) continue; if (street ? !(g[at(i, j)] === 5 && (i % 9 === 1 || i % 9 === 4) && j % 4 === 2) : !(i % gap === 1 && j % gap === 1) && lamps.some(q => max(abs(q.i - i), abs(q.j - j)) < gap)) continue; const r = R(); lamps.push({ i, j, off: r < L.bad * .45, fl: r < L.bad ? 1 : 0 }); }
  const lit = new Float32Array(N * N), fk = new Float32Array(N * N), clear = (a, b, c, d) => { const n = max(abs(c - a), abs(d - b)) * 2; for (let k = 1; k < n; k++) if (get(Math.round(a + (c - a) * k / n), Math.round(b + (d - b) * k / n)) === 0) return false; return true; };
  for (const q of lamps) if (!q.off) for (let j = max(0, q.j - 4); j <= min(N - 1, q.j + 4); j++) for (let i = max(0, q.i - 4); i <= min(N - 1, q.i + 4); i++) { if (get(i, j) === 0 || !clear(q.i, q.j, i, j)) continue; const d = hypot(i - q.i, j - q.j), v = max(0, 1 - d / (q.r || 4.4)) ** 2 * L.lamp[1] * (q.p || 1); lit[at(i, j)] += v; if (q.fl) fk[at(i, j)] += v; }
  const corner = (i, j) => { let s = 0, n = 0, f = 0; for (const [a, b] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) { const t = at(i + a, j + b); if (i + a < 0 || j + b < 0 || i + a >= N || j + b >= N || g[t] === 0) continue; s += lit[t]; f += fk[t]; n++; } return n ? [min(1.25, s / n) * (n < 4 ? .8 : 1), s ? f / s : 0] : [0, 0]; };
  // ---- walls, floors, ceilings
  const P = [], Nn = [], K = [], A = [], F = [], quad = (p, n, k, l) => { for (const q of [0, 1, 2, 0, 2, 3]) { P.push(...p[q]); Nn.push(...n); K.push(k); A.push(l[q][0]); F.push(l[q][1]); } }, h = CS / 2;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const v = get(i, j); if (v === 0) continue; const x = cx(i), z = cx(j), c = [corner(i, j), corner(i + 1, j), corner(i + 1, j + 1), corner(i, j + 1)], m = [lit[at(i, j)], lit[at(i, j)] ? fk[at(i, j)] / lit[at(i, j)] : 0], S = [[x - h, z - h], [x + h, z - h], [x + h, z + h], [x - h, z + h]];
    for (let q = 0; q < 4; q++) { const a = S[q], b = S[(q + 1) % 4], la = c[q], lb = c[(q + 1) % 4], M = [min(1.25, m[0]), m[1]]; for (const [y, k, ny] of L.c < 0 ? [[0, v === 5 ? 3 : 1, 1]] : [[0, v === 5 ? 3 : 1, 1], [H, 2, -1]]) { const t = ny > 0 ? [[x, y, z], [b[0], y, b[1]], [a[0], y, a[1]]] : [[x, y, z], [a[0], y, a[1]], [b[0], y, b[1]]], l = ny > 0 ? [M, lb, la] : [M, la, lb]; for (let e = 0; e < 3; e++) { P.push(...t[e]); Nn.push(0, ny, 0); K.push(k); A.push(l[e][0] * (ny < 0 ? .85 : 1)); F.push(l[e][1]); } } }
    DIR.forEach(([a, b], q) => { const w = get(i + a, j + b); if (w !== 0 && !(w === 4 && v !== 4)) return; const p = S[q], r = S[(q + 1) % 4], lp = c[q], lr = c[(q + 1) % 4], edge = street && (i + a === 0 || j + b === 0 || i + a === N - 1 || j + b === N - 1); quad([[p[0], 0, p[1]], [r[0], 0, r[1]], [r[0], H, r[1]], [p[0], H, p[1]]], [-a, 0, -b], edge ? 7 : w === 4 ? 6 : 0, [lp, lr, lr, lp]); });
    if (v === 3) { const e = 2, l = [min(1.1, m[0]) * .95, m[1]], Q = [[x - e, z - e], [x + e, z - e], [x + e, z + e], [x - e, z + e]]; for (let q = 0; q < 4; q++) { const [a, b] = DIR[q], p = Q[q], r = Q[(q + 1) % 4]; quad([[r[0], 0, r[1]], [p[0], 0, p[1]], [p[0], H, p[1]], [r[0], H, r[1]]], [a, 0, b], 0, [l, l, l, l]); } } }
  if (!street && !M) for (const q of lamps) { const x = cx(q.i), z = cx(q.j), y = H - .06, l = [q.off ? 0 : 1, q.fl], o = [l, l, l, l]; if (get(q.i, q.j) === 3) continue; if (id === 'pool') { for (let k = 0; k < 20; k++) { const a = k / 20 * PI * 2, b = (k + 1) / 20 * PI * 2; for (const [r, s] of [[0, 0], [3.4, a], [3.4, b]]) { P.push(x + cos(s) * r, y, z + sin(s) * r); Nn.push(0, -1, 0); K.push(5); A.push(1); F.push(0); } } } else { const [a, b] = id === 'garage' ? [3.4, .35] : id === 'hotel' ? [1.3, 1.3] : [3, 1.4]; quad([[x - a, y, z - b], [x + a, y, z - b], [x + a, y, z + b], [x - a, y, z + b]], [0, -1, 0], 5, o); } }
  const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('normal', new T.BufferAttribute(new Float32Array(Nn), 3)); G.setAttribute('aK', new T.BufferAttribute(new Float32Array(K), 1)); G.setAttribute('aL', new T.BufferAttribute(new Float32Array(A), 1)); G.setAttribute('aF', new T.BufferAttribute(new Float32Array(F), 1)); G.computeBoundingSphere();
  const v = c => ({ value: col(c) }), hp = { value: V() }, dim = { value: 1 }, run = { value: 0 }, ref = { value: 0 }, un = { a0: v(L.cols[0]), a1: v(L.cols[1]), a2: v(L.cols[2]), b0: v(L.cols[3]), b1: v(L.cols[4]), k0: v(L.cols[5]), lamp: v(L.lamp[0]), amb: v(L.amb), fogC: U.fogC, fogD: U.fogD, time: U.time, hp, dim, heroL: { value: L.dark ? 1.9 : .16 }, refl: ref, warp: { value: 0 }, mA: U.mA, mR: U.mR, rM: U.rM };
  const mat = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: un, defines: { WALL: L.w, FLOOR: L.f, CEIL: max(0, L.c), HT: H.toFixed(1), ...(M ? { HOME: 1 } : {}) } }), base = new T.Mesh(G, mat); base.frustumCulled = false; group.add(base); let wat = null;
  if (L.water) { wat = new T.Mesh(new T.PlaneGeometry(N * CS, N * CS).rotateX(-PI / 2), new T.ShaderMaterial({ vertexShader: 'varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: WF, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, uniforms: { wc: v(L.water), fogC: U.fogC, fogD: U.fogD, time: U.time, hp, lamp: v(L.lamp[0]), run, refl: ref, mR: U.mR, mA: U.mA, rM: U.rM } })); wat.position.y = 1.1; wat.renderOrder = 3; wat.layers.set(1); group.add(wat); }
  // ---- things to bump into
  const hits = new Map(), hit = (x, z, r) => { const k = at(ci(x), ci(z)); hits.has(k) || hits.set(k, []); hits.get(k).push([x, z, r]); }, block = (x, z, r = 1.7) => { for (const [a, b] of [[r, r], [-r, r], [r, -r], [-r, -r]]) { const i = ci(x + a), j = ci(z + b), w = get(i, j); if (w === 0 || w === 2 || w === 6) return true; } const i = ci(x), j = ci(z); for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { if (get(i + p, j + q) === 3 && abs(x - cx(i + p)) < 2 + r && abs(z - cx(j + q)) < 2 + r) return true; for (const [u, w, e] of hits.get(at(i + p, j + q)) || []) if (hypot(x - u, z - w) < e + r * .7) return true; } return false; };
  // ---- the secret of the floor, tapes, a duck
  const spots = [], spot = (k, o = {}) => { const c = o.cell || pickCell((i, j) => D0[at(i, j)] > 5 && g[at(i, j)] !== 4 && (!o.wall || wallAt(i, j)) && (!o.room || free8(i, j) > 8) && (!o.lawn || g[at(i, j)] === 5), o.gap || 5), d = o.wall && wallAt(...c), s = { k, x: cx(c[0]) + (d ? d[0] * 5.9 : 0), z: cx(c[1]) + (d ? d[1] * 5.9 : 0), cell: c, d, yaw: d ? Math.atan2(-d[0], -d[1]) : 0, ...o.more }; spots.push(s); const e = { horn: 4.6, fountain: 6.6, lamps: .8, soft: 1.4, desk: 3.6 }[k]; if (e) hit(s.x, s.z, e); return s; };
  if (L.odd === 'soft') spot('soft', { cell: nook }); if (L.odd === 'horn') spot('horn', { room: 1 }); if (L.odd === 'drain') spot('drain', { room: 1 }); if (L.odd === 'pop') for (let k = 0; k < 8; k++) spot('pop', { more: { n: k }, gap: 4 }); if (L.odd === 'knock') spot('knock', { wall: 1 }); if (L.odd === 'code') spot('code', { wall: 1 }); if (L.odd === 'lamps') for (let k = 0; k < 6; k++) spot('lamps', { more: { n: k }, gap: 5 }); if (L.odd === 'fountain') spot('fountain', { cell: [MID, MID] }); if (L.odd === 'sum') spot('sum', { wall: 1 }); if (L.odd === 'bell') spot('bell', { wall: 1, lawn: 1 }); if (L.odd === 'desk') spot('desk', { cell: [MID, MID - 2] });
  if (!M) { for (let k = 0; k < 2; k++) spot('tape', { more: { n: k } }); spot('duck'); }
  // ---- furniture
  const put = {}, m4 = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), add = (n, x, y, z, yaw, s = 1) => (put[n] ||= []).push(m4.clone().compose(V(x, y, z), qt.setFromEuler(eu.set(0, yaw, 0)).clone(), V(s, s, s))), busy = new Set(used.map(c => at(...c)));
  if (M) for (const [n, x, y, z, yaw, s = 1] of M.put) add(n, x, y, z, yaw, s);
  for (const [n, c, where, s, r] of L.props || []) {
    if (where === 'i') { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (get(i, j) === 2) add(n, cx(i), 0, cx(j), ri(0, 3) * PI / 2, s); continue; } if (where === 'l') { for (const q of lamps) { const side = q.i % 9 === 1 ? 1 : -1; add(n, cx(q.i), 0, cx(q.j), side > 0 ? 0 : PI, s); hit(cx(q.i), cx(q.j), r); } continue; } if (where === 'h') { for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) if (get(i, j) === 0 && get(i - 1, j) && get(i, j - 1)) add(n, cx(i + 1), H, cx(j + 1), PI / 4 * 0, s); continue; }
    for (let k = 0, t = 0; k < c && t < c * 14; t++) { const [i, j] = cells[ri(0, cells.length - 1)], q = at(i, j); if (g[q] === 4) continue; if (where === 'c') { add(n, cx(i), H - .3, cx(j), ri(0, 1) * PI / 2, s); k++; continue; } if (where === 'w') { const d = wallAt(i, j); if (!d || busy.has(q) && r || doors.some(e => e.cell[0] === i && e.cell[1] === j) || spots.some(e => e.d && e.cell[0] === i && e.cell[1] === j)) continue; const o = r ? (R() - .5) * 5 : 0, x = cx(i) + d[0] * 5.95 + d[1] * o, z = cx(j) + d[1] * 5.95 + d[0] * o; add(n, x, 0, z, Math.atan2(-d[0], -d[1]), s); if (r) { hit(x - d[0] * 1.2, z - d[1] * 1.2, r); busy.add(q); } k++; continue; }
      if (r > 1.5 && free8(i, j) < 9 || busy.has(q) && r || street && n === 'sedan' && g[q] === 5) continue; const park = n === 'sedan', x = cx(i) + (park ? 3 : (R() - .5) * 5), z = cx(j) + (park ? 0 : (R() - .5) * 5); add(n, x, 0, z, park ? ri(0, 1) * PI : n === 'sdesk' ? 0 : R() * 6.28, s); if (r) { hit(x, z, r * .8); busy.add(q); } k++; } }
  for (const n in put) { const m = new T.InstancedMesh(model(n), mI ||= plain(solid({ instm: true })), put[n].length); put[n].forEach((M, i) => m.setMatrixAt(i, M)); m.frustumCulled = false; m.layers.set(view.low ? 1 : 0); group.add(m); }
  if (!M) for (const d of doors) { const yaw = Math.atan2(-d.d[0], -d.d[1]), home = d.to === 'home', c = home ? '#5affa0' : d.to === 'workshop' ? '#3affb0' : '#ffb04a', e = new T.Group(); e.position.set(d.x, 0, d.z); e.rotation.y = yaw; d.m = e; if (d.to !== 'workshop' || R0?.last) { const p = new T.Mesh(new T.PlaneGeometry(5, 8.4), doorM(c)); p.position.set(0, 4.2, .12); e.add(p); const f = new T.Mesh(frame(), mM ||= solid()); e.add(f); const s = new T.Mesh(new T.PlaneGeometry(4.4, 1.1), sign(home ? 'EXIT' : R0?.seen?.[d.to] ? LEVELS[d.to].name.replace('The ', '').toUpperCase() : '? ? ?', home ? '#0c5a34' : '#3a1c08')); s.position.set(0, 9.7, .3); e.add(s); } else d.shut = 1; group.add(e); }
  const sight = (x0, z0, x1, z1, r = .9) => { const D = hypot(x1 - x0, z1 - z0), n = max(1, Math.ceil(D / 1.2)); for (let k = 1; k <= n; k++) { const t = k / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) { const i = ci(x + a), j = ci(z + b), w = get(i, j); if (w === 0 || w === 6 || w === 3 && abs(x + a - cx(i)) < 2.2 && abs(z + b - cx(j)) < 2.2) return max(.05, (k - 1) / n); } } return 1; };
  const fix = p => { if (!block(p.x, p.z)) return p; for (let r = 2; r < 60; r += 2) for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, x = p.x + cos(a) * r, z = p.z + sin(a) * r; if (!block(x, z)) { p.x = x; p.z = z; return p; } } return p; };
  return { id, L, M, mat, group, g, H, cells, start, doors, spots, lamps, lit, fk, uni: un, dim, hp, run, ref, refl: L.refl || 0, block, fix, sight, get, flood, cell: (x, z) => [ci(x), ci(z)], open: (i, j) => open(get(i, j)), light: (x, z) => { const t = at(clamp(ci(x), 0, N - 1), clamp(ci(z), 0, N - 1)); return lit[t]; }, random: m => { const D = flood(ci(hp.value.x), ci(hp.value.z)), P = cells.filter(c => D[at(...c)] >= m && g[at(...c)] !== 4 && !block(cx(c[0]), cx(c[1]))); return (P.length ? P : cells)[floor(Math.random() * (P.length || cells.length))]; },
    free() { G.dispose(); mat.dispose(); for (const o of group.children) if (o.isInstancedMesh) o.dispose(); wat?.material.dispose(); wat?.geometry.dispose(); } };
}
let fg; const frame = () => fg ||= shape(L => { for (const k of [-1, 1]) L.tube([[k * 2.8, 0, .2], [k * 2.8, 8.8, .2]], [[.5, .5]], '#5a4a3a', { n: 4, tw: PI / 4, flat: true }); L.tube([[-3.1, 8.8, .2], [3.1, 8.8, .2]], [[.5, .5]], '#5a4a3a', { n: 4, tw: PI / 4, flat: true, up: [0, 1, 0] }); });
