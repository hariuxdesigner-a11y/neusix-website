// @ts-nocheck
import * as THREE from "three";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";

export const DURATION = 35; // seconds, seamless loop
export const CH = 5; // seconds per scene
export const NSC = 7; // scenes
export const TAU = Math.PI * 2;

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const ramp = (a, b, x) => clamp((x - a) / (b - a));
export const easeOutExpo = (x) => (x >= 1 ? 1 : x <= 0 ? 0 : 1 - Math.pow(2, -10 * x));
export const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
export const easeInCubic = (x) => Math.pow(clamp(x), 3);
export const easeInOutCubic = (x) => {
  x = clamp(x);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const fract = (x) => x - Math.floor(x);

export function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** chapter-local time wrapped to [-D/2, D/2) so every window is loop safe */
export const lt = (t, k) => {
  let x = (((t - k * CH) % DURATION) + DURATION) % DURATION;
  if (x >= DURATION / 2) x -= DURATION;
  return x;
};

// ---------------------------------------------------------------- geometry
export function cylZ(r, len, seg = 40) {
  const g = new THREE.CylinderGeometry(r, r, len, seg, 1);
  g.rotateX(Math.PI / 2);
  return g;
}
export function taperBox(w0, d0, w1, d1, h) {
  const g = new THREE.BoxGeometry(1, 1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const top = p.getY(i) > 0;
    p.setXYZ(i, p.getX(i) * (top ? w1 : w0), (p.getY(i) + 0.5) * h, p.getZ(i) * (top ? d1 : d0));
  }
  g.computeVertexNormals();
  return g;
}
export function geoArea(geo) {
  const pos = geo.attributes.position;
  const idx = geo.index;
  const n = idx ? idx.count / 3 : pos.count / 3;
  const a = V(), b = V(), c = V();
  let s = 0;
  for (let i = 0; i < n; i++) {
    const i0 = idx ? idx.getX(i * 3) : i * 3, i1 = idx ? idx.getX(i * 3 + 1) : i * 3 + 1, i2 = idx ? idx.getX(i * 3 + 2) : i * 3 + 2;
    a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
    s += b.sub(a).cross(c.sub(a)).length() * 0.5;
  }
  return s;
}
/** uniform random points on a mesh surface */
export function sampleGeo(geo, count, rng) {
  const pos = geo.attributes.position;
  const idx = geo.index;
  const n = idx ? idx.count / 3 : pos.count / 3;
  const cum = new Float32Array(n);
  const a = V(), b = V(), c = V(), ab = V(), ac = V();
  let s = 0;
  const tri = (i) => {
    const i0 = idx ? idx.getX(i * 3) : i * 3, i1 = idx ? idx.getX(i * 3 + 1) : i * 3 + 1, i2 = idx ? idx.getX(i * 3 + 2) : i * 3 + 2;
    a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
  };
  for (let i = 0; i < n; i++) {
    tri(i);
    s += ab.subVectors(b, a).cross(ac.subVectors(c, a)).length() * 0.5;
    cum[i] = s;
  }
  const out = new Float32Array(count * 3);
  for (let k = 0; k < count; k++) {
    const r = rng() * s;
    let lo = 0, hi = n - 1;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (cum[m] < r) lo = m + 1; else hi = m;
    }
    tri(lo);
    let u = rng(), v = rng();
    if (u + v > 1) { u = 1 - u; v = 1 - v; }
    out[k * 3] = a.x + (b.x - a.x) * u + (c.x - a.x) * v;
    out[k * 3 + 1] = a.y + (b.y - a.y) * u + (c.y - a.y) * v;
    out[k * 3 + 2] = a.z + (b.z - a.z) * u + (c.z - a.z) * v;
  }
  return out;
}
export function circlePts(c, r, n = 64, axis = "y", a0 = 0, a1 = TAU) {
  const pts = [];
  const full = Math.abs(a1 - a0 - TAU) < 1e-6;
  const m = full ? n : n + 1;
  for (let i = 0; i < m; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (axis === "y") pts.push(V(c.x + x, c.y, c.z + y));
    else if (axis === "z") pts.push(V(c.x + x, c.y + y, c.z));
    else pts.push(V(c.x, c.y + y, c.z + x));
  }
  return pts;
}
export function roundRectPts(w, h, r, n = 8) {
  // in XY plane, centred
  const pts = [];
  const cx = w / 2 - r, cy = h / 2 - r;
  const corners = [[cx, cy, 0], [-cx, cy, Math.PI / 2], [-cx, -cy, Math.PI], [cx, -cy, Math.PI * 1.5]];
  for (const [x, y, a] of corners) for (let i = 0; i <= n; i++) {
    const t = a + (Math.PI / 2) * (i / n);
    pts.push(V(x + Math.cos(t) * r, y + Math.sin(t) * r, 0));
  }
  return pts;
}
export function bezier2(a, b, c, n = 24) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    pts.push(V(u * u * a.x + 2 * u * t * b.x + t * t * c.x, u * u * a.y + 2 * u * t * b.y + t * t * c.y, u * u * a.z + 2 * u * t * b.z + t * t * c.z));
  }
  return pts;
}

