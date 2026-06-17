import React, { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 80;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function createParticle(canvas) {
  const types = ['heart', 'star', 'dot'];
  const type = types[Math.floor(Math.random() * types.length)];
  return {
    type,
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: type === 'dot' ? randomBetween(1, 3) : randomBetween(8, 20),
    speedX: randomBetween(-0.4, 0.4),
    speedY: randomBetween(-0.5, -0.15),
    opacity: randomBetween(0.2, 0.8),
    opacitySpeed: randomBetween(0.002, 0.008),
    opacityDir: 1,
    hue: randomBetween(300, 340), // pink-purple range
  };
}

function drawHeart(ctx, x, y, size, opacity, hue) {
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = `hsl(${hue}, 90%, 75%)`;
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.3);
  ctx.bezierCurveTo(x, y, x - size * 0.6, y, x - size * 0.6, y + size * 0.35);
  ctx.bezierCurveTo(x - size * 0.6, y + size * 0.7, x, y + size * 1.0, x, y + size * 1.0);
  ctx.bezierCurveTo(x, y + size * 1.0, x + size * 0.6, y + size * 0.7, x + size * 0.6, y + size * 0.35);
  ctx.bezierCurveTo(x + size * 0.6, y, x, y, x, y + size * 0.3);
  ctx.fill();
  ctx.restore();
}

function drawStar(ctx, x, y, size, opacity, hue) {
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = `hsl(${hue + 60}, 80%, 85%)`;
  const spikes = 5;
  const outerRadius = size;
  const innerRadius = size * 0.4;
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(x, y - outerRadius);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(x + Math.cos(rot) * outerRadius, y + Math.sin(rot) * outerRadius);
    rot += step;
    ctx.lineTo(x + Math.cos(rot) * innerRadius, y + Math.sin(rot) * innerRadius);
    rot += step;
  }
  ctx.lineTo(x, y - outerRadius);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function FloatingParticles() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => createParticle(canvas));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, i) => {
        // Draw particle
        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.opacity, p.hue);
        } else if (p.type === 'star') {
          drawStar(ctx, p.x, p.y, p.size, p.opacity, p.hue);
        } else {
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = `hsl(${p.hue}, 80%, 80%)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Update position
        p.x += p.speedX;
        p.y += p.speedY;

        // Breathe opacity
        p.opacity += p.opacitySpeed * p.opacityDir;
        if (p.opacity >= 0.85 || p.opacity <= 0.1) p.opacityDir *= -1;

        // Wrap around screen
        if (p.y < -30) p.y = canvas.height + 30;
        if (p.x < -30) p.x = canvas.width + 30;
        if (p.x > canvas.width + 30) p.x = -30;
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles-canvas" />;
}
