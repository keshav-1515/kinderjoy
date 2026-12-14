import { useCallback, useEffect, useMemo, useState } from 'react'
import AnimatedButterfly from '../components/AnimatedButterfly.jsx'
import { GiftBoxSurprise, KinderJoyReveal, OrigamiButterfly } from '../components/Decorations.jsx'
import KrishnaAvatar from '../components/KrishnaAvatar.jsx'
import SpeechBubble from '../components/SpeechBubble.jsx'
import { PrimaryButton } from '../components/StoryControls.jsx'

export function NameVerificationScene({
  enteredName,
  error,
  accepted,
  onNameChange,
  onSubmit,
}) {
  const prompt = error
    ? 'Invalid User! (Expected: Dharani)'
    : 'Before we begin, may I know your name?'

  return (
    <div className={`scene-stage scene-stage--cloud-gate ${error ? 'has-name-error' : ''} ${accepted ? 'is-name-accepted' : ''}`}>
      <div className="cloud-gate__clouds" aria-hidden="true">
        <span className="cloud-gate__cloud cloud-gate__cloud--one" />
        <span className="cloud-gate__cloud cloud-gate__cloud--two" />
        <span className="cloud-gate__cloud cloud-gate__cloud--three" />
        <span className="cloud-gate__cloud cloud-gate__cloud--four" />
      </div>

      <div className="cloud-gate" aria-label="Name portal">
        <div className="cloud-gate__halo" aria-hidden="true" />
        <p className="cloud-gate__prompt" aria-live="polite">{accepted ? 'Opening...' : prompt}</p>

        {!accepted && (
          <form className="name-form" onSubmit={onSubmit} noValidate>
            <label htmlFor="visitor-name">Name</label>
            <div className="ornate-input">
              <input
                id="visitor-name"
                name="visitor-name"
                type="text"
                value={enteredName}
                onChange={(event) => onNameChange(event.target.value)}
                placeholder="Enter your name"
                autoComplete="off"
                autoCapitalize="words"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'name-error' : undefined}
              />
            </div>
            {error && <p id="name-error" className="form-message form-message--error">Please check the name and try again.</p>}
            <PrimaryButton type="submit">Let&apos;s Begin</PrimaryButton>
          </form>
        )}

        {!accepted && <p className="name-gate__note">Nothing entered here is sent or saved.</p>}
      </div>
    </div>
  )
}

