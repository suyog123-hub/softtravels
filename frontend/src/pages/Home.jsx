import { Link } from 'react-router-dom'

import { useApi } from '../hooks/useApi'
import BookingForm from '../components/BookingForm'
import Counter from '../components/Counter'
import NewsletterForm from '../components/NewsletterForm'
import SectionTitle from '../components/SectionTitle'
import TestimonialsSlider from '../components/TestimonialsSlider'
import TourCard, { money } from '../components/TourCard'

function FeaturedDestinationMain({ destination }) {
  if (!destination) return null
  return (
    <div className="featured-destination">
      <div className="destination-overlay">
        <img src={destination.image} alt={destination.name} className="img-fluid" />
        <div className="destination-info">
          {destination.tag && <span className="destination-tag">{destination.tag}</span>}
          <h3>{destination.name}</h3>
          <p className="location"><i className="bi bi-geo-alt-fill"></i> {destination.country}</p>
          <p className="description">{destination.description}</p>
          <div className="destination-meta">
            <div className="tours-count">
              <i className="bi bi-collection"></i>
              <span>{destination.tours_count} Packages</span>
            </div>
            <div className="rating">
              <i className="bi bi-star-fill"></i>
              <span>{destination.rating} ({destination.reviews_count})</span>
            </div>
          </div>
          <div className="price-info">
            <span className="starting-from">Starting from</span>
            <span className="amount">{money(destination.starting_price)}</span>
          </div>
          <Link to="/destination-details" className="explore-btn">
            <span>Explore Now</span>
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  )
}

function CompactDestination({ destination }) {
  return (
    <div className="compact-destination">
      <div className="destination-image">
        <img src={destination.image} alt={destination.name} className="img-fluid" />
        {destination.badge && (
          <div className={`badge-offer${destination.badge_style ? ` ${destination.badge_style}` : ''}`}>
            {destination.badge}
          </div>
        )}
      </div>
      <div className="destination-details">
        <h4>{destination.name}</h4>
        <p className="location"><i className="bi bi-geo-alt"></i> {destination.country}</p>
        <p className="brief">{destination.description}</p>
        <div className="stats-row">
          <span className="tour-count"><i className="bi bi-calendar-check"></i> {destination.tours_count} Tours</span>
          <span className="rating"><i className="bi bi-star-fill"></i> {destination.rating}</span>
          <span className="price">from {money(destination.starting_price)}</span>
        </div>
        <Link to="/destination-details" className="quick-link">View Details <i className="bi bi-chevron-right"></i></Link>
      </div>
    </div>
  )
}

