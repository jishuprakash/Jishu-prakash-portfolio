import { useEffect, useState } from 'react';
import { FiCode, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { profile } from '../data/portfolioData';

// Formats the current time in IST as "10:42 PM" — hours & minutes only.
function getISTTime() {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date());
}

// Ticks once a minute (not every second) to avoid unnecessary re-renders.
// Aligned to the real-world minute boundary so the displayed time changes
// exactly when the minute changes, rather than drifting from mount time.
function useISTClock() {
  const [time, setTime] = useState(getISTTime);

  useEffect(() => {
    let interval;
    const now = new Date();
    const msToNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    const alignTimeout = setTimeout(() => {
      setTime(getISTTime());
      interval = setInterval(() => setTime(getISTTime()), 60_000);
    }, msToNextMinute);

    return () => {
      clearTimeout(alignTimeout);
      if (interval) clearInterval(interval);
    };
  }, []);

  return time;
}

const socials = [
  { icon: <FiGithub />, href: profile.socials.github, label: 'GitHub' },
  { icon: <FiLinkedin />, href: profile.socials.linkedin, label: 'LinkedIn' },
  { icon: <SiLeetcode />, href: profile.socials.leetcode, label: 'LeetCode' },
  { icon: <FiMail />, href: profile.socials.email, label: 'Email' },
];

export default function Footer() {
  const istTime = useISTClock();

  return (
    <footer className="relative border-t border-void-border py-12 sm:py-16">
      <div className="section-shell flex flex-col items-center gap-6 text-center">
        {/* Small personal touch icon */}
        <div className="grid h-11 w-11 place-items-center rounded-full bg-violet-glow/[0.06] text-lg text-violet-glow">
          <FiCode />
        </div>

        {/* Social links */}
        <div className="flex items-center gap-5">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={s.label}
              className="grid h-10 w-10 place-items-center rounded-full text-lg text-ink-muted transition-all duration-[250ms] ease-out hover:scale-105 hover:text-violet-glow hover:shadow-[0_0_18px_rgba(108,99,255,0.35)]"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Location + live IST clock, updates once a minute */}
        <p className="font-mono text-xs tracking-wide text-ink-muted">
          📍 India (IST) · {istTime}
        </p>

        {/* Credit lines */}
        <div className="space-y-1.5 text-ink-muted">
          <p className="text-sm">© {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
          <p className="text-sm">
            Designed &amp; Developed with <span className="text-coral-glow">❤️</span> by {profile.name}
          </p>
          <p className="font-mono text-xs">Built with React • JavaScript • Tailwind CSS • Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
