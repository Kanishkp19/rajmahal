import BrandMark from './BrandMark'
import Reveal from './Reveal'

export default function PageHero({ crumb, title, lede }) {
  return (
    <header className="page-hero">
      <BrandMark className="page-hero__deco" />
      <div className="grain" />
      <div className="jaali-overlay" />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <Reveal>
          <span className="page-hero__crumb">{crumb}</span>
          <h1 className="display-2" style={{ maxWidth: '20ch' }}>{title}</h1>
          {lede && <p className="lede" style={{ marginTop: 22 }}>{lede}</p>}
        </Reveal>
      </div>
    </header>
  )
}
