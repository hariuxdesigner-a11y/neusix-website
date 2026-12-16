// @ts-nocheck
/**
 * 07 Applied research mindset — hypothesis, experiment, evidence.
 * Measurements scatter across a plot, candidate fits are tried and one is kept; a network learns it;
 * on the experiment graph most branches end and one is promoted to production — which is where the loop begins again.
 */
import * as THREE from "three";
import {
  DURATION, TAU, V, clamp, lerp, sstep, ramp, easeOutCubic, easeInCubic, easeInOutCubic, fract,
  circlePts, LineSet, Poly, BlockBuilder, rectPts, rrPts, tickPts, arrowHead, shapeFromBlocks, bezier2, mulberry32,
} from "./util";

export function buildResearch(ctx) {
  const { scene, LW, rng, pick } = ctx;
  const parts = [], floats = [];
  const float = (G, amp = 0.04) => { floats.push({ G, y: G.position.y, ph: rng() * TAU, amp }); return G; };

  // ---------------------------------------------------------------- the plot: measurements and the model that explains them
  const plot = float(ctx.group(scene, ...pick(ctx.WIDE ? [-5.9, 0.95, 0.2, 0.2] : [-4.9, 0.95, 0.2, 0.2], [-3.2, 0.0, 0.2, 0.1])), 0.03); plot.scale.setScalar(pick(1, 0.8));
  const AX = 4.5, AY = 3.7;
  const f = (x) => 0.32 + 2.95 / (1 + Math.exp(-(x - 2.3) * 1.75));
  const curve = []; for (let i = 0; i <= 60; i++) { const x = 0.15 + (i / 60) * (AX - 0.45); curve.push(V(x, f(x), 0.006)); }
  const cpoly = new Poly(curve);
  const data = [], dr = mulberry32(5);
  {
    const ls = new LineSet();
    ls.path([V(0, AY, 0), V(0, 0, 0), V(AX, 0, 0)], { w: 1.0 });
    arrowHead(ls, V(0, AY, 0), V(0, 1, 0), 0.1, { w: 1.0 }); arrowHead(ls, V(AX, 0, 0), V(1, 0, 0), 0.1, { w: 1.0 }, V(0, 1, 0));
    for (let k = 1; k <= 9; k++) ls.path([V(k * 0.47, 0, 0), V(k * 0.47, k % 3 === 0 ? -0.1 : -0.06, 0)], { w: 0.7 });
    for (let k = 1; k <= 7; k++) ls.path([V(0, k * 0.47, 0), V(k % 2 === 0 ? -0.1 : -0.06, k * 0.47, 0)], { w: 0.7 });
    for (let k = 1; k <= 3; k++) ls.path([V(0.05, k * 0.94, 0), V(AX - 0.2, k * 0.94, 0)], { w: 0.2, dash: 0.08, gap: 0.08 });
    for (let i = 0; i < 26; i++) {
      const x = 0.25 + (i / 25) * (AX - 0.7) + (dr() - 0.5) * 0.1, y = clamp(f(x) + (dr() + dr() + dr() - 1.5) * 0.42, 0.12, AY - 0.15);
      data.push(V(x, y, 0));
      ls.path(circlePts(V(x, y, 0), 0.048, 10, "z"), { closed: true, w: 1.05 });
      if (i % 3 === 0) { const e = 0.14 + 0.14 * dr(); ls.path([V(x, y - e, 0), V(x, y - 0.06, 0)], { w: 0.55 }); ls.path([V(x, y + 0.06, 0), V(x, y + e, 0)], { w: 0.55 }); for (const s of [-1, 1]) ls.path([V(x - 0.04, y + s * e, 0), V(x + 0.04, y + s * e, 0)], { w: 0.55 }); }
    }
    // hypotheses that did not survive: a straight line and an over-fitted wiggle
    ls.path([V(0.15, 0.2, 0), V(AX - 0.3, 3.35, 0)], { w: 0.4, dash: 0.12, gap: 0.1 });
    const wig = []; for (let i = 0; i <= 50; i++) { const x = 0.15 + (i / 50) * (AX - 0.45); wig.push(V(x, clamp(f(x) + 0.42 * Math.sin(x * 4.6 + 0.5) * (0.4 + 0.2 * x), 0.05, AY - 0.1), 0)); }
    ls.path(wig, { w: 0.36, dash: 0.07, gap: 0.07 });
    // Σ — the working behind it
    const sx = 0.5, sy = AY - 0.5, q = 0.17;
    ls.path([V(sx + q, sy + q * 1.25, 0), V(sx - q, sy + q * 1.25, 0), V(sx + q * 0.15, sy, 0), V(sx - q, sy - q * 1.25, 0), V(sx + q, sy - q * 1.25, 0)], { w: 1.0 });
    ls.path([V(sx + 0.3, sy + 0.07, 0), V(sx + 0.86, sy + 0.07, 0)], { w: 0.6 }); ls.path([V(sx + 0.3, sy - 0.08, 0), V(sx + 0.62, sy - 0.08, 0)], { w: 0.45 });
    parts.push([plot, ls]);
  }
  const fit = new LineSet(); fit.path(curve, { w: 2.0 }); fit.tip = 2.4; ctx.accent(fit, plot, LW * 1.5);
  const band = new LineSet();
  for (const s of [-1, 1]) band.path(curve.map((p, i) => V(p.x, p.y + s * (0.2 + 0.1 * Math.sin(i * 0.11)), 0.004)), { w: 0.6, dash: 0.1, gap: 0.07 });
  for (const d of data) band.path([d.clone().setZ(0.004), V(d.x, f(d.x), 0.004)], { w: 0.75, u0: d.x / AX, u1: d.x / AX });
  ctx.accent(band, plot, LW);

  // ---------------------------------------------------------------- the research loop: hypothesis → experiment → evidence
  const loopC = pick(V(0.35, 2.75, 0.5), V(-1.9, 4.0, 0.3)), loop = ctx.group(scene, loopC.x, loopC.y, loopC.z), spin = new THREE.Group(); loop.add(spin);
  loop.scale.setScalar(pick(1, 0.8));
  {
    const ls = new LineSet(), R = 0.82;
    for (let k = 0; k < 3; k++) { const a0 = (k / 3) * TAU + 0.42, a1 = ((k + 1) / 3) * TAU - 0.42, pts = circlePts(V(), R, 18, "z", a0, a1); ls.path(pts, { w: 0.9, pulse: 2 }); arrowHead(ls, pts[pts.length - 1], pts[pts.length - 1].clone().sub(pts[pts.length - 3]), 0.1, { w: 1.0 }); }
    ls.path(circlePts(V(), R + 0.2, 40, "z"), { closed: true, w: 0.3, dash: 0.1, gap: 0.1 });
    ls.lam = 1.3; parts.push([spin, ls]);
    const ic = new LineSet(), at = (k) => V(Math.cos((k / 3) * TAU + Math.PI / 2) * R, Math.sin((k / 3) * TAU + Math.PI / 2) * R, 0);
    { const c = at(0); // hypothesis: a lamp
      ic.path(circlePts(c.clone().add(V(0, 0.05, 0)), 0.14, 18, "z", -0.9, Math.PI + 0.9), { w: 1.0 }); ic.path([V(c.x - 0.075, c.y - 0.1, 0), V(c.x + 0.075, c.y - 0.1, 0)], { w: 0.9 }); ic.path([V(c.x - 0.055, c.y - 0.16, 0), V(c.x + 0.055, c.y - 0.16, 0)], { w: 0.9 });
      for (const an of [0.5, 1.57, 2.64]) ic.path([V(c.x + Math.cos(an) * 0.2, c.y + 0.05 + Math.sin(an) * 0.2, 0), V(c.x + Math.cos(an) * 0.27, c.y + 0.05 + Math.sin(an) * 0.27, 0)], { w: 0.8 }); }
    { const c = at(1); // experiment: a flask
      ic.path([V(c.x - 0.055, c.y + 0.2, 0), V(c.x - 0.055, c.y + 0.04, 0), V(c.x - 0.19, c.y - 0.18, 0), V(c.x + 0.19, c.y - 0.18, 0), V(c.x + 0.055, c.y + 0.04, 0), V(c.x + 0.055, c.y + 0.2, 0)], { w: 1.0 });
      ic.path([V(c.x - 0.085, c.y + 0.2, 0), V(c.x + 0.085, c.y + 0.2, 0)], { w: 1.0 }); ic.path([V(c.x - 0.125, c.y - 0.07, 0), V(c.x + 0.125, c.y - 0.07, 0)], { w: 0.7 });
      ic.path(circlePts(V(c.x + 0.02, c.y - 0.125, 0), 0.022, 6, "z"), { closed: true, w: 0.8 }); ic.path(circlePts(V(c.x - 0.05, c.y - 0.13, 0), 0.015, 6, "z"), { closed: true, w: 0.8 }); }
    { const c = at(2); // evidence: a chart
      ic.path([V(c.x - 0.17, c.y + 0.16, 0), V(c.x - 0.17, c.y - 0.15, 0), V(c.x + 0.19, c.y - 0.15, 0)], { w: 0.9 });
      for (let k = 0; k < 3; k++) { const bx = c.x - 0.11 + k * 0.1, bh = [0.1, 0.17, 0.26][k]; ic.path([V(bx, c.y - 0.15, 0), V(bx, c.y - 0.15 + bh, 0), V(bx + 0.06, c.y - 0.15 + bh, 0), V(bx + 0.06, c.y - 0.15, 0)], { w: 0.9 }); } }
    parts.push([loop, ic]);
  }

  // ---------------------------------------------------------------- the network that learns it
  const net = float(ctx.group(scene, ...pick(ctx.WIDE ? [4.45, 4.0, 0.1, -0.26] : [3.45, 4.0, 0.1, -0.26], [1.9, 4.15, 0.1, -0.18]))); net.scale.setScalar(pick(1, 0.7));
  const npos = [];
  {
    const ls = new LineSet(), layers = [3, 5, 5, 2], xs = [-1.2, -0.4, 0.4, 1.2];
    layers.forEach((n, li) => { npos.push([]); for (let k = 0; k < n; k++) { const p = V(xs[li], (k - (n - 1) / 2) * 0.38, 0); npos[li].push(p); ls.path(circlePts(p, 0.085, 14, "z"), { closed: true, w: 1.05 }); if ((k + li) % 2 === 0) ls.path(circlePts(p, 0.035, 8, "z"), { closed: true, w: 0.9 }); } });
    for (let li = 0; li < 3; li++) for (const p of npos[li]) for (const q of npos[li + 1]) { const d = q.clone().sub(p).normalize(); ls.path([p.clone().addScaledVector(d, 0.095), q.clone().addScaledVector(d, -0.095)], { w: 0.2 + 0.2 * rng(), pulse: rng() < 0.25 ? 2 : 0 }); }
    for (const p of npos[0]) ls.path([V(p.x - 0.42, p.y, 0), V(p.x - 0.1, p.y, 0)], { w: 0.6 });
    for (const p of npos[3]) { ls.path([V(p.x + 0.1, p.y, 0), V(p.x + 0.4, p.y, 0)], { w: 0.6 }); arrowHead(ls, V(p.x + 0.42, p.y, 0), V(1, 0, 0), 0.07, { w: 0.8 }, V(0, 1, 0)); }
    ls.lam = 1.1; parts.push([net, ls]);
  }

  // ---------------------------------------------------------------- the experiment graph: most branches end, one is promoted
  const exp = float(ctx.group(scene, ...pick(ctx.WIDE ? [4.0, 1.25, 0.6, -0.22] : [3.0, 1.25, 0.6, -0.22], [1.8, 1.05, 0.5, -0.12]))); exp.scale.setScalar(pick(1, 0.62));
  const PROM = V(1.62, 0.62, 0);
  {
    const ls = new LineSet(), cm = [-1.75, -1.15, -0.55, 0.05, 0.65];
    ls.path([V(-2.1, 0, 0), V(1.25, 0, 0)], { w: 0.9, pulse: 2 }); ls.path([V(1.25, 0, 0), V(1.9, 0, 0)], { w: 0.5, dash: 0.08, gap: 0.07 });
    for (const x of cm) ls.path(circlePts(V(x, 0, 0), 0.07, 12, "z"), { closed: true, w: 1.1 });
    const cross = (p) => { ls.path([V(p.x - 0.07, p.y - 0.07, 0), V(p.x + 0.07, p.y + 0.07, 0)], { w: 1.2 }); ls.path([V(p.x - 0.07, p.y + 0.07, 0), V(p.x + 0.07, p.y - 0.07, 0)], { w: 1.2 }); };
    const branch = (x0, y1, x1, o) => { const pts = [...bezier2(V(x0, 0, 0), V(x0 + 0.28, 0, 0).setY(y1 * 0.1), V(x0 + 0.42, y1, 0), 10), V(x1, y1, 0)]; pts[5] = V(x0 + 0.3, y1 * 0.5, 0); ls.path(pts, o); return pts; };
    branch(cm[0], 0.5, -0.55, { w: 0.7 }); ls.path(circlePts(V(-1.0, 0.5, 0), 0.05, 8, "z"), { closed: true, w: 0.9 }); cross(V(-0.47, 0.5, 0));
    branch(cm[1], -0.5, 0.3, { w: 0.7 }); ls.path(circlePts(V(-0.35, -0.5, 0), 0.05, 8, "z"), { closed: true, w: 0.9 }); cross(V(0.38, -0.5, 0));
    branch(cm[2], 1.0, 0.25, { w: 0.6, dash: 0.09, gap: 0.06 }); cross(V(0.33, 1.0, 0));
    branch(cm[3], 0.62, PROM.x - 0.16, { w: 1.0, pulse: 2 }); for (const x of [0.75, 1.1]) ls.path(circlePts(V(x, 0.62, 0), 0.055, 10, "z"), { closed: true, w: 1.0 });
    ls.path(circlePts(PROM, 0.1, 14, "z"), { closed: true, w: 1.1 });
    ls.lam = 1.5; parts.push([exp, ls]);
  }
  const prom = new LineSet();
  prom.path(circlePts(PROM.clone().setZ(0.004), 0.25, 30, "z", Math.PI / 2, Math.PI / 2 + TAU), { w: 1.7, u0: 0, u1: 0.6 }); prom.path(tickPts(PROM.x, PROM.y, 0.2, 0.004), { w: 2.0, u0: 0.5, u1: 0.85 });
  prom.path([V(PROM.x + 0.3, PROM.y, 0.004), V(PROM.x + 0.85, PROM.y, 0.004)], { w: 1.4, u0: 0.75, u1: 1 }); arrowHead(prom, V(PROM.x + 0.87, PROM.y, 0.004), V(1, 0, 0), 0.1, { w: 1.4, u0: 0.95, u1: 1 }, V(0, 1, 0));
  ctx.accent(prom, exp, LW * 1.3);
  scene.updateMatrixWorld(true);
  const W = (G, p) => G.localToWorld(p.clone());
  const netIn = W(net, npos[0][1]), netMid = W(net, npos[1][2]), netMid2 = W(net, npos[2][2]), netOut = W(net, npos[3][0]), promW = W(exp, PROM);
  const io = (x, a, b) => easeInOutCubic(ramp(a, b, x));
  const arc = (A, B, s, lift) => { const u = 1 - s, m = A.clone().lerp(B, 0.5).add(V(0, lift, 0.5)); return V(u * u * A.x + 2 * u * s * m.x + s * s * B.x, u * u * A.y + 2 * u * s * m.y + s * s * B.y, u * u * A.z + 2 * u * s * m.z + s * s * B.z); };
  const FIT0 = 1.1, FIT1 = 2.25;

  let blk = null;
  return {
    label: "APPLIED RESEARCH MINDSET", cam: [V(-0.4, 2.75, 12.6), V(0, 2.55, 0)], floor: [0.5, 0, 0],
    pose(l, t, a) {
      for (const fl of floats) fl.G.position.y = fl.y + fl.amp * Math.sin(a * 4 + fl.ph);
      spin.rotation.z = -a * 2;
      const out = easeInCubic(ramp(3.55, 3.95, l));
      fit.set(easeInOutCubic(ramp(FIT0, FIT1, l)), out, 1);
      band.set(easeInOutCubic(ramp(FIT0 + 0.25, FIT1 + 0.35, l)), out, 0.9);
      prom.set(easeOutCubic(ramp(3.2, 3.75, l)), easeInCubic(ramp(3.8, 4.0, l)), 1);
    },
    blocks(NS, r) { const bb = new BlockBuilder(); for (const [obj, ls] of parts) bb.add(ls, obj); const full = bb.build(NS * 2, r); this.used = bb.used; blk = full.split(); return blk; },
    style: () => ({ gain: 1 }),
    shape(N, r) {
      return shapeFromBlocks(N, r, blk, { frac: 0.42, amp: 0.5, extra: (s) => { // the swarm becomes the measurements themselves
        const n = Math.round(N * 0.3), o = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { const x = 0.15 + r() * (AX - 0.5), g = (r() + r() + r() + r() - 2) * 0.5; o[i * 3] = x; o[i * 3 + 1] = clamp(f(x) + g * 0.62, 0.05, AY - 0.1); o[i * 3 + 2] = (r() - 0.5) * 0.5; }
        s.add(o, (i) => 0.42 + 0.3 * ((i * 7919) % 13) / 13, plot);
      } });
    },
    sig(l) {
      if (l < FIT0) return W(plot, curve[0]);
      if (l < FIT1) return plot.localToWorld(cpoly.at(easeInOutCubic(ramp(FIT0, FIT1, l)), V()));
      if (l < 2.7) return arc(W(plot, curve[curve.length - 1]), netIn, io(l, FIT1, 2.7), 0.7);
      if (l < 2.85) return netIn.clone().lerp(netMid, io(l, 2.7, 2.85));
      if (l < 3.0) return netMid.clone().lerp(netMid2, io(l, 2.85, 3.0));
      if (l < 3.15) return netMid2.clone().lerp(netOut, io(l, 3.0, 3.15));
      if (l < 3.55) return arc(netOut, promW, io(l, 3.15, 3.55), 0.35);
      return promW.clone();
    },
  };
}
