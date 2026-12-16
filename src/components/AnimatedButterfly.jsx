import { useId } from 'react'

const PALETTES = {
  default: ['#46d4de', '#0e8c96', '#123B70', '#14808c'],
  yellow: ['#fffbe4', '#F9E79F', '#d7aa3d', '#edc85c'],
  'pastel-blue': ['#e4f6ff', '#91cfe9', '#5d8fc8', '#78b7dc'],
  lavender: ['#f2e9ff', '#c8a6ea', '#8870bd', '#aa8bd2'],
  white: ['#ffffff', '#e5eef4', '#aebfce', '#d3e0e8'],
  pink: ['#fff0f5', '#efb3c6', '#c87394', '#df96ae'],
  turquoise: ['#e6ffff', '#54d8d0', '#128f94', '#39b9b4'],
  emerald: ['#efffe8', '#75cf86', '#237a51', '#4ea96f'],
  gold: ['#fff7cf', '#f4cc56', '#b97813', '#e6ad2f'],
}

const WING_SHAPES = {
  default: {
    upperLeft: 'M48 37 C34 6 6 10 14 34 C19 48 34 50 48 42 Z',
    upperRight: 'M48 37 C62 6 90 10 82 34 C77 48 62 50 48 42 Z',
    lowerLeft: 'M47 42 C32 43 22 52 27 63 C32 72 43 65 48 48 Z',
    lowerRight: 'M49 42 C64 43 74 52 69 63 C64 72 53 65 48 48 Z',
  },
  swallowtail: {
    upperLeft: 'M48 38 C37 4 7 5 10 31 C12 47 31 52 48 43 Z',
    upperRight: 'M48 38 C59 4 89 5 86 31 C84 47 65 52 48 43 Z',
    lowerLeft: 'M47 42 C30 42 19 52 25 63 L20 73 L35 65 C42 63 46 54 48 48 Z',
    lowerRight: 'M49 42 C66 42 77 52 71 63 L76 73 L61 65 C54 63 50 54 48 48 Z',
  },
  morpho: {
    upperLeft: 'M48 39 C42 8 16 2 8 20 C1 38 22 53 48 44 Z',
    upperRight: 'M48 39 C54 8 80 2 88 20 C95 38 74 53 48 44 Z',
    lowerLeft: 'M47 43 C30 44 20 52 24 62 C29 69 42 62 48 49 Z',
    lowerRight: 'M49 43 C66 44 76 52 72 62 C67 69 54 62 48 49 Z',
  },
  lavender: {
    upperLeft: 'M48 38 C35 8 10 9 12 30 C13 40 22 43 27 49 C35 51 43 47 48 43 Z',
    upperRight: 'M48 38 C61 8 86 9 84 30 C83 40 74 43 69 49 C61 51 53 47 48 43 Z',
    lowerLeft: 'M47 43 C34 42 22 49 25 60 C28 68 39 69 48 49 Z',
    lowerRight: 'M49 43 C62 42 74 49 71 60 C68 68 57 69 48 49 Z',
  },
  pearl: {
    upperLeft: 'M48 38 C37 11 18 7 9 22 C8 38 25 49 48 43 Z',
    upperRight: 'M48 38 C59 11 78 7 87 22 C88 38 71 49 48 43 Z',
    lowerLeft: 'M47 42 C35 43 24 51 28 63 C35 66 44 59 48 48 Z',
    lowerRight: 'M49 42 C61 43 72 51 68 63 C61 66 52 59 48 48 Z',
  },
  rose: {
    upperLeft: 'M48 38 C31 9 8 15 13 35 C17 48 34 49 48 43 Z',
    upperRight: 'M48 38 C65 9 88 15 83 35 C79 48 62 49 48 43 Z',
    lowerLeft: 'M47 43 C30 42 18 53 27 65 C37 69 45 58 48 49 Z',
    lowerRight: 'M49 43 C66 42 78 53 69 65 C59 69 51 58 48 49 Z',
  },
  golden: {
    upperLeft: 'M48 38 C38 6 14 5 11 27 C9 42 27 50 48 43 Z',
    upperRight: 'M48 38 C58 6 82 5 85 27 C87 42 69 50 48 43 Z',
    lowerLeft: 'M47 42 C32 43 20 55 28 66 L39 61 C44 57 47 52 48 48 Z',
    lowerRight: 'M49 42 C64 43 76 55 68 66 L57 61 C52 57 49 52 48 48 Z',
  },
}

