import React from 'react';
import { motion } from 'motion/react';

const Button = ({ children, onClick, variant = 'primary', className = '', size = 'md' }) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-2xl transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20",
    secondary: "bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20",
    outline: "bg-transparent border-2 border-gray-200 text-dark hover:border-primary hover:text-primary dark:text-white dark:border-white/10 dark:hover:border-primary",
    ghost: "bg-transparent text-gray-500 hover:bg-gray-100 hover:text-dark dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white",
    accent: "bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/20"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;
