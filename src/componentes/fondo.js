"use client";
import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";

const BackgroundParticles = ({ children }) => {
  const [particles, setParticles] = useState([]);

  const generateParticles = () => {
    const count = 300;
    const width = window.innerWidth;
    const height = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.offsetHeight,
      window.innerHeight
    );

    return Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
    }));
  };

  useEffect(() => {
    setParticles(generateParticles());

    const handleResize = () => {
      setParticles(generateParticles());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative w-full min-h-full bg-gradient-to-b from-neutral-900 via-neutral-950 to-black overflow-hidden">
      {/* Fondo de partículas flotantes */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ x: particle.x, y: particle.y, opacity: 0.5 }}
            animate={{
              y: [particle.y, particle.y - 80, particle.y],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="absolute w-1.5 h-1.5 rounded-full bg-white/40"
          />
        ))}
      </div>

      {/* Contenido encima */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default BackgroundParticles;
