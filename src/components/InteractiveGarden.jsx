import { useCallback, useEffect, useRef, useState } from 'react'
import AnimatedButterfly from './AnimatedButterfly.jsx'
import { PeacockFeather } from './Decorations.jsx'
import SpeechBubble from './SpeechBubble.jsx'
import { PrimaryButton } from './StoryControls.jsx'

const INTERACTIONS = {
  feather: { label: 'Peacock feather', line: 'The peacock feather caught a little golden light.', pose: 'wave', duration: 28000 },
  lotus: { label: 'Lotus flower', line: 'A moonlit lotus opened gently on the water.', pose: 'wave', duration: 30000 },
  flute: { label: 'Wooden flute', line: 'A quiet flute phrase drifted through the garden.', pose: 'flute', duration: 26000 },
  butterfly: { label: 'Yellow butterfly', line: 'The butterfly circled once, and Krishna followed it with a smile.', pose: 'butterfly', duration: 24000 },
}

const BUTTERFLY_TONES = ['yellow', 'pastel-blue', 'lavender', 'white', 'pink', 'turquoise', 'emerald', 'gold']
const BUTTERFLY_VARIANTS = ['swallowtail', 'morpho', 'lavender', 'pearl', 'rose', 'golden']

function LotusIcon() {
  return <svg viewBox="0 0 80 64" aria-hidden="true"><path d="M40 54C22 51 14 39 17 24c11 2 19 8 23 18 4-10 12-16 23-18 3 15-5 27-23 30Z" /><path d="M40 45C28 35 27 21 40 8c13 13 12 27 0 37Z" /><path d="M15 55h50" /></svg>
}

function FluteIcon() {
  return <svg viewBox="0 0 80 52" aria-hidden="true"><path d="M10 39 68 13" /><path d="m65 9 7 9" /><circle cx="27" cy="31" r="2" /><circle cx="39" cy="26" r="2" /><circle cx="51" cy="21" r="2" /></svg>
}

function PeacockPerformance({ settled }) {
  return (
    <div className={`peacock-cinematic ${settled ? 'is-settled' : ''}`} aria-label="A peacock walks into the moonlit Vrindavan garden beside Krishna, opens its detailed tail, and dances" role="img">
      <span className="peacock-cinematic__ground-shadow" />
      <span className="peacock-cinematic__magic-trail" />
      <div className="peacock-cinematic__camera">
        {Array.from({ length: 6 }, (_, index) => <span className={`peacock-cinematic__frame peacock-cinematic__frame--${index + 1}`} key={index} />)}
      </div>
      {Array.from({ length: 18 }, (_, index) => <i className="peacock-cinematic__petal" style={{ '--petal-index': index }} key={index} />)}
      <div className="peacock-cinematic__transition-feather"><PeacockFeather /></div>
    </div>
  )
}

function FloralPerformance({ settled }) {
  const fieldFlowers = Array.from({ length: 32 }, (_, index) => ({ x: 4 + ((index * 23) % 92), y: 52 + ((index * 17) % 40), scale: 0.22 + (index % 5) * 0.08, variety: index % 5 }))
  return (
    <div className={`lotus-cinematic ${settled ? 'is-settled' : ''}`} aria-label="The existing Vrindavan pond ripples as layered lotuses bloom and flowers gather near Krishna" role="img">
      <span className="lotus-cinematic__travelling-light" />
      <div className="lotus-cinematic__water" />
      <div className="lotus-cinematic__hero">
        {Array.from({ length: 6 }, (_, index) => <span className={`lotus-cinematic__hero-frame lotus-cinematic__hero-frame--${index + 1}`} key={index} />)}
      </div>
      <div className="lotus-cinematic__field">
        {fieldFlowers.map((flower, index) => <span className={`lotus-cinematic__field-flower lotus-cinematic__field-flower--${flower.variety}`} key={index} style={{ left: `${flower.x}%`, top: `${flower.y}%`, '--flower-scale': flower.scale, '--flower-delay': `${7 + index * 0.22}s` }} />)}
      </div>
      <div className="lotus-cinematic__arrangement">
        {Array.from({ length: 15 }, (_, index) => <span className="lotus-cinematic__arrangement-flower" key={index} style={{ '--arrangement-index': index, '--arrangement-x': `${18 + index * 4.6}%`, '--arrangement-bottom': `${(index % 3) * 4}%`, '--arrangement-scale': 0.42 + (index % 4) * 0.08 }} />)}
      </div>
      {Array.from({ length: 20 }, (_, index) => <i className="lotus-cinematic__petal" style={{ '--petal-index': index }} key={index} />)}
      <AnimatedButterfly mode="lotus-guest-one" tone="yellow" variant="swallowtail" />
      <AnimatedButterfly mode="lotus-guest-two" tone="pastel-blue" variant="morpho" />
    </div>
  )
}

