import { useState } from 'react'

import { apiPost } from '../api'

const INITIAL = {
  destination: '',
  checkin: '',
  checkout: '',
  adults: '1',
  children: '0',
  tour_type: '',
}

export default function BookingForm() {
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      await apiPost('/bookings/', {
        destination: form.destination,
        departure_date: form.checkin || null,
        return_date: form.checkout || null,
        adults: Number(form.adults),
        children: Number(form.children),
        tour_type: form.tour_type,
        message: 'Quick trip enquiry from the home page booking form.',
      })
      setStatus('sent')
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  return (
    <div className="booking-form-wrapper" data-aos="fade-left" data-aos-delay="200">
      <div className="booking-form">
        <h3 className="form-title">Plan Your Adventure</h3>
        <form onSubmit={onSubmit}>
          <div className="form-group mb-3">
            <label htmlFor="destination">Destination</label>
            <select name="destination" id="destination" className="form-select" required value={form.destination} onChange={onChange}>
              <option value="">Choose your destination</option>
              <option value="europe">Europe</option>
              <option value="asia">Asia</option>
              <option value="america">America</option>
              <option value="africa">Africa</option>
              <option value="oceania">Oceania</option>
            </select>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label htmlFor="checkin">Departure Date</label>
                <input type="date" name="checkin" id="checkin" className="form-control" required value={form.checkin} onChange={onChange} />
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label htmlFor="checkout">Return Date</label>
                <input type="date" name="checkout" id="checkout" className="form-control" required value={form.checkout} onChange={onChange} />
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label htmlFor="adults">Adults</label>
                <select name="adults" id="adults" className="form-select" required value={form.adults} onChange={onChange}>
                  <option value="1">1 Adult</option>
                  <option value="2">2 Adults</option>
                  <option value="3">3 Adults</option>
                  <option value="4">4+ Adults</option>
                </select>
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label htmlFor="children">Children</label>
                <select name="children" id="children" className="form-select" value={form.children} onChange={onChange}>
                  <option value="0">No Children</option>
                  <option value="1">1 Child</option>
                  <option value="2">2 Children</option>
                  <option value="3">3+ Children</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-group mb-3">
            <label htmlFor="tour-type">Tour Type</label>
            <select name="tour_type" id="tour-type" className="form-select" required value={form.tour_type} onChange={onChange}>
              <option value="">Select tour type</option>
              <option value="adventure">Adventure</option>
              <option value="cultural">Cultural</option>
              <option value="relaxation">Relaxation</option>
              <option value="family">Family</option>
              <option value="luxury">Luxury</option>
            </select>
          </div>

          {status === 'sent' && (
            <div className="sent-message" style={{ display: 'block' }}>
              Thank you! Our travel experts will get back to you shortly.
            </div>
          )}
          {status === 'error' && (
            <div className="error-message" style={{ display: 'block' }}>{error}</div>
          )}

          <button type="submit" className="btn btn-primary w-100" disabled={status === 'loading'}>
            {status === 'loading' ? 'Sending…' : 'Find Your Perfect Trip'}
          </button>
        </form>
      </div>
    </div>
  )
}
