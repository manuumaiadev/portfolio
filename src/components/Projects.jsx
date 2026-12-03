import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'
import ProjectStory from './ProjectStory'

// Metadados que não mudam por idioma — imagem, techs, tipo (web x app) e link.
// type: 'app' mostra o celular em destaque no card e na story; 'web' mostra o navegador.
const projectMeta = [
  { img: '/imagens/frontbeka.webp', alt: 'Beka, assistente virtual com IA', techs: ['Python', 'IA', 'API', 'WhatsApp'], type: 'web', orcType: 'apps', link: null },
  { img: '/imagens/frontsistemahidraul.webp', alt: 'Sistema Hidrauldiesel', techs: ['HTML', 'CSS', 'JavaScript'], type: 'web', orcType: 'sistemas', link: 'https://github.com/manuumaiadev/sistema-hidrauldiesel' },
  { img: '/imagens/frontclinicaodonto.webp', alt: 'Site Renova Odonto', techs: ['HTML', 'CSS', 'JavaScript'], type: 'web', orcType: 'sites', link: 'https://github.com/manuumaiadev/site-renovaodonto' },
  { img: '/imagens/frontlojaderoupas.webp', alt: 'Site Loja de Roupas', techs: ['HTML', 'CSS', 'JavaScript'], type: 'web', orcType: 'sites', link: 'https://github.com/manuumaiadev/lojaderoupa' },
  { img: '/imagens/fronthidrauldiesel.webp', alt: 'Site Hidrauldiesel', techs: ['HTML', 'CSS'], type: 'web', orcType: 'sites', link: 'https://github.com/manuumaiadev/sitehidrauldiesel' },
]

// A trilha desliza sozinha conforme o mouse se aproxima da borda esquerda ou
// direita — sem precisar clicar e arrastar. A lista real é triplicada
// (COPIES) e, ao passar da cópia do meio, a posição salta de volta sem
// transição visível (o conteúdo é idêntico em cada cópia) — dá a sensação de
// um loop circular infinito. A cada quadro, cada card também ganha uma leve
// rotação/escala conforme sua distância do centro, como se estivesse
// girando em torno de um eixo (efeito tipo "cover flow").
const EDGE_ZONE = 0.14
const SCROLL_SPEED = 6
const COPIES = 3
const MAX_ROTATE = 28
// Fração do meio-raio da trilha onde a rotação já bate no máximo — quanto
// menor, mais "fechado" fica o círculo giratório. Como agora a trilha só
// mostra 3 cards (mais estreita), esse valor precisa ser bem maior que o
// meio-raio real pra girar aos poucos — senão os cards vizinhos já nascem
// no ângulo máximo e o que está saindo de vista parece "cortado" pela
// perspectiva. Cards perto do centro giram pouco e continuam do mesmo
// tamanho; só o(s) que já estão quase saindo da área visível (perto do
// ângulo máximo) encolhem um pouco também — pra sumir de vista suavemente
// em vez de "espetar" uma ponta fina e cortada.
const ROTATE_RADIUS = 1.4
// Encolhimento máximo (fração) aplicado só perto do ângulo máximo — cards
// centrais/vizinhos não encolhem quase nada, só o(s) mais de canto.
const MAX_SHRINK = 0.28
// Esmaecimento máximo (fração) perto do ângulo máximo — substitui a sombra
// preta fixa nas laterais: agora é o próprio card que vai sumindo aos
// poucos conforme sai de vista, sem aquela "parede" escura nos cantos.
const MAX_FADE = 0.82
// Tempo de tolerância após abrir/navegar um card antes de deixar o
// fechamento automático (por sair de vista) entrar em ação — evita fechar
// sozinho no meio da animação de scrollIntoView.
const OPEN_GRACE_MS = 700

