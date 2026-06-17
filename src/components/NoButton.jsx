import React, { useRef, useState, useCallback } from 'react';

export default function NoButton() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [tooltip, setTooltip] = useState('');
  const countRef = useRef(0);

  const tooltipMessages = [
    "Nahi! 😤",
    "Bhaag raha hoon! 🏃",
    "Pakad nahi sakte! 😂",
    "Door raho! 😒",
    "Koshish mat karo! 🙅",
    "No means No! 😝",
    "Haha, miss! 😜",
    "Try harder! 😛",
    "Aisa nahi hoga! 🙈",
    "Tera haath nahi lagega! 😆",
  ];

  const escape = useCallback(() => {
    // Move randomly in any direction, bounded loosely
    const dx = (Math.random() - 0.5) * 320;
    const dy = (Math.random() - 0.5) * 240;

    // Clamp so button doesn't go off screen too badly
    const maxX = window.innerWidth * 0.35;
    const maxY = window.innerHeight * 0.3;
    const clampedX = Math.max(-maxX, Math.min(maxX, dx));
    const clampedY = Math.max(-maxY, Math.min(maxY, dy));

    setOffset({ x: clampedX, y: clampedY });

    const msg = tooltipMessages[countRef.current % tooltipMessages.length];
    countRef.current++;
    setTooltip(msg);
    setTimeout(() => setTooltip(''), 1400);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Tooltip */}
      {tooltip && (
        <div
          style={{
            position: 'absolute',
            top: -46,
            left: '50%',
            transform: `translateX(-50%) translateX(${offset.x}px) translateY(${offset.y}px)`,
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 20,
            padding: '6px 14px',
            color: 'rgba(255,255,255,0.85)',
            fontSize: '0.82rem',
            fontFamily: 'var(--font-sans)',
            pointerEvents: 'none',
            zIndex: 200,
            whiteSpace: 'nowrap',
            transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            animation: 'fadeTooltipInline 1.4s ease forwards',
          }}
        >
          {tooltip}
        </div>
      )}

      <button
        className="no-btn"
        style={{
          position: 'relative',
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          cursor: 'not-allowed',
          userSelect: 'none',
          opacity: 0.85,
        }}
        onMouseEnter={escape}
        onMouseMove={(e) => {
          // If mouse gets close, escape again
          const btn = e.currentTarget;
          const rect = btn.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          if (Math.hypot(dx, dy) < 60) escape();
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          escape();
        }}
        onTouchStart={(e) => {
          e.preventDefault();
          escape();
        }}
        id="no-button"
        aria-label="No button - tries to escape!"
        aria-disabled="true"
        tabIndex={-1}
        title="Yeh button available nahi hai! 😂"
      >
        No 😒
      </button>

      <style>{`
        @keyframes fadeTooltipInline {
          0%   { opacity: 0; transform: translateX(-50%) translateY(4px); }
          20%  { opacity: 1; transform: translateX(-50%) translateY(0); }
          80%  { opacity: 1; transform: translateX(-50%) translateY(0); }
          100% { opacity: 0; transform: translateX(-50%) translateY(-6px); }
        }
      `}</style>
    </div>
  );
}
