import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'

// Conteúdo completo do projeto — renderizado direto dentro do próprio
// .reel-card quando ele está expandido (veja .reel-card--expanded em
// Projects.jsx). Não é mais um painel/caixa separada: usa o fundo e a
// borda que o card já tem.
export default function ProjectStory({ item, onClose, onNav }) {
  const { lang } = useLang()
  const proj = t[lang].projects
  const meta = item.meta
  const isApp = meta.type === 'app'

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onNav])

  return (
    <div className="story-content-wrap">
      <button type="button" className="story-close" onClick={onClose} aria-label="Fechar">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <div className="story-main">
        <div className={`story-device${isApp ? ' story-device--app' : ''}`}>
          {isApp ? (
            <div className="story-phone">
              <img src={meta.img} alt={meta.alt} />
            </div>
          ) : (
            <div className="story-devices">
              <div className="story-laptop">
                <div className="story-laptop-bar">
                  <span className="reel-frame-dot reel-frame-dot--red" />
                  <span className="reel-frame-dot reel-frame-dot--yellow" />
                  <span className="reel-frame-dot reel-frame-dot--green" />
                </div>
                <div className="story-laptop-screen">
                  <img src={meta.img} alt={meta.alt} />
                </div>
              </div>
              <div className="story-laptop-stand" />
              <div className="story-phone-overlay">
                <img src={meta.img} alt="" />
              </div>
            </div>
          )}
        </div>

        <div className="story-content">
          <div className="story-category-row">
            <span className={`reel-tag${isApp ? ' reel-tag--app' : ''}`}>
              {isApp && (
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <rect x="6" y="2" width="12" height="20" rx="3" />
                  <line x1="10" y1="19" x2="14" y2="19" />
                </svg>
              )}
              {item.category}
            </span>
            {item.status && (
              <span className="story-badge">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
                </svg>
                {item.status}
              </span>
            )}
          </div>

          <h1 className="story-title">{item.title}</h1>
          <p className="story-desc">{item.desc}</p>

          <div className="reel-chips story-chips">
            {meta.techs.map(tech => <span key={tech}>{tech}</span>)}
          </div>

          {item.steps && (
            <div className="story-steps-block">
              <p className="story-steps-label">{t[lang].howItWorks.tag}</p>
              <div className="story-steps">
                {item.steps.map((step, i) => (
                  <div className="story-step" key={step}>
                    <span className="story-step-num">{String(i + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="story-cta-row">
            <Link to={`/orcamento?tipo=${meta.orcType}`} className="story-cta-primary">{proj.ctaSimilar}</Link>
            {meta.link && (
              <a href={meta.link} target="_blank" rel="noreferrer" className="story-cta-secondary">
                <i className="fa-brands fa-github" aria-hidden="true" />
                {proj.githubBtn}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