export default function Home() {
  const { data: stats } = useApi('/stats/')
  const { data: features } = useApi('/features/')
  const { data: destinations } = useApi('/destinations/')
  const { data: tours } = useApi('/tours/')
  const { data: testimonials } = useApi('/testimonials/')

  const featuredDestinations = destinations.filter((d) => d.featured)
  const featuredTours = tours.filter((t) => t.featured)

  return (
    <>
      {/* Travel Hero Section */}
      <section id="travel-hero" className="travel-hero section dark-background">
        <div className="hero-background">
          <video autoPlay muted loop playsInline>
            <source src="/assets/img/travel/video-2.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>
        </div>

        <div className="container position-relative">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <div className="hero-text" data-aos="fade-up" data-aos-delay="100">
                <h1 className="hero-title">Discover Your Perfect Journey</h1>
                <p className="hero-subtitle">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation.
                </p>
                <div className="hero-buttons">
                  <Link to="/tours" className="btn btn-primary me-3">Start Exploring</Link>
                  <Link to="/destinations" className="btn btn-outline">Browse Tours</Link>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="why-us section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row align-items-center mb-5">
            <div className="col-lg-6" data-aos="fade-right" data-aos-delay="200">
              <div className="content">
                <h3>Explore the World with Confidence</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                  fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa
                  qui officia deserunt mollit anim id est laborum.
                </p>
                <div className="stats-row">
                  {stats.map((stat) => (
                    <div className="stat-item" key={stat.id}>
                      <Counter end={stat.value} duration={2} />
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="300">
              <div className="about-image">
                <img src="/assets/img/travel/showcase-8.webp" alt="Travel Experience" className="img-fluid rounded-4" />
                <div className="experience-badge">
                  <div className="experience-number">15+</div>
                  <div className="experience-text">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>

          <div className="why-choose-section">
            <div className="row justify-content-center">
              <div className="col-lg-8 text-center mb-5" data-aos="fade-up" data-aos-delay="100">
                <h3>Why Choose Us for Your Next Adventure</h3>
                <p>
                  Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                  veniam, quis nostrud exercitation ullamco laboris.
                </p>
              </div>
            </div>

            <div className="row g-4">
              {features.map((feature, i) => (
                <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={200 + i * 50} key={feature.id}>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className={feature.icon}></i>
                    </div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations Section */}
      <section id="featured-destinations" className="featured-destinations section">
        <SectionTitle badge="Featured Destinations" prefix="Check Our" highlight="Featured Destinations" />

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row">
            <div className="col-lg-6" data-aos="zoom-in" data-aos-delay="200">
              <FeaturedDestinationMain destination={featuredDestinations[0]} />
            </div>

            <div className="col-lg-6">
              <div className="row g-3">
                {featuredDestinations.slice(1, 4).map((destination, i) => (
                  <div className="col-12" data-aos="fade-left" data-aos-delay={300 + i * 100} key={destination.id}>
                    <CompactDestination destination={destination} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section id="featured-tours" className="featured-tours section">
        <SectionTitle badge="Featured Tours" prefix="Check Our" highlight="Featured Tours" />

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            {featuredTours.map((tour, i) => (
              <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={200 + (i % 3) * 100} key={tour.id}>
                <TourCard tour={tour} />
              </div>
            ))}
          </div>

          <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="500">
            <Link to="/tours" className="btn-view-all">View All Tours</Link>
          </div>
        </div>
      </section>

      {/* Testimonials Home Section */}
      <section id="testimonials-home" className="testimonials-home section">
        <SectionTitle badge="Testimonials" prefix="What Our Customers" highlight="Are Saying" />
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <TestimonialsSlider testimonials={testimonials.slice(0, 5)} />
        </div>
      </section>

      {/* Call To Action Section */}
      <section id="call-to-action" className="call-to-action section light-background">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="hero-content" data-aos="zoom-in" data-aos-delay="200">
            <div className="content-wrapper">
              <div className="badge-wrapper">
                <span className="promo-badge">Limited Time Offer</span>
              </div>
              <h2>Discover Your Next Adventure</h2>
              <p>
                Unlock incredible destinations with our specially curated travel packages. From
                exotic beaches to mountain peaks, your perfect getaway awaits.
              </p>

              <div className="action-section">
                <div className="main-actions">
                  <Link to="/destinations" className="btn btn-explore">
                    <i className="bi bi-compass"></i>
                    Explore Now
                  </Link>
                  <Link to="/tours" className="btn btn-deals">
                    <i className="bi bi-percent"></i>
                    View Deals
                  </Link>
                </div>

                <div className="quick-contact">
                  <span className="contact-label">Need help choosing?</span>
                  <a href="tel:+1555123456" className="contact-link">
                    <i className="bi bi-telephone"></i>
                    Call +1 (555) 123-456
                  </a>
                </div>
              </div>
            </div>

            <div className="visual-element">
              <img src="/assets/img/travel/showcase-3.webp" alt="Travel Adventure" className="hero-image" loading="lazy" />
              <div className="image-overlay">
                <div className="stat-item">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Destinations</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Happy Travelers</span>
                </div>
              </div>
            </div>
          </div>

          <div className="newsletter-section" data-aos="fade-up" data-aos-delay="300">
            <div className="newsletter-card">
              <div className="newsletter-content">
                <div className="newsletter-icon">
                  <i className="bi bi-envelope-heart"></i>
                </div>
                <div className="newsletter-text">
                  <h3>Stay in the Loop</h3>
                  <p>Get exclusive travel deals and destination guides delivered to your inbox</p>
                </div>
              </div>
              <NewsletterForm variant="card" />
            </div>
          </div>

          <div className="benefits-showcase" data-aos="fade-up" data-aos-delay="400">
            <div className="benefits-header">
              <h3>Why Choose Our Adventures</h3>
              <p>Experience the difference with our premium travel services</p>
            </div>

            <div className="benefits-grid">
              <div className="benefit-card" data-aos="flip-left" data-aos-delay="450">
                <div className="benefit-visual">
                  <div className="benefit-icon-wrap">
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <div className="benefit-pattern"></div>
                </div>
                <div className="benefit-content">
                  <h4>Handpicked Destinations</h4>
                  <p>Every location is carefully selected by our travel experts for authentic experiences</p>
                </div>
              </div>

              <div className="benefit-card" data-aos="flip-left" data-aos-delay="500">
                <div className="benefit-visual">
                  <div className="benefit-icon-wrap">
                    <i className="bi bi-award"></i>
                  </div>
                  <div className="benefit-pattern"></div>
                </div>
                <div className="benefit-content">
                  <h4>Award-Winning Service</h4>
                  <p>Recognized for excellence with 5-star ratings and industry awards</p>
                </div>
              </div>

              <div className="benefit-card" data-aos="flip-left" data-aos-delay="550">
                <div className="benefit-visual">
                  <div className="benefit-icon-wrap">
                    <i className="bi bi-heart"></i>
                  </div>
                  <div className="benefit-pattern"></div>
                </div>
                <div className="benefit-content">
                  <h4>Personalized Care</h4>
                  <p>Tailored itineraries designed around your preferences and travel style</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
