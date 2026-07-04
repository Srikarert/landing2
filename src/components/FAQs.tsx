import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export const FAQs: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  const items: FAQItem[] = [
    {
      id: 1,
      question: 'Are all SKB Builders projects RERA approved?',
      answer: 'Yes, all our residential apartments and villas are fully RERA approved. We print the RERA registration numbers on all brochures and execute sale agreements strictly in accordance with RERA rules and guidelines.',
    },
    {
      id: 2,
      question: 'Do you assist clients in securing home loans?',
      answer: 'Absolutely. We have dedicated relationships with major nationalized and private banking institutions (including SBI, HDFC Bank, ICICI Bank, LIC Housing Finance, and Axis Bank) to coordinate quick home loan approvals with simplified document filing.',
    },
    {
      id: 3,
      question: 'What is the average timeline for project handovers?',
      answer: 'Our residential apartment complexes are completed within 24 to 30 months from structural startup. Independent luxury villas are delivered in 18 to 24 months, while gated plot developments are ready for registration immediately upon layout approvals.',
    },
    {
      id: 4,
      question: 'Can I customize the interior layout of my apartment or villa?',
      answer: 'Yes, we accommodate structural customization requests (like moving interior brick partitions, adding electrical plug points, changing tile designs, or selecting custom bathroom fixtures) if requested before concrete slab casting and wall plastering phases.',
    },
    {
      id: 5,
      question: 'What legal documents do you provide for verification?',
      answer: 'We provide complete legal packages containing TUDA/RERA layout approvals, 30-year Land Title Link Documents, Parent Deeds, Encumbrance Certificates (EC), approved building blueprints, and draft sale agreements for independent scrutiny.',
    },
    {
      id: 6,
      question: 'Are your projects Vaastu compliant?',
      answer: 'Yes, 100% of our architectural layouts are designed by certified Vaastu consultants. All flats and villas feature compliant entryways, master bedroom coordinates, and kitchen positionings to ensure positive energy flows.',
    },
    {
      id: 7,
      question: 'Is there a maintenance charge after possession?',
      answer: 'Yes, a standard maintenance fund is collected during possession to cover sewage treatment, generator diesel, common lighting, and security salaries. SKB coordinates maintenance for the first 12 months before transferring management to the registered Residents Welfare Association.',
    },
    {
      id: 8,
      question: 'How can I schedule a site visit?',
      answer: 'You can easily request a site visit by clicking "Book Site Visit", calling us directly at +91 98765 43210, or filling out the contact form below. We provide complimentary pickup and drop services across Tirupati for prospective home buyers.',
    },
  ];

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24 bg-gradient-luxury relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-inter text-xs font-bold text-brand-gold-600 uppercase tracking-widest">
            Got Questions?
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-brand-emerald-950 mt-2">
            Frequently Asked Questions
          </h2>
          <p className="font-inter text-sm sm:text-base text-brand-charcoal-600 mt-4 leading-relaxed">
            Find answers to standard inquiries about our booking steps, legal documentation, payment processes, and construction methodologies.
          </p>
          <div className="h-1 w-20 bg-brand-gold-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Accordion Layout */}
        <div className="space-y-4">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-brand-emerald-50 shadow-premium overflow-hidden transition-all duration-350"
              >
                {/* Header / Toggle Button */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-poppins text-base font-bold text-brand-emerald-950 pr-4">
                    {item.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-1.5 rounded-full bg-brand-emerald-50 text-brand-gold-600 shrink-0"
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 border-t border-brand-emerald-50/50 pt-4 font-inter text-sm text-brand-charcoal-700 leading-relaxed bg-brand-cream-50/30">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
