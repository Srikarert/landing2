import React from 'react';
import { ShieldAlert, Landmark, MapPin, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhyChoose: React.FC = () => {
  const cards = [
    {
      icon: <ShieldAlert className="text-brand-gold-500" size={32} />,
      title: 'Verified Properties',
      description:
        'Every project undergoes extensive legal scrutiny. We guarantee 100% litigation-free land titles, clear approvals, and direct RERA certification for complete peace of mind.',
    },
    {
      icon: <Landmark className="text-brand-gold-500" size={32} />,
      title: 'Loan Assistance',
      description:
        'We facilitate smooth financing through our partnerships with leading nationalized and private banks (SBI, HDFC, ICICI, etc.) for hassle-free and quick home loan approvals.',
    },
    {
      icon: <MapPin className="text-brand-gold-500" size={32} />,
      title: 'Best Investment Locations',
      description:
        'We select high-growth nodes in Tirupati and surrounding corridors that ensure excellent connectivity, robust infrastructure development, and maximum capital appreciation.',
    },
    {
      icon: <HeartHandshake className="text-brand-gold-500" size={32} />,
      title: 'After Sales Support',
      description:
        'Our relationship doesn’t end at possession. We provide dedicated assistance for documentation transfers, society registration, and building maintenance coordination.',
    },
  ];

  return (
    <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Background graphic elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-900/30 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-yellow-600/15 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="font-inter text-xs font-bold text-yellow-500 uppercase tracking-widest">
            Uncompromising Excellence
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-white mt-2 leading-tight">
            Why Choose SKB Builders &amp; Developers
          </h2>
          <p className="font-inter text-sm sm:text-base text-gray-300 mt-4 leading-relaxed">
            Over a decade of constructing benchmarks of quality, building transparency, and delivering happiness to hundreds of homeowners.
          </p>
          <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* 4 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-gray-950/50 border border-white/5 hover:border-yellow-500/30 shadow-xl transition-all duration-500 relative overflow-hidden"
            >
              {/* Card Corner Subtle Accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex gap-6 items-start">
                {/* Gold-Border Icon Container */}
                <div className="p-4 rounded-xl bg-gray-900 border border-yellow-500/20 group-hover:border-yellow-500 group-hover:shadow-xl shrink-0 transition-all duration-500">
                  {React.cloneElement(card.icon as React.ReactElement<any>, {
                    className: "text-yellow-500"
                  })}
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-poppins text-xl font-bold text-white group-hover:text-yellow-500 transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="font-inter text-sm text-gray-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
