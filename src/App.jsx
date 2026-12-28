import React, { useState, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import {
  MotionConfig,
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
} from 'framer-motion';
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Code2,
  Globe,
  Wrench,
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Copy,
  Check,
  Send,
  Command as CommandIcon,
} from 'lucide-react';

import FloatingDock from './components/ui/FloatingDock';
import CommandMenu from './components/ui/CommandMenu';
import TextReveal from './components/ui/TextReveal';
import Marquee from './components/ui/Marquee';
import SpotlightCard from './components/ui/SpotlightCard';
import MagneticButton from './components/ui/MagneticButton';
import TerminalPreview from './components/ui/TerminalPreview';

const EASE = [0.16, 1, 0.3, 1];

const GithubIcon = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const NAV_ITEMS = [
  { id: 'hero', index: '00', label: 'Home' },
  { id: 'about', index: '01', label: 'About Me' },
  { id: 'projects', index: '02', label: 'Projects' },
  { id: 'journey', index: '03', label: 'Journey' },
  { id: 'contact', index: '04', label: 'Contact Me' },
];

const SKILL_GROUPS = [
  {
    title: 'Cybersecurity',
    icon: Shield,
    skills: ['Network Protocols', 'Maltego', 'Wireshark', 'Security Auditing'],
  },
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Python', 'C', 'TypeScript', 'JavaScript'],
  },
  {
    title: 'Full-Stack Web',
    icon: Globe,
    skills: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['Git / GitHub', 'Docker', 'Linux', 'Canva', 'VN'],
  },
];

const PROJECTS = [
  {
    id: 'shipsafe',
    title: 'ShipSafe',
    subtitle: 'Passive Security Hygiene Auditor',
    status: 'Deployed',
    isLive: true,
    description:
      'A passive, read-only security auditor for web apps that inspects public HTTP responses for leaked secrets, exposed source maps, and missing security headers—producing letter grades and AI fix prompts.',
    tech: ['Next.js', 'TypeScript', 'Security Auditing'],
    githubUrl: 'https://github.com/Hemanth7513/ShipSafe',
    liveUrl: 'https://shipsafe-sooty.vercel.app/',
    preview: {
      domain: 'shipsafe-sooty.vercel.app',
      badge: 'GRADE A+ · 100/100',
      icon: ShieldAlert,
      checks: ['CSP & HSTS', 'Secret Entropy', 'Source Map Guard', 'SSRF Filter'],
      tabs: [
        {
          label: 'Audit',
          lines: [
            { label: 'Strict-Transport-Security & CSP', status: 'PASS', ok: true },
            { label: 'JWT service_role / Secret Entropy', status: 'CLEAN', ok: true },
            { label: 'Public Source Maps (.js.map)', status: 'NONE', ok: true },
          ],
        },
        {
          label: 'Defenses',
          lines: [
            { label: 'RFC 6890 / 1918 SSRF Guard', status: 'ACTIVE', ok: true },
            { label: 'SPA Catch-All Signature Filter', status: 'VERIFIED', ok: true },
            { label: 'Remediation AI Prompt Output', status: 'READY', ok: true },
          ],
        },
      ],
      gallery: [
        {
          src: '/gallery/shipsafe-home.png',
          width: 1280,
          height: 800,
          alt: 'ShipSafe desktop auditor interface',
        },
        {
          src: '/gallery/shipsafe-mobile.png',
          width: 390,
          height: 844,
          alt: 'ShipSafe mobile responsive view',
        },
        {
          src: '/gallery/shipsafe-banner.svg',
          width: 1200,
          height: 360,
          alt: 'ShipSafe architecture banner',
        },
      ],
    },
  },
  {
    id: 'steelbox',
    title: 'SteelBOX',
    subtitle: 'Container-First Vulnerability Analysis Framework',
    status: 'Ongoing',
    isLive: false,
    description:
      'A modular CLI framework that captures runtime Docker filesystem snapshots, extracts docker inspect context, and correlates findings into risk-ranked JSON and HTML reports.',
    tech: ['Python', 'Docker API', 'SQLite'],
    preview: {
      domain: 'steelbox audit --target api:latest',
      badge: 'CLI · RESEARCH',
      icon: ShieldCheck,
      checks: ['docker export', 'docker inspect', 'Correlation Engine', 'JSON / HTML'],
      tabs: [
        {
          label: 'Terminal Cast',
          castSrc: '/casts/steelbox-audit.cast',
        },
        {
          label: 'Pipeline',
          lines: [
            { label: 'Orchestrator & Snapshot Collector', status: 'TAR', ok: true },
            { label: 'Static Scanner + Runtime Context', status: 'CORRELATE', ok: true },
            { label: 'SQLite Scan History & HTML Report', status: 'LOCAL', ok: true },
          ],
        },
      ],
    },
  },
];

