import React from 'react';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { Facebook, Instagram, Linkedin, Youtube } from './SocialIcons';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href) as HTMLElement;
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-gray-950 text-white pt-20 pb-8 relative overflow-hidden border-t border-yellow-500/10">
      {/* Background soft glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-white/5">
          {/* Column 1: Logo, Info & Social Links */}
          <div className="lg:col-span-4 space-y-6">
            <Logo variant="dark" />
            <p className="font-inter text-sm text-gray-300 leading-relaxed max-w-sm">
              Sustaining real estate milestones across Tirupati. Crafting spaces with structural grade excellence, legal safety, and luxury details.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-yellow-500 hover:text-gray-950 text-white transition-colors" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-yellow-500 hover:text-gray-950 text-white transition-colors" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-yellow-500 hover:text-gray-950 text-white transition-colors" aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-yellow-500 hover:text-gray-950 text-white transition-colors" aria-label="YouTube">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-poppins text-xs font-extrabold uppercase tracking-widest text-yellow-500">
              Quick Links
            </h4>
            <ul className="space-y-2.5 font-inter text-sm text-gray-300">
              <li>
                <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="hover:text-yellow-500 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleScrollTo(e, '#about')} className="hover:text-yellow-500 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#projects" onClick={(e) => handleScrollTo(e, '#projects')} className="hover:text-yellow-500 transition-colors">Featured Projects</a>
              </li>
              <li>
                <a href="#amenities" onClick={(e) => handleScrollTo(e, '#amenities')} className="hover:text-yellow-500 transition-colors">Amenities</a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleScrollTo(e, '#gallery')} className="hover:text-yellow-500 transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#testimonials" onClick={(e) => handleScrollTo(e, '#testimonials')} className="hover:text-yellow-500 transition-colors">Testimonials</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleScrollTo(e, '#contact')} className="hover:text-yellow-500 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Projects */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-poppins text-xs font-extrabold uppercase tracking-widest text-yellow-500">
              Our Projects
            </h4>
            <ul className="space-y-2.5 font-inter text-sm text-gray-300">
              <li>
                <a href="#projects" onClick={(e) => handleScrollTo(e, '#projects')} className="hover:text-yellow-500 transition-colors">SKB Priya Woodz</a>
              </li>
              <li>
                <a href="#projects" onClick={(e) => handleScrollTo(e, '#projects')} className="hover:text-yellow-500 transition-colors">SKB Royal Palms</a>
              </li>
              <li>
                <a href="#projects" onClick={(e) => handleScrollTo(e, '#projects')} className="hover:text-yellow-500 transition-colors">SKB Emerald Meadows</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-poppins text-xs font-extrabold uppercase tracking-widest text-yellow-500">
              Contact &amp; Map
            </h4>
            <ul className="space-y-3 font-inter text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-yellow-500 shrink-0 mt-1" />
                <span>123, Leela Mahal Center, Tirupati, AP - 517501</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-yellow-500 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-yellow-500">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-yellow-500 shrink-0" />
                <a href="mailto:info@skbbuilders.com" className="hover:text-yellow-500">info@skbbuilders.com</a>
              </li>
            </ul>

            {/* Google Map mini preview */}
            <div className="mt-4 rounded-xl overflow-hidden shadow border border-white/10 h-28 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.291771146747!2d79.41618641482928!3d13.628469390427843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4f4ab02157a9cf%3A0xc48c084f7069221!2sTirupati%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1689254320980!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mini Map Location"
                className="opacity-75 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>

        {/* Footer Bottom copyright bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-inter text-gray-400">
          <p>© {currentYear} SKB Builders &amp; Developers. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            {/* Scroll to top button */}
            <button
              onClick={handleScrollToTop}
              className="p-2.5 rounded-full bg-white/5 hover:bg-yellow-500 hover:text-gray-950 text-white transition-all flex items-center justify-center border border-white/10"
              aria-label="Scroll to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
