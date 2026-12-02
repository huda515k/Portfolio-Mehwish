import { useState } from 'react'

// A stack of index cards. Only the front card shows its content; the cards
// behind it peek out above it, showing just their titles. Clicking a title
// brings that card to the front; clicking the front card's title moves on.
// Reusable: pass any list of { title, body } where body is JSX.
const PEEK = 36 // px of each card behind that stays visible

export default function CardStack({ cards, label }) {
  const [active, setActive] = useState(0)
  const n = cards.length
  const go = (i) => setActive(((i % n) + n) % n)

  return (
    <div className="stack-wrap">
      <div className="stack" style={{ '--stack-h': `${(n - 1) * PEEK}px` }} aria-label={label}>
        {cards.map((c, i) => {
          // depth 0 = front card, depth n-1 = the card furthest back
          const depth = (i - active + n) % n
          const front = depth === 0
          return (
            <article
              key={c.title}
              className={`stack-card${front ? ' front' : ''}`}
              style={{
                transform: `translateY(${(n - 1 - depth) * PEEK}px) scale(${1 - depth * 0.025})`,
                zIndex: n - depth,
                '--depth': depth,
              }}
            >
              <h3 className="stack-head">
                <button
                  className="stack-tab"
                  onClick={() => go(front ? i + 1 : i)}
                  aria-expanded={front}
                  aria-label={front ? `${c.title}. Show next card` : `Show ${c.title}`}
                >
                  <span className="stack-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="stack-title">{c.title}</span>
                  {front && <span className="stack-next" aria-hidden="true">Next</span>}
                </button>
              </h3>
              {/* key on active, so the body replays its entrance each time a card comes forward */}
              {front && <div className="stack-body" key={active}>{c.body}</div>}
            </article>
          )
        })}
      </div>
      <div className="stack-nav">
        <button onClick={() => go(active - 1)} aria-label="Previous card">‹</button>
        <span>{active + 1} of {n}</span>
        <button onClick={() => go(active + 1)} aria-label="Next card">›</button>
        <span className="stack-hint">Click a card to bring it forward</span>
      </div>
    </div>
  )
}
