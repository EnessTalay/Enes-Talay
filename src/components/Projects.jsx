import { useEffect, useRef, useState } from 'react'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'Mini Order App',
    description: 'ASP.NET Core 9 Web API ve React 19 + TypeScript ile geliştirilmiş, atomik veritabanı transaction güvenceli, IMemoryCache destekli modern sipariş yönetimi uygulaması. Ürün arama, stok takibi, canlı fiyat snapshot\'ı, ProblemDetails hata yönetimi ve %100 xUnit entegrasyon testlerini içerir.',
    tags: ['ASP.NET Core 9', 'React 19', 'TypeScript', 'xUnit', 'IMemoryCache'],
    category: 'Fullstack',
    color: '#6c63ff',
    icon: '🛒',
    stats: { stars: 0, forks: 0 },
    live: null,
    github: 'https://github.com/EnessTalay/miniorderapp',
    language: 'TypeScript',
  },
  {
    id: 2,
    title: 'Triage AI Project',
    description: 'Acil servis ve sağlık süreçlerinde hasta önceliklendirmesini otomatize eden yapay zeka destekli tıbbi triyaj sistemi. Makine öğrenmesi modelleri ile hastalara öncelik sırası belirliyor.',
    tags: ['JavaScript', 'AI', 'Machine Learning', 'Healthcare', 'Triage'],
    category: 'AI',
    color: '#ef4444',
    icon: '🏥',
    stats: { stars: 0, forks: 0 },
    live: null,
    github: 'https://github.com/EnessTalay/triage-ai-project',
    language: 'JavaScript',
  },
  {
    id: 3,
    title: 'A or Human',
    description: 'Yapay zeka mı insan mı? Metin analizi yapan ve AI ile insan yazılarını birbirinden ayırt etmeye çalışan C# tabanlı uygulama. Doğal dil işleme teknikleri kullanıyor.',
    tags: ['C#', '.NET', 'NLP', 'AI Detection', 'Machine Learning'],
    category: 'AI',
    color: '#a855f7',
    icon: '🤖',
    stats: { stars: 0, forks: 0 },
    live: null,
    github: 'https://github.com/EnessTalay/A-orHuman',
    language: 'C#',
  },
  {
    id: 4,
    title: 'Anlaşamıyoruz',
    description: 'Yapay zeka destekli, tarafsız arabuluculuk platformu. Tartışmaları analiz eder, ortak paydaları bulur ve somut çözüm yolları sunar. .NET 8 ve React ile geliştirildi.',
    tags: ['C#', '.NET 8', 'React', 'AI', 'NLP'],
    category: 'Fullstack',
    color: '#00d4ff',
    icon: '🤝',
    stats: { stars: 0, forks: 0 },
    live: null,
    github: 'https://github.com/EnessTalay/Anla-am-yoruzz',
    language: 'C#',
  },
  {
    id: 5,
    title: 'Smart Home Designer',
    description: 'AI destekli 3D iç mekan tasarım simülatörü. .NET 9, Docker, Ollama ve Stable Diffusion kullanılarak geliştirilmiş. Kullanıcılar ev ortamlarını tasarlayıp AI ile görselleştirebiliyor.',
    tags: ['.NET 9', 'Docker', 'Ollama', 'Stable Diffusion', 'AI'],
    category: 'AI',
    color: '#f59e0b',
    icon: '🏠',
    stats: { stars: 0, forks: 0 },
    live: null,
    github: 'https://github.com/EnessTalay/Smart-Home-Designer',
    language: 'HTML',
  },
  {
    id: 6,
    title: 'Hava Durumu',
    description: 'ML, veritabanı ve ileri web programlama teknikleri kullanan hava durumu uygulaması. Makine öğrenmesi ile hava tahmini yapıyor, veritabanında geçmiş verileri saklıyor.',
    tags: ['HTML', 'JavaScript', 'Machine Learning', 'SQL', 'Web API'],
    category: 'Frontend',
    color: '#10b981',
    icon: '🌤️',
    stats: { stars: 0, forks: 0 },
    live: null,
    github: 'https://github.com/EnessTalay/HavaDurumu',
    language: 'HTML',
  },
]

const categories = ['Tümü', 'Fullstack', 'Frontend', 'AI']

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('Tümü')
  const [hoveredId, setHoveredId] = useState(null)
  const sectionRef = useRef(null)

  const filtered = activeCategory === 'Tümü'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.project-card')
            cards.forEach((card, i) => {
              setTimeout(() => card.classList.add('animate-in'), i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [filtered])

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="badge">🚀 Projeler</div>
          <h2 className="section-title">
            GitHub <span className="gradient-text">Repolarım</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            <a href="https://github.com/EnessTalay" target="_blank" rel="noreferrer" className="projects-github-profile-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
              github.com/EnessTalay
            </a>
            &ensp;·&ensp; Gerçek GitHub projelerim, açık kaynak çalışmalarım.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="projects-filter">
          {categories.map(cat => (
            <button
              key={cat}
              className={`projects-filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects-grid">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="project-card glass-card"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="project-card-glow" style={{ '--glow-color': project.color }} />

              <div className="project-card-header">
                <div className="project-icon" style={{ '--icon-color': project.color }}>
                  {project.icon}
                </div>
                <div className="project-actions">
                  <a href={project.github} className="project-action-btn" title="GitHub'da Gör" target="_blank" rel="noreferrer">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </a>
                  {project.live && (
                    <a href={project.live} className="project-action-btn" title="Demo" target="_blank" rel="noreferrer">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                        <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>

              <div className="project-stats">
                <span className="project-stat">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                  {project.stats.stars}
                </span>
                <span className="project-stat">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>
                    <path d="M18 9a9 9 0 0 1-9 9"/>
                  </svg>
                  {project.stats.forks}
                </span>
                <span className="project-category-badge" style={{ '--badge-color': project.color }}>
                  {project.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
