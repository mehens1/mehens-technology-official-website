import React, { useState } from 'react'
import { Code2, Cpu, Palette, Network, GraduationCap, TrendingUp, ArrowRight } from 'lucide-react'
import './Services.css'

const services = [
  {
    icon: Code2,
    color: '#29c4f8',
    title: 'Custom Software Development',
    short: 'Mobile, web & enterprise solutions built for scale.',
    desc: 'We design and build cutting-edge mobile applications (Android, iOS, Cross-Platform), web applications, and enterprise software solutions tailored to your unique business needs.',
    items: ['Mobile App Development (Android, iOS, Cross-Platform)', 'Web Application Development', 'Enterprise Software Solutions', 'API Design & Integration'],
  },
  {
    icon: Cpu,
    color: '#ffb007',
    title: 'Technology Consultancy',
    short: 'Strategic IT guidance for digital transformation.',
    desc: 'Our expert consultants help you navigate complex technology landscapes, define IT strategies, and implement systems that align with your business goals and long-term vision.',
    items: ['IT Strategy & Digital Transformation', 'System Architecture & Integration', 'Business Process Automation', 'Technology Audits & Advisory'],
  },
  {
    icon: Palette,
    color: '#1171b4',
    title: 'Graphics & Creative Design',
    short: 'Compelling visuals that tell your brand story.',
    desc: 'From brand identity to UI/UX design and marketing graphics, our creative team delivers visuals that communicate powerfully and leave a lasting impression.',
    items: ['Brand Identity Design', 'UI/UX Design & Prototyping', 'Marketing & Promotional Graphics', 'Print & Digital Media Design'],
  },
  {
    icon: Network,
    color: '#29c4f8',
    title: 'Computer Networking',
    short: 'Reliable infrastructure for seamless connectivity.',
    desc: 'We plan, deploy, and manage network infrastructure that keeps your organization connected, secure, and operating at peak performance.',
    items: ['Network Setup & Management', 'Infrastructure Deployment', 'Cybersecurity Solutions', 'Remote Access & VPN Setup'],
  },
  {
    icon: GraduationCap,
    color: '#ffb007',
    title: 'Trainings & Capacity Building',
    short: 'Empowering teams with tomorrow\'s tech skills.',
    desc: 'Our training programs equip individuals and organizations with the digital skills, knowledge, and tools needed to thrive in today\'s technology-driven world.',
    items: ['Digital Skills Development', 'Corporate IT Training', 'Emerging Tech Workshops', 'Certified Professional Courses'],
  },
  {
    icon: TrendingUp,
    color: '#1171b4',
    title: 'Digital Marketing',
    short: 'Data-driven campaigns that grow your brand.',
    desc: 'We craft and execute data-driven digital marketing strategies that increase your online visibility, engage your target audience, and drive measurable results.',
    items: ['Social Media Marketing & Management', 'SEO & Online Advertising', 'Data-Driven Marketing Campaigns', 'Content Strategy & Creation'],
  },
]

export default function Services() {
  const [active, setActive] = useState(null)

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-header">
          <div className="section-tag">What We Do</div>
          <h2 className="services-title">
            End-to-end technology<br />solutions for every need
          </h2>
          <p className="services-sub">
            From ideation to deployment and beyond — we cover the full spectrum of digital services
            your business needs to grow and compete.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => {
            const Icon = s.icon
            const isActive = active === i
            return (
              <div
                key={s.title}
                className={`service-card ${isActive ? 'active' : ''}`}
                onClick={() => setActive(isActive ? null : i)}
                style={{ '--accent': s.color }}
              >
                <div className="sc-top">
                  <div className="sc-icon" style={{ background: `${s.color}18`, color: s.color }}>
                    <Icon size={24} />
                  </div>
                  <div className="sc-num">0{i + 1}</div>
                </div>
                <h3 className="sc-title">{s.title}</h3>
                <p className="sc-short">{s.short}</p>

                <div className={`sc-expand ${isActive ? 'open' : ''}`}>
                  <p className="sc-desc">{s.desc}</p>
                  <ul className="sc-list">
                    {s.items.map(item => (
                      <li key={item}>
                        <span className="sc-bullet" style={{ background: s.color }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sc-cta">
                  <span>{isActive ? 'Show less' : 'Learn more'}</span>
                  <ArrowRight size={14} className={`sc-arrow ${isActive ? 'rotated' : ''}`} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
