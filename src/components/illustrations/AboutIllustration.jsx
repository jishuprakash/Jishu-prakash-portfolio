/**
 * AboutIllustration
 * Represents creativity + AI + software: an open book merging into a
 * neural-network style node graph, echoing the "sketching + AI" bio.
 */
export default function AboutIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 420 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration representing creativity, AI and software development"
    >
      <defs>
        <linearGradient id="aboutGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c63ff" />
          <stop offset="1" stopColor="#4cd6ff" />
        </linearGradient>
      </defs>

      <ellipse cx="210" cy="190" rx="180" ry="150" fill="url(#aboutGrad)" opacity="0.07" />

      {/* Open book */}
      <g className="animate-float">
        <path d="M90 260 L210 236 L210 150 L90 174 Z" fill="#15152a" stroke="#2c2c55" strokeWidth="2" />
        <path d="M330 260 L210 236 L210 150 L330 174 Z" fill="#111120" stroke="#2c2c55" strokeWidth="2" />
        <path d="M105 186 L200 168" stroke="#3a3a63" strokeWidth="3" strokeLinecap="round" />
        <path d="M105 202 L200 184" stroke="#3a3a63" strokeWidth="3" strokeLinecap="round" />
        <path d="M105 218 L190 200" stroke="#3a3a63" strokeWidth="3" strokeLinecap="round" />
        <path d="M220 168 L315 186" stroke="url(#aboutGrad)" strokeWidth="3" strokeLinecap="round" />
        <path d="M220 184 L315 202" stroke="#3a3a63" strokeWidth="3" strokeLinecap="round" />
        <path d="M220 200 L305 218" stroke="#3a3a63" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Neural network nodes rising from the book */}
      <g className="animate-float-slow" style={{ animationDelay: '0.4s' }}>
        <line x1="210" y1="150" x2="150" y2="90" stroke="#6c63ff" strokeOpacity="0.5" strokeWidth="2" />
        <line x1="210" y1="150" x2="210" y2="70" stroke="#4cd6ff" strokeOpacity="0.5" strokeWidth="2" />
        <line x1="210" y1="150" x2="270" y2="90" stroke="#6c63ff" strokeOpacity="0.5" strokeWidth="2" />
        <line x1="150" y1="90" x2="210" y2="70" stroke="#3a3a63" strokeWidth="1.5" />
        <line x1="270" y1="90" x2="210" y2="70" stroke="#3a3a63" strokeWidth="1.5" />

        <circle cx="150" cy="90" r="12" fill="#111120" stroke="#6c63ff" strokeWidth="2" />
        <circle cx="210" cy="70" r="14" fill="url(#aboutGrad)" />
        <circle cx="270" cy="90" r="12" fill="#111120" stroke="#4cd6ff" strokeWidth="2" />
      </g>

      {/* Pencil (sketching hobby nod) */}
      <g className="animate-float" style={{ animationDelay: '0.8s' }}>
        <rect x="300" y="250" width="14" height="90" rx="6" fill="#ffce9e" transform="rotate(28 300 250)" />
        <path d="M330 300 L345 315 L332 328 Z" fill="#ff6b9d" transform="rotate(28 300 250)" />
      </g>

      <circle cx="60" cy="300" r="3" fill="#6c63ff" className="animate-blink" />
      <circle cx="360" cy="120" r="2.5" fill="#ff6b9d" className="animate-blink" style={{ animationDelay: '0.6s' }} />
    </svg>
  );
}
