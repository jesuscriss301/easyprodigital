import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'

// Formulario de contacto que no depende de ningún servidor: arma el mensaje y
// abre WhatsApp con él ya escrito. Si el visitante prefiere el correo, el enlace
// de abajo hace lo mismo con mailto. Analytics registra el envío (form_submit)
// y el clic a WhatsApp (whatsapp_click) por su cuenta.
const COPY = {
  en: {
    title: 'Tell me what you need',
    name: 'Your name',
    need: 'What do you need? (a website, a WhatsApp assistant, a system...)',
    business: 'Business or city (optional)',
    send: 'Send on WhatsApp',
    mail: 'or send it by email',
    hint: 'It opens WhatsApp with your message ready. You only press send. I answer in minutes.',
    msg: (n, need, biz, page) =>
      `Hi, I'm ${n}${biz ? ` (${biz})` : ''}. ${need}\n\n(From ${page})`,
    subject: 'Project inquiry',
  },
  es: {
    title: 'Cuéntame qué necesitas',
    name: 'Tu nombre',
    need: '¿Qué necesitas? (una web, un asistente de WhatsApp, un sistema...)',
    business: 'Negocio o ciudad (opcional)',
    send: 'Enviar por WhatsApp',
    mail: 'o envíalo por correo',
    hint: 'Se abre WhatsApp con tu mensaje listo. Solo pulsas enviar. Respondo en minutos.',
    msg: (n, need, biz, page) =>
      `Hola, soy ${n}${biz ? ` (${biz})` : ''}. ${need}\n\n(Desde ${page})`,
    subject: 'Consulta de proyecto',
  },
}

export default function ContactForm() {
  const { lang, data } = useLanguage()
  const { profile } = data
  const c = COPY[lang] || COPY.en
  const [name, setName] = useState('')
  const [need, setNeed] = useState('')
  const [biz, setBiz] = useState('')

  const page = `${lang === 'es' ? '/es' : ''}/contact/`
  const text = c.msg(name.trim() || '…', need.trim() || '…', biz.trim(), page)
  const waHref = `${profile.whatsapp}?text=${encodeURIComponent(text)}`
  const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(text)}`

  const onSubmit = (e) => {
    e.preventDefault()
    window.open(waHref, '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <h2 className="contact-form-title">{c.title}</h2>
      <label className="contact-form-field">
        <span>{c.name}</span>
        <input type="text" name="name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </label>
      <label className="contact-form-field">
        <span>{c.need}</span>
        <textarea name="need" required rows={4} value={need} onChange={(e) => setNeed(e.target.value)} />
      </label>
      <label className="contact-form-field">
        <span>{c.business}</span>
        <input type="text" name="business" value={biz} onChange={(e) => setBiz(e.target.value)} />
      </label>
      <div className="contact-form-actions">
        <button type="submit" className="btn btn-primary">{c.send}</button>
        <a className="contact-form-mail" href={mailHref}>{c.mail}</a>
      </div>
      <p className="contact-form-hint">{c.hint}</p>
    </form>
  )
}
