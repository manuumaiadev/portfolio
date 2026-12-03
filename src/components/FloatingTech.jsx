import { TechIcon } from './TechMarquee'

// Bolinhas com as principais tecnologias do tipo de projeto, enfileiradas
// em coluna (na vertical, uma embaixo da outra) de UM SÓ lado do aparelho —
// sempre do lado de fora, oposto ao lado onde fica o texto/legenda daquele
// card (que troca de lado a cada linha, no zigue-zague — ver Services.jsx).
// side: 'left' | 'right'. As posições verticais de cada bolinha (uma
// embaixo da outra) vivem no CSS (.floating-tech-item:nth-child).
export default function FloatingTech({ items, side }) {
  return (
    <div className={`floating-tech floating-tech--${side}`} aria-hidden="true">
      {items.map((name, i) => (
        <span className="floating-tech-item" key={name}>
          <TechIcon name={name} size={42} style={{ animationDelay: `${i * 0.6}s` }} />
        </span>
      ))}
    </div>
  )
}
