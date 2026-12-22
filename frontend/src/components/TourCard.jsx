import { Link } from 'react-router-dom'

export function Stars({ rating = 0 }) {
  const stars = []
  for (let i = 1; i <= 5; i += 1) {
    if (rating >= i) stars.push('bi-star-fill')
    else if (rating >= i - 0.5) stars.push('bi-star-half')
    else stars.push('bi-star')
  }
  return (
    <>
      {stars.map((cls, i) => (
        <i key={i} className={`bi ${cls}`}></i>
      ))}
    </>
  )
}

export const money = (value) =>
  `Rs ${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`

export default function TourCard({ tour, variant = 'featured' }) {
  const badgeClass = tour.badge_type && tour.badge_type !== 'accent' ? ` ${tour.badge_type}` : ''

  if (variant === 'simple') {
    return (
      <div className="tour-card">
        <div className="tour-image">
          <img src={tour.image} alt={tour.title} className="img-fluid" loading="lazy" />
          <div className="tour-price">{money(tour.price)}</div>
        </div>
        <div className="tour-content">
          <h4>{tour.title}</h4>
          <p>{tour.summary}</p>
          <div className="tour-details">
            <span><i className="bi bi-clock"></i> {tour.duration_days} Days</span>
            <span><i className="bi bi-star-fill"></i> {tour.rating} ({tour.reviews_count} reviews)</span>
          </div>
          <Link className="btn btn-outline-primary" to="/tour-details">View Tour</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="tour-card">
      <div className="tour-image">
        <img src={tour.image} alt={tour.title} className="img-fluid" loading="lazy" />
        {tour.badge && <div className={`tour-badge${badgeClass}`}>{tour.badge}</div>}
        <div className="tour-price">{money(tour.price)}</div>
      </div>
      <div className="tour-content">
        <h4>{tour.title}</h4>
        <div className="tour-meta">
          <span className="duration"><i className="bi bi-clock"></i> {tour.duration_days} Days</span>
          <span className="group-size"><i className="bi bi-people"></i> Max {tour.group_size}</span>
        </div>
        <p>{tour.summary}</p>
        {tour.highlights?.length > 0 && (
          <div className="tour-highlights">
            {tour.highlights.map((h) => <span key={h}>{h}</span>)}
          </div>
        )}
        <div className="tour-action">
          <Link to="/booking" className="btn-book">Book Now</Link>
          <div className="tour-rating">
            <Stars rating={Number(tour.rating)} />
            <span>{tour.rating} ({tour.reviews_count})</span>
          </div>
        </div>
      </div>
    </div>
  )
}
