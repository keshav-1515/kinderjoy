import { FluteNotes } from './Decorations.jsx'

const POSE_LABELS = {
  idle: 'Krishna smiling gently',
  wave: 'Krishna smiling and waving hello',
  flute: 'Krishna peacefully playing his flute',
  gift: 'Krishna cheerfully presenting the birthday surprise',
  surprised: 'Krishna showing a cute surprised expression',
  confused: 'Krishna tilting his head with a curious expression',
  butterfly: 'Krishna curiously watching a butterfly',
  origami: 'Krishna presenting the handmade origami butterfly',
  goodbye: 'Krishna smiling and waving goodbye',
  walk: 'Krishna walking through Vrindavan',
  reveal: 'Krishna opening his eyes beneath a tree',
}

export default function KrishnaAvatar({
  pose = 'idle',
  className = '',
  showOrigamiGlow = false,
  showGiftGlow = false,
  showNotes = false,
  animated = false,
  ariaHidden = false,
}) {
  const isPortrait = pose === 'idle'
  const isWalk = pose === 'walk'
  const spriteClass = isPortrait
    ? 'creation-character creation-character--portrait'
    : `creation-character creation-character--sheet creation-character--${pose} ${isWalk ? 'is-walking' : ''} ${animated ? 'is-animated-pose' : ''}`

  return (
    <div className={`krishna-stage krishna-stage--${pose} ${className}`} aria-hidden={ariaHidden || undefined}>
      <div className="krishna-aura" aria-hidden="true" />
      <div className="krishna-ground-shadow" aria-hidden="true" />
      {showNotes && <FluteNotes />}
      {(showGiftGlow || showOrigamiGlow) && (
        <div
          className={`hand-halo ${showGiftGlow ? 'hand-halo--gift' : 'hand-halo--origami'}`}
          aria-hidden="true"
        >
          <span className="hand-sparkle hand-sparkle--1" />
          <span className="hand-sparkle hand-sparkle--2" />
          <span className="hand-sparkle hand-sparkle--3" />
        </div>
      )}
      {isPortrait ? (
        <img
          className={spriteClass}
          src="./assets/creation/krishna.png"
          alt={POSE_LABELS[pose]}
          width={1024}
          height={1536}
          draggable="false"
        />
      ) : (
        <div className={spriteClass} role="img" aria-label={POSE_LABELS[pose] || 'Krishna'} />
      )}
    </div>
  )
}
