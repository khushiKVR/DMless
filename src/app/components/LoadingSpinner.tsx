import { motion } from 'motion/react';

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="relative w-16 h-16"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#3B82F6] border-r-[#8B5CF6] shadow-[0_0_30px_rgba(59,130,246,0.5)]" />
        <motion.div
          className="absolute inset-2 rounded-full border-4 border-transparent border-b-[#22D3EE] border-l-[#8B5CF6]"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] shadow-[0_0_20px_rgba(59,130,246,0.8)]" />
        </div>
      </motion.div>
    </div>
  );
}
