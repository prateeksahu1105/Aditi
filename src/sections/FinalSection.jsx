import React from 'react';
import { motion } from 'framer-motion';

export default function FinalSection() {
  return (
    <section className="section final-screen" id="final">
      {/* Large beating heart */}
      <motion.div
        className="final-heart"
        animate={{
          scale: [1, 1.15, 1, 1.1, 1],
          filter: [
            'drop-shadow(0 0 20px rgba(236,72,153,0.6))',
            'drop-shadow(0 0 50px rgba(236,72,153,1))',
            'drop-shadow(0 0 20px rgba(236,72,153,0.6))',
            'drop-shadow(0 0 40px rgba(236,72,153,0.9))',
            'drop-shadow(0 0 20px rgba(236,72,153,0.6))',
          ],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: 'easeInOut',
          times: [0, 0.3, 0.5, 0.7, 1],
        }}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        ❤️
      </motion.div>

      {/* Message */}
      <motion.h2
        className="final-title gradient-text"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        Some people stay special forever.
      </motion.h2>

      <motion.p
        style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          color: 'rgba(255,255,255,0.7)',
          fontSize: 'clamp(1rem, 2.2vw, 1.3rem)',
          maxWidth: 560,
          textAlign: 'center',
          lineHeight: 1.8,
        }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Thank you for all the memories. ❤️
      </motion.p>

      {/* Decorative line */}
      <motion.div
        style={{
          width: 120,
          height: 1,
          background: 'linear-gradient(90deg, transparent, var(--pink-300), var(--purple-300), transparent)',
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.8 }}
      />

      <motion.p
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.2rem, 3vw, 2rem)',
          color: 'rgba(255,255,255,0.5)',
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.0 }}
      >
        — Always yours, in sorry 💜
      </motion.p>

      {/* Floating petals at bottom */}
      <motion.div
        style={{ position: 'absolute', bottom: 40, display: 'flex', gap: 20 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2 }}
      >
        {['🌸', '💕', '🌸', '💜', '🌸', '💕', '🌸'].map((e, i) => (
          <motion.span
            key={i}
            style={{ fontSize: '1.2rem', opacity: 0.5 }}
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          >
            {e}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
