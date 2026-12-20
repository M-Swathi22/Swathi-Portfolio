import { useState } from 'react'
import resume from '../assets/resume.pdf'

const EMAIL = 'swathi.email1@gmail.com'
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`

// phones/tablets have a mail app, so mailto works there; desktops often don't
const isTouchDevice = () =>
  typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

const contacts = [
  {
    label: 'GitHub',
    href: 'https://github.com/M-Swathi22',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/swathi-m22',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: `mailto:${EMAIL}`,
    email: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    href: 'tel:+917010200393',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
      </svg>
    ),
  },
]

const styles = `
  .ct-card {
    box-sizing: border-box;
    max-width: 875px;
    margin: 0 auto;
    padding: 56px 40px 50px;
    text-align: center;
    border: 1px solid color-mix(in srgb, var(--accent) 22%, transparent);
    border-radius: 20px;
    background: var(--card);
  }
  .ct-text {
    max-width: 680px;
    margin: 0 auto;
    font-size: var(--fs-text);
    line-height: 1.8;
    color: var(--muted);
  }
  .ct-icons {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24px;
    margin: 32px 0 20px;
  }
  .ct-icon {
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
    border-radius: 50%;
    color: var(--accent);
    transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
  }
  .ct-icon svg {
    width: 25px;
    height: 25px;
  }
  .ct-icon:hover,
  .ct-icon:focus-visible {
    transform: translateY(-3px);
    border-color: var(--accent);
    box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 25%, transparent);
  }

  /* email address + copy button */
  .ct-mail {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin: 0 0 36px;
    color: var(--muted);
    font-size: var(--fs-small);
  }
  .ct-copy {
    padding: 6px 14px;
    color: var(--accent-light);
    background: transparent;
    border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
    border-radius: 999px;
    font: inherit;
    font-weight: 700;
    letter-spacing: 0.08em;
    cursor: pointer;
    transition: background-color 0.25s, border-color 0.25s;
  }
  .ct-copy:hover,
  .ct-copy:focus-visible {
    background: color-mix(in srgb, var(--accent) 14%, transparent);
    border-color: var(--accent);
  }

  .ct-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
  }
  .ct-btn {
    box-sizing: border-box;
    min-width: 205px;
    padding: 20px 32px;
    border: 1px solid var(--accent);
    border-radius: 6px;
    font-size: var(--fs-small);
    font-weight: 700;
    letter-spacing: 0.05em;
    text-decoration: none;
    transition: transform 0.25s, box-shadow 0.25s, background-color 0.25s;
  }
  .ct-btn:hover {
    transform: translateY(-2px);
  }
  .ct-btn-gold {
    border-color: transparent;
    color: var(--on-accent);
    background: linear-gradient(135deg, var(--accent-light) 0%, var(--accent) 35%, var(--accent) 75%, var(--accent-light) 100%);
    box-shadow: 0 8px 24px rgba(224, 172, 63, 0.25);
  }
  .ct-btn-outline {
    color: var(--accent-light);
    background: transparent;
  }
  .ct-btn-outline:hover {
    background: color-mix(in srgb, var(--accent) 10%, transparent);
  }
  @media (max-width: 600px) {
    .ct-card { padding: 40px 20px; }
    .ct-text { font-size: var(--fs-text); }
    .ct-icons { gap: 14px; }
    .ct-icon { width: 54px; height: 54px; }
    .ct-btn { width: 100%; }
  }
`

export default function Contact() {
  const [copied, setCopied] = useState(false)

  // desktop: open Gmail compose in a new tab; phones: let mailto open the mail app
  const handleEmail = (e) => {
    if (isTouchDevice()) return
    e.preventDefault()
    window.open(GMAIL_COMPOSE, '_blank', 'noopener,noreferrer')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      // fallback for browsers/contexts without the clipboard API
      const input = document.createElement('input')
      input.value = EMAIL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="section contact">
      <style>{styles}</style>

      <div className="ct-card reveal">
        <h2 className="section-title ct-title">Initiate Contact</h2>

        <p className="ct-text">
          Open to discussing web development roles, internships and collaborations.
          Connect with me directly or review my resume.
        </p>

        <div className="ct-icons">
          {contacts.map((c) => (
            <a
              key={c.label}
              className="ct-icon"
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={c.label}
              title={c.label}
              onClick={c.email ? handleEmail : undefined}
            >
              {c.icon}
            </a>
          ))}
        </div>

        <p className="ct-mail">
          <span>{EMAIL}</span>
          <button type="button" className="ct-copy" onClick={copyEmail} aria-live="polite">
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </p>

        <div className="ct-actions">
          <a className="ct-btn ct-btn-gold" href={resume} target="_blank" rel="noreferrer">
            View Resume
          </a>
          <a className="ct-btn ct-btn-outline" href={resume} download="Swathi-M-Resume.pdf">
            Download PDF
          </a>
        </div>
      </div>
    </section>
  )
}