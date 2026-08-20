/**
 * ProjectsIllustration
 * A browser window with building blocks stacking into place, representing
 * assembling products from components.
 */
export default function ProjectsIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration of building and assembling a software product"
    >
      <defs>
        <linearGradient id="projGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c63ff" />
          <stop offset="1" stopColor="#4cd6ff" />
        </linearGradient>
      </defs>

      <ellipse cx="200" cy="170" rx="180" ry="150" fill="url(#projGrad)" opacity="0.06" />

      {/* Browser window */}
      <g className="animate-float">
        <rect x="60" y="70" width="280" height="190" rx="14" fill="#111120" stroke="#2c2c55" strokeWidth="2" />
        <rect x="60" y="70" width="280" height="30" rx="14" fill="#15152a" />
        <circle cx="78" cy="85" r="4" fill="#ff6b9d" />
        <circle cx="94" cy="85" r="4" fill="#ffce9e" />
        <circle cx="110" cy="85" r="4" fill="#4cd6ff" />

        {/* Building blocks inside */}
        <rect x="84" y="120" width="70" height="50" rx="8" fill="url(#projGrad)" opacity="0.85" />
        <rect x="164" y="140" width="70" height="70" rx="8" fill="#1b1b33" stroke="#3a3a63" strokeWidth="2" />
        <rect x="244" y="115" width="70" height="95" rx="8" fill="#15152a" stroke="#6c63ff" strokeOpacity="0.6" strokeWidth="2" />
        <rect x="84" y="180" width="70" height="30" rx="6" fill="#1b1b33" />
      </g>

      {/* Floating blocks being placed */}
      <g className="animate-float-slow" style={{ animationDelay: '0.4s' }}>
        <rect x="30" y="200" width="46" height="46" rx="8" fill="#15152a" stroke="#4cd6ff" strokeWidth="2" transform="rotate(-8 53 223)" />
      </g>
      <g className="animate-float" style={{ animationDelay: '0.9s' }}>
        <rect x="330" y="200" width="46" height="46" rx="8" fill="#15152a" stroke="#ff6b9d" strokeWidth="2" transform="rotate(10 353 223)" />
      </g>

      {/* Rocket / deploy nod */}
      <g className="animate-float" style={{ animationDelay: '0.3s' }}>
        <path d="M200 260 L212 296 L200 288 L188 296 Z" fill="url(#projGrad)" />
        <circle cx="200" cy="270" r="14" fill="#15152a" stroke="url(#projGrad)" strokeWidth="2" />
      </g>

      <circle cx="60" cy="60" r="3" fill="#6c63ff" className="animate-blink" />
      <circle cx="345" cy="70" r="2.5" fill="#4cd6ff" className="animate-blink" style={{ animationDelay: '0.8s' }} />
    </svg>
  );
}
