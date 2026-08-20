import { education } from '../data/portfolioData';
import ScrollReveal from './ui/ScrollReveal';
import SectionHeading from './ui/SectionHeading';
import EducationIllustration from './illustrations/EducationIllustration';

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden bg-dark-bg py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,180,216,0.12),transparent_50%)]" />

      <div className="section-shell relative">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading dark title="Academic foundation" />

            <div className="mt-10 space-y-8">
              {education.map((edu) => (
                <ScrollReveal key={edu.school} className="glass-panel-dark p-6">
                  <p className="font-mono text-xs uppercase tracking-wide text-white/50">{edu.duration}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">{edu.degree}</h3>
                  <p className="mt-0.5 text-sm text-violet-glow">{edu.school}</p>
                  <p className="mt-1 font-mono text-sm text-cyan-glow">{edu.detail}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{edu.description}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal delay={0.15} className="mx-auto w-full max-w-sm">
            <EducationIllustration className="w-full" />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
