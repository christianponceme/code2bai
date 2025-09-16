export function AnimatedLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="aiGrad" x1="0%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#8A2BE2" />
          <stop offset="100%" stopColor="#00F2FE" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g>
        <path d="M20 110 L100 110 L85 85 L60 75 L35 85 Z" fill="#1A1A2E" />
        <path d="M60 75 C 68 60, 75 30, 85 10 L 92 15 C 82 35, 73 65, 62 76 Z" fill="#46C2CB" filter="url(#glow)" />
        <path d="M60 75 C 52 60, 52 35, 72 25 L 78 35 C 58 45, 57 65, 61 76 Z" fill="#F0F8FF" fillOpacity="0.9" />
        <path
          d="M60 75 C 40 60, 20 40, 30 15"
          fill="none"
          stroke="url(#aiGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="1 10"
          filter="url(#glow)"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="11" dur="1s" repeatCount="indefinite" />
        </path>
      </g>
    </svg>
  )
}
