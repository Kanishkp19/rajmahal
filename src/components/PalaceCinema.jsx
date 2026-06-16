import { ARCH_PATH_PX } from './ArchFrame'

/**
 * PalaceCinema — a single illustrated scene (viewBox 1600×900) built from
 * sky, a distant chhatri skyline, the Rajmahal facade (with a grid of
 * jharokha windows), and two foreground "jaali" lattice shutters.
 *
 * `progress` is 0–1, driven by scroll position in <ScrollCinema>:
 *  - the sun rises
 *  - the skyline drifts (slow parallax)
 *  - the facade slowly pushes in (scale)
 *  - the jaali shutters slide open, revealing the palace
 */
export default function PalaceCinema({ progress = 0, videoActive = false }) {
  const p = Math.min(Math.max(progress, 0), 1)

  const sunY = 760 - p * 430
  const skylineShift = (p - 0.5) * -60
  const facadeScale = 1 + p * 0.16
  const curtainShift = p * 880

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
          <stop offset="0%" stopColor="var(--c-maroon-3)" />
          <stop offset="52%" stopColor="var(--c-maroon-2)" />
          <stop offset="100%" stopColor="var(--c-maroon)" />
        </linearGradient>
        <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--c-gold-soft)" />
          <stop offset="60%" stopColor="var(--c-gold)" />
          <stop offset="100%" stopColor="var(--c-gold)" stopOpacity="0" />
        </radialGradient>
        <pattern id="jaaliPattern" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="var(--c-maroon-3)" />
          <path d="M40 0 L80 40 L40 80 L0 40 Z" fill="none" stroke="var(--c-gold)" strokeWidth="1.5" opacity="0.55" />
          <path d="M40 0 V80 M0 40 H80" stroke="var(--c-gold)" strokeWidth="1" opacity="0.32" />
          <circle cx="40" cy="40" r="7" fill="none" stroke="var(--c-gold)" strokeWidth="1" opacity="0.5" />
        </pattern>
      </defs>

      {!videoActive && (
        <>
          <rect width="1600" height="900" fill="url(#skyGrad)" />

          <circle cx="800" cy={sunY} r="150" fill="url(#sunGrad)" />
          <circle cx="800" cy={sunY} r="58" fill="var(--c-gold-soft)" />

          <g transform={`translate(${skylineShift} 0)`} opacity="0.75">
            <path
              d="M-50,640 L60,640 Q110,560 160,640 L300,640 Q345,545 390,640 L1210,640 Q1255,545 1300,640 L1440,640 Q1490,560 1540,640 L1650,640 L1650,900 L-50,900 Z"
              fill="var(--c-maroon-2)"
            />
          </g>

          <g transform={`translate(800 650) scale(${facadeScale}) translate(-800 -650)`}>
            <rect x="220" y="380" width="1160" height="520" fill="var(--c-maroon)" />
            <rect x="220" y="368" width="1160" height="14" fill="var(--c-gold)" opacity="0.8" />
            {chhatris}
            <g transform="translate(630 470) scale(1.15)">
              <path d={ARCH_PATH_PX} fill="var(--c-maroon-3)" stroke="var(--c-gold)" strokeWidth="3" />
            </g>
            {windows}
          </g>
        </>
      )}

      <rect x="0" y="0" width="820" height="900" fill="url(#jaaliPattern)" transform={`translate(${-curtainShift} 0)`} />
      <rect x="780" y="0" width="820" height="900" fill="url(#jaaliPattern)" transform={`translate(${curtainShift} 0)`} />
    </svg>
  )
}
