import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SHOWCASE_DATA = {
  rentndbuy: {
    kicker: 'FOUNDER · FULL-STACK · 3D ARCHITECTURAL CLUSTER',
    title: 'RentndBuy',
    desc: 'Direct owner-to-tenant real-estate platform for Palam, Delhi with zero broker commission, gated phone-unlock logging, and requirement posting.',
    url: 'https://rentndbuy.vercel.app/',
    metrics: [
      ['MODEL', 'Zero-Brokerage'],
      ['SECURITY', 'Contact Unlock Audit'],
      ['PRICING', '₹49 / ₹29 mo']
    ]
  },
  sentinelguard: {
    kicker: 'INDIA COD · LIGHTGBM · REAL-TIME SCORING',
    title: 'SentinelGuard',
    desc: 'Real-time RTO risk engine for Indian COD e-commerce with LightGBM scoring, rural address fallback, ₹ cost-benefit optimizer, and batch simulation.',
    url: 'https://sentinelguard-phi.vercel.app/',
    metrics: [
      ['DATASET', '12,000 Orders'],
      ['ENGINE', 'LightGBM + Geo'],
      ['FALLBACK', 'Rural Address']
    ]
  },
  resumeai: {
    kicker: 'AI CAREER ASSISTANT · ATS SCORING · LIVE DEMO',
    title: 'ResumeAI (Career Pro)',
    desc: 'Privacy-first resume analyzer with ATS scoring, ESCO skill matching, bullet rewrite suggestions, highlighted text inspection, and printable reports.',
    url: 'https://iamgautamdutta.github.io/ResumeAI/',
    metrics: [
      ['ATS SCORE', '87 / 100 Engine'],
      ['PARSING', 'In-Browser PDF/DOCX'],
      ['PRIVACY', 'Zero Uploads']
    ]
  },
  fraudshield: {
    kicker: 'FINTECH · AI FRAUD DETECTION · LIVE MONITOR',
    title: 'FraudShield',
    desc: 'Credit card fraud monitoring console with explained weighted risk signals, interactive transaction simulation, CSV export, and visual threshold tuning.',
    url: 'https://iamgautamdutta.github.io/FraudShield/',
    metrics: [
      ['PRECISION', '87% Detection'],
      ['FALSE POS', '0.12% Rate'],
      ['VOLUME', '14.8K Txns']
    ]
  }
};

function isLightTheme() {
  return document.body.classList.contains('light');
}

function getThemePalette() {
  const light = isLightTheme();
  return {
    light,
    accent: light ? 0x5c7f00 : 0xcbff59,
    violet: light ? 0x6b3ec7 : 0xb684ff,
    teal: light ? 0x0d7e6c : 0x5ce2bd,
    coral: light ? 0xd9385a : 0xff6b8b,
    amber: light ? 0xc27803 : 0xf7b955,
    wire: light ? 0x3b491c : 0xcbff59,
    gridMain: light ? 0xb4b8a8 : 0x32352c,
    gridSub: light ? 0xd6d4cd : 0x1d1f1d,
    surface: light ? 0xe5e3dc : 0x191b22,
    particle: light ? 0x4b6500 : 0xdcff8a
  };
}

function makeRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  return renderer;
}

/* ==========================================================================
   1. INTERACTIVE 3D HERO BACKGROUND
   ========================================================================== */
