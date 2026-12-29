"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type LabMode = "orbit" | "wave" | "morph";
export type MorphShape = "torus" | "helix" | "sphere";

export type ThreeCanvasProps = {
  mode: LabMode;
  morphShape: MorphShape;
  wireframe: boolean;
  autoRotate: boolean;
  energy: number;
  zoom: number;
  pulseSeq: number;
  resetSeq: number;
  onFpsChange?: (fps: number) => void;
};

const PALETTE = {
  ink: 0x15130f,
  paper: 0xf3efe6,
  flame: 0xff5a1f,
  butter: 0xffd84a,
  mint: 0x19b394,
  cobalt: 0x2b45ff,
} as const;

type Shockwave = {
  x: number;
  z: number;
  age: number;
  strength: number;
};

type OrbitSatellite = {
  mesh: THREE.Mesh;
  radius: number;
  speed: number;
  phase: number;
  tiltX: number;
  tiltZ: number;
  baseScale: number;
};

type AmbientParticle = {
  basePos: THREE.Vector3;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  phase: number;
  scale: number;
};

function createGlowSprite(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 2, half, half, half);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.35, "rgba(255, 255, 255, 0.85)");
    grad.addColorStop(0.7, "rgba(255, 255, 255, 0.25)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function buildMorphTargets(count: number): Record<MorphShape, Float32Array> {
  const torus = new Float32Array(count * 3);
  const helix = new Float32Array(count * 3);
  const sphere = new Float32Array(count * 3);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const idx = i * 3;

    // 1. Torus Knot (p = 3, q = 4) dengan ketebalan organik
    const p = 3;
    const q = 4;
    const r = 1.95 + 0.65 * Math.cos(q * t);
    const tubeAngle = (i * 1.7) % (Math.PI * 2);
    const tubeRadius = 0.28 + ((i % 7) / 7) * 0.14;
    const cx = r * Math.cos(p * t);
    const cy = 0.72 * Math.sin(q * t);
    const cz = r * Math.sin(p * t);
    torus[idx] = cx + Math.cos(tubeAngle) * tubeRadius;
    torus[idx + 1] = cy + Math.sin(tubeAngle) * tubeRadius;
    torus[idx + 2] = cz + Math.sin(tubeAngle * 0.7) * tubeRadius;

    // 2. Double Helix DNA + rung bridges
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const isBridge = i % 11 === 0;
    const progress = i / count - 0.5;
    const angle = progress * Math.PI * 7 + strand;
    const helixR = isBridge ? ((i % 5) - 2) * 0.6 : 1.55;
    helix[idx] = Math.cos(angle) * helixR;
    helix[idx + 1] = progress * 5.4;
    helix[idx + 2] = Math.sin(angle) * helixR;

    // 3. Fibonacci Sphere Shell + inner halo
    const y = 1 - (i / (count - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const shellScale = i % 6 === 0 ? 1.45 : 2.55;
    sphere[idx] = Math.cos(theta) * rad * shellScale;
    sphere[idx + 1] = y * shellScale;
    sphere[idx + 2] = Math.sin(theta) * rad * shellScale;
  }

  return { torus, helix, sphere };
}

export default function ThreeCanvas({
  mode,
  morphShape,
  wireframe,
  autoRotate,
  energy,
  zoom,
  pulseSeq,
  resetSeq,
  onFpsChange,
}: ThreeCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  // Refs agar loop animasi membaca props terbaru tanpa menginisialisasi ulang WebGL
  const stateRef = useRef({
    mode,
    morphShape,
    wireframe,
    autoRotate,
    energy,
    zoom,
    onFpsChange,
  });

  useEffect(() => {
    stateRef.current = {
      mode,
      morphShape,
      wireframe,
      autoRotate,
      energy,
      zoom,
      onFpsChange,
    };
  }, [mode, morphShape, wireframe, autoRotate, energy, zoom, onFpsChange]);

  const triggerPulseRef = useRef<((nx?: number, ny?: number) => void) | null>(
    null,
  );
  const resetViewRef = useRef<(() => void) | null>(null);
  const prevPulseSeq = useRef(pulseSeq);
  const prevResetSeq = useRef(resetSeq);

  useEffect(() => {
    if (pulseSeq !== prevPulseSeq.current) {
      prevPulseSeq.current = pulseSeq;
      triggerPulseRef.current?.(0, 0);
    }
  }, [pulseSeq]);

  useEffect(() => {
    if (resetSeq !== prevResetSeq.current) {
      prevResetSeq.current = resetSeq;
      resetViewRef.current?.();
    }
  }, [resetSeq]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      const fallback = document.createElement("div");
      fallback.className =
        "flex h-full w-full flex-col items-center justify-center bg-ink p-8 text-center text-paper";
      const title = document.createElement("p");
      title.className = "font-mono text-sm font-bold text-butter";
      title.textContent = "WEBGL TIDAK TERSEDIA";
      const desc = document.createElement("p");
      desc.className = "mt-2 max-w-md text-sm text-paper/70";
      desc.textContent =
        "Browser atau perangkat kamu saat ini tidak mendukung akselerasi WebGL untuk menampilkan canvas 3D Three.js.";
      fallback.append(title, desc);
      container.replaceChildren(fallback);
      return () => {
        container.replaceChildren();
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(PALETTE.ink, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(PALETTE.ink, 0.042);

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    const baseCameraZ = 9.2;
    camera.position.set(0, 0.6, baseCameraZ);
    renderer.setSize(width, height, false);

    // Pencahayaan dramatis bergaya studio
    const ambient = new THREE.AmbientLight(PALETTE.paper, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(PALETTE.butter, 2.4);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimFlame = new THREE.PointLight(PALETTE.flame, 18, 22, 1.5);
    rimFlame.position.set(-5, 3, 3);
    scene.add(rimFlame);

    const rimMint = new THREE.PointLight(PALETTE.mint, 16, 22, 1.5);
    rimMint.position.set(5, -3, 4);
    scene.add(rimMint);

    const rimCobalt = new THREE.PointLight(PALETTE.cobalt, 14, 24, 1.5);
    rimCobalt.position.set(0, 4, -5);
    scene.add(rimCobalt);

    // Grup utama yang bisa diputar dengan drag
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // =====================================================
    // MODE 1: KINETIC ORBIT CORE
    // =====================================================
    const orbitGroup = new THREE.Group();
    stageGroup.add(orbitGroup);

    const coreGeo = trackGeo(new THREE.IcosahedronGeometry(1.38, 1));
    const coreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: PALETTE.flame,
        emissive: PALETTE.flame,
        emissiveIntensity: 0.18,
        roughness: 0.25,
        metalness: 0.2,
        flatShading: true,
      }),
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    orbitGroup.add(coreMesh);

    const coreWireGeo = trackGeo(new THREE.IcosahedronGeometry(1.43, 1));
    const coreWireMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: PALETTE.butter,
        wireframe: true,
        transparent: true,
        opacity: 0.72,
      }),
    );
    const coreWire = new THREE.Mesh(coreWireGeo, coreWireMat);
    orbitGroup.add(coreWire);

    const innerGeo = trackGeo(new THREE.OctahedronGeometry(0.76, 0));
    const innerMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: PALETTE.butter,
        emissive: PALETTE.butter,
        emissiveIntensity: 0.45,
        roughness: 0.2,
        metalness: 0.5,
      }),
    );
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    orbitGroup.add(innerMesh);

    // 3 Cincin Orbital
    const ringConfigs = [
      { radius: 2.35, tube: 0.045, color: PALETTE.mint, rx: 1.05, ry: 0.3 },
      { radius: 2.85, tube: 0.038, color: PALETTE.butter, rx: -0.75, ry: 0.85 },
      { radius: 3.35, tube: 0.032, color: PALETTE.cobalt, rx: 0.42, ry: -1.1 },
    ];
    const rings: THREE.Mesh[] = [];
    for (const cfg of ringConfigs) {
      const rGeo = trackGeo(
        new THREE.TorusGeometry(cfg.radius, cfg.tube, 14, 96),
      );
      const rMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: cfg.color,
          emissiveIntensity: 0.35,
          roughness: 0.3,
          metalness: 0.35,
        }),
      );
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.set(cfg.rx, cfg.ry, 0);
      orbitGroup.add(rMesh);
      rings.push(rMesh);
    }

    // Satelit Geometris Mengorbit
    const satGeos = [
      trackGeo(new THREE.BoxGeometry(0.32, 0.32, 0.32)),
      trackGeo(new THREE.OctahedronGeometry(0.24, 0)),
      trackGeo(new THREE.TetrahedronGeometry(0.28, 0)),
    ];
    const satColors = [
      PALETTE.butter,
      PALETTE.mint,
      PALETTE.flame,
      PALETTE.cobalt,
      PALETTE.paper,
      PALETTE.butter,
    ];
    const satellites: OrbitSatellite[] = [];
    for (let i = 0; i < 6; i++) {
      const sMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: satColors[i],
          emissive: satColors[i],
          emissiveIntensity: 0.25,
          roughness: 0.25,
          metalness: 0.2,
          flatShading: true,
        }),
      );
      const sMesh = new THREE.Mesh(satGeos[i % satGeos.length], sMat);
      orbitGroup.add(sMesh);
      satellites.push({
        mesh: sMesh,
        radius: 2.3 + (i % 3) * 0.55,
        speed: 0.55 + i * 0.14,
        phase: (i / 6) * Math.PI * 2,
        tiltX: ((i % 3) - 1) * 0.65,
        tiltZ: ((i % 2) - 0.5) * 0.7,
        baseScale: 0.85 + (i % 3) * 0.18,
      });
    }

    // 320 Micro-Cubes Mengelilingi Core (reaktif kursor & klik)
    const ambientCount = 320;
    const cubeGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.11, 0.11));
    const cubeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.3,
        metalness: 0.2,
      }),
    );
    const ambientInstanced = new THREE.InstancedMesh(
      cubeGeo,
      cubeMat,
      ambientCount,
    );
    orbitGroup.add(ambientInstanced);

    const paletteCycle = [
      PALETTE.flame,
      PALETTE.butter,
      PALETTE.mint,
      PALETTE.cobalt,
      PALETTE.paper,
    ];
    const ambientParticles: AmbientParticle[] = [];
    const tmpColor = new THREE.Color();

    for (let i = 0; i < ambientCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 3.5 + Math.random() * 2.8;
      const bx = radius * Math.sin(phi) * Math.cos(theta);
      const by = radius * Math.sin(phi) * Math.sin(theta);
      const bz = radius * Math.cos(phi);
      const basePos = new THREE.Vector3(bx, by, bz);

      ambientParticles.push({
        basePos,
        pos: basePos.clone(),
        vel: new THREE.Vector3(),
        phase: Math.random() * Math.PI * 2,
        scale: 0.6 + Math.random() * 0.9,
      });

      tmpColor.setHex(paletteCycle[i % paletteCycle.length]);
      ambientInstanced.setColorAt(i, tmpColor);
    }
    if (ambientInstanced.instanceColor) {
      ambientInstanced.instanceColor.needsUpdate = true;
    }

    // =====================================================
    // MODE 2: WAVE MATRIX (18x18 = 324 CUBES)
    // =====================================================
    const waveGroup = new THREE.Group();
    waveGroup.visible = false;
    waveGroup.rotation.x = 0.58;
    waveGroup.rotation.z = -0.32;
    stageGroup.add(waveGroup);

    const gridN = 18;
    const totalTiles = gridN * gridN;
    const spacing = 0.36;
    const tileGeo = trackGeo(new THREE.BoxGeometry(0.27, 1, 0.27));
    const tileMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.28,
        metalness: 0.15,
      }),
    );
    const waveInstanced = new THREE.InstancedMesh(tileGeo, tileMat, totalTiles);
    waveGroup.add(waveInstanced);

    const tileCoords: { x: number; z: number }[] = [];
    for (let gx = 0; gx < gridN; gx++) {
      for (let gz = 0; gz < gridN; gz++) {
        const x = (gx - (gridN - 1) / 2) * spacing;
        const z = (gz - (gridN - 1) / 2) * spacing;
        tileCoords.push({ x, z });
      }
    }
    tmpColor.setHex(PALETTE.mint);
    waveInstanced.setColorAt(0, tmpColor);
    if (waveInstanced.instanceColor) {
      waveInstanced.instanceColor.needsUpdate = true;
    }

    // =====================================================
    // MODE 3: PARTICLE MORPH CONSTELLATION
    // =====================================================
    const morphGroup = new THREE.Group();
    morphGroup.visible = false;
    stageGroup.add(morphGroup);

    const morphCount = 1400;
    const morphTargets = buildMorphTargets(morphCount);
    const morphPositions = new Float32Array(morphTargets.torus);
    const morphVelocities = new Float32Array(morphCount * 3);
    const morphColors = new Float32Array(morphCount * 3);

    for (let i = 0; i < morphCount; i++) {
      tmpColor.setHex(paletteCycle[i % paletteCycle.length]);
      morphColors[i * 3] = tmpColor.r;
      morphColors[i * 3 + 1] = tmpColor.g;
      morphColors[i * 3 + 2] = tmpColor.b;
    }

    const morphGeo = trackGeo(new THREE.BufferGeometry());
    const morphPosAttr = new THREE.BufferAttribute(morphPositions, 3);
    morphGeo.setAttribute("position", morphPosAttr);
    morphGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(morphColors, 3),
    );

    const glowTex = createGlowSprite();
    textures.push(glowTex);

    const morphMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.19,
        map: glowTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    const morphPoints = new THREE.Points(morphGeo, morphMat);
    morphGroup.add(morphPoints);

    // Wireframe guide halus di tengah morph
    const morphCageGeo = trackGeo(new THREE.IcosahedronGeometry(1.15, 1));
    const morphCageMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: PALETTE.paper,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      }),
    );
    const morphCage = new THREE.Mesh(morphCageGeo, morphCageMat);
    morphGroup.add(morphCage);

    // =====================================================
    // SHOCKWAVE RING (EFEK KLIK GLOBAL)
    // =====================================================
    const pulseRingGeo = trackGeo(new THREE.TorusGeometry(1, 0.045, 12, 64));
    const pulseRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: PALETTE.butter,
        transparent: true,
        opacity: 0,
      }),
    );
    const pulseRing = new THREE.Mesh(pulseRingGeo, pulseRingMat);
    pulseRing.visible = false;
    stageGroup.add(pulseRing);

    // =====================================================
    // POINTER, DRAG ROTATION, RAYCASTING & SHOCKWAVES
    // =====================================================
    const pointerNdc = new THREE.Vector2(99, 99);
    const pointerWorld = new THREE.Vector3(99, 99, 0);
    const raycaster = new THREE.Raycaster();
    const hitPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const wavePlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const rayHit = new THREE.Vector3();

    let pointerInside = false;
    let isDragging = false;
    let dragDistance = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;

    let rotX = 0.12;
    let rotY = 0.25;
    let velRotX = 0;
    let velRotY = 0;

    let pulseRingAge = -1;
    let coreImpulse = 0;
    const waveShockwaves: Shockwave[] = [];

    const fireShockwave = (nx = 0, ny = 0) => {
      pulseRingAge = 0;
      pulseRing.visible = true;
      pulseRing.position.set(nx * 2.2, ny * 1.6, 0.3);
      pulseRing.scale.setScalar(0.2);
      coreImpulse = 1.0;

      // Boost spin
      velRotY += 0.045;

      // Ledakan partikel orbit
      for (let i = 0; i < ambientParticles.length; i++) {
        const p = ambientParticles[i];
        const dir = p.pos.clone().normalize();
        p.vel.addScaledVector(dir, 0.18 + Math.random() * 0.14);
      }

      // Ledakan partikel morph
      for (let i = 0; i < morphCount; i++) {
        const idx = i * 3;
        const px = morphPositions[idx];
        const py = morphPositions[idx + 1];
        const pz = morphPositions[idx + 2];
        const len = Math.hypot(px, py, pz) || 1;
        const boost = 0.12 + Math.random() * 0.15;
        morphVelocities[idx] += (px / len) * boost;
        morphVelocities[idx + 1] += (py / len) * boost;
        morphVelocities[idx + 2] += (pz / len) * boost;
      }

      // Gelombang di wave matrix
      if (stateRef.current.mode === "wave") {
        raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
        const waveInverse = new THREE.Matrix4()
          .copy(waveGroup.matrixWorld)
          .invert();
        const localRay = raycaster.ray.clone().applyMatrix4(waveInverse);
        const localHit = new THREE.Vector3();
        if (localRay.intersectPlane(wavePlane, localHit)) {
          waveShockwaves.push({
            x: localHit.x,
            z: localHit.z,
            age: 0,
            strength: 1.5,
          });
        } else {
          waveShockwaves.push({ x: 0, z: 0, age: 0, strength: 1.5 });
        }
      }
    };

    triggerPulseRef.current = fireShockwave;

    resetViewRef.current = () => {
      rotX = 0.12;
      rotY = 0.25;
      velRotX = 0;
      velRotY = 0;
      fireShockwave(0, 0);
    };

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      pointerInside = true;
      updateNdc(e.clientX, e.clientY);
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerInside = true;
      updateNdc(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        dragDistance += Math.hypot(dx, dy);
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;

        velRotY = dx * 0.0055;
        velRotX = dy * 0.0055;
        rotY += velRotY;
        rotX = THREE.MathUtils.clamp(rotX + velRotX, -1.15, 1.15);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && dragDistance < 8) {
        updateNdc(e.clientX, e.clientY);
        fireShockwave(pointerNdc.x, pointerNdc.y);
      }
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      pointerInside = false;
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointerleave", onPointerLeave);

    // ResizeObserver agar responsif
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, Math.floor(entry.contentRect.width));
      const h = Math.max(1, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    // IntersectionObserver agar hemat GPU saat tidak terlihat
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    // Loop Animasi
    const dummy = new THREE.Object3D();
    const cLow = new THREE.Color(PALETTE.cobalt);
    const cMid = new THREE.Color(PALETTE.mint);
    const cHigh = new THREE.Color(PALETTE.butter);
    const cPeak = new THREE.Color(PALETTE.flame);
    const colorWork = new THREE.Color();

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let frameCount = 0;
    let fpsAccumulator = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isVisible) return;

      const {
        mode: curMode,
        morphShape: curShape,
        wireframe: curWireframe,
        autoRotate: curAutoRotate,
        energy: curEnergy,
        zoom: curZoom,
        onFpsChange: fpsCb,
      } = stateRef.current;

      // Hitung FPS tiap 0.5 detik
      frameCount++;
      fpsAccumulator += dt;
      if (fpsAccumulator >= 0.5) {
        const fps = Math.round(frameCount / fpsAccumulator);
        fpsCb?.(fps);
        frameCount = 0;
        fpsAccumulator = 0;
      }

      const speedFactor = reducedMotion ? 0.15 : curEnergy;
      elapsed += dt * speedFactor;

      // Terapkan wireframe secara live
      coreMat.wireframe = curWireframe;
      innerMat.wireframe = curWireframe;
      tileMat.wireframe = curWireframe;
      for (const r of rings) {
        (r.material as THREE.MeshStandardMaterial).wireframe = curWireframe;
      }
      for (const s of satellites) {
        (s.mesh.material as THREE.MeshStandardMaterial).wireframe =
          curWireframe;
      }
      cubeMat.wireframe = curWireframe;

      // Toggle visibilitas grup berdasarkan mode
      orbitGroup.visible = curMode === "orbit";
      waveGroup.visible = curMode === "wave";
      morphGroup.visible = curMode === "morph";

      // Smooth camera zoom & hover parallax
      const targetCamZ = baseCameraZ / curZoom;
      const targetCamX = pointerInside ? pointerNdc.x * 0.55 : 0;
      const targetCamY = 0.55 + (pointerInside ? pointerNdc.y * 0.4 : 0);
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.08);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.08);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.1);
      camera.lookAt(0, 0, 0);

      // Rotasi panggung (drag inertia + auto-rotate)
      if (!isDragging) {
        rotX += velRotX;
        rotY += velRotY;
        velRotX *= 0.92;
        velRotY *= 0.92;
        rotX = THREE.MathUtils.clamp(rotX, -1.15, 1.15);

        if (curAutoRotate && !reducedMotion) {
          rotY += dt * 0.24 * curEnergy;
        }
      }
      stageGroup.rotation.x = THREE.MathUtils.lerp(
        stageGroup.rotation.x,
        rotX,
        0.14,
      );
      stageGroup.rotation.y = THREE.MathUtils.lerp(
        stageGroup.rotation.y,
        rotY,
        0.14,
      );

      // Update posisi kursor 3D di bidang z = 0
      if (pointerInside) {
        raycaster.setFromCamera(pointerNdc, camera);
        if (raycaster.ray.intersectPlane(hitPlane, rayHit)) {
          pointerWorld.copy(rayHit);
          stageGroup.worldToLocal(pointerWorld);
        }
      } else {
        pointerWorld.set(99, 99, 0);
      }

      // Shockwave ring global
      if (pulseRingAge >= 0) {
        pulseRingAge += dt * 2.1;
        if (pulseRingAge >= 1) {
          pulseRingAge = -1;
          pulseRing.visible = false;
        } else {
          const s = 0.25 + pulseRingAge * 4.4;
          pulseRing.scale.setScalar(s);
          pulseRingMat.opacity = (1 - pulseRingAge) * 0.9;
        }
      }
      coreImpulse *= 0.9;

      // =====================================================
      // UPDATE MODE 1: ORBIT CORE
      // =====================================================
      if (curMode === "orbit") {
        const pulseScale =
          1 + Math.sin(elapsed * 2.2) * 0.055 + coreImpulse * 0.24;
        coreMesh.scale.setScalar(pulseScale);
        coreMesh.rotation.y = elapsed * 0.45;
        coreMesh.rotation.x = elapsed * 0.28;

        coreWire.scale.setScalar(pulseScale * 1.05);
        coreWire.rotation.y = -elapsed * 0.32;
        coreWire.rotation.z = elapsed * 0.2;

        innerMesh.rotation.y = -elapsed * 1.1;
        innerMesh.rotation.x = elapsed * 0.8;
        innerMesh.scale.setScalar(1 + Math.sin(elapsed * 3.5) * 0.1);

        rings[0].rotation.z = elapsed * 0.55;
        rings[1].rotation.z = -elapsed * 0.42;
        rings[2].rotation.z = elapsed * 0.32;

        for (const sat of satellites) {
          const a = elapsed * sat.speed + sat.phase;
          const sx = Math.cos(a) * sat.radius;
          const sz = Math.sin(a) * sat.radius;
          const sy =
            Math.sin(a + sat.tiltX) * 0.85 + Math.cos(a * 0.5) * sat.tiltZ;
          sat.mesh.position.set(sx, sy, sz);
          sat.mesh.rotation.x += dt * 1.3 * curEnergy;
          sat.mesh.rotation.y += dt * 1.6 * curEnergy;
          sat.mesh.scale.setScalar(sat.baseScale + coreImpulse * 0.25);
        }

        for (let i = 0; i < ambientCount; i++) {
          const p = ambientParticles[i];
          const swirlAngle = elapsed * 0.18 + p.phase * 0.1;
          const targetX =
            p.basePos.x * Math.cos(swirlAngle) -
            p.basePos.z * Math.sin(swirlAngle);
          const targetZ =
            p.basePos.x * Math.sin(swirlAngle) +
            p.basePos.z * Math.cos(swirlAngle);
          const targetY =
            p.basePos.y + Math.sin(elapsed * 1.4 + p.phase) * 0.28;

          // Spring kembali ke posisi orbit
          p.vel.x += (targetX - p.pos.x) * 0.045;
          p.vel.y += (targetY - p.pos.y) * 0.045;
          p.vel.z += (targetZ - p.pos.z) * 0.045;

          // Repulsi kursor 3D
          if (pointerInside) {
            const dx = p.pos.x - pointerWorld.x;
            const dy = p.pos.y - pointerWorld.y;
            const dz = p.pos.z - pointerWorld.z;
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < 4.5 && distSq > 0.001) {
              const force = (1 - distSq / 4.5) * 0.095;
              const inv = 1 / Math.sqrt(distSq);
              p.vel.x += dx * inv * force;
              p.vel.y += dy * inv * force;
              p.vel.z += dz * inv * force;
            }
          }

          p.vel.multiplyScalar(0.86);
          p.pos.add(p.vel);

          dummy.position.copy(p.pos);
          dummy.rotation.set(
            elapsed * 0.8 + p.phase,
            elapsed * 0.6 + p.phase,
            0,
          );
          dummy.scale.setScalar(p.scale);
          dummy.updateMatrix();
          ambientInstanced.setMatrixAt(i, dummy.matrix);
        }
        ambientInstanced.instanceMatrix.needsUpdate = true;
      }

      // =====================================================
      // UPDATE MODE 2: WAVE MATRIX
      // =====================================================
      if (curMode === "wave") {
        // Raycast kursor ke bidang horizontal waveGroup
        let hoverX = 999;
        let hoverZ = 999;
        if (pointerInside) {
          raycaster.setFromCamera(pointerNdc, camera);
          const waveInv = new THREE.Matrix4()
            .copy(waveGroup.matrixWorld)
            .invert();
          const localRay = raycaster.ray.clone().applyMatrix4(waveInv);
          if (localRay.intersectPlane(wavePlane, rayHit)) {
            hoverX = rayHit.x;
            hoverZ = rayHit.z;
          }
        }

        // Update shockwaves aktif
        for (let s = waveShockwaves.length - 1; s >= 0; s--) {
          waveShockwaves[s].age += dt * 3.8;
          if (waveShockwaves[s].age > 7) {
            waveShockwaves.splice(s, 1);
          }
        }

        for (let i = 0; i < totalTiles; i++) {
          const { x, z } = tileCoords[i];
          const w1 = Math.sin(x * 1.15 + elapsed * 2.1);
          const w2 = Math.cos(z * 1.15 - elapsed * 1.8);
          const radial = Math.sin(Math.hypot(x, z) * 1.4 - elapsed * 2.4);
          let h = 0.65 + (w1 + w2 + radial * 0.8) * 0.35;

          // Interaksi kursor ripple
          const dx = x - hoverX;
          const dz = z - hoverZ;
          const dHover = Math.hypot(dx, dz);
          let hoverBoost = 0;
          if (dHover < 1.8) {
            hoverBoost = Math.pow(1 - dHover / 1.8, 1.8) * 1.75;
            h += hoverBoost;
          }

          // Efek klik shockwave
          for (const sw of waveShockwaves) {
            const dSw = Math.hypot(x - sw.x, z - sw.z);
            const ringDist = Math.abs(dSw - sw.age);
            if (ringDist < 0.75) {
              const pulse = (1 - ringDist / 0.75) * sw.strength;
              h += pulse * Math.max(0, 1 - sw.age / 7);
            }
          }

          const clampedH = Math.max(0.22, h);
          dummy.position.set(x, clampedH * 0.5 - 0.55, z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, clampedH, 1);
          dummy.updateMatrix();
          waveInstanced.setMatrixAt(i, dummy.matrix);

          // Warna gradasi berbasis tinggi tile
          const tCol = THREE.MathUtils.clamp((clampedH - 0.25) / 2.2, 0, 1);
          if (tCol < 0.35) {
            colorWork.lerpColors(cLow, cMid, tCol / 0.35);
          } else if (tCol < 0.7) {
            colorWork.lerpColors(cMid, cHigh, (tCol - 0.35) / 0.35);
          } else {
            colorWork.lerpColors(cHigh, cPeak, (tCol - 0.7) / 0.3);
          }
          waveInstanced.setColorAt(i, colorWork);
        }
        waveInstanced.instanceMatrix.needsUpdate = true;
        if (waveInstanced.instanceColor) {
          waveInstanced.instanceColor.needsUpdate = true;
        }
      }

      // =====================================================
      // UPDATE MODE 3: PARTICLE MORPH CONSTELLATION
      // =====================================================
      if (curMode === "morph") {
        const targetArr = morphTargets[curShape];
        morphCage.rotation.y = -elapsed * 0.45;
        morphCage.rotation.x = elapsed * 0.25;
        morphCage.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.08 + coreImpulse * 0.2);

        for (let i = 0; i < morphCount; i++) {
          const idx = i * 3;
          const tx = targetArr[idx];
          const ty = targetArr[idx + 1] + Math.sin(elapsed * 1.6 + i * 0.05) * 0.06;
          const tz = targetArr[idx + 2];

          const px = morphPositions[idx];
          const py = morphPositions[idx + 1];
          const pz = morphPositions[idx + 2];

          // Spring tarik ke target bentuk
          morphVelocities[idx] += (tx - px) * 0.048;
          morphVelocities[idx + 1] += (ty - py) * 0.048;
          morphVelocities[idx + 2] += (tz - pz) * 0.048;

          // Interaksi kursor menolak partikel
          if (pointerInside) {
            const dx = px - pointerWorld.x;
            const dy = py - pointerWorld.y;
            const dz = pz - pointerWorld.z;
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < 2.6 && distSq > 0.0005) {
              const force = (1 - distSq / 2.6) * 0.085;
              const inv = 1 / Math.sqrt(distSq);
              morphVelocities[idx] += dx * inv * force;
              morphVelocities[idx + 1] += dy * inv * force;
              morphVelocities[idx + 2] += dz * inv * force;
            }
          }

          morphVelocities[idx] *= 0.84;
          morphVelocities[idx + 1] *= 0.84;
          morphVelocities[idx + 2] *= 0.84;

          morphPositions[idx] = px + morphVelocities[idx];
          morphPositions[idx + 1] = py + morphVelocities[idx + 1];
          morphPositions[idx + 2] = pz + morphVelocities[idx + 2];
        }
        morphPosAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointerleave", onPointerLeave);

      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
      renderer.dispose();

      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
      aria-label="Kanvas animasi interaktif 3D Three.js"
    />
  );
}
