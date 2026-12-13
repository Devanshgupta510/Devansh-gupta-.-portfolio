/**
 * 𝑫𝒆𝒗𝒂𝒏𝒔𝒉 𝑮𝒖𝒑𝒕𝒂 - Futuristic 3D Interactive Portfolio
 * Vanilla JavaScript Engine (script.js)
 * 
 * Includes:
 * 1. Centralized Portfolio Data
 * 2. Three.js Full-Website 3D WebGL Particle Universe & Morphing Shaders
 * 3. Dynamic DOM Rendering (Skills, Projects, Certifications)
 * 4. Interactive State Management (Modal, Filters, Navbar, Photo Swap, Form, Clipboard)
 */

import * as THREE from 'three';

/* ==========================================================================
   1. PORTFOLIO DATA
   ========================================================================== */

export const PERSONAL_INFO = {
  name: '𝑫𝒆𝒗𝒂𝒏𝒔𝒉 𝑮𝒖𝒑𝒕𝒂',
  plainName: 'Devansh Gupta',
  shortName: 'Devansh',
  role: 'B.Tech CSE (AI/ML) | Developer | DSA Enthusiast',
  tagline: 'Building intelligent and interactive digital experiences.',
  specializationLine: 'AI/ML • Web Development • DSA • Python • C++ • Generative AI',
  phone: '7533917854',
  phoneFormatted: '+91 75339 17854',
  email: 'devansh895873@gmail.com',
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/in/call-me-devansh-gupta-559146381/?isSelfProfile=true',
  location: 'India',
  profilePhotoUrl: '/devansh_4K_transparent.png',
  experienceYears: '1.5+ Years of Experience',
  bio: `Devansh Gupta is a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning (AI/ML). Passionate about architecting intelligent algorithms, high-performance web systems, and creative digital applications. Driven by deep curiosity for Data Structures & Algorithms, modern Python, high-efficiency C++, and cutting-edge Generative AI frameworks.`,
  extendedBio: `Over the past 1.5+ years of intensive programming and project development, I have focused on bridging theoretical computational foundations with real-world software engineering. Whether optimizing algorithms in C++, fine-tuning machine learning models in Python, or designing fluid interactive interfaces on the web, I strive to write clean, performant, and purposeful code.`
};

export const SKILLS_DATA = [
  {
    name: 'C++',
    category: 'Languages & DSA',
    level: 'Advanced',
    description: 'Object-oriented programming, Standard Template Library (STL), memory management, and competitive DSA problem solving.',
    associatedProjects: ['Algorithmic Suite', 'Data Structure Implementations']
  },
  {
    name: 'Python',
    category: 'Languages & DSA',
    level: 'Advanced',
    description: 'Data science pipelines, AI/ML model prototyping, automation scripting, and backend algorithmic logic.',
    associatedProjects: ['AI/ML Predictive Engine', 'Automated Utilities']
  },
  {
    name: 'DSA',
    category: 'Languages & DSA',
    level: 'Advanced',
    description: 'Advanced data structures, graphs, trees, dynamic programming, backtracking, and algorithmic optimization.',
    associatedProjects: ['Competitive Problem Sets', 'Graph Resolution in EquiShare']
  },
  {
    name: 'AI/ML',
    category: 'AI & Machine Learning',
    level: 'Intermediate - Advanced',
    description: 'Supervised and unsupervised learning, model training, evaluation metrics, feature engineering, and neural network fundamentals.',
    associatedProjects: ['AI/ML Intelligence Pipeline']
  },
  {
    name: 'Web Development',
    category: 'Web & Frontend',
    level: 'Advanced',
    description: 'Modern single-page applications, responsive component architecture, state management, and full-stack web concepts.',
    associatedProjects: ['EquiShare', 'Interactive Web Apps']
  },
  {
    name: 'Git & GitHub',
    category: 'Tools & Systems',
    level: 'Advanced',
    description: 'Distributed version control, branch management, collaborative pull requests, code reviews, and open-source contributions.',
    associatedProjects: ['All Active Repositories']
  }
];

export const PROJECTS_DATA = [
  {
    id: 'equishare',
    title: 'EquiShare – Precision Bill Splitter',
    subtitle: 'High-Precision Expense Distribution & Debt Simplification System',
    description: 'A comprehensive, mathematically accurate expense management tool that minimizes total transactional settlements between groups using optimal graph algorithms.',
    longDescription: 'EquiShare resolves multi-participant financial allocations with exact currency precision. It features algorithmic debt simplification (minimizing the number of cash transactions needed to settle a group tab), fractional and weighted expense splits, real-time balance calculations, and an intuitive responsive user interface.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Algorithms / Graph Simplification', 'Local Persistence'],
    category: 'Full-Stack',
    status: 'Completed',
    featured: true,
    websiteUrl: '#',
    websiteLinkText: 'EquiShare - Precision Bill Splitting',
    githubUrl: 'https://github.com/devanshgupta/equishare-bill-splitter',
    architectureHighlights: [
      'Debt-simplification algorithm converting N-to-N debts into minimal flow transfers',
      'Zero floating-point rounding errors through calibrated integer arithmetic',
      'Clean reactive state updates with instant balance breakdown'
    ],
    keyFeatures: [
      'Custom split weights (equal, percentage, exact shares, itemized items)',
      'Instant settlement summary with step-by-step debt clearing transactions',
      'Persistent storage with session export & receipt summary generation',
      'Mobile-optimized touch layout for on-the-go restaurant and trip bills'
    ]
  }
];

