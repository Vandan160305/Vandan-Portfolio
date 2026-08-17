import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import ScanLines from './components/ScanLines';
import MatrixRain from './components/MatrixRain';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <SmoothScroll>
      <div className="relative bg-cyber-bg min-h-screen overflow-x-hidden">
        <MatrixRain density={20} speed={0.5} opacity={0.08} />
        <ScanLines />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
      </div>
    </SmoothScroll>
  );
}
