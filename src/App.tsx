import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { WhyChoose } from './components/WhyChoose';
import { Amenities } from './components/Amenities';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { ConstructionTimeline } from './components/ConstructionTimeline';
import { FAQs } from './components/FAQs';
import { CTASection } from './components/CTASection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-brand-cream-50 font-inter text-brand-charcoal-900 selection:bg-brand-gold-500 selection:text-brand-charcoal-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <WhyChoose />
        <Amenities />
        <Gallery />
        <Testimonials />
        <ConstructionTimeline />
        <FAQs />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
