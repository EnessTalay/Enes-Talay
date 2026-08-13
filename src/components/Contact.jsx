import { useState, useRef } from 'react'
import profile from '../data/profile'
import './Contact.css'

const socialLinks = [
  {
    name: 'GitHub',
    url: profile.socials.github,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
    color: '#f0f4ff',
  },
  {
    name: 'LinkedIn',
    url: profile.socials.linkedin,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    color: '#0077b5',
  },
].filter(s => s.url) // null olan sosyalleri filtrele


export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'
  const formRef = useRef(null)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          // Botları engellemek için
          botcheck: '',
        }),
      })

      const data = await res.json()

      if (data.success) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus(null), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus(null), 5000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus(null), 5000)
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="contact-bg-orb contact-bg-orb--1" />
      <div className="contact-bg-orb contact-bg-orb--2" />
      <div className="container">
        <div className="section-header">
          <div className="badge">📬 İletişim</div>
          <h2 className="section-title">
            Birlikte <span className="gradient-text">Çalışalım</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Yeni projeler, iş birlikleri veya sadece merhaba demek için ulaşın.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info">
            <div className="contact-info-card glass-card">
              <h3 className="contact-info-title">İletişime Geçin</h3>
              <p className="contact-info-text">
                Bir projeniz mi var? Bir sorunuz mu var? Hemen yazın, 
                24 saat içinde dönüş yapıyorum.
              </p>

              <div className="contact-details">
                {[
                  { label: 'Email',  value: profile.email,       icon: '✉️' },
                  { label: 'Konum',  value: profile.location,    icon: '📍' },
                  { label: 'Rol',    value: profile.currentRole, icon: '💼' },
                ].map(item => (
                  <div key={item.label} className="contact-detail">
                    <span className="contact-detail-icon">{item.icon}</span>
                    <div>
                      <span className="contact-detail-label">{item.label}</span>
                      <span className="contact-detail-value">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-socials">
                <p className="contact-socials-label">Sosyal Medya</p>
                <div className="contact-social-links">
                  {socialLinks.map(link => (
                    <a
                      key={link.name}
                      href={link.url}
                      className="contact-social-btn"
                      title={link.name}
                      target="_blank"
                      rel="noreferrer"
                      style={{ '--social-color': link.color }}
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrapper">
            <form ref={formRef} className="contact-form glass-card" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Ad Soyad</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Adınız Soyadınız"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">E-posta</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ornek@email.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Konu</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Projem hakkında..."
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Mesaj</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Merhaba, bir proje fikrim var..."
                  rows={6}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary contact-submit"
                disabled={status === 'sending'}
                id="contact-submit-btn"
              >
                {status === 'sending' ? (
                  <>
                    <span className="contact-spinner" />
                    Gönderiliyor...
                  </>
                ) : status === 'success' ? (
                  <>✅ Gönderildi! Teşekkürler</>
                ) : status === 'error' ? (
                  <>❌ Hata oluştu, tekrar dene</>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    Mesaj Gönder
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