function FlutePerformance() {
  return <div className="flute-performance" aria-hidden="true"><span className="flute-performance__glow" /><span className="flute-performance__ribbon flute-performance__ribbon--one" /><span className="flute-performance__ribbon flute-performance__ribbon--two" /><span className="flute-performance__ribbon flute-performance__ribbon--three" /><span className="flute-performance__reflection" /><AnimatedButterfly mode="music-one" tone="pastel-blue" /><AnimatedButterfly mode="music-two" tone="yellow" /></div>
}

function ButterflyGathering({ settled }) {
  return <div className={`butterfly-gathering ${settled ? 'is-settled' : ''}`} aria-hidden="true">{Array.from({ length: 72 }, (_, index) => <AnimatedButterfly key={index} mode={`gather-${index % 12}`} tone={BUTTERFLY_TONES[index % BUTTERFLY_TONES.length]} variant={BUTTERFLY_VARIANTS[index % BUTTERFLY_VARIANTS.length]} className="butterfly-gathering__butterfly" />)}</div>
}

function GardenPerformance({ active, settled, runKey }) {
  return <div className={`garden-performance garden-performance--${active} ${settled ? 'is-settled' : ''}`} key={`${active}-${runKey}`}>{active === 'feather' && <PeacockPerformance settled={settled} />}{active === 'lotus' && <FloralPerformance settled={settled} />}{active === 'flute' && <FlutePerformance />}{active === 'butterfly' && <ButterflyGathering settled={settled} />}</div>
}

function SeatedGardenKrishna({ active }) {
  const frame = active === 'flute' ? 50 : active === 'feather' || active === 'lotus' ? 75 : 100
  const reactionClass = active === 'flute' ? 'seated-garden-krishna__reaction seated-garden-krishna__reaction--flute' : 'seated-garden-krishna__reaction'
  const reactionStyle = active === 'flute' ? undefined : { backgroundPosition: `${frame}% 50%` }
  return <div className={`seated-garden-krishna seated-garden-krishna--${active || 'idle'}`} role="img" aria-label={active === 'butterfly' ? 'Krishna seated beneath the tree, smiling at the butterflies' : active === 'feather' ? 'Krishna turns to watch the peacock dance' : active === 'lotus' ? 'Krishna admires the blooming pond' : active === 'flute' ? 'Krishna raises his flute and plays peacefully' : 'Krishna seated peacefully beneath the tree'}><span className="seated-garden-krishna__rest" /><span className={reactionClass} style={reactionStyle} /></div>
}

