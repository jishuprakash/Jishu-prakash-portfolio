/**
 * ProficiencyIllustration
 * Two robotic/mechanical arms assembling code blocks on a laptop screen —
 * represents skill mastery being actively "built" and refined.
 */
export default function ProficiencyIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 480 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration of mechanical arms assembling code on a laptop screen"
    >
      <defs>
        <linearGradient id="profGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c63ff" />
          <stop offset="1" stopColor="#00b4d8" />
        </linearGradient>
      </defs>

      <ellipse cx="240" cy="210" rx="210" ry="160" fill="url(#profGrad)" opacity="0.05" />

      {/* Laptop */}
      <g className="animate-float">
        <rect x="150" y="120" width="180" height="130" rx="10" fill="#ffffff" stroke="#e7e7f2" strokeWidth="2" />
        <rect x="164" y="134" width="152" height="102" rx="4" fill="#f7f7fb" stroke="#e7e7f2" />
        <rect x="120" y="250" width="240" height="14" rx="7" fill="#14142b" opacity="0.85" />

        <rect x="180" y="150" width="86" height="10" rx="5" fill="url(#profGrad)" />
        <rect x="180" y="168" width="120" height="8" rx="4" fill="#d8d8ea" />
        <rect x="180" y="184" width="70" height="8" rx="4" fill="#d8d8ea" />
        <rect x="180" y="200" width="100" height="8" rx="4" fill="url(#profGrad)" opacity="0.7" />
        <rect x="180" y="216" width="50" height="8" rx="4" fill="#d8d8ea" />
      </g>

      {/* Left mechanical arm */}
      <g className="animate-float-slow">
        <circle cx="60" cy="230" r="14" fill="#14142b" />
        <rect x="55" y="150" width="10" height="85" rx="5" fill="#b7b7cf" transform="rotate(18 60 230)" />
        <circle cx="95" cy="165" r="10" fill="#14142b" />
        <rect x="90" y="120" width="10" height="55" rx="5" fill="#b7b7cf" transform="rotate(-24 95 165)" />
        <circle cx="130" cy="140" r="9" fill="url(#profGrad)" />
      </g>

      {/* Right mechanical arm */}
      <g className="animate-float" style={{ animationDelay: '0.6s' }}>
        <circle cx="420" cy="230" r="14" fill="#14142b" />
        <rect x="415" y="150" width="10" height="85" rx="5" fill="#b7b7cf" transform="rotate(-18 420 230)" />
        <circle cx="385" cy="165" r="10" fill="#14142b" />
        <rect x="380" y="120" width="10" height="55" rx="5" fill="#b7b7cf" transform="rotate(24 385 165)" />
        <circle cx="350" cy="140" r="9" fill="#ff6b9d" />
      </g>

      {/* Data cylinder / storage nod */}
      <g className="animate-float-slow" style={{ animationDelay: '0.3s' }}>
        <rect x="345" y="200" width="46" height="34" rx="8" fill="url(#profGrad)" opacity="0.85" />
        <ellipse cx="368" cy="200" rx="23" ry="7" fill="#ffffff" opacity="0.4" />
      </g>

      <circle cx="40" cy="90" r="3" fill="#6c63ff" className="animate-blink" />
      <circle cx="440" cy="100" r="2.5" fill="#00b4d8" className="animate-blink" style={{ animationDelay: '0.5s' }} />
    </svg>
  );
}
