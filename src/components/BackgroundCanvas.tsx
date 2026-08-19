import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  type: 'petal' | 'firefly' | 'mote' | 'spark';
  life?: number;
  maxLife?: number;
}

interface BackgroundCanvasProps {
  petalBurstTrigger: number;
}

export const BackgroundCanvas: React.FC<BackgroundCanvasProps> = ({ petalBurstTrigger }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors = [
      '#e65100', // Marigold orange
      '#ffb300', // Golden yellow
      '#d81b60', // Rose pink
      '#e53935', // Crimson red
      '#ffd54f', // Warm glowing firefly gold
    ];

    // Seed initial particles
    const particles: Particle[] = [];
    const count = Math.min(65, Math.floor(width / 25));

    for (let i = 0; i < count; i++) {
      const type = Math.random() > 0.45 ? 'petal' : Math.random() > 0.5 ? 'firefly' : 'mote';
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: type === 'petal' ? Math.random() * 9 + 6 : type === 'firefly' ? Math.random() * 3 + 2 : Math.random() * 2 + 1,
        speedX: (Math.random() - 0.4) * 0.7,
        speedY: type === 'petal' ? Math.random() * 0.6 + 0.3 : (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.6 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        type,
      });
    }
    particlesRef.current = particles;

    let tick = 0;

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle ambient twilight gradient
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        10,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.8
      );
      grad.addColorStop(0, 'rgba(68, 28, 22, 0.4)');
      grad.addColorStop(0.5, 'rgba(25, 14, 28, 0.7)');
      grad.addColorStop(1, 'rgba(12, 8, 16, 0.95)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw subtle Ganga river sunset shimmer at the bottom horizon
      const riverGrad = ctx.createLinearGradient(0, height * 0.78, 0, height);
      riverGrad.addColorStop(0, 'rgba(217, 119, 54, 0.06)');
      riverGrad.addColorStop(0.5, 'rgba(194, 65, 12, 0.12)');
      riverGrad.addColorStop(1, 'rgba(10, 6, 12, 0.4)');
      ctx.fillStyle = riverGrad;
      ctx.fillRect(0, height * 0.78, width, height * 0.22);

      // Render & update particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        if (p.type === 'firefly') {
          p.opacity = 0.3 + 0.4 * Math.sin(tick * 0.05 + p.x);
          p.x += Math.sin(tick * 0.02 + p.y * 0.01) * 0.4;
        }

        if (p.life !== undefined && p.maxLife !== undefined) {
          p.life++;
          p.opacity = Math.max(0, 1 - p.life / p.maxLife);
          if (p.life >= p.maxLife) {
            particlesRef.current.splice(i, 1);
            continue;
          }
        } else {
          // Loop around screen boundaries
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));

        if (p.type === 'petal') {
          // Draw delicate curved flower petal
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size * 0.9, p.size * 0.5, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.5, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
          ctx.fill();
        } else if (p.type === 'firefly') {
          // Draw soft glowing orb
          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 3.5);
          glow.addColorStop(0, '#ffe082');
          glow.addColorStop(0.4, 'rgba(255, 179, 0, 0.4)');
          glow.addColorStop(1, 'rgba(255, 179, 0, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 3.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Golden dust mote or spark
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Trigger petal & spark burst when key L is pressed or flower button is clicked
  useEffect(() => {
    if (petalBurstTrigger === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.width;
    const height = canvas.height;

    const burstColors = ['#ff1744', '#ff9100', '#ffd600', '#f50057', '#ff6d00'];
    const burstCount = 45;

    for (let i = 0; i < burstCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      particlesRef.current.push({
        x: width * 0.5 + (Math.random() - 0.5) * 100,
        y: height * 0.5 + (Math.random() - 0.5) * 100,
        size: Math.random() * 12 + 6,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed - 1.5,
        opacity: 1,
        color: burstColors[Math.floor(Math.random() * burstColors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.08,
        type: 'petal',
        life: 0,
        maxLife: Math.floor(Math.random() * 120 + 80),
      });
    }
  }, [petalBurstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      id="nostalgic-background-canvas"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
