import React from 'react';
import { motion } from 'motion/react';

const DashboardCard = ({ icon, label, value, change, color = 'primary', className = '' }) => {
  const colors = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    accent: "bg-accent/10 text-accent",
    orange: "bg-orange-500/10 text-orange-500",
    purple: "bg-purple-500/10 text-purple-500"
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`bg-white dark:bg-dark p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all ${className}`}
    >
      <div className="flex justify-between items-start mb-6">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${colors[color]}`}>
          {icon}
        </div>
        {change && (
          <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${change.startsWith('+') ? 'bg-accent/10 text-accent' : 'bg-red-500/10 text-red-500'}`}>
            {change}
          </span>
        )}
      </div>
      <div className="text-3xl font-extrabold text-dark dark:text-white mb-2">{value}</div>
      <div className="text-sm text-gray-500 font-bold uppercase tracking-widest">{label}</div>
    </motion.div>
  );
};

export default DashboardCard;
