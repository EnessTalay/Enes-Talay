import { useEffect, useRef } from 'react'
import profile from '../data/profile'
import './Hero.css'

export default function Hero() {
  const titleRef = useRef(null)

  useEffect(() => {
    const title = titleRef.current
    if (!title) return
    title.style.opacity = '0'
    title.style.transform = 'translateY(30px)'
    setTimeout(() => {
      title.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
      title.style.opacity = '1'
      title.style.transform = 'translateY(0)'
    }, 100)
  }, [])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  // openToWork flag'ine göre badge
  const badgeText = profile.openToWork
    ? 'Pozisyonlara Açık'
    : 'Müsait Değil'

  return (
    <section id="hero" className="hero">
      <div className="hero-bg-orb hero-bg-orb--1" />
      <div className="hero-bg-orb hero-bg-orb--2" />
      <div className="hero-bg-orb hero-bg-orb--3" />

      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            {badgeText}
          </div>

          <h1 ref={titleRef} className="hero-title">
            Merhaba, Ben{' '}
            <span className="gradient-text">{profile.name}</span>
            <br />
            <span className="hero-title-sub">{profile.title}</span>
            <br />
            <span className="hero-title-accent">{profile.tagline}</span>
          </h1>

          <p className="hero-description">{profile.bio}</p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={scrollToProjects} id="hero-projects-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>
              </svg>
              Projelerimi Gör
            </button>
            <button className="btn-secondary" onClick={scrollToContact} id="hero-contact-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              İletişime Geç
            </button>
          </div>



        </div>

        <div className="hero-visual">
          <div className="hero-card glass-card">
            <div className="hero-card-header">
              <div className="hero-card-dots">
                <span style={{background:'#ff5f57'}} />
                <span style={{background:'#febc2e'}} />
                <span style={{background:'#28c840'}} />
              </div>
              <span className="hero-card-title">profile.ts</span>
            </div>
            <div className="hero-card-code">
              <CodeLine indent={0} keyword="const" name=" engineer" sym=" = " />
              <CodeLine indent={0} sym="{" />
              <CodeLine indent={1} prop="name:" value={` "${profile.name}",`} />
              <CodeLine indent={1} prop="role:" value={` "${profile.title}",`} />
              <CodeLine indent={1} prop="passion:" value=' "building",' />
              <CodeLine indent={1} prop="stack:" value=" [" />
              {profile.techBadges.slice(0, 3).map((t, i) => (
                <CodeLine key={t} indent={2} value={`"${t}"${i < 2 ? ',' : ''}`} color="var(--color-accent-2)" />
              ))}
              <CodeLine indent={1} value="]," />
              <CodeLine indent={1} prop="open:" value=" true" />
              <CodeLine indent={0} sym="};" />
            </div>
          </div>

          <div className="hero-floating-badges">
            {profile.techBadges.map((tech, i) => (
              <div key={tech} className="hero-floating-badge" style={{ '--delay': `${i * 0.5}s` }}>
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="hero-scroll-mouse">
          <div className="hero-scroll-wheel" />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  )
}

function CodeLine({ indent = 0, keyword, name, sym, prop, value, color }) {
  return (
    <div className="code-line">
      <span style={{ paddingLeft: `${indent * 16}px` }}>
        {keyword && <span className="code-keyword">{keyword}</span>}
        {name && <span className="code-name">{name}</span>}
        {sym && <span className="code-sym">{sym}</span>}
        {prop && <span className="code-prop">{prop}</span>}
        {value && <span className="code-value" style={color ? { color } : {}}>{value}</span>}
      </span>
    </div>
  )
}
