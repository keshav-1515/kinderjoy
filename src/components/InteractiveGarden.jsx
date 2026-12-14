import { useCallback, useState } from 'react'
import AnimatedButterfly from './AnimatedButterfly.jsx'
import { PeacockFeather } from './Decorations.jsx'
import KrishnaAvatar from './KrishnaAvatar.jsx'
import SpeechBubble from './SpeechBubble.jsx'
import { PrimaryButton } from './StoryControls.jsx'

const INTERACTIONS = {
  feather: {
    label: 'Peacock feather',
    line: 'The peacock feather caught a little golden light.',
    pose: 'wave',
  },
  lotus: {
    label: 'Lotus flower',
    line: 'A moonlit lotus opened gently on the water.',
    pose: 'wave',
  },
  flute: {
    label: 'Wooden flute',
    line: 'A quiet flute phrase drifted through the garden.',
    pose: 'flute',
  },
  butterfly: {
    label: 'Blue butterfly',
    line: 'The butterfly circled once, and Krishna followed it with a smile.',
    pose: 'butterfly',
  },
}

function LotusIcon() {
  return (
    <svg viewBox="0 0 80 64" aria-hidden="true">
      <path d="M40 54C22 51 14 39 17 24c11 2 19 8 23 18 4-10 12-16 23-18 3 15-5 27-23 30Z" />
      <path d="M40 45C28 35 27 21 40 8c13 13 12 27 0 37Z" />
      <path d="M15 55h50" />
    </svg>
  )
}

function FluteIcon() {
  return (
    <svg viewBox="0 0 80 52" aria-hidden="true">
      <path d="M10 39 68 13" />
      <path d="m65 9 7 9" />
      <circle cx="27" cy="31" r="2" /><circle cx="39" cy="26" r="2" /><circle cx="51" cy="21" r="2" />
    </svg>
  )
}

export default function InteractiveGarden({ onNext, onSparkle, audioEnabled, onFlute }) {
  const [active, setActive] = useState(null)
  const current = active ? INTERACTIONS[active] : null

  const activate = useCallback((key) => {
    setActive(key)
    onSparkle?.()
    if (key === 'flute' && audioEnabled) onFlute?.()
  }, [audioEnabled, onFlute, onSparkle])

  return (
    <div className={`scene-stage scene-stage--garden ${active ? `has-garden-${active}` : ''}`}>
      <div className="scene-stage__visual garden-visual">
        <KrishnaAvatar pose={current?.pose || 'wave'} animated showNotes={active === 'flute'} />
        <AnimatedButterfly mode={active === 'butterfly' ? 'world-a' : 'ambient'} />
        <div className="garden-lotus-bloom" aria-hidden="true"><LotusIcon /></div>
      </div>

      <div className="scene-stage__content garden-content">
        <SpeechBubble
          bubbleKey={`garden-${active || 'idle'}`}
          title="The garden is listening"
          lines={[current?.line || 'Touch anything that catches your eye. You can continue whenever you like.']}
        />

        <div className="garden-objects" role="group" aria-label="Interactive Vrindavan objects">
          <button type="button" aria-label="Peacock feather" className={`garden-object garden-object--feather ${active === 'feather' ? 'is-active' : ''}`} onClick={() => activate('feather')} aria-pressed={active === 'feather'}>
            <PeacockFeather /><span>Feather</span>
          </button>
          <button type="button" aria-label="Lotus flower" className={`garden-object garden-object--lotus ${active === 'lotus' ? 'is-active' : ''}`} onClick={() => activate('lotus')} aria-pressed={active === 'lotus'}>
            <LotusIcon /><span>Lotus</span>
          </button>
          <button type="button" aria-label="Wooden flute" className={`garden-object garden-object--flute ${active === 'flute' ? 'is-active' : ''}`} onClick={() => activate('flute')} aria-pressed={active === 'flute'}>
            <FluteIcon /><span>Flute</span>
          </button>
          <button type="button" aria-label="Blue butterfly" className={`garden-object garden-object--butterfly ${active === 'butterfly' ? 'is-active' : ''}`} onClick={() => activate('butterfly')} aria-pressed={active === 'butterfly'}>
            <AnimatedButterfly small /><span>Butterfly</span>
          </button>
        </div>

        <div className="action-row">
          <PrimaryButton onClick={onNext}>Continue the Journey</PrimaryButton>
        </div>
      </div>
    </div>
  )
}
