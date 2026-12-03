import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'

const navHrefs = ['/', '/#servicos', '/projetos#trajetoria', '/projetos#projetos', '/#depoimentos', '/orcamento#faq']

export default function Footer() {
  const { lang } = useLang()
  const f = t[lang].footer

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer-top-line" />

      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/imagens/logo.png" alt="Logo Manuella Maia" />
            <span>Manuella Maia</span>
          </div>
          <p>{f.desc}</p>
          <div className="footer-socials">
            <a href="https://github.com/Manuumaia" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fa-brands fa-github" /></a>
            <a href="https://www.linkedin.com/in/manuumaiadev/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a>
            <a href="mailto:manuumaiadev@gmail.com" aria-label="E-mail"><i className="fa-solid fa-envelope" /></a>
            <a href="https://wa.me/5541984529696" target="_blank" rel="noreferrer" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" /></a>
          </div>
        </div>

        <div className="footer-nav">
          <h4>{f.navTitle}</h4>
          <ul>
            {f.navLinks.map((label, i) => (
              <li key={i}><Link to={navHrefs[i]}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer-contact-col">
          <h4>{f.contactTitle}</h4>
          <a href="mailto:manuumaiadev@gmail.com" className="footer-contact-item"><i className="fa-solid fa-envelope" /><span>manuumaiadev@gmail.com</span></a>
          <a href="tel:+5541984529696" className="footer-contact-item"><i className="fa-solid fa-phone" /><span>(41) 98452-9696</span></a>
          <a href="https://wa.me/5541984529696" target="_blank" rel="noreferrer" className="footer-contact-item"><i className="fa-brands fa-whatsapp" /><span>WhatsApp</span></a>
          <a href="https://www.linkedin.com/in/manuumaiadev/" target="_blank" rel="noreferrer" className="footer-contact-item"><i className="fa-brands fa-linkedin" /><span>LinkedIn</span></a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>{f.copyright}</span>
        <button className="footer-back-top" onClick={scrollTop} aria-label={f.backTop}>
          <i className="fa-solid fa-arrow-up" />
        </button>
      </div>
    </footer>
  )
}
