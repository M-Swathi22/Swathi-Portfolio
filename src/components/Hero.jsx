import { useEffect, useRef, useState } from 'react'
import profileImage from "../assets/images/img-swathi.jpeg";



const STACK = ['Python', 'Django', 'React', 'MySQL']

const styles = `

/* ---- change these variables to restyle the whole hero ---- */
.hero {
  --h-accent: var(--accent);
  --h-accent-2: var(--accent-light);
  --h-bg: var(--bg);
  --h-text: var(--text);
  --h-muted: var(--muted);
  --h-line: rgba(255, 255, 255, 0.08);
}

.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 120px 24px 90px;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(900px 500px at var(--mx, 30%) var(--my, 30%),
      color-mix(in srgb, var(--h-accent) 11%, transparent), transparent 60%),
    var(--h-bg);
  color: var(--h-text);
  font-family: var(--font);
}

/* ---------- Circuit background ---------- */
.hero-circuit {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.3) 20%, #000 80%);
  mask-image: radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.3) 20%, #000 80%);
}

/* ---------- Layout ---------- */
.hero-inner {
  width: min(1100px, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: clamp(28px, 5vw, 64px);
}

/* ---------- Photo with corner brackets ---------- */
.hero-photo {
  perspective: 900px;
}
.photo-frame {
  position: relative;
  width: clamp(190px, 22vw, 270px);
  aspect-ratio: 4 / 5;
  padding: 7px;
  border-radius: 14px;
  background: linear-gradient(160deg,
    color-mix(in srgb, var(--h-accent) 55%, transparent),
    rgba(255, 255, 255, 0.04) 45%,
    color-mix(in srgb, var(--h-accent-2) 45%, transparent));
  box-shadow:
    0 30px 60px rgba(0, 0, 0, 0.55),
    0 0 50px color-mix(in srgb, var(--h-accent) 22%, transparent);
  transition: transform 0.2s ease-out;
  transform-style: preserve-3d;
}
.photo-frame::before,
.photo-frame::after {
  content: '';
  position: absolute;
  width: 26px;
  height: 26px;
  border: 2px solid var(--h-accent-2);
  pointer-events: none;
}
.photo-frame::before {
  top: -9px; left: -9px;
  border-right: 0; border-bottom: 0;
  border-top-left-radius: 6px;
}
.photo-frame::after {
  bottom: -9px; right: -9px;
  border-left: 0; border-top: 0;
  border-bottom-right-radius: 6px;
}
.photo-inner {
  width: 100%;
  height: 100%;
  border-radius: 9px;
  overflow: hidden;
  background: var(--bg-soft);
}
.photo-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.photo-fallback {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  font-size: 3.5rem;
  font-weight: 200;
  letter-spacing: 0.1em;
  color: var(--h-accent-2);
}

/* ---------- Text ---------- */
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font);
  font-size: var(--fs-small);
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--h-accent-2);
}
.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--h-accent-2);
  box-shadow: 0 0 0 0 color-mix(in srgb, var(--h-accent-2) 60%, transparent);
  animation: pulse 2s infinite;
}
@keyframes pulse {
  70%  { box-shadow: 0 0 0 10px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
}

.hero h1 {
  margin: 14px 0 10px;
  font-size: clamp(3.2rem, 9vw, 7rem);
  font-weight: 300;
  line-height: 1;
  letter-spacing: 0.02em;
  background: linear-gradient(100deg, var(--text) 10%, var(--h-accent-2) 55%, var(--h-accent) 95%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-role {
  margin: 0;
  font-family: var(--font);
  font-size: var(--fs-small);
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--h-muted);
}

.hero-divider {
  height: 1px;
  margin: 26px 0;
  background: linear-gradient(90deg, var(--h-line), color-mix(in srgb, var(--h-accent) 40%, transparent), transparent);
}

.hero-sub {
  margin: 0 0 22px;
  max-width: 560px;
  font-size: var(--fs-text);
  font-weight: 300;
  line-height: 1.8;
  color: var(--muted);
}

.stack-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 32px;
}
.stack-chip {
  padding: 7px 16px;
  border-radius: 999px;
  font-family: var(--font);
  font-size: var(--fs-small);
  letter-spacing: 0.08em;
  color: var(--h-text);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid color-mix(in srgb, var(--h-accent) 35%, transparent);
  transition: all 0.25s ease;
}
.stack-chip:hover {
  border-color: var(--h-accent-2);
  color: var(--h-accent-2);
  transform: translateY(-2px);
}

/* ---------- Buttons ---------- */
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 999px;
  font-family: var(--font);
  font-size: var(--fs-small);
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease, color 0.25s ease;
}
.btn-primary {
  color: var(--on-accent);
  background: linear-gradient(135deg, var(--h-accent), var(--h-accent-2));
  box-shadow: 0 10px 30px color-mix(in srgb, var(--h-accent) 35%, transparent);
}
.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 40px color-mix(in srgb, var(--h-accent) 50%, transparent);
}
.btn-ghost {
  color: var(--h-text);
  border: 1px solid color-mix(in srgb, var(--h-accent) 45%, transparent);
  background: transparent;
}
.btn-ghost:hover {
  transform: translateY(-3px);
  background: color-mix(in srgb, var(--h-accent) 12%, transparent);
  border-color: var(--h-accent-2);
}
.btn:focus-visible,
.scroll-hint:focus-visible {
  outline: 2px solid var(--h-accent-2);
  outline-offset: 3px;
}

/* ---------- Scroll hint ---------- */
.scroll-hint {
  position: absolute;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  font-family: var(--font);
  font-size: var(--fs-small);
  letter-spacing: 0.4em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--h-muted);
}
.scroll-hint span {
  width: 1px;
  height: 42px;
  background: linear-gradient(var(--h-accent-2), transparent);
  animation: scroll-line 1.8s ease-in-out infinite;
  transform-origin: top;
}
@keyframes scroll-line {
  0%   { transform: scaleY(0); opacity: 0; }
  40%  { transform: scaleY(1); opacity: 1; }
  100% { transform: scaleY(1); opacity: 0; }
}

/* ---------- Entrance animation ---------- */
.reveal {
  opacity: 0;
  transform: translateY(18px);
  animation: reveal 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
}
@keyframes reveal {
  to { opacity: 1; transform: none; }
}

/* ---------- Responsive ---------- */
@media (max-width: 820px) {
  .hero {
    padding: 110px 20px 100px;
    align-items: flex-start;
  }
  .hero-inner {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }
  .hero-sub { margin-inline: auto; }
  .stack-row,
  .hero-actions { justify-content: center; }
  .hero-divider {
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--h-accent) 40%, transparent), transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pulse-dot, .scroll-hint span { animation: none; }
  .reveal { animation: none; opacity: 1; transform: none; }
  .photo-frame { transition: none; }
}
`

