import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import { PaperGrain } from './components/PaperGrain';
import { ScrollProgress } from './components/ScrollProgress';
import { IntroCurtain } from './components/IntroCurtain';
import { Header } from './components/Header';
import { MenuOverlay } from './components/MenuOverlay';
import { Hero } from './sections/Hero';
import { SkillsMarquee } from './sections/SkillsMarquee';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

const SECTION_IDS = ['about', 'projects', 'education', 'contact'];

export default function App() {
  const lenisRef = useLenis();
  const menuButtonRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Lock body & Lenis scroll while MENU overlay is open
  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, lenisRef]);

  // Track active section for MENU overlay highlighting
  useEffect(() => {
    const observers = [];
    const visibility = new Map();

    const updateActive = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
        return;
      }

      let bestId = '';
      let bestRatio = 0;
      visibility.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });

      if (bestId) setActiveSection(bestId);
    };

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibility.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });
          updateActive();
        },
        {
          rootMargin: '-18% 0px -35% 0px',
          threshold: [0, 0.15, 0.35, 0.6, 0.85],
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    window.addEventListener('scroll', updateActive, { passive: true });
    return () => {
      observers.forEach((obs) => obs.disconnect());
      window.removeEventListener('scroll', updateActive);
    };
  }, []);

  // Close overlay; return focus to MENU button when requested (CLOSE / ESC)
  const handleCloseMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    }
  }, []);

  // Smoothly scroll to internal anchor links via Lenis (with fixed-header offset)
  const handleNavigate = useCallback(
    (event, href, options = {}) => {
      if (!href?.startsWith('#')) return;
      event.preventDefault();

      // Always unlock scroll BEFORE scrolling (critical when navigating from MenuOverlay)
      document.body.style.overflow = '';
      lenisRef.current?.start();

      const performScroll = () => {
        if (href === '#top') {
          setActiveSection('');
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { duration: 1.05 });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
          return;
        }

        const sectionKey = href.replace('#', '');
        const target = document.getElementById(sectionKey);
        if (!target) return;

        setActiveSection(sectionKey);
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -64, duration: 1.05 });
        } else {
          const top = target.getBoundingClientRect().top + window.scrollY - 64;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      };

      if (options.fromMenu) {
        window.requestAnimationFrame(performScroll);
      } else {
        performScroll();
      }
    },
    [lenisRef]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg text-ink">
        {/* Global editorial atmosphere & UX utilities */}
        <PaperGrain />
        <ScrollProgress />
        <IntroCurtain />

        {/* Persistent editorial navigation */}
        <Header
          ref={menuButtonRef}
          menuOpen={menuOpen}
          onOpenMenu={() => setMenuOpen(true)}
          onNavigate={handleNavigate}
        />
        <MenuOverlay
          isOpen={menuOpen}
          activeSection={activeSection}
          onClose={handleCloseMenu}
          onNavigate={handleNavigate}
        />

        {/* Complete editorial portfolio */}
        <main>
          <Hero onNavigate={handleNavigate} />
          <SkillsMarquee />
          <About />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