export default function Projects() {
  const { lang } = useLang()
  const proj = t[lang].projects
  const [openIndex, setOpenIndex] = useState(null)
  const cardRefs = useRef([])
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const scrollDirRef = useRef(0)
  const rafRef = useRef(null)
  const singleWidthRef = useRef(0)
  const openedAtRef = useRef(0)

  const baseItems = proj.items.map((item, i) => ({ ...item, meta: projectMeta[i] }))
  const baseLen = baseItems.length
  const items = Array.from({ length: baseLen * COPIES }, (_, i) => baseItems[i % baseLen])

  // Centraliza o card proposital e precisamente na área visível da trilha —
  // em vez de scrollIntoView (que só faz "o possível" quando o card é mais
  // largo que a área visível, como o expandido), calcula o scrollLeft exato
  // que deixa o centro do card alinhado ao centro da trilha.
  const centerCard = useCallback(i => {
    const track = trackRef.current
    const card = cardRefs.current[i]
    if (!track || !card) return
    const target = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2
    track.scrollTo({ left: target, behavior: 'smooth' })
  }, [])

  // Centraliza logo ao abrir (posição aproximada, card ainda com a largura
  // antiga) e de novo quando a transição de largura do card terminar
  // (posição final precisa, já com o card expandido).
  function focusCard(i) {
    const card = cardRefs.current[i]
    requestAnimationFrame(() => centerCard(i))
    if (card) {
      const onEnd = e => {
        if (e.propertyName === 'flex-basis' || e.propertyName === 'width') {
          centerCard(i)
          card.removeEventListener('transitionend', onEnd)
        }
      }
      card.addEventListener('transitionend', onEnd)
    }
  }

  function handleCardClick(i) {
    setOpenIndex(i)
    openedAtRef.current = performance.now()
    focusCard(i)
  }

  const handleClose = useCallback(() => setOpenIndex(null), [])

  const handleNav = useCallback(delta => {
    openedAtRef.current = performance.now()
    setOpenIndex(prev => {
      if (prev === null) return prev
      const total = baseLen * COPIES
      const next = (prev + delta + total) % total
      focusCard(next)
      return next
    })
  }, [baseLen])

  // Mede a largura de uma "volta" completa (uma cópia da lista) usando a
  // distância entre o primeiro card da 1ª cópia e o primeiro da 2ª — assim
  // sabemos quanto saltar pra voltar pro meio — e recalcula se a tela mudar
  // de tamanho.
  useLayoutEffect(() => {
    function measure() {
      const first = cardRefs.current[0]
      const secondCopyStart = cardRefs.current[baseLen]
      if (first && secondCopyStart) {
        singleWidthRef.current = secondCopyStart.offsetLeft - first.offsetLeft
      }
    }
    measure()
    const track = trackRef.current
    if (track && singleWidthRef.current > 0) {
      track.scrollLeft = singleWidthRef.current
    }
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [baseLen])

  // Loop contínuo: avança o track quando o mouse está numa zona de borda,
  // salta de volta pro meio quando sai da cópia central (loop infinito) e
  // aplica a rotação/escala de "eixo girando" em cada card a cada quadro.
  useEffect(() => {
    function tick() {
      const track = trackRef.current
      const wrap = wrapRef.current
      // Com um card expandido, trava o giro: não avança sozinho pela borda
      // nem re-rotaciona os cards a cada quadro — tudo fica parado até
      // fechar a expansão, pra não distrair enquanto lê as infos.
      const isOpen = openIndex !== null
      if (track) {
        if (!isOpen && scrollDirRef.current !== 0) {
          track.scrollLeft += scrollDirRef.current * SCROLL_SPEED
        }

        const single = singleWidthRef.current
        if (!isOpen && single > 0) {
          if (track.scrollLeft < single * 0.5) {
            track.scrollLeft += single
          } else if (track.scrollLeft > single * 1.5) {
            track.scrollLeft -= single
          }
        }

        if (wrap) {
          const wrapRect = wrap.getBoundingClientRect()
          const centerX = wrapRect.left + wrapRect.width / 2
          const halfWidth = wrapRect.width / 2 || 1
          cardRefs.current.forEach((card, i) => {
            if (!card) return
            if (i === openIndex) {
              card.style.transform = ''
              card.style.opacity = ''
              // Se o card aberto deslizou pra fora da área visível da
              // trilha (sumiu de vista, por scroll manual), fecha sozinho
              // em vez de continuar aberto fora da tela. Ignora logo depois
              // de abrir/navegar, pra não fechar no meio da própria
              // animação de centralização.
              const openRect = card.getBoundingClientRect()
              const pastOpenGrace = performance.now() - openedAtRef.current > OPEN_GRACE_MS
              if (pastOpenGrace && (openRect.right <= wrapRect.left || openRect.left >= wrapRect.right)) {
                handleClose()
              }
              return
            }
            if (isOpen) {
              // Trilha travada: os demais cards ficam parados, sem giro.
              card.style.transform = ''
              card.style.opacity = ''
              return
            }
            const cardRect = card.getBoundingClientRect()
            const cardCenterX = cardRect.left + cardRect.width / 2
            // norm > 0 é card à direita do centro: giramos pro lado positivo
            // (a borda de fora recua, a de dentro avança) pra dar a
            // sensação de estarem enrolados por fora de um cilindro.
            let norm = (cardCenterX - centerX) / (halfWidth * ROTATE_RADIUS)
            if (norm > 1) norm = 1
            if (norm < -1) norm = -1
            const rotate = norm * MAX_ROTATE
            // Encolhe só perto do fim da curva (potência 4 = quase 1 até
            // uns 70-80% do caminho, cai rápido só no trechinho final) —
            // os vizinhos próximos do centro ficam praticamente do mesmo
            // tamanho, só o(s) de canto (quase saindo de vista) encolhem.
            const shrink = MAX_SHRINK * Math.pow(Math.abs(norm), 4)
            const scale = 1 - shrink
            // Mesma curva (quase 1 na maior parte do caminho, cai só no
            // trechinho final) aplicada à opacidade — o card esmaece
            // naturalmente por conta própria perto da borda, sem precisar
            // de nenhum degradê preto sobreposto.
            const fade = MAX_FADE * Math.pow(Math.abs(norm), 3)
            const opacity = 1 - fade
            card.style.transform = `perspective(1000px) rotateY(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`
            card.style.opacity = opacity.toFixed(3)
          })
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [openIndex, handleClose])

  const handleWrapMouseMove = useCallback(e => {
    const wrap = wrapRef.current
    if (!wrap) return
    const rect = wrap.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    if (ratio < EDGE_ZONE) {
      scrollDirRef.current = -1
    } else if (ratio > 1 - EDGE_ZONE) {
      scrollDirRef.current = 1
    } else {
      scrollDirRef.current = 0
    }
  }, [])

  const handleWrapMouseLeave = useCallback(() => {
    scrollDirRef.current = 0
  }, [])

  return (
    <section className="reel-section" id="projetos">
      <div className="reel-heading">
        <span className="section-tag">{proj.tag}</span>
        <h2>{proj.title} <span>{proj.titleSpan}</span></h2>
        <p>{proj.subtitle}</p>
      </div>

      <div
        className="reel-wrap"
        ref={wrapRef}
        onMouseMove={handleWrapMouseMove}
        onMouseLeave={handleWrapMouseLeave}
      >
        <div className="reel-track" ref={trackRef}>
          {items.map((item, i) => {
            const baseIdx = i % baseLen
            const isApp = item.meta.type === 'app'
            const isActive = openIndex === i
            return (
              <div
                className={`reel-card${baseIdx % 2 === 1 ? ' reel-card--alt' : ''}${isActive ? ' reel-card--expanded' : ''}`}
                key={i}
                ref={el => { cardRefs.current[i] = el }}
              >
                {isActive ? (
                  <ProjectStory item={item} onClose={handleClose} onNav={handleNav} />
                ) : (
                  <button type="button" className="reel-card-face" onClick={() => handleCardClick(i)}>
                    <div className="reel-card-top">
                      <span className="reel-index">{String(baseIdx + 1).padStart(2, '0')}</span>
                      <span className={`reel-tag${isApp ? ' reel-tag--app' : ''}`}>
                        {isApp && (
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                            <rect x="6" y="2" width="12" height="20" rx="3" />
                            <line x1="10" y1="19" x2="14" y2="19" />
                          </svg>
                        )}
                        {item.category}
                      </span>
                    </div>

                    <div className="reel-media">
                      {isApp ? (
                        <div className="reel-phone" aria-hidden="true">
                          <img src={item.meta.img} alt="" loading="lazy" />
                        </div>
                      ) : (
                        <div className="reel-devices">
                          <div className="device-laptop">
                            <div className="device-laptop-bar">
                              <span className="reel-frame-dot reel-frame-dot--red" />
                              <span className="reel-frame-dot reel-frame-dot--yellow" />
                              <span className="reel-frame-dot reel-frame-dot--green" />
                            </div>
                            <div className="device-laptop-screen">
                              <img src={item.meta.img} alt={item.meta.alt} loading="lazy" />
                            </div>
                          </div>
                          <div className="device-laptop-stand" />
                          <div className="device-phone">
                            <img src={item.meta.img} alt="" loading="lazy" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="reel-card-bottom">
                      <h3 className="reel-card-title">{item.title}</h3>
                      <div className="reel-chips">
                        {item.meta.techs.map(tech => <span key={tech}>{tech}</span>)}
                      </div>
                    </div>
                  </button>
                )}
              </div>
            )
          })}
        </div>

        <div className="reel-hint">
          <span>{proj.dragHint}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </div>
      </div>
    </section>
  )
}
