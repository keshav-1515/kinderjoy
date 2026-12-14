export function JharokhaFiligree() {
  return (
    <div className="jharokha-frame" aria-hidden="true">
      <svg className="jharokha-corner jharokha-corner--tl" viewBox="0 0 96 96">
        <path
          d="M8 88 V32 C8 18 18 8 32 8 H88 M16 64 V34 C16 24 24 16 34 16 H64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M24 24 C29 19 36 19 40 24 C36 29 29 29 24 24 Z"
          fill="currentColor"
          fillOpacity="0.24"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="16" cy="16" r="2.6" fill="currentColor" />
      </svg>
      <svg className="jharokha-corner jharokha-corner--tr" viewBox="0 0 96 96">
        <path
          d="M8 88 V32 C8 18 18 8 32 8 H88 M16 64 V34 C16 24 24 16 34 16 H64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M24 24 C29 19 36 19 40 24 C36 29 29 29 24 24 Z"
          fill="currentColor"
          fillOpacity="0.24"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="16" cy="16" r="2.6" fill="currentColor" />
      </svg>
      <svg className="jharokha-corner jharokha-corner--bl" viewBox="0 0 96 96">
        <path
          d="M8 88 V32 C8 18 18 8 32 8 H88 M16 64 V34 C16 24 24 16 34 16 H64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="16" cy="16" r="2.4" fill="currentColor" />
      </svg>
      <svg className="jharokha-corner jharokha-corner--br" viewBox="0 0 96 96">
        <path
          d="M8 88 V32 C8 18 18 8 32 8 H88 M16 64 V34 C16 24 24 16 34 16 H64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="16" cy="16" r="2.4" fill="currentColor" />
      </svg>
    </div>
  )
}

export function PeacockFeather({ className = '' }) {
  return (
    <svg className={`peacock-feather ${className}`} viewBox="0 0 90 160" aria-hidden="true">
      <defs>
        <radialGradient id="eyeBlue" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#071426" />
          <stop offset="48%" stopColor="#123B70" />
          <stop offset="76%" stopColor="#2BB3BD" />
          <stop offset="100%" stopColor="#D4AF37" />
        </radialGradient>
        <linearGradient id="barbGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0e8c7f" />
          <stop offset="100%" stopColor="#005259" />
        </linearGradient>
      </defs>
      {/* Shaft */}
      <path d="M45 154 Q46 88 45 20" fill="none" stroke="#f4d77c" strokeWidth="2.2" strokeLinecap="round" />
      {/* Outer emerald barbs */}
      <path
        d="M45 14 C22 18 10 42 15 66 C19 85 32 98 45 106 C58 98 71 85 75 66 C80 42 68 18 45 14 Z"
        fill="url(#barbGreen)"
        fillOpacity="0.92"
        stroke="#D4AF37"
        strokeWidth="1.1"
      />
      {/* Delicate golden feather wisps */}
      <g stroke="#f4d77c" strokeOpacity="0.6" strokeWidth="1" fill="none">
        <path d="M45 86 C32 80 22 72 16 62" />
        <path d="M45 72 C31 66 20 56 16 45" />
        <path d="M45 86 C58 80 68 72 74 62" />
        <path d="M45 72 C59 66 70 56 74 45" />
        <path d="M45 120 C38 117 34 114 30 109" />
        <path d="M45 120 C52 117 56 114 60 109" />
      </g>
      {/* Golden-bronze inner halo */}
      <ellipse cx="45" cy="48" rx="19" ry="23" fill="#D4AF37" fillOpacity="0.88" />
      {/* Peacock eye */}
      <ellipse cx="45" cy="46" rx="13" ry="16" fill="url(#eyeBlue)" />
      {/* Deep heart-notch of eye */}
      <path d="M45 36 C39 36 36 42 38 48 C40 53 45 56 45 56 C45 56 50 53 52 48 C54 42 51 36 45 36 Z" fill="#071426" />
      <ellipse cx="41" cy="41" rx="2.4" ry="1.6" fill="#FFF4DB" fillOpacity="0.8" />
    </svg>
  )
}

