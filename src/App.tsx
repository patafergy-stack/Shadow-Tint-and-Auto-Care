import { Box } from '@mui/material';
import Header from './components/Header';
import Hero from './components/Hero';
import Packages from './components/Packages';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <Box>
      <Header />
      <main>
        <Hero />
        <Packages />
        <About />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </Box>
  );
}
