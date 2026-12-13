import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';

export type ParticleShape = 'quantum-torus' | 'cyber-helix' | 'neural-manifold' | 'cosmic-core';

interface HeroParticleCanvasProps {
  currentShape?: ParticleShape;
  onShapeChange?: (shape: ParticleShape) => void;
  interactive?: boolean;
}

export const HeroParticleCanvas: React.FC<HeroParticleCanvasProps> = ({
  currentShape = 'quantum-torus',
  onShapeChange,
  interactive = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const mainPointsRef = useRef<THREE.Points | null>(null);
  const bgPointsRef = useRef<THREE.Points | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Position buffers for morphing
  const currentPositionsRef = useRef<Float32Array | null>(null);
  const targetPositionsRef = useRef<Float32Array | null>(null);
  const basePhaseRef = useRef<Float32Array | null>(null);

  // Mouse & interaction states
  const mouseRef = useRef<{ x: number; y: number; targetX: number; targetY: number; isDown: boolean }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    isDown: false,
  });

  const [activeShape, setActiveShape] = useState<ParticleShape>(currentShape);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Helper to generate soft glow circle texture on an offscreen canvas
  const createGlowParticleTexture = (): THREE.Texture => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
      gradient.addColorStop(0.2, 'rgba(230, 245, 255, 0.9)');
      gradient.addColorStop(0.5, 'rgba(70, 180, 255, 0.45)');
      gradient.addColorStop(0.8, 'rgba(20, 110, 255, 0.15)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.premultiplyAlpha = true;
    return texture;
  };

  // Generate coordinates for the 4 distinct futuristic organic geometries
  const computeShapePositions = useCallback((shape: ParticleShape, count: number): Float32Array => {
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const u = (i / count) * Math.PI * 2;
      const v = ((i % 500) / 500) * Math.PI * 2;

      let x = 0;
      let y = 0;
      let z = 0;

      if (shape === 'quantum-torus') {
        // Complex multi-harmonic trefoil/cinquefoil torus knot with organic perturbations
        const p = 3;
        const q = 4;
        const r1 = 2.4;
        const r2 = 0.95;
        const tubeJitter = (Math.sin(i * 12.3) + Math.cos(i * 7.1)) * 0.12;

        const theta = u * p;
        const phi = u * q;

        const r = r1 + r2 * Math.cos(phi) + tubeJitter;
        x = r * Math.cos(theta);
        y = r * Math.sin(theta);
        z = -r2 * Math.sin(phi) * 1.8 + Math.sin(theta * 2.0) * 0.4;

        // Add fine spiral tendril displacement
        const spread = (Math.random() - 0.5) * 0.25;
        x += spread;
        y += spread;
        z += spread;
      } else if (shape === 'cyber-helix') {
        // Interlocking double-helix neural strand with bridging filaments
        const strand = i % 2 === 0 ? 1 : -1;
        const t = (i / count) * 16 - 8; // -8 to +8
        const radius = 1.8 + Math.sin(t * 1.5) * 0.4;
        const angle = t * 2.2 + (strand > 0 ? 0 : Math.PI);

        // Core strand points
        if (i % 7 !== 0) {
          x = radius * Math.cos(angle);
          y = t * 0.65;
          z = radius * Math.sin(angle);
        } else {
          // Bridging neural filaments between the two strands
          const bridgeT = (Math.random() * 2 - 1) * radius;
          x = bridgeT * Math.cos(angle);
          y = t * 0.65;
          z = bridgeT * Math.sin(angle);
        }

        // Noise envelope
        x += (Math.random() - 0.5) * 0.18;
        y += (Math.random() - 0.5) * 0.18;
        z += (Math.random() - 0.5) * 0.18;
      } else if (shape === 'neural-manifold') {
        // Undulating organic 3D manifold / cyber shell
        const theta = u * 4.0;
        const phi = v * 2.0;
        const rad = 2.2 + 0.6 * Math.sin(theta * 3.0) * Math.cos(phi * 2.0) + 0.3 * Math.sin(phi * 5.0);

        x = rad * Math.sin(phi) * Math.cos(theta);
        y = rad * Math.sin(phi) * Math.sin(theta) * 0.85;
        z = rad * Math.cos(phi);

        x += (Math.random() - 0.5) * 0.22;
        y += (Math.random() - 0.5) * 0.22;
        z += (Math.random() - 0.5) * 0.22;
      } else {
        // 'cosmic-core': High-density singularity core with orbiting cosmic accretion disks
        if (i < count * 0.45) {
          // Core dense sphere with turbulent solar flare displacement
          const theta = Math.acos(2 * Math.random() - 1);
          const phi = Math.random() * Math.PI * 2;
          const r = Math.pow(Math.random(), 0.6) * 1.35;
          x = r * Math.sin(theta) * Math.cos(phi);
          y = r * Math.sin(theta) * Math.sin(phi);
          z = r * Math.cos(theta);
        } else {
          // Elliptical tilted accretion ring
          const ringAngle = Math.random() * Math.PI * 2;
          const ringDist = 1.6 + Math.pow(Math.random(), 2) * 2.2;
          const tilt = 0.55;

          const rawX = ringDist * Math.cos(ringAngle);
          const rawZ = ringDist * Math.sin(ringAngle);
          const rawY = (Math.random() - 0.5) * 0.35 + Math.sin(ringAngle * 3.0) * 0.15;

          // Rotate by tilt angle
          x = rawX;
          y = rawY * Math.cos(tilt) - rawZ * Math.sin(tilt);
          z = rawY * Math.sin(tilt) + rawZ * Math.cos(tilt);
        }
      }

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;
    }

    return positions;
  }, []);

  // Set up Three.js scene, camera, materials, buffer geometries
  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Check WebGL availability
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050608, 0.045);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.8);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0); // transparent to let dark page background show through
    rendererRef.current = renderer;

    // Clear previous canvas if any
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Dynamic particle counts: optimized for performance
    const isMobile = window.innerWidth < 768;
    const mainParticleCount = isMobile ? 14000 : 32000;
    const bgParticleCount = isMobile ? 1200 : 2800;

    // 1. MAIN 3D OBJECT PARTICLES
    const mainGeometry = new THREE.BufferGeometry();
    const positions = computeShapePositions(activeShape, mainParticleCount);
    const targetPositions = new Float32Array(positions);
    const currentPositions = new Float32Array(positions);
    const colors = new Float32Array(mainParticleCount * 3);
    const sizes = new Float32Array(mainParticleCount);
    const phases = new Float32Array(mainParticleCount);

    // Color Palette definition:
    // White, Electric Blue, Light Blue, Subtle Orange/Golden
    const colorWhite = new THREE.Color(0xffffff);
    const colorElectricBlue = new THREE.Color(0x0a96ff);
    const colorLightBlue = new THREE.Color(0x80e5ff);
    const colorOrangeGold = new THREE.Color(0xffaa3b);
    const colorDeepCyan = new THREE.Color(0x00d2ff);

    for (let i = 0; i < mainParticleCount; i++) {
      const i3 = i * 3;
      phases[i] = Math.random() * Math.PI * 2;

      // Distribution:
      // ~45% Electric Blue & Deep Cyan
      // ~28% Light Ice Blue
      // ~18% Pure White
      // ~9% Subtle Orange/Golden ember accents
      const r = Math.random();
      let chosenColor: THREE.Color;
      let particleSize: number;

      if (r < 0.45) {
        chosenColor = Math.random() > 0.4 ? colorElectricBlue : colorDeepCyan;
        particleSize = 0.038 + Math.random() * 0.024;
      } else if (r < 0.73) {
        chosenColor = colorLightBlue;
        particleSize = 0.032 + Math.random() * 0.022;
      } else if (r < 0.91) {
        chosenColor = colorWhite;
        particleSize = 0.045 + Math.random() * 0.035;
      } else {
        chosenColor = colorOrangeGold;
        particleSize = 0.048 + Math.random() * 0.03;
      }

      colors[i3] = chosenColor.r;
      colors[i3 + 1] = chosenColor.g;
      colors[i3 + 2] = chosenColor.b;

      sizes[i] = particleSize;
    }

    mainGeometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
    mainGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    mainGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    currentPositionsRef.current = currentPositions;
    targetPositionsRef.current = targetPositions;
    basePhaseRef.current = phases;

    const particleTexture = createGlowParticleTexture();

    const mainMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.065 : 0.055,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const mainPoints = new THREE.Points(mainGeometry, mainMaterial);
    scene.add(mainPoints);
    mainPointsRef.current = mainPoints;

    // 2. BACKGROUND FLOATING STARDUST & DEPTH PARTICLES
    const bgGeometry = new THREE.BufferGeometry();
    const bgPositions = new Float32Array(bgParticleCount * 3);
    const bgColors = new Float32Array(bgParticleCount * 3);

    for (let i = 0; i < bgParticleCount; i++) {
      const i3 = i * 3;
      // Spread deep across 3D space
      bgPositions[i3] = (Math.random() - 0.5) * 35;
      bgPositions[i3 + 1] = (Math.random() - 0.5) * 25;
      bgPositions[i3 + 2] = (Math.random() - 0.5) * 20 - 4;

      const isWarm = Math.random() < 0.12;
      const c = isWarm ? colorOrangeGold : (Math.random() > 0.5 ? colorLightBlue : colorWhite);
      bgColors[i3] = c.r * 0.7;
      bgColors[i3 + 1] = c.g * 0.7;
      bgColors[i3 + 2] = c.b * 0.7;
    }

    bgGeometry.setAttribute('position', new THREE.BufferAttribute(bgPositions, 3));
    bgGeometry.setAttribute('color', new THREE.BufferAttribute(bgColors, 3));

    const bgMaterial = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const bgPoints = new THREE.Points(bgGeometry, bgMaterial);
    scene.add(bgPoints);
    bgPointsRef.current = bgPoints;

    // 3. ANIMATION LOOP WITH SMOOTH LERPING & PARALLAX
    let clock = new THREE.Clock();

    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse rotation damping (lerp)
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.045;
      mouse.y += (mouse.targetY - mouse.y) * 0.045;

      if (mainPointsRef.current) {
        // Base continuous rotation + mouse parallax influence
        mainPointsRef.current.rotation.y = elapsedTime * 0.12 + mouse.x * 0.65;
        mainPointsRef.current.rotation.x = Math.sin(elapsedTime * 0.08) * 0.15 + mouse.y * 0.45;
        mainPointsRef.current.rotation.z = Math.cos(elapsedTime * 0.06) * 0.08;

        // Position morphing and organic breathing vibration
        const posAttr = mainGeometry.getAttribute('position') as THREE.BufferAttribute;
        const curPos = currentPositionsRef.current;
        const tgtPos = targetPositionsRef.current;
        const phaseArr = basePhaseRef.current;

        if (curPos && tgtPos && phaseArr) {
          const morphSpeed = 0.035; // smooth morph rate when switching shapes

          for (let i = 0; i < mainParticleCount; i++) {
            const i3 = i * 3;

            // Interpolate toward target position
            curPos[i3] += (tgtPos[i3] - curPos[i3]) * morphSpeed;
            curPos[i3 + 1] += (tgtPos[i3 + 1] - curPos[i3 + 1]) * morphSpeed;
            curPos[i3 + 2] += (tgtPos[i3 + 2] - curPos[i3 + 2]) * morphSpeed;

            // Add organic harmonic micro-vibration
            const p = phaseArr[i];
            const wave = Math.sin(elapsedTime * 1.8 + p) * 0.0035;
            const wave2 = Math.cos(elapsedTime * 1.2 + p * 1.5) * 0.003;

            posAttr.setXYZ(
              i,
              curPos[i3] + wave,
              curPos[i3 + 1] + wave2,
              curPos[i3 + 2] + wave
            );
          }
          posAttr.needsUpdate = true;
        }
      }

      // Background stardust gentle drift
      if (bgPointsRef.current) {
        bgPointsRef.current.rotation.y = elapsedTime * 0.02 + mouse.x * 0.12;
        bgPointsRef.current.rotation.x = -mouse.y * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 4. RESIZE HANDLER
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 5. CLEANUP
    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      window.removeEventListener('resize', handleResize);

      // Dispose Three.js objects
      mainGeometry.dispose();
      mainMaterial.dispose();
      bgGeometry.dispose();
      bgMaterial.dispose();
      particleTexture.dispose();
      renderer.dispose();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [computeShapePositions]);

  // Handle shape change with smooth morph
  useEffect(() => {
    setActiveShape(currentShape);

    if (mainPointsRef.current && targetPositionsRef.current) {
      const isMobile = window.innerWidth < 768;
      const count = isMobile ? 14000 : 32000;
      const newTarget = computeShapePositions(currentShape, count);
      targetPositionsRef.current.set(newTarget);
    }
  }, [currentShape, computeShapePositions]);

  // Mouse move handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

    mouseRef.current.targetX = normX * 0.85;
    mouseRef.current.targetY = normY * 0.65;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!interactive || e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = -(((touch.clientY - rect.top) / rect.height) * 2 - 1);

    mouseRef.current.targetX = normX * 0.75;
    mouseRef.current.targetY = normY * 0.55;
  };

  const handleMouseLeave = () => {
    mouseRef.current.targetX = 0;
    mouseRef.current.targetY = 0;
    setIsHovered(false);
  };

  const handleShapeSelect = (shape: ParticleShape) => {
    setActiveShape(shape);
    if (onShapeChange) {
      onShapeChange(shape);
    }
  };

  if (!webglSupported) {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-black/80 text-center p-6">
        <div className="max-w-md p-6 rounded-2xl border border-cyan-500/20 bg-neutral-900/60 backdrop-blur-md">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
            ✦
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">3D WebGL Acceleration</h3>
          <p className="text-sm text-neutral-400">
            Hardware-accelerated 3D particles are rendered with real-time physics. Enable WebGL in your browser for the full interactive visual experience.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Canvas Mount */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Radial vignette overlay for cinematic contrast */}
      <div className="absolute inset-0 pointer-events-none bg-radial-vignette opacity-70" />

      {/* Interactive HUD geometry selector (subtle, creative-developer aesthetic) */}
      <div className="absolute bottom-6 right-6 md:right-10 z-20 flex flex-col items-end gap-2 pointer-events-auto">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 shadow-xl">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mr-1.5 hidden sm:inline">
            Geometry
          </span>
          {(
            [
              { id: 'quantum-torus', label: 'Torus Knot' },
              { id: 'cyber-helix', label: 'Dual Helix' },
              { id: 'neural-manifold', label: 'Manifold' },
              { id: 'cosmic-core', label: 'Singularity' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => handleShapeSelect(item.id)}
              className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all whitespace-nowrap ${
                activeShape === item.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-white/5 border border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="text-[10px] font-mono text-neutral-400/90 tracking-wider flex items-center gap-1.5 pr-1">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>Interactive GPU Cloud · Move Cursor</span>
        </div>
      </div>
    </div>
  );
};
