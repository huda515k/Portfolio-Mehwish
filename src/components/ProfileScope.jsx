import { useRef, useState } from 'react'
import { person, focus, contributions, approach } from '../data.js'

// Microscope icon (stroke style, adapted from the Lucide icon set, ISC licence).
export function MicroscopeIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 18h8" />
      <path d="M3 22h18" />
      <path d="M14 22a7 7 0 1 0 0-14h-1" />
      <path d="M9 14h2" />
      <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
      <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    </svg>
  )
}

// The three "slides" a visitor can put under the microscope.
const SLIDES = [
  { id: 'focus', title: 'Research focus', hint: '6 areas', scale: '100 µm' },
  { id: 'contrib', title: 'How I can contribute', hint: '5 specimens', scale: '40 µm' },
  { id: 'approach', title: 'How I work', hint: '1 principle', scale: '10 µm' },
]
const STEP = 360 / SLIDES.length // 120°: each slide's name sits a third of the way round the ring

// Angle (degrees, clockwise from 12 o'clock) of a pointer around the ring's centre.
function pointerAngle(e, el) {
  const r = el.getBoundingClientRect()
  const x = e.clientX - (r.left + r.width / 2)
  const y = e.clientY - (r.top + r.height / 2)
  return (Math.atan2(x, -y) * 180) / Math.PI
}
// Wrap any angle difference into the range -180..180 so the ring never jumps.
const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180

