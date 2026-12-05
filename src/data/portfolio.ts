import {
  ArrowUpRight,
  Atom,
  Box,
  Boxes,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Globe,
  HardDrive,
  Layers,
  Mail,
  Menu,
  Palette,
  PenTool,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wind,
  X,
  Zap,
} from 'lucide-react';


export const MAIN_PROJECTS = [
  {
    title: 'BRIOSOLVE',
    category: 'Service Platform',
    description:
      'Service-based marketplace connecting local customers directly with verified professionals for competitive quotes and fast scheduling.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: 'https://briosolve.fahadshop.online',
    image: '/projects/briosolve-preview.jpg',
  },
  {
    title: 'VELOCE GAMING',
    category: 'E-Commerce',
    description:
      'Full-stack gaming e-commerce platform with product catalog, cart, checkout, and order management.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://velocegaming-ecommerse-application.onrender.com/',
    image: '/projects/veloce-preview.jpg',
  },
  {
    title: 'JEEVAYURNIKETAN',
    category: 'Ayurveda & Wellness',
    description:
      'Ayurveda & psychotherapy wellness platform featuring holistic treatments, consultations, and appointment booking.',
    tags: ['React', 'Tailwind CSS', 'Vercel'],
    link: 'https://jeevayur-web.vercel.app/',
    image: '/projects/jeevayur-preview.jpg',
  },
  {
    title: 'OLX ECOMMERCE',
    category: 'Marketplace',
    description:
      'Full-stack OLX-like e-commerce application built with React, TypeScript, Redux Toolkit, Express, MongoDB, and Cloudinary.',
    tags: ['React', 'TypeScript', 'Redux', 'MongoDB'],
    link: 'https://olx-ecommerce-application-78mc.vercel.app/',
    image: '/projects/olx-preview.jpg',
  },
  {
    title: 'LIVE VIDEO CALL',
    category: 'Side Project',
    description:
      'Real-time multi-participant video conferencing room with WebRTC, Socket.io signaling, and instant room joining.',
    tags: ['WebRTC', 'Socket.io', 'React', 'Node.js'],
    link: 'https://github.com/fahadmb123',
    image: '/side-projects/meetspace/meetspace-room.png',
  },
];

export const SIDE_PROJECTS = [
  {
    title: 'Distributed Edge Runtime',
    category: 'Side Project',
    description: 'Low-latency request routing and state synchronization engine for edge workloads.',
    tags: ['Node.js', 'WebSockets'],
    link: 'https://github.com/fahadmb123',
  },
  {
    title: 'Neural Canvas Studio',
    category: 'Side Project',
    description: 'Collaborative visual workspace with smooth canvas interactions and multiplayer cursors.',
    tags: ['React', 'Canvas'],
    link: 'https://github.com/fahadmb123',
  },
  {
    title: 'DevPulse CLI',
    category: 'Mini Tool',
    description: 'Lightweight terminal utility for tracking local build times and git branch health.',
    tags: ['JavaScript', 'CLI'],
    link: 'https://github.com/fahadmb123',
  },
];