function initHeroScene() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  let renderer;
  try {
    renderer = makeRenderer(canvas);
  } catch {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
  camera.position.set(0, 0.25, 8.6);

  const root = new THREE.Group();
  scene.add(root);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
  keyLight.position.set(5, 6, 6);
  const rimLight = new THREE.PointLight(0xcbff59, 3.4, 24);
  rimLight.position.set(-4.5, 2.5, 3.5);
  const fillLight = new THREE.PointLight(0xb684ff, 2.8, 24);
  fillLight.position.set(4.5, -2.5, 2.5);
  scene.add(new THREE.AmbientLight(0xffffff, 0.55), keyLight, rimLight, fillLight);

  // Outer faceted icosahedron wireframe (subtle atmospheric 3D halo)
  const outerGeo = new THREE.IcosahedronGeometry(2.75, 1);
  const outerWireMat = new THREE.MeshBasicMaterial({
    color: 0xcbff59,
    wireframe: true,
    transparent: true,
    opacity: 0.12
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerWireMat);
  root.add(outerMesh);

  // Inner crystalline core (subtle dark glass depth)
  const innerGeo = new THREE.OctahedronGeometry(1.38, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x16181f,
    emissive: 0x263112,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.85,
    flatShading: true,
    transparent: true,
    opacity: 0.55
  });
  const innerCore = new THREE.Mesh(innerGeo, innerMat);
  root.add(innerCore);

  // Inner wireframe cage
  const innerWireMat = new THREE.MeshBasicMaterial({
    color: 0xb684ff,
    wireframe: true,
    transparent: true,
    opacity: 0.18
  });
  const innerWire = new THREE.Mesh(new THREE.DodecahedronGeometry(1.95, 0), innerWireMat);
  root.add(innerWire);

  // Two clean orbital rings + subtle satellite markers
  const ringSpecs = [
    { r: 3.25, tube: 0.011, rx: 1.18, ry: 0.34, color: 0xcbff59, opacity: 0.28 },
    { r: 3.78, tube: 0.008, rx: -0.92, ry: 0.72, color: 0xb684ff, opacity: 0.22 }
  ];
  const orbitalRings = [];
  const satellites = [];

  ringSpecs.forEach((spec, idx) => {
    const ringMat = new THREE.MeshBasicMaterial({
      color: spec.color,
      transparent: true,
      opacity: spec.opacity
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(spec.r, spec.tube, 12, 120), ringMat);
    ring.rotation.set(spec.rx, spec.ry, 0);
    root.add(ring);
    orbitalRings.push({ ring, mat: ringMat, speed: 0.12 + idx * 0.06 });

    const satMat = new THREE.MeshStandardMaterial({
      color: spec.color,
      emissive: spec.color,
      emissiveIntensity: 0.65,
      roughness: 0.3,
      metalness: 0.5
    });
    const sat = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), satMat);
    ring.add(sat);
    satellites.push({ sat, radius: spec.r, angle: idx * 2.4, speed: 0.48 + idx * 0.14 });
  });

  // 3D Ambient Starfield (restrained and airy) + Subtle Neural Constellation Filaments
  const count = 280;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 3.8 + Math.random() * 9.5;
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i * 3 + 2] = radius * Math.cos(phi) - 1.5;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xdcff8a,
    size: 0.032,
    transparent: true,
    opacity: 0.42,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Subtle connecting constellation lines between nearby inner particles
  const lineVerts = [];
  const sampleCount = 72;
  for (let i = 0; i < sampleCount; i++) {
    const ax = positions[i * 3], ay = positions[i * 3 + 1], az = positions[i * 3 + 2];
    for (let j = i + 1; j < sampleCount; j++) {
      const bx = positions[j * 3], by = positions[j * 3 + 1], bz = positions[j * 3 + 2];
      const d2 = (ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2;
      if (d2 < 8.5) {
        lineVerts.push(ax, ay, az, bx, by, bz);
      }
    }
  }
  const constGeo = new THREE.BufferGeometry();
  constGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
  const constMat = new THREE.LineBasicMaterial({
    color: 0xb684ff,
    transparent: true,
    opacity: 0.11
  });
  const constellation = new THREE.LineSegments(constGeo, constMat);
  scene.add(constellation);

  function syncHeroTheme() {
    const p = getThemePalette();
    outerWireMat.color.setHex(p.wire);
    outerWireMat.opacity = p.light ? 0.15 : 0.12;
    innerWireMat.color.setHex(p.violet);
    innerWireMat.opacity = p.light ? 0.16 : 0.18;
    innerMat.color.setHex(p.light ? 0xd9d7cf : 0x16181f);
    innerMat.emissive.setHex(p.light ? 0x627c24 : 0x263112);
    innerMat.opacity = p.light ? 0.32 : 0.55;
    particleMat.color.setHex(p.particle);
    particleMat.opacity = p.light ? 0.34 : 0.42;
    constMat.color.setHex(p.violet);
    constMat.opacity = p.light ? 0.12 : 0.11;
    rimLight.color.setHex(p.accent);
    fillLight.color.setHex(p.violet);
    orbitalRings[0].mat.color.setHex(p.accent);
    orbitalRings[1].mat.color.setHex(p.violet);
  }
  syncHeroTheme();
  window.addEventListener('themechange', syncHeroTheme);

  let width = 0;
  let height = 0;
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (rect.width === width && rect.height === height) return;
    width = rect.width;
    height = rect.height;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const compact = width < 760;
    root.scale.setScalar(compact ? 0.72 : 1);
    root.position.set(0, compact ? 0.45 : 0.1, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let spinImpulse = 0;

  window.addEventListener('pointermove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  canvas.parentElement.addEventListener('click', (e) => {
    if (!e.target.closest('a, button') && !reducedMotion) {
      spinImpulse = 1.6;
    }
  });

  let isHeroVisible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      isHeroVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 }).observe(canvas.parentElement);
  }

  const clock = new THREE.Clock();
  function renderFrame() {
    if (reducedMotion) {
      renderer.render(scene, camera);
      return;
    }
    requestAnimationFrame(renderFrame);
    if (!isHeroVisible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    currentX += (targetX - currentX) * 0.05;
    currentY += (targetY - currentY) * 0.05;

    const scrollRatio = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
    camera.position.x = currentX * 0.85;
    camera.position.y = 0.25 - currentY * 0.55 - scrollRatio * 0.9;
    camera.position.z = 8.6 + scrollRatio * 2.2;
    camera.lookAt(0, 0, 0);

    spinImpulse *= 0.94;
    const speedBoost = 1 + spinImpulse * 2.2;

    outerMesh.rotation.y += dt * 0.14 * speedBoost;
    outerMesh.rotation.x += dt * 0.07;
    innerCore.rotation.y -= dt * 0.28 * speedBoost;
    innerCore.rotation.z += dt * 0.12;
    innerWire.rotation.y += dt * 0.18 * speedBoost;
    innerWire.rotation.z -= dt * 0.09;

    const breathe = 1 + Math.sin(t * 1.4) * 0.035 + spinImpulse * 0.04;
    innerCore.scale.setScalar(breathe);

    orbitalRings.forEach((item, i) => {
      item.ring.rotation.z += dt * item.speed * speedBoost * (i % 2 === 0 ? 1 : -1);
    });
    satellites.forEach((s) => {
      s.angle += dt * s.speed * speedBoost;
      s.sat.position.set(Math.cos(s.angle) * s.radius, Math.sin(s.angle) * s.radius, 0);
      s.sat.rotation.x += dt * 1.5;
      s.sat.rotation.y += dt * 1.8;
    });

    particles.rotation.y = t * 0.025 + currentX * 0.12;
    particles.rotation.x = currentY * 0.08;
    constellation.rotation.copy(particles.rotation);

    renderer.render(scene, camera);
  }
  renderFrame();
}

