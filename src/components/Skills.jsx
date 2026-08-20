import { motion } from 'framer-motion';
import { whatIDo } from '../data/portfolioData';
import ScrollReveal from './ui/ScrollReveal';
import SectionHeading from './ui/SectionHeading';
import SkillsIllustration from './illustrations/SkillsIllustration';

const accentMap = {
  violet: 'border-violet-glow/40 text-violet-glow',
  cyan: 'border-cyan-glow/40 text-cyan-glow',
  coral: 'border-coral-glow/40 text-coral-glow',
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="section-shell">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading title={whatIDo.title} description={whatIDo.intro} />

            <ScrollReveal delay={0.1} className="mt-6 flex flex-wrap gap-2.5">
              {whatIDo.tags.map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.08, y: -2 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="cursor-default rounded-full border border-void-border bg-violet-glow/[0.04] px-3.5 py-1.5 font-mono text-xs text-ink-muted transition-all duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-violet-glow hover:to-cyan-glow hover:text-white hover:shadow-glow"
                >
                  #{tag}
                </motion.span>
              ))}
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="mt-8 space-y-3">
              {whatIDo.bullets.map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow" />
                  <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{point}</p>
                </div>
              ))}
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.15} className="mx-auto w-full max-w-md">
            <SkillsIllustration className="w-full" />
          </ScrollReveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {whatIDo.categories.map((cat, i) => (
            <ScrollReveal key={cat.title} delay={i * 0.1} className="glass-panel p-6">
              <h3 className={`font-display text-sm font-semibold uppercase tracking-wide ${accentMap[cat.accent]}`}>
                {cat.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ scale: 1.08, y: -2 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="cursor-default rounded-md bg-violet-glow/[0.06] px-2.5 py-1 text-xs text-ink-muted transition-all duration-300 hover:bg-gradient-to-r hover:from-violet-glow hover:to-cyan-glow hover:text-white hover:shadow-glow"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
