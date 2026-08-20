import { FiExternalLink } from 'react-icons/fi';
import { experience } from '../data/portfolioData';
import ScrollReveal from './ui/ScrollReveal';
import SectionHeading from './ui/SectionHeading';
import ExperienceIllustration from './illustrations/ExperienceIllustration';

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-dark-bg py-28">
      {/* Soft fade-in from the white zone above into this dark section */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-void to-transparent" />
      {/* Ambient glow consistent with the rest of the dark showcase zone */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(108,99,255,0.14),transparent_50%)]" />

      <div className="section-shell relative grid items-start gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            dark
            title="Work Experience"
            description="Real teams, real datasets, real impact."
          />

          <div className="mt-10 space-y-8">
            {experience.map((job, i) => (
              <ScrollReveal key={job.company} delay={i * 0.1} className="relative border-l-2 border-white/15 pl-6">
                <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow shadow-glow" />
                <div className="flex items-center gap-3">
                  {job.logo && (
                    <img
                      src={job.logo}
                      alt={`${job.company} logo`}
                      className="h-10 w-10 rounded-lg border border-white/15 object-cover"
                    />
                  )}
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wide text-white/50">{job.duration}</p>
                    <h3 className="font-display text-xl font-semibold text-white">{job.role}</h3>
                  </div>
                </div>
                <a
                  href={job.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm text-cyan-glow hover:underline"
                >
                  {job.company} <FiExternalLink />
                </a>
                <ul className="mt-3 space-y-2">
                  {job.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed text-white/60">
                      <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-white/30" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal delay={0.15} className="mx-auto w-full max-w-md">
          <ExperienceIllustration className="w-full" />
        </ScrollReveal>
      </div>
    </section>
  );
}
