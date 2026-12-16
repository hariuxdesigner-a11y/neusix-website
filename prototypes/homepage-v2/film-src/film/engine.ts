// @ts-nocheck
/**
 * NeuSix hero film v3 — "One signal, seven competences"
 * A deterministic, loop-safe WebGL film: render(t) draws the frame at t seconds (0..35).
 * 01 Enterprise AI, 02 Computer Vision, 03 Edge AI, 04 Physical AI, 05 Digital Twin, 06 AR/VR/MR/XR, 07 Applied Research
 * 5 s each. One pool of hairline strokes is shared by all scenes: it holds a drawing, melts into flowing
 * strokes and re-forms as the next drawing, so nothing is ever erased and redrawn.
 */
import * as THREE from "three";
import {
  DURATION, CH, NSC, TAU, V, clamp, lerp, sstep, ramp, easeOutCubic, easeInOutCubic, fract, mulberry32, lt, LineSet, DynLines, Shape, BlockBuilder,
} from "./util";
import * as S from "./shaders";
import { buildEnterprise } from "./sc_enterprise";
import { buildVision } from "./sc_vision";
import { buildEdge } from "./sc_edge";
import { buildMachine } from "./sc_machine";
import { buildResearch } from "./sc_research";

const N = 14000; // particle swarm
const NS = 4200; // hairline strokes per slot (two slots)
const MA = 3.7, MW = 2.0; // morph window: starts MA into a scene, lasts MW (ends 0.7 into the next)
const FW = 0.8, PA = 0.3, PB = 0.72; // each vertex: its own travel is FW of the window — to the ribbon by PA, dwell, off again from PB
const RU = 6.3; // half length of the ribbon
const LOOP = (t) => (TAU * t) / DURATION;
const flowX = (x, y, z) => Math.sin(y * 1.3 + z * 0.7), flowY = (x, y, z) => Math.sin(z * 1.1 + x * 0.9 + 1.7), flowZ = (x, y, z) => Math.sin(x * 1.2 + y * 0.8 + 3.1);
const smoother = (p) => p * p * p * (p * (p * 6 - 15) + 10);

