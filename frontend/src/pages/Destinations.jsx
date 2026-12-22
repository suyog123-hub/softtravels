import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import imagesLoaded from 'imagesloaded'
import Isotope from 'isotope-layout'

import { useApi } from '../hooks/useApi'
import PageTitle from '../components/PageTitle'
import { money } from '../components/TourCard'

const FILTERS = [
  { label: 'All Locales', filter: '*' },
  { label: 'Tropical', filter: '.filter-tropical' },
  { label: 'Alpine', filter: '.filter-mountain' },
  { label: 'Cityscapes', filter: '.filter-urban' },
  { label: 'Heritage', filter: '.filter-historical' },
  { label: 'Seaside', filter: '.filter-coastal' },
]

export default function Destinations() {
  const { data: destinations } = useApi('/destinations/')
  const containerRef = useRef(null)
  const isoRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('*')

  useEffect(() => {
    if (!containerRef.current || !destinations.length) return undefined
    let iso
    imagesLoaded(containerRef.current, () => {
      iso = new Isotope(containerRef.current, {
        itemSelector: '.isotope-item',
        layoutMode: 'masonry',
        filter: '*',
        sortBy: 'original-order',
      })
      isoRef.current = iso
    })
    return () => {
      iso?.destroy()
      isoRef.current = null
    }
  }, [destinations])

  const applyFilter = (filter) => {
    setActiveFilter(filter)
    isoRef.current?.arrange({ filter })
  }

  return (
    <>
      <PageTitle title="Destinations" crumbs={['Destinations']} />

      {/* Travel Destinations Section */}
      <section className="travel-destinations section" id="travel-destinations">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2>Uncover Captivating Travel Experiences</h2>
              <p className="mb-5">
                From the bustling energy of cosmopolitan cities to the serene embrace of untouched
                wilderness, embark on incredible journeys to the planet's most enchanting
                destinations. We're here to help you craft memories that will last a lifetime.
              </p>
            </div>
          </div>

          <div className="isotope-layout" data-default-filter="*" data-layout="masonry" data-sort="original-order">
            <ul className="destination-filters isotope-filters" data-aos="fade-up" data-aos-delay="200">
              {FILTERS.map((item) => (
                <li
                  key={item.filter}
                  className={activeFilter === item.filter ? 'filter-active' : ''}
                  data-filter={item.filter}
                  onClick={() => applyFilter(item.filter)}
                >
                  {item.label}
                </li>
              ))}
            </ul>

            <div ref={containerRef} className="row gy-4 isotope-container" data-aos="fade-up" data-aos-delay="300">
              {destinations.map((destination, i) => (
                <div
                  className={`col-lg-4 col-md-6 destination-item isotope-item filter-${destination.category || 'travel'}`}
                  data-aos="fade-up"
                  data-aos-delay={100 + (i % 3) * 100}
                  key={destination.id}
                >
                  <Link className="destination-tile" to="/destination-details">
                    <div className="tile-image">
                      <img alt={destination.name} className="img-fluid" loading="lazy" src={destination.image} />
                      <div className="overlay-content">
                        {destination.tag && (
                          <span className={`destination-tag ${destination.badge_style || ''}`}>
                            {destination.tag}
                          </span>
                        )}
                        <div className="destination-info">
                          <h4>{destination.name}</h4>
                          <p>{destination.description}</p>
                          <div className="destination-stats">
                            <span className="tours-available">
                              <i className="bi bi-map"></i> {destination.tours_count} Escapes
                            </span>
                            <span className="starting-price">From {money(destination.starting_price)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-lg-10 mx-auto text-center" data-aos="fade-up" data-aos-delay="400">
              <div className="planning-assistance">
                <div className="assistance-content">
                  <h3>Let Our Team Help Curate Your Perfect Expedition</h3>
                  <p>
                    Unsure which destination aligns with your travel aspirations? Our seasoned
                    travel advisors are poised to design a bespoke itinerary tailored just for you.
                  </p>
                  <div className="assistance-actions">
                    <Link className="btn btn-primary" to="/contact">Receive Complimentary Consultation</Link>
                    <Link className="btn btn-outline" to="/tours">Explore All Available Tours</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
