import React from 'react';
import {
  Waves,
  Building2,
  Dumbbell,
  Compass,
  ShieldCheck,
  Zap,
  Sprout,
  Car,
  BatteryCharging,
  Users,
  Eye,
  Smile
} from 'lucide-react';
import { motion } from 'framer-motion';

interface AmenityItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export const Amenities: React.FC = () => {
  const list: AmenityItem[] = [
    {
      icon: <Waves className="text-brand-gold-500" size={24} />,
      title: 'Swimming Pool',
      desc: 'Infinity-edge swimming pool with kids pool and wooden sun decks.',
    },
    {
      icon: <Building2 className="text-brand-gold-500" size={24} />,
      title: 'Club House',
      desc: 'Elegant multi-level clubhouse with indoor gaming lounge and reception.',
    },
    {
      icon: <Dumbbell className="text-brand-gold-500" size={24} />,
      title: 'Gymnasium',
      desc: 'State-of-the-art health club equipped with cardio and strength trainers.',
    },
    {
      icon: <Smile className="text-brand-gold-500" size={24} />,
      title: 'Children Park',
      desc: 'Dedicated kids play arena with safe flooring and modern swing systems.',
    },
    {
      icon: <ShieldCheck className="text-brand-gold-500" size={24} />,
      title: '24×7 Security',
      desc: 'Intercom facility, manned checkpoints, and professional security staff.',
    },
    {
      icon: <Zap className="text-brand-gold-500" size={24} />,
      title: 'Power Backup',
      desc: '100% generator power backup for elevators, common areas, and individual homes.',
    },
    {
      icon: <Sprout className="text-brand-gold-500" size={24} />,
      title: 'Landscaped Garden',
      desc: 'Beautifully manicured theme gardens with water features and seating hubs.',
    },
    {
      icon: <Car className="text-brand-gold-500" size={24} />,
      title: 'Covered Parking',
      desc: 'Spacious stilt and basement parking allocations for residents and guests.',
    },
    {
      icon: <BatteryCharging className="text-brand-gold-500" size={24} />,
      title: 'EV Charging',
      desc: 'Allocated fast-charging stations for eco-friendly electric vehicles.',
    },
    {
      icon: <Compass className="text-brand-gold-500" size={24} />,
      title: 'Walking Track',
      desc: 'Paved jogging and walking pathways lined with dense avenue trees.',
    },
    {
      icon: <Users className="text-brand-gold-500" size={24} />,
      title: 'Community Hall',
      desc: 'Air-conditioned banquet space for hosting celebrations and layout meetings.',
    },
    {
      icon: <Eye className="text-brand-gold-500" size={24} />,
      title: 'CCTV Surveillance',
      desc: 'Comprehensive IP camera coverage monitoring layout perimeter and corridors.',
    },
  ];

  return (
    <section id="amenities" className="py-24 bg-gradient-luxury relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-inter text-xs font-bold text-brand-gold-600 uppercase tracking-widest">
            World Class Amenities
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-brand-emerald-950 mt-2">
            Luxury Lifestyle Features
          </h2>
          <p className="font-inter text-sm sm:text-base text-brand-charcoal-600 mt-4 leading-relaxed">
            Every SKB project is enriched with modern utilities designed to deliver comfort, security, and a premium living experience for your family.
          </p>
          <div className="h-1 w-20 bg-brand-gold-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {list.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group p-6 rounded-2xl bg-white border border-brand-emerald-50 shadow-premium hover:shadow-premium-hover hover:border-brand-gold-500/20 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center"
            >
              {/* Icon Container */}
              <div className="p-3.5 rounded-full bg-brand-emerald-50 border border-brand-gold-500/10 group-hover:border-brand-gold-500 group-hover:bg-brand-emerald-950 group-hover:text-white transition-all duration-300 mb-5">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  {React.cloneElement(item.icon as React.ReactElement<any>, {
                    className: 'group-hover:text-brand-gold-500 transition-colors duration-300'
                  })}
                </div>
              </div>

              {/* Title & Desc */}
              <h3 className="font-poppins text-base font-bold text-brand-emerald-950">
                {item.title}
              </h3>
              <p className="font-inter text-xs text-brand-charcoal-600 mt-2 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
