// @ts-nocheck
/**
 * 01 Enterprise AI — documents → retrieval → agent.
 * A contract (legal), a ledger (finance) and a people record with its org chart (HRMS) are read by one model;
 * an agent then works through its steps and ticks each one off.
 */
import * as THREE from "three";
import {
  DURATION, TAU, V, clamp, lerp, sstep, ramp, easeOutCubic, easeInCubic, easeInOutCubic, fract,
  circlePts, bezier2, LineSet, Poly, BlockBuilder, rectPts, rrPts, polyGeo, tickPts, brackets2D, arrowHead, shapeFromBlocks,
} from "./util";

export function buildEnterprise(ctx) {
  const { scene, LW, bodyMat, setBody, rng, pick } = ctx;
  const parts = [], sheets = [], floats = [];
  const sheetMat = bodyMat(0.03, 0.12, 0.05);
  const sheet = (G, w, h, pts = null) => { const m = new THREE.Mesh(pts ? polyGeo(pts) : new THREE.PlaneGeometry(w, h), sheetMat); m.position.z = -0.012; G.add(m); sheets.push(m); };
  const bar = (ls, x, y, len, w = 0.5) => ls.path([V(x, y, 0), V(x + len, y, 0)], { w });
  const float = (G, amp = 0.06) => { floats.push({ G, y: G.position.y, ph: rng() * TAU, amp }); return G; };

  // ---------------------------------------------------------------- legal: the contract
  const doc = float(ctx.group(scene, ...pick(ctx.WIDE ? [-3.55, 2.6, 0.5, 0.3] : [-2.75, 2.6, 0.5, 0.3], [-2.3, 3.7, 0.3, 0.22])));
  const DW = 1.75, DH = 2.35;
  let clauseY = 0;
  {
    const ls = new LineSet(), w = DW, h = DH, c = 0.26, x0 = -w / 2 + 0.17;
    ls.path([V(-w / 2, -h / 2, 0), V(w / 2, -h / 2, 0), V(w / 2, h / 2 - c, 0), V(w / 2 - c, h / 2, 0), V(-w / 2, h / 2, 0)], { closed: true, w: 1.0 });
    ls.path([V(w / 2 - c, h / 2, 0), V(w / 2 - c, h / 2 - c, 0), V(w / 2, h / 2 - c, 0)], { w: 0.7 });
    bar(ls, x0, h / 2 - 0.24, 0.72, 1.1); bar(ls, x0, h / 2 - 0.36, 0.4, 0.45);
    let y = h / 2 - 0.62;
    for (let k = 0; k < 3; k++) {
      ls.path(rectPts(0.075, 0.075, x0 + 0.04, y), { closed: true, w: 0.85 });
      for (let j = 0; j < 3; j++) bar(ls, x0 + 0.17, y - j * 0.115, (w - 0.52) * (j === 2 ? 0.45 + 0.3 * rng() : 0.86 + 0.14 * rng()), j === 0 ? 0.7 : 0.48);
      if (k === 1) clauseY = y - 0.115;
      y -= 0.46;
    }
    // signature and seal
    bar(ls, x0, -h / 2 + 0.22, 0.7, 0.6);
    const sg = []; for (let i = 0; i <= 26; i++) { const f = i / 26; sg.push(V(x0 + 0.04 + f * 0.6, -h / 2 + 0.3 + 0.085 * Math.sin(f * 15) * (1 - f * 0.55) + 0.05 * Math.sin(f * 4.2), 0)); }
    ls.path(sg, { w: 1.0 });
    const sc = V(w / 2 - 0.36, -h / 2 + 0.34, 0);
    ls.path(circlePts(sc, 0.2, 28, "z"), { closed: true, w: 0.9 }); ls.path(circlePts(sc, 0.13, 20, "z"), { closed: true, w: 0.5 });
    for (let k = 0; k < 12; k++) { const an = (k / 12) * TAU; ls.path([V(sc.x + Math.cos(an) * 0.15, sc.y + Math.sin(an) * 0.15, 0), V(sc.x + Math.cos(an) * 0.18, sc.y + Math.sin(an) * 0.18, 0)], { w: 0.6 }); }
    ls.path(tickPts(sc.x, sc.y, 0.12), { w: 1.0 });
    parts.push([doc, ls]); sheet(doc, w, h, [V(-w / 2, -h / 2, 0), V(w / 2, -h / 2, 0), V(w / 2, h / 2 - c, 0), V(w / 2 - c, h / 2, 0), V(-w / 2, h / 2, 0)]);
  }
  // the clause the model retrieves
  const hi = new LineSet();
  hi.path(rrPts(DW - 0.2, 0.44, 0.05, 0.0, clauseY, 0.004), { closed: true, w: 1.5, u0: 0, u1: 0.8 });
  hi.path([V(-DW / 2 + 0.02, clauseY - 0.22, 0.004), V(-DW / 2 + 0.02, clauseY + 0.22, 0.004)], { w: 2.2, u0: 0, u1: 0.3 });
  ctx.accent(hi, doc, LW * 1.2);
  const beam = ctx.dyn(6, LW * 1.3);

  // ---------------------------------------------------------------- finance: the ledger
  const led = float(ctx.group(scene, ...pick(ctx.WIDE ? [-5.35, 3.95, -0.9, 0.42] : [-4.45, 3.95, -0.9, 0.42], [-2.5, 1.1, -0.3, 0.3])));
  {
    const ls = new LineSet(), w = 1.6, h = 1.95, x0 = -w / 2 + 0.14, x1 = w / 2 - 0.14;
    ls.path(rectPts(w, h), { closed: true, w: 1.0 });
    bar(ls, x0, h / 2 - 0.22, 0.5, 1.1);
    for (let k = 0; k < 4; k++) { const bx = x1 - 0.42 + k * 0.11, bh = [0.1, 0.17, 0.13, 0.24][k]; ls.path([V(bx, h / 2 - 0.38, 0), V(bx, h / 2 - 0.38 + bh, 0), V(bx + 0.06, h / 2 - 0.38 + bh, 0), V(bx + 0.06, h / 2 - 0.38, 0)], { w: 0.8 }); }
    const ty = h / 2 - 0.5, rh = 0.19;
    ls.path([V(x0, ty, 0), V(x1, ty, 0)], { w: 0.85 });
    for (let k = 1; k <= 5; k++) {
      const y = ty - k * rh;
      ls.path([V(x0, y, 0), V(x1, y, 0)], { w: 0.26 });
      bar(ls, x0 + 0.04, y + rh / 2, 0.3 + 0.3 * rng(), 0.5);
      const al = 0.16 + 0.2 * rng(); bar(ls, x1 - 0.04 - al, y + rh / 2, al, 0.62);
    }
    for (const x of [x0 + 0.78, x1 - 0.46]) ls.path([V(x, ty, 0), V(x, ty - 5 * rh, 0)], { w: 0.22 });
    const y = ty - 5 * rh - 0.05; ls.path([V(x0, y, 0), V(x1, y, 0)], { w: 0.85 });
    bar(ls, x0 + 0.04, y - 0.13, 0.3, 0.9); bar(ls, x1 - 0.5, y - 0.13, 0.46, 1.25);
    parts.push([led, ls]); sheet(led, w, h);
  }
  // ---------------------------------------------------------------- HRMS: a people record and the org chart behind it
  const hr = float(ctx.group(scene, ...pick(ctx.WIDE ? [-5.45, 1.35, 0.3, 0.36] : [-4.5, 1.35, 0.3, 0.36], [-0.3, 0.45, 0.4, 0.15])));
  {
    const ls = new LineSet(), w = 1.8, h = 1.15, x0 = -w / 2 + 0.16;
    ls.path(rrPts(w, h, 0.09), { closed: true, w: 1.0 });
    const c = V(x0 + 0.24, 0.12, 0);
    ls.path(circlePts(c, 0.26, 30, "z"), { closed: true, w: 0.55 });
    ls.path(circlePts(c.clone().add(V(0, 0.07, 0)), 0.095, 18, "z"), { closed: true, w: 1.0 });
    ls.path(circlePts(c.clone().add(V(0, -0.24, 0)), 0.2, 14, "z", 0.42, Math.PI - 0.42), { w: 1.0 });
    bar(ls, x0 + 0.62, 0.27, 0.66, 1.1); bar(ls, x0 + 0.62, 0.13, 0.44, 0.5); bar(ls, x0 + 0.62, 0.01, 0.56, 0.5);
    for (let k = 0; k < 3; k++) ls.path(rrPts(0.42, 0.15, 0.07, x0 + 0.21 + k * 0.5, -0.36, 0, 3), { closed: true, w: 0.7 });
    parts.push([hr, ls]); sheet(hr, w, h, rrPts(w, h, 0.09));
  }
  const org = float(ctx.group(scene, ...pick(ctx.WIDE ? [-2.55, 0.66, 1.3, 0.22] : [-2.0, 0.66, 1.3, 0.22], [1.8, 0.6, 0.5, -0.1])), 0.04);
  {
    const ls = new LineSet();
    const node = (x, y, s = 1) => { ls.path(rrPts(0.44 * s, 0.24 * s, 0.06 * s, x, y, 0, 3), { closed: true, w: 0.85 }); ls.path(circlePts(V(x - 0.12 * s, y, 0), 0.05 * s, 10, "z"), { closed: true, w: 0.8 }); bar(ls, x - 0.03 * s, y, 0.17 * s, 0.6); };
    node(0, 0.5, 1.15);
    ls.path([V(0, 0.36, 0), V(0, 0.2, 0)], { w: 0.7 }); ls.path([V(-0.72, 0.2, 0), V(0.72, 0.2, 0)], { w: 0.7 });
    for (const x of [-0.72, 0, 0.72]) { ls.path([V(x, 0.2, 0), V(x, 0.07, 0)], { w: 0.7 }); node(x, -0.05); }
    ls.path([V(0.72, -0.17, 0), V(0.72, -0.3, 0)], { w: 0.6 }); ls.path([V(0.4, -0.3, 0), V(1.04, -0.3, 0)], { w: 0.6 });
    for (const x of [0.4, 1.04]) { ls.path([V(x, -0.3, 0), V(x, -0.4, 0)], { w: 0.6 }); node(x, -0.5, 0.8); }
    parts.push([org, ls]);
  }

  // ---------------------------------------------------------------- the model: rings turning around a core
  const C = pick(V(0.35, 2.7, 0), V(0.1, 2.65, 0.2)), CR = pick(1.42, 1.12);
  const core = ctx.group(scene, C.x, C.y, C.z); core.rotation.z = 0.3; core.scale.setScalar(pick(1.22, 0.95));
  const spins = [0, 1, 2, 3].map(() => { const g = new THREE.Group(); core.add(g); return g; });
  {
    [0.6, 0.86, 1.12].forEach((R, i) => {
      const ls = new LineSet(), m = new THREE.Matrix4().makeRotationX(1.2 + i * 0.5).multiply(new THREE.Matrix4().makeRotationY(i * 0.9));
      ls.path(circlePts(V(), R, 64, "z"), { closed: true, w: 0.75 - i * 0.14, m, ...(i === 2 ? { dash: 0.2, gap: 0.12 } : {}) });
      for (let k = 0; k < 3 + i; k++) { const an = (k / (3 + i)) * TAU + i; ls.path(circlePts(V(Math.cos(an) * R, Math.sin(an) * R, 0), 0.045, 8, "z"), { closed: true, w: 1.1, m }); }
      parts.push([spins[i], ls]);
    });
    const ls = new LineSet(); ls.edges(new THREE.IcosahedronGeometry(0.34, 0), { w: 0.9, angle: 1 });
    ls.edges(new THREE.IcosahedronGeometry(0.17, 0), { w: 0.6, angle: 1 });
    parts.push([spins[3], ls]);
  }

  // ---------------------------------------------------------------- the agent: four steps, each ticked off
  const wf = float(ctx.group(scene, ...pick(ctx.WIDE ? [4.75, 2.7, 0.3, -0.3] : [3.7, 2.7, 0.3, -0.3], [2.45, 3.55, 0.3, -0.2])), 0.04); wf.scale.setScalar(pick(1, 0.72));
  const CW = 2.3, CHh = 0.62, cardY = [1.41, 0.47, -0.47, -1.41], boxX = -CW / 2 + 0.3;
  const ticks = [];
  {
    const ls = new LineSet();
    cardY.forEach((y, i) => {
      ls.path(rrPts(CW, CHh, 0.1, 0, y, 0), { closed: true, w: 1.0 });
      ls.path(rrPts(0.22, 0.22, 0.04, boxX, y, 0, 2), { closed: true, w: 0.95 });
      bar(ls, boxX + 0.3, y + 0.08, 0.78 + 0.25 * rng(), 0.95); bar(ls, boxX + 0.3, y - 0.09, 0.5 + 0.3 * rng(), 0.45);
      const ix = CW / 2 - 0.36;
      if (i === 0) { ls.path(circlePts(V(ix - 0.03, y + 0.03, 0), 0.105, 18, "z"), { closed: true, w: 0.95 }); ls.path([V(ix + 0.045, y - 0.045, 0), V(ix + 0.14, y - 0.14, 0)], { w: 1.1 }); }
      if (i === 1) { const p = [V(ix - 0.12, y - 0.09, 0), V(ix + 0.12, y - 0.09, 0), V(ix, y + 0.11, 0)]; p.forEach((q, k) => { ls.path(circlePts(q, 0.04, 8, "z"), { closed: true, w: 1.0 }); ls.path([q.clone().lerp(p[(k + 1) % 3], 0.24), q.clone().lerp(p[(k + 1) % 3], 0.76)], { w: 0.7 }); }); }
      if (i === 2) { ls.path(rectPts(0.26, 0.24, ix, y), { closed: true, w: 0.9 }); ls.path([V(ix - 0.13, y + 0.04, 0), V(ix + 0.13, y + 0.04, 0)], { w: 0.6 }); ls.path([V(ix - 0.03, y + 0.12, 0), V(ix - 0.03, y - 0.12, 0)], { w: 0.6 }); ls.path([V(ix - 0.13, y - 0.04, 0), V(ix + 0.13, y - 0.04, 0)], { w: 0.4 }); }
      if (i === 3) { ls.path([V(ix - 0.15, y - 0.01, 0), V(ix + 0.16, y + 0.12, 0), V(ix + 0.03, y - 0.15, 0), V(ix - 0.02, y - 0.05, 0)], { closed: true, w: 0.95 }); ls.path([V(ix - 0.02, y - 0.05, 0), V(ix + 0.16, y + 0.12, 0)], { w: 0.6 }); }
      if (i < 3) { const ya = y - CHh / 2 - 0.05, yb = cardY[i + 1] + CHh / 2 + 0.05; ls.path([V(boxX, ya, 0), V(boxX, yb, 0)], { w: 0.7, pulse: 2 }); arrowHead(ls, V(boxX, yb, 0), V(0, -1, 0), 0.07, { w: 0.9 }); }
      const tk = new LineSet(); tk.path(tickPts(boxX, y, 0.19, 0.004), { w: 2.0 });
      ticks.push(ctx.accent(tk, wf, LW * 1.35));
      const m = new THREE.Mesh(polyGeo(rrPts(CW, CHh, 0.1)), sheetMat); m.position.set(0, y, -0.012); wf.add(m); sheets.push(m);
    });
    ls.lam = 1.2;
    parts.push([wf, ls]);
  }
  const done = new LineSet();
  { const c = V(CW / 2 - 0.1, cardY[3] - 0.52, 0.004); done.path(circlePts(c, 0.2, 30, "z", Math.PI / 2, Math.PI / 2 + TAU), { w: 1.6, u0: 0, u1: 0.7 }); done.path(tickPts(c.x, c.y, 0.2, 0.004), { w: 2.0, u0: 0.6, u1: 1 }); ctx.accent(done, wf, LW * 1.3); }

  // ---------------------------------------------------------------- retrieval streams and tool calls
  scene.updateMatrixWorld(true);
  const flows = [], anchors: any = {};
  {
    const ls = new LineSet();
    const W = (G, x, y) => G.localToWorld(V(x, y, 0.01));
    anchors.clause = W(doc, DW / 2 - 0.12, clauseY);
    const ins = [[anchors.clause, 0.5], [W(led, 0.8, -0.2), 0.9], [W(hr, 0.9, 0.1), -0.5], [W(org, 0.5, 0.62), -0.9]];
    ins.forEach(([p, lift], i) => {
      const dir = p.clone().sub(C).normalize(), end = C.clone().addScaledVector(dir, CR);
      const pts = bezier2(p, p.clone().lerp(end, 0.5).add(V(0, lift, 0.5)), end, 26);
      ls.path(pts, { w: i === 0 ? 0.6 : 0.42, pulse: 2, dash: 0.13, gap: 0.09 }); flows.push(new Poly(pts));
    });
    anchors.box = cardY.map((y) => W(wf, boxX, y));
    cardY.forEach((y, i) => {
      const p = W(wf, -CW / 2 - 0.05, y), dir = p.clone().sub(C).normalize(), st = C.clone().addScaledVector(dir, CR);
      const pts = bezier2(st, st.clone().lerp(p, 0.5).add(V(0, (i - 1.5) * -0.22, 0.45)), p, 22);
      ls.path(pts, { w: i === 0 ? 0.6 : 0.4, pulse: -2, dash: 0.13, gap: 0.09 }); flows.push(new Poly(pts));
      arrowHead(ls, p, pts[pts.length - 1].clone().sub(pts[pts.length - 3]), 0.09, { w: 0.9 });
    });
    ls.lam = 2.0;
    parts.push([null, ls]);
  }
  const io = (x, a, b) => easeInOutCubic(ramp(a, b, x));
  const TK = [1.95, 2.4, 2.85, 3.3]; // the moment each step is ticked

  let blk = null;
  return {
    label: "ENTERPRISE AI", cam: [V(-0.6, 2.75, 12.7), V(0, 2.5, 0)], floor: [0.5, 0, 0],
    pose(l, t, a) {
      for (const f of floats) f.G.position.y = f.y + f.amp * Math.sin(a * 4 + f.ph);
      spins[0].rotation.z = a * 3; spins[1].rotation.z = -a * 2; spins[2].rotation.z = a; spins[3].rotation.set(a * 2, a * 3, 0);
      setBody(sheetMat, sheets, sstep(0.58, 0.95, l) * (1 - sstep(3.62, 3.9, l)));
      const out = easeInCubic(ramp(3.6, 3.95, l));
      hi.set(easeOutCubic(ramp(0.85, 1.35, l)), out, 0.85 + 0.15 * Math.sin(a * 70));
      ticks.forEach((tk, i) => tk.set(easeOutCubic(ramp(TK[i] - 0.05, TK[i] + 0.22, l)), out, 1));
      done.set(easeOutCubic(ramp(3.3, 3.75, l)), easeInCubic(ramp(3.8, 4.0, l)), 1);
    },
    post(l) {
      // search beam reading down the contract until it finds the clause
      beam.begin();
      const g = sstep(0.5, 0.65, l) * (1 - sstep(1.05, 1.3, l));
      if (g > 0.001) {
        const y = lerp(DH / 2 - 0.1, clauseY, easeInOutCubic(ramp(0.5, 1.1, l)));
        for (let k = 0; k < 3; k++) beam.seg(doc.localToWorld(V(-DW / 2 - 0.08, y + k * 0.05, 0.01)), doc.localToWorld(V(DW / 2 + 0.08, y + k * 0.05, 0.01)), g * [2.0, 0.6, 0.25][k]);
      }
      beam.end();
    },
    blocks(NS, r) { const bb = new BlockBuilder(); for (const [obj, ls] of parts) bb.add(ls, obj); const full = bb.build(NS * 2, r); this.used = bb.used; blk = full.split(); return blk; },
    style: () => ({ gain: 1 }),
    shape(N, r) {
      return shapeFromBlocks(N, r, blk, { frac: 0.55, amp: 0.5, extra: (s) => {
        flows.forEach((poly) => { // chunks streaming along the flows
          const n = Math.round(N * 0.02), ph = new Float32Array(n), jit = new Float32Array(n * 3);
          for (let i = 0; i < n; i++) { ph[i] = r(); for (let k = 0; k < 3; k++) jit[i * 3 + k] = (r() - 0.5) * 0.06; }
          s.hook(s.add(new Float32Array(n * 3), 0.6), (t, k, out) => { poly.at(fract(ph[k] + (t * 7) / DURATION), out); out.x += jit[k * 3]; out.y += jit[k * 3 + 1]; out.z += jit[k * 3 + 2]; });
        });
      } });
    },
    sig(l) {
      if (l < 1.1) return anchors.clause.clone();
      if (l < 1.6) return flows[0].at(io(l, 1.1, 1.6), V());
      if (l < TK[0]) return flows[4].at(io(l, 1.6, TK[0] - 0.08), V()).lerp(anchors.box[0], sstep(TK[0] - 0.12, TK[0], l));
      for (let i = 0; i < 3; i++) if (l < TK[i + 1]) return anchors.box[i].clone().lerp(anchors.box[i + 1], io(l, TK[i] + 0.12, TK[i + 1]));
      return anchors.box[3].clone();
    },
  };
}
