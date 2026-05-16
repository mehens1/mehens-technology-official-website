import React, { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import './Portfolio.css'

const filters = ['All', 'Web App', 'Mobile App', 'Branding', 'Networking']

const projects = [
  { title: 'E-Commerce Platform', cat: 'Web App', tags: ['React', 'Node.js', 'MongoDB'], color: '#29c4f8', emoji: '🛍️', desc: 'Full-stack e-commerce solution with real-time inventory, payment integration and admin dashboard.' },
  { title: 'Healthcare Mobile App', cat: 'Mobile App', tags: ['Flutter', 'Firebase'], color: '#ffb007', emoji: '🏥', desc: 'Patient management and appointment scheduling app for a private clinic in Abuja.' },
  { title: 'Corporate Rebrand', cat: 'Branding', tags: ['Brand Identity', 'UI/UX'], color: '#1171b4', emoji: '✨', desc: 'Complete visual rebrand including logo, brand guide, stationery and digital assets.' },
  { title: 'School Management System', cat: 'Web App', tags: ['Vue.js', 'Laravel', 'MySQL'], color: '#29c4f8', emoji: '🎓', desc: 'Comprehensive portal for student records, attendance, results and fee management.' },
  { title: 'Logistics Tracking App', cat: 'Mobile App', tags: ['React Native', 'Google Maps API'], color: '#ffb007', emoji: '🚚', desc: 'Real-time package tracking and delivery management for a logistics company.' },
  { title: 'Corporate Network Deployment', cat: 'Networking', tags: ['Cisco', 'VPN', 'Firewall'], color: '#1171b4', emoji: '🔗', desc: 'Enterprise-grade network infrastructure design and deployment for a multi-floor office.' },
]

export default function Portfolio() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? projects : projects.filter(p => p.cat === filter)

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="portfolio-header">
          <div className="section-tag">Our Work</div>
          <h2 className="portfolio-title">Projects that speak<br />for themselves</h2>
          <p className="portfolio-sub">
            A selection of projects we've delivered for clients across various industries.
          </p>
        </div>

        <div className="portfolio-filters">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtered.map(p => (
            <div key={p.title} className="project-card" style={{ '--pcolor': p.color }}>
              <div className="pc-visual" style={{ background: `${p.color}12` }}>
                <span className="pc-emoji">{p.emoji}</span>
                <div className="pc-color-bar" style={{ background: p.color }} />
              </div>
              <div className="pc-body">
                <div className="pc-cat">{p.cat}</div>
                <h3 className="pc-title">{p.title}</h3>
                <p className="pc-desc">{p.desc}</p>
                <div className="pc-tags">
                  {p.tags.map(t => (
                    <span key={t} className="pc-tag">{t}</span>
                  ))}
                </div>
              </div>
              <div className="pc-hover-overlay">
                <ExternalLink size={20} />
                <span>View Project</span>
              </div>
            </div>
          ))}
        </div>

        <div className="portfolio-cta">
          <p>Have a project in mind?</p>
          <button
            onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Let's build it together →
          </button>
        </div>
      </div>
    </section>
  )
}
