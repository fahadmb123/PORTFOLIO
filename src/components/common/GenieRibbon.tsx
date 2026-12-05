import { useEffect, useRef } from 'react';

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

export function GenieRibbon({ label, delayMs = 0 }) {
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

