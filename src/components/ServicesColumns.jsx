import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'
import BlueprintMockup from './BlueprintMockup'
import { TechIcon } from './TechMarquee'
import './services-columns.css'

// Versão em 3 colunas da seção de serviços (teste). Usa os mesmos aparelhos,
// desenhos e animações da versão em linhas (Services.jsx); pra voltar, basta
// trocar o import em pages/Home.jsx.
const columns = [
  {
    device: 'laptop',
    key: 'sites',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    icons: ['fa-pen-ruler', 'fa-magnifying-glass-chart', 'fa-bolt', 'fa-mobile-screen-button'],
  },
  {
    device: 'phone',
    key: 'apps',
    tech: ['React', 'TypeScript', 'Node.js', 'JavaScript'],
    icons: ['fa-hand-pointer', 'fa-cubes', 'fa-route', 'fa-arrow-trend-up'],
  },
  {
    device: 'monitor',
    key: 'sistemas',
    tech: ['Node.js', 'PostgreSQL', 'Python', 'JavaScript'],
    icons: ['fa-database', 'fa-gears', 'fa-chart-line', 'fa-plug'],
  },
]

// Serviços avulsos, em linha abaixo das colunas (mesma ordem de c.extras)
const extras = [
  { key: 'whatsapp', icon: 'fa-brands fa-whatsapp' },
  { key: 'manutencao', icon: 'fa-solid fa-screwdriver-wrench' },
]

// Tudo fechado por padrão: o item abre com o mouse em cima (ou foco do teclado)
// e fecha ao sair. No toque, abre e fecha com um tap.
function FeatureList({ id, points, icons }) {
  const [active, setActive] = useState(null)

  return (
    <ul
      className={`svc-features${active !== null ? ' svc-features--has-open' : ''}`}
      onPointerLeave={e => e.pointerType === 'mouse' && setActive(null)}
    >
      {points.map((p, i) => {
        const open = i === active
        return (
          <li
            className={`svc-feature${open ? ' svc-feature--open' : ''}`}
            key={i}
            onPointerEnter={e => e.pointerType === 'mouse' && setActive(i)}
          >
            <button
              type="button"
              className="svc-feature-head"
              aria-expanded={open}
              aria-controls={`svc-${id}-${i}`}
              onClick={e => setActive(open && e.nativeEvent.pointerType !== 'mouse' ? null : i)}
              onFocus={e => e.target.matches(':focus-visible') && setActive(i)}
              onBlur={() => setActive(a => (a === i ? null : a))}
            >
              <span className="point-card-icon">
                <i className={`fa-solid ${icons[i]}`} aria-hidden="true" />
              </span>
              <span className="svc-feature-title">{p.term}</span>
              <i className="fa-solid fa-chevron-down svc-feature-arrow" aria-hidden="true" />
            </button>
            <div className="svc-feature-body" id={`svc-${id}-${i}`} aria-hidden={!open}>
              <div><p>{p.text}</p></div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default function ServicesColumns() {
  const { lang } = useLang()
  const s = t[lang].services
  const c = t[lang].servicesColumns

  return (
    <section className="skills svc" id="servicos">
      <div className="skills-container">
        <div className="skills-header" data-reveal="up">
          <span className="section-tag">{c.tag}</span>
          <h2>{c.title} <span>{c.titleSpan}</span></h2>
        </div>
        <div className="svc-grid" data-reveal="up">
          {columns.map((col, idx) => (
            <article className="svc-col" key={col.key}>
              <h3 className="svc-sign">{s.cards[idx].tag}</h3>
              <div className="svc-visual">
                <BlueprintMockup device={col.device} />
              </div>
              <ul className="svc-tech">
                {col.tech.map(name => (
                  <li key={name} title={name}>
                    <TechIcon name={name} size={34} />
                  </li>
                ))}
              </ul>
              <p className="svc-desc">{c.desc[idx]}</p>
              <FeatureList id={col.key} points={s.cards[idx].points} icons={col.icons} />
              <div className="importance-cta">
                <Link to={`/orcamento?tipo=${col.key}`} className="importance-button">
                  {t[lang].importance[col.key].cta}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="svc-extras" data-reveal="up">
          {c.extras.map((x, i) => (
            <Link to={`/orcamento?tipo=${extras[i].key}`} className="svc-extra" key={x.title}>
              <span className="svc-extra-icon">
                <i className={extras[i].icon} aria-hidden="true" />
              </span>
              <span className="svc-extra-text">
                <strong>{x.title}</strong>
                <span>{x.text}</span>
              </span>
              <span className="svc-extra-cta">
                {c.more} <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