export function createFilm(canvas, RW, RH, opts = {}) {
  // live (browser) mode: opts.view = { fw, fh, x, y } draws only the RW x RH window of a fw x fh frame, at the canvas's own pixels
  const LIVE = opts.live === true, VW = opts.view || null;
  const W = VW ? VW.fw : RW, H = VW ? VW.fh : RH;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: !LIVE, powerPreference: "high-performance" });
  renderer.setPixelRatio(1);
  renderer.setSize(RW, RH, false);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  const floatOK = !!renderer.extensions.get("EXT_color_buffer_float") || !!renderer.extensions.get("EXT_color_buffer_half_float");
  const TYPE = floatOK ? THREE.HalfFloatType : THREE.UnsignedByteType;
  const res = new THREE.Vector2(RW, RH);
  const rng = mulberry32(6);
  const scene = new THREE.Scene();
  const front = new THREE.Scene();
  const PORTRAIT = W < H;
  const FOV = PORTRAIT ? 56 : 30;
  const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.3, 200);
  if (VW) camera.setViewOffset(VW.fw, VW.fh, VW.x, VW.y, RW, RH);
  const LW = W / H > 2.1 ? ((W / H > 2.5 ? 1.4 : opts.theme === "paper" ? 1.62 : 1.5) * W) / 1920 : opts.theme === "paper" ? (1.4 * Math.min(W, H)) / 720 : Math.max(1.1, (1.55 * Math.min(W, H)) / 1080); // the strip is shown at full width, so its line weight follows the width (a white tall film too: 1.4 px across a 720 px phone frame)
  const LIGHT = opts.theme !== "dark";
  const PAPER = opts.theme === "paper"; // white page, indigo ink
  const BAND = W / H > 2.1; // wide strip that runs along the bottom of the hero
  const WIDE = W / H > 2.5; // 3:1 edge-to-edge band: the lilac field rises from the bottom and dissolves into the white page
  const SOFT = PAPER && (WIDE || opts.soft === true); // the edge-to-edge white look (soft lilac ink, ink lift, grid, no shadow); opts.soft asks for it in any frame, the staging still follows the frame
  BlockBuilder.vertical = false; BlockBuilder.span = PORTRAIT ? 3.7 : 6.5;
  LineSet.inkMax = SOFT || opts.inkMax === true; // opts.inkMax: MAX-blend strokes in the ink look too, so overlapping segments do not bead into dotted lines

  const lineSets = [];
  const glass = [];
  const bodyMat = (base = 0.012, rim = 0.5, key = 0.05, lightKey = 0.9) => new THREE.ShaderMaterial({
    vertexShader: S.BODY_VERT, fragmentShader: S.BODY_FRAG, transparent: true, depthWrite: true, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 3,
    uniforms: { uOpacity: { value: 1 }, uBase: { value: PAPER ? 0.07 + base * 0.6 : LIGHT ? 0.2 + base : base }, uRim: { value: PAPER ? rim * 0.3 : LIGHT ? rim * 0.7 : rim }, uKey: { value: PAPER ? lightKey * 0.14 : LIGHT ? lightKey : key }, uInk: { value: 0 } },
  });
  const ctx = {
    scene, front, res, LW, LIGHT, PAPER, BAND, WIDE, SOFT, rng, W, H, camera, bodyMat, PORTRAIT,
    /** soft contact shadow on the floor under an object; only the white-page look has them */
    shadow: (parent, sx, sz, x = 0, z = 0, k = 1) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ vertexShader: S.SHADOW_VERT, fragmentShader: S.SHADOW_FRAG, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, uniforms: { uOp: { value: 0 }, uK: { value: 0.13 * k } } }));
      m.position.set(x, 0.004, z); m.scale.set(sx, 1, sz); m.renderOrder = -40; m.visible = false; if (PAPER) parent.add(m); return m;
    },
    setShadows: (list, op) => { for (const m of list) { m.material.uniforms.uOp.value = op; m.visible = PAPER && op > 0.02; } },
    /** pick a value for the wide or the tall frame */
    pick: (wide, tall) => (PORTRAIT ? tall : wide),
    setBody: (mat, meshes, op) => { mat.uniforms.uOpacity.value = op; const v = op > 0.02; for (const m of meshes) m.visible = v; },
    /** short-lived hairlines with draw-on / erase (events inside a scene) */
    accent: (ls, parent, lw = LW, o = {}) => { parent.add(ls.build(res, lw, { depthTest: false, order: 8, ...o })); lineSets.push(ls); ls.set(0, 0, 0); return ls; },
    dyn: (n, lw = LW, o = {}, parent = scene) => { const d = new DynLines(n, res, lw, { depthTest: false, order: 8, ...o }); parent.add(d.mesh); return d; },
    group: (parent, x = 0, y = 0, z = 0, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; },
    glassPanel: (G, w, h, rad = 0.09) => {
      const mat = new THREE.ShaderMaterial({ vertexShader: S.GLASS_VERT, fragmentShader: S.GLASS_FRAG, transparent: true, depthTest: false, depthWrite: false, uniforms: { tBlur: { value: null }, uRes: { value: res }, uSize: { value: new THREE.Vector2(w, h) }, uRad: { value: rad }, uOp: { value: 0 } } });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); mesh.renderOrder = 1; G.add(mesh);
      const p = { mat, mesh, op: 0, set(op) { p.op = op; mat.uniforms.uOp.value = op; mesh.visible = op > 0.01; } };
      glass.push(p); return p;
    },
  };

  // ================================================================== environment
  const bgMat = new THREE.ShaderMaterial({
    vertexShader: S.FS_VERT, fragmentShader: S.BG_FRAG, depthTest: false, depthWrite: false,
    uniforms: { uLoop: { value: 0 }, uAspect: { value: W / H }, uPoolA: { value: V(-0.5, 0.15, 0.2) }, uPoolB: { value: V(0.55, -0.15, 0.16) }, uLift: { value: 0 }, uRib: { value: LIGHT ? 0.34 : 0.17 } },
  });
  const fsGeo = new THREE.BufferGeometry();
  fsGeo.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const bgMesh = new THREE.Mesh(fsGeo, bgMat);
  bgMesh.frustumCulled = false; bgMesh.renderOrder = -100;
  scene.add(bgMesh);
  bgMesh.visible = !PAPER;
  const gridMat = new THREE.ShaderMaterial({
    vertexShader: S.GRID_VERT, fragmentShader: S.GRID_FRAG, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    uniforms: { uGrid: { value: 1 }, uDots: { value: 0 }, uCenter: { value: new THREE.Vector2(0, 0) }, uPingR: { value: 0 }, uPingA: { value: 0 }, uSpot: { value: 0 }, uCam: { value: V() }, uLines: { value: PAPER && !SOFT ? 0 : 1 } },
  });
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(160, 160).rotateX(-Math.PI / 2), gridMat);
  grid.position.y = -0.02; grid.renderOrder = -50; grid.frustumCulled = false;
  scene.add(grid);

  // ================================================================== the seven scenes
  const M = buildMachine(ctx);
  const scenes = [buildEnterprise(ctx), buildVision(ctx), buildEdge(ctx), M.physical, M.twin, M.xr, buildResearch(ctx)];

  /** centre line of the ribbon at u (world units along it) */
  const ribbonMid = (ru, rph, out = V()) => out.set(PORTRAIT ? ru * 0.5 : ru, PORTRAIT ? 2.5 + 0.72 * Math.sin(0.5 * ru + rph) : 2.6 + 0.8 * Math.sin(0.5 * ru + rph), 0.9 + 0.5 * Math.cos(0.4 * ru + rph * 0.6));
  const rphOf = (ia, tl) => tl * 0.85 + ia * 1.7;

  // ================================================================== the signal: one light that travels through all seven
  const sig: any = {};
  {
    const K = 34;
    sig.trail = new DynLines(K, res, LW * (PAPER && !SOFT ? 1.9 : 1.5), { depthTest: false, order: 9 }); scene.add(sig.trail.mesh);
    sig.K = K;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0], 3));
    sig.mat = new THREE.ShaderMaterial({
      transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false,
      uniforms: { uSize: { value: ((PAPER ? (SOFT ? 30 : 36) : 26) * Math.min(W, H)) / 1080 }, uI: { value: 1 } },
      vertexShader: "uniform float uSize; void main(){ gl_PointSize=uSize; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
      fragmentShader: "precision highp float; uniform float uI; void main(){ float r=length(gl_PointCoord-0.5)*2.0; float a=exp(-r*r*7.0)*3.2+exp(-r*r*1.6)*0.5; a*=1.0-smoothstep(0.85,1.0,r); gl_FragColor=vec4(vec3(a*uI),1.0); }",
    });
    sig.head = new THREE.Points(g, sig.mat); sig.head.frustumCulled = false; sig.head.renderOrder = 10; scene.add(sig.head);
    if (PAPER) { sig.scene = new THREE.Scene(); sig.scene.add(sig.trail.mesh); sig.scene.add(sig.head); } // drawn apart, so it can take the accent colour
    const S0 = MA + 0.1 * MW, S1 = MA + 0.9 * MW;
    const hop = (ka, kb, x) => { // x: local time of scene ka, in [S0, S1]
      const A = scenes[ka].sig(x), B = scenes[kb].sig(x - CH), s = ramp(S0, S1, x);
      // up from the old drawing onto the ribbon, along its centre line, and down into the new one
      const f = PORTRAIT ? 2 : 1, lim = RU * 0.72, uA = clamp(A.x * f, -lim, lim), uB = clamp(B.x * f, -lim, lim);
      const R = ribbonMid(lerp(uA, uB, easeInOutCubic(ramp(0.1, 0.9, s))), rphOf(ka, x - MA));
      const w1 = smoother(clamp(s / 0.36)), w2 = smoother(clamp((s - 0.64) / 0.36));
      return A.clone().lerp(R, w1).lerp(B, w2);
    };
    sig.at = (t0) => {
      const t = ((t0 % DURATION) + DURATION) % DURATION, k = Math.min(NSC - 1, Math.floor(t / CH)), x = t - k * CH;
      if (x >= S0) return hop(k, (k + 1) % NSC, x);
      if (x < S1 - CH) return hop((k + NSC - 1) % NSC, k, x + CH);
      return scenes[k].sig(x);
    };
  }

  // ================================================================== stroke pool
  const pool = new DynLines(NS * 2, res, LW, { depthTest: true, order: 5 }); scene.add(pool.mesh);
  pool.mesh.visible = true;
  const bufA = new Float32Array(NS * 6), bufB = new Float32Array(NS * 6), IA = new Float32Array(NS), IB = new Float32Array(NS);
  const prnd = new Float32Array(NS * 2 * 4); { const r = mulberry32(77); for (let i = 0; i < prnd.length; i++) prnd[i] = r(); }

  // ================================================================== camera path (closed spline, one key per scene)
  // tall frame: every scene is staged for one near-level camera, which drifts a little from scene to scene
  const camOf = (s, k) => (WIDE && s.camW ? s.camW : BAND && s.camB ? s.camB : PORTRAIT ? s.camP ?? [V(0.3 + 0.5 * Math.sin(k * 2.4), 7.0 + 0.25 * Math.cos(k * 1.7), 14.0 + 0.5 * Math.sin(k * 1.3 + 1)), V(0.12 * Math.sin(k * 2.4 + 1), 5.6, 0)] : s.cam);
  const camPos = new THREE.CatmullRomCurve3(scenes.map((s, k) => camOf(s, k)[0]), true, "centripetal", 0.5);
  const camTgt = new THREE.CatmullRomCurve3(scenes.map((s, k) => camOf(s, k)[1]), true, "centripetal", 0.5);
  const tgt = V();

  const weight = (l) => sstep(-1.0, 0.6, l) * (1 - sstep(4.0, 5.6, l));
  function pose(t) {
    const a = LOOP(t);
    // camera: glides through one key per scene and slows as it passes each
    const g = (t - 2.5) / CH, gi = Math.floor(g), gf = g - gi;
    const u = fract((gi + lerp(gf, gf * gf * (3 - 2 * gf), 0.55)) / NSC);
    camPos.getPoint(u, camera.position); camTgt.getPoint(u, tgt);
    camera.position.x += 0.12 * Math.sin(a * 3 + 0.6); camera.position.y += 0.07 * Math.sin(a * 5 + 1.9);
    camera.up.set(Math.sin(a * 2 + 0.4) * 0.012, 1, 0);
    if (!PORTRAIT) camera.position.sub(tgt).multiplyScalar(WIDE ? 1.24 : BAND ? 1.15 : 1.06).add(tgt); // keeps the subjects inside the crop of 16:10 and 3:2 screens
    if (BAND) { camera.position.y += WIDE ? 0.62 : 0.6; tgt.y += WIDE ? 0.62 : 0.6; } // the strip: drawing stands on the bottom edge, top fifth stays clear
    camera.lookAt(tgt);
    camera.updateMatrixWorld(true);

    bgMat.uniforms.uLoop.value = a;
    bgMat.uniforms.uPoolA.value.set(-0.52 + 0.2 * Math.cos(a + 1), 0.14 + 0.16 * Math.sin(2 * a + 0.4), LIGHT ? 0.26 : 0.2);
    bgMat.uniforms.uPoolB.value.set(0.55 + 0.18 * Math.cos(a + 3.2), -0.12 + 0.14 * Math.sin(a + 2), LIGHT ? 0.22 : 0.17);
    let gG = 0, gD = 0, gP = 0;
    scenes.forEach((s, k) => { const w = weight(lt(t, k)); gG += w * s.floor[0]; gD += w * s.floor[1]; gP += w * (s.floor[2] ?? 0); });
    gridMat.uniforms.uGrid.value = SOFT ? 1.15 * Math.max(gG, 0.75) : gG * (PAPER ? 0.55 : 1); // edge to edge: the floor lines carry the sides in every scene gridMat.uniforms.uDots.value = gD * (PAPER ? 0.6 : 1);
    gridMat.uniforms.uCenter.value.set(tgt.x, tgt.z);
    const x = (((t - 0.5) % CH) + CH) % CH;
    gridMat.uniforms.uPingR.value = 0.6 + x * 5.0; gridMat.uniforms.uPingA.value = PAPER ? 0 : Math.pow(1 - clamp(x / 2.6), 2) * sstep(0, 0.15, x) * gP;
    gridMat.uniforms.uSpot.value = PAPER ? 0 : 0.8;
    scenes.forEach((s, k) => s.pose(lt(t, k), t, a));
    return a;
  }

  // ================================================================== build blocks + particle forms at each scene's reference pose
  const shapes = [];
  {
    const r = mulberry32(11);
    scenes.forEach((s, k) => {
      const tr = k * CH + 2.5;
      pose(tr); scene.updateMatrixWorld(true); front.updateMatrixWorld(true);
      s.blk = s.blocks(NS, r);
      const sh = s.shape(N, r);
      sh.finalize(tr, r); shapes.push(sh);
    });
  }

  const ptGeo = new THREE.BufferGeometry();
  const posA = new THREE.BufferAttribute(new Float32Array(N * 3), 3), posB = new THREE.BufferAttribute(new Float32Array(N * 3), 3);
  const ampA = new THREE.BufferAttribute(new Float32Array(N), 1), ampB = new THREE.BufferAttribute(new Float32Array(N), 1);
  posA.setUsage(THREE.DynamicDrawUsage); posB.setUsage(THREE.DynamicDrawUsage);
  const rnd = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) rnd[i] = rng();
  ptGeo.setAttribute("position", posA); ptGeo.setAttribute("posA", posA); ptGeo.setAttribute("posB", posB); ptGeo.setAttribute("ampA", ampA); ptGeo.setAttribute("ampB", ampB);
  ptGeo.setAttribute("rnd", new THREE.BufferAttribute(rnd, 4));
  const PX = H / (2 * Math.tan((FOV * Math.PI) / 360));
  const ptUniforms = () => ({ uMix: { value: 0 }, uLoop: { value: 0 }, uT: { value: 0 }, uFocus: { value: 10 }, uAperture: { value: 0.75 }, uPx: { value: PX }, uSize: { value: 0.0145 }, uGain: { value: 0.5 }, uMaxCoc: { value: 12 }, uSig: { value: V() } });
  const ptMat = new THREE.ShaderMaterial({ vertexShader: S.PT_VERT, fragmentShader: S.PT_FRAG, uniforms: ptUniforms(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true });
  const points = new THREE.Points(ptGeo, ptMat); points.frustumCulled = false; points.renderOrder = 6; scene.add(points);

  const ND = 650, dustGeo = new THREE.BufferGeometry();
  {
    const p = new Float32Array(ND * 3), a = new Float32Array(ND), rr = new Float32Array(ND * 4);
    for (let i = 0; i < ND; i++) { p[i * 3] = (rng() * 2 - 1) * 17; p[i * 3 + 1] = -0.5 + rng() * 10; p[i * 3 + 2] = -15 + rng() * 25; a[i] = 0.35 + 0.65 * rng(); for (let k = 0; k < 4; k++) rr[i * 4 + k] = rng(); }
    const pa = new THREE.BufferAttribute(p, 3);
    dustGeo.setAttribute("position", pa); dustGeo.setAttribute("posA", pa); dustGeo.setAttribute("posB", pa);
    const aa = new THREE.BufferAttribute(a, 1); dustGeo.setAttribute("ampA", aa); dustGeo.setAttribute("ampB", aa); dustGeo.setAttribute("rnd", new THREE.BufferAttribute(rr, 4));
  }
  const dustMat = new THREE.ShaderMaterial({ vertexShader: S.PT_VERT.replace("0.012*vec3", "0.32*vec3"), fragmentShader: S.PT_FRAG, uniforms: ptUniforms(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true });
  dustMat.uniforms.uSize.value = 0.022; dustMat.uniforms.uGain.value = 0.42; dustMat.uniforms.uMaxCoc.value = 30; dustMat.uniforms.uAperture.value = 1.5;
  const dust = new THREE.Points(dustGeo, dustMat); dust.frustumCulled = false; dust.renderOrder = 7; scene.add(dust);

  // ================================================================== competence labels (screen space, set in mono caps)
  const overlay = new THREE.Scene(), ocam = new THREE.OrthographicCamera(0, W, H, 0, -1, 1);
  const labels = [];
  if (opts.labels !== false) {
    const u = Math.min(W, H * (PORTRAIT ? 0.9 : 16 / 9)) / 1920, fs = Math.max(11, Math.round((PORTRAIT ? 47 : 21) * u));
    const lx = Math.round(W * (opts.labelX ?? (PORTRAIT ? 0.19 : 0.165))), ly = Math.round(H * (1 - (opts.labelY ?? (PORTRAIT ? 0.116 : 0.128))));
    scenes.forEach((s, i) => {
      const c = document.createElement("canvas"), g = c.getContext("2d");
      const font = `500 ${fs}px NXMono, "JetBrains Mono", ui-monospace, monospace`;
      g.font = font; try { g.letterSpacing = `${(0.2 * fs).toFixed(1)}px`; } catch (e) {}
      const rule = Math.round(fs * 1.7), gap = Math.round(fs * 0.75), tw = Math.ceil(g.measureText(s.label).width);
      c.width = rule + gap + tw + 4; c.height = Math.round(fs * 1.7);
      g.font = font; try { g.letterSpacing = `${(0.2 * fs).toFixed(1)}px`; } catch (e) {}
      g.fillStyle = "#fff"; g.textBaseline = "middle";
      g.fillRect(0, Math.round(c.height / 2) - 1, rule, Math.max(1.5, fs * 0.09));
      g.fillText(s.label, rule + gap, c.height / 2 + fs * 0.04);
      const tex = new THREE.CanvasTexture(c); tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.colorSpace = THREE.NoColorSpace;
      const mat = new THREE.ShaderMaterial({
        transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false,
        uniforms: { tMap: { value: tex }, uOp: { value: 0 }, uRev: { value: 0 } },
        vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
        fragmentShader: "precision highp float; varying vec2 vUv; uniform sampler2D tMap; uniform float uOp; uniform float uRev; void main(){ float a=texture2D(tMap,vUv).a; float m=1.0-smoothstep(uRev-0.04,uRev,vUv.x); gl_FragColor=vec4(vec3(a*uOp*m*" + (PORTRAIT ? "2.6" : "1.9") + "),1.0); }",
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(c.width, c.height), mat); mesh.frustumCulled = false; overlay.add(mesh);
      labels.push({ mesh, mat, w: c.width, x: lx, y: ly });
    });
  }

  /** dynamic lines that need world matrices */
  function postPose(t, a) {
    scenes.forEach((s, k) => s.post && s.post(lt(t, k), t, a));
    const tr = sig.trail; tr.begin();
    let prev = sig.at(t);
    sig.head.position.copy(prev);
    sig.mat.uniforms.uI.value = 0.9 + 0.25 * Math.sin(a * 63);
    for (let k = 1; k <= sig.K; k++) {
      const p = sig.at(t - k * 0.0105), f0 = 1 - (k - 1) / sig.K, f1 = 1 - k / sig.K;
      if (p.distanceToSquared(prev) > 1e-8) tr.seg(prev, p, 2.6 * f0 * f0, 2.6 * f1 * f1);
      prev = p;
    }
    tr.end();
    labels.forEach((L, k) => {
      const l = lt(t, k), op = sstep(0.4, 0.8, l) * (1 - sstep(3.75, 4.1, l)), e = easeOutCubic(ramp(0.4, 1.25, l));
      L.mat.uniforms.uOp.value = op; L.mat.uniforms.uRev.value = e * 1.05; L.mesh.visible = op > 0.004;
      L.mesh.position.set(Math.round(L.x + L.w / 2 - (1 - e) * 16), L.y, 0);
    });
  }

  const INK = SOFT || opts.inkMax === true, ink = (v) => v + 0.3 * sstep(0.0, 0.12, v) * Math.max(0, 1 - v); // 0.2 → 0.44, 0.5 → 0.65, 1 → 1
  const FLY = SOFT ? 0.86 : 0.7; // how far a stroke dims while it travels

  /** hold a drawing, or let the strokes flow from one drawing to the next */
  function fillPool(t, ia, ib, m, tl) {
    const P = pool.pos.array, Cc = pool.col.array;
    const sp = m >= 0 ? sig.at(ia * CH + MA) : null; // the wave starts where the signal rests
    for (let s = 0; s < 2; s++) {
      const off = s * NS, A = scenes[ia].blk[s], stA = scenes[ia].style(s, lt(t, ia));
      const out = P.subarray(off * 6, (off + NS) * 6);
      if (m < 0) {
        A.eval(t, stA, out, IA);
        for (let i = 0, o = off * 6; i < NS; i++, o += 6) { const v = INK ? ink(IA[i]) : IA[i]; Cc[o] = Cc[o + 1] = Cc[o + 2] = Cc[o + 3] = Cc[o + 4] = Cc[o + 5] = v; }
        continue;
      }
      const B = scenes[ib].blk[s], stB = scenes[ib].style(s, lt(t, ib));
      A.eval(t, stA, bufA, IA); B.eval(t, stB, bufB, IB);
      if (INK) for (let i = 0; i < NS; i++) { IA[i] = ink(IA[i]); IB[i] = ink(IB[i]); }
      if (A.family === B.family) { // the same drawing carried by other objects (the twin leaving its machine): no flight
        const e = smoother(clamp(m * 1.6));
        for (let j = 0; j < NS * 6; j++) out[j] = bufA[j] + (bufB[j] - bufA[j]) * e;
        for (let i = 0, o = off * 6; i < NS; i++, o += 6) { const v = IA[i] + (IB[i] - IA[i]) * e; Cc[o] = Cc[o + 1] = Cc[o + 2] = Cc[o + 3] = Cc[o + 4] = Cc[o + 5] = v; }
        continue;
      }
      // Every vertex leaves when the wave from the signal reaches it, so strokes that share a vertex stay joined.
      // Half way, the strokes comb out into the lanes of one twisting ribbon — the drawing turns liquid — and from
      // the ribbon they are laid down again as the next drawing.
      const chA = A.ch, K = 14, TOT = NS * 2, DU = K / TOT, rph = rphOf(ia, tl);
      for (let i = 0, j = 0, o = off * 6; i < NS; i++, j += 6, o += 6) {
        const hsh = chA[i] * 0.03, g = 2 * i + s, lane = g % K, ql = ((lane + 0.5) / K) * 2 - 1, IR = 0.34 + 0.4 * fract(lane * 0.618);
        let fx = 0, fy = 0, fz = 0, rx0 = 0, ry0 = 0, rz0 = 0, lr = 0;
        for (let e = 0; e < 2; e++) {
          const q = j + e * 3, ax = bufA[q], ay = bufA[q + 1], az = bufA[q + 2];
          const dx = ax - sp.x, dy = ay - sp.y, dz = az - sp.z;
          const d = (0.9 * clamp(Math.sqrt(dx * dx + dy * dy + dz * dz) / 10.5) + hsh) * (1 - FW);
          const p = clamp((m - d) / FW), e1 = smoother(clamp(p / PA)), e2 = smoother(clamp((p - PB) / (1 - PB)));
          // ribbon vertex
          const ru = -RU + 2 * RU * Math.min(1, g / TOT + e * DU), th = 0.55 * ru + rph * 0.45, tp = sstep(1.0, 0.7, Math.abs(ru) / RU), wid = (0.5 + 0.3 * Math.sin(0.7 * ru + 1.0 + rph * 0.5)) * (0.06 + 0.94 * tp); // both ends taper to a point
          const rv = 0.8 * Math.sin(0.5 * ru + rph) + ql * wid * Math.cos(th), rz = 0.9 + 0.5 * Math.cos(0.4 * ru + rph * 0.6) + ql * wid * Math.sin(th);
          const rx = PORTRAIT ? ru * 0.5 : ru, ry = PORTRAIT ? 2.5 + rv * 0.9 : 2.6 + rv; // tall frame: a shorter ribbon, kept in the lower half
          let x = ax + (rx - ax) * e1, y = ay + (ry - ay) * e1, z = az + (rz - az) * e1;
          x += (bufB[q] - x) * e2; y += (bufB[q + 1] - y) * e2; z += (bufB[q + 2] - z) * e2;
          out[q] = x; out[q + 1] = y; out[q + 2] = z;
          let v = IA[i] + (IR * (0.25 + 0.75 * tp) - IA[i]) * e1; v += (IB[i] - v) * e2;
          { const q1 = 1 - e1, dA = 1 - FLY * sstep(1.0, 0.86, e1) * (1 - q1 * q1 * q1), dB = 1 - FLY * sstep(0.0, 0.14, e2) * (1 - e2 * e2 * e2 * e2 * e2); v *= dA * dB; } // in flight a stroke goes quiet: the drawing and the ribbon read, the travel between them does not clutter
          Cc[o + e * 3] = Cc[o + e * 3 + 1] = Cc[o + e * 3 + 2] = v;
          if (e === 0) { fx = x; fy = y; fz = z; rx0 = rx; ry0 = ry; rz0 = rz; } else { fx -= x; fy -= y; fz -= z; lr = Math.hypot(rx - rx0, ry - ry0, rz - rz0); }
        }
        // a stroke pulled far beyond its own length (its two ends heading to different places) thins out instead of drawing a chord
        const L = Math.sqrt(fx * fx + fy * fy + fz * fz);
        if (L > 0.1) {
          const la = Math.hypot(bufA[j] - bufA[j + 3], bufA[j + 1] - bufA[j + 4], bufA[j + 2] - bufA[j + 5]), lb = Math.hypot(bufB[j] - bufB[j + 3], bufB[j + 1] - bufB[j + 4], bufB[j + 2] - bufB[j + 5]);
          const ref = Math.max(la, lb, lr, 0.04) * 2.2;
          if (L > ref) { const k = Math.pow(ref / L, 1.6); for (let c = 0; c < 6; c++) Cc[o + c] *= k; }
        }
      }
    }
    pool.pos.needsUpdate = true; pool.col.needsUpdate = true;
  }

  // ================================================================== post chain
  // post-effect buffers keep the 1x design's size (DEN = pixels per design pixel), so blur, bloom and shadow softness look the same at any resolution
  const DEN = LIVE ? (BAND ? W / 1920 : PORTRAIT ? Math.min(W, H) / 720 : H / 1080) : 1, PW = RW / DEN, PH = RH / DEN;
  const SMP = opts.samples ?? 4;
  const sceneRT = new THREE.WebGLRenderTarget(RW, RH, { type: TYPE, samples: SMP, depthBuffer: true });
  const compRT = new THREE.WebGLRenderTarget(RW, RH, { type: TYPE, samples: LIVE ? 0 : 4, depthBuffer: false });
  const mk = (w, h) => new THREE.WebGLRenderTarget(Math.max(2, Math.round(w)), Math.max(2, Math.round(h)), { type: TYPE, depthBuffer: false });
  const levels = [2, 4, 8, 16].map((s) => ({ a: mk(PW / s, PH / s), b: mk(PW / s, PH / s) }));
  const glassA = mk(PW / 4, PH / 4), glassB = mk(PW / 4, PH / 4);
  const fsScene = new THREE.Scene(), fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const fsMesh = new THREE.Mesh(fsGeo, null); fsMesh.frustumCulled = false; fsScene.add(fsMesh);
  const fsMat = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: S.FS_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
  const downMat = fsMat(S.DOWN_FRAG, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uThresh: { value: 0 } });
  const blurMat = fsMat(S.BLUR_FRAG, { tSrc: { value: null }, uDir: { value: new THREE.Vector2() } });
  const compMat = fsMat(S.COMP_FRAG, { tScene: { value: null }, tB1: { value: null }, tB2: { value: null }, tB3: { value: null }, tB4: { value: null }, uBloom: { value: PAPER ? (SOFT ? 0.32 : 0.1) : LIGHT ? 0.7 : 0.5 }, uStreak: { value: new THREE.Vector2() } });
  const gradeMat = fsMat(S.GRADE_FRAG, { tSrc: { value: null }, uRes: { value: res }, uFrame: { value: 0 }, uGrain: { value: PAPER ? 0 : 0.017 }, uVig: { value: PAPER ? 0 : 0.3 }, uExposure: { value: PAPER ? (SOFT ? 1.45 : 1.7) : 1.0 }, uMono: { value: 0 }, uLight: { value: opts.theme === "dark" || PAPER ? 0 : 1 }, uPaper: { value: PAPER ? 1 : 0 }, tSig: { value: null }, tShadow: { value: null }, uShadow: { value: PAPER && !SOFT ? (opts.shadow ?? 0.5) : 0 }, uShOff: { value: new THREE.Vector2(0, (22 * DEN) / RH) }, uEdge: { value: PAPER ? (WIDE ? 2 : 1) : 0 }, uTop: { value: WIDE && !PAPER ? 1 : 0 }, uSoft: { value: SOFT ? 1 : 0 } });
  const shA = PAPER ? mk(PW / 4, PH / 4) : null, shB = PAPER ? mk(PW / 4, PH / 4) : null;
  const shMat = fsMat(S.SHDOWN_FRAG, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2(DEN / RW, DEN / RH) }, uCap: { value: 0.1 } });
  const sigRT = PAPER ? new THREE.WebGLRenderTarget(RW, RH, { samples: SMP, depthBuffer: false }) : null;
  if (PAPER) { dust.visible = false; points.visible = false; } // a clean page: no motes in the air, no stipple — only drawn lines and flat fills
  const pass = (mat, target) => { fsMesh.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); };

  let curA = -1, curB = -1;
  function render(t, frame = Math.round(t * 30)) {
    t = ((t % DURATION) + DURATION) % DURATION;
    const a = pose(t);
    scene.updateMatrixWorld(true); front.updateMatrixWorld(true);
    postPose(t, a);
    for (const ls of lineSets) ls.apply(t);

    // schedule: each drawing holds, then strokes and swarm flow into the next
    const k = Math.min(NSC - 1, Math.floor(t / CH)), x = t - k * CH;
    let ia = k, ib = k, m = -1;
    if (x < MA + MW - CH) { ia = (k + NSC - 1) % NSC; m = (x + CH - MA) / MW; }
    else if (x >= MA) { ib = (k + 1) % NSC; m = (x - MA) / MW; }
    const tl = m >= 0 ? m * MW : 0; // time inside the transition: continuous across the loop seam
    fillPool(t, ia, ib, m, tl);
    shapes[ia].fill(t, posA.array); posA.needsUpdate = true;
    if (ib !== ia) shapes[ib].fill(t, posB.array); else posB.array.set(posA.array);
    posB.needsUpdate = true;
    if (curA !== ia) { ampA.array.set(shapes[ia].amp); ampA.needsUpdate = true; curA = ia; }
    if (curB !== ib) { ampB.array.set(shapes[ib].amp); ampB.needsUpdate = true; curB = ib; }
    const focus = camera.position.distanceTo(tgt);
    for (const mat of [ptMat, dustMat]) { mat.uniforms.uLoop.value = a; mat.uniforms.uT.value = tl; mat.uniforms.uFocus.value = focus; }
    ptMat.uniforms.uMix.value = Math.max(0, m);
    if (m >= 0) ptMat.uniforms.uSig.value.copy(sig.at((ia * CH + MA)));

    renderer.setRenderTarget(sceneRT); renderer.setClearColor(0x000000, 1); renderer.clear();
    renderer.render(scene, camera);
    let src = sceneRT.texture, sw = RW / DEN, sh = RH / DEN;
    levels.forEach((lv, i) => {
      downMat.uniforms.tSrc.value = src; downMat.uniforms.uTexel.value.set(1 / sw, 1 / sh); downMat.uniforms.uThresh.value = i === 0 ? (LIGHT ? 0.85 : 0.42) : 0;
      pass(downMat, lv.a);
      blurMat.uniforms.tSrc.value = lv.a.texture; blurMat.uniforms.uDir.value.set(1 / lv.a.width, 0); pass(blurMat, lv.b);
      blurMat.uniforms.tSrc.value = lv.b.texture; blurMat.uniforms.uDir.value.set(0, 1 / lv.a.height); pass(blurMat, lv.a);
      src = lv.a.texture; sw = lv.a.width; sh = lv.a.height;
    });
    const anyGlass = glass.some((p) => p.op > 0.01);
    if (anyGlass) {
      downMat.uniforms.tSrc.value = sceneRT.texture; downMat.uniforms.uTexel.value.set(2 * DEN / RW, 2 * DEN / RH); downMat.uniforms.uThresh.value = 0; pass(downMat, glassA);
      for (const s of [1.0, 2.0, 3.0]) {
        blurMat.uniforms.tSrc.value = glassA.texture; blurMat.uniforms.uDir.value.set(s / glassA.width, 0); pass(blurMat, glassB);
        blurMat.uniforms.tSrc.value = glassB.texture; blurMat.uniforms.uDir.value.set(0, s / glassA.height); pass(blurMat, glassA);
      }
      for (const p of glass) p.mat.uniforms.tBlur.value = glassA.texture;
    }
    if (PAPER) {
      shMat.uniforms.tSrc.value = sceneRT.texture; pass(shMat, shA);
      for (const q of [1.0, 2.0]) {
        blurMat.uniforms.tSrc.value = shA.texture; blurMat.uniforms.uDir.value.set(q / shA.width, 0); pass(blurMat, shB);
        blurMat.uniforms.tSrc.value = shB.texture; blurMat.uniforms.uDir.value.set(0, q / shA.height); pass(blurMat, shA);
      }
      gradeMat.uniforms.tShadow.value = shA.texture;
    }
    compMat.uniforms.tScene.value = sceneRT.texture;
    compMat.uniforms.tB1.value = levels[0].a.texture; compMat.uniforms.tB2.value = levels[1].a.texture; compMat.uniforms.tB3.value = levels[2].a.texture; compMat.uniforms.tB4.value = levels[3].a.texture;
    pass(compMat, compRT);
    renderer.autoClear = false; renderer.setRenderTarget(compRT);
    renderer.render(front, camera);
    if (labels.length) renderer.render(overlay, ocam);
    renderer.autoClear = true;
    if (PAPER) { renderer.setRenderTarget(sigRT); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(sig.scene, camera); gradeMat.uniforms.tSig.value = sigRT.texture; }
    gradeMat.uniforms.tSrc.value = compRT.texture; gradeMat.uniforms.uFrame.value = frame % Math.round(DURATION * 30);
    pass(gradeMat, null);
    if (!LIVE) renderer.getContext().finish();
  }

  return { render, renderer, duration: DURATION, tuning: { ptMat, dustMat, compMat, gradeMat, bgMat, gridMat }, dispose: () => renderer.dispose() };
}