export function DriftingClouds() {
  return (
    <div className="drifting-clouds" aria-hidden="true">
      <svg className="cloud cloud--one" viewBox="0 0 280 76">
        <path
          d="M26 56 H248 C260 56 266 44 256 37 C248 31 236 33 230 37 C225 22 204 14 185 21 C174 8 148 5 132 16 C116 11 94 18 86 32 C72 26 54 31 48 42 C36 41 20 46 26 56 Z"
          fill="currentColor"
        />
      </svg>
      <svg className="cloud cloud--two" viewBox="0 0 240 64">
        <path
          d="M20 48 H212 C222 48 228 38 218 32 C210 27 200 29 194 33 C188 18 168 12 150 20 C138 10 114 10 101 21 C85 18 68 24 62 36 C48 33 30 37 20 48 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  )
}

export function RiverEffects() {
  return (
    <div className="river-effects" aria-hidden="true">
      <div className="river-shimmer">
        <span />
        <span />
        <span />
      </div>
      {/* Subtle floating lotus bobbing on the open water */}
      <svg className="floating-lotus" viewBox="0 0 72 44">
        <ellipse cx="36" cy="34" rx="28" ry="6" fill="#0d5b54" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1" />
        <path d="M36 31 C26 29 18 22 20 14 C27 17 32 23 36 31 Z" fill="#E9A5B5" />
        <path d="M36 31 C46 29 54 22 52 14 C45 17 40 23 36 31 Z" fill="#E9A5B5" />
        <path d="M36 31 C29 24 27 14 31 8 C34 14 36 22 36 31 Z" fill="#f3bfd0" />
        <path d="M36 31 C43 24 45 14 41 8 C38 14 36 22 36 31 Z" fill="#f3bfd0" />
        <path d="M36 31 C32 21 33 11 36 5 C39 11 40 21 36 31 Z" fill="#FFF4DB" />
      </svg>
    </div>
  )
}

export function FluteNotes() {
  return (
    <div className="flute-notes" aria-hidden="true">
      <svg className="note note--1" viewBox="0 0 24 24">
        <path d="M9 17V5l10-2v10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="6.5" cy="17.5" r="2.8" fill="currentColor" />
        <circle cx="16.5" cy="13.5" r="2.6" fill="currentColor" />
      </svg>
      <svg className="note note--2" viewBox="0 0 24 24">
        <path d="M10 18V5c3 1 6 3 7 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="7.5" cy="18" r="2.8" fill="currentColor" />
      </svg>
      <svg className="note note--3" viewBox="0 0 24 24">
        <path d="M9 17V5l10-2v10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="6.5" cy="17.5" r="2.6" fill="currentColor" />
        <circle cx="16.5" cy="13.5" r="2.4" fill="currentColor" />
      </svg>
    </div>
  )
}

export function OrigamiButterfly({ className = '' }) {
  return (
    <svg
      className={`origami-butterfly ${className}`}
      viewBox="0 0 110 92"
      role="img"
      aria-label="A delicate handmade blue origami butterfly"
    >
      <defs>
        <linearGradient id="origamiTopL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6ce0ea" />
          <stop offset="100%" stopColor="#1b8ea0" />
        </linearGradient>
        <linearGradient id="origamiTopR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ee8f0" />
          <stop offset="100%" stopColor="#167b8d" />
        </linearGradient>
      </defs>
      {/* Left folded paper wing */}
      <g className="origami-wing origami-wing--left">
        <polygon points="55,48 14,16 10,45 55,48" fill="url(#origamiTopL)" stroke="#FFF4DB" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="55,48 10,45 26,61 55,48" fill="#136a7a" stroke="#FFF4DB" strokeWidth="1.1" strokeLinejoin="round" />
        <polygon points="55,48 26,61 32,79 55,54" fill="#1e8fa3" stroke="#FFF4DB" strokeWidth="1.1" strokeLinejoin="round" />
        <line x1="55" y1="48" x2="12" y2="30" stroke="#F4D77C" strokeWidth="0.9" strokeOpacity="0.7" />
      </g>
      {/* Right folded paper wing */}
      <g className="origami-wing origami-wing--right">
        <polygon points="55,48 96,16 100,45 55,48" fill="url(#origamiTopR)" stroke="#FFF4DB" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="55,48 100,45 84,61 55,48" fill="#136a7a" stroke="#FFF4DB" strokeWidth="1.1" strokeLinejoin="round" />
        <polygon points="55,48 84,61 78,79 55,54" fill="#1e8fa3" stroke="#FFF4DB" strokeWidth="1.1" strokeLinejoin="round" />
        <line x1="55" y1="48" x2="98" y2="30" stroke="#F4D77C" strokeWidth="0.9" strokeOpacity="0.7" />
      </g>
      {/* Center fold crease */}
      <polygon points="55,34 52,48 55,66 58,48" fill="#FFF4DB" stroke="#D4AF37" strokeWidth="1" />
    </svg>
  )
}

export function KinderJoyReveal({ opened }) {
  return (
    <div className={`kinder-reveal ${opened ? 'is-opened' : ''}`} aria-hidden="true">
      <div className="kinder-reveal__glow" />
      <svg className="kinder-reveal__egg" viewBox="0 0 110 132">
        {/* Inner golden treat glow when slightly cracked open */}
        <ellipse cx="55" cy="70" rx="26" ry="18" fill="#ffe694" fillOpacity={opened ? '0.92' : '0'} />
        {/* Bottom red/cream half */}
        <path
          d="M23 70 C23 102 37 118 55 118 C73 118 87 102 87 70 Z"
          fill="#e24334"
          stroke="#FFF4DB"
          strokeWidth="2.4"
        />
        <path
          d="M27 72 Q55 82 83 72"
          fill="none"
          stroke="#FFF4DB"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Top white half (lifts softly when opened) */}
        <g className="kinder-reveal__cap">
          <path
            d="M23 68 C23 36 37 18 55 18 C73 18 87 36 87 68 Q55 76 23 68 Z"
            fill="#FFF4DB"
            stroke="#D4AF37"
            strokeWidth="2"
          />
          <path
            d="M33 44 Q43 26 54 25"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <circle cx="55" cy="54" r="6" fill="#e24334" fillOpacity="0.88" />
        </g>
      </svg>
    </div>
  )
}

