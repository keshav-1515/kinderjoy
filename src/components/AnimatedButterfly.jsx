export default function AnimatedButterfly({
  mode = 'ambient',
  small = false,
  className = '',
}) {
  if (small) {
    return (
      <svg className={`butterfly-mark ${className}`} viewBox="0 0 64 52" aria-hidden="true">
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
    <div className={`living-butterfly living-butterfly--${mode} ${className}`} aria-hidden="true">
      {/* Subtle golden stardust trail */}
      <span className="butterfly-dust butterfly-dust--1" />
      <span className="butterfly-dust butterfly-dust--2" />
      <span className="butterfly-dust butterfly-dust--3" />
      <span className="butterfly-dust butterfly-dust--4" />
      <svg className="living-butterfly__svg" viewBox="0 0 96 76">
        <defs>
          <linearGradient id="bfWing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#46d4de" />
            <stop offset="55%" stopColor="#0e8c96" />
            <stop offset="100%" stopColor="#123B70" />
          </linearGradient>
        </defs>
        <g className="living-butterfly__wings">
          {/* Upper wings */}
          <path
            d="M48 37 C34 6 6 10 14 34 C19 48 34 50 48 42 Z"
            fill="url(#bfWing)"
            stroke="#F4D77C"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M48 37 C62 6 90 10 82 34 C77 48 62 50 48 42 Z"
            fill="url(#bfWing)"
            stroke="#F4D77C"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Lower wings */}
          <path
            d="M47 42 C32 43 22 52 27 63 C32 72 43 65 48 48 Z"
            fill="#14808c"
            stroke="#F4D77C"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M49 42 C64 43 74 52 69 63 C64 72 53 65 48 48 Z"
            fill="#14808c"
            stroke="#F4D77C"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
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