export const CERTIFICATIONS_DATA = [
  {
    id: 'cert-ieee',
    title: 'IEEE Training Session Certificate',
    issuer: 'IEEE & EBSCO India',
    issueDate: '2024',
    description: 'Specialized technical engineering training session conducted under IEEE - EBSCO India Training, focusing on emerging technological standards, practical problem solving, and modern computational workflows.',
    certificateUrl: 'file:///C:/Users/DEVANSH/Downloads/Certificate%20for%20%20Devansh%20Gupta%20for%20_IEEE%20-%20EBSCO%20India%20Training..._%20(2).pdf',
    credentialId: 'IEEE-EBSCO-2024-DG',
    topics: ['IEEE Technical Training', 'EBSCO India', 'Engineering Systems', 'Problem Solving']
  },
  {
    id: 'cert-1',
    title: 'Data Structures and Algorithms in C++',
    issuer: 'Unstop',
    issueDate: '2024',
    description: 'In-depth mastery of algorithmic problem solving, pointer arithmetic, recursion, dynamic programming, graph algorithms, and time-space complexity optimization.',
    certificateUrl: 'https://unstop.com/certificate-preview/8f0b3b75-50f3-4808-9397-aa931fb93a47',
    credentialId: 'UNSTOP-8F0B3B75-DG',
    topics: ['C++ STL', 'Dynamic Programming', 'Graph Theory', 'Trees & Heaps', 'Asymptotic Analysis']
  }
];

/* ==========================================================================
   2. THREE.JS GLOBAL 3D PARTICLE ENVIRONMENT
   ========================================================================== */

const SECTION_PALETTES = {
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
    label: 'Dynamic Helix Sphere · Electric Blue'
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
    label: 'Neural Net · Matrix Grid'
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
    label: 'Interconnected Neural Lattice'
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
    label: 'Cybernetic Swirl · Dynamic Ring'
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
    label: 'Cybernetic Vortex · High Pulse'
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
    label: 'Galactic Horizon · Orange & Cyan'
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
    label: 'Particulate Galaxy · Glowing Orange Core'
  }
};

class ParticleUniverse {
  constructor(containerElement) {
    this.container = containerElement;
    if (!this.container) return;

    this.activeSection = 'home';
    this.animationFrameId = null;

    // Interaction state with smooth damping & momentum
    this.interaction = {
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
      dragRotX: 0,
      dragRotY: 0,
      velocityX: 0,
      velocityY: 0
    };

    this.init();
  }

