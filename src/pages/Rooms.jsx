import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import RoomCard from '../components/RoomCard'
import { IconClock, IconSparkle } from '../components/icons'
import { hotel, rooms } from '../data/hotelData'

export default function Rooms() {
  return (
    <>
      <PageHero
        crumb="Rooms & Suites"
        title="Four Categories, One Standard of Quiet"
        lede="Every room at Somavilas is air-conditioned, Wi-Fi-enabled and serviced around the clock. Rates are per night, room-only and non-refundable, inclusive of taxes and fees."
      />

      <section className="section section--sand">
        <div className="container">
          <div className="rooms-grid">
            {rooms.map((room, i) => (
              <RoomCard room={room} delay={(i % 4) + 1} key={room.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--panel">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Good to Know</span>
              <h2 className="display-2">Booking &amp; Stay Policies</h2>
            </Reveal>
          </div>
          <div className="amenities-grid">
            <Reveal as="div" delay={1} className="amenity-card">
              <IconClock className="amenity-card__icon" />
              <h3>Check-In &amp; Check-Out</h3>
              <p>Check-in from {hotel.checkIn}, check-out by {hotel.checkOut}. Early check-in from 9 AM can be arranged for an additional charge — confirm at the time of booking.</p>
            </Reveal>
            <Reveal as="div" delay={2} className="amenity-card">
              <IconSparkle className="amenity-card__icon" />
              <h3>Room Only, Non-Refundable</h3>
              <p>All four room categories are booked on a room-only, non-refundable basis. Mineral water in-room is available on request for an additional charge.</p>
            </Reveal>
            <Reveal as="div" delay={3} className="amenity-card">
              <IconSparkle className="amenity-card__icon" />
              <h3>No-Cost EMI</h3>
              <p>No-cost EMI is available on KOTAK Bank credit cards, with an instant discount applied at checkout. Ask our team for the current offer on your room.</p>
            </Reveal>
            <Reveal as="div" delay={4} className="amenity-card">
              <IconSparkle className="amenity-card__icon" />
              <h3>Super Deluxe Balcony Upgrade</h3>
              <p>Guests in the Super Deluxe Room may upgrade to a room with a private balcony for an additional Rs. 290 per night, subject to availability at check-in.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--maroon">
        <div className="grain" />
        <div className="jaali-overlay" />
        <div className="container cta-band" style={{ position: 'relative', zIndex: 2 }}>
          <Reveal>
            <span className="eyebrow center">Reserve Your Room</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="display-2" style={{ maxWidth: '22ch', textAlign: 'center' }}>
              Ready to Book? Get in Touch.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="lede" style={{ margin: '0 auto', textAlign: 'center' }}>
              Call or write to our reservations team to confirm your dates, room category and any additional arrangements.
            </p>
          </Reveal>
          <Reveal delay={3} className="cta-band__actions">
            <a href="/contact" className="btn btn--gold">Contact Reservations</a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
