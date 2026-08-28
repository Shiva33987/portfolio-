import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({
  children,
  className = '',
  hover = true,
  glow = 'purple',
  onClick,
  ...props
}) => {
  const glowColors = {
    purple: 'hover:shadow-[0_0_35px_rgba(108,61,232,0.45)] hover:border-cosmic-purple/60',
    cyan: 'hover:shadow-[0_0_35px_rgba(0,212,255,0.45)] hover:border-electric-cyan/60',
    green: 'hover:shadow-[0_0_35px_rgba(57,255,154,0.45)] hover:border-data-green/60',
    violet: 'hover:shadow-[0_0_35px_rgba(155,93,229,0.45)] hover:border-stellar-violet/60',
    none: ''
  };

  return (
    <motion.div
      whileHover={hover ? { y: -6, scale: 1.01 } : {}}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      onClick={onClick}
      className={`
        bg-[rgba(17,17,40,0.65)]
        border border-[rgba(108,61,232,0.25)]
        backdrop-blur-xl
        rounded-2xl
        transition-all duration-300
        ${glow ? glowColors[glow] || '' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
