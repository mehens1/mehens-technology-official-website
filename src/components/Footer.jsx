import React from 'react'
import { MapPin, Phone, Mail, Globe, Heart } from 'lucide-react'
import './Footer.css'

const footerLinks = {
  Services: ['Software Development', 'Technology Consultancy', 'Creative Design', 'Networking', 'IT Training', 'Digital Marketing'],
  Company: ['About Us', 'Our Team', 'Portfolio', 'Testimonials', 'Careers', 'Blog'],
  Contact: ['Guzape, Abuja, Nigeria', '+234 000 000 0000', 'info@mehenstechnology.com', 'www.mehenstechnology.com'],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-top-stripe" />

      <div className="footer-main">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
                <path d="M8 52 L20 12 L32 40 L44 12 L56 52" stroke="#29c4f8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="52" cy="30" r="8" stroke="#ffb007" strokeWidth="2.5" fill="none"/>
                <circle cx="52" cy="30" r="3" fill="#ffb007"/>
              </svg>
              <div>
                <div className="footer-logo-name"><span>M</span>ehens</div>
                <div className="footer-logo-sub">Technology Limited</div>
              </div>
            </div>
            <p className="footer-brand-desc">
              Empowering businesses, organizations, and individuals with innovative, tailor-made digital solutions. Building the future of Africa's digital economy.
            </p>
            <div className="footer-badge">
              <span className="fb-dot" />
              CAC Incorporated · November 2025
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group} className="footer-col">
              <h4 className="footer-col-title">{group}</h4>
              <ul>
                {items.map(item => (
                  <li key={item}>
                    <a className="footer-link">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="footer-copy">
            © {year} Mehens Technologies Limited. All rights reserved.
          </div>
          <div className="footer-made">
            Built with <Heart size={12} fill="#ff4757" color="#ff4757" /> in Abuja, Nigeria
          </div>
          <div className="footer-legal">
            <a>Privacy Policy</a>
            <a>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
