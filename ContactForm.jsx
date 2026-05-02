// components/ContactForm.jsx
// Fully controlled form with instant validation feedback
// Props: onSuccess (fn called after successful submit)

import { useState } from 'react'
import Button from './Button.jsx'

const INITIAL = { name: '', email: '', subject: '', message: '' }
const INITIAL_ERRORS = { name: '', email: '', message: '' }

const ContactForm = ({ onSuccess }) => {
  const [fields, setFields]   = useState(INITIAL)
  const [errors, setErrors]   = useState(INITIAL_ERRORS)
  const [loading, setLoading] = useState(false)
  const [touched, setTouched] = useState({})

  // ---- Validation Rules ----
  const validate = (name, value) => {
    if (name === 'name') {
      if (!value.trim())        return 'Name is required.'
      if (value.trim().length < 2) return 'Name must be at least 2 characters.'
    }
    if (name === 'email') {
      if (!value.trim()) return 'Email is required.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return 'Enter a valid email address.'
    }
    if (name === 'message') {
      if (!value.trim())          return 'Message is required.'
      if (value.trim().length < 10) return 'Message must be at least 10 characters.'
    }
    return ''
  }

  // ---- Handlers ----
  const handleChange = (e) => {
    const { name, value } = e.target
    setFields(prev => ({ ...prev, [name]: value }))

    // Instant feedback after first touch
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validate(name, value) }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    setErrors(prev => ({ ...prev, [name]: validate(name, value) }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validate all required fields
    const newErrors = {
      name:    validate('name',    fields.name),
      email:   validate('email',   fields.email),
      message: validate('message', fields.message),
    }
    setErrors(newErrors)
    setTouched({ name: true, email: true, message: true })

    if (Object.values(newErrors).some(Boolean)) return

    // Simulate async send
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setFields(INITIAL)
      setErrors(INITIAL_ERRORS)
      setTouched({})
      onSuccess && onSuccess()
    }, 1400)
  }

  const inputClass = (field) => {
    if (!touched[field]) return 'form-control'
    return `form-control ${errors[field] ? 'is-invalid' : 'is-valid'}`
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row g-3">

        {/* Name */}
        <div className="col-sm-6">
          <label htmlFor="name" className="form-label">
            Full Name <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className={inputClass('name')}
            placeholder="Your full name"
            value={fields.name}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.name && errors.name && (
            <div className="invalid-feedback d-block" style={{ fontSize: '0.8rem', color: '#ef4444' }}>
              {errors.name}
            </div>
          )}
          {touched.name && !errors.name && (
            <div style={{ fontSize: '0.8rem', color: '#10b981' }}>✓ Looks good!</div>
          )}
        </div>

        {/* Email */}
        <div className="col-sm-6">
          <label htmlFor="email" className="form-label">
            Email <span className="text-danger">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className={inputClass('email')}
            placeholder="your@email.com"
            value={fields.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.email && errors.email && (
            <div className="invalid-feedback d-block" style={{ fontSize: '0.8rem', color: '#ef4444' }}>
              {errors.email}
            </div>
          )}
          {touched.email && !errors.email && (
            <div style={{ fontSize: '0.8rem', color: '#10b981' }}>✓ Looks good!</div>
          )}
        </div>

        {/* Subject */}
        <div className="col-12">
          <label htmlFor="subject" className="form-label">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            className="form-control"
            placeholder="e.g. Internship Inquiry"
            value={fields.subject}
            onChange={handleChange}
          />
        </div>

        {/* Message */}
        <div className="col-12">
          <label htmlFor="message" className="form-label">
            Message <span className="text-danger">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            className={inputClass('message')}
            rows="5"
            placeholder="Write your message here..."
            value={fields.message}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.message && errors.message && (
            <div className="invalid-feedback d-block" style={{ fontSize: '0.8rem', color: '#ef4444' }}>
              {errors.message}
            </div>
          )}
          {touched.message && !errors.message && (
            <div style={{ fontSize: '0.8rem', color: '#10b981' }}>✓ Looks good!</div>
          )}
        </div>

        {/* Buttons */}
        <div className="col-12 d-flex flex-wrap gap-2">
          <Button type="submit" variant="primary" className="px-5" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" />
                Sending...
              </>
            ) : 'Send Message ✉️'}
          </Button>
          <Button
            type="button"
            variant="outline-secondary"
            onClick={() => { setFields(INITIAL); setErrors(INITIAL_ERRORS); setTouched({}) }}
          >
            Clear
          </Button>
        </div>

      </div>
    </form>
  )
}

export default ContactForm
