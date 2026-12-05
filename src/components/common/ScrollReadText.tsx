import { useEffect, useRef, useState } from 'react';
import { HoverPreview } from './HoverPreview';

export function ScrollReadText({ text, className = '', hoverWords = {}, pinRef = null, range = [0, 1] }) {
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

