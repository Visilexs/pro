import { ThemeProvider } from './theme/ThemeContext';
import { CheckoutProvider } from './checkout/Checkout';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Products from './sections/Products';
import Features from './sections/Features';
import Process from './sections/Process';
import UseCases from './sections/UseCases';
import Integration from './sections/Integration';
import Pricing from './sections/Pricing';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';

export default function App() {
  return (
    <ThemeProvider>
      <CheckoutProvider>
        <Navbar />
        <main>
          <Hero />
          <Products />
          <Features />
          <Process />
          <UseCases />
          <Integration />
          <Pricing />
          <Testimonials />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </CheckoutProvider>
    </ThemeProvider>
  );
}
