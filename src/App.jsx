import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Atmosphere from './components/Atmosphere';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <section id="atmosphere">
          <Atmosphere />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
      </main>
      <Footer />
    </>
  );
}