/* ==========================================================================
   2. FULL 3D PROJECT SHOWCASE STAGE (ORBIT CONTROLS + 4 MODELS)
   ========================================================================== */
function buildRentndBuyModel(p) {
  const group = new THREE.Group();

  // Base architectural platform
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x17312e, roughness: 0.4, metalness: 0.5 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.55, 0.16, 48), baseMat);
  base.position.y = -1.15;
  group.add(base);

  const gridRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.38, 0.022, 12, 96),
    new THREE.MeshBasicMaterial({ color: p.teal, transparent: true, opacity: 0.75 })
  );
  gridRing.rotation.x = Math.PI / 2;
  gridRing.position.y = -1.06;
  group.add(gridRing);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x214540, roughness: 0.35, metalness: 0.4 });
  const roofMat = new THREE.MeshStandardMaterial({ color: p.accent, emissive: p.accent, emissiveIntensity: 0.25, roughness: 0.3, metalness: 0.45 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0xeaffb0, emissive: p.accent, emissiveIntensity: 0.9, roughness: 0.1 });

  // Main Tower + crisp glowing edges
  const towerGeo = new THREE.BoxGeometry(1.15, 2.05, 1.15);
  const tower = new THREE.Mesh(towerGeo, wallMat);
  tower.position.set(-0.35, -0.04, -0.15);
  tower.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(towerGeo),
    new THREE.LineBasicMaterial({ color: p.teal, transparent: true, opacity: 0.45 })
  ));
  group.add(tower);

  const towerCap = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.14, 1.25), roofMat);
  towerCap.position.set(-0.35, 1.04, -0.15);
  group.add(towerCap);

  // Glowing apartment windows on tower
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 2; col++) {
      const winF = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.05), winMat);
      winF.position.set(-0.62 + col * 0.54, -0.62 + row * 0.44, 0.43);
      group.add(winF);

      const winS = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.26), winMat);
      winS.position.set(-0.93, -0.62 + row * 0.44, -0.4 + col * 0.5);
      group.add(winS);
    }
  }

  // Villa / Townhouse with pitched roof + edge highlight
  const villaGeo = new THREE.BoxGeometry(1.05, 1.02, 1.05);
  const villa = new THREE.Mesh(villaGeo, wallMat);
  villa.position.set(0.82, -0.55, 0.38);
  villa.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(villaGeo),
    new THREE.LineBasicMaterial({ color: p.accent, transparent: true, opacity: 0.4 })
  ));
  group.add(villa);

  const villaRoof = new THREE.Mesh(new THREE.ConeGeometry(0.86, 0.65, 4), roofMat);
  villaRoof.position.set(0.82, 0.28, 0.38);
  villaRoof.rotation.y = Math.PI / 4;
  group.add(villaRoof);

  const door = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.46, 0.06), winMat);
  door.position.set(0.82, -0.83, 0.92);
  group.add(door);

  // Verification orbit rings around buildings
  const orbitA = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.018, 12, 100),
    new THREE.MeshBasicMaterial({ color: p.accent, transparent: true, opacity: 0.65 })
  );
  orbitA.rotation.set(1.15, 0.3, 0);
  group.add(orbitA);

  const orbitB = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.016, 12, 100),
    new THREE.MeshBasicMaterial({ color: p.teal, transparent: true, opacity: 0.55 })
  );
  orbitB.rotation.set(-0.95, -0.4, 0);
  group.add(orbitB);

  const nodeMat = new THREE.MeshStandardMaterial({ color: p.accent, emissive: p.accent, emissiveIntensity: 0.8 });
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), nodeMat);
  beacon.position.set(-0.35, 1.48, -0.15);
  group.add(beacon);

  group.userData.animate = (t) => {
    orbitA.rotation.z = t * 0.45;
    orbitB.rotation.z = -t * 0.6;
    beacon.rotation.y = t * 1.4;
    beacon.position.y = 1.48 + Math.sin(t * 2.2) * 0.1;
  };
  return group;
}

