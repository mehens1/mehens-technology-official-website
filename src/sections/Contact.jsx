import React, { useState } from 'react'
import { MapPin, Phone, Mail, Globe, Send, CheckCircle } from 'lucide-react'
import './Contact.css'

const contactInfo = [
  { icon: MapPin, label: 'Address', value: 'Guzape, Abuja, FCT, Nigeria' },
  { icon: Phone, label: 'Phone', value: '+234 000 000 0000' },
  { icon: Mail, label: 'Email', value: 'info@mehenstechnology.com' },
  { icon: Globe, label: 'Website', value: 'www.mehenstechnology.com' },
]

const services = ['Custom Software Development', 'Technology Consultancy', 'Graphics & Creative Design', 'Computer Networking', 'IT Training', 'Digital Marketing', 'Other']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1800)
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-header">
          <div className="section-tag">Get In Touch</div>
          <h2 className="contact-title">Ready to build something<br />remarkable together?</h2>
          <p className="contact-sub">
            Tell us about your project. We'll get back to you within 24 hours.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-left">
            <div className="contact-info-cards">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div key={label} className="contact-info-card">
                  <div className="ci-icon"><Icon size={18} /></div>
                  <div>
                    <div className="ci-label">{label}</div>
                    <div className="ci-value">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-map-placeholder">
              <div className="map-pin-icon"><MapPin size={32} color="#29c4f8" /></div>
              <div className="map-label">Guzape, Abuja</div>
              <div className="map-sub">Federal Capital Territory, Nigeria</div>
            </div>

            <div className="contact-social-row">
              {['LinkedIn', 'Twitter', 'Instagram', 'Facebook'].map(s => (
                <button key={s} className="social-chip">{s}</button>
              ))}
            </div>
          </div>

          <div className="contact-right">
            {submitted ? (
              <div className="contact-success">
                <CheckCircle size={56} color="#29c4f8" />
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will contact you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)}>Send Another Message</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3 className="form-title">Send us a message</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input name="name" placeholder="Your full name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input name="phone" placeholder="+234 000 000 0000" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Service Needed *</label>
                    <select name="service" value={form.service} onChange={handleChange} required>
                      <option value="">Select a service</option>
                      {services.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your project, goals, timeline, and budget..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="form-submit" disabled={loading}>
                  {loading ? (
                    <span className="form-loading">Sending...</span>
                  ) : (
                    <><Send size={16} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