const JOURNEY = [
  {
    num: '01',
    title: 'B.Tech CSE (Cybersecurity)',
    type: 'Education',
    subtitle: 'Final Year',
    desc: 'Analyzing container threat vectors, auditing network protocols, and building automated scanning scripts.',
    date: '2023 – Present',
  },
  {
    num: '02',
    title: 'Class XII (CBSE)',
    type: 'Education',
    subtitle: 'Viva The School, Namburu',
    desc: 'Completed senior secondary education with a focus on Mathematics, Physics, Chemistry, and Computer Science.',
    date: '2021 – 2023',
  },
  {
    num: '03',
    title: 'Class X (CBSE)',
    type: 'Education',
    subtitle: 'Nalanda Vidya Niketan',
    desc: 'Completed secondary education with distinction, building strong analytical and mathematical foundations.',
    date: '2019 – 2021',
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
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const footerRef = useRef(null);

  // Lenis inertial smooth scrolling
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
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

  // Top scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  // Gentle, nuisance-free Hero parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroCopyY = useSpring(useTransform(heroScroll, [0, 1], [0, -14]), {
    stiffness: 120,
    damping: 26,
  });
  const heroCardY = useSpring(useTransform(heroScroll, [0, 1], [0, 26]), {
    stiffness: 120,
    damping: 26,
  });
  const marqueeLeft = useTransform(heroScroll, [0, 1], ['0%', '-4%']);
  const marqueeRight = useTransform(heroScroll, [0, 1], ['-2%', '3%']);

  // Editorial counter-parallax in About section
  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const aboutSkillsY = useSpring(useTransform(aboutScroll, [0, 1], [16, -16]), {
    stiffness: 110,
    damping: 28,
  });

  // Subtle column depth parallax in Projects section
  const { scrollYProgress: projectsScroll } = useScroll({
    target: projectsRef,
    offset: ['start end', 'end start'],
  });
  const projectLeftY = useSpring(useTransform(projectsScroll, [0, 1], [8, -8]), {
    stiffness: 110,
    damping: 28,
  });
  const projectRightY = useSpring(useTransform(projectsScroll, [0, 1], [22, -4]), {
    stiffness: 110,
    damping: 28,
  });

  // Calm footer wordmark parallax
  const { scrollYProgress: footerScroll } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const footerWordmarkY = useTransform(footerScroll, [0, 1], [26, 0]);
  const footerWordmarkOpacity = useTransform(footerScroll, [0, 1], [0.55, 1]);

  // Subtle tactile 2.5deg tilt on the Hero dossier card
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const cardRotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [2.5, -2.5]), {
    stiffness: 140,
    damping: 26,
  });
  const cardRotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-2.5, 2.5]), {
    stiffness: 140,
    damping: 26,
  });

  const handleHeroPointerMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleHeroPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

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
      { threshold: [0.22, 0.55], rootMargin: '-10% 0px -30% 0px' }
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[1300] focus:rounded-full focus:bg-[#141413] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#fcfbf8] focus:shadow-lg"
      >
        Skip to Main Content
      </a>

      <div className="page-backdrop-grid" aria-hidden="true" />

      <div
        className="pointer-events-none fixed top-0 right-0 left-0 z-[1100] h-[3px] bg-[#e2ddd3]"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-left bg-[#166534]"
          style={{ scaleX }}
        />
      </div>

      <FloatingDock
        navItems={NAV_ITEMS}
        activeSection={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onNavigate={scrollToSection}
        onOpenCommand={() => {
          setMenuOpen(false);
          setCommandOpen(true);
        }}
      />

      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        navItems={NAV_ITEMS}
        onNavigate={scrollToSection}
        onCopyEmail={handleCopyEmail}
      />

      <main id="main-content" className="relative z-[1]">
        {/* ================================================================
           HERO SECTION
           ================================================================ */}
        <section
          id="hero"
          ref={heroRef}
          onMouseMove={handleHeroPointerMove}
          onMouseLeave={handleHeroPointerLeave}
          className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-20 sm:pb-16"
        >
          <div
            className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center gap-[1.5vh] overflow-hidden"
            aria-hidden="true"
          >
            <Marquee text="k hemanth sai venkat · " duration={42} scrollX={marqueeLeft} />
            <Marquee
              text="cse cybersecurity student · "
              reverse
              duration={48}
              scrollX={marqueeRight}
            />
            <Marquee
              text="open to work · security & full-stack · "
              duration={54}
              scrollX={marqueeLeft}
            />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
            <motion.div
              style={{ y: heroCopyY }}
              className="flex max-w-xl flex-col items-start gap-5 text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-[#e2ddd3] bg-[#fcfbf8]/90 px-3.5 py-1.5 text-xs font-medium text-[#3b3933] shadow-sm backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#166534]" aria-hidden="true" />
                <span>B.Tech CSE (Cybersecurity) · Open to Work</span>
                <button
                  type="button"
                  onClick={() => setCommandOpen(true)}
                  aria-label="Open Command Menu (Ctrl+K)"
                  className="hidden cursor-pointer items-center gap-1 rounded-full border border-[#e2ddd3] bg-[#f4f1ea] px-1.5 py-0.5 font-mono text-[10px] text-[#525049] transition-colors hover:border-[#c9c2b4] hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/50 sm:inline-flex"
                >
                  <CommandIcon size={10} aria-hidden="true" />K
                </button>
              </motion.div>

              <TextReveal
                as="h1"
                immediate
                delay={0.06}
                text="K Hemanth Sai Venkat"
                className="text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-[#141413]"
              />

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
                className="max-w-[46ch] text-base font-light leading-relaxed text-[#525049] sm:text-lg"
              >
                Engineering secure web apps and automated security tooling — from passive HTTP
                hygiene auditors to container vulnerability scanners.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: EASE }}
                className="mt-1 flex flex-wrap items-center gap-3"
              >
                <MagneticButton>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('projects');
                    }}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-medium text-[#fcfbf8] shadow-[0_12px_26px_-10px_rgba(20,20,19,0.45)] transition-[background-color,transform] hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2 active:scale-[0.98]"
                  >
                    <span>Explore Projects</span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    />
                  </a>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('contact');
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d4cec2] bg-[#fcfbf8]/90 px-6 py-3 text-sm font-medium text-[#141413] backdrop-blur-md transition-[background-color,border-color] hover:border-[#141413] hover:bg-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2"
                  >
                    <span>Get in Touch</span>
                  </a>
                </MagneticButton>
              </motion.div>
            </motion.div>

            {/* Interactive Security Dossier Card */}
            <motion.div
              style={{ y: heroCardY, perspective: 1100 }}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
              className="w-full max-w-[440px] shrink-0"
            >
              <motion.div
                style={{
                  rotateX: cardRotateX,
                  rotateY: cardRotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative overflow-hidden rounded-3xl border border-[#2a2b27] bg-[#141513] p-6 text-[#f4f1ea] shadow-[0_28px_64px_-20px_rgba(20,20,19,0.34)]"
              >
                <div className="relative z-10 flex items-center justify-between border-b border-[#f4f1ea]/10 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#a7a49a]">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span translate="no">hemanth@sec-lab</span>
                  </div>
                  <span className="rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-[#d6d2c7]">
                    CSE · 2027
                  </span>
                </div>

                <div className="relative z-10 mt-5 space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between rounded-xl border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-3.5 py-2.5">
                    <span className="text-[#a7a49a]">Focus</span>
                    <span className="text-[#fcfbf8]">AppSec &amp; Full-Stack</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-3.5 py-2.5">
                    <span className="text-[#a7a49a]">Flagship</span>
                    <a
                      href="https://shipsafe-sooty.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded text-emerald-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
                    >
                      <span translate="no">ShipSafe</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-3.5 py-2.5">
                    <span className="text-[#a7a49a]">Research</span>
                    <a
                      href="#projects"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('projects');
                      }}
                      className="rounded text-amber-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/60"
                    >
                      <span translate="no">SteelBOX</span> Container CLI
                    </a>
                  </div>
                </div>

                <div className="relative z-10 mt-5 flex flex-wrap gap-1.5 border-t border-[#f4f1ea]/10 pt-4">
                  {['Next.js', 'Python', 'Docker', 'Security Audits'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/[0.05] px-2.5 py-1 font-mono text-[10px] text-[#d6d2c7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="absolute bottom-5 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-[#525049] uppercase hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/50"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>Scroll</span>
            <ArrowDown size={13} aria-hidden="true" />
          </motion.a>
        </section>

        {/* ================================================================
           ABOUT SECTION (with subtle editorial counter-parallax)
           ================================================================ */}
        <section
          id="about"
          ref={aboutRef}
          className="mx-auto max-w-[1180px] scroll-mt-24 border-t border-[#e2ddd3] px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mb-12">
            <TextReveal
              as="h2"
              text="Studying Cybersecurity, Building Products."
              className="max-w-[20ch] text-[clamp(2rem,4.2vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.03em]"
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.05fr_1fr]">
            <motion.div
              className="flex flex-col gap-5"
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <p className="max-w-[65ch] text-lg font-light leading-relaxed text-[#525049] sm:text-xl">
                I&apos;m <strong className="font-medium text-[#141413]">K Hemanth Sai Venkat</strong>,
                a final-year B.Tech Computer Science student specializing in{' '}
                <strong className="font-medium text-[#141413]">Cybersecurity</strong>.
              </p>
              <p className="max-w-[65ch] text-lg font-light leading-relaxed text-[#525049] sm:text-xl">
                With a security-first mindset, I build passive web security auditors, inspect
                container runtime snapshots, and engineer full-stack React, Next.js, and Node.js
                applications with defensive defaults.
              </p>
            </motion.div>

            <motion.div style={{ y: aboutSkillsY }} className="grid grid-cols-1 gap-3.5">
              {SKILL_GROUPS.map((group, idx) => {
                const Icon = group.icon;
                return (
                  <motion.div
                    key={group.title}
                    initial={{ y: 12 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.5, delay: idx * 0.04, ease: EASE }}
                  >
                    <SpotlightCard className="p-5 transition-transform duration-300 hover:-translate-y-0.5">
                      <div className="mb-3.5 flex items-center gap-2.5 text-sm font-medium text-[#141413]">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#e2ddd3] bg-[#f4f1ea] text-[#166534]"
                        >
                          <Icon size={15} strokeWidth={1.9} />
                        </span>
                        <span>{group.title}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-[#e2ddd3] bg-[#f4f1ea] px-3 py-1 text-xs font-normal text-[#383631] transition-[background-color,border-color,color,transform] hover:border-[#166534] hover:bg-[#e7f0ea] hover:text-[#14532d] active:scale-95"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ================================================================
           PROJECTS SECTION (with subtle column parallax)
           ================================================================ */}
        <section
          id="projects"
          ref={projectsRef}
          className="mx-auto max-w-[1180px] scroll-mt-24 border-t border-[#e2ddd3] px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mb-12">
            <TextReveal
              as="h2"
              text="Selected Works."
              className="max-w-[20ch] text-[clamp(2rem,4.2vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.03em]"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                style={{ y: idx === 0 ? projectLeftY : projectRightY }}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE }}
                whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE } }}
                className="group"
              >
                <SpotlightCard className="flex h-full flex-col gap-5 p-5 shadow-[0_8px_28px_-14px_rgba(20,20,19,0.08)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgba(20,20,19,0.14)]">
                  <TerminalPreview project={project} />

                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-2xl font-medium tracking-tight text-[#141413]">
                        <span translate="no">{project.title}</span>
                      </h3>
                      <span className="text-sm text-[#525049]">{project.subtitle}</span>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider uppercase ${
                        project.isLive
                          ? 'bg-[#e7f0ea] text-[#14532d]'
                          : 'bg-[#f7efe2] text-[#9a5b13]'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                      <span>{project.status}</span>
                    </span>
                  </div>

                  <p className="text-[15px] font-light leading-relaxed text-[#525049]">
                    {project.description}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#e2ddd3] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#e2ddd3] bg-[#f4f1ea] px-2.5 py-1 text-xs text-[#525049]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#d4cec2] bg-[#fcfbf8] px-3.5 text-xs font-medium text-[#141413] transition-[background-color,border-color,color] hover:border-[#141413] hover:bg-[#141413] hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2"
                          title="GitHub Code"
                        >
                          <GithubIcon size={14} />
                          <span>Code</span>
                        </a>
                      )}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/live inline-flex h-9 items-center gap-1.5 rounded-full bg-[#141413] px-3.5 text-xs font-medium text-[#fcfbf8] transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2 active:scale-95"
                          title="Live Demo"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight
                            size={14}
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                          />
                        </a>
                      ) : (
                        <span className="rounded-full border border-dashed border-[#c9c2b4] px-3 py-1.5 font-mono text-[11px] text-[#525049]">
                          Local Research
                        </span>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ================================================================
           JOURNEY SECTION
           ================================================================ */}
        <section
          id="journey"
          className="mx-auto max-w-[1180px] scroll-mt-24 border-t border-[#e2ddd3] px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mb-12">
            <TextReveal
              as="h2"
              text="Education & Journey."
              className="max-w-[20ch] text-[clamp(2rem,4.2vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.03em]"
            />
          </div>

          <div className="flex flex-col">
            {JOURNEY.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ y: 12 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE }}
                className="group/row grid grid-cols-1 items-baseline gap-3 rounded-xl border-b border-[#e2ddd3] px-3 py-6 transition-[background-color,transform] duration-300 hover:translate-x-1 hover:bg-[#fcfbf8] md:grid-cols-[0.5fr_1.6fr_2.4fr_1.1fr] md:gap-4 md:px-4 md:py-8"
              >
                <div className="font-mono text-xs text-[#6e6b62] tabular-nums transition-colors group-hover/row:text-[#166534]">
                  {item.num}
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-medium text-[#141413]">{item.title}</span>
                    <span className="rounded-full bg-[#eae5da] px-2 py-0.5 font-mono text-[10px] tracking-wide text-[#525049] uppercase">
                      {item.type}
                    </span>
                  </div>
                  <span className="text-sm text-[#525049]">{item.subtitle}</span>
                </div>

                <p className="text-sm font-light leading-relaxed text-[#525049] md:text-[15px]">
                  {item.desc}
                </p>

                <div className="font-mono text-xs text-[#525049] tabular-nums md:text-right">
                  {item.date}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================================================================
           CONTACT SECTION
           ================================================================ */}
        <section
          id="contact"
          className="mx-auto max-w-[1180px] scroll-mt-24 border-t border-[#e2ddd3] px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mb-12">
            <TextReveal
              as="h2"
              text="Let's Build Something Secure."
              className="max-w-[20ch] text-[clamp(2rem,4.2vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.03em]"
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[1fr_1.35fr]">
            <motion.div
              className="flex flex-col gap-4"
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div className="flex flex-wrap items-center gap-3 border-b border-[#e2ddd3] pb-4">
                <a
                  href="mailto:hemaxtth@gmail.com"
                  className="rounded text-xl font-normal text-[#383631] transition-colors hover:text-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/50"
                >
                  hemaxtth@gmail.com
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/50 active:scale-95 ${
                    copiedEmail
                      ? 'border-[#166534]/35 bg-[#e7f0ea] text-[#14532d]'
                      : 'border-[#d4cec2] bg-[#fcfbf8] text-[#525049] hover:border-[#141413] hover:text-[#141413]'
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copiedEmail ? 'check' : 'copy'}
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.75, opacity: 0 }}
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
                className="group/social inline-flex w-fit items-center gap-1.5 rounded py-1 text-xl font-normal text-[#525049] transition-[color,transform] hover:translate-x-1 hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/50"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5"
                />
              </a>

              <a
                href="https://github.com/Hemanth7513"
                target="_blank"
                rel="noopener noreferrer"
                className="group/social inline-flex w-fit items-center gap-1.5 rounded py-1 text-xl font-normal text-[#525049] transition-[color,transform] hover:translate-x-1 hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/50"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5"
                />
              </a>
            </motion.div>

            <motion.div
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
            >
              <SpotlightCard className="p-7 shadow-[0_10px_30px_-16px_rgba(20,20,19,0.08)] sm:p-8">
                {formStatus === 'sent' ? (
                  <div className="flex flex-col items-start gap-4 py-2" aria-live="polite">
                    <p className="text-base font-medium leading-relaxed text-[#14532d]">
                      Opened an email draft to{' '}
                      <span className="underline">hemaxtth@gmail.com</span>. Looking forward to
                      connecting.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormStatus('idle')}
                      className="cursor-pointer rounded-full border border-[#d4cec2] bg-[#fcfbf8] px-5 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:border-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/50"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form className="flex flex-col gap-6" onSubmit={handleContactSubmit}>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="c-name"
                        className="font-mono text-[11px] tracking-wider text-[#525049] uppercase"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="c-name"
                        name="name"
                        autoComplete="name"
                        required
                        placeholder="Arjun Sharma…"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="rounded-sm border-b border-[#d4cec2] bg-transparent py-2 text-base text-[#141413] transition-colors placeholder:text-[#7c786e] focus-visible:border-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/20"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="c-email"
                        className="font-mono text-[11px] tracking-wider text-[#525049] uppercase"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="c-email"
                        name="email"
                        autoComplete="email"
                        spellCheck={false}
                        required
                        placeholder="arjun@example.com…"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="rounded-sm border-b border-[#d4cec2] bg-transparent py-2 text-base text-[#141413] transition-colors placeholder:text-[#7c786e] focus-visible:border-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/20"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="c-msg"
                        className="font-mono text-[11px] tracking-wider text-[#525049] uppercase"
                      >
                        Message
                      </label>
                      <textarea
                        id="c-msg"
                        name="message"
                        rows="4"
                        required
                        placeholder="Hello, let’s talk about…"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="resize-y rounded-sm border-b border-[#d4cec2] bg-transparent py-2 text-base text-[#141413] transition-colors placeholder:text-[#7c786e] focus-visible:border-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/20"
                      />
                    </div>

                    <MagneticButton>
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141413] px-7 py-3 text-sm font-medium text-[#fcfbf8] transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2"
                      >
                        <span>Send Message</span>
                        <Send size={14} aria-hidden="true" />
                      </motion.button>
                    </MagneticButton>
                  </form>
                )}
              </SpotlightCard>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ================================================================
         FOOTER SECTION
         ================================================================ */}
      <footer
        ref={footerRef}
        className="relative z-[1] flex flex-col gap-14 overflow-hidden bg-[#141413] px-6 pt-20 pb-9 text-[#f4f1ea] sm:px-8"
      >
        <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-start justify-between gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] tracking-widest text-[#f4f1ea]/50 uppercase">
              Available for internships and full-time roles
            </span>
            <a
              href="mailto:hemaxtth@gmail.com"
              className="rounded text-[clamp(1.6rem,3.6vw,3rem)] font-light lowercase text-[#f4f1ea]/85 transition-colors hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/50"
            >
              hemaxtth@gmail.com
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div className="flex flex-col gap-2">
              <span className="mb-1 font-mono text-[11px] tracking-wider text-[#f4f1ea]/45 uppercase">
                Socials
              </span>
              <a
                href="https://github.com/Hemanth7513"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded text-sm text-[#f4f1ea]/75 transition-[color,transform] hover:translate-x-0.5 hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/50"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/hemanth-k-57a977343/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded text-sm text-[#f4f1ea]/75 transition-[color,transform] hover:translate-x-0.5 hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/50"
              >
                LinkedIn
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="mb-1 font-mono text-[11px] tracking-wider text-[#f4f1ea]/45 uppercase">
                Navigation
              </span>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="rounded text-sm text-[#f4f1ea]/75 transition-[color,transform] hover:translate-x-0.5 hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/50"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="pointer-events-none text-center text-[min(17vw,14rem)] font-extrabold lowercase leading-[0.82] tracking-[-0.05em] text-[#f4f1ea]/[0.05] select-none will-change-transform"
          style={{ y: footerWordmarkY, opacity: footerWordmarkOpacity }}
          aria-hidden="true"
        >
          hemanth
        </motion.div>

        <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-4 border-t border-[#f4f1ea]/10 pt-6 text-xs text-[#f4f1ea]/55">
          <span>&copy; {new Date().getFullYear()} K Hemanth Sai Venkat</span>
          <span>Cybersecurity Student Portfolio</span>
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f4f1ea]/15 bg-[#f4f1ea]/[0.08] px-3.5 py-1.5 text-xs text-[#f4f1ea]/85 transition-colors hover:bg-[#f4f1ea]/15 hover:text-[#fcfbf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60"
          >
            <span>Back to Top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </MotionConfig>
  );
}
