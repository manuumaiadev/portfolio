import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'

const LANGS = [
  { code: 'PT', label: 'Português' },
  { code: 'EN', label: 'English' },
  { code: 'ES', label: 'Español' },
]

export default function Navbar() {
  const { lang, setLang } = useLang()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const navRef = useRef(null)
  const navbarRef = useRef(null)
  const langRef = useRef(null)

  const navItems = [
    { to: '/', label: t[lang].nav.home },
    { to: '/projetos', label: t[lang].nav.projetos },
    { to: '/orcamento', label: t[lang].nav.orcamento },
  ]

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    function updatePill() {
      const ul = nav.querySelector('ul')
      const activeLi = nav.querySelector('li.active')
      if (!ul || !activeLi) return
      const ulRect = ul.getBoundingClientRect()
      const liRect = activeLi.getBoundingClientRect()
      nav.style.setProperty('--pill-x', liRect.left - ulRect.left)
      nav.style.setProperty('--pill-w', liRect.width)
    }

    updatePill()
    window.addEventListener('resize', updatePill)
    return () => window.removeEventListener('resize', updatePill)
  }, [pathname, lang])

  // fecha dropdown ao clicar fora
  useEffect(() => {
    if (!langOpen) return
    function handleOutside(e) {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [langOpen])

  function toggleMenu() {
    setMenuOpen(prev => !prev)
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  function selectLang(code) {
    setLang(code)
    setLangOpen(false)
  }

  return (
    <nav className={`navbar${menuOpen ? ' active' : ''}`} ref={navbarRef}>
      <div className="logo">
        <img src="/imagens/Manu Maia (Vídeo).gif" className="logo-gif" alt="Logo animada" />
      </div>

      <div className="nav-pill" ref={navRef}>
        <ul>
          {navItems.map(({ to, label }) => (
            <li key={to} className={(to === '/' ? pathname === '/' : pathname.startsWith(to)) ? 'active' : ''}>
              <NavLink to={to} onClick={closeMenu}>{label}</NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="nav-right">
        <div className={`lang-wrapper${langOpen ? ' open' : ''}`} ref={langRef}>
          <button
            className="lang-toggle"
            onClick={() => setLangOpen(o => !o)}
            aria-label="Trocar idioma"
            aria-expanded={langOpen}
          >
            <span className="lang-globe">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </span>
            <span className="lang-label">{lang}</span>
            <svg className="lang-chevron" width="9" height="5" viewBox="0 0 9 5" fill="none">
              <path d="M1 1l3.5 3L8 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <div className="lang-dropdown">
            {LANGS.map(({ code, label }) => (
              <button
                key={code}
                className={`lang-option${lang === code ? ' selected' : ''}`}
                onClick={() => selectLang(code)}
              >
                <span className="lang-option-code">{code}</span>
                <span className="lang-option-label">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <button className="hamburger" aria-label="Abrir menu" onClick={toggleMenu}>
        <span /><span /><span />
      </button>

      <ul className="nav-links">
        {navItems.map(({ to, label }) => (
          <li key={to}><NavLink to={to} onClick={closeMenu}>{label}</NavLink></li>
        ))}
      </ul>

      <div className="nav-overlay" onClick={closeMenu} />
    </nav>
  )
}
