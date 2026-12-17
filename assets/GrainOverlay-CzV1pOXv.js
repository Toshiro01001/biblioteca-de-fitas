import{r as y,j as k}from"./index-i9i9h7G1.js";const N="hard-light",V=.11,W=[[.45,0],[.75,.28],[1,.78]],j=[[0,[255,214,140],1],[.3,[255,128,48],.8],[.65,[232,52,24],.38],[1,[200,30,20],0]],x=.24,X=.3,L=.16,$=2,K=.4,F=(1+2*x)/L,z=.1,J=[[0,.6],[.45,.2],[1,0]],Q=64,Z=.15,ee=(i,e,t,s)=>Math.min(Q*i*s,Z*Math.min(e,t)),b={x:.3,y:.16,rx:.42,ry:.28,alpha:.12},_=.3,te=.7,ie=.62,se=[[0,[255,246,220],1],[.22,[255,196,110],.9],[.55,[240,96,36],.45],[1,[160,24,16],0]],D=.12,ae=4,ne=[[0,0,0],[.45,0,.55],[.78,0,.9],[.84,255,.45],[1,255,0]],I=i=>{const e=parseInt(i.slice(1,7),16);return[e>>16&255,e>>8&255,e&255]},R=i=>({flicker:i.flicker,vignette:i.vignette,leak:i.leak,roll:i.roll,weave:i.weave,wash:I(i.wash),washAmount:i.washAmount,fade:i.fade,fadeColour:I(i.fadeColour),burn:i.burn,tube:i.tube,sync:i.sync,tear:i.tear}),re=(i,e,t)=>{const s=(a,r)=>a+(r-a)*t;return{flicker:s(i.flicker,e.flicker),vignette:s(i.vignette,e.vignette),leak:s(i.leak,e.leak),roll:s(i.roll,e.roll),weave:s(i.weave,e.weave),wash:[s(i.wash[0],e.wash[0]),s(i.wash[1],e.wash[1]),s(i.wash[2],e.wash[2])],washAmount:s(i.washAmount,e.washAmount),fade:s(i.fade,e.fade),fadeColour:[s(i.fadeColour[0],e.fadeColour[0]),s(i.fadeColour[1],e.fadeColour[1]),s(i.fadeColour[2],e.fadeColour[2])],burn:s(i.burn,e.burn),tube:s(i.tube,e.tube),sync:s(i.sync,e.sync),tear:s(i.tear,e.tear)}},B=i=>i.flicker>0||i.vignette>0||i.leak>0||i.roll>0||i.fade>0||i.burn>0||i.tube>0||i.sync>0,m=(i,e,t)=>{let s=(Math.imul(i+1,2654435761)^Math.imul(e+1,2246822519)^Math.imul(t+1,3266489917))>>>0;return s^=s>>>16,s=Math.imul(s,2146121005),s^=s>>>15,s=Math.imul(s,2221713035),s^=s>>>16,(s>>>0)/4294967296},H=(i,e,t)=>{const s=Math.floor(e),a=e-s,r=a*a*(3-2*a);return m(i,s,t)*(1-r)+m(i,s+1,t)*r},T=(i,e,t,s)=>{const a=s>0?t/s:0,r=m(e,t,3)<.07?(m(e,t,4)-.5)*1.4:0,n=i.flicker*Math.max(-1,Math.min(1,(m(e,t,1)-.5)*1.1+r)),f=h=>s<=0?0:Math.round(i.weave*$*((H(e,t/6,h)-.5)*1.4+(m(e,t,h+1)-.5)*.6)),c=m(e,0,7)<.5?.02:.98,u=m(e,0,8)*6.283,l=.7+.2*Math.sin(a*1.3+u)+.1*(m(e,t,9)-.5)*2;return{flick:n,wx:f(11),wy:Math.round(f(21)*.6),leakX:c+(c<.5?1:-1)*.08*Math.sin(a*.41+u),leakY:.32+.22*Math.sin(a*.29+u*1.7),leakR:.55+.1*Math.sin(a*.53+u),leakA:i.leak*Math.max(0,l+n*.8),rollY:(a*L+m(e,0,12))%1*(1+x*2)-x,burnX:(a/F+ie)%1*(1+2*_)-_,burnY:.45+.12*Math.sin(a*.37+u*1.3),burnA:i.burn*Math.max(0,.8+.15*Math.sin(a*1.7+u)+.12*(m(e,t,14)-.5)*2+n*.6),syncY:(a*ae/F+m(e,0,13))%1*(1+D*2)-D,tears:i.tear>0?oe(i.tear,e,t):[]}},oe=(i,e,t)=>{const s=[],a=i>.5?2:1;for(let r=0;r<a;r++){const n=30+r*100,f=.12+.76*H(e,t/36+r*7.3,n)+(m(e,t,n+1)-.5)*.012,c=(.035+.07*i)*(r===0?1:.6),u=(r===0?3:1)+Math.round((r===0?9:3)*i);for(let l=0;l<u;l++){const h=o=>m(e,t,n+10+l*8+o);s.push({y:f+(h(0)-.5)*c,h:1+Math.floor(h(1)*5*(.5+i)),shift:Math.round((h(2)-.5)*2*(8+60*i)),x0:h(3)*.75-.1,len:.15+.85*h(4),streak:(h(5)<.8?1:-1)*Math.min(1,i*(.4+.6*h(6)))})}}return s},v=(i,e,t,s)=>`rgba(${Math.round(i)},${Math.round(e)},${Math.round(t)},${Math.max(0,Math.min(1,s)).toFixed(4)})`,Y=(i,e,t,s,a=0,r=0)=>{i.save(),i.translate(e/2+a,t/2+r),i.scale(e/2,t/2);const n=i.createRadialGradient(0,0,0,0,0,Math.SQRT2);for(const[f,c]of W)n.addColorStop(f,v(0,0,0,c*s));i.fillStyle=n,i.fillRect(-1.2,-1.2,2.4,2.4),i.restore()},q=(i,e,t,s,a,r,n)=>{const f=Math.round((.5+V*a.flick)*255);i.globalCompositeOperation="source-over",i.globalAlpha=1,i.fillStyle=`rgb(${f},${f},${f})`,i.fillRect(0,0,e,t);const c=a.wx*r,u=a.wy*r;if(s.fade>0){const[l,h,o]=s.fadeColour;i.fillStyle=v(127.5+l/2,127.5+h/2,127.5+o/2,K*s.fade),i.fillRect(0,0,e,t)}if(s.vignette>0&&(n?i.drawImage(n,c-1,u-1,e+2,t+2):Y(i,e,t,s.vignette,c,u)),s.tube>0&&le(i,e,t,s.tube,r),s.leak>0&&a.leakA>0){i.save(),i.translate(a.leakX*e+c,a.leakY*t+u),i.scale(a.leakR*e,a.leakR*t);const l=i.createRadialGradient(0,0,0,0,0,1);for(const[h,[o,d,p],g]of j)l.addColorStop(h,v(o,d,p,g*a.leakA));i.fillStyle=l,i.fillRect(-1,-1,2,2),i.restore()}if(s.roll>0){const l=x*t,h=a.rollY*t+u,o=i.createLinearGradient(0,h-l/2,0,h+l/2);o.addColorStop(0,v(255,255,255,0)),o.addColorStop(.5,v(255,255,255,X*s.roll)),o.addColorStop(1,v(255,255,255,0)),i.fillStyle=o,i.fillRect(0,h-l/2,e,l)}if(s.burn>0&&a.burnA>0){i.save(),i.translate(a.burnX*e+c,a.burnY*t+u),i.scale(_*e,te*t);const l=i.createRadialGradient(0,0,0,0,0,1);for(const[h,[o,d,p],g]of se)l.addColorStop(h,v(o,d,p,g*a.burnA));i.fillStyle=l,i.fillRect(-1,-1,2,2),i.restore()}if(s.sync>0){const l=D*t,h=a.syncY*t+u,o=i.createLinearGradient(0,h-l/2,0,h+l/2);for(const[d,p,g]of ne)o.addColorStop(d,v(p,p,p,g*s.sync));i.fillStyle=o,i.fillRect(0,h-l/2,e,l)}},le=(i,e,t,s,a)=>{const r=z*e,n=z*t,f=(l,h,o,d)=>{const p=i.createLinearGradient(l,h,o,d);for(const[g,w]of J)p.addColorStop(g,v(0,0,0,w*s));return p};i.fillStyle=f(0,0,r,0),i.fillRect(0,0,r,t),i.fillStyle=f(e,0,e-r,0),i.fillRect(e-r,0,r,t),i.fillStyle=f(0,0,0,n),i.fillRect(0,0,e,n),i.fillStyle=f(0,t,0,t-n),i.fillRect(0,t-n,e,n);const c=ee(s,e,t,a);if(c>0){i.fillStyle="rgb(0,0,0)",i.beginPath();for(const[l,h,o,d]of[[0,0,1,1],[e,0,-1,1],[0,t,1,-1],[e,t,-1,-1]]){const p=l+o*c,g=h+d*c,w=Math.atan2(-d,0),S=Math.atan2(0,-o);i.moveTo(l,h),i.lineTo(p,h),i.arc(p,g,c,w,S,o*d>0),i.closePath()}i.fill()}i.save(),i.translate(b.x*e,b.y*t),i.scale(b.rx*e,b.ry*t);const u=i.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,v(255,255,255,b.alpha*s)),u.addColorStop(1,v(255,255,255,0)),i.fillStyle=u,i.fillRect(-1,-1,2,2),i.restore()},A=(i,e,t,s,a,r,n)=>{for(const f of a.tears){const c=Math.round(f.y*s),u=Math.max(1,Math.round(f.h*r));e.setTransform(n.translate(f.shift,0)),i.fillStyle=e,i.fillRect(0,c,t,u);const l=f.x0*t,h=l+f.len*t,o=f.streak>0?255:0,d=Math.abs(f.streak),p=i.createLinearGradient(l,0,h,0);p.addColorStop(0,v(o,o,o,0)),p.addColorStop(.15,v(o,o,o,d)),p.addColorStop(.7,v(o,o,o,d*.6)),p.addColorStop(1,v(o,o,o,0)),i.fillStyle=p,i.fillRect(l,c,h-l,u)}e.setTransform(n)},U=i=>v(i.wash[0],i.wash[1],i.wash[2],1),ce=`#version 300 es
// One full-screen triangle; no buffers (gl_VertexID).
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,he=`#version 300 es
#ifndef GRAIN_TYPE
#define GRAIN_TYPE 0
#endif
precision highp float;
precision highp int;

