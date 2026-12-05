import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Lenis from 'lenis';
import avatarImg from './assets/avatar.png';
import heroImg from './assets/hero.png';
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

const MAIN_PROJECTS = [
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
    image: '/side-projects/meetspace-room.png',
  },
];

const SIDE_PROJECTS = [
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

const SKILL_ICONS = {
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

const STACK = [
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

const SYSTEMS = [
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

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'GitHub', href: '#github' },
  { label: 'Projects', href: '#work' },
  { label: 'Side Builds', href: '#side-projects' },
  { label: 'Tech Stack', href: '#stack' },
  { label: 'Connect', href: '#socials' },
];

const GLASS_CARD =
  'rounded-2xl border border-[#A63A00]/20 bg-[#FFE2C2]/55 backdrop-blur-2xl shadow-[0_10px_36px_rgba(90,31,0,0.08)] transition duration-300 hover:border-[#FF6A00]/60 hover:bg-[#FFB36B]/30';

// 5-keyframe SVG Bézier shapes (viewBox 0 0 1000 100) for true liquid macOS Genie morphing
// Resting states match the full-height angled/sloped ribbon shape
const GENIE_FRAMES = [
  // 0: Resting Left (full-height ribbon with angled right slope)
  { xTL: 0, xTR: 130, xBL: 0, xBR: 180, yTL: 0, yTR: 0, yBL: 100, yBR: 100, textX: 7.8, textOp: 1 },
  // 1: The Pinch (left stays full-height, right pulls out into thin teardrop tail)
  { xTL: 0, xTR: 580, xBL: 0, xBR: 580, yTL: 0, yTR: 43, yBL: 100, yBR: 57, textX: 14, textOp: 0.65 },
  // 2: Fluid Mid-Travel (curved organic wave/funnel across middle)
  { xTL: 240, xTR: 760, xBL: 240, xBR: 760, yTL: 26, yTR: 26, yBL: 74, yBR: 74, textX: 50, textOp: 0.5 },
  // 3: The Expansion / Bloom (right blooms into full-height ribbon, thin tail pulls in on left)
  { xTL: 420, xTR: 1000, xBL: 420, xBR: 1000, yTL: 43, yTR: 0, yBL: 57, yBR: 100, textX: 86, textOp: 0.65 },
  // 4: Resting Right (full-height ribbon with angled left slope)
  { xTL: 870, xTR: 1000, xBL: 820, xBR: 1000, yTL: 0, yTR: 0, yBL: 100, yBR: 100, textX: 92.2, textOp: 1 },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function cubicBezierEase(t) {
  // Approximate cubic-bezier(0.22, 1, 0.36, 1)
  return 1 - Math.pow(1 - t, 3);
}

function buildGeniePath(f) {
  const { xTL, xTR, xBL, xBR, yTL, yTR, yBL, yBR } = f;
  const midTopX = (xTL + xTR) / 2;
  const midBotX = (xBL + xBR) / 2;
  return [
    `M ${xTL} ${yTL}`,
    `C ${midTopX} ${yTL}, ${midTopX} ${yTR}, ${xTR} ${yTR}`,
    `L ${xBR} ${yBR}`,
    `C ${midBotX} ${yBR}, ${midBotX} ${yBL}, ${xBL} ${yBL}`,
    'Z',
  ].join(' ');
}

function GenieRibbon({ label, delayMs = 0 }) {
  const pathRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let rafId;
    const holdMs = 4200;
    const morphMs = 1150;
    const cycleMs = (holdMs + morphMs) * 2;
    const start = performance.now() - delayMs;

    const tick = (now) => {
      const elapsed = (((now - start) % cycleMs) + cycleMs) % cycleMs;
      let frame;

      if (elapsed < holdMs) {
        frame = GENIE_FRAMES[0];
      } else if (elapsed < holdMs + morphMs) {
        const rawT = (elapsed - holdMs) / morphMs;
        const eased = cubicBezierEase(rawT);
        const scaled = eased * 4;
        const idx = Math.min(3, Math.floor(scaled));
        const localT = scaled - idx;
        const a = GENIE_FRAMES[idx];
        const b = GENIE_FRAMES[idx + 1];
        frame = {
          xTL: lerp(a.xTL, b.xTL, localT),
          xTR: lerp(a.xTR, b.xTR, localT),
          xBL: lerp(a.xBL, b.xBL, localT),
          xBR: lerp(a.xBR, b.xBR, localT),
          yTL: lerp(a.yTL, b.yTL, localT),
          yTR: lerp(a.yTR, b.yTR, localT),
          yBL: lerp(a.yBL, b.yBL, localT),
          yBR: lerp(a.yBR, b.yBR, localT),
          textX: lerp(a.textX, b.textX, localT),
          textOp: lerp(a.textOp, b.textOp, localT),
        };
      } else if (elapsed < holdMs * 2 + morphMs) {
        frame = GENIE_FRAMES[4];
      } else {
        const rawT = (elapsed - (holdMs * 2 + morphMs)) / morphMs;
        const eased = cubicBezierEase(rawT);
        const scaled = (1 - eased) * 4;
        const idx = Math.min(3, Math.floor(scaled));
        const localT = scaled - idx;
        const a = GENIE_FRAMES[idx];
        const b = GENIE_FRAMES[idx + 1];
        frame = {
          xTL: lerp(a.xTL, b.xTL, localT),
          xTR: lerp(a.xTR, b.xTR, localT),
          xBL: lerp(a.xBL, b.xBL, localT),
          xBR: lerp(a.xBR, b.xBR, localT),
          yTL: lerp(a.yTL, b.yTL, localT),
          yTR: lerp(a.yTR, b.yTR, localT),
          yBL: lerp(a.yBL, b.yBL, localT),
          yBR: lerp(a.yBR, b.yBR, localT),
          textX: lerp(a.textX, b.textX, localT),
          textOp: lerp(a.textOp, b.textOp, localT),
        };
      }

      if (pathRef.current) {
        pathRef.current.setAttribute('d', buildGeniePath(frame));
      }
      if (textRef.current) {
        textRef.current.style.left = `${frame.textX}%`;
        textRef.current.style.opacity = `${frame.textOp}`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [delayMs]);

  return (
    <div className="pointer-events-none absolute inset-y-2 inset-x-0 z-20 overflow-hidden">
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="genie-ribbon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6A00" stopOpacity="0.94" />
            <stop offset="50%" stopColor="#FF7A1A" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#A63A00" stopOpacity="0.94" />
          </linearGradient>
        </defs>
        <path ref={pathRef} d={buildGeniePath(GENIE_FRAMES[0])} fill="url(#genie-ribbon-grad)" />
      </svg>
      <span
        ref={textRef}
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-xl tracking-wide text-[#FFE2C2] drop-shadow-sm sm:text-2xl"
        style={{ left: '2.0%', opacity: 1 }}
      >
        {label}
      </span>
    </div>
  );
}

function MagneticButton({
  children,
  href,
  target,
  rel,
  title,
  className = '',
}: {
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  title?: string;
  className?: string;
}) {
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate3d(${dx * 0.38}px, ${dy * 0.38}px, 0) scale(1.12)`;
  };

  const handleMouseLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
  };

  return (
    <a
      ref={btnRef}
      href={href}
      target={target}
      rel={rel}
      title={title}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s, border-color 0.25s, color 0.25s' }}
    >
      {children}
    </a>
  );
}

function ScrollReadText({ text, className = '', hoverWords = {}, pinRef = null, range = [0, 1] }) {
  const containerRef = useRef(null);
  const words = text.split(' ');
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    const update = () => {
      const target = pinRef?.current || containerRef.current;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const vh = window.innerHeight;
      let raw;
      if (pinRef?.current) {
        const scrollable = Math.max(1, rect.height - vh);
        raw = (-rect.top) / scrollable;
      } else {
        raw = (vh * 0.85 - rect.top) / Math.max(1, rect.height + vh * 0.35);
      }
      const clamped = Math.min(1, Math.max(0, raw));
      const [start, end] = range;
      const local = Math.min(1, Math.max(0, (clamped - start) / Math.max(0.01, end - start)));
      setLitCount(Math.round(local * words.length));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [words.length, pinRef, range]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?;:]/g, '');
        const preview = hoverWords[clean];
        const isLit = idx < litCount;
        return (
          <span
            key={idx}
            className={`transition-opacity duration-300 ${isLit ? 'opacity-100' : 'opacity-20'}`}
          >
            {preview ? (
              <HoverPreview image={preview.image} alt={preview.alt}>
                <span className="font-semibold text-[#FF6A00]">{word}</span>
              </HoverPreview>
            ) : (
              word
            )}{' '}
          </span>
        );
      })}
    </p>
  );
}

function RibbonType({ text = 'FULL STACK DEVELOPER • MERN STACK • MAKE SPACE FOR IDEAS • ' }) {
  const repeated = Array.from({ length: 6 }, () => text).join('');
  return (
    <div className="relative -mx-6 my-6 overflow-hidden py-4 sm:-mx-10 lg:-mx-16">
      <svg
        viewBox="0 0 1440 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-36 w-full sm:h-48 lg:h-56"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ribbon-front-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6A00" />
            <stop offset="55%" stopColor="#FF7E24" />
            <stop offset="82%" stopColor="#A63A00" />
            <stop offset="100%" stopColor="#FF6A00" />
          </linearGradient>
          <linearGradient id="ribbon-back-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5A1F00" />
            <stop offset="50%" stopColor="#2A0E00" />
            <stop offset="100%" stopColor="#5A1F00" />
          </linearGradient>
          {/* Centerline path for textPath */}
          <path
            id="ribbon-text-curve"
            d="M -200 105 C 120 45, 360 195, 720 155 C 980 125, 1120 40, 1250 75 C 1340 100, 1410 135, 1640 95"
          />
        </defs>

        {/* Main Waving Satin Ribbon */}
        <path
          d="M -200 72 C 120 12, 360 162, 720 122 C 980 92, 1120 12, 1250 45 C 1340 70, 1410 102, 1640 62 L 1640 128 C 1410 168, 1340 136, 1250 108 C 1120 72, 980 158, 720 188 C 360 228, 120 78, -200 138 Z"
          fill="url(#ribbon-front-grad)"
        />

        {/* Flowing Text Printed Along the 3D Curve */}
        <text
          fill="#FFE2C2"
          fontSize="26"
          fontWeight="700"
          letterSpacing="3"
          style={{ fontFamily: "'Anton', 'Oswald', sans-serif" }}
        >
          <textPath href="#ribbon-text-curve" startOffset="0%">
            {repeated}
            <animate
              attributeName="startOffset"
              from="-40%"
              to="0%"
              dur="14s"
              repeatCount="indefinite"
            />
          </textPath>
        </text>

        {/* 3D Twist Underside Loop (painted on top so text passes behind the fold) */}
        <path
          d="M 1110 88 C 1185 18, 1280 22, 1345 86 L 1345 138 C 1275 82, 1185 88, 1110 136 Z"
          fill="url(#ribbon-back-grad)"
          opacity="0.96"
        />
      </svg>
    </div>
  );
}

function SkillDepthCard({ item, skillMeta }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const SkillIcon = skillMeta.icon;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 24;
    const rotateX = (0.5 - y) * 24;
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.backgroundImage = `
        radial-gradient(circle 140px at ${x * 100}% ${y * 100}%, ${skillMeta.color}40, transparent 70%),
        repeating-linear-gradient(135deg, ${skillMeta.color}28 0px, ${skillMeta.color}28 2px, transparent 2px, transparent 10px)
      `;
      glowRef.current.style.maskImage = `radial-gradient(circle 150px at ${x * 100}% ${y * 100}%, black 20%, transparent 80%)`;
      glowRef.current.style.webkitMaskImage = `radial-gradient(circle 150px at ${x * 100}% ${y * 100}%, black 20%, transparent 80%)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex h-48 w-40 shrink-0 cursor-pointer flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-[#A63A00]/20 bg-[#FFE2C2]/85 p-5 text-center text-sm font-semibold text-[#2A0E00] shadow-sm transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-[#FF6A00] hover:shadow-[0_22px_45px_rgba(42,14,0,0.22)] sm:h-60 sm:w-52 sm:text-base"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      <SkillIcon
        className="relative z-10 h-14 w-14 shrink-0 transition-transform duration-200 sm:h-16 sm:w-16"
        style={{ color: skillMeta.color, transform: 'translateZ(28px)' }}
      />
      <span
        className="relative z-10 leading-tight transition-transform duration-200"
        style={{ transform: 'translateZ(16px)' }}
      >
        {item}
      </span>
    </div>
  );
}

function HoverPreview({ children, image, alt = 'Preview', className = 'inline-block' }) {
  const [hovered, setHovered] = useState(false);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const cardRef = useRef(null);

  useEffect(() => {
    let rafId;
    const tick = () => {
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * 0.14;
      currentRef.current.y += dy * 0.14;

      if (cardRef.current) {
        const tilt = Math.max(-10, Math.min(10, dx * 0.15));
        cardRef.current.style.left = `${currentRef.current.x}px`;
        cardRef.current.style.top = `${currentRef.current.y - 24}px`;
        cardRef.current.style.transform = `translate(-50%, -100%) rotate(${tilt}deg) scale(${hovered ? 1 : 0.78
          })`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hovered]);

  const handleMouseEnter = (e) => {
    targetRef.current = { x: e.clientX, y: e.clientY };
    currentRef.current = { x: e.clientX, y: e.clientY };
    setHovered(true);
  };

  const handleMouseMove = (e) => {
    targetRef.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <span
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={`relative cursor-pointer ${className}`}
    >
      <span>{children}</span>
      {createPortal(
        <span
          ref={cardRef}
          aria-hidden="true"
          className={`pointer-events-none fixed z-[9999] w-52 overflow-hidden rounded-2xl border border-[#FFE2C2]/40 bg-[#FFE2C2]/90 p-1.5 shadow-[0_20px_50px_rgba(42,14,0,0.3)] backdrop-blur-xl transition-opacity duration-300 sm:w-64 ${hovered ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <img
            src={image}
            alt={alt}
            className="h-auto w-full rounded-xl object-contain"
          />
        </span>,
        document.body
      )}
    </span>
  );
}

function FahadSignature({ className = '', animated = false, svgRef = null, style = undefined }) {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 420 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-label="Fahad signature"
    >
      <path
        pathLength="1"
        d="M35 105 C55 105, 85 45, 92 24 C97 10, 82 10, 74 34 C62 72, 48 138, 42 162 C38 175, 50 172, 62 146 C74 120, 86 96, 102 96 C115 96, 118 112, 114 122 C110 130, 124 128, 134 114 C144 100, 152 94, 162 96 C172 98, 166 122, 154 124 C144 126, 146 102, 162 98 C174 96, 174 122, 184 122 C194 122, 212 84, 224 46 C230 26, 218 22, 210 42 C200 68, 192 104, 190 122 C194 108, 208 94, 222 96 C232 98, 230 120, 240 122 C250 124, 264 106, 274 98 C286 92, 294 106, 286 118 C278 128, 266 120, 272 104 C278 92, 296 96, 296 114 C296 126, 308 124, 322 106 C336 88, 354 44, 364 26 C370 16, 356 16, 348 38 C338 66, 330 104, 332 120 C334 132, 348 126, 364 106"
        stroke="#C8102E"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'animate-signature-draw' : ''}
      />
    </svg>
  );
}

function NavbarSectionIndicator({ hidden }) {
  const [active, setActive] = useState('HOME');
  const [prev, setPrev] = useState(null);
  const prevRef = useRef('HOME');

  useEffect(() => {
    const sections = [
      { id: 'hero', label: 'HOME' },
      { id: 'about', label: 'ABOUT' },
      { id: 'github', label: 'GITHUB' },
      { id: 'work', label: 'PROJECTS' },
      { id: 'side-projects', label: 'SIDE BUILDS' },
      { id: 'stack', label: 'TECH STACK' },
      { id: 'socials', label: 'CONNECT' },
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.id === entry.target.id);
            if (match && match.label !== prevRef.current) {
              setPrev(prevRef.current);
              prevRef.current = match.label;
              setActive(match.label);
            }
          }
        }
      },
      { threshold: 0.25 }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`pointer-events-none absolute left-1/2 top-1/2 hidden h-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden sm:flex sm:h-10 ${
        hidden ? 'opacity-0' : 'animate-nav-fall'
      }`}
      style={!hidden ? { animationDelay: '2800ms' } : undefined}
    >
      <div className="relative flex h-full items-center justify-center">
        {prev && prev !== active && (
          <span
            key={`out-${prev}-${active}`}
            className="animate-nav-roll-out absolute whitespace-nowrap font-display text-2xl font-black uppercase tracking-[0.18em] text-[#FF6A00] will-change-transform sm:text-3xl"
          >
            {prev}
          </span>
        )}
        <span
          key={`in-${active}`}
          className="animate-nav-roll-in whitespace-nowrap font-display text-2xl font-black uppercase tracking-[0.18em] text-[#FF6A00] will-change-transform sm:text-3xl"
        >
          {active}
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [gliding, setGliding] = useState(false);
  const [glideTransform, setGlideTransform] = useState('translate(0px, 0px) scale(1)');
  const [githubProfile, setGithubProfile] = useState({
    login: 'fahadmb123',
    name: 'Fahad',
    public_repos: 12,
    followers: 0,
    following: 0,
    avatar_url: 'https://github.com/fahadmb123.png',
    html_url: 'https://github.com/fahadmb123',
  });

  const [githubContribs, setGithubContribs] = useState({ total: 0, streak: 0, longest: 0, weeks: [] });
  const [githubRepos, setGithubRepos] = useState([]);
  const [githubStats, setGithubStats] = useState({ stars: 0, forks: 0, languages: [] });
  const [githubEvents, setGithubEvents] = useState([]);

  useEffect(() => {
    fetch('https://api.github.com/users/fahadmb123')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.login) setGithubProfile(data);
      })
      .catch(() => { });

    fetch('https://pinned.berrysauce.dev/get/fahadmb123')
      .then((res) => (res.ok ? res.json() : null))
      .then((pinned) => {
        if (Array.isArray(pinned) && pinned.length > 0) {
          setGithubRepos(
            pinned.map((r) => ({
              id: r.name,
              name: r.name,
              html_url: `https://github.com/${r.author}/${r.name}`,
              description: r.description,
              language: r.language,
              stargazers_count: r.stars ?? 0,
            }))
          );
          return null;
        }
        return fetch('https://api.github.com/users/fahadmb123/repos?sort=updated&per_page=6')
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (Array.isArray(data)) setGithubRepos(data);
          });
      })
      .catch(() => {
        fetch('https://api.github.com/users/fahadmb123/repos?sort=updated&per_page=6')
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (Array.isArray(data)) setGithubRepos(data);
          })
          .catch(() => { });
      });

    fetch('https://api.github.com/users/fahadmb123/repos?per_page=100')
      .then((res) => (res.ok ? res.json() : null))
      .then((allRepos) => {
        if (!Array.isArray(allRepos)) return;
        let stars = 0;
        let forks = 0;
        const langMap = {};
        const homepageMap = {};
        allRepos.forEach((r) => {
          stars += r.stargazers_count || 0;
          forks += r.forks_count || 0;
          if (r.language) langMap[r.language] = (langMap[r.language] || 0) + 1;
          if (r.homepage) homepageMap[r.name] = r.homepage;
        });
        const totalLangs: number = Object.values(langMap).reduce<number>((a, b) => a + Number(b), 0) || 1;
        const languages = Object.entries(langMap)
          .sort((a, b) => Number(b[1]) - Number(a[1]))
          .slice(0, 5)
          .map(([name, count]) => ({ name, pct: Math.round((Number(count) / totalLangs) * 100) }));
        setGithubStats({ stars, forks, languages });
        setGithubRepos((prev) =>
          prev.map((repo) => ({
            ...repo,
            homepage: repo.homepage || homepageMap[repo.name] || '',
          }))
        );
      })
      .catch(() => { });

    fetch('https://api.github.com/users/fahadmb123/events/public?per_page=4')
      .then((res) => (res.ok ? res.json() : null))
      .then((events) => {
        if (Array.isArray(events)) setGithubEvents(events.slice(0, 4));
      })
      .catch(() => { });

    fetch('https://github-contributions-api.jogruber.de/v4/fahadmb123?y=last')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.contributions)) {
          const total = data.total?.lastYear ?? data.contributions.reduce((s, d) => s + d.count, 0);
          let longest = 0;
          let cur = 0;
          data.contributions.forEach((d) => {
            if (d.count > 0) {
              cur += 1;
              if (cur > longest) longest = cur;
            } else {
              cur = 0;
            }
          });
          let streak = 0;
          for (let i = data.contributions.length - 1; i >= 0; i--) {
            if (data.contributions[i].count > 0) streak += 1;
            else if (i < data.contributions.length - 1) break;
          }
          const weeks = [];
          for (let i = 0; i < data.contributions.length; i += 7) {
            weeks.push(data.contributions.slice(i, i + 7));
          }
          setGithubContribs({ total, streak, longest, weeks: weeks.slice(-52) });
        }
      })
      .catch(() => { });
  }, []);
  const navLogoRef = useRef(null);
  const lenisRef = useRef<Lenis | null>(null);
  const loaderLogoRef = useRef(null);
  const heroFahadRef = useRef(null);
  const aboutFahadRef = useRef(null);
  const heroAvatarRef = useRef(null);
  const aboutAvatarRef = useRef(null);
  const aboutPinRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.04,
      wheelMultiplier: 0.65,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let cachedDx = 0;
    let cachedDy = 0;
    let cachedAvatarDx = 0;
    let cachedAvatarDy = 0;
    let cachedAvatarScale = 1;
    let cachedEndScroll = 400;

    const measureFahadPositions = () => {
      const pinEl = aboutPinRef.current;
      const stickyEl = pinEl?.firstElementChild;
      const pinDocTop = pinEl ? pinEl.getBoundingClientRect().top + window.scrollY : 0;
      const stickyRect = stickyEl ? stickyEl.getBoundingClientRect() : null;

      const heroEl = heroFahadRef.current;
      const aboutEl = aboutFahadRef.current;
      if (heroEl && aboutEl && pinEl && stickyRect) {
        const prevTransform = heroEl.style.transform;
        heroEl.style.transform = 'translate3d(0px, 0px, 0px)';
        const heroRect = heroEl.getBoundingClientRect();
        const aboutRect = aboutEl.getBoundingClientRect();
        heroEl.style.transform = prevTransform;

        const heroDocLeft = heroRect.left + window.scrollX;
        const heroDocTop = heroRect.top + window.scrollY;
        const aboutDocLeft = aboutRect.left + window.scrollX;
        const aboutDocTop = pinDocTop + (aboutRect.top - stickyRect.top);

        cachedDx = aboutDocLeft - heroDocLeft;
        cachedDy = aboutDocTop - heroDocTop;
        cachedEndScroll = Math.max(200, pinDocTop - 144);
      }

      const heroAv = heroAvatarRef.current;
      const aboutAv = aboutAvatarRef.current;
      if (heroAv && aboutAv && pinEl && stickyRect) {
        const prevAvTransform = heroAv.style.transform;
        heroAv.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
        const hRect = heroAv.getBoundingClientRect();
        const aRect = aboutAv.getBoundingClientRect();
        heroAv.style.transform = prevAvTransform;

        const hCenterX = hRect.left + window.scrollX + hRect.width / 2;
        const hCenterY = hRect.top + window.scrollY + hRect.height / 2;
        const aCenterX = aRect.left + window.scrollX + aRect.width / 2;
        const aCenterY = pinDocTop + (aRect.top - stickyRect.top) + aRect.height / 2;

        cachedAvatarDx = aCenterX - hCenterX;
        cachedAvatarDy = aCenterY - hCenterY;
        cachedAvatarScale = hRect.height > 0 ? aRect.height / hRect.height : 1;
      }
    };

    let parallaxPairs: Array<{ card: Element; img: HTMLElement }> | null = null;
    const updateFahadScroll = (e?: { scroll?: number }) => {
      const scrollY = e && typeof e.scroll === 'number' ? e.scroll : window.scrollY;
      const clamped = Math.min(1, Math.max(0, scrollY / cachedEndScroll));
      const eased = clamped;
      const handoff = clamped >= 0.999 ? 1 : 0;

      const heroEl = heroFahadRef.current;
      const aboutEl = aboutFahadRef.current;
      if (heroEl) {
        heroEl.style.transformOrigin = 'center center';
        heroEl.style.transform = `translate3d(${cachedDx * eased}px, ${cachedDy * eased}px, 0)`;
        heroEl.style.opacity = `${1 - handoff}`;
      }
      if (aboutEl) {
        aboutEl.style.opacity = `${handoff}`;
      }

      const heroAv = heroAvatarRef.current;
      const aboutAv = aboutAvatarRef.current;
      if (heroAv) {
        const s = 1 + (cachedAvatarScale - 1) * eased;
        heroAv.style.transformOrigin = 'center center';
        heroAv.style.transform = `translate3d(${cachedAvatarDx * eased}px, ${cachedAvatarDy * eased}px, 0) scale(${s})`;
        heroAv.style.opacity = `${1 - handoff}`;
      }
      if (aboutAv) {
        aboutAv.style.opacity = `${handoff}`;
      }

      const vh = window.innerHeight;
      if (!parallaxPairs) {
        parallaxPairs = Array.from(
          document.querySelectorAll('[data-parallax-card]')
        )
          .map((card) => ({ card, img: card.querySelector<HTMLElement>('[data-parallax-img]') }))
          .filter((p): p is { card: Element; img: HTMLElement } => Boolean(p.img));
      }
      parallaxPairs.forEach(({ card, img }) => {
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const center = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-24, Math.min(24, center * -36));
        img.style.transform = `translate3d(0, ${shift}px, 0) scale(1.06)`;
      });
    };

    const handleResize = () => {
      measureFahadPositions();
      updateFahadScroll();
    };

    measureFahadPositions();
    updateFahadScroll();

    const remeasureTimer = window.setTimeout(handleResize, 300);
    window.addEventListener('load', handleResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(handleResize).catch(() => {});
    }

    const ro = new ResizeObserver(() => handleResize());
    if (heroAvatarRef.current) ro.observe(heroAvatarRef.current);
    if (aboutAvatarRef.current) ro.observe(aboutAvatarRef.current);

    lenis.on('scroll', updateFahadScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      ro.disconnect();
      window.clearTimeout(remeasureTimer);
      window.removeEventListener('load', handleResize);
      window.removeEventListener('resize', handleResize);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const glideTimer = setTimeout(() => {
      if (navLogoRef.current && loaderLogoRef.current) {
        const navRect = navLogoRef.current.getBoundingClientRect();
        const loaderRect = loaderLogoRef.current.getBoundingClientRect();
        const dx = navRect.left + navRect.width / 2 - (loaderRect.left + loaderRect.width / 2);
        const dy = navRect.top + navRect.height / 2 - (loaderRect.top + loaderRect.height / 2);
        const scale = navRect.height / loaderRect.height;
        setGlideTransform(`translate(${dx}px, ${dy}px) scale(${scale})`);
      }
      setGliding(true);
    }, 2800);

    const fadeTimer = setTimeout(() => setFadeOut(true), 3700);
    const doneTimer = setTimeout(() => setLoading(false), 4100);
    return () => {
      clearTimeout(glideTimer);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#FFE2C2] text-[#2A0E00] relative overflow-x-clip">
      {/* Signature Loading Screen */}
      {loading && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#FFE2C2] transition-opacity duration-500 ${fadeOut ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
        >
          <FahadSignature
            svgRef={loaderLogoRef}
            animated={true}
            className="h-44 w-auto transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-60"
            style={{
              transform: gliding ? glideTransform : 'translate(0px, 0px) scale(1)',
            }}
          />
        </div>
      )}
      {/* Subtle warm ambient glows over the light cream canvas */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-[520px] w-[780px] rounded-full bg-[#FFB36B]/45 blur-[130px]" />
        <div className="absolute top-1/2 right-1/5 h-[440px] w-[620px] rounded-full bg-[#FF6A00]/18 blur-[130px]" />
        <div className="absolute -bottom-32 left-1/3 h-[460px] w-[720px] rounded-full bg-[#FFB36B]/40 blur-[130px]" />
      </div>

      {/* Full-width Transparent Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full">
        <nav className="relative flex w-full items-center justify-between px-6 py-2 sm:px-10 lg:px-16">
          <a
            ref={navLogoRef}
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              if (lenisRef.current) lenisRef.current.scrollTo(0);
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`inline-flex items-center transition-opacity duration-300 ${loading && !fadeOut ? 'opacity-0' : 'opacity-100'
              }`}
          >
            <FahadSignature className="h-16 w-auto sm:h-20" />
          </a>

          <NavbarSectionIndicator hidden={loading && !fadeOut} />

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`relative z-50 inline-flex items-center gap-2 rounded-xl border border-[#A63A00]/25 bg-[#FF6A00] px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-[#FFE2C2] shadow-md transition-all duration-300 hover:bg-[#2A0E00] sm:px-5 sm:py-3 ${fadeOut || !loading ? 'animate-nav-fall' : 'opacity-0'
              }`}
            style={fadeOut || !loading ? { animationDelay: '2800ms' } : undefined}
            aria-label="Toggle menu"
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </nav>

        {/* Sliding Stairs Full-Screen Menu Overlay */}
        <div
          className={`fixed inset-0 z-40 ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
        >
          {/* 5 Staggered Vertical Stair Columns */}
          <div className="pointer-events-none absolute inset-0 grid grid-cols-5">
            {[0, 1, 2, 3, 4].map((col) => (
              <div
                key={col}
                className="h-full w-full bg-[#2A0E00] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transitionDelay: menuOpen ? `${col * 55}ms` : `${(4 - col) * 45}ms`,
                  transform: menuOpen ? 'scaleY(1)' : 'scaleY(0)',
                  transformOrigin: menuOpen ? 'top' : 'bottom',
                }}
              />
            ))}
          </div>

          {/* Menu Content */}
          <div
            className={`relative z-10 flex h-full flex-col justify-between px-6 py-24 transition-opacity duration-300 sm:px-12 ${menuOpen ? 'opacity-100 delay-200' : 'opacity-0 delay-0'
              }`}
          >
            <div />

            <ul className="w-full border-t border-[#FFE2C2]/20">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.label;
                return (
                  <li
                    key={item.label}
                    className="group relative overflow-hidden border-b border-[#FFE2C2]/20"
                  >
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (item.href === '#hero') {
                          e.preventDefault();
                          if (lenisRef.current) lenisRef.current.scrollTo(0);
                          else window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                        setActiveNav(item.label);
                        setMenuOpen(false);
                      }}
                      className={`block py-3 text-center font-display text-4xl tracking-wider transition-colors sm:py-4 sm:text-6xl ${isActive ? 'text-[#FF6A00]' : 'text-[#FFE2C2]'
                        }`}
                    >
                      {item.label}
                    </a>

                    {/* Hover Marquee Strip */}
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (item.href === '#hero') {
                          e.preventDefault();
                          if (lenisRef.current) lenisRef.current.scrollTo(0);
                          else window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                        setActiveNav(item.label);
                        setMenuOpen(false);
                      }}
                      className="absolute inset-0 flex items-center overflow-hidden bg-[#FF6A00] text-[#2A0E00] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:scaleY(0)] group-hover:[transform:scaleY(1)]"
                    >
                      <div className="animate-marquee-left flex whitespace-nowrap font-display text-3xl tracking-wider sm:text-5xl">
                        {Array.from({ length: 8 }, (_, i) => (
                          <span key={i} className="mx-6">
                            {item.label} • FAHAD •
                          </span>
                        ))}
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Bottom Social Icons */}
            <div className="flex items-center justify-center gap-6 pt-6">
              <MagneticButton
                href="https://github.com/fahadmb123"
                target="_blank"
                rel="noreferrer"
                title="GitHub"
                className="p-2 text-[#FFE2C2] hover:text-[#FF6A00]"
              >
                <svg className="h-8 w-8 fill-current sm:h-9 sm:w-9" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </MagneticButton>
              <MagneticButton
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                title="LinkedIn"
                className="p-2 text-[#FFE2C2] hover:text-[#FF6A00]"
              >
                <svg className="h-8 w-8 fill-current sm:h-9 sm:w-9" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </MagneticButton>
              <MagneticButton
                href="mailto:hello@fahad.dev"
                title="Email"
                className="p-2 text-[#FFE2C2] hover:text-[#FF6A00]"
              >
                <Mail className="h-8 w-8 sm:h-9 sm:w-9" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </header>

      <main className="w-full px-6 pt-24 sm:px-10 sm:pt-28 lg:px-16">
        {/* Hero */}
        <section id="hero" className="flex flex-col items-center justify-center py-6 sm:py-10">
          <div className="flex w-full flex-col items-center p-2 text-center sm:p-4 lg:p-6">
            <div className="relative mt-6 mb-2 flex w-full flex-col items-center justify-center pt-10 pb-6 sm:mt-10">
              {/* Giant Headline rising from the bottom line */}
              <div
                className="relative -mx-6 flex w-[calc(100%+3rem)] items-center justify-center pb-24 sm:-mx-10 sm:w-[calc(100%+5rem)] sm:pb-28 lg:-mx-16 lg:w-[calc(100%+8rem)]"
                style={{ clipPath: 'inset(-100% -100% 0 -100%)' }}
              >
                <h1
                  className={`pointer-events-none flex w-full origin-center scale-x-[1.06] scale-y-[1.45] select-none items-center justify-center font-display text-[20.5vw] font-bold leading-[0.85] tracking-normal text-[#2A0E00] ${fadeOut || !loading ? 'animate-letter-rise' : 'opacity-0'
                    }`}
                  style={fadeOut || !loading ? { animationDelay: '1800ms' } : undefined}
                >
                  DEVELOPER
                </h1>
              </div>
              <div
                ref={heroAvatarRef}
                className="pointer-events-none absolute -bottom-12 z-20 will-change-transform sm:-bottom-16"
              >
                <img
                  src={avatarImg}
                  alt="Fahad — Full Stack Developer"
                  className={`h-auto max-h-[75vh] w-auto object-contain drop-shadow-[0_24px_45px_rgba(42,14,0,0.28)] ${fadeOut || !loading ? 'animate-person-rise' : ''
                    }`}
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                  }}
                />
              </div>
              <div className="mt-20 flex w-full justify-end pr-2 sm:mt-28 sm:pr-8 lg:mt-32">
                <div ref={heroFahadRef} className="relative z-30 -mt-5 will-change-transform sm:-mt-7">
                  <span
                    className={`font-script text-2xl text-[#C8102E] sm:text-3xl ${fadeOut || !loading ? 'animate-letter-rise' : 'opacity-0'
                      }`}
                    style={fadeOut || !loading ? { animationDelay: '0ms' } : undefined}
                  >
                    <HoverPreview image={avatarImg} alt="Fahad">
                      Hi, I&apos;m Fahad
                    </HoverPreview>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About (Sticky Pinned Reading) */}
        <section id="about" ref={aboutPinRef} className="relative min-h-[200vh] pt-6 pb-16">
          <div className="sticky top-32 sm:top-36">
            <div className="mb-8">
              <div ref={aboutFahadRef} className="inline-block font-script text-2xl text-[#C8102E] opacity-0 sm:text-3xl">
                Hi, I&apos;m Fahad
              </div>
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
                About Me
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-5xl">
                My Developer Journey
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {/* Main Story */}
              <div className="flex flex-col justify-between py-2 lg:col-span-7">
                <div>
                  <p className="font-display text-lg tracking-wide text-[#FF6A00] sm:text-xl">
                    Full Stack Developer • MERN Stack
                  </p>
                  <ScrollReadText
                    text="I'm a self-learner with a strong passion for technology and continuous growth. I'm currently a student at Brototype, where I'm building and strengthening my skills in programming and web development. I completed my Plus Two in Biology, but my curiosity and love for technology inspired me to shift toward coding."
                    className="mt-6 text-2xl font-medium leading-[1.5] text-[#2A0E00] sm:text-3xl"
                    pinRef={aboutPinRef}
                    range={[0, 0.55]}
                    hoverWords={{
                      "I'm": { image: avatarImg, alt: 'Fahad' },
                      Brototype: { image: '/about/brototype.jpg', alt: 'Brototype' },
                      coding: { image: '/about/coding-at-night-stockcake.jpg', alt: 'Fahad coding' },
                    }}
                  />
                  <ScrollReadText
                    text="I'm currently focusing on becoming a Full Stack Developer, especially mastering the MERN stack. I love learning new technologies, exploring creative ideas, and researching how things work. I'm also passionate about solving problems and turning ideas into real projects that make an impact."
                    className="mt-6 text-xl font-medium leading-[1.55] text-[#5A1F00] sm:text-2xl"
                    pinRef={aboutPinRef}
                    range={[0.5, 1]}
                    hoverWords={{
                      MERN: { image: '/about/MERN.png', alt: 'MERN Stack' },
                      projects: { image: avatarImg, alt: 'Real projects' },
                    }}
                  />
                </div>

                <div className="mt-8 flex flex-wrap gap-2.5">
                  {['Frontend Systems', 'Backend & APIs', 'Cloud & DevOps', 'UI Motion'].map(
                    (focus) => (
                      <span
                        key={focus}
                        className="rounded-xl border border-[#A63A00]/20 bg-[#FFE2C2]/80 px-3.5 py-1.5 text-xs font-semibold text-[#2A0E00]"
                      >
                        {focus}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Right Bento Column with Avatar */}
              <div className="grid gap-6 lg:col-span-5">
                <div className="relative flex items-end justify-center px-6 pt-2">
                  <div className="pointer-events-none absolute inset-0 m-auto h-56 w-56 rounded-full bg-[#FF6A00]/20 blur-3xl" />
                  <img
                    ref={aboutAvatarRef}
                    src={avatarImg}
                    alt="Fahad — Full Stack Developer"
                    className="relative z-10 h-80 w-auto object-contain opacity-0 drop-shadow-[0_18px_32px_rgba(42,14,0,0.22)] sm:h-96 lg:h-[430px]"
                    style={{
                      maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                    }}
                  />
                </div>

                <div className={`grid grid-cols-3 gap-4 p-7 text-center ${GLASS_CARD}`}>
                  <div>
                    <p className="font-display text-3xl text-[#FF6A00] sm:text-4xl">57+</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#5A1F00]">
                      Skills
                    </p>
                  </div>
                  <div className="border-x border-[#A63A00]/15">
                    <p className="font-display text-3xl text-[#2A0E00] sm:text-4xl">7</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#5A1F00]">
                      Domains
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl text-[#C8102E] sm:text-4xl">100%</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#5A1F00]">
                      Craft
                    </p>
                  </div>
                </div>

                <div className={`flex flex-col justify-between p-7 ${GLASS_CARD}`}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
                    Philosophy
                  </p>
                  <p className="mt-3 font-display text-2xl leading-tight text-[#2A0E00] sm:text-3xl">
                    Simple on the surface. Engineered underneath.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GitHub Profile */}
        <section id="github" className="py-16">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
              Open Source
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-5xl">
              GitHub Activity
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            <div className={`flex flex-col items-center justify-between gap-8 p-6 sm:flex-row sm:p-8 ${GLASS_CARD}`}>
              <div className="flex items-center gap-5">
                <img
                  src={githubProfile.avatar_url}
                  alt={githubProfile.login}
                  className="h-16 w-16 rounded-2xl border border-[#A63A00]/20 object-cover shadow-sm sm:h-20 sm:w-20"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
                    GitHub
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-[#2A0E00] sm:text-3xl">
                    @{githubProfile.login}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-8 text-center sm:gap-12">
                <div>
                  <p className="font-display text-3xl text-[#FF6A00]">{githubProfile.public_repos}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#5A1F00]">
                    Repos
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl text-[#2A0E00]">{githubProfile.followers}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#5A1F00]">
                    Followers
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl text-[#2A0E00]">{githubContribs.total}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#5A1F00]">
                    Contributions
                  </p>
                </div>
              </div>

              <a
                href={githubProfile.html_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2A0E00] px-6 py-3 text-sm font-semibold text-[#FFE2C2] transition hover:bg-[#FF6A00]"
              >
                <Globe className="h-4 w-4" />
                View Profile
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {githubContribs.weeks.length > 0 && (
              <div className={`overflow-x-auto p-6 sm:p-8 ${GLASS_CARD}`}>
                <div className="flex min-w-max justify-between gap-1.5">
                  {githubContribs.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1.5">
                      {week.map((day) => {
                        const colors = [
                          'bg-[#5A1F00]/10',
                          'bg-[#86EFAC]',
                          'bg-[#22C55E]',
                          'bg-[#15803D]',
                          'bg-[#14532D]',
                        ];
                        return (
                          <div
                            key={day.date}
                            title={`${day.date}: ${day.count} contributions`}
                            className={`h-4 w-4 rounded-[4px] transition-transform duration-150 hover:scale-125 sm:h-[18px] sm:w-[18px] ${colors[day.level] || colors[0]}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-end gap-2 text-xs font-semibold text-[#5A1F00]">
                  <span>Less</span>
                  <span className="h-3.5 w-3.5 rounded-[3px] bg-[#5A1F00]/10" />
                  <span className="h-3.5 w-3.5 rounded-[3px] bg-[#86EFAC]" />
                  <span className="h-3.5 w-3.5 rounded-[3px] bg-[#22C55E]" />
                  <span className="h-3.5 w-3.5 rounded-[3px] bg-[#15803D]" />
                  <span className="h-3.5 w-3.5 rounded-[3px] bg-[#14532D]" />
                  <span>More</span>
                </div>
              </div>
            )}

            {githubRepos.length > 0 && (
              <div className="grid gap-4 border-t border-[#A63A00]/15 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                {githubRepos.map((repo) => {
                  const n = repo.name.toLowerCase();
                  const localPreview = n.includes('briosolve')
                    ? '/projects/briosolve-preview.jpg'
                    : n.includes('veloce')
                      ? '/projects/veloce-preview.jpg'
                      : n.includes('jeevayur')
                        ? '/projects/jeevayur-preview.jpg'
                        : n.includes('olx')
                          ? '/projects/olx-preview.jpg'
                          : n.includes('video') || n.includes('meet')
                            ? '/side-projects/meetspace-room.png'
                            : n.includes('chat')
                              ? '/side-projects/livechat-room.png'
                              : n.includes('blog')
                                ? '/side-projects/blog-feed.jpg'
                                : n.includes('to-do') || n.includes('todo')
                                  ? '/side-projects/todo-app.png'
                                  : n.includes('tic')
                                    ? '/side-projects/tictactoe-win.png'
                                    : null;
                  const descUrl = repo.description?.match(/https?:\/\/[^\s)]+/i)?.[0];
                  const targetUrl = repo.homepage || descUrl;
                  const previewUrl =
                    localPreview ||
                    (targetUrl
                      ? `https://api.microlink.io/?url=${encodeURIComponent(targetUrl)}&screenshot=true&meta=false&embed=screenshot.url`
                      : `https://opengraph.githubassets.com/1/fahadmb123/${repo.name}`);
                  const card = (
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex h-full flex-col justify-between rounded-xl border border-[#A63A00]/15 bg-[#FFE2C2]/60 p-4 transition hover:border-[#FF6A00] hover:bg-[#FFB36B]/25"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-display text-lg text-[#2A0E00]">
                            {repo.name}
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A63A00] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6A00]" />
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5A1F00]">
                          {repo.description || 'No description provided.'}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-[#A63A00]">
                        <span>{repo.language || 'Code'}</span>
                        <span>★ {repo.stargazers_count}</span>
                      </div>
                    </a>
                  );
                  return previewUrl ? (
                    <HoverPreview key={repo.id} image={previewUrl} alt={`${repo.name} preview`}>
                      {card}
                    </HoverPreview>
                  ) : (
                    <div key={repo.id}>{card}</div>
                  );
                })}
              </div>
            )}

            {/* Dynamic GitHub Bento Widgets: Streak & Stars/Forks, Top Languages, Recent Activity */}
            <div className="grid gap-4 border-t border-[#A63A00]/15 pt-6 lg:grid-cols-3">
              {/* Streak & Stars/Forks */}
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#A63A00]/15 bg-[#FFE2C2]/60 p-5 text-center">
                <div>
                  <p className="font-display text-3xl text-[#FF6A00]">{githubContribs.streak}d</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#5A1F00]">
                    Current Streak
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl text-[#2A0E00]">{githubContribs.longest}d</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#5A1F00]">
                    Longest Streak
                  </p>
                </div>
                <div className="border-t border-[#A63A00]/10 pt-3">
                  <p className="font-display text-2xl text-[#2A0E00]">★ {githubStats.stars}</p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#5A1F00]">
                    Total Stars
                  </p>
                </div>
                <div className="border-t border-[#A63A00]/10 pt-3">
                  <p className="font-display text-2xl text-[#2A0E00]">{githubStats.forks}</p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#5A1F00]">
                    Total Forks
                  </p>
                </div>
              </div>

              {/* Top Languages */}
              <div className="flex flex-col justify-between rounded-xl border border-[#A63A00]/15 bg-[#FFE2C2]/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
                  Top Languages
                </p>
                <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-[#5A1F00]/10">
                  {githubStats.languages.map((lang, i) => {
                    const barColors = ['bg-[#FF6A00]', 'bg-[#2A0E00]', 'bg-[#22C55E]', 'bg-[#3B82F6]', 'bg-[#A63A00]'];
                    return (
                      <div
                        key={lang.name}
                        style={{ width: `${lang.pct}%` }}
                        className={barColors[i % barColors.length]}
                        title={`${lang.name}: ${lang.pct}%`}
                      />
                    );
                  })}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold text-[#2A0E00]">
                  {githubStats.languages.map((lang, i) => {
                    const dotColors = ['bg-[#FF6A00]', 'bg-[#2A0E00]', 'bg-[#22C55E]', 'bg-[#3B82F6]', 'bg-[#A63A00]'];
                    return (
                      <span key={lang.name} className="inline-flex items-center gap-1.5">
                        <span className={`h-2 w-2 rounded-full ${dotColors[i % dotColors.length]}`} />
                        {lang.name} <span className="text-[#5A1F00]">{lang.pct}%</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="flex flex-col justify-between rounded-xl border border-[#A63A00]/15 bg-[#FFE2C2]/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
                  Recent Activity
                </p>
                <ul className="mt-3 space-y-2 text-xs text-[#2A0E00]">
                  {githubEvents.length > 0 ? (
                    githubEvents.map((ev) => (
                      <li key={ev.id} className="flex items-center justify-between gap-2 truncate">
                        <span className="truncate font-semibold">
                          {ev.type.replace('Event', '')} • {ev.repo?.name?.split('/')[1] || ev.repo?.name}
                        </span>
                        <span className="shrink-0 text-[10px] text-[#5A1F00]">
                          {new Date(ev.created_at).toLocaleDateString()}
                        </span>
                      </li>
                    ))
                  ) : (
                    <li className="text-[#5A1F00]">No recent public events.</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-16">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-4xl">
                Featured Projects
              </h2>
            </div>
            <span
              className="text-3xl font-bold italic tracking-tight text-[#B91C1C] sm:text-5xl"
              style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive" }}
            >
              projects
            </span>
          </div>

          {/* Main Big Projects (Full-Bleed Sliding Row + Hover Marquee Style) */}
          <div className="-mx-6 mt-12 border-t border-[#A63A00]/20 sm:-mx-10 lg:-mx-16">
            {MAIN_PROJECTS.map((project, idx) => (
              <HoverPreview
                key={project.title}
                image={project.image}
                alt={project.title}
                className="block w-full"
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block w-full overflow-hidden border-b border-[#A63A00]/20 px-6 py-8 transition-colors sm:px-10 sm:py-10 lg:px-16"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-display text-3xl font-bold text-[#2A0E00] sm:text-5xl">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden text-sm font-medium text-[#5A1F00] md:inline">
                        {project.tags.join(' • ')}
                      </span>
                      <ArrowUpRight className="h-6 w-6 shrink-0 text-[#2A0E00]" />
                    </div>
                  </div>

                  {/* Hover Marquee Strip */}
                  <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden bg-[#FF6A00] text-[#2A0E00] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:scaleY(0)] group-hover:[transform:scaleY(1)]">
                    <div className="animate-marquee-left flex whitespace-nowrap font-display text-3xl tracking-wider sm:text-5xl">
                      {Array.from({ length: 6 }, (_, i) => (
                        <span key={i} className="mx-8">
                          {project.title} • {project.tags.join(' • ')} •
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </HoverPreview>
            ))}
          </div>

          {/* Big Project Image Showcase (FramePeel SVG Scribble Reveal) */}
          <div className="-mx-4 mt-14 sm:-mx-8 lg:-mx-14">
            <p className="mb-5 px-2 text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
              Visual Showcase
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {MAIN_PROJECTS.slice(0, 4).map((project, idx) => {
                const maskId = `frame-peel-mask-${idx}`;
                const liveUrl =
                  idx === 0
                    ? 'https://briosolve.fahadshop.online'
                    : idx === 1
                      ? 'https://velocegaming-ecommerse-application.onrender.com/'
                      : idx === 2
                        ? 'https://jeevayur-web.vercel.app/'
                        : 'https://olx-ecommerce-application-78mc.vercel.app/';
              const repoUrl =
              idx === 0
              ? 'https://github.com/fahadmb123/briosolve-platform'
              : idx === 1
              ? 'https://github.com/fahadmb123/velocegaming-ecommerse-application'
              : idx === 2
              ? 'https://github.com/fahadmb123/jeevayur-web'
              : 'https://github.com/fahadmb123/olx-ecommerce-application';
              return (
              <div
                key={project.title}
                role="link"
                tabIndex={0}
                onClick={() => window.open(liveUrl, '_blank', 'noopener,noreferrer')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    window.open(liveUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                className="group relative h-[420px] cursor-pointer overflow-hidden rounded-2xl border border-[#F97316]/30 bg-[#EA580C] transition-colors duration-300 hover:border-[#FB923C] sm:h-[560px] lg:h-[640px]"
                data-parallax-card
              >
                {/* Default Minimal Cover (Revealed on Peel) */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-[#EA580C] via-[#F97316] to-[#FB923C] p-6 text-center sm:p-8">
                  <span
                    className="pointer-events-none absolute right-6 top-5 text-2xl font-bold italic tracking-tight text-[#B91C1C] sm:text-3xl"
                    style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive" }}
                  >
                    {project.category}
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#FFEDD5] sm:text-sm">
                      {idx === 0
                        ? 'Service Platform'
                        : idx === 1
                          ? 'E-Commerce'
                          : idx === 2
                            ? 'Ayurveda & Wellness'
                                : 'Marketplace'}
                    </p>
                    <h4 className="mt-2 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                      {idx === 0
                        ? 'BRIOSOLVE'
                        : idx === 1
                          ? 'VELOCE GAMING'
                          : idx === 2
                            ? 'JEEVAYURNIKETAN'
                                : 'OLX ECOMMERCE'}
                    </h4>
                    <p className="mx-auto mt-3 max-w-md text-sm font-semibold leading-relaxed text-[#FFF7ED]/95 sm:text-base">
                      {idx === 0
                        ? 'Service-based marketplace connecting local customers directly with verified professionals for competitive quotes and fast scheduling.'
                        : idx === 1
                          ? 'Full-stack gaming e-commerce platform with product catalog, cart, checkout, and order management.'
                          : idx === 2
                            ? 'Ayurveda & psychotherapy wellness platform featuring holistic treatments, consultations, and appointment booking.'
                                : 'Full-stack OLX-like e-commerce application built with React, TypeScript, Redux Toolkit, Express, MongoDB, and Cloudinary.'}
                    </p>
                  </div>
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.title} GitHub repository`}
                    className="absolute bottom-5 right-5 z-20 text-white transition-transform duration-300 hover:scale-125 group-hover:scale-110"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-10 w-10"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                  </a>
                </div>

                {/* SVG Diagonal Rounded-Cap Stroke Wipe Mask Reveal */}
                <svg
                  viewBox="0 0 400 400"
                  preserveAspectRatio="xMidYMid slice"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <defs>
                    <mask id={maskId}>
                      <rect width="400" height="400" fill="black" />
                      <path
                        pathLength="1"
                        d={
                          idx % 2 === 0
                            ? 'M 460 40 L 260 -60 L 460 240 L 60 -60 L 440 440 L -40 -40 L 320 460 L -60 120 L 160 460 L -60 300'
                            : 'M -60 40 L 140 -60 L -60 240 L 340 -60 L -40 440 L 440 -40 L 80 460 L 460 120 L 240 460 L 460 300'
                        }
                        fill="none"
                        stroke="white"
                        strokeWidth="175"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="frame-peel-stroke"
                      />
                    </mask>
                  </defs>
                  <image
                    data-parallax-img
                    href={[
                      '/projects/briosolve.png',
                      '/projects/VeloceGaming.png',
                      '/projects/JeevayurmitcianAyurvedicWellness.png',
                      '/projects/OLX.png',
                    ][idx % 4]}
                    width="400"
                    height="400"
                    preserveAspectRatio="xMidYMid slice"
                    mask={`url(#${maskId})`}
                    style={{ transformOrigin: 'center center', willChange: 'transform' }}
                  />
                </svg>
              </div>
              );
              })}
            </div>
          </div>
        </section>

        {/* Side Projects (Stacked Card + Angled Pill Hover Showcase) */}
        <section id="side-projects" className="py-14 sm:py-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981]">
                Side Projects
              </p>
              <h2 className="mt-2 font-display text-4xl text-[#1A1A1A] sm:text-5xl">
                Interactive Builds
              </h2>
            </div>
            <span
              className="text-3xl font-bold italic tracking-tight text-[#B91C1C] sm:text-5xl"
              style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive" }}
            >
              side tasks
            </span>
          </div>

          <div className="relative h-[720px] px-6 py-12 sm:h-[800px] sm:px-12 sm:py-16">
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 sm:gap-8">
              {[
                {
                  title: 'LIVE VIDEO CALL',
                  image: '/side-projects/meetspace-room.png',
                  backImage1: '/side-projects/meetspace-join.jpg',
                  backImage2: '/side-projects/meetspace-room.png',
                  link: SIDE_PROJECTS[0].link,
                  pills: [
                    { label: 'WebRTC', pos: '-top-3 left-[6%] -rotate-12' },
                    { label: 'Socket.io', pos: 'top-1 left-[26%] rotate-6' },
                    { label: 'Room Sync', pos: '-bottom-2 left-[16%] rotate-3' },
                    { label: 'Video Call', pos: 'top-0 right-[22%] -rotate-6' },
                    { label: 'MeetSpace', pos: '-bottom-2 right-[8%] rotate-12' },
                  ],
                },
                {
                  title: 'LIVE CHAT',
                  image: '/side-projects/livechat-room.png',
                  backImage1: '/side-projects/livechat-join.png',
                  backImage2: '/side-projects/livechat-room.png',
                  link: SIDE_PROJECTS[1].link,
                  pills: [
                    { label: 'Socket.io', pos: '-top-2 left-[8%] -rotate-6' },
                    { label: 'Real-Time', pos: 'bottom-0 left-[22%] rotate-6' },
                    { label: 'Online Users', pos: '-top-3 left-[44%] rotate-12' },
                    { label: '24h Clear', pos: 'bottom-0 right-[24%] -rotate-6' },
                    { label: 'Live Chat', pos: 'top-1 right-[8%] rotate-12' },
                  ],
                },
                {
                  title: 'BLOG',
                  image: '/side-projects/blog-feed.jpg',
                  backImage1: '/side-projects/blog-login.png',
                  backImage2: '/side-projects/blog-signup.png',
                  link: SIDE_PROJECTS[2].link,
                  pills: [
                    { label: 'React', pos: '-top-2 left-[10%] rotate-6' },
                    { label: 'Auth', pos: 'bottom-0 left-[26%] -rotate-6' },
                    { label: 'Articles', pos: '-top-3 right-[30%] -rotate-12' },
                    { label: 'Pagination', pos: 'bottom-0 right-[12%] rotate-6' },
                  ],
                },
                {
                  title: 'TODO',
                  image: '/side-projects/todo-app.png',
                  backImage1: '/side-projects/todo-app.png',
                  backImage2: '/side-projects/todo-app.png',
                  link: 'https://github.com/fahadmb123',
                  pills: [
                    { label: 'React', pos: '-top-2 left-[8%] -rotate-6' },
                    { label: 'CRUD', pos: 'bottom-0 left-[24%] rotate-6' },
                    { label: 'Task Summary', pos: '-top-3 right-[28%] rotate-12' },
                    { label: 'Local State', pos: 'bottom-0 right-[10%] -rotate-6' },
                  ],
                },
                {
                  title: 'TICTACTOE',
                  image: '/side-projects/tictactoe-win.png',
                  backImage1: '/side-projects/tictactoe-start.png',
                  backImage2: '/side-projects/tictactoe-draw.png',
                  link: 'https://github.com/fahadmb123',
                  pills: [
                    { label: 'JavaScript', pos: '-top-2 left-[8%] rotate-6' },
                    { label: 'Game Logic', pos: 'bottom-0 left-[22%] -rotate-6' },
                    { label: 'Confetti', pos: '-top-3 right-[26%] -rotate-12' },
                    { label: '2-Player', pos: 'bottom-0 right-[10%] rotate-6' },
                  ],
                },
              ].map((item, sIdx) => (
                <a
                  key={item.title}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex w-full flex-col items-center justify-center py-2 text-center"
                >
                  {/* Stacked Fanned 3-Card Preview (ultra-smooth grid-row expansion) */}
                  <div className="pointer-events-none grid grid-rows-[0fr] opacity-0 will-change-[grid-template-rows,opacity] transition-[grid-template-rows,opacity,margin] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:mb-4 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                    <div className="overflow-hidden px-16 pt-4 pb-2">
                      <div className="relative mx-auto h-32 w-52 scale-75 will-change-transform transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 sm:h-40 sm:w-64">
                        <div className="absolute inset-0 -translate-x-6 -translate-y-2 -rotate-12 overflow-hidden rounded-xl shadow-lg will-change-transform transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-10 group-hover:-rotate-12">
                          {item.backImage1 && (
                            <img
                              src={item.backImage1}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="absolute inset-0 translate-x-6 -translate-y-1 rotate-12 overflow-hidden rounded-xl shadow-lg will-change-transform transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-10 group-hover:rotate-12">
                          {item.backImage2 && (
                            <img
                              src={item.backImage2}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="relative h-full w-full overflow-hidden rounded-xl shadow-2xl">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bold Uppercase Title + Scattered Angled Pills */}
                  <div className="relative inline-block">
                    <h3 className="font-display text-4xl font-black uppercase tracking-tight text-[#EF4444] transition-colors duration-500 ease-out group-hover:text-[#1A1A1A] sm:text-6xl lg:text-7xl">
                      {item.title}
                    </h3>

                    {item.pills.map((pill, pIdx) => (
                      <span
                        key={pill.label}
                        className={`pointer-events-none absolute z-10 whitespace-nowrap rounded-full border border-white/70 bg-[#111114] px-3 py-1 text-[11px] font-medium text-white shadow-lg transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] -translate-y-8 scale-75 opacity-0 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 ${pill.pos}`}
                        style={{ transitionDelay: `${pIdx * 45}ms` }}
                      >
                        {pill.label}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="-mx-6 py-16 sm:-mx-10 lg:-mx-16">
          <div className="mb-10 flex items-end justify-between gap-4 px-6 sm:px-10 lg:px-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-4xl">
                Technical Stack
              </h2>
            </div>
            <span
              className="text-3xl font-bold italic tracking-tight text-[#B91C1C] sm:text-5xl"
              style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive" }}
            >
              Stacks
            </span>
          </div>

          <div
            className="relative flex flex-col gap-4"
            onMouseMove={(e) => {
              const spot = e.currentTarget.querySelector<HTMLElement>('[data-stack-spotlight]');
              if (!spot) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              spot.style.opacity = '1';
              spot.style.transform = `translate3d(${x - 280}px, ${y - 280}px, 0)`;
            }}
            onMouseLeave={(e) => {
              const spot = e.currentTarget.querySelector<HTMLElement>('[data-stack-spotlight]');
              if (spot) spot.style.opacity = '0';
            }}
          >
            {/* Big Square Yellow/Red Gradient Spreading Across All Rows (Top, Middle, Bottom) */}
            <div
              data-stack-spotlight
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-10 h-[560px] w-[560px] rounded-3xl opacity-0 blur-3xl transition-opacity duration-300 will-change-transform"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255, 204, 0, 0.35), rgba(255, 106, 0, 0.32), rgba(200, 16, 46, 0.3))',
              }}
            />
            {STACK.map((group, groupIdx) => (
              <div key={group.name} className="relative overflow-hidden">
                <div className="relative overflow-hidden py-2">
                  {/* Liquid SVG Bézier Genie Ribbon */}
                  <GenieRibbon label={group.name} delayMs={groupIdx * 700} />

                  <div
                    className={`gap-3 hover:[animation-play-state:paused] ${groupIdx % 2 === 0 ? 'animate-marquee-left' : 'animate-marquee-right'
                      }`}
                  >
                    {[...group.items, ...group.items, ...group.items, ...group.items].map((item, idx) => {
                      const skillMeta = SKILL_ICONS[item] || { icon: Code2, color: '#FF6A00' };
                      return <SkillDepthCard key={`${item}-${idx}`} item={item} skillMeta={skillMeta} />;
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Systems */}
        {/* GitHub Showcase Box */}
        <section id="socials" className="py-10">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
                Socials
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-4xl">
                Connect Me Through
              </h2>
            </div>
            <span
              className="text-3xl font-bold italic tracking-tight text-[#B91C1C] sm:text-5xl"
              style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive" }}
            >
              connect
            </span>
          </div>
          <a
            href="https://github.com/fahadmb123"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Fahad's GitHub"
            className="group flex h-[360px] w-full items-center justify-center rounded-3xl bg-black transition-colors duration-300 hover:bg-[#0A0A0A] sm:h-[460px] lg:h-[520px]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-24 w-24 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 sm:h-32 sm:w-32"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href="https://www.linkedin.com/in/fahadmb/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Fahad's LinkedIn"
              className="group flex h-44 items-center justify-center rounded-3xl bg-[#0A66C2] transition-all duration-300 hover:bg-[#004182] sm:h-52"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-16 w-16 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 sm:h-20 sm:w-20"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/fahadeyy.y/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Fahad's Instagram"
              className="group flex h-44 items-center justify-center rounded-3xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] transition-all duration-300 hover:brightness-110 sm:h-52"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-16 w-16 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 sm:h-20 sm:w-20"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </section>

      </main>

      <footer className="w-full border-t border-[#A63A00]/15 bg-[#FFE2C2]/70 py-10 text-center backdrop-blur-xl">
        <div className="mb-6 flex items-center justify-center gap-6">
          <MagneticButton
            href="https://github.com/fahadmb123"
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            className="p-2 text-[#2A0E00] hover:text-[#FF6A00]"
          >
            <svg className="h-8 w-8 fill-current sm:h-9 sm:w-9" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </MagneticButton>
          <MagneticButton
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            className="p-2 text-[#2A0E00] hover:text-[#FF6A00]"
          >
            <svg className="h-8 w-8 fill-current sm:h-9 sm:w-9" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </MagneticButton>
          <MagneticButton
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            title="Instagram"
            className="p-2 text-[#2A0E00] hover:text-[#FF6A00]"
          >
            <svg className="h-8 w-8 fill-current sm:h-9 sm:w-9" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </MagneticButton>
          <MagneticButton
            href="mailto:hello@fahad.dev"
            title="Email"
            className="p-2 text-[#2A0E00] hover:text-[#FF6A00]"
          >
            <Mail className="h-8 w-8 sm:h-9 sm:w-9" />
          </MagneticButton>
        </div>
        <p className="text-xs font-medium text-[#5A1F00]">
          © {new Date().getFullYear()} Fahad. Built with React, Vite &amp; Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}
