import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'
import BlueprintMockup from './BlueprintMockup'
import FloatingTech from './FloatingTech'

// Um tipo de aparelho por categoria — exibido como diagrama blueprint
// (contorno pontilhado + anotações flutuantes), não mais screenshot real.
const preview = [
  { device: 'laptop' },
  { device: 'phone' },
  { device: 'monitor' },
]

// Usado só pra buscar o CTA ("Quero meu site/app/sistema") em
// t[lang].importance — o "por que investir" (pontos positivos/negativos)
// desse mesmo bloco não é mais exibido aqui, só na página de Contratar.
const whyKeys = ['sites', 'apps', 'sistemas']

// As 4 principais tecnologias de cada tipo de card — mesmos nomes usados em
// TechMarquee/TECH_MARKS (mesmo arsenal do techCategories), por isso não
// dependem de idioma. São exibidas como bolinhas flutuando ao redor do
// mockup (FloatingTech), por isso só as mais representativas de cada tipo:
// Sites → front-end puro; Apps → front-end + Node por trás; Sistemas →
// back-end e banco de dados.
const cardTech = [
  ['HTML', 'CSS', 'JavaScript', 'React'],
  ['React', 'TypeScript', 'Node.js', 'JavaScript'],
  ['Node.js', 'PostgreSQL', 'Python', 'JavaScript'],
]

// Ícones dos cards de pontos — um por termo, na mesma ordem de labels/points
// de cada card. Não dependem de idioma, por isso ficam fora do translations.
const pointIcons = [
  ['fa-pen-ruler', 'fa-magnifying-glass-chart', 'fa-bolt', 'fa-mobile-screen-button'],
  ['fa-hand-pointer', 'fa-cubes', 'fa-route', 'fa-arrow-trend-up'],
  ['fa-database', 'fa-gears', 'fa-chart-line', 'fa-plug'],
]

export default function Services() {
  const { lang } = useLang()
  const s = t[lang].services

  return (
    <section className="skills" id="servicos">
      <div className="skills-container">
        <div className="skills-header" data-reveal="up">
          <span className="section-tag">{s.tag}</span>
          <h2>{s.title} <span>{s.titleSpan}</span> {s.titleEnd}</h2>
        </div>
        <div className="skills-grid" data-reveal="up">
          {s.cards.map((c, idx) => (
            <div className="skill-row" key={idx}>
              <div className="skill-row-header">
                <div className="skill-row-visual">
                  <span className="skill-card-tag">{c.tag}</span>
                  <div className={`skill-mockup-wrap skill-mockup-wrap--${preview[idx].device}`}>
                    <BlueprintMockup device={preview[idx].device} labels={c.labels} />
                    {/* Sempre do lado de fora do aparelho, oposto ao texto —
                        nas linhas normais (Sites, Sistemas) o aparelho fica
                        à esquerda e o texto à direita, então as bolinhas vão
                        pra esquerda; na linha invertida (Apps) é o oposto. */}
                    <FloatingTech items={cardTech[idx]} side={idx % 2 === 1 ? 'right' : 'left'} />
                  </div>
                </div>
                <div className="skill-row-info">
                  <div className="skill-row-points-grid">
                    {c.points.map((p, i) => (
                      <div className="point-card" key={p.term}>
                        <div className="point-card-head">
                          <span className="point-card-icon">
                            <i className={`fa-solid ${pointIcons[idx][i]}`} aria-hidden="true" />
                          </span>
                          <h4>{p.term}</h4>
                        </div>
                        <p>{p.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="importance-cta">
                    <Link to={`/orcamento?tipo=${whyKeys[idx]}`} className="importance-button">
                      {t[lang].importance[whyKeys[idx]].cta}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
