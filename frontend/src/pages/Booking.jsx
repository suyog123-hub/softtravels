import { useState } from 'react'

import { apiPost } from '../api'
import PageTitle from '../components/PageTitle'

const INITIAL = {
  tour_package: '',
  tour_duration: '7 Days / 6 Nights',
  departure_date: '',
  return_date: '',
  adults: '1',
  children: '0',
  infants: '0',
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  nationality: '',
  dietary: '',
  special_requests: '',
  travel_insurance: false,
  airport_transfer: false,
  extra_nights: false,
  local_guide: false,
  payment_method: 'credit_card',
  card_name: '',
  card_number: '',
  card_cvv: '',
  card_expiry_month: '',
  card_expiry_year: '',
  terms_agreement: false,
}

const TOUR_DESTINATIONS = {
  'amazing-bali-adventure': 'Bali, Indonesia',
  'thailand-explorer': 'Thailand',
  'vietnam-highlights': 'Vietnam',
  'cambodia-discovery': 'Cambodia',
}

const PANE_STEP = {
  'travel-booking-step-1': 1,
  'travel-booking-step-2': 2,
  'travel-booking-step-3': 3,
  'travel-booking-step-4': 4,
}

export default function Booking() {
  const [form, setForm] = useState(INITIAL)
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const onChange = (e) => {
    const { name, type, value, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const goToStep = (next) => (e) => {
    e.preventDefault()
    setStep(next)
  }

  const onCompleteClick = (e) => {
    const formEl = e.currentTarget.form
    if (!formEl || formEl.checkValidity()) return
    e.preventDefault()
    const invalid = formEl.querySelector(':invalid')
    const pane = invalid && invalid.closest('.tab-pane')
    if (pane && PANE_STEP[pane.id]) setStep(PANE_STEP[pane.id])
    if (invalid) setTimeout(() => invalid.reportValidity(), 50)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setError('')

    const addons = [
      form.travel_insurance && 'Travel Insurance',
      form.airport_transfer && 'Airport Transfer',
      form.extra_nights && 'Extra Hotel Nights',
      form.local_guide && 'Private Local Guide',
    ].filter(Boolean)

    const message = [
      form.dietary && `Dietary restrictions: ${form.dietary}`,
      form.special_requests && `Special requests: ${form.special_requests}`,
      form.infants !== '0' && `Infants: ${form.infants}`,
      addons.length > 0 && `Add-ons: ${addons.join(', ')}`,
    ]
      .filter(Boolean)
      .join('\n')

    try {
      await apiPost('/bookings/', {
        full_name: `${form.first_name} ${form.last_name}`.trim(),
        email: form.email,
        phone: form.phone,
        departure_date: form.departure_date || null,
        return_date: form.return_date || null,
        adults: Number(form.adults),
        children: Number(form.children),
        tour_type: form.tour_package,
        destination: TOUR_DESTINATIONS[form.tour_package] || '',
        message,
      })
      setStatus('sent')
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  return (
    <>
      <PageTitle title="Booking" crumbs={['Booking']} />

      {/* Travel Booking Section */}
      <section id="travel-booking" className="travel-booking section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row">
            <div className="col-lg-8">
              <div className="booking-form-container">
                {/* Progress Steps */}
                <div className="booking-progress nav nav-tabs" data-aos="fade-up" data-aos-delay="200">
                  <button
                    className={`step nav-link${step === 1 ? ' active' : ''}`}
                    data-bs-toggle="tab"
                    data-bs-target="#travel-booking-step-1"
                    aria-current={step === 1 ? 'page' : undefined}
                    onClick={goToStep(1)}
                  >
                    <span className="step-number">1</span>
                    <span className="step-title">Tour & Dates</span>
                  </button>
                  <button
                    className={`step nav-link${step === 2 ? ' active' : ''}`}
                    data-bs-toggle="tab"
                    data-bs-target="#travel-booking-step-2"
                    onClick={goToStep(2)}
                  >
                    <span className="step-number">2</span>
                    <span className="step-title">Travelers</span>
                  </button>
                  <button
                    className={`step nav-link${step === 3 ? ' active' : ''}`}
                    data-bs-toggle="tab"
                    data-bs-target="#travel-booking-step-3"
                    onClick={goToStep(3)}
                  >
                    <span className="step-number">3</span>
                    <span className="step-title">Add-ons</span>
                  </button>
                  <button
                    className={`step nav-link${step === 4 ? ' active' : ''}`}
                    data-bs-toggle="tab"
                    data-bs-target="#travel-booking-step-4"
                    onClick={goToStep(4)}
                  >
                    <span className="step-number">4</span>
                    <span className="step-title">Payment</span>
                  </button>
                </div>{/* End Progress Steps */}

                {/* Booking Form */}
                <form onSubmit={onSubmit} className="booking-form" data-aos="fade-up" data-aos-delay="300">

                  <div className="tab-content" id="bookingTabContent">
                    {/* Step 1: Tour & Dates */}
                    <div className={`form-step tab-pane fade${step === 1 ? ' show active' : ''}`} id="travel-booking-step-1" role="tabpanel">
                      <h4>Select Your Tour & Travel Dates</h4>

                      <div className="row gy-4">
                        <div className="col-md-6">
                          <label htmlFor="tour-select">Choose Tour Package</label>
                          <select name="tour_package" id="tour-select" className="form-select" required value={form.tour_package} onChange={onChange}>
                            <option value="">Select a tour...</option>
                            <option value="amazing-bali-adventure">Amazing Bali Adventure - 7 Days</option>
                            <option value="thailand-explorer">Thailand Explorer - 10 Days</option>
                            <option value="vietnam-highlights">Vietnam Highlights - 8 Days</option>
                            <option value="cambodia-discovery">Cambodia Discovery - 6 Days</option>
                          </select>
                        </div>

                        <div className="col-md-6">
                          <label htmlFor="tour-duration">Duration</label>
                          <input type="text" name="tour_duration" id="tour-duration" className="form-control" value={form.tour_duration} readOnly />
                        </div>

                        <div className="col-md-6">
                          <label htmlFor="departure-date">Departure Date</label>
                          <input type="date" name="departure_date" id="departure-date" className="form-control" required value={form.departure_date} onChange={onChange} />
                        </div>

                        <div className="col-md-6">
                          <label htmlFor="return-date">Return Date</label>
                          <input type="date" name="return_date" id="return-date" className="form-control" required value={form.return_date} onChange={onChange} />
                        </div>

                        <div className="col-md-4">
                          <label htmlFor="adults">Adults</label>
                          <select name="adults" id="adults" className="form-select" required value={form.adults} onChange={onChange}>
                            <option value="1">1 Adult</option>
                            <option value="2">2 Adults</option>
                            <option value="3">3 Adults</option>
                            <option value="4">4 Adults</option>
                          </select>
                        </div>

                        <div className="col-md-4">
                          <label htmlFor="children">Children (2-12)</label>
                          <select name="children" id="children" className="form-select" value={form.children} onChange={onChange}>
                            <option value="0">0 Children</option>
                            <option value="1">1 Child</option>
                            <option value="2">2 Children</option>
                            <option value="3">3 Children</option>
                          </select>
                        </div>

                        <div className="col-md-4">
                          <label htmlFor="infants">Infants (0-2)</label>
                          <select name="infants" id="infants" className="form-select" value={form.infants} onChange={onChange}>
                            <option value="0">0 Infants</option>
                            <option value="1">1 Infant</option>
                            <option value="2">2 Infants</option>
                          </select>
                        </div>
                      </div>
                    </div>{/* End Step 1 */}

                    {/* Step 2: Traveler Information */}
                    <div className={`form-step tab-pane fade${step === 2 ? ' show active' : ''}`} id="travel-booking-step-2" role="tabpanel">
                      <h4>Traveler Information</h4>

                      <div className="traveler-info">
                        <h5>Lead Traveler</h5>
                        <div className="row gy-3">
                          <div className="col-md-6">
                            <label htmlFor="first-name">First Name</label>
                            <input type="text" name="first_name" id="first-name" className="form-control" required value={form.first_name} onChange={onChange} />
                          </div>
                          <div className="col-md-6">
                            <label htmlFor="last-name">Last Name</label>
                            <input type="text" name="last_name" id="last-name" className="form-control" required value={form.last_name} onChange={onChange} />
                          </div>
                          <div className="col-md-6">
                            <label htmlFor="email">Email Address</label>
                            <input type="email" name="email" id="email" className="form-control" required value={form.email} onChange={onChange} />
                          </div>
                          <div className="col-md-6">
                            <label htmlFor="phone">Phone Number</label>
                            <input type="tel" name="phone" id="phone" className="form-control" required value={form.phone} onChange={onChange} />
                          </div>
                          <div className="col-md-6">
                            <label htmlFor="nationality">Nationality</label>
                            <select name="nationality" id="nationality" className="form-select" required value={form.nationality} onChange={onChange}>
                              <option value="">Select nationality...</option>
                              <option value="NP">Nepal</option>
                              <option value="US">United States</option>
                              <option value="CA">Canada</option>
                              <option value="UK">United Kingdom</option>
                              <option value="AU">Australia</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="special-requirements">
                        <h5>Special Requirements</h5>
                        <div className="row gy-3">
                          <div className="col-12">
                            <label htmlFor="dietary">Dietary Restrictions</label>
                            <textarea name="dietary" id="dietary" className="form-control" rows="3" placeholder="Please mention any dietary restrictions or food allergies..." value={form.dietary} onChange={onChange}></textarea>
                          </div>
                          <div className="col-12">
                            <label htmlFor="special-requests">Special Requests</label>
                            <textarea name="special_requests" id="special-requests" className="form-control" rows="3" placeholder="Any special requests or accessibility needs..." value={form.special_requests} onChange={onChange}></textarea>
                          </div>
                        </div>
                      </div>
                    </div>{/* End Step 2 */}

                    {/* Step 3: Add-ons & Extras */}
                    <div className={`form-step tab-pane fade${step === 3 ? ' show active' : ''}`} id="travel-booking-step-3" role="tabpanel">
                      <h4>Enhance Your Experience</h4>

                      <div className="addon-options">
                        <div className="addon-item">
                          <div className="addon-details">
                            <div className="addon-check">
                              <input type="checkbox" name="travel_insurance" id="travel-insurance" value="yes" checked={form.travel_insurance} onChange={onChange} />
                              <label htmlFor="travel-insurance">
                                <h5>Travel Insurance</h5>
                                <p>Comprehensive coverage for your trip including medical emergencies and cancellations.</p>
                              </label>
                            </div>
                            <div className="addon-price">
                              <span className="price">Rs 89</span>
                              <span className="period">per person</span>
                            </div>
                          </div>
                        </div>

                        <div className="addon-item">
                          <div className="addon-details">
                            <div className="addon-check">
                              <input type="checkbox" name="airport_transfer" id="airport-transfer" value="yes" checked={form.airport_transfer} onChange={onChange} />
                              <label htmlFor="airport-transfer">
                                <h5>Airport Transfer</h5>
                                <p>Private pickup and drop-off service from/to the airport with comfortable vehicle.</p>
                              </label>
                            </div>
                            <div className="addon-price">
                              <span className="price">Rs 45</span>
                              <span className="period">per trip</span>
                            </div>
                          </div>
                        </div>

                        <div className="addon-item">
                          <div className="addon-details">
                            <div className="addon-check">
                              <input type="checkbox" name="extra_nights" id="extra-nights" value="yes" checked={form.extra_nights} onChange={onChange} />
                              <label htmlFor="extra-nights">
                                <h5>Extra Hotel Nights</h5>
                                <p>Extend your stay with additional nights at premium hotels before or after your tour.</p>
                              </label>
                            </div>
                            <div className="addon-price">
                              <span className="price">Rs 120</span>
                              <span className="period">per night</span>
                            </div>
                          </div>
                        </div>

                        <div className="addon-item">
                          <div className="addon-details">
                            <div className="addon-check">
                              <input type="checkbox" name="local_guide" id="local-guide" value="yes" checked={form.local_guide} onChange={onChange} />
                              <label htmlFor="local-guide">
                                <h5>Private Local Guide</h5>
                                <p>Personal guide for exclusive insights and customized exploration of hidden gems.</p>
                              </label>
                            </div>
                            <div className="addon-price">
                              <span className="price">Rs 199</span>
                              <span className="period">per day</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>{/* End Step 3 */}

                    {/* Step 4: Payment Information */}
                    <div className={`form-step tab-pane fade${step === 4 ? ' show active' : ''}`} id="travel-booking-step-4" role="tabpanel">
                      <h4>Payment Information</h4>

                      <div className="payment-methods">
                        <div className="method-selector">
                          <input type="radio" name="payment_method" id="credit-card" value="credit_card" checked={form.payment_method === 'credit_card'} onChange={onChange} />
                          <label htmlFor="credit-card"><i className="bi bi-credit-card"></i> Credit Card</label>
                        </div>
                        <div className="method-selector">
                          <input type="radio" name="payment_method" id="paypal" value="paypal" checked={form.payment_method === 'paypal'} onChange={onChange} />
                          <label htmlFor="paypal"><i className="bi bi-paypal"></i> PayPal</label>
                        </div>
                        <div className="method-selector">
                          <input type="radio" name="payment_method" id="bank-transfer" value="bank_transfer" checked={form.payment_method === 'bank_transfer'} onChange={onChange} />
                          <label htmlFor="bank-transfer"><i className="bi bi-bank"></i> Bank Transfer</label>
                        </div>
                      </div>

                      <div className="payment-details">
                        <div className="row gy-3">
                          <div className="col-12">
                            <label htmlFor="card-name">Cardholder Name</label>
                            <input type="text" name="card_name" id="card-name" className="form-control" required value={form.card_name} onChange={onChange} />
                          </div>
                          <div className="col-md-8">
                            <label htmlFor="card-number">Card Number</label>
                            <input type="text" name="card_number" id="card-number" className="form-control" placeholder="1234 5678 9012 3456" required value={form.card_number} onChange={onChange} />
                          </div>
                          <div className="col-md-4">
                            <label htmlFor="card-cvv">CVV</label>
                            <input type="text" name="card_cvv" id="card-cvv" className="form-control" placeholder="123" required value={form.card_cvv} onChange={onChange} />
                          </div>
                          <div className="col-md-6">
                            <label htmlFor="card-expiry-month">Expiry Month</label>
                            <select name="card_expiry_month" id="card-expiry-month" className="form-select" required value={form.card_expiry_month} onChange={onChange}>
                              <option value="">Month</option>
                              <option value="01">01</option>
                              <option value="02">02</option>
                              <option value="03">03</option>
                              <option value="04">04</option>
                              <option value="05">05</option>
                              <option value="06">06</option>
                              <option value="07">07</option>
                              <option value="08">08</option>
                              <option value="09">09</option>
                              <option value="10">10</option>
                              <option value="11">11</option>
                              <option value="12">12</option>
                            </select>
                          </div>
                          <div className="col-md-6">
                            <label htmlFor="card-expiry-year">Expiry Year</label>
                            <select name="card_expiry_year" id="card-expiry-year" className="form-select" required value={form.card_expiry_year} onChange={onChange}>
                              <option value="">Year</option>
                              <option value="2024">2024</option>
                              <option value="2025">2025</option>
                              <option value="2026">2026</option>
                              <option value="2027">2027</option>
                              <option value="2028">2028</option>
                              <option value="2029">2029</option>
                            </select>
                          </div>
                        </div>

                        <div className="secure-payment">
                          <i className="bi bi-shield-check"></i>
                          <span>Your payment information is secure and encrypted</span>
                        </div>
                      </div>

                      <div className="terms-agreement">
                        <div className="form-check">
                          <input type="checkbox" name="terms_agreement" id="terms-agreement" className="form-check-input" required checked={form.terms_agreement} onChange={onChange} />
                          <label htmlFor="terms-agreement" className="form-check-label">
                            I agree to the <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a>
                          </label>
                        </div>
                      </div>

                      {status === 'loading' && <div className="loading" style={{ display: 'block' }}>Loading</div>}
                      {status === 'error' && <div className="error-message" style={{ display: 'block' }}>{error}</div>}
                      {status === 'sent' && (
                        <div className="sent-message" style={{ display: 'block' }}>
                          Your booking request has been sent. Thank you!
                        </div>
                      )}

                      <div className="form-navigation">
                        <button type="submit" className="btn btn-book" onClick={onCompleteClick} disabled={status === 'loading'}>
                          Complete Booking
                        </button>
                      </div>
                    </div>{/* End Step 4 */}

                  </div>{/* End Tab Content */}

                </form>{/* End Booking Form */}
              </div>
            </div>

            {/* Booking Summary Sidebar */}
            <div className="col-lg-4">
              <div className="booking-summary" data-aos="fade-up" data-aos-delay="400">
                <div className="summary-header">
                  <h4>Booking Summary</h4>
                </div>

                <div className="selected-tour">
                  <img src="/assets/nepal/langtang.jpg" alt="Selected Tour" className="img-fluid" />
                  <div className="tour-info">
                    <h5>Amazing Bali Adventure</h5>
                    <p><i className="bi bi-calendar"></i> 7 Days / 6 Nights</p>
                    <p><i className="bi bi-geo-alt"></i> Bali, Indonesia</p>
                  </div>
                </div>

                <div className="booking-details">
                  <div className="detail-item">
                    <span className="label">Departure:</span>
                    <span className="value">Select dates</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Travelers:</span>
                    <span className="value">2 Adults</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Duration:</span>
                    <span className="value">7 Days</span>
                  </div>
                </div>

                <div className="price-breakdown">
                  <div className="price-item">
                    <span className="description">Base Price (2 Adults)</span>
                    <span className="amount">Rs 1,899</span>
                  </div>
                  <div className="price-item">
                    <span className="description">Travel Insurance</span>
                    <span className="amount">Rs 178</span>
                  </div>
                  <div className="price-item">
                    <span className="description">Airport Transfer</span>
                    <span className="amount">Rs 90</span>
                  </div>
                  <div className="price-item tax-item">
                    <span className="description">Taxes & Fees</span>
                    <span className="amount">Rs 156</span>
                  </div>
                  <div className="price-total">
                    <span className="description">Total Amount</span>
                    <span className="amount">Rs 2,323</span>
                  </div>
                </div>

                <div className="help-section">
                  <h5>Need Help?</h5>
                  <p>Our travel experts are here to assist you</p>
                  <div className="contact-info">
                    <p><i className="bi bi-telephone"></i> +977 1 441 2345</p>
                    <p><i className="bi bi-envelope"></i> <a href="mailto:bookings@example.com">bookings@example.com</a></p>
                  </div>
                  <div className="support-hours">
                    <small>Available 24/7</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>{/* /Travel Booking Section */}
    </>
  )
}
