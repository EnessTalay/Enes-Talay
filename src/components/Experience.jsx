import { useEffect, useRef } from 'react'
import './Experience.css'

const experiences = [
  {
    type: 'work',
    period: 'Haz 2026 — Ağu 2026',
    duration: '3 ay',
    role: 'Yazılım Mühendisi',
    company: 'Youreye Teknoloji',
    workType: 'Stajyer · Hibrit',
    location: 'Ankara, Türkiye',
    description: 'Veri Analizi ve Görüntü İşleme alanlarında aktif olarak çalışıyorum. Gerçek dünya problemlerine yönelik yazılım çözümleri geliştiriyor, teknoloji ile pratik deneyim kazanıyorum.',
    highlights: ['Veri Analizi', 'Görüntü İşleme', 'Python', 'Makine Öğrenmesi'],
    color: '#6c63ff',
  },
]

const education = [
  {
    type: 'education',
    period: '2023 — 2027',
    degree: 'Lisans Derecesi',
    field: 'Yazılım Mühendisliği',
    school: 'Manisa Celal Bayar Üniversitesi',
    description: 'Yazılım Mühendisliği lisans programında eğitimime devam ediyorum. Algoritma, veri yapıları, web programlama ve yapay zeka konularında derin bir bilgi birikimi oluşturuyorum.',
    highlights: ['HTML & HTML5', 'JavaScript', 'Veri Yapıları', 'Algoritmalar', 'Veritabanı', 'Web Programlama'],
    color: '#00d4ff',
  },
]

export default function Experience() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.exp-item')
            items.forEach((item, i) => {
              setTimeout(() => item.classList.add('animate-in'), i * 150)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const allItems = [...experiences, ...education]

  return (
    <section id="experience" className="experience" ref={sectionRef}>
      <div className="exp-bg-accent" />
      <div className="container">
        <div className="section-header">
          <div className="badge">💼 Deneyim &amp; Eğitim</div>
          <h2 className="section-title">
            Kariyer <span className="gradient-text">Yolculuğum</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Profesyonel deneyimim ve akademik eğitimim.
          </p>
        </div>

        <div className="exp-timeline">
          <div className="exp-timeline-line" />

          {allItems.map((item, index) => (
            <div key={index} className="exp-item" style={{ '--exp-color': item.color }}>
              <div className="exp-dot">
                <div className="exp-dot-inner" />
              </div>

              {item.type === 'work' ? (
                <div className="exp-card glass-card">
                  <div className="exp-card-top">
                    <div>
                      <span className="exp-period">
                        {item.period}
                      </span>
                      <span className="exp-type">{item.workType}</span>
                    </div>
                    <div className="exp-company-badge" style={{ '--badge-color': item.color }}>
                      {item.company}
                    </div>
                  </div>

                  <h3 className="exp-role">{item.role}</h3>
                  <p className="exp-location">📍 {item.location}</p>
                  <p className="exp-desc">{item.description}</p>

                  <div className="exp-highlights">
                    {item.highlights.map(h => (
                      <span key={h} className="exp-highlight-tag">{h}</span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="exp-card exp-card--edu glass-card">
                  <div className="exp-card-top">
                    <div>
                      <span className="exp-period">{item.period}</span>
                      <span className="exp-type">{item.degree}</span>
                    </div>
                    <div className="exp-company-badge" style={{ '--badge-color': item.color }}>
                      🎓 Eğitim
                    </div>
                  </div>

                  <h3 className="exp-role">{item.field}</h3>
                  <p className="exp-school">{item.school}</p>
                  <p className="exp-desc">{item.description}</p>

                  <div className="exp-highlights">
                    {item.highlights.map(h => (
                      <span key={h} className="exp-highlight-tag">{h}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* LinkedIn bağlantısı */}
        <div className="exp-linkedin">
          <a
            href="https://www.linkedin.com/in/enes-talay/"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary exp-linkedin-btn"
            id="linkedin-profile-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn Profilimi Gör
          </a>
        </div>
      </div>
    </section>
  )
}
