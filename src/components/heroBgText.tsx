import { useId } from 'react'

export default function HeroBgText() {
  const gradientId = useId()

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none block h-auto w-4/5 select-none"
      viewBox="0 0 360 80"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <text
        x="180"
        y="75"
        textAnchor="middle"
        textLength="358"
        lengthAdjust="spacingAndGlyphs"
        fontFamily="Arial Black, Arial, sans-serif"
        fontWeight="800"
        fontSize="100"
        fill={`url(#${gradientId})`}
      >
        ASSAM
      </text>
    </svg>
  )
}
