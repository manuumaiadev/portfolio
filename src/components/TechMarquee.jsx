// Ícones simples (estilo linha, no mesmo espírito dos ícones já usados no
// resto do site) representando cada tecnologia, com a cor de marca de cada
// uma. Não são os logotipos oficiais pixel-a-pixel — são marcas simplificadas
// e consistentes entre si, coloridas + com o nome ao lado, o suficiente pra
// reconhecer cada tech na tira giratória.
const ICONS = {
  code: (
    <>
      <polyline points="8 4 3 12 8 20" />
      <polyline points="16 4 21 12 16 20" />
    </>
  ),
  layers: (
    <>
      <path d="M12 2 2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  coffee: (
    <>
      <path d="M17 8h1a3 3 0 0 1 0 6h-1" />
      <path d="M3 8h14v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="2" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="3" />
      <line x1="14" y1="2" x2="14" y2="4" />
    </>
  ),
  atom: (
    <>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </>
  ),
  hexagon: <path d="M12 2 21 7v10l-9 5-9-5V7z" />,
  branch: (
    <>
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </>
  ),
  wave: (
    <>
      <path d="M4 11c1.5-3 3.5-4.5 6-4.5s4.5 1.5 6 4.5" />
      <path d="M4 15.5c1.5-3 3.5-4.5 6-4.5s4.5 1.5 6 4.5" />
    </>
  ),
  bolt: <polygon points="13 2 3 14 11 14 9 22 21 10 13 10" fill="currentColor" stroke="none" />,
  triangle: <polygon points="12 3 22 20 2 20" fill="currentColor" stroke="none" />,
  dots: (
    <>
      <circle cx="9" cy="6.5" r="3" />
      <circle cx="9" cy="13" r="3" />
      <circle cx="15" cy="6.5" r="3" fill="currentColor" stroke="none" opacity="0.55" />
    </>
  ),
  plug: (
    <>
      <path d="M9 2v6M15 2v6M7 8h10l-1 6a4 4 0 0 1-8 0z" />
      <path d="M12 18v4" />
    </>
  ),
}

// Marca (ícone), cor e texto de cada tecnologia. Igual às usadas em
// e.techCategories nas traduções — se um item novo for adicionado lá sem
// entrada aqui, cai no fallback de texto (letras do nome) mais abaixo.
export const TECH_MARKS = {
  'HTML': { icon: 'code', color: '#E44D26', text: '5' },
  'CSS': { icon: 'layers', color: '#2965F1', text: '3' },
  'JavaScript': { icon: null, color: '#F0DB4F', text: 'JS' },
  'Python': { icon: null, color: '#3776AB', text: 'Py' },
  'Java': { icon: 'coffee', color: '#F89820', text: null },
  'SQL': { icon: 'database', color: '#64748B', text: null },
  'React': { icon: 'atom', color: '#61DAFB', text: null },
  'Node.js': { icon: 'hexagon', color: '#68A063', text: null },
  'Next.js': { icon: null, color: '#EDEDED', text: 'N' },
  'Tailwind CSS': { icon: 'wave', color: '#38BDF8', text: null },
  'TypeScript': { icon: null, color: '#3178C6', text: 'TS' },
  'Git': { icon: 'branch', color: '#F05033', text: null },
  'Figma': { icon: 'dots', color: '#A259FF', text: null },
  'Vite': { icon: 'bolt', color: '#A78BFA', text: null },
  'Vercel': { icon: 'triangle', color: '#EDEDED', text: null },
  'DBeaver': { icon: null, color: '#38E1C6', text: 'DB' },
  'PostgreSQL': { icon: 'database', color: '#4A90D9', text: null },
  'Fetch API': { icon: 'plug', color: '#24E9A1', text: null },
}

function TechBadge({ name }) {
  const mark = TECH_MARKS[name] || { icon: null, color: '#9ca3af', text: name.slice(0, 2).toUpperCase() }
  return (
    <div className="tech-logo-item">
      <span className="tech-logo-icon" style={{ color: mark.color, borderColor: `${mark.color}40`, background: `${mark.color}14` }}>
        {mark.icon ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICONS[mark.icon]}
          </svg>
        ) : (
          <span className="tech-logo-text">{mark.text}</span>
        )}
      </span>
      <span className="tech-logo-name">{name}</span>
    </div>
  )
}

// Só o ícone redondo, sem o nome ao lado — usado pelas "bolinhas" que
// flutuam soltas (ver FloatingTech.jsx), fora da tira/carrossel.
export function TechIcon({ name, size = 40, style, className = '' }) {
  const mark = TECH_MARKS[name] || { icon: null, color: '#9ca3af', text: name.slice(0, 2).toUpperCase() }
  return (
    <span
      className={`tech-float-icon ${className}`}
      style={{ width: size, height: size, color: mark.color, borderColor: `${mark.color}40`, background: `${mark.color}1a`, ...style }}
      title={name}
    >
      {mark.icon ? (
        <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {ICONS[mark.icon]}
        </svg>
      ) : (
        <span className="tech-logo-text" style={{ fontSize: size * 0.32 }}>{mark.text}</span>
      )}
    </span>
  )
}

// Carrossel horizontal contínuo (marquee em CSS puro, sem JS por quadro) —
// a lista é duplicada e a animação desloca exatamente 50% da largura total,
// criando um loop infinito sem emenda visível. Pausa no hover pra dar tempo
// de ler o nome de cada tech.
export default function TechMarquee({ items }) {
  return (
    <div className="tech-marquee">
      <div className="tech-marquee-track">
        {[...items, ...items].map((name, i) => (
          <TechBadge name={name} key={`${name}-${i}`} />
        ))}
      </div>
    </div>
  )
}
