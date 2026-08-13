import { useEffect, useRef } from 'react'
import profile from '../data/profile'
import './About.css'

const highlights = [
  { icon: '🚀', title: 'Performans Odaklı', desc: 'Her projede hız, verimlilik ve ölçeklenebilirliği ön planda tutuyorum.' },
  { icon: '🎨', title: 'Kullanıcı Deneyimi', desc: 'Sezgisel ve güzel arayüzler tasarlamak benim için bir tutku.' },
  { icon: '🔧', title: 'Clean Code', desc: 'Okunabilir, sürdürülebilir ve test edilebilir kod yazmaya özen gösteriyorum.' },
  { icon: '🌐', title: 'Çok Katmanlı', desc: 'Frontend\'den backend\'e, veritabanından buluta kadar uçtan uca çözümler üretiyorum.' },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    const els = sectionRef.current?.querySelectorAll('.animate-ready')
    els?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="about-bg-accent" />
      <div className="container">
        <div className="about-grid">
          {/* Sol kolon: Avatar + bilgi kartı */}
          <div className="about-left animate-ready">
            <div className="about-avatar-wrapper">
              <div className="about-avatar">
                <div className="about-avatar-inner">
                  <span>{profile.initials}</span>
                </div>
              </div>
              <div className="about-avatar-ring" />
              <div className="about-avatar-ring about-avatar-ring--2" />

              <div className="about-status glass-card">
                <span className="about-status-dot" />
                <span>Projelere açık</span>
              </div>
            </div>

            {/* profile.js'deki infoCard buraya yansır — güncelle! */}
            <div className="about-info glass-card">
              {profile.infoCard.map(item => (
                <div key={item.label} className="about-info-item">
                  <span className="about-info-label">{item.label}</span>
                  <span className="about-info-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sağ kolon: Biyografi + özellikler */}
          <div className="about-right">
            <div className="animate-ready">
              <div className="badge">💡 Hakkımda</div>
              <h2 className="section-title">
                Kod Yazarken <span className="gradient-text">Geliştiriyorum</span>
              </h2>
              {/* profile.js'deki aboutLong paragrafları */}
              {profile.aboutLong.map((paragraph, i) => (
                <p key={i} className="about-text">{paragraph}</p>
              ))}
            </div>

            <div className="about-highlights animate-ready">
              {highlights.map((item) => (
                <div key={item.title} className="about-highlight glass-card">
                  <span className="about-highlight-icon">{item.icon}</span>
                  <div>
                    <h4 className="about-highlight-title">{item.title}</h4>
                    <p className="about-highlight-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-actions animate-ready">
              <a href={profile.cvUrl} className="btn-primary" download id="about-cv-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                CV İndir
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="btn-secondary" id="about-linkedin-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
