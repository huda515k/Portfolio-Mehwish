import { useEffect, useRef, useState } from 'react'
import { publications, outputs } from '../data.js'

// Publications as small cards, each with its own cover illustration.
// Covers are simple SVG drawings in the site palette, one per paper topic.

const SPECIES = /(Ocimum basilicum|Cymbopogon citratus|Nigella sativa)/
const sp = (text) => text.split(SPECIES).map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part))

// Each cover is drawn in a 300 x 140 box. Colours come from CSS classes:
// c-ink (indigo), c-pink (eosin), c-lilac, c-pale.
const COVERS = {
  // capsules and a vial: production of therapeutics
  therapeutics: (
    <>
      <g transform="rotate(-25 110 70)">
        <rect x="70" y="56" width="80" height="28" rx="14" className="c-lilac" />
        <rect x="110" y="56" width="40" height="28" rx="14" className="c-pink" />
        <rect x="110" y="56" width="14" height="28" className="c-pink" />
      </g>
      <g transform="rotate(20 190 85)">
        <rect x="160" y="74" width="62" height="22" rx="11" className="c-pale" />
        <rect x="191" y="74" width="31" height="22" rx="11" className="c-lilac" />
        <rect x="191" y="74" width="10" height="22" className="c-lilac" />
      </g>
      <rect x="230" y="34" width="34" height="72" rx="6" className="c-stroke" />
      <rect x="236" y="62" width="22" height="38" rx="3" className="c-pink" opacity=".8" />
      <rect x="234" y="26" width="26" height="10" rx="2" className="c-lilac" />
    </>
  ),
  // a basil leaf with a small molecule docking towards a pocket
  basil: (
    <>
      <path d="M40 112 C 60 40, 130 26, 160 30 C 150 70, 110 112, 40 112 Z" className="c-leaf" />
      <path d="M44 110 C 80 80, 120 52, 156 32" className="c-vein" />
      <path d="M200 40 a 40 40 0 1 1 0 70" className="c-stroke" strokeDasharray="4 4" />
      <g className="drift">
        <polygon points="214,62 228,54 242,62 242,78 228,86 214,78" className="c-mol" />
        <line x1="242" y1="62" x2="256" y2="54" className="c-bond" />
        <circle cx="258" cy="53" r="4" className="c-pink" />
      </g>
    </>
  ),
  // nanoparticles of different sizes: nanomaterials in food
  nano: (
    <>
      {[[60, 70, 22], [110, 44, 12], [118, 96, 16], [160, 66, 26], [208, 40, 10], [214, 92, 18], [250, 60, 12], [80, 112, 8], [36, 38, 7]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} className={i % 3 === 0 ? 'c-pink' : i % 3 === 1 ? 'c-lilac' : 'c-pale'} opacity={0.55 + (i % 3) * 0.15} />
      ))}
      <path d="M40 124 H 260" className="c-stroke" />
    </>
  ),
  // an eye whose iris is made of cells: restoring vision with stem cells
  eye: (
    <>
      <path d="M50 70 Q 150 0 250 70 Q 150 140 50 70 Z" className="c-stroke" />
      <circle cx="150" cy="70" r="34" className="c-lilac" opacity=".35" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (Math.PI * 2 * i) / 8
        return <circle key={i} cx={150 + Math.cos(a) * 22} cy={70 + Math.sin(a) * 22} r="8" className="c-pink" opacity=".75" />
      })}
      <circle cx="150" cy="70" r="11" className="c-ink" />
    </>
  ),
  // lemongrass blades beside a protease ribbon
  lemongrass: (
    <>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${50 + i * 14} 128 C ${46 + i * 16} 90, ${40 + i * 22} 50, ${30 + i * 30} ${16 + i * 6}`} className="c-blade" />
      ))}
      <path d="M150 90 C 165 50, 185 50, 195 80 S 225 110, 235 70 S 260 40, 272 60" className="c-ribbon" />
      <circle cx="272" cy="60" r="5" className="c-pink" />
    </>
  ),
  // a coronavirus with spikes, and black seeds: Nigella sativa vs spike protein
  virus: (
    <>
      <circle cx="190" cy="70" r="34" className="c-lilac" opacity=".45" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 12
        return (
          <g key={i}>
            <line x1={190 + Math.cos(a) * 34} y1={70 + Math.sin(a) * 34} x2={190 + Math.cos(a) * 46} y2={70 + Math.sin(a) * 46} className="c-bond" />
            <circle cx={190 + Math.cos(a) * 48} cy={70 + Math.sin(a) * 48} r="4" className="c-pink" />
          </g>
        )
      })}
      {[[60, 50], [82, 76], [56, 96], [96, 104], [100, 46]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="9" ry="6" transform={`rotate(${i * 37} ${x} ${y})`} className="c-seed" />
      ))}
    </>
  ),
  // a preprint page with a molecule: ChemRxiv
  preprint: (
    <>
      <rect x="96" y="14" width="108" height="118" rx="6" className="c-page" />
      {[30, 40, 50].map((y) => <line key={y} x1="108" y1={y} x2={y === 50 ? 160 : 190} y2={y} className="c-line" />)}
      <polygon points="134,70 150,61 166,70 166,88 150,97 134,88" className="c-mol" />
      <line x1="166" y1="70" x2="182" y2="62" className="c-bond" />
      {[108, 116].map((y) => <line key={y} x1="108" y1={y} x2="190" y2={y} className="c-line" />)}
      <circle cx="232" cy="40" r="16" className="c-pink" opacity=".25" />
      <circle cx="62" cy="104" r="10" className="c-lilac" opacity=".4" />
    </>
  ),
}

const CARDS = [
  { ...publications[0], cover: 'therapeutics' },
  { ...publications[1], cover: 'basil', label: 'DOI' },
  { ...publications[2], cover: 'nano', label: 'PubMed' },
  { ...publications[3], cover: 'eye' },
  { t: outputs[0].t, url: outputs[0].url, label: outputs[0].label, cover: 'lemongrass', linked: true },
  { t: outputs[1].t, url: outputs[1].url, label: outputs[1].label, cover: 'virus', linked: true },
  { t: outputs[2].t, url: outputs[2].url, label: outputs[2].label, cover: 'preprint', linked: true },
]

function Card({ c, i }) {
  const inner = (
    <>
      <div className="pub-cover">
        <svg viewBox="0 0 300 140" aria-hidden="true">{COVERS[c.cover]}</svg>
        <span className="pub-badge">{c.y ?? 'Linked output'}</span>
      </div>
      <div className="pub-body">
        <p className="pub-title" title={c.t}>{sp(c.t)}</p>
        <p className="pub-meta">
          {c.j && <span className="pub-journal">{c.j}</span>}
          {c.url && <span className="pub-link">{c.label} ↗</span>}
        </p>
      </div>
    </>
  )
  const style = { '--d': `${i * 0.07}s` }
  return c.url
    ? <a className="pub-card" href={c.url} target="_blank" rel="noreferrer" style={style}>{inner}</a>
    : <div className="pub-card" style={style}>{inner}</div>
}

export default function Publications() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.2 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`band pubs-sec${shown ? ' in' : ''}`} id="publications" ref={ref}>
      <div className="wrap">
        <h2>Selected publications</h2>
        <div className="pub-grid">
          {CARDS.slice(0, 4).map((c, i) => <Card key={c.t} c={c} i={i} />)}
        </div>
        <h3 className="pub-sub">Additional linked research outputs</h3>
        <div className="pub-grid three">
          {CARDS.slice(4).map((c, i) => <Card key={c.t} c={c} i={i + 4} />)}
        </div>
      </div>
    </section>
  )
}
