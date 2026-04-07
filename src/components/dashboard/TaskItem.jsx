import React from 'react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

const TaskItem = ({ task }) => {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-all cursor-pointer group">
      <div className="shrink-0">
        {task.completed ? (
          <CheckCircle2 className="text-accent" size={20} />
        ) : (
          <Circle className="text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors" size={20} />
        )}
      </div>
      <div className="flex-1">
        <h4 className={`text-sm font-bold ${task.completed ? 'text-gray-400 line-through' : 'text-dark dark:text-white'}`}>
          {task.title}
        </h4>
        <div className="flex items-center gap-1.5 mt-1">
          <Clock size={12} className="text-gray-400" />
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{task.deadline}</span>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
