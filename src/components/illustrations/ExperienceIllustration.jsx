/**
 * ExperienceIllustration
 * Two collaborators at a shared workspace with a floating data pipeline,
 * echoing the AI/LLM internship work of curating and validating datasets.
 */
export default function ExperienceIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration of teamwork in a professional workspace"
    >
      <defs>
        <linearGradient id="expGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c63ff" />
          <stop offset="1" stopColor="#4cd6ff" />
        </linearGradient>
      </defs>

      <ellipse cx="210" cy="170" rx="190" ry="150" fill="url(#expGrad)" opacity="0.06" />

      {/* Shared desk */}
      <rect x="60" y="250" width="300" height="16" rx="8" fill="#1b1b33" />

      {/* Monitor with data pipeline */}
      <g className="animate-float">
        <rect x="150" y="150" width="120" height="86" rx="8" fill="#111120" stroke="#2c2c55" strokeWidth="2" />
        <rect x="196" y="236" width="28" height="16" fill="#1b1b33" />
        <circle cx="180" cy="180" r="6" fill="url(#expGrad)" />
        <circle cx="210" cy="195" r="6" fill="#4cd6ff" />
        <circle cx="240" cy="175" r="6" fill="#ff6b9d" />
        <path d="M180 180 L210 195 L240 175" stroke="#3a3a63" strokeWidth="2" fill="none" />
        <rect x="170" y="205" width="80" height="6" rx="3" fill="#3a3a63" />
      </g>

      {/* Person A */}
      <g className="animate-float-slow">
        <circle cx="105" cy="176" r="22" fill="#ffce9e" />
        <path d="M83 172 C83 156 127 156 127 172 C127 162 118 150 105 150 C92 150 83 160 83 172Z" fill="#2a2036" />
        <path d="M70 250 C70 210 88 194 105 194 C122 194 140 210 140 250 Z" fill="url(#expGrad)" />
      </g>

      {/* Person B */}
      <g className="animate-float" style={{ animationDelay: '1s' }}>
        <circle cx="315" cy="176" r="22" fill="#e7ac7d" />
        <path d="M293 172 C293 154 337 154 337 172 C337 160 328 148 315 148 C302 148 293 160 293 172Z" fill="#1c1730" />
        <path d="M280 250 C280 210 298 194 315 194 C332 194 350 210 350 250 Z" fill="#8f7bff" />
      </g>

      {/* Chat bubbles indicating collaboration */}
      <g className="animate-float-slow" style={{ animationDelay: '0.5s' }}>
        <rect x="55" y="100" width="60" height="30" rx="14" fill="#15152a" stroke="#6c63ff" strokeOpacity="0.5" />
        <path d="M75 130 L68 142 L85 130 Z" fill="#15152a" stroke="#6c63ff" strokeOpacity="0.5" />
      </g>
      <g className="animate-float" style={{ animationDelay: '1.2s' }}>
        <rect x="305" y="90" width="60" height="30" rx="14" fill="#15152a" stroke="#4cd6ff" strokeOpacity="0.5" />
        <path d="M330 120 L338 132 L320 120 Z" fill="#15152a" stroke="#4cd6ff" strokeOpacity="0.5" />
      </g>

      <circle cx="380" cy="220" r="3" fill="#ff6b9d" className="animate-blink" />
      <circle cx="40" cy="200" r="2.5" fill="#6c63ff" className="animate-blink" style={{ animationDelay: '0.7s' }} />
    </svg>
  );
}
