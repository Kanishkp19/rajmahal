import { ARCH_PATH_PX } from './ArchFrame'
import { hotel } from '../data/hotelData'

/**
 * PalaceCinema — a single illustrated scene (viewBox 1600×900).
 *
 * The hotel name is split evenly across both curtain panels:
 *   left  → first half  (e.g. "SOMA")
 *   right → second half (e.g. "VILAS")
 * As the curtains slide apart the name literally tears open, revealing the video.
 */
export default function PalaceCinema({ progress = 0, videoActive = false }) {
  const p = Math.min(Math.max(progress, 0), 1)

  const sunY = 760 - p * 430
  const skylineShift = (p - 0.5) * -60
  const facadeScale = 1 + p * 0.16
  // 1200 means curtains clear the 1600-wide viewBox at p ≈ 0.68 (820/1200)
  const curtainShift = p * 1200

  // Split hotel name across the two curtains
  const name      = hotel.name.toUpperCase()          // "SOMAVILAS"
  const nameLeft  = name.slice(0, 4)                  // "SOMA"
  const nameRight = name.slice(4)                     // "VILAS"

  // Grid of small jharokha windows on the facade
  const windows = []
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const x = 270 + col * 232
      const y = 370 + row * 240
      windows.push(
        <g key={`${row}-${col}`} transform={`translate(${x} ${y}) scale(0.46)`}>
          <path d={ARCH_PATH_PX} fill="var(--c-maroon-3)" stroke="var(--c-gold)" strokeWidth="2.4" opacity="0.92" />
        </g>
      )
    }
  }

  // Roofline chhatris (domed pavilions)
  const chhatris = [260, 560, 800, 1040, 1340].map((cx) => (
    <g key={cx} transform={`translate(${cx} 374)`}>
      <path d="M-34,0 A34,34 0 0 1 34,0 Z" fill="var(--c-maroon-3)" stroke="var(--c-gold)" strokeWidth="2" />
      <rect x="-3" y="-46" width="6" height="14" fill="var(--c-gold)" />
      <circle cx="0" cy="-50" r="5" fill="var(--c-gold)" />
      <rect x="-44" y="0" width="88" height="14" fill="var(--c-maroon-3)" stroke="var(--c-gold)" strokeWidth="2" />
    </g>
  ))

  // Shared text styles
  const TITLE_FONT    = 'Cormorant Garamond, Georgia, serif'
  const LABEL_FONT    = 'Cinzel, Georgia, serif'
  const LIGHT_GOLD    = '#FFEEC8'          // bright highlight gold
  const MID_GOLD      = '#DFB15B'          // classic warm gold
  // How wide each caption line should stretch from the seam
  const LINE_REACH    = 280

  return (
    <svg
      className="cinema__svg"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="var(--c-maroon-3)" />
          <stop offset="52%"  stopColor="var(--c-maroon-2)" />
          <stop offset="100%" stopColor="var(--c-maroon)" />
        </linearGradient>
        <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="var(--c-gold-soft)" />
          <stop offset="60%"  stopColor="var(--c-gold)" />
          <stop offset="100%" stopColor="var(--c-gold)" stopOpacity="0" />
        </radialGradient>
        <pattern id="jaaliPattern" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="var(--c-maroon-3)" />
          <path d="M40 0 L80 40 L40 80 L0 40 Z" fill="none" stroke="var(--c-gold)" strokeWidth="1.5" opacity="0.55" />
          <path d="M40 0 V80 M0 40 H80" stroke="var(--c-gold)" strokeWidth="1" opacity="0.32" />
          <circle cx="40" cy="40" r="7" fill="none" stroke="var(--c-gold)" strokeWidth="1" opacity="0.5" />
        </pattern>

        {/* Premium Vertical Metallic Gold Gradient */}
        <linearGradient id="goldTextGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFEEC8" />
          <stop offset="45%" stopColor="#DFB15B" />
          <stop offset="100%" stopColor="#96712F" />
        </linearGradient>

        {/* Soft glow filter for the curtain text */}
        <filter id="textGlow" x="-25%" y="-35%" width="150%" height="170%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur" />
          <feFlood floodColor="#0F0906" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="shadow" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="shadow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {!videoActive && (
        <>
          <rect width="1600" height="900" fill="url(#skyGrad)" />

          <circle cx="800" cy={sunY} r="150" fill="url(#sunGrad)" />
          <circle cx="800" cy={sunY} r="58"  fill="var(--c-gold-soft)" />

          <g transform={`translate(${skylineShift} 0)`} opacity="0.75">
            <path
              d="M-50,640 L60,640 Q110,560 160,640 L300,640 Q345,545 390,640 L1210,640 Q1255,545 1300,640 L1440,640 Q1490,560 1540,640 L1650,640 L1650,900 L-50,900 Z"
              fill="var(--c-maroon-2)"
            />
          </g>

          <g transform={`translate(800 650) scale(${facadeScale}) translate(-800 -650)`}>
            <rect x="220" y="380" width="1160" height="520" fill="var(--c-maroon)" />
            <rect x="220" y="368" width="1160" height="14"  fill="var(--c-gold)" opacity="0.8" />
            {chhatris}
            <g transform="translate(630 470) scale(1.15)">
              <path d={ARCH_PATH_PX} fill="var(--c-maroon-3)" stroke="var(--c-gold)" strokeWidth="3" />
            </g>
            {windows}
          </g>
        </>
      )}

      {/* ── LEFT CURTAIN — "SOMA" (first half of name) ── */}
      <g transform={`translate(${-curtainShift} 0)`}>
        <rect x="0" y="0" width="800" height="900" fill="url(#jaaliPattern)" />

        {/* Hotel name — first half, right-aligned toward the seam */}
        <text
          x="798"
          y="420"
          textAnchor="end"
          fontFamily={TITLE_FONT}
          fontSize="120"
          fontWeight="600"
          letterSpacing="4"
          fill="url(#goldTextGrad)"
          stroke="#FFEEC8"
          strokeWidth="0.8"
          filter="url(#textGlow)"
        >
          {nameLeft}
        </text>

        {/* Thin gold rule below the name, extending left from seam */}
        <line
          x1={800 - LINE_REACH}
          y1="450"
          x2="790"
          y2="450"
          stroke="url(#goldTextGrad)"
          strokeWidth="2"
        />

        {/* Location caption */}
        <text
          x="790"
          y="488"
          textAnchor="end"
          fontFamily={LABEL_FONT}
          fontSize="20"
          fontWeight="500"
          letterSpacing="8"
          fill={MID_GOLD}
          filter="url(#textGlow)"
        >
          JAIPUR
        </text>
      </g>

      {/* ── RIGHT CURTAIN — "VILAS" (second half of name) ── */}
      <g transform={`translate(${curtainShift} 0)`}>
        <rect x="800" y="0" width="800" height="900" fill="url(#jaaliPattern)" />

        {/* Hotel name — second half, left-aligned from the seam */}
        <text
          x="802"
          y="420"
          textAnchor="start"
          fontFamily={TITLE_FONT}
          fontSize="120"
          fontWeight="600"
          letterSpacing="4"
          fill="url(#goldTextGrad)"
          stroke="#FFEEC8"
          strokeWidth="0.8"
          filter="url(#textGlow)"
        >
          {nameRight}
        </text>

        {/* Thin gold rule below the name, extending right from seam */}
        <line
          x1="810"
          y1="450"
          x2={800 + LINE_REACH}
          y2="450"
          stroke="url(#goldTextGrad)"
          strokeWidth="2"
        />

        {/* Location caption */}
        <text
          x="810"
          y="488"
          textAnchor="start"
          fontFamily={LABEL_FONT}
          fontSize="20"
          fontWeight="500"
          letterSpacing="8"
          fill={MID_GOLD}
          filter="url(#textGlow)"
        >
          RAJASTHAN
        </text>
      </g>
    </svg>
  )
}