function buildSentinelGuardModel(p) {
  const group = new THREE.Group();

  // Central Shield Core
  const shieldGeo = new THREE.OctahedronGeometry(0.95, 0);
  const shieldMat = new THREE.MeshStandardMaterial({
    color: 0x263521,
    emissive: p.accent,
    emissiveIntensity: 0.35,
    roughness: 0.2,
    metalness: 0.85,
    flatShading: true
  });
  const shield = new THREE.Mesh(shieldGeo, shieldMat);
  shield.scale.set(1.05, 1.35, 0.55);
  group.add(shield);

  const shieldWire = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.08, 0),
    new THREE.MeshBasicMaterial({ color: p.accent, wireframe: true, transparent: true, opacity: 0.7 })
  );
  shieldWire.scale.set(1.05, 1.35, 0.55);
  group.add(shieldWire);

  // Laser scan plane ring
  const scanRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.95, 0.022, 12, 96),
    new THREE.MeshBasicMaterial({ color: p.accent, transparent: true, opacity: 0.85 })
  );
  scanRing.rotation.x = Math.PI / 2;
  group.add(scanRing);

  // Orbiting COD Parcel Cubes
  const parcels = [];
  const parcelColors = [p.accent, p.amber, p.teal, p.coral];
  const parcelGroup = new THREE.Group();
  group.add(parcelGroup);

  parcelColors.forEach((col, i) => {
    const angle = (i / parcelColors.length) * Math.PI * 2;
    const holder = new THREE.Group();
    const boxGeo = new THREE.BoxGeometry(0.46, 0.46, 0.46);
    const box = new THREE.Mesh(
      boxGeo,
      new THREE.MeshStandardMaterial({ color: 0x4b4236, roughness: 0.35, metalness: 0.45 })
    );
    const boxEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(boxGeo),
      new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.85 })
    );
    const tape = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.08, 0.14),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.75 })
    );
    tape.position.y = 0.21;
    const tag = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 12, 12),
      new THREE.MeshBasicMaterial({ color: col })
    );
    tag.position.set(0, 0.38, 0);

    holder.add(box, boxEdges, tape, tag);
    holder.position.set(Math.cos(angle) * 1.78, Math.sin(i * 1.5) * 0.32, Math.sin(angle) * 1.78);
    parcelGroup.add(holder);
    parcels.push({ holder, baseY: holder.position.y, phase: i * 1.3 });
  });

  group.userData.animate = (t) => {
    shield.rotation.y = t * 0.55;
    shieldWire.rotation.y = -t * 0.35;
    parcelGroup.rotation.y = t * 0.42;
    scanRing.position.y = Math.sin(t * 1.8) * 1.05;
    parcels.forEach((item) => {
      item.holder.position.y = item.baseY + Math.sin(t * 2.1 + item.phase) * 0.16;
      item.holder.rotation.x = t * 0.7 + item.phase;
      item.holder.rotation.y = t * 0.9;
    });
  };
  return group;
}

