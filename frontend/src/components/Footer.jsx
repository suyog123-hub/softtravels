import { Link } from 'react-router-dom'

import NewsletterForm from './NewsletterForm'
import { ADDRESS_LINE1, ADDRESS_LINE2, BRAND, EMAIL, PHONE } from '../config'

export default function Footer() {
  return (
    <footer id="footer" className="footer position-relative dark-background">
      <div className="footer-newsletter">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-6">
              <h4>Join Our Newsletter</h4>
              <p>Subscribe to our newsletter and receive the latest news about our products and services!</p>
              <NewsletterForm variant="footer" />
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-top">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6 footer-about">
            <Link to="/" className="d-flex align-items-center">
              <img src="/assets/logo.svg" alt="" />
              <span className="sitename">{BRAND}</span>
            </Link>
            <div className="footer-contact pt-3">
              <p>{ADDRESS_LINE1}</p>
              <p>{ADDRESS_LINE2}</p>
              <p className="mt-3"><strong>Phone:</strong> <span>{PHONE}</span></p>
              <p><strong>Email:</strong> <span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></span></p>
            </div>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Useful Links</h4>
            <ul>
              <li><i className="bi bi-chevron-right"></i> <Link to="/">Home</Link></li>
              <li><i className="bi bi-chevron-right"></i> <Link to="/about">About us</Link></li>
              <li><i className="bi bi-chevron-right"></i> <Link to="/tours">Services</Link></li>
              <li><i className="bi bi-chevron-right"></i> <Link to="/terms">Terms of service</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Our Services</h4>
            <ul>
              <li><i className="bi bi-chevron-right"></i> <a href="#">Web Design</a></li>
              <li><i className="bi bi-chevron-right"></i> <a href="#">Web Development</a></li>
              <li><i className="bi bi-chevron-right"></i> <a href="#">Product Management</a></li>
              <li><i className="bi bi-chevron-right"></i> <a href="#">Marketing</a></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-12">
            <h4>Follow Us</h4>
            <p>Cras fermentum odio eu feugiat lide par naso tierra videa magna derita valies</p>
            <div className="social-links d-flex">
              <a href="#"><i className="bi bi-twitter-x"></i></a>
              <a href="#"><i className="bi bi-facebook"></i></a>
              <a href="#"><i className="bi bi-instagram"></i></a>
              <a href="#"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>
        </div>
      </div>

      <div className="container copyright text-center mt-4">
        <p>© <span>Copyright</span> <strong className="px-1 sitename">{BRAND}</strong> <span>All Rights Reserved</span></p>
        <div className="credits">
          Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>
        </div>
      </div>
    </footer>
  )
}