/* ---------- Animated circuit board background ---------- */
function CircuitBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const base = document.createElement('canvas')   // dim traces
    const bright = document.createElement('canvas') // lit traces
    const spot = document.createElement('canvas')   // cursor reveal
    const R = 180
    let w = 0, h = 0, dpr = 1, traces = [], frameId = 0, visible = true
    const mouse = { x: -999, y: -999 }

    // read theme colours from theme.css
    const css = getComputedStyle(host)
    const probe = (name) => {
      canvas.style.color = css.getPropertyValue(name)
      return getComputedStyle(canvas).color
    }
    const accent = probe('--h-accent')
    const accent2 = probe('--h-accent-2')

    // one trace: straight runs joined by 45° bends, starting at a side edge
    const makeTrace = (i, total) => {
      const fromLeft = i % 2 === 0
      const dir = fromLeft ? 1 : -1
      let x = fromLeft ? 0 : w
      let y = ((Math.floor(i / 2) + 0.5) / Math.ceil(total / 2)) * h
      const points = [[x, y]]
      const runs = 2 + Math.floor(Math.random() * 3)
      for (let s = 0; s < runs; s++) {
        x += dir * (40 + Math.random() * w * 0.09)
        points.push([x, y])
        const bend = (Math.random() < 0.5 ? -1 : 1) * (20 + Math.random() * 50)
        x += dir * Math.abs(bend)
        y += bend
        points.push([x, y])
      }
      const lengths = [0]
      for (let p = 1; p < points.length; p++) {
        const [ax, ay] = points[p - 1]
        const [bx, by] = points[p]
        lengths.push(lengths[p - 1] + Math.hypot(bx - ax, by - ay))
      }
      return {
        points,
        lengths,
        length: lengths[lengths.length - 1],
        speed: 50 + Math.random() * 70,
        offset: Math.random() * 1000,
        color: i % 3 === 0 ? accent2 : accent,
      }
    }

    const pointAt = (t, d) => {
      let i = 1
      while (i < t.lengths.length - 1 && t.lengths[i] < d) i++
      const k = (d - t.lengths[i - 1]) / (t.lengths[i] - t.lengths[i - 1])
      const [ax, ay] = t.points[i - 1]
      const [bx, by] = t.points[i]
      return [ax + (bx - ax) * k, ay + (by - ay) * k]
    }

    const paint = (layer, alpha) => {
      layer.width = w * dpr
      layer.height = h * dpr
      const c = layer.getContext('2d')
      c.scale(dpr, dpr)
      c.globalAlpha = alpha
      c.lineWidth = 1
      traces.forEach((t) => {
        c.strokeStyle = t.color
        c.beginPath()
        t.points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
        c.stroke()
        // solder pad at the end of the trace
        const [ex, ey] = t.points[t.points.length - 1]
        c.beginPath()
        c.arc(ex, ey, 3.5, 0, Math.PI * 2)
        c.stroke()
      })
    }

    const draw = (time) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(base, 0, 0)

      // light up the board around the cursor
      if (mouse.x > -R) {
        const s = spot.getContext('2d')
        const size = R * 2 * dpr
        spot.width = spot.height = size
        s.drawImage(bright, -(mouse.x - R) * dpr, -(mouse.y - R) * dpr)
        s.globalCompositeOperation = 'destination-in'
        const g = s.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
        g.addColorStop(0, '#000')
        g.addColorStop(1, 'transparent')
        s.fillStyle = g
        s.fillRect(0, 0, size, size)
        ctx.drawImage(spot, (mouse.x - R) * dpr, (mouse.y - R) * dpr)
      }

      if (still) return

      // data pulses travelling along each trace
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      traces.forEach((t) => {
        const head = ((time / 1000) * t.speed + t.offset) % (t.length + 240)
        ctx.fillStyle = t.color
        for (let n = 0; n < 14; n++) {
          const d = head - n * 4
          if (d < 0 || d > t.length) continue
          const [x, y] = pointAt(t, d)
          ctx.globalAlpha = 1 - n / 14
          ctx.beginPath()
          ctx.arc(x, y, n === 0 ? 2.4 : 1.2, 0, Math.PI * 2)
          ctx.fill()
        }
      })
      ctx.globalAlpha = 1
    }

    const loop = (time) => {
      if (visible) draw(time)
      frameId = requestAnimationFrame(loop)
    }

    const resize = () => {
      w = host.clientWidth
      h = host.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      const total = w < 820 ? 14 : 28
      traces = Array.from({ length: total }, (_, i) => makeTrace(i, total))
      paint(base, 0.18)
      paint(bright, 0.9)
      if (still) draw(0)
    }

    const move = (e) => {
      const r = host.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      if (still) draw(0)
    }
    const leave = () => {
      mouse.x = mouse.y = -999
      if (still) draw(0)
    }

    const sizeWatch = new ResizeObserver(resize)
    const viewWatch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    sizeWatch.observe(host)
    viewWatch.observe(host)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    resize()
    if (!still) frameId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frameId)
      sizeWatch.disconnect()
      viewWatch.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-circuit" aria-hidden="true" />
}

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false)
  const sectionRef = useRef(null)
  const frameRef = useRef(null)

  // cursor spotlight + photo tilt
  const handleMove = (e) => {
    const sec = sectionRef.current
    if (!sec) return
    const rect = sec.getBoundingClientRect()
    sec.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`)
    sec.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`)

    const frame = frameRef.current
    if (frame && window.matchMedia('(hover: hover)').matches) {
      const fr = frame.getBoundingClientRect()
      const dx = (e.clientX - (fr.left + fr.width / 2)) / window.innerWidth
      const dy = (e.clientY - (fr.top + fr.height / 2)) / window.innerHeight
      frame.style.transform = `rotateY(${dx * 14}deg) rotateX(${-dy * 14}deg)`
    }
  }

  const handleLeave = () => {
    if (frameRef.current) frameRef.current.style.transform = ''
  }

  return (
    <section
      id="home"
      className="hero"
      ref={sectionRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <style>{styles}</style>

      {/* background layer */}
      <CircuitBackground />

      <div className="hero-inner">
        {/* photo */}
        <div className="hero-photo reveal" style={{ animationDelay: '0.05s' }}>
          <div className="photo-frame" ref={frameRef}>
            <div className="photo-inner">
              {imgFailed || !profileImage ? (
                <div className="photo-fallback">SM</div>
              ) : (
                <img
                  src={profileImage}
                  alt="Swathi M"
                  onError={() => setImgFailed(true)}
                />
              )}
            </div>
          </div>
        </div>

        {/* text */}
        <div className="hero-text">
          <span className="status-pill reveal" style={{ animationDelay: '0.15s' }}>
            <i className="pulse-dot" /> Open to opportunities
          </span>

          <h1 className="reveal" style={{ animationDelay: '0.25s' }}>
            SWATHI M
          </h1>

          <p className="hero-role reveal" style={{ animationDelay: '0.35s' }}>
            Python Full Stack Developer
          </p>

          <div className="hero-divider reveal" style={{ animationDelay: '0.45s' }} />

          <p className="hero-sub reveal" style={{ animationDelay: '0.55s' }}>
            Building responsive, modern web experiences with Python, Django, React and
            MySQL — from clean UI layouts to the backend logic behind them.
          </p>

          <div className="stack-row reveal" style={{ animationDelay: '0.65s' }}>
            {STACK.map((s) => (
              <span key={s} className="stack-chip">{s}</span>
            ))}
          </div>

          <div className="hero-actions reveal" style={{ animationDelay: '0.75s' }}>
            <a href="#projects" className="btn btn-primary">View Works</a>
            <a href="#contact" className="btn btn-ghost">Initiate Contact</a>
          </div>
        </div>
      </div>

      <a href="#skills" className="scroll-hint" aria-label="Scroll to skills">
        <span /> scroll
      </a>
    </section>
  )
}