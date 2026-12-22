import { useState } from 'react'

import { apiPost } from '../api'

export default function NewsletterForm({ variant = 'footer' }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      await apiPost('/newsletter/', { email })
      setStatus('sent')
      setEmail('')
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  const messages = (
    <>
      {status === 'loading' && <div className="loading" style={{ display: 'block' }}>Loading</div>}
      {status === 'error' && (
        <div className="error-message" style={{ display: 'block' }}>{error}</div>
      )}
      {status === 'sent' && (
        <div className="sent-message" style={{ display: 'block' }}>
          {variant === 'card'
            ? 'Welcome aboard! Check your email for exclusive offers.'
            : 'Your subscription request has been sent. Thank you!'}
        </div>
      )}
    </>
  )

  if (variant === 'card') {
    return (
      <form className="php-email-form newsletter-form" onSubmit={onSubmit}>
        <div className="form-wrapper">
          <input
            type="email"
            name="email"
            className="email-input"
            placeholder="Your email address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="subscribe-btn" aria-label="Subscribe">
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
        {messages}
        <div className="trust-indicators">
          <i className="bi bi-lock"></i>
          <span>We protect your privacy. Unsubscribe anytime.</span>
        </div>
      </form>
    )
  }

  return (
    <form className="php-email-form" onSubmit={onSubmit}>
      <div className="newsletter-form">
        <input
          type="email"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input type="submit" value="Subscribe" />
      </div>
      {messages}
    </form>
  )
}
