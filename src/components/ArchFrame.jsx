import { useId } from 'react'

// A cusped, three-foil "jharokha" arch — the recurring portal shape
// used to frame photography throughout the site.
// Normalised (objectBoundingBox, 0–1) for the clip-path…
export const ARCH_PATH = 'M0.0333,0.9737 L0.0333,0.4868 C0.0333,0.4079 0.1167,0.3947 0.1167,0.3158 C0.1167,0.25 0.2333,0.2421 0.2333,0.1632 C0.2333,0.0921 0.3667,0.1 0.5,0.0263 C0.6333,0.1 0.7667,0.0921 0.7667,0.1632 C0.7667,0.2421 0.8833,0.25 0.8833,0.3158 C0.8833,0.3947 0.9667,0.4079 0.9667,0.4868 L0.9667,0.9737 Z'

// …and the same shape in a 300×380 viewBox, for the drawn gold outline.
export const ARCH_PATH_PX = 'M10,370 L10,185 C10,155 35,150 35,120 C35,95 70,92 70,62 C70,35 110,38 150,10 C190,38 230,35 230,62 C230,92 265,95 265,120 C265,150 290,155 290,185 L290,370 Z'

/**
 * ArchFrame — clips its children (typically an <img>) into the
 * jharokha-arch silhouette and draws a fine gold outline over it.
 */
export default function ArchFrame({ children, className = '' }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '')
  const clipId = `arch-clip-${raw}`

  return (
    <div className={`arch-frame ${className}`}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={ARCH_PATH} />
          </clipPath>
        </defs>
      </svg>
      <div className="arch-frame__media" style={{ clipPath: `url(#${clipId})` }}>
        {children}
      </div>
      <svg
        className="arch-frame__border"
        viewBox="0 0 300 380"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={ARCH_PATH_PX} />
      </svg>
    </div>
  )
}
