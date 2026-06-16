import { useEffect, useRef, useState } from 'react'
import PalaceCinema from './PalaceCinema'
import { hotel } from '../data/hotelData'

// Smooth 0→1 ramp between two progress values.
function ramp(p, a, b) {
  if (a === b) return p >= b ? 1 : 0
  return Math.min(Math.max((p - a) / (b - a), 0), 1)
}

/**
 * ScrollCinema — a tall (340vh) hero. A sticky 100vh "stage" stays
 * pinned while the user scrolls through it; scroll position (0–1) drives
 * the palace illustration (sun rising, shutters opening, facade pushing
 * in) and three staggered text passages.
 *
 * Optional `videoSrc`: if supplied, a <video> is scrubbed via
 * `currentTime = progress * duration` instead of (or behind) the SVG
 * illustration — e.g. once a Higgsfield-generated establishing shot of
 * Rajmahal is available. Falls back to the illustration if the video
 * fails to load.
 */
export default function ScrollCinema({ videoSrc }) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [videoReady, setVideoReady] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  useEffect(() => {
    let raf = null

    const update = () => {
      raf = null
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const scrolled = -rect.top
      const p = total > 0 ? Math.min(Math.max(scrolled / total, 0), 1) : 0
      setProgress(p)

      const video = videoRef.current
      if (videoSrc && video && video.duration) {
        video.currentTime = p * video.duration
      }
    }

    const onScroll = () => {
      if (raf == null) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [videoSrc])

  const p = progress

  // Three staggered text passages, cross-faded by scroll progress.
  const stage0 = 1 - ramp(p, 0.18, 0.3)
  const stage1 = ramp(p, 0.22, 0.34) * (1 - ramp(p, 0.58, 0.7))
  const stage2 = ramp(p, 0.64, 0.8)
  const hint = 1 - ramp(p, 0, 0.05)

  const showVideo = Boolean(videoSrc) && !videoFailed
  const showSvg = !showVideo || !videoReady

  return (
    <div className="cinema" ref={containerRef}>
      <div className="cinema__stage">
        {showVideo && (
          <video
            ref={videoRef}
            className="cinema__video"
            src={videoSrc}
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            style={{ opacity: videoReady ? 1 : 0 }}
            aria-hidden="true"
          />
        )}
        <PalaceCinema progress={p} videoActive={showVideo && videoReady} />

        <div className="cinema__scrim" />

        <div className="cinema__content">
          <div
            style={{
              position: 'absolute',
              opacity: stage0,
              transform: `translateY(${(1 - stage0) * 22}px)`,
              transition: 'opacity 200ms linear',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 22,
            }}
          >
            <span className="cinema__eyebrow">{hotel.city} &middot; {hotel.region.split(',')[1]?.trim() || 'Rajasthan'}</span>
            <h1 className="cinema__title">{hotel.name}</h1>
            <p className="cinema__sub">{hotel.unitOf}</p>
          </div>

          <div
            style={{
              position: 'absolute',
              opacity: stage1,
              transform: `translateY(${(1 - stage1) * 22}px)`,
              transition: 'opacity 200ms linear',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 22,
              maxWidth: '18ch',
            }}
          >
            <span className="cinema__eyebrow">{hotel.tagline}</span>
            <h2 className="cinema__title" style={{ fontSize: 'clamp(2.4rem, 7vw, 5.2rem)' }}>
              Suites, Stillness &amp; an Infinity Pool
            </h2>
            <p className="cinema__sub">Set on the Suratgarh–Badopal Road, Sri Ganganagar</p>
          </div>

          <div
            style={{
              position: 'absolute',
              opacity: stage2,
              transform: `translateY(${(1 - stage2) * 22}px)`,
              transition: 'opacity 200ms linear',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 26,
            }}
          >
            <span className="cinema__eyebrow">Four Room Types &middot; One Infinity Pool</span>
            <h2 className="cinema__title" style={{ fontSize: 'clamp(2.6rem, 7.5vw, 5.6rem)' }}>
              Your Stay Begins Here
            </h2>
            <a href="/rooms" className="btn btn--gold">View Rooms &amp; Suites</a>
          </div>
        </div>

        <div className="cinema__scrollhint" style={{ opacity: hint }}>
          <span>Scroll to Enter</span>
          <div className="cinema__scrollline" />
        </div>
      </div>
    </div>
  )
}
