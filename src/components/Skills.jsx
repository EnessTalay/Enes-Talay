import { useEffect, useRef, useState } from 'react'
import './Skills.css'

// ─── Repolardan çıkan gerçek teknoloji haritası ───────────────────
// miniorderapp   → ASP.NET Core 9, React 19, TypeScript, xUnit
// triage-ai      → JavaScript, AI/ML
// A-orHuman      → C#, .NET, NLP
// Anla-am-yoruzz → C#, .NET 8, React, AI
// Smart-Home     → .NET 9, Docker, Ollama, Stable Diffusion
// HavaDurumu     → HTML, JS, ML, SQL
// Youreye stajı  → Python, Görüntü İşleme, Veri Analizi
// ─────────────────────────────────────────────────────────────────

const skillCategories = [
  {
    category: 'Frontend',
    icon: '🎨',
    color: '#6c63ff',
    skills: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 70 },
      { name: 'JavaScript', level: 75 },
      { name: 'HTML & CSS', level: 90 },
    ],
  },
  {
    category: 'Backend & .NET',
    icon: '⚙️',
    color: '#00d4ff',
    skills: [
      { name: 'C#', level: 90 },
      { name: 'ASP.NET Core', level: 90 },
      { name: 'REST API', level: 76 },
      { name: 'SQL / Veritabanı', level: 70 },
    ],
  },
  {
    category: 'Yapay Zeka & ML',
    icon: '🤖',
    color: '#a855f7',
    skills: [
      { name: 'Python', level: 75 },
      { name: 'Görüntü İşleme', level: 70 },
      { name: 'Makine Öğrenmesi', level: 80 },
      { name: 'NLP / AI Agent', level: 80 },
    ],
  },
]

const techStack = [
  // Repolardan doğrudan çıkan
  'React 19', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3',
  'C#', 'ASP.NET Core 9', '.NET 8', '.NET 9',
  'Python', 'xUnit',
  // Araçlar & altyapı
  'Docker', 'Ollama', 'Stable Diffusion',
  'SQL', 'IMemoryCache',
  // Genel
  'Git', 'REST API', 'Veri Analizi',
]


export default function Skills() {
  const sectionRef = useRef(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setAnimated(true)
            // Animate cards
            const cards = entry.target.querySelectorAll('.skills-animate')
            cards.forEach((card, i) => {
              setTimeout(() => card.classList.add('animate-in'), i * 150)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="skills-bg-accent" />
      <div className="container">
        <div className="section-header">
          <div className="badge">🛠️ Yetenekler</div>
          <h2 className="section-title">
            Teknoloji <span className="gradient-text">Yığınim</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Modern ve endüstri standardı teknolojilerle kaliteli çözümler üretiyorum.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <div key={cat.category} className="skills-card glass-card skills-animate">
              <div className="skills-card-header">
                <span className="skills-card-icon">{cat.icon}</span>
                <h3 className="skills-card-title">{cat.category}</h3>
              </div>

              <div className="skills-list">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level" style={{ color: cat.color }}>{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{
                          '--bar-color': cat.color,
                          width: animated ? `${skill.level}%` : '0%',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech cloud */}
        <div className="skills-cloud skills-animate">
          <h3 className="skills-cloud-title">Diğer Teknolojiler</h3>
          <div className="skills-cloud-tags">
            {techStack.map((tech, i) => (
              <span
                key={tech}
                className="skills-cloud-tag"
                style={{ '--tag-delay': `${i * 30}ms` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
