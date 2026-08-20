import { motion } from 'framer-motion';
import {
  SiDocker,
  SiGit,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSpringboot,
} from 'react-icons/si';
import { FaAws, FaJava } from 'react-icons/fa';
import { TbBrain } from 'react-icons/tb';
import { FiDownload, FiFolder } from 'react-icons/fi';
import { about, profile } from '../data/portfolioData';
import ScrollReveal from './ui/ScrollReveal';
import AboutIllustration from './illustrations/AboutIllustration';

// Brand icon + color for each tech badge (kept out of the data file since
// these are JSX components, not plain data).
const techIconMap = {
  'Spring Boot': { icon: SiSpringboot, color: '#6DB33F' },
  React: { icon: SiReact, color: '#61DAFB' },
  'Node.js': { icon: SiNodedotjs, color: '#339933' },
  Python: { icon: SiPython, color: '#3776AB' },
  Java: { icon: FaJava, color: '#EA2D2E' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },
  MySQL: { icon: SiMysql, color: '#4479A1' },
  AWS: { icon: FaAws, color: '#FF9900' },
  Docker: { icon: SiDocker, color: '#2496ED' },
  Git: { icon: SiGit, color: '#F05032' },
  LLMs: { icon: TbBrain, color: '#6c63ff' },
};

function DecorativeBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Gradient blobs */}
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-violet-glow/10 blur-3xl" />
      <div className="absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-cyan-glow/10 blur-3xl" />
      {/* Light dot-grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(rgba(108,99,255,0.18) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 60% 55% at 50% 40%, black, transparent)',
        }}
      />
      {/* Tiny floating decorative shapes */}
      <motion.span
        className="absolute left-[12%] top-[18%] h-3 w-3 rounded-full bg-violet-glow/40"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="absolute right-[16%] top-[30%] h-2 w-2 rounded-full bg-cyan-glow/50"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      />
      <motion.span
        className="absolute bottom-[20%] left-[22%] h-4 w-4 rounded-lg border border-violet-glow/30"
        animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      />
    </div>
  );
}

function ProfileCard() {
  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center py-4">
      {/* Layer 2: Illustration — purely decorative, sits behind the card,
          shifted further out and faded down so it never fights for attention */}
      <motion.div
        className="pointer-events-none absolute -right-16 -top-16 z-0 w-40 opacity-[0.16] sm:-right-20 sm:-top-20 sm:w-48"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <AboutIllustration className="w-full" />
      </motion.div>

      {/* Layer 3: Glass card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-[19rem]"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative rounded-[2rem] border border-white/60 bg-void-surface/60 p-6 shadow-[0_30px_70px_-25px_rgba(20,20,43,0.22)] backdrop-blur-xl sm:p-7"
        >
          {/* Soft, elegant glow behind the image — larger blur, lower opacity */}
          <div className="absolute inset-6 -z-10 rounded-[1.6rem] bg-gradient-to-br from-violet-glow to-cyan-glow opacity-[0.18] blur-[40px]" />

          {/* Layer 4: Profile image with animated gradient border */}
          <div className="rounded-[1.6rem] bg-gradient-to-br from-violet-glow via-[#8f7bff] to-cyan-glow p-[3px]">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="h-60 w-60 rounded-[1.5rem] border-2 border-white object-cover sm:h-64 sm:w-64"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Layer 5: Floating badge — lives below the card, not clipped into it */}
      <motion.div
        className="relative z-10 -mt-5"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <div className="w-max whitespace-nowrap rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow px-5 py-2.5 text-xs font-semibold text-white shadow-[0_16px_36px_-12px_rgba(108,99,255,0.5)] sm:text-sm">
          🚀 {about.roleBadge}
        </div>
      </motion.div>
    </div>
  );
}

function HighlightCards() {
  return (
    <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
      {about.highlights.map((h, i) => (
        <ScrollReveal key={h.label} delay={i * 0.08}>
          <motion.div
            whileHover={{ y: -6, scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="glass-panel h-full px-4 py-5 text-center"
          >
            <p className="font-display text-2xl font-bold gradient-text sm:text-3xl">{h.value}</p>
            <p className="mt-1.5 text-xs leading-snug text-ink-muted">{h.label}</p>
          </motion.div>
        </ScrollReveal>
      ))}
    </div>
  );
}

function TechBadges() {
  return (
    <ScrollReveal delay={0.15} className="mt-10">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">Tech I work with</p>
      <div className="flex flex-wrap gap-3">
        {about.techBadges.map((t, i) => {
          const meta = techIconMap[t.name];
          const Icon = meta?.icon;
          return (
            <motion.span
              key={t.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              whileHover={{ y: -3, scale: 1.06 }}
              className="flex items-center gap-2 rounded-full border border-void-border bg-void-surface px-3.5 py-2 text-xs font-medium text-ink shadow-sm transition-shadow hover:shadow-card"
            >
              {Icon && <Icon style={{ color: meta.color }} className="text-base" />}
              {t.name}
            </motion.span>
          );
        })}
      </div>
    </ScrollReveal>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28">
      <DecorativeBackground />

      <div className="section-shell grid items-center gap-16 lg:grid-cols-2">
        <ScrollReveal delay={0.1} className="order-2 lg:order-1">
          <ProfileCard />
        </ScrollReveal>

        <ScrollReveal className="order-1 lg:order-2">
          <span className="inline-block font-mono text-base font-semibold uppercase tracking-[0.2em] text-violet-glow sm:text-lg">
            {about.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Turning ideas into <span className="gradient-text">clean, working software</span>
          </h2>

          <div className="mt-6 space-y-3.5">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-ink-muted sm:text-base">
                {p}
              </p>
            ))}
          </div>

          <HighlightCards />
          <TechBadges />

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary"
            >
              <FiFolder /> View My Projects
            </a>
            <a href={profile.resume} download className="btn-ghost">
              <FiDownload /> Download Resume
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
