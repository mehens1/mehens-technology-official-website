import React, { useEffect, useRef } from 'react'
import { CheckCircle, Award, Users, Zap } from 'lucide-react'
import './About.css'

const highlights = [
  { icon: Award, text: 'CAC Incorporated — November 2025' },
  { icon: Users, text: 'Team of 5–10 skilled professionals' },
  { icon: Zap, text: 'Pioneering AI & Robotics innovation' },
  { icon: CheckCircle, text: 'Serving Nigerian & global markets' },
]

const values = [
  { label: 'Innovation', desc: 'Pushing the boundaries of technology to deliver smarter solutions.' },
  { label: 'Excellence', desc: 'Upholding the highest standards in every project we undertake.' },
  { label: 'Integrity', desc: 'Operating with full transparency, honesty, and accountability.' },
  { label: 'Customer-Centricity', desc: 'Designing with client growth and satisfaction at the core.' },
  { label: 'Collaboration', desc: 'Teamwork that sparks creativity and drives real results.' },
  { label: 'Future-Driven', desc: 'Preparing for the next wave in AI and emerging technologies.' },
]

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container about-inner">
        <div className="about-left">
          <div className="about-image-wrap">
            <div className="about-image-bg" />
            <div className="about-image-card main-card">
              <div className="about-logo-display">
                <svg width="70" height="70" viewBox="0 0 64 64" fill="none">
                  <path d="M8 52 L20 12 L32 40 L44 12 L56 52" stroke="#29c4f8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="52" cy="30" r="8" stroke="#ffb007" strokeWidth="2.5" fill="none"/>
                  <circle cx="52" cy="30" r="3" fill="#ffb007"/>
                </svg>
                <div>
                  <div className="ad-brand-name"><span>M</span>ehens</div>
                  <div className="ad-brand-sub">Technology Limited</div>
                </div>
              </div>
              <p className="about-card-text">
                "Empowering businesses with innovative, tailor-made digital solutions that drive growth and lasting impact."
              </p>
            </div>

            <div className="about-image-card float-card founded">
              <div className="fc-num">2018</div>
              <div className="fc-lbl">Founded</div>
            </div>

            <div className="about-image-card float-card mission">
              <div className="fc-icon-wrap">🌍</div>
              <div className="fc-lbl">Global Vision</div>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="section-tag">About Us</div>
          <h2 className="about-title">
            Transforming ideas into<br />
            <span className="title-accent">powerful digital realities</span>
          </h2>
          <p className="about-text">
            Mehens Technologies Limited is an Abuja-based technology and media company with a bold mission: to empower businesses, organizations, and individuals across Africa and beyond with innovative, affordable, and scalable digital solutions.
          </p>
          <p className="about-text">
            Founded in December 2018 and incorporated under the Corporate Affairs Commission in November 2025, we have grown from a creative technology business name into a fully incorporated Limited Liability Company — with our eyes firmly set on becoming a global leader in transformative technology, including AI and Robotics.
          </p>

          <div className="about-highlights">
            {highlights.map(({ icon: Icon, text }) => (
              <div key={text} className="highlight-item">
                <Icon size={16} color="#29c4f8" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="values-section">
        <div className="container">
          <div className="values-header">
            <div className="section-tag">Core Values</div>
            <h2 className="values-title">What drives us every day</h2>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={v.label} className="value-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="value-num">0{i + 1}</div>
                <div className="value-label">{v.label}</div>
                <div className="value-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
