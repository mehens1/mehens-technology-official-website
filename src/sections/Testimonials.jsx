import React, { useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import './Testimonials.css'

const testimonials = [
  { name: 'Aminu Bello', title: 'CEO, Bello Ventures', initials: 'AB', color: '#29c4f8', rating: 5, text: 'Mehens Technologies delivered our e-commerce platform on time and beyond our expectations. Their team was professional, responsive and truly understood our business needs from day one.' },
  { name: 'Dr. Chioma Obi', title: 'Director, HealthBridge Clinic', initials: 'CO', color: '#ffb007', rating: 5, text: 'The mobile app they built for our clinic completely transformed how we manage appointments and patient records. Exceptional quality and support throughout the entire project.' },
  { name: 'Emeka Nwachukwu', title: 'MD, LogiTrack Nigeria', initials: 'EN', color: '#1171b4', rating: 5, text: 'Our logistics tracking system is now seamless and real-time. Mehens truly understands technology and how to apply it to real business challenges. Highly recommended!' },
  { name: 'Fatima Abdullahi', title: 'Head of IT, Edu Group', initials: 'FA', color: '#29c4f8', rating: 5, text: 'The school management system they developed for us serves hundreds of students and staff without a glitch. Remarkable team with great technical depth and excellent communication.' },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(c => (c + 1) % testimonials.length)
  const t = testimonials[current]

  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <div className="section-tag">Testimonials</div>
          <h2 className="testimonials-title">What our clients say</h2>
        </div>

        <div className="testimonials-layout">
          <div className="testi-main">
            <div className="testi-quote">"</div>
            <p className="testi-text">{t.text}</p>
            <div className="testi-rating">
              {Array(t.rating).fill(0).map((_, i) => (
                <Star key={i} size={16} fill="#ffb007" color="#ffb007" />
              ))}
            </div>
            <div className="testi-author">
              <div className="testi-av" style={{ background: `${t.color}20`, color: t.color }}>
                {t.initials}
              </div>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.title}</div>
              </div>
            </div>
            <div className="testi-controls">
              <button className="testi-btn" onClick={prev}><ChevronLeft size={18} /></button>
              <div className="testi-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`testi-dot ${i === current ? 'active' : ''}`}
                    onClick={() => setCurrent(i)}
                  />
                ))}
              </div>
              <button className="testi-btn" onClick={next}><ChevronRight size={18} /></button>
            </div>
          </div>

          <div className="testi-side">
            {testimonials.map((t2, i) => (
              <div
                key={i}
                className={`testi-mini ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              >
                <div className="testi-mini-av" style={{ background: `${t2.color}20`, color: t2.color }}>
                  {t2.initials}
                </div>
                <div>
                  <div className="testi-mini-name">{t2.name}</div>
                  <div className="testi-mini-role">{t2.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
