import React, { useState, useEffect } from 'react';
import { MapPin, Building, CircleDollarSign, Search } from 'lucide-react';
import { motion } from 'framer-motion';

// Component for auto-animating stat numbers
const AnimatedCounter: React.FC<{ value: string; duration?: number }> = ({ value, duration = 1.5 }) => {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  const suffix = value.replace(/[0-9]/g, '');
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = numericValue;
    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    let timer = setInterval(() => {
      start += Math.ceil(end / 40); // Increment to make it look smooth
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [numericValue, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

export const Hero: React.FC = () => {
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchBudget, setSearchBudget] = useState('');

  const stats = [
    { label: 'Happy Families', value: '500+' },
    { label: 'Completed Projects', value: '20+' },
    { label: 'Years Experience', value: '10+' },
    { label: 'Legal Documentation', value: '100%' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Searching for properties in: ${searchLocation || 'Anywhere'}, Type: ${searchType || 'Any'}, Budget: ${searchBudget || 'Any'}`);
  };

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
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gray-950"
    >
      {/* Background Cinematic Image with Luxury Soft Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury apartment complex by SKB Builders"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-[pulse_8s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-gray-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">
        {/* Hero Headline and Info */}
        <div className="text-center max-w-4xl mt-6 lg:mt-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-ping" />
            <span className="font-inter text-xs font-semibold text-yellow-500 uppercase tracking-widest">
              A Legacy of Trusted Construction
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-poppins text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
          >
            Find Your Dream Home with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-200">
              SKB Builders &amp; Developers
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-inter text-base sm:text-lg lg:text-xl text-gray-300 mt-6 max-w-3xl mx-auto leading-relaxed"
          >
            Premium residential apartments, villas, and investment plots in prime locations with transparent pricing and trusted construction quality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mt-8"
          >
            <button
              onClick={() => handleScrollTo('#projects')}
              className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-950 font-inter text-sm font-bold uppercase tracking-wider rounded-full hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
            >
              Explore Projects
            </button>
            <button
              onClick={() => handleScrollTo('#contact')}
              className="px-8 py-4 border-2 border-white/20 hover:border-white text-white font-inter text-sm font-bold uppercase tracking-wider rounded-full hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-300"
            >
              Book Site Visit
            </button>
          </motion.div>
        </div>

        {/* Floating Property Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-full max-w-5xl mt-16 bg-gray-900/80 backdrop-blur-xl rounded-2xl sm:rounded-full p-6 sm:py-4 sm:px-8 shadow-2xl border border-white/10"
        >
          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
            {/* Location Field */}
            <div className="flex items-center gap-3 border-b sm:border-b-0 sm:border-r border-white/10 pb-3 sm:pb-0 sm:pr-4">
              <MapPin className="text-yellow-500 shrink-0" size={20} />
              <div className="w-full">
                <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                  Location
                </label>
                <select
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="bg-transparent text-white font-inter text-sm font-medium w-full focus:outline-none cursor-pointer mt-0.5"
                >
                  <option value="" className="bg-gray-900">Select Location</option>
                  <option value="tirupati" className="bg-gray-900">Tirupati Town</option>
                  <option value="alipiri" className="bg-gray-900">Alipiri Bypass</option>
                  <option value="karakambadi" className="bg-gray-900">Karakambadi Road</option>
                  <option value="renigunta" className="bg-gray-900">Renigunta Road</option>
                </select>
              </div>
            </div>

            {/* Property Type Field */}
            <div className="flex items-center gap-3 border-b sm:border-b-0 sm:border-r border-white/10 pb-3 sm:pb-0 sm:pr-4">
              <Building className="text-yellow-500 shrink-0" size={20} />
              <div className="w-full">
                <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                  Property Type
                </label>
                <select
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="bg-transparent text-white font-inter text-sm font-medium w-full focus:outline-none cursor-pointer mt-0.5"
                >
                  <option value="" className="bg-gray-900">Select Type</option>
                  <option value="apartment" className="bg-gray-900">Luxury Apartment</option>
                  <option value="villa" className="bg-gray-900">Premium Villa</option>
                  <option value="plot" className="bg-gray-900">Investment Plot</option>
                </select>
              </div>
            </div>

            {/* Budget Field */}
            <div className="flex items-center gap-3 border-b sm:border-b-0 pb-3 sm:pb-0 sm:pr-4">
              <CircleDollarSign className="text-yellow-500 shrink-0" size={20} />
              <div className="w-full">
                <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                  Budget
                </label>
                <select
                  value={searchBudget}
                  onChange={(e) => setSearchBudget(e.target.value)}
                  className="bg-transparent text-white font-inter text-sm font-medium w-full focus:outline-none cursor-pointer mt-0.5"
                >
                  <option value="" className="bg-gray-900">Select Budget</option>
                  <option value="40l-70l" className="bg-gray-900">₹40 Lakhs - ₹70 Lakhs</option>
                  <option value="70l-1.5cr" className="bg-gray-900">₹70 Lakhs - ₹1.5 Cr</option>
                  <option value="1.5cr-plus" className="bg-gray-900">₹1.5 Cr &amp; Above</option>
                </select>
              </div>
            </div>

            {/* Search Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-900 to-emerald-800 hover:from-emerald-800 hover:to-emerald-700 text-white font-inter text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300"
              >
                <Search size={16} />
                <span>Search</span>
              </button>
            </div>
          </form>
        </motion.div>

        {/* Animated Statistics Counters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="w-full max-w-5xl mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-t border-white/10 pt-8"
        >
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col">
              <span className="font-poppins text-3xl sm:text-4xl font-extrabold text-yellow-500">
                <AnimatedCounter value={stat.value} />
              </span>
              <span className="font-inter text-xs sm:text-sm text-gray-300 mt-2 font-medium tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
