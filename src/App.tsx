import Nav from './components/Nav';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import CustomerStory from './components/CustomerStory';
import PlatformTrust from './components/PlatformTrust';
import Pricing from './components/Pricing';
import TrustBadges from './components/TrustBadges';
import QuoteForm from './components/QuoteForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-sans text-[#1C2422]">
      <Nav />
      <Hero />
      <Services />
      <Stats />
      <Testimonials />
      <CustomerStory />
      <PlatformTrust />
      <Pricing />
      <TrustBadges />
      <QuoteForm />
      <FAQ />
      <Footer />
    </div>
  );
}
