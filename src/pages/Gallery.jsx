import PageHero from '../components/PageHero'
import PalacePlate from '../components/PalacePlate'
import Reveal from '../components/Reveal'
import {
  IconBathtub,
  IconGym,
  IconLeaf,
  IconPool,
  IconRoomService,
  IconSparkle
} from '../components/icons'
import { galleryCategories } from '../data/hotelData'

const TONES = {
  facade: 'maroon',
  pool: 'teal',
  deluxe: 'sand',
  superdeluxe: 'gold',
  suite: 'maroon',
  somavilassuite: 'teal',
  courtyard: 'sand',
  gym: 'maroon',
  dining: 'gold'
}

const ICONS = {
  facade: IconSparkle,
  pool: IconPool,
  deluxe: IconBathtub,
  superdeluxe: IconBathtub,
  suite: IconBathtub,
  somavilassuite: IconSparkle,
  courtyard: IconLeaf,
  gym: IconGym,
  dining: IconRoomService
}

const IMAGES = {
  facade: '/images/facade.jpg',
  pool: '/images/pool.jpg',
  deluxe: '/images/room-deluxe.jpg',
  superdeluxe: '/images/room-superdeluxe.jpg',
  suite: '/images/room-suite.jpg',
  somavilassuite: '/images/room-somavilas.jpg',
  courtyard: '/images/courtyard.jpg',
  gym: '/images/gym.jpg',
  dining: '/images/dining.jpg'
}

// Grid layout: some tiles span 2 rows for editorial rhythm
const TALL_KEYS = new Set(['facade', 'superdeluxe', 'dining'])

// Decorative SVG palace element rendered behind each tile
function TilePattern({ tone }) {
  const stroke = tone === 'sand' ? '#6f1a2c' : '#c79a4b'
  return (
    <svg
      className="gallery-tile__pattern"
      viewBox="0 0 300 380"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path
        d="M10,370 L10,185 C10,155 35,150 35,120 C35,95 70,92 70,62 C70,35 110,38 150,10 C190,38 230,35 230,62 C230,92 265,95 265,120 C265,150 290,155 290,185 L290,370 Z"
        fill="none"
        stroke={stroke}
        strokeWidth="6"
        opacity="0.45"
      />
      <circle cx="150" cy="120" r="28" fill="none" stroke={stroke} strokeWidth="3" opacity="0.3" />
      <path d="M120 120 H180 M150 90 V150" stroke={stroke} strokeWidth="2" opacity="0.3" />
    </svg>
  )
}

export default function Gallery() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        title="114 Photographs of Somavilas"
        lede="An edited selection from the property's full photo archive — the facade, suites, infinity pool, courtyard garden, gym and dining."
      />

      <section className="section section--sand">
        <div className="container">
          {/* Notice about live photography */}
          <Reveal>
            <div style={{
              padding: '18px 24px',
              borderLeft: '2px solid var(--c-gold)',
              background: 'var(--c-sand-deep)',
              marginBottom: 48,
              maxWidth: 680
            }}>
              <p style={{ fontSize: '0.88rem', color: '#5b4a3c', fontWeight: 300 }}>
                <strong style={{ fontFamily: 'var(--font-label)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', display: 'block', marginBottom: 6, color: 'var(--c-maroon)' }}>
                  Image Placeholder Notice
                </strong>
                These tiles hold the gallery structure for all {galleryCategories.reduce((s, c) => s + c.count, 0)} photographs in the Somavilas archive. Replace each{' '}
                <code style={{ fontFamily: 'monospace', fontSize: '0.85em', background: 'rgba(0,0,0,0.06)', padding: '2px 5px' }}>
                  PalacePlate
                </code>{' '}
                with an{' '}
                <code style={{ fontFamily: 'monospace', fontSize: '0.85em', background: 'rgba(0,0,0,0.06)', padding: '2px 5px' }}>
                  &lt;img&gt;
                </code>{' '}
                tag (or a Higgsfield-generated image) and the layout, hover states and labels carry across automatically.
              </p>
            </div>
          </Reveal>

          <div className="gallery-grid">
            {galleryCategories.map((cat, i) => {
              const Icon = ICONS[cat.key] || IconSparkle
              const tone = TONES[cat.key] || 'maroon'
              const tall = TALL_KEYS.has(cat.key)
              return (
                <Reveal
                  key={cat.key}
                  delay={(i % 4) + 1}
                  className={`gallery-tile${tall ? ' tall' : ''}`}
                >
                  <PalacePlate tone={tone} Icon={Icon} src={IMAGES[cat.key]} />
                  <TilePattern tone={tone} />
                  <div className="gallery-tile__label">
                    <strong>{cat.label}</strong>
                    <span>{cat.count} photographs</span>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Divider */}
      <section className="section section--maroon" style={{ padding: '56px 0' }}>
        <div className="grain" />
        <div className="jaali-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="rule" style={{ marginBottom: 36 }}><span className="rule__mark" /></div>
          <div className="cta-band">
            <Reveal>
              <span className="eyebrow center">Liked What You Saw?</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="display-3" style={{ textAlign: 'center', maxWidth: '26ch' }}>
                Every one of those 114 photographs is available for review at the property.
              </h2>
            </Reveal>
            <Reveal delay={2} className="cta-band__actions">
              <a href="/rooms" className="btn btn--gold">Explore Rooms</a>
              <a href="/contact" className="btn btn--outline-light">Plan a Visit</a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
