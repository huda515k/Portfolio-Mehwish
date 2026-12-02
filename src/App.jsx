import { useCallback, useState } from 'react'

import UmapHero, { CLUSTERS } from './components/UmapHero.jsx'
import Volcano from './components/Volcano.jsx'
import ProfileScope from './components/ProfileScope.jsx'
import CardStack from './components/CardStack.jsx'
import MolePipeline from './components/MolePipeline.jsx'
import ExpertiseHelix from './components/ExpertiseHelix.jsx'
import ResearchFlow from './components/ResearchFlow.jsx'
import Publications from './components/Publications.jsx'
import {
  person,
  onconexa, collaboration,
} from './data.js'

// OncoNexa cards: each { title, body }. All text comes from data.js.
const [mDE, mFDR, mBio, mPred, mROC, mComm] = onconexa.methods
const Point = ([t, d]) => <p key={t}><strong>{t}.</strong> {d}</p>
const oncoCards = [
  { title: 'Overview', body: <p className="big">{onconexa.summary}</p> },
  { title: 'Research objective', body: <p className="big">{onconexa.objective}</p> },
  {
    title: 'Workflow',
    body: (
      <ol className="flow">
        {onconexa.pipeline.map((s) => <li key={s}>{s}</li>)}
      </ol>
    ),
  },
  { title: 'Statistics and biology', body: <>{[mDE, mFDR, mBio].map(Point)}</> },
  { title: 'Modelling and evaluation', body: <>{[mPred, mROC].map(Point)}</> },
  { title: 'Why it matters', body: <><p className="big">{onconexa.takeaway}</p>{Point(mComm)}</> },
  {
    title: 'LUAD Biomarker Atlas',
    body: (
      <>
        <p className="big">{onconexa.companion.d}</p>
        <a className="btn primary" href={onconexa.companion.url} target="_blank" rel="noreferrer">Open the Atlas</a>
      </>
    ),
  },
]

const nav = [
  ['work', 'Work'],
  ['expertise', 'Expertise'],
  ['research', 'Research'],
  ['publications', 'Publications'],
  ['contact', 'Contact'],
]

export default function App() {
  const [active, setActiveState] = useState(null)
  const setActive = useCallback((v) => setActiveState(v), [])
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a className="brand" href="#top">Mehwish Shafiq</a>
        <nav aria-label="Sections">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </header>

      <main id="main">
        {/* Hero: the slide under the microscope */}
        <section className="hero" id="top">
          <UmapHero active={active} setActive={setActive} />
          <div className="hero-copy">
            <p className="fields">{person.fields.join(', ')}</p>
            <h1>Mehwish<br />Shafiq</h1>
            <p className="tagline">{person.tagline}</p>
            <div className="cta">
              <a className="btn primary" href="#work">See featured projects</a>
              <a className="btn ghost" href={`mailto:${person.email}`}>Email Mehwish</a>
            </div>
          </div>
          <ul className="legend" aria-label="Cell populations in the plot">
            {CLUSTERS.map((k) => (
              <li key={k.id}>
                <button
                  className={active === k.id ? 'on' : ''}
                  onMouseEnter={() => setActive(k.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(k.id)}
                  onBlur={() => setActive(null)}
                >
                  <i style={{ background: k.c }} />{k.name}
                </button>
              </li>
            ))}
          </ul>
          <p className="hero-note">Clusters styled after the PBMC3K single-cell dataset she analysed in Seurat. Decorative layout.</p>
        </section>

        {/* Profile: the microscope */}
        <ProfileScope />

        {/* OncoNexa: the content lives in a clickable card stack */}
        <section className="band onco" id="work">
          <div className="wrap">
            <div className="proj-head">
              <div>
                <h2>{onconexa.name}</h2>
                <p className="sub">{onconexa.sub}</p>
              </div>
              <div className="proj-actions">
                <a className="btn primary" href={onconexa.url} target="_blank" rel="noreferrer">Open OncoNexa</a>
                <a className="btn ghost" href={onconexa.companion.url} target="_blank" rel="noreferrer">LUAD Biomarker Atlas</a>
              </div>
            </div>
            <div className="onco-grid">
              <CardStack label="OncoNexa details" cards={oncoCards} />
              <Volcano />
            </div>
          </div>
        </section>

        {/* MOLE-AI: pipeline with a changing visual stage */}
        <MolePipeline />

        {/* Expertise: DNA helix, each rung an area */}
        <ExpertiseHelix />

        {/* Additional research: horizontal flowchart */}
        <ResearchFlow />

        {/* Publications: small cards with cover art */}
        <Publications />

        {/* Collaboration and contact */}
        <section className="band contact" id="contact">
          <div className="wrap">
            <h2>Working on molecular or transcriptomic data? Let's talk.</h2>
            <p className="lede">
              If your team needs computational analysis, biomarker interpretation, drug-discovery support, or a usable research tool, I would welcome a conversation. I'm open to research collaboration, project-based consulting, remote computational support, and suitable research or industry roles.
            </p>
            <div className="four">
              {collaboration.map((c) => (
                <div key={c.t}><h3>{c.t}</h3><p>{c.d}</p></div>
              ))}
            </div>
            <div className="contact-row">
              <div className="email">
                <span>{person.email}</span>
                <button className="btn primary" onClick={copyEmail}>{copied ? 'Email copied' : 'Copy email'}</button>
                <a className="btn ghost" href={`mailto:${person.email}`}>Write an email</a>
              </div>
              <ul className="links">
                <li><a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
                {person.apps.map((a) => <li key={a.name}><a href={a.url} target="_blank" rel="noreferrer">{a.name}</a></li>)}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>Mehwish Shafiq, computational biologist and biotechnology researcher. Research and project portfolio, December 2026.</p>
      </footer>
    </>
  )
}
