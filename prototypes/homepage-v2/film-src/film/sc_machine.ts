// @ts-nocheck
/**
 * 04 Physical AI, 05 Digital Twin, 06 AR/VR/MR/XR
 * One robot cell carried through three scenes: the arm perceives, plans and palletises a crate;
 * its drawing splits in two and the copy becomes the live twin; a headset then looks at that twin.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  DURATION, CH, TAU, V, clamp, lerp, sstep, ramp, easeOutExpo, easeOutCubic, easeInCubic, easeInOutCubic, fract, lt,
  cylZ, taperBox, geoArea, sampleGeo, circlePts, roundRectPts, bezier2, LineSet, Poly, Shape, BlockBuilder, sampleBlocks, discPts, tickPts,
} from "./util";
import * as S from "./shaders";

const T3 = 3 * CH, T4 = 4 * CH, T5 = 5 * CH;
const L1 = 2.1, L2 = 1.8, SHY = 1.25, HAND = 0.8, TWIN_LAG = 0.1;
const H0 = V(1.5, 2.9, 0.9), CT = V(2.75, 1.02, 0.5), LF = V(2.2, 2.7, 0.4), SW = V(1.9, 2.5, 1.5), BZ = V(2.85, 2.75, 0.55);
const PL1 = V(2.1, 0.58, 1.75), PL2 = V(2.1, 1.28, 1.75), SW2 = V(1.9, 2.95, 1.5), HB = V(2.3, 2.6, 0.6);
const wrapT = (t) => ((t % DURATION) + DURATION) % DURATION;
const b2 = (a, b, c, s) => { const u = 1 - s; return V(u * u * a.x + 2 * u * s * b.x + s * s * c.x, u * u * a.y + 2 * u * s * b.y + s * s * c.y, u * u * a.z + 2 * u * s * b.z + s * s * c.z); };
const io = (t, a, b) => easeInOutCubic(ramp(a, b, t));

/**
 * Gripper tip, grip amount and both crates, in cell coordinates. Two full cycles:
 * 16.2–19.1 s the first crate goes from the line to the pallet; 21.2–24.0 s the second is stacked on it.
 */
const armTip = (t0) => {
  const t = wrapT(t0), tip = V();
  if (t < 16.2 || t >= 25.0) tip.copy(H0);
  else if (t < 17.1) tip.copy(b2(H0, BZ, CT, io(t, 16.2, 17.1)));
  else if (t < 17.3) tip.copy(CT);
  else if (t < 17.9) tip.copy(CT).lerp(LF, io(t, 17.3, 17.9));
  else if (t < 18.5) { const s = io(t, 17.9, 18.5); tip.copy(LF).lerp(SW, s); tip.y += 0.2 * Math.sin(Math.PI * s); }
  else if (t < 18.95) tip.copy(SW).lerp(PL1, io(t, 18.5, 18.95));
  else if (t < 19.15) tip.copy(PL1);
  else if (t < 20.4) tip.copy(b2(PL1, V(1.9, 3.3, 1.6), HB, io(t, 19.15, 20.4)));
  else if (t < 21.2) tip.copy(HB);
  else if (t < 21.9) tip.copy(b2(HB, V(2.85, 2.2, 0.55), CT, io(t, 21.2, 21.9)));
  else if (t < 22.1) tip.copy(CT);
  else if (t < 22.7) tip.copy(CT).lerp(LF, io(t, 22.1, 22.7));
  else if (t < 23.3) { const s = io(t, 22.7, 23.3); tip.copy(LF).lerp(SW2, s); tip.y += 0.15 * Math.sin(Math.PI * s); }
  else if (t < 23.8) tip.copy(SW2).lerp(PL2, io(t, 23.3, 23.8));
  else if (t < 24.0) tip.copy(PL2);
  else tip.copy(b2(PL2, V(1.7, 3.5, 1.5), H0, io(t, 24.0, 25.0)));
  const idle = 1 - sstep(15.9, 16.2, t) * (1 - sstep(25.0, 25.6, t)), a = (TAU * t) / DURATION;
  tip.x += 0.08 * Math.sin(a * 7) * idle; tip.y += 0.05 * Math.sin(a * 11 + 1) * idle; tip.z += 0.08 * Math.cos(a * 7) * idle;
  const grip = Math.max(sstep(17.1, 17.3, t) * (1 - sstep(18.95, 19.15, t)), sstep(21.9, 22.1, t) * (1 - sstep(23.8, 24.0, t)));
  let crate, crate2;
  if (t >= 12 && t < 17.22) crate = V(2.75, 0.9, 0.5); else if (t >= 17.22 && t < 19.05) crate = tip.clone().add(V(0, -0.12, 0)); else crate = V(2.1, 0.46, 1.75);
  if (t >= 12 && t < 20.4) crate2 = V(lerp(3.95, 2.75, io(t, 19.2, 20.4)), 0.9, 0.5); else if (t >= 20.4 && t < 22.02) crate2 = V(2.75, 0.9, 0.5); else if (t >= 22.02 && t < 23.9) crate2 = tip.clone().add(V(0, -0.12, 0)); else crate2 = V(2.1, 1.16, 1.75);
  return { tip, grip, crate, crate2 };
};
const PX1 = -3.6, TX1 = 2.3;
const pRootX = (t0) => lerp(-1.0, PX1, easeInOutCubic(ramp(19.4, 20.9, wrapT(t0))));
const tRootX = (t0) => { const t = wrapT(t0); return t >= 18.4 && t < 31 ? lerp(pRootX(t), TX1, easeInOutCubic(ramp(19.5, 21.2, t))) : TX1; };

