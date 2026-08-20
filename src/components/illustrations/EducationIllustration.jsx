/**
 * EducationIllustration
 * A graduation cap above an open book with floating academic icons,
 * representing formal learning and coursework.
 */
export default function EducationIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 380 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration representing learning and graduation"
    >
      <defs>
        <linearGradient id="eduGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c63ff" />
          <stop offset="1" stopColor="#4cd6ff" />
        </linearGradient>
      </defs>

      <ellipse cx="190" cy="170" rx="170" ry="140" fill="url(#eduGrad)" opacity="0.06" />

      {/* Open book base */}
      <path d="M90 230 L190 210 L190 150 L90 168 Z" fill="#15152a" stroke="#2c2c55" strokeWidth="2" />
      <path d="M290 230 L190 210 L190 150 L290 168 Z" fill="#111120" stroke="#2c2c55" strokeWidth="2" />

      {/* Graduation cap floating above */}
      <g className="animate-float">
        <path d="M190 100 L110 130 L190 160 L270 130 Z" fill="url(#eduGrad)" />
        <path d="M190 160 L190 178" stroke="#4cd6ff" strokeWidth="3" />
        <circle cx="190" cy="182" r="5" fill="#ff6b9d" />
        <path d="M140 138 L140 165 C140 178 240 178 240 165 L240 138" stroke="#2c2c55" strokeWidth="3" fill="none" />
      </g>

      {/* Floating academic chips: DSA, DBMS, OS, CN, AI */}
      {[
        { x: 55, y: 90, label: 'DSA' },
        { x: 305, y: 95, label: 'DBMS' },
        { x: 40, y: 200, label: 'OS' },
        { x: 320, y: 210, label: 'AI' },
      ].map((t, i) => (
        <g key={t.label} className="animate-float-slow" style={{ animationDelay: `${i * 0.4}s` }}>
          <rect x={t.x - 30} y={t.y - 15} width="60" height="30" rx="15" fill="#15152a" stroke="#6c63ff" strokeOpacity="0.5" />
          <text x={t.x} y={t.y + 5} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#edeef7">
            {t.label}
          </text>
        </g>
      ))}

      <circle cx="190" cy="60" r="3" fill="#ff6b9d" className="animate-blink" />
    </svg>
  );
}
