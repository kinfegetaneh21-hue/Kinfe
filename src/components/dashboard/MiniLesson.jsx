import React from 'react';
import { Play, ChevronRight } from 'lucide-react';

const MiniLesson = ({ course }) => {
  return (
    <div className="bg-white dark:bg-dark p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm flex items-center gap-6 group hover:shadow-xl transition-all">
      <div className="w-20 h-20 bg-surface dark:bg-white/5 rounded-2xl flex items-center justify-center shrink-0 relative overflow-hidden">
        <img 
          src={course.image} 
          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-500" 
          alt={course.title} 
        />
        <div className="w-10 h-10 bg-white dark:bg-dark rounded-full flex items-center justify-center text-primary relative z-10 shadow-lg">
          <Play size={16} fill="currentColor" />
        </div>
      </div>
      <div className="flex-1">
        <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">{course.category}</div>
        <h4 className="text-base font-bold text-dark dark:text-white mb-2 line-clamp-1">{course.title}</h4>
        <div className="w-full bg-surface dark:bg-white/5 h-1.5 rounded-full overflow-hidden mb-2">
          <div className="bg-primary h-full rounded-full" style={{ width: `${course.progress}%` }}></div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          <span>{course.progress}% Complete</span>
          <span>12 mins left</span>
        </div>
      </div>
      <button className="p-3 bg-surface dark:bg-white/5 rounded-xl text-gray-400 hover:bg-primary hover:text-white transition-all">
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default MiniLesson;
