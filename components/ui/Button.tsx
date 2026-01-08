import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold font-sans rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gradient-to-r from-brand-gold to-[#F0C000] text-black overflow-hidden shadow-[0_0_20px_rgba(255,220,44,0.3)] hover:shadow-[0_0_30px_rgba(255,220,44,0.5)]",
    secondary: "bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20",
    outline: "bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold/10"
  };

  const shimmerEffect = variant === 'primary' ? (
    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 w-full h-full z-10 pointer-events-none" />
  ) : null;

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className} group`}
      {...props}
    >
      {shimmerEffect}
      <span className="relative z-20 flex items-center gap-2">
        {children}
      </span>
    </button>
  );
};