import { useState } from 'react'
import { FiCheck, FiCopy, FiDownload } from 'react-icons/fi'

const ENDPOINT = import.meta.env.VITE_CONTACT_API_URL
const EMPTY = { name: '', email: '', message: '', website: '' }

function ContactSection({ profile }) {
  const [form, setForm] = useState(EMPTY)
  const [state, setState] = useState({ status: 'idle', note: '' })
  const [copied, setCopied] = useState(false)

  const links = [
    ['GitHub', profile.github],
    ['LinkedIn', profile.linkedin],
    ['LeetCode', profile.leetcode],
    ['X', profile.twitter],
  ].filter(([, href]) => href)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!ENDPOINT) {
      const subject = encodeURIComponent(`Hello from ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\n${form.name}, ${form.email}`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setState({ status: 'sent', note: 'Your email app has the message ready to send.' })
      return
    }

    setState({ status: 'sending', note: '' })
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, submittedAt: new Date().toISOString() }),
      })
      if (res.status === 429) throw new Error('Too many messages from this connection. Wait a minute, then send again.')
      if (res.status === 422) throw new Error('Check the email address, and make sure the message is at least 10 characters.')
      if (!res.ok) throw new Error(`The message did not go through. Email ${profile.email} directly instead.`)
      setForm(EMPTY)
      setState({ status: 'sent', note: `Message sent. I will reply to ${form.email}.` })
    } catch (err) {
      setState({ status: 'error', note: err.message })
    }
  }

  return (
    <section id="contact" className="sec contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <h2 id="contact-title" className="contact-title">
            Hiring an AI or backend engineer?
          </h2>
          <p className="contact-lede">
            I am open to entry-level backend roles in {profile.location.split(',')[0]} or remote. Email is the fastest
            way to reach me, or use the form.
          </p>
          <div className="mail-row">
            <a className="mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button type="button" className="icon-btn" onClick={copyEmail} aria-label="Copy email address">
              {copied ? <FiCheck size={16} /> : <FiCopy size={16} />}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied' : ''}
            </span>
          </div>
          <a href={profile.resumeFile} download className="btn btn-ghost">
            <FiDownload size={15} aria-hidden="true" /> Download résumé
          </a>
          <ul className="contact-links">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate={false}>
          <label>
            Your name
            <input required minLength={2} maxLength={80} value={form.name} onChange={update('name')} autoComplete="name" />
          </label>
          <label>
            Your email
            <input
              required
              type="email"
              value={form.email}
              onChange={update('email')}
              autoComplete="email"
            />
          </label>
          <label>
            Message
            <textarea
              required
              minLength={10}
              maxLength={4000}
              rows={5}
              value={form.message}
              onChange={update('message')}
              placeholder="The role, the team, and what you are building"
            />
          </label>
          <label className="hp" aria-hidden="true">
            Website
            <input tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
          </label>
          <div className="form-foot">
            <button type="submit" className="btn btn-primary" disabled={state.status === 'sending'}>
              {state.status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p className={`form-note is-${state.status}`} role="status">
              {state.note}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

export default ContactSection
