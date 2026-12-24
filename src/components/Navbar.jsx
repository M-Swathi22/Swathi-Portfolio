import { useEffect, useState } from 'react'
import { House, Code2, GraduationCap, LayoutGrid, Mail, FileText } from 'lucide-react'
import resume from "../assets/resume.pdf";

const links = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'skills', label: 'Skills', Icon: Code2 },
  { id: 'education', label: 'Journey', Icon: GraduationCap },
  { id: 'projects', label: 'Works', Icon: LayoutGrid },
  { id: 'contact', label: 'Contact', Icon: Mail },
]

const styles = `
html { scroll-behavior: smooth; }

/* ---------- Floating nav (no full-width bar) ---------- */
.nav-bar {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 1000;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  padding: 16px 40px;
  pointer-events: none; /* empty space doesn't block clicks on the page */
}
.nav-bar > * { pointer-events: auto; }

/* ---------- Name ---------- */
.nav-brand {
  justify-self: start;
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  color: #fff;
}
.nav-mark {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--on-accent);
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
  box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 35%, transparent);
  transition: transform 0.25s ease;
}
.nav-brand:hover .nav-mark { transform: rotate(-6deg); }
.nav-name {
  display: block;
  font-size: 1.45rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  line-height: 1.2;
  background: linear-gradient(90deg, #fff 45%, var(--accent-light));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.nav-role {
  display: block;
  font-size: 0.75rem;
  color: var(--muted);
  white-space: nowrap;
}

/* ---------- Center links ---------- */
.nav-links {
  grid-column: 2;
  display: flex;
  gap: 4px;
  padding: 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--card) 85%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}
.nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.9rem;
  color: var(--muted);
  text-decoration: none;
  transition: background 0.25s ease, color 0.25s ease;
}
.nav-link:hover {
  color: #fff;
  background: color-mix(in srgb, var(--accent) 18%, transparent);
}
.nav-link.active {
  color: var(--on-accent);
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
}

/* ---------- Resume button ---------- */
.nav-resume {
  grid-column: 3;
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent-light);
  background: color-mix(in srgb, var(--card) 85%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
  text-decoration: none;
  transition: background 0.25s ease, color 0.25s ease;
}
.nav-resume:hover {
  color: var(--on-accent);
  background: var(--accent-light);
}

.nav-bar a:focus-visible {
  outline: 2px solid var(--accent-light);
  outline-offset: 3px;
}

/* ---------- Laptop / tablet: icons only, label on active ---------- */
@media (max-width: 1180px) {
  .nav-bar { padding: 14px 24px; }
  .nav-role { display: none; }
  .nav-link { padding: 11px 13px; }
  .nav-link:not(.active) span { display: none; }
}

/* ---------- Mobile: name on top, links as bottom dock ---------- */
@media (max-width: 700px) {
  .nav-bar {
    grid-template-columns: 1fr auto;
    padding: 10px 16px;
  }
  .nav-mark { width: 38px; height: 38px; border-radius: 11px; }
  .nav-name { font-size: 1.05rem; }
  .nav-resume { grid-column: 2; padding: 9px 14px; }
  .nav-links {
    position: fixed;
    left: 50%;
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    transform: translateX(-50%);
  }
  .nav-link:not(.active) { padding: 11px; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .nav-bar * { transition: none !important; }
}
`

export default function Navbar() {
  const [active, setActive] = useState('home')

  // highlight the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    links.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <style>{styles}</style>

      <header className="nav-bar">
        <a href="#home" className="nav-brand" onClick={() => setActive('home')}>
          <span className="nav-mark" aria-hidden="true">SM</span>
          <span>
            <span className="nav-name">SWATHI M</span>
            <span className="nav-role">Python Full Stack Developer</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map(({ id, label, Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-label={label}
              aria-current={active === id ? 'page' : undefined}
              className={`nav-link ${active === id ? 'active' : ''}`}
              onClick={() => setActive(id)}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </a>
          ))}
        </nav>

       <a href={resume} target="_blank" rel="noreferrer" className="nav-resume">
  <FileText size={18} strokeWidth={1.8} />
  Resume
</a>
      </header>
    </>
  )
}