/**
 * HeroIllustration
 * Abstract "developer at a laptop" scene rendered in flat vector shapes.
 * Built as inline SVG (no external assets) so it stays lightweight and
 * themeable via the same gradient used across the site.
 */
export default function HeroIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 480 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration of a developer coding on a laptop"
    >
      <defs>
        <linearGradient id="heroGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c63ff" />
          <stop offset="1" stopColor="#4cd6ff" />
        </linearGradient>
        <linearGradient id="heroGrad2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8f7bff" />
          <stop offset="1" stopColor="#6c63ff" />
        </linearGradient>
      </defs>

      {/* Ambient blob */}
      <ellipse cx="240" cy="230" rx="200" ry="170" fill="url(#heroGrad)" opacity="0.08" />

      {/* Orbit rings */}
      <g className="animate-spin-slow" style={{ transformOrigin: '240px 210px' }}>
        <circle cx="240" cy="210" r="165" stroke="#6c63ff" strokeOpacity="0.18" strokeDasharray="2 10" strokeWidth="2" />
      </g>

      {/* Desk */}
      <rect x="70" y="330" width="340" height="14" rx="7" fill="#1b1b33" />

      {/* Laptop base */}
      <g className="animate-float">
        <path d="M130 328 L350 328 L336 300 L144 300 Z" fill="#1b1b33" stroke="#242445" />
        <rect x="146" y="150" width="188" height="150" rx="10" fill="#111120" stroke="#2c2c55" strokeWidth="2" />
        <rect x="158" y="164" width="164" height="122" rx="4" fill="#0c0c18" />

        {/* Code lines on screen */}
        <rect x="170" y="178" width="60" height="6" rx="3" fill="url(#heroGrad)" />
        <rect x="170" y="192" width="100" height="6" rx="3" fill="#3a3a63" />
        <rect x="182" y="206" width="80" height="6" rx="3" fill="#3a3a63" />
        <rect x="182" y="220" width="60" height="6" rx="3" fill="url(#heroGrad2)" />
        <rect x="170" y="234" width="120" height="6" rx="3" fill="#3a3a63" />
        <rect x="170" y="248" width="70" height="6" rx="3" fill="url(#heroGrad)" />
        <rect x="182" y="262" width="90" height="6" rx="3" fill="#3a3a63" />
      </g>

      {/* Floating tech tags */}
      <g className="animate-float-slow">
        <rect x="60" y="120" width="86" height="34" rx="17" fill="#15152a" stroke="#6c63ff" strokeOpacity="0.5" />
        <text x="103" y="142" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" fill="#edeef7">
          {'</>'}
        </text>
      </g>
      <g className="animate-float" style={{ animationDelay: '1.4s' }}>
        <rect x="332" y="90" width="96" height="34" rx="17" fill="#15152a" stroke="#4cd6ff" strokeOpacity="0.5" />
        <text x="380" y="112" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#edeef7">
          React JS
        </text>
      </g>
      <g className="animate-float-slow" style={{ animationDelay: '0.6s' }}>
        <rect x="342" y="200" width="80" height="34" rx="17" fill="#15152a" stroke="#ff6b9d" strokeOpacity="0.5" />
        <text x="382" y="222" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#edeef7">
          Python
        </text>
      </g>

      {/* Person silhouette */}
      <g>
        <circle cx="240" cy="200" r="0" />
        <path
          d="M188 328 C188 268 210 246 240 246 C270 246 292 268 292 328 Z"
          fill="url(#heroGrad2)"
          opacity="0.9"
        />
        <circle cx="240" cy="222" r="26" fill="#ffce9e" />
        <path d="M214 214 C214 196 264 196 266 214 C266 202 254 190 240 190 C226 190 214 200 214 214 Z" fill="#2a2036" />
      </g>

      {/* Small stars */}
      <circle cx="90" cy="70" r="3" fill="#6c63ff" className="animate-blink" />
      <circle cx="420" cy="60" r="2.5" fill="#4cd6ff" className="animate-blink" style={{ animationDelay: '0.5s' }} />
      <circle cx="430" cy="260" r="2.5" fill="#ff6b9d" className="animate-blink" style={{ animationDelay: '1s' }} />
    </svg>
  );
}