out vec4 outColor;

uniform float uTile;        // the tile's side, texels (256 / 512 / 1024)
uniform float uSize;        // grain cell, texels (1 / 2 / 4 / 8)
uniform float uSoft;        // 0..1 crisp cells -> interpolated
uniform float uContrast;
uniform float uBalance;     // -1..1 dark specks <-> light specks
uniform float uColour;      // 0..1 mono -> per-channel grain
uniform vec3 uTint;         // sRGB 0..1
uniform float uTintAmount;
uniform float uAmount;      // the alpha
uniform int uBlend;         // overlay 0 / soft-light 1 / multiply 2 / screen 3 / normal 4
uniform uint uSeed;
uniform uint uFrame;        // bumps while the grain boils
uniform float uDust;        // 0..1 specks + hairs
uniform float uScratch;     // 0..1 vertical scratches

// pcg3d: Jarzynski & Olano, "Hash Functions for GPU Rendering", JCGT 2020.
uvec3 pcg3d(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}

// Cells of size 'cell' across one tile. Every caller keeps coordinates
// positive (p is offset by one tile), so % never sees a negative operand.
int periodFor(float cell) { return max(1, int(uTile / cell + 0.5)); }

// 'f' is the frame the hash belongs to: uFrame for grain that boils, a
// slower count for defects that persist (a scratch, a hair in the gate).
uvec3 hash3f(ivec2 c, ivec2 n, uint k, uint f) {
  uvec2 w = uvec2(c % n);
  uint salt = uSeed * 2654435769u + f * 2246822519u + k * 3266489917u;
  return pcg3d(uvec3(w, salt));
}

uvec3 hash3(ivec2 c, ivec2 n, uint k) { return hash3f(c, n, k, uFrame); }

float hashf(ivec2 c, ivec2 n, uint k, uint f) {
  return float(hash3f(c, n, k, f).x >> 8u) / 16777215.0;
}

float hash(ivec2 c, ivec2 n, uint k) { return hashf(c, n, k, uFrame); }

