import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useState } from 'react';

export function DarkModeToggle() {
  const [isDark, setIsDark] = useState(true);
  
  const toggleDarkMode = () => {
    setIsDark(!isDark);
    // In a real app, you would toggle the dark mode class on the root element
    document.documentElement.classList.toggle('dark');
  };
  
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleDarkMode}
      className="relative w-16 h-8 rounded-full bg-white/10 border border-white/20 p-1 transition-colors"
    >
      <motion.div
        animate={{ x: isDark ? 28 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="w-6 h-6 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] shadow-[0_0_15px_rgba(59,130,246,0.6)] flex items-center justify-center"
      >
        {isDark ? (
          <Moon className="w-4 h-4 text-white" />
        ) : (
          <Sun className="w-4 h-4 text-white" />
        )}
      </motion.div>
    </motion.button>
  );
}
