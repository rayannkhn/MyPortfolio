"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  alpha: number;
  alphaDecay: number;
  hue: number;
}

export default function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let particles: Particle[] = [];

    const PARTICLE_COUNT = 38;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function spawnParticle(): Particle {
      const accentRaw = getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim()
        .split(/\s+/);
      const hue = accentRaw[0] ? parseFloat(accentRaw[0]) : 183;
      return {
        x: Math.random() * (canvas?.width ?? window.innerWidth),
        y: (canvas?.height ?? window.innerHeight) + 10,
        size: 1.5 + Math.random() * 2.5,
        speedY: 0.25 + Math.random() * 0.55,
        speedX: (Math.random() - 0.5) * 0.4,
        alpha: 0.55 + Math.random() * 0.35,
        alphaDecay: 0.0012 + Math.random() * 0.0008,
        hue: hue + (Math.random() - 0.5) * 30,
      };
    }

    function init() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = spawnParticle();
        // stagger starting positions vertically
        p.y = Math.random() * ((canvas?.height ?? window.innerHeight) + 200);
        particles.push(p);
      }
    }

    function tick() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y -= p.speedY;
        p.x += p.speedX;
        p.alpha -= p.alphaDecay;

        if (p.alpha <= 0 || p.y < -10) {
          particles[i] = spawnParticle();
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${p.hue}, 65%, 55%)`;
        ctx.fill();

        // soft glow ring
        const glow = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.size * 4,
        );
        glow.addColorStop(0, `hsla(${p.hue}, 65%, 60%, 0.25)`);
        glow.addColorStop(1, `hsla(${p.hue}, 65%, 60%, 0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    }

    resize();
    init();
    tick();

    window.addEventListener("resize", () => {
      resize();
      init();
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      aria-hidden
    />
  );
}
