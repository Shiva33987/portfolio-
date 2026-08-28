import React from 'react';

export const NeonBadge = ({
  children,
  color = 'purple', // 'purple', 'cyan', 'green', 'violet'
  size = 'md', // 'sm', 'md', 'lg'
  icon: Icon,
  className = '',
}) => {
  const colorStyles = {
    purple: 'bg-cosmic-purple/15 text-[#D1C4E9] border-cosmic-purple/40 hover:border-cosmic-purple hover:shadow-[0_0_15px_rgba(108,61,232,0.4)]',
    cyan: 'bg-electric-cyan/15 text-electric-cyan border-electric-cyan/40 hover:border-electric-cyan hover:shadow-[0_0_15px_rgba(0,212,255,0.4)]',
    green: 'bg-data-green/15 text-data-green border-data-green/40 hover:border-data-green hover:shadow-[0_0_15px_rgba(57,255,154,0.4)]',
    violet: 'bg-stellar-violet/15 text-stellar-violet border-stellar-violet/40 hover:border-stellar-violet hover:shadow-[0_0_15px_rgba(155,93,229,0.4)]',
  };

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-1 font-medium',
    md: 'text-xs md:text-sm px-3.5 py-1.5 font-medium',
    lg: 'text-sm md:text-base px-4 py-2 font-semibold',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        font-mono rounded-full
        border backdrop-blur-md
        transition-all duration-200
        ${colorStyles[color] || colorStyles.purple}
        ${sizeStyles[size] || sizeStyles.md}
        ${className}
      `}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      {children}
    </span>
  );
};

export default NeonBadge;
