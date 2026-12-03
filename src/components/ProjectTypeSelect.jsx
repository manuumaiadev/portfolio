import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'
import WhyInvest from './WhyInvest'

// Mesma ordem de faq.typeLabels / faq.typeDescriptions: primeiro os 3
// serviços principais, depois os 3 avulsos.
export const typeKeys = ['sites', 'apps', 'sistemas', 'whatsapp', 'manutencao']
const typeIcons = [
  'fa-solid fa-laptop',
  'fa-solid fa-mobile-screen-button',
  'fa-solid fa-gauge-high',
  'fa-brands fa-whatsapp',
  'fa-solid fa-screwdriver-wrench',
]

export default function ProjectTypeSelect({ type, onChange }) {
  const { lang } = useLang()
  const f = t[lang].faq
  const activeIndex = typeKeys.indexOf(type)

  const card = (key, i) => {
    const isActive = type === key
    return (
      <button
        type="button"
        key={key}
        className={`project-type-card${isActive ? ' active' : ''}`}
        onClick={() => onChange(key)}
        aria-pressed={isActive}
      >
        {isActive && (
          <span className="project-type-card-check">
            <i className="fa-solid fa-check" aria-hidden="true" />
          </span>
        )}
        <i className={`${typeIcons[i]} project-type-card-icon`} aria-hidden="true" />
        <span className="project-type-card-label">{f.typeLabels[i]}</span>
      </button>
    )
  }

  return (
    <section className="project-type-gate">
      <div className="project-type-inner" data-reveal="up">
        <span className="section-tag">{f.typeTag}</span>
        <h2 className="project-type-question">{f.typeQuestion} <span>{f.typeQuestionSpan}</span></h2>
        <div className="project-type-cards">
          {typeKeys.map((key, i) => card(key, i))}
        </div>
        <p className="project-type-desc" key={type}>{f.typeDescriptions[activeIndex]}</p>
        <div className="project-type-why" key={`why-${type}`}>
          <WhyInvest data={t[lang].importance[type]} typeKey={type} hideCta />
        </div>
      </div>
    </section>
  )
}
