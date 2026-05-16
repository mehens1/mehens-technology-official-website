import React from 'react'
import { Shield, Clock, Globe, HeartHandshake, Lightbulb, BarChart3 } from 'lucide-react'
import './WhyUs.css'

const reasons = [
  { icon: Lightbulb, title: 'Innovation First', desc: 'We bring fresh, creative thinking to every challenge — delivering solutions that are smarter, faster, and more impactful.' },
  { icon: Shield, title: 'Trusted & Secure', desc: 'We operate with full transparency, honesty, and accountability. Your data, your business, your trust — always protected.' },
  { icon: Clock, title: 'On-Time Delivery', desc: 'We respect your timelines and deliver projects on schedule without compromising quality or cutting corners.' },
  { icon: Globe, title: 'Local Insight, Global Vision', desc: 'Deep understanding of African market dynamics combined with global technology standards and best practices.' },
  { icon: HeartHandshake, title: 'Long-Term Partnership', desc: 'We don\'t just deliver projects — we build lasting relationships that continue to add value beyond project completion.' },
  { icon: BarChart3, title: 'Measurable Results', desc: 'Every solution we build is designed with clear outcomes in mind. We track progress and ensure real business impact.' },
]

export default function WhyUs() {
  return (
    <section className="whyus">
      <div className="whyus-bg-pattern" />
      <div className="container">
        <div className="whyus-layout">
          <div className="whyus-left">
            <div className="section-tag">Why Mehens</div>
            <h2 className="whyus-title">Why businesses choose us<br />over the competition</h2>
            <p className="whyus-text">
              We are not just a technology company — we are your growth partner. Our multidisciplinary
              team combines deep technical expertise with creative problem-solving to deliver
              solutions that genuinely move the needle.
            </p>

            <div className="whyus-cta-wrap">
              <button
                className="whyus-cta-btn"
                onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              >
                Start a Project with Us
              </button>
              <div className="whyus-trust">
                <div className="trust-avatars">
                  {['M', 'T', 'A', 'K'].map(l => (
                    <div key={l} className="trust-av">{l}</div>
                  ))}
                </div>
                <div className="trust-text">
                  <strong>30+ happy clients</strong>
                  <span>and counting across Nigeria</span>
                </div>
              </div>
            </div>
          </div>

          <div className="whyus-right">
            {reasons.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="reason-card">
                <div className="reason-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="reason-title">{title}</div>
                  <div className="reason-desc">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
