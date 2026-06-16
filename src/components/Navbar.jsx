import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import BrandMark from './BrandMark'
import { hotel, navLinks } from '../data/hotelData'

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [open, setOpen]           = useState(false)
  const [progress, setProgress]   = useState(0)   // 0-1 scroll progress
  const location = useLocation()
  const drawerRef = useRef(null)

  const solidFromStart = location.pathname !== '/'

  /* ---- scroll listeners ---- */
  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY
      setScrolled(sy > 60)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? Math.min(sy / total, 1) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ---- close on route change ---- */
  useEffect(() => { setOpen(false) }, [location.pathname])

  /* ---- body scroll lock ---- */
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
  }, [open])

  /* ---- trap focus in drawer ---- */
  useEffect(() => {
    if (!open || !drawerRef.current) return
    const el = drawerRef.current
    el.querySelector('a, button')?.focus()
  }, [open])

  const navClass = ['nav']
  if (scrolled)       navClass.push('scrolled')
  if (solidFromStart) navClass.push('solid')
  if (open)           navClass.push('drawer-open')

  return (
    <header className={navClass.join(' ')}>

      {/* ── Scroll progress bar ── */}
      <div className="nav__progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <div className="container nav__inner">

        {/* ── Brand ── */}
        <NavLink to="/" className="nav__brand" aria-label="Rajmahal — Home">
          <BrandMark className="nav__mark" />
          <span className="nav__brand-text">
            <span className="nav__brand-name">Rajmahal</span>
            <span className="nav__brand-sub">Thakurji Baraat Ghar · Suratgarh</span>
          </span>
        </NavLink>

        {/* ── Desktop links ── */}
        <nav className="nav__links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav__link${isActive ? ' active' : ''}`}
            >
              <span className="nav__link-inner">{link.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* ── Desktop CTA ── */}
        <NavLink to="/contact" className="nav__cta btn btn--gold">
          Reserve a Stay
        </NavLink>

        {/* ── Mobile hamburger ── */}
        <button
          className={`nav__toggle${open ? ' active' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen(v => !v)}
        >
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
        </button>

      </div>

      {/* ── Mobile full-screen drawer ── */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        className={`nav__drawer${open ? ' nav__drawer--open' : ''}`}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        {/* decorative jaali texture */}
        <div className="nav__drawer-jaali" aria-hidden="true" />

        {/* ornamental rule */}
        <div className="nav__drawer-rule" aria-hidden="true">
          <span />
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>
          <span />
        </div>

        {/* nav links */}
        <nav className="nav__drawer-links" aria-label="Mobile navigation">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav__drawer-link${isActive ? ' active' : ''}`}
              onClick={() => setOpen(false)}
              style={{ '--i': i }}
            >
              <span className="nav__drawer-num">0{i + 1}</span>
              <span className="nav__drawer-label">{link.label}</span>
              <span className="nav__drawer-arrow">→</span>
            </NavLink>
          ))}
        </nav>

        {/* bottom strip */}
        <div className="nav__drawer-foot">
          <a href={`tel:${hotel.phone?.replace(/\s/g,'')}`} className="nav__drawer-contact">
            <span className="nav__drawer-contact-label">Call Us</span>
            <span className="nav__drawer-contact-val">{hotel.phone}</span>
          </a>
          <NavLink
            to="/contact"
            className="btn btn--gold"
            onClick={() => setOpen(false)}
          >
            Reserve a Stay
          </NavLink>
        </div>

        {/* close button */}
        <button
          className="nav__drawer-close"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* ── Overlay backdrop ── */}
      <div
        className={`nav__backdrop${open ? ' nav__backdrop--show' : ''}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />

    </header>
  )
}
