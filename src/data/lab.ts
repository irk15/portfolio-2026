export interface LabExperiment {
  id: string;
  title: string;
  tag: string;
  stack: string;
  summary: string;
  url: string;
  featured?: boolean;
}

export const labExperiments: LabExperiment[] = [
  {
    id: 'apex-garage',
    title: 'APEX // GARAGE',
    tag: 'Three.js · WebGL 2',
    stack: 'ES Modules · Bike IK · Physics',
    summary:
      '7 vehicles (cars + Ducati bikes with inverse-kinematics rider pose), 5 paint finishes, 3 tracks, Race / Time Trial ghost / Drift modes.',
    url: 'https://irk15.github.io/3D-/apex-garage/',
    featured: true,
  },
  {
    id: 'portfolio-360-studio',
    title: 'Portfolio 360 Studio',
    tag: 'WebXR · Meta Quest 3',
    stack: 'Three.js · WebXR',
    summary:
      'Full-bleed WebXR portfolio hub built to be entered on Meta Quest and navigated section by section.',
    url: 'https://irk15.github.io/portfolio-360/studio/',
    featured: true,
  },
  {
    id: 'montreal-anime',
    title: 'Plateau · Montréal',
    tag: '3D Game · Multiplayer',
    stack: 'Cel-Shaded Three.js · Mixamo · Peer/MQTT',
    summary:
      'Anime-styled Plateau-Mont-Royal world with climbable staircases, BIXI bikes, drivable cars, downtown landmarks, and online missions.',
    url: 'https://irk15.github.io/3D-/montreal-anime/',
    featured: true,
  },
  {
    id: 'motion-poster-studio',
    title: 'Motion Poster Studio',
    tag: 'Creative Tool',
    stack: 'HTML5 Canvas · Real-time Inspector',
    summary:
      'Three-column interactive motion poster studio with template rail, live canvas stage, and animation property inspector.',
    url: 'https://irk15.github.io/Motion-Posts/',
    featured: true,
  },
  {
    id: 'brick-city-vegas',
    title: 'Las Vegas · Brick City Adventure',
    tag: '3D Sandbox',
    stack: 'Single-file Three.js · Streaming Districts',
    summary:
      'Playable brick-inspired city with articulated minifigure, jetpack, 109 enterable vehicles, minimap, and 11 landmarks.',
    url: 'https://irk15.github.io/3D-/pagoda-of-the-floating-garden/',
    featured: true,
  },
  {
    id: 'sofa-on-the-tracks',
    title: 'Sofa On The Tracks',
    tag: 'Pixel Shader Diorama',
    stack: 'Three.js · 64-Colour Palette Snap',
    summary:
      'Looping 36s pixel-art diorama set on snowy King St in Toronto with streetcar tracks, movers, and deterministic scrubbing.',
    url: 'https://irk15.github.io/3D-/sofa-on-the-tracks/',
    featured: true,
  },
  {
    id: 'showroom-webxr',
    title: 'Showroom (PBR & Quest 3)',
    tag: '3D · WebXR',
    stack: 'Three.js PBR · Spatial Placement',
    summary:
      'Cinematic 3D product showroom: inspect PBR objects, switch finishes live, measure, and place in your room on Quest 3.',
    url: 'https://irk15.github.io/portfolio-360/showroom/',
  },
  {
    id: 'meridian-penthouse',
    title: 'Meridian — Penthouse 72',
    tag: 'WebXR Architecture',
    stack: 'Three.js · Room-by-Room VR',
    summary:
      'Walkable luxury penthouse above Toronto built for desktop exploration and room-by-room WebXR walkthroughs.',
    url: 'https://irk15.github.io/portfolio-360/meridian/',
  },
  {
    id: 'halcyon-one',
    title: 'Halcyon One',
    tag: 'Concept Product Site',
    stack: 'Interactive 3D · Product Launch',
    summary:
      'Concept product launch experience ("Silence, shaped.") for wireless earbuds carved like river stones.',
    url: 'https://irk15.github.io/portfolio-360/halcyon/',
  },
  {
    id: 'ledge-golden-hour',
    title: 'Ledge at Golden Hour',
    tag: 'Interactive Art',
    stack: 'Three.js · Inked Comic Shader',
    summary:
      'Inked-comic rooftop diorama in Three.js with interactive time-of-day slider and clickable scene elements.',
    url: 'https://irk15.github.io/portfolio-360/ledge/',
  },
  {
    id: 'uber-be-there',
    title: 'Uber · Be There (Spec Ad)',
    tag: 'GSAP Motion Film',
    stack: 'GSAP Master Timeline · 1920×1080 Stage',
    summary:
      '33-second five-scene cinematic spec ad choreographed with a single GSAP master timeline and letterbox framing.',
    url: 'https://irk15.github.io/3D-/uber-ad/',
  },
  {
    id: 'montreal-island',
    title: 'Montréal Island 3D + WebXR',
    tag: 'City Scale 3D',
    stack: 'Three.js · ~64,000 Buildings · Quest 3',
    summary:
      'Real street grid rotated 55°, Mount Royal, Old Port, 25+ landmarks, signalised traffic, seasons, and Meta Quest 3 WebXR.',
    url: 'https://irk15.github.io/3D-/montreal/',
  },
  {
    id: 'skyline-penthouse',
    title: 'Skyline Penthouse & VR',
    tag: 'Toronto 3D · WebXR',
    stack: 'Three.js · Hand-Tracking · Traffic Sim',
    summary:
      '54th-floor luxury penthouse overlooking a living Toronto skyline with 1,500 simulated cars, aircraft, and boats.',
    url: 'https://irk15.github.io/3D-/skyline-penthouse/',
  },
  {
    id: 'bangalore-3d',
    title: 'Bangalore 3D Simulation',
    tag: 'Urban Traffic · WebXR',
    stack: 'Single-file Three.js · Spatial Sound',
    summary:
      'Bengaluru landmarks with signalised left-hand traffic simulation, zebra crossings, monsoon weather, and WebXR.',
    url: 'https://irk15.github.io/3D-/bangalore/',
  },
  {
    id: 'vice-city-3d',
    title: 'Vice City',
    tag: 'Neon Art Deco 3D',
    stack: 'Three.js · Day/Night Cycle',
    summary:
      '1986 Miami-inspired island with neon Art Deco skyline, day/night cycle, and strategy dashboard.',
    url: 'https://irk15.github.io/3D-/vice-city/',
  },
  {
    id: 'cala-rosa',
    title: 'Cala Rosa',
    tag: 'Diorama',
    stack: 'Three.js · Multi-Hour Lighting',
    summary:
      'Mediterranean seaside village with nineteen moving townsfolk, birds, boats, and midday/golden/blue-hour lighting.',
    url: 'https://irk15.github.io/3D-/cala-rosa/',
  },
];
