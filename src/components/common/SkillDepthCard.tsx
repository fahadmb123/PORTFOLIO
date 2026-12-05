import { useRef } from 'react';

export function SkillDepthCard({ item, skillMeta }) {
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

