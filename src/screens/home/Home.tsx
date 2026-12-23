import WhatsAppButton from '../../domain/contact/WhatsAppButton';
import Header from './Header';
import Hero from './Hero';
import WhyUs from './WhyUs';
import Services from './Services';
import Specials from './Specials';
import HowWeWork from './HowWeWork';
import About from './About';
import ContactSection from './ContactSection';
import Footer from './Footer';

export default function Home() {
  return (
    <div className="page">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <WhatsAppButton />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <WhyUs />
        <Services />
        <Specials />
        <HowWeWork />
        {/* Gallery queda afuera hasta tener fotos reales. */}
        <About />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
