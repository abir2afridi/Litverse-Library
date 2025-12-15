import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-4 py-3 text-sm font-bold transition-all duration-200 active:translate-y-[1px] disabled:opacity-50 disabled:cursor-not-allowed border";
  
  const variants = {
    primary: "bg-accent-orange text-white border-accent-orange hover:bg-[#e55a2b] hover:border-[#e55a2b] shadow-sm",
    outline: "bg-transparent text-ink border-ink-lighter hover:bg-black/5 hover:border-ink",
    ghost: "bg-transparent text-ink border-transparent hover:bg-black/5",
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {icon && <span className="mr-3">{icon}</span>}
      {children}
    </button>
  );
};
