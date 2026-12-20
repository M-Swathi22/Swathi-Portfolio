import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { projects } from '../data/projects'

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

// Lets each card settle in the centre before the next one slides in
const settle = (value) => {
  const base = Math.floor(value)
  const t = value - base
  return base + t * t * (3 - 2 * t)
}

const WORDS = ['REACT', 'JAVASCRIPT', 'HTML5', 'CSS3', 'VITE', 'GITHUB', 'RESPONSIVE UI', 'FRONTEND']

const FLOATING = Array.from({ length: 28 }, (_, i) => ({
  text: WORDS[i % WORDS.length],
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 11 + (i % 4) * 3,
  opacity: 0.07 + (i % 3) * 0.05,
  duration: 14 + (i % 5) * 4,
}))

function ProjectCard({ project, offset, isActive, onView }) {
  const [imgFailed, setImgFailed] = useState(false)

  const distance = Math.abs(offset)
  const side = clamp(offset, -1, 1)
  const near = Math.min(distance, 1)
  const details = clamp(1 - near * 2, 0, 1)

  return (
    <article
      className={`pw__card${isActive ? ' pw__card--active' : ''}`}
      aria-hidden={!isActive}
      style={{
        transform: `translateX(${offset * 88}%) scale(${1 - near * 0.14}) rotateY(${side * -14}deg)`,
        opacity: clamp(2 - distance, 0, 1),
        filter: `brightness(${1 - near * 0.4})`,
        visibility: distance >= 2 ? 'hidden' : 'visible',
        zIndex: 100 - Math.round(distance * 10),
        pointerEvents: isActive ? 'auto' : 'none',
      }}
    >
      <div className="pw__media">
        {project.image && !imgFailed ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="pw__placeholder" aria-hidden="true">
            {project.title.charAt(0)}
          </span>
        )}
      </div>

      <div className="pw__body">
        <span className="pw__category">{project.category}</span>
        <h3 className="pw__name">{project.title}</h3>

        <div
          className="pw__details"
          style={{ opacity: details, visibility: details === 0 ? 'hidden' : 'visible' }}
        >
          <p className="pw__desc">{project.description}</p>

          {(project.image || project.link) && (
            <button
              type="button"
              className="pw__link"
              onClick={() => onView(project)}
              tabIndex={isActive ? 0 : -1}
            >
              View Result
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg>
            </button>
          )}

          <div className="pw__tags">
            {project.tags.map((t) => (
              <span className="pw__tag" key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

function Preview({ project, onClose }) {
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return createPortal(
    <div className="pw__modal" onClick={onClose}>
      <div
        className="pw__dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} preview`}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="pw__close" onClick={onClose} aria-label="Close preview" autoFocus>
          ×
        </button>
        <h3 className="pw__name">{project.title}</h3>

        {project.image && !imgFailed ? (
          <img
            className="pw__image"
            src={project.image}
            alt={`${project.title} preview`}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <p className="pw__desc">Preview image not available.</p>
        )}

        {project.link && (
          <a className="pw__link" href={project.link} target="_blank" rel="noreferrer">
            Open Project →
          </a>
        )}
      </div>
    </div>,
    document.body
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const stickyRef = useRef(null)
  const [position, setPosition] = useState(0)
  const [preview, setPreview] = useState(null)
  const closePreview = useRef(() => setPreview(null)).current

  const lastIndex = Math.max(projects.length - 1, 0)
  const activeIndex = Math.round(position)
  const eased = settle(position)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let current = null

    const getTarget = () => {
      const section = sectionRef.current
      const sticky = stickyRef.current
      if (!section || !sticky) return 0

      const scrollable = section.offsetHeight - sticky.offsetHeight
      const progress = scrollable > 0
        ? clamp(-section.getBoundingClientRect().top / scrollable, 0, 1)
        : 0

      return progress * lastIndex
    }

    // Glide towards the scroll position so mouse wheel steps don't feel jumpy
    const update = () => {
      const target = getTarget()

      if (current === null || reduceMotion || Math.abs(target - current) < 0.002) {
        current = target
      } else {
        current += (target - current) * 0.12
      }

      setPosition(current)
      frame = current === target ? 0 : requestAnimationFrame(update)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [lastIndex])

  const goTo = (index) => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    if (!section || !sticky || lastIndex === 0) return

    const scrollable = section.offsetHeight - sticky.offsetHeight
    const start = window.scrollY + section.getBoundingClientRect().top
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    window.scrollTo({
      top: start + (scrollable * clamp(index, 0, lastIndex)) / lastIndex,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <section
      id="projects"
      className="pw"
      ref={sectionRef}
      style={{ height: `calc(100svh + ${lastIndex * 70}svh)` }}
    >
      <style>{`
        .pw, .pw__modal {
          --pw-gold: var(--accent);
          --pw-gold-light: var(--accent-light);
          --pw-text: var(--muted);
          --pw-card: var(--card);
          --pw-bg: var(--bg);
        }

        .pw { position: relative; background: var(--pw-bg); }

        .pw__sticky {
          position: sticky;
          top: 0;
          height: 100svh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: clamp(16px, 3.5vh, 40px);
          padding: 56px 16px 16px;
          box-sizing: border-box;
          overflow: hidden;
          background: radial-gradient(ellipse at top, color-mix(in srgb, var(--pw-gold) 10%, transparent), transparent 65%);
        }

        .pw__words { position: absolute; inset: 0; pointer-events: none; }

        .pw__word {
          position: absolute;
          writing-mode: vertical-rl;
          color: var(--pw-gold);
          font-family: var(--font);
          letter-spacing: 0.1em;
          animation: pw-drift linear infinite alternate;
        }

        @keyframes pw-drift {
          from { transform: translateY(-40px); }
          to { transform: translateY(40px); }
        }

        .pw__heading, .pw__stage, .pw__controls { position: relative; }

        .pw__heading { margin: 0; }

        .pw__stage {
          display: grid;
          width: min(440px, 88%);
          perspective: 1400px;
        }

        .pw__card {
          grid-area: 1 / 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: var(--pw-card);
          border: 1px solid color-mix(in srgb, var(--pw-gold) 20%, transparent);
          border-radius: 20px;
          box-shadow: 0 24px 60px color-mix(in srgb, black 60%, transparent);
          box-sizing: border-box;
          text-align: left;
          will-change: transform, opacity, filter;
          transition: border-color 0.3s, box-shadow 0.3s;
        }

        .pw__card--active {
          border-color: color-mix(in srgb, var(--pw-gold) 55%, transparent);
          box-shadow:
            0 24px 60px color-mix(in srgb, black 60%, transparent),
            0 0 40px color-mix(in srgb, var(--pw-gold) 18%, transparent);
        }

        .pw__media {
          position: relative;
          height: clamp(130px, 24svh, 220px);
          overflow: hidden;
          background: color-mix(in srgb, var(--pw-gold) 8%, var(--pw-card));
          border-bottom: 1px solid color-mix(in srgb, var(--pw-gold) 18%, transparent);
        }

        .pw__media img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          transition: transform 0.6s ease;
        }

        .pw__card--active:hover .pw__media img { transform: scale(1.06); }

        .pw__placeholder {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          color: color-mix(in srgb, var(--pw-gold) 60%, transparent);
          font-size: 3.5rem;
          text-transform: uppercase;
        }

        .pw__body {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: clamp(18px, 3vw, 28px);
        }

        .pw__details {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          width: 100%;
        }

        .pw__category {
          color: var(--pw-gold);
          font-family: var(--font);
          font-size: var(--fs-small);
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .pw__name {
          margin: 10px 0 0;
          color: var(--pw-gold-light);
          font-size: var(--fs-title);
          font-weight: 500;
        }

        .pw__name::after {
          content: "";
          display: block;
          width: 50px;
          height: 2px;
          margin-top: 8px;
          background: var(--pw-gold-light);
        }

        .pw__desc {
          margin: 14px 0 18px;
          color: var(--pw-text);
          font-size: var(--fs-text);
          line-height: 1.6;
        }

        .pw__card .pw__desc {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 3;
          overflow: hidden;
        }

        .pw__link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 18px;
          color: var(--pw-gold-light);
          background: color-mix(in srgb, var(--pw-gold) 8%, transparent);
          border: 1px solid color-mix(in srgb, var(--pw-gold) 35%, transparent);
          border-radius: 8px;
          font-family: var(--font);
          font-size: var(--fs-small);
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          cursor: pointer;
        }

        .pw__link:hover {
          background: color-mix(in srgb, var(--pw-gold) 18%, transparent);
          border-color: var(--pw-gold);
        }

        .pw__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          width: 100%;
          margin-top: 18px;
          padding-top: 16px;
          border-top: 1px solid color-mix(in srgb, var(--pw-gold) 12%, transparent);
        }

        .pw__tag {
          padding: 6px 10px;
          color: var(--pw-text);
          border: 1px solid color-mix(in srgb, var(--pw-gold) 18%, transparent);
          border-radius: 6px;
          font-family: var(--font);
          font-size: var(--fs-small);
        }

        .pw__controls { display: flex; align-items: center; gap: 30px; }

        .pw__arrow {
          width: 48px;
          height: 48px;
          padding: 0;
          color: var(--pw-gold-light);
          background: transparent;
          border: 1px solid color-mix(in srgb, var(--pw-gold) 28%, transparent);
          border-radius: 50%;
          font-size: 1.5rem;
          cursor: pointer;
        }

        .pw__arrow:hover:not(:disabled) {
          background: color-mix(in srgb, var(--pw-gold) 14%, transparent);
          border-color: var(--pw-gold);
        }

        .pw__arrow:disabled { opacity: 0.35; cursor: default; }

        .pw__dots { display: flex; align-items: center; gap: 8px; }

        .pw__dot {
          width: 8px;
          height: 8px;
          padding: 0;
          border: none;
          border-radius: 99px;
          background: color-mix(in srgb, var(--pw-gold) 45%, transparent);
          cursor: pointer;
          transition: width 0.3s, background 0.3s;
        }

        .pw__dot--active {
          width: 28px;
          background: var(--pw-gold);
          box-shadow: 0 0 10px var(--pw-gold);
        }

        .pw__modal {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: grid;
          place-items: center;
          padding: 16px;
          background: color-mix(in srgb, black 85%, transparent);
        }

        .pw__dialog {
          position: relative;
          width: min(800px, 100%);
          max-height: 90svh;
          overflow: auto;
          padding: 24px;
          background: var(--pw-card);
          border: 1px solid color-mix(in srgb, var(--pw-gold) 35%, transparent);
          border-radius: 16px;
          box-sizing: border-box;
        }

        .pw__dialog .pw__name { margin: 0 40px 20px 0; }

        .pw__image {
          display: block;
          width: 100%;
          max-height: 60svh;
          margin-bottom: 20px;
          object-fit: contain;
        }

        .pw__close {
          position: absolute;
          top: 12px;
          right: 16px;
          color: var(--pw-gold-light);
          background: transparent;
          border: none;
          font-size: 2rem;
          cursor: pointer;
        }

        @media (max-width: 480px) {
          .pw__controls { gap: 16px; }
          .pw__arrow { width: 44px; height: 44px; }
        }

        @media (max-height: 640px) {
          .pw__heading { display: none; }
          .pw__media { height: 110px; }
          .pw__card .pw__desc { -webkit-line-clamp: 2; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pw__word { animation: none; }
          .pw__media img { transition: none; }
        }
      `}</style>

      <div className="pw__sticky" ref={stickyRef}>
        <div className="pw__words" aria-hidden="true">
          {FLOATING.map((w, i) => (
            <span
              className="pw__word"
              key={i}
              style={{
                left: `${w.left}%`,
                top: `${w.top}%`,
                fontSize: w.size,
                opacity: w.opacity,
                animationDuration: `${w.duration}s`,
              }}
            >
              {w.text}
            </span>
          ))}
        </div>

        <h2 className="section-title pw__heading">Featured Works</h2>

        <div className="pw__stage">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.title}
              project={p}
              offset={i - eased}
              isActive={i === activeIndex}
              onView={setPreview}
            />
          ))}
        </div>

        <div className="pw__controls">
          <button
            type="button"
            className="pw__arrow"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous project"
          >
            ‹
          </button>

          <div className="pw__dots">
            {projects.map((p, i) => (
              <button
                type="button"
                key={p.title}
                className={`pw__dot${i === activeIndex ? ' pw__dot--active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Show ${p.title}`}
              />
            ))}
          </div>

          <button
            type="button"
            className="pw__arrow"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex === lastIndex}
            aria-label="Next project"
          >
            ›
          </button>
        </div>
      </div>

      {preview && <Preview project={preview} onClose={closePreview} />}
    </section>
  )
}