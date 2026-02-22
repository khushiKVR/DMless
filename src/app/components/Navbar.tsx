import { Bell, Search, Settings, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import { DarkModeToggle } from './DarkModeToggle';
import { useState } from 'react';

interface NavbarProps {
  title?: string;
}

export function Navbar({ title = 'Dashboard' }: NavbarProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B0F1A]/80 border-b border-white/10">
      <div className="px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white">{title}</h1>
            <p className="text-white/60 text-xs md:text-sm hidden sm:block">Welcome back, Recruiter</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#3B82F6] transition-all w-64"
            />
          </div>
          
          {/* Dark Mode Toggle */}
          <DarkModeToggle />
          
          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
          >
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#22D3EE] rounded-full" />
          </motion.button>
          
          {/* Settings */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
          >
            <Settings className="w-5 h-5 text-white" />
          </motion.button>
          
          {/* Profile Avatar */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="hidden md:flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div className="text-left hidden lg:block">
              <p className="text-white text-sm font-medium">John Doe</p>
              <p className="text-white/60 text-xs">Admin</p>
            </div>
          </motion.div>
          
          {/* Mobile Avatar */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="md:hidden w-10 h-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-white font-semibold cursor-pointer"
          >
            JD
          </motion.div>
        </div>
      </div>
    </nav>
  );
}
