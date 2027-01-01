import React, { useMemo } from 'react';

function buildStarPoints(cx, cy, outerR, innerR) {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
  }
  return pts.join(' ');
}

const RAY_SPECS = [
  { angle: -85, inner: 36, outer: 72 },
  { angle: -68, inner: 36, outer: 80 },
  { angle: -51, inner: 36, outer: 67 },
  { angle: -34, inner: 36, outer: 81 },
  { angle: -17, inner: 36, outer: 68 },
  { angle: 0, inner: 36, outer: 86 },
  { angle: 17, inner: 36, outer: 68 },
  { angle: 34, inner: 36, outer: 81 },
  { angle: 51, inner: 36, outer: 67 },
  { angle: 68, inner: 36, outer: 80 },
  { angle: 85, inner: 36, outer: 72 }
];

const STAR_SPECS = [
  { cx: 136, cy: 132, r: 7.2 },
  { cx: 166, cy: 116, r: 8.0 },
  { cx: 200, cy: 106, r: 9.4 },
  { cx: 234, cy: 116, r: 8.0 },
  { cx: 264, cy: 132, r: 7.2 }
];

/**
 * Exact layered vector trace of the Noor ul Iman Islamic Institute crest.
 * Named layers match brief section 6: arch, wordmark, stars, rays, flame, book, pen.
 */