// ---------------------------------------------------------------- hairlines
/**
 * A batch of hairline segments with a "draw-on" parameter u per vertex,
 * distance s along its path, a weight and an optional travelling pulse.
 */
export class LineSet {
  P = []; U = []; S = []; W = []; PID = []; PF = [];
  pid = 0;
  rin = 0; rout = 0; gain = 1; soft = 0.12; tip = 1.6; tipW = 0.035;
  pulseGain = 1.2; lam = 2.6; sigma = 0.045; pulseK = 6;
  mesh = null; col = null; _wasZero = false;

  _seg(a, b, ua, ub, sa, sb, w, pf) {
    this.P.push(a.x, a.y, a.z, b.x, b.y, b.z);
    this.U.push(ua, ub); this.S.push(sa, sb); this.W.push(w); this.PID.push(this.pid); this.PF.push(pf);
  }
  _dashed(a, b, ua, ub, sa, sb, w, pf, dash, gap) {
    if (!dash) return this._seg(a, b, ua, ub, sa, sb, w, pf);
    const per = dash + gap, len = sb - sa;
    if (len < 1e-6) return;
    let k = Math.floor(sa / per);
    while (k * per < sb) {
      const d0 = Math.max(sa, k * per), d1 = Math.min(sb, k * per + dash);
      if (d1 > d0 + 1e-5) {
        const t0 = (d0 - sa) / len, t1 = (d1 - sa) / len;
        this._seg(a.clone().lerp(b, t0), a.clone().lerp(b, t1), lerp(ua, ub, t0), lerp(ua, ub, t1), d0, d1, w, pf);
      }
      k++;
    }
  }
  path(pts, o = {}) {
    const { closed = false, w = 1, u0 = 0, u1 = 1, dash = 0, gap = 0, pulse = 0, m = null } = o;
    let p = closed ? [...pts, pts[0]] : pts;
    if (m) p = p.map((q) => q.clone().applyMatrix4(m));
    const cum = [0];
    for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + p[i].distanceTo(p[i - 1]));
    const L = cum[cum.length - 1] || 1;
    for (let i = 0; i < p.length - 1; i++) {
      this._dashed(p[i], p[i + 1], lerp(u0, u1, cum[i] / L), lerp(u0, u1, cum[i + 1] / L), cum[i], cum[i + 1], w, pulse, dash, gap);
    }
    this.pid++;
    return this;
  }
  edges(geo, o = {}) {
    const { m = null, w = 1, angle = 25, uFn = null, u = 0, dash = 0, gap = 0 } = o;
    const e = new THREE.EdgesGeometry(geo, angle);
    const arr = e.attributes.position.array;
    for (let i = 0; i < arr.length; i += 6) {
      const a = V(arr[i], arr[i + 1], arr[i + 2]), b = V(arr[i + 3], arr[i + 4], arr[i + 5]);
      if (m) { a.applyMatrix4(m); b.applyMatrix4(m); }
      const ua = uFn ? uFn(a) : u, ub = uFn ? uFn(b) : u;
      this._dashed(a, b, ua, ub, 0, a.distanceTo(b), w, 0, dash, gap);
    }
    e.dispose();
    this.pid++;
    return this;
  }
  static inkMax = false;
  build(res, lw = 1.5, o = {}) {
    const { depthTest = true, order = 5 } = o;
    const g = new LineSegmentsGeometry();
    g.setPositions(new Float32Array(this.P.length ? this.P : [0, 0, 0, 0, 0, 0]));
    g.setColors(new Float32Array(Math.max(this.P.length, 6)));
    const m = new LineMaterial({ color: 0xffffff, linewidth: lw, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest, worldUnits: false });
    if (LineSet.inkMax) { m.blending = THREE.CustomBlending; m.blendEquation = THREE.MaxEquation; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneFactor; } // ink on paper: where strokes overlap, the ink does not double
    m.resolution.copy(res);
    const mesh = new LineSegments2(g, m);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    this.mesh = mesh;
    this.col = g.attributes.instanceColorStart.data;
    this.posBuf = g.attributes.instanceStart.data;
    this.n = this.W.length;
    this.U = new Float32Array(this.U); this.S = new Float32Array(this.S); this.W = new Float32Array(this.W);
    this.PF = new Float32Array(this.PF); this.PID = new Float32Array(this.PID);
    return mesh;
  }
  set(rin, rout = 0, gain = 1) { this.rin = rin; this.rout = rout; this.gain = gain; return this; }
  apply(t) {
    const g = this.gain;
    const zero = g <= 0.0005 || this.rin <= 0 || this.rout >= 1;
    this.mesh.visible = !zero;
    if (zero) return;
    const { soft, U, S, W, PF, PID, n } = this;
    const ri = this.rin * (1 + soft), ro = this.rout * (1 + soft);
    const tipA = this.tip * Math.sin(Math.PI * clamp(this.rin)) ;
    const arr = this.col.array;
    const tt = (t * this.pulseK) / DURATION;
    for (let i = 0; i < n; i++) {
      for (let e = 0; e < 2; e++) {
        const u = U[i * 2 + e];
        let I = sstep(0, soft, ri - u) * (1 - sstep(0, soft, ro - u));
        if (tipA > 0.001) { const d = (u - (ri - soft)) / this.tipW; I += tipA * Math.exp(-d * d) * (I > 0 ? 1 : 0.4); }
        if (PF[i] !== 0 && I > 0.001) {
          const x = fract(S[i * 2 + e] / this.lam - tt * PF[i] + PID[i] * 0.371) - 0.5;
          I += I * this.pulseGain * Math.exp(-(x * x) / (this.sigma * this.sigma));
        }
        const v = I * W[i] * g;
        const o = i * 6 + e * 3;
        arr[o] = v; arr[o + 1] = v; arr[o + 2] = v;
      }
    }
    this.col.needsUpdate = true;
  }
}

