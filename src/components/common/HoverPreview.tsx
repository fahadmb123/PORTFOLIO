import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export function HoverPreview({ children, image, alt = 'Preview', className = 'inline-block' }) {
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

