import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { navLinks, profile } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const lastScrollY = useRef(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Smart hide-on-scroll-down / show-on-scroll-up behavior.
  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (open) {
        setHidden(false);
      } else if (currentY <= 80) {
        setHidden(false);
      } else if (currentY > lastScrollY.current) {
        setHidden(true); // scrolling down
      } else {
        setHidden(false); // scrolling up
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  // Highlight the nav link matching the section currently in view. Re-runs
  // whenever we land back on "/" so it can find the sections again.
  useEffect(() => {
    if (location.pathname !== '/') return undefined;

    const hashLinks = navLinks.filter((l) => l.type === 'hash');
    const sections = hashLinks.map((l) => document.querySelector(l.href)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleHashClick = (href) => {
    setOpen(false);
    if (location.pathname !== '/') {
      // Navigate home first, then scroll once the sections are mounted.
      navigate('/');
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      });
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRouteClick = (href) => {
    setOpen(false);
    navigate(href);
  };

  return (
    <motion.header
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-void/80 backdrop-blur-xl shadow-card' : 'bg-transparent'
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between">
        {/* Left group: logo + nav links, tight together */}
        <div className="flex items-center gap-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleHashClick('#home');
            }}
            className="group relative inline-block font-logo text-base font-extrabold tracking-tight sm:text-lg"
          >
            <span className="gradient-text">{profile.name}</span>
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow transition-all duration-300 ease-out group-hover:w-full" />
          </a>

          <ul className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((link) => {
              const isActive = link.type === 'hash' && active === link.href && location.pathname === '/';
              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.type === 'route') handleRouteClick(link.href);
                      else handleHashClick(link.href);
                    }}
                    className={`relative block rounded-full px-3 py-1.5 font-mono text-xs transition-colors duration-200 ${
                      isActive ? 'text-violet-glow' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-0 -z-10 rounded-full bg-violet-glow/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right group: theme toggle + resume + mobile menu button */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow px-4 py-2 font-display text-xs font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 md:inline-flex"
          >
            Resume
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="text-2xl text-ink md:hidden"
            aria-label="Toggle navigation menu"
          >
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-void-soft/95 backdrop-blur-xl md:hidden"
          >
            <ul className="section-shell flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.type === 'route') handleRouteClick(link.href);
                      else handleHashClick(link.href);
                    }}
                    className="block rounded-lg px-4 py-3 font-mono text-sm text-ink-muted hover:bg-violet-glow/[0.06] hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={profile.resume} download className="btn-primary mt-2 w-full justify-center">
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
