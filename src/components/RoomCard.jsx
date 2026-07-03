import ArchFrame from './ArchFrame'
import PalacePlate from './PalacePlate'
import Reveal from './Reveal'
import { IconBed, IconEye, IconRuler, IconUsers } from './icons'

const TONES = { deluxe: 'sand', 'super-deluxe': 'gold', suite: 'maroon', 'somavilas-suite': 'teal' }

export default function RoomCard({ room, delay = 0 }) {
  const isFlagship = room.flagship
  return (
    <Reveal
      as="article"
      delay={delay}
      className={`room-card${isFlagship ? ' room-card--flagship' : ''}`}
    >
      <div className="room-card__media">
        {room.badge && <span className="room-card__badge">{room.badge}</span>}
        <ArchFrame>
          <PalacePlate tone={TONES[room.id] || 'sand'} label={room.name} src={room.image} />
        </ArchFrame>
      </div>

      <div className="room-card__body">
        <div className="rule" style={{ marginBottom: 4 }}><span className="rule__mark" /></div>
        <h3 className="display-3">{room.name}</h3>
        <p className="body-text">{room.description}</p>

        <div className="room-card__meta">
          <span><IconUsers /> {room.guests}</span>
          <span><IconRuler /> {room.size}</span>
          <span><IconEye /> {room.view}</span>
          <span><IconBed /> {room.beds}</span>
        </div>

        <ul className="room-card__amenities">
          {room.amenities.map((a) => <li key={a}>{a}</li>)}
        </ul>

        <div className="room-card__footer">
          <div className="room-card__price">
            <span className="price-amt">₹{room.total.toLocaleString('en-IN')}</span>
            <span className="price-sub">
              ₹{room.rate.toLocaleString('en-IN')} + ₹{room.taxes.toLocaleString('en-IN')} taxes &amp; fees · per night
            </span>
            <span className="price-tag">{room.plan}</span>
          </div>
          <a href="/contact" className="btn btn--outline btn--sm">Enquire to Book</a>
        </div>
      </div>
    </Reveal>
  )
}
