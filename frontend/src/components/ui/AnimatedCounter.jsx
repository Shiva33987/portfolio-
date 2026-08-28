import React from 'react';
import { useInView } from 'react-intersection-observer';
import { useCounterAnimation } from '../../hooks/useCounterAnimation';

export const AnimatedCounter = ({
  value,
  duration = 2000,
  prefix = '',
  suffix = '',
  className = '',
  label = '',
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const numericValue = typeof value === 'number' ? value : parseFloat(value) || 0;
  const count = useCounterAnimation(numericValue, duration, inView);

  return (
    <div ref={ref} className={`flex flex-col ${className}`}>
      <span className="font-display font-bold tracking-tight">
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </span>
      {label && (
        <span className="text-muted-lavender text-xs md:text-sm font-eyebrow mt-1">
          {label}
        </span>
      )}
    </div>
  );
};

export default AnimatedCounter;
