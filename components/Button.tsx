import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-opacity-90 focus:ring-primary", // Deep Blue
    secondary: "bg-primary-light text-primary-DEFAULT hover:bg-blue-300 focus:ring-primary-light", // Sky Blue
    accent: "bg-accent-yellow text-primary-DEFAULT hover:bg-yellow-400 focus:ring-accent-yellow", // Yellow
    outline: "border-2 border-primary text-primary hover:bg-primary-light hover:bg-opacity-20",
    ghost: "bg-transparent text-neutral-text hover:bg-gray-100",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};