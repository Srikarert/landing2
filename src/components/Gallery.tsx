import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GalleryImage {
  id: number;
  url: string;
  category: 'Interior' | 'Exterior' | 'Amenities' | 'Construction';
  title: string;
  doubleHeight: boolean;
}

export const Gallery: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Exterior', 'Interior', 'Amenities', 'Construction'];

  const images: GalleryImage[] = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      category: 'Exterior',
      title: 'Luxury Villa Frontage',
      doubleHeight: false,
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      category: 'Interior',
      title: 'Elegant Living Space',
      doubleHeight: true,
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
      category: 'Interior',
      title: 'Premium Master Suite',
      doubleHeight: false,
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
      category: 'Amenities',
      title: 'Infinity Swimming Pool',
      doubleHeight: true,
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80',
      category: 'Amenities',
      title: 'Manicured Garden Pathway',
      doubleHeight: false,
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      category: 'Interior',
      title: 'State-of-the-Art Kitchen',
      doubleHeight: false,
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
      category: 'Construction',
      title: 'High-Strength Concrete Piling',
      doubleHeight: false,
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      category: 'Exterior',
      title: 'Gated Villa Night View',
      doubleHeight: true,
    },
  ];

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(prev => 
        prev === 0 ? filteredImages.length - 1 : (prev as number) - 1
      );
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(prev => 
        prev === filteredImages.length - 1 ? 0 : (prev as number) + 1
      );
    }
  };

  return (
    <section id="gallery" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-emerald-50 pb-8">
          <div>
            <span className="font-inter text-xs font-bold text-brand-gold-600 uppercase tracking-widest">
              Visual Showcase
            </span>
            <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-brand-emerald-950 mt-2">
              Our Project Gallery
            </h2>
            <div className="h-1 w-20 bg-brand-gold-500 mt-4 rounded-full" />
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2 md:mt-0 mt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedImageIndex(null);
                }}
                className={`px-4 py-2 rounded-full font-inter text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-brand-emerald-950 text-white shadow-premium'
                    : 'bg-brand-cream-50 text-brand-charcoal-700 hover:bg-brand-emerald-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid mt-12">
          {filteredImages.map((img, index) => (
            <motion.div
              layout
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => setSelectedImageIndex(index)}
              className={`group relative rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-hover border border-brand-emerald-50 cursor-pointer ${
                img.doubleHeight ? 'masonry-item-double h-[524px]' : 'h-[250px]'
              }`}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-brand-emerald-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <span className="w-8 h-8 rounded-full bg-brand-gold-500/20 border border-brand-gold-500 text-brand-gold-500 flex items-center justify-center mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <ZoomIn size={16} />
                </span>
                <span className="font-inter text-[10px] font-bold text-brand-gold-400 uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {img.category}
                </span>
                <h3 className="font-poppins text-lg font-bold text-white mt-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  {img.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal-950/95 backdrop-blur-sm"
            onClick={() => setSelectedImageIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-30"
              aria-label="Close Lightbox"
            >
              <X size={24} />
            </button>

            {/* Navigation Left */}
            <button
              onClick={handlePrev}
              className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-30"
              aria-label="Previous Image"
            >
              <ChevronLeft size={28} />
            </button>

            {/* Navigation Right */}
            <button
              onClick={handleNext}
              className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-30"
              aria-label="Next Image"
            >
              <ChevronRight size={28} />
            </button>

            {/* Content Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center justify-center z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[selectedImageIndex].url}
                alt={filteredImages[selectedImageIndex].title}
                className="max-w-full max-h-[75vh] object-contain rounded-lg border border-white/10 shadow-2xl"
              />
              <div className="text-center mt-4">
                <span className="font-inter text-xs text-brand-gold-500 uppercase tracking-widest font-semibold">
                  {filteredImages[selectedImageIndex].category}
                </span>
                <h4 className="font-poppins text-lg font-bold text-white mt-1">
                  {filteredImages[selectedImageIndex].title}
                </h4>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
