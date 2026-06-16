import ArchFrame from '../components/ArchFrame'
import PageHero from '../components/PageHero'
import PalacePlate from '../components/PalacePlate'
import Reveal from '../components/Reveal'
import {
  IconBathtub,
  IconCar,
  IconClock,
  IconDroplet,
  IconGym,
  IconLeaf,
  IconPool,
  IconRoomService,
  IconSafe,
  IconSparkle,
  IconWifi
} from '../components/icons'
import { allAmenities } from '../data/hotelData'

const iconMap = {
  pool: IconPool,
  gym: IconGym,
  service: IconRoomService,
  wifi: IconWifi,
  ac: IconSparkle,
  safe: IconSafe,
  bathtub: IconBathtub,
  water: IconDroplet,
  toiletries: IconDroplet,
  checkin: IconClock,
  garden: IconLeaf,
  parking: IconCar
}

export default function Amenities() {
  return (
    <>
      <PageHero
        crumb="Amenities"
        title="Everything That Makes a Stay Feel Complete"
        lede="From the infinity pool to the in-room electronic safe — a full account of what you find at Rajmahal, across every category of room."
      />

      {/* Full amenities grid */}
      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">At a Glance</span>
              <h2 className="display-2">All Facilities</h2>
            </Reveal>
          </div>
          <div className="amenities-grid">
            {allAmenities.map((item, i) => {
              const Icon = iconMap[item.key] || IconSparkle
              return (
                <Reveal as="div" key={item.key} delay={(i % 3) + 1} className="amenity-card">
                  <Icon className="amenity-card__icon" />
                  <h3 dangerouslySetInnerHTML={{ __html: item.title }} />
                  <p>{item.copy}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Infinity Pool feature */}
      <section className="section section--deep">
        <div className="grain" />
        <div className="jaali-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="feature-split">
            <Reveal>
              <ArchFrame>
                <PalacePlate tone="teal" Icon={IconPool} label="Infinity Swimming Pool" src="/images/pool.jpg" />
              </ArchFrame>
            </Reveal>
            <Reveal delay={1} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <span className="eyebrow">The Signature Amenity</span>
              <h2 className="display-2" style={{ color: 'var(--c-ivory)' }}>
                The Infinity Pool
              </h2>
              <p className="lede">
                At the heart of Rajmahal is a long, mirror-still infinity pool —
                framed by the palace on one side and open Rajasthani sky on
                three others. Open to all guests from sunrise to last light.
              </p>
              <p className="body-text">
                The pool deck is lined with sandstone-toned sun loungers and
                shaded seating. After dark it is lit from below, reflecting the
                chhatri skyline of the property. Morning swims, golden-hour
                cocktails, evening quiet — the pool works at every hour.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gym + Room Service two-up */}
      <section className="section section--panel">
        <div className="container">
          <div className="feature-split reverse">
            <Reveal delay={1} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <span className="eyebrow">Fitness &amp; Dining In</span>
              <h2 className="display-2">The Gym &amp; Room Service</h2>
              <p className="lede">
                A compact, well-equipped fitness room for early risers — and
                a 24-hour in-room dining service for those who prefer not to
                leave the suite.
              </p>
              <p className="body-text">
                The gym is open to all guests; equipment runs to cardio machines,
                free weights and a stretching area. Room service runs the full
                clock — breakfast on a garden-view balcony, a late dinner, or
                just a pot of chai brought to your door at midnight.
              </p>
            </Reveal>
            <Reveal>
              <div style={{ display: 'grid', gap: 20, gridTemplateColumns: '1fr 1fr' }}>
                <ArchFrame>
                  <PalacePlate tone="maroon" Icon={IconGym} label="Fitness Room" src="/images/gym.jpg" />
                </ArchFrame>
                <ArchFrame style={{ marginTop: 40 }}>
                  <PalacePlate tone="gold" Icon={IconRoomService} label="Room Service" src="/images/dining.jpg" />
                </ArchFrame>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--maroon">
        <div className="grain" />
        <div className="jaali-overlay" />
        <div className="container cta-band" style={{ position: 'relative', zIndex: 2 }}>
          <Reveal>
            <span className="eyebrow center">Plan Your Stay</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="display-2" style={{ textAlign: 'center', maxWidth: '22ch' }}>
              All of This is Waiting for You in Suratgarh.
            </h2>
          </Reveal>
          <Reveal delay={2} className="cta-band__actions">
            <a href="/rooms" className="btn btn--gold">Browse Rooms &amp; Suites</a>
            <a href="/contact" className="btn btn--outline-light">Enquire About a Stay</a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
