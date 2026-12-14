import { useEffect, useMemo, useState } from 'react'
import AnimatedButterfly from './AnimatedButterfly.jsx'
import KrishnaAvatar from './KrishnaAvatar.jsx'
import { PrimaryButton } from './StoryControls.jsx'

const DURATION = 22000

const PHASES = [
  { at: 0, label: 'Entering Vrindavan', pose: 'walk' },
  { at: 5200, label: 'A gentle reveal', pose: 'reveal' },
  { at: 10300, label: 'The magical flute', pose: 'flute' },
  { at: 17200, label: 'Follow the butterfly', pose: 'butterfly' },
]

export default function CinematicSequence({ onSkip, onNext }) {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [complete, setComplete] = useState(false)
  const [runKey, setRunKey] = useState(0)

  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  useEffect(() => {
    if (reducedMotion) {
      setPhaseIndex(PHASES.length - 1)
      setComplete(true)
      return undefined
    }

    const phaseTimers = PHASES.slice(1).map((phase, index) => (
      window.setTimeout(() => setPhaseIndex(index + 1), phase.at)
    ))
    const completionTimer = window.setTimeout(() => setComplete(true), DURATION)

    return () => {
      phaseTimers.forEach((timer) => window.clearTimeout(timer))
      window.clearTimeout(completionTimer)
    }
  }, [runKey, reducedMotion])

  const phase = PHASES[phaseIndex]

  const replay = () => {
    setPhaseIndex(0)
    setComplete(false)
    setRunKey((value) => value + 1)
  }

  return (
    <div className={`cinematic cinematic--phase-${phaseIndex} ${complete ? 'is-complete' : ''}`}>
      <div className="cinematic__camera" key={runKey}>
        <div className="cinematic__forest cinematic__forest--far" aria-hidden="true" />
        <div className="cinematic__sunbeams" aria-hidden="true" />
        <div className="cinematic__forest cinematic__forest--near" aria-hidden="true" />

        <div className="cinematic__character">
          <KrishnaAvatar
            pose={phase.pose}
            animated
            showNotes={phaseIndex === 2}
            className="krishna-stage--cinematic"
          />
        </div>

        <div className="cinematic__lotus-field" aria-hidden="true">
          <span /><span /><span />
        </div>
        {phaseIndex >= 2 && <div className="cinematic__music-dust" aria-hidden="true"><i /><i /><i /><i /></div>}
        {phaseIndex === 3 && <AnimatedButterfly mode="farewell" />}
      </div>

      <div className="cinematic__caption" aria-live="polite">
        <span>{complete ? 'The garden is awake' : phase.label}</span>
        <div className="cinematic__progress" aria-hidden="true">
          <i key={runKey} />
        </div>
      </div>

      <div className="cinematic__controls">
        {complete ? (
          <>
            <button className="text-action" type="button" onClick={replay}>Replay animation</button>
            <PrimaryButton onClick={onNext}>Enter the Garden</PrimaryButton>
          </>
        ) : (
          <button className="text-action" type="button" onClick={onSkip}>Skip animation</button>
        )}
      </div>
    </div>
  )
}
