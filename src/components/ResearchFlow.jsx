import { useEffect, useRef, useState } from 'react'
import { research } from '../data.js'

// Additional research as a horizontal flowchart: one lane per project.
// Steps build in left to right when the section scrolls into view, then
// small dots keep flowing along the connectors.

// Italicise species names, as journals do.
const SPECIES = /(Ocimum basilicum)/
const sp = (text) => text.split(SPECIES).map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part))

export default function ResearchFlow() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  // Start the build-in animation only once the section is on screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.25 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`band research flow-sec${shown ? ' in' : ''}`} id="research" ref={ref}>
      <div className="wrap">
        <h2>Additional research and analytical workflows</h2>
        <div className="lanes">
          {research.map((r, li) => (
            <div className="lane" key={r.t}>
              <div className="lane-head">
                <h3>{r.t}</h3>
                <p>{sp(r.short)}</p>
              </div>
              <ol className="flowrow" aria-label={`${r.t} workflow`}>
                {r.flow.map((step, i) => {
                  const last = i === r.flow.length - 1
                  const cls = last ? (r.gate ? 'node gate' : 'node out') : 'node'
                  // each step appears a little after the one before it, lane by lane
                  const delay = li * 0.25 + i * 0.12
                  return (
                    <li key={step} className="flow-item" style={{ '--d': `${delay}s` }}>
                      {i > 0 && (
                        <span className="link" aria-hidden="true">
                          <i style={{ animationDelay: `${delay + i * 0.3}s` }} />
                        </span>
                      )}
                      {/* inner span keeps italic and plain text as one line of text, not separate flex items */}
                      <span className={cls}><span>{sp(step)}</span></span>
                    </li>
                  )
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
