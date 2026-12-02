import { useEffect, useRef, useState } from 'react'

// Cell populations from the classic PBMC3K Seurat tutorial, with their
// approximate cell counts. Positions (u, v) are a hand-drawn layout in the
// style of a UMAP embedding: they are decorative, not real coordinates.
export const CLUSTERS = [
  { id: 'naive', name: 'Naive CD4 T', n: 697, u: 0.30, v: 0.30, sx: 0.07, sy: 0.06, rot: 0.5, c: '#F7B6CB' },
  { id: 'mem', name: 'Memory CD4 T', n: 483, u: 0.42, v: 0.20, sx: 0.06, sy: 0.05, rot: -0.3, c: '#E5739A' },
  { id: 'cd8', name: 'CD8 T', n: 271, u: 0.50, v: 0.37, sx: 0.05, sy: 0.04, rot: 0.9, c: '#D2507F' },
  { id: 'nk', name: 'NK', n: 155, u: 0.60, v: 0.46, sx: 0.035, sy: 0.03, rot: 0.2, c: '#FFD3A3' },
  { id: 'b', name: 'B cells', n: 344, u: 0.20, v: 0.74, sx: 0.05, sy: 0.05, rot: 0, c: '#9FD3F0' },
  { id: 'mono14', name: 'CD14+ Monocytes', n: 480, u: 0.76, v: 0.70, sx: 0.06, sy: 0.07, rot: -0.6, c: '#B9AEF5' },
  { id: 'mono16', name: 'FCGR3A+ Monocytes', n: 162, u: 0.88, v: 0.55, sx: 0.035, sy: 0.04, rot: 0.4, c: '#8E7FE8' },
  { id: 'dc', name: 'Dendritic cells', n: 32, u: 0.88, v: 0.86, sx: 0.018, sy: 0.018, rot: 0, c: '#7DE0C9' },
  { id: 'platelet', name: 'Platelets', n: 14, u: 0.08, v: 0.18, sx: 0.012, sy: 0.012, rot: 0, c: '#FFFFFF' },
]

