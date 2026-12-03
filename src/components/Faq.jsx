import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'

export default function Faq({ type }) {
  const { lang } = useLang()
  const [open, setOpen] = useState(null)
  const [revealed, setRevealed] = useState([])
  const itemRefs = useRef([])

  const f = t[lang].faq
  const items = f.items[type]

  useEffect(() => { setOpen(null) }, [lang, type])

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          const idx = Number(e.target.dataset.idx)
          setRevealed(r => r.includes(idx) ? r : [...r, idx])
          obs.unobserve(e.target)
        }
      }),
      { threshold: 0.15 }
    )
    itemRefs.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [type])

  function classes(i) {
    return ['faq-item', open === i ? 'active' : '', revealed.includes(i) ? 'faq-revealed' : 'faq-hidden'].filter(Boolean).join(' ')
  }

  return (
    <section className="faq" id="faq">
      <div className="faq-container">
        <div className="faq-header" data-reveal="up">
          <span className="section-tag">{f.tag}</span>
          <h2>{f.title} <span>{f.titleSpan}</span></h2>
          <p>{f.subtitle}</p>
        </div>

        <div className="faq-grid">
          {items.map((item, i) => (
            <div className={classes(i)} data-idx={i} ref={el => itemRefs.current[i] = el} key={`${type}-${i}`}>
              <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                <span>{item.q}</span>
                <i className="fa-solid fa-chevron-down" />
              </button>
              <div className="faq-answer"><p>{item.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
