import { useState } from 'react'
import { me } from '../data'

export default function Contact({ name }: { name: string }) {
  const business = name.trim()
  const starter = `Hi Sarthak,\n\nI run ${business || '…'} and I’d like help with a website.\n\nIt needs to `
  const [typed, setTyped] = useState<string | null>(null)
  const [status, setStatus] = useState('')
  const message = typed ?? starter

  const copy = (what: string, text: string) => {
    navigator.clipboard.writeText(text).then(
      () => setStatus(`${what} copied`),
      () => setStatus('Copying is blocked here. Select the text and copy it by hand.'),
    )
  }

  const subject = encodeURIComponent(business ? `Website for ${business}` : 'Website enquiry')
  const body = encodeURIComponent(message)

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Tell me about your project</h2>
          <p className="lead">Send a few lines about your business and what you need. I’ll reply with questions, a plan and a price.</p>
          <p className="mail"><a href={`mailto:${me.email}`}>{me.email}</a></p>
          <p className="links">
            <button type="button" onClick={() => copy('Email address', me.email)}>Copy address</button>
            <a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
          </p>
        </div>
        <div className="note">
          <label htmlFor="message">Your message</label>
          <textarea id="message" rows={8} value={message} onChange={e => setTyped(e.target.value)} />
          <div className="actions">
            <a className="btn" href={`mailto:${me.email}?subject=${subject}&body=${body}`}>Open in email</a>
            {me.whatsapp && <a className="btn" href={`https://wa.me/${me.whatsapp}?text=${body}`} target="_blank" rel="noreferrer">Send on WhatsApp</a>}
            <button className="btn line" type="button" onClick={() => copy('Message', message)}>Copy message</button>
          </div>
          <p className="status" role="status">{status}</p>
        </div>
      </div>
      <footer className="wrap">© 2026 Sarthak Gupta</footer>
    </section>
  )
}
