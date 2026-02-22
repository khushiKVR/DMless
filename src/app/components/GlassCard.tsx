import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({ children, className = '', hover = true, glow = false }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      transition={{ duration: 0.3 }}
      className={`
        backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6
        ${glow ? 'shadow-[0_0_30px_rgba(59,130,246,0.3)]' : 'shadow-xl'}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
