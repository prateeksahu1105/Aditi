import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from '../components/Lightbox';

const PHOTOS = [
  { src: '/photos/IMG_20210929_011311_0916.jpg', caption: 'Us 💕' },
  { src: '/photos/IMG_20211001_000656_0311.jpg', caption: 'My Favourite Smile 🌸' },
  { src: '/photos/IMG_20241012_205553_398.jpg', caption: 'You & Me ❤️' },
  { src: '/photos/IMG_20241012_205553_687.jpg', caption: 'Every Moment Was Precious 💜' },
  { src: '/photos/IMG_20241012_205553_790.jpg', caption: 'I Miss This 😔' },
  { src: '/photos/IMG_20241012_205553_817.jpg', caption: 'You Are So Beautiful 🌺' },
  { src: '/photos/IMG_20241012_205554_023.jpg', caption: 'My World 💖' },
  { src: '/photos/WhatsApp Image 2026-06-17 at 7.21.05 AM.jpeg', caption: 'Still My Favourite Person 🥺' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function MemoryGallery() {
  const [lightboxSrc, setLightboxSrc] = useState(null);

  return (
    <section className="section gallery-screen" id="gallery">
      <motion.h2
        className="gallery-title gradient-text"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
      >
        Our Memories 📸
      </motion.h2>

      <motion.p
        style={{
          textAlign: 'center',
          color: 'rgba(255,255,255,0.5)',
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          marginTop: -20,
          fontSize: '1rem',
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        Every picture holds a piece of my heart… ✨
      </motion.p>

      <motion.div
        className="gallery-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {PHOTOS.map((photo, i) => (
          <motion.div
            key={i}
            className="gallery-item"
            variants={itemVariants}
            whileHover={{ scale: 1.04, zIndex: 10 }}
            onClick={() => setLightboxSrc(photo.src)}
            id={`gallery-item-${i + 1}`}
            role="button"
            tabIndex={0}
            aria-label={`Open photo: ${photo.caption}`}
            onKeyDown={(e) => e.key === 'Enter' && setLightboxSrc(photo.src)}
          >
            <img src={photo.src} alt={photo.caption} loading="lazy" />
            <div className="gallery-item-overlay">
              <span style={{ fontSize: '1.5rem' }}>🔍</span>
            </div>
            {/* Caption bar */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '10px 14px',
                background: 'linear-gradient(0deg, rgba(0,0,0,0.75) 0%, transparent 100%)',
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.95)',
                letterSpacing: '0.02em',
              }}
            >
              {photo.caption}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </section>
  );
}
