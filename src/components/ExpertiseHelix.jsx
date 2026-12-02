import { useEffect, useRef, useState } from 'react'
import { expertise, principles, tools } from '../data.js'

// Technical expertise as a DNA double helix. Each base-pair rung is one area;
// choosing one "transcribes" it: a polymerase dot runs along a strand and the
// area's methods appear one by one behind it.

const AREAS = [
  ...expertise.map((e) => ({ name: e.area, items: e.m })),
  { name: 'Working principles', items: principles.join(' ') },
]
// "A; B; C." -> ["A", "B", "C"]. Principles are full sentences, so split on ". " instead.
const split = (a, i) =>
  i === AREAS.length - 1
    ? principles
    : a.items.replace(/\.$/, '').split(/;\s*/)

const GAP = 64 // px between rungs
const H = AREAS.length * GAP
const W = 150 // helix width
const AMP = 46 // how far each strand swings from the centre
const TWIST = (Math.PI * 2) / (GAP * 3.2) // radians per px: one full turn every ~3 rungs

export default function ExpertiseHelix() {
  const [sel, setSel] = useState(0)
  const strandA = useRef(null)
  const strandB = useRef(null)
  const rungs = useRef([])
  const selRef = useRef(sel)
  selRef.current = sel

  // Animate the twist by writing SVG attributes directly each frame, so React
  // does not re-render 60 times a second.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf
    let t = 0
    const cx = W / 2
    const xA = (y) => cx + AMP * Math.sin(y * TWIST + t)
    const xB = (y) => cx + AMP * Math.sin(y * TWIST + t + Math.PI)
    const frame = () => {
      if (!reduce) t += 0.012
      let a = ''
      let b = ''
      for (let y = 0; y <= H; y += 4) {
        a += `${y ? 'L' : 'M'}${xA(y).toFixed(1)},${y}`
        b += `${y ? 'L' : 'M'}${xB(y).toFixed(1)},${y}`
      }
      strandA.current.setAttribute('d', a)
      strandB.current.setAttribute('d', b)
      rungs.current.forEach((g, i) => {
        if (!g) return
        const y = i * GAP + GAP / 2
        const x1 = xA(y)
        const x2 = xB(y)
        // depth: which end of the rung is nearer the viewer, for a 3D feel
        const depth = Math.cos(y * TWIST + t)
        const [line, c1, c2] = g.children
        line.setAttribute('x1', x1)
        line.setAttribute('x2', x2)
        c1.setAttribute('cx', x1)
        c2.setAttribute('cx', x2)
        c1.setAttribute('r', 5 + depth * 2)
        c2.setAttribute('r', 5 - depth * 2)
      })
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  const items = split(AREAS[sel], sel)

  return (
    <section className="band expertise helix-sec" id="expertise">
      <div className="wrap">
        <h2>Technical expertise</h2>
        <div className="helix-grid">
          <div className="helix" style={{ height: H }}>
            <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="helix-svg">
              <path ref={strandA} className="strand a" />
              <path ref={strandB} className="strand b" />
              {AREAS.map((a, i) => (
                <g key={a.name} ref={(el) => (rungs.current[i] = el)} className={`rung${i === sel ? ' on' : ''}`}>
                  <line y1={i * GAP + GAP / 2} y2={i * GAP + GAP / 2} />
                  <circle cy={i * GAP + GAP / 2} r="5" />
                  <circle cy={i * GAP + GAP / 2} r="5" />
                </g>
              ))}
            </svg>
            <ul className="helix-labels" role="tablist" aria-label="Expertise areas">
              {AREAS.map((a, i) => (
                <li key={a.name} style={{ height: GAP }}>
                  <button
                    role="tab"
                    aria-selected={i === sel}
                    aria-controls="transcript"
                    className={i === sel ? 'on' : ''}
                    onClick={() => setSel(i)}
                  >
                    {a.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="transcript" id="transcript" role="tabpanel" key={sel} aria-live="polite">
            <p className="tx-kicker">Transcribing area {sel + 1} of {AREAS.length}</p>
            <h3>{AREAS[sel].name}</h3>
            <div className="tx-strand" aria-hidden="true"><i /></div>
            <ul className={`tx-items${sel === AREAS.length - 1 ? ' sentences' : ''}`}>
              {items.map((m, i) => (
                <li key={m} style={{ animationDelay: `${0.25 + i * 0.12}s` }}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="toolkit">
          <p className="toolkit-label">Toolkit</p>
          <ul className="beads" aria-label="Programming and research tools">
            {tools.map((t, i) => (
              <li key={t} style={{ animationDelay: `${-i * 0.35}s` }}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
