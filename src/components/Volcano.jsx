import { useEffect, useMemo, useRef, useState } from 'react'

// A generated volcano plot that illustrates what DESeq2 + FDR output looks like.
// The points are synthetic: they are NOT OncoNexa results.
function points() {
  let s = 42
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
  const g = () => Math.sqrt(-2 * Math.log(Math.max(r(), 1e-9))) * Math.cos(2 * Math.PI * r())
  const out = []
  for (let i = 0; i < 520; i++) {
    const fc = g() * 1.6
    const y = Math.max(0, Math.abs(fc) * (1.2 + r() * 2.4) + g() * 0.9)
    out.push({ fc, y, d: r() })
  }
  return out
}

export default function Volcano() {
  const box = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [shown, setShown] = useState(false)
  const pts = useMemo(points, [])

  useEffect(() => {
    const el = box.current
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } }, { threshold: 0.3 })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])

  const { w, h } = size
  const m = { l: 44, r: 14, t: 14, b: 40 }
  const X = (v) => m.l + ((v + 6) / 12) * (w - m.l - m.r)
  const Y = (v) => h - m.b - (Math.min(v, 14) / 14) * (h - m.t - m.b)
  const fcCut = 1
  const pCut = 1.3 // -log10(0.05)

  return (
    <figure className="volcano">
      <div className="fig" ref={box}>
        {w > 0 && (
          <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Schematic volcano plot of differential expression">
            <line className="axis" x1={m.l} x2={w - m.r} y1={h - m.b} y2={h - m.b} />
            <line className="axis" x1={m.l} x2={m.l} y1={m.t} y2={h - m.b} />
            <line className="cut" x1={X(-fcCut)} x2={X(-fcCut)} y1={m.t} y2={h - m.b} />
            <line className="cut" x1={X(fcCut)} x2={X(fcCut)} y1={m.t} y2={h - m.b} />
            <line className="cut" x1={m.l} x2={w - m.r} y1={Y(pCut)} y2={Y(pCut)} />
            {pts.map((p, i) => {
              const sig = p.y > pCut && Math.abs(p.fc) > fcCut
              const cls = sig ? (p.fc > 0 ? 'up' : 'down') : 'ns'
              return (
                <circle
                  key={i}
                  className={cls}
                  cx={X(p.fc)}
                  cy={shown ? Y(p.y) : h - m.b}
                  r={sig ? 3 : 2.2}
                  style={{ transitionDelay: `${p.d * 0.9}s`, opacity: shown ? 1 : 0 }}
                />
              )
            })}
            <text className="lab" x={(w + m.l) / 2} y={h - 8} textAnchor="middle">log2 fold change</text>
            <text className="lab" transform={`translate(14 ${(h - m.b) / 2}) rotate(-90)`} textAnchor="middle">−log10 adjusted p</text>
            {w > 420 && <text className="lab up-t" x={w - m.r - 4} y={m.t + 14} textAnchor="end">Up-regulated</text>}
            {w > 420 && <text className="lab down-t" x={m.l + 8} y={m.t + 14}>Down-regulated</text>}
          </svg>
        )}
      </div>
      <figcaption>Schematic of a differential-expression volcano plot with FDR and fold-change cut-offs. Synthetic points, not OncoNexa results.</figcaption>
    </figure>
  )
}
