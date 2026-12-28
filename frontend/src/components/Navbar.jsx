import React, { useState, useEffect, useMemo } from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';

const BASE_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { data: portfolio } = usePortfolioData();
  const hasExperience = (portfolio?.experiences?.length || 0) > 0;

  const navItems = useMemo(() => {
    if (!hasExperience) return BASE_NAV_ITEMS;
    return [
      BASE_NAV_ITEMS[0],
      BASE_NAV_ITEMS[1],
      { id: 'experience', label: 'Experience' },
      ...BASE_NAV_ITEMS.slice(2),
    ];
  }, [hasExperience]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Highlight the last section when scrolled near the bottom of the page
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (isAtBottom) {
        setActiveSection(navItems[navItems.length - 1].id);
        return;
      }

      // ScrollSpy section detection
      const scrollPosition = window.scrollY + 180;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.getElementById(navItems[i].id);
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  // Lock vertical scroll only while mobile menu is open (without overriding overflow-x: hidden)
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    document.body.style.overflowY = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflowY = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-800/80 shadow-md' 
          : 'bg-[#09090b]/40 backdrop-blur-sm border-b border-zinc-800/30'
      } ${isMobileMenuOpen ? 'bg-transparent border-b-0' : ''}`}>
        <div className={`container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
        }`}>
          <div className='flex justify-between items-center h-16 sm:h-18 md:h-20'>
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className='text-lg sm:text-xl md:text-2xl font-mono font-bold tracking-tight text-white cursor-pointer'
            >
              &lt;<span className="text-indigo-400">Virtus</span>/&gt;
            </a>

            {/* Desktop Navigation */}
            <div className='hidden lg:flex space-x-6 xl:space-x-8'>
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`transition-colors duration-200 relative group text-sm xl:text-base cursor-pointer font-medium ${
                      isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-indigo-500 transition-all duration-300 ${
                      isActive ? 'w-full shadow-[0_0_8px_rgba(99,102,241,0.8)]' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </a>
                );
              })}
            </div>

            {/* CTA Button */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className='hidden lg:block bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 xl:px-5 xl:py-2 rounded-xl transition-all duration-200 cursor-pointer text-sm shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] active:scale-95'
            >
              Let's Talk
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className='lg:hidden absolute top-1/2 -translate-y-1/2 right-4 sm:right-6 md:right-8 z-50'>
          <button
            className='text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-lg p-2 relative z-50'
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            <div className='relative w-6 h-6 flex flex-col justify-center items-center'>
              <span className={`absolute w-6 h-0.5 bg-white transition-all duration-300 ease-out ${
                isMobileMenuOpen ? 'rotate-45 bg-indigo-400' : '-translate-y-2'
              }`}></span>
              <span className={`absolute w-6 h-0.5 bg-white transition-all duration-300 ease-out ${
                isMobileMenuOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
              }`}></span>
              <span className={`absolute w-6 h-0.5 bg-white transition-all duration-300 ease-out ${
                isMobileMenuOpen ? '-rotate-45 bg-indigo-400' : 'translate-y-2'
              }`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        id="mobile-nav-menu"
        className={`lg:hidden fixed inset-0 w-screen h-screen transition-all duration-300 ease-out z-40 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {/* Background */}
        <div className="absolute inset-0 bg-[#09090b]/95 backdrop-blur-xl border-b border-zinc-800" />

        {/* Menu Content */}
        <div 
          className={`relative w-full h-full flex flex-col justify-center items-center px-6 transition-all duration-300 ${
            isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className='space-y-3.5 text-center w-full max-w-xs'>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <div key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`block w-full transition-all duration-200 py-3 px-6 text-base font-medium rounded-xl border ${
                      isActive
                        ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.3)]'
                        : 'text-zinc-300 hover:text-white hover:bg-zinc-900/60 border-transparent'
                    }`}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
            
            <div className='pt-4'>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className='block w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 text-base shadow-[0_0_15px_rgba(99,102,241,0.3)] active:scale-95'
              >
                Let's Connect
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;