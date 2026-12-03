import { useState } from 'react';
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
  'rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition duration-300 hover:border-cyan-400/35 hover:bg-white/[0.06]';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#050507] text-zinc-100 relative overflow-x-hidden">
      {/* Subtle ambient light for glassmorphism */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-48 left-1/4 h-[520px] w-[720px] rounded-full bg-cyan-500/12 blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 h-[460px] w-[620px] rounded-full bg-fuchsia-500/10 blur-[120px]" />
      </div>

      {/* Full-width Glassy Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/[0.03] backdrop-blur-2xl">
        <nav className="flex w-full items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <a href="#hero" className="font-display text-xl font-bold tracking-wider text-white">
            FAHAD<span className="text-cyan-400">.</span>
          </a>

          <ul className="hidden items-center gap-10 text-sm font-medium text-zinc-400 md:flex">
            <li><a href="#work" className="transition hover:text-white">Work</a></li>
            <li><a href="#stack" className="transition hover:text-white">Stack</a></li>
            <li><a href="#systems" className="transition hover:text-white">Systems</a></li>
            <li><a href="#contact" className="transition hover:text-white">Contact</a></li>
          </ul>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-cyan-400/15"
            >
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-zinc-400 hover:bg-white/10 hover:text-white md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#050507]/90 px-6 py-4 backdrop-blur-2xl md:hidden">
            <ul className="flex flex-col gap-4 text-sm text-zinc-300">
              <li><a href="#work" onClick={() => setMenuOpen(false)}>Work</a></li>
              <li><a href="#stack" onClick={() => setMenuOpen(false)}>Stack</a></li>
              <li><a href="#systems" onClick={() => setMenuOpen(false)}>Systems</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>
          </div>
        )}
      </header>

      <main className="w-full px-6 sm:px-10 lg:px-16">
        {/* Hero */}
        <section id="hero" className="py-20 md:py-28">
          <div className={`${GLASS_CARD} p-8 sm:p-12 lg:p-16`}>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Available for select architecture &amp; design engagements
            </div>

            <h1 className="mt-8 max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Software Architect &amp;{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-fuchsia-400 bg-clip-text text-transparent">
                Digital Designer
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300/90 sm:text-lg">
              Crafting ethereal digital experiences through precision engineering, resilient
              systems architecture, and minimalist interface design.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
              >
                Explore Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/10"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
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
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>{project.category}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-zinc-300"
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
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Technical Stack
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STACK.map((group) => (
              <div key={group.name} className={`p-7 ${GLASS_CARD}`}>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Code2 className="h-4 w-4 text-cyan-400" />
                  {group.name}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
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
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Engineering Systems
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SYSTEMS.map(({ icon: Icon, title, description }) => (
              <div key={title} className={`p-7 ${GLASS_CARD}`}>
                <div className="inline-flex rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20">
          <div className={`${GLASS_CARD} p-10 text-center sm:p-16`}>
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
              Let&apos;s build something remarkable
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-300/90 sm:text-base">
              Open to collaborating on ambitious products, design systems, and high-performance web
              architecture.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:hello@fahad.dev"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>
              <a
                href="https://github.com/fahadmb123"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/10"
              >
                <Globe className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/10"
              >
                <ArrowUpRight className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-white/10 bg-white/[0.02] py-8 text-center text-xs text-zinc-500 backdrop-blur-xl">
        © {new Date().getFullYear()} Fahad. Built with React, Vite &amp; Tailwind CSS.
      </footer>
    </div>
  );
}