export function GiftBoxSurprise() {
  return (
    <div className="gift-surprise" role="group" aria-label="An ornate gift box with a handmade origami butterfly beside it">
      <svg className="gift-box" viewBox="0 0 136 124">
        <defs>
          <linearGradient id="boxBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d85d72" />
            <stop offset="100%" stopColor="#9e2f4b" />
          </linearGradient>
        </defs>
        {/* Warm glow from inside the slightly open box */}
        <ellipse cx="68" cy="54" rx="44" ry="12" fill="#F4D77C" fillOpacity="0.48" />
        {/* Box body */}
        <rect x="24" y="54" width="88" height="54" rx="6" fill="url(#boxBody)" stroke="#F4D77C" strokeWidth="2.5" />
        {/* Vertical gold & pink ribbon */}
        <rect x="59" y="54" width="18" height="54" fill="#F4D77C" fillOpacity="0.92" />
        <rect x="64" y="54" width="8" height="54" fill="#E9A5B5" />
        {/* Slightly lifted lid */}
        <g className="gift-box__lid">
          <rect x="16" y="34" width="104" height="22" rx="5" fill="#E9A5B5" stroke="#F4D77C" strokeWidth="2.5" />
          <rect x="59" y="34" width="18" height="22" fill="#F4D77C" />
          <path
            d="M68 34 C50 32 41 20 47 13 C53 6 65 17 68 34 M68 34 C86 32 95 20 89 13 C83 6 71 17 68 34"
            fill="none"
            stroke="#F4D77C"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="5"
          />
        </g>
      </svg>
      <OrigamiButterfly className="origami-butterfly--beside-box" />
    </div>
  )
}
