import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export const CTASection: React.FC = () => {
  const handleScrollTo = (href: string) => {
    const target = document.querySelector(href) as HTMLElement;
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-emerald-900 to-emerald-800 text-white text-center">
      {/* Background glowing decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <span className="font-inter text-xs font-bold text-yellow-500 uppercase tracking-widest bg-white/5 border border-white/10 px-4 py-1.5 rounded-full inline-block">
            Limited Luxury Residences Available
          </span>
          
          <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Schedule Your Site Visit Today
          </h2>
          
          <p className="font-inter text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Experience the architectural layouts, construction standards, and beautiful locales first-hand. Request a free site visit pickup and let our executives guide you.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => handleScrollTo('#contact')}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-950 font-inter text-sm font-bold uppercase tracking-wider rounded-full hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
            >
              <Calendar size={16} />
              <span>Book Site Visit</span>
            </button>
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 hover:border-white text-white font-inter text-sm font-bold uppercase tracking-wider rounded-full hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Phone size={16} />
              <span>Call Now</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
