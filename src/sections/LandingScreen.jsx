import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FULL_TEXT = "I know I hurt you with my words. I can't change the past, but I truly regret it.";

export default function LandingScreen({ onEnter }) {
  const [displayed, setDisplayed] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    if (charIndex < FULL_TEXT.length) {
      const delay = charIndex === 0 ? 1200 : 45;
      const timer = setTimeout(() => {
        setDisplayed(prev => prev + FULL_TEXT[charIndex]);
        setCharIndex(i => i + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const t = setTimeout(() => setShowBtn(true), 600);
      return () => clearTimeout(t);
    }
  }, [charIndex]);

  return (
    <section className="section landing-screen" id="landing">
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 780, width: '100%' }}>
        {/* Glow blob behind title */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 600,
            height: 400,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(168,85,247,0.2) 0%, transparent 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }}
        />

        {/* Animated title */}
        <motion.h1
          className="landing-title gradient-text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          I Am Really Sorry ❤️
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          className="typewriter-wrap"
          style={{ marginTop: 28 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {displayed}
          {charIndex < FULL_TEXT.length && (
            <span
              style={{
                display: 'inline-block',
                width: 2,
                height: '1.1em',
                background: 'var(--pink-300)',
                marginLeft: 2,
                verticalAlign: 'middle',
                animation: 'blink 0.9s step-end infinite',
              }}
            />
          )}
          <style>{`
            @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
          `}</style>
        </motion.div>

        {/* Enter button */}
        {showBtn && (
          <motion.div
            style={{ marginTop: 52, display: 'flex', justifyContent: 'center' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200 }}
          >
            <button
              className="glow-btn"
              onClick={onEnter}
              id="read-heart-btn"
              aria-label="Please read my heart"
            >
              💌 Please Read My Heart
            </button>
          </motion.div>
        )}
      </div>

      {/* Scroll hint */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
      >
        <span>scroll</span>
        <div className="scroll-dot" />
      </motion.div>
    </section>
  );
}
