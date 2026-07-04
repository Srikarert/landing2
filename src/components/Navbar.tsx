import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  // Change navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Simple active section detection
      const scrollPosition = window.scrollY + 100;
      for (const item of menuItems) {
        const target = document.querySelector(item.href) as HTMLElement;
        if (target) {
          const top = target.offsetTop;
          const height = target.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href.substring(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href) as HTMLElement;
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md py-3 shadow-lg'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" onClick={(e) => handleScrollTo(e as any, '#home')} className="flex items-center">
              <Logo variant={isScrolled ? 'light' : 'dark'} />
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {menuItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className={`font-inter text-sm font-medium tracking-wide transition-all duration-300 relative py-1 ${
                      isActive
                        ? (isScrolled ? 'text-emerald-900 font-semibold' : 'text-yellow-500 font-semibold')
                        : isScrolled
                        ? 'text-gray-700 hover:text-emerald-900'
                        : 'text-white hover:text-yellow-500'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-500"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA Action Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <a
                href="tel:+919876543210"
                className={`flex items-center gap-2 px-4 py-2 border rounded-full font-inter text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:shadow-lg ${
                  isScrolled
                    ? 'border-emerald-900/20 text-emerald-900 hover:bg-emerald-900 hover:text-white'
                    : 'border-white/30 text-white hover:bg-white/10 hover:text-yellow-500'
                }`}
              >
                <Phone size={14} />
                <span>Call Now</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e as any, '#contact')}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-950 rounded-full font-inter text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5"
              >
                <Calendar size={14} />
                <span>Book Site Visit</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled
                  ? 'text-emerald-900 hover:bg-emerald-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[68px] left-0 w-full z-40 bg-white shadow-lg border-t border-emerald-100 lg:hidden overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 max-h-[80vh] overflow-y-auto bg-gray-50">
              <div className="flex flex-col space-y-3">
                {menuItems.map((item) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleScrollTo(e, item.href)}
                      className={`px-4 py-2 rounded-lg font-inter text-base font-medium transition-all ${
                        isActive
                          ? 'bg-emerald-100 text-emerald-900 font-semibold'
                          : 'text-gray-700 hover:bg-emerald-100 hover:text-emerald-900'
                      }`}
                    >
                      {item.name}
                    </a>
                  );
                })}
              </div>

              <div className="border-t border-emerald-900/10 pt-4 flex flex-col gap-3">
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 w-full py-3 border border-emerald-900/20 text-emerald-900 rounded-xl font-inter text-sm font-bold uppercase tracking-wider transition-all hover:bg-emerald-100"
                >
                  <Phone size={16} />
                  <span>Call Now</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleScrollTo(e as any, '#contact')}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-emerald-900 to-emerald-800 text-white rounded-xl font-inter text-sm font-bold uppercase tracking-wider transition-all"
                >
                  <Calendar size={16} />
                  <span>Book Site Visit</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
