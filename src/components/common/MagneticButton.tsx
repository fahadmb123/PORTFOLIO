import React, { useRef } from 'react';

export function MagneticButton({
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

