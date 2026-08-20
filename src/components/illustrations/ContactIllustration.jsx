/**
 * ContactIllustration
 * A friendly envelope + chat bubble scene with a paper plane in motion,
 * inviting the visitor to reach out.
 */
export default function ContactIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 380 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration representing communication and getting in touch"
    >
      <defs>
        <linearGradient id="contactGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c63ff" />
          <stop offset="1" stopColor="#4cd6ff" />
        </linearGradient>
      </defs>

      <ellipse cx="190" cy="150" rx="170" ry="130" fill="url(#contactGrad)" opacity="0.06" />

      {/* Envelope */}
      <g className="animate-float">
        <rect x="90" y="110" width="180" height="120" rx="12" fill="#111120" stroke="#2c2c55" strokeWidth="2" />
        <path d="M90 118 L180 190 L270 118" stroke="url(#contactGrad)" strokeWidth="3" fill="none" />
      </g>

      {/* Chat bubble */}
      <g className="animate-float-slow" style={{ animationDelay: '0.5s' }}>
        <rect x="220" y="60" width="100" height="54" rx="18" fill="#15152a" stroke="#4cd6ff" strokeOpacity="0.5" strokeWidth="2" />
        <path d="M245 114 L235 132 L258 114 Z" fill="#15152a" stroke="#4cd6ff" strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="245" cy="87" r="4" fill="#6c63ff" />
        <circle cx="270" cy="87" r="4" fill="#4cd6ff" />
        <circle cx="295" cy="87" r="4" fill="#ff6b9d" />
      </g>

      {/* Paper plane */}
      <g className="animate-float" style={{ animationDelay: '0.2s' }}>
        <path d="M40 90 L110 70 L70 100 L82 118 Z" fill="url(#contactGrad)" />
      </g>

      <circle cx="330" cy="200" r="3" fill="#ff6b9d" className="animate-blink" />
      <circle cx="60" cy="220" r="2.5" fill="#6c63ff" className="animate-blink" style={{ animationDelay: '0.7s' }} />
    </svg>
  );
}
