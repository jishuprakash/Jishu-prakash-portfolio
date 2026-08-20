import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiVideo,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { meetInfo, profile } from '../data/portfolioData';
import ScrollReveal from '../components/ui/ScrollReveal';

function ActionCard({ icon, title, subtitle, href, external = true }) {
  return (
    <ScrollReveal className="h-full">
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className="group flex h-full flex-col items-start gap-3 rounded-2xl border border-void-border bg-void-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-glow/50 hover:shadow-glow"
      >
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-violet-glow to-cyan-glow text-xl text-white transition-transform duration-300 group-hover:scale-110">
          {icon}
        </span>
        <div>
          <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
          <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>
        </div>
      </a>
    </ScrollReveal>
  );
}

export default function LetsMeetPage() {
  return (
    <div className="min-h-screen bg-void pb-24 pt-32">
      <div className="section-shell max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-violet-glow"
        >
          <FiArrowLeft /> Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-6"
        >
          <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Let's Meet</h1>
          <p className="mt-3 max-w-xl text-ink-muted">
            Got an opportunity, a project, or just want to chat about tech? Pick whatever works
            best for you below.
          </p>
        </motion.div>

        {/* Schedule a meeting */}
        <ScrollReveal delay={0.05} className="mt-10">
          <h2 className="font-display text-lg font-semibold text-ink">📅 Schedule a Meeting</h2>
          <p className="mt-1 text-sm text-ink-muted">
            These open a pre-filled email so we can lock in a time — no calendar link connected yet.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {meetInfo.scheduleOptions.map((opt) => (
              <a
                key={opt.label}
                href={opt.href}
                className="group flex items-center gap-3 rounded-2xl border border-void-border bg-void-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-violet-glow/50 hover:shadow-glow"
              >
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-violet-glow/10 text-lg text-violet-glow">
                  <FiVideo />
                </span>
                <span className="font-display text-sm font-semibold text-ink">{opt.label}</span>
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* Direct contact options */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <ActionCard icon={<FiMail />} title="Email Me" subtitle={profile.email} href={profile.socials.email} external={false} />
          <ActionCard icon={<FiLinkedin />} title="LinkedIn" subtitle="Connect professionally" href={profile.socials.linkedin} />
          <ActionCard icon={<FiGithub />} title="GitHub" subtitle="See my code" href={profile.socials.github} />
          <ActionCard icon={<FaWhatsapp />} title="WhatsApp" subtitle="Quick message (optional)" href={meetInfo.whatsapp} />
        </div>

        <ScrollReveal delay={0.1} className="mt-5">
          <a
            href={profile.resume}
            download
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-void-border bg-void-surface p-5 font-display text-sm font-semibold text-ink shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-violet-glow/50 hover:shadow-glow sm:w-auto"
          >
            <FiDownload /> Download Resume
          </a>
        </ScrollReveal>

        {/* Availability */}
        <ScrollReveal delay={0.15} className="mt-12 rounded-2xl border border-void-border bg-gradient-to-br from-violet-glow/5 to-cyan-glow/5 p-7">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-gradient-to-br from-violet-glow to-cyan-glow text-lg text-white">
              <FiClock />
            </span>
            <div>
              <h3 className="font-display text-base font-semibold text-ink">🗓 Available Time</h3>
              <p className="mt-1 text-sm text-ink-muted">
                {meetInfo.availability.days} · {meetInfo.availability.hours}
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-violet-glow">
                <FiCalendar /> {meetInfo.responseTime}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
