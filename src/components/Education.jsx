import { useState } from 'react'
import { currentRole, education, certificates } from '../data/education'

const tabs = [
  { key: 'degree', label: 'B.E. ECE' },
  { key: 'history', label: 'History' },
  { key: 'certificates', label: 'Certificates' },
]

// "HIGHER EDUCATION · COMPLETED" -> ["HIGHER EDUCATION", "COMPLETED"]
const splitTag = (text) => text.split(' · ')

function Details({ tag, title, place, period, description, live }) {
  const [label, status] = splitTag(tag)

  return (
    <div className="edu-details">
      <span className="edu-label">{label}</span>
      {status && <span className={`edu-badge ${live ? 'live' : ''}`}>{status}</span>}
      <h3>{title}</h3>
      <p className="edu-place">{place}</p>
      {period && <p className="edu-period">{period}</p>}
      {description && <p className="edu-desc">{description}</p>}
    </div>
  )
}

export default function Education() {
  const [activeTab, setActiveTab] = useState('degree')
  const [graduation, ...schooling] = education

  const graduationBlock = (
    <Details
      tag={graduation.status}
      title={graduation.title}
      place={graduation.place}
      period={graduation.period}
      description={graduation.description}
    />
  )

  return (
    <section id="education" className="section edu-section">
      <style>{styles}</style>

      <h2 className="section-title">Academic Journey</h2>

      <div className="edu-tabs">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.key}
            className={`edu-tab ${activeTab === tab.key ? 'active' : ''}`}
            aria-pressed={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="edu-content" key={activeTab}>
        {activeTab === 'degree' && graduationBlock}

        {activeTab === 'history' && (
          <>
            {graduationBlock}
            <div className="edu-divider" />
            <h4 className="edu-sub">Schooling Timeline</h4>
            <div className="edu-timeline">
              {schooling.map((item, index) => (
                <article className="edu-item" key={item.id}>
                  <span className="edu-num">{String(index + 1).padStart(2, '0')}</span>
                  <Details
                    tag={item.status}
                    title={item.title}
                    place={item.place}
                    period={item.period}
                    description={item.description}
                  />
                </article>
              ))}
            </div>
          </>
        )}

        {activeTab === 'certificates' && (
          <>
            <h4 className="edu-sub">Internship</h4>
            <Details
              tag={currentRole.tag}
              title={currentRole.title}
              place={currentRole.place}
              period={currentRole.period}
              description={currentRole.description}
              live
            />
            <div className="edu-divider" />
            <h4 className="edu-sub">Course Certificate</h4>
            {certificates.map((c) => (
              <div className="edu-details edu-cert" key={c.title}>
                <h3>{c.title}</h3>
                <p className="edu-place">{c.issuer}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  )
}

const styles = `
  .edu-section {
    --edu-gold: var(--accent);
    --edu-gold-light: var(--accent-light);
    --edu-text: var(--text);
    --edu-muted: var(--muted);
    --edu-mono: var(--font);
  }

  .edu-tabs {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
    margin: 44px 0 56px;
  }

  .edu-tab {
    padding: 14px 36px;
    border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
    border-radius: 999px;
    background: transparent;
    color: var(--edu-muted);
    font-family: var(--font);
    font-size: var(--fs-small);
    letter-spacing: 0.18em;
    text-transform: uppercase;
    cursor: pointer;
    transition: color 0.25s, border-color 0.25s, box-shadow 0.25s;
  }

  .edu-tab:hover {
    color: var(--edu-gold-light);
    border-color: var(--edu-gold);
  }

  .edu-tab.active {
    border-color: var(--edu-gold-light);
    background: linear-gradient(135deg, var(--accent-light), var(--accent), var(--accent));
    color: var(--on-accent);
    font-weight: 700;
    box-shadow: 0 6px 24px color-mix(in srgb, var(--accent) 30%, transparent);
  }

  .edu-content {
    max-width: 980px;
    margin: 0 auto;
    animation: edu-fade 0.4s ease;
  }

  @keyframes edu-fade {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .edu-details {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
  }

  .edu-label {
    font-family: var(--font);
    font-size: var(--fs-small);
    letter-spacing: 0.2em;
    color: var(--edu-gold);
  }

  .edu-badge {
    margin-top: 12px;
    padding: 5px 12px;
    border-radius: 4px;
    background: color-mix(in srgb, var(--accent) 16%, transparent);
    color: var(--edu-gold-light);
    font-family: var(--font);
    font-size: var(--fs-small);
    font-weight: 700;
    letter-spacing: 0.12em;
  }

  .edu-badge.live {
    background: linear-gradient(135deg, var(--accent-light), var(--accent));
    color: var(--on-accent);
  }

  .edu-details h3 {
    margin: 20px 0 8px;
    font-size: var(--fs-title);
    font-weight: 400;
    line-height: 1.3;
    color: var(--edu-gold-light);
  }

  .edu-place {
    margin: 0;
    font-size: var(--fs-text);
    color: var(--edu-text);
  }

  .edu-period {
    margin: 8px 0 0;
    font-family: var(--font);
    font-size: var(--fs-small);
    color: var(--edu-muted);
  }

  .edu-desc {
    max-width: 900px;
    margin: 18px 0 0;
    line-height: 1.85;
    color: var(--edu-muted);
  }

  .edu-divider {
    height: 1px;
    margin: 48px 0;
    background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 60%, transparent), transparent);
  }

  .edu-sub {
    margin: 0 0 40px;
    font-family: var(--font);
    font-size: var(--fs-small);
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--edu-gold-light);
  }

  .edu-item {
    position: relative;
    display: flex;
    gap: 16px;
    padding-bottom: 56px;
  }

  .edu-item:last-child {
    padding-bottom: 0;
  }

  .edu-item::before {
    content: '';
    position: absolute;
    top: 44px;
    bottom: 0;
    left: 21px;
    width: 2px;
    background: linear-gradient(color-mix(in srgb, var(--accent) 70%, transparent), color-mix(in srgb, var(--accent) 20%, transparent));
  }

  .edu-num {
    flex-shrink: 0;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    box-sizing: border-box;
    border: 1px solid var(--edu-gold);
    border-radius: 50%;
    color: var(--edu-gold-light);
    font-family: var(--font);
    font-size: var(--fs-small);
    font-weight: 700;
    box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 30%, transparent);
  }

  .edu-cert + .edu-cert {
    margin-top: 32px;
  }

  .edu-cert h3 {
    margin-top: 0;
  }

  @media (max-width: 600px) {
    .edu-tabs { gap: 10px; margin: 32px 0 40px; }
    .edu-tab { padding: 11px 20px; font-size: var(--fs-small); }
    .edu-place { font-size: var(--fs-text); }
  }
`