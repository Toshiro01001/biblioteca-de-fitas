import{J as e,O as t,Y as n}from"./index-Cpqgh457.js";var $=n(e(),1),i=`hard-light`,a=.11,o=[[.45,0],[.75,.28],[1,.78]],s=[[0,[255,214,140],1],[.3,[255,128,48],.8],[.65,[232,52,24],.38],[1,[200,30,20],0]],c=.24,l=.3,u=.16,d=.4,f=1.48/u,p=.1,m=[[0,.6],[.45,.2],[1,0]],h=.15,g={x:.3,y:.16,rx:.42,ry:.28,alpha:.12},_=.3,ee=.7,te=.62,ne=[[0,[255,246,220],1],[.22,[255,196,110],.9],[.55,[240,96,36],.45],[1,[160,24,16],0]],v=.12,y=[[0,0,0],[.45,0,.55],[.78,0,.9],[.84,255,.45],[1,255,0]],b=e=>{let t=parseInt(e.slice(1,7),16);return[t>>16&255,t>>8&255,t&255]},x=e=>({flicker:e.flicker,vignette:e.vignette,leak:e.leak,roll:e.roll,weave:e.weave,wash:b(e.wash),washAmount:e.washAmount,fade:e.fade,fadeColour:b(e.fadeColour),burn:e.burn,tube:e.tube,sync:e.sync,tear:e.tear}),S=(e,t,n)=>{let r=(e,t)=>e+(t-e)*n;return{flicker:r(e.flicker,t.flicker),vignette:r(e.vignette,t.vignette),leak:r(e.leak,t.leak),roll:r(e.roll,t.roll),weave:r(e.weave,t.weave),wash:[r(e.wash[0],t.wash[0]),r(e.wash[1],t.wash[1]),r(e.wash[2],t.wash[2])],washAmount:r(e.washAmount,t.washAmount),fade:r(e.fade,t.fade),fadeColour:[r(e.fadeColour[0],t.fadeColour[0]),r(e.fadeColour[1],t.fadeColour[1]),r(e.fadeColour[2],t.fadeColour[2])],burn:r(e.burn,t.burn),tube:r(e.tube,t.tube),sync:r(e.sync,t.sync),tear:r(e.tear,t.tear)}},C=e=>e.flicker>0||e.vignette>0||e.leak>0||e.roll>0||e.fade>0||e.burn>0||e.tube>0||e.sync>0,w=(e,t,n)=>{let r=(Math.imul(e+1,0x9e3779b1)^Math.imul(t+1,0x85ebca77)^Math.imul(n+1,0xc2b2ae3d))>>>0;return r^=r>>>16,r=Math.imul(r,0x7feb352d),r^=r>>>15,r=Math.imul(r,0x846ca68b),((r^=r>>>16)>>>0)/4294967296},T=(e,t,n)=>{let r=Math.floor(t),i=t-r,a=i*i*(3-2*i);return w(e,r,n)*(1-a)+w(e,r+1,n)*a},E=(e,t,n,r)=>{let i=r>0?n/r:0,a=w(t,n,3)<.07?(w(t,n,4)-.5)*1.4:0,o=e.flicker*Math.max(-1,Math.min(1,(w(t,n,1)-.5)*1.1+a)),s=i=>r<=0?0:Math.round(e.weave*2*((T(t,n/6,i)-.5)*1.4+(w(t,n,i+1)-.5)*.6)),l=w(t,0,7)<.5?.02:.98,d=w(t,0,8)*6.283,p=.7+.2*Math.sin(i*1.3+d)+.1*(w(t,n,9)-.5)*2;return{flick:o,wx:s(11),wy:Math.round(s(21)*.6),leakX:l+(l<.5?1:-1)*.08*Math.sin(i*.41+d),leakY:.32+.22*Math.sin(i*.29+d*1.7),leakR:.55+.1*Math.sin(i*.53+d),leakA:e.leak*Math.max(0,p+o*.8),rollY:(i*u+w(t,0,12))%1*1.48-c,burnX:(i/f+te)%1*1.6-_,burnY:.45+.12*Math.sin(i*.37+d*1.3),burnA:e.burn*Math.max(0,.8+.15*Math.sin(i*1.7+d)+.12*(w(t,n,14)-.5)*2+o*.6),syncY:(i*4/f+w(t,0,13))%1*1.24-v,tears:e.tear>0?D(e.tear,t,n):[]}},D=(e,t,n)=>{let r=[],i=e>.5?2:1;for(let a=0;a<i;a++){let i=30+a*100,o=.12+.76*T(t,n/36+a*7.3,i)+(w(t,n,i+1)-.5)*.012,s=(.035+.07*e)*(a===0?1:.6),c=(a===0?3:1)+Math.round((a===0?9:3)*e);for(let a=0;a<c;a++){let c=e=>w(t,n,i+10+a*8+e);r.push({y:o+(c(0)-.5)*s,h:1+Math.floor(c(1)*5*(.5+e)),shift:Math.round((c(2)-.5)*2*(8+60*e)),x0:c(3)*.75-.1,len:.15+.85*c(4),streak:(c(5)<.8?1:-1)*Math.min(1,e*(.4+.6*c(6)))})}}return r},O=(e,t,n,r)=>`rgba(${Math.round(e)},${Math.round(t)},${Math.round(n)},${Math.max(0,Math.min(1,r)).toFixed(4)})`,k=(e,t,n,r,i=0,a=0)=>{e.save(),e.translate(t/2+i,n/2+a),e.scale(t/2,n/2);let s=e.createRadialGradient(0,0,0,0,0,Math.SQRT2);for(let[e,t]of o)s.addColorStop(e,O(0,0,0,t*r));e.fillStyle=s,e.fillRect(-1.2,-1.2,2.4,2.4),e.restore()},A=(e,t,n,r,i,o,u)=>{let f=Math.round((.5+a*i.flick)*255);e.globalCompositeOperation=`source-over`,e.globalAlpha=1,e.fillStyle=`rgb(${f},${f},${f})`,e.fillRect(0,0,t,n);let p=i.wx*o,m=i.wy*o;if(r.fade>0){let[i,a,o]=r.fadeColour;e.fillStyle=O(127.5+i/2,127.5+a/2,127.5+o/2,d*r.fade),e.fillRect(0,0,t,n)}if(r.vignette>0&&(u?e.drawImage(u,p-1,m-1,t+2,n+2):k(e,t,n,r.vignette,p,m)),r.tube>0&&j(e,t,n,r.tube,o),r.leak>0&&i.leakA>0){e.save(),e.translate(i.leakX*t+p,i.leakY*n+m),e.scale(i.leakR*t,i.leakR*n);let r=e.createRadialGradient(0,0,0,0,0,1);for(let[e,[t,n,a],o]of s)r.addColorStop(e,O(t,n,a,o*i.leakA));e.fillStyle=r,e.fillRect(-1,-1,2,2),e.restore()}if(r.roll>0){let a=c*n,o=i.rollY*n+m,s=e.createLinearGradient(0,o-a/2,0,o+a/2);s.addColorStop(0,O(255,255,255,0)),s.addColorStop(.5,O(255,255,255,l*r.roll)),s.addColorStop(1,O(255,255,255,0)),e.fillStyle=s,e.fillRect(0,o-a/2,t,a)}if(r.burn>0&&i.burnA>0){e.save(),e.translate(i.burnX*t+p,i.burnY*n+m),e.scale(_*t,ee*n);let r=e.createRadialGradient(0,0,0,0,0,1);for(let[e,[t,n,a],o]of ne)r.addColorStop(e,O(t,n,a,o*i.burnA));e.fillStyle=r,e.fillRect(-1,-1,2,2),e.restore()}if(r.sync>0){let a=v*n,o=i.syncY*n+m,s=e.createLinearGradient(0,o-a/2,0,o+a/2);for(let[e,t,n]of y)s.addColorStop(e,O(t,t,t,n*r.sync));e.fillStyle=s,e.fillRect(0,o-a/2,t,a)}},j=(e,t,n,r,i)=>{let a=p*t,o=p*n,s=(t,n,i,a)=>{let o=e.createLinearGradient(t,n,i,a);for(let[e,t]of m)o.addColorStop(e,O(0,0,0,t*r));return o};e.fillStyle=s(0,0,a,0),e.fillRect(0,0,a,n),e.fillStyle=s(t,0,t-a,0),e.fillRect(t-a,0,a,n),e.fillStyle=s(0,0,0,o),e.fillRect(0,0,t,o),e.fillStyle=s(0,n,0,n-o),e.fillRect(0,n-o,t,o);let c=Math.min(64*r*i,h*Math.min(t,n));if(c>0){e.fillStyle=`rgb(0,0,0)`,e.beginPath();for(let[r,i,a,o]of[[0,0,1,1],[t,0,-1,1],[0,n,1,-1],[t,n,-1,-1]]){let t=r+a*c,n=i+o*c,s=Math.atan2(-o,0),l=Math.atan2(0,-a);e.moveTo(r,i),e.lineTo(t,i),e.arc(t,n,c,s,l,a*o>0),e.closePath()}e.fill()}e.save(),e.translate(g.x*t,g.y*n),e.scale(g.rx*t,g.ry*n);let l=e.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,O(255,255,255,g.alpha*r)),l.addColorStop(1,O(255,255,255,0)),e.fillStyle=l,e.fillRect(-1,-1,2,2),e.restore()},M=(e,t,n,r,i,a,o)=>{for(let s of i.tears){let i=Math.round(s.y*r),c=Math.max(1,Math.round(s.h*a));t.setTransform(o.translate(s.shift,0)),e.fillStyle=t,e.fillRect(0,i,n,c);let l=s.x0*n,u=l+s.len*n,d=s.streak>0?255:0,f=Math.abs(s.streak),p=e.createLinearGradient(l,0,u,0);p.addColorStop(0,O(d,d,d,0)),p.addColorStop(.15,O(d,d,d,f)),p.addColorStop(.7,O(d,d,d,f*.6)),p.addColorStop(1,O(d,d,d,0)),e.fillStyle=p,e.fillRect(l,i,u-l,c)}t.setTransform(o)},N=e=>O(e.wash[0],e.wash[1],e.wash[2],1),P=`#version 300 es
// One full-screen triangle; no buffers (gl_VertexID).
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,F=`#version 300 es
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
`;function I(e){"@babel/helpers - typeof";return I=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},I(e)}function L(e,t,n){return(t=function(e){var t=function(e,t){if(I(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t);if(I(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return I(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var R=2,z=.6,B={film:0,fine:1,coarse:2,paper:3,chroma:4,halftone:5,dust:6,static:7,vhs:8,crt:9,scan:10},V={overlay:0,"soft-light":1,multiply:2,screen:3,normal:4},H={overlay:`overlay`,"soft-light":`soft-light`,multiply:`multiply`,screen:`screen`,normal:`source-over`},U=e=>{let t=parseInt(e.slice(1,7),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},W=()=>typeof WebGL2RenderingContext<`u`,G=.25,K=6,q=.018,J=[`type`,`blend`,`size`,`seed`,`tile`],re=class{constructor(e,t,n,r,a,o={}){L(this,`mount`,void 0),L(this,`canvas`,void 0),L(this,`prevCanvas`,void 0),L(this,`frameCanvas`,void 0),L(this,`washCanvas`,void 0),L(this,`glCanvas`,void 0),L(this,`gl`,void 0),L(this,`parallel`,null),L(this,`vertex`,null),L(this,`programs`,new Map),L(this,`vao`,null),L(this,`ready`,void 0),L(this,`settleReady`,null),L(this,`params`,void 0),L(this,`reducedMotion`,void 0),L(this,`frame`,0),L(this,`frameClock`,0),L(this,`pattern`,null),L(this,`tileDirty`,!0),L(this,`layerDirty`,!0),L(this,`snapshot`,null),L(this,`fadeStart`,0),L(this,`fading`,!1),L(this,`fxFrom`,null),L(this,`fxShown`,void 0),L(this,`fxDirty`,!0),L(this,`state`,void 0),L(this,`vignette`,null),L(this,`vignetteKey`,``),L(this,`washKey`,``),L(this,`raf`,0),L(this,`last`,0),L(this,`visible`,!0),L(this,`pageVisible`,!0),L(this,`lost`,!1),L(this,`busy`,0),L(this,`disposed`,!1),L(this,`cssW`,1),L(this,`cssH`,1),L(this,`dpr`,1),L(this,`resizeObserver`,void 0),L(this,`intersectionObserver`,void 0),L(this,`tick`,e=>{if(this.raf=0,this.disposed||this.lost||!this.visible||!this.pageVisible)return;let t=this.last?Math.min(.1,(e-this.last)/1e3):0;this.last=e;let n=this.programFor(this.params.type);if(n.state!==`ready`&&this.advance(n),n.state===`failed`){this.settleReady?.(Error(n.error));return}let r=n.state!==`ready`;if(r)this.fading&&(this.fadeStart=e);else if(this.busy===0){if(this.boiling&&(this.frameClock+=t,this.frameClock>=1/this.params.fps&&(this.frameClock%=1/this.params.fps,this.frame=(this.frame+1)%65536,this.tileDirty=!0,this.fxDirty=!0)),this.tileDirty){this.renderTile(this.params,this.frame);let e=this.canvas.getContext(`2d`);this.pattern=e?.createPattern(this.glCanvas,`repeat`)??null,this.pattern?.setTransform(new DOMMatrix().scale(this.dpr)),this.tileDirty=!1,this.layerDirty=!0,this.settleReady?.()}let n=1;if(this.fading){let t=Math.min(1,(e-this.fadeStart)/1e3/z);n=t*t*(3-2*t);let r=this.prevCanvas.getContext(`2d`);r&&this.snapshot&&(r.clearRect(0,0,this.prevCanvas.width,this.prevCanvas.height),r.globalAlpha=1-n,r.drawImage(this.snapshot,0,0),r.globalAlpha=1),t>=1&&this.endFade(),this.layerDirty=!0,this.fxDirty=!0}if(this.fxDirty){let e=x(this.params);this.fxShown=this.fading&&this.fxFrom?S(this.fxFrom,e,n):e;let t=E(this.fxShown,this.params.seed,this.frame,this.boiling?this.params.fps:0);(t.wx!==this.state.wx||t.wy!==this.state.wy||this.params.type===`vhs`||t.tears.length>0||this.state.tears.length>0)&&(this.layerDirty=!0),this.state=t,this.drawFrame(),this.fxDirty=!1}this.layerDirty&&this.drawLayer(n)}r||this.boiling||this.fading||this.busy>0?this.schedule():this.last=0}),L(this,`onVisibility`,()=>{this.pageVisible=document.visibilityState!==`hidden`,this.last=0,this.schedule()}),L(this,`onLost`,e=>{e.preventDefault(),this.lost=!0,cancelAnimationFrame(this.raf),this.raf=0}),L(this,`onRestored`,()=>{this.lost=!1,this.init(),this.schedule()}),this.mount=e,this.canvas=t,this.prevCanvas=n,this.frameCanvas=a.frame,this.washCanvas=a.wash,this.frameCanvas.style.mixBlendMode=i,this.washCanvas.style.mixBlendMode=`color`,this.washCanvas.width=1,this.washCanvas.height=1,this.params=r,this.fxShown=x(r),this.state=E(this.fxShown,r.seed,0,r.fps),this.glCanvas=document.createElement(`canvas`);let s=this.glCanvas.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!s)throw Error(`WebGL2 is not available.`);this.gl=s,this.reducedMotion=o.reducedMotion??window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,this.ready=new Promise((e,t)=>{this.settleReady=n=>{this.settleReady=null,n?t(n):e()}}),this.ready.catch(()=>void 0),this.init(),this.glCanvas.addEventListener(`webglcontextlost`,this.onLost),this.glCanvas.addEventListener(`webglcontextrestored`,this.onRestored),document.addEventListener(`visibilitychange`,this.onVisibility),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.intersectionObserver=new IntersectionObserver(([e])=>{this.visible=e?.isIntersecting??!0,this.schedule()}),this.intersectionObserver.observe(e),this.applyBlend(),this.resize()}setParams(e){let t=this.params;e!==t&&(J.some(n=>t[n]!==e[n])&&this.capture(),e.fps===0&&(this.frame=0),this.params=e,this.tileDirty=!0,this.fxDirty=!0,this.schedule())}fadeLook(){this.capture(),this.schedule()}async exportTile(){return this.withTile(this.params,this.frame,()=>this.encodeGl())}async applyToImage(e,t,n){let r=this.params,i=X(t,n),a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)throw Error(`Couldn't create a drawing surface.`);a.drawImage(e,0,0,t,n);let o=a.getImageData(0,0,t,n).data,s=!1;for(let e=3;e<o.length;e+=4)if(o[e]!==255){s=!0;break}if(s){let e=new ImageData(new Uint8ClampedArray(o),t,n);for(let t=3;t<e.data.length;t+=4)e.data[t]=255;a.putImageData(e,0,0)}let c=x(r),l=E(c,r.seed,this.frame,this.boiling?r.fps:0);if(Y(a,t,n,c,l,1),await this.withTile(r,this.frame,()=>{let e=a.createPattern(this.glCanvas,`repeat`);e&&(e.setTransform(new DOMMatrix().translate(l.wx,l.wy)),a.imageSmoothingEnabled=!1,a.globalCompositeOperation=H[r.blend],a.fillStyle=e,a.fillRect(0,0,t,n),l.tears.length&&M(a,e,t,n,l,1,new DOMMatrix().translate(l.wx,l.wy)),a.globalCompositeOperation=`source-over`)}),s){let e=a.getImageData(0,0,t,n);for(let t=3;t<o.length;t+=4)e.data[t]=o[t];a.putImageData(e,0,0)}return new Promise((e,t)=>i.toBlob(n=>n?e(n):t(Error(`Couldn't encode the PNG.`)),`image/png`))}async thumbnail(e,t,n){let r=X(t,t),i=r.getContext(`2d`);if(!i)throw Error(`Couldn't create a drawing surface.`);n(i,t);let a=x(e),o=E(a,e.seed,0,0);return Y(i,t,t,a,o,1),await this.withTile({...e,tile:256},0,()=>{let n=i.createPattern(this.glCanvas,`repeat`);n&&(i.imageSmoothingEnabled=!1,i.globalCompositeOperation=H[e.blend],i.fillStyle=n,i.fillRect(0,0,t,t),o.tears.length&&M(i,n,t,t,o,1,new DOMMatrix),i.globalCompositeOperation=`source-over`)}),new Promise((e,t)=>r.toBlob(n=>n?e(n):t(Error(`Couldn't encode the PNG.`)),`image/png`))}dispose(){if(this.disposed=!0,cancelAnimationFrame(this.raf),this.raf=0,this.resizeObserver.disconnect(),this.intersectionObserver.disconnect(),document.removeEventListener(`visibilitychange`,this.onVisibility),this.glCanvas.removeEventListener(`webglcontextlost`,this.onLost),this.glCanvas.removeEventListener(`webglcontextrestored`,this.onRestored),!this.lost){let e=this.gl;this.dropPrograms(),this.vertex&&e.deleteShader(this.vertex),this.vao&&e.deleteVertexArray(this.vao),e.getExtension(`WEBGL_lose_context`)?.loseContext()}this.programs.clear(),this.vertex=null,this.vao=null,this.settleReady?.(Error(`The preview went away.`))}init(){let e=this.gl;this.parallel=e.getExtension(`KHR_parallel_shader_compile`);let t=e.createShader(e.VERTEX_SHADER);if(!t)throw Error(`Couldn't create a shader.`);e.shaderSource(t,P),e.compileShader(t),this.vertex=t,this.programs.clear(),this.vao=e.createVertexArray(),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),this.tileDirty=!0,this.programFor(this.params.type)}programFor(e){let t=this.programs.get(e);if(t)return t;let n=this.gl,r=n.createProgram(),i=n.createShader(n.FRAGMENT_SHADER);if(!r||!i||!this.vertex)throw Error(`Couldn't create a program.`);n.shaderSource(i,(e=>F.replace(`#version 300 es
`,`#version 300 es
#define GRAIN_TYPE ${e}
`))(B[e])),n.compileShader(i),n.attachShader(r,this.vertex),n.attachShader(r,i),n.linkProgram(r);let a=null;this.parallel||(a=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush());let o={program:r,fs:i,u:{},state:`linking`,fence:a,error:``};return this.programs.set(e,o),o}advance(e){let t=this.gl;if(e.state===`linking`){if(this.parallel&&!t.getProgramParameter(e.program,this.parallel.COMPLETION_STATUS_KHR))return;if(e.fence){if(t.getSyncParameter(e.fence,t.SYNC_STATUS)!==t.SIGNALED)return;t.deleteSync(e.fence),e.fence=null}if(!t.getProgramParameter(e.program,t.LINK_STATUS)){e.state=`failed`,e.error=`Grain shader: ${t.getShaderInfoLog(e.fs)||t.getProgramInfoLog(e.program)||`link failed`}`;return}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,1,1),t.useProgram(e.program),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,3),e.fence=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),e.state=`warming`}else if(e.state===`warming`){if(e.fence&&t.getSyncParameter(e.fence,t.SYNC_STATUS)!==t.SIGNALED)return;e.fence&&t.deleteSync(e.fence),e.fence=null;let n=t.getProgramParameter(e.program,t.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let n=t.getActiveUniform(e.program,r);if(!n)continue;let i=t.getUniformLocation(e.program,n.name);i&&(e.u[n.name]=i)}e.state=`ready`}}async programReady(e){for(;;){if(this.lost||this.disposed)throw Error(`The preview went away.`);let t=this.programFor(e);if(this.advance(t),t.state===`ready`)return t;if(t.state===`failed`)throw Error(t.error);await new Promise(e=>window.setTimeout(e,16))}}dropPrograms(){let e=this.gl;for(let t of this.programs.values())t.fence&&e.deleteSync(t.fence),e.deleteShader(t.fs),e.deleteProgram(t.program);this.programs.clear()}renderTile(e,t){let n=this.gl,r=this.programs.get(e.type);if(this.lost||!r||r.state!==`ready`)throw Error(`The preview went away.`);let i=e.tile;(this.glCanvas.width!==i||this.glCanvas.height!==i)&&(this.glCanvas.width=i,this.glCanvas.height=i);let a=r.u;n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,i,i),n.useProgram(r.program),n.bindVertexArray(this.vao),n.uniform1f(a.uTile,i),n.uniform1f(a.uSize,e.size),n.uniform1f(a.uSoft,e.softness),n.uniform1f(a.uContrast,e.contrast),n.uniform1f(a.uBalance,e.balance),n.uniform1f(a.uColour,e.colour),n.uniform3fv(a.uTint,U(e.tint)),n.uniform1f(a.uTintAmount,e.tintAmount),n.uniform1f(a.uAmount,e.amount),n.uniform1i(a.uBlend,V[e.blend]),n.uniform1ui(a.uSeed,Math.max(0,Math.round(e.seed))>>>0),n.uniform1ui(a.uFrame,t>>>0),n.uniform1f(a.uDust,e.dust),n.uniform1f(a.uScratch,e.scratches),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLES,0,3)}async withTile(e,t,n){await this.programReady(e.type),this.busy++;try{return this.renderTile(e,t),await n()}finally{this.busy--,this.tileDirty=!0,this.schedule()}}encodeGl(){return new Promise((e,t)=>this.glCanvas.toBlob(n=>n?e(n):t(Error(`Couldn't encode the PNG.`)),`image/png`))}applyBlend(){this.canvas.style.mixBlendMode!==this.params.blend&&(this.canvas.style.mixBlendMode=this.params.blend)}resize(){let e=this.mount.getBoundingClientRect();this.cssW=Math.max(1,e.width),this.cssH=Math.max(1,e.height),this.dpr=Math.min(window.devicePixelRatio||1,R);let t=Math.max(1,Math.round(this.cssW*this.dpr)),n=Math.max(1,Math.round(this.cssH*this.dpr));for(let e of[this.canvas,this.prevCanvas])(e.width!==t||e.height!==n)&&(e.width=t,e.height=n);let r=Math.max(1,Math.ceil(this.cssW*G)),i=Math.max(1,Math.ceil(this.cssH*G));(this.frameCanvas.width!==r||this.frameCanvas.height!==i)&&(this.frameCanvas.width=r,this.frameCanvas.height=i),this.endFade(),this.layerDirty=!0,this.fxDirty=!0,this.schedule()}capture(){if(this.lost)return;let e=this.canvas.width,t=this.canvas.height,n=this.snapshot&&this.snapshot.width===e&&this.snapshot.height===t?this.snapshot:X(e,t),r=n.getContext(`2d`);r&&(r.clearRect(0,0,e,t),r.drawImage(this.canvas,0,0),this.snapshot=n,this.prevCanvas.style.mixBlendMode=this.canvas.style.mixBlendMode,this.fxFrom=this.fxShown,this.fadeStart=performance.now(),this.fading=!0)}endFade(){this.fading&&(this.fading=!1,this.fxFrom=null,this.fxDirty=!0,this.prevCanvas.getContext(`2d`)?.clearRect(0,0,this.prevCanvas.width,this.prevCanvas.height))}get boiling(){return!this.reducedMotion&&this.params.fps>0}schedule(){this.disposed||this.lost||this.raf||this.visible&&this.pageVisible&&(this.raf=requestAnimationFrame(this.tick))}drawLayer(e){let t=this.canvas.getContext(`2d`);if(!t||!this.pattern)return;let{wx:n,wy:r}=this.state,i=this.canvas.width,a=this.canvas.height;if(this.applyBlend(),t.clearRect(0,0,i,a),t.imageSmoothingEnabled=!1,t.globalAlpha=e,this.pattern.setTransform(new DOMMatrix().scale(this.dpr).translate(n,r)),t.fillStyle=this.pattern,t.fillRect(0,0,i,a),this.params.type===`vhs`){let e=Math.round(Math.max(K,this.cssH*q)*this.dpr);for(let o=0;o<2;o++){let s=(this.frame*37+o*101)%61-30;this.pattern.setTransform(new DOMMatrix().scale(this.dpr).translate(n+s,r+o*7)),t.fillRect(0,a-e,i,e)}this.pattern.setTransform(new DOMMatrix().scale(this.dpr).translate(n,r))}this.state.tears.length&&M(t,this.pattern,i,a,this.state,this.dpr,new DOMMatrix().scale(this.dpr).translate(n,r)),t.globalAlpha=1,this.layerDirty=!1}drawFrame(){let e=this.fxShown,t=`${e.wash.join()}|${e.washAmount}`,n=t===this.washKey?null:this.washCanvas.getContext(`2d`);n&&(this.washKey=t,n.clearRect(0,0,1,1),e.washAmount>0&&(n.globalAlpha=e.washAmount,n.fillStyle=N(e),n.fillRect(0,0,1,1),n.globalAlpha=1));let r=this.frameCanvas.getContext(`2d`);if(!r)return;let i=this.frameCanvas.width,a=this.frameCanvas.height,o;if(!C(e))r.clearRect(0,0,i,a);else{if(e.vignette>0){let t=`${i}x${a}|${e.vignette}`;if(!this.vignette||t!==this.vignetteKey){let n=this.vignette&&this.vignette.width===i&&this.vignette.height===a?this.vignette:X(i,a),r=n.getContext(`2d`);r&&(r.clearRect(0,0,i,a),k(r,i,a,e.vignette)),this.vignette=n,this.vignetteKey=t}o=this.vignette}A(r,i,a,e,this.state,G,o)}}},Y=(e,t,n,r,a,o)=>{if(C(r)){let s=X(t,n),c=s.getContext(`2d`);c&&(A(c,t,n,r,a,o),e.globalCompositeOperation=i,e.drawImage(s,0,0))}r.washAmount>0&&(e.globalCompositeOperation=`color`,e.globalAlpha=r.washAmount,e.fillStyle=N(r),e.fillRect(0,0,t,n),e.globalAlpha=1),e.globalCompositeOperation=`source-over`},X=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n},Z=t(),ie={type:`vhs`,amount:.55,size:1,softness:.3,contrast:1.1,balance:0,colour:.4,tint:`#ffffff`,tintAmount:0,blend:`overlay`,fps:24,seed:84,tile:1024,dust:0,scratches:0,flicker:.12,vignette:.25,leak:0,roll:0,weave:0,wash:`#9fb6d6`,washAmount:.1,fade:0,fadeColour:`#ffffff`,burn:0,tube:0,sync:0,tear:0},Q={position:`absolute`,inset:0,display:`block`,width:`100%`,height:`100%`};function r({settings:e}){let t=$.useRef(null),n=$.useRef(null),r=$.useRef(null),i=$.useRef(null),a=$.useRef(null),o=$.useRef(null),[s,c]=$.useState(!1),l=JSON.stringify({...ie,...e}),u=$.useRef(l);$.useEffect(()=>{u.current=l});let d=$.useRef(l);return $.useEffect(()=>{let e=t.current,[s,l,f,p]=[n.current,r.current,i.current,a.current];if(!e||!s||!l||!f||!p)return;let m;try{if(!W())throw Error(`no WebGL2`);m=new re(e,p,f,JSON.parse(u.current),{frame:s,wash:l})}catch{c(!0);return}o.current=m,d.current=u.current;let h=!0;return m.ready.catch(()=>{h&&c(!0)}),()=>{h=!1,m.dispose(),o.current=null}},[]),$.useEffect(()=>{let e=o.current;e&&d.current!==l&&(d.current=l,e.fadeLook(),e.setParams(JSON.parse(l)))},[l]),Z.jsxs(`div`,{ref:t,"aria-hidden":`true`,"data-grain-unsupported":s||void 0,style:{position:`absolute`,inset:0,pointerEvents:`none`},children:[Z.jsx(`canvas`,{ref:n,style:Q}),Z.jsx(`canvas`,{ref:r,style:Q}),Z.jsx(`canvas`,{ref:i,style:Q}),Z.jsx(`canvas`,{ref:a,style:Q})]})}export{r as default};