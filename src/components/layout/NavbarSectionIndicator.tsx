import { useEffect, useRef, useState } from 'react';

export function NavbarSectionIndicator({ hidden }) {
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