export function buildMachine(ctx) {
  const { scene, front, res, LW, LIGHT, bodyMat, setBody, rng, pick } = ctx;
  const PT = ctx.PORTRAIT;
  // Where the cell and its twin stand. Wide frame: side by side. Tall frame: the machine steps forward to the left and
  // its twin settles behind it to the right, so both fit in the lower half of the picture.
  const P0 = V(-1.3, 0, 0), P1 = V(-2.1, 0, -0.6), T1 = V(1.7, 0, -3.6);
  const pRoot = (t0) => (PT ? P0.clone().lerp(P1, easeInOutCubic(ramp(19.4, 20.9, wrapT(t0)))) : V(pRootX(t0), 0, 0));
  const tRoot = (t0) => {
    if (!PT) return V(tRootX(t0), 0, 0);
    const t = wrapT(t0); if (t < 18.4 || t >= 31) return T1.clone();
    return pRoot(t).lerp(T1, io(t, 19.5, 21.2));
  };

  function buildArm(twin) {
    const A: any = { parts: [], sources: [], bodies: [] };
    const root = new THREE.Group(); scene.add(root);
    const turret = new THREE.Group(); root.add(turret);
    const shoulder = new THREE.Group(); shoulder.position.set(0, SHY, 0); turret.add(shoulder);
    const elbow = new THREE.Group(); elbow.position.set(0, L1, 0); shoulder.add(elbow);
    const wrist = new THREE.Group(); wrist.position.set(0, L2, 0); elbow.add(wrist);
    const fL = new THREE.Group(), fR = new THREE.Group(); wrist.add(fL); wrist.add(fR);
    const crate = new THREE.Group(), crate2 = new THREE.Group(); root.add(crate); root.add(crate2);
    Object.assign(A, { root, turret, shoulder, elbow, wrist, fL, fR, crate, crate2, order: [root, turret, shoulder, elbow, wrist, fL, fR, crate, crate2] });
    A.bodyMat = bodyMat(0.014, 0.6, 0.11);
    if (twin) { A.bodyMat = bodyMat(0.0, 0.2, 0.0); A.bodyMat.uniforms.uBase.value = ctx.PAPER ? 0.03 : LIGHT ? 0.05 : 0; A.bodyMat.uniforms.uRim.value = ctx.PAPER ? 0.16 : LIGHT ? 0.3 : 0.2; A.bodyMat.uniforms.uKey.value = ctx.PAPER ? 0.05 : LIGHT ? 0.12 : 0; A.bodyMat.blending = THREE.AdditiveBlending; A.bodyMat.side = THREE.FrontSide;
      if (ctx.PAPER) { A.bodyMat.blending = THREE.NormalBlending; A.bodyMat.polygonOffsetFactor = 3.5; A.bodyMat.polygonOffsetUnits = 8; A.bodyMat.uniforms.uBase.value = 0.045; A.bodyMat.uniforms.uRim.value = 0.1; A.bodyMat.uniforms.uKey.value = 0.03; } } // white page: the twin is a paler solid, not stacked glass
    const add = (parent, geos, w = 1) => {
      const ls = new LineSet();
      for (const g of geos) {
        ls.edges(g, { w });
        const m = new THREE.Mesh(g, A.bodyMat); parent.add(m); A.bodies.push(m);
        A.sources.push({ obj: parent, geo: g, area: geoArea(g) });
      }
      A.parts.push([parent, ls]);
    };
    add(root, [new THREE.CylinderGeometry(0.78, 0.84, 0.3, 40).translate(0, 0.15, 0), new THREE.CylinderGeometry(0.5, 0.56, 0.5, 32).translate(0, 0.55, 0)]);
    add(turret, [new THREE.CylinderGeometry(0.6, 0.6, 0.12, 36).translate(0, 0.86, 0), cylZ(0.46, 0.8, 32).translate(0, SHY, 0), new THREE.BoxGeometry(0.7, 0.32, 0.6).translate(0, 1.0, 0)]);
    add(shoulder, [taperBox(0.46, 0.36, 0.36, 0.3, L1), cylZ(0.34, 0.6, 28).translate(0, L1, 0), cylZ(0.2, 0.86, 22)]);
    add(elbow, [taperBox(0.32, 0.28, 0.24, 0.22, L2), cylZ(0.22, 0.44, 24).translate(0, L2, 0), cylZ(0.15, 0.66, 18)]);
    add(wrist, [new THREE.BoxGeometry(0.36, 0.26, 0.3).translate(0, 0.16, 0), new THREE.CylinderGeometry(0.16, 0.16, 0.1, 20).translate(0, 0.33, 0), new THREE.BoxGeometry(0.98, 0.07, 0.2).translate(0, 0.4, 0)]);
    add(fL, [new THREE.BoxGeometry(0.07, 0.42, 0.18).translate(0, 0.6, 0)]);
    add(fR, [new THREE.BoxGeometry(0.07, 0.42, 0.18).translate(0, 0.6, 0)]);
    // crate
    const cg = new THREE.BoxGeometry(0.7, 0.7, 0.7); A.cg = cg;
    for (const cr of [crate, crate2]) {
      const ls = new LineSet(); ls.edges(cg, { w: 1 });
      const h = 0.35;
      for (const z of [h, -h]) { ls.path([V(-h, -h, z), V(h, h, z)], { w: 0.5 }); ls.path([V(-h, h, z), V(h, -h, z)], { w: 0.5 }); }
      const m = new THREE.Mesh(cg, A.bodyMat); cr.add(m); A.bodies.push(m);
      A.parts.push([cr, ls]);
    }
    // work cell: floor rings, conveyor with a queue, pallet
    const fl = new LineSet();
    fl.path(circlePts(V(0, 0.01, 0), 1.25, 72), { closed: true, w: 0.8 });
    for (let k = 0; k < 72; k++) { const an = (k / 72) * TAU, r0 = 1.75, r1 = k % 6 === 0 ? 2.0 : 1.87; fl.path([V(Math.cos(an) * r0, 0.01, Math.sin(an) * r0), V(Math.cos(an) * r1, 0.01, Math.sin(an) * r1)], { w: k % 6 === 0 ? 0.9 : 0.5 }); }
    fl.path(circlePts(V(0, 0.01, 0), 2.4, 60), { closed: true, w: 0.45, dash: 0.14, gap: 0.1 });
    for (let k = 0; k < 4; k++) fl.path(circlePts(V(0, 0.01, 0), 2.8, 14, "y", k * (TAU / 4) + 0.25, k * (TAU / 4) + 1.0), { w: 0.7 });
    const cx0 = 2.15, cx1 = 4.4, cz = 0.5, cw = 0.48, cy = 0.55;
    for (const s of [-1, 1]) { fl.path([V(cx0, cy, cz + s * cw), V(cx1, cy, cz + s * cw)], { w: 0.85 }); fl.path([V(cx0, cy - 0.12, cz + s * cw), V(cx1, cy - 0.12, cz + s * cw)], { w: 0.5 }); for (const x of [cx0 + 0.15, cx1 - 0.15]) fl.path([V(x, cy - 0.12, cz + s * cw), V(x, 0.01, cz + s * cw)], { w: 0.6 }); }
    for (let x = cx0; x <= cx1 + 1e-3; x += 0.2) fl.path([V(x, cy, cz - cw), V(x, cy, cz + cw)], { w: 0.34 });
    // pallet with slats
    const px0 = 1.4, px1 = 2.8, pz0 = 1.05, pz1 = 2.45;
    fl.path([V(px0, 0.1, pz0), V(px1, 0.1, pz0), V(px1, 0.1, pz1), V(px0, 0.1, pz1)], { closed: true, w: 0.8 });
    fl.path([V(px0, 0.01, pz1), V(px1, 0.01, pz1)], { w: 0.6 }); fl.path([V(px1, 0.01, pz0), V(px1, 0.01, pz1)], { w: 0.6 });
    for (const [x, z] of [[px0, pz1], [px1, pz1], [px1, pz0], [(px0 + px1) / 2, pz1], [px1, (pz0 + pz1) / 2]]) fl.path([V(x, 0.1, z), V(x, 0.01, z)], { w: 0.6 });
    for (let k = 1; k < 5; k++) fl.path([V(px0 + (k * (px1 - px0)) / 5, 0.1, pz0), V(px0 + (k * (px1 - px0)) / 5, 0.1, pz1)], { w: 0.3 });
    A.parts.unshift([root, fl]);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(cx1 - cx0, 0.1, cw * 2).translate((cx0 + cx1) / 2, cy - 0.06, cz), A.bodyMat);
    root.add(belt); A.bodies.push(belt);
    const pal = new THREE.Mesh(new THREE.BoxGeometry(px1 - px0, 0.09, pz1 - pz0).translate((px0 + px1) / 2, 0.05, (pz0 + pz1) / 2), A.bodyMat);
    root.add(pal); A.bodies.push(pal);
    A.setPose = (tip, grip) => {
      const wx = tip.x, wy = tip.y + HAND, wz = tip.z;
      turret.rotation.y = Math.atan2(-wz, wx);
      const r = Math.hypot(wx, wz), h = wy - SHY;
      const d = clamp(Math.hypot(r, h), 0.6, L1 + L2 - 0.02);
      const phi = Math.atan2(r, h);
      const Aa = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
      const E = Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
      const alpha = phi - Aa, beta = alpha + (Math.PI - E);
      shoulder.rotation.z = -alpha; elbow.rotation.z = -(beta - alpha); wrist.rotation.z = -(Math.PI - beta);
      const gx = lerp(0.45, 0.385, grip);
      fL.position.x = -gx; fR.position.x = gx;
    };
    return A;
  }
  const P = buildArm(false), T = buildArm(true);

  // ---- accents: perception, plan, sync, telemetry, blueprint
  const brackets = new LineSet();
  { const b = 0.47, q = 0.16; for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) { const c = V(sx * b, sy * b, sz * b); brackets.path([c.clone().add(V(-sx * q, 0, 0)), c, c.clone().add(V(0, -sy * q, 0))], { w: 1.25 }); brackets.path([c, c.clone().add(V(0, 0, -sz * q))], { w: 1.25 }); } }
  const bracketG = new THREE.Group(); P.crate.add(bracketG); ctx.accent(brackets, bracketG, LW * 1.15);
  const traj = new LineSet();
  {
    const pts = bezier2(H0, BZ, CT, 30);
    traj.path(pts, { w: 1.0, dash: 0.09, gap: 0.07 });
    for (const f of [0.0, 0.33, 0.66, 1.0]) { const q = new Poly(pts).at(f, V()); traj.path(circlePts(q, 0.055, 12, "z"), { closed: true, w: 1.3, u0: f, u1: f }); }
    ctx.accent(traj, P.root, LW * 1.1);
  }
  const scan = ctx.dyn(40);
  const scanTriGeo = new THREE.BufferGeometry(); scanTriGeo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(9), 3));
  const scanTriMat = new THREE.ShaderMaterial({ vertexShader: S.TRI_VERT, fragmentShader: S.TRI_FRAG, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide, uniforms: { uI: { value: 0 } } });
  const scanTri = new THREE.Mesh(scanTriGeo, scanTriMat); scanTri.frustumCulled = false; scanTri.renderOrder = 4; scene.add(scanTri);
  const sync = ctx.dyn(5 * 30 + 80);
  const chartFrame = new LineSet();
  {
    const w = 1.7, h = 0.85;
    chartFrame.path([V(0, h, 0), V(0, 0, 0), V(w, 0, 0)], { w: 0.9, u0: 0, u1: 0.5 });
    for (let k = 1; k < 4; k++) chartFrame.path([V(0, (k * h) / 4, 0), V(w, (k * h) / 4, 0)], { w: 0.22, u0: 0.3, u1: 0.8, dash: 0.06, gap: 0.06 });
    for (let k = 0; k <= 8; k++) chartFrame.path([V((k * w) / 8, 0, 0), V((k * w) / 8, -0.05, 0)], { w: 0.6, u0: 0.4 + k * 0.05, u1: 0.45 + k * 0.05 });
  }
  const chartG = new THREE.Group(); T.root.add(chartG); chartG.position.set(...pick([0.5, 3.6, -0.6], [-5.0, 3.95, 3.6])); chartG.rotation.y = pick(-0.18, 0.12); chartG.scale.setScalar(pick(1.4, 1.0));
  ctx.accent(chartFrame, chartG);
  const blue = new LineSet();
  {
    const b = 2.9;
    blue.path([V(-b, 0.012, -b), V(b, 0.012, -b), V(b, 0.012, b), V(-b, 0.012, b)], { closed: true, w: 0.5, u0: 0, u1: 0.5 });
    for (let k = 1; k < 8; k++) { const x = -b + (k * 2 * b) / 8; blue.path([V(x, 0.012, -b), V(x, 0.012, b)], { w: 0.22, u0: 0.2 + k * 0.03, u1: 0.5 + k * 0.03, dash: 0.1, gap: 0.1 }); blue.path([V(-b, 0.012, x), V(b, 0.012, x)], { w: 0.22, u0: 0.2 + k * 0.03, u1: 0.5 + k * 0.03, dash: 0.1, gap: 0.1 }); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) blue.path([V(sx * (b + 0.25), 0.012, sz * (b - 0.5)), V(sx * (b + 0.25), 0.012, sz * (b + 0.25)), V(sx * (b - 0.5), 0.012, sz * (b + 0.25))], { w: 1.0, u0: 0.5, u1: 0.8 });
    ctx.accent(blue, T.root, LW * 0.9, { depthTest: true, order: 4 });
  }

  // ---- 06: headset, field of view, controller, spatial glass panels
  const g5: any = {};
  {
    const Hd = new THREE.Group(); Hd.position.set(...pick([-2.95, 2.4, 1.2], [-1.6, 2.2, 1.3])); Hd.scale.setScalar(pick(1.22, 0.84)); scene.add(Hd);
    g5.H = Hd; g5.yaw0 = pick(Math.PI / 2 - 0.26, Math.PI / 2 + 0.75); g5.hy = Hd.position.y;
    const ls = new LineSet();
    const XZ = new THREE.Matrix4().makeRotationX(Math.PI / 2);
    const at = (z) => new THREE.Matrix4().makeTranslation(0, 0, z);
    ls.path(roundRectPts(2.02, 0.86, 0.3), { closed: true, w: 1.0, m: at(0.478) });
    ls.path(roundRectPts(1.7, 0.56, 0.22), { closed: true, w: 0.4, m: at(0.48) });
    ls.path(roundRectPts(2.3, 1.15, 0.3), { closed: true, w: 0.7, m: at(0.18) });
    ls.path(roundRectPts(2.3, 1.15, 0.3), { closed: true, w: 0.7, m: at(-0.2) });
    ls.path(roundRectPts(2.06, 0.94, 0.3), { closed: true, w: 0.9, m: at(-0.478) });
    ls.path(roundRectPts(1.66, 0.6, 0.28), { closed: true, w: 0.5, m: at(-0.62) });
    ls.path(roundRectPts(2.3, 0.95, 0.3), { closed: true, w: 0.55, m: XZ });
    for (const sx of [-1, 1]) { ls.path(circlePts(V(sx * 0.66, 0, 0.482), 0.1, 18, "z"), { closed: true, w: 1.0 }); ls.path(circlePts(V(sx * 0.66, 0, 0.482), 0.045, 10, "z"), { closed: true, w: 1.0 }); }
    ls.path([V(-0.16, 0, 0.482), V(0.16, 0, 0.482)], { w: 0.9 });
    const strap = (yy) => { const p = []; for (let i = 0; i <= 40; i++) { const a = (Math.PI * i) / 40; p.push(V(1.15 * Math.cos(a), yy, -0.3 - 1.6 * Math.sin(a))); } return p; };
    ls.path(strap(0.12), { w: 0.85 }); ls.path(strap(-0.12), { w: 0.85 });
    ls.path(bezier2(V(0, 0.575, -0.1), V(0, 1.05, -1.1), V(0, 0.12, -1.9), 22), { w: 0.6 });
    { // the wearer, ghosted in profile: the headset is on a person
      const dsh = { dash: 0.1, gap: 0.07 }, sm = (pts, n = 40) => new THREE.CatmullRomCurve3(pts.map(([z, y]) => V(0, y, z)), false, "centripetal").getPoints(n);
      ls.path(sm([[-0.5, 0.62], [-0.72, 0.98], [-1.25, 1.14], [-1.8, 0.86], [-2.08, 0.25], [-1.98, -0.45], [-1.72, -0.95], [-1.62, -1.4], [-1.75, -1.75], [-2.3, -2.05]], 46), { w: 0.5, ...dsh });
      ls.path(sm([[-0.42, -0.6], [-0.22, -0.74], [-0.38, -0.86], [-0.34, -1.0], [-0.44, -1.12], [-0.4, -1.26], [-0.62, -1.42], [-1.0, -1.38], [-1.08, -1.62], [-0.86, -1.86], [-0.3, -2.05]], 46), { w: 0.5, ...dsh });
      ls.path(sm([[-1.22, -0.05], [-1.36, 0.1], [-1.5, -0.02], [-1.44, -0.3], [-1.3, -0.4]], 14), { w: 0.4 });
    }
    g5.lines = ls;
    g5.bodyMat = bodyMat(0.016, 0.85, 0.12);
    g5.visorGeo = new RoundedBoxGeometry(2.3, 1.15, 0.95, 6, 0.3);
    g5.bodies = [new THREE.Mesh(g5.visorGeo, g5.bodyMat)];
    Hd.add(g5.bodies[0]);
    // field-of-view wedge
    const F = pick(V(-2.33, 2.4, 1.42), V(-1.262, 2.2, 0.985)); g5.F = F;
    const fov = new LineSet();
    const corners = pick([V(5.1, 0.25, -1.3), V(5.1, 0.25, 3.1), V(5.1, 4.6, 3.1), V(5.1, 4.6, -1.3)], [V(4.3, 0.3, -4.9), V(4.3, 0.3, -1.7), V(4.3, 4.4, -1.7), V(4.3, 4.4, -4.9)]);
    g5.corners = corners;
    for (const c of corners) for (let k = 0; k < 10; k++) fov.path([F.clone().lerp(c, k / 10), F.clone().lerp(c, (k + 1) / 10)], { w: lerp(0.7, 0.1, k / 9), pulse: k < 9 ? 1.5 : 0 });
    for (const f of [0.3, 0.52, 0.76]) fov.path(corners.map((c) => F.clone().lerp(c, f)), { closed: true, w: lerp(0.5, 0.2, f), dash: 0.09, gap: 0.08 });
    fov.lam = 3.4; g5.fov = fov;

    const defs = [
      { p: pick([0.1, 4.2, 1.2], [-1.9, 4.42, 0.8]), s: [1.75, 1.08], ry: pick(0.22, 0.2), kind: 0, anchor: 2 },
      { p: pick([4.9, 4.65, 0.5], [2.2, 4.45, -0.5]), s: [1.65, 1.12], ry: pick(-0.28, -0.2), kind: 1, anchor: 3 },
      { p: pick([4.75, 2.25, 1.5], [2.6, 1.5, 0.9]), s: [1.5, 0.92], ry: pick(-0.32, -0.28), kind: 2, anchor: 4 },
      { p: pick([-0.45, 1.0, 2.3], [0.1, 0.8, 2.0]), s: [1.45, 0.88], ry: pick(0.25, 0.1), kind: 3, anchor: 0 },
    ];
    g5.panels = defs.map((d) => {
      const G = new THREE.Group(); G.position.set(d.p[0], d.p[1], d.p[2]); G.rotation.set(-0.04, d.ry, 0); front.add(G);
      const [w, h] = d.s;
      const gp = ctx.glassPanel(G, w, h);
      const ui = new LineSet(), x0 = -w / 2 + 0.13, x1 = w / 2 - 0.13, y1 = h / 2 - 0.15, y0 = -h / 2 + 0.13;
      ui.path([V(x0, y1, 0), V(x0 + 0.42, y1, 0)], { w: 1.5, u0: 0, u1: 0.2 });
      ui.path(circlePts(V(x1 - 0.03, y1, 0), 0.035, 10, "z"), { closed: true, w: 1.2, u0: 0.1, u1: 0.2 });
      if (d.kind === 0) for (let k = 0; k < 4; k++) { // work instruction: steps ticked off
        const y = y1 - 0.2 - k * 0.165;
        ui.path([V(x0, y - 0.045, 0), V(x0 + 0.09, y - 0.045, 0), V(x0 + 0.09, y + 0.045, 0), V(x0, y + 0.045, 0)], { closed: true, w: 0.9, u0: 0.2 + k * 0.1, u1: 0.3 + k * 0.1 });
        if (k < 3) ui.path(tickPts(x0 + 0.045, y, 0.09), { w: 1.6, u0: 0.5 + k * 0.14, u1: 0.6 + k * 0.14 });
        ui.path([V(x0 + 0.18, y, 0), V(x0 + 0.18 + (x1 - x0 - 0.2) * (0.45 + 0.5 * rng()), y, 0)], { w: 0.7, u0: 0.25 + k * 0.1, u1: 0.45 + k * 0.1 });
      }
      if (d.kind === 1) {
        ui.path([V(x0, y1 - 0.16, 0), V(x0, y0, 0), V(x1, y0, 0)], { w: 0.8, u0: 0.15, u1: 0.45 });
        const pts = []; for (let k = 0; k <= 22; k++) { const f = k / 22; pts.push(V(lerp(x0 + 0.05, x1, f), y0 + 0.08 + (y1 - y0 - 0.32) * (0.18 + 0.7 * f * f + 0.12 * Math.sin(f * 11) * (1 - f)), 0)); }
        ui.path(pts, { w: 1.5, u0: 0.35, u1: 1 });
        for (let k = 1; k < 3; k++) ui.path([V(x0, lerp(y0, y1 - 0.16, k / 3), 0), V(x1, lerp(y0, y1 - 0.16, k / 3), 0)], { w: 0.25, u0: 0.3, u1: 0.7, dash: 0.05, gap: 0.05 });
      }
      if (d.kind === 2) {
        const c = V(x0 + 0.3, (y0 + y1) / 2 - 0.08, 0);
        ui.path(circlePts(c, 0.25, 30, "z", -Math.PI * 1.25, Math.PI * 0.25), { w: 0.5, u0: 0.2, u1: 0.6 });
        ui.path(circlePts(c, 0.25, 22, "z", Math.PI * -0.35, Math.PI * 1.25).reverse(), { w: 1.7, u0: 0.4, u1: 1 });
        for (let k = 0; k < 3; k++) ui.path([V(x0 + 0.72, c.y + 0.14 - k * 0.14, 0), V(x0 + 0.72 + (x1 - x0 - 0.75) * (k === 0 ? 1 : 0.5 + 0.3 * rng()), c.y + 0.14 - k * 0.14, 0)], { w: k === 0 ? 1.0 : 0.55, u0: 0.4 + k * 0.1, u1: 0.6 + k * 0.1 });
      }
      if (d.kind === 3) { // remote assist: the expert on a call, talking
        const c = V(x0 + 0.3, (y0 + y1) / 2 - 0.02, 0);
        ui.path(circlePts(c.clone().add(V(0, 0.1, 0)), 0.115, 20, "z"), { closed: true, w: 1.2, u0: 0.2, u1: 0.45 });
        ui.path(circlePts(c.clone().add(V(0, -0.27, 0)), 0.24, 16, "z", 0.2, Math.PI - 0.2), { w: 1.2, u0: 0.3, u1: 0.55 });
        ui.path(circlePts(c.clone().add(V(0, -0.02, 0)), 0.3, 30, "z"), { closed: true, w: 0.45, u0: 0.35, u1: 0.7, dash: 0.05, gap: 0.04 });
        for (let k = 0; k < 9; k++) { const bx = x0 + 0.74 + k * 0.066, bh = 0.05 + 0.16 * Math.abs(Math.sin(k * 1.9 + 0.6)); ui.path([V(bx, c.y - bh, 0), V(bx, c.y + bh, 0)], { w: 1.1, u0: 0.45 + k * 0.04, u1: 0.55 + k * 0.04 }); }
        ui.path([V(x0 + 0.74, y0 + 0.02, 0), V(x1, y0 + 0.02, 0)], { w: 0.5, u0: 0.5, u1: 0.8 });
      }
      const b = 0.07, q = 0.14;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const c = V(sx * (w / 2 + b), sy * (h / 2 + b), 0); ui.path([c.clone().add(V(-sx * q, 0, 0)), c, c.clone().add(V(0, -sy * q, 0))], { w: 1.1, u0: 0, u1: 0.15 }); }
      ctx.accent(ui, G, LW * 1.15, { order: 3 });
      return { G, gp, ui, w, h, y: d.p[1], anchor: d.anchor, kind: d.kind, op: 0 };
    });
    g5.leaders = ctx.dyn(4 * 3 + 4 * 2 * 24 + 60, LW, { order: 2 }, front);
  }

  const tipW = (t) => armTip(t).tip.add(pRoot(t)).add(V(0, 0.1, 0));
  const crateP = (t) => armTip(t).crate.add(pRoot(t));
  const crateT = (t) => armTip(t - TWIN_LAG).crate.add(tRoot(t));
  const panelC = pick(V(4.9, 4.65, 0.52), V(2.2, 4.45, -0.48));
  const bow = (k) => pick(V(0, 0.55 + k * 0.22, 0.3), V(0, 0.3 + k * 0.15, 0.3)); // sync arcs: lower in the tall frame, to stay under its midline
  const tmpV = V(), tmpV2 = V();

  function pose(t, a) {
    const l3 = lt(t, 3), l4 = lt(t, 4), l5 = lt(t, 5);
    P.root.position.copy(pRoot(t));
    T.root.position.copy(tRoot(t));
    const pp = armTip(t), tp = armTip(t - TWIN_LAG);
    P.setPose(pp.tip, pp.grip); P.crate.position.copy(pp.crate); P.crate2.position.copy(pp.crate2);
    T.setPose(tp.tip, tp.grip); T.crate.position.copy(tp.crate); T.crate2.position.copy(tp.crate2);
    setBody(P.bodyMat, P.bodies, sstep(0.58, 0.95, l3) * (1 - sstep(3.62, 3.9, l4)));
    setBody(T.bodyMat, T.bodies, sstep(0.3, 1.3, l4) * (1 - sstep(3.62, 3.9, l5)));
    // perceive → plan → act
    const lock = easeOutExpo(ramp(0.8, 1.2, l3));
    bracketG.scale.setScalar(lerp(1.7, 1.0, lock));
    brackets.set(1, 0, sstep(0.78, 0.9, l3) * (1 - sstep(2.15, 2.4, l3)) * (0.78 + 0.22 * Math.sin(a * 91)));
    traj.set(easeOutCubic(ramp(0.95, 1.4, l3)), easeInCubic(ramp(1.35, 2.15, l3)), 1);
    chartFrame.set(easeOutCubic(ramp(1.3, 2.1, l4)), easeInCubic(ramp(3.5, 3.95, l4)), 1);
    blue.set(easeOutCubic(ramp(0.9, 2.2, l4)), easeInCubic(ramp(3.5, 3.95, l5)), 1);
    // headset
    g5.H.rotation.set(-0.06 + 0.03 * Math.sin(a * 5), g5.yaw0 + 0.09 * Math.sin(a * 3 + 1), 0.03 * Math.sin(a * 4));
    g5.H.position.y = g5.hy + 0.06 * Math.sin(a * 5 + 0.7);
    setBody(g5.bodyMat, g5.bodies, sstep(0.58, 0.95, l5) * (1 - sstep(3.62, 3.9, l5)));
    g5.panels.forEach((p, i) => {
      const ain = easeOutExpo(ramp(0.85 + i * 0.16, 1.75 + i * 0.16, l5)), o = easeInCubic(ramp(3.3 + i * 0.07, 3.85 + i * 0.07, l5));
      const op = ain * (1 - o);
      p.gp.set(op); p.op = op;
      p.G.position.y = p.y - (1 - ain) * 0.32 + o * 0.12 + 0.035 * Math.sin(a * 5 + i * 1.7);
      p.G.scale.setScalar(0.93 + 0.07 * ain);
      p.ui.set(easeOutCubic(ramp(0.85 + i * 0.16, 1.9 + i * 0.16, l5)), 0, 1 - o);
    });
  }

  function post(t, a) {
    const l3 = lt(t, 3), l4 = lt(t, 4), l5 = lt(t, 5), camera = ctx.camera;
    // perception sweep from the wrist camera to the crate
    scan.begin();
    const sI = sstep(0.5, 0.65, l3) * (1 - sstep(0.95, 1.2, l3));
    scanTriMat.uniforms.uI.value = 0;
    if (sI > 0.001) {
      const eye = P.wrist.localToWorld(tmpV.set(0, 0.42, 0)).clone();
      const cw = P.crate.getWorldPosition(tmpV2).clone();
      const sw = Math.sin(a * 196) * 0.5;
      const l = cw.clone().add(V(-0.48, 0.36, 0.3)), r = cw.clone().add(V(0.48, 0.36, -0.3)), m = l.clone().lerp(r, 0.5 + sw);
      scan.seg(eye, l, 0.5 * sI, 0.15 * sI); scan.seg(eye, r, 0.5 * sI, 0.15 * sI); scan.seg(eye, m, 1.3 * sI, 0.9 * sI); scan.seg(l, r, 0.5 * sI);
      const pa = scanTriGeo.attributes.position.array; pa.set([eye.x, eye.y, eye.z, l.x, l.y, l.z, r.x, r.y, r.z]); scanTriGeo.attributes.position.needsUpdate = true;
      scanTriMat.uniforms.uI.value = 0.07 * sI;
    }
    scan.end();
    scanTri.visible = sI > 0.001;

    // twin sync arcs: joint to joint, packets both ways
    sync.begin();
    const sIn = easeOutCubic(ramp(0.9, 1.9, l4)), sG = 1 - sstep(3.45, 3.9, l4);
    if (sIn > 0.001 && sG > 0.001) {
      const anchors = (A) => [A.root.localToWorld(V(0, 0.45, 0)), A.shoulder.getWorldPosition(V()), A.elbow.getWorldPosition(V()), A.wrist.getWorldPosition(V()), A.crate.getWorldPosition(V())];
      const pa = anchors(P), ta = anchors(T);
      for (let k = 0; k < 5; k++) {
        const A0 = pa[k], B0 = ta[k], mid = A0.clone().lerp(B0, 0.5).add(bow(k));
        const n = 30; let prev = A0.clone();
        const pk = fract((t * 21) / DURATION + k * 0.23), dirn = k % 2 ? -1 : 1;
        for (let i = 1; i <= n; i++) {
          const f = i / n, uu = 1 - f;
          const p = V(uu * uu * A0.x + 2 * uu * f * mid.x + f * f * B0.x, uu * uu * A0.y + 2 * uu * f * mid.y + f * f * B0.y, uu * uu * A0.z + 2 * uu * f * mid.z + f * f * B0.z);
          const vis = sstep(0, 0.08, sIn * 1.08 - f);
          const dd = (dirn > 0 ? f : 1 - f) - pk;
          const I = (i % 2 ? 0.62 : 0.1) + 2.4 * Math.exp(-(dd * dd) / 0.004);
          sync.seg(prev, p, I * vis * sG);
          prev = p;
        }
      }
    }
    // telemetry: the twin reading the machine, a live trace of gripper height
    const cI = easeOutCubic(ramp(1.5, 2.2, l4)) * (1 - sstep(3.5, 3.9, l4));
    if (cI > 0.001) {
      chartG.updateMatrixWorld(true);
      const w = 1.7, h = 0.85, n = 70; let prev = null;
      for (let i = 0; i <= n; i++) {
        const f = i / n, tt = t - (1 - f) * 2.6;
        const y = clamp((armTip(tt).tip.y - 0.4) / 2.8);
        const p = chartG.localToWorld(V(f * w, 0.06 + y * (h - 0.1), 0));
        if (prev) sync.seg(prev, p, 1.9 * cI * (0.35 + 0.65 * f));
        prev = p;
      }
    }
    sync.end();

    // XR: leaders from each panel to a joint of the twin, ping rings, and the expert's remote pointer
    const ld = g5.leaders; ld.begin();
    const right = V().setFromMatrixColumn(camera.matrixWorld, 0), up = V().setFromMatrixColumn(camera.matrixWorld, 1);
    const anc = [T.root.localToWorld(V(0, 0.5, 0)), T.shoulder.getWorldPosition(V()), T.elbow.getWorldPosition(V()), T.wrist.getWorldPosition(V()), T.crate.getWorldPosition(V())];
    g5.panels.forEach((p, i) => {
      if (!(p.op > 0.01)) return;
      const A0 = anc[p.anchor];
      const sx = p.G.position.x < A0.x ? 1 : -1;
      const edge = p.G.localToWorld(V(sx * (p.w / 2 + 0.07), 0, 0));
      const knee = edge.clone().add(V(sx * 0.35, 0, 0));
      const g = p.op * easeOutCubic(ramp(1.3 + i * 0.16, 1.9 + i * 0.16, l5));
      ld.seg(edge, knee, 0.9 * g); ld.seg(knee, A0, 0.9 * g, 0.5 * g);
      for (let ring = 0; ring < 2; ring++) {
        const ph = ring === 0 ? 0 : fract((t * 14) / DURATION + i * 0.25), rad = ring === 0 ? 0.07 : 0.07 + ph * 0.3, I = ring === 0 ? 1.5 : 1.1 * (1 - ph) * (1 - ph);
        let prev = null;
        for (let k = 0; k <= 22; k++) { const an = (k / 22) * TAU; const q = A0.clone().addScaledVector(right, Math.cos(an) * rad).addScaledVector(up, Math.sin(an) * rad); if (prev) ld.seg(prev, q, I * g); prev = q; }
      }
    });
    // the remote expert's pointer: a ray from the wearer's view to the elbow, where the part gets circled
    const rI = sstep(1.9, 2.3, l5) * (1 - sstep(3.4, 3.8, l5));
    if (rI > 0.001) {
      const from = g5.F, to = anc[2], n = 14;
      for (let k = 0; k < n; k++) { if (k % 2) continue; ld.seg(from.clone().lerp(to, k / n), from.clone().lerp(to, (k + 1) / n), 0.8 * rI * (0.4 + 0.6 * (k / n))); }
      const sweep = easeOutCubic(ramp(2.2, 3.0, l5)); let prev = null;
      for (let k = 0; k <= 30; k++) { const f = k / 30; if (f > sweep) break; const an = -0.6 + f * TAU * 1.08, rad = 0.52 + 0.04 * f; const q = to.clone().addScaledVector(right, Math.cos(an) * rad).addScaledVector(up, Math.sin(an) * rad * 0.82); if (prev) ld.seg(prev, q, 2.0 * rI); prev = q; }
    }
    ld.end();
  }

  // ---- blocks (built once, shared by the three scenes)
  let pBlk = null, tBlk = null, xBlk = null;
  const armBlocks = (NS, r) => {
    if (!pBlk) {
      const bb = new BlockBuilder();
      for (const o of P.order) for (const [obj, ls] of P.parts) if (obj === o) bb.add(ls, obj);
      pBlk = bb.build(NS, r); tBlk = pBlk.cloneFor(bb.objs.map((o) => T.order[P.order.indexOf(o)]));
    }
  };
  const armSample = (A, n, r) => { const tot = A.sources.reduce((s, x) => s + x.area, 0); let left = n; const out = []; A.sources.forEach((src, i) => { const k = i === A.sources.length - 1 ? left : Math.round((n * src.area) / tot); left -= k; if (k > 0) out.push({ obj: src.obj, pts: sampleGeo(src.geo, k, r) }); }); return out; };
  const addArm = (s, A, nArm, nCrate, amp, r) => { for (const part of armSample(A, nArm, r)) s.add(part.pts, amp, part.obj); s.add(sampleGeo(A.cg, nCrate, r), amp * 0.9, A.crate); };
  const ringsXZ = (n, radii, r) => { const o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const R = radii[i % radii.length], a = r() * TAU; o[i * 3] = Math.cos(a) * R; o[i * 3 + 1] = 0.02; o[i * 3 + 2] = Math.sin(a) * R; } return o; };
  const q = (n, N) => Math.round((n * N) / 56000);

  const physical = {
    label: "PHYSICAL AI", camW: [V(-2.55, 2.12, 11.9), V(-0.15, 1.74, 0.2)], camB: [V(-2.34, 1.9, 10.88), V(-0.15, 1.55, 0.2)], camP: [V(-0.4, 6.6, 12.8), V(0.1, 5.15, 0)], cam: [V(-1.3, 2.75, 10.4), V(1.15, 2.2, 0.2)], floor: [1.0, 0, 1],
    pose: (l, t, a) => pose(t, a), post: (l, t, a) => post(t, a),
    blocks: (NS, r) => { armBlocks(NS, r); return [pBlk, pBlk]; },
    style: () => ({ gain: 0.56 }),
    shape: (N, r) => { const s = new Shape(N); addArm(s, P, q(30000, N), q(3000, N), 0.7, r); s.add(ringsXZ(q(7000, N), [1.25, 1.75, 2.4, 2.8], r), 0.45, P.root); s.add(discPts(s.left(), 5.2, r, 0.02, 0.9), 0.22, P.root); return s; },
    sig: (l) => { const t = T3 + l; if (l < 0.95) return tipW(t); if (l < 1.4) return b2(H0.clone().add(V(0, 0.1, 0)), BZ, CT.clone().add(V(0, -0.12, 0)), io(l, 0.95, 1.4)).add(pRoot(t)); return crateP(t); },
  };
  const twin = {
    label: "DIGITAL TWIN", cam: [V(-0.3, 3.2, 14.2), V(-0.2, 2.05, 0)], floor: [0.95, 0, 0.5],
    pose: () => {}, blocks: (NS, r) => { armBlocks(NS, r); return [pBlk, tBlk]; },
    style: (s) => (s === 0 ? { gain: 1 } : { gain: 0.95, dash: 0.17 }),
    shape: (N, r) => { const s = new Shape(N); addArm(s, P, q(16000, N), q(1500, N), 0.7, r); s.add(ringsXZ(q(3500, N), [1.25, 1.75, 2.4, 2.8], r), 0.45, P.root); s.add(discPts(q(3000, N), 4.0, r, 0.02, 0.9), 0.22, P.root); addArm(s, T, q(16000, N), q(1500, N), 0.55, r); { const n = s.left(), o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const onX = r() < 0.5, line = Math.round(r() * 8) * (5.8 / 8) - 2.9, f = (r() * 2 - 1) * 2.9; o[i * 3] = onX ? f : line; o[i * 3 + 1] = 0.02; o[i * 3 + 2] = onX ? line : f; } s.add(o, 0.4, T.root); } return s; },
    sig: (l) => { const t = T4 + l; if (l < 1.0) return crateP(t); if (l < 2.1) { const A = crateP(t), C = crateT(t); return b2(A, A.clone().lerp(C, 0.5).add(bow(4)), C, io(l, 1.0, 2.1)); } return crateT(t); },
  };
  const xr = {
    label: "AR / VR / MR / XR", cam: [V(0.2, 2.9, 14.0), V(0.3, 2.45, 0.3)], floor: [0.6, 0, 0],
    pose: () => {},
    blocks: (NS, r) => { armBlocks(NS, r); const bb = new BlockBuilder(); bb.add(g5.lines, g5.H); bb.add(g5.fov, null); xBlk = bb.build(NS, r); return [xBlk, tBlk]; },
    style: (s) => (s === 0 ? { gain: 1 } : { gain: 0.9, dash: 0.17 }),
    shape: (N, r) => {
      const s = new Shape(N);
      for (const part of sampleBlocks([xBlk], q(20000, N), r)) s.add(part.pts, 0.55, part.obj);
      s.add(sampleGeo(g5.visorGeo, q(6000, N), r), 0.5, g5.H);
      addArm(s, T, q(15000, N), q(1500, N), 0.55, r);
      s.add(discPts(q(6000, N), 3.0, r, 0.02, 0.3), 0.3, T.root);
      { const n = s.left(), o = new Float32Array(n * 3), tmp = V(); let k = 0; g5.panels.forEach((p, pi) => { const c = pi === 3 ? n - k : Math.floor(n / 4); p.G.updateMatrixWorld(true); for (let j = 0; j < c; j++, k++) { const e = Math.floor(r() * 4), f = r() - 0.5; tmp.set(e < 2 ? f * p.w : ((e === 2 ? -1 : 1) * p.w) / 2, e < 2 ? ((e === 0 ? -1 : 1) * p.h) / 2 : f * p.h, 0).applyMatrix4(p.G.matrixWorld); o[k * 3] = tmp.x; o[k * 3 + 1] = tmp.y; o[k * 3 + 2] = tmp.z; } }); s.add(o, 0.36); }
      return s;
    },
    sig: (l) => { const t = T5 + l; if (l < 0.3) return crateT(t); if (l < 1.3) return g5.F.clone(); if (l < 2.3) return g5.F.clone().lerp(panelC, io(l, 1.3, 2.3)); return panelC.clone(); },
  };
  // the hop into the XR scene starts on the twin's crate, not at the headset
  const xsig = xr.sig; xr.sig = (l) => (l < 0.36 ? g5.F.clone() : xsig(l));
  return { physical, twin, xr, P, T, g5 };
}
