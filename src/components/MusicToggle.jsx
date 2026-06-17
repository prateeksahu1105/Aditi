import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  // We use a free royalty-free ambient romantic piano track from a CDN
  // Replace the src with your preferred music file
  useEffect(() => {
    audioRef.current = new Audio(
      'https://www.bensound.com/bensound-music/bensound-romantic.mp3'
    );
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;

    return () => {
      audioRef.current.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <motion.button
      className="music-toggle"
      onClick={toggle}
      whileTap={{ scale: 0.9 }}
      title={playing ? 'Pause music' : 'Play music'}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      id="music-toggle-btn"
    >
      <AnimatePresence mode="wait">
        {playing ? (
          <motion.span
            key="pause"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
          >
            🎵
          </motion.span>
        ) : (
          <motion.span
            key="play"
            initial={{ scale: 0, rotate: 90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -90 }}
            transition={{ duration: 0.2 }}
          >
            🔇
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