  /**
   * Ultra high-fidelity glowing particle sprite with depth-based optical falloff
   */
  createGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');     // Bright white core
      gradient.addColorStop(0.15, 'rgba(240, 250, 255, 0.95)');   // Pure core falloff
      gradient.addColorStop(0.32, 'rgba(0, 243, 255, 0.8)');      // Electric Blue bloom
      gradient.addColorStop(0.58, 'rgba(0, 180, 255, 0.3)');      // Soft cyan halo
      gradient.addColorStop(0.85, 'rgba(0, 120, 255, 0.08)');     // Ambient atmospheric edge
      gradient.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 128, 128);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.premultiplyAlpha = true;
    return texture;
  }

  /**
   * Computes 3D geometries for each section:
   * - Section 1 (Hero): Dynamic 3D Abstract Sphere / Helix with continuous subtle rotation
   * - Section 2 (About/Experience): Interconnected Neural Net / Matrix grid
   * - Section 3 (Skills/Projects): Particle swirl / Cybernetic Ring with dynamic pulsing motion
   * - Section 4 (Contact): Deep space particulate galaxy with warm orange-dominant glowing core
   */
  computeSectionPositions(section, count) {
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const ratio = i / count;
      const u = ratio * Math.PI * 2;
      const v = ((i % 500) / 500) * Math.PI * 2;

      let x = 0;
      let y = 0;
      let z = 0;

      switch (section) {
        /* ====================================================================
           SECTION 1: HERO -> Dynamic 3D Abstract Sphere / Intertwined Helix
           ==================================================================== */
        case 'home': {
          if (ratio < 0.42) {
            // Harmonic Abstract Mathematical Pulsating Sphere
            const phi = Math.acos(1 - 2 * (i / (count * 0.42)));
            const theta = Math.sqrt(count * Math.PI) * phi;
            // Harmonic wave perturbations along sphere surface
            const harmonic = 0.35 * Math.sin(6 * phi) * Math.cos(4 * theta) + 0.18 * Math.sin(10 * theta);
            const radius = 2.15 + harmonic;

            x = radius * Math.sin(phi) * Math.cos(theta);
            y = radius * Math.cos(phi);
            z = radius * Math.sin(phi) * Math.sin(theta);

            // Jitter for organic particle dispersion
            const jitter = (Math.sin(i * 17.1) + Math.cos(i * 9.3)) * 0.12;
            x += jitter;
            y += jitter * 0.8;
            z += jitter;
          } else {
            // Dual Intertwined Counter-Rotating Helix Ribbons
            const strand = i % 3;
            const t = ((i - count * 0.42) / (count * 0.58)) * 14 - 7; // y span [-7, 7]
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

        /* ====================================================================
           SECTION 2: ABOUT / EXPERIENCE -> Interconnected Neural Net / Matrix Grid
           ==================================================================== */
        case 'about':
        case 'experience': {
          if (ratio < 0.40) {
            // Multi-Layer Synaptic Nodes in 3D Matrix Lattice
            const layers = [-2.4, -0.8, 0.8, 2.4];
            const layerZ = layers[i % layers.length];
            const gridCols = 16;
            const gridRows = 12;
            const col = (i % (gridCols * gridRows)) % gridCols;
            const row = Math.floor((i % (gridCols * gridRows)) / gridCols);

            const gx = ((col / (gridCols - 1)) - 0.5) * 8.0;
            const gy = ((row / (gridRows - 1)) - 0.5) * 5.6;

            // Micro wave deformation
            const waveZ = Math.sin(gx * 0.8 + gy * 0.6) * 0.35;
            x = gx + (Math.sin(i * 3.7) * 0.18);
            y = gy + (Math.cos(i * 4.9) * 0.18);
            z = layerZ + waveZ;
          } else if (ratio < 0.75) {
            // Synaptic Connecting Filaments bridging neural planes
            const pIndex = Math.floor(i / 8);
            const tParam = (i % 8) / 7;
            const startX = Math.sin(pIndex * 1.2) * 3.8;
            const startY = Math.cos(pIndex * 1.7) * 2.8;
            const startZ = Math.sin(pIndex * 2.5) * 2.0;

            const endX = Math.sin((pIndex + 1) * 1.2) * 3.8;
            const endY = Math.cos((pIndex + 1) * 1.7) * 2.8;
            const endZ = Math.cos((pIndex + 1) * 2.5) * 2.0;

            // Linear interpolation along synapse axon
            x = startX + (endX - startX) * tParam + (Math.random() - 0.5) * 0.12;
            y = startY + (endY - startY) * tParam + (Math.random() - 0.5) * 0.12;
            z = startZ + (endZ - startZ) * tParam + (Math.random() - 0.5) * 0.12;
          } else {
            // Cascading Matrix Digital Stream Lines
            const rail = (i % 24) - 12;
            const railX = (rail / 12) * 4.4;
            const t = ((i % 120) / 120) * 8.0 - 4.0;
            x = railX + Math.sin(t * 2.0 + rail) * 0.12;
            y = t;
            z = Math.cos(t * 1.5 + rail) * 0.8 - 0.4;
          }
          break;
        }

        /* ====================================================================
           SECTION 3: SKILLS / PROJECTS -> Particle Swirl / Cybernetic Ring
           ==================================================================== */
        case 'skills':
        case 'projects': {
          if (ratio < 0.65) {
            // Relativistic Cybernetic Ring / Torus Accretion Disk
            const ringCount = 3;
            const ringIdx = i % ringCount;
            const majorR = 2.8 + ringIdx * 0.85; // Concentric rings: ~2.8, 3.65, 4.5
            const tubeR = 0.42 + (ringIdx === 1 ? 0.25 : 0.12);
            const tubeAngle = u * 8.0;
            const ringAngle = u + (i % 7) * 0.05;

            // Tilted Cybernetic Orientation
            const rx = (majorR + tubeR * Math.cos(tubeAngle)) * Math.cos(ringAngle);
            const ry = (tubeR * Math.sin(tubeAngle)) * 1.2 + Math.sin(ringAngle * 4.0) * 0.28;
            const rz = (majorR + tubeR * Math.cos(tubeAngle)) * Math.sin(ringAngle);

            // Slight dynamic tilt for futuristic projection
            const tilt = 0.38;
            x = rx;
            y = ry * Math.cos(tilt) - rz * Math.sin(tilt);
            z = ry * Math.sin(tilt) + rz * Math.cos(tilt);

            const jitter = (Math.random() - 0.5) * 0.16;
            x += jitter;
            y += jitter;
            z += jitter;
          } else {
            // Rapid Swirling Outer Particle Vortex Arms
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

        /* ====================================================================
           SECTION 4: CONTACT & CERTIFICATIONS -> Deep Space Particulate Galaxy
           ==================================================================== */
        case 'certifications':
        case 'contact':
        default: {
          if (ratio < 0.38) {
            // Dense, Warm Glowing Galactic Core (Orange-dominant spheroid)
            const rCore = Math.pow(Math.random(), 2.2) * 1.45;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            x = rCore * Math.sin(phi) * Math.cos(theta);
            y = rCore * Math.sin(phi) * Math.sin(theta) * 0.65; // flattened core
            z = rCore * Math.cos(phi);

            // Micro stardust dispersion
            x += (Math.random() - 0.5) * 0.15;
            y += (Math.random() - 0.5) * 0.1;
            z += (Math.random() - 0.5) * 0.15;
          } else {
            // 4 Majestic Logarithmic Spiral Galactic Arms
            const arm = i % 4;
            const armProgress = Math.pow(Math.random(), 0.72);
            const dist = 0.85 + armProgress * 4.8; // Radius out to ~5.65
            const armAngle = armProgress * 4.4 + (arm * (Math.PI / 2));

            // Flat galactic plane with exponential vertical dispersion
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
  }

  /**
   * Computes section particle colors based on Electric Blue, Bright White, and Vivid Neon Orange
   */
  computeSectionColors(section, count) {
    const colors = new Float32Array(count * 3);
    const palette = SECTION_PALETTES[section] || SECTION_PALETTES.home;

    const isContactOrCert = section === 'contact' || section === 'certifications';
    const isSkillsOrProjects = section === 'skills' || section === 'projects';

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r = (i * 1.61803398875) % 1.0;
      let chosenColor;

      if (isContactOrCert) {
        // Contact: Warm orange-dominant glowing core
        if (r < 0.65) {
          chosenColor = palette.primary;   // Vivid Neon Orange dominant
        } else if (r < 0.85) {
          chosenColor = palette.secondary; // Pure White core stars
        } else {
          chosenColor = palette.accent;    // Electric Blue outer interstellar trails
        }
      } else if (isSkillsOrProjects) {
        // Skills / Projects: Balanced cybernetic mix of Electric Blue, Neon Orange, and White
        if (r < 0.45) {
          chosenColor = palette.primary;   // Electric Blue
        } else if (r < 0.80) {
          chosenColor = palette.secondary; // Vivid Neon Orange
        } else {
          chosenColor = palette.accent;    // Pure White Sparks
        }
      } else {
        // Hero / About / Experience: Dominant Electric Blue with White & Neon Orange Accents
        if (r < 0.60) {
          chosenColor = palette.primary;   // Electric Blue
        } else if (r < 0.88) {
          chosenColor = palette.secondary; // Bright White
        } else {
          chosenColor = palette.accent;    // Vivid Neon Orange accents
        }
      }

      colors[i3] = chosenColor.r;
      colors[i3 + 1] = chosenColor.g;
      colors[i3 + 2] = chosenColor.b;
    }

    return colors;
  }

  init() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const aspect = width / height;

    // 1. Scene with deep black futuristic background and subtle depth fog
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x050608, 0.035);

    // 2. Camera with 16:9 dynamic responsive framing
    const fov = aspect < 1.0 ? 56 : aspect < 16 / 9 ? 48 : 45;
    const initialZ = aspect < 1.0 ? 10.5 : 8.0;
    this.camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 100);
    this.camera.position.set(0, 0, initialZ);

    // 3. High-Performance WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x050608, 0);

    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);

    // 4. Dynamic Particle Count adapted to device capability
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    this.mainParticleCount = isMobile ? 12000 : isTablet ? 22000 : 36000;
    const bgParticleCount = isMobile ? 1500 : 3200;

    // 5. Main Particle System Buffers
    const initialPositions = this.computeSectionPositions(this.activeSection, this.mainParticleCount);
    const initialColors = this.computeSectionColors(this.activeSection, this.mainParticleCount);

    this.currentPositions = new Float32Array(initialPositions);
    this.targetPositions = new Float32Array(initialPositions);
    this.currentColors = new Float32Array(initialColors);
    this.targetColors = new Float32Array(initialColors);
    this.phases = new Float32Array(this.mainParticleCount);
    this.sizes = new Float32Array(this.mainParticleCount);

    for (let i = 0; i < this.mainParticleCount; i++) {
      this.phases[i] = Math.random() * Math.PI * 2;
      this.sizes[i] = 0.036 + Math.random() * 0.032;
    }

    this.mainGeometry = new THREE.BufferGeometry();
    this.mainGeometry.setAttribute('position', new THREE.BufferAttribute(this.currentPositions, 3));
    this.mainGeometry.setAttribute('color', new THREE.BufferAttribute(this.currentColors, 3));
    this.mainGeometry.setAttribute('size', new THREE.BufferAttribute(this.sizes, 1));

    const particleTexture = this.createGlowTexture();

    this.mainMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.075 : 0.058,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    });

    this.mainPoints = new THREE.Points(this.mainGeometry, this.mainMaterial);
    this.scene.add(this.mainPoints);

    // 6. Background Cosmic Particulate Dust
    const bgGeometry = new THREE.BufferGeometry();
    const bgPositions = new Float32Array(bgParticleCount * 3);
    const bgColors = new Float32Array(bgParticleCount * 3);

    const electricBlue = new THREE.Color('#00f3ff');
    const neonOrange = new THREE.Color('#ff6600');
    const brightWhite = new THREE.Color('#ffffff');

    for (let i = 0; i < bgParticleCount; i++) {
      const i3 = i * 3;
      bgPositions[i3] = (Math.random() - 0.5) * 50;
      bgPositions[i3 + 1] = (Math.random() - 0.5) * 38;
      bgPositions[i3 + 2] = (Math.random() - 0.5) * 32 - 6;

      const seed = Math.random();
      const col = seed < 0.5 ? electricBlue : seed < 0.8 ? brightWhite : neonOrange;
      bgColors[i3] = col.r * 0.6;
      bgColors[i3 + 1] = col.g * 0.6;
      bgColors[i3 + 2] = col.b * 0.6;
    }

    bgGeometry.setAttribute('position', new THREE.BufferAttribute(bgPositions, 3));
    bgGeometry.setAttribute('color', new THREE.BufferAttribute(bgColors, 3));

    const bgMaterial = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    });

    this.bgPoints = new THREE.Points(bgGeometry, bgMaterial);
    this.scene.add(this.bgPoints);

    // 7. Event Listeners
    this.setupEventListeners();

    // 8. Animation Loop
    this.clock = new THREE.Clock();
    this.animate = this.animate.bind(this);
    this.animate();
  }

  setupEventListeners() {
    // Mouse Parallax & Drag Rotation
    window.addEventListener('mousemove', (e) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 - 1;
      this.interaction.targetMouseX = normX * 0.75;
      this.interaction.targetMouseY = normY * 0.55;

      if (this.interaction.isDragging) {
        const deltaX = e.clientX - this.interaction.dragStartX;
        const deltaY = e.clientY - this.interaction.dragStartY;
        this.interaction.dragStartX = e.clientX;
        this.interaction.dragStartY = e.clientY;

        const sensitivity = 0.005;
        this.interaction.dragRotY += deltaX * sensitivity;
        this.interaction.dragRotX += deltaY * sensitivity;

        this.interaction.velocityX = deltaX * sensitivity;
        this.interaction.velocityY = deltaY * sensitivity;
      }
    }, { passive: true });

    window.addEventListener('mousedown', (e) => {
      if (e.target.closest('button, a, input, textarea, select, .modal-card')) return;
      this.interaction.isDragging = true;
      this.interaction.dragStartX = e.clientX;
      this.interaction.dragStartY = e.clientY;
      this.interaction.velocityX = 0;
      this.interaction.velocityY = 0;
    });

    window.addEventListener('mouseup', () => {
      this.interaction.isDragging = false;
    });

    // Touch Parallax
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const normX = (touch.clientX / window.innerWidth) * 2 - 1;
        const normY = -(touch.clientY / window.innerHeight) * 2 - 1;
        this.interaction.targetMouseX = normX * 0.6;
        this.interaction.targetMouseY = normY * 0.45;
      }
    }, { passive: true });

    // 16:9 Dynamic Responsive Canvas Resize
    window.addEventListener('resize', () => {
      if (!this.renderer || !this.camera) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const aspect = w / h;

      this.camera.aspect = aspect;
      this.camera.fov = aspect < 1.0 ? 56 : aspect < 16 / 9 ? 48 : 45;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
  }

  setSection(newSection) {
    if (!SECTION_PALETTES[newSection] || this.activeSection === newSection) return;
    this.activeSection = newSection;

    // Compute new target positions and colors
    const newPositions = this.computeSectionPositions(newSection, this.mainParticleCount);
    const newColors = this.computeSectionColors(newSection, this.mainParticleCount);

    this.targetPositions.set(newPositions);
    this.targetColors.set(newColors);

    // Update Telemetry HUD
    const hudSectionName = document.getElementById('hud-section-name');
    if (hudSectionName) {
      hudSectionName.textContent = SECTION_PALETTES[newSection].label;
    }
  }

  animate() {
    this.animationFrameId = requestAnimationFrame(this.animate);

    const elapsedTime = this.clock.getElapsedTime();
    const palette = SECTION_PALETTES[this.activeSection] || SECTION_PALETTES.home;
    const inter = this.interaction;

    // Smooth Damping Eased Parallax
    inter.mouseX += (inter.targetMouseX - inter.mouseX) * 0.05;
    inter.mouseY += (inter.targetMouseY - inter.mouseY) * 0.05;

    // Momentum decay on drag release
    if (!inter.isDragging) {
      inter.dragRotX += inter.velocityY;
      inter.dragRotY += inter.velocityX;
      inter.velocityX *= 0.94;
      inter.velocityY *= 0.94;
    }

    // Camera Z transition
    if (this.camera) {
      const isMobile = window.innerWidth < 768;
      const targetZ = palette.camZ * (isMobile ? 1.3 : 1.0);
      this.camera.position.z += (targetZ - this.camera.position.z) * 0.04;
    }

    // Dynamic Pulsing calculation for Section 3 (Skills / Projects)
    const isSkillsOrProjects = this.activeSection === 'skills' || this.activeSection === 'projects';
    const pulseFactor = isSkillsOrProjects
      ? 1.0 + 0.08 * Math.sin(elapsedTime * 3.2) + 0.04 * Math.cos(elapsedTime * 6.4)
      : 1.0;

    // Main particle cloud rotation
    if (this.mainPoints) {
      this.mainPoints.rotation.y =
        elapsedTime * palette.rotationSpeedY + inter.mouseX * 0.45 + inter.dragRotY;
      this.mainPoints.rotation.x =
        Math.sin(elapsedTime * palette.rotationSpeedX) * 0.12 + inter.mouseY * 0.35 + inter.dragRotX;
      this.mainPoints.rotation.z = Math.cos(elapsedTime * 0.05) * 0.06;

      const posAttr = this.mainGeometry.getAttribute('position');
      const colAttr = this.mainGeometry.getAttribute('color');

      const morphRate = 0.042;
      const colorRate = 0.048;

      for (let i = 0; i < this.mainParticleCount; i++) {
        const i3 = i * 3;

        // Position interpolation (lerp)
        this.currentPositions[i3] += (this.targetPositions[i3] - this.currentPositions[i3]) * morphRate;
        this.currentPositions[i3 + 1] += (this.targetPositions[i3 + 1] - this.currentPositions[i3 + 1]) * morphRate;
        this.currentPositions[i3 + 2] += (this.targetPositions[i3 + 2] - this.currentPositions[i3 + 2]) * morphRate;

        // Color interpolation (lerp)
        this.currentColors[i3] += (this.targetColors[i3] - this.currentColors[i3]) * colorRate;
        this.currentColors[i3 + 1] += (this.targetColors[i3 + 1] - this.currentColors[i3 + 1]) * colorRate;
        this.currentColors[i3 + 2] += (this.targetColors[i3 + 2] - this.currentColors[i3 + 2]) * colorRate;

        // Micro wave floating frequency
        const p = this.phases[i];
        const wave = Math.sin(elapsedTime * 1.6 * palette.speedFactor + p) * 0.0035;
        const waveY = Math.cos(elapsedTime * 1.3 * palette.speedFactor + p * 1.2) * 0.003;

        // Apply dynamic pulse factor if active
        const px = this.currentPositions[i3] * pulseFactor + wave;
        const py = this.currentPositions[i3 + 1] * pulseFactor + waveY;
        const pz = this.currentPositions[i3 + 2] * pulseFactor + wave;

        posAttr.setXYZ(i, px, py, pz);
        colAttr.setXYZ(
          i,
          this.currentColors[i3],
          this.currentColors[i3 + 1],
          this.currentColors[i3 + 2]
        );
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    }

    // Background stardust rotation
    if (this.bgPoints) {
      this.bgPoints.rotation.y = elapsedTime * 0.016 + inter.mouseX * 0.08;
      this.bgPoints.rotation.x = -inter.mouseY * 0.06;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

/* ==========================================================================
   3. DOM INJECTION & INTERACTIVE CONTROLS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize 3D Particle Universe
  const canvasContainer = document.getElementById('canvas-container');
  let universeInstance = null;
  if (canvasContainer) {
    try {
      universeInstance = new ParticleUniverse(canvasContainer);
    } catch (err) {
      console.warn('WebGL initialization warning:', err);
    }
  }

  // 2. Render Skills Grid
  renderSkills('all');
  initSkillsFilter();

  // 3. Render Projects Grid
  renderProjects();

  // 4. Render Certifications Grid
  renderCertifications();

  // 5. Initialize Project Modal
  initProjectModal();

  // 6. Navigation: Sticky & Mobile Menu
  initNavigation(universeInstance);

  // 7. Clipboard Copy Buttons
  initClipboardButtons();

  // 8. Contact Form
  initContactForm();

  // 9. Scroll to Top
  initScrollToTop();

  // 10. Profile Photo Swap & Reset
  initProfilePhotoControls();
});

/* ==========================================================================
   4. RENDERING FUNCTIONS
   ========================================================================== */

function renderSkills(categoryFilter = 'all') {
  const container = document.getElementById('skills-cards-grid');
  if (!container) return;

  const filtered = categoryFilter === 'all'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === categoryFilter);

  container.innerHTML = filtered.map((skill) => {
    const projectsHtml = skill.associatedProjects && skill.associatedProjects.length
      ? `
        <div class="skill-projects">
          <span>Applied in: </span>
          <span class="skill-projects-val">${skill.associatedProjects.join(' · ')}</span>
        </div>
      `
      : '';

    return `
      <div class="skill-card" data-category="${escapeHtml(skill.category)}">
        <div>
          <div class="skill-header">
            <h3 class="skill-name">${escapeHtml(skill.name)}</h3>
            <span class="skill-level">${escapeHtml(skill.level)}</span>
          </div>
          <div class="skill-cat">${escapeHtml(skill.category)}</div>
          <p class="skill-desc">${escapeHtml(skill.description)}</p>
        </div>
        ${projectsHtml}
      </div>
    `;
  }).join('');
}

function initSkillsFilter() {
  const filterContainer = document.getElementById('skills-filter-container');
  if (!filterContainer) return;

  const buttons = filterContainer.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category') || 'all';
      renderSkills(cat);
    });
  });
}

function renderProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PROJECTS_DATA.map((proj, idx) => {
    const stackItems = proj.technologies.map((t, tIdx) => `
      <span style="color:#cbd5e1;">${escapeHtml(t)}</span>
      ${tIdx < proj.technologies.length - 1 ? '<span style="color:#475569;">/</span>' : ''}
    `).join(' ');

    const liveLinkBtn = proj.websiteLinkText ? `
      <a href="${proj.websiteUrl || '#'}" class="btn-live-link" title="${escapeHtml(proj.websiteLinkText)}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        <span>${escapeHtml(proj.websiteLinkText)}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
      </a>
    ` : '';

    const githubBtn = proj.githubUrl ? `
      <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-github-link" title="View Source on GitHub">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
        <span>GitHub</span>
      </a>
    ` : '';

    return `
      <div class="project-card" data-project-id="${proj.id}">
        <div>
          <div class="project-meta-top">
            <span class="project-category">${escapeHtml(proj.category)} · ${escapeHtml(proj.status)}</span>
            <span class="project-idx">0${idx + 1}</span>
          </div>
          <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          <p class="project-subtitle">${escapeHtml(proj.subtitle)}</p>
          <p class="project-desc">${escapeHtml(proj.description)}</p>
          <div class="project-stack">
            <span style="color:var(--text-dim);">Stack:</span>
            ${stackItems}
          </div>
        </div>
        <div class="project-actions">
          <button type="button" class="btn-view-project" data-action="open-modal" data-id="${proj.id}">
            <span>View Project</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
          </button>
          ${liveLinkBtn}
          ${githubBtn}
        </div>
      </div>
    `;
  }).join('');
}

