import { motion } from 'motion/react';

export function FloatingPlanets() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Planet 1 - Blue */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-20 right-20 w-32 h-32 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] opacity-20 blur-2xl"
      />
      
      {/* Planet 2 - Purple */}
      <motion.div
        animate={{
          y: [0, 40, 0],
          x: [0, -30, 0],
          rotate: [360, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute bottom-40 left-10 w-48 h-48 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] opacity-15 blur-3xl"
      />
      
      {/* Planet 3 - Cyan */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 15, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-gradient-to-br from-[#22D3EE] to-[#06B6D4] opacity-25 blur-2xl"
      />
      
      {/* Planet 4 - Pink/Purple */}
      <motion.div
        animate={{
          y: [0, 25, 0],
          x: [0, -20, 0],
          rotate: [0, -360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute bottom-20 right-1/3 w-40 h-40 rounded-full bg-gradient-to-br from-[#A78BFA] to-[#8B5CF6] opacity-20 blur-3xl"
      />
    </div>
  );
}