function buildResumeAIModel(p) {
  const group = new THREE.Group();

  // Holographic Document Slabs
  const slabMat = new THREE.MeshStandardMaterial({
    color: 0x1a1e38,
    emissive: 0x26204d,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.7,
    transparent: true,
    opacity: 0.92
  });

  const mainSlab = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.08, 0.08), slabMat);
  mainSlab.rotation.y = -0.18;
  group.add(mainSlab);

  const backSlab = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 1.95, 0.04),
    new THREE.MeshBasicMaterial({ color: p.violet, transparent: true, opacity: 0.12 })
  );
  backSlab.position.set(-0.22, -0.08, -0.24);
  backSlab.rotation.y = -0.18;
  backSlab.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.45, 1.95, 0.04)),
    new THREE.LineBasicMaterial({ color: p.teal, transparent: true, opacity: 0.45 })
  ));
  group.add(backSlab);

  const slabBorder = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.58, 2.11, 0.1)),
    new THREE.LineBasicMaterial({ color: p.violet, transparent: true, opacity: 0.85 })
  );
  mainSlab.add(slabBorder);

  // Glowing resume content bars inside slab
  const barWidths = [0.65, 1.05, 0.92, 0.78, 1.0, 0.6];
  barWidths.forEach((w, idx) => {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.09, 0.04),
      new THREE.MeshStandardMaterial({
        color: idx === 0 ? p.accent : p.violet,
        emissive: idx === 0 ? p.accent : p.violet,
        emissiveIntensity: 0.65
      })
    );
    bar.position.set(-0.55 + w * 0.5, 0.62 - idx * 0.26, 0.06);
    mainSlab.add(bar);
  });

  // Floating 87% ATS Score Ring
  const atsGroup = new THREE.Group();
  atsGroup.position.set(0.98, 0.45, 0.52);
  const atsRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.065, 16, 48, Math.PI * 1.74),
    new THREE.MeshStandardMaterial({ color: p.teal, emissive: p.teal, emissiveIntensity: 0.75 })
  );
  const atsTrack = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.03, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0x3b425c, transparent: true, opacity: 0.55 })
  );
  const atsCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshStandardMaterial({ color: p.accent, emissive: p.accent, emissiveIntensity: 0.7 })
  );
  atsGroup.add(atsTrack, atsRing, atsCore);
  group.add(atsGroup);

  // Neural skill nodes orbiting
  const neuralRing = new THREE.Group();
  group.add(neuralRing);
  const nodes = [];
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 16, 16),
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? p.violet : p.teal,
        emissive: i % 2 === 0 ? p.violet : p.teal,
        emissiveIntensity: 0.85
      })
    );
    node.position.set(Math.cos(angle) * 1.7, Math.sin(angle * 2) * 0.55, Math.sin(angle) * 1.7);
    neuralRing.add(node);
    nodes.push(node);
  }

  group.userData.animate = (t) => {
    mainSlab.position.y = Math.sin(t * 1.4) * 0.08;
    mainSlab.rotation.y = -0.18 + Math.sin(t * 0.8) * 0.14;
    atsGroup.position.y = 0.45 + Math.cos(t * 1.8) * 0.1;
    atsRing.rotation.z = t * 0.6;
    atsCore.rotation.y = t * 1.4;
    neuralRing.rotation.y = -t * 0.48;
  };
  return group;
}

