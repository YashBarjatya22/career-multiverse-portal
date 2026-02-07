import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  drift: number;
  type: "spore" | "ember" | "ash";
}

export const StarField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const numParticles = Math.floor((canvas.width * canvas.height) / 6000);
      
      for (let i = 0; i < numParticles; i++) {
        const type = Math.random() > 0.7 ? "ember" : Math.random() > 0.5 ? "spore" : "ash";
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: type === "ember" ? Math.random() * 2.5 + 1 : Math.random() * 1.8 + 0.3,
          opacity: Math.random() * 0.6 + 0.1,
          speed: type === "spore" ? Math.random() * 0.3 + 0.05 : Math.random() * 0.6 + 0.1,
          drift: (Math.random() - 0.5) * 0.3,
          type,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Flicker effect
        p.opacity += (Math.random() - 0.5) * 0.08;
        p.opacity = Math.max(0.05, Math.min(0.7, p.opacity));

        ctx.beginPath();

        if (p.type === "ember") {
          // Red/orange floating embers
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          const r = 180 + Math.floor(Math.random() * 75);
          const g = Math.floor(Math.random() * 40);
          ctx.fillStyle = `rgba(${r}, ${g}, 10, ${p.opacity})`;
          ctx.shadowColor = `rgba(${r}, ${g}, 10, ${p.opacity * 0.8})`;
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        } else if (p.type === "spore") {
          // Floating upside-down spores (greenish-gray)
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(100, 120, 90, ${p.opacity * 0.5})`;
          ctx.fill();
        } else {
          // Falling ash particles
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(150, 130, 120, ${p.opacity * 0.3})`;
          ctx.fill();
        }

        // Slow downward/upward movement with drift
        if (p.type === "spore") {
          p.y -= p.speed * 0.15; // Spores float up
          if (p.y < -5) {
            p.y = canvas.height + 5;
            p.x = Math.random() * canvas.width;
          }
        } else {
          p.y += p.speed * 0.2; // Embers and ash fall down
          if (p.y > canvas.height + 5) {
            p.y = -5;
            p.x = Math.random() * canvas.width;
          }
        }
        p.x += p.drift * 0.2;
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  );
};
