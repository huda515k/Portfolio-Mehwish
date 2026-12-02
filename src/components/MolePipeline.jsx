import { useState } from 'react'
import Molecule from './Molecule.jsx'
import { moleai } from '../data.js'

// Option A: the six MOLE-AI capabilities as a pipeline. Picking a step changes
// the visual stage on the left to what that step produces. All visuals are
// schematic illustrations, not MOLE-AI output.

// Eugenol descriptors (approximate published values, rounded).
const DESCRIPTORS = [
  ['Molecular weight', '164.2 g/mol'],
  ['LogP', '≈ 2.3'],
  ['H-bond donors', '1'],
  ['H-bond acceptors', '2'],
  ['Rotatable bonds', '3'],
]

// A toy 128-bit fingerprint, hashed from the SMILES string so it is stable.
const SMILES = 'COc1cc(CC=C)ccc1O'
const BITS = (() => {
  let h = 2166136261
  return Array.from({ length: 128 }, (_, i) => {
    h ^= SMILES.charCodeAt(i % SMILES.length) + i
    h = Math.imul(h, 16777619) >>> 0
    return h % 5 === 0
  })
})()

function Stage({ step }) {
  if (step === 0) {
    return (
      <div className="pv pv-mol">
        <Molecule caption={false} />
        <dl className="pv-desc">
          {DESCRIPTORS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    )
  }
  if (step === 1) {
    return (
      <div className="pv">
        <code className="pv-smiles">{SMILES}</code>
        <div className="pv-bits" aria-label="Fingerprint bit vector">
          {BITS.map((on, i) => <i key={i} className={on ? 'on' : ''} style={{ animationDelay: `${i * 6}ms` }} />)}
        </div>
        <p className="pv-note">128-bit fingerprint, illustrative</p>
      </div>
    )
  }
  if (step === 2) {
    const pts = Array.from({ length: 34 }, (_, i) => {
      const x = 8 + ((i * 37) % 84)
      const y = x + Math.sin(i * 2.3) * 9
      return [x, Math.max(4, Math.min(96, y))]
    })
    return (
      <div className="pv">
        <svg className="pv-svg" viewBox="0 0 100 100" role="img" aria-label="Schematic QSAR plot of predicted against observed activity">
          <line x1="4" y1="96" x2="96" y2="4" className="pv-fit" />
          {pts.map(([x, y], i) => <circle key={i} cx={x} cy={100 - y} r="1.8" style={{ animationDelay: `${i * 25}ms` }} />)}
        </svg>
        <p className="pv-note">Predicted against observed activity, schematic</p>
      </div>
    )
  }
  if (step === 3) {
    const axes = ['Absorption', 'Distribution', 'Metabolism', 'Excretion', 'Toxicity']
    const vals = [0.82, 0.64, 0.55, 0.72, 0.4]
    const pt = (i, r) => {
      const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2
      return [50 + Math.cos(a) * r * 36, 50 + Math.sin(a) * r * 36]
    }
    const poly = vals.map((v, i) => pt(i, v).join(',')).join(' ')
    return (
      <div className="pv">
        <svg className="pv-svg" viewBox="0 0 100 100" role="img" aria-label="Schematic ADMET radar chart">
          {[0.33, 0.66, 1].map((r) => (
            <polygon key={r} className="pv-grid" points={axes.map((_, i) => pt(i, r).join(',')).join(' ')} />
          ))}
          <polygon className="pv-area" points={poly} />
          {axes.map((a, i) => {
            const [x, y] = pt(i, 1.28)
            return <text key={a} x={x} y={y} textAnchor="middle" dominantBaseline="middle">{a}</text>
          })}
        </svg>
        <p className="pv-note">ADMET profile, schematic</p>
      </div>
    )
  }
  if (step === 4) {
    const rows = [['Compound A', 92], ['Compound B', 78], ['Compound C', 61], ['Compound D', 44], ['Compound E', 27]]
    return (
      <div className="pv">
        <ol className="pv-rank">
          {rows.map(([n, v], i) => (
            <li key={n}>
              <span>{n}</span>
              <span className="pv-bar"><i style={{ width: `${v}%`, animationDelay: `${i * 80}ms` }} /></span>
            </li>
          ))}
        </ol>
        <p className="pv-note">Combined score for triage, illustrative compounds</p>
      </div>
    )
  }
  return (
    <div className="pv">
      <div className="pv-window">
        <div className="pv-bar-top"><i /><i /><i /><span>mole-ai</span></div>
        <div className="pv-window-body">
          {moleai.stack.map((s) => <span key={s}>{s}</span>)}
        </div>
      </div>
      <p className="pv-note">Built as an interactive web app</p>
    </div>
  )
}

export default function MolePipeline() {
  const [step, setStep] = useState(0)
  return (
    <section className="band mole mole-a">
      <div className="wrap">
        <div className="proj-head">
          <div>
            <h2>{moleai.name}</h2>
            <p className="sub">{moleai.sub}</p>
          </div>
          <a className="btn primary" href={moleai.url} target="_blank" rel="noreferrer">Open MOLE-AI</a>
        </div>

        <div className="pipe-grid">
          <div className="pipe-stage" key={step}>
            <Stage step={step} />
          </div>

          <div>
            <p className="pipe-intro">From a molecule to a shortlist, in six steps. Pick a step to see what it produces.</p>
            <ol className="pipe-steps">
              {moleai.capabilities.map(([t, d], i) => (
                <li key={t} className={i === step ? 'on' : ''}>
                  <button onClick={() => setStep(i)} aria-expanded={i === step}>
                    <span className="pipe-dot" aria-hidden="true">{i + 1}</span>
                    <span className="pipe-title">{t}</span>
                  </button>
                  {i === step && <p className="pipe-desc">{d}</p>}
                </li>
              ))}
            </ol>
            <p className="pipe-foot">Built on her M.Phil. docking research against SARS-CoV-2 RdRp. Predictions support, and never replace, experimental validation.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