// Roughly Gaussian (Irwin-Hall of three), mean 0, sd ~0.167.
float gauss(ivec2 c, ivec2 n, uint k) {
  uvec3 h = hash3(c, n, k) >> 8u;
  vec3 u = vec3(h) / 16777215.0;
  return (u.x + u.y + u.z - 1.5) * 0.333;
}

// Grain in cells of 'cell' texels: crisp per cell, or softened as
// 'softness' rises (rescaled to keep its spread). One-texel cells soften by
// a 3 x 3 binomial blur of the white noise: round grain ~1.5 px across, not
// square pixels (bilinear between texel centres would be the texel itself).
// Bigger cells interpolate between cell centres.
float gnoise(vec2 p, float cell, uint k, float softness) {
  ivec2 n = ivec2(periodFor(cell));
  ivec2 c0 = ivec2(floor(p / cell));
  float crisp = gauss(c0, n, k);
  if (softness <= 0.0) return crisp;
  if (cell < 1.5) {
    // A 5-tap cross (2 at the centre, 1 on each side): as many hashes as
    // the bilinear path, round enough at one texel. Its weights' squares
    // sum to 8: / sqrt(8) keeps the spread.
    float blur = 2.0 * crisp
      + gauss(c0 + ivec2(1, 0), n, k) + gauss(c0 - ivec2(1, 0), n, k)
      + gauss(c0 + ivec2(0, 1), n, k) + gauss(c0 - ivec2(0, 1), n, k);
    return mix(crisp, blur * 0.35355, softness);
  }
  vec2 q = p / cell - 0.5;
  ivec2 i = ivec2(floor(q));
  vec2 f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  float a = gauss(i, n, k);
  float b = gauss(i + ivec2(1, 0), n, k);
  float c = gauss(i + ivec2(0, 1), n, k);
  float d = gauss(i + ivec2(1, 1), n, k);
  float soft = mix(mix(a, b, f.x), mix(c, d, f.x), f.y) * 1.4;
  return mix(crisp, soft, softness);
}

