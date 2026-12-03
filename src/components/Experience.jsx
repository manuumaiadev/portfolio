import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'
import TechMarquee from './TechMarquee'

export default function Experience() {
  const { lang } = useLang()
  const e = t[lang].experience

  return (
    <section className="experience-section" id="trajetoria">
      <div className="section-header" data-reveal="up">
        <span className="section-tag">{e.tag}</span>
        <h2>{e.title} <span>{e.titleSpan}</span></h2>
      </div>

      <div className="exp-blocks">
        <div className="trajetoria-grid" data-reveal="up">
          <div className="history-col">
            <div className="history-profile">
              <div className="history-photo-col">
                <div className="history-photo">
                  <img src="/imagens/manupc.webp" alt="Manuella Maia" loading="lazy" />
                </div>
                <span className="history-meta-name">Manuella Maia</span>
                <a href="/curriculo-manuella-maia.pdf" download className="download-btn">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="#24e9a1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="7 10 12 15 17 10" stroke="#24e9a1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="12" y1="15" x2="12" y2="3" stroke="#24e9a1" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  {e.download}
                </a>
                <div className="history-meta-links">
                  <a href="https://github.com/Manuumaia" target="_blank" rel="noreferrer" className="history-meta-link" aria-label="GitHub">
                    <i className="fa-brands fa-github" aria-hidden="true" />
                  </a>
                  <a href="https://www.linkedin.com/in/manuumaiadev/" target="_blank" rel="noreferrer" className="history-meta-link" aria-label="LinkedIn">
                    <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="history-content">
                <h3 className="history-title">{e.historyTitle}</h3>
                {e.history.map((p, i) => (
                  <p className="history-text" key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="vtl-wrap">
            <div className="vtl-container">
              {e.experiences.map((exp, i) => (
                <div className="vtl-item" key={i}>
                  <div className="vtl-dot-col">
                    <div className="vtl-dot" />
                    {i < e.experiences.length - 1 && <div className="vtl-line" />}
                  </div>
                  <div className="vtl-card">
                    <span className="vtl-period">{exp.period}</span>
                    <h3 className="vtl-title">{exp.title}</h3>
                    <p className="vtl-desc">{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="exp-tech-section" data-reveal="up">
          <h4 className="exp-col-title exp-col-title--center">{e.techTitle}</h4>
          <TechMarquee items={[...new Set(e.techCategories.flatMap(cat => cat.items))]} />
        </div>
      </div>
    </section>
  )
}
