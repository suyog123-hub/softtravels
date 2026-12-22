import { useEffect, useRef, useState } from 'react'
import GLightbox from 'glightbox'
import imagesLoaded from 'imagesloaded'
import Isotope from 'isotope-layout'
import Swiper from 'swiper'
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules'

import { useApi } from '../hooks/useApi'
import PageTitle from '../components/PageTitle'

const FILTERS = [
  { label: 'All', filter: '*' },
  { label: 'Nature', filter: '.filter-nature' },
  { label: 'Architecture', filter: '.filter-architecture' },
  { label: 'People', filter: '.filter-people' },
]

function GallerySlider({ images }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current || !images.length) return undefined
    const swiper = new Swiper(ref.current, {
      modules: [Autoplay, EffectCoverflow, Navigation, Pagination],
      loop: true,
      speed: 800,
      autoplay: { delay: 4000 },
      effect: 'coverflow',
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 'auto',
      coverflowEffect: { rotate: 50, stretch: 0, depth: 100, modifier: 1, slideShadows: true },
      pagination: { el: '.swiper-pagination', type: 'bullets', clickable: true },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 10 },
        768: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 30 },
      },
    })
    return () => swiper.destroy(true, true)
  }, [images])

  return (
    <div className="gallery-container">
      <div className="swiper init-swiper" ref={ref}>
        <div className="swiper-wrapper">
          {images.map((image) => (
            <div className="swiper-slide" key={image.id}>
              <div className="gallery-item">
                <div className="gallery-img">
                  <a className="glightbox" data-gallery="images-gallery" href={image.image}>
                    <img alt={image.title} className="img-fluid" src={image.image} />
                    <div className="gallery-overlay">
                      <i className="bi bi-plus-circle"></i>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="swiper-pagination"></div>
        <div className="swiper-button-next"></div>
        <div className="swiper-button-prev"></div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const { data: gallery } = useApi('/gallery/')
  const gridRef = useRef(null)
  const isoRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('*')

  useEffect(() => {
    if (!gridRef.current || !gallery.length) return undefined
    let iso
    imagesLoaded(gridRef.current, () => {
      iso = new Isotope(gridRef.current, {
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
  }, [gallery])

  useEffect(() => {
    if (!gallery.length) return undefined
    const lightbox = GLightbox({ selector: '.glightbox' })
    return () => lightbox.destroy()
  }, [gallery])

  const applyFilter = (filter) => {
    setActiveFilter(filter)
    isoRef.current?.arrange({ filter })
  }

  return (
    <>
      <PageTitle title="Gallery" crumbs={['Gallery']} />

      {/* Gallery Slider Section */}
      <section className="gallery-slider section" id="gallery-slider">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <GallerySlider images={gallery} />
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery section" id="gallery">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="isotope-layout" data-default-filter="*" data-layout="masonry" data-sort="original-order">
            <ul className="gallery-filters isotope-filters" data-aos="fade-up" data-aos-delay="200">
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

            <div ref={gridRef} className="row gallery-grid isotope-container" data-aos="fade-up" data-aos-delay="300">
              {gallery.map((image) => (
                <div
                  className={`col-xl-3 col-md-4 col-sm-6 gallery-item isotope-item filter-${image.category}`}
                  key={image.id}
                >
                  <div className="gallery-card">
                    <div className="gallery-image">
                      <img alt={image.title} className="img-fluid" src={image.image} />
                    </div>
                    <div className="gallery-overlay">
                      <h4>{image.title}</h4>
                      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                      <div className="gallery-actions">
                        <a className="glightbox" href={image.image} title="View Image">
                          <i className="bi bi-eye"></i>
                        </a>
                        <a href="#">
                          <i className="bi bi-info-circle"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
