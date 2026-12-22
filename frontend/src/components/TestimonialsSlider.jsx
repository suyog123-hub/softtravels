import { useEffect, useRef } from 'react'
import Swiper from 'swiper'
import { Autoplay, Pagination } from 'swiper/modules'

export default function TestimonialsSlider({ testimonials }) {
  const swiperRef = useRef(null)

  useEffect(() => {
    if (!swiperRef.current || !testimonials.length) return undefined
    const swiper = new Swiper(swiperRef.current, {
      modules: [Autoplay, Pagination],
      loop: true,
      speed: 600,
      autoplay: { delay: 5000 },
      slidesPerView: 'auto',
      pagination: { el: '.swiper-pagination', type: 'bullets', clickable: true },
      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 40 },
        1200: { slidesPerView: 3, spaceBetween: 1 },
      },
    })
    return () => swiper.destroy(true, true)
  }, [testimonials])

  return (
    <div className="swiper init-swiper" ref={swiperRef}>
      <div className="swiper-wrapper">
        {testimonials.map((item) => (
          <div className="swiper-slide" key={item.id ?? item.name}>
            <div className="testimonial-item">
              <p>
                <i className="bi bi-quote quote-icon-left"></i>
                <span>{item.message}</span>
                <i className="bi bi-quote quote-icon-right"></i>
              </p>
              {item.image && <img src={item.image} className="testimonial-img" alt={item.name} />}
              <h3>{item.name}</h3>
              <h4>{item.role}</h4>
            </div>
          </div>
        ))}
      </div>
      <div className="swiper-pagination"></div>
    </div>
  )
}
