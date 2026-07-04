import React, { useState } from 'react';
import { MapPin, ArrowRight, X, Home, Ruler, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Project {
  id: number;
  name: string;
  location: string;
  price: string;
  config: string;
  area: string;
  status: 'Under Construction' | 'Ready to Move' | 'Newly Launched';
  image: string;
  description: string;
  highlights: string[];
  amenities: string[];
}

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      name: 'SKB Priya Woodz',
      location: 'Alipiri Bypass Road, Tirupati',
      price: '₹75 Lakhs - ₹1.2 Cr',
      config: '2 & 3 BHK Apartments',
      area: '1,150 - 1,850 Sq.Ft.',
      status: 'Under Construction',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      description: 'SKB Priya Woodz brings you premium residential apartments designed with high-end architecture and modern spatial planning. Nestled near the scenic Alipiri foothills, this gated community offers breathtaking mountain views coupled with supreme city connectivity.',
      highlights: [
        'RERA Approved: P02600003891',
        '70% Open Space & Landscaped Areas',
        '24/7 Water Supply & Grid Backup',
        'Vaastu Compliant Architecture'
      ],
      amenities: ['Swimming Pool', 'Gymnasium', 'Walking Track', '24x7 Security', 'Clubhouse']
    },
    {
      id: 2,
      name: 'SKB Royal Palms',
      location: 'Karakambadi Road, Tirupati',
      price: '₹1.8 Cr - ₹3.2 Cr',
      config: '4 BHK Luxury Villas',
      area: '2,800 - 4,200 Sq.Ft.',
      status: 'Ready to Move',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
      description: 'Unveiling a collection of ultra-luxurious, independent triplex villas for those who demand the finest. SKB Royal Palms combines privacy, space, and high-end luxury with private terrace gardens and personal lifts optional.',
      highlights: [
        'RERA Approved: P02600002980',
        'Private Lawn & Terrace Garden',
        'Premium Jaguar/Kohler Bath Fittings',
        'Underground Cabling & EV Charging'
      ],
      amenities: ['EV Charging', 'Gymnasium', 'Landscaped Garden', 'CCTV Surveillance', 'Power Backup']
    },
    {
      id: 3,
      name: 'SKB Emerald Meadows',
      location: 'Renigunta Corridor, Tirupati',
      price: '₹35 Lakhs - ₹65 Lakhs',
      config: 'Premium Gated Plots',
      area: '1,200 - 2,400 Sq.Ft.',
      status: 'Newly Launched',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
      description: 'SKB Emerald Meadows is a premium plotted development offering high-value residential plots. Fully developed with concrete roads, avenue plantation, and major utilities, it is the perfect spot for building your dream home or securing an investment.',
      highlights: [
        'TUDA Approved Layout',
        '40ft & 33ft Wide Cement Concrete Roads',
        'Underground Drainage & Water Pipes',
        'Compound Wall for Entire Layout'
      ],
      amenities: ['Children Park', 'Landscaped Garden', 'EV Charging', 'Walking Track', 'Community Hall']
    }
  ];

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'Under Construction':
        return 'bg-brand-gold-500/10 text-brand-gold-700 border-brand-gold-500/20';
      case 'Ready to Move':
        return 'bg-brand-emerald-50 text-brand-emerald-950 border-brand-emerald-100';
      case 'Newly Launched':
        return 'bg-blue-50 text-blue-800 border-blue-100';
    }
  };

  const handleOpenContact = () => {
    setSelectedProject(null);
    const target = document.querySelector('#contact') as HTMLElement;
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="projects" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-emerald-50 pb-8">
          <div>
            <span className="font-inter text-xs font-bold text-brand-gold-600 uppercase tracking-widest">
              Our Portfolios
            </span>
            <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-brand-emerald-950 mt-2">
              Featured Properties
            </h2>
            <div className="h-1 w-20 bg-brand-gold-500 mt-4 rounded-full" />
          </div>
          <p className="font-inter text-sm sm:text-base text-brand-charcoal-600 max-w-md leading-relaxed">
            Explore our curated selection of premium residential apartments, luxury villas, and plots built with uncompromising standards of structural integrity.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group flex flex-col rounded-2xl bg-white border border-brand-emerald-50/50 shadow-premium hover:shadow-premium-hover hover:border-brand-gold-500/20 overflow-hidden transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden shrink-0">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <span
                  className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border ${getStatusColor(
                    project.status
                  )}`}
                >
                  {project.status}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-poppins text-xl font-bold text-brand-emerald-950 group-hover:text-brand-gold-600 transition-colors duration-300">
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-2 text-brand-charcoal-500 text-xs">
                    <MapPin size={14} className="text-brand-gold-500" />
                    <span>{project.location}</span>
                  </div>

                  {/* Config & Area grid */}
                  <div className="grid grid-cols-2 gap-4 my-5 py-4 border-y border-brand-emerald-50/50">
                    <div>
                      <span className="block text-[10px] font-semibold text-brand-charcoal-400 uppercase tracking-widest">
                        Configuration
                      </span>
                      <div className="flex items-center gap-1.5 mt-1 font-inter text-xs font-semibold text-brand-charcoal-800">
                        <Home size={14} className="text-brand-emerald-900" />
                        <span>{project.config}</span>
                      </div>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold text-brand-charcoal-400 uppercase tracking-widest">
                        SBA Range
                      </span>
                      <div className="flex items-center gap-1.5 mt-1 font-inter text-xs font-semibold text-brand-charcoal-800">
                        <Ruler size={14} className="text-brand-emerald-900" />
                        <span>{project.area}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2 pt-2">
                  <div>
                    <span className="block text-[10px] font-semibold text-brand-charcoal-400 uppercase tracking-widest">
                      Price Range
                    </span>
                    <span className="font-poppins text-lg font-bold text-brand-emerald-950">
                      {project.price}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center justify-center gap-1 px-4 py-2 border border-brand-emerald-950/20 text-brand-emerald-950 hover:bg-brand-emerald-950 hover:text-white rounded-full font-inter text-xs font-bold uppercase tracking-wider transition-all duration-300"
                  >
                    <span>View Details</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-brand-charcoal-950/70 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-brand-emerald-50 overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-brand-charcoal-900/10 hover:bg-brand-charcoal-900/20 text-brand-charcoal-800 hover:text-brand-charcoal-950 z-25 transition-colors"
              >
                <X size={20} />
              </button>

              {/* Scrollable Content Container */}
              <div className="overflow-y-auto flex-grow">
                {/* Banner Image */}
                <div className="relative h-64 sm:h-80 w-full">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.name}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-950 via-brand-charcoal-950/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border bg-white/10 text-white border-white/20 backdrop-blur-sm`}>
                      {selectedProject.status}
                    </span>
                    <h3 className="font-poppins text-2xl sm:text-3xl font-extrabold text-white mt-3">
                      {selectedProject.name}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1.5 text-brand-charcoal-200 text-xs sm:text-sm">
                      <MapPin size={14} className="text-brand-gold-500" />
                      <span>{selectedProject.location}</span>
                    </div>
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Left Column - Description & Highlights */}
                  <div className="md:col-span-7 space-y-6">
                    <div>
                      <h4 className="font-poppins text-lg font-bold text-brand-emerald-950 mb-3">
                        Project Overview
                      </h4>
                      <p className="font-inter text-sm text-brand-charcoal-700 leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-poppins text-lg font-bold text-brand-emerald-950 mb-3">
                        Key Project Highlights
                      </h4>
                      <ul className="space-y-2.5">
                        {selectedProject.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 font-inter text-sm text-brand-charcoal-700">
                            <CheckCircle2 size={16} className="text-brand-gold-500 shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column - Specs & Quick Action */}
                  <div className="md:col-span-5 space-y-6">
                    {/* Project Specifications Block */}
                    <div className="p-5 rounded-xl bg-brand-cream-50 border border-brand-emerald-50 space-y-4">
                      <h4 className="font-poppins text-base font-bold text-brand-emerald-950">
                        Specifications
                      </h4>
                      <div className="space-y-3 font-inter text-sm">
                        <div className="flex justify-between py-1 border-b border-brand-emerald-950/5">
                          <span className="text-brand-charcoal-500">Configuration</span>
                          <span className="font-bold text-brand-charcoal-900">{selectedProject.config}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-brand-emerald-950/5">
                          <span className="text-brand-charcoal-500">Total Area</span>
                          <span className="font-bold text-brand-charcoal-900">{selectedProject.area}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-brand-emerald-950/5">
                          <span className="text-brand-charcoal-500">Price Range</span>
                          <span className="font-bold text-brand-emerald-950">{selectedProject.price}</span>
                        </div>
                      </div>
                    </div>

                    {/* Project Specific Amenities */}
                    <div>
                      <h4 className="font-poppins text-base font-bold text-brand-emerald-950 mb-3">
                        Features &amp; Amenities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.amenities.map((amenity, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 rounded-lg bg-brand-emerald-50 text-brand-emerald-950 font-inter text-xs font-medium border border-brand-emerald-100"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Book callback CTA inside modal */}
                    <button
                      onClick={handleOpenContact}
                      className="w-full py-3.5 bg-gradient-to-r from-brand-emerald-950 to-brand-emerald-800 text-white rounded-xl font-inter text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-emerald-glow text-center hover:opacity-95"
                    >
                      Book Callback For This Project
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
