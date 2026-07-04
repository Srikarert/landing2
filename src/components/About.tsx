import React from 'react';
import { ShieldCheck, Award, Hourglass, Landmark } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const features = [
    {
      icon: <ShieldCheck className="text-emerald-900" size={20} />,
      title: 'RERA Approved',
      desc: '100% compliant with real estate regulations, ensuring complete safety for your investment.',
    },
    {
      icon: <Award className="text-emerald-900" size={20} />,
      title: 'Premium Construction',
      desc: 'Built using grade-A materials and state-of-the-art construction techniques.',
    },
    {
      icon: <Hourglass className="text-emerald-900" size={20} />,
      title: 'Timely Delivery',
      desc: 'Strict adherence to project timelines with tracking progress updates.',
    },
    {
      icon: <Landmark className="text-emerald-900" size={20} />,
      title: 'Transparent Pricing',
      desc: 'Zero hidden charges, clear breakdowns, and fair market-aligned prices.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Background design accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl pointer-events-none -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-100/15 rounded-full blur-3xl pointer-events-none -ml-48 -mb-48" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Premium Construction Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            {/* Golden Frame Border Accent */}
            <div className="absolute -inset-4 border border-yellow-500/30 rounded-2xl -translate-x-2 -translate-y-2 pointer-events-none" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
                alt="SKB premium construction site under building"
                className="w-full h-[480px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-5 rounded-xl border border-white/50 shadow-lg">
                <p className="font-poppins text-lg font-bold text-emerald-900">
                  Building Legacies
                </p>
                <p className="font-inter text-xs text-gray-700 mt-1">
                  We shape spaces with precision, innovation, and an unwavering commitment to craftsmanship.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Copy & Feature Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <span className="font-inter text-xs font-bold text-yellow-600 uppercase tracking-widest">
              Who We Are
            </span>
            <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-emerald-900 mt-2 leading-tight">
              About SKB Builders &amp; <br />
              Developers
            </h2>
            <div className="h-1 w-20 bg-yellow-500 mt-4 rounded-full" />

            <div className="font-inter text-sm sm:text-base text-gray-700 space-y-4 mt-6 leading-relaxed">
              <p>
                Established with a vision to revolutionize urban living, SKB Builders &amp; Developers has been crafting premium residences that merge luxury, structural excellence, and design elegance. We specialize in developing state-of-the-art apartments, premium villas, and high-value gated plots.
              </p>
              <p className="font-medium text-emerald-800">
                Our mission is simple: to create premium-quality spaces where families build lifelong memories, backed by absolute transparency and 100% legal integrity.
              </p>
              <p>
                Whether it is our careful site selection, architectural layout planning, or sourcing grade-A construction materials, quality remains the heartbeat of every project we deliver.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">
              {features.map((feat, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white border border-emerald-100 shadow-sm hover:shadow-lg hover:border-yellow-500/20 transition-all duration-300"
                >
                  <div className="p-2.5 rounded-lg bg-emerald-100 shrink-0">
                    {feat.icon}
                  </div>
                  <div>
                    <h3 className="font-poppins text-sm font-bold text-emerald-900">
                      {feat.title}
                    </h3>
                    <p className="font-inter text-xs text-gray-600 mt-1 leading-normal">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
