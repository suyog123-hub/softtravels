import { useEffect, useRef } from 'react'
import Swiper from 'swiper'
import { Autoplay, Pagination } from 'swiper/modules'

import PageTitle from '../components/PageTitle'

export default function DestinationDetails() {
  const galleryRef = useRef(null)

  useEffect(() => {
    if (!galleryRef.current) return undefined
    const swiper = new Swiper(galleryRef.current, {
      modules: [Autoplay, Pagination],
      loop: true,
      speed: 600,
      autoplay: { delay: 4000 },
      slidesPerView: 1,
      breakpoints: {
        768: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
      },
      pagination: { el: '.swiper-pagination', type: 'bullets', clickable: true },
    })
    return () => swiper.destroy(true, true)
  }, [])

  return (
    <>
      <PageTitle title="Destination Details" crumbs={['Destination Details']} />

      {/* Travel Destination Details Section */}
      <section id="travel-destination-details" className="travel-destination-details section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          {/* Hero Section */}
          <div className="destination-hero" data-aos="fade-up" data-aos-delay="100">
            <div className="hero-image">
              <img src="/assets/nepal/kathmandu.jpg" alt="Pokhara" className="img-fluid" />
              <div className="hero-overlay">
                <div className="hero-content">
                  <h1>Pokhara, Nepal</h1>
                  <p className="hero-tagline">The Crown Jewel of the Aegean Sea</p>
                </div>
              </div>
            </div>
          </div>

          {/* Overview Section */}
          <div className="destination-overview" data-aos="fade-up" data-aos-delay="200">
            <div className="row">
              <div className="col-lg-8 mx-auto">
                <h2>Discover the Magic</h2>
                <p>
                  Nestled between the Annapurna foothills and the calm waters of Phewa Lake, Pokhara
                  captivates visitors with its iconic white-washed buildings, stunning sunsets, and
                  rich ancient history. This enchanting Greek island offers a perfect blend of
                  relaxation and adventure, from exploring archaeological sites to savoring
                  world-class wines in dramatic clifftop settings.
                </p>
              </div>
            </div>
          </div>

          {/* Attractions Section */}
          <div className="attractions-section" data-aos="fade-up" data-aos-delay="300">
            <div className="section-header">
              <h2>Must-Visit Attractions</h2>
              <p>Experience the best of what Pokhara has to offer</p>
            </div>
            <div className="row gy-4">
              <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="100">
                <div className="attraction-item">
                  <div className="attraction-image">
                    <img src="/assets/nepal/kathmandu.jpg" alt="Oia Village" className="img-fluid" />
                  </div>
                  <div className="attraction-content">
                    <h4>Oia Village</h4>
                    <p>Famous for its breathtaking sunsets and traditional Cycladic architecture with blue-domed churches.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="200">
                <div className="attraction-item">
                  <div className="attraction-image">
                    <img src="/assets/nepal/chitwan.jpg" alt="Red Beach" className="img-fluid" />
                  </div>
                  <div className="attraction-content">
                    <h4>Red Beach</h4>
                    <p>A unique volcanic beach with dramatic red cliffs and crystal-clear waters perfect for swimming.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="300">
                <div className="attraction-item">
                  <div className="attraction-image">
                    <img src="/assets/nepal/pokhara.jpg" alt="Akrotiri Ruins" className="img-fluid" />
                  </div>
                  <div className="attraction-content">
                    <h4>Akrotiri Archaeological Site</h4>
                    <p>Explore the well-preserved ruins of an ancient Minoan settlement frozen in time by volcanic ash.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="100">
                <div className="attraction-item">
                  <div className="attraction-image">
                    <img src="/assets/nepal/rara.jpg" alt="Fira Town" className="img-fluid" />
                  </div>
                  <div className="attraction-content">
                    <h4>Fira Town</h4>
                    <p>The vibrant capital offering shopping, dining, and spectacular views of the caldera.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="200">
                <div className="attraction-item">
                  <div className="attraction-image">
                    <img src="/assets/nepal/lumbini.jpg" alt="Wine Tasting" className="img-fluid" />
                  </div>
                  <div className="attraction-content">
                    <h4>Santo Wines Winery</h4>
                    <p>Sample exceptional local wines while enjoying panoramic views of the volcanic landscape.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="300">
                <div className="attraction-item">
                  <div className="attraction-image">
                    <img src="/assets/nepal/nagarkot.jpg" alt="Volcano Tour" className="img-fluid" />
                  </div>
                  <div className="attraction-content">
                    <h4>Nea Kameni Volcano</h4>
                    <p>Take a boat trip to the active volcano crater and natural hot springs in the caldera.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tours Available Section */}
          <div className="tours-section" data-aos="fade-up" data-aos-delay="400">
            <div className="section-header">
              <h2>Available Tours &amp; Experiences</h2>
              <p>Choose from our carefully curated selection of Pokhara adventures</p>
            </div>
            <div className="row gy-4">
              <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
                <div className="tour-card">
                  <div className="tour-image">
                    <img src="/assets/nepal/rara.jpg" alt="Sunset Cruise" className="img-fluid" />
                    <div className="tour-price">
                      <span>Rs 129</span>
                    </div>
                  </div>
                  <div className="tour-content">
                    <div className="tour-meta">
                      <span className="duration"><i className="bi bi-clock"></i> 5 hours</span>
                      <span className="rating"><i className="bi bi-star-fill"></i> 4.8</span>
                    </div>
                    <h4>Pokhara Sunset Cruise</h4>
                    <p>Sail around the caldera while enjoying a magnificent sunset, with dinner and wine included.</p>
                    <a href="#" className="btn-tour">Book Now</a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div className="tour-card">
                  <div className="tour-image">
                    <img src="/assets/nepal/trekking.jpg" alt="Wine Tour" className="img-fluid" />
                    <div className="tour-price">
                      <span>Rs 95</span>
                    </div>
                  </div>
                  <div className="tour-content">
                    <div className="tour-meta">
                      <span className="duration"><i className="bi bi-clock"></i> 6 hours</span>
                      <span className="rating"><i className="bi bi-star-fill"></i> 4.9</span>
                    </div>
                    <h4>Wine Tasting &amp; Cultural Tour</h4>
                    <p>Discover the unique terroir of Pokhara with visits to traditional wineries and historical sites.</p>
                    <a href="#" className="btn-tour">Book Now</a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
                <div className="tour-card">
                  <div className="tour-image">
                    <img src="/assets/nepal/mustang.jpg" alt="Photography Tour" className="img-fluid" />
                    <div className="tour-price">
                      <span>Rs 155</span>
                    </div>
                  </div>
                  <div className="tour-content">
                    <div className="tour-meta">
                      <span className="duration"><i className="bi bi-clock"></i> 4 hours</span>
                      <span className="rating"><i className="bi bi-star-fill"></i> 4.7</span>
                    </div>
                    <h4>Photography Walking Tour</h4>
                    <p>Capture the most photogenic spots of Oia and Fira with a professional photographer guide.</p>
                    <a href="#" className="btn-tour">Book Now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Section */}
          <div className="map-section" data-aos="fade-up" data-aos-delay="500">
            <div className="section-header">
              <h2>Explore the Island</h2>
              <p>Interactive map with key attractions and tour meeting points</p>
            </div>
            <div className="map-container">
              <div className="map-embed">
                <iframe
                  src="https://www.google.com/maps?q=Pokhara,+Nepal&output=embed"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="map-points">
                <div className="point-item">
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>Oia Village - Main Square</span>
                </div>
                <div className="point-item">
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>Fira Port - Ferry Terminal</span>
                </div>
                <div className="point-item">
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>Akrotiri Site - Entrance</span>
                </div>
                <div className="point-item">
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>Red Beach - Parking Area</span>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Information Section */}
          <div className="practical-info" data-aos="fade-up" data-aos-delay="600">
            <div className="section-header">
              <h2>Essential Travel Information</h2>
              <p>Everything you need to know for your Pokhara adventure</p>
            </div>
            <div className="row gy-4">
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="100">
                <div className="info-item">
                  <div className="info-icon">
                    <i className="bi bi-calendar-event"></i>
                  </div>
                  <h4>Best Time to Visit</h4>
                  <p>April to November for warm weather. Peak season: June-August. Shoulder seasons offer fewer crowds and lower prices.</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div className="info-item">
                  <div className="info-icon">
                    <i className="bi bi-thermometer-sun"></i>
                  </div>
                  <h4>Weather &amp; Climate</h4>
                  <p>Mild subtropical climate with warm summers (24-29°C) and cool, clear winters. Lake breezes keep the valley fresh.</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
                <div className="info-item">
                  <div className="info-icon">
                    <i className="bi bi-currency-euro"></i>
                  </div>
                  <h4>Currency &amp; Language</h4>
                  <p>Euro (EUR) is the official currency. Greek is the primary language, though English is widely spoken in tourist areas.</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="400">
                <div className="info-item">
                  <div className="info-icon">
                    <i className="bi bi-passport"></i>
                  </div>
                  <h4>Visa Requirements</h4>
                  <p>EU citizens need only an ID card. US, Canada, Australia citizens need valid passport for stays up to 90 days.</p>
                </div>
              </div>
            </div>
            <div className="travel-tips" data-aos="fade-up" data-aos-delay="500">
              <h3>Local Tips &amp; Cultural Insights</h3>
              <div className="row">
                <div className="col-md-6">
                  <ul className="tips-list">
                    <li><i className="bi bi-check-circle"></i> Book sunset dinner reservations well in advance</li>
                    <li><i className="bi bi-check-circle"></i> Wear comfortable walking shoes for cobblestone streets</li>
                    <li><i className="bi bi-check-circle"></i> Carry sun protection - the Aegean sun can be intense</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <ul className="tips-list">
                    <li><i className="bi bi-check-circle"></i> Respect local customs and dress codes at religious sites</li>
                    <li><i className="bi bi-check-circle"></i> Try local specialties: fava beans, cherry tomatoes, and Assyrtiko wine</li>
                    <li><i className="bi bi-check-circle"></i> Use public transportation or rent ATVs for island exploration</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Photo Gallery Section */}
          <div className="gallery-section" data-aos="fade-up" data-aos-delay="700">
            <div className="section-header">
              <h2>Gallery</h2>
              <p>Immerse yourself in the beauty of Pokhara</p>
            </div>
            <div className="gallery-slider swiper init-swiper" ref={galleryRef}>
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="gallery-item">
                    <img src="/assets/nepal/chitwan.jpg" alt="Pokhara View" className="img-fluid" />
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="gallery-item">
                    <img src="/assets/nepal/pokhara.jpg" alt="Pokhara Architecture" className="img-fluid" />
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="gallery-item">
                    <img src="/assets/nepal/rhino.jpg" alt="Pokhara Sunset" className="img-fluid" />
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="gallery-item">
                    <img src="/assets/nepal/river.jpg" alt="Pokhara Beach" className="img-fluid" />
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="gallery-item">
                    <img src="/assets/nepal/momo.jpg" alt="Pokhara Culture" className="img-fluid" />
                  </div>
                </div>
              </div>
              <div className="swiper-pagination"></div>
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="cta-section" data-aos="fade-up" data-aos-delay="800">
            <div className="row">
              <div className="col-lg-8 mx-auto text-center">
                <h2>Ready to Experience Pokhara?</h2>
                <p>Let our travel experts help you create the perfect Pokhara itinerary tailored to your interests and budget.</p>
                <div className="cta-buttons">
                  <a href="#" className="btn btn-primary">View All Tours</a>
                  <a href="#" className="btn btn-outline">Contact Travel Expert</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
