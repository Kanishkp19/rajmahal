/**
 * PalacePlate — a placeholder visual used wherever a photograph will
 * eventually sit (room media, gallery tiles, etc). Renders a tonal
 * gradient, a large faint line-icon, and the jaali lattice texture so
 * the layout reads as finished even before real photography / the
 * Higgsfield-generated stills and hero video are dropped in.
 *
 * Swap usage:
 *   <ArchFrame><PalacePlate tone="maroon" Icon={IconPool} label="Infinity Pool" /></ArchFrame>
 * becomes
 *   <ArchFrame><img src="/images/pool.jpg" alt="Infinity pool at dusk" /></ArchFrame>
 */
export default function PalacePlate({ tone = 'sand', Icon, label, src, alt }) {
  return (
    <div className={`plate plate--${tone}`}>
      {src ? (
        <>
          <img src={src} alt={alt || label || ''} className="plate__img" />
          <div className="plate__scrim" aria-hidden="true" />
        </>
      ) : (
        <div className="plate__jaali" aria-hidden="true" />
      )}
      {!src && Icon ? <Icon className="plate__icon" aria-hidden="true" /> : null}
      {label ? <span className="plate__label">{label}</span> : null}
    </div>
  )
}
