import ArchFrame from '../components/ArchFrame'
import PalacePlate from '../components/PalacePlate'
import Reveal from '../components/Reveal'
import RoomCard from '../components/RoomCard'
import ScrollCinema from '../components/ScrollCinema'
import { IconGym, IconPool, IconRoomService } from '../components/icons'
import { highlightAmenities, rooms } from '../data/hotelData'

const stripIcons = { pool: IconPool, gym: IconGym, service: IconRoomService }

export default function Home() {
  return (
    <>
      {/* To use a generated establishing shot instead of the illustration,
          drop the file in /public and pass it here, e.g.
          <ScrollCinema videoSrc="/hero.mp4" /> */}
      <ScrollCinema videoSrc="/hero.mp4" />

      {/* ---- Introduction ---- */}
      <section className="section section--sand">
        <div className="container intro">
          <Reveal>
            <ArchFrame>
              <PalacePlate tone="maroon" label="The Facade" src="/images/facade.jpg" />
            </ArchFrame>
          </Reveal>

          <Reveal delay={1} className="intro__copy">
            <span className="eyebrow">Our Story</span>
            <h2 className="display-2">
              A Palace Address<br />on the <em>Suratgarh Road</em>
            </h2>
            <p className="lede">
              Rajmahal stands where the city of Suratgarh gives way to open Thar
              countryside — a property built in the language of Rajasthani
              palace architecture, with sandstone tones, jharokha windows and
              a long infinity pool at its centre.
            </p>
            <p className="body-text">
              Operated as a unit of Thakurji Baraat Ghar, Rajmahal pairs four
              distinct room categories — from the Deluxe Room to the
              800 sq.ft Rajmahal Suite — with the kind of unhurried service
              that makes a long road trip across Rajasthan feel like an
              occasion. Wi-Fi, air conditioning and round-the-clock room
              service run through every category; the infinity pool and
              gym are open to every guest.
            </p>
            <div className="intro__stats">
              <div>
                <span className="stat__num">04</span>
                <span className="stat__label">Room Categories</span>
              </div>
              <div>
                <span className="stat__num">114</span>
                <span className="stat__label">Property Photographs</span>
              </div>
              <div>
                <span className="stat__num">3 KM</span>
                <span className="stat__label">To Suratgarh Junction</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Highlight amenities strip ---- */}
      <section className="section--deep" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="grain" />
        <div className="jaali-overlay" />
        <div className="strip" style={{ position: 'relative', zIndex: 2 }}>
          {highlightAmenities.map((item, i) => {
            const Icon = stripIcons[item.key]
            return (
              <Reveal as="div" delay={i + 1} key={item.key} className="strip__item">
                <Icon className="strip__icon" aria-hidden="true" />
                <h3>{item.name}</h3>
                <p className="body-text">{item.description}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ---- Featured rooms ---- */}
      <section className="section section--sand">
        <div className="container">
          <div className="section-head row">
            <Reveal>
              <span className="eyebrow">Rooms &amp; Suites</span>
              <h2 className="display-2">Four Ways to<br />Stay at Rajmahal</h2>
            </Reveal>
            <Reveal delay={1}>
              <p className="lede" style={{ maxWidth: '34ch' }}>
                From a garden-facing Deluxe Room to the five-bedroom Rajmahal
                Suite — every category is room-only, climate controlled, and
                a short walk from the pool deck.
              </p>
            </Reveal>
          </div>

          <div className="rooms-grid">
            {rooms.map((room, i) => <RoomCard room={room} delay={(i % 4) + 1} key={room.id} />)}
          </div>

          <Reveal style={{ marginTop: 56, textAlign: 'center' }}>
            <a href="/rooms" className="btn btn--outline">View All Rooms &amp; Rates</a>
          </Reveal>
        </div>
      </section>

      {/* ---- CTA / location teaser ---- */}
      <section className="section section--maroon">
        <div className="grain" />
        <div className="jaali-overlay" />
        <div className="container cta-band" style={{ position: 'relative', zIndex: 2 }}>
          <Reveal>
            <span className="eyebrow center">Plan Your Stay</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="display-2" style={{ maxWidth: '20ch' }}>
              Three Kilometres from Suratgarh Junction —<br />A World Away from the Highway
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="lede" style={{ margin: '0 auto' }}>
              Khasra No. 227/8, Suratgarh to Badopal Road, Sri Ganganagar,
              Rajasthan – 335804. Early check-in, airport transfers and
              long-stay rates can be arranged on request.
            </p>
          </Reveal>
          <Reveal delay={3} className="cta-band__actions">
            <a href="/contact" className="btn btn--gold">Enquire &amp; Book</a>
            <a href="/gallery" className="btn btn--outline-light">View the Gallery</a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
