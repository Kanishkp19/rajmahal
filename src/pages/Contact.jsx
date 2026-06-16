import { useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { IconCompass, IconMail, IconMapPin, IconPhone, IconTrain } from '../components/icons'
import { hotel, transit } from '../data/hotelData'

function EnquiryForm() {
  const [values, setValues] = useState({
    name: '', email: '', phone: '', checkin: '', checkout: '',
    guests: '1', room: '', requests: ''
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!values.name.trim()) errs.name = 'Please enter your full name.'
    if (!values.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'A valid email address is required.'
    if (!values.checkin) errs.checkin = 'Please select your check-in date.'
    if (!values.guests) errs.guests = 'Please select the number of guests.'
    return errs
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStatus('loading')
    // Simulated send — wire to Formspree / your backend here
    setTimeout(() => setStatus('success'), 1400)
  }

  if (status === 'success') {
    return (
      <div style={{
        padding: '56px 0',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 18
      }}>
        <div style={{
          width: 56, height: 56,
          border: '2px solid var(--c-gold)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.5rem', color: 'var(--c-gold)'
        }}>&#10003;</div>
        <h3 style={{ color: 'var(--c-ivory)', fontFamily: 'var(--font-display)', fontSize: '1.6rem' }}>
          Enquiry Received
        </h3>
        <p style={{ color: 'var(--c-ivory-dim)', fontWeight: 300, maxWidth: '38ch', fontSize: '0.95rem' }}>
          Thank you, {values.name.split(' ')[0]}. Our reservations team will write to{' '}
          <strong>{values.email}</strong> within 24 hours to confirm availability and
          discuss your stay.
        </p>
      </div>
    )
  }

  const Field = ({ id, label, error, children }) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <span style={{ fontSize: '0.74rem', color: '#d08080', marginTop: 4 }}>{error}</span>
      )}
    </div>
  )

  const today = new Date().toISOString().split('T')[0]

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="form__row two">
        <Field id="name" label="Full Name" error={errors.name}>
          <input id="name" type="text" placeholder="Aarav Sharma" value={values.name} onChange={set('name')} />
        </Field>
        <Field id="email" label="Email Address" error={errors.email}>
          <input id="email" type="email" placeholder="aarav@example.com" value={values.email} onChange={set('email')} />
        </Field>
      </div>

      <div className="form__row two">
        <Field id="phone" label="Phone (Optional)" error={errors.phone}>
          <input id="phone" type="tel" placeholder="+91 98XXX XXXXX" value={values.phone} onChange={set('phone')} />
        </Field>
        <Field id="guests" label="Number of Guests" error={errors.guests}>
          <select id="guests" value={values.guests} onChange={set('guests')}>
            {[1,2,3,4,5,6,7,8,9,'10+'].map(n => <option key={n} value={n}>{n} Guest{n !== 1 ? 's' : ''}</option>)}
          </select>
        </Field>
      </div>

      <div className="form__row two">
        <Field id="checkin" label="Check-In Date" error={errors.checkin}>
          <input id="checkin" type="date" min={today} value={values.checkin} onChange={set('checkin')} />
        </Field>
        <Field id="checkout" label="Check-Out Date" error={errors.checkout}>
          <input id="checkout" type="date" min={values.checkin || today} value={values.checkout} onChange={set('checkout')} />
        </Field>
      </div>

      <Field id="room" label="Preferred Room (Optional)">
        <select id="room" value={values.room} onChange={set('room')}>
          <option value="">No preference</option>
          <option value="deluxe">Deluxe Room — Garden View · ₹3,360/night</option>
          <option value="super-deluxe">Super Deluxe Room — City View · ₹3,720/night</option>
          <option value="suite">Suite Room — City View · ₹4,300/night</option>
          <option value="rajmahal-suite">Rajmahal Suite — Bay View · ₹4,500/night</option>
        </select>
      </Field>

      <Field id="requests" label="Special Requests (Optional)">
        <textarea
          id="requests"
          placeholder="Early check-in, airport transfer, anniversary arrangement..."
          value={values.requests}
          onChange={set('requests')}
        />
      </Field>

      <p className="form__note">
        This form sends a direct enquiry to our reservations team. All rates shown are
        room-only, non-refundable per night including applicable taxes and fees.
      </p>

      <button
        type="submit"
        className="btn btn--gold"
        style={{ alignSelf: 'flex-start' }}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Sending…' : 'Send Enquiry'}
      </button>
    </form>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero
        crumb="Location & Contact"
        title="Find Us in Suratgarh, Rajasthan"
        lede="We are on the Suratgarh to Badopal Road, three kilometres from Suratgarh Junction — write or call to plan your stay."
      />

      <section className="section section--maroon">
        <div className="grain" />
        <div className="jaali-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="contact-grid">

            {/* Left — info + map */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
              <Reveal>
                <div className="info-list">
                  <div className="info-row">
                    <IconMapPin className="info-row__icon" />
                    <div>
                      <h4>Address</h4>
                      <p>{hotel.address}</p>
                    </div>
                  </div>
                  <div className="info-row">
                    <IconPhone className="info-row__icon" />
                    <div>
                      <h4>Phone</h4>
                      <p><a href={`tel:${hotel.phone.replace(/\s/g, '')}`}>{hotel.phone}</a></p>
                    </div>
                  </div>
                  <div className="info-row">
                    <IconMail className="info-row__icon" />
                    <div>
                      <h4>Email</h4>
                      <p><a href={`mailto:${hotel.email}`}>{hotel.email}</a></p>
                    </div>
                  </div>
                  <div className="info-row">
                    <IconCompass className="info-row__icon" />
                    <div>
                      <h4>Check-In / Check-Out</h4>
                      <p>Check-in: {hotel.checkIn} &nbsp;·&nbsp; Check-out: {hotel.checkOut}</p>
                      <p style={{ marginTop: 6 }}>{hotel.earlyCheckIn}</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={1}>
                <div className="map-frame">
                  <iframe
                    src={hotel.mapsEmbedUrl}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Rajmahal location on Google Maps"
                  />
                </div>
              </Reveal>

              <Reveal delay={2}>
                <div>
                  <span className="eyebrow" style={{ marginBottom: 18, display: 'flex' }}>
                    Nearby Transit
                  </span>
                  <div className="transit-list">
                    {transit.map((t) => (
                      <div className="transit-row" key={t.name}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <IconTrain style={{ width: 18, height: 18, color: 'var(--c-gold)', flexShrink: 0 }} />
                          <strong>{t.name}</strong>
                        </span>
                        <span>{t.distance}</span>
                      </div>
                    ))}
                    <div className="transit-row">
                      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <IconMapPin style={{ width: 18, height: 18, color: 'var(--c-gold)', flexShrink: 0 }} />
                        <strong>Suratgarh City Centre</strong>
                      </span>
                      <span>~5 min by car</span>
                    </div>
                    <div className="transit-row">
                      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <IconCompass style={{ width: 18, height: 18, color: 'var(--c-gold)', flexShrink: 0 }} />
                        <strong>Sri Ganganagar</strong>
                      </span>
                      <span>~50 km</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right — enquiry form */}
            <Reveal delay={1}>
              <div className="on-dark" style={{
                background: 'rgba(56,12,21,0.55)',
                border: '1px solid rgba(199,154,75,0.28)',
                padding: 'clamp(28px, 4vw, 52px)',
                backdropFilter: 'blur(8px)'
              }}>
                <h2 className="display-3" style={{ marginBottom: 8 }}>Enquire &amp; Book</h2>
                <p style={{ fontSize: '0.92rem', fontWeight: 300, marginBottom: 36 }}>
                  Fill in your stay details and we will reply within 24 hours to confirm availability.
                </p>
                <EnquiryForm />
              </div>
            </Reveal>

          </div>
        </div>
      </section>
    </>
  )
}
