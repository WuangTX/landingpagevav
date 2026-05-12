import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedProjects from './components/FeaturedProjects';
import Materials from './components/Materials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <FeaturedProjects />
        <Materials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
