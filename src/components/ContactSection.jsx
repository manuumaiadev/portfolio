import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import t from '../i18n/translations'
import { typeKeys } from './ProjectTypeSelect'

// Envio pelo FormSubmit (formsubmit.co): não precisa de servidor nem de conta.
// No primeiro envio, o FormSubmit manda um e-mail de ativação para este
// endereço; depois de confirmar, as mensagens chegam direto na caixa de entrada.
const CONTACT_EMAIL = 'manuumaiadev@gmail.com'
const ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`

export default function ContactSection({ type }) {
  const { lang } = useLang()
  const c = t[lang].contact
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    // Honeypot: campo invisível que só robôs preenchem.
    if (data._honey) return

    // O serviço escolhido vai sempre em português, para o e-mail chegar padronizado.
    const service = type ? t.PT.faq.typeLabels[typeKeys.indexOf(type)] : 'Não informado'

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Nome: data.name,
          'E-mail': data.email,
          Telefone: data.phone || 'Não informado',
          Serviço: service,
          Idioma: lang,
          Mensagem: data.message,
          _replyto: data.email,
          _subject: `Novo contato pelo site: ${data.name} (${service})`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || String(json.success) === 'false') throw new Error(json.message)
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact-section" id="contato-form">
      <div className="contact-heading" data-reveal="up">
        <span className="section-tag">{c.tag}</span>
        <h2>{c.title} <span>{c.titleSpan}</span></h2>
        <p>{c.subtitle}</p>
      </div>

      {status === 'sent' ? (
        <div className="contact-form contact-sent" role="status">
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <h3>{c.sentTitle}</h3>
          <p>{c.sentText}</p>
          <button type="button" onClick={() => setStatus('idle')}>{c.sendAnother}</button>
        </div>
      ) : (
        <form className="contact-form" data-reveal="up" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder={c.name} autoComplete="name" required />
          <input type="email" name="email" placeholder={c.email} autoComplete="email" required />
          <input type="tel" name="phone" placeholder={c.phone} autoComplete="tel" />
          <textarea name="message" rows="4" placeholder={c.message} required />
          <input type="text" name="_honey" className="contact-honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {status === 'error' && (
            <p className="contact-error" role="alert">
              {c.error} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          )}
          <button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? c.sending : c.send}
          </button>
        </form>
      )}
    </section>
  )
}
