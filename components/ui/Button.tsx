import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'action';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-8 py-3 rounded-sm font-semibold text-sm tracking-wide transition-all duration-300 transform active:scale-[0.98] flex items-center justify-center gap-2";
  
  const variants = {
    // Authority Base: Dark background, White text. Hover: Lime text/border.
    primary: "bg-ebit-dark text-white border border-transparent hover:border-ebit-highlight hover:text-ebit-highlight hover:shadow-[0_0_20px_-5px_rgba(163,219,87,0.3)]",
    
    // Action/Intelligence: Lime background, Dark text. Used for high priority CTAs.
    action: "bg-ebit-highlight text-ebit-dark hover:bg-white hover:text-ebit-dark shadow-lg hover:shadow-xl",
    
    // Outline: Dark border. Hover: Dark bg + Lime text.
    outline: "border border-ebit-dark text-ebit-dark hover:bg-ebit-dark hover:text-ebit-highlight",
    
    ghost: "text-ebit-dark hover:text-ebit-highlight"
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