import { motion } from 'framer-motion';
import { proficiency } from '../data/portfolioData';
import ScrollReveal from './ui/ScrollReveal';
import SectionHeading from './ui/SectionHeading';
import ProficiencyIllustration from './illustrations/ProficiencyIllustration';

function ProficiencyBar({ item, index }) {
  return (
    <ScrollReveal delay={index * 0.06} className="mb-7">
      <div className="mb-2">
        <span className="font-display text-sm font-medium text-ink sm:text-base">{item.label}</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-void-border/70">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow"
          initial={{ width: 0 }}
          whileInView={{ width: `${item.value}%` }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
        />
      </div>
    </ScrollReveal>
  );
}

export default function Proficiency() {
  return (
    <section id="proficiency" className="relative py-24">
      <div className="section-shell grid items-start gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading title="Proficiency" />
          <div className="mt-10">
            {proficiency.map((item, i) => (
              <ProficiencyBar key={item.label} item={item} index={i} />
            ))}
          </div>
        </div>

        <ScrollReveal delay={0.15} className="sticky top-28 mx-auto hidden w-full max-w-md lg:block">
          <ProficiencyIllustration className="w-full" />
        </ScrollReveal>
      </div>
    </section>
  );
}
