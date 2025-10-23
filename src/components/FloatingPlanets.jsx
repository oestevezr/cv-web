import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingPlanets() {
  const planets = [
    {
      size: 120,
      top: '10%',
      left: '5%',
      gradient: 'from-purple-500 via-pink-500 to-red-500',
      duration: 20,
      blur: 'md',
    },
    {
      size: 80,
      top: '30%',
      right: '10%',
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      duration: 25,
      blur: 'sm',
    },
    {
      size: 100,
      bottom: '15%',
      left: '15%',
      gradient: 'from-violet-600 via-purple-600 to-indigo-600',
      duration: 30,
      blur: 'lg',
    },
    {
      size: 60,
      top: '60%',
      right: '5%',
      gradient: 'from-orange-500 via-pink-500 to-purple-500',
      duration: 18,
      blur: 'sm',
    },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {planets.map((planet, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full bg-gradient-to-br ${planet.gradient} opacity-20 blur-${planet.blur}`}
          style={{
            width: planet.size,
            height: planet.size,
            top: planet.top,
            left: planet.left,
            right: planet.right,
            bottom: planet.bottom,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            scale: [1, 1.1, 1],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: planet.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Anillo del planeta (opcional para algunos) */}
          {index % 2 === 0 && (
            <div
              className="absolute rounded-full border-2 border-white/10"
              style={{
                width: planet.size * 1.5,
                height: planet.size * 0.3,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%) rotateX(75deg)',
              }}
            />
          )}
        </motion.div>
      ))}

      {/* Nebulosas */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-nebula-purple opacity-10 blur-3xl"
        style={{ top: '20%', left: '30%' }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-nebula-blue opacity-10 blur-3xl"
        style={{ bottom: '10%', right: '20%' }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
    </div>
  );
}
