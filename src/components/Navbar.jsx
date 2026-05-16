import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = links.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a className="navbar-logo" onClick={() => handleNav('#home')}>
          <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
            <path d="M8 52 L20 12 L32 40 L44 12 L56 52" stroke="#29c4f8" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="52" cy="30" r="7" stroke="#ffb007" strokeWidth="3" fill="none"/>
            <circle cx="52" cy="30" r="2.5" fill="#ffb007"/>
          </svg>
          <div className="logo-text">
            <span className="logo-m">M</span><span className="logo-ehens">ehens</span>
            <span className="logo-sub">Technology</span>
          </div>
        </a>

        <ul className="navbar-links">
          {links.map(l => (
            <li key={l.label}>
              <a
                className={`nav-link ${active === l.href.slice(1) ? 'active' : ''}`}
                onClick={() => handleNav(l.href)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button className="nav-cta" onClick={() => handleNav('#contact')}>
          Get Started
        </button>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {links.map(l => (
            <a key={l.label} className="mobile-link" onClick={() => handleNav(l.href)}>
              {l.label}
            </a>
          ))}
          <button className="nav-cta mobile-cta" onClick={() => handleNav('#contact')}>
            Get Started
          </button>
        </div>
      )}
    </nav>
  )
}
