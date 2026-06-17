import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

import FloatingParticles from './components/FloatingParticles';
import MusicToggle from './components/MusicToggle';

import LandingScreen from './sections/LandingScreen';
import ApologyScreen from './sections/ApologyScreen';
import ForgivenessSection from './sections/ForgivenessSection';
import MemoryGallery from './sections/MemoryGallery';
import FinalSection from './sections/FinalSection';

export default function App() {
  const apologyRef = useRef(null);

  const handleEnter = () => {
    apologyRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative' }}>
      {/* Fixed global background */}
      <div className="global-bg" aria-hidden="true" />

      {/* Canvas particle system */}
      <FloatingParticles />

      {/* Music toggle - top right */}
      <MusicToggle />

      {/* Page sections */}
      <LandingScreen onEnter={handleEnter} />

      <div ref={apologyRef}>
        <ApologyScreen />
      </div>

      <ForgivenessSection />

      <MemoryGallery />

      <FinalSection />

      {/* Footer */}
      <motion.footer
        style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          padding: '24px',
          color: 'rgba(255,255,255,0.2)',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-sans)',
          letterSpacing: '0.08em',
          borderTop: '1px solid rgba(255,255,255,0.05)',
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Made with ❤️ &amp; genuine regret
      </motion.footer>
    </div>
  );
}
