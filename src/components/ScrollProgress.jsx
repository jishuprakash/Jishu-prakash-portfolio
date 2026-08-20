import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * ScrollProgress
 * A slim gradient bar pinned to the very top of the viewport that fills
 * left-to-right as the visitor scrolls through the page.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-violet-glow via-[#8f7bff] to-cyan-glow"
    />
  );
}