export default function AnimatedButterfly({
  mode = 'ambient',
  small = false,
  className = '',
  tone,
  variant = 'default',
  onAnimationEnd,
}) {
  const localId = useId().replaceAll(':', '')
  const resolvedTone = tone || ((mode === 'cloud-guide' || mode === 'shoulder') ? 'yellow' : 'default')
  const palette = PALETTES[resolvedTone] || PALETTES.default
  const wings = WING_SHAPES[variant] || WING_SHAPES.default
  const wingGradientId = `bf-wing-${localId}`

  if (small) {
    return (
      <svg className={`butterfly-mark butterfly-mark--${resolvedTone} ${className}`} viewBox="0 0 64 52" aria-hidden="true">
        <g className="butterfly-wings">
          <path d="M32 26C23 7 6 9 11 25c3 9 12 10 21 5Z" />
          <path d="M32 26C41 7 58 9 53 25c-3 9-12 10-21 5Z" />
          <path d="M31 29c-9 1-15 6-12 12 3 6 11 2 14-8Z" />
          <path d="M33 29c9 1 15 6 12 12-3 6-11 2-14-8Z" />
        </g>
        <path className="butterfly-body" d="M32 19c2 0 3 6 1.5 17h-3C29 25 30 19 32 19Z" />
        <path className="butterfly-antenna" d="M31 20c-3-5-7-5-9-3M33 20c3-5 7-5 9-3" />
      </svg>
    )
  }

  return (
    <div className={`living-butterfly living-butterfly--${mode} living-butterfly--variant-${variant} ${className}`} aria-hidden="true" onAnimationEnd={onAnimationEnd}>
      {/* Subtle golden stardust trail */}
      <span className="butterfly-dust butterfly-dust--1" />
      <span className="butterfly-dust butterfly-dust--2" />
      <span className="butterfly-dust butterfly-dust--3" />
      <span className="butterfly-dust butterfly-dust--4" />
      <svg className="living-butterfly__svg" viewBox="0 0 96 76">
        <defs>
          <linearGradient id={wingGradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette[0]} />
            <stop offset="55%" stopColor={palette[1]} />
            <stop offset="100%" stopColor={palette[2]} />
          </linearGradient>
        </defs>
        <g className="living-butterfly__wings">
          {/* Upper wings */}
          <path
            d={wings.upperLeft}
            fill={`url(#${wingGradientId})`}
            stroke="#F4D77C"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d={wings.upperRight}
            fill={`url(#${wingGradientId})`}
            stroke="#F4D77C"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Lower wings */}
          <path
            d={wings.lowerLeft}
            fill={palette[3]}
            stroke="#F4D77C"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d={wings.lowerRight}
            fill={palette[3]}
            stroke="#F4D77C"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path className="living-butterfly__vein" d="M47 39 19 21M47 42 24 36M47 45 32 59M49 39l28-18M49 42l23-6M49 45l15 14" />
          {/* Delicate golden wing eye spots */}
          <circle cx="28" cy="27" r="3" fill="#FFF4DB" fillOpacity="0.82" />
          <circle cx="68" cy="27" r="3" fill="#FFF4DB" fillOpacity="0.82" />
          <circle cx="34" cy="54" r="2" fill="#F4D77C" fillOpacity="0.82" />
          <circle cx="62" cy="54" r="2" fill="#F4D77C" fillOpacity="0.82" />
        </g>
        <path d="M48 26 C50.6 26 51.4 34 49.5 52 H46.5 C44.6 34 45.4 26 48 26 Z" fill="#0e2240" stroke="#F4D77C" strokeWidth="1.1" />
        <path d="M47 27 C42 18 36 18 33 22 M49 27 C54 18 60 18 63 22" fill="none" stroke="#F4D77C" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </div>
  )
}
