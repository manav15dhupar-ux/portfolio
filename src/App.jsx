import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import { PaperGrain } from './components/PaperGrain';
import { ScrollProgress } from './components/ScrollProgress';
import { IntroCurtain } from './components/IntroCurtain';
import { Header } from './components/Header';
import { MenuOverlay } from './components/MenuOverlay';
import { Hero } from './sections/Hero';
import { ProofBand } from './sections/ProofBand';
import { About } from './sections/About';
import { Education } from './sections/Education';
import { Footer } from './sections/Footer';

const SkillsOrbit = lazy(() =>
  import('./sections/SkillsOrbit').then((module) => ({ default: module.SkillsOrbit }))
);
const Projects = lazy(() =>
  import('./sections/Projects').then((module) => ({ default: module.Projects }))
);
const Contact = lazy(() =>
  import('./sections/Contact').then((module) => ({ default: module.Contact }))
);

const SECTION_IDS = ['about', 'projects', 'education', 'contact'];

export default function App() {
  const lenisRef = useLenis();
  const menuButtonRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState({ x: 0, y: 0 });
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

  // Measure MENU button center so the circular clip-path expands from it
  const handleOpenMenu = useCallback(() => {
    const rect = menuButtonRef.current?.getBoundingClientRect();
    if (rect) {
      setMenuOrigin({
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2),
      });
    } else {
      setMenuOrigin({ x: window.innerWidth - 48, y: 32 });
    }
    setMenuOpen(true);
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
          onOpenMenu={handleOpenMenu}
          onNavigate={handleNavigate}
        />
        <MenuOverlay
          isOpen={menuOpen}
          activeSection={activeSection}
          origin={menuOrigin}
          onClose={handleCloseMenu}
          onNavigate={handleNavigate}
        />

        {/* Complete editorial portfolio */}
        <main>
          <Hero onNavigate={handleNavigate} />
          <ProofBand />
          <Suspense fallback={null}>
            <SkillsOrbit />
          </Suspense>
          <About />
          <Suspense fallback={null}>
            <Projects />
          </Suspense>
          <Education />
          <Suspense fallback={null}>
            <Contact />
          </Suspense>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
