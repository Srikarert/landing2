import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
}

export const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Ravi Kiran Reddy',
      role: 'IT Consultant, Hyderabad',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'Bought a flat in SKB Priya Woodz. The construction quality is outstanding, and the team was extremely cooperative during documentation. Their transparency in pricing made us trust them completely.',
    },
    {
      id: 2,
      name: 'Dr. Lavanya Priya',
      role: 'Associate Professor, Tirupati',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'SKB Royal Palms villas are truly a masterpiece. The architectural layout, modern fittings, and spacious private lawns exceeded our expectations. The loan assistance process was incredibly smooth too.',
    },
    {
      id: 3,
      name: 'M. Srinivas Prasad',
      role: 'Retired Bank Manager, Chittoor',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'We purchased an investment plot in Emerald Meadows. The infrastructure like wide concrete roads, underground utility pipelines, and avenue plantations was completed exactly as promised. Excellent team.',
    },
    {
      id: 4,
      name: 'K. Sridhar Raju',
      role: 'Business Owner, Tirupati',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'Having worked with multiple builders, SKB stands out for their legal transparency. Every document was verified and provided upfront. Their timely delivery was a pleasant experience.',
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-luxury relative overflow-hidden">
      {/* Background radial soft shapes */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-brand-emerald-50/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-gold-50/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-inter text-xs font-bold text-brand-gold-600 uppercase tracking-widest">
            Client Reviews
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-brand-emerald-950 mt-2">
            500+ Happy Families
          </h2>
          <p className="font-inter text-sm sm:text-base text-brand-charcoal-600 mt-4 leading-relaxed">
            Read stories of satisfaction from homeowners who chose SKB Builders for their quality of construction, legal safety, and timely deliveries.
          </p>
          <div className="h-1 w-20 bg-brand-gold-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel Slider */}
        <div className="w-full max-w-5xl mx-auto mt-8 px-4 sm:px-12">
          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true, el: '.swiper-custom-pagination' }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
            className="pb-16"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="h-full flex flex-col justify-between p-8 rounded-2xl bg-white border border-brand-emerald-50 shadow-premium hover:shadow-premium-hover transition-all duration-300 relative">
                  {/* Floating Quote Icon */}
                  <div className="absolute top-6 right-6 text-brand-emerald-50 opacity-60">
                    <Quote size={40} className="stroke-[3]" />
                  </div>

                  <div>
                    {/* Rating stars */}
                    <div className="flex gap-1 mb-5">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="#d4af37" className="text-brand-gold-500" />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="font-inter text-sm text-brand-charcoal-700 italic leading-relaxed">
                      "{t.text}"
                    </p>
                  </div>

                  {/* Customer Info */}
                  <div className="flex items-center gap-4 mt-8 pt-6 border-t border-brand-emerald-50/50">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold-500/20"
                    />
                    <div>
                      <h4 className="font-poppins text-sm font-bold text-brand-emerald-950">
                        {t.name}
                      </h4>
                      <p className="font-inter text-[11px] text-brand-charcoal-500 font-semibold uppercase tracking-wider mt-0.5">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Custom pagination layout to avoid overlapping */}
          <div className="swiper-custom-pagination flex justify-center gap-2 mt-4" />
        </div>
      </div>
    </section>
  );
};
