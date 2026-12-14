import { useEffect, useState } from 'react'
import { DriftingClouds, RiverEffects } from './Decorations.jsx'

export default function CinematicBackdrop({ scene }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  // Subtle pointer parallax on desktop (compositor transform only)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse) return undefined

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -12
      const ny = (e.clientY / window.innerHeight - 0.5) * -7
      setParallax({ x: nx, y: ny })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  if (scene === 0) {
    return (
      <div className="backdrop backdrop--mystery" aria-hidden="true">
        <div className="mystery-sky">
          <div className="mystery-sky__moon-glow" />
          <div className="mystery-sky__mist mystery-sky__mist--one" />
          <div className="mystery-sky__mist mystery-sky__mist--two" />
          <div className="mystery-sky__mist mystery-sky__mist--three" />
        </div>
      </div>
    )
  }

  const isNight = scene === 2 || scene === 6 || scene === 7 || scene === 8
  const isGolden = scene === 4

  const plateSrc = isGolden
    ? './assets/backgrounds/vrindavan-golden-garden.webp'
    : isNight
      ? './assets/backgrounds/vrindavan-night-wide.webp'
      : './assets/backgrounds/vrindavan-twilight-garden.webp'

  return (
    <div className={`backdrop backdrop--scene-${scene}`} aria-hidden="true">
      <div
        className="backdrop__motion-layer"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`,
        }}
      >
        <picture className="backdrop__picture">
          {isNight && (
            <source
              media="(max-width: 840px) and (orientation: portrait)"
              srcSet="./assets/backgrounds/vrindavan-night-portrait.webp"
            />
          )}
          <img
            className={`backdrop__img ${isGolden ? 'is-golden' : isNight ? 'is-night' : 'is-twilight'}`}
            src={plateSrc}
            alt=""
            decoding="async"
            fetchPriority="high"
          />
        </picture>
      </div>

      {/* Atmospheric lighting veil for depth & crisp contrast */}
      <div className="backdrop__atmosphere" />

      {/* Night sky clouds & moonlit Yamuna ripples */}
      {isNight && <DriftingClouds />}
      {isNight && <RiverEffects />}

      {/* Subtle warm golden sunbeams/lantern glow in Scene 3 */}
      {isGolden && <div className="golden-radiance" />}
    </div>
  )
}
