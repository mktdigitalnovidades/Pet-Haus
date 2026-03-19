import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Problem from './components/Problem';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Authority from './components/Authority';
import Location from './components/Location';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />
      <main>
        <Hero />
        <Features />
        <Problem />
        <Services />
        <Testimonials />
        <Authority />
        <Location />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
