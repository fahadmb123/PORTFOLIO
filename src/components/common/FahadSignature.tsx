import React from 'react';

export function FahadSignature({ className = '', animated = false, svgRef = null, style = undefined }) {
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

