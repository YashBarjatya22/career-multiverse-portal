import { motion } from "framer-motion";

export const MultiversePortal = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
      {/* The Gate - crackling red/purple rings */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 150 + i * 90,
            height: 150 + i * 90,
            border: `${2 - i * 0.2}px solid`,
            borderColor: i % 2 === 0 
              ? `hsla(0, 85%, 45%, ${0.35 - i * 0.04})` 
              : `hsla(280, 60%, 40%, ${0.25 - i * 0.03})`,
            boxShadow: i % 2 === 0
              ? `0 0 ${25 + i * 8}px hsla(0, 85%, 45%, ${0.25 - i * 0.03}), inset 0 0 ${15 + i * 5}px hsla(0, 85%, 45%, ${0.1 - i * 0.01})`
              : `0 0 ${20 + i * 6}px hsla(280, 60%, 40%, ${0.2 - i * 0.03})`,
          }}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{
            scale: [0.85, 1.05, 0.9, 1, 0.85],
            opacity: [0.2, 0.5, 0.15, 0.6, 0.2],
            rotate: i % 2 === 0 ? [0, 360] : [360, 0],
          }}
          transition={{
            duration: 10 + i * 3,
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.4,
            opacity: {
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }
          }}
        />
      ))}

      {/* Vine-like tendrils extending from center */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`tendril-${i}`}
          className="absolute"
          style={{
            width: 2,
            height: 80 + Math.random() * 120,
            background: `linear-gradient(to bottom, hsla(0, 85%, 45%, 0.4), transparent)`,
            transformOrigin: "top center",
            left: "50%",
            top: "50%",
            rotate: `${i * 45}deg`,
            borderRadius: "50%",
          }}
          animate={{
            scaleY: [0.6, 1, 0.7, 0.9, 0.6],
            opacity: [0.15, 0.4, 0.1, 0.3, 0.15],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Central glowing rift */}
      <motion.div
        className="absolute w-40 h-40 rounded-full"
        style={{
          background: "radial-gradient(circle, hsla(0, 85%, 45%, 0.25) 0%, hsla(280, 60%, 40%, 0.1) 40%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.6, 1.1, 1.4, 1],
          opacity: [0.4, 0.8, 0.3, 0.7, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Flickering particles escaping the gate */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${50 + (Math.random() - 0.5) * 30}%`,
            top: `${50 + (Math.random() - 0.5) * 30}%`,
            background: i % 3 === 0 
              ? "hsl(0, 85%, 55%)" 
              : i % 3 === 1 
              ? "hsl(30, 80%, 50%)"
              : "hsl(280, 50%, 50%)",
            boxShadow: i % 3 === 0 
              ? "0 0 6px hsl(0, 85%, 55%)" 
              : "0 0 4px hsl(30, 80%, 50%)",
          }}
          animate={{
            x: [0, (Math.random() - 0.5) * 150, 0],
            y: [0, (Math.random() - 0.5) * 150, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2.5 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
