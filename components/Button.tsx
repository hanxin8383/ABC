import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseStyles = "px-6 py-3 rounded-2xl font-semibold transition-all transform active:scale-95 shadow-sm";
  
  const variants = {
    primary: "bg-sage-500 text-white hover:bg-sage-700 shadow-sage-300",
    secondary: "bg-beige-500 text-text-main hover:bg-beige-100 border border-sage-300",
    danger: "bg-red-400 text-white hover:bg-red-500",
    ghost: "bg-transparent text-sage-700 hover:bg-sage-100",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
