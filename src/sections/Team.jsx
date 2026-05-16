import React from 'react'
import { Linkedin, Twitter, Mail } from 'lucide-react'
import './Team.css'

const team = [
  { name: 'Founder & CEO', initials: 'MT', role: 'Leadership', color: '#29c4f8', bio: 'Visionary entrepreneur and technology enthusiast driving Mehens Technologies\' mission to empower businesses across Africa with innovative digital solutions.' },
  { name: 'Lead Developer', initials: 'LD', role: 'Engineering', color: '#ffb007', bio: 'Full-stack expert building scalable web and mobile solutions with modern frameworks and best practices in software engineering.' },
  { name: 'Creative Director', initials: 'CD', role: 'Design', color: '#1171b4', bio: 'Crafting compelling brand identities and user experiences that resonate with audiences and drive measurable business results.' },
  { name: 'IT Consultant', initials: 'IC', role: 'Consultancy', color: '#29c4f8', bio: 'Strategic technology advisor helping organizations navigate digital transformation and optimize their IT infrastructure.' },
  { name: 'Digital Marketer', initials: 'DM', role: 'Marketing', color: '#ffb007', bio: 'Data-driven marketing specialist who grows brands online through strategic SEO, social media, and performance campaigns.' },
  { name: 'Network Engineer', initials: 'NE', role: 'Networking', color: '#1171b4', bio: 'Infrastructure specialist deploying secure, high-performance network solutions for enterprises across Nigeria.' },
]

export default function Team() {
  return (
    <section id="team" className="team">
      <div className="team-top">
        <div className="container">
          <div className="team-header">
            <div className="section-tag">Our Team</div>
            <h2 className="team-title">The minds behind<br />every great solution</h2>
            <p className="team-sub">
              A passionate, multidisciplinary team of 5–10 professionals united by a shared
              commitment to innovation, excellence, and impact.
            </p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="team-grid">
          {team.map(m => (
            <div key={m.name} className="team-card" style={{ '--tc': m.color }}>
              <div className="tc-avatar" style={{ background: `${m.color}18`, color: m.color }}>
                {m.initials}
              </div>
              <div className="tc-role-badge" style={{ background: `${m.color}15`, color: m.color }}>
                {m.role}
              </div>
              <h3 className="tc-name">{m.name}</h3>
              <p className="tc-bio">{m.bio}</p>
              <div className="tc-socials">
                <button className="tc-social-btn" aria-label="LinkedIn"><Linkedin size={15} /></button>
                <button className="tc-social-btn" aria-label="Twitter"><Twitter size={15} /></button>
                <button className="tc-social-btn" aria-label="Email"><Mail size={15} /></button>
              </div>
            </div>
          ))}
        </div>

        <div className="team-join">
          <div className="tj-inner">
            <div>
              <h3>Want to join our team?</h3>
              <p>We're always looking for talented, passionate people who want to make an impact.</p>
            </div>
            <button onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}>
              Send Your CV →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
