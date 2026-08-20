import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import ScrollReveal from './ui/ScrollReveal';
import SectionHeading from './ui/SectionHeading';
import ProjectsIllustration from './illustrations/ProjectsIllustration';

function ProjectCard({ project, index }) {
  return (
    <ScrollReveal
      delay={index * 0.1}
      className={`glass-panel-dark group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:border-violet-glow/50 hover:shadow-glow ${
        project.featured ? 'sm:col-span-2' : ''
      }`}
    >
      {project.featured && (
        <span className="mb-3 w-fit rounded-full bg-cyan-glow/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-cyan-glow">
          Featured
        </span>
      )}
      <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-violet-glow">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-white/60">{project.description}</p>

      <ul className="mt-4 space-y-2">
        {project.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-white/60">
            <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-white/30" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="chip-dark">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4">
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-glow hover:underline"
          >
            <FiExternalLink /> Live Site
          </a>
        )}
        {project.codeLink && (
          <a
            href={project.codeLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/60 hover:text-white"
          >
            <FiGithub /> Source
          </a>
        )}
      </div>
    </ScrollReveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-dark-bg py-28">
      <div className="section-shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <SectionHeading
            dark
            title="Things I've built"
            description="A few projects where I turned an idea into a working, deployed product."
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto hidden w-full max-w-xs lg:block"
          >
            <ProjectsIllustration className="w-full" />
          </motion.div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.slice(0, 6).map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <ScrollReveal delay={0.2} className="mt-12 flex justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-display text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-glow/60 hover:shadow-glow"
          >
            View All Projects <FiArrowRight />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
