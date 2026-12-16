import AnimatedButterfly from './AnimatedButterfly.jsx'

function FluteControlIcon() {
  return (
    <svg className="flute-icon" viewBox="0 0 64 30" aria-hidden="true">
      <path d="M8 21 53 8" />
      <path d="M51 6 57 11" />
      <circle cx="22" cy="17" r="1.4" />
      <circle cx="30" cy="14.6" r="1.4" />
      <circle cx="38" cy="12.2" r="1.4" />
      <circle cx="45" cy="10.2" r="1.4" />
      <path d="M10 20c-4.5-1-6.5 1.8-5.5 4.4 3.5 1.6 6.2-.2 7.8-2.8" />
    </svg>
  )
}

export function PrimaryButton({
  children,
  onClick,
  variant = 'gold',
  className = '',
  highlight = false,
  type = 'button',
  disabled = false,
}) {
  return (
    <button
      className={`story-btn story-btn--${variant} ${highlight ? 'is-highlighted' : ''} ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      <span>{children}</span>
      <svg viewBox="0 0 28 18" aria-hidden="true">
        <path d="M2 9h21M17 3l6 6-6 6" />
      </svg>
    </button>
  )
}

export function UtilityBar({
  scene,
  totalScenes,
  audioEnabled,
  onToggleAudio,
  onReturnHome,
}) {
  return (
    <header className="utility-bar">
      <button
        className="brand-mark"
        type="button"
        onClick={onReturnHome}
        aria-label="Return to the opening scene"
      >
        <AnimatedButterfly small />
        <span className="brand-mark__text">A Little Surprise</span>
      </button>

      <div className="utility-bar__right">
        <div
          className="lotus-progress"
          role="group"
          aria-label={`Story progress: scene ${scene + 1} of ${totalScenes}`}
        >
          {Array.from({ length: totalScenes }, (_, idx) => {
            const state =
              idx === scene ? 'is-current' : idx < scene ? 'is-past' : 'is-upcoming'
            return (
              <span key={idx} className={`lotus-dot ${state}`} aria-hidden="true" />
            )
          })}
        </div>

        <button
          className={`audio-control ${audioEnabled ? 'is-playing' : ''}`}
          type="button"
          onClick={onToggleAudio}
          aria-label={audioEnabled ? 'Pause peaceful flute music' : 'Play peaceful flute music'}
        >
          <FluteControlIcon />
          <span className="audio-control__label">
            {audioEnabled ? 'Flute On' : 'Flute Off'}
          </span>
        </button>
      </div>
    </header>
  )
}