/** Fixed-size segment buffer rewritten every frame (sync arcs, charts, rays) */
export class DynLines {
  constructor(n, res, lw = 1.5, o = {}) {
    this.n = n;
    const ls = new LineSet();
    for (let i = 0; i < n; i++) ls._seg(V(), V(0, 0.001, 0), 0, 0, 0, 0, 1, 0);
    this.mesh = ls.build(res, lw, o);
    this.pos = ls.posBuf; this.col = ls.col; this.i = 0;
  }
  begin() { this.i = 0; }
  seg(a, b, ia, ib = ia) {
    if (this.i >= this.n) return;
    const p = this.pos.array, c = this.col.array, o = this.i * 6;
    p[o] = a.x; p[o + 1] = a.y; p[o + 2] = a.z; p[o + 3] = b.x; p[o + 4] = b.y; p[o + 5] = b.z;
    c[o] = c[o + 1] = c[o + 2] = ia; c[o + 3] = c[o + 4] = c[o + 5] = ib;
    this.i++;
  }
  end() {
    const p = this.pos.array, c = this.col.array;
    for (let k = this.i * 6; k < this.n * 6; k++) { c[k] = 0; }
    this.mesh.visible = this.i > 0;
    this.pos.needsUpdate = true; this.col.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- particle shapes
export class Shape {
  constructor(N) {
    this.N = N; this.loc = new Float32Array(N * 3); this.amp = new Float32Array(N); this.ref = new Int16Array(N).fill(-1);
    this.objs = []; this.n = 0; this.hooks = []; this.inv = null;
  }
  left() { return this.N - this.n; }
  add(pts, amp = 1, obj = null) {
    const cnt = Math.min(pts.length / 3, this.N - this.n);
    let oi = -1;
    if (obj) { oi = this.objs.indexOf(obj); if (oi < 0) { this.objs.push(obj); oi = this.objs.length - 1; } }
    const start = this.n;
    for (let i = 0; i < cnt; i++) {
      this.loc[(start + i) * 3] = pts[i * 3]; this.loc[(start + i) * 3 + 1] = pts[i * 3 + 1]; this.loc[(start + i) * 3 + 2] = pts[i * 3 + 2];
      this.amp[start + i] = typeof amp === "function" ? amp(i) : amp; this.ref[start + i] = oi;
    }
    this.n += cnt;
    return [start, cnt];
  }
  /** fn(t, k, out:Vector3) writes a world position for the k-th point of the range */
  hook(range, fn) { this.hooks.push({ start: range[0], count: range[1], fn }); }
  finalize(t, rng, keyFn = null) {
    if (this.n !== this.N) console.warn("shape not full", this.n, this.N);
    const N = this.N;
    const w = new Float32Array(N * 3);
    this.inv = null;
    this._fillRaw(t, w);
    const key = new Float32Array(N);
    for (let i = 0; i < N; i++) key[i] = (keyFn ? keyFn(w[i * 3], w[i * 3 + 1], w[i * 3 + 2]) : w[i * 3]) + (rng() - 0.5) * 0.9;
    const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => key[a] - key[b]);
    const loc = new Float32Array(N * 3), amp = new Float32Array(N), ref = new Int16Array(N), inv = new Uint32Array(N);
    for (let j = 0; j < N; j++) {
      const i = order[j];
      loc[j * 3] = this.loc[i * 3]; loc[j * 3 + 1] = this.loc[i * 3 + 1]; loc[j * 3 + 2] = this.loc[i * 3 + 2];
      amp[j] = this.amp[i]; ref[j] = this.ref[i]; inv[i] = j;
    }
    this.loc = loc; this.amp = amp; this.ref = ref; this.inv = inv;
  }
  _fillRaw(t, out) {
    const { loc, ref, objs, N } = this;
    const mats = objs.map((o) => o.matrixWorld.elements);
    for (let j = 0, k = 0; j < N; j++, k += 3) {
      const x = loc[k], y = loc[k + 1], z = loc[k + 2], r = ref[j];
      if (r < 0) { out[k] = x; out[k + 1] = y; out[k + 2] = z; }
      else {
        const e = mats[r];
        out[k] = e[0] * x + e[4] * y + e[8] * z + e[12];
        out[k + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
        out[k + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      }
    }
    const tmp = V();
    for (const h of this.hooks) for (let k = 0; k < h.count; k++) {
      const j = this.inv ? this.inv[h.start + k] : h.start + k;
      h.fn(t, k, tmp);
      out[j * 3] = tmp.x; out[j * 3 + 1] = tmp.y; out[j * 3 + 2] = tmp.z;
    }
  }
  fill(t, out) { this._fillRaw(t, out); }
}

/** polyline helper for points flowing along a path */
export class Poly {
  constructor(pts) {
    this.p = pts; this.cum = [0];
    for (let i = 1; i < pts.length; i++) this.cum.push(this.cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
    this.L = this.cum[this.cum.length - 1];
  }
  at(f, out) {
    const d = clamp(f) * this.L;
    let i = 1;
    while (i < this.cum.length - 1 && this.cum[i] < d) i++;
    const a = this.p[i - 1], b = this.p[i], t = (d - this.cum[i - 1]) / Math.max(1e-6, this.cum[i] - this.cum[i - 1]);
    return out.set(lerp(a.x, b.x, t), lerp(a.y, b.y, t), lerp(a.z, b.z, t));
  }
}

// ---------------------------------------------------------------- morphing stroke pool
/**
 * A Block is a fixed number of short hairline pieces, spatially sorted, in object-local coordinates.
 * Every scene fills two slots with blocks; the film renders one pool of pieces that flow from the
 * blocks of one scene to the blocks of the next, so the drawing deforms instead of being erased.
 */
export class BlockBuilder {
  /** tall frames: walk the picture in rows from bottom to top instead of columns from left to right */
  static vertical = false;
  /** half-width of the picture the columns are spread over */
  static span = 6.5;
  S = []; objs = []; pidBase = 0;
  add(ls, obj = null, gain = 1) {
    let oi = -1;
    if (obj) { oi = this.objs.indexOf(obj); if (oi < 0) { this.objs.push(obj); oi = this.objs.length - 1; } }
    const P = ls.P;
    for (let i = 0; i < ls.W.length; i++) {
      this.S.push({ a: [P[i * 6], P[i * 6 + 1], P[i * 6 + 2]], b: [P[i * 6 + 3], P[i * 6 + 4], P[i * 6 + 5]], o: oi, w: ls.W[i] * gain, pf: ls.PF[i], s0: ls.S[i * 2], s1: ls.S[i * 2 + 1], pid: this.pidBase + ls.PID[i], lam: ls.lam });
    }
    this.pidBase += ls.pid + 1;
    return this;
  }
  /**
   * World matrices of the objects must be current (reference pose).
   * Segments are joined end to end into chains, and the strokes are laid out chain by chain, so strokes that are
   * neighbours in the buffer are neighbours on the drawing. When two drawings are blended vertex by vertex, every
   * stretch that is a continuous line in both stays one continuous line while it travels and bends.
   */
  build(count, rng) {
    let S = this.S;
    const L0 = (q) => Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]);
    S = S.filter((q) => q.w > 0 && L0(q) > 1e-5);
    if (S.length > count) { console.warn("block: " + S.length + " segments for " + count + " strokes, dropping the faintest"); S = S.map((q) => [q, q.w * (0.05 + L0(q))]).sort((x, y) => y[1] - x[1]).slice(0, count).map((x) => x[0]); }
    const n = S.length; this.used = n;
    const mats = this.objs.map((o) => o.matrixWorld.elements);
    const tw = (p, o) => { if (o < 0) return p; const e = mats[o]; return [e[0] * p[0] + e[4] * p[1] + e[8] * p[2] + e[12], e[1] * p[0] + e[5] * p[1] + e[9] * p[2] + e[13], e[2] * p[0] + e[6] * p[1] + e[10] * p[2] + e[14]]; };
    // ---- chains
    const key = (o, p) => o + "|" + Math.round(p[0] * 2000) + "|" + Math.round(p[1] * 2000) + "|" + Math.round(p[2] * 2000);
    const adj = new Map();
    S.forEach((q, i) => { for (const p of [q.a, q.b]) { const k = key(q.o, p); if (!adj.has(k)) adj.set(k, []); adj.get(k).push(i); } });
    const used = new Uint8Array(n), chains = [];
    const nrm = (a, b) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]) || 1; return [d[0] / l, d[1] / l, d[2] / l]; };
    const grow = (chain, atEnd) => {
      for (;;) {
        const last = atEnd ? chain[chain.length - 1] : chain[0], q = S[last.i];
        const v = atEnd === !last.flip ? q.b : q.a, u = atEnd === !last.flip ? q.a : q.b, din = nrm(u, v), kv = key(q.o, v);
        let best = -1, bd = -0.35, bflip = false;
        for (const j of adj.get(kv)) {
          if (used[j]) continue;
          const r = S[j], startsHere = key(r.o, r.a) === kv, dn = nrm(v, startsHere ? r.b : r.a), d = dn[0] * din[0] + dn[1] * din[1] + dn[2] * din[2];
          if (d > bd) { bd = d; best = j; bflip = atEnd ? !startsHere : startsHere; }
        }
        if (best < 0) break;
        used[best] = 1;
        if (atEnd) chain.push({ i: best, flip: bflip }); else chain.unshift({ i: best, flip: bflip });
      }
    };
    for (let i = 0; i < n; i++) { if (used[i]) continue; used[i] = 1; const c = [{ i, flip: false }]; grow(c, true); grow(c, false); chains.push(c); }
    const ends = (c) => { const f = c[0], l = c[c.length - 1]; return [tw(f.flip ? S[f.i].b : S[f.i].a, S[f.i].o), tw(l.flip ? S[l.i].a : S[l.i].b, S[l.i].o)]; };
    const info = chains.map((c) => {
      let [p0, p1] = ends(c);
      const closed = Math.hypot(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]) < 2e-3;
      const dx = p1[0] - p0[0], ds = p1[1] - p0[1] - 0.6 * (p1[2] - p0[2]);
      if (!closed && (Math.abs(dx) > Math.abs(ds) ? dx < 0 : ds < 0)) { c.reverse(); for (const e of c) e.flip = !e.flip; }
      let cx = 0, cy = 0; for (const e of c) { const q = S[e.i], a = tw(q.a, q.o), b = tw(q.b, q.o); cx += (a[0] + b[0]) / 2; cy += (a[1] + b[1]) / 2 - 0.6 * ((a[2] + b[2]) / 2); }
      cx /= c.length; cy /= c.length;
      return BlockBuilder.vertical ? { c, x: (cy - 5.5) * 1.0, y: cx, h: rng() } : { c, x: cx, y: cy, h: rng() };
    });
    // chains in serpentine order: columns left to right, alternately up and down, so the buffer walks the picture
    const COLS = 9; for (const ci of info) ci.col = Math.min(COLS - 1, Math.max(0, Math.floor(((ci.x + BlockBuilder.span) / (2 * BlockBuilder.span)) * COLS)));
    info.sort((p, q) => p.col - q.col || (p.col % 2 ? q.y - p.y : p.y - q.y));
    // ---- strokes
    const len = S.map(L0), tot = len.reduce((x, y) => x + y, 0);
    const alloc = len.map((l) => Math.max(1, Math.floor((l / tot) * count)));
    let sum = alloc.reduce((x, y) => x + y, 0);
    const order = len.map((l, i) => i).sort((i, j) => len[j] / alloc[j] - len[i] / alloc[i]);
    let k = 0;
    while (sum < count) { alloc[order[k % n]]++; sum++; k++; }
    k = 0;
    const byBig = len.map((l, i) => i).sort((i, j) => alloc[j] - alloc[i]);
    while (sum > count) { const i = byBig[k % n]; if (alloc[i] > 1) { alloc[i]--; sum--; } k++; if (k > 50 * n) break; }
    const pcs = [], mix3 = (a, b, f) => [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)];
    for (const ci of info) for (const e of ci.c) {
      const q = S[e.i], m = alloc[e.i], A = e.flip ? q.b : q.a, B = e.flip ? q.a : q.b, sA = e.flip ? q.s1 : q.s0, sB = e.flip ? q.s0 : q.s1;
      for (let j = 0; j < m && pcs.length < count; j++) pcs.push({ a: j === 0 ? A : mix3(A, B, j / m), b: j === m - 1 ? B : mix3(A, B, (j + 1) / m), o: q.o, w: q.w, pf: q.pf, s: lerp(sA, sB, (j + 0.5) / m), pid: q.pid, lam: q.lam || 2.6, ch: ci.h });
    }
    while (pcs.length < count) pcs.push({ ...pcs[pcs.length - 1], w: 0 });
    return Block.from(pcs, this.objs);
  }
}
export class Block {
  static from(pcs, objs) {
    const B = new Block(), n = pcs.length;
    B.n = n; B.objs = objs; B.A = new Float32Array(n * 3); B.B = new Float32Array(n * 3); B.o = new Int16Array(n);
    B.w = new Float32Array(n); B.ch = new Float32Array(n); B.pf = new Float32Array(n); B.s = new Float32Array(n); B.pid = new Float32Array(n); B.lam = new Float32Array(n);
    pcs.forEach((p, i) => { B.A.set(p.a, i * 3); B.B.set(p.b, i * 3); B.o[i] = p.o; B.w[i] = p.w; B.ch[i] = p.ch; B.pf[i] = p.pf; B.s[i] = p.s; B.pid[i] = p.pid; B.lam[i] = p.lam; });
    B.family = B;
    return B;
  }
  /** same pieces driven by another set of objects (the digital twin of a machine) */
  cloneFor(objs) { const B = Object.assign(new Block(), this); B.objs = objs; B.family = this.family; return B; }
  /** even / odd pieces as two half-size blocks that both cover the whole drawing */
  split() {
    const h = [[], []];
    for (let i = 0; i < this.n; i++) h[i % 2].push({ a: Array.from(this.A.subarray(i * 3, i * 3 + 3)), b: Array.from(this.B.subarray(i * 3, i * 3 + 3)), o: this.o[i], w: this.w[i], ch: this.ch[i], pf: this.pf[i], s: this.s[i], pid: this.pid[i], lam: this.lam[i] });
    return h.map((p) => Block.from(p, this.objs));
  }
  /** world endpoints -> pos (6 floats per piece), intensity -> I */
  eval(t, style, pos, I) {
    const { A, B, o, w, pf, s, pid, lam, n } = this;
    const mats = this.objs.map((ob) => ob.matrixWorld.elements);
    const gain = style.gain ?? 1, dash = style.dash || 0, tt = (t * 14) / DURATION;
    for (let i = 0, k = 0, j = 0; i < n; i++, k += 3, j += 6) {
      const oi = o[i];
      if (oi < 0) { pos[j] = A[k]; pos[j + 1] = A[k + 1]; pos[j + 2] = A[k + 2]; pos[j + 3] = B[k]; pos[j + 4] = B[k + 1]; pos[j + 5] = B[k + 2]; }
      else {
        const e = mats[oi];
        let x = A[k], y = A[k + 1], z = A[k + 2];
        pos[j] = e[0] * x + e[4] * y + e[8] * z + e[12]; pos[j + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; pos[j + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
        x = B[k]; y = B[k + 1]; z = B[k + 2];
        pos[j + 3] = e[0] * x + e[4] * y + e[8] * z + e[12]; pos[j + 4] = e[1] * x + e[5] * y + e[9] * z + e[13]; pos[j + 5] = e[2] * x + e[6] * y + e[10] * z + e[14];
      }
      let v = w[i] * gain;
      if (dash && fract(((A[k] + B[k]) * 0.45 + (A[k + 1] + B[k + 1]) * 0.55 + (A[k + 2] + B[k + 2]) * 0.35) / dash) > 0.6) v = 0; // dashes cut by position, so they hold on curves too
      if (pf[i] !== 0 && v > 0) { const x = fract(s[i] / lam[i] - tt * pf[i] + pid[i] * 0.371) - 0.5; v += v * 1.6 * Math.exp(-(x * x) / 0.0032); }
      I[i] = v;
    }
  }
}

// ---------------------------------------------------------------- drawing kit
export const rectPts = (w, h, cx = 0, cy = 0, z = 0) => [V(cx - w / 2, cy - h / 2, z), V(cx + w / 2, cy - h / 2, z), V(cx + w / 2, cy + h / 2, z), V(cx - w / 2, cy + h / 2, z)];
export const rrPts = (w, h, r, cx = 0, cy = 0, z = 0, n = 5) => roundRectPts(w, h, r, n).map((p) => p.add(V(cx, cy, z)));
export const tickPts = (cx, cy, s, z = 0) => [V(cx - 0.5 * s, cy + 0.02 * s, z), V(cx - 0.12 * s, cy - 0.36 * s, z), V(cx + 0.55 * s, cy + 0.42 * s, z)];
/** corner brackets of a rectangle in the XY plane */
export function brackets2D(ls, w, h, q, o = {}, cx = 0, cy = 0, z = 0) {
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const c = V(cx + (sx * w) / 2, cy + (sy * h) / 2, z); ls.path([c.clone().add(V(-sx * q, 0, 0)), c, c.clone().add(V(0, -sy * q, 0))], o); }
  return ls;
}
/** corner brackets of a box */
export function brackets3D(ls, bx, by, bz, q, o = {}, c0 = V()) {
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
    const c = V(c0.x + sx * bx, c0.y + sy * by, c0.z + sz * bz);
    ls.path([c.clone().add(V(-sx * q, 0, 0)), c, c.clone().add(V(0, -sy * q, 0))], o);
    ls.path([c, c.clone().add(V(0, 0, -sz * q))], o);
  }
  return ls;
}
export function arrowHead(ls, tip, dir, size, o = {}, up = V(0, 1, 0)) {
  const d = dir.clone().normalize(), n = V().crossVectors(d, V(0, 0, 1)); if (n.lengthSq() < 1e-6) n.copy(up); n.normalize();
  ls.path([tip.clone().addScaledVector(d, -size).addScaledVector(n, size * 0.55), tip, tip.clone().addScaledVector(d, -size).addScaledVector(n, -size * 0.55)], o);
  return ls;
}
/** n points spread along the strokes of blocks, grouped by the object that carries them: [{obj, pts}] */
export function sampleBlocks(blocks, n, rng) {
  const out = new Map();
  for (let k = 0; k < n; k++) {
    const B = blocks[k % blocks.length], i = Math.floor(rng() * B.n), f = rng(), obj = B.o[i] < 0 ? null : B.objs[B.o[i]];
    if (B.w[i] <= 0) { k--; continue; }
    if (!out.has(obj)) out.set(obj, []);
    out.get(obj).push(lerp(B.A[i * 3], B.B[i * 3], f), lerp(B.A[i * 3 + 1], B.B[i * 3 + 1], f), lerp(B.A[i * 3 + 2], B.B[i * 3 + 2], f));
  }
  return [...out.entries()].map(([obj, a]) => ({ obj, pts: new Float32Array(a) }));
}
export const discPts = (n, R, r, y = 0.02, rmin = 0, cx = 0, cz = 0) => { const o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = r() * TAU, q = Math.sqrt(lerp((rmin * rmin) / (R * R), 1, r())) * R; o[i * 3] = cx + Math.cos(a) * q; o[i * 3 + 1] = y; o[i * 3 + 2] = cz + Math.sin(a) * q; } return o; };
/** particle form that follows a scene's own strokes, plus floor dust */
export function shapeFromBlocks(N, r, blocks, o = {}) {
  const { frac = 0.62, amp = 0.5, floorR = 5.4, floorAmp = 0.22, cx = 0, cz = 0, extra = null } = o;
  const s = new Shape(N);
  if (extra) extra(s);
  const n = Math.min(s.left(), Math.round(N * frac));
  for (const part of sampleBlocks(blocks, n, r)) s.add(part.pts, amp, part.obj);
  s.add(discPts(s.left(), floorR, r, 0.02, 0.6, cx, cz), floorAmp);
  return s;
}

/** flat fill for a closed outline given as points in the XY plane */
export const polyGeo = (pts) => { const sh = new THREE.Shape(); pts.forEach((q, i) => (i ? sh.lineTo(q.x, q.y) : sh.moveTo(q.x, q.y))); sh.closePath(); return new THREE.ShapeGeometry(sh); };
