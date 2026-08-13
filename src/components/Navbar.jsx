import { useState, useEffect } from 'react'
import './Navbar.css'

const navItems = [
  { id: 'hero', label: 'Ana Sayfa' },
  { id: 'about', label: 'Hakkımda' },
  { id: 'skills', label: 'Yetenekler' },
  { id: 'projects', label: 'Projeler' },
  { id: 'experience', label: 'Deneyim' },
  { id: 'contact', label: 'İletişim' },
]

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-container">
        <button className="navbar-logo" onClick={() => scrollTo('hero')}>
          <span className="gradient-text">Enes Talay</span>

        </button>

        <ul className="navbar-links">
          {navItems.map(item => (
            <li key={item.id}>
              <button
                className={`navbar-link ${activeSection === item.id ? 'navbar-link--active' : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
                {activeSection === item.id && <span className="navbar-link-indicator" />}
              </button>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="btn-primary navbar-cta"
          onClick={(e) => { e.preventDefault(); scrollTo('contact') }}
        >
          İletişime Geç
        </a>

        <button
          className={`navbar-hamburger ${mobileOpen ? 'navbar-hamburger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menüyü aç"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar-mobile ${mobileOpen ? 'navbar-mobile--open' : ''}`}>
        <ul>
          {navItems.map(item => (
            <li key={item.id}>
              <button
                className={`navbar-mobile-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
