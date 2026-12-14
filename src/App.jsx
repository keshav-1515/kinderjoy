import { useCallback, useEffect, useRef, useState } from 'react'
import { vrindavanAudio } from './audio/fluteAudio.js'
import CinematicBackdrop from './components/CinematicBackdrop.jsx'
import CinematicSequence from './components/CinematicSequence.jsx'
import { JharokhaFiligree } from './components/Decorations.jsx'
import InteractiveGarden from './components/InteractiveGarden.jsx'
import ParticleCanvas from './components/ParticleCanvas.jsx'
import { UtilityBar } from './components/StoryControls.jsx'
import {
  ButterflyScene,
  GoodbyeScene,
  KinderJoyScene,
  NameVerificationScene,
  OneWordScene,
  RatingScene,
  WelcomeScene,
} from './scenes/StoryScenes.jsx'

const TOTAL_SCENES = 9
const FINAL_SCENE = TOTAL_SCENES - 1

export default function App() {
  const [scene, setScene] = useState(0)
  const [enteredName, setEnteredName] = useState('')
  const [nameError, setNameError] = useState('')
  const [nameAccepted, setNameAccepted] = useState(false)
  const [butterflyChoice, setButterflyChoice] = useState(null)
  const [rating, setRating] = useState(0)
  const [wordDraft, setWordDraft] = useState('')
  const [submittedWord, setSubmittedWord] = useState('')
  const [wordError, setWordError] = useState('')
  const [isLeaving, setIsLeaving] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(false)
  const [confettiBurst, setConfettiBurst] = useState(0)
  const [sparkleBurst, setSparkleBurst] = useState(0)
  const [fadeFireflies, setFadeFireflies] = useState(false)

  const storyRef = useRef(null)
  const transitionTimerRef = useRef(null)
  const nameTimerRef = useRef(null)

  const clearTimers = useCallback(() => {
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current)
    if (nameTimerRef.current) window.clearTimeout(nameTimerRef.current)
    transitionTimerRef.current = null
    nameTimerRef.current = null
  }, [])

  useEffect(() => () => {
    clearTimers()
    vrindavanAudio.destroy()
  }, [clearTimers])

  const transitionToScene = useCallback((nextScene) => {
    clearTimers()
    setIsLeaving(true)

    const commit = () => {
      setScene(nextScene)
      if (nextScene !== 5) setButterflyChoice(null)
      if (nextScene === 4) {
        setConfettiBurst((value) => value + 1)
        vrindavanAudio.playChime()
      }
      if (nextScene === 5 || nextScene === 6) {
        setSparkleBurst((value) => value + 1)
        vrindavanAudio.playSparkle()
      }
      setFadeFireflies(nextScene === FINAL_SCENE)
      setIsLeaving(false)
      window.requestAnimationFrame(() => storyRef.current?.focus({ preventScroll: true }))
    }

    transitionTimerRef.current = window.setTimeout(() => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (document.startViewTransition && !reduced) document.startViewTransition(commit)
      else commit()
    }, 280)
  }, [clearTimers])

  const handleToggleAudio = useCallback(async () => {
    if (audioEnabled) {
      vrindavanAudio.disable()
      setAudioEnabled(false)
      return
    }
    const enabled = await vrindavanAudio.enable()
    if (enabled) setAudioEnabled(true)
  }, [audioEnabled])

  const handleNameSubmit = useCallback((event) => {
    event.preventDefault()
    const valid = enteredName.trim().toLowerCase() === 'dharani'
    if (!valid) {
      setNameAccepted(false)
      setNameError('Invalid User! (Expected: Dharani)')
      setSparkleBurst((value) => value + 1)
      return
    }

    setNameError('')
    setNameAccepted(true)
    setSparkleBurst((value) => value + 1)
    vrindavanAudio.playSparkle()
    nameTimerRef.current = window.setTimeout(() => transitionToScene(1), 650)
  }, [enteredName, transitionToScene])

  const handleButterflyChoice = useCallback((choice) => {
    setButterflyChoice(choice)
    setSparkleBurst((value) => value + 1)
    vrindavanAudio.playSparkle()
  }, [])

  const handleWordSubmit = useCallback((event) => {
    event.preventDefault()
    const normalized = wordDraft.trim()
    if (!normalized) {
      setWordError('Please enter one word, or choose Skip.')
      return
    }
    if (/\s/u.test(normalized)) {
      setWordError('Please use just one word without spaces.')
      return
    }
    setSubmittedWord(normalized)
    setWordError('')
    setSparkleBurst((value) => value + 1)
    vrindavanAudio.playSparkle()
  }, [wordDraft])

  const resetExperience = useCallback(() => {
    clearTimers()
    setEnteredName('')
    setNameError('')
    setNameAccepted(false)
    setButterflyChoice(null)
    setRating(0)
    setWordDraft('')
    setSubmittedWord('')
    setWordError('')
    setConfettiBurst(0)
    setSparkleBurst(0)
    setFadeFireflies(false)
    transitionToScene(0)
  }, [clearTimers, transitionToScene])

  return (
    <div className={`storybook scene-${scene} ${isLeaving ? 'is-leaving' : ''}`}>
      <a className="skip-link" href="#story-content">Skip to story content</a>

      <CinematicBackdrop scene={scene} />
      {scene > 0 && (
        <ParticleCanvas scene={scene} confettiBurst={confettiBurst} sparkleBurst={sparkleBurst} fadeFireflies={fadeFireflies} />
      )}
      {scene > 0 && <JharokhaFiligree />}

      {scene > 0 && (
        <UtilityBar
          scene={scene}
          totalScenes={TOTAL_SCENES}
          audioEnabled={audioEnabled}
          onToggleAudio={handleToggleAudio}
          onReturnHome={resetExperience}
        />
      )}

      <main id="story-content" ref={storyRef} className="story-viewport" tabIndex={-1} aria-live="polite">
        {scene === 0 && (
          <NameVerificationScene
            enteredName={enteredName}
            error={nameError}
            accepted={nameAccepted}
            onNameChange={(value) => {
              setEnteredName(value)
              if (nameError) setNameError('')
            }}
            onSubmit={handleNameSubmit}
          />
        )}
        {scene === 1 && <WelcomeScene onNext={() => transitionToScene(2)} />}
        {scene === 2 && <CinematicSequence onSkip={() => transitionToScene(3)} onNext={() => transitionToScene(3)} />}
        {scene === 3 && (
          <InteractiveGarden
            onNext={() => transitionToScene(4)}
            onSparkle={() => {
              setSparkleBurst((value) => value + 1)
              vrindavanAudio.playSparkle()
            }}
            audioEnabled={audioEnabled}
            onFlute={() => vrindavanAudio.playSparkle()}
          />
        )}
        {scene === 4 && <KinderJoyScene onNext={() => transitionToScene(5)} />}
        {scene === 5 && <ButterflyScene choice={butterflyChoice} onChoose={handleButterflyChoice} onNext={() => transitionToScene(6)} />}
        {scene === 6 && <RatingScene rating={rating} onRate={setRating} onNext={() => transitionToScene(7)} onSkip={() => transitionToScene(7)} />}
        {scene === 7 && (
          <OneWordScene
            draft={wordDraft}
            submittedWord={submittedWord}
            error={wordError}
            onDraftChange={(value) => {
              setWordDraft(value)
              if (wordError) setWordError('')
            }}
            onSubmit={handleWordSubmit}
            onNext={() => transitionToScene(8)}
            onSkip={() => transitionToScene(8)}
          />
        )}
        {scene === 8 && <GoodbyeScene onRestart={resetExperience} />}
      </main>

      {scene > 0 && scene < FINAL_SCENE && scene !== 2 && (
        <button className="skip-story-btn" type="button" onClick={() => transitionToScene(FINAL_SCENE)}>Skip to goodbye</button>
      )}

      {scene > 0 && <div className="privacy-whisper">No tracking · responses are not saved or sent</div>}
    </div>
  )
}
