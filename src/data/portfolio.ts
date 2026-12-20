export type ProjectFilter = "all" | "fullstack" | "robotics" | "gamedev";

export interface ProjectCard {
  id: string;
  anchorId?: string;
  kind: Exclude<ProjectFilter, "all">[];
  theme: "cream" | "sage" | "lilac" | "peach";
  mockupType: "paper" | "board" | "tags" | "phone";
  artLabel: string;
  mockupEyebrow: string;
  mockupTitle: string;
  mockupFooter?: string;
  boardItems?: string[];
  tagItems?: string[];
  floatNote: string;
  conceptCaption: string;
  metaLeft: string;
  year: string;
  title: string;
  tagline: string;
  description: string;
  contribution: string;
  stack: string[];
  links: { label: string; href: string }[];
}

export const PROFILE = {
  name: "Baibhav Kumar",
  shortName: "Baibhav",
  monogram: "bk.",
  statusTag: "✳ Full-Stack · Robotics · AI",
  heroPitch:
    "Hi, I’m Baibhav. I engineer full-stack platforms, autonomous robotics and applied AI.",
  email: "ibaibhavkumar8467@gmail.com",
  location: "Bengaluru, India",
  avatarUrl: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/avatar-3d.jpg`,
  socials: {
    instagram: "https://www.instagram.com/i.baibhav_0/",
    github: "https://github.com/ibaibhav0",
    x: "https://x.com/i_Baibhav09",
    linkedin: "https://www.linkedin.com/in/baibhav-kumar-13025b2a8",
    devfolio: "https://devfolio.co/projects/resonator-c239",
  },
};

export const IDENTITY_STRIP = [
  { title: "01 / Architect", subtitle: "Design systems that scale cleanly." },
  { title: "02 / Engineer", subtitle: "Ship full-stack, vision & 3D software." },
  { title: "03 / Deliver", subtitle: "Take rough ideas to production." },
];

export const FILTER_TABS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "robotics", label: "Robotics & AI" },
  { id: "gamedev", label: "Game Dev" },
];

export const PROJECTS: ProjectCard[] = [
  {
    id: "satark",
    kind: ["fullstack", "robotics"],
    theme: "cream",
    mockupType: "paper",
    artLabel: "01 / SATARK-MPLADS",
    mockupEyebrow: "SIH 2026 · PS 102",
    mockupTitle: "Evidence you\ncan verify.",
    mockupFooter: "PostGIS → SHA-256",
    floatNote: "✳ AI Forensics & RBAC",
    conceptCaption: "System architecture view",
    metaLeft: "01 / Gov-Tech / Geospatial AI",
    year: "2026",
    title: "Satark (SATARK-MPLADS)",
    tagline: "Fraud detection for public infrastructure.",
    description:
      "Evidence-driven monitoring and anomaly engine built for Smart India Hackathon 2026 (PS 102) — combining PostGIS geofence validation, SHA-256 field evidence hashing, and AI image forensics with explainable 0–100 risk scoring.",
    contribution:
      "Full-stack architecture across Next.js 15, FastAPI, PostgreSQL/PostGIS, JWT RBAC (4 roles), and Leaflet district command views.",
    stack: ["Next.js 15", "TypeScript", "FastAPI", "PostGIS", "Python", "Leaflet"],
    links: [
      { label: "Live App ↗", href: "https://satark-7xyz.vercel.app" },
      { label: "GitHub ↗", href: "https://github.com/ibaibhav0/Satark" },
    ],
  },
  {
    id: "ecoloop",
    kind: ["fullstack"],
    theme: "sage",
    mockupType: "board",
    artLabel: "02 / ECOLOOP",
    mockupEyebrow: "5-STAGE LIFECYCLE",
    mockupTitle: "Circular campus tracking.",
    boardItems: ["Register", "Schedule", "Collect", "Handover", "Verify", "Reward"],
    floatNote: "QR Passport · 10 pts/kg",
    conceptCaption: "Production web platform",
    metaLeft: "02 / Full-Stack / Sustainability",
    year: "2026",
    title: "EcoLoop",
    tagline: "Every e-waste item gets a QR passport.",
    description:
      "Production circular e-waste platform connecting students, EcoSquad collection teams, campus admins, and authorised recyclers through live QR scanning, CO₂ offset analytics, and hostel leaderboards.",
    contribution:
      "Built the 5-stage auditable lifecycle, camera QR scanner integration, reward points engine, MongoDB schema, and Swagger-documented REST API.",
    stack: ["Next.js", "Node.js", "MongoDB", "Swagger", "Vercel"],
    links: [
      { label: "Live App ↗", href: "https://ecoloop-campus.vercel.app" },
      { label: "API Docs ↗", href: "https://ecoloop-api-campus.vercel.app/docs" },
      { label: "GitHub ↗", href: "https://github.com/ibaibhav0/ecoloop" },
    ],
  },
  {
    id: "bhaireco",
    kind: ["fullstack"],
    theme: "lilac",
    mockupType: "tags",
    artLabel: "03 / BHAIRECO",
    mockupEyebrow: "SERVERLESS SEARCH",
    mockupTitle: "1,460+ films,\ninstant facets.",
    tagItems: ["Fluid Compute", "LRU Cache", "ETag 304"],
    floatNote: "◎ Multi-provider Cascade",
    conceptCaption: "Serverless discovery engine",
    metaLeft: "03 / TypeScript / Serverless",
    year: "2026",
    title: "BhaiReco",
    tagline: "Low-latency cinema discovery at scale.",
    description:
      "Indian & World Cinema discovery platform featuring Moctale consensus scoring, release radar, watch-order timelines, and an in-memory inverted search index running on Vercel Functions.",
    contribution:
      "Engineered bounded TTL LRU caching, in-flight request coalescing, SHA-256 weak ETag 304 caching, and a TMDB → Wiki → Index → iTunes poster cascade.",
    stack: ["React 19", "TypeScript", "Vite 8", "Tailwind v4", "Vercel Functions"],
    links: [
      { label: "Live App ↗", href: "https://bhaireco.vercel.app" },
      { label: "GitHub ↗", href: "https://github.com/ibaibhav0/bhaireco" },
    ],
  },
  {
    id: "resonator",
    anchorId: "creator",
    kind: ["gamedev", "robotics"],
    theme: "peach",
    mockupType: "phone",
    artLabel: "04 / NMIT HACKS 2026",
    mockupEyebrow: "1ST PLACE OVERALL",
    mockupTitle: "48 hours.\nBuilt to\nfeel real.",
    mockupFooter: "GODOT · BLENDER · ELEVENLABS",
    floatNote: "₹50,000 Winner · 3D AI Game ↗",
    conceptCaption: "Hackathon-winning 3D game",
    metaLeft: "04 / Game Dev / Adaptive Voice AI",
    year: "2026",
    title: "Resonator",
    tagline: "Horror discovery with an adaptive AI voice.",
    description:
      "First-person 3D psychological horror game shipped in 48 hours at NMIT Hacks 2026 (1st Place Overall, ₹50,000 prize) — pairing custom Godot 3D environments with an ElevenLabs walkie-talkie partner that remembers player discoveries.",
    contribution:
      "Game systems, 3D level & animation pipeline debugging (Godot, Blender, Mixamo), and ElevenLabs real-time conversational SFX integration with Oasis NMIT.",
    stack: ["Godot", "Blender", "Python", "ElevenLabs AI", "3D Systems"],
    links: [
      { label: "Devfolio ↗", href: "https://devfolio.co/projects/resonator-c239" },
      { label: "Demo Video ↗", href: "https://youtu.be/srbZeDAlJCo" },
      { label: "GitHub ↗", href: "https://github.com/Rahul-Araganji/Resonator" },
    ],
  },
  {
    id: "roboxcraft-arm",
    kind: ["robotics", "gamedev"],
    theme: "cream",
    mockupType: "paper",
    artLabel: "05 / ROBOXCRAFT 3D",
    mockupEyebrow: "WEBGL KINEMATICS",
    mockupTitle: "8-link arm\nin your browser.",
    mockupFooter: "Three.js → Virtual Joystick",
    floatNote: "✳ Real-time Joint Telemetry",
    conceptCaption: "Interactive 3D simulator",
    metaLeft: "05 / Robotics / Three.js WebGL",
    year: "2026",
    title: "RoboXcraft 3D Robotic Arm",
    tagline: "Hardware kinematics without the hardware.",
    description:
      "Interactive 3D articulated robotic arm control system running entirely in the browser with Three.js — modeling base, turret, shoulder, upper arm, elbow, forearm, wrist, and gripper links.",
    contribution:
      "Built the 3D scene graph, canvas-based touch/mouse virtual X/Y joystick, joint sliders, and full orbit camera inspection.",
    stack: ["Three.js", "JavaScript", "HTML5 Canvas", "Vercel"],
    links: [
      { label: "Live App ↗", href: "https://roboxcraft.vercel.app" },
      {
        label: "GitHub ↗",
        href: "https://github.com/ibaibhav0/roboxcraft-3D-Web-Based-Robotic-Arm-Control-System",
      },
    ],
  },
  {
    id: "campusbot",
    kind: ["robotics", "fullstack"],
    theme: "sage",
    mockupType: "board",
    artLabel: "06 / CAMPUSBOT",
    mockupEyebrow: "3RD PLACE · HACKTIVATE 2.0",
    mockupTitle: "Autonomous campus rover.",
    boardItems: ["OpenCV", "Vision", "Telemetry", "C++", "Python", "Fleet Web"],
    floatNote: "3rd Place · Hacktivate 2.0",
    conceptCaption: "Autonomous rover & fleet site",
    metaLeft: "06 / Robotics / Computer Vision",
    year: "2026",
    title: "CampusBot",
    tagline: "Last-mile delivery meets computer vision.",
    description:
      "Autonomous intra-campus logistics rover co-founded with RoboxCraft — securing 3rd Place at Hacktivate 2.0 by uniting mechanical rover hardware with OpenCV navigation and live fleet telemetry.",
    contribution:
      "Co-Founder & Autonomous Vision Lead: engineered OpenCV vision pipelines, rover telemetry streams, and the fleet management web platform.",
    stack: ["OpenCV", "Python", "C++", "Web Telemetry", "Robotics"],
    links: [
      { label: "Live App ↗", href: "https://campusbot-website.vercel.app" },
      { label: "GitHub ↗", href: "https://github.com/ibaibhav0/campusbot-website" },
    ],
  },
  {
    id: "campus-cue",
    kind: ["fullstack"],
    theme: "lilac",
    mockupType: "tags",
    artLabel: "07 / CAMPUS CUE",
    mockupEyebrow: "BLR CAMPUS SOCIAL",
    mockupTitle: "Built for\ncollege life.",
    tagItems: ["Next.js 16", "React 19", "Motion"],
    floatNote: "◎ NMIT & Manipal BLR",
    conceptCaption: "Full-stack web application",
    metaLeft: "07 / Next.js / Social Platform",
    year: "2026",
    title: "Campus Cue",
    tagline: "Connecting Bangalore campus communities.",
    description:
      "Social discovery and matching web app built for college students across Bangalore (NMIT & Manipal Bangalore), featuring Blind Date mode and motion-driven UI.",
    contribution:
      "Designed and shipped the Next.js 16 + TypeScript + Framer Motion frontend, SEO/OG metadata, and production Vercel deployment.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Framer Motion"],
    links: [
      {
        label: "Live App ↗",
        href: "https://campus-bulz021lo-innovexa25.vercel.app",
      },
      { label: "GitHub ↗", href: "https://github.com/ibaibhav0/campus-cue" },
    ],
  },
];

export const EXPERIENCES = [
  {
    org: "RoboxCraft",
    detail:
      "Core Member (Oct 2025 – Present) — Software & Autonomous Vision Lead for CampusBot, Three.js 3D robotic arm simulator, and 3rd Place at Hacktivate 2.0.",
  },
  {
    org: "Oasis NMIT",
    detail:
      "Game Developer (Apr 2026 – Present) — 1st Place Overall at NMIT Hacks 2026, shipping the 3D adaptive-AI game Resonator in 48 hours.",
  },
  {
    org: "Google & Paytm Student Ambassador",
    detail:
      "Campus Lead (May – Sep 2026) — Led Gemini AI sessions, technical fintech workshops, and product UX feedback across NMIT.",
  },
  {
    org: "Q-BITS · Quantum Tech Club",
    detail:
      "Core Volunteer (Aug – Nov 2026) — Drove corporate sponsorships and nationwide Unstop registrations for Quant-A-Maze 3.0.",
  },
  {
    org: "Education",
    detail:
      "B.Tech in Computer Science & Engineering — Nitte Meenakshi Institute of Technology (NMIT), Bengaluru (2025 – 2029).",
  },
];

export const CAPABILITIES = [
  {
    num: "/01",
    icon: "◎",
    title: "Full-Stack Web Systems",
    flow: "Architecture → APIs → Production",
    body: "Building fast Next.js, React 19, TypeScript, Node.js, and FastAPI web platforms backed by PostgreSQL/PostGIS, MongoDB, LRU caching, and clean REST/OpenAPI contracts.",
    cta: "Discuss a full-stack role or project ↗",
  },
  {
    num: "/02",
    icon: "✳",
    title: "Autonomous Robotics & Vision",
    flow: "Sensors → OpenCV → Telemetry",
    body: "Bridging mechanical assemblies with C++, Python, OpenCV navigation pipelines, live telemetry streams, and Three.js browser kinematics simulators.",
    cta: "Explore robotics collaborations ↗",
  },
  {
    num: "/03",
    icon: "✎",
    title: "Applied AI & Data Forensics",
    flow: "Evidence → Verification → Decisions",
    body: "Designing systems with SHA-256 tamper-evident hashing, PostGIS geofence enforcement, ELA/perceptual-hash anomaly checks, and real-time voice AI integrations.",
    cta: "Talk about applied AI work ↗",
  },
  {
    num: "/04",
    icon: "▷",
    title: "3D Interactive & Game Dev",
    flow: "Godot / Unreal → Worlds → Ship",
    body: "Rapid 48-hour prototyping across Godot, Unreal Engine, Blender, and WebGL — turning atmospheric stories and interactive mechanics into playable builds.",
    cta: "Collaborate on 3D / games ↗",
  },
  {
    num: "/05",
    icon: "⌘",
    title: "DSA, Hackathons & Tech Leadership",
    flow: "Practice → Workshops → Community",
    body: "Active DSA problem solver in C++, Java, and Python; Google & Paytm Student Ambassador mentoring peers and organizing national hackathons like Quant-A-Maze 3.0.",
    cta: "Connect for SDE internships ↗",
  },
];

export const HONORS = [
  {
    title: "1st Place Overall — NMIT Hacks 2026",
    sub: "Resonator (48h 3D AI Game) · ₹50,000 First Prize",
  },
  {
    title: "3rd Place — Hacktivate 2.0",
    sub: "CampusBot Autonomous Delivery Rover · RoboxCraft",
  },
  {
    title: "Top 100 Finalist — Ocean Olympiad India 2026",
    sub: "National-level competition finalist",
  },
  {
    title: "Smart India Hackathon 2026 · PS 102",
    sub: "Built SATARK-MPLADS geospatial fraud engine",
  },
  {
    title: "Hacktivate 24h Predictive Systems Hackathon",
    sub: "Rapid predictive architecture sprint",
  },
  {
    title: "PRAVRUTTI 2.0 · MathXplore 2026 · AI Fundamentals",
    sub: "National technical arenas & AI certification",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01 / Understand",
    title: "Ask better questions.",
    body: "Map the bottleneck, system constraints, and what reliable execution looks like before writing code.",
  },
  {
    num: "02 / Architect",
    title: "Design clean schemas.",
    body: "Pick the right database, caching strategy, and API contracts so frontend and hardware stay decoupled.",
  },
  {
    num: "03 / Build",
    title: "Ship end-to-end.",
    body: "Move fast from backend services and CV pipelines to responsive, crisp UI — whether in a 48h hackathon or production.",
  },
  {
    num: "04 / Refine",
    title: "Verify and iterate.",
    body: "Test edge cases, check live telemetry and build logs, and keep tightening latency and UX.",
  },
];
