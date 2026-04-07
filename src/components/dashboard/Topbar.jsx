import React from 'react';
import { Search, Bell, Moon, Sun, Menu, ChevronDown } from 'lucide-react';

const Topbar = ({ onOpenSidebar, darkMode, toggleDarkMode }) => {
  return (
    <header className="h-20 bg-white dark:bg-dark border-b border-gray-100 dark:border-white/5 flex items-center justify-between px-8 sticky top-0 z-40 shrink-0">
      {/* Left */}
      <div className="flex items-center gap-6 flex-1 max-w-2xl">
        <button 
          onClick={onOpenSidebar}
          className="lg:hidden p-2.5 bg-gray-100 dark:bg-white/5 rounded-xl text-gray-500 dark:text-gray-400"
        >
          <Menu size={20} />
        </button>
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search courses, notes, or topics..." 
            className="w-full pl-12 pr-6 py-3 bg-surface dark:bg-white/5 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium text-dark dark:text-white"
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        <button 
          onClick={toggleDarkMode}
          className="p-2.5 bg-gray-100 dark:bg-white/5 rounded-xl text-gray-500 dark:text-gray-400 hover:text-primary transition-all"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="p-2.5 text-gray-500 dark:text-gray-400 hover:bg-surface dark:hover:bg-white/5 rounded-xl transition-all relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-dark"></span>
        </button>
        <div className="h-10 w-px bg-gray-100 dark:bg-white/5"></div>
        <div className="flex items-center gap-4 cursor-pointer hover:bg-surface dark:hover:bg-white/5 p-1.5 rounded-2xl transition-all group">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-bold text-dark dark:text-white">Kinfe Getaneh</div>
            <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Engineering Student</div>
          </div>
          <img 
            src="https://i.pravatar.cc/150?u=kinfe" 
            className="w-10 h-10 rounded-xl border border-gray-100 dark:border-white/5 shadow-sm" 
            alt="Profile" 
          />
          <ChevronDown size={16} className="text-gray-400 group-hover:text-primary transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
