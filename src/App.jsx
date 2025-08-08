import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark text-light">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Projects />
          <Testimonials />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;