export function NoorLogo({
  className = '',
  mode = 'crest', // 'night' | 'dawn' | 'crest'
  assemblyProgress = 1, // 0..1 controls how assembled the emblem appears
  bookOpenProgress = 1, // 0..1 controls book openness
  raysScale = 1, // 0..1 controls sunburst ray extension
  loudness = 0, // 0..1 voice amplitude
  activeRayIndex = -1,
  unlitRayIndex = -1,
  rotationDeg = 0,
  showWordmark = true,
  onRaySelect,
  title = 'Noor ul Iman Islamic Institute emblem'
}) {
  const isNightOutline = mode === 'night' && assemblyProgress < 0.55;
  const clampedLoudness = Math.max(0, Math.min(1, loudness));
  const flameScale = 1 + clampedLoudness * 0.16;

  const stars = useMemo(
    () => STAR_SPECS.map((s) => buildStarPoints(s.cx, s.cy, s.r, s.r * 0.42)),
    []
  );

  const archOpacity = 0.35 + assemblyProgress * 0.65;
  const bookScaleY = 0.58 + bookOpenProgress * 0.42;
  const penOpacity = Math.max(0, (assemblyProgress - 0.25) / 0.75);
  const starsOpacity = Math.max(0.18, assemblyProgress);

  return (
    <svg
      viewBox="0 0 400 390"
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Midline path centered inside the thick #002850 navy arch band */}
        <path
          id="noor-logo-wordmark-arc"
          d="M 75,252 L 75,179 C 75,126 140,84 182,69 Q 200,63 218,69 C 260,84 325,126 325,179 L 325,252"
        />
        <radialGradient id="noor-flame-glow" cx="50%" cy="52%" r="52%">
          <stop offset="0%" stopColor="#F5D89E" stopOpacity={0.32 + clampedLoudness * 0.42} />
          <stop offset="55%" stopColor="#C07C24" stopOpacity={0.14 + clampedLoudness * 0.24} />
          <stop offset="100%" stopColor="#C07C24" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient voice-reactive flame aura */}
      <circle
        cx="200"
        cy="190"
        r={84 + clampedLoudness * 34}
        fill="url(#noor-flame-glow)"
        pointerEvents="none"
      />

      {/* LAYER 1: Pointed Islamic Arch & Shield Frame */}
      <g id="layer-arch" style={{ opacity: archOpacity }}>
        {/* Outer shield silhouette */}
        <path
          d="M 200,28
             C 142,56 58,107 46,174
             L 44,296
             C 40,299 38,303 42,308
             C 62,312 96,315 126,320
             C 162,326 184,334 200,344
             C 216,334 238,326 274,320
             C 304,315 338,312 358,308
             C 362,303 360,299 356,296
             L 354,174
             C 342,107 258,56 200,28 Z"
          fill={isNightOutline ? 'rgba(0, 40, 80, 0.36)' : '#002850'}
          stroke={isNightOutline ? 'rgba(192, 124, 36, 0.58)' : '#002850'}
          strokeWidth={isNightOutline ? '2.2' : '2'}
          strokeLinejoin="round"
        />

        {/* Crisp white/ivory inner shield margin */}
        <path
          d="M 200,38
             C 147,64 67,112 56,175
             L 54,294
             C 84,300 124,305 162,312
             C 182,316 192,322 200,328
             C 208,322 218,316 238,312
             C 276,305 316,300 346,294
             L 344,175
             C 333,112 253,64 200,38 Z"
          fill={isNightOutline ? 'rgba(4, 18, 38, 0.72)' : '#FCF9F2'}
          stroke={isNightOutline ? 'rgba(245, 216, 158, 0.25)' : 'none'}
          strokeWidth="1.2"
        />

        {/* Thick navy inner arch band carrying institute name */}
        <path
          d="M 200,46
             C 146,72 78,118 62,176
             L 61,258
             L 89,258
             L 89,180
             C 100,132 156,94 200,80
             C 244,94 300,132 311,180
             L 311,258
             L 339,258
             L 338,176
             C 322,118 254,72 200,46 Z"
          fill={isNightOutline ? 'rgba(0, 40, 80, 0.55)' : '#002850'}
          stroke={isNightOutline ? 'rgba(192, 124, 36, 0.4)' : 'none'}
          strokeWidth="1"
        />

        {/* Optional curved institute wordmark (hidden during Logo Test) */}
        {showWordmark && (
          <g id="layer-wordmark" style={{ opacity: assemblyProgress }}>
            <text
              fill="#FFFFFF"
              fontSize="14.2"
              fontWeight="700"
              letterSpacing="1.15"
              dominantBaseline="central"
              fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
            >
              <textPath href="#noor-logo-wordmark-arc" startOffset="50%" textAnchor="middle">
                NOOR UL IMAN ISLAMIC INSTITUTE
              </textPath>
            </text>
          </g>
        )}
      </g>

      {/* LAYER 2: Five decorative stars (not a rating) */}
      <g id="layer-stars" style={{ opacity: starsOpacity }}>
        {stars.map((points, idx) => (
          <polygon
            key={idx}
            points={points}
            fill="#C07C24"
            opacity={isNightOutline ? 0.5 : 1}
          />
        ))}
      </g>

      {/* LAYER 3: Eleven tapered golden sunburst rays (each ray can represent a voice) */}
      <g
        id="layer-rays"
        transform={`translate(200 208) rotate(${rotationDeg}) translate(-200 -208)`}
        style={{ transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {RAY_SPECS.map((ray, idx) => {
          const isActive = idx === activeRayIndex;
          const isUnlit = idx === unlitRayIndex;
          const extraExtend = isActive ? clampedLoudness * 16 : clampedLoudness * 4;
          const len = ray.inner + (ray.outer - ray.inner) * raysScale + extraExtend;
          const mid = ray.inner + (len - ray.inner) * 0.28;
          const halfW = isActive ? 3.2 : 2.1;

          const activeRayFill = isNightOutline ? '#F5D89E' : '#D98A20';
          return (
            <g
              key={ray.angle}
              transform={`rotate(${ray.angle} 200 208)`}
              onClick={onRaySelect ? () => onRaySelect(idx) : undefined}
              style={{ cursor: onRaySelect ? 'pointer' : 'default' }}
            >
              <path
                d={`M 199.1,${208 - ray.inner} L ${200 - halfW},${208 - mid} L 200,${208 - len} L ${200 + halfW},${208 - mid} L 200.9,${208 - ray.inner} Z`}
                fill={isUnlit ? 'rgba(192, 124, 36, 0.16)' : isActive ? activeRayFill : '#C07C24'}
                stroke={isUnlit ? '#C07C24' : isActive && !isNightOutline ? '#A8620F' : 'none'}
                strokeDasharray={isUnlit ? '3 3' : undefined}
                strokeWidth={isUnlit ? '1.2' : isActive && !isNightOutline ? '0.8' : '0'}
                opacity={isUnlit ? 0.52 : isNightOutline ? 0.45 + assemblyProgress * 0.45 : 1}
              />
            </g>
          );
        })}
      </g>

      {/* LAYER 4: Central split calligraphic Noor flame */}
      <g
        id="layer-flame"
        transform={`translate(200 225) scale(${flameScale}) translate(-200 -225)`}
      >
        <path
          d="M 198,225
             C 182,215 176,195 186,176
             C 193,163 200,154 197,142
             C 205,149 211,160 206,174
             C 202,184 195,191 197,201
             C 198,207 202,210 201,216
             C 200,220 199,223 198,225 Z"
          fill="#C07C24"
        />
        <path
          d="M 203,224
             C 217,214 222,195 213,176
             C 211,171 208,167 209,163
             C 215,170 223,183 220,200
             C 218,212 211,220 203,224 Z"
          fill="#C07C24"
        />
        <path
          d="M 197,214 C 191,205 192,192 199,181 C 202,190 201,204 197,214 Z"
          fill="#F5D89E"
          opacity={0.4 + clampedLoudness * 0.55}
        />
      </g>

      {/* LAYER 5: Open Quran / Book */}
      <g
        id="layer-book"
        transform={`translate(200 282) scale(1 ${bookScaleY}) translate(-200 -282)`}
        style={{ opacity: 0.25 + assemblyProgress * 0.75 }}
      >
        <path
          d="M 197,236
             C 172,226 138,224 109,229
             L 97,264
             C 132,262 169,268 197,281 Z"
          fill="#002850"
          stroke={isNightOutline ? 'rgba(245, 216, 158, 0.35)' : 'none'}
          strokeWidth="1"
        />
        <path
          d="M 203,236
             C 228,226 262,224 291,229
             L 303,264
             C 268,262 231,268 203,281 Z"
          fill="#002850"
          stroke={isNightOutline ? 'rgba(245, 216, 158, 0.35)' : 'none'}
          strokeWidth="1"
        />
        <path
          d="M 101,238
             L 86,271
             C 126,272 167,282 200,305
             C 233,282 274,272 314,271
             L 299,238
             L 294,242
             L 305,266
             C 269,267 231,277 200,295
             C 169,277 131,267 95,266
             L 106,242 Z"
          fill="#C07C24"
        />
      </g>

      {/* LAYER 6: Calligraphic ribbon wings & downward fountain pen nib */}
      <g id="layer-pen" style={{ opacity: penOpacity }}>
        <path
          d="M 189,308
             C 164,312 135,316 112,324
             C 106,331 116,341 134,344
             C 142,340 132,333 130,330
             C 148,325 170,322 189,317 Z"
          fill="#002850"
        />
        <path
          d="M 211,308
             C 236,312 265,316 288,324
             C 294,331 284,341 266,344
             C 258,340 268,333 270,330
             C 252,325 230,322 211,317 Z"
          fill="#002850"
        />
        <rect x="191" y="307" width="18" height="6" rx="2" fill="#002850" />
        <path
          d="M 192,315 L 208,315 L 213,337 L 200,368 L 187,337 Z"
          fill="#002850"
          stroke={isNightOutline ? 'rgba(192, 124, 36, 0.4)' : '#FCF9F2'}
          strokeWidth="1.2"
        />
        <circle cx="200" cy="336" r="2.6" fill="#FCF9F2" />
        <line x1="200" y1="338.5" x2="200" y2="365" stroke="#FCF9F2" strokeWidth="1.6" />
      </g>
    </svg>
  );
}
