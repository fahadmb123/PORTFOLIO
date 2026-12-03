import { useState } from 'react';
import avatarImg from './assets/avatar.png';
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  Menu,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';

const PROJECTS = [
  {
    title: 'Ethereal Design System',
    category: 'Design Systems & UI',
    description:
      'A zero-runtime token architecture and accessible component library powering multi-brand web applications.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Tokens'],
    link: '#work',
  },
  {
    title: 'Distributed Edge Runtime',
    category: 'Systems Architecture',
    description:
      'Low-latency request routing and state synchronization engine built for globally distributed workloads.',
    tags: ['Rust', 'WebAssembly', 'Edge', 'gRPC'],
    link: '#work',
  },
  {
    title: 'Neural Canvas Studio',
    category: 'Interactive Web App',
    description:
      'Real-time collaborative visual workspace with GPU-accelerated rendering and multiplayer cursors.',
    tags: ['WebGL', 'React', 'CRDTs', 'WebSockets'],
    link: '#work',
  },
];

const STACK = [
  { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { name: 'Backend', items: ['Node.js', 'Go', 'PostgreSQL', 'Redis'] },
  { name: 'Infrastructure', items: ['Docker', 'Kubernetes', 'Cloudflare', 'AWS'] },
  { name: 'Design', items: ['Figma', 'Motion', 'Design Tokens', 'Accessibility'] },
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

const GLASS_CARD =
  'rounded-2xl border border-[#A63A00]/20 bg-[#FFE2C2]/55 backdrop-blur-2xl shadow-[0_10px_36px_rgba(90,31,0,0.08)] transition duration-300 hover:border-[#FF6A00]/60 hover:bg-[#FFB36B]/30';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#FFE2C2] text-[#2A0E00] relative overflow-x-hidden">
      {/* Subtle warm ambient glows over the light cream canvas */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-[520px] w-[780px] rounded-full bg-[#FFB36B]/45 blur-[130px]" />
        <div className="absolute top-1/2 right-1/5 h-[440px] w-[620px] rounded-full bg-[#FF6A00]/18 blur-[130px]" />
        <div className="absolute -bottom-32 left-1/3 h-[460px] w-[720px] rounded-full bg-[#FFB36B]/40 blur-[130px]" />
      </div>

      {/* Full-width Transparent Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full">
        <nav className="flex w-full items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
          <a
            href="#hero"
            className="animate-nav-fall font-display text-2xl font-bold tracking-wider text-[#2A0E00] sm:text-3xl"
            style={{ animationDelay: '0ms' }}
          >
            FAHAD<span className="text-[#FF6A00]">.</span>
          </a>

          <ul className="hidden items-center gap-10 text-base font-semibold text-[#5A1F00] sm:text-lg md:flex">
            <li className="animate-nav-fall" style={{ animationDelay: '80ms' }}>
              <a href="#work" className="transition hover:text-[#FF6A00]">Work</a>
            </li>
            <li className="animate-nav-fall" style={{ animationDelay: '160ms' }}>
              <a href="#stack" className="transition hover:text-[#FF6A00]">Stack</a>
            </li>
            <li className="animate-nav-fall" style={{ animationDelay: '240ms' }}>
              <a href="#systems" className="transition hover:text-[#FF6A00]">Systems</a>
            </li>
            <li className="animate-nav-fall" style={{ animationDelay: '320ms' }}>
              <a href="#contact" className="transition hover:text-[#FF6A00]">Contact</a>
            </li>
          </ul>

          <div className="animate-nav-fall hidden md:block" style={{ animationDelay: '400ms' }}>
            <a
              href="#contact"
              className="rounded-full border border-[#A63A00]/25 bg-[#FFB36B]/35 px-6 py-2.5 text-base font-semibold text-[#2A0E00] backdrop-blur-md transition hover:border-[#FF6A00] hover:bg-[#FF6A00] hover:text-[#FFE2C2]"
            >
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-[#5A1F00] hover:bg-[#FFB36B]/35 hover:text-[#2A0E00] md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#A63A00]/15 bg-[#FFE2C2]/90 px-6 py-4 backdrop-blur-2xl md:hidden">
            <ul className="flex flex-col gap-4 text-sm font-medium text-[#2A0E00]">
              <li><a href="#work" onClick={() => setMenuOpen(false)}>Work</a></li>
              <li><a href="#stack" onClick={() => setMenuOpen(false)}>Stack</a></li>
              <li><a href="#systems" onClick={() => setMenuOpen(false)}>Systems</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>
          </div>
        )}
      </header>

      <main className="w-full px-6 pt-12 sm:px-10 lg:px-16">
        {/* Hero */}
        <section id="hero" className="py-4 md:py-6">
          <div className="flex flex-col items-center p-2 text-center sm:p-4 lg:p-6">
            <div className="relative my-2 flex w-full items-start justify-center pt-4">
              {/* Giant Headline Behind the Person */}
              <h1 className="pointer-events-none absolute inset-x-0 top-0 z-0 flex w-full origin-top scale-x-[1.15] scale-y-[1.45] select-none items-start justify-center font-display text-[20vw] font-bold leading-[0.85] tracking-normal text-[#2A0E00]/90">
                {'DEVELOPER'.split('').map((char, index) => (
                  <span
                    key={index}
                    className="animate-letter-rise"
                    style={{ animationDelay: `${index * 45}ms` }}
                  >
                    {char}
                  </span>
                ))}
              </h1>

              {/* Warm Glow + Person in Front */}
              <div className="pointer-events-none absolute inset-0 m-auto h-[460px] w-[460px] rounded-full bg-[#FF6A00]/20 blur-3xl" />
              <img
                src={avatarImg}
                alt="Fahad — Software Architect & Digital Designer"
                className="animate-person-rise relative z-20 h-auto max-h-[85vh] w-full max-w-4xl object-contain drop-shadow-[0_24px_45px_rgba(42,14,0,0.28)]"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                }}
              />
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[#5A1F00] sm:text-lg">
              Crafting ethereal digital experiences through precision engineering, resilient
              systems architecture, and minimalist interface design.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-[#2A0E00] px-6 py-3 text-sm font-semibold text-[#FFE2C2] transition hover:bg-[#FF6A00]"
              >
                Explore Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#A63A00]/30 bg-[#FFB36B]/30 px-6 py-3 text-sm font-semibold text-[#2A0E00] backdrop-blur-md transition hover:border-[#FF6A00] hover:bg-[#FFB36B]/55"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-4xl">
              Featured Projects
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <a
                key={project.title}
                href={project.link}
                className={`group flex flex-col justify-between p-7 ${GLASS_CARD}`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#A63A00]">
                    <span>{project.category}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6A00]" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#2A0E00]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A1F00]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#A63A00]/20 bg-[#FFB36B]/30 px-2.5 py-1 text-xs font-medium text-[#5A1F00]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-4xl">
              Technical Stack
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STACK.map((group) => (
              <div key={group.name} className={`p-7 ${GLASS_CARD}`}>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2A0E00]">
                  <Code2 className="h-4 w-4 text-[#FF6A00]" />
                  {group.name}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#5A1F00]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Systems */}
        <section id="systems" className="py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
              Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-4xl">
              Engineering Systems
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SYSTEMS.map(({ icon: Icon, title, description }) => (
              <div key={title} className={`p-7 ${GLASS_CARD}`}>
                <div className="inline-flex rounded-xl border border-[#FF6A00]/30 bg-[#FFB36B]/35 p-3 text-[#A63A00]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#2A0E00]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A1F00]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20">
          <div className={`${GLASS_CARD} p-10 text-center sm:p-16`}>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A63A00]">
              Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-5xl">
              Let&apos;s build something remarkable
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-[#5A1F00] sm:text-base">
              Open to collaborating on ambitious products, design systems, and high-performance web
              architecture.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:hello@fahad.dev"
                className="inline-flex items-center gap-2 rounded-full bg-[#2A0E00] px-6 py-3 text-sm font-semibold text-[#FFE2C2] transition hover:bg-[#FF6A00]"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>
              <a
                href="https://github.com/fahadmb123"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#A63A00]/30 bg-[#FFB36B]/30 px-5 py-3 text-sm font-semibold text-[#2A0E00] backdrop-blur-md transition hover:border-[#FF6A00] hover:bg-[#FFB36B]/55"
              >
                <Globe className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#A63A00]/30 bg-[#FFB36B]/30 px-5 py-3 text-sm font-semibold text-[#2A0E00] backdrop-blur-md transition hover:border-[#FF6A00] hover:bg-[#FFB36B]/55"
              >
                <ArrowUpRight className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-[#A63A00]/15 bg-[#FFE2C2]/70 py-8 text-center text-xs font-medium text-[#5A1F00] backdrop-blur-xl">
        © {new Date().getFullYear()} Fahad. Built with React, Vite &amp; Tailwind CSS.
      </footer>
    </div>
  );
}