// Small seeded random generator so the layout is the same on every visit.
function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}
function gauss(r) {
  const u = Math.max(r(), 1e-9)
  const v = r()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

function buildCells() {
  const r = rng(7)
  const cells = []
  CLUSTERS.forEach((k, ci) => {
    // 40% of each population's real cell count: full-looking clusters, fewer dots to draw
    const count = Math.max(10, Math.round(k.n * 0.4))
    for (let i = 0; i < count; i++) {
      const a = gauss(r) * k.sx
      const b = gauss(r) * k.sy
      const cos = Math.cos(k.rot)
      const sin = Math.sin(k.rot)
      cells.push({
        ci,
        tu: k.u + a * cos - b * sin,
        tv: k.v + a * sin + b * cos,
        su: r(),
        sv: r(),
        delay: r() * 0.45,
        phase: r() * Math.PI * 2,
        size: 1.1 + r() * 1.3,
      })
    }
  })
  return cells
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function UmapHero({ active, setActive }) {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const cells = useRef(buildCells())
  const start = useRef(performance.now())
  const activeRef = useRef(active)
  const [settled, setSettled] = useState(false)
  activeRef.current = active

  useEffect(() => {
    const cv = canvas.current
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) start.current = -1e6
    let raf
    let W = 0
    let H = 0
    let region = { x: 0, y: 0, w: 1, h: 1 }

    const resize = () => {
      const rect = wrap.current.getBoundingClientRect()
      W = rect.width
      H = rect.height
      // Capped at 1.5x: on Retina screens 2x means 4x the pixels to fill every frame,
      // and small dots look the same at 1.5x.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // On wide screens the clusters live on the right, leaving room for the name.
      region = W > 900
        ? { x: W * 0.44, y: H * 0.1, w: W * 0.52, h: H * 0.8 }
        : { x: W * 0.05, y: H * 0.06, w: W * 0.9, h: H * 0.88 }
    }
    const ro = new ResizeObserver(resize)
    ro.observe(wrap.current)
    resize()

    // The animation loops through three phases for as long as the page is open:
    //   gather  cells fly from scattered spots into their clusters
    //   hold    cells stay clustered but jiggle, like live cells
    //   scatter cells drift apart to new random spots, then gather again
    const GATHER = 1.7 // seconds (includes each cell's own small start delay)
    const HOLD = 4.0
    const SCATTER = 0.9
    const settledRef = { current: false }
    let scattering = false
    let visible = true

    const draw = (now) => {
      raf = requestAnimationFrame(draw)
      if (!visible) return // off screen or tab hidden: skip the work

      let t = (now - start.current) / 1000
      // Hold is over: pick fresh random spots for the cells to scatter towards.
      if (!reduce && t > GATHER + HOLD && !scattering) {
        scattering = true
        const r = rng(Math.floor(now))
        for (const c of cells.current) { c.su = r(); c.sv = r() }
      }
      // Scatter is over: start a new cycle, gathering from where they ended up.
      if (!reduce && t > GATHER + HOLD + SCATTER) {
        scattering = false
        start.current = now
        t = 0
      }

      const act = activeRef.current
      ctx.clearRect(0, 0, W, H)
      // Settled cells are collected into one path per cluster, so the canvas does one
      // fill per colour (9) instead of one per cell (~1,400). That is most of the speed-up.
      const batch = CLUSTERS.map(() => new Path2D())
      let done = true
      for (const c of cells.current) {
        // e = how far a cell is between its scattered spot (0) and its cluster (1)
        let e
        if (scattering) {
          e = 1 - ease(Math.min(1, (t - GATHER - HOLD) / SCATTER))
          done = false
        } else {
          const p = Math.min(1, Math.max(0, (t - 0.1 - c.delay * 0.5) / 1.3))
          if (p < 1) done = false
          e = ease(p)
        }
        // Jiggle: each cell circles its spot on its own small orbit and speed.
        const speed = 1.6 + (c.phase % 1.4)
        const jx = reduce ? 0 : 0.008 * Math.cos(t * speed + c.phase)
        const jy = reduce ? 0 : 0.008 * Math.sin(t * speed * 1.3 + c.phase)
        const x = region.x + (c.su + (c.tu - c.su) * e + jx * e) * region.w
        const y = region.y + (c.sv + (c.tv - c.sv) * e + jy * e) * region.h
        const k = CLUSTERS[c.ci]
        const r = act === k.id ? c.size + 0.8 : c.size
        if (e >= 0.98) {
          batch[c.ci].moveTo(x + r, y)
          batch[c.ci].arc(x, y, r, 0, Math.PI * 2)
        } else {
          ctx.globalAlpha = act && act !== k.id ? 0.12 : 0.35 + 0.6 * e
          ctx.fillStyle = mix(k.rgb, e)
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      CLUSTERS.forEach((k, i) => {
        ctx.globalAlpha = act && act !== k.id ? 0.12 : 0.95
        ctx.fillStyle = k.c
        ctx.fill(batch[i])
      })
      ctx.globalAlpha = 1
      if (done !== settledRef.current) {
        settledRef.current = done
        setSettled(done)
      }
    }
    raf = requestAnimationFrame(draw)

    // Pause drawing when the hero is scrolled away or the browser tab is hidden.
    // The clock is shifted forward on resume, so the cycle continues where it was.
    let pausedAt = null
    const setVisible = (v) => {
      if (v === visible) return
      visible = v
      if (!v) pausedAt = performance.now()
      else if (pausedAt !== null) { start.current += performance.now() - pausedAt; pausedAt = null }
    }
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting && !document.hidden))
    io.observe(wrap.current)
    const onVis = () => setVisible(!document.hidden && wrap.current.getBoundingClientRect().bottom > 0)
    document.addEventListener('visibilitychange', onVis)

    // Hover: find the nearest cluster centre to the pointer.
    const onMove = (ev) => {
      const rect = cv.getBoundingClientRect()
      const u = (ev.clientX - rect.left - region.x) / region.w
      const v = (ev.clientY - rect.top - region.y) / region.h
      let best = null
      let bd = 0.012
      for (const k of CLUSTERS) {
        const d = (k.u - u) ** 2 + (k.v - v) ** 2
        if (d < bd) { bd = d; best = k.id }
      }
      setActive(best)
    }
    const onLeave = () => setActive(null)
    cv.addEventListener('pointermove', onMove)
    cv.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      cv.removeEventListener('pointermove', onMove)
      cv.removeEventListener('pointerleave', onLeave)
    }
  }, [setActive])

  const recluster = () => {
    const r = rng(Math.floor(Math.random() * 1e9))
    for (const c of cells.current) { c.su = r(); c.sv = r() }
    start.current = performance.now()
  }

  return (
    <div className="umap" ref={wrap}>
      <canvas ref={canvas} aria-label="Animated single-cell UMAP: cells settle into nine immune cell populations" role="img" />
      <button className="recluster" onClick={recluster} disabled={!settled}>
        Re-run clustering
      </button>
    </div>
  )
}

// Hex colours are parsed once into [r, g, b] so the per-frame blend is just maths.
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
const START = hex('#8C86C9') // the neutral lilac every cell starts as
CLUSTERS.forEach((k) => { k.rgb = hex(k.c) })
function mix(rgb, t) {
  const ch = (i) => Math.round(START[i] * (1 - t) + rgb[i] * t)
  return `rgb(${ch(0)},${ch(1)},${ch(2)})`
}