export default function ProfileScope() {
  const [idx, setIdx] = useState(0) // which slide is on stage
  const [item, setItem] = useState(0) // which specimen, on the "contribute" slide
  const [angle, setAngle] = useState(0) // ring rotation in degrees
  const [dragging, setDragging] = useState(false)
  const ringRef = useRef(null)
  const drag = useRef(null)

  // Turn the ring so slide i sits under the pointer, by the shortest way round.
  const goTo = (i, from = angle) => {
    const target = -i * STEP
    const k = Math.round((from - target) / 360)
    setAngle(target + 360 * k)
    if (i !== idx) { setIdx(i); setItem(0) }
  }
  // Whichever name is nearest the top after rotating wins.
  const snap = (a) => {
    const steps = Math.round(-a / STEP)
    const i = ((steps % SLIDES.length) + SLIDES.length) % SLIDES.length
    setAngle(-steps * STEP)
    if (i !== idx) { setIdx(i); setItem(0) }
  }

  const onDown = (e) => {
    drag.current = { last: pointerAngle(e, ringRef.current), start: angle, moved: 0, a: angle }
    ringRef.current.setPointerCapture(e.pointerId)
    setDragging(true)
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d) return
    const now = pointerAngle(e, ringRef.current)
    const delta = wrap(now - d.last)
    d.last = now
    d.a += delta
    d.moved += Math.abs(delta)
    setAngle(d.a)
  }
  const onUp = (e) => {
    const d = drag.current
    drag.current = null
    setDragging(false)
    if (!d) return
    if (d.moved < 4) {
      // A click, not a drag: find which name was clicked and turn to it.
      const clicked = wrap(pointerAngle(e, ringRef.current) - d.start)
      const i = ((Math.round(clicked / STEP) % SLIDES.length) + SLIDES.length) % SLIDES.length
      goTo(i, d.start)
    } else {
      snap(d.a)
    }
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); goTo((idx + 1) % SLIDES.length) }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); goTo((idx + SLIDES.length - 1) % SLIDES.length) }
  }
  const move = (dir) => setItem((i) => (i + dir + contributions.length) % contributions.length)

  const cur = SLIDES[idx]
  const slide = cur.id
  const c = contributions[item]

  return (
    <section className="band profile" aria-labelledby="profile-title">
      <div className="wrap profile-grid">
        <div className="profile-copy">
          <h2 id="profile-title">Biology first, then the computation that makes it legible</h2>
          <p className="lede">{person.intro}</p>
          <p className="edu"><strong>Education</strong> M.Phil. in Biotechnology</p>

          <p className="slides-label">Put a slide under the microscope</p>
          <div className="slides" role="tablist" aria-label="Profile slides">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={idx === i}
                aria-controls="scope-view"
                className={`slide-tab${idx === i ? ' on' : ''}`}
                onClick={() => goTo(i)}
              >
                <span className="slide-label"><MicroscopeIcon /></span>
                <span className="slide-text">
                  <span className="slide-title">{s.title}</span>
                  <span className="slide-hint">Slide {i + 1}, {s.hint}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <figure className="scope">
          <span className="scope-marker" aria-hidden="true" />
          <div
            ref={ringRef}
            className={`scope-ring${dragging ? ' dragging' : ''}`}
            style={{ transform: `rotate(${angle}deg)` }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey}
            tabIndex={0}
            role="slider"
            aria-label="Turn the ring to choose a slide"
            aria-valuemin={1}
            aria-valuemax={SLIDES.length}
            aria-valuenow={idx + 1}
            aria-valuetext={cur.title}
          >
          </div>

          <div className="scope-lens" id="scope-view" role="tabpanel" aria-labelledby={`tab-${slide}`} aria-live="polite">
            <div className="scope-cells" aria-hidden="true">
              <i /><i /><i /><i /><i /><i />
            </div>
            <svg className="reticle" viewBox="0 0 100 100" aria-hidden="true">
              <line x1="50" y1="4" x2="50" y2="14" />
              <line x1="50" y1="86" x2="50" y2="96" />
              <line x1="4" y1="50" x2="14" y2="50" />
              <line x1="86" y1="50" x2="96" y2="50" />
            </svg>

            {/* key = slide + item, so React remounts the content and the focus animation replays */}
            <div className={`scope-content is-${slide}`} key={`${slide}-${item}`}>
              {slide === 'focus' && (
                <>
                  <p className="scope-kicker">Research focus</p>
                  <ul className="scope-tags">
                    {focus.map((f, i) => (
                      <li key={f} style={{ animationDelay: `${0.15 + i * 0.08}s` }}>{f}</li>
                    ))}
                  </ul>
                </>
              )}

              {slide === 'contrib' && (
                <>
                  <p className="scope-kicker">Specimen {item + 1} of {contributions.length}</p>
                  <h3>{c.t}</h3>
                  <p className="scope-body">{c.d}</p>
                </>
              )}

              {slide === 'approach' && (
                <>
                  <p className="scope-kicker">How I work</p>
                  <blockquote>{approach.quote}</blockquote>
                  <ul className="scope-tags small">
                    {approach.pillars.map((p, i) => (
                      <li key={p} style={{ animationDelay: `${0.3 + i * 0.08}s` }}>{p}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {slide === 'contrib' && (
              <div className="stage" role="group" aria-label="Move the stage">
                <button onClick={() => move(-1)} aria-label="Previous specimen">‹</button>
                <span className="stage-dots" aria-hidden="true">
                  {contributions.map((x, i) => <i key={x.t} className={i === item ? 'on' : ''} />)}
                </span>
                <button onClick={() => move(1)} aria-label="Next specimen">›</button>
              </div>
            )}
          </div>
          {/* Names printed on the ring, in their own layer above the lens so nothing covers them.
              It turns with the ring. The path starts at 6 o'clock, so 50% along it is 12 o'clock. */}
          <div className={`scope-dial${dragging ? ' dragging' : ''}`} style={{ transform: `rotate(${angle}deg)` }} aria-hidden="true">
            <svg className="ring-labels" viewBox="0 0 100 100">
              <defs>
                <path id="ring-path" d="M 50,96.4 A 46.4,46.4 0 1,1 50.01,96.4" />
              </defs>
              {SLIDES.map((s, i) => (
                <text key={s.id} className={idx === i ? 'on' : ''}>
                  <textPath href="#ring-path" startOffset={`${(50 + (i * 100) / SLIDES.length) % 100}%`} textAnchor="middle">
                    {s.title}
                  </textPath>
                </text>
              ))}
            </svg>
          </div>
          <figcaption className="scope-cap">
            <span className="scale-bar" aria-hidden="true" />
            <span>{cur.scale}</span>
            <span className="scope-on">Drag the ring to change slides</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
