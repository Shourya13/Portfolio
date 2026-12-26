import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; vx: number; vy: number; r: number; c: string; hub: boolean }

const COLORS = ['255,255,255', '124,0,0', '255,255,255']
const LINK = 140
const MOUSE_R = 190

/** Drifting node graph that reacts to the cursor: a nod to multi-agent systems. Pauses off-screen. */
export function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !host || !ctx) return

    const mouse = { x: -9999, y: -9999 }
    let w = 0, h = 0, nodes: Node[] = [], raf = 0, visible = true

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = host.clientWidth; h = host.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(Math.max((w * h) / 16000, 28), 90))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 1, c: COLORS[(Math.random() * COLORS.length) | 0],
        hub: Math.random() < 0.12,
      }))
    }

    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalAlpha = 0.5 // keep the white nodes subtle against the dark red
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        if (move) {
          a.x += a.vx; a.y += a.vy
          if (a.x < 0 || a.x > w) a.vx *= -1
          if (a.y < 0 || a.y > h) a.vy *= -1
          const dx = a.x - mouse.x, dy = a.y - mouse.y, d2 = dx * dx + dy * dy
          if (d2 < MOUSE_R * MOUSE_R && d2 > 1) {
            const d = Math.sqrt(d2), f = (1 - d / MOUSE_R) * 0.6
            a.x += (dx / d) * f; a.y += (dy / d) * f
          }
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(${a.c},${(1 - Math.sqrt(d2) / LINK) * 0.35})`
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
        const mx = a.x - mouse.x, my = a.y - mouse.y, md2 = mx * mx + my * my
        if (md2 < MOUSE_R * MOUSE_R) {
          ctx.strokeStyle = `rgba(255,255,255,${(1 - Math.sqrt(md2) / MOUSE_R) * 0.55})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke()
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${n.c},${n.hub ? 0.95 : 0.7})`
        ctx.beginPath(); ctx.arc(n.x, n.y, n.hub ? n.r + 1.6 : n.r, 0, Math.PI * 2); ctx.fill()
        if (n.hub) {
          ctx.strokeStyle = `rgba(${n.c},0.25)`
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 6, 0, Math.PI * 2); ctx.stroke()
        }
      }
    }

    const loop = () => {
      draw(true)
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0
    }
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop) }

    build()
    if (reduce) draw(false); else start()

    let resizeTimer: ReturnType<typeof setTimeout>
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => { build(); if (reduce) draw(false) }, 150)
    }
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top
    }
    const onLeave = () => { mouse.x = mouse.y = -9999 }
    const onVisibility = () => { if (!document.hidden) start() }
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start() })

    window.addEventListener('resize', onResize)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    io.observe(host)

    return () => {
      cancelAnimationFrame(raf); raf = 0; visible = false
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      io.disconnect()
    }
  }, [reduce])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 -z-20 h-full w-full" />
}
