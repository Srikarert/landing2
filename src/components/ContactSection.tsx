import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { Facebook, Instagram, Linkedin, Youtube } from './SocialIcons';
import { motion, AnimatePresence } from 'framer-motion';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  property: string;
  message: string;
}

export const ContactSection: React.FC = () => {
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    console.log('Form Submitted Data:', data);
    setIsSubmitSuccess(true);
    reset();
    setTimeout(() => {
      setIsSubmitSuccess(false);
    }, 5000);
  };

  const properties = [
    'SKB Priya Woodz (Apartments)',
    'SKB Royal Palms (Luxury Villas)',
    'SKB Emerald Meadows (Gated Plots)',
    'Other / Investment Inquiry'
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-luxury relative overflow-hidden">
      {/* Decorative Blur elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-emerald-50/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-gold-50/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-inter text-xs font-bold text-brand-gold-600 uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-brand-emerald-950 mt-2">
            Contact Our Executives
          </h2>
          <p className="font-inter text-sm sm:text-base text-brand-charcoal-600 mt-4 leading-relaxed">
            Fill out the form below or drop by our office. Our relationship executives are available to answer your questions and coordinate site visits.
          </p>
          <div className="h-1 w-20 bg-brand-gold-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Glass Info Card + Contact Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Premium Glass Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-brand-emerald-50/50 shadow-premium"
            >
              <h3 className="font-poppins text-xl font-extrabold text-brand-emerald-950">
                SKB Builders &amp; Developers
              </h3>
              <p className="font-inter text-xs text-brand-gold-600 uppercase tracking-wider font-semibold mt-1">
                Corporate Office
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                {/* Address */}
                <div className="flex gap-3">
                  <MapPin size={18} className="text-brand-gold-500 shrink-0 mt-1" />
                  <div className="font-inter text-sm text-brand-charcoal-700">
                    <p className="font-bold text-brand-emerald-950">Address</p>
                    <p className="mt-1 leading-relaxed">
                      123, Leela Mahal Center,<br />
                      Tirupati, Andhra Pradesh - 517501
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-3">
                  <Phone size={18} className="text-brand-gold-500 shrink-0 mt-1" />
                  <div className="font-inter text-sm text-brand-charcoal-700">
                    <p className="font-bold text-brand-emerald-950">Phone Number</p>
                    <a href="tel:+919876543210" className="block mt-1 hover:text-brand-gold-600 transition-colors">
                      +91 98765 43210
                    </a>
                    <a href="tel:+918765432109" className="block text-xs text-brand-charcoal-500 hover:text-brand-gold-600 transition-colors">
                      +91 87654 32109
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3">
                  <Mail size={18} className="text-brand-gold-500 shrink-0 mt-1" />
                  <div className="font-inter text-sm text-brand-charcoal-700">
                    <p className="font-bold text-brand-emerald-950">Email Address</p>
                    <a href="mailto:info@skbbuilders.com" className="block mt-1 hover:text-brand-gold-600 transition-colors">
                      info@skbbuilders.com
                    </a>
                    <a href="mailto:sales@skbbuilders.com" className="block text-xs text-brand-charcoal-500 hover:text-brand-gold-600 transition-colors">
                      sales@skbbuilders.com
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex gap-3">
                  <Clock size={18} className="text-brand-gold-500 shrink-0 mt-1" />
                  <div className="font-inter text-sm text-brand-charcoal-700">
                    <p className="font-bold text-brand-emerald-950">Working Hours</p>
                    <p className="mt-1">
                      Mon – Sat: 9:00 AM – 7:00 PM<br />
                      <span className="text-xs text-brand-gold-600 font-medium">Sunday: Closed</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-brand-emerald-50/50">
                <span className="font-inter text-xs font-bold text-brand-charcoal-500 uppercase tracking-widest">
                  Connect With Us:
                </span>
                <div className="flex gap-3">
                  <a href="#" className="p-2 rounded-full bg-brand-emerald-50 hover:bg-brand-emerald-950 hover:text-white text-brand-emerald-950 transition-all" aria-label="Facebook">
                    <Facebook size={16} />
                  </a>
                  <a href="#" className="p-2 rounded-full bg-brand-emerald-50 hover:bg-brand-emerald-950 hover:text-white text-brand-emerald-950 transition-all" aria-label="Instagram">
                    <Instagram size={16} />
                  </a>
                  <a href="#" className="p-2 rounded-full bg-brand-emerald-50 hover:bg-brand-emerald-950 hover:text-white text-brand-emerald-950 transition-all" aria-label="LinkedIn">
                    <Linkedin size={16} />
                  </a>
                  <a href="#" className="p-2 rounded-full bg-brand-emerald-50 hover:bg-brand-emerald-950 hover:text-white text-brand-emerald-950 transition-all" aria-label="YouTube">
                    <Youtube size={16} />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-brand-emerald-50 shadow-premium"
            >
              <h3 className="font-poppins text-lg font-bold text-brand-emerald-950 mb-6">
                Request a Callback
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal-700 uppercase tracking-wider mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      {...register('name', { required: 'Name is required' })}
                      className={`w-full px-4 py-3 rounded-xl bg-brand-cream-50 border text-brand-charcoal-900 font-inter text-sm focus:outline-none transition-colors ${
                        errors.name ? 'border-red-500 focus:border-red-500' : 'border-brand-emerald-100 focus:border-brand-emerald-950'
                      }`}
                    />
                    {errors.name && (
                      <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>
                    )}
                  </div>

                  {/* Phone number field */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal-700 uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="10-digit mobile number"
                      {...register('phone', {
                        required: 'Phone number is required',
                        pattern: {
                          value: /^[6-9]\d{9}$/,
                          message: 'Please enter a valid 10-digit mobile number'
                        }
                      })}
                      className={`w-full px-4 py-3 rounded-xl bg-brand-cream-50 border text-brand-charcoal-900 font-inter text-sm focus:outline-none transition-colors ${
                        errors.phone ? 'border-red-500 focus:border-red-500' : 'border-brand-emerald-100 focus:border-brand-emerald-950'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-red-500 text-xs mt-1 block">{errors.phone.message}</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal-700 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@email.com"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                      className={`w-full px-4 py-3 rounded-xl bg-brand-cream-50 border text-brand-charcoal-900 font-inter text-sm focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500 focus:border-red-500' : 'border-brand-emerald-100 focus:border-brand-emerald-950'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>
                    )}
                  </div>

                  {/* Interested Property dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal-700 uppercase tracking-wider mb-1.5">
                      Interested Property
                    </label>
                    <select
                      {...register('property', { required: 'Please select a property' })}
                      className={`w-full px-4 py-3 rounded-xl bg-brand-cream-50 border text-brand-charcoal-900 font-inter text-sm focus:outline-none transition-colors ${
                        errors.property ? 'border-red-500 focus:border-red-500' : 'border-brand-emerald-100 focus:border-brand-emerald-950'
                      }`}
                    >
                      <option value="">Select Property Type</option>
                      {properties.map((p, idx) => (
                        <option key={idx} value={p}>{p}</option>
                      ))}
                    </select>
                    {errors.property && (
                      <span className="text-red-500 text-xs mt-1 block">{errors.property.message}</span>
                    )}
                  </div>
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal-700 uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write your query here..."
                    {...register('message', { required: 'Message cannot be empty' })}
                    className={`w-full px-4 py-3 rounded-xl bg-brand-cream-50 border text-brand-charcoal-900 font-inter text-sm focus:outline-none transition-colors resize-none ${
                      errors.message ? 'border-red-500 focus:border-red-500' : 'border-brand-emerald-100 focus:border-brand-emerald-950'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.message.message}</span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-brand-emerald-950 to-brand-emerald-800 text-white rounded-xl font-inter text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-emerald-glow hover:opacity-95 text-center mt-2"
                >
                  Request Callback
                </button>

                {/* Success alert message */}
                <AnimatePresence>
                  {isSubmitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="mt-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl flex items-center gap-3 font-inter text-sm"
                    >
                      <CheckCircle2 className="text-green-600 shrink-0" size={18} />
                      <div>
                        <p className="font-bold">Callback Requested Successfully!</p>
                        <p className="text-xs text-green-700 mt-0.5">Thank you. Our relationship executive will contact you within 24 hours.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>

          {/* Right Column: Google Maps Iframe */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative flex items-stretch min-h-[450px]"
          >
            <div className="absolute -inset-3 border border-brand-gold-500/20 rounded-2xl pointer-events-none" />
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white relative flex">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.291771146747!2d79.41618641482928!3d13.628469390427843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4f4ab02157a9cf%3A0xc48c084f7069221!2sTirupati%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1689254320980!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '450px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SKB Office Location Map"
                className="w-full h-full"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
