import { useEffect, useRef } from 'react'
import Swiper from 'swiper'
import { Autoplay, Navigation } from 'swiper/modules'

import { useApi } from '../hooks/useApi'
import PageTitle from '../components/PageTitle'
import SectionTitle from '../components/SectionTitle'

function SliderTestimonials({ testimonials }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current || !testimonials.length) return undefined
    const swiper = new Swiper(ref.current, {
      modules: [Autoplay, Navigation],
      slidesPerView: 1,
      loop: true,
      speed: 600,
      autoplay: { delay: 5000 },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    })
    return () => swiper.destroy(true, true)
  }, [testimonials])

  return (
    <div className="testimonials-slider swiper init-swiper" ref={ref}>
      <div className="swiper-wrapper">
        {testimonials.map((item) => (
          <div className="swiper-slide" key={item.id}>
            <div className="testimonial-item">
              <div className="row">
                <div className="col-lg-8">
                  <h2>{item.heading}</h2>
                  <p>{item.message}</p>
                  {item.message_second && <p>{item.message_second}</p>}
                  <div className="profile d-flex align-items-center">
                    <img alt={item.name} className="profile-img" src={item.image} />
                    <div className="profile-info">
                      <h3>{item.name}</h3>
                      <span>{item.role}</span>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 d-none d-lg-block">
                  <div className="featured-img-wrapper">
                    <img alt={item.name} className="featured-img" src={item.image} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="swiper-button-prev"></div>
      <div className="swiper-button-next"></div>
    </div>
  )
}

export default function Testimonials() {
  const { data: testimonials } = useApi('/testimonials/')
  const slider = testimonials.filter((t) => t.heading)
  const masonry = testimonials.filter((t) => !t.heading)

  return (
    <>
      <PageTitle title="Testimonials" crumbs={['Testimonials']} />

      {/* Slider Testimonials Section */}
      <section className="slider-testimonials section light-background" id="slider-testimonials">
        <SectionTitle badge="Testimonials" prefix="Check Our" highlight="Testimonials" />
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <SliderTestimonials testimonials={slider} />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials section" id="testimonials">
        <div className="container">
          <div className="testimonial-masonry">
            {masonry.map((item, i) => (
              <div
                className={`testimonial-item${i % 3 === 1 ? ' highlight' : ''}`}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                key={item.id}
              >
                <div className="testimonial-content">
                  <div className="quote-pattern">
                    <i className="bi bi-quote"></i>
                  </div>
                  <p>{item.message}</p>
                  <div className="client-info">
                    <div className="client-image">
                      <img alt={item.name} src={item.image} />
                    </div>
                    <div className="client-details">
                      <h3>{item.name}</h3>
                      <span className="position">{item.role}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
