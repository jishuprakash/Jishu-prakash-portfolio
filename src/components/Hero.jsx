import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { profile } from '../data/portfolioData';
import HeroIllustration from './illustrations/HeroIllustration';

// Simple typewriter effect cycling through the sub-roles list.
function useTypewriter(words, speed = 90, pause = 1400) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.subRoles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-5xl font-bold leading-[1.1] text-ink sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <div className="mt-4 flex h-9 items-center font-mono text-lg text-violet-glow sm:text-xl">
            <span>{typed}</span>
            <span className="ml-1 inline-block h-6 w-[2px] animate-blink bg-cyan-glow" />
          </div>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
            {profile.tagline} Pre-final year CSE student crafting full-stack web
            apps and exploring AI/ML &amp; LLM systems along the way.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary"
            >
              View Projects
            </a>
            <a href={profile.resume} download className="btn-ghost">
              Download Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            {[
              { icon: <FiGithub />, href: profile.socials.github, label: 'GitHub' },
              { icon: <FiLinkedin />, href: profile.socials.linkedin, label: 'LinkedIn' },
              { icon: <SiLeetcode />, href: profile.socials.leetcode, label: 'LeetCode' },
              { icon: <FiMail />, href: profile.socials.email, label: 'Email' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-void-border text-lg text-ink-muted transition-all duration-300 hover:-translate-y-1 hover:border-violet-glow/60 hover:text-violet-glow"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <HeroIllustration className="w-full drop-shadow-glow" />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        aria-label="Scroll to About section"
      >
        <FiArrowDown className="text-xl" />
      </motion.a>
    </section>
  );
}