function renderCertifications() {
  const container = document.getElementById('certifications-container');
  if (!container) return;

  container.innerHTML = CERTIFICATIONS_DATA.map((cert) => {
    const isIeee = cert.id === 'cert-ieee';
    const topicsHtml = cert.topics.map((t, idx) => `
      <span style="color:#cbd5e1;">${escapeHtml(t)}</span>
      ${idx < cert.topics.length - 1 ? '<span style="color:#475569;">·</span>' : ''}
    `).join(' ');

    return `
      <div class="cert-card ${isIeee ? 'featured-cert' : ''}">
        <div>
          <div class="cert-meta">
            <span class="cert-issuer">${escapeHtml(cert.issuer)}</span>
            <span class="cert-date">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
              <span>${escapeHtml(cert.issueDate)}</span>
            </span>
          </div>
          <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
          <p class="cert-desc">${escapeHtml(cert.description)}</p>
          <div class="cert-topics">
            <span style="color:var(--text-dim);">Topics:</span>
            ${topicsHtml}
          </div>
        </div>
        <div>
          <a
            href="${cert.certificateUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-view-cert ${isIeee ? 'featured-btn' : ''}"
            title="Open verified certificate link"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/></svg>
            <span>View Certificate</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
          </a>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   5. PROJECT MODAL CONTROLLER
   ========================================================================== */

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const dismissBtn = document.getElementById('modal-dismiss-btn');

  if (!modal) return;

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openModal(projectId) {
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    // Populate modal contents
    document.getElementById('modal-category').textContent = `${project.category} · ${project.status}`;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-subtitle').textContent = project.subtitle;
    document.getElementById('modal-long-desc').textContent = project.longDescription;

    // Highlights
    const hlContainer = document.getElementById('modal-highlights-list');
    hlContainer.innerHTML = project.architectureHighlights.map((hl) => `
      <div class="modal-highlight-item">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        <span>${escapeHtml(hl)}</span>
      </div>
    `).join('');

    // Features
    const featContainer = document.getElementById('modal-features-grid');
    featContainer.innerHTML = project.keyFeatures.map((f) => `
      <div class="modal-feature-item">• ${escapeHtml(f)}</div>
    `).join('');

    // Tech Stack
    const stackContainer = document.getElementById('modal-stack-row');
    stackContainer.innerHTML = `
      <span style="color:var(--text-dim);">Technologies:</span>
      ${project.technologies.map((t, idx) => `
        <span style="color:#67e8f9;">${escapeHtml(t)}</span>
        ${idx < project.technologies.length - 1 ? '<span style="color:#475569;">/</span>' : ''}
      `).join(' ')}
    `;

    // GitHub link
    const ghLink = document.getElementById('modal-github-link');
    if (project.githubUrl) {
      ghLink.href = project.githubUrl;
      ghLink.style.display = 'inline-flex';
    } else {
      ghLink.style.display = 'none';
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  // Delegated click for project cards
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="open-modal"]');
    if (btn) {
      const id = btn.getAttribute('data-id');
      if (id) openModal(id);
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (dismissBtn) dismissBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   6. NAVIGATION & SECTION TRACKING
   ========================================================================== */

function initNavigation(universeInstance) {
  const navbar = document.getElementById('navbar');
  const toggleBtn = document.getElementById('mobile-toggle-btn');
  const drawer = document.getElementById('mobile-drawer');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  // Navbar background change and real-time scroll section tracker
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Dynamic scroll position detection for responsive section morphing
    const scrollPosition = window.scrollY + window.innerHeight * 0.38;
    for (let i = sections.length - 1; i >= 0; i--) {
      const sec = sections[i];
      if (sec && sec.offsetTop <= scrollPosition) {
        updateActiveSection(sec.id);
        break;
      }
    }
  }, { passive: true });

  // Mobile menu toggle
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      if (hamburgerIcon && closeIcon) {
        hamburgerIcon.style.display = isOpen ? 'none' : 'block';
        closeIcon.style.display = isOpen ? 'block' : 'none';
      }
    });

    // Close drawer when clicking a mobile link
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        if (hamburgerIcon && closeIcon) {
          hamburgerIcon.style.display = 'block';
          closeIcon.style.display = 'none';
        }
      });
    });
  }

  // Section Observer for Active Nav indicator and 3D Universe transition
  const sectionIds = ['home', 'about', 'experience', 'skills', 'projects', 'certifications', 'contact'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const navLinks = document.querySelectorAll('.nav-item');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-item');

  function updateActiveSection(currentId) {
    navLinks.forEach((link) => {
      if (link.getAttribute('data-section') === currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    mobileNavLinks.forEach((link) => {
      if (link.getAttribute('data-section') === currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Notify 3D particle universe of section change
    if (universeInstance) {
      universeInstance.setSection(currentId);
    }
  }

  // IntersectionObserver for section detection
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (id) {
            updateActiveSection(id);
          }
        }
      });
    },
    {
      root: null,
      threshold: 0.25,
      rootMargin: '-20% 0px -20% 0px'
    }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   7. CLIPBOARD COPY UTILITY & TOAST
   ========================================================================== */

function showToast(message) {
  const toast = document.getElementById('toast-notice');
  const text = document.getElementById('toast-text');
  if (!toast || !text) return;

  text.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function initClipboardButtons() {
  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('7533917854');
        showToast('Phone number +91 75339 17854 copied to clipboard');
      } catch {
        showToast('Direct phone: 7533917854');
      }
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('devansh895873@gmail.com');
        showToast('Email address copied to clipboard');
      } catch {
        showToast('Email: devansh895873@gmail.com');
      }
    });
  }
}

/* ==========================================================================
   8. CONTACT FORM HANDLING
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById('contact-form');
  const alert = document.getElementById('contact-alert');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (alert) {
      alert.classList.add('show');
      setTimeout(() => {
        alert.classList.remove('show');
      }, 5000);
    }

    showToast('Message registered successfully!');
    form.reset();
  });
}

/* ==========================================================================
   9. SCROLL TO TOP
   ========================================================================== */

function initScrollToTop() {
  const btn = document.getElementById('scroll-top-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   10. PERMANENT PROFILE PHOTO SWAP & RESET
   ========================================================================== */

function initProfilePhotoControls() {
  const swapBtn = document.getElementById('swap-photo-btn');
  const resetBtn = document.getElementById('reset-photo-btn');
  const fileInput = document.getElementById('photo-file-input');
  const profileImg = document.getElementById('profile-img');

  const defaultPhotoSrc = '/devansh_4K_transparent.png';

  // Restore saved photo from localStorage if present
  try {
    const savedPhoto = localStorage.getItem('devansh_custom_profile_photo');
    if (savedPhoto && profileImg) {
      profileImg.src = savedPhoto;
      if (resetBtn) resetBtn.style.display = 'inline-flex';
    }
  } catch {
    // localStorage might be unavailable or restricted
  }

  if (swapBtn && fileInput) {
    swapBtn.addEventListener('click', () => {
      fileInput.click();
    });
  }

  if (fileInput && profileImg) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === 'string') {
          profileImg.src = result;
          try {
            localStorage.setItem('devansh_custom_profile_photo', result);
          } catch {
            // Ignored if quota exceeded
          }
          if (resetBtn) resetBtn.style.display = 'inline-flex';
          showToast('Profile photo updated successfully!');
        }
      };
      reader.readAsDataURL(file);
    });
  }

  if (resetBtn && profileImg) {
    resetBtn.addEventListener('click', () => {
      profileImg.src = defaultPhotoSrc;
      try {
        localStorage.removeItem('devansh_custom_profile_photo');
      } catch {
        // Ignored
      }
      resetBtn.style.display = 'none';
      showToast('Profile photo reset to original default');
    });
  }
}

/* ==========================================================================
   HELPER UTILITY
   ========================================================================== */

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
