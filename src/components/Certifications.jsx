import { FiArrowUpRight } from 'react-icons/fi';
import { SiHackerrank, SiLeetcode } from 'react-icons/si';
import { certifications } from '../data/portfolioData';
import ScrollReveal from './ui/ScrollReveal';

// Icon-only fallback badges for certifications that don't have a screenshot.
const iconMap = {
  hackerrank: <SiHackerrank className="text-3xl text-[#2ec866]" />,
  leetcode: <SiLeetcode className="text-3xl text-[#ffa116]" />,
};

function CertCard({ cert, index }) {
  const CardInner = (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-dark-border bg-dark-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-glow/60 hover:shadow-glow">
      <div className="mx-auto mb-5 grid h-20 w-full max-w-[160px] place-items-center overflow-hidden rounded-xl bg-white/[0.03]">
        {cert.badgeImage ? (
          <img
            src={cert.badgeImage}
            alt={`${cert.title} badge`}
            className="h-full w-full object-cover object-top opacity-95 transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          iconMap[cert.icon]
        )}
      </div>

      <h3 className="text-center font-display text-base font-semibold text-white">{cert.title}</h3>
      <p className="mt-1 text-center text-sm text-white/50">{cert.issuer}</p>
      <p className="mt-1 text-center font-mono text-xs text-cyan-glow">{cert.year}</p>
      {cert.meta && (
        <p className="mt-2 truncate text-center font-mono text-[10px] text-white/35" title={cert.meta}>
          {cert.meta}
        </p>
      )}

      {cert.verifyLink && (
        <a
          href={cert.verifyLink}
          target="_blank"
          rel="noreferrer"
          className="mx-auto mt-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow px-4 py-2 text-xs font-semibold text-white transition-transform duration-300 group-hover:scale-105"
        >
          {cert.verifyLabel} <FiArrowUpRight />
        </a>
      )}
      {!cert.verifyLink && (
        <span className="mx-auto mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/70">
          {cert.verifyLabel}
        </span>
      )}
    </div>
  );

  return (
    <ScrollReveal delay={index * 0.08} className="h-full">
      {CardInner}
    </ScrollReveal>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative overflow-hidden bg-dark-bg py-28">
      {/* Ambient glow specific to this dark spotlight section */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(108,99,255,0.16),transparent_55%)]" />
      {/* Soft fade-out back into the white zone below (Contact) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />

      <div className="section-shell relative">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-violet-glow/90">🏆 verified credentials</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Certificates
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/55">
            Credentials I've earned along the way — each one verifiable with a click.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <CertCard key={cert.title} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
