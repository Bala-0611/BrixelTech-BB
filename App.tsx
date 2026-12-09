
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Careers from './components/Careers';
import LoadingScreen from './components/LoadingScreen';

export type ActivePage = 'home' | 'careers';

const isCareersUrl = () =>
  typeof window !== 'undefined' &&
  (window.location.pathname === '/careers' || window.location.hash === '#careers');

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    isCareersUrl() ? 'careers' : 'home'
  );

  const handleVideoReady = useCallback(() => {
    setIsVideoReady(true);
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      if (isCareersUrl()) {
        setActivePage('careers');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setActivePage('home');
      }
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const navigateToCareers = useCallback(() => {
    setActivePage('careers');
    if (window.location.pathname !== '/careers') {
      window.history.pushState(null, '', '/careers');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHome = useCallback((sectionId?: string) => {
    if (sectionId === 'footer') {
      const footerEl = document.getElementById('footer');
      if (footerEl) {
        footerEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    setActivePage('home');

    if (sectionId) {
      window.history.pushState(null, '', `/#${sectionId}`);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.history.pushState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      {/* High-Performance Typographic Loading Screen */}
      {isLoading && (
        <LoadingScreen
          isVideoReady={activePage === 'careers' || isVideoReady}
          onComplete={() => setIsLoading(false)}
        />
      )}

      {/* Main Website Container with Smooth Unveil */}
      <div
        className={`relative min-h-screen text-white transition-opacity duration-700 ease-out ${
          isLoading
            ? 'opacity-0 pointer-events-none'
            : 'opacity-100'
        }`}
      >
        {/* Background with retro filter */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/red.jpg')",
            filter: 'grayscale(80%) contrast(1.1) brightness(0.9)',
          }}
        ></div>
        {/* Content with overlay */}
        <div className="relative bg-black/50 min-h-screen flex flex-col">
          <Header
            activePage={activePage}
            onNavigateCareers={navigateToCareers}
            onNavigateHome={navigateToHome}
          />
          <main className="flex-1">
            {activePage === 'careers' ? (
              <Careers onBackHome={() => navigateToHome()} />
            ) : (
              <>
                <Hero onVideoReady={handleVideoReady} />
                <div id="about">
                  <About />
                </div>
                <div id="services">
                  <Services />
                </div>
                <div id="projects">
                  <Projects />
                </div>
                <div id="testimonials">
                  <Testimonials />
                </div>
                <div id="contact">
                  <Contact />
                </div>
              </>
            )}
          </main>
          <div id="footer">
            <Footer
              onNavigateCareers={navigateToCareers}
              onNavigateHome={navigateToHome}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default App;