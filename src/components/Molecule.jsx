import { useEffect, useRef } from 'react'

// Eugenol (4-allyl-2-methoxyphenol), a compound found in basil (Ocimum basilicum).
// Shown as an example input for MOLE-AI-style analysis; coordinates are a
// simplified hand-built 3D layout, not a computed conformer.
const SMILES = 'COc1cc(CC=C)ccc1O'
const ring = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i - Math.PI / 2
  return [Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0]
})
// ring index: 0 top (C-OH), 1 upper right (C-OMe), 2 lower right, 3 bottom (C-allyl), 4 lower left, 5 upper left
const atoms = [
  ...ring.map((p) => ({ p, el: 'C' })), // 0-5
  { p: [0, -2.8, 0.1], el: 'O' }, // 6 hydroxyl O on ring 0
  { p: [2.45, -1.4, -0.1], el: 'O' }, // 7 methoxy O on ring 1
  { p: [3.7, -2.1, 0.2], el: 'C' }, // 8 methyl
  { p: [0, 2.85, 0.3], el: 'C' }, // 9 CH2 on ring 3
  { p: [1.25, 3.6, 0.9], el: 'C' }, // 10 CH=
  { p: [1.3, 4.9, 1.4], el: 'C' }, // 11 =CH2
]
const bonds = [
  [0, 1, 2], [1, 2, 1], [2, 3, 2], [3, 4, 1], [4, 5, 2], [5, 0, 1],
  [0, 6, 1], [1, 7, 1], [7, 8, 1], [3, 9, 1], [9, 10, 1], [10, 11, 2],
]

export default function Molecule({ caption = true }) {
  const cvRef = useRef(null)
  const drag = useRef({ on: false, x: 0, y: 0, ry: 0, rx: 0, rz: 0, t: 0 })

  useEffect(() => {
    const cv = cvRef.current
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf
    let W = 0
    let H = 0
    const ro = new ResizeObserver(() => {
      W = cv.clientWidth
      H = cv.clientHeight
      const d = Math.min(devicePixelRatio || 1, 2)
      cv.width = W * d
      cv.height = H * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
    })
    ro.observe(cv)
    const css = getComputedStyle(cv)

    const frame = () => {
      const st = drag.current
      // Sway gently and spin in-plane so the ring never turns edge-on.
      if (!st.on && !reduce) { st.t += 0.012; st.rz += 0.0025 }
      const ry = st.ry + 0.55 * Math.sin(st.t), rx = st.rx + 0.3 * Math.sin(st.t * 0.7)
      const s = Math.min(W, H) / 11
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx)
      const cz = Math.cos(st.rz), sz = Math.sin(st.rz)
      const proj = atoms.map(({ p }) => {
        const [xa, ya, z0] = [p[0] - 0.6, p[1] - 1, p[2]]
        const x0 = xa * cz - ya * sz, y0 = xa * sz + ya * cz
        const x1 = x0 * cy + z0 * sy
        const z1 = -x0 * sy + z0 * cy
        const y1 = y0 * cx - z1 * sx
        const z2 = y0 * sx + z1 * cx
        const f = 1 / (1 + z2 * 0.06)
        return { x: W / 2 + x1 * s * f, y: H / 2 + y1 * s * f, z: z2, f }
      })
      ctx.clearRect(0, 0, W, H)
      const bondC = css.getPropertyValue('--mol-bond').trim() || '#2A2366'
      ctx.lineCap = 'round'
      for (const [a, b, o] of bonds) {
        const A = proj[a], B = proj[b]
        ctx.strokeStyle = bondC
        ctx.lineWidth = 2.4 * A.f
        if (o === 2) {
          const dx = B.y - A.y, dy = A.x - B.x, l = Math.hypot(dx, dy) || 1, k = 3.2
          for (const sgn of [-1, 1]) {
            ctx.beginPath()
            ctx.moveTo(A.x + (dx / l) * k * sgn, A.y + (dy / l) * k * sgn)
            ctx.lineTo(B.x + (dx / l) * k * sgn, B.y + (dy / l) * k * sgn)
            ctx.stroke()
          }
        } else {
          ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke()
        }
      }
      const order = proj.map((p, i) => i).sort((i, j) => proj[j].z - proj[i].z)
      for (const i of order) {
        const P = proj[i], el = atoms[i].el
        const r = (el === 'O' ? 11 : 6.5) * P.f
        const g = ctx.createRadialGradient(P.x - r / 3, P.y - r / 3, r / 6, P.x, P.y, r)
        if (el === 'O') { g.addColorStop(0, '#FFD1E0'); g.addColorStop(1, '#D2507F') }
        else { g.addColorStop(0, '#E4DEFF'); g.addColorStop(1, '#6E62C9') }
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); ctx.fill()
        if (el === 'O') {
          ctx.fillStyle = '#fff'
          ctx.font = `600 ${11 * P.f}px "Hanken Grotesk", sans-serif`
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
          ctx.fillText('O', P.x, P.y + 0.5)
        }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const down = (e) => { drag.current.on = true; drag.current.x = e.clientX; drag.current.y = e.clientY; cv.setPointerCapture(e.pointerId) }
    const move = (e) => {
      const st = drag.current
      if (!st.on) return
      st.ry += (e.clientX - st.x) * 0.01
      st.rx += (e.clientY - st.y) * 0.01
      st.x = e.clientX; st.y = e.clientY
    }
    const up = () => { drag.current.on = false }
    cv.addEventListener('pointerdown', down)
    cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerup', up)
    cv.addEventListener('pointercancel', up)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  return (
    <figure className="mol">
      <canvas ref={cvRef} role="img" aria-label="Rotating 3D ball-and-stick model of eugenol" />
      {caption && <figcaption>
        <strong>Example input: eugenol</strong>, a compound found in basil. C<sub>10</sub>H<sub>12</sub>O<sub>2</sub>, 164.2 g/mol.
        <code>{SMILES}</code>
        <span className="hint">Drag to rotate. Simplified geometry for illustration.</span>
      </figcaption>}
    </figure>
  )
}