export function WelcomeScene({ onNext }) {
  const [revealPhase, setRevealPhase] = useState(0)
  const [doneSpeaking, setDoneSpeaking] = useState(false)
  const handleComplete = useCallback(() => setDoneSpeaking(true), [])
  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  useEffect(() => {
    if (reducedMotion) {
      setRevealPhase(4)
      return undefined
    }

    const timers = [
      window.setTimeout(() => setRevealPhase(1), 900),
      window.setTimeout(() => setRevealPhase(2), 2600),
      window.setTimeout(() => setRevealPhase(3), 5000),
      window.setTimeout(() => setRevealPhase(4), 6500),
    ]
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [reducedMotion])

  const revealComplete = revealPhase >= 4

  return (
    <div className={`scene-stage scene-stage--dialogue scene-stage--cloud-reveal reveal-phase-${revealPhase}`}>
      <div className="reveal-clouds" aria-hidden="true">
        <div className="reveal-clouds__bank reveal-clouds__bank--left" />
        <div className="reveal-clouds__bank reveal-clouds__bank--right" />
        <div className="reveal-clouds__glow" />
      </div>

      <div className="scene-stage__visual cloud-reveal__visual">
        <KrishnaAvatar
          pose={revealPhase >= 3 ? 'wave' : 'flute'}
          animated
          showNotes={revealPhase >= 2 && revealPhase < 3}
          className="krishna-stage--tree-reveal"
        />
        <AnimatedButterfly mode="cloud-guide" />
        <div className="tree-seat-foreground" aria-hidden="true"><span /><span /><span /></div>
      </div>

      <div className={`scene-stage__content dialogue-stack cloud-reveal__dialogue ${revealComplete ? 'is-visible' : ''}`}>
        {revealComplete && (
          <>
            <SpeechBubble
              bubbleKey="welcome-after-clouds"
              title="Hey Dharani!"
              lines={['Not every surprise needs a reason.']}
              onComplete={handleComplete}
            />
            <div className="action-row">
              <PrimaryButton onClick={onNext} highlight={doneSpeaking}>Let&apos;s Discover</PrimaryButton>
            </div>
          </>
        )}
      </div>

      {!revealComplete && (
        <button className="text-action cloud-reveal__skip" type="button" onClick={() => setRevealPhase(4)}>
          Reveal now
        </button>
      )}

      <div className="cloud-reveal__caption" aria-live="polite">
        <span className={revealPhase >= 1 && revealPhase < 3 ? 'is-visible' : ''}>Follow the butterfly...</span>
        <span className={revealPhase >= 3 && !revealComplete ? 'is-visible' : ''}>He heard you arrive.</span>
      </div>
    </div>
  )
}

export function KinderJoyScene({ onNext }) {
  const [doneSpeaking, setDoneSpeaking] = useState(false)
  const handleComplete = useCallback(() => setDoneSpeaking(true), [])

  return (
    <div className="scene-stage scene-stage--dialogue scene-stage--birthday">
      <div className="scene-stage__visual">
        <KrishnaAvatar pose="gift" animated showGiftGlow />
        <KinderJoyReveal opened />
      </div>
      <div className="scene-stage__content dialogue-stack">
        <SpeechBubble
          bubbleKey="birthday"
          lines={[
            "It's Keshav's birthday today, and he thought he'd share a little happiness with you.",
            'Enjoy your Kinder Joy!',
          ]}
          emphasisLineIndex={1}
          onComplete={handleComplete}
        />
        <div className="action-row">
          <PrimaryButton onClick={onNext} highlight={doneSpeaking}>One More Thing...</PrimaryButton>
        </div>
      </div>
    </div>
  )
}

export function ButterflyScene({ choice, onChoose, onNext }) {
  const [doneSpeaking, setDoneSpeaking] = useState(false)
  const handleComplete = useCallback(() => setDoneSpeaking(true), [])
  const pose = choice === 'yes' ? 'origami' : choice === 'no' ? 'confused' : 'surprised'

  return (
    <div className={`scene-stage scene-stage--dialogue scene-stage--butterfly ${choice ? `has-choice-${choice}` : ''}`}>
      <div className="scene-stage__visual">
        <KrishnaAvatar pose={pose} animated showOrigamiGlow={choice === 'yes'} />
        {!choice && <AnimatedButterfly mode="landing" />}
        {choice === 'yes' && <OrigamiButterfly className="held-origami" />}
        {choice === 'no' && <GiftBoxSurprise />}
      </div>

      <div className="scene-stage__content dialogue-stack">
        {!choice && (
          <>
            <SpeechBubble
              bubbleKey="butterfly-ask"
              title="Wait... before you go!"
              lines={['Did you find the little butterfly?']}
              onComplete={handleComplete}
            />
            <div className={`choice-row ${doneSpeaking ? 'is-ready' : ''}`}>
              <button className="choice-btn choice-btn--gold" type="button" onClick={() => onChoose('yes')}>Yes, I found it!</button>
              <button className="choice-btn choice-btn--ivory" type="button" onClick={() => onChoose('no')}>Not yet!</button>
            </div>
          </>
        )}

        {choice === 'yes' && (
          <>
            <SpeechBubble bubbleKey="butterfly-yes" lines={['A little handmade surprise.', 'Hope you liked it!']} emphasisLineIndex={0} onComplete={handleComplete} />
            <div className="action-row"><PrimaryButton onClick={onNext} highlight={doneSpeaking}>Continue</PrimaryButton></div>
          </>
        )}

        {choice === 'no' && (
          <>
            <SpeechBubble bubbleKey="butterfly-no" lines={['Take another look at your gift.', 'A little butterfly is waiting for you!']} emphasisLineIndex={0} onComplete={handleComplete} />
            <div className="action-row"><PrimaryButton onClick={onNext} highlight={doneSpeaking}>Continue</PrimaryButton></div>
          </>
        )}
      </div>
    </div>
  )
}

function StarIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 4 6 13 14 2-10 10 3 15-13-7-13 7 3-15L4 19l14-2Z" /></svg>
}

