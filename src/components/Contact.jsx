import { useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiSend } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { profile } from '../data/portfolioData';
import ScrollReveal from './ui/ScrollReveal';
import SectionHeading from './ui/SectionHeading';
import ContactIllustration from './illustrations/ContactIllustration';

const contactLinks = [
  { icon: <FiMail />, label: profile.email, href: profile.socials.email },
  { icon: <FiPhone />, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: <FiLinkedin />, label: 'LinkedIn', href: profile.socials.linkedin },
  { icon: <FiGithub />, label: 'GitHub', href: profile.socials.github },
  { icon: <SiLeetcode />, label: 'LeetCode', href: profile.socials.leetcode },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend required: compose a pre-filled email to the owner.
    // Swap this for an EmailJS / Formspree call later if a live form is preferred.
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="section-shell grid items-start gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            title="Contact"
            description="Have an opportunity, a project idea, or just want to say hi? My inbox is open."
          />

          <ScrollReveal delay={0.1} className="mt-8 flex flex-col gap-3">
            {contactLinks.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-void-border bg-violet-glow/[0.03] px-4 py-3 text-sm text-ink-muted transition-all duration-300 hover:border-violet-glow/50 hover:text-ink"
              >
                <span className="text-lg text-violet-glow">{c.icon}</span>
                {c.label}
              </a>
            ))}
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="mt-10 hidden max-w-xs lg:block">
            <ContactIllustration className="w-full" />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1} className="glass-panel p-7 sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-ink-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-xl border border-void-border bg-violet-glow/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-violet-glow/60"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-ink-muted">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-void-border bg-violet-glow/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-violet-glow/60"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-ink-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-none rounded-xl border border-void-border bg-violet-glow/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-violet-glow/60"
              />
            </div>
            <button type="submit" className="btn-primary justify-center">
              Send Message <FiSend />
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
