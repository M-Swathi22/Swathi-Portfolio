import { useState, useMemo } from 'react'
import SectionHeading from './SectionHeading'
import SkillsExplorer from './SkillsExplorer'
import { marqueeSkills } from '../data/skills'

const css = `
.sk {
  --sk-primary: var(--accent);
  --sk-secondary: var(--accent-light);
  --sk-text: var(--text);
  --sk-line: rgba(255,255,255,.09);
  position: relative;
  isolation: isolate;
  overflow: hidden;
}
.sk::before {
  content: ""; position: absolute; z-index: -1; pointer-events: none;
  width: 640px; height: 320px; left: 50%; top: 50%; transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, color-mix(in srgb, var(--sk-primary) 28%, transparent), transparent);
  filter: blur(60px);
}

/* ---------- running stack ---------- */
.sk-marquee {
  display: flex; flex-direction: column; gap: 16px; padding: 8px 0;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}
.sk-row { overflow: hidden; }
.sk-track { display: flex; gap: 16px; width: max-content; animation: sk-scroll 36s linear infinite; }
.sk-row.rev .sk-track { animation-direction: reverse; animation-duration: 44s; }
.sk-marquee:hover .sk-track { animation-play-state: paused; }
@keyframes sk-scroll { to { transform: translateX(calc(-50% - 8px)); } }

.sk-chip {
  display: flex; align-items: center; gap: 12px; padding: 10px 22px 10px 10px;
  background: rgba(255,255,255,.04); border: 1px solid var(--sk-line); border-radius: 999px;
  color: var(--sk-text); font-weight: 600; font-size: var(--fs-small); white-space: nowrap;
  backdrop-filter: blur(10px);
  transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease, background .3s ease;
}
.sk-chip:hover {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--sk-secondary) 60%, transparent);
  background: rgba(255,255,255,.07);
  box-shadow: 0 12px 30px -12px color-mix(in srgb, var(--sk-secondary) 60%, transparent);
}
.sk-ico {
  width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
  background: rgba(255,255,255,.09); flex-shrink: 0;
}
.sk-ico img { width: 20px; height: 20px; object-fit: contain; }

/* ---------- button ---------- */
.sk-cta { display: flex; justify-content: center; margin-top: 44px; }
.sk-btn {
  position: relative; display: inline-flex; align-items: center; gap: 12px;
  padding: 15px 28px; border: 0; border-radius: 999px; cursor: pointer;
  color: var(--on-accent); font-family: var(--font); font-weight: 600; font-size: var(--fs-small); letter-spacing: .01em;
  background: linear-gradient(120deg, var(--sk-primary), var(--sk-secondary));
  box-shadow: 0 14px 40px -14px color-mix(in srgb, var(--sk-primary) 85%, transparent);
  transition: transform .3s ease, box-shadow .3s ease;
}
.sk-btn:hover { transform: translateY(-3px); box-shadow: 0 18px 46px -12px color-mix(in srgb, var(--sk-primary) 95%, transparent); }
.sk-btn:active { transform: scale(.97); }
.sk-btn svg { transition: transform .3s ease; }
.sk-btn:hover svg { transform: translateX(5px); }

@media (prefers-reduced-motion: reduce) { .sk-track { animation: none; } }
`

function Row({ items, reverse }) {
  const half = useMemo(() => {
    const out = []
    while (out.length < 10 && items.length) out.push(...items)
    return out
  }, [items])
  const loop = [...half, ...half]

  return (
    <div className={`sk-row ${reverse ? 'rev' : ''}`}>
      <div className="sk-track">
        {loop.map((s, i) => (
          <div className="sk-chip" key={`${s.name}-${i}`}>
            <span className="sk-ico">
              <img src={s.icon} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} />
            </span>
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const [explorerOpen, setExplorerOpen] = useState(false)

  const rowA = marqueeSkills.filter((_, i) => i % 2 === 0)
  const rowB = marqueeSkills.filter((_, i) => i % 2 === 1)

  return (
    <section id="skills" className="section sk">
      <style>{css}</style>

      <SectionHeading title="Technical Repertoire" />

      <div className="sk-marquee reveal">
        <Row items={rowA.length ? rowA : marqueeSkills} />
        <Row items={rowB.length ? rowB : marqueeSkills} reverse />
      </div>

      <div className="sk-cta">
        <button className="sk-btn" onClick={() => setExplorerOpen(true)}>
          Explore All Skills
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {explorerOpen && <SkillsExplorer onClose={() => setExplorerOpen(false)} />}
    </section>
  )
}