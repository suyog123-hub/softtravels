import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Swiper from 'swiper'
import { Autoplay, Pagination } from 'swiper/modules'

import { useApi } from '../hooks/useApi'
import PageTitle from '../components/PageTitle'
import TourCard, { money } from '../components/TourCard'

const CATEGORIES = [
  { label: 'Adventure', icon: 'bi bi-compass' },
  { label: 'Luxury', icon: 'bi bi-gem' },
  { label: 'Family', icon: 'bi bi-people' },
  { label: 'Cultural', icon: 'bi bi-palette' },
  { label: 'Beach', icon: 'bi bi-sun' },
  { label: 'City', icon: 'bi bi-building' },
]

const OFFERS = [
  {
    discount: '30% OFF',
    title: 'Mediterranean Cruise',
    text: 'Explore Italy, Greece, and Spain with luxury accommodations and gourmet dining.',
    urgency: 'Only 3 seats left!',
    image: '/assets/nepal/pokhara.jpg',
    alt: 'Cruise',
  },
  {
    discount: '25% OFF',
    title: 'African Safari',
    text: 'Witness the great migration and encounter magnificent wildlife in their natural habitat.',
    urgency: 'Limited time offer!',
    image: '/assets/nepal/rhino.jpg',
    alt: 'Safari',
  },
]

