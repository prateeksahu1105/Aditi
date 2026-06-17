import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function ApologyScreen() {
  return (
    <section className="section apology-screen" id="apology">
      <motion.div
        className="glass-card apology-card"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Floating glow blobs inside card */}
        <motion.div
          style={{
            position: 'absolute',
            top: -60,
            right: -60,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          style={{
            position: 'absolute',
            bottom: -40,
            left: -40,
            width: 160,
            height: 160,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.h2 className="apology-title gradient-text" variants={itemVariants}>
          From My Heart 💜
        </motion.h2>

        <motion.div className="apology-divider" variants={itemVariants} />

        <motion.p className="apology-text" variants={itemVariants}>
          You were one of the most important people in my life.
        </motion.p>

        <motion.p className="apology-text" variants={itemVariants} style={{ marginTop: 16 }}>
          I know I made mistakes and said things I should never have said. In the heat of moments I let my words get the better of me — and in doing so, I hurt someone who never deserved to be hurt.
        </motion.p>

        <motion.div className="apology-divider" variants={itemVariants} />

        <motion.p className="apology-text" variants={itemVariants}>
          I am genuinely sorry. Not because I want things to go back to how they were, but because you deserved better — always.
        </motion.p>

        <motion.p
          style={{
            marginTop: 28,
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            textAlign: 'center',
          }}
          className="gradient-text-warm"
          variants={itemVariants}
        >
          With all my heart, I'm sorry. ❤️
        </motion.p>
      </motion.div>
    </section>
  );
}