// Smooth value noise, 0..1, cell sizes per axis (each a power of two).
float vnoisef(vec2 p, vec2 cell, uint k, uint fr) {
  ivec2 n = ivec2(periodFor(cell.x), periodFor(cell.y));
  vec2 q = p / cell;
  ivec2 i = ivec2(floor(q));
  vec2 f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  float a = hashf(i, n, k, fr);
  float b = hashf(i + ivec2(1, 0), n, k, fr);
  float c = hashf(i + ivec2(0, 1), n, k, fr);
  float d = hashf(i + ivec2(1, 1), n, k, fr);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float vnoise(vec2 p, vec2 cell, uint k) { return vnoisef(p, cell, k, uFrame); }

// Fine, even film grain: the finest octave follows Softness, a softer one a
// size up gives it body, and a gentle clump field (±25 %) keeps it organic
// without blotches.
float film(vec2 p, uint k) {
  float g1 = gnoise(p, uSize, k, uSoft);
  float g2 = gnoise(p, uSize * 2.0, k + 17u, max(uSoft, 0.8));
  float clump = vnoise(p, vec2(uSize * 4.0), k + 31u);
  return (0.85 * g1 + 0.3 * g2) * (0.75 + 0.5 * clump);
}

float fine(vec2 p, uint k) {
  return gnoise(p, uSize, k, uSoft) * 0.9;
}

float coarse(vec2 p, uint k) {
  float g1 = gnoise(p, uSize, k, uSoft);
  float g2 = gnoise(p, uSize * 2.0, k + 17u, max(uSoft, 0.85));
  float g3 = gnoise(p, uSize * 4.0, k + 23u, 1.0);
  float clump = vnoise(p, vec2(uSize * 8.0), k + 31u);
  return (0.75 * g1 + 0.6 * g2 + 0.35 * g3) * (0.35 + 1.3 * clump);
}

// A thin ridge along the long axis of stretched value noise.
float fibre(vec2 q, vec2 cell, uint k) {
  float r = 1.0 - abs(2.0 * vnoise(q, cell, k) - 1.0);
  return pow(r, 10.0);
}

float paper(vec2 p, uint k) {
  vec2 cell = vec2(min(uSize * 32.0, uTile), uSize * 2.0);
  vec2 diag = vec2(p.x + p.y, p.x - p.y + 4.0 * uTile);
  float f = fibre(p, cell, k) + fibre(p.yx, cell, k + 5u)
          + 0.8 * fibre(diag, cell, k + 9u) + 0.8 * fibre(diag.yx, cell, k + 13u);
  float mottle = vnoise(p, vec2(min(uSize * 32.0, uTile)), k + 21u) - 0.5;
  float tooth = gnoise(p, uSize, k + 29u, uSoft);
  return 0.22 * (f - 0.3) + 0.3 * mottle + 0.5 * tooth;
}

// A 45° dot screen whose dots swell and shrink with a slow tone field, a
// few dots dropped and nudged (riso), a little speckle in between.
float halftone(vec2 p, uint k) {
  float pitch = uSize * 4.0;
  vec2 q = vec2(p.x + p.y, p.x - p.y + 4.0 * uTile) / pitch;
  ivec2 n = ivec2(periodFor(pitch));
  ivec2 c = ivec2(floor(q));
  vec2 f = fract(q) - 0.5;
  float tone = 0.42 + 0.45 * (vnoise(p, vec2(min(uSize * 64.0, uTile)), k + 3u) - 0.5);
  vec2 nudge = (vec2(hash(c, n, k + 7u), hash(c, n, k + 8u)) - 0.5) * 0.12;
  float r = 0.62 * sqrt(tone);
  float drop = step(0.07, hash(c, n, k + 11u));
  float aa = 0.04 + uSoft * 0.3;
  float ink = (1.0 - smoothstep(r - aa, r + aa, length(f - nudge))) * drop;
  return -0.5 * ink + 0.2 * gnoise(p, uSize, k + 13u, uSoft) + 0.1;
}

// Old print stock: the film grain over a faint, wide emulsion density that
// re-rolls every frame (a worn reel breathing, kept just under blotchy).
// Its dust and scratches are the Dust / Scratches knobs, as on every type.
float archive(vec2 p, uint k) {
  float g = film(p, k) * 0.9;
  float mottle = vnoise(p, vec2(min(uSize * 128.0, uTile)), k + 70u) - 0.5;
  return g + 0.045 * mottle;
}

// Per-cell white noise, smeared along the line, with rolling bands, a
// per-line flicker and scanlines.
float tvstatic(vec2 p, uint k) {
  ivec2 n = ivec2(periodFor(uSize));
  ivec2 c = ivec2(floor(p / uSize));
  float w = hash(c, n, k) - 0.5;
  float smear = vnoise(p, vec2(uSize * 8.0, uSize), k + 3u) - 0.5;
  float line = hash(ivec2(0, c.y), ivec2(1, n.y), k + 5u) - 0.5;
  float band = vnoise(p, vec2(uTile, min(uSize * 32.0, uTile)), k + 7u) - 0.5;
  float scan = (c.y % 2 == 0) ? 0.04 : -0.04;
  return 0.75 * w + 0.35 * smear + 0.18 * line + 0.3 * band + scan;
}

// Videotape: luma noise smeared along the line, rare white dropouts with a
// fading tail, a tracking band of torn lines that crawls down the tile
// (3 cells a frame) and faint interlace lines.
float vhs(vec2 p, uint k) {
  float row = floor(p.y / uSize);
  float smear = vnoise(p, vec2(uSize * 16.0, uSize), k + 3u) - 0.5;
  float grit = gnoise(p, uSize, k + 5u, uSoft);
  float v = 0.6 * smear + 0.5 * grit;

  float D = min(uSize * 64.0, uTile);
  ivec2 nd = ivec2(periodFor(D), periodFor(uSize));
  ivec2 cd = ivec2(int(floor(p.x / D)), int(row));
  if (hash(cd, nd, k + 80u) < 0.03) {
    float x0 = hash(cd, nd, k + 81u) * D;
    float len = (6.0 + 50.0 * hash(cd, nd, k + 82u)) * uSize;
    float lx = p.x - float(cd.x) * D - x0;
    if (lx > 0.0 && lx < len) v += 0.7 * (1.0 - lx / len);
  }

  float bandH = min(uSize * 32.0, uTile);
  float by = mod(float(uFrame) * 3.0 * uSize, uTile);
  float dy = mod(p.y - by, uTile);
  if (dy < bandH) {
    float env = sin(3.14159 * dy / bandH);
    ivec2 nl = ivec2(1, periodFor(uSize));
    float tear = hash(ivec2(0, int(row)), nl, k + 84u);
    float burst = vnoise(p, vec2(uSize * 4.0, uSize), k + 85u);
    v += env * (0.35 * tear + 1.2 * smoothstep(0.4, 0.8, burst) * tear);
  }
  v += (int(row) % 2 == 0) ? 0.035 : -0.035;
  return v;
}

// An aperture grille: R, G, B phosphor stripes and a gap, each one cell
// wide, under scanlines with a Gaussian beam (4 cells a line), and a little
// noise. Colour = how coloured the stripes are (0: a grey grille).
vec3 crt(vec2 p, uint k) {
  float pitch = uSize * 4.0;
  int slot = int(floor(mod(p.x, pitch) / uSize));
  vec3 mask = slot == 0 ? vec3(1.0, 0.0, 0.0) : slot == 1 ? vec3(0.0, 1.0, 0.0) : slot == 2 ? vec3(0.0, 0.0, 1.0) : vec3(0.0);
  float fy = (mod(p.y, pitch) + 0.5 * (1.0 - uSoft)) / pitch;
  float beam = exp(-pow((fy - 0.5) * 2.4, 2.0));
  vec3 lit = mix(vec3(dot(mask, vec3(1.0))) * (2.0 / 3.0), mask, uColour);
  vec3 v = (lit * beam - 0.42) * 0.7;
  return v + 0.12 * gnoise(p, uSize, k + 90u, uSoft);
}

// A TV raster (added 2026-11-30): soft horizontal scanlines four cells
// apart (a cosine beam; Softness lowers their depth, as a glowing phosphor
// fills the gaps), faint snow smeared along the line and a per-line shimmer.
// Every term repeats on the tile's period.
float scan(vec2 p, uint k) {
  float pitch = uSize * 4.0;
  float fy = mod(p.y, pitch) / pitch;
  float lines = 0.36 * (1.0 - 0.55 * uSoft) * cos(6.28318 * (fy - 0.5));
  float snow = vnoise(p, vec2(uSize * 8.0, uSize), k + 3u) - 0.5;
  float grit = gnoise(p, uSize, k + 5u, uSoft);
  ivec2 nl = ivec2(1, periodFor(pitch));
  float shimmer = hash(ivec2(0, int(floor(p.y / pitch))), nl, k + 7u) - 0.5;
  return lines + 0.4 * snow + 0.3 * grit + 0.1 * shimmer;
}

// Specks of dirt (one candidate per 64-cell square, ragged, stretched,
// mostly light — dust on the negative — sometimes dark — dirt on the
// print), re-rolled every frame, and the odd hair: an isoline of smooth
// noise inside a soft disc, which curls like one and stays a near-constant
// 1–2 px wide. A hair sits in the gate ~40 frames, twitching a pixel a
// frame. The knob is squared: its low half is a rare,
// tasteful accent, not a dirty overlay.
float specks(vec2 p, uint k) {
  float d2 = uDust * uDust;
  float C = min(64.0 * uSize, uTile);
  ivec2 n = ivec2(periodFor(C));
  ivec2 c = ivec2(floor(p / C));
  vec2 local = p - vec2(c) * C;
  float v = 0.0;
  if (hash(c, n, k + 40u) < d2 * 0.6) {
    float hs = hash(c, n, k + 41u);
    float rr = (0.3 + 0.75 * hs + 2.6 * pow(hs, 14.0)) * max(1.0, uSize * 0.75);
    vec2 centre = vec2(rr + 3.0) + vec2(hash(c, n, k + 42u), hash(c, n, k + 43u)) * max(C - 2.0 * rr - 6.0, 0.0);
    float ang = hash(c, n, k + 46u) * 3.1416;
    vec2 q = mat2(cos(ang), sin(ang), -sin(ang), cos(ang)) * (local - centre);
    q.x /= 1.0 + 1.2 * hash(c, n, k + 47u);
    float ragged = (vnoise(p, vec2(2.0), k + 44u) - 0.5) * (0.4 + 0.6 * rr);
    float a = 1.0 - smoothstep(-0.6, 0.6, length(q) - rr - ragged);
    float pol = hash(c, n, k + 45u) < 0.7 ? 1.0 : -1.0;
    v += pol * a * (0.26 + 0.2 * hs);
  }
  float H = min(128.0 * uSize, uTile);
  ivec2 nh = ivec2(periodFor(H));
  ivec2 ch = ivec2(floor(p / H));
  uint eh = uFrame / 40u;
  if (hashf(ch, nh, k + 50u, eh) < d2 * 0.12) {
    vec2 o = vec2(ch) * H + vec2(H * 0.5) + (vec2(hashf(ch, nh, k + 51u, eh), hashf(ch, nh, k + 52u, eh)) - 0.5) * H * 0.3;
    float R = H * (0.2 + 0.16 * hashf(ch, nh, k + 53u, eh));
    float mask = 1.0 - smoothstep(0.5 * R, R, length(p - o));
    if (mask > 0.0) {
      vec2 twitch = (vec2(hash(ch, nh, k + 55u), hash(ch, nh, k + 56u)) - 0.5) * 1.6;
      vec2 cellH = vec2(H * 0.25);
      vec2 q = p + twitch + uTile;
      float f0 = vnoisef(q, cellH, k + 54u, eh);
      float fx = vnoisef(q + vec2(1.0, 0.0), cellH, k + 54u, eh);
      float fy = vnoisef(q + vec2(0.0, 1.0), cellH, k + 54u, eh);
      float dist = abs(f0 - 0.5) / max(length(vec2(fx - f0, fy - f0)), 1e-4);
      v -= (1.0 - smoothstep(0.3, 1.1 * max(1.0, uSize * 0.6), dist)) * mask * 0.34;
    }
  }
  return v;
}

// Vertical scratches: per 64-cell column, maybe one, for ~18 frames (each
// column on its own clock); it wanders a couple of px down its length,
// jitters sub-pixel every frame and breaks up. Mostly light (base side),
// some dark (emulsion side). Hairline-thin, and the knob is squared like
// Dust's: one now and then, not a rain of lines.
float scratches(vec2 p, uint k) {
  float W = min(64.0 * uSize, uTile);
  ivec2 n = ivec2(periodFor(W), 1);
  int cx = int(floor(p.x / W));
  float v = 0.0;
  float s2 = uScratch * uScratch;
  for (int j = -1; j <= 1; j++) {
    ivec2 c = ivec2(cx + j, 0);
    uint e = (uFrame + uint(hashf(c, n, k + 60u, 0u) * 18.0)) / 18u;
    if (hashf(c, n, k + 61u, e) >= s2 * 0.4) continue;
    float x0 = (float(c.x) + 0.1 + 0.8 * hashf(c, n, k + 62u, e)) * W;
    float wander = (vnoisef(vec2(x0, p.y), vec2(uTile, min(256.0 * uSize, uTile)), k + 63u, e) - 0.5) * 5.0 * uSize;
    float jitter = (hash(c, n, k + 64u) - 0.5) * 1.2;
    float dx = p.x - x0 - wander - jitter;
    float w = (0.3 + 0.45 * hashf(c, n, k + 65u, e)) * max(1.0, uSize * 0.5);
    float line = exp(-dx * dx / (w * w));
    float run = smoothstep(0.25, 0.5, vnoise(vec2(x0, p.y), vec2(uTile, min(64.0 * uSize, uTile)), k + 66u));
    float pol = hashf(c, n, k + 67u, e) < 0.75 ? 1.0 : -1.0;
    v += pol * line * run * (0.16 + 0.2 * hashf(c, n, k + 68u, e)) * (0.7 + 0.3 * hash(c, n, k + 69u));
  }
  return v;
}

// The type is compiled in (GRAIN_TYPE), so the program holds one type's
// code: the other types' functions are never called and never compiled.
float field(vec2 p, uint k) {
#if GRAIN_TYPE == 1
  return fine(p, k);
#elif GRAIN_TYPE == 2
  return coarse(p, k);
#elif GRAIN_TYPE == 3
  return paper(p, k);
#elif GRAIN_TYPE == 5
  return halftone(p, k);
#elif GRAIN_TYPE == 6
  return archive(p, k);
#elif GRAIN_TYPE == 7
  return tvstatic(p, k);
#elif GRAIN_TYPE == 8
  return vhs(p, k);
#elif GRAIN_TYPE == 10
  return scan(p, k);
#else
  return film(p, k); // film, chroma (and crt, which never calls it)
#endif
}

void main() {
  // Texel centre, offset by one tile so every coordinate is positive.
  vec2 p = floor(gl_FragCoord.xy) + 0.5 + uTile;

  vec3 d;
#if GRAIN_TYPE == 9
  d = crt(p, 0u);
#else
  float m = field(p, 0u);
  d = vec3(m);
  if (uColour > 0.0) {
    vec3 c = vec3(field(p, 101u), field(p, 211u), field(p, 307u));
#if GRAIN_TYPE == 4
    vec2 blot = vec2(min(uSize * 16.0, uTile));
    c += (vec3(vnoise(p, blot, 401u), vnoise(p, blot, 503u), vnoise(p, blot, 601u)) - 0.5) * 0.3;
#endif
    d = mix(d, c, uColour);
  }
#endif

  // Tone: spread, the film defects (at their own strength), then the
  // light / dark asymmetry.
  d *= uContrast;
  if (uDust > 0.0) d += specks(p, 0u);
  if (uScratch > 0.0) d += scratches(p, 0u);
  d = mix(d * (1.0 - uBalance), d * (1.0 + uBalance), step(0.0, d));
  d = clamp(d, -0.5, 0.5);

  // Encode for the blend mode the tile ships with.
  vec3 hue = uTint / max(max(uTint.r, uTint.g), max(uTint.b, 1e-3));
  vec3 tintCast = mix(vec3(1.0), hue, uTintAmount);
  vec3 col;
  float a = uAmount;
  if (uBlend <= 1) {
    col = 0.5 + d * tintCast;
  } else if (uBlend == 2) {
    vec3 ink = mix(vec3(0.0), uTint, uTintAmount);
    col = 1.0 - clamp(-2.0 * d, 0.0, 1.0) * (1.0 - ink);
  } else if (uBlend == 3) {
    col = clamp(2.0 * d, 0.0, 1.0) * tintCast;
  } else {
    float lum = (d.r + d.g + d.b) / 3.0;
    vec3 base = lum >= 0.0 ? vec3(1.0) : vec3(0.0);
    col = mix(base, uTint, uTintAmount) + (d - lum);
    a = uAmount * clamp(abs(lum) * 2.0, 0.0, 1.0);
  }
  outColor = vec4(clamp(col, 0.0, 1.0), a);
}
`,fe=i=>he.replace(`#version 300 es
`,`#version 300 es
#define GRAIN_TYPE ${i}
`),ue=2,de=.6,pe={film:0,fine:1,coarse:2,paper:3,chroma:4,halftone:5,dust:6,static:7,vhs:8,crt:9,scan:10},ve={overlay:0,"soft-light":1,multiply:2,screen:3,normal:4},G={overlay:"overlay","soft-light":"soft-light",multiply:"multiply",screen:"screen",normal:"source-over"},me=i=>{const e=parseInt(i.slice(1,7),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]},ge=()=>typeof WebGL2RenderingContext<"u",M=.25,ye=6,we=.018,Se=["type","blend","size","seed","tile"];class ke{constructor(e,t,s,a,r,n={}){this.parallel=null,this.vertex=null,this.programs=new Map,this.vao=null,this.settleReady=null,this.frame=0,this.frameClock=0,this.pattern=null,this.tileDirty=!0,this.layerDirty=!0,this.snapshot=null,this.fadeStart=0,this.fading=!1,this.fxFrom=null,this.fxDirty=!0,this.vignette=null,this.vignetteKey="",this.washKey="",this.raf=0,this.last=0,this.visible=!0,this.pageVisible=!0,this.lost=!1,this.busy=0,this.disposed=!1,this.cssW=1,this.cssH=1,this.dpr=1,this.tick=c=>{if(this.raf=0,this.disposed||this.lost||!this.visible||!this.pageVisible)return;const u=this.last?Math.min(.1,(c-this.last)/1e3):0;this.last=c;const l=this.programFor(this.params.type);if(l.state!=="ready"&&this.advance(l),l.state==="failed"){this.settleReady?.(new Error(l.error));return}const h=l.state!=="ready";if(h)this.fading&&(this.fadeStart=c);else if(this.busy===0){if(this.boiling&&(this.frameClock+=u,this.frameClock>=1/this.params.fps&&(this.frameClock%=1/this.params.fps,this.frame=(this.frame+1)%65536,this.tileDirty=!0,this.fxDirty=!0)),this.tileDirty){this.renderTile(this.params,this.frame);const d=this.canvas.getContext("2d");this.pattern=d?.createPattern(this.glCanvas,"repeat")??null,this.pattern?.setTransform(new DOMMatrix().scale(this.dpr)),this.tileDirty=!1,this.layerDirty=!0,this.settleReady?.()}let o=1;if(this.fading){const d=Math.min(1,(c-this.fadeStart)/1e3/de);o=d*d*(3-2*d);const p=this.prevCanvas.getContext("2d");p&&this.snapshot&&(p.clearRect(0,0,this.prevCanvas.width,this.prevCanvas.height),p.globalAlpha=1-o,p.drawImage(this.snapshot,0,0),p.globalAlpha=1),d>=1&&this.endFade(),this.layerDirty=!0,this.fxDirty=!0}if(this.fxDirty){const d=R(this.params);this.fxShown=this.fading&&this.fxFrom?re(this.fxFrom,d,o):d;const p=T(this.fxShown,this.params.seed,this.frame,this.boiling?this.params.fps:0);(p.wx!==this.state.wx||p.wy!==this.state.wy||this.params.type==="vhs"||p.tears.length>0||this.state.tears.length>0)&&(this.layerDirty=!0),this.state=p,this.drawFrame(),this.fxDirty=!1}this.layerDirty&&this.drawLayer(o)}h||this.boiling||this.fading||this.busy>0?this.schedule():this.last=0},this.onVisibility=()=>{this.pageVisible=document.visibilityState!=="hidden",this.last=0,this.schedule()},this.onLost=c=>{c.preventDefault(),this.lost=!0,cancelAnimationFrame(this.raf),this.raf=0},this.onRestored=()=>{this.lost=!1,this.init(),this.schedule()},this.mount=e,this.canvas=t,this.prevCanvas=s,this.frameCanvas=r.frame,this.washCanvas=r.wash,this.frameCanvas.style.mixBlendMode=N,this.washCanvas.style.mixBlendMode="color",this.washCanvas.width=1,this.washCanvas.height=1,this.params=a,this.fxShown=R(a),this.state=T(this.fxShown,a.seed,0,a.fps),this.glCanvas=document.createElement("canvas");const f=this.glCanvas.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!f)throw new Error("WebGL2 is not available.");this.gl=f,this.reducedMotion=n.reducedMotion??window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,this.ready=new Promise((c,u)=>{this.settleReady=l=>{this.settleReady=null,l?u(l):c()}}),this.ready.catch(()=>{}),this.init(),this.glCanvas.addEventListener("webglcontextlost",this.onLost),this.glCanvas.addEventListener("webglcontextrestored",this.onRestored),document.addEventListener("visibilitychange",this.onVisibility),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.intersectionObserver=new IntersectionObserver(([c])=>{this.visible=c?.isIntersecting??!0,this.schedule()}),this.intersectionObserver.observe(e),this.applyBlend(),this.resize()}setParams(e){const t=this.params;e!==t&&(Se.some(s=>t[s]!==e[s])&&this.capture(),e.fps===0&&(this.frame=0),this.params=e,this.tileDirty=!0,this.fxDirty=!0,this.schedule())}fadeLook(){this.capture(),this.schedule()}async exportTile(){return this.withTile(this.params,this.frame,()=>this.encodeGl())}async applyToImage(e,t,s){const a=this.params,r=C(t,s),n=r.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("Couldn't create a drawing surface.");n.drawImage(e,0,0,t,s);const c=n.getImageData(0,0,t,s).data;let u=!1;for(let o=3;o<c.length;o+=4)if(c[o]!==255){u=!0;break}if(u){const o=new ImageData(new Uint8ClampedArray(c),t,s);for(let d=3;d<o.data.length;d+=4)o.data[d]=255;n.putImageData(o,0,0)}const l=R(a),h=T(l,a.seed,this.frame,this.boiling?a.fps:0);if(O(n,t,s,l,h,1),await this.withTile(a,this.frame,()=>{const o=n.createPattern(this.glCanvas,"repeat");o&&(o.setTransform(new DOMMatrix().translate(h.wx,h.wy)),n.imageSmoothingEnabled=!1,n.globalCompositeOperation=G[a.blend],n.fillStyle=o,n.fillRect(0,0,t,s),h.tears.length&&A(n,o,t,s,h,1,new DOMMatrix().translate(h.wx,h.wy)),n.globalCompositeOperation="source-over")}),u){const o=n.getImageData(0,0,t,s);for(let d=3;d<c.length;d+=4)o.data[d]=c[d];n.putImageData(o,0,0)}return new Promise((o,d)=>r.toBlob(p=>p?o(p):d(new Error("Couldn't encode the PNG.")),"image/png"))}async thumbnail(e,t,s){const a=C(t,t),r=a.getContext("2d");if(!r)throw new Error("Couldn't create a drawing surface.");s(r,t);const n=R(e),f=T(n,e.seed,0,0);return O(r,t,t,n,f,1),await this.withTile({...e,tile:256},0,()=>{const c=r.createPattern(this.glCanvas,"repeat");c&&(r.imageSmoothingEnabled=!1,r.globalCompositeOperation=G[e.blend],r.fillStyle=c,r.fillRect(0,0,t,t),f.tears.length&&A(r,c,t,t,f,1,new DOMMatrix),r.globalCompositeOperation="source-over")}),new Promise((c,u)=>a.toBlob(l=>l?c(l):u(new Error("Couldn't encode the PNG.")),"image/png"))}dispose(){if(this.disposed=!0,cancelAnimationFrame(this.raf),this.raf=0,this.resizeObserver.disconnect(),this.intersectionObserver.disconnect(),document.removeEventListener("visibilitychange",this.onVisibility),this.glCanvas.removeEventListener("webglcontextlost",this.onLost),this.glCanvas.removeEventListener("webglcontextrestored",this.onRestored),!this.lost){const e=this.gl;this.dropPrograms(),this.vertex&&e.deleteShader(this.vertex),this.vao&&e.deleteVertexArray(this.vao),e.getExtension("WEBGL_lose_context")?.loseContext()}this.programs.clear(),this.vertex=null,this.vao=null,this.settleReady?.(new Error("The preview went away."))}init(){const e=this.gl;this.parallel=e.getExtension("KHR_parallel_shader_compile");const t=e.createShader(e.VERTEX_SHADER);if(!t)throw new Error("Couldn't create a shader.");e.shaderSource(t,ce),e.compileShader(t),this.vertex=t,this.programs.clear(),this.vao=e.createVertexArray(),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),this.tileDirty=!0,this.programFor(this.params.type)}programFor(e){const t=this.programs.get(e);if(t)return t;const s=this.gl,a=s.createProgram(),r=s.createShader(s.FRAGMENT_SHADER);if(!a||!r||!this.vertex)throw new Error("Couldn't create a program.");s.shaderSource(r,fe(pe[e])),s.compileShader(r),s.attachShader(a,this.vertex),s.attachShader(a,r),s.linkProgram(a);let n=null;this.parallel||(n=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0),s.flush());const f={program:a,fs:r,u:{},state:"linking",fence:n,error:""};return this.programs.set(e,f),f}advance(e){const t=this.gl;if(e.state==="linking"){if(this.parallel&&!t.getProgramParameter(e.program,this.parallel.COMPLETION_STATUS_KHR))return;if(e.fence){if(t.getSyncParameter(e.fence,t.SYNC_STATUS)!==t.SIGNALED)return;t.deleteSync(e.fence),e.fence=null}if(!t.getProgramParameter(e.program,t.LINK_STATUS)){e.state="failed",e.error=`Grain shader: ${t.getShaderInfoLog(e.fs)||t.getProgramInfoLog(e.program)||"link failed"}`;return}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,1,1),t.useProgram(e.program),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,3),e.fence=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),e.state="warming";return}if(e.state==="warming"){if(e.fence&&t.getSyncParameter(e.fence,t.SYNC_STATUS)!==t.SIGNALED)return;e.fence&&t.deleteSync(e.fence),e.fence=null;const s=t.getProgramParameter(e.program,t.ACTIVE_UNIFORMS);for(let a=0;a<s;a++){const r=t.getActiveUniform(e.program,a);if(!r)continue;const n=t.getUniformLocation(e.program,r.name);n&&(e.u[r.name]=n)}e.state="ready"}}async programReady(e){for(;;){if(this.lost||this.disposed)throw new Error("The preview went away.");const t=this.programFor(e);if(this.advance(t),t.state==="ready")return t;if(t.state==="failed")throw new Error(t.error);await new Promise(s=>window.setTimeout(s,16))}}dropPrograms(){const e=this.gl;for(const t of this.programs.values())t.fence&&e.deleteSync(t.fence),e.deleteShader(t.fs),e.deleteProgram(t.program);this.programs.clear()}renderTile(e,t){const s=this.gl,a=this.programs.get(e.type);if(this.lost||!a||a.state!=="ready")throw new Error("The preview went away.");const r=e.tile;(this.glCanvas.width!==r||this.glCanvas.height!==r)&&(this.glCanvas.width=r,this.glCanvas.height=r);const n=a.u;s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,r,r),s.useProgram(a.program),s.bindVertexArray(this.vao),s.uniform1f(n.uTile,r),s.uniform1f(n.uSize,e.size),s.uniform1f(n.uSoft,e.softness),s.uniform1f(n.uContrast,e.contrast),s.uniform1f(n.uBalance,e.balance),s.uniform1f(n.uColour,e.colour),s.uniform3fv(n.uTint,me(e.tint)),s.uniform1f(n.uTintAmount,e.tintAmount),s.uniform1f(n.uAmount,e.amount),s.uniform1i(n.uBlend,ve[e.blend]),s.uniform1ui(n.uSeed,Math.max(0,Math.round(e.seed))>>>0),s.uniform1ui(n.uFrame,t>>>0),s.uniform1f(n.uDust,e.dust),s.uniform1f(n.uScratch,e.scratches),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLES,0,3)}async withTile(e,t,s){await this.programReady(e.type),this.busy++;try{return this.renderTile(e,t),await s()}finally{this.busy--,this.tileDirty=!0,this.schedule()}}encodeGl(){return new Promise((e,t)=>this.glCanvas.toBlob(s=>s?e(s):t(new Error("Couldn't encode the PNG.")),"image/png"))}applyBlend(){this.canvas.style.mixBlendMode!==this.params.blend&&(this.canvas.style.mixBlendMode=this.params.blend)}resize(){const e=this.mount.getBoundingClientRect();this.cssW=Math.max(1,e.width),this.cssH=Math.max(1,e.height),this.dpr=Math.min(window.devicePixelRatio||1,ue);const t=Math.max(1,Math.round(this.cssW*this.dpr)),s=Math.max(1,Math.round(this.cssH*this.dpr));for(const n of[this.canvas,this.prevCanvas])(n.width!==t||n.height!==s)&&(n.width=t,n.height=s);const a=Math.max(1,Math.ceil(this.cssW*M)),r=Math.max(1,Math.ceil(this.cssH*M));(this.frameCanvas.width!==a||this.frameCanvas.height!==r)&&(this.frameCanvas.width=a,this.frameCanvas.height=r),this.endFade(),this.layerDirty=!0,this.fxDirty=!0,this.schedule()}capture(){if(this.lost)return;const e=this.canvas.width,t=this.canvas.height,s=this.snapshot&&this.snapshot.width===e&&this.snapshot.height===t?this.snapshot:C(e,t),a=s.getContext("2d");a&&(a.clearRect(0,0,e,t),a.drawImage(this.canvas,0,0),this.snapshot=s,this.prevCanvas.style.mixBlendMode=this.canvas.style.mixBlendMode,this.fxFrom=this.fxShown,this.fadeStart=performance.now(),this.fading=!0)}endFade(){this.fading&&(this.fading=!1,this.fxFrom=null,this.fxDirty=!0,this.prevCanvas.getContext("2d")?.clearRect(0,0,this.prevCanvas.width,this.prevCanvas.height))}get boiling(){return!this.reducedMotion&&this.params.fps>0}schedule(){this.disposed||this.lost||this.raf||!this.visible||!this.pageVisible||(this.raf=requestAnimationFrame(this.tick))}drawLayer(e){const t=this.canvas.getContext("2d");if(!t||!this.pattern)return;const{wx:s,wy:a}=this.state,r=this.canvas.width,n=this.canvas.height;if(this.applyBlend(),t.clearRect(0,0,r,n),t.imageSmoothingEnabled=!1,t.globalAlpha=e,this.pattern.setTransform(new DOMMatrix().scale(this.dpr).translate(s,a)),t.fillStyle=this.pattern,t.fillRect(0,0,r,n),this.params.type==="vhs"){const f=Math.round(Math.max(ye,this.cssH*we)*this.dpr);for(let c=0;c<2;c++){const u=(this.frame*37+c*101)%61-30;this.pattern.setTransform(new DOMMatrix().scale(this.dpr).translate(s+u,a+c*7)),t.fillRect(0,n-f,r,f)}this.pattern.setTransform(new DOMMatrix().scale(this.dpr).translate(s,a))}this.state.tears.length&&A(t,this.pattern,r,n,this.state,this.dpr,new DOMMatrix().scale(this.dpr).translate(s,a)),t.globalAlpha=1,this.layerDirty=!1}drawFrame(){const e=this.fxShown,t=`${e.wash.join()}|${e.washAmount}`,s=t!==this.washKey?this.washCanvas.getContext("2d"):null;s&&(this.washKey=t,s.clearRect(0,0,1,1),e.washAmount>0&&(s.globalAlpha=e.washAmount,s.fillStyle=U(e),s.fillRect(0,0,1,1),s.globalAlpha=1));const a=this.frameCanvas.getContext("2d");if(!a)return;const r=this.frameCanvas.width,n=this.frameCanvas.height;if(!B(e)){a.clearRect(0,0,r,n);return}let f;if(e.vignette>0){const c=`${r}x${n}|${e.vignette}`;if(!this.vignette||c!==this.vignetteKey){const u=this.vignette&&this.vignette.width===r&&this.vignette.height===n?this.vignette:C(r,n),l=u.getContext("2d");l&&(l.clearRect(0,0,r,n),Y(l,r,n,e.vignette)),this.vignette=u,this.vignetteKey=c}f=this.vignette}q(a,r,n,e,this.state,M,f)}}const O=(i,e,t,s,a,r)=>{if(B(s)){const n=C(e,t),f=n.getContext("2d");f&&(q(f,e,t,s,a,r),i.globalCompositeOperation=N,i.drawImage(n,0,0))}s.washAmount>0&&(i.globalCompositeOperation="color",i.globalAlpha=s.washAmount,i.fillStyle=U(s),i.fillRect(0,0,e,t),i.globalAlpha=1),i.globalCompositeOperation="source-over"},C=(i,e)=>{const t=document.createElement("canvas");return t.width=i,t.height=e,t},be={type:"vhs",amount:.55,size:1,softness:.3,contrast:1.1,balance:0,colour:.4,tint:"#ffffff",tintAmount:0,blend:"overlay",fps:24,seed:84,tile:1024,dust:0,scratches:0,flicker:.12,vignette:.25,leak:0,roll:0,weave:0,wash:"#9fb6d6",washAmount:.1,fade:0,fadeColour:"#ffffff",burn:0,tube:0,sync:0,tear:0},E={position:"absolute",inset:0,display:"block",width:"100%",height:"100%"};function Re({settings:i}){const e=y.useRef(null),t=y.useRef(null),s=y.useRef(null),a=y.useRef(null),r=y.useRef(null),n=y.useRef(null),[f,c]=y.useState(!1),u=JSON.stringify({...be,...i}),l=y.useRef(u);y.useEffect(()=>{l.current=u});const h=y.useRef(u);return y.useEffect(()=>{const o=e.current,[d,p,g,w]=[t.current,s.current,a.current,r.current];if(!o||!d||!p||!g||!w)return;let S;try{if(!ge())throw new Error("no WebGL2");S=new ke(o,w,g,JSON.parse(l.current),{frame:d,wash:p})}catch{c(!0);return}n.current=S,h.current=l.current;let P=!0;return S.ready.catch(()=>{P&&c(!0)}),()=>{P=!1,S.dispose(),n.current=null}},[]),y.useEffect(()=>{const o=n.current;!o||h.current===u||(h.current=u,o.fadeLook(),o.setParams(JSON.parse(u)))},[u]),k.jsxs("div",{ref:e,"aria-hidden":"true","data-grain-unsupported":f||void 0,style:{position:"absolute",inset:0,pointerEvents:"none"},children:[k.jsx("canvas",{ref:t,style:E}),k.jsx("canvas",{ref:s,style:E}),k.jsx("canvas",{ref:a,style:E}),k.jsx("canvas",{ref:r,style:E})]})}export{Re as default};
