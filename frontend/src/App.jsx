import { Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogDetails from './pages/BlogDetails'
import Booking from './pages/Booking'
import Contact from './pages/Contact'
import DestinationDetails from './pages/DestinationDetails'
import Destinations from './pages/Destinations'
import Faq from './pages/Faq'
import Gallery from './pages/Gallery'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Testimonials from './pages/Testimonials'
import TourDetails from './pages/TourDetails'
import Tours from './pages/Tours'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/destination-details" element={<DestinationDetails />} />
        <Route path="/tour-details" element={<TourDetails />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
