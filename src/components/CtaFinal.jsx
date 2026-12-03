import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'

export default function CtaFinal() {
  const { lang } = useLang()
  const g = t[lang].pathGate

  return (
    <section className="path-gate" id="contato">
      <div className="path-gate-inner" data-reveal="up">
        <span className="section-tag">{g.tag}</span>
        <h2>{g.title} <span>{g.titleSpan}</span></h2>
        <div className="path-gate-cards">
          <Link to="/projetos" className="path-gate-card path-gate-card-accent">
            <span className="path-gate-card-icon">
              <i className="fa-solid fa-user" aria-hidden="true" />
            </span>
            <h3>{g.recruiter.title}</h3>
            <p>{g.recruiter.desc}</p>
            <span className="path-gate-card-cta">{g.recruiter.btn} <i className="fa-solid fa-arrow-right" aria-hidden="true" /></span>
          </Link>
          <Link to="/orcamento" className="path-gate-card path-gate-card-highlight">
            <span className="path-gate-card-icon">
              <i className="fa-solid fa-briefcase" aria-hidden="true" />
            </span>
            <h3>{g.business.title}</h3>
            <p>{g.business.desc}</p>
            <span className="path-gate-card-cta">{g.business.btn} <i className="fa-solid fa-arrow-right" aria-hidden="true" /></span>
          </Link>
        </div>
      </div>
    </section>
  )
}