function FeaturedToursSlider({ tours }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current || !tours.length) return undefined
    const swiper = new Swiper(ref.current, {
      modules: [Autoplay, Pagination],
      loop: true,
      speed: 600,
      autoplay: { delay: 5000 },
      slidesPerView: 1,
      spaceBetween: 30,
      pagination: { el: '.swiper-pagination', type: 'bullets', clickable: true },
      breakpoints: { 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
    })
    return () => swiper.destroy(true, true)
  }, [tours])

  return (
    <div className="featured-tours-slider swiper init-swiper" ref={ref}>
      <div className="swiper-wrapper">
        {tours.map((tour) => (
          <div className="swiper-slide" key={tour.id}>
            <div className="featured-tour-card">
              <div className="tour-image">
                <img src={tour.image} alt={tour.title} className="img-fluid" />
                <div className="tour-badge">{tour.badge || 'Featured'}</div>
              </div>
              <div className="tour-content">
                <h4>{tour.title}</h4>
                <p>{tour.summary}</p>
                <div className="tour-meta">
                  <span className="duration"><i className="bi bi-clock"></i> {tour.duration_days} Days</span>
                  <span className="price">From {money(tour.price)}</span>
                </div>
                <Link className="btn btn-primary" to="/tour-details">View Details</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="swiper-pagination"></div>
    </div>
  )
}

export default function Tours() {
  const { data: tours } = useApi('/tours/')
  const [filters, setFilters] = useState({ destination: '', type: '', duration: '', price: '' })

  const onChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value })

  const parseRange = (value) => {
    if (value.endsWith('+')) return [Number(value.slice(0, -1)), Infinity]
    const [min, max] = value.split('-').map(Number)
    return [min, max]
  }

  const visibleTours = tours.filter((tour) => {
    if (filters.duration) {
      const [min, max] = parseRange(filters.duration)
      if (tour.duration_days < min || tour.duration_days > max) return false
    }
    if (filters.price) {
      const [min, max] = parseRange(filters.price)
      if (Number(tour.price) < min || Number(tour.price) > max) return false
    }
    if (filters.type) {
      const haystack = `${tour.title} ${tour.summary} ${tour.badge}`.toLowerCase()
      if (!haystack.includes(filters.type.toLowerCase())) return false
    }
    return true
  })

  return (
    <>
      <PageTitle title="Tours" crumbs={['Tours']} />

      <section className="travel-tours section" id="travel-tours">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center mb-5">
              <h2>Find Your Perfect Tour</h2>
              <p>
                Discover unforgettable travel experiences with our curated collection of tours.
                Explore by destination, travel style, or date to find the adventure that's perfect
                for you.
              </p>
            </div>
          </div>

          {/* Tour Filters */}
          <div className="row mb-5" data-aos="fade-up" data-aos-delay="200">
            <div className="col-12">
              <div className="tour-filters">
                <div className="row">
                  <div className="col-lg-3 col-md-6 mb-3">
                    <select className="form-select" name="destination" value={filters.destination} onChange={onChange}>
                      <option value="">Select Destination</option>
                      <option value="paris">Paris</option>
                      <option value="bali">Bali</option>
                      <option value="tokyo">Tokyo</option>
                      <option value="rome">Rome</option>
                      <option value="thailand">Thailand</option>
                    </select>
                  </div>
                  <div className="col-lg-3 col-md-6 mb-3">
                    <select className="form-select" name="type" value={filters.type} onChange={onChange}>
                      <option value="">Tour Type</option>
                      <option value="adventure">Adventure</option>
                      <option value="luxury">Luxury</option>
                      <option value="family">Family</option>
                      <option value="cultural">Cultural</option>
                      <option value="beach">Beach</option>
                    </select>
                  </div>
                  <div className="col-lg-3 col-md-6 mb-3">
                    <select className="form-select" name="duration" value={filters.duration} onChange={onChange}>
                      <option value="">Duration</option>
                      <option value="1-3">1-3 Days</option>
                      <option value="4-7">4-7 Days</option>
                      <option value="8-14">8-14 Days</option>
                      <option value="15+">15+ Days</option>
                    </select>
                  </div>
                  <div className="col-lg-3 col-md-6 mb-3">
                    <select className="form-select" name="price" value={filters.price} onChange={onChange}>
                      <option value="">Price Range</option>
                      <option value="0-25000">Rs 0 - Rs 25,000</option>
                      <option value="25000-75000">Rs 25,000 - Rs 75,000</option>
                      <option value="75000-150000">Rs 75,000 - Rs 1,50,000</option>
                      <option value="150000+">Rs 1,50,000+</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Tours Slider */}
          <div className="row mb-5" data-aos="fade-up" data-aos-delay="300">
            <div className="col-12">
              <h3 className="section-subtitle mb-4">Featured Tours</h3>
              <FeaturedToursSlider tours={tours.slice(0, 8)} />
            </div>
          </div>

          {/* Tour Categories */}
          <div className="row mb-5" data-aos="fade-up" data-aos-delay="400">
            <div className="col-12">
              <h3 className="section-subtitle mb-4">Browse by Category</h3>
              <div className="row">
                {CATEGORIES.map((category) => (
                  <div className="col-lg-2 col-md-4 col-6 mb-3" key={category.label}>
                    <div className="category-card">
                      <div className="category-icon">
                        <i className={category.icon}></i>
                      </div>
                      <h5>{category.label}</h5>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Special Offers */}
          <div className="row mb-5" data-aos="fade-up" data-aos-delay="500">
            <div className="col-12">
              <div className="special-offers">
                <h3 className="section-subtitle mb-4">Last-Minute Deals</h3>
                <div className="row">
                  {OFFERS.map((offer) => (
                    <div className="col-lg-6 mb-4" key={offer.title}>
                      <div className="offer-banner">
                        <div className="offer-content">
                          <div className="discount-badge">{offer.discount}</div>
                          <h4>{offer.title}</h4>
                          <p>{offer.text}</p>
                          <span className="urgency">{offer.urgency}</span>
                          <Link className="btn btn-accent" to="/booking">Book Now</Link>
                        </div>
                        <div className="offer-image">
                          <img src={offer.image} alt={offer.alt} className="img-fluid" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tour Grid */}
          <div className="row" data-aos="fade-up" data-aos-delay="600">
            <div className="col-12">
              <h3 className="section-subtitle mb-4">All Tours</h3>
              <div className="row">
                {visibleTours.map((tour) => (
                  <div className="col-lg-4 col-md-6 mb-4" key={tour.id}>
                    <TourCard tour={tour} variant="simple" />
                  </div>
                ))}
                {!visibleTours.length && (
                  <div className="col-12 text-center py-4">
                    <p>No tours match the selected filters.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="row" data-aos="fade-up" data-aos-delay="700">
            <div className="col-12">
              <div className="cta-section text-center">
                <h3>Not Sure What to Choose?</h3>
                <p>
                  Our travel experts are here to help you find the perfect tour based on your
                  preferences and budget.
                </p>
                <div className="cta-buttons">
                  <Link className="btn btn-primary me-3" to="/contact">Contact Our Experts</Link>
                  <Link className="btn btn-outline-primary" to="/faq">Take Our Travel Quiz</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