function buildFraudShieldModel(p) {
  const group = new THREE.Group();

  // Crystalline Risk Core
  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.75, 0),
    new THREE.MeshStandardMaterial({
      color: 0x221933,
      emissive: p.violet,
      emissiveIntensity: 0.55,
      roughness: 0.15,
      metalness: 0.9,
      flatShading: true
    })
  );
  crystal.position.y = 0.35;
  group.add(crystal);

  const crystalCage = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.05, 0),
    new THREE.MeshBasicMaterial({ color: p.violet, wireframe: true, transparent: true, opacity: 0.45 })
  );
  crystalCage.position.y = 0.35;
  group.add(crystalCage);

  // 10-bar 3D Telemetry Histogram Arc around the core
  const bars = [];
  const barCount = 10;
  for (let i = 0; i < barCount; i++) {
    const angle = (i / barCount) * Math.PI * 2;
    const isAnomaly = i === 2 || i === 7;
    const col = isAnomaly ? p.coral : p.accent;
    const barMat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: isAnomaly ? 0.95 : 0.45,
      roughness: 0.25,
      metalness: 0.6
    });
    const barGeo = new THREE.BoxGeometry(0.24, 1, 0.24);
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(barGeo),
      new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.75 })
    ));
    const radius = 1.65;
    bar.position.set(Math.cos(angle) * radius, -0.65, Math.sin(angle) * radius);
    bar.lookAt(0, -0.65, 0);
    group.add(bar);
    bars.push({ bar, phase: i * 0.65, isAnomaly });
  }

  // Radar ring
  const radar = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.018, 12, 96),
    new THREE.MeshBasicMaterial({ color: p.coral, transparent: true, opacity: 0.55 })
  );
  radar.rotation.x = Math.PI / 2;
  radar.position.y = -0.95;
  group.add(radar);

  group.userData.animate = (t) => {
    crystal.rotation.y = t * 0.7;
    crystal.rotation.z = Math.sin(t * 0.9) * 0.18;
    crystalCage.rotation.y = -t * 0.45;
    bars.forEach((b) => {
      const h = b.isAnomaly
        ? 1.15 + Math.abs(Math.sin(t * 3.4 + b.phase)) * 0.75
        : 0.45 + Math.abs(Math.sin(t * 1.5 + b.phase)) * 0.6;
      b.bar.scale.y = h;
      b.bar.position.y = -0.95 + h * 0.5;
    });
  };
  return group;
}

