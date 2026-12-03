import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'

export default function Hero() {
  const { lang } = useLang()
  const typingRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    const phrases = t[lang].hero.phrases
    let pi = 0, ci = 0, deleting = false

    function type() {
      const phrase = phrases[pi]
      if (!deleting) {
        if (typingRef.current) typingRef.current.textContent = phrase.slice(0, ++ci)
        if (ci === phrase.length) { deleting = true; timerRef.current = setTimeout(type, 1800); return }
      } else {
        if (typingRef.current) typingRef.current.textContent = phrase.slice(0, --ci)
        if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length }
      }
      timerRef.current = setTimeout(type, deleting ? 45 : 80)
    }

    clearTimeout(timerRef.current)
    if (typingRef.current) typingRef.current.textContent = ''
    pi = 0; ci = 0; deleting = false
    timerRef.current = setTimeout(type, 300)
    return () => clearTimeout(timerRef.current)
  }, [lang])

  useEffect(() => {
    const hero = document.querySelector('.hero')
    if (!hero) return
    if (!hero.querySelector('.glow-1')) {
      const g1 = document.createElement('div'); g1.className = 'hero-glow glow-1'
      const g2 = document.createElement('div'); g2.className = 'hero-glow glow-2'
      hero.appendChild(g1); hero.appendChild(g2)
    }
    const glow1 = hero.querySelector('.glow-1')
    const glow2 = hero.querySelector('.glow-2')
    const onMove = ({ clientX, clientY }) => {
      const mx = (clientX - window.innerWidth / 2) / 25
      const my = (clientY - window.innerHeight / 2) / 25
      if (glow1) glow1.style.transform = `translate(${mx}px,${my}px)`
      if (glow2) glow2.style.transform = `translate(${-mx * 1.5}px,${-my * 1.5}px)`
    }
    hero.addEventListener('mousemove', onMove)
    return () => hero.removeEventListener('mousemove', onMove)
  }, [])

  const h = t[lang].hero

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <div className="floating-cards">
          <div className="card card1">
            <div className="card-icon"><img src="/imagens/codigo.png" alt="status" /></div>
            <div className="card-text">
              <strong>{h.statusLabel}</strong>
              <span className="card-desc disponivel"><span className="dot" />{h.statusValue}</span>
            </div>
          </div>
          <div className="card card2">
            <div className="card-icon"><img src="/imagens/localizacao.png" alt="localização" /></div>
            <div className="card-text"><strong>{h.locationLabel}</strong><span>{h.locationValue}</span></div>
          </div>
          <div className="card card3">
            <div className="card-icon"><img src="/imagens/no-mundo-todo.png" alt="trabalho remoto" /></div>
            <div className="card-text"><strong>{h.remoteLabel}</strong><span>{h.remoteValue}</span></div>
          </div>
          <div className="hero-left" />
        </div>
        <div className="hero-right">
          <div className="hero-text">
            <div className="hero-title-container">
              <h2><span ref={typingRef} /><span className="typing-cursor">|</span></h2>
            </div>
            <p>{h.tagline}</p>
          </div>
          <div className="skills-list">
            {['HTML','CSS','JavaScript','Node','Python','Java','SQL'].map((s, i) => (
              <span key={s} style={{'--i': i}}>{s}</span>
            ))}
          </div>
          <div className="importance-cta">
            <Link to="/orcamento" className="importance-button">{h.ctaQuote}</Link>
            <Link to="/projetos" className="importance-button">{h.ctaProjects}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
