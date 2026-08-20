import { motion } from 'framer-motion';

/**
 * ScrollReveal
 * Wraps children in a scroll-triggered fade/slide-up animation.
 * Centralizing this keeps every section's reveal motion consistent.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  y = 28,
  duration = 0.6,
  className = '',
  once = true,
  amount = 0.2,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
