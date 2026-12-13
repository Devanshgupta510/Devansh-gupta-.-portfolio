import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';

export type PortfolioSectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'contact';

interface GlobalParticleCanvasProps {
  currentSection: string;
}

// Color palettes for each section:
// Hero: Electric Blue + Pure White + Orange/Golden
// About: Purple + Blue + White
// Experience: Cyan + Blue + Silver
// Skills: Mint Green / Cyan + White + Emerald
// Projects: Blue + Violet + White
// Certifications: Radiant Gold + White + Deep Blue
// Contact: Warm Ember Orange + Purple + White
const SECTION_PALETTES: Record<
  PortfolioSectionId,
  {
    primary: THREE.Color;
    secondary: THREE.Color;
    accent: THREE.Color;
    warm: THREE.Color;
    speedFactor: number;
    camZ: number;
    rotationSpeedY: number;
    rotationSpeedX: number;
  }
> = {
  home: {
    // Section 1: Hero - Dynamic 3D Abstract Sphere / Helix
    primary: new THREE.Color('#00f3ff'),   // Electric Blue
    secondary: new THREE.Color('#ffffff'), // Bright White
    accent: new THREE.Color('#ff6600'),    // Vivid Neon Orange
    warm: new THREE.Color('#00b4d8'),      // Deep Electric Cyan
    speedFactor: 1.0,
    camZ: 8.0,
    rotationSpeedY: 0.11,
    rotationSpeedX: 0.04,
  },
  about: {
    // Section 2: About - Interconnected Neural Net / Matrix Grid
    primary: new THREE.Color('#00f3ff'),   // Electric Blue Grid
    secondary: new THREE.Color('#ffffff'), // Bright White Synapses
    accent: new THREE.Color('#ff6600'),    // Vivid Neon Orange Signals
    warm: new THREE.Color('#0088cc'),      // Matrix Deep Cyan
    speedFactor: 0.9,
    camZ: 8.4,
    rotationSpeedY: 0.14,
    rotationSpeedX: 0.05,
  },
  experience: {
    // Section 2: Experience - Interconnected Neural Net / Matrix Grid
    primary: new THREE.Color('#00f3ff'),   // Electric Blue Lattice
    secondary: new THREE.Color('#ffffff'), // Bright White Data Pulses
    accent: new THREE.Color('#ff6600'),    // Vivid Neon Orange High-Energy Nodes
    warm: new THREE.Color('#00c8e0'),      // Glowing Luminous Cyan
    speedFactor: 1.15,
    camZ: 8.0,
    rotationSpeedY: 0.15,
    rotationSpeedX: 0.05,
  },
  skills: {
    // Section 3: Skills - Cybernetic Ring / Particle Swirl with Dynamic Pulse
    primary: new THREE.Color('#00f3ff'),   // Electric Blue Ring
    secondary: new THREE.Color('#ff6600'), // Vivid Neon Orange Swirl
    accent: new THREE.Color('#ffffff'),    // Bright White Stellar Sparks
    warm: new THREE.Color('#00e5ff'),      // Vivid Neon Cyan
    speedFactor: 1.35,
    camZ: 7.8,
    rotationSpeedY: 0.22,
    rotationSpeedX: 0.07,
  },
  projects: {
    // Section 3: Projects - Cybernetic Swirl / High-Speed Pulse
    primary: new THREE.Color('#00f3ff'),   // Electric Blue Core
    secondary: new THREE.Color('#ff6600'), // Vivid Neon Orange Acceleration Band
    accent: new THREE.Color('#ffffff'),    // Bright White Nova Sparkles
    warm: new THREE.Color('#ff7700'),      // Ember Energy Glow
    speedFactor: 1.4,
    camZ: 7.6,
    rotationSpeedY: 0.24,
    rotationSpeedX: 0.08,
  },
  certifications: {
    // Intermediate Galactic Cluster transitioning into Deep Space Core
    primary: new THREE.Color('#ff6600'),   // Vivid Neon Orange
    secondary: new THREE.Color('#00f3ff'), // Electric Blue Interstellar Nebula
    accent: new THREE.Color('#ffffff'),    // Pure White Supernovae
    warm: new THREE.Color('#ffaa00'),      // Radiant Solar Amber
    speedFactor: 0.85,
    camZ: 8.2,
    rotationSpeedY: 0.13,
    rotationSpeedX: 0.04,
  },
  contact: {
    // Section 4: Contact - Deep Space Particulate Galaxy with Warm Orange Core
    primary: new THREE.Color('#ff6600'),   // Vivid Neon Orange (Core Dominant)
    secondary: new THREE.Color('#ffffff'), // Bright White (Core Singularity)
    accent: new THREE.Color('#00f3ff'),    // Electric Blue (Outer Spiral Arms)
    warm: new THREE.Color('#ff3b00'),      // Deep Orange Flare
    speedFactor: 0.8,
    camZ: 8.0,
    rotationSpeedY: 0.12,
    rotationSpeedX: 0.04,
  },
};

