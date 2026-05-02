// pages/Contact.jsx

import { useState } from 'react'
import ContactForm from '../components/ContactForm.jsx'
import Alert from '../components/Alert.jsx'

const Contact = () => {
  const [successMsg, setSuccessMsg] = useState('')

  return (
    <div className="container py-5">

      <h2 className="section-title animate-fade-up">Contact Me</h2>

      {successMsg && (
        <Alert type="success" message={successMsg} onClose={() => setSuccessMsg('')} />
      )}

      <div className="row g-5 align-items-start mt-1">

        {/* Info Panel */}
        <div className="col-lg-4 animate-fade-left delay-1">
          <div
            className="card border-0 shadow-sm p-4 h-100"
            style={{ background: 'linear-gradient(135deg,#0f172a,#0e7490)', color: '#fff', borderRadius: 'var(--radius)' }}
          >
            <h5 className="fw-bold mb-4">Get In Touch</h5>

            {[
              { icon: '📧', label: 'Email',      value: 'jayanta.dey@northsouth.edu', href: 'mailto:jayanta.dey@northsouth.edu' },
              { icon: '📍', label: 'Location',   value: 'Dhaka, Bangladesh',          href: null },
              { icon: '🎓', label: 'University', value: 'North South University',     href: null },
            ].map(item => (
              <div className="d-flex align-items-center mb-4" key={item.label}>
                <div className="me-3 fs-4">{item.icon}</div>
                <div>
                  <small style={{ opacity: 0.7, display: 'block' }}>{item.label}</small>
                  {item.href
                    ? <a href={item.href} className="fw-semibold text-white" style={{ textDecoration: 'none', wordBreak: 'break-all' }}>{item.value}</a>
                    : <span className="fw-semibold">{item.value}</span>
                  }
                </div>
              </div>
            ))}

            <hr style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
            <div className="mt-2">
              <small style={{ opacity: 0.7, display: 'block', marginBottom: '8px' }}>Availability</small>
              <span className="badge" style={{ background: 'var(--accent)', color: '#fff' }}>
                ✅ Open to Internships
              </span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="col-lg-8 animate-fade-right delay-2">
          <div className="card border-0 shadow p-4">
            <h5 className="fw-bold mb-4">Send a Message</h5>
            <ContactForm
              onSuccess={() =>
                setSuccessMsg('✅ Message sent! Thank you. I\'ll get back to you soon.')
              }
            />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Contact
