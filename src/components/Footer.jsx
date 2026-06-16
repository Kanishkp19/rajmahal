import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BrandMark from './BrandMark'
import { IconArrowUp, IconMail, IconMapPin, IconPhone } from './icons'
import { hotel, navLinks } from '../data/hotelData'

export function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      className={`totop${show ? ' show' : ''}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <IconArrowUp />
    </button>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="grain" />
      <div className="jaali-overlay" />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__brand-mark">
              <BrandMark />
              <span>
                <span className="footer__brand-name" style={{ display: 'block' }}>Rajmahal</span>
                <span className="footer__brand-sub">{hotel.unitOf}</span>
              </span>
            </div>
            <p style={{ fontSize: '0.92rem', fontWeight: 300 }}>
              A palace-style heritage stay on the Suratgarh–Badopal Road — suites, an
              infinity pool, and the quiet hospitality of the Thar.
            </p>
          </div>

          <div>
            <h5>Explore</h5>
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h5>Stay Details</h5>
            <ul>
              <li>Check-in — {hotel.checkIn}</li>
              <li>Check-out — {hotel.checkOut}</li>
              <li>Room Only · Non-Refundable</li>
              <li>Early check-in on request</li>
            </ul>
          </div>

          <div>
            <h5>Reach Us</h5>
            <ul>
              <li style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <IconMapPin style={{ width: 16, height: 16, color: 'var(--c-gold)', flexShrink: 0, marginTop: 3 }} />
                <span>{hotel.address}</span>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <IconPhone style={{ width: 16, height: 16, color: 'var(--c-gold)', flexShrink: 0 }} />
                <a href={`tel:${hotel.phone.replace(/\s/g, '')}`}>{hotel.phone}</a>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <IconMail style={{ width: 16, height: 16, color: 'var(--c-gold)', flexShrink: 0 }} />
                <a href={`mailto:${hotel.email}`}>{hotel.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Rajmahal — A Unit of Thakurji Baraat Ghar. Suratgarh, Rajasthan.</span>
          <span>Khasra No. 227/8, Suratgarh–Badopal Road, Sri Ganganagar — 335804</span>
        </div>
      </div>
      <BackToTop />
    </footer>
  )
}
