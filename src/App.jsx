import React, { useState, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import {
  MotionConfig,
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ArrowDown, ArrowUp, Copy, Check } from 'lucide-react';

import FloatingDock from './components/ui/FloatingDock';
import CommandMenu from './components/ui/CommandMenu';
import TextReveal from './components/ui/TextReveal';
import ShipSafeShowcase from './components/ui/ShipSafeShowcase';
import AsciinemaEmbed from './components/ui/AsciinemaEmbed';

const EASE = [0.16, 1, 0.3, 1];

const NAV_ITEMS = [
  { id: 'hero', index: '00', label: 'Home' },
  { id: 'about', index: '01', label: 'About' },
  { id: 'projects', index: '02', label: 'Projects' },
  { id: 'journey', index: '03', label: 'Education' },
  { id: 'contact', index: '04', label: 'Contact' },
];

const SKILLS = [
  {
    category: 'Cybersecurity',
    items: 'Network Protocols · Maltego · Wireshark · Security Auditing',
  },
  {
    category: 'Languages',
    items: 'Python · C · TypeScript · JavaScript',
  },
  {
    category: 'Web',
    items: 'React · Next.js · Node.js · Express · REST APIs',
  },
  {
    category: 'Tools',
    items: 'Git · Docker · Linux',
  },
];

const SHIPSAFE_GALLERY = [
  {
    src: '/gallery/shipsafe-home.png',
    width: 1280,
    height: 800,
    alt: 'ShipSafe web application security auditor',
  },
  {
    src: '/gallery/shipsafe-mobile.png',
    width: 390,
    height: 844,
    alt: 'ShipSafe mobile layout',
  },
  {
    src: '/gallery/shipsafe-banner.svg',
    width: 1200,
    height: 360,
    alt: 'ShipSafe architecture overview',
  },
];

const EDUCATION = [
  {
    num: '01',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Specialization in Cybersecurity · Final Year',
    summary:
      'Pursuing Computer Science and Engineering with Cybersecurity as my specialization, focusing on application security, container analysis, and full-stack development.',
    years: '2023 – Present',
  },
  {
    num: '02',
    degree: 'Class XII (CBSE)',
    institution: 'Viva The School, Namburu',
    summary: 'Mathematics, Physics, Chemistry, and Computer Science.',
    years: '2021 – 2023',
  },
  {
    num: '03',
    degree: 'Class X (CBSE)',
    institution: 'Nalanda Vidya Niketan',
    summary: 'Secondary education with distinction.',
    years: '2019 – 2021',
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle');

  const lenisRef = useRef(null);
  const heroRef = useRef(null);
  const projectsRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  // Restrained vertical parallax only—no horizontal drift or opacity fade-out
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useSpring(useTransform(heroScroll, [0, 1], [0, -24]), {
    stiffness: 120,
    damping: 28,
  });

  const { scrollYProgress: projectsScroll } = useScroll({
    target: projectsRef,
    offset: ['start end', 'end start'],
  });
  const shipSafeMediaY = useSpring(useTransform(projectsScroll, [0, 1], [10, -10]), {
    stiffness: 110,
    damping: 28,
  });
  const steelBoxMediaY = useSpring(useTransform(projectsScroll, [0, 1], [14, -14]), {
    stiffness: 110,
    damping: 28,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: [0.22, 0.55], rootMargin: '-12% 0px -30% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('hemaxtth@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = 'mailto:hemaxtth@gmail.com';
    }
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:hemaxtth@gmail.com?subject=${subject}&body=${body}`;
    setFormStatus('sent');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[1300] focus:rounded-full focus:bg-[#141413] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#fcfbf8]"
      >
        Skip to Main Content
      </a>

      <div
        className="pointer-events-none fixed top-0 right-0 left-0 z-[1100] h-[2px] bg-[#e2ddd3]"
        aria-hidden="true"
      >
        <motion.div className="h-full w-full origin-left bg-[#166534]" style={{ scaleX }} />
      </div>

      <FloatingDock
        navItems={NAV_ITEMS}
        activeSection={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onNavigate={scrollToSection}
      />

      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        navItems={NAV_ITEMS}
        onNavigate={scrollToSection}
        onCopyEmail={handleCopyEmail}
      />

      <main id="main-content">
        {/* ================================================================
           HERO
           ================================================================ */}
        <section
          id="hero"
          ref={heroRef}
          className="mx-auto flex min-h-[82svh] max-w-[1040px] flex-col justify-center px-6 pt-32 pb-20 sm:px-8"
        >
          <motion.div style={{ y: heroY }} className="flex flex-col items-start gap-6">
            <TextReveal
              as="h1"
              immediate
              delay={0.04}
              text="K Hemanth Sai Venkat"
              className="text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-[#141413]"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
              className="max-w-[52ch] text-lg font-light leading-relaxed text-[#525049] sm:text-xl"
            >
              Final-year B.Tech CSE (Cybersecurity) student building web security auditors,
              container vulnerability scanners, and full-stack software.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
              className="mt-2 flex flex-wrap items-center gap-6"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-medium text-[#fcfbf8] transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowDown
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="border-b border-[#c9c2b4] pb-0.5 text-sm font-medium text-[#141413] transition-colors hover:border-[#166534] hover:text-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]"
              >
                Get in Touch
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* ================================================================
           ABOUT
           ================================================================ */}
        <section
          id="about"
          className="mx-auto max-w-[1040px] scroll-mt-24 border-t border-[#e2ddd3] px-6 py-20 sm:px-8"
        >
          <TextReveal
            as="h2"
            text="About"
            className="mb-10 text-3xl font-medium tracking-[-0.03em] text-[#141413] sm:text-4xl"
          />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div className="flex flex-col gap-5">
              <p className="max-w-[60ch] text-base font-light leading-relaxed text-[#525049] sm:text-lg">
                I study Cybersecurity in my final year of B.Tech CSE. My work sits between
                application security and full-stack development—understanding how systems fail in
                practice and writing tools that catch those issues early.
              </p>
              <p className="max-w-[60ch] text-base font-light leading-relaxed text-[#525049] sm:text-lg">
                Recently, I shipped <strong className="font-medium text-[#141413]">ShipSafe</strong>{' '}
                in TypeScript and Next.js for passive HTTP security hygiene checks, and I am
                building <strong className="font-medium text-[#141413]">SteelBOX</strong> in Python
                for container runtime snapshot analysis.
              </p>
            </div>

            <dl className="divide-y divide-[#e2ddd3] border-t border-b border-[#e2ddd3]">
              {SKILLS.map((row) => (
                <div
                  key={row.category}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-4"
                >
                  <dt className="text-sm font-medium text-[#141413]">{row.category}</dt>
                  <dd className="text-sm font-light leading-relaxed text-[#525049]">{row.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ================================================================
           PROJECTS
           ================================================================ */}
        <section
          id="projects"
          ref={projectsRef}
          className="mx-auto max-w-[1040px] scroll-mt-24 border-t border-[#e2ddd3] px-6 py-20 sm:px-8"
        >
          <TextReveal
            as="h2"
            text="Projects"
            className="mb-12 text-3xl font-medium tracking-[-0.03em] text-[#141413] sm:text-4xl"
          />

          <div className="flex flex-col gap-16">
            {/* ShipSafe */}
            <article className="grid grid-cols-1 items-start gap-8 border-b border-[#e2ddd3] pb-16 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
              <motion.div style={{ y: shipSafeMediaY }}>
                <ShipSafeShowcase items={SHIPSAFE_GALLERY} />
              </motion.div>

              <div className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-medium tracking-tight text-[#141413]">
                    <span translate="no">ShipSafe</span>
                  </h3>
                  <span className="font-mono text-xs text-[#166534]">Deployed</span>
                </div>

                <p className="text-sm font-medium text-[#525049]">
                  Passive Security Hygiene Auditor
                </p>

                <p className="text-base font-light leading-relaxed text-[#525049]">
                  A read-only web security auditor that inspects public HTTP responses for leaked
                  secrets, exposed source maps, and missing security headers—producing letter grades
                  and copy-paste remediation prompts.
                </p>

                <p className="font-mono text-xs text-[#6e6b62]">
                  Next.js · TypeScript · Security Auditing
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="https://shipsafe-sooty.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-medium text-[#fcfbf8] transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2 active:scale-95"
                  >
                    <span>Live App</span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>

                  <a
                    href="https://github.com/Hemanth7513/ShipSafe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 border-b border-[#c9c2b4] pb-0.5 text-xs font-medium text-[#141413] transition-colors hover:border-[#166534] hover:text-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </article>

            {/* SteelBOX */}
            <article className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
              <motion.div style={{ y: steelBoxMediaY }} className="flex flex-col gap-2">
                <AsciinemaEmbed src="/casts/steelbox-audit.cast" />
                <p className="text-xs text-[#6e6b62]">
                  Interactive CLI recording — press play to inspect the SteelBOX scan pipeline.
                </p>
              </motion.div>

              <div className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-medium tracking-tight text-[#141413]">
                    <span translate="no">SteelBOX</span>
                  </h3>
                  <span className="font-mono text-xs text-[#9a5b13]">Ongoing</span>
                </div>

                <p className="text-sm font-medium text-[#525049]">
                  Container Vulnerability Analysis Framework
                </p>

                <p className="text-base font-light leading-relaxed text-[#525049]">
                  A modular CLI framework that captures runtime Docker filesystem snapshots, extracts{' '}
                  <code className="rounded bg-[#eae5da] px-1.5 py-0.5 font-mono text-[13px] text-[#141413]">
                    docker inspect
                  </code>{' '}
                  context, and correlates findings into risk-ranked JSON and HTML reports.
                </p>

                <p className="font-mono text-xs text-[#6e6b62]">Python · Docker API · SQLite</p>

                <p className="text-xs text-[#6e6b62]">CLI prototype — repository private.</p>
              </div>
            </article>
          </div>
        </section>

        {/* ================================================================
           EDUCATION
           ================================================================ */}
        <section
          id="journey"
          className="mx-auto max-w-[1040px] scroll-mt-24 border-t border-[#e2ddd3] px-6 py-20 sm:px-8"
        >
          <TextReveal
            as="h2"
            text="Education"
            className="mb-10 text-3xl font-medium tracking-[-0.03em] text-[#141413] sm:text-4xl"
          />

          <div className="divide-y divide-[#e2ddd3] border-t border-b border-[#e2ddd3]">
            {EDUCATION.map((item) => (
              <div
                key={item.num}
                className="group grid grid-cols-1 items-baseline gap-2 py-6 md:grid-cols-[48px_1.4fr_2fr_120px] md:gap-4"
              >
                <span className="font-mono text-xs text-[#6e6b62] tabular-nums transition-colors group-hover:text-[#166534]">
                  {item.num}
                </span>

                <div>
                  <div className="text-base font-medium text-[#141413]">{item.degree}</div>
                  <div className="text-sm text-[#525049]">{item.institution}</div>
                </div>

                <p className="text-sm font-light leading-relaxed text-[#525049]">{item.summary}</p>

                <span className="font-mono text-xs text-[#525049] tabular-nums md:text-right">
                  {item.years}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
           CONTACT
           ================================================================ */}
        <section
          id="contact"
          className="mx-auto max-w-[1040px] scroll-mt-24 border-t border-[#e2ddd3] px-6 py-20 sm:px-8"
        >
          <TextReveal
            as="h2"
            text="Contact"
            className="mb-10 text-3xl font-medium tracking-[-0.03em] text-[#141413] sm:text-4xl"
          />

          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[1fr_1.3fr]">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3 border-b border-[#e2ddd3] pb-4">
                <a
                  href="mailto:hemaxtth@gmail.com"
                  className="text-lg font-normal text-[#141413] transition-colors hover:text-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]"
                >
                  hemaxtth@gmail.com
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] active:scale-95 ${
                    copiedEmail
                      ? 'border-[#166534]/40 bg-[#e7f0ea] text-[#14532d]'
                      : 'border-[#d4cec2] bg-[#fcfbf8] text-[#525049] hover:border-[#141413] hover:text-[#141413]'
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copiedEmail ? 'check' : 'copy'}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex"
                    >
                      {copiedEmail ? (
                        <Check size={12} aria-hidden="true" />
                      ) : (
                        <Copy size={12} aria-hidden="true" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href="https://www.linkedin.com/in/hemanth-k-57a977343/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-1.5 py-1 text-base text-[#525049] transition-colors hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href="https://github.com/Hemanth7513"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-1.5 py-1 text-base text-[#525049] transition-colors hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            <div>
              {formStatus === 'sent' ? (
                <div className="flex flex-col items-start gap-4 py-2" aria-live="polite">
                  <p className="text-base font-medium leading-relaxed text-[#14532d]">
                    Opened an email draft to{' '}
                    <span className="underline">hemaxtth@gmail.com</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormStatus('idle')}
                    className="cursor-pointer rounded-full border border-[#d4cec2] bg-[#fcfbf8] px-5 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:border-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="flex flex-col gap-6" onSubmit={handleContactSubmit}>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-name" className="text-xs font-medium text-[#525049]">
                      Name
                    </label>
                    <input
                      type="text"
                      id="c-name"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Your name…"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="border-b border-[#d4cec2] bg-transparent py-2 text-base text-[#141413] transition-colors placeholder:text-[#7c786e] focus-visible:border-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/20"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-email" className="text-xs font-medium text-[#525049]">
                      Email
                    </label>
                    <input
                      type="email"
                      id="c-email"
                      name="email"
                      autoComplete="email"
                      spellCheck={false}
                      required
                      placeholder="you@example.com…"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="border-b border-[#d4cec2] bg-transparent py-2 text-base text-[#141413] transition-colors placeholder:text-[#7c786e] focus-visible:border-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/20"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-msg" className="text-xs font-medium text-[#525049]">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      name="message"
                      rows="4"
                      required
                      placeholder="Project, internship, or question…"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="resize-y border-b border-[#d4cec2] bg-transparent py-2 text-base text-[#141413] transition-colors placeholder:text-[#7c786e] focus-visible:border-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-fit cursor-pointer rounded-full bg-[#141413] px-7 py-3 text-sm font-medium text-[#fcfbf8] transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2 active:scale-[0.98]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
         FOOTER
         ================================================================ */}
      <footer className="border-t border-[#2a2b27] bg-[#141413] px-6 py-10 text-[#f4f1ea] sm:px-8">
        <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-6 text-xs text-[#f4f1ea]/65">
          <span>&copy; {new Date().getFullYear()} K Hemanth Sai Venkat</span>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="mailto:hemaxtth@gmail.com"
              className="transition-colors hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/50"
            >
              hemaxtth@gmail.com
            </a>
            <a
              href="https://github.com/Hemanth7513"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/50"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hemanth-k-57a977343/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/50"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#f4f1ea]/15 px-3 py-1 text-[#f4f1ea]/85 transition-colors hover:border-[#f4f1ea]/40 hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60"
            >
              <span>Back to Top</span>
              <ArrowUp size={12} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