export const GlobalParticleCanvas: React.FC<GlobalParticleCanvasProps> = ({ currentSection }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const mainPointsRef = useRef<THREE.Points | null>(null);
  const bgPointsRef = useRef<THREE.Points | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Buffer references for smooth morphing and animated color interpolation
  const currentPositionsRef = useRef<Float32Array | null>(null);
  const targetPositionsRef = useRef<Float32Array | null>(null);
  const currentColorsRef = useRef<Float32Array | null>(null);
  const targetColorsRef = useRef<Float32Array | null>(null);
  const basePhaseRef = useRef<Float32Array | null>(null);

  // Active section tracking
  const activeSectionRef = useRef<PortfolioSectionId>('home');
  const [activeSectionState, setActiveSectionState] = useState<PortfolioSectionId>('home');
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);

  // Mouse & Drag interaction states
  const interactionRef = useRef({
    // Normalized cursor for parallax
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,

    // Click & Drag 3D rotation
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragRotX: 0,
    dragRotY: 0,
    velocityX: 0,
    velocityY: 0,

    // Scroll progress (0 to 1)
    scrollProgress: 0,
    targetCamZ: 8.0,
  });

  // Reduced motion preference
  const prefersReducedMotionRef = useRef<boolean>(false);

  useEffect(() => {
    prefersReducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Helper to generate soft radial glow particle sprite on an offscreen canvas
  const createGlowParticleTexture = (): THREE.Texture => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
      gradient.addColorStop(0.2, 'rgba(235, 245, 255, 0.95)');
      gradient.addColorStop(0.5, 'rgba(70, 180, 255, 0.45)');
      gradient.addColorStop(0.8, 'rgba(30, 120, 255, 0.15)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.premultiplyAlpha = true;
    return texture;
  };

  // Generate 4 distinct futuristic continuous geometries tailored to each section
  const computeSectionPositions = useCallback((section: PortfolioSectionId, count: number): Float32Array => {
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const ratio = i / count;
      const u = ratio * Math.PI * 2;

      let x = 0;
      let y = 0;
      let z = 0;

      switch (section) {
        // Section 1: Hero -> Dynamic 3D Abstract Sphere / Intertwined Helix
        case 'home': {
          if (ratio < 0.42) {
            const phi = Math.acos(1 - 2 * (i / (count * 0.42)));
            const theta = Math.sqrt(count * Math.PI) * phi;
            const harmonic = 0.35 * Math.sin(6 * phi) * Math.cos(4 * theta) + 0.18 * Math.sin(10 * theta);
            const radius = 2.15 + harmonic;

            x = radius * Math.sin(phi) * Math.cos(theta);
            y = radius * Math.cos(phi);
            z = radius * Math.sin(phi) * Math.sin(theta);

            const jitter = (Math.sin(i * 17.1) + Math.cos(i * 9.3)) * 0.12;
            x += jitter;
            y += jitter * 0.8;
            z += jitter;
          } else {
            const strand = i % 3;
            const t = ((i - count * 0.42) / (count * 0.58)) * 14 - 7;
            const helixAngle = t * 1.35 + (strand * (Math.PI * 2 / 3));
            const helixRad = 2.3 + 0.45 * Math.cos(t * 1.8);
            const tubeOffset = ((i % 17) / 17 - 0.5) * 0.65;

            x = (helixRad + tubeOffset) * Math.cos(helixAngle);
            y = t * 0.62;
            z = (helixRad + tubeOffset) * Math.sin(helixAngle);

            const spread = (Math.random() - 0.5) * 0.18;
            x += spread;
            y += spread;
            z += spread;
          }
          break;
        }

        // Section 2: About & Experience -> Interconnected Neural Net / Matrix Grid
        case 'about':
        case 'experience': {
          if (ratio < 0.40) {
            const layers = [-2.4, -0.8, 0.8, 2.4];
            const layerZ = layers[i % layers.length];
            const gridCols = 16;
            const gridRows = 12;
            const col = (i % (gridCols * gridRows)) % gridCols;
            const row = Math.floor((i % (gridCols * gridRows)) / gridCols);

            const gx = ((col / (gridCols - 1)) - 0.5) * 8.0;
            const gy = ((row / (gridRows - 1)) - 0.5) * 5.6;

            const waveZ = Math.sin(gx * 0.8 + gy * 0.6) * 0.35;
            x = gx + (Math.sin(i * 3.7) * 0.18);
            y = gy + (Math.cos(i * 4.9) * 0.18);
            z = layerZ + waveZ;
          } else if (ratio < 0.75) {
            const pIndex = Math.floor(i / 8);
            const tParam = (i % 8) / 7;
            const startX = Math.sin(pIndex * 1.2) * 3.8;
            const startY = Math.cos(pIndex * 1.7) * 2.8;
            const startZ = Math.sin(pIndex * 2.5) * 2.0;

            const endX = Math.sin((pIndex + 1) * 1.2) * 3.8;
            const endY = Math.cos((pIndex + 1) * 1.7) * 2.8;
            const endZ = Math.cos((pIndex + 1) * 2.5) * 2.0;

            x = startX + (endX - startX) * tParam + (Math.random() - 0.5) * 0.12;
            y = startY + (endY - startY) * tParam + (Math.random() - 0.5) * 0.12;
            z = startZ + (endZ - startZ) * tParam + (Math.random() - 0.5) * 0.12;
          } else {
            const rail = (i % 24) - 12;
            const railX = (rail / 12) * 4.4;
            const t = ((i % 120) / 120) * 8.0 - 4.0;
            x = railX + Math.sin(t * 2.0 + rail) * 0.12;
            y = t;
            z = Math.cos(t * 1.5 + rail) * 0.8 - 0.4;
          }
          break;
        }

        // Section 3: Skills & Projects -> Particle Swirl / Cybernetic Ring
        case 'skills':
        case 'projects': {
          if (ratio < 0.65) {
            const ringCount = 3;
            const ringIdx = i % ringCount;
            const majorR = 2.8 + ringIdx * 0.85;
            const tubeR = 0.42 + (ringIdx === 1 ? 0.25 : 0.12);
            const tubeAngle = u * 8.0;
            const ringAngle = u + (i % 7) * 0.05;

            const rx = (majorR + tubeR * Math.cos(tubeAngle)) * Math.cos(ringAngle);
            const ry = (tubeR * Math.sin(tubeAngle)) * 1.2 + Math.sin(ringAngle * 4.0) * 0.28;
            const rz = (majorR + tubeR * Math.cos(tubeAngle)) * Math.sin(ringAngle);

            const tilt = 0.38;
            x = rx;
            y = ry * Math.cos(tilt) - rz * Math.sin(tilt);
            z = ry * Math.sin(tilt) + rz * Math.cos(tilt);

            const jitter = (Math.random() - 0.5) * 0.16;
            x += jitter;
            y += jitter;
            z += jitter;
          } else {
            const arm = i % 4;
            const t = ((i - count * 0.65) / (count * 0.35));
            const vortexR = 1.6 + Math.pow(t, 0.8) * 4.2;
            const vortexAngle = t * Math.PI * 4.5 + (arm * (Math.PI / 2));

            x = vortexR * Math.cos(vortexAngle);
            y = (Math.random() - 0.5) * (0.8 - t * 0.5);
            z = vortexR * Math.sin(vortexAngle) * 0.95;

            x += (Math.random() - 0.5) * 0.22;
            z += (Math.random() - 0.5) * 0.22;
          }
          break;
        }

        // Section 4: Contact & Certifications -> Deep Space Particulate Galaxy
        case 'certifications':
        case 'contact':
        default: {
          if (ratio < 0.38) {
            const rCore = Math.pow(Math.random(), 2.2) * 1.45;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            x = rCore * Math.sin(phi) * Math.cos(theta);
            y = rCore * Math.sin(phi) * Math.sin(theta) * 0.65;
            z = rCore * Math.cos(phi);

            x += (Math.random() - 0.5) * 0.15;
            y += (Math.random() - 0.5) * 0.1;
            z += (Math.random() - 0.5) * 0.15;
          } else {
            const arm = i % 4;
            const armProgress = Math.pow(Math.random(), 0.72);
            const dist = 0.85 + armProgress * 4.8;
            const armAngle = armProgress * 4.4 + (arm * (Math.PI / 2));

            const heightDispersion = (Math.random() - 0.5) * Math.exp(-dist / 2.4) * 0.85;

            x = dist * Math.cos(armAngle) + (Math.random() - 0.5) * 0.45 * (1 + dist * 0.15);
            y = heightDispersion;
            z = dist * Math.sin(armAngle) + (Math.random() - 0.5) * 0.45 * (1 + dist * 0.15);
          }
          break;
        }
      }

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;
    }

    return positions;
  }, []);

  // Compute target colors for a given section
  const computeSectionColors = useCallback((section: PortfolioSectionId, count: number): Float32Array => {
    const colors = new Float32Array(count * 3);
    const palette = SECTION_PALETTES[section];

    const isContactOrCert = section === 'contact' || section === 'certifications';
    const isSkillsOrProjects = section === 'skills' || section === 'projects';

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r = (i * 1.61803398875) % 1.0;

      let chosenColor: THREE.Color;
      if (isContactOrCert) {
        if (r < 0.65) {
          chosenColor = palette.primary;
        } else if (r < 0.85) {
          chosenColor = palette.secondary;
        } else {
          chosenColor = palette.accent;
        }
      } else if (isSkillsOrProjects) {
        if (r < 0.45) {
          chosenColor = palette.primary;
        } else if (r < 0.80) {
          chosenColor = palette.secondary;
        } else {
          chosenColor = palette.accent;
        }
      } else {
        if (r < 0.60) {
          chosenColor = palette.primary;
        } else if (r < 0.88) {
          chosenColor = palette.secondary;
        } else {
          chosenColor = palette.accent;
        }
      }

      colors[i3] = chosenColor.r;
      colors[i3 + 1] = chosenColor.g;
      colors[i3 + 2] = chosenColor.b;
    }

    return colors;
  }, []);

  // Setup Three.js scene, renderer, particle buffers, camera, and continuous animation loop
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

    const width = window.innerWidth;
    const height = window.innerHeight;

    // 1. SCENE
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050608, 0.04);
    sceneRef.current = scene;

    // 2. CAMERA
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.0);
    cameraRef.current = camera;

    // 3. RENDERER
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0); // transparent background
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Dynamic particle counts:
    // Desktop: 32,000 particles
    // Tablet: 20,000 particles
    // Mobile: 11,000 particles
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const mainParticleCount = isMobile ? 11000 : isTablet ? 20000 : 32000;
    const bgParticleCount = isMobile ? 1200 : 3000;

    // 4. MAIN PARTICLE CLOUD (BufferGeometry)
    const initialSection: PortfolioSectionId = 'home';
    const initialPositions = computeSectionPositions(initialSection, mainParticleCount);
    const initialColors = computeSectionColors(initialSection, mainParticleCount);

    const currentPositions = new Float32Array(initialPositions);
    const targetPositions = new Float32Array(initialPositions);
    const currentColors = new Float32Array(initialColors);
    const targetColors = new Float32Array(initialColors);
    const phases = new Float32Array(mainParticleCount);
    const sizes = new Float32Array(mainParticleCount);

    for (let i = 0; i < mainParticleCount; i++) {
      phases[i] = Math.random() * Math.PI * 2;
      sizes[i] = 0.034 + Math.random() * 0.03;
    }

    const mainGeometry = new THREE.BufferGeometry();
    mainGeometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
    mainGeometry.setAttribute('color', new THREE.BufferAttribute(currentColors, 3));
    mainGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    currentPositionsRef.current = currentPositions;
    targetPositionsRef.current = targetPositions;
    currentColorsRef.current = currentColors;
    targetColorsRef.current = targetColors;
    basePhaseRef.current = phases;

    const particleTexture = createGlowParticleTexture();

    const mainMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.065 : 0.052,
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

    // 5. BACKGROUND FLOATING STARDUST FIELD
    const bgGeometry = new THREE.BufferGeometry();
    const bgPositions = new Float32Array(bgParticleCount * 3);
    const bgColors = new Float32Array(bgParticleCount * 3);

    for (let i = 0; i < bgParticleCount; i++) {
      const i3 = i * 3;
      bgPositions[i3] = (Math.random() - 0.5) * 45;
      bgPositions[i3 + 1] = (Math.random() - 0.5) * 35;
      bgPositions[i3 + 2] = (Math.random() - 0.5) * 30 - 6;

      const c = new THREE.Color(Math.random() > 0.4 ? 0x80e5ff : 0xffffff);
      bgColors[i3] = c.r * 0.6;
      bgColors[i3 + 1] = c.g * 0.6;
      bgColors[i3 + 2] = c.b * 0.6;
    }

    bgGeometry.setAttribute('position', new THREE.BufferAttribute(bgPositions, 3));
    bgGeometry.setAttribute('color', new THREE.BufferAttribute(bgColors, 3));

    const bgMaterial = new THREE.PointsMaterial({
      size: 0.038,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const bgPoints = new THREE.Points(bgGeometry, bgMaterial);
    scene.add(bgPoints);
    bgPointsRef.current = bgPoints;

    // 6. GLOBAL MOUSE & DRAG EVENT LISTENERS
    const handleWindowMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 - 1;
      interactionRef.current.targetMouseX = normX * 0.75;
      interactionRef.current.targetMouseY = normY * 0.55;

      // If dragging
      if (interactionRef.current.isDragging) {
        const deltaX = e.clientX - interactionRef.current.dragStartX;
        const deltaY = e.clientY - interactionRef.current.dragStartY;
        interactionRef.current.dragStartX = e.clientX;
        interactionRef.current.dragStartY = e.clientY;

        const sensitivity = 0.005;
        interactionRef.current.dragRotY += deltaX * sensitivity;
        interactionRef.current.dragRotX += deltaY * sensitivity;

        interactionRef.current.velocityX = deltaX * sensitivity;
        interactionRef.current.velocityY = deltaY * sensitivity;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      // Allow drag interaction when clicking on background or outside buttons
      const target = e.target as HTMLElement;
      if (target.closest('button, a, input, textarea, select')) return;

      interactionRef.current.isDragging = true;
      interactionRef.current.dragStartX = e.clientX;
      interactionRef.current.dragStartY = e.clientY;
      interactionRef.current.velocityX = 0;
      interactionRef.current.velocityY = 0;
      setIsInteracting(true);
    };

    const handleMouseUp = () => {
      interactionRef.current.isDragging = false;
      setTimeout(() => setIsInteracting(false), 800);
    };

    const handleWindowTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const normX = (touch.clientX / window.innerWidth) * 2 - 1;
        const normY = -(touch.clientY / window.innerHeight) * 2 - 1;
        interactionRef.current.targetMouseX = normX * 0.6;
        interactionRef.current.targetMouseY = normY * 0.45;
      }
    };

    window.addEventListener('mousemove', handleWindowMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleWindowTouchMove, { passive: true });

    // 7. ANIMATION LOOP WITH LERP MORPHING & SMOOTH COLOR INTERPOLATION
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const reducedMotion = prefersReducedMotionRef.current;
      const motionMultiplier = reducedMotion ? 0.25 : 1.0;

      const curSection = activeSectionRef.current;
      const palette = SECTION_PALETTES[curSection] || SECTION_PALETTES.home;

      const inter = interactionRef.current;

      // Mouse Parallax Damping (Lerp)
      inter.mouseX += (inter.targetMouseX - inter.mouseX) * 0.05;
      inter.mouseY += (inter.targetMouseY - inter.mouseY) * 0.05;

      // Apply drag rotation momentum decay when released
      if (!inter.isDragging) {
        inter.dragRotX += inter.velocityY;
        inter.dragRotY += inter.velocityX;
        inter.velocityX *= 0.94;
        inter.velocityY *= 0.94;
      }

      // Camera Z smooth interpolation according to section
      if (cameraRef.current) {
        const targetZ = palette.camZ;
        cameraRef.current.position.z += (targetZ - cameraRef.current.position.z) * 0.04;
      }

      // Main Particle System Updates
      if (mainPointsRef.current) {
        // Continuous Natural Rotation + Drag Rotation + Parallax
        const rotY =
          elapsedTime * palette.rotationSpeedY * motionMultiplier +
          inter.mouseX * 0.45 +
          inter.dragRotY;
        const rotX =
          Math.sin(elapsedTime * palette.rotationSpeedX * motionMultiplier) * 0.12 +
          inter.mouseY * 0.35 +
          inter.dragRotX;

        mainPointsRef.current.rotation.y = rotY;
        mainPointsRef.current.rotation.x = rotX;
        mainPointsRef.current.rotation.z = Math.cos(elapsedTime * 0.05) * 0.06;

        // Position morphing & breathing harmonic vibration
        const posAttr = mainGeometry.getAttribute('position') as THREE.BufferAttribute;
        const colAttr = mainGeometry.getAttribute('color') as THREE.BufferAttribute;

        const curPos = currentPositionsRef.current;
        const tgtPos = targetPositionsRef.current;
        const curCol = currentColorsRef.current;
        const tgtCol = targetColorsRef.current;
        const phaseArr = basePhaseRef.current;

        if (curPos && tgtPos && curCol && tgtCol && phaseArr) {
          const morphRate = 0.042 * motionMultiplier;
          const colorRate = 0.048; // smooth continuous color interpolation

          const isSkillsOrProjects = currentSection === 'skills' || currentSection === 'projects';
          const pulseFactor = isSkillsOrProjects
            ? 1.0 + 0.08 * Math.sin(elapsedTime * 3.2) + 0.04 * Math.cos(elapsedTime * 6.4)
            : 1.0;

          for (let i = 0; i < mainParticleCount; i++) {
            const i3 = i * 3;

            // 1. Position morphing towards current section shape
            curPos[i3] += (tgtPos[i3] - curPos[i3]) * morphRate;
            curPos[i3 + 1] += (tgtPos[i3 + 1] - curPos[i3 + 1]) * morphRate;
            curPos[i3 + 2] += (tgtPos[i3 + 2] - curPos[i3 + 2]) * morphRate;

            // 2. Continuous Color Interpolation towards current section palette
            curCol[i3] += (tgtCol[i3] - curCol[i3]) * colorRate;
            curCol[i3 + 1] += (tgtCol[i3 + 1] - curCol[i3 + 1]) * colorRate;
            curCol[i3 + 2] += (tgtCol[i3 + 2] - curCol[i3 + 2]) * colorRate;

            // 3. Subtle organic floating micro-wave
            const p = phaseArr[i];
            const wave =
              Math.sin(elapsedTime * 1.6 * palette.speedFactor * motionMultiplier + p) * 0.0035;
            const waveY =
              Math.cos(elapsedTime * 1.3 * palette.speedFactor * motionMultiplier + p * 1.2) * 0.003;

            const px = curPos[i3] * pulseFactor + wave;
            const py = curPos[i3 + 1] * pulseFactor + waveY;
            const pz = curPos[i3 + 2] * pulseFactor + wave;

            posAttr.setXYZ(i, px, py, pz);
            colAttr.setXYZ(i, curCol[i3], curCol[i3 + 1], curCol[i3 + 2]);
          }

          posAttr.needsUpdate = true;
          colAttr.needsUpdate = true;
        }
      }

      // Background stardust slow drift
      if (bgPointsRef.current) {
        bgPointsRef.current.rotation.y = elapsedTime * 0.015 * motionMultiplier + inter.mouseX * 0.08;
        bgPointsRef.current.rotation.x = -inter.mouseY * 0.06;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 8. RESIZE LISTENER
    const handleResize = () => {
      if (!rendererRef.current || !cameraRef.current) return;
      const w = window.innerWidth;
      const h = window.innerHeight;

      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 9. CLEANUP
    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleWindowTouchMove);
      window.removeEventListener('resize', handleResize);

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
  }, [computeSectionPositions, computeSectionColors]);

  // Section Change Handler: triggers smooth morphing & color interpolation
  useEffect(() => {
    const validSection = (
      SECTION_PALETTES[currentSection as PortfolioSectionId] ? currentSection : 'home'
    ) as PortfolioSectionId;

    activeSectionRef.current = validSection;
    setActiveSectionState(validSection);

    if (mainPointsRef.current && targetPositionsRef.current && targetColorsRef.current) {
      const isMobile = window.innerWidth < 768;
      const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
      const count = isMobile ? 11000 : isTablet ? 20000 : 32000;

      // Compute new target positions and colors for this section
      const newTargetPositions = computeSectionPositions(validSection, count);
      const newTargetColors = computeSectionColors(validSection, count);

      targetPositionsRef.current.set(newTargetPositions);
      targetColorsRef.current.set(newTargetColors);
    }
  }, [currentSection, computeSectionPositions, computeSectionColors]);

  if (!webglSupported) {
    return null;
  }

  // Section badge labels for the HUD
  const sectionLabels: Record<PortfolioSectionId, string> = {
    home: 'Quantum Core · Blue / Gold',
    about: 'Organic Manifold · Purple',
    experience: 'Matrix Lattice · Cyan',
    skills: 'Tech Constellation · Mint',
    projects: 'Vortex Helix · Violet',
    certifications: 'Celestial Orbit · Gold',
    contact: 'Singularity · Amber',
  };

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-auto select-none">
      {/* 3D WebGL Canvas Container */}
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Subtle radial vignette for cinematic contrast and text readability */}
      <div className="absolute inset-0 pointer-events-none bg-radial-vignette opacity-75" />

      {/* Minimal global 3D HUD Telemetry (Unobtrusive lower-right indicator) */}
      <div className="fixed bottom-6 right-6 z-30 pointer-events-none hidden sm:flex flex-col items-end gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-neutral-300 shadow-xl pointer-events-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-cyan-300 uppercase font-semibold">3D Environment:</span>
          <span>{sectionLabels[activeSectionState]}</span>
        </div>
        <div className="text-[10px] font-mono text-neutral-500 tracking-wider flex items-center gap-1 pr-1">
          <span>Click & drag to rotate 3D universe</span>
        </div>
      </div>
    </div>
  );
};
