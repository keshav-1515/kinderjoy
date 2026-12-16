import { useEffect, useRef } from 'react'

function usePrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function ParticleCanvas({
  scene,
  confettiBurst = 0,
  sparkleBurst = 0,
  fadeFireflies = false,
}) {
  const canvasRef = useRef(null)
  const confettiRef = useRef([])
  const sparkleRef = useRef([])
  const sceneRef = useRef(scene)
  const fadeRef = useRef(fadeFireflies)

  sceneRef.current = scene
  fadeRef.current = fadeFireflies

  useEffect(() => {
    if (!confettiBurst || usePrefersReducedMotion()) return
    const colors = ['#F4D77C', '#D4AF37', '#FFF4DB', '#E9A5B5', '#2BB3BD']
    const count = 42
    const canvas = canvasRef.current
    const w = canvas ? canvas.clientWidth : window.innerWidth
    const h = canvas ? canvas.clientHeight : window.innerHeight
    const cx = w * 0.5
    const cy = h * 0.42

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4
      const speed = 1.6 + Math.random() * 3.8
      confettiRef.current.push({
        x: cx + (Math.random() - 0.5) * 90,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.1,
        w: 5 + Math.random() * 5,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.0055 + Math.random() * 0.004,
      })
    }
  }, [confettiBurst])

  useEffect(() => {
    if (!sparkleBurst || usePrefersReducedMotion()) return
    const canvas = canvasRef.current
    const w = canvas ? canvas.clientWidth : window.innerWidth
    const h = canvas ? canvas.clientHeight : window.innerHeight
    const cx = w * 0.48
    const cy = h * 0.44

    for (let i = 0; i < 28; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const speed = 0.7 + Math.random() * 2.2
      sparkleRef.current.push({
        x: cx + (Math.random() - 0.5) * 70,
        y: cy + (Math.random() - 0.5) * 70,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5,
        size: 2 + Math.random() * 3.2,
        life: 1,
        decay: 0.012 + Math.random() * 0.009,
      })
    }
  }, [sparkleBurst])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduced = usePrefersReducedMotion()
    let rafId = 0
    let width = 0
    let height = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth || window.innerWidth
      height = canvas.clientHeight || window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Twinkling stars in upper sky
    const stars = Array.from({ length: 44 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.52,
      r: 0.7 + Math.random() * 1.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
    }))

    // Golden fireflies
    const fireflies = Array.from({ length: 22 }, () => ({
      x: Math.random(),
      y: 0.22 + Math.random() * 0.72,
      r: 1.4 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.00025,
      vy: -0.00012 - Math.random() * 0.00028,
      phase: Math.random() * Math.PI * 2,
      alphaScale: 1,
    }))

    // Falling lotus petals
    const petals = Array.from({ length: 11 }, (_, i) => ({
      x: Math.random(),
      y: (i / 11) * 1.1 - 0.1,
      vx: 0.00018 + Math.random() * 0.00022,
      vy: 0.00042 + Math.random() * 0.00038,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.02,
      size: 4.5 + Math.random() * 3.5,
      swayPhase: Math.random() * Math.PI * 2,
    }))

    let tick = 0
    let globalFireflyMult = 1

    const drawFrame = () => {
      tick += 1
      ctx.clearRect(0, 0, width, height)

      const curScene = sceneRef.current
      const isNight = curScene === 0 || curScene === 2 || curScene === 5 || curScene === 6 || curScene === 7
      const showPetals = curScene > 0 && curScene < 7

      if (fadeRef.current && curScene === 7) {
        globalFireflyMult = Math.max(0.28, globalFireflyMult - 0.0018)
      } else {
        globalFireflyMult = Math.min(1, globalFireflyMult + 0.02)
      }

      // 1. Stars (night sky scenes)
      if (isNight) {
        for (const s of stars) {
          const twinkle = reduced ? 0.65 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tick * s.speed + s.phase))
          ctx.fillStyle = `rgba(255, 244, 219, ${twinkle * 0.85})`
          ctx.beginPath()
          ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // 2. Fireflies
      for (const f of fireflies) {
        if (!reduced) {
          f.x += f.vx + Math.sin(tick * 0.014 + f.phase) * 0.00016
          f.y += f.vy
          if (f.y < 0.08) {
            f.y = 0.96
            f.x = Math.random()
          }
          if (f.x < 0) f.x = 1
          if (f.x > 1) f.x = 0
        }
        const pulse = reduced ? 0.55 : 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(tick * 0.045 + f.phase))
        const alpha = pulse * 0.88 * globalFireflyMult
        const px = f.x * width
        const py = f.y * height

        const grad = ctx.createRadialGradient(px, py, 0, px, py, f.r * 5.2)
        grad.addColorStop(0, `rgba(255, 234, 152, ${alpha})`)
        grad.addColorStop(0.45, `rgba(212, 175, 55, ${alpha * 0.35})`)
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(px, py, f.r * 5.2, 0, Math.PI * 2)
        ctx.fill()
      }

      // 3. Soft falling petals
      if (showPetals && !reduced) {
        for (const p of petals) {
          p.x += p.vx + Math.sin(tick * 0.02 + p.swayPhase) * 0.0003
          p.y += p.vy
          p.rot += p.vRot
          if (p.y > 1.05) {
            p.y = -0.05
            p.x = Math.random() * 0.9
          }
          if (p.x > 1.05) p.x = -0.05

          ctx.save()
          ctx.translate(p.x * width, p.y * height)
          ctx.rotate(p.rot)
          ctx.fillStyle = 'rgba(233, 165, 181, 0.72)'
          ctx.beginPath()
          ctx.moveTo(0, -p.size * 0.6)
          ctx.quadraticCurveTo(p.size, 0, 0, p.size * 0.6)
          ctx.quadraticCurveTo(-p.size * 0.55, 0, 0, -p.size * 0.6)
          ctx.fill()
          ctx.restore()
        }
      }

      // 4. Golden confetti (Scene 3)
      if (!reduced && confettiRef.current.length > 0) {
        confettiRef.current = confettiRef.current.filter((c) => c.life > 0)
        for (const c of confettiRef.current) {
          c.x += c.vx
          c.y += c.vy
          c.vy += 0.055
          c.vx *= 0.992
          c.rot += c.vRot
          c.life -= c.decay

          ctx.save()
          ctx.globalAlpha = Math.max(0, c.life)
          ctx.translate(c.x, c.y)
          ctx.rotate(c.rot)
          ctx.fillStyle = c.color
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h)
          ctx.restore()
        }
      }

      // 5. Golden sparkles (Scene 4)
      if (!reduced && sparkleRef.current.length > 0) {
        sparkleRef.current = sparkleRef.current.filter((sp) => sp.life > 0)
        for (const sp of sparkleRef.current) {
          sp.x += sp.vx
          sp.y += sp.vy
          sp.life -= sp.decay

          ctx.save()
          ctx.globalAlpha = Math.max(0, sp.life)
          ctx.translate(sp.x, sp.y)
          ctx.fillStyle = '#FFF4DB'
          ctx.beginPath()
          const s = sp.size * (0.6 + sp.life * 0.5)
          ctx.moveTo(0, -s * 2)
          ctx.lineTo(s * 0.55, -s * 0.55)
          ctx.lineTo(s * 2, 0)
          ctx.lineTo(s * 0.55, s * 0.55)
          ctx.lineTo(0, s * 2)
          ctx.lineTo(-s * 0.55, s * 0.55)
          ctx.lineTo(-s * 2, 0)
          ctx.lineTo(-s * 0.55, -s * 0.55)
          ctx.closePath()
          ctx.fill()
          ctx.restore()
        }
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(drawFrame)
      }
    }

    drawFrame()

    return () => {
      window.removeEventListener('resize', resize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return <canvas className="particle-canvas" ref={canvasRef} aria-hidden="true" />
}
