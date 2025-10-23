import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ShootingStars({ count = 3 }) {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Detectar dispositivo móvil y reducir frecuencia
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const probabilityThreshold = isMobile ? 0.85 : 0.7; // Menos meteoros en móviles

    const createStar = () => {
      const id = Date.now() + Math.random();
      const newStar = {
        id,
        startX: Math.random() * 100,
        startY: Math.random() * 50,
        angle: 30 + Math.random() * 30, // ángulo de 30-60 grados
        duration: 1 + Math.random() * 2,
      };

      setStars((prev) => [...prev, newStar]);

      // Eliminar la estrella después de que termine la animación
      setTimeout(() => {
        setStars((prev) => prev.filter((star) => star.id !== id));
      }, newStar.duration * 1000 + 500);
    };

    // Crear estrellas fugaces a intervalos aleatorios
    const interval = setInterval(() => {
      if (Math.random() > probabilityThreshold) {
        createStar();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      <AnimatePresence>
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute"
            style={{
              left: `${star.startX}%`,
              top: `${star.startY}%`,
            }}
            initial={{
              opacity: 0,
              x: 0,
              y: 0,
            }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: window.innerWidth * 0.3,
              y: window.innerHeight * 0.3,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: star.duration,
              ease: 'easeOut',
            }}
          >
            {/* Cabeza de la estrella */}
            <div className="relative">
              <div className="w-2 h-2 bg-white rounded-full shadow-lg shadow-cyan-500/50" />

              {/* Estela */}
              <motion.div
                className="absolute top-0 left-0 w-1 h-20 bg-gradient-to-b from-white via-cyan-300 to-transparent"
                style={{
                  transformOrigin: 'top',
                  transform: `rotate(${star.angle}deg)`,
                }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{
                  duration: star.duration * 0.3,
                  ease: 'easeOut',
                }}
              />

              {/* Brillo adicional */}
              <div className="absolute top-0 left-0 w-4 h-4 bg-cyan-400/30 rounded-full blur-sm -translate-x-1 -translate-y-1" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