export default function InteractiveGarden({ onNext, onSparkle, audioEnabled, audioMuted, onStartFluteAudio, onToggleAudio, onToggleMute, onReplayAudio }) {
  const [active, setActive] = useState(null)
  const [running, setRunning] = useState(false)
  const [paused, setPaused] = useState(false)
  const [settled, setSettled] = useState(false)
  const [runKey, setRunKey] = useState(0)
  const performanceTimer = useRef(null)
  const switchTimer = useRef(null)
  const performanceEndAt = useRef(0)
  const remainingDuration = useRef(0)
  const current = active ? INTERACTIONS[active] : null

  const clearPerformanceTimers = useCallback(() => {
    if (performanceTimer.current) window.clearTimeout(performanceTimer.current)
    if (switchTimer.current) window.clearTimeout(switchTimer.current)
    performanceTimer.current = null
    switchTimer.current = null
  }, [])

  useEffect(() => () => clearPerformanceTimers(), [clearPerformanceTimers])

  const beginPerformance = useCallback((key) => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    setActive(key)
    setSettled(false)
    setRunning(true)
    setPaused(false)
    setRunKey((value) => value + 1)
    onSparkle?.()
    if (key === 'flute' && !audioEnabled) onStartFluteAudio?.()
    if (key !== 'flute' && audioEnabled) onToggleAudio?.()
    const duration = reduced ? 1600 : INTERACTIONS[key].duration
    remainingDuration.current = duration
    performanceEndAt.current = Date.now() + duration
    performanceTimer.current = window.setTimeout(() => {
      setRunning(false)
      setPaused(false)
      setSettled(true)
      performanceTimer.current = null
    }, duration)
  }, [audioEnabled, onSparkle, onStartFluteAudio, onToggleAudio])

  const activate = useCallback((key) => {
    clearPerformanceTimers()
    if (active && active !== key) {
      setRunning(false)
      setPaused(false)
      setSettled(false)
    }
    beginPerformance(key)
  }, [active, beginPerformance, clearPerformanceTimers])

  const skipPerformance = useCallback(() => {
    if (performanceTimer.current) window.clearTimeout(performanceTimer.current)
    performanceTimer.current = null
    setRunning(false)
    setPaused(false)
    setSettled(true)
    if (active === 'flute' && audioEnabled) onToggleAudio?.()
  }, [active, audioEnabled, onToggleAudio])

  const togglePause = useCallback(() => {
    if (!running) return

    if (paused) {
      const duration = Math.max(200, remainingDuration.current)
      performanceEndAt.current = Date.now() + duration
      performanceTimer.current = window.setTimeout(() => {
        setRunning(false)
        setPaused(false)
        setSettled(true)
        performanceTimer.current = null
      }, duration)
      setPaused(false)
      if (!audioEnabled) onToggleAudio?.()
      return
    }

    if (performanceTimer.current) window.clearTimeout(performanceTimer.current)
    performanceTimer.current = null
    remainingDuration.current = Math.max(200, performanceEndAt.current - Date.now())
    setPaused(true)
    if (audioEnabled) onToggleAudio?.()
  }, [audioEnabled, onToggleAudio, paused, running])

  return (
    <div className={`scene-stage scene-stage--garden ${active ? `has-garden-${active}` : ''} ${running ? 'is-performance-running' : ''} ${paused ? 'is-performance-paused' : ''} ${settled ? 'is-performance-settled' : ''}`}>
      <div className="scene-stage__visual garden-visual">
        <div className="garden-character-dialogue">
          <SpeechBubble bubbleKey={`garden-${active || 'idle'}-${runKey}`} title="The garden is listening" lines={[current?.line || 'Touch anything that catches your eye. You can continue whenever you like.']} />
          <SeatedGardenKrishna active={active} />
        </div>
        <AnimatedButterfly mode="garden-original" tone="yellow" className={active === 'butterfly' ? 'is-gathering' : ''} />
        {active && <GardenPerformance active={active} settled={settled} runKey={runKey} />}
      </div>
      <div className="scene-stage__content garden-content">
        <div className="garden-objects" role="group" aria-label="Interactive Vrindavan objects">
          <button type="button" aria-label="Peacock feather" className={`garden-object garden-object--feather ${active === 'feather' ? 'is-active' : ''}`} onClick={() => activate('feather')} aria-pressed={active === 'feather'}><PeacockFeather /><span>Feather</span></button>
          <button type="button" aria-label="Lotus flower" className={`garden-object garden-object--lotus ${active === 'lotus' ? 'is-active' : ''}`} onClick={() => activate('lotus')} aria-pressed={active === 'lotus'}><LotusIcon /><span>Lotus</span></button>
          <button type="button" aria-label="Wooden flute" className={`garden-object garden-object--flute ${active === 'flute' ? 'is-active' : ''}`} onClick={() => activate('flute')} aria-pressed={active === 'flute'}><FluteIcon /><span>Flute</span></button>
          <button type="button" aria-label="Yellow butterfly" className={`garden-object garden-object--butterfly ${active === 'butterfly' ? 'is-active' : ''}`} onClick={() => activate('butterfly')} aria-pressed={active === 'butterfly'}><AnimatedButterfly small /><span>Butterfly</span></button>
        </div>
        {active && <div className="garden-performance-controls" aria-live="polite"><span>{paused ? `${current.label} performance paused` : running ? `${current.label} performance playing` : `${current.label} performance complete`}</span><div><button className="text-action" type="button" onClick={() => { if (active === 'flute') onReplayAudio?.(); activate(active) }}>Replay</button>{active === 'flute' && <button className="text-action" type="button" onClick={togglePause}>{audioEnabled ? 'Pause music' : 'Play music'}</button>}{active === 'flute' && <button className="text-action" type="button" onClick={onToggleMute} disabled={!audioEnabled}>{audioMuted ? 'Unmute' : 'Mute'}</button>}{running && <button className="text-action" type="button" onClick={skipPerformance}>Skip animation</button>}</div></div>}
        {active === 'flute' && <p className="garden-audio-status">Real public-domain bansuri recording · Prithoo via Wikimedia Commons</p>}
        <div className="action-row"><PrimaryButton onClick={onNext}>Continue the Journey</PrimaryButton></div>
      </div>
    </div>
  )
}
