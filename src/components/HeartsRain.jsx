import React, { useEffect, useState, useRef } from 'react';

const HEARTS = ['❤️', '💕', '💖', '💗', '💓', '🌸'];

function FallingHeart({ x, delay, duration, emoji, size }) {
  return (
    <div
      className="falling-heart"
      style={{
        left: `${x}%`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        fontSize: `${size}rem`,
      }}
    >
      {emoji}
    </div>
  );
}

export default function HeartsRain({ active }) {
  const [hearts, setHearts] = useState([]);
  const intervalRef = useRef(null);
  const counterRef = useRef(0);

  useEffect(() => {
    if (!active) {
      setHearts([]);
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    const spawn = () => {
      const id = counterRef.current++;
      const heart = {
        id,
        x: Math.random() * 100,
        delay: 0,
        duration: 3 + Math.random() * 3,
        emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
        size: 0.8 + Math.random() * 1.2,
      };
      setHearts(prev => [...prev.slice(-60), heart]); // keep max 60
    };

    // Spawn initial burst
    for (let i = 0; i < 20; i++) {
      setTimeout(spawn, i * 80);
    }

    // Then keep spawning
    intervalRef.current = setInterval(spawn, 200);

    return () => clearInterval(intervalRef.current);
  }, [active]);

  if (!active) return null;

  return (
    <div className="heart-rain-container" aria-hidden="true">
      {hearts.map(h => (
        <FallingHeart key={h.id} {...h} />
      ))}
    </div>
  );
}
