import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import HamburgerIcon from './icons/HamburgerIcon';
import CloseIcon from './icons/CloseIcon';
import type { ActivePage } from '../App';

interface HeaderProps {
  activePage: ActivePage;
  onNavigateCareers: () => void;
  onNavigateHome: (sectionId?: string) => void;
}

const navLinks = [
  { href: '#about', sectionId: 'about', label: 'About' },
  { href: '#services', sectionId: 'services', label: 'Services' },
  { href: '#projects', sectionId: 'projects', label: 'Projects' },
  { href: '#testimonials', sectionId: 'testimonials', label: 'Testimonials' },
  { href: '#careers', sectionId: 'careers', label: 'Careers' },
  { href: '#contact', sectionId: 'contact', label: 'Contact' },
  { href: '#footer', sectionId: 'footer', label: 'Footer' },
];

const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigateCareers,
  onNavigateHome,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);
    if (sectionId === 'careers') {
      onNavigateCareers();
    } else {
      onNavigateHome(sectionId);
    }
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
    onNavigateHome();
  };

  return (
    <>
      <header className={`w-full sticky top-0 z-50 px-8 md:px-16 flex justify-between items-center transition-all duration-500 ${
        isScrolled
          ? 'bg-black/60 backdrop-blur-lg border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.3)] py-4' 
          : 'bg-transparent border-b border-transparent py-6'
      }`}>
        <a
          href="#"
          onClick={handleBrandClick}
          className="flex items-center gap-2 md:gap-3 group shrink-0"
        >
          <Logo className="w-8 h-8 sm:w-10 sm:h-10" animated />
          <h1 className={`text-xl md:text-2xl font-black tracking-[0.15em] text-white whitespace-nowrap transition-opacity duration-300 ${isMenuOpen ? 'opacity-0 invisible md:opacity-100 md:visible' : 'opacity-100 visible'}`}>
            BRIXEL <span className="text-red-500">TECH</span>
          </h1>
        </a>
        <nav className="flex items-center gap-2 sm:gap-3 md:gap-6">
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isCareersActive =
                link.sectionId === 'careers' && activePage === 'careers';
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.sectionId)}
                  aria-current={isCareersActive ? 'page' : undefined}
                  className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-[0.18em] whitespace-nowrap shrink-0 transition-all duration-200 border ${
                    isCareersActive
                      ? 'text-white bg-white/10 border-red-500/40'
                      : 'text-white/70 hover:text-white hover:bg-white/5 border-transparent hover:border-white/10'
                  }`}
                >
                  {link.label.toUpperCase()}
                </a>
              );
            })}
          </div>
          {/* Mobile Careers Shortcut */}
          <a
            href="#careers"
            onClick={(e) => handleNavClick(e, 'careers')}
            aria-current={activePage === 'careers' ? 'page' : undefined}
            className={`md:hidden px-3 py-1.5 rounded-full text-[10px] font-bold tracking-[0.16em] whitespace-nowrap shrink-0 transition-all duration-200 border ${
              isMenuOpen ? 'opacity-0 invisible' : 'opacity-100 visible'
            } ${
              activePage === 'careers'
                ? 'text-white bg-white/10 border-red-500/40'
                : 'text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border-white/10'
            }`}
          >
            CAREERS
          </a>
          {/* Mobile menu button */}
          <button className="p-2 md:hidden text-white/80 hover:text-white focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#0a0a0a] bg-opacity-98 backdrop-blur-md z-40 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-5 px-6">
          {navLinks.map((link) => {
            const isCareersActive =
              link.sectionId === 'careers' && activePage === 'careers';
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.sectionId)}
                aria-current={isCareersActive ? 'page' : undefined}
                className={`w-full max-w-xs text-center px-6 py-3.5 rounded-full text-sm font-semibold tracking-[0.18em] transition-all duration-200 border shadow-sm ${
                  isCareersActive
                    ? 'text-white bg-white/15 border-red-500/50'
                    : 'text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/25'
                }`}
              >
                {link.label.toUpperCase()}
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Header;