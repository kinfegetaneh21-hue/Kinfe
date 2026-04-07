import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, BookOpen, Clock, FileCheck, 
  FileText, Trophy, Box, Calendar, 
  Brain, MessageSquare, Settings, LogOut,
  X, ChevronRight
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <BookOpen size={20} />, label: 'My Courses', path: '#' },
    { icon: <Clock size={20} />, label: 'Continue Learning', path: '#' },
    { icon: <FileCheck size={20} />, label: 'Assignments', path: '#' },
    { icon: <FileText size={20} />, label: 'Notes', path: '#' },
    { icon: <Trophy size={20} />, label: 'Quiz & Exams', path: '#' },
    { icon: <Box size={20} />, label: 'Resources', path: '#' },
    { icon: <Calendar size={20} />, label: 'Schedule', path: '#' },
    { icon: <Brain size={20} />, label: 'AI Tutor', path: '#' },
    { icon: <MessageSquare size={20} />, label: 'Messages', path: '#' },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-[60] w-72 bg-dark text-white flex flex-col transition-transform duration-300 transform lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      {/* Header */}
      <div className="p-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">K</div>
          <span className="text-xl font-bold tracking-tight">KMD Academy</span>
        </Link>
        <button onClick={onClose} className="lg:hidden p-2 hover:bg-white/5 rounded-xl text-gray-400">
          <X size={20} />
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group ${
              location.pathname === item.path 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className="shrink-0">{item.icon}</span>
            <span className="font-bold text-sm flex-1">{item.label}</span>
            {location.pathname === item.path && <ChevronRight size={16} />}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-white/5 space-y-2">
        <Link to="#" className="flex items-center gap-4 px-6 py-4 rounded-2xl text-gray-400 hover:bg-white/5 hover:text-white transition-all">
          <Settings size={20} />
          <span className="font-bold text-sm">Settings</span>
        </Link>
        <Link to="/" className="flex items-center gap-4 px-6 py-4 rounded-2xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all">
          <LogOut size={20} />
          <span className="font-bold text-sm">Logout</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
