import { useEffect, useRef, useState } from 'react'
import PalaceCinema from './PalaceCinema'
import { hotel } from '../data/hotelData'

// Smooth 0→1 ramp between two scroll-progress values.
function ramp(p, a, b) {
  if (a === b) return p >= b ? 1 : 0
  return Math.min(Math.max((p - a) / (b - a), 0), 1)
}

/**
 * Curtains are fully off-screen when curtainShift (p * 1200) >= 800.
 * → p ≥ 800/1200 ≈ 0.667
 */
const CURTAINS_CLEAR = 800 / 1200   // ≈ 0.667

/**
 * ScrollCinema — 260vh tall scroll-driven hero.
 *
 * Phase 1 (p = 0 → CURTAINS_CLEAR):
 *   Jaali curtains slide open revealing the video.
 *   Hotel name + tagline are always visible.
 *
 * Phase 2 (p ≥ CURTAINS_CLEAR):
 *   Curtains gone. video.play() fires once. CTA buttons fade in.
 *
 * If videoSrc is omitted or fails to load the palace SVG is shown full-time.
 */
export default function ScrollCinema({ videoSrc }) {
  const containerRef       = useRef(null)
  const videoRef           = useRef(null)

  const [progress, setProgress]       = useState(0)
  const [videoReady, setVideoReady]   = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  /* ── Scroll listener ── */
  useEffect(() => {
    let raf = null

    const update = () => {
      raf = null
      const el = containerRef.current
      if (!el) return
      const rect  = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const scrolled = -rect.top
      const p = total > 0 ? Math.min(Math.max(scrolled / total, 0), 1) : 0
      setProgress(p)
    }

    const onScroll = () => {
      if (raf == null) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', update)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  /* ── Derived animation values ── */
  const p = progress
  const curtainsOpen = p >= CURTAINS_CLEAR

  /* ── Bidirectional video playback control ── */
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (curtainsOpen && videoReady) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [curtainsOpen, videoReady])

  // Scroll-hint arrow: visible at start, fades as user begins scrolling
  const hint = 1 - ramp(p, 0, 0.07)

  // Hero text block emerges once curtains are fully clear
  const heroOpacity = ramp(p, CURTAINS_CLEAR, CURTAINS_CLEAR + 0.12)

  // CTA buttons emerge shortly after the hero text
  const ctaOpacity  = ramp(p, CURTAINS_CLEAR + 0.08, CURTAINS_CLEAR + 0.20)

  const showVideo   = Boolean(videoSrc) && !videoFailed
  const videoVisible = showVideo && videoReady

  return (
    <div className="cinema" ref={containerRef}>
      <div className="cinema__stage">

        {/* ── Video — hidden until curtains clear ── */}
        {showVideo && (
          <video
            ref={videoRef}
            className="cinema__video"
            src={videoSrc}
            muted
            loop
            playsInline
            preload="auto"
            onLoadedMetadata={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            style={{
              opacity: videoVisible ? 1 : 0,
              transition: 'opacity 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            aria-hidden="true"
          />
        )}

        {/* ── Palace SVG illustration + curtains ── */}
        <PalaceCinema progress={p} videoActive={videoVisible} />

        {/* ── Dark scrim for text legibility ── */}
        <div className="cinema__scrim" />

        {/* ── Overlay text ── */}
        <div className="cinema__content">

          {/* Hotel name + tagline — visible from the very first frame */}
          <div
            className="cinema__hero-block"
            style={{
              opacity: heroOpacity,
              transform: `translateY(${(1 - heroOpacity) * 36}px)`,
              transition: 'opacity 750ms ease, transform 750ms ease',
            }}
          >
            <span className="cinema__eyebrow">
              {hotel.city}&ensp;&middot;&ensp;{hotel.region}
            </span>

            <h1 className="cinema__title">{hotel.name}</h1>

            <div className="cinema__rule-divider" aria-hidden="true" />

            <p className="cinema__tagline">{hotel.tagline}</p>

            <p className="cinema__unit">{hotel.unitOf}</p>
          </div>

          {/* CTA — surfaces after curtains fully open */}
          <div
            className="cinema__cta-block"
            style={{
              opacity: ctaOpacity,
              transform: `translateY(${(1 - ctaOpacity) * 28}px)`,
              transition: 'opacity 650ms ease, transform 650ms ease',
              pointerEvents: ctaOpacity > 0.25 ? 'auto' : 'none',
            }}
          >
            <a href="/rooms"   className="btn btn--gold">View Rooms &amp; Suites</a>
            <a href="/contact" className="btn btn--outline-light">Plan Your Stay</a>
          </div>

        </div>

        {/* ── Scroll hint ── */}
        <div className="cinema__scrollhint" style={{ opacity: hint }}>
          <span>Scroll to Enter</span>
          <div className="cinema__scrollline" />
        </div>

      </div>
    </div>
  )
}
