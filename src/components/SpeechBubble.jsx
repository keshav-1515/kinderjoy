import { useEffect, useMemo, useState } from 'react'

export default function SpeechBubble({
  title,
  lines = [],
  emphasisLineIndex = -1,
  bubbleKey,
  className = '',
  onComplete,
}) {
  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  // Build flat word tokens grouped by line so each word reveals smoothly
  const lineWords = useMemo(
    () => lines.map((line) => line.split(/\s+/).filter(Boolean)),
    [lines],
  )
  const totalWords = useMemo(
    () => lineWords.reduce((sum, words) => sum + words.length, 0),
    [lineWords],
  )

  const [revealedCount, setRevealedCount] = useState(
    reducedMotion ? totalWords : 0,
  )

  useEffect(() => {
    if (reducedMotion) {
      setRevealedCount(totalWords)
      onComplete?.()
      return undefined
    }

    setRevealedCount(0)
    let count = 0
    const timer = window.setInterval(() => {
      count += 1
      setRevealedCount(count)
      if (count >= totalWords) {
        window.clearInterval(timer)
        onComplete?.()
      }
    }, 68)

    return () => window.clearInterval(timer)
  }, [bubbleKey, totalWords, reducedMotion, onComplete])

  const isRevealing = revealedCount < totalWords

  const revealAllNow = () => {
    if (!isRevealing) return
    setRevealedCount(totalWords)
    onComplete?.()
  }

  let runningIndex = 0

  return (
    <div
      className={`speech ${isRevealing ? 'is-revealing' : 'is-complete'} ${className}`}
      onClick={revealAllNow}
    >
      <div className="speech__inner-border" aria-hidden="true" />
      {title && <h2 className="speech__title">{title}</h2>}
      <div className="speech__body">
        {lineWords.map((words, lIdx) => (
          <p
            key={lIdx}
            className={lIdx === emphasisLineIndex ? 'speech__emphasis' : undefined}
          >
            {words.map((word, wIdx) => {
              const idx = runningIndex
              runningIndex += 1
              const visible = idx < revealedCount
              return (
                <span
                  key={`${lIdx}-${wIdx}`}
                  className={`speech__word ${visible ? 'is-visible' : ''}`}
                >
                  {word}
                  {wIdx < words.length - 1 ? ' ' : ''}
                </span>
              )
            })}
          </p>
        ))}
      </div>
      {isRevealing && (
        <button
          type="button"
          className="speech__instant"
          onClick={(e) => {
            e.stopPropagation()
            revealAllNow()
          }}
        >
          Tap to reveal
        </button>
      )}
    </div>
  )
}
