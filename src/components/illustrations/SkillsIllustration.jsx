/**
 * SkillsIllustration
 * A central "core" chip with tech tokens orbiting it — visualizes a
 * developer's toolbox working together as one system.
 */
export default function SkillsIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration of technology tools orbiting a central chip"
    >
      <defs>
        <linearGradient id="skillGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c63ff" />
          <stop offset="1" stopColor="#4cd6ff" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="170" fill="url(#skillGrad)" opacity="0.05" />

      <g className="animate-spin-slow" style={{ transformOrigin: '200px 200px' }}>
        <circle cx="200" cy="200" r="140" stroke="#6c63ff" strokeOpacity="0.2" strokeDasharray="3 9" strokeWidth="2" />
      </g>
      <g className="animate-spin-slow" style={{ transformOrigin: '200px 200px', animationDirection: 'reverse', animationDuration: '24s' }}>
        <circle cx="200" cy="200" r="100" stroke="#4cd6ff" strokeOpacity="0.2" strokeDasharray="2 7" strokeWidth="2" />
      </g>

      {/* Central chip */}
      <g>
        <rect x="160" y="160" width="80" height="80" rx="18" fill="#111120" stroke="url(#skillGrad)" strokeWidth="2.5" />
        <rect x="180" y="180" width="40" height="40" rx="8" fill="url(#skillGrad)" opacity="0.85" />
        <line x1="176" y1="150" x2="176" y2="160" stroke="#6c63ff" strokeWidth="3" />
        <line x1="200" y1="146" x2="200" y2="160" stroke="#6c63ff" strokeWidth="3" />
        <line x1="224" y1="150" x2="224" y2="160" stroke="#6c63ff" strokeWidth="3" />
        <line x1="176" y1="240" x2="176" y2="250" stroke="#4cd6ff" strokeWidth="3" />
        <line x1="200" y1="240" x2="200" y2="254" stroke="#4cd6ff" strokeWidth="3" />
        <line x1="224" y1="240" x2="224" y2="250" stroke="#4cd6ff" strokeWidth="3" />
      </g>

      {/* Orbiting tech tokens */}
      {[
        { x: 70, y: 130, label: 'JS', delay: '0s' },
        { x: 330, y: 110, label: 'React', delay: '0.5s' },
        { x: 340, y: 280, label: 'SQL', delay: '1s' },
        { x: 90, y: 300, label: 'AWS', delay: '1.5s' },
        { x: 200, y: 50, label: 'Docker', delay: '0.8s' },
      ].map((t) => (
        <g key={t.label} className="animate-float" style={{ animationDelay: t.delay }}>
          <rect x={t.x - 34} y={t.y - 16} width="68" height="32" rx="16" fill="#15152a" stroke="#2c2c55" strokeWidth="1.5" />
          <text x={t.x} y={t.y + 5} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#edeef7">
            {t.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
