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
  'rounded-2xl border border-[#FFE2C2]/15 bg-[#5A1F00]/30 backdrop-blur-2xl shadow-[0_8px_32px_rgba(42,14,0,0.55)] transition duration-300 hover:border-[#FF6A00]/60 hover:bg-[#A63A00]/30';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="min-h-screen w-full text-[#FFE2C2] relative overflow-x-hidden"
      style={{
        background:
          'linear-gradient(180deg, #2A0E00 0%, #5A1F00 32%, #A63A00 68%, #FF6A00 92%, #FFB36B 100%)',
      }}
    >
      {/* Bottom-to-top priority ambient glow (100% intensity at bottom, decreasing toward top) */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 h-[520px] w-[960px] rounded-full bg-[#FFE2C2]/25 blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/5 h-[420px] w-[620px] rounded-full bg-[#FF6A00]/20 blur-[120px]" />
        <div className="absolute top-0 left-1/4 h-[360px] w-[520px] rounded-full bg-[#5A1F00]/25 blur-[120px]" />
      </div>

      {/* Full-width Glassy Navbar (Top - lowest visual weight) */}
      <header className="sticky top-0 z-50 w-full border-b border-[#FFE2C2]/10 bg-[#2A0E00]/75 backdrop-blur-2xl">
        <nav className="flex w-full items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <a href="#hero" className="font-display text-xl font-bold tracking-wider text-[#FFE2C2]">
            FAHAD<span className="text-[#FF6A00]">.</span>
          </a>

          <ul className="hidden items-center gap-10 text-sm font-medium text-[#FFB36B]/80 md:flex">
            <li><a href="#work" className="transition hover:text-[#FFE2C2]">Work</a></li>
            <li><a href="#stack" className="transition hover:text-[#FFE2C2]">Stack</a></li>
            <li><a href="#systems" className="transition hover:text-[#FFE2C2]">Systems</a></li>
            <li><a href="#contact" className="transition hover:text-[#FFE2C2]">Contact</a></li>
          </ul>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="rounded-full border border-[#FFB36B]/30 bg-[#5A1F00]/50 px-5 py-2 text-sm font-medium text-[#FFE2C2] backdrop-blur-md transition hover:border-[#FF6A00] hover:bg-[#FF6A00]/25"
            >
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-[#FFB36B] hover:bg-[#5A1F00]/60 hover:text-[#FFE2C2] md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#FFE2C2]/10 bg-[#2A0E00]/95 px-6 py-4 backdrop-blur-2xl md:hidden">
            <ul className="flex flex-col gap-4 text-sm text-[#FFE2C2]">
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/40 bg-[#FF6A00]/15 px-4 py-1.5 text-xs font-medium text-[#FFB36B]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF6A00]" />
              Available for select architecture &amp; design engagements
            </div>

            <h1 className="mt-8 max-w-4xl font-display text-4xl font-bold tracking-tight text-[#FFE2C2] sm:text-6xl lg:text-7xl">
              Software Architect &amp;{' '}
              <span className="bg-gradient-to-r from-[#FF6A00] via-[#FFB36B] to-[#FFE2C2] bg-clip-text text-transparent">
                Digital Designer
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FFE2C2]/80 sm:text-lg">
              Crafting ethereal digital experiences through precision engineering, resilient
              systems architecture, and minimalist interface design.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF6A00] px-6 py-3 text-sm font-semibold text-[#2A0E00] transition hover:bg-[#FFB36B]"
              >
                Explore Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#FFE2C2]/25 bg-[#5A1F00]/45 px-6 py-3 text-sm font-medium text-[#FFE2C2] backdrop-blur-md transition hover:border-[#FFB36B] hover:bg-[#A63A00]/50"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FFB36B]">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#FFE2C2] sm:text-4xl">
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
                  <div className="flex items-center justify-between text-xs text-[#FFB36B]/85">
                    <span>{project.category}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFE2C2]" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#FFE2C2]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#FFE2C2]/75">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#FFE2C2]/15 bg-[#2A0E00]/45 px-2.5 py-1 text-xs text-[#FFB36B]"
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
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FFB36B]">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#FFE2C2] sm:text-4xl">
              Technical Stack
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STACK.map((group) => (
              <div key={group.name} className={`p-7 ${GLASS_CARD}`}>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#FFE2C2]">
                  <Code2 className="h-4 w-4 text-[#FFB36B]" />
                  {group.name}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#FFE2C2]/80">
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
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FFE2C2]">
              Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#FFE2C2] sm:text-4xl">
              Engineering Systems
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SYSTEMS.map(({ icon: Icon, title, description }) => (
              <div key={title} className={`p-7 ${GLASS_CARD}`}>
                <div className="inline-flex rounded-xl border border-[#FFE2C2]/25 bg-[#FF6A00]/20 p-3 text-[#FFE2C2]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#FFE2C2]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FFE2C2]/80">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact (Bottom - 100% Priority) */}
        <section id="contact" className="py-20">
          <div className="rounded-3xl border border-[#FFE2C2]/40 bg-[#FFE2C2]/15 p-10 text-center backdrop-blur-2xl shadow-[0_16px_48px_rgba(42,14,0,0.45)] sm:p-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2A0E00]">
              Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2A0E00] sm:text-5xl">
              Let&apos;s build something remarkable
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-[#2A0E00]/80 sm:text-base">
              Open to collaborating on ambitious products, design systems, and high-performance web
              architecture.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:hello@fahad.dev"
                className="inline-flex items-center gap-2 rounded-full bg-[#2A0E00] px-6 py-3 text-sm font-semibold text-[#FFE2C2] transition hover:bg-[#5A1F00]"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>
              <a
                href="https://github.com/fahadmb123"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#2A0E00]/30 bg-[#FFE2C2]/60 px-5 py-3 text-sm font-semibold text-[#2A0E00] backdrop-blur-md transition hover:bg-[#FFE2C2]"
              >
                <Globe className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#2A0E00]/30 bg-[#FFE2C2]/60 px-5 py-3 text-sm font-semibold text-[#2A0E00] backdrop-blur-md transition hover:bg-[#FFE2C2]"
              >
                <ArrowUpRight className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-[#2A0E00]/20 bg-[#FFE2C2]/20 py-8 text-center text-xs font-medium text-[#2A0E00]/80 backdrop-blur-xl">
        © {new Date().getFullYear()} Fahad. Built with React, Vite &amp; Tailwind CSS.
      </footer>
    </div>
  );
}
