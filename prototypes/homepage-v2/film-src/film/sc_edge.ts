// @ts-nocheck
/**
 * 03 Edge AI — compress, deploy, update.
 * A full model shrinks onto a chip; from the chip it is deployed along board traces to the devices that run it
 * on site: a warehouse robot, a handheld scanner, a site camera and a sensor gateway.
 */
import * as THREE from "three";
import {
  DURATION, TAU, V, clamp, lerp, sstep, ramp, easeOutCubic, easeInCubic, easeInOutCubic, fract,
  circlePts, LineSet, Poly, BlockBuilder, rectPts, rrPts, shapeFromBlocks, cylZ,
} from "./util";

export function buildEdge(ctx) {
  const { scene, LW, bodyMat, setBody, rng, pick } = ctx;
  const parts = [], bodies = [];
  const mat = bodyMat(0.014, 0.35, 0.09, 0.42), dmat = bodyMat(0.02, 0.4, 0.08, 0.62);
  const solid = (parent, geo, m = dmat) => { const me = new THREE.Mesh(geo, m); parent.add(me); bodies.push(me); return me; };

  // ---------------------------------------------------------------- devices (world positions; traces are routed to them)
  const DEV = pick([V(3.0, 0, 2.1), V(-3.7, 0, 1.7), V(4.2, 0, -1.7), V(-2.2, 0, -3.3)], [V(1.7, 0, 1.3), V(-2.4, 0, 1.2), V(2.6, 0, -2.8), V(-2.0, 0, -4.2)]);
  const GC = pick(V(-0.3, 0, 0.1), V(-0.1, 0, -0.3));
  const G = ctx.group(scene, GC.x, 0, GC.z, 0.35); G.updateMatrixWorld(true);
  const MK = DEV.map((d) => { const v = V(GC.x - d.x, 0, GC.z - d.z).normalize(); return d.clone().addScaledVector(v, pick(1.05, 0.95)); }); // where each device's own chip sits, on the side facing the board
  const a = 1.25, ls = new LineSet();
  {
    const pkg = new THREE.BoxGeometry(2.5, 0.22, 2.5).translate(0, 0.11, 0), die = new THREE.BoxGeometry(1.36, 0.1, 1.36).translate(0, 0.27, 0);
    ls.edges(pkg, { w: 1 }); ls.edges(die, { w: 1 }); solid(G, pkg, mat); solid(G, die, mat);
    ls.path(rectPts(2.18, 2.18).map((p) => V(p.x, 0.222, p.y)), { closed: true, w: 0.4 });
    for (let k = 1; k < 5; k++) { const x = -0.68 + k * 0.272; ls.path([V(x, 0.322, -0.68), V(x, 0.322, 0.68)], { w: 0.28 }); ls.path([V(-0.68, 0.322, x), V(0.68, 0.322, x)], { w: 0.28 }); }
    ls.path(circlePts(V(-0.9, 0.222, 0.9), 0.08, 14), { closed: true, w: 0.8 });
  }
  const traces = [], trunk = [];
  {
    const sides = [[V(1, 0, 0), V(0, 0, 1)], [V(0, 0, 1), V(-1, 0, 0)], [V(-1, 0, 0), V(0, 0, -1)], [V(0, 0, -1), V(1, 0, 0)]];
    const NP = 10, pitch = 2.1 / (NP - 1);
    // which side faces which device
    const devL = MK.map((d) => G.worldToLocal(d.clone()));
    const sideOf = devL.map((d) => { let best = 0, bv = -1e9; sides.forEach(([n], i) => { const v = n.dot(d); if (v > bv) { bv = v; best = i; } }); return best; });
    sides.forEach(([d, tau], si) => {
      const di = sideOf.indexOf(si);
      for (let i = 0; i < NP; i++) {
        const o = (i - (NP - 1) / 2) * pitch;
        const p0 = d.clone().multiplyScalar(a).addScaledVector(tau, o).setY(0.05), pin = d.clone().multiplyScalar(a + 0.26).addScaledVector(tau, o).setY(0.05);
        ls.path([p0.clone().addScaledVector(tau, -0.045), pin.clone().addScaledVector(tau, -0.045), pin.clone().addScaledVector(tau, 0.045), p0.clone().addScaledVector(tau, 0.045)], { w: 0.8 });
        const st = pin.clone().setY(0.012);
        let pts;
        const isTrunk = di >= 0 && (i === 4 || i === 5);
        if (isTrunk) { // 45° routing to the device
          const tg = devL[di].clone().setY(0.012).addScaledVector(tau, (i - 4.5) * 0.16), rel = tg.clone().sub(st), du = rel.dot(d), dv = rel.dot(tau), l1 = Math.max(0.3, (du - Math.abs(dv)) * 0.45);
          const p1 = st.clone().addScaledVector(d, l1), p2 = p1.clone().addScaledVector(d, Math.abs(dv)).addScaledVector(tau, dv);
          pts = [st, p1, p2, tg];
        } else {
          const s = i < NP / 2 ? -1 : 1, j = i < NP / 2 ? NP / 2 - 1 - i : i - NP / 2;
          const l1 = 0.4 + (NP / 2 - 1 - j) * 0.28, l2 = 0.9 + j * 0.42 + (si % 2) * 0.4, l3 = 0.8 + rng() * 2.4 + (j % 3) * 0.4;
          const diag = d.clone().addScaledVector(tau, s).normalize();
          const p1 = st.clone().addScaledVector(d, l1), p2 = p1.clone().addScaledVector(diag, l2), p3 = p2.clone().addScaledVector(d, l3);
          pts = [st, p1, p2, p3];
          if (rng() < 0.35) { const p4 = p3.clone().addScaledVector(d.clone().addScaledVector(tau, -s).normalize(), 0.6 + rng()); pts.push(p4, p4.clone().addScaledVector(d, 0.6 + rng() * 1.2)); }
        }
        const poly = new Poly(pts);
        ls.path(pts, { w: isTrunk ? (ctx.WIDE || ctx.SOFT ? 0.8 : 1.0) : ctx.WIDE || ctx.SOFT ? 0.22 : 0.55, pulse: isTrunk ? 2 : i % 2 ? 1 : -1 }); // edge-to-edge white film: the board traces sit well behind the devices
        const end = pts[pts.length - 1];
        if (!isTrunk) ls.path(circlePts(end, 0.07, 10), { closed: true, w: ctx.WIDE || ctx.SOFT ? 0.45 : 0.9 });
        traces.push(poly);
        if (isTrunk && i === 4) trunk[di] = poly;
      }
    });
    ls.lam = 2.4;
  }
  parts.push([G, ls]);

  // ---------------------------------------------------------------- the model, before and after compression
  // tall frame: the model starts at the top of the picture and comes all the way down to the chip
  const NY0 = pick(2.5, 4.3), NS0 = pick(1.05, 0.75), NT1 = 1.9, NX0 = 0;
  const nn = new THREE.Group(); G.add(nn);
  {
    const ml = new LineSet(), layers = [4, 6, 6, 3], xs = [-0.96, -0.32, 0.32, 0.96], pos = [];
    layers.forEach((n, li) => { pos.push([]); for (let k = 0; k < n; k++) { const p = V(xs[li], (k - (n - 1) / 2) * 0.3, 0); pos[li].push(p); ml.path(circlePts(p, 0.07, 12, "z"), { closed: true, w: 1.0 }); } });
    for (let li = 0; li < 3; li++) for (const p of pos[li]) for (const q of pos[li + 1]) { const d = q.clone().sub(p).normalize(); ml.path([p.clone().addScaledVector(d, 0.08), q.clone().addScaledVector(d, -0.08)], { w: 0.2 + 0.12 * rng(), pulse: rng() < 0.2 ? 2 : 0 }); }
    ml.path(rrPts(2.5, 2.1, 0.14), { closed: true, w: 0.5, dash: 0.14, gap: 0.1 });
    ml.lam = 1.4;
    parts.push([nn, ml]);
  }
  const nnS = (l) => lerp(NS0, 0.5, easeInOutCubic(ramp(0.95, NT1, l))), nnY = (l) => lerp(NY0, 1.2, easeInOutCubic(ramp(0.95, NT1, l)));
  const funnel = ctx.dyn(8, LW);

  // ---------------------------------------------------------------- devices
  const devG = DEV.map((p) => ctx.group(scene, p.x, 0, p.z));
  const marker = (l2, x = 0, z = 0) => { l2.path(rectPts(0.3, 0.3).map((p) => V(x + p.x, 0.014, z + p.y)), { closed: true, w: 1.0 }); for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { l2.path([V(x + s * 0.15, 0.014, z + k * 0.09), V(x + s * 0.21, 0.014, z + k * 0.09)], { w: 0.8 }); l2.path([V(x + k * 0.09, 0.014, z + s * 0.15), V(x + k * 0.09, 0.014, z + s * 0.21)], { w: 0.8 }); } };
  { // warehouse robot carrying a shelf pod
    const g = ctx.group(devG[0], 0, 0, 0, 0.5), l2 = new LineSet();
    const body = new THREE.BoxGeometry(1.3, 0.22, 0.95).translate(0, 0.21, 0), lid = new THREE.CylinderGeometry(0.13, 0.13, 0.1, 14).translate(0.5, 0.37, 0);
    l2.edges(body, { w: 1.0 }); solid(g, body); l2.edges(lid, { w: 0.9, angle: 40 }); solid(g, lid);
    for (const sx of [-0.42, 0.42]) for (const sz of [-0.475, 0.475]) { l2.path(circlePts(V(sx, 0.12, sz), 0.12, 14, "z"), { closed: true, w: 0.9 }); l2.path(circlePts(V(sx, 0.12, sz), 0.04, 6, "z"), { closed: true, w: 0.7 }); }
    l2.path([V(0.65, 0.2, -0.3), V(0.65, 0.2, 0.3)], { w: 1.2 });
    const px = 0.44, pz = 0.36, y0 = 0.36, y1 = 1.62;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) l2.path([V(-0.12 + sx * px, y0, sz * pz), V(-0.12 + sx * px, y1, sz * pz)], { w: 0.95 });
    for (const y of [y0 + 0.04, 0.8, 1.22, y1]) l2.path(rectPts(px * 2, pz * 2).map((q2) => V(-0.12 + q2.x, y, q2.y)), { closed: true, w: 0.8 });
    for (const [bx, by, bw, bh] of [[-0.3, 0.4, 0.36, 0.26], [0.12, 0.4, 0.3, 0.2], [-0.2, 0.8, 0.44, 0.24], [-0.36, 1.22, 0.3, 0.22], [0.06, 1.22, 0.34, 0.28]]) { const b = new THREE.BoxGeometry(bw, bh, 0.5).translate(-0.12 + bx + bw / 2 - 0.08, by + bh / 2, 0); l2.edges(b, { w: 0.6 }); solid(g, b); }
    for (let k = 0; k < 4; k++) l2.path([V(1.0 + k * 0.42, 0.014, 0), V(1.22 + k * 0.42, 0.014, 0)], { w: 0.7 });
    l2.path([V(2.5, 0.014, -0.12), V(2.68, 0.014, 0), V(2.5, 0.014, 0.12)], { w: 0.9 });
    parts.push([g, l2]);
    const m = new LineSet(); marker(m, MK[0].x, MK[0].z); parts.push([null, m]);
  }
  const drone = new THREE.Group();
  { // inventory drone reading a parcel label
    const g = ctx.group(devG[1], 0, 0, 0, 0.45), l2 = new LineSet();
    const box = new THREE.BoxGeometry(0.95, 0.56, 0.7).translate(0, 0.28, 0); l2.edges(box, { w: 1.0 }); solid(g, box);
    l2.path([V(0, 0.56, -0.35), V(0, 0.56, 0.35)], { w: 0.5 });
    l2.path(rectPts(0.4, 0.26).map((p) => V(-0.18 + p.x, 0.562, 0.02 + p.y)), { closed: true, w: 0.6 });
    for (let k = 0; k < 8; k++) l2.path([V(-0.33 + k * 0.045, 0.562, -0.07), V(-0.33 + k * 0.045, 0.562, 0.11)], { w: [1.1, 0.5, 0.9, 0.5, 1.2, 0.6, 1.0, 0.7][k] });
    drone.position.set(0, 2.0, 0); g.add(drone);
    const l3 = new LineSet(), body = new THREE.BoxGeometry(0.46, 0.13, 0.3); l3.edges(body, { w: 1.0 }); solid(drone, body);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const c = V(sx * 0.52, 0.05, sz * 0.42);
      l3.path([V(sx * 0.2, 0.02, sz * 0.13), c], { w: 1.0 });
      l3.path(circlePts(c.clone().setY(0.1), 0.27, 26), { closed: true, w: 0.85 }); l3.path(circlePts(c.clone().setY(0.1), 0.04, 8), { closed: true, w: 0.9 });
      l3.path([c, c.clone().setY(0.1)], { w: 0.9 });
    }
    for (const sz of [-1, 1]) { l3.path([V(-0.2, -0.06, sz * 0.13), V(-0.26, -0.24, sz * 0.2)], { w: 0.7 }); l3.path([V(0.2, -0.06, sz * 0.13), V(0.26, -0.24, sz * 0.2)], { w: 0.7 }); l3.path([V(-0.32, -0.24, sz * 0.2), V(0.32, -0.24, sz * 0.2)], { w: 0.8 }); }
    l3.path(circlePts(V(0, -0.11, 0), 0.06, 10, "z"), { closed: true, w: 0.9 });
    parts.push([g, l2]); parts.push([drone, l3]);
    const m = new LineSet(); marker(m, MK[1].x, MK[1].z); parts.push([null, m]);
  }
  { // site camera on a mast
    const g = ctx.group(devG[2], 0, 0, 0, -0.5), l2 = new LineSet();
    for (const s of [-1, 1]) l2.path([V(s * 0.05, 0.01, 0), V(s * 0.05, 2.4, 0)], { w: 0.85 });
    l2.path(circlePts(V(0, 0.012, 0), 0.26, 22), { closed: true, w: 0.8 });
    l2.path([V(0, 2.4, 0), V(-0.55, 2.4, 0)], { w: 0.9 }); l2.path([V(0, 2.05, 0), V(-0.4, 2.4, 0)], { w: 0.5 });
    const cg = new THREE.Group(); cg.position.set(-0.55, 2.24, 0); cg.rotation.z = 0.42; g.add(cg);
    const body = new THREE.BoxGeometry(0.82, 0.3, 0.32).translate(-0.2, 0, 0), l3 = new LineSet(); l3.edges(body, { w: 1.0 }); solid(cg, body);
    l3.path(circlePts(V(-0.612, 0, 0), 0.1, 14, "x"), { closed: true, w: 1.0 }); l3.path(circlePts(V(-0.612, 0, 0), 0.05, 10, "x"), { closed: true, w: 0.8 });
    l3.path([V(0.21, 0.17, -0.18), V(-0.72, 0.17, -0.18), V(-0.72, 0.17, 0.18), V(0.21, 0.17, 0.18)], { w: 0.7 });
    parts.push([g, l2]); parts.push([cg, l3]);
    const m = new LineSet(); marker(m, MK[2].x, MK[2].z); parts.push([null, m]);
  }
  { // sensor gateway with antennas
    const g = ctx.group(devG[3], 0, 0, 0, 0.3), l2 = new LineSet();
    const box = new THREE.BoxGeometry(1.05, 0.3, 0.7).translate(0, 0.15, 0); l2.edges(box, { w: 1.0 }); solid(g, box);
    for (const sx of [-0.36, 0.36]) { l2.path([V(sx, 0.3, -0.2), V(sx + (sx > 0 ? 0.12 : -0.12), 1.15, -0.2)], { w: 0.9 }); l2.path(circlePts(V(sx + (sx > 0 ? 0.12 : -0.12), 1.15, -0.2), 0.04, 8, "z"), { closed: true, w: 0.9 }); }
    for (let k = 0; k < 4; k++) l2.path(circlePts(V(-0.3 + k * 0.2, 0.15, 0.352), 0.03, 8, "z"), { closed: true, w: 0.8 });
    for (let k = 1; k <= 3; k++) l2.path(circlePts(V(0, 1.15, -0.2), 0.2 + k * 0.17, 16, "z", Math.PI * 0.25, Math.PI * 0.75), { w: 0.75 - k * 0.14 });
    parts.push([g, l2]);
    const m = new LineSet(); marker(m, MK[3].x, MK[3].z); parts.push([null, m]);
  }
  scene.updateMatrixWorld(true);
  const beam = ctx.dyn(16, LW * 1.2), pings = ctx.dyn(4 * 2 * 26, LW), lidar = ctx.dyn(26, LW);
  const devEnd = trunk.map((p) => p.at(1, V()).applyMatrix4(G.matrixWorld));
  const chipTop = V(0, 0.36, 0).applyMatrix4(G.matrixWorld);
  const nnW = (l) => V(NX0 * (1 - easeInOutCubic(ramp(0.95, NT1, l))), nnY(l), 0).applyMatrix4(G.matrixWorld);
  const io = (x, a0, b0) => easeInOutCubic(ramp(a0, b0, x));
  const FIRE = [3.0, 2.75, 2.9, 2.6]; // when the deployed model first runs on each device

  let blk = null;
  return {
    label: "EDGE AI", camP: [V(0.4, 13.0, 9.0), V(0, 3.0, -5.5)], camB: [V(1.9, 7.85, 11.0), V(0.25, 1.2, 0.2)], cam: [V(1.9, 7.4, 11.0), V(0.25, 0.75, 0.2)], floor: [0.35, 0.4],
    pose(l, t, aa) {
      nn.position.set(NX0 * (1 - easeInOutCubic(ramp(0.95, NT1, l))), nnY(l), 0); nn.scale.setScalar(nnS(l));
      nn.rotation.set(pick(-0.42, -0.75), -0.35 + 0.1 * Math.sin(aa * 3), 0);
      drone.position.y = 2.0 + 0.09 * Math.sin(aa * 6); drone.rotation.set(0.05 * Math.sin(aa * 5), 0.25 * Math.sin(aa * 2), 0.05 * Math.sin(aa * 7 + 1));
      setBody(mat, bodies.filter((b) => b.material === mat), sstep(0.58, 0.95, l) * (1 - sstep(3.62, 3.9, l)));
      setBody(dmat, bodies.filter((b) => b.material === dmat), sstep(0.58, 0.95, l) * (1 - sstep(3.62, 3.9, l)));
    },
    post(l, t, aa) {
      const vis = sstep(0.6, 0.9, l) * (1 - sstep(3.6, 3.9, l));
      // compression funnel from the model down to the die
      funnel.begin();
      const fI = vis * sstep(0.8, 1.0, l) * (1 - sstep(NT1 + 0.2, NT1 + 0.6, l));
      if (fI > 0.001) for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) funnel.seg(nn.localToWorld(V(sx * 1.25, sy * 1.05, 0)), G.localToWorld(V(sx * 0.68, 0.33, sy * 0.68)), 0.55 * fI, 0.15 * fI);
      funnel.end();
      // the drone reads the label: a scan line across it, and its rotors turning
      beam.begin();
      if (vis > 0.001) {
        const g = devG[1].children[0], from = drone.localToWorld(V(0, -0.14, 0)), z = 0.02 + 0.11 * Math.sin(aa * 56);
        const p0 = g.localToWorld(V(-0.4, 0.565, z)), p1 = g.localToWorld(V(0.06, 0.565, z));
        beam.seg(p0, p1, 2.2 * vis); beam.seg(from, p0, 0.5 * vis, 0.2 * vis); beam.seg(from, p1, 0.5 * vis, 0.2 * vis);
        let k = 0; for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const an = aa * 175 * (sx * sz) + k++, c = V(sx * 0.52, 0.1, sz * 0.42); for (const o of [0, Math.PI / 2]) beam.seg(drone.localToWorld(V(c.x + Math.cos(an + o) * 0.25, 0.1, c.z + Math.sin(an + o) * 0.25)), drone.localToWorld(V(c.x - Math.cos(an + o) * 0.25, 0.1, c.z - Math.sin(an + o) * 0.25)), 0.55 * vis); }
      }
      beam.end();
      // rotating lidar sweep on the robot
      lidar.begin();
      if (vis > 0.001) { const g = devG[0].children[0], c = g.localToWorld(V(0.5, 0.43, 0)), a0 = aa * 14; let prev = null; for (let k = 0; k <= 24; k++) { const an = a0 - (k / 24) * 2.2, q = c.clone().add(V(Math.cos(an) * 1.05, 0, Math.sin(an) * 1.05)); if (prev) lidar.seg(prev, q, 1.5 * vis * Math.pow(1 - k / 24, 2)); prev = q; } }
      lidar.end();
      // on-device inference: rings on the floor as each device starts running the model
      pings.begin();
      devEnd.forEach((p, i) => {
        const g = sstep(FIRE[i], FIRE[i] + 0.1, l) * (1 - sstep(3.65, 3.95, l));
        if (g < 0.001) return;
        for (let ring = 0; ring < 2; ring++) { const ph = fract((l - FIRE[i]) * 1.1 + ring * 0.5), rad = 0.24 + ph * 0.95, I = 1.5 * (1 - ph) * (1 - ph) * g; let prev = null; for (let k = 0; k <= 24; k++) { const an = (k / 24) * TAU, q = V(p.x + Math.cos(an) * rad, 0.02, p.z + Math.sin(an) * rad); if (prev) pings.seg(prev, q, I); prev = q; } }
      });
      pings.end();
    },
    blocks(NS, r) { const bb = new BlockBuilder(); for (const [obj, l2, g] of parts) bb.add(l2, obj, g ?? 1); const full = bb.build(NS * 2, r); this.used = bb.used; blk = full.split(); return blk; },
    style: () => ({ gain: 1 }),
    shape(N, r) {
      const M = G.matrixWorld;
      return shapeFromBlocks(N, r, blk, { frac: 0.5, amp: 0.5, floorAmp: 0.2, extra: (s) => { // packets streaming along the traces
        const n = Math.round(N * 0.24), tot = traces.reduce((x, p) => x + p.L, 0), ti = new Uint16Array(n), ph = new Float32Array(n);
        let k = 0; traces.forEach((p, i) => { const c = i === traces.length - 1 ? n - k : Math.round((n * p.L) / tot); for (let j = 0; j < c && k < n; j++, k++) { ti[k] = i; ph[k] = r(); } });
        s.hook(s.add(new Float32Array(n * 3), 0.5), (t, kk, out) => { const p = traces[ti[kk]], f = fract(ph[kk] + ((ti[kk] % 2 ? 1 : -1) * Math.max(1, Math.round(16.8 / Math.max(2.4, p.L))) * t) / DURATION); p.at(f, out); out.applyMatrix4(M); });
      } });
    },
    sig(l) {
      if (l < NT1 + 0.05) return nnW(l);
      if (l < NT1 + 0.25) return nnW(l).lerp(chipTop, io(l, NT1 + 0.05, NT1 + 0.25));
      if (l < NT1 + 0.4) return chipTop.clone().lerp(trunk[0].at(0, V()).applyMatrix4(G.matrixWorld), io(l, NT1 + 0.25, NT1 + 0.4));
      if (l < FIRE[0]) return trunk[0].at(io(l, NT1 + 0.4, FIRE[0]), V()).applyMatrix4(G.matrixWorld);
      return devEnd[0].clone();
    },
  };
}
