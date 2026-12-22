import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AOS from 'aos'

import Footer from './Footer'
import Header from './Header'
import Preloader from './Preloader'
import ScrollTop from './ScrollTop'

const BODY_CLASS = {
  '/': 'index-page',
  '/about': 'about-page',
  '/destinations': 'destinations-page',
  '/tours': 'tours-page',
  '/gallery': 'gallery-page',
  '/blog': 'blog-page',
  '/contact': 'contact-page',
  '/destination-details': 'destination-details-page',
  '/tour-details': 'tour-details-page',
  '/booking': 'booking-page',
  '/testimonials': 'testimonials-page',
  '/faq': 'faq-page',
  '/blog-details': 'blog-details-page',
  '/terms': 'terms-page',
  '/privacy': 'privacy-page',
  '/404': 'page-404',
}

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.body.className = BODY_CLASS[pathname] || ''
    window.scrollTo(0, 0)
    AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false })
    const timer = setTimeout(() => AOS.refreshHard(), 150)
    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <ScrollTop />
      <Preloader />
    </>
  )
}
