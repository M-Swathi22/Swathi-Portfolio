import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { skillGroups, softSkills } from '../data/skills'

const css = `
.skx {
  --sk-primary: var(--accent);
  --sk-secondary: var(--accent-light);
  --sk-text: var(--text);
  --sk-muted: var(--muted);
  --sk-line: rgba(255,255,255,.09);
  position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 24px;
  background: color-mix(in srgb, var(--bg) 80%, transparent); backdrop-filter: blur(14px) saturate(140%);
  color: var(--sk-text); animation: skx-fade .25s ease both;
}
@keyframes skx-fade { from { opacity: 0; } }
@keyframes skx-pop { from { opacity: 0; transform: translateY(22px) scale(.97); } }

.skx-modal {
  position: relative; width: min(940px, 100%); max-height: min(86vh, 760px);
  display: flex; flex-direction: column; overflow: hidden; border-radius: 26px;
  background: linear-gradient(180deg, var(--card), var(--bg));
  border: 1px solid var(--sk-line);
  box-shadow: 0 40px 120px -20px rgba(0,0,0,.8),
              0 0 90px -30px color-mix(in srgb, var(--sk-primary) 70%, transparent);
  animation: skx-pop .35s cubic-bezier(.2,.9,.3,1.1) both;
}
.skx-modal::before {
  content: ""; position: absolute; inset: 0 0 auto 0; height: 2px; z-index: 2;
  background: linear-gradient(90deg, transparent, var(--sk-primary), var(--sk-secondary), transparent);
}

/* header */
.skx-head { padding: 24px 28px 16px; border-bottom: 1px solid var(--sk-line); }
.skx-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.skx-title { margin: 0; font-size: var(--fs-title); font-weight: 700; letter-spacing: -.02em; }
.skx-close {
  width: 38px; height: 38px; display: grid; place-items: center; cursor: pointer;
  border: 1px solid var(--sk-line); background: rgba(255,255,255,.04); color: var(--sk-muted);
  border-radius: 12px; font-size: 1.3rem; line-height: 1; transition: .25s ease;
}
.skx-close:hover { color: var(--text); border-color: var(--sk-primary); background: rgba(255,255,255,.08); transform: rotate(90deg); }

.skx-tabs { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
.skx-tabs::-webkit-scrollbar { display: none; }
.skx-tab {
  flex-shrink: 0; cursor: pointer; padding: 8px 16px; border-radius: 999px; font-weight: 600; font-size: var(--fs-small);
  color: var(--sk-muted); background: rgba(255,255,255,.03); border: 1px solid var(--sk-line); transition: .25s ease;
}
.skx-tab:hover { color: var(--text); border-color: rgba(255,255,255,.25); }
.skx-tab.on {
  color: var(--on-accent); border-color: transparent;
  background: linear-gradient(120deg, var(--sk-primary), var(--sk-secondary));
  box-shadow: 0 8px 24px -10px var(--sk-primary);
}

/* body */
.skx-body { overflow-y: auto; padding: 22px 28px 30px; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.18) transparent; }
.skx-group { margin-bottom: 28px; animation: skx-fade .35s ease both; }
.skx-group h4 {
  display: flex; align-items: center; gap: 12px; margin: 0 0 14px;
  font-family: var(--font); font-weight: 600; font-size: var(--fs-small); letter-spacing: .16em;
  text-transform: uppercase; color: var(--sk-secondary);
}
.skx-group h4::after { content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, var(--sk-line), transparent); }

.skx-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
.skx-card {
  --mx: 50%; --my: 50%;
  position: relative; display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 16px;
  background: rgba(255,255,255,.035); border: 1px solid var(--sk-line); overflow: hidden;
  transition: transform .3s ease, border-color .3s ease;
  animation: skx-pop .45s ease both; animation-delay: calc(var(--i, 0) * 20ms);
}
.skx-card::before {
  content: ""; position: absolute; inset: 0; opacity: 0; transition: opacity .3s ease; pointer-events: none;
  background: radial-gradient(180px circle at var(--mx) var(--my),
    color-mix(in srgb, var(--sk-primary) 38%, transparent), transparent 70%);
}
.skx-card:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--sk-secondary) 55%, transparent); }
.skx-card:hover::before { opacity: 1; }
.skx-ico {
  position: relative; width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0;
  display: grid; place-items: center; background: rgba(255,255,255,.09);
}
.skx-ico img { width: 24px; height: 24px; object-fit: contain; }
.skx-name { position: relative; font-weight: 600; font-size: var(--fs-small); line-height: 1.25; }

.skx-tags { display: flex; flex-wrap: wrap; gap: 10px; }
.skx-tag {
  padding: 9px 18px; border-radius: 999px; font-weight: 600; font-size: var(--fs-small); cursor: default;
  background: linear-gradient(120deg,
    color-mix(in srgb, var(--sk-primary) 18%, transparent),
    color-mix(in srgb, var(--sk-secondary) 14%, transparent));
  border: 1px solid var(--sk-line); transition: .25s ease;
}
.skx-tag:hover { transform: translateY(-3px); border-color: var(--sk-secondary); }

@media (max-width: 640px) {
  .skx { padding: 0; place-items: end center; }
  .skx-modal { max-height: 92vh; border-radius: 26px 26px 0 0; }
  .skx-head { padding: 20px 18px 14px; }
  .skx-body { padding: 18px 18px 28px; }
  .skx-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .skx, .skx-modal, .skx-card, .skx-group { animation: none; }
}
`

export default function SkillsExplorer({ onClose }) {
  const [tab, setTab] = useState('All')

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const tabs = ['All', ...skillGroups.map((g) => g.title), 'Soft Skills']
  const groups = skillGroups.filter((g) => tab === 'All' || tab === g.title)
  const showSoft = tab === 'All' || tab === 'Soft Skills'

  const spotlight = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  let idx = 0

  return createPortal(
    <div className="skx" onClick={onClose}>
      <style>{css}</style>
      <div className="skx-modal" role="dialog" aria-modal="true" aria-label="All skills" onClick={(e) => e.stopPropagation()}>
        <div className="skx-head">
          <div className="skx-top">
            <h3 className="skx-title">All Skills</h3>
            <button className="skx-close" onClick={onClose} aria-label="Close">×</button>
          </div>
          <div className="skx-tabs" role="tablist">
            {tabs.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={`skx-tab ${tab === t ? 'on' : ''}`} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="skx-body" key={tab}>
          {tab !== 'Soft Skills' &&
            groups.map((group) => (
              <div className="skx-group" key={group.title}>
                <h4>{group.title}</h4>
                <div className="skx-grid">
                  {group.skills.map((s) => (
                    <div className="skx-card" key={s.name} style={{ '--i': idx++ }} onMouseMove={spotlight}>
                      <span className="skx-ico">
                        <img src={s.icon} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} />
                      </span>
                      <span className="skx-name">{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

          {showSoft && (
            <div className="skx-group">
              <h4>Soft Skills</h4>
              <div className="skx-tags">
                {softSkills.map((s) => (
                  <span className="skx-tag" key={s}>{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}