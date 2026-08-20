import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiExternalLink, FiFolder, FiGithub, FiSearch } from 'react-icons/fi';
import { projectCategories, projects } from '../data/portfolioData';
import ScrollReveal from '../components/ui/ScrollReveal';

function ProjectCard({ project, index }) {
  return (
    <ScrollReveal delay={Math.min(index * 0.06, 0.3)} className="h-full">
      <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-void-border bg-void-surface shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-glow/50 hover:shadow-glow">
        {/* Decorative header (no fake screenshot — real screenshots aren't
            available yet, so a themed gradient panel stands in for one) */}
        <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-violet-glow/15 via-white to-cyan-glow/15">
          <FiFolder className="text-5xl text-violet-glow/40 transition-transform duration-500 group-hover:scale-110" />
          {project.featured && (
            <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-white">
              Featured
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-violet-glow">
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-4 border-t border-void-border pt-4">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-glow hover:underline"
              >
                <FiExternalLink /> Live Demo
              </a>
            )}
            {project.codeLink && (
              <a
                href={project.codeLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
              >
                <FiGithub /> GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function ProjectsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = category === 'All' || (p.categories || []).includes(category);
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [p.title, p.description, ...(p.tech || [])].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  return (
    <div className="min-h-screen bg-void pb-24 pt-32">
      <div className="section-shell">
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
          <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">All Projects</h1>
          <p className="mt-3 max-w-xl text-ink-muted">
            Every project I've built, in one place — search, filter, and dig in.
          </p>
        </motion.div>

        {/* Search bar */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-sm">
            <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              className="w-full rounded-full border border-void-border bg-void-surface py-2.5 pl-11 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-violet-glow/60"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-all duration-300 ${
                  category === cat
                    ? 'border-transparent bg-gradient-to-r from-violet-glow to-cyan-glow text-white shadow-glow'
                    : 'border-void-border text-ink-muted hover:border-violet-glow/40 hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-16 rounded-2xl border border-dashed border-void-border py-16 text-center text-ink-muted">
            No projects match your search — try a different keyword or category.
          </div>
        )}
      </div>
    </div>
  );
}