function initShowcaseScene() {
  const canvas = document.getElementById('showcase-canvas');
  if (!canvas) return;

  let renderer;
  try {
    renderer = makeRenderer(canvas);
  } catch {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  const DEFAULT_POS = new THREE.Vector3(3.6, 2.3, 4.9);
  camera.position.copy(DEFAULT_POS);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 2.8;
  controls.maxDistance = 9.5;
  controls.maxPolarAngle = Math.PI * 0.78;
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 1.45;

  const hemiLight = new THREE.HemisphereLight(0xf5f8ff, 0x1d2029, 0.95);
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(5, 7, 5);
  const rimLight = new THREE.DirectionalLight(0xe6f0ff, 1.15);
  rimLight.position.set(-5, 4, -5);
  const fillA = new THREE.PointLight(0xcbff59, 4.2, 20);
  fillA.position.set(-4, 3, 3);
  const fillB = new THREE.PointLight(0xb684ff, 3.4, 20);
  fillB.position.set(4, -1, -4);
  scene.add(hemiLight, keyLight, rimLight, fillA, fillB);

  let gridHelper = new THREE.GridHelper(10, 20, 0x32352c, 0x1d1f1d);
  gridHelper.position.y = -1.25;
  scene.add(gridHelper);

  // Floating holographic dust motes inside the 3D showcase stage
  const moteCount = 90;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 7.5;
    motePos[i * 3 + 1] = -0.9 + Math.random() * 3.4;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 7.5;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xcbff59,
    size: 0.04,
    transparent: true,
    opacity: 0.45
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  let activeKey = 'rentndbuy';
  let activeModel = null;
  let enterProgress = 1;

  function buildActiveModel(key) {
    if (activeModel) {
      scene.remove(activeModel);
    }
    const p = getThemePalette();
    if (key === 'rentndbuy') activeModel = buildRentndBuyModel(p);
    else if (key === 'sentinelguard') activeModel = buildSentinelGuardModel(p);
    else if (key === 'resumeai') activeModel = buildResumeAIModel(p);
    else activeModel = buildFraudShieldModel(p);
    enterProgress = reducedMotion ? 1 : 0;
    if (!reducedMotion) activeModel.scale.setScalar(0.76);
    scene.add(activeModel);
  }

  function updateGridTheme() {
    const p = getThemePalette();
    scene.remove(gridHelper);
    gridHelper = new THREE.GridHelper(10, 20, p.gridMain, p.gridSub);
    gridHelper.position.y = -1.25;
    scene.add(gridHelper);
    fillA.color.setHex(p.accent);
    fillB.color.setHex(p.violet);
    moteMat.color.setHex(p.accent);
    moteMat.opacity = p.light ? 0.35 : 0.45;
    buildActiveModel(activeKey);
  }
  updateGridTheme();
  window.addEventListener('themechange', updateGridTheme);

  const kickerEl = document.getElementById('showcase-kicker');
  const titleEl = document.getElementById('showcase-title');
  const descEl = document.getElementById('showcase-desc');
  const metricsEl = document.getElementById('showcase-metrics');
  const linkEl = document.getElementById('showcase-live-link');
  const tabs = [...document.querySelectorAll('.showcase-tab')];

  function selectShowcase(key) {
    if (!SHOWCASE_DATA[key]) return;
    activeKey = key;
    const data = SHOWCASE_DATA[key];
    buildActiveModel(key);

    tabs.forEach((tab) => {
      const active = tab.dataset.scene === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (kickerEl) kickerEl.textContent = data.kicker;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (linkEl) linkEl.href = data.url;
    if (metricsEl) {
      metricsEl.replaceChildren(...data.metrics.map(([label, val]) => {
        const box = document.createElement('div');
        const sm = document.createElement('small');
        const b = document.createElement('b');
        sm.textContent = label;
        b.textContent = val;
        box.append(sm, b);
        return box;
      }));
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => selectShowcase(tab.dataset.scene));
  });

  const autoRotateBtn = document.getElementById('showcase-autorotate');
  if (autoRotateBtn) {
    autoRotateBtn.addEventListener('click', () => {
      controls.autoRotate = !controls.autoRotate;
      autoRotateBtn.classList.toggle('is-active', controls.autoRotate);
      autoRotateBtn.setAttribute('aria-pressed', String(controls.autoRotate));
      autoRotateBtn.textContent = `AUTO-ORBIT: ${controls.autoRotate ? 'ON' : 'OFF'}`;
    });
  }

  const resetBtn = document.getElementById('showcase-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      camera.position.copy(DEFAULT_POS);
      controls.target.set(0, 0, 0);
      controls.update();
    });
  }

  const zoomInBtn = document.getElementById('showcase-zoom-in');
  const zoomOutBtn = document.getElementById('showcase-zoom-out');
  function zoomStep(factor) {
    const offset = camera.position.clone().sub(controls.target);
    const nextLength = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
    offset.setLength(nextLength);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }
  zoomInBtn?.addEventListener('click', () => zoomStep(0.84));
  zoomOutBtn?.addEventListener('click', () => zoomStep(1.18));

  window.__showcaseAPI = {
    select: (key) => selectShowcase(key)
  };

  let width = 0;
  let height = 0;
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (rect.width === width && rect.height === height) return;
    width = rect.width;
    height = rect.height;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  let isShowcaseVisible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      isShowcaseVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 }).observe(canvas.parentElement);
  }

  const clock = new THREE.Clock();
  function animate() {
    if (!reducedMotion) requestAnimationFrame(animate);
    if (!isShowcaseVisible && !reducedMotion) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    if (enterProgress < 1 && activeModel) {
      enterProgress = Math.min(1, enterProgress + dt * 3.6);
      const eased = 1 - Math.pow(1 - enterProgress, 3);
      activeModel.scale.setScalar(0.76 + 0.24 * eased);
    }
    if (activeModel?.userData?.animate && !reducedMotion) {
      activeModel.userData.animate(t);
    }
    if (!reducedMotion) {
      motes.rotation.y = t * 0.04;
    }
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
}

initHeroScene();
initShowcaseScene();
