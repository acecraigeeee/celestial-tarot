import { useEffect, useRef } from 'react'

// Canvas starfield: a slow parallax drift, gentle twinkle, and the occasional
// shooting star. Runs on one rAF loop and pauses when the tab is hidden.
export default function Starfield() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let stars = []
    let shooting = []
    let frame
    let last = performance.now()
    let nextShootingStar = 2000

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    function seed() {
      const density = Math.round((width * height) / 5200)
      stars = Array.from({ length: density }, () => {
        const depth = Math.random()
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.3 + depth * 1.4,
          depth,
          drift: 0.004 + depth * 0.016,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.4,
          hue: Math.random() < 0.15 ? 268 : Math.random() < 0.4 ? 210 : 45,
        }
      })
    }

    function spawnShootingStar() {
      const fromLeft = Math.random() < 0.5
      shooting.push({
        x: fromLeft ? -60 : width + 60,
        y: Math.random() * height * 0.55,
        vx: (fromLeft ? 1 : -1) * (0.42 + Math.random() * 0.25),
        vy: 0.16 + Math.random() * 0.12,
        life: 0,
        max: 900 + Math.random() * 500,
      })
    }

    function render(now) {
      const dt = Math.min(now - last, 50)
      last = now
      ctx.clearRect(0, 0, width, height)

      for (const s of stars) {
        s.y += s.drift * dt
        if (s.y > height + 2) {
          s.y = -2
          s.x = Math.random() * width
        }
        const twinkle = reduced ? 0.7 : 0.55 + 0.45 * Math.sin(s.phase + now * 0.001 * s.speed)
        const alpha = (0.18 + s.depth * 0.62) * twinkle
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${s.hue}, 85%, ${s.hue === 45 ? 88 : 82}%, ${alpha})`
        ctx.fill()

        if (s.depth > 0.88) {
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * 4.5, 0, Math.PI * 2)
          ctx.fillStyle = `hsla(${s.hue}, 90%, 80%, ${alpha * 0.08})`
          ctx.fill()
        }
      }

      if (!reduced) {
        nextShootingStar -= dt
        if (nextShootingStar <= 0) {
          spawnShootingStar()
          nextShootingStar = 6000 + Math.random() * 9000
        }

        shooting = shooting.filter((m) => m.life < m.max)
        for (const m of shooting) {
          m.life += dt
          m.x += m.vx * dt
          m.y += m.vy * dt
          const t = m.life / m.max
          const fade = Math.sin(Math.PI * t)
          const tailX = m.x - m.vx * 130
          const tailY = m.y - m.vy * 130
          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY)
          grad.addColorStop(0, `rgba(255, 246, 214, ${0.85 * fade})`)
          grad.addColorStop(1, 'rgba(255, 246, 214, 0)')
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.moveTo(m.x, m.y)
          ctx.lineTo(tailX, tailY)
          ctx.stroke()
        }
      }

      frame = requestAnimationFrame(render)
    }

    function onVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(frame)
      } else {
        last = performance.now()
        frame = requestAnimationFrame(render)
      }
    }

    resize()
    frame = requestAnimationFrame(render)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__nebula sky__nebula--violet" />
      <div className="sky__nebula sky__nebula--teal" />
      <div className="sky__nebula sky__nebula--gold" />
      <div className="sky__grain" />
      <canvas ref={canvasRef} className="sky__canvas" />
    </div>
  )
}
