// @ts-nocheck
/**
 * 02 Computer Vision — detect, locate, inspect.
 * A vision camera over a production line boxes every item that passes and flags the one that fell over;
 * the same eyes recognise a clinical monitor on its stand.
 */
import * as THREE from "three";
import {
  DURATION, TAU, V, clamp, lerp, sstep, ramp, easeOutCubic, easeOutExpo, easeInCubic, easeInOutCubic, fract,
  circlePts, LineSet, BlockBuilder, rectPts, rrPts, tickPts, brackets2D, brackets3D, shapeFromBlocks, bezier2,
} from "./util";

const SPEED = 0.9, BY = 1.0, BZ = 0.55;

export function buildVision(ctx) {
  const { scene, LW, bodyMat, setBody, pick } = ctx;
  // tall frame: the line runs right across the picture and the camera stands near its middle
  const DX = pick(0, 1.3), BX0 = pick(-6.8, -7.4), BX1 = pick(2.6, 7.4), CAMX = -2.0 + DX, DET = -2.35 + DX;
  const X0 = [-5.6, -4.3, -3.0, -1.7, -0.4].map((x) => x + DX), LEGS = pick([-5.6, -3.6, -0.6, 1.0, 2.4], [-4.6, -2.6, 1.0, 2.8, 4.6]);
  const itemX = (i, l) => X0[i] + SPEED * (l - 2.5);
  const detAt = (i) => 2.5 + (DET - X0[i]) / SPEED; // local time at which item i is under the camera
  const parts = [], bodies = [];
  const mat = bodyMat(0.02, 0.35, 0.08, 0.7);
  const solid = (parent, geo) => { const m = new THREE.Mesh(geo, mat); parent.add(m); bodies.push(m); return m; };
  const st = new LineSet();

  // ---------------------------------------------------------------- the line
  for (const s of [-1, 1]) {
    st.path([V(BX0, BY, s * BZ), V(BX1, BY, s * BZ)], { w: 0.95 });
    st.path([V(BX0, BY - 0.16, s * BZ), V(BX1, BY - 0.16, s * BZ)], { w: 0.55 });
    for (const x of LEGS) { st.path([V(x, BY - 0.16, s * BZ), V(x, 0.01, s * BZ)], { w: 0.65 }); st.path([V(x - 0.16, 0.01, s * BZ), V(x + 0.16, 0.01, s * BZ)], { w: 0.65 }); }
    st.path(circlePts(V(BX1, BY - 0.08, s * BZ), 0.08, 14, "z"), { closed: true, w: 0.8 });
  }
  for (const x of LEGS) st.path([V(x, 0.45, -BZ), V(x, 0.45, BZ)], { w: 0.4 });
  st.path([V(BX1, BY, -BZ), V(BX1, BY, BZ)], { w: 0.8 });
  solid(scene, new THREE.BoxGeometry(BX1 - BX0, 0.14, BZ * 2).translate((BX0 + BX1) / 2, BY - 0.075, 0));
  const beltG = new THREE.Group(); scene.add(beltG);
  { const ls = new LineSet(); for (let x = BX0; x < BX1 - 0.3; x += 0.25) ls.path([V(x, BY + 0.004, -BZ), V(x, BY + 0.004, BZ)], { w: 0.3 }); parts.push([beltG, ls]); }

  // ---------------------------------------------------------------- the vision camera on its gantry
  const LENS = V(CAMX, 3.52, 0);
  {
    for (const s of [-1, 1]) { st.path([V(CAMX, 0.01, s * 1.05), V(CAMX, 4.35, s * 1.05)], { w: 0.85 }); st.path([V(CAMX + 0.12, 0.01, s * 1.05), V(CAMX + 0.12, 4.35, s * 1.05)], { w: 0.45 }); st.path([V(CAMX - 0.2, 0.01, s * 1.05), V(CAMX + 0.32, 0.01, s * 1.05)], { w: 0.7 }); }
    st.path([V(CAMX, 4.35, -1.05), V(CAMX, 4.35, 1.05)], { w: 0.85 }); st.path([V(CAMX + 0.12, 4.35, -1.05), V(CAMX + 0.12, 4.35, 1.05)], { w: 0.45 });
    st.path([V(CAMX, 4.2, -1.05), V(CAMX, 4.35, -0.85)], { w: 0.5 }); st.path([V(CAMX, 4.2, 1.05), V(CAMX, 4.35, 0.85)], { w: 0.5 });
    const body = new THREE.BoxGeometry(0.66, 0.42, 0.46).translate(CAMX, 4.0, 0), lens = new THREE.CylinderGeometry(0.15, 0.17, 0.26, 20).translate(CAMX, 3.66, 0);
    st.edges(body, { w: 1.0 }); st.edges(lens, { w: 0.9, angle: 40 }); solid(scene, body); solid(scene, lens);
    st.path([V(CAMX, 4.21, 0), V(CAMX, 4.35, 0)], { w: 0.9 });
    st.path(circlePts(V(CAMX, 3.5, 0), 0.34, 28), { closed: true, w: 0.85 }); st.path(circlePts(V(CAMX, 3.5, 0), 0.27, 24), { closed: true, w: 0.4 });
    st.path(circlePts(V(CAMX + 0.22, 4.0, 0.232), 0.03, 8, "z"), { closed: true, w: 1.0 });
    // field of view down to the belt
    const fx = 1.05, foot = [V(CAMX - fx, BY + 0.006, -BZ), V(CAMX + fx, BY + 0.006, -BZ), V(CAMX + fx, BY + 0.006, BZ), V(CAMX - fx, BY + 0.006, BZ)];
    for (const c of foot) st.path([LENS, c], { w: 0.42, dash: 0.12, gap: 0.09, pulse: 1 });
    st.path(foot, { closed: true, w: 0.75 });
  }
  const scanD = ctx.dyn(8, LW * 1.2);

  // ---------------------------------------------------------------- items on the belt
  const items = X0.map((x0, i) => {
    const G = new THREE.Group(); G.position.set(x0, BY, 0); scene.add(G);
    const ls = new LineSet(), bottle = i % 2 === 1, fallen = i === 3;
    let inner = G, hx, hy;
    if (!bottle) {
      const g = new THREE.BoxGeometry(0.66, 0.52, 0.56).translate(0, 0.26, 0); ls.edges(g, { w: 1.0 }); solid(G, g);
      ls.path([V(-0.33, 0.4, 0.281), V(0.33, 0.4, 0.281)], { w: 0.5 });
      ls.path(rectPts(0.3, 0.17, -0.07, 0.2, 0.281), { closed: true, w: 0.6 }); ls.path([V(-0.16, 0.2, 0.281), V(0.02, 0.2, 0.281)], { w: 0.5 });
      ls.path([V(0, 0.52, -0.28), V(0, 0.52, 0.28)], { w: 0.5 });
      hx = 0.4; hy = 0.33;
    } else {
      inner = new THREE.Group(); G.add(inner);
      if (fallen) { inner.rotation.z = -Math.PI / 2; inner.position.set(-0.36, 0.175, 0); inner.rotation.y = 0.0; }
      const b = new THREE.CylinderGeometry(0.17, 0.17, 0.44, 18).translate(0, 0.22, 0), sh = new THREE.CylinderGeometry(0.07, 0.17, 0.14, 18).translate(0, 0.51, 0), cap = new THREE.CylinderGeometry(0.085, 0.085, 0.11, 14).translate(0, 0.655, 0);
      for (const g of [b, sh, cap]) { ls.edges(g, { w: 0.95, angle: 40 }); solid(inner, g); }
      for (const s of [-1, 1]) { ls.path([V(s * 0.17, 0, 0), V(s * 0.17, 0.44, 0), V(s * 0.07, 0.58, 0), V(s * 0.085, 0.6, 0), V(s * 0.085, 0.71, 0)], { w: 0.9 }); }
      ls.path(circlePts(V(0, 0.16, 0), 0.172, 18, "y", 0.3, Math.PI - 0.3), { w: 0.45 }); ls.path(circlePts(V(0, 0.34, 0), 0.172, 18, "y", 0.3, Math.PI - 0.3), { w: 0.45 });
      hx = fallen ? 0.46 : 0.25; hy = fallen ? 0.24 : 0.42;
    }
    parts.push([inner, ls]);
    // detection: brackets locked to the item, and a tag carried above it
    const tagG = new THREE.Group(); tagG.position.y = hy; G.add(tagG);
    const br = new LineSet(); brackets3D(br, hx, hy, 0.34, 0.13, { w: fallen ? 1.5 : 1.15 });
    if (fallen) br.path(rectPts(hx * 2, hy * 2, 0, 0, 0.34), { closed: true, w: 0.7, dash: 0.07, gap: 0.05 });
    ctx.accent(br, tagG, LW * 1.15);
    const tg = new LineSet(), ty = hy * 2 + 0.38;
    tg.path([V(0, hy * 2 + 0.03, 0), V(0, ty - 0.11, 0)], { w: 0.8, u0: 0, u1: 0.3 });
    tg.path(rrPts(0.62, 0.22, 0.05, 0, ty, 0, 3), { closed: true, w: 1.0, u0: 0.25, u1: 0.8 });
    if (fallen) { tg.path([V(-0.24, ty - 0.055, 0), V(-0.13, ty + 0.055, 0)], { w: 1.9, u0: 0.7, u1: 1 }); tg.path([V(-0.24, ty + 0.055, 0), V(-0.13, ty - 0.055, 0)], { w: 1.9, u0: 0.7, u1: 1 }); }
    else tg.path(tickPts(-0.19, ty, 0.12), { w: 1.7, u0: 0.7, u1: 1 });
    tg.path([V(-0.05, ty, 0), V(0.22, ty, 0)], { w: 0.8, u0: 0.6, u1: 1 });
    const tagL = new THREE.Group(); G.add(tagL); ctx.accent(tg, tagL, LW * 1.1);
    return { G, tagG, br, tg, fallen, hy, at: detAt(i) };
  });

  // ---------------------------------------------------------------- inspect: the measured part
  const insp = ctx.group(scene, ...pick(ctx.WIDE ? [1.25, 4.15, 0.3, -0.1] : [0.85, 4.15, 0.3, -0.1], [-2.1, 3.9, 0.3, 0.1]));
  {
    const ls = new LineSet(), w = 1.9, h = 1.35;
    brackets2D(ls, w, h, 0.2, { w: 1.0 }); ls.path(rrPts(w - 0.16, h - 0.16, 0.06), { closed: true, w: 0.35, dash: 0.09, gap: 0.07 });
    const bx = -0.42, by = -0.5, s = 1.35; // enlarged bottle outline
    const prof = (sg) => [V(bx + sg * 0.17 * s, by, 0), V(bx + sg * 0.17 * s, by + 0.44 * s, 0), V(bx + sg * 0.07 * s, by + 0.58 * s, 0), V(bx + sg * 0.085 * s, by + 0.6 * s, 0), V(bx + sg * 0.085 * s, by + 0.71 * s, 0)];
    ls.path([...prof(-1), ...prof(1).reverse()], { closed: true, w: 1.0 });
    ls.path([V(bx - 0.085 * s, by + 0.6 * s, 0), V(bx + 0.085 * s, by + 0.6 * s, 0)], { w: 0.6 });
    // callipers: height and diameter
    const dx = bx + 0.42; ls.path([V(dx, by, 0), V(dx, by + 0.71 * s, 0)], { w: 0.7 }); for (const y of [by, by + 0.71 * s]) ls.path([V(dx - 0.06, y, 0), V(dx + 0.06, y, 0)], { w: 0.9 });
    ls.path(circlePts(V(bx, by + 0.655 * s, 0), 0.19, 22, "z"), { closed: true, w: 0.7, dash: 0.06, gap: 0.05 });
    for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) ls.path([V(bx + ax * 0.13, by + 0.655 * s + ay * 0.13, 0), V(bx + ax * 0.25, by + 0.655 * s + ay * 0.25, 0)], { w: 0.8 });
    for (let k = 0; k < 4; k++) { ls.path([V(0.22, 0.36 - k * 0.2, 0), V(0.22 + [0.52, 0.34, 0.46, 0.28][k], 0.36 - k * 0.2, 0)], { w: k === 0 ? 1.0 : 0.5 }); }
    ls.path(rectPts(0.5, 0.11, 0.47, -0.42), { closed: true, w: 0.6 }); ls.path([V(0.24, -0.42, 0), V(0.56, -0.42, 0)], { w: 1.3 });
    parts.push([insp, ls]);
  }

  // ---------------------------------------------------------------- clinical equipment: patient monitor, infusion pump, IV stand
  const MD = pick(ctx.WIDE ? V(4.9, 0, 0.5) : V(3.8, 0, 0.5), V(2.35, 0, -1.3)), MON = V(MD.x, 2.95, MD.z + 0.14);
  const med = ctx.group(scene, MD.x, 0, MD.z, -0.34);
  let screen;
  {
    const ls = new LineSet();
    for (let k = 0; k < 5; k++) { const an = (k / 5) * TAU + 0.3, p = V(Math.cos(an) * 0.6, 0.06, Math.sin(an) * 0.6); ls.path([V(0, 0.14, 0), p], { w: 0.8 }); ls.path(circlePts(p.clone().setY(0.06), 0.06, 10, "x"), { closed: true, w: 0.8 }); }
    for (const s of [-1, 1]) ls.path([V(s * 0.035, 0.14, 0), V(s * 0.035, 4.42, 0)], { w: 0.8 });
    ls.path([V(-0.42, 4.42, 0), V(0.42, 4.42, 0)], { w: 0.95 });
    for (const s of [-1, 1]) ls.path(circlePts(V(s * 0.42, 4.35, 0), 0.07, 10, "z", s > 0 ? -Math.PI / 2 : -Math.PI / 2, s > 0 ? Math.PI / 2 : Math.PI * 1.5).map((p) => p), { w: 0.8 });
    // IV bag and line
    ls.path(rrPts(0.46, 0.66, 0.12, -0.42, 3.9, 0.02), { closed: true, w: 0.95 }); ls.path([V(-0.62, 3.82, 0.02), V(-0.22, 3.82, 0.02)], { w: 0.5 });
    for (let k = 0; k < 3; k++) ls.path([V(-0.57, 3.7 - k * 0.1, 0.02), V(-0.5, 3.7 - k * 0.1, 0.02)], { w: 0.5 });
    ls.path(bezier2(V(-0.42, 3.57, 0.02), V(-0.5, 2.6, 0.5), V(-0.2, 1.95, 0.2), 16), { w: 0.6 });
    ls.path(rectPts(0.06, 0.16, -0.42, 3.42, 0.02), { closed: true, w: 0.7 });
    // monitor
    const mon = new THREE.BoxGeometry(1.42, 1.0, 0.22).translate(0, 2.95, 0.14); ls.edges(mon, { w: 1.0 }); solid(med, mon);
    ls.path(rrPts(1.2, 0.66, 0.05, 0, 3.06, 0.252), { closed: true, w: 0.75 });
    for (let k = 0; k < 4; k++) ls.path(circlePts(V(-0.5 + k * 0.2, 2.6, 0.252), 0.045, 10, "z"), { closed: true, w: 0.8 });
    ls.path(circlePts(V(0.48, 2.6, 0.252), 0.075, 14, "z"), { closed: true, w: 0.9 }); ls.path([V(0.48, 2.6, 0.252), V(0.53, 2.65, 0.252)], { w: 0.8 });
    for (let k = 0; k < 2; k++) { ls.path([V(0.3, 3.26 - k * 0.24, 0.252), V(0.52, 3.26 - k * 0.24, 0.252)], { w: 1.3 }); ls.path([V(0.3, 3.17 - k * 0.24, 0.252), V(0.43, 3.17 - k * 0.24, 0.252)], { w: 0.5 }); }
    ls.path([V(-0.52, 2.86, 0.252), V(0.2, 2.86, 0.252)], { w: 0.3, dash: 0.05, gap: 0.04 });
    // infusion pump
    const pump = new THREE.BoxGeometry(0.78, 0.46, 0.3).translate(0, 1.92, 0.17); ls.edges(pump, { w: 0.95 }); solid(med, pump);
    ls.path(rectPts(0.34, 0.2, -0.16, 1.98, 0.322), { closed: true, w: 0.7 }); ls.path([V(-0.28, 1.98, 0.322), V(-0.06, 1.98, 0.322)], { w: 0.9 });
    for (let k = 0; k < 3; k++) ls.path(circlePts(V(0.14 + k * 0.09, 2.03, 0.322), 0.03, 8, "z"), { closed: true, w: 0.8 });
    ls.path([V(0.1, 1.86, 0.322), V(0.34, 1.86, 0.322)], { w: 0.6 }); ls.path([V(-0.39, 1.78, 0.322), V(0.39, 1.78, 0.322)], { w: 0.4 });
    parts.push([med, ls]);
    screen = { x0: -0.54, x1: 0.2, y: 3.08, h: 0.2, z: 0.254 };
  }
  const ecg = ctx.dyn(64, LW * 1.25, {}, med);
  const mbr = new LineSet(); brackets3D(mbr, 0.86, 0.66, 0.2, 0.2, { w: 1.25 }, V(0, 2.95, 0.14));
  const mbrG = new THREE.Group(); mbrG.position.set(0, 2.95, 0.14); med.add(mbrG); { const g = new THREE.Group(); g.position.set(0, -2.95, -0.14); mbrG.add(g); ctx.accent(mbr, g, LW * 1.15); }
  const mtag = new LineSet();
  { const ty = 3.97, x = 0.12; mtag.path([V(0.52, 3.61, 0.34), V(0.52, ty - 0.11, 0.34)], { w: 0.8, u0: 0, u1: 0.3 }); mtag.path(rrPts(0.62, 0.22, 0.05, x + 0.4, ty, 0.34, 3), { closed: true, w: 1.0, u0: 0.25, u1: 0.8 }); mtag.path(tickPts(x + 0.21, ty, 0.12, 0.34), { w: 1.7, u0: 0.7, u1: 1 }); mtag.path([V(x + 0.35, ty, 0.34), V(x + 0.62, ty, 0.34)], { w: 0.8, u0: 0.6, u1: 1 }); ctx.accent(mtag, med, LW * 1.1); }
  const ping = ctx.dyn(60, LW);
  parts.push([null, st]);
  scene.updateMatrixWorld(true);
  const monW = med.localToWorld(V(0, 3.0, 0.26));
  const ecgY = (u) => 0.12 * Math.exp(-((u - 0.18) ** 2) / 0.002) - 0.18 * Math.exp(-((u - 0.34) ** 2) / 0.0004) + 1.0 * Math.exp(-((u - 0.39) ** 2) / 0.0005) - 0.3 * Math.exp(-((u - 0.44) ** 2) / 0.0005) + 0.22 * Math.exp(-((u - 0.64) ** 2) / 0.004);
  const io = (x, a, b) => easeInOutCubic(ramp(a, b, x));
  const itemTop = (i, l) => V(itemX(i, l), BY + items[i].hy, 0.3);

  let blk = null;
  return {
    label: "COMPUTER VISION", cam: [V(0.7, 3.2, 12.6), V(-0.3, 2.3, 0)], floor: [0.9, 0],
    pose(l, t, a) {
      beltG.position.x = fract((SPEED * (l + 20)) / 0.25) * 0.25;
      const vis = 1 - sstep(3.65, 3.95, l);
      items.forEach((it, i) => {
        it.G.position.x = itemX(i, l);
        const on = sstep(it.at, it.at + 0.12, l) * sstep(0.55, 0.8, l) * vis, pop = easeOutExpo(ramp(Math.max(it.at, 0.55), Math.max(it.at, 0.55) + 0.45, l));
        it.tagG.scale.setScalar(lerp(1.6, 1.0, pop));
        it.br.set(1, 0, on * (it.fallen ? 0.6 + 0.4 * Math.abs(Math.sin(a * 77)) : 1));
        it.tg.set(easeOutCubic(ramp(Math.max(it.at, 0.55) + 0.15, Math.max(it.at, 0.55) + 0.7, l)), 0, on);
      });
      setBody(mat, bodies, sstep(0.58, 0.95, l) * (1 - sstep(3.62, 3.9, l)));
      const mon = sstep(1.0, 1.15, l) * vis;
      mbrG.scale.setScalar(lerp(1.5, 1.0, easeOutExpo(ramp(1.0, 1.45, l))));
      mbr.set(1, 0, mon); mtag.set(easeOutCubic(ramp(1.2, 1.8, l)), 0, mon);
    },
    post(l, t, a) {
      const vis = sstep(0.6, 0.9, l) * (1 - sstep(3.6, 3.9, l));
      // light curtain sweeping the field of view
      scanD.begin();
      if (vis > 0.001) {
        const x = CAMX + 0.98 * Math.sin(a * 42), p0 = V(x, BY + 0.012, -BZ), p1 = V(x, BY + 0.012, BZ);
        scanD.seg(p0, p1, 2.0 * vis); scanD.seg(LENS, p0, 0.5 * vis, 0.15 * vis); scanD.seg(LENS, p1, 0.5 * vis, 0.15 * vis);
      }
      scanD.end();
      // ECG on the monitor: a live trace with a bright write head
      ecg.begin();
      const eI = sstep(0.7, 1.1, l) * (1 - sstep(3.6, 3.9, l));
      if (eI > 0.001) {
        const n = 62, head = fract((t * 21) / DURATION); let prev = null;
        for (let i = 0; i <= n; i++) {
          const f = i / n, u = fract(f * 2.0), age = fract(head - f);
          const p = V(lerp(screen.x0, screen.x1, f), screen.y + screen.h * ecgY(u), screen.z);
          if (prev && age > 0.04) ecg.seg(prev, p, eI * (0.35 + 1.5 * Math.pow(1 - age, 3)));
          prev = p;
        }
      }
      ecg.end();
      // keypoint ping when the signal reaches the monitor
      ping.begin();
      const pI = sstep(3.25, 3.4, l) * (1 - sstep(3.75, 3.95, l));
      if (pI > 0.001) {
        const right = V().setFromMatrixColumn(ctx.camera.matrixWorld, 0), up = V().setFromMatrixColumn(ctx.camera.matrixWorld, 1);
        for (let ring = 0; ring < 2; ring++) { const ph = fract((l - 3.25) * 1.4 + ring * 0.5), rad = 0.1 + ph * 0.75, I = 1.4 * (1 - ph) * (1 - ph) * pI; let prev = null; for (let k = 0; k <= 26; k++) { const an = (k / 26) * TAU, q = monW.clone().addScaledVector(right, Math.cos(an) * rad).addScaledVector(up, Math.sin(an) * rad); if (prev) ping.seg(prev, q, I); prev = q; } }
      }
      ping.end();
    },
    blocks(NS, r) { const bb = new BlockBuilder(); for (const [obj, ls] of parts) bb.add(ls, obj); const full = bb.build(NS * 2, r); this.used = bb.used; blk = full.split(); return blk; },
    style: () => ({ gain: 1 }),
    shape(N, r) { return shapeFromBlocks(N, r, blk, { frac: 0.6, amp: 0.5, cx: pick(-0.5, 0) }); },
    sig(l) {
      if (l < 1.25) return LENS.clone();
      if (l < 1.7) return LENS.clone().lerp(itemTop(3, l), io(l, 1.25, 1.7));
      if (l < 2.7) return itemTop(3, l);
      if (l < 3.3) { const A = itemTop(3, l), s = io(l, 2.7, 3.3), u = 1 - s, mid = A.clone().lerp(monW, 0.5).add(V(0, 1.5, 0.6)); return V(u * u * A.x + 2 * u * s * mid.x + s * s * monW.x, u * u * A.y + 2 * u * s * mid.y + s * s * monW.y, u * u * A.z + 2 * u * s * mid.z + s * s * monW.z); }
      return monW.clone();
    },
  };
}
