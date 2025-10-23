import React, { useEffect, useRef } from 'react';

export default function StarField({ density = 200 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let stars = [];

    // Detectar dispositivo móvil
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const densityMultiplier = isMobile ? 0.5 : 1; // Reducir estrellas en móviles

    // Ajustar canvas al tamaño de la ventana
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    // Crear estrellas
    const initStars = () => {
      stars = [];
      const starCount = Math.floor((canvas.width * canvas.height) / 10000) * (density / 100) * densityMultiplier;

      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5,
          opacity: Math.random(),
          twinkleSpeed: 0.02 + Math.random() * 0.03,
          parallaxSpeed: 0.1 + Math.random() * 0.5,
        });
      }
    };

    // Animar estrellas
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        // Efecto de parpadeo
        star.opacity += star.twinkleSpeed;
        if (star.opacity >= 1 || star.opacity <= 0.1) {
          star.twinkleSpeed = -star.twinkleSpeed;
        }

        // Dibujar estrella
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

        // Color con gradiente de azul/blanco
        const color = star.radius > 1 ? '200, 230, 255' : '150, 180, 255';
        ctx.fillStyle = `rgba(${color}, ${star.opacity})`;
        ctx.fill();

        // Pequeño brillo para estrellas grandes
        if (star.radius > 1) {
          ctx.shadowBlur = 3;
          ctx.shadowColor = `rgba(100, 200, 255, ${star.opacity * 0.5})`;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // Efecto parallax con scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      stars.forEach((star) => {
        star.y = (star.y + star.parallaxSpeed * 0.1) % canvas.height;
      });
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('scroll', handleScroll);
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
}