export const SKILL_ICONS = {
  JavaScript: { icon: FileCode2, color: '#F7DF1E' },
  TypeScript: { icon: FileCode2, color: '#3178C6' },
  Java: { icon: Cpu, color: '#EA2D2E' },
  SQL: { icon: Database, color: '#336791' },
  HTML: { icon: Code2, color: '#E34F26' },
  CSS: { icon: Palette, color: '#1572B6' },
  'Responsive design': { icon: Layers, color: '#06B6D4' },
  'Browser APIs': { icon: Globe, color: '#3B82F6' },
  'Web performance': { icon: Zap, color: '#F59E0B' },
  'CSS animations': { icon: Sparkles, color: '#EC4899' },
  'Tailwind CSS': { icon: Wind, color: '#06B6D4' },
  Bootstrap: { icon: Box, color: '#7952B3' },
  React: { icon: Atom, color: '#00D8FF' },
  'Node.js': { icon: Server, color: '#339933' },
  Express: { icon: Server, color: '#18181B' },
  'REST APIs': { icon: Globe, color: '#10B981' },
  'Authentication & authorization': { icon: ShieldCheck, color: '#F59E0B' },
  WebSockets: { icon: Zap, color: '#8B5CF6' },
  PostgreSQL: { icon: Database, color: '#4169E1' },
  MySQL: { icon: Database, color: '#4479A1' },
  SQLite: { icon: Database, color: '#003B57' },
  MongoDB: { icon: Database, color: '#47A248' },
  Redis: { icon: HardDrive, color: '#DC382D' },
  Firebase: { icon: Zap, color: '#FFCA28' },
  Supabase: { icon: Database, color: '#3ECF8E' },
  'Prisma / ORM': { icon: Layers, color: '#2D3748' },
  'Data modeling': { icon: Boxes, color: '#6366F1' },
  'Integration testing': { icon: ShieldCheck, color: '#10B981' },
  'End-to-end testing': { icon: ShieldCheck, color: '#059669' },
  Vitest: { icon: Zap, color: '#6E9F18' },
  Debugging: { icon: Terminal, color: '#EF4444' },
  'Code review': { icon: FileCode2, color: '#3B82F6' },
  Git: { icon: Terminal, color: '#F05032' },
  GitHub: { icon: Globe, color: '#18181B' },
  'VS Code': { icon: Code2, color: '#007ACC' },
  Vite: { icon: Zap, color: '#646CFF' },
  'npm / pnpm / yarn': { icon: Box, color: '#CB3837' },
  Docker: { icon: Box, color: '#2496ED' },
  Linux: { icon: Terminal, color: '#FCC624' },
  Postman: { icon: Globe, color: '#FF6C37' },
  Figma: { icon: PenTool, color: '#F24E1E' },
  Vercel: { icon: Zap, color: '#18181B' },
  Netlify: { icon: Cloud, color: '#00C7B7' },
  AWS: { icon: Cloud, color: '#FF9900' },
  'Google Cloud': { icon: Cloud, color: '#4285F4' },
  'DNS & hosting': { icon: Globe, color: '#0EA5E9' },
  Serverless: { icon: Cloud, color: '#F43F5E' },
  'Data structures & algorithms': { icon: Cpu, color: '#8B5CF6' },
  'Object-oriented programming': { icon: Boxes, color: '#6366F1' },
  'Functional programming': { icon: Code2, color: '#EC4899' },
  'Design patterns': { icon: Layers, color: '#F59E0B' },
  'Software architecture': { icon: Boxes, color: '#0EA5E9' },
  'Application security': { icon: ShieldCheck, color: '#EF4444' },
  'Performance optimization': { icon: Zap, color: '#10B981' },
  'Technical documentation': { icon: FileCode2, color: '#64748B' },
  'Agile / Scrum': { icon: Layers, color: '#3B82F6' },
  'Problem solving': { icon: Sparkles, color: '#F97316' },
  'Teamwork & communication': { icon: Globe, color: '#14B8A6' },
};

export const STACK = [
  {
    name: 'Languages & Web',
    items: ['JavaScript', 'TypeScript', 'Java', 'SQL', 'HTML', 'CSS', 'Responsive design', 'Browser APIs', 'Web performance'],
  },
  {
    name: 'Frontend & UI',
    items: ['React', 'Tailwind CSS', 'Bootstrap', 'CSS animations', 'Figma', 'Vite'],
  },
  {
    name: 'Backend & APIs',
    items: ['Node.js', 'Express', 'REST APIs', 'Authentication & authorization', 'WebSockets', 'Serverless'],
  },
  {
    name: 'Databases & ORMs',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Redis', 'Firebase', 'Supabase', 'Prisma / ORM', 'Data modeling'],
  },
  {
    name: 'Testing & Quality',
    items: ['Integration testing', 'End-to-end testing', 'Vitest', 'Debugging', 'Code review'],
  },
  {
    name: 'DevOps & Cloud',
    items: ['Git', 'GitHub', 'VS Code', 'npm / pnpm / yarn', 'Docker', 'Linux', 'Postman', 'Vercel', 'Netlify', 'AWS', 'Google Cloud', 'DNS & hosting'],
  },
  {
    name: 'Architecture & Core',
    items: ['Data structures & algorithms', 'Object-oriented programming', 'Functional programming', 'Design patterns', 'Software architecture', 'Application security', 'Performance optimization', 'Technical documentation', 'Agile / Scrum', 'Problem solving', 'Teamwork & communication'],
  },
];

export const SYSTEMS = [
  {
    icon: Layers,
    title: 'Modular Architecture',
    description: 'Clean domain boundaries, composable primitives, and predictable state flows.',
  },
  {
    icon: Cpu,
    title: 'Performance First',
    description: 'Sub-100ms interactions, minimal bundle footprints, and GPU-friendly animations.',
  },
  {
    icon: Terminal,
    title: 'Developer Experience',
    description: 'Strict typing, automated CI/CD pipelines, and self-documenting APIs.',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'GitHub', href: '#github' },
  { label: 'Projects', href: '#work' },
  { label: 'Side Builds', href: '#side-projects' },
  { label: 'Tech Stack', href: '#stack' },
  { label: 'Connect', href: '#socials' },
];

export const GLASS_CARD =
  'rounded-2xl border border-[#A63A00]/20 bg-[#FFE2C2]/55 backdrop-blur-2xl shadow-[0_10px_36px_rgba(90,31,0,0.08)] transition duration-300 hover:border-[#FF6A00]/60 hover:bg-[#FFB36B]/30';