export function RatingScene({ rating, onRate, onNext, onSkip }) {
  const response = rating
    ? `You chose ${rating} star${rating === 1 ? '' : 's'}. Thank you—every answer is welcome.`
    : 'How would you rate the beauty of the butterfly?'

  const handleRatingKeyDown = (event, currentValue) => {
    let nextValue = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') nextValue = currentValue === 5 ? 1 : currentValue + 1
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') nextValue = currentValue === 1 ? 5 : currentValue - 1
    if (event.key === 'Home') nextValue = 1
    if (event.key === 'End') nextValue = 5
    if (!nextValue) return

    event.preventDefault()
    onRate(nextValue)
    const options = event.currentTarget.parentElement?.querySelectorAll('[role="radio"]')
    options?.[nextValue - 1]?.focus()
  }

  return (
    <div className="scene-stage scene-stage--dialogue scene-stage--rating">
      <div className="scene-stage__visual rating-visual">
        <KrishnaAvatar pose="wave" animated />
        <OrigamiButterfly className="rating-butterfly" />
      </div>
      <div className="scene-stage__content dialogue-stack">
        <SpeechBubble bubbleKey={`rating-${rating || 0}`} lines={[response]} />
        <div className="star-rating" role="radiogroup" aria-label="Butterfly beauty rating">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={rating === value}
              aria-label={`${value} star${value === 1 ? '' : 's'}`}
              tabIndex={rating === value || (!rating && value === 1) ? 0 : -1}
              className={value <= rating ? 'is-selected' : ''}
              onClick={() => onRate(value)}
              onKeyDown={(event) => handleRatingKeyDown(event, value)}
            >
              <StarIcon />
            </button>
          ))}
        </div>
        <div className="action-row action-row--split">
          <button className="text-action" type="button" onClick={onSkip}>Skip</button>
          <PrimaryButton onClick={onNext} highlight={Boolean(rating)}>Continue</PrimaryButton>
        </div>
      </div>
    </div>
  )
}

export function OneWordScene({
  draft,
  submittedWord,
  error,
  onDraftChange,
  onSubmit,
  onNext,
  onSkip,
}) {
  return (
    <div className="scene-stage scene-stage--dialogue scene-stage--word">
      <div className="scene-stage__visual word-visual">
        <KrishnaAvatar pose={submittedWord ? 'wave' : 'butterfly'} animated />
        <OrigamiButterfly className="word-butterfly" />
        {submittedWord && <div className="golden-word" aria-live="polite">{submittedWord}</div>}
      </div>
      <div className="scene-stage__content dialogue-stack">
        <SpeechBubble
          bubbleKey={`word-${submittedWord || error || 'ask'}`}
          lines={submittedWord ? ['Thank you!'] : ['If you could describe the butterfly in just one word, what would it be?']}
          emphasisLineIndex={submittedWord ? 0 : -1}
        />

        {!submittedWord ? (
          <form className="word-form" onSubmit={onSubmit} noValidate>
            <label htmlFor="butterfly-word">One-word description</label>
            <div className="ornate-input">
              <input
                id="butterfly-word"
                type="text"
                value={draft}
                onChange={(event) => onDraftChange(event.target.value)}
                placeholder="One word..."
                autoComplete="off"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'word-error' : undefined}
              />
            </div>
            {error && <p id="word-error" className="form-message form-message--error">{error}</p>}
            <div className="action-row action-row--split">
              <button className="text-action" type="button" onClick={onSkip}>Skip</button>
              <PrimaryButton type="submit">Submit</PrimaryButton>
            </div>
          </form>
        ) : (
          <div className="action-row"><PrimaryButton onClick={onNext}>Continue</PrimaryButton></div>
        )}
      </div>
    </div>
  )
}

export function GoodbyeScene({ onRestart }) {
  const [doneSpeaking, setDoneSpeaking] = useState(false)
  const handleComplete = useCallback(() => setDoneSpeaking(true), [])

  return (
    <div className="scene-stage scene-stage--dialogue scene-stage--goodbye">
      <div className="scene-stage__visual">
        <KrishnaAvatar pose="goodbye" animated />
        <AnimatedButterfly mode="farewell" />
      </div>
      <div className="scene-stage__content dialogue-stack finale-stack">
        <SpeechBubble bubbleKey="goodbye" lines={['Hope this little surprise made you smile.', 'Have a beautiful day!']} emphasisLineIndex={1} onComplete={handleComplete} />
        <p className={`handwritten-signature ${doneSpeaking ? 'is-visible' : ''}`}>— Keshav</p>
        <div className="action-row"><PrimaryButton onClick={onRestart} variant="ivory">Experience It Again</PrimaryButton></div>
      </div>
    </div>
  )
}